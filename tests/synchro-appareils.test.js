#!/usr/bin/env node
/* =====================================================================
   Abysse Academy · synchro entre l'appli Android et l'ordinateur (faux Google Drive)
   Un « téléphone » (Capacitor simulé) et un « PC » (site, Google Identity simulé) partagent
   un même Drive factice. On vérifie qu'on peut passer de l'un à l'autre sans rien perdre,
   que les pannes Google sont dites clairement et que « hors ligne » n'est jamais affiché à tort.
   node tests/synchro-appareils.test.js
   ===================================================================== */
"use strict";
const { server, URL, chromium } = require("./e2e/lib.js");
const ALS = new (require("async_hooks").AsyncLocalStorage)();
let good = 0, bad = 0, jeton = 0;
const ok = (c, m) => { if (c) good++; else bad++; ALS.getStore().push((c ? "  ✓ " : "  ✗ ") + m); };
const FILE = "abysse-academy-sauvegarde.json";

/* ---------- Faux Drive ---------- */
class Drive {
  constructor() { this.files = []; this.n = 0; this.net = true; this.tokens = new Set(); this.log = []; this.scopeOk = true; }
  add(name, body) { const f = { id: "f" + ++this.n, name, body, trashed: false, createdTime: new Date(1e12 + this.n * 1000).toISOString(), modifiedTime: new Date(1e12 + this.n * 1000).toISOString() }; this.files.push(f); return f; }
  save() { return this.files.filter(f => f.name === FILE && !f.trashed); }
  data() { const s = this.save(); return s.length ? JSON.parse(s[0].body) : null; }
  async handle(route) {
    const r = route.request(), url = new (require("url").URL)(r.url()), m = r.method(), H = { "access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "*" };
    const send = (status, o) => route.fulfill({ status, headers: H, contentType: "application/json", body: typeof o === "string" ? o : JSON.stringify(o || {}) });
    if (!this.net) return route.abort("internetdisconnected");
    if (m === "OPTIONS") return send(204, "");
    this.log.push(m + " " + url.pathname);
    const tk = (r.headers().authorization || "").replace("Bearer ", "");
    if (!this.tokens.has(tk)) return send(401, { error: { code: 401 } });
    if (!this.scopeOk) return send(403, { error: { code: 403, errors: [{ reason: "insufficientPermissions" }] } });
    if (/about$/.test(url.pathname)) return send(200, { user: { emailAddress: this.mail || "plongeur@example.com" } });
    const id = (url.pathname.match(/files\/([^/]+)$/) || [])[1], f = id && this.files.find(x => x.id === id);
    if (id && !f) return send(404, {});
    if (m === "GET" && f) return url.searchParams.get("alt") === "media" ? send(200, f.body) : send(200, f);
    if (m === "GET") { const name = ((url.searchParams.get("q") || "").match(/name='([^']+)'/) || [])[1]; return send(200, { files: this.files.filter(x => x.name === name && !x.trashed).sort((a, b) => (a.modifiedTime < b.modifiedTime ? 1 : -1)) }); }
    if (m === "DELETE") { this.files = this.files.filter(x => x !== f); return send(204, ""); }
    if (m === "PATCH" && !/upload/.test(url.pathname)) { Object.assign(f, JSON.parse(r.postData())); return send(200, f); }
    if (m === "PATCH") { f.body = r.postData(); f.modifiedTime = new Date(1e12 + ++this.n * 1000).toISOString(); return send(200, { id: f.id }); }
    if (m === "POST") { const parts = r.postData().split("\r\n\r\n"), cut = s => s.split("\r\n--")[0]; return send(200, { id: this.add(JSON.parse(cut(parts[1])).name, cut(parts[2])).id }); }
    return send(400, {});
  }
}

/* ---------- Appareils ---------- */
async function device(b, D, { native, onLine = true, cfg = {}, w = 390, sauve } = {}) {
  const ctx = await b.newContext({ storageState: sauve, viewport: { width: w, height: 844 }, locale: "fr-FR", serviceWorkers: "block" }), p = await ctx.newPage();
  p.errs = []; p.on("pageerror", e => p.errs.push(e.message));
  await ctx.route("https://www.googleapis.com/**", r => D.handle(r));
  await ctx.route("https://geoffreyofficial.github.io/**", r => (D.net ? r.fulfill({ status: 200, body: "ok" }) : r.abort("internetdisconnected")));
  await ctx.exposeFunction("__mint", () => { const t = "tk" + ++jeton; D.tokens.add(t); return t; });
  await ctx.addInitScript(({ native, onLine, cfg }) => {
    window.AA_PLAIN = 1; window.AA_NOGUARD = 1; window.__cfg = cfg; window.__calls = [];
    window.__online = onLine; Object.defineProperty(navigator, "onLine", { configurable: true, get: () => window.__online });
    const E = (code, msg) => Object.assign(new Error(msg), { code });
    if (native) window.Capacitor = { isNativePlatform: () => true, Plugins: {
      SocialLogin: { initialize: async () => {}, login: async () => { throw E("x", "non"); }, refresh: async () => {}, getAuthorizationCode: async () => ({}), logout: async () => {} },
      DriveAuth: {
        authorize: async o => { __calls.push(o.silent ? "silent" : "native"); const c = window.__cfg; if (c.native === "ok") return { accessToken: await __mint() }; if (o.silent) throw E("NEEDS_CONSENT", "Autorisation à redonner"); throw E(c.code || "CANCELLED", c.msg || "Fenêtre Google fermée ou refusée (code 0, après 900 ms)"); },
        authorizeWeb: async () => { __calls.push("web"); if (window.__cfg.web === "ok") return { accessToken: await __mint(), expiresIn: "3600" }; throw E("WEB", "Page Drive : popup_closed"); },
        clearToken: async () => { __calls.push("clear"); }, info: async () => ({ package: "com.geoffreyofficial.abysseacademy", sha1: "AA:BB:CC" })
      } } };
    else window.google = { accounts: { oauth2: { initTokenClient: () => ({ requestAccessToken() { __calls.push("gis"); const c = window.__cfg; __mint().then(t => this.callback({ access_token: t, expires_in: 3600, scope: c.noScope ? "openid" : "https://www.googleapis.com/auth/drive.file" })); } }), revoke() { __calls.push("revoke"); }, hasGrantedAllScopes: () => !window.__cfg.noScope } } };
  }, { native, onLine, cfg: Object.assign({ native: "ok", web: "ok" }, cfg) });
  await p.goto(URL); await ready(p); await p.waitForTimeout(400);
  p.close2 = () => ctx.close();
  return p;
}
const ready = p => p.waitForFunction(() => window.AA && AA.router && AA.router.name && document.documentElement.classList.contains("ready"));
const setup = (p, name, xp, goal = "n2") => p.evaluate(([name, xp, goal]) => { const S = AA.S; Object.assign(S.profile, { onboarded: true, name, goal, theme: "lagon", driveNag: "2099-01-01" }); S.evoSeen = 9; S.xp = xp; AA.path.applyLevel("n1"); S.profile.goal = goal; AA.content.questions.slice(0, 12).forEach(q => (S.stats[q.id] = { n: 3, ok: 2 })); S.read[AA.content.modules[0].id] = { e: AA.u.today() }; AA.store.save(true); AA.router.go("home", {}, true); }, [name, xp, goal]);
const sync = p => p.evaluate(() => AA.sync.now(true));
const S = p => p.evaluate(() => ({ xp: AA.S.xp, name: AA.S.profile.name, goal: AA.S.profile.goal, onb: AA.S.profile.onboarded, theme: AA.S.profile.theme, stats: Object.keys(AA.S.stats).length, st: AA.sync.status() }));
const expire = p => p.evaluate(() => { AA.sync._expire ? AA.sync._expire() : (() => { const o = JSON.parse(localStorage.getItem("abysse-sync")); o.token = ""; o.exp = 0; localStorage.setItem("abysse-sync", JSON.stringify(o)); })(); });

/* Sauvegarde Android (Auto Backup) : copie de tout le stockage de l'appli (localStorage et IndexedDB) ; la remettre = réinstaller. */
const autoBackup = p => p.context().storageState({ indexedDB: true });
const joue = (p, k, n = 3) => p.evaluate(([k, n]) => { AA.content.questions.slice(k, k + n).forEach(q => (AA.S.stats[q.id] = { n: 1, ok: 1 })); AA.S.xp += 100; AA.store.save(true); }, [k, n]);
const remplace = (p, m) => p.evaluate(m => AA.sync.remplace(m), m);
const copies = p => p.evaluate(() => AA.store.snapshots().then(l => l.map(x => x.kind + ":" + x.xp)));

const TESTS = {
  "Auto Backup : réinstallation avec une vieille copie": async b => {
    const D = new Drive(), tel = await device(b, D, { native: true }), pc = await device(b, D, { w: 1280 }); await setup(tel, "Geo", 1000); await sync(tel);
    const vieille = await autoBackup(tel); ok(JSON.stringify(vieille).includes("abysse-sync"), "la copie Android contient la progression et le lien Drive");
    await joue(tel, 100); await tel.evaluate(() => { AA.S.profile.goal = "n3"; AA.S.path.n1 = "skip"; AA.store.save(true); }); await sync(tel); await sync(pc); await joue(pc, 200); await sync(pc); await tel.close2(); D.tokens.clear();
    const neuf = await device(b, D, { native: true, sauve: vieille }); await neuf.waitForFunction(() => AA.S.xp >= 1200, null, { timeout: 9000 }).catch(() => {});
    let r = await S(neuf); ok(r.xp === 1200 && r.stats === 18 && r.goal === "n3", "vieille copie remise : complétée toute seule par le Drive au démarrage " + [r.xp, r.stats, r.goal]); ok(D.data().xp === 1200 && Object.keys(D.data().stats).length === 18, "le Drive n'a rien perdu");
    /* Pire cas : hors ligne au premier lancement, la personne joue sur la vieille copie, qui devient « la plus récente ». */
    D.net = false; const hl = await device(b, D, { native: true, sauve: vieille }); await joue(hl, 300); D.net = true; await sync(hl); r = await S(hl);
    const pth = await hl.evaluate(() => AA.S.path.n1);
    ok(r.xp === 1200 && r.stats === 21 && r.goal === "n3" && pth === "skip", "jouer d'abord hors ligne sur la vieille copie : réponses réunies, réglages récents gardés " + [r.xp, r.stats, r.goal, pth]);
    await sync(pc); ok((await S(pc)).stats === 21, "le PC reçoit tout"); ok(!hl.errs.length && !neuf.errs.length, "aucune erreur JavaScript"); await neuf.close2(); await hl.close2(); await pc.close2();
  },
  "Auto Backup : copie d'avant le lien Drive, Google redemande l'accord": async b => {
    const D = new Drive(), tel = await device(b, D, { native: true }); await setup(tel, "Geo", 500); const avant = await autoBackup(tel); await sync(tel); await joue(tel, 100); await sync(tel); await tel.close2();
    const n = await device(b, D, { native: true, sauve: avant }); let r = await S(n); ok(!r.st.linked && r.xp === 500, "copie d'avant le lien : l'appli repart non reliée"); ok(await sync(n) && (await S(n)).xp === 600 && D.save().length === 1, "relier : réuni avec le Drive, un seul fichier"); 
    const s2 = await autoBackup(n); await n.close2(); D.tokens.clear(); const m = await device(b, D, { native: true, sauve: s2, cfg: { native: "non" } }); await expire(m); await m.reload(); await ready(m); await m.waitForTimeout(700);
    await m.evaluate(() => { const o = AA.S; o.xp = 650; AA.store.save(true); }); ok((await S(m)).st.stale, "accord Google à redonner après réinstallation : « en pause » est affiché, rien de silencieux"); ok(await sync(m) && D.data().xp === 650, "un appui et tout repart"); await m.close2();
  },
  "Auto Backup contre réinitialisation ou remplacement voulu": async b => {
    const D = new Drive(), tel = await device(b, D, { native: true }), pc = await device(b, D, { w: 1280 }); await setup(tel, "Geo", 9000); await sync(tel); await sync(pc); const vieille = await autoBackup(tel); await tel.close2();
    await pc.evaluate(() => { AA.S.xp = 50; AA.S.stats = {}; AA.store.save(true); }); ok(await remplace(pc, "envoyer") && D.data().xp === 50, "le PC écrase le Drive avec moins d'XP");
    const n = await device(b, D, { native: true, sauve: vieille }); await n.waitForFunction(() => AA.S.xp === 50, null, { timeout: 9000 }).catch(() => {}); await sync(n);
    ok((await S(n)).xp === 50 && D.data().xp === 50, "téléphone réinstallé avec 9000 XP : ne défait pas le choix"); ok((await copies(n)).some(x => x === "force:9000"), "sa progression écartée reste dans Copies de secours");
    await n.evaluate(async () => { const k = (await AA.store.snapshots()).find(x => x.kind === "force").key; await AA.store.restoreSnapshot(k, true); }); await sync(n); await sync(pc); ok(D.data().xp === 9000 && (await S(pc)).xp === 9000, "copie de secours restaurée : vaut aussi pour le Drive et le PC"); await n.close2(); await pc.close2();
  },
  "écraser le Drive": async b => {
    const D = new Drive(), tel = await device(b, D, { native: true }), pc = await device(b, D, { w: 1280 }); await setup(tel, "Geo", 5000); await sync(tel); await sync(pc); await joue(pc, 100); await sync(pc);
    await tel.evaluate(() => { AA.S.xp = 300; AA.S.stats = {}; AA.store.save(true); }); ok(await remplace(tel, "envoyer") && D.data().xp === 300 && Object.keys(D.data().stats).length === 0, "le Drive prend exactement l'appareil");
    ok((await copies(tel)).includes("drive:5100") && JSON.parse(D.files.find(f => /avant-ecrasement/.test(f.name)).body).xp === 5100, "l'ancienne copie du Drive est gardée (appareil et Drive)");
    await joue(pc, 200); await sync(pc); await sync(tel); ok((await S(pc)).xp === 300 && D.data().xp === 300 && (await copies(pc)).some(x => /^force:/.test(x)), "le PC, plus avancé, suit et garde sa copie de secours");
    await joue(pc, 210); await sync(pc); await sync(tel); ok((await S(tel)).xp === 400 && (await S(tel)).stats === 3, "ensuite la synchro normale reprend");
    D.save()[0].body = "{abîmé"; ok(await sync(tel) === false, "Drive illisible : synchro normale refusée"); ok(await remplace(tel, "envoyer") && D.data().xp === 400 && D.save().length === 1 && D.files.some(f => f.trashed && f.body === "{abîmé"), "« Envoyer » répare un Drive illisible (l'ancien va à la corbeille)");
    D.data(); const f = D.save()[0], o = D.data(); o.resetAt = Date.now() + 864e5; f.body = JSON.stringify(o); await tel.evaluate(() => { AA.S.xp = 10; AA.store.save(true); }); await remplace(tel, "envoyer"); await sync(tel); ok(D.data().xp === 10, "horloge en avance d'un jour ailleurs : le choix tient quand même");
    D.net = false; await tel.evaluate(() => { AA.S.xp = 20; AA.store.save(true); }); ok(await remplace(tel, "envoyer") === false && D.data().xp === 10, "sans réseau : rien n'est remplacé, l'échec est dit"); D.net = true; await tel.close2(); await pc.close2();
  },
  "remplacer l'appareil par le Drive": async b => {
    const D = new Drive(), tel = await device(b, D, { native: true }), pc = await device(b, D, { w: 1280 }); await setup(tel, "Geo", 800); ok(await remplace(tel, "recevoir") === false && (await S(tel)).xp === 800 && (await tel.evaluate(() => AA.sync.errKind())) === "vide", "Drive vide : rien n'est effacé"); await sync(tel); await sync(pc);
    await joue(pc, 100); await pc.evaluate(() => { AA.S.xp = 7000; AA.store.save(true); }); ok(await remplace(pc, "recevoir"), "remplacement fait"); const r = await S(pc);
    ok(r.xp === 800 && r.stats === 12 && D.data().xp === 800, "le PC prend exactement le Drive, même moins avancé"); ok((await copies(pc)).includes("force:7000"), "ce qui était ici est dans Copies de secours");
    await pc.reload(); await ready(pc); await pc.waitForTimeout(900); await sync(pc); ok((await S(pc)).xp === 800 && D.data().xp === 800, "après relance et synchro, l'ancien état ne revient pas"); await tel.close2(); await pc.close2();
  },
  "changement de compte Google et appareil partagé": async b => {
    const A = new Drive(), p = await device(b, A, { w: 1280 }); await setup(p, "Geo", 2000); await sync(p); const deGeo = await autoBackup(p);
    const B = new Drive(); B.mail = "autre@example.com"; const q = await device(b, B, { native: true }); await setup(q, "Sam", 300); await sync(q);
    /* Même appareil, branché cette fois sur le compte de Sam. */
    const x = await device(b, B, { w: 1280, sauve: deGeo }); await expire(x); await x.reload(); await ready(x);
    ok(await sync(x) === false && (await S(x)).st.choix && B.data().xp === 300 && (await S(x)).xp === 2000, "autre compte : on demande, rien n'est mélangé ni écrit " + JSON.stringify([B.data().xp, B.data().profile.name, await S(x)])); ok(await x.waitForSelector("#choix [data-mode]", { timeout: 4000 }).then(() => 1, () => 0), "la fenêtre de choix s'ouvre");
    ok(!(await x.evaluate(() => AA.sync.canAuto())), "pas de synchro automatique tant que le choix n'est pas fait"); await x.click("#choix [data-mode=recevoir]"); await x.waitForFunction(() => AA.S.xp === 300, null, { timeout: 6000 }).catch(() => {});
    const r = await S(x); ok(r.name === "Sam" && r.xp === 300 && !r.st.choix && B.data().xp === 300, "« Garder celle du Drive » : l'appareil devient celui de Sam"); ok((await copies(x)).includes("force:2000"), "la progression de Geo reste en copie de secours"); ok(A.data().xp === 2000, "le Drive de Geo n'a pas bougé"); 
    const y = await device(b, B, { native: true }); await setup(y, "Sam", 100); ok(await sync(y), "même prénom, premier lien : réuni sans question"); 
    const z = await device(b, B, { native: true }); await setup(z, "Zoe", 900); await z.evaluate(() => { AA.S.resetAt = 5; AA.store.save(true); }); ok(await sync(z) === false && B.data().xp === 300, "premier lien après une réinitialisation, autre prénom : le Drive n'est pas écrasé " + B.data().xp); ok(await remplace(z, "fusion") && B.data().xp === 900 && Object.keys(B.data().stats).length === 12, "« Réunir les deux » réunit"); for (const d of [p, q, x, y, z]) await d.close2();
  },
  "écran : remplacer, avec comparaison et confirmation": async b => {
    const D = new Drive(), p = await device(b, D, { native: true }); await setup(p, "Geo", 700); await sync(p); await p.evaluate(() => { AA.S.xp = 40; AA.store.save(true); AA.router.go("backup"); }); await p.waitForSelector("#ecraser"); await p.click("#ecraser summary"); await p.click("#oenv"); await p.waitForSelector("#remplace");
    ok(/40/.test(await p.textContent("#remplace")) && /700/.test(await p.textContent("#remplace")), "les deux copies sont comparées"); await p.click("#remplace [data-no]"); ok(D.data().xp === 700, "Annuler : rien n'a bougé");
    await p.click("#oenv"); await p.waitForSelector("#rok"); await p.click("#rok"); await p.waitForFunction(() => !document.querySelector("#remplace")); ok(D.data().xp === 40, "confirmé : Drive remplacé"); ok(!p.errs.length, "aucune erreur JavaScript " + p.errs.join()); await p.close2();
  },
  "faux « hors ligne » dans l'appli Android": async b => {
    const D = new Drive(), p = await device(b, D, { native: true, onLine: false }); await setup(p, "Geo", 900); await p.waitForTimeout(1200);
    const r = await p.evaluate(() => ({ bar: !!document.getElementById("netbar"), cls: document.documentElement.classList.contains("offline"), pill: !!document.querySelector(".pill.net.off") }));
    ok(!r.bar && !r.cls && !r.pill, "navigator.onLine faux mais Internet marche : rien n'annonce « hors ligne »");
    ok(await sync(p) && D.data().xp === 900, "la synchro part quand même");
    D.net = false; await p.evaluate(() => { window.dispatchEvent(new Event("offline")); });
    ok(await p.waitForSelector("#netbar", { timeout: 9000 }).then(() => 1, () => 0), "vraie coupure : « hors ligne » s'affiche");
    ok(await sync(p) === false && (await p.evaluate(() => AA.sync.errKind())) === "network", "synchro sans réseau : raison « réseau »");
    D.net = true; await p.evaluate(() => { window.__online = true; window.dispatchEvent(new Event("online")); });
    ok(await p.waitForFunction(() => !document.getElementById("netbar") && AA.sync.status().last && !AA.sync.status().err, null, { timeout: 9000 }).then(() => 1, () => 0), "réseau revenu : bandeau retiré, synchro faite toute seule");
    ok(!p.errs.length, "aucune erreur JavaScript " + p.errs.join()); await p.close2();
  },
  "panneau réseau : jamais « hors ligne » quand on est connecté": async b => {
    const feuille = async p => { await p.evaluate(() => AA.netSheet()); await p.waitForSelector(".net-row"); return p.textContent(".help-sheet"); };
    const tel = await device(b, new Drive(), { native: true }); await setup(tel, "Geo", 100); const a = await feuille(tel);
    ok(/En ligne/.test(a) && /Mode sans réseau : prêt/.test(a) && !/hors ligne|pas encore prêt/i.test(a), "appli Android : prête sans réseau, aucun « hors ligne »");
    const pc = await device(b, new Drive(), { w: 1280 }); await setup(pc, "Geo", 100); const c = await feuille(pc);
    ok(/Mode sans réseau : pas encore prêt/.test(c) && !/hors ligne/i.test(c), "site sans cache : « mode sans réseau pas encore prêt », pas « hors ligne »");
    await pc.evaluate(async () => { AA.ui.sheet("<i></i>")(); const x = await caches.open("abysse-academy-test"); await x.put("index.html", new Response("ok")); }); const d = await feuille(pc);
    ok(/Mode sans réseau : prêt/.test(d), "site avec l'appli en cache : prêt"); await tel.close2(); await pc.close2();
  },
  "téléphone vers PC neuf, puis retour": async b => {
    const D = new Drive(), tel = await device(b, D, { native: true }); await setup(tel, "Geoffrey", 5000, "e2"); await sync(tel);
    const pc = await device(b, D, { w: 1280 }); await pc.waitForTimeout(50); await sync(pc); const a = await S(pc);
    ok(a.xp === 5000 && a.stats === 12, "le PC récupère l'XP et les réponses");
    ok(a.name === "Geoffrey" && a.goal === "e2" && a.theme === "lagon" && a.onb, "le PC récupère le prénom, l'objectif et le thème (profil vide ignoré) : " + [a.name, a.goal, a.theme]);
    await sync(tel); const c = await S(tel); ok(c.name === "Geoffrey" && c.goal === "e2" && c.xp === 5000, "le téléphone garde son profil après la synchro suivante");
    await pc.evaluate(() => { AA.S.xp = 5300; AA.S.stats[AA.content.questions[40].id] = { n: 1, ok: 1 }; AA.store.save(true); }); await sync(pc);
    await tel.evaluate(() => { AA.S.stats[AA.content.questions[50].id] = { n: 1, ok: 1 }; AA.store.save(true); }); await sync(tel); await sync(pc);
    const x = await S(tel), y = await S(pc); ok(x.xp === 5300 && y.xp === 5300 && x.stats === 14 && y.stats === 14, "travail sur les deux appareils : tout est réuni des deux côtés");
    ok(D.save().length === 1, "un seul fichier sur le Drive");
    ok(x.st.email === "plongeur@example.com" && y.st.email === x.st.email, "le compte Google utilisé est connu sur les deux appareils");
    ok(!tel.errs.length && !pc.errs.length, "aucune erreur JavaScript"); await tel.close2(); await pc.close2();
  },
  "ouvrir un appareil en retard ne fait pas gagner ses vieux réglages": async b => {
    const D = new Drive(), tel = await device(b, D, { native: true }), pc = await device(b, D, { w: 1280 });
    await setup(pc, "Ancien", 100, "n2"); await sync(pc); await sync(tel); await tel.evaluate(() => { AA.S.profile.name = "Nouveau"; AA.S.profile.goal = "n3"; AA.store.save(true); }); await sync(tel);
    const s0 = await pc.evaluate(() => AA.S.savedAt); await pc.waitForTimeout(30); await pc.reload(); await ready(pc); await pc.waitForTimeout(1500);
    const r = await S(pc); ok(r.name === "Nouveau" && r.goal === "n3", "rouvrir le PC récupère les derniers réglages du téléphone : " + [r.name, r.goal]); ok(s0 > 0, "date de sauvegarde présente");
    await tel.close2(); await pc.close2();
  },
  "synchro automatique pendant un quiz": async b => {
    const D = new Drive(), tel = await device(b, D, { native: true }); await setup(tel, "Geo", 700); await sync(tel);
    await tel.evaluate(() => { AA.quiz.start("drill", AA.content.questions.filter(q => q.c && !q.gen).slice(0, 5), { title: "T", back: "home" }); });
    await tel.waitForSelector(".choice[data-ci]"); await tel.click(".choice[data-ci='0']"); await tel.waitForSelector("#nextq"); await tel.evaluate(() => { document.querySelector("#view").insertAdjacentHTML("beforeend", "<i id=moi></i>"); });
    const rem = D.data(); rem.xp = 2222; rem.savedAt = Date.now(); D.save()[0].body = JSON.stringify(rem);
    await tel.evaluate(() => AA.sync.now(false));
    ok(await tel.evaluate(() => !!document.querySelector("#moi") && !!document.querySelector("#nextq")), "l'écran du quiz n'est pas redessiné, la correction reste affichée");
    ok((await S(tel)).xp >= 2222, "les données du Drive sont bien fusionnées");
    await tel.click("#nextq"); await tel.waitForSelector(".choice[data-ci]"); ok(!tel.errs.length, "le quiz continue normalement " + tel.errs.join()); await tel.close2();
  },
  "fichiers Drive en double ou à la corbeille": async b => {
    const D = new Drive(), tel = await device(b, D, { native: true }); await setup(tel, "Geo", 1500); await sync(tel);
    const o = D.data(); o.xp = 3000; o.stats = { zz: { n: 1, ok: 1 } }; D.add(FILE, JSON.stringify(o)); await sync(tel); const r = await S(tel);
    ok(r.xp === 3000 && r.stats === 13 && D.save().length === 1 && D.data().xp === 3000, "deux fichiers : réunis en un seul, rien de perdu");
    D.save()[0].trashed = true; await sync(tel); ok(D.save().length === 1 && D.data().xp === 3000, "fichier mis à la corbeille : un nouveau est créé (on n'écrit pas dans la corbeille)");
    D.add(FILE, "{abîmé"); const n = D.save().length; ok(await sync(tel) === false && D.save().length === n && (await S(tel)).st.err === "format", "doublon illisible : rien n'est effacé, erreur claire"); await tel.close2();
  },
  "jetons Google": async b => {
    const D = new Drive(), tel = await device(b, D, { native: true }), pc = await device(b, D, { w: 1280 }); await setup(tel, "Geo", 1500); await sync(tel); await setup(pc, "Geo", 10); await sync(pc);
    D.tokens.clear(); ok(await tel.evaluate(() => AA.sync.now(false)) && (await tel.evaluate(() => __calls.includes("clear"))), "jeton refusé par Google : oublié puis redemandé en silence");
    await pc.evaluate(() => AA.sync.disconnect()); ok(!(await pc.evaluate(() => __calls.includes("revoke"))), "déconnecter le PC ne retire pas l'autorisation du téléphone"); ok(await sync(tel), "le téléphone continue de synchroniser");
    await pc.evaluate(() => { __cfg.noScope = 1; }); D.scopeOk = false; ok(await sync(pc) === false && (await pc.evaluate(() => AA.sync.errKind())) === "scope", "case Drive non cochée chez Google : raison « droit Drive »"); await tel.close2(); await pc.close2();
  },
  "Google refuse l'appli Android : passage par le navigateur": async b => {
    const D = new Drive(), tel = await device(b, D, { native: true, cfg: { native: "non" } }); await setup(tel, "Geo", 1500);
    ok(await sync(tel) && D.data().xp === 1500, "la voie navigateur synchronise");
    await tel.evaluate(() => { AA.S.xp = 1600; AA.store.save(true); __calls.length = 0; }); await expire(tel); D.tokens.clear();
    await tel.reload(); await ready(tel); await tel.waitForTimeout(600);
    const s = await S(tel); ok(s.st.stale === true, "jeton d'une heure expiré : l'appli le sait (plus de « synchro active » trompeur)");
    ok(await tel.evaluate(() => AA.sync.bannerWanted(Date.now() + 9e7, "#/home", false)), "la pastille « Reprendre » est proposée sur Android aussi");
    await tel.evaluate(() => { __calls.length = 0; }); ok(await sync(tel) && D.data().xp === 1600 && (await tel.evaluate(() => __calls.join())).replace("silent,", "") === "web", "« Reprendre » ouvre directement le navigateur, sans refaire la fenêtre qui échoue");
    await tel.close2();
  },
  "lien de retour du navigateur : seulement si on l'a demandé": async b => {
    const D = new Drive(), p = await device(b, D, { native: true }); await setup(p, "Geo", 40);
    const essai = async ago => { await p.evaluate(async ago => { AA.sync.disconnect(); if (ago != null) { const o = JSON.parse(localStorage.getItem("abysse-sync") || "{}"); o.webAt = Date.now() - ago; localStorage.setItem("abysse-sync", JSON.stringify(o)); } }, ago);
      const c = p.context(); if (!p.lien) { p.lien = 1; await c.addInitScript(() => { window.Capacitor.Plugins.DriveAuth.takeWeb = async () => ({ accessToken: "jeton-du-lien", expiresIn: "3600" }); }); }
      await p.reload(); await ready(p); await p.waitForTimeout(700); return p.evaluate(() => AA.sync.linked()); };
    ok(await essai(null) === false, "jeton arrivé sans demande : refusé (sinon un lien piégé brancherait l'appli sur le Drive d'un autre)");
    ok(await essai(60e3) === true, "demandé il y a 1 min : accepté"); ok(await essai(36e5) === false, "demandé il y a 1 h : refusé"); await p.close2();
  },
  "règles de fusion": async b => {
    const p = await device(b, new Drive(), { w: 1280 });
    const r = await p.evaluate(() => {
      const mk = o => AA.store.parse(Object.assign({ schema: 4, xp: 100, profile: { onboarded: true } }, o)), M = AA.store.merge;
      const vieux = mk({ savedAt: 1, stats: { q: { n: 1, ok: 0 }, z: { n: 5, ok: 5 } }, errors: { q: 1 }, minis: { a: { best: 90, tries: 1, won: "2026-01-01" } }, nstat: { k: { h: "111", n: 3, ok: 3, d: "2026-01-01" } }, reports: [{ id: "r1" }] });
      const neuf = mk({ savedAt: 2, stats: { q: { n: 2, ok: 1 }, z: { n: 1, ok: 0 } }, errors: { z: 1 }, minis: { b: { best: 80, tries: 2, won: "2026-02-01" } }, nstat: { k: { h: "0", n: 1, ok: 0, d: "2026-02-01" }, m: { h: "1", n: 1, ok: 1, d: "2026-02-01" } }, reports: [{ id: "r2" }] });
      return [M(vieux, neuf), M(neuf, vieux)].map(m => ({ err: Object.keys(m.errors).join(), minis: Object.keys(m.minis).sort().join(), k: m.nstat.k.n, m: !!m.nstat.m, rep: m.reports.length }));
    });
    r.forEach((x, i) => ok(x.err === "" && x.minis === "a,b" && x.k === 3 && x.m && x.rep === 2, "sens " + (i + 1) + " : erreurs corrigées qui ne reviennent pas, gardiens, notions et signalements réunis " + JSON.stringify(x)));
    const w = await p.evaluate(() => { const S = AA.S, P = AA.S.profile; AA.S.stats.zz = { n: 1, ok: 1 }; const m = AA.store.merge(S, AA.store.parse(AA.store.exportText())); m.xp = 77; AA.store.adopt(m); return S === AA.S && P === AA.S.profile && S.xp === 77 && !!S.stats.zz; });
    ok(w, "adoption : le même objet d'état est gardé (un quiz en cours continue d'écrire au bon endroit)"); await p.close2();
  },
  "vraie vie : 6 allers-retours aléatoires": async b => {
    const D = new Drive(), tel = await device(b, D, { native: true }), pc = await device(b, D, { w: 1280 }); await setup(tel, "Geo", 100); await sync(tel); await sync(pc);
    const vus = new Set(); let k = 60;
    for (let i = 0; i < 6; i++) for (const d of [tel, pc]) {
      const ids = await d.evaluate(k => AA.content.questions.slice(k, k + 3).map(q => { AA.game.record(q, true); return q.id; }), k); k += 3; ids.forEach(x => vus.add(x)); await d.evaluate(() => AA.store.save(true));
      if ((i + (d === pc ? 1 : 0)) % 3) await sync(d); /* parfois on oublie de synchroniser */
    }
    await sync(tel); await sync(pc); await sync(tel);
    const miss = async d => d.evaluate(l => l.filter(id => !AA.S.stats[id]).length, [...vus]);
    ok(await miss(tel) === 0 && await miss(pc) === 0 && D.save().length === 1, vus.size + " réponses données en alternance : aucune perdue, un seul fichier");
    const e = d => d.evaluate(() => AA.store.empreinte(AA.S)); await sync(pc); ok(await e(tel) === await e(pc), "les deux appareils finissent identiques");
    const n = D.log.filter(l => /^PATCH/.test(l)).length; await sync(tel); await sync(pc); ok(D.log.filter(l => /^PATCH/.test(l)).length === n, "rien de neuf : rien n'est réécrit sur le Drive"); await tel.close2(); await pc.close2();
  },
  "messages d'erreur": async b => {
    const D = new Drive(), p = await device(b, D, { native: true, cfg: { native: "non", web: "non" } }); await setup(p, "Geo", 50);
    const kind = async (code, msg) => { await p.evaluate(([c, m]) => { AA.sync.disconnect(); __cfg.code = c; __cfg.msg = m; }, [code, msg]); await sync(p); return p.evaluate(() => AA.sync.errKind()); };
    ok(await kind("10", "ApiException: 10: This android application is not registered to use OAuth2.0, please confirm the package name and SHA-1") === "config", "« application is not registered » = réglage Google, pas « hors ligne »");
    ok(await kind("CANCELLED", "Fenêtre Google fermée ou refusée (code 0, après 900 ms)") === "cancel", "fenêtre fermée = annulé"); ok(await kind("7", "ApiException: 7: NETWORK_ERROR") === "network", "vraie erreur réseau = réseau"); await p.close2();
  }
};
(async () => {
  await new Promise(r => server.listen(8790, r)); const b = await chromium.launch(), only = process.argv.slice(2).join(" ").toLowerCase();
  /* Scénarios indépendants (chacun son Drive et ses contextes) : 4 à la fois. */
  const todo = Object.entries(TESTS).filter(([n]) => !only || n.toLowerCase().includes(only));
  await Promise.all(Array.from({ length: 4 }, async () => { for (let x; (x = todo.shift());) { const buf = []; await ALS.run(buf, async () => { try { await x[1](b); } catch (e) { ok(false, "exception : " + String(e.message).split("\n").slice(0, 3).join(" ")); } }); console.log("• " + x[0] + "\n" + buf.join("\n")); } }));
  await b.close(); server.close(); console.log(`\n${good} réussis, ${bad} échecs`); process.exit(bad ? 1 : 0);
})();
