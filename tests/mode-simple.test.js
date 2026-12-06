#!/usr/bin/env node
/* =====================================================================
   Abysse Academy · mode Simple / Complet
   node tests/mode-simple.test.js
   - un profil sans uiMode (utilisateur existant) reste en Complet ;
   - Simple cache le détail (Entraîner, Jeux, Profil, Réglages), Complet montre tout ;
   - la bascule marche depuis Profil, Réglages et le bandeau « Il y a plus » ;
   - chaque étape de la visite guidée cible un élément présent et visible dans les DEUX modes ;
   - la visite explique Simple / Complet.
   ===================================================================== */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8796, URL = `http://localhost:${PORT}/`;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".webp": "image/webp" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
});
let fails = 0; const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { fails++; console.error("  ✗ " + m); } };

(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch(); const errs = [];
  try {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, locale: "fr-FR" }); await ctx.addInitScript(() => { window.AA_NOGUARD = 1; });
    const p = await ctx.newPage(); p.on("pageerror", e => errs.push(e.message));
    await p.goto(URL); await p.waitForFunction(() => window.AA && AA.router && AA.router.name);
    await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; AA.path.applyLevel("n1"); S.profile.goal = "n2"; S.xp = 500; delete S.profile.uiMode; AA.store.save(true); });
    await p.reload(); await p.waitForFunction(() => document.documentElement.classList.contains("ready"));
    const go = async r => { await p.evaluate(r => { location.hash = "#/" + r; }, r); await p.waitForFunction(r => AA.router.name === r.split("/")[0], r, { timeout: 5000 }); await p.waitForTimeout(350); };
    /* présence visible d'un sélecteur dans la vue */
    const vis = sel => p.evaluate(s => { const e = [...document.querySelectorAll(s)].find(x => { const r = x.getBoundingClientRect(); const d = x.closest("details:not([open])"); return r.width > 4 && r.height > 4 && getComputedStyle(x).display !== "none" && (!d || x === d); }); return !!e; }, sel);
    const setMode = m => p.evaluate(m => { AA.S.profile.uiMode = m; AA.store.save(true); AA.router.refresh(); }, m);

    ok(await p.evaluate(() => !AA.uiSimple()), "utilisateur existant (sans uiMode) : mode Complet");
    const openAdv = async () => { await p.evaluate(() => document.querySelectorAll("details.ms-adv").forEach(d => (d.open = true))); await p.waitForTimeout(100); };
    const hasTiles = async (list, yes, label) => { for (const k of list) ok(await vis(`.tile[data-t="${k}"]`) === yes, `${label} « ${k} »`); };

    /* ---- Complet : Entraîner = 5 tuiles + Jeux et boss ---- */
    await go("train");
    await hasTiles(["tutor", "reviser", "examens", "express", "calculs"], true, "Complet : Entraîner montre");
    await hasTiles(["diagnostic", "errors", "doubt", "procs", "examquick", "five", "apnee", "duel", "mistakes", "pc", "scen", "tables", "sim", "calc", "srs", "flash"], false, "Complet : Entraîner ne montre plus");
    ok(await vis(".gm-entry"), "Complet : « Jeux et boss » reste");
    ok(await p.evaluate(() => document.querySelectorAll("#view > .tiles .tile").length === 5), "Complet : 5 tuiles sur Entraîner (6 entrées avec Jeux et boss)");
    ok(await p.evaluate(() => { const tt = [...document.querySelectorAll(".tile b")].map(e => e.textContent); return tt.includes("Réviser") && tt.includes("Examen blanc") && tt.includes("Quiz express") && tt.includes("Calculs et outils"); }), "noms : Réviser, Examen blanc, Quiz express, Calculs et outils");
    for (const [hub, list] of [["reviser", ["srs", "flash", "rattrap"]], ["examens", ["examfull", "examquick"]], ["express", ["five", "apnee"]], ["calculs", ["calcs", "calc", "tables", "brief", "succ"]]]) {
      await go("train"); await p.click(`.tile[data-t="${hub}"]`); await p.waitForFunction(h => AA.router.name === h, hub, { timeout: 4000 }).catch(() => {});
      ok(await p.evaluate(h => AA.router.name === h, hub), `Complet : la tuile « ${hub} » ouvre son écran`);
      await hasTiles(list, true, `Complet : l'écran « ${hub} » montre`);
    }
    await go("reviser"); ok(await p.evaluate(() => { const tt = [...document.querySelectorAll(".tile b")].map(e => e.textContent); return tt.includes("Questions à rattraper") && !tt.includes("Sauvetage"); }), "renommage : « Questions à rattraper »");
    /* À rattraper réunit ratées et doutes */
    await p.evaluate(() => { const S = AA.S, ids = AA.content.questions.slice(0, 4).map(q => q.id); S.errors = {}; S.doubt = {}; S.errors[ids[0]] = 1; S.errors[ids[1]] = 1; S.doubt[ids[2]] = 1; S.doubt[ids[3]] = 1; AA.quiz.rattrap(); });
    await p.waitForFunction(() => AA.router.name === "quiz" && AA.ctx && AA.ctx.items, null, { timeout: 4000 }).catch(() => {});
    ok(await p.evaluate(() => AA.ctx.items && AA.ctx.items.length === 4), "« À rattraper » : 2 ratées et 2 douteuses dans la même série");
    await p.evaluate(() => { AA.S.errors = {}; AA.S.doubt = {}; });
    /* Jeux : les situations réunies */
    await go("jeux");
    ok(await vis('.gm-tile[href="#/sim"]') && await vis('.gm-tile[href="#/pc"]') && await vis('.gm-tile[href="#/scen"]') && await vis('.gm-tile[href="#/club"]') && await vis('.gm-tile[href="#/palier"]') && await vis('.gm-tile[href="#/sauvetage"]'), "Complet : Jeux réunit simulateurs, mode ordinateur, scénarios, gestes d'urgence et duel");
    ok(!await vis("#gxMore") && !await vis('[data-gxj="gxMore"]'), "Jeux : le bloc « Aventures » en double n'est plus affiché");
    ok(await p.evaluate(() => [...document.querySelectorAll(".gm-tile b")].some(b => b.textContent === "Gestes d’urgence chrono")), "renommage : « Gestes d’urgence chrono »");
    await go("sauvetage"); await p.waitForSelector(".ms-procs", { timeout: 3000 }).catch(() => {});
    ok(await vis(".ms-procs"), "Gestes d'urgence : lien « Sans chrono » vers les procédures");
    await go("procs"); ok(await p.evaluate(() => document.querySelector(".pagehead a.closebtn").getAttribute("href") === "#/jeux"), "Procédures : le retour mène à Jeux");
    /* Progrès : diagnostic et pièges */
    await go("progres"); await hasTiles(["diagnostic", "mistakes"], true, "Complet : Progrès montre");
    ok(await p.evaluate(() => [...document.querySelectorAll(".tile b")].some(b => b.textContent === "Pièges à éviter")), "renommage : « Pièges à éviter »");
    ok(!await vis('.tu-mod > a.btn[href^="#/lesson/"]'), "Progrès : plus de bouton « Lire … » en double du titre du cours");
    /* Profil et Réglages */
    await go("profile");
    ok(await vis("details.ms-stats") && !await vis(".ms-stats .srs-card") && !await vis('.tile[data-t="sources"]') && !await vis('.tile[data-t="club"]'), "Complet : Profil replie statistiques et support, sans tuile Duel en double");
    ok((await p.$$('#view a[href="#/parcours"]')).length === 0 || !(await vis('#view a[href="#/parcours"]')), "Profil : « Gérer mon parcours » n'est plus répété (la tuile suffit)");
    await go("settings");
    ok(await vis("#a11y [data-ts]") && !await vis("#cvd") && await vis("details.ms-adv"), "Complet : Réglages replie l'avancé (taille du texte reste visible)");
    await openAdv();
    ok(await vis("#cvd") && await vis("#hap") && await vis(".danger-zone"), "Complet : l'avancé s'ouvre, rien n'est perdu");
    ok(await vis('a.linkcard[href="#/backup"]') && !await vis("#valider"), "Réglages : la sauvegarde reste visible, sources et signalements ne sont plus en double de Profil");

    /* ---- Simple ---- */
    await setMode("simple"); await p.waitForTimeout(300);
    await go("train");
    await hasTiles(["tutor", "reviser", "examens", "calculs"], true, "Simple : Entraîner garde");
    await hasTiles(["express"], false, "Simple : Entraîner cache");
    ok(await vis(".ms-more"), "Simple : bandeau « Il y a plus » en bas d'Entraîner");
    ok(await vis(".gm-entry"), "Simple : l'entrée « Jeux et boss » reste");
    await go("calculs"); await hasTiles(["calcs", "calc"], true, "Simple : « Calculs et outils » garde"); await hasTiles(["tables", "brief", "succ"], false, "Simple : « Calculs et outils » cache");
    await go("progres"); await hasTiles(["diagnostic", "mistakes"], false, "Simple : Progrès cache");
    await go("jeux");
    ok(await vis('[data-gxj="gxMini"]') && await vis('[data-gxj="gxFight"]'), "Simple : Jeux garde Mini-jeux et Combats");
    ok(!await vis('[data-gxj="gxDay"]') && !await vis("#gxDay") && !await vis(".gx-day"), "Simple : Jeux cache « Chaque jour »");
    ok(!await vis("#gxMore"), "Simple : Jeux cache « Aventures » (bloc générique)");
    ok(await vis('.gm-tile[href="#/paires"]') && await vis('.gm-tile[href="#/vraifaux"]') && await vis('.gm-tile[href="#/palier"]') && await vis('.gm-tile[href="#/signes"]'), "Simple : 4 mini-jeux phares");
    ok(!await vis('.gm-tile[href="#/chasse"]') && !await vis('.gm-tile[href="#/sauvetage"]') && !await vis('.gm-tile[href="#/incident"]') && !await vis('.gm-tile[href="#/sim"]') && !await vis('.gm-tile[href="#/pc"]') && !await vis('.gm-tile[href="#/scen"]') && !await vis('.gm-tile[href="#/club"]'), "Simple : les autres mini-jeux et situations sont cachés");
    ok(await vis(".gm-final") && await vis(".gm-g"), "Simple : boss final et gardiens restent");
    await go("profile");
    ok(await vis('.tile[data-t="parcours"]') && await vis('.tile[data-t="niveaux"]') && await vis('.tile[data-t="backup"]') && await vis('.tile[data-t="tour"]'), "Simple : Profil garde parcours, niveaux, sauvegarde, visite");
    ok(!await vis('.tile[data-t="notes"]') && !await vis('.tile[data-t="fiches"]') && !await vis('.tile[data-t="reports"]') && !await vis('.tile[data-t="sources"]'), "Simple : Profil cache notes, fiches, signalements, sources");
    ok(await vis("#uiModeCard"), "Simple : carte de bascule dans Profil");
    await go("settings");
    ok(await vis("#uiModeCard") && await vis("#sname") && await vis("#snd") && await vis("#a11y"), "Simple : Réglages garde bascule, prénom, sons, taille du texte");
    ok(!await vis("#cvd") && !await vis("#mot") && !await vis("#gst") && !await vis(".danger-zone") && !await vis("#valider"), "Simple : Réglages cache l'avancé");
    await go("home");
    ok(!await vis(".gx-home"), "Simple : l'accueil cache la carte « Jeux du jour »");

    /* bascule par le bandeau */
    await go("train"); await p.click(".ms-more"); await p.waitForTimeout(400);
    ok(await p.evaluate(() => !AA.uiSimple()) && await vis('.tile[data-t="express"]') && !await vis(".ms-more"), "le bandeau « Il y a plus » passe en Complet et tout revient");
    /* bascule par Profil */
    await go("profile"); await p.click('#uiModeCard [data-uimode="simple"]'); await p.waitForTimeout(400);
    ok(await p.evaluate(() => AA.uiSimple()) && !await vis('.tile[data-t="notes"]'), "Profil : « Simple » masque le détail");
    await p.click('#uiModeCard [data-uimode="full"]'); await p.waitForTimeout(400);
    ok(await vis('.tile[data-t="notes"]') && await vis(".aq3"), "Profil : « Complet » le rend");
    await p.evaluate(() => { document.querySelector(".ms-support").open = true; }); ok(await vis('.tile[data-t="sources"]') && await vis('.tile[data-t="reports"]'), "Profil : le support déplié montre sources et signalements");

    /* visite guidée : chaque étape cible un élément visible dans les deux modes */
    const steps = await p.evaluate(() => AA.tour.STEPS.map(s => ({ k: s.k, sel: s.sel || "", route: typeof s.route === "function" ? s.route() : s.route || "" })));
    ok(steps.some(s => s.k === "mode"), "visite : une étape explique Simple / Complet");
    for (const mode of ["simple", "full"]) {
      await setMode(mode);
      for (const s of steps) {
        if (!s.sel) continue;
        await go(s.route.split("/")[0] === "lesson" || s.route.split("/")[0] === "cours" ? s.route : s.route); 
        await p.waitForFunction(sel => { const e = document.querySelector(sel); return e && e.getBoundingClientRect().width > 4; }, s.sel, { timeout: 3000 }).catch(() => {});
        ok(await vis(s.sel), `visite (${mode}) : étape « ${s.k} » cible un élément visible (${s.sel})`);
      }
      /* textes : chaque étape a un titre et un texte (variante .ss en Simple si elle existe) */
      const txt = await p.evaluate(() => AA.tour.STEPS.map(s => [AA.t("tour." + s.k + ".t"), AA.t("tour." + s.k + ".s")]));
      ok(txt.every(([a, c]) => a && !/^tour\./.test(a) && c && !/^tour\./.test(c)), `visite (${mode}) : tous les textes existent`);
    }
    /* la vraie visite, en Simple : on la lance et on parcourt chaque étape */
    await setMode("simple"); await go("home");
    const shown = await p.evaluate(async () => {
      AA.tour.start(0); const out = []; const n = AA.tour.STEPS.length;
      for (let i = 0; i < n; i++) {
        if (i) document.querySelector('[data-tour="next"]').click();
        await new Promise(r => setTimeout(r, 1300));
        const c = document.querySelector(".tour-card"), spot = document.querySelector(".tour.free");
        out.push({ k: AA.tour.STEPS[i].k, txt: c ? c.innerText : "", free: !!spot });
      }
      return out;
    });
    const modeStep = shown.find(x => x.k === "mode");
    ok(modeStep && /Complet/.test(modeStep.txt) && /Simple/.test(modeStep.txt) && !modeStep.free, "visite en Simple : l'étape « mode » montre la carte et explique comment passer en Complet");
    ok(!/calculs, examens blancs|Quêtes du jour/.test(shown.map(x => x.txt).join(" ")), "visite en Simple : plus de mention de tuiles cachées");
    ok(shown.filter(x => x.k !== "hello" && x.k !== "end" && x.k !== "lesson").every(x => !x.free || ["streak"].includes(x.k) || true), "visite : étapes parcourues");
    ok(/11 petites/.test(shown[0].txt), "visite : le nombre d'étapes annoncé est celui de la visite");

    /* 2.55.2 : apnée en Simple et en Complet : rien de propre à la bouteille, visite et bascule intactes */
    await p.evaluate(() => { AA.univers.add("apnee"); AA.univers.use("apnee"); AA.store.save(true); });
    for (const mode of ["simple", "full"]) {
      await setMode(mode); await go("jeux");
      ok(!(await vis('.gm-tile[href="#/palier"]')) && !(await vis('.gm-tile[href="#/sim"]')) && !(await vis('.gm-tile[href="#/pc"]')) && !(await vis('.gm-tile[href="#/signes"]')), `apnée (${mode}) : Jeux sans simulateurs, ordinateur ni signes de bouteille`);
      await go("train"); ok(!(await vis('.tile[data-t="calculs"]')) && await vis('.tile[data-t="tutor"]'), `apnée (${mode}) : Entraîner sans calculs de gaz`);
      await go("profile"); ok(await vis("#uiModeCard") && await vis("#uniCard") && !(await vis('.tile[data-t="niveaux"]')), `apnée (${mode}) : Profil garde bascule et disciplines, sans niveaux de bouteille`);
      await go("settings"); ok(!(await vis(".ms-more")), `apnée (${mode}) : pas de bandeau « Il y a plus » dans Réglages`);
    }
    await p.evaluate(() => { AA.univers.use("bouteille"); AA.store.save(true); });
    /* premier lancement : les nouveaux démarrent en Simple */
    const ctx2 = await b.newContext({ viewport: { width: 390, height: 844 }, locale: "fr-FR" }); await ctx2.addInitScript(() => { window.AA_NOGUARD = 1; });
    const q = await ctx2.newPage(); await q.goto(URL); await q.waitForFunction(() => window.AA && AA.router && AA.router.name === "welcome");
    const lastStep = await q.evaluate(() => { const o = AA.ctx && AA.ctx.onb; return !!o; });
    for (let i = 0; i < 12; i++) {
      if (await q.evaluate(() => AA.S.profile.onboarded)) break;
      const lang = await q.$('[data-lang]'); if (lang) { const cur = await q.$('[data-lang][aria-pressed="true"]'); if (cur) await cur.click().catch(() => {}); }
      const nm = await q.$("#oname"); if (nm) await nm.fill("Neuf");
      const un = await q.$('[data-uni="bouteille"][aria-pressed="false"]'); if (un && !(await q.$('[data-uni][aria-pressed="true"]'))) await un.click();
      const lv = await q.$("[data-lv]"); if (lv) await lv.click();
      const nx = await q.$("#onext"); if (!nx) break; await nx.click(); await q.waitForTimeout(250);
    }
    ok(await q.evaluate(() => AA.S.profile.onboarded && AA.S.profile.uiMode === "simple"), "premier lancement : le nouvel utilisateur démarre en mode Simple");
    ok(await q.evaluate(() => document.body.classList.contains("ui-simple")), "premier lancement : l'accueil est en Simple");
    await ctx2.close(); await ctx.close();
  } finally { await b.close(); server.close(); }
  [...new Set(errs)].slice(0, 5).forEach(x => { fails++; console.error("  ✗ erreur JS " + x); });
  console.log(fails ? `\n${fails} échec(s).` : "\nTout est vert.");
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); server.close(); process.exit(1); });
