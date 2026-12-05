#!/usr/bin/env node
/* =====================================================================
   Abysse Academy · tests du contenu (sans navigateur, sans dépendance)
   node tests/content.test.js            vérifie tout
   node tests/content.test.js --update   met à jour l'empreinte des questions
   Vérifie : format des questions, ordre des questions INCHANGÉ (la
   progression y est attachée), calculs générés, glossaire, aventures,
   pièges, aquarium, textes d'interface manquants.
   ===================================================================== */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), crypto = require("crypto");
const ROOT = path.resolve(__dirname, ".."), FILES = require(path.join(ROOT, "js/manifest.js"));
let fails = 0, checks = 0;
const ok = (cond, msg) => { checks++; if (!cond) { fails++; console.error("  ✗ " + msg); } };
const section = s => console.log("• " + s);

/* Contexte minimal : on charge le moteur de contenu et les fichiers de content/ */
const sandbox = { window: {}, console, Intl, Math, Date, JSON, navigator: {}, matchMedia: () => ({ matches: false }) };
sandbox.window = sandbox; vm.createContext(sandbox);
const load = f => vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), sandbox, { filename: f });
["js/core/ns.js", "js/core/i18n.js", "js/core/content.js", "js/core/vrai-faux.js"].forEach(load);
vm.runInContext("AA.game = { mkCalc: null }; AA.S = { profile: {} };", sandbox);
/* mkCalc (game.js) sert aux générateurs : on le charge à part. */
const gameSrc = fs.readFileSync(path.join(ROOT, "js/core/game.js"), "utf8");
const mk = gameSrc.slice(gameSrc.indexOf("G.mkCalc ="), gameSrc.indexOf("\n  };", gameSrc.indexOf("G.mkCalc =")) + 5);
vm.runInContext(`(function(){ const AA = window.AA, u = AA.u, G = AA.game; ${mk} })();`, sandbox);
FILES.js.filter(f => f.startsWith("content/") || f.startsWith("locales/")).forEach(load);
vm.runInContext("AA.content.build()", sandbox);
const AA = sandbox.AA, C = AA.content;

section("Questions");
C.questions.forEach(q => {
  const where = q.id + " « " + String(q.q).slice(0, 40) + " »";
  ok(typeof q.q === "string" && q.q.length > 5, where + " : texte manquant");
  ok(Array.isArray(q.c) && q.c.length >= 2 && q.c.length <= 4, where + " : 2 à 4 choix attendus");
  ok(Number.isInteger(q.a) && q.a >= 0 && q.a < q.c.length, where + " : index de bonne réponse invalide");
  ok(new Set(q.c).size === q.c.length, where + " : choix en double");
  ok(typeof q.e === "string" && q.e.length > 5, where + " : explication manquante");
});
C.modules.forEach(m => ok(m.quiz.length >= 6, m.id + " : au moins 6 questions"));
ok(new Set(C.questions.map(q => q.id)).size === C.questions.length, "identifiants de questions uniques");

section("Vrai ou faux : des affirmations, jamais des questions");
{
  const eligible = C.questions.filter(q => AA.vf.ok(q));
  ok(eligible.length >= 800, "au moins 800 QCM se prêtent au vrai ou faux (" + eligible.length + ")");
  eligible.forEach(q => q.c.forEach((c, i) => {
    const s = AA.vf.say(q, i), where = q.id + " choix " + i;
    ok(AA.vf.isStatement(s), where + " : l’énoncé vrai/faux n’est pas une affirmation : " + s.slice(0, 70));
    ok(s.includes(String(c).replace(/[.]$/, "").replace(/^≈\s*/, "")), where + " : le choix proposé n’apparaît pas dans l’affirmation");
    ok(!/\{\}|undefined|\.\.|…/.test(s), where + " : affirmation mal formée : " + s.slice(0, 70));
  }));
  ok(AA.vf.say(C.qById["n2-pression-6"] || eligible.find(q => q.vfModele), 0).includes("variation relative de pression est la plus forte"), "question de la tranche de pression reformulée en affirmation");
}

section("Mises en situation (2.18)");
{
  ok(C.situs.length >= 25, "au moins 25 mises en situation (" + C.situs.length + ")");
  C.inWorld("n2").forEach(m => ok(C.situs.some(s => s.m === m.id), m.id + " : une mise en situation N2"));
  C.worlds.forEach(w => C.inWorld(w.id).forEach(m => ok(C.situs.some(s => s.m === m.id), w.id + "/" + m.id + " : une mise en situation (2.21)")));
  ok(new Set(C.situs.map(s => s.id)).size === C.situs.length, "identifiants de mises en situation uniques");
  C.situs.forEach(s => {
    const w = "situation " + s.id;
    ok(!!C.byId[s.m], w + " : module " + s.m + " inconnu");
    ok(C.byId[s.m] && C.byId[s.m][s.tab === "approfondir" ? "approfondir" : "essentiel"].includes('data-diagram="situ-' + s.id + '"'), w + " : absente du cours");
    ok(Array.isArray(s.steps) && s.steps.length >= 3 && s.steps.length <= 8, w + " : 3 à 8 étapes");
    (s.steps || []).forEach((st, i) => { ok(typeof st.d === "number" && st.d >= 0 && st.d <= 70, w + " étape " + i + " : profondeur"); ok(st.h && st.p && st.p.length > 30, w + " étape " + i + " : titre et texte"); ok(!st.mood || ["ok", "warn", "bad"].includes(st.mood), w + " étape " + i + " : humeur"); });
    const ts = (s.steps || []).map(st => st.t); if (ts.every(t => typeof t === "number")) ok(ts.every((t, i) => !i || t >= ts[i - 1]), w + " : temps croissants");
    ok(Array.isArray(s.retenir) && s.retenir.length >= 2, w + " : au moins 2 points à retenir");
  });
}

section("Couverture et pertinence des mises en situation (2.45)");
{
  /* Aucun cours n'est volontairement sans mise en situation : même la réglementation
     (n2/regles) et l'organisation (n4-orga, e2-orga) ont une scène concrète.
     Un cours ne pourrait s'en passer que s'il figurait ici AVEC sa justification. */
  const SANS_SITUATION = {};
  C.modules.forEach(m => {
    const n = C.situs.filter(s => s.m === m.id).length;
    ok(n > 0 || SANS_SITUATION[m.id], m.id + " : ni mise en situation ni justification dans SANS_SITUATION");
    ok(!(n > 0 && SANS_SITUATION[m.id]), m.id + " : a une mise en situation, retirer sa justification");
  });
  Object.keys(SANS_SITUATION).forEach(id => ok(C.byId[id] && SANS_SITUATION[id].length > 20, id + " : justification trop courte ou cours inconnu"));
  /* Une situation doit parler du cours où elle est : mots en commun avec son texte (hors balises). */
  const tok = h => new Set((String(h).replace(/<[^>]+>/g, " ").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").match(/[a-z]{5,}/g) || []));
  C.situs.forEach(s => {
    const m = C.byId[s.m], body = (m.essentiel + (m.approfondir || "")).replace(/<figure data-diagram="situ-[^"]+"><\/figure>/g, "");
    const mt = tok(body + " " + m.title + " " + m.quiz.map(q => q.q).join(" ")), st = tok(s.title + " " + s.ctx + " " + s.steps.map(x => x.h + " " + x.p).join(" ") + " " + s.retenir.join(" "));
    const common = [...st].filter(w => mt.has(w)).length;
    ok(common >= 6 && common / st.size >= 0.2 || /^e2-situ-n1$/.test(s.id) && common >= 6, "situation " + s.id + " : trop peu liée au cours « " + m.title + " » (" + common + " mots communs)");
  });
  /* 2e situation pour les sujets distincts que la première ne montre pas. */
  ["n2-accidents-poumons", "n2-materiel-gilet", "n2-mariotte-autonomie", "n2-environnement-pique", "n2-ordi-panne", "n2-deco-altitude", "n3-situ-derivante"].forEach(id => ok(C.situById[id], id + " : situation complémentaire absente"));
}

section("QCM sans indice (2.2.4)");
{
  /* Une question ne doit pas se deviner sans rien connaître : la bonne
     réponse ne doit pas être systématiquement la plus longue, ni écraser
     les autres en longueur, et aucun distracteur ne doit être absurde. */
  var ABSURDE = /couleur (du|des|de son) (bloc|masque|palmes|écran)|le club s.en charge|(^|\s)à rien( du tout)?$|pour (la )?d[ée]cor|faire joli|au hasard|n.importe (où|quoi|comment)|ce n.est pas utile|sans raison|^rien( du tout)?$|barbecue|appareil photo|explose|go[ûu]te|menu du|le prix|la facture|son maillot|(^|\s)crier|huile d.olive|se transforme en eau|par habitude|par tradition|t.énerves|le grondes|l.humilies|dans son dos|3615|la mairie|le café|du café/i;
  const len = s => String(s).length;
  let longest = 0, crushing = [];
  (C.computer || []).forEach(q => (q.c || []).forEach((s, i) => { if (i !== q.a) ok(!ABSURDE.test(String(s)), `${q.id} : choix absurde « ${s} »`); }));
  C.questions.forEach(q => {
    q.c.forEach((s, i) => { if (i !== q.a) ok(!ABSURDE.test(String(s)), `${q.id} : choix absurde « ${s} »`); });
    const a = len(q.c[q.a]), o = Math.max(...q.c.filter((_, i) => i !== q.a).map(len));
    if (a > o) longest++;
    if (a > o * 1.3 && a - o > 8) crushing.push(q.id);
  });
  const share = longest / C.questions.length;
  ok(share <= 0.45, `la bonne réponse est la plus longue dans ${(share * 100).toFixed(0)} % des questions (maxi 45 %)`);
  ok(crushing.length <= C.questions.length * 0.03, `bonne réponse nettement plus longue que les autres dans ${crushing.length} questions : ${crushing.slice(0, 12).join(", ")}`);
  console.log(`  plus longue : ${(share * 100).toFixed(1)} %, nettement plus longue : ${crushing.length}`);
  /* Aventures (2.2.5) : la bonne réaction ne doit être ni toujours la première, ni toujours la plus longue. */
  let first = 0, sLong = 0, nodes = 0;
  C.stories.forEach(s => Object.values(s.nodes).forEach(n => { if (!n.choices || n.choices.length < 2) return; nodes++;
    const gi = n.choices.findIndex(c => c.ok); if (gi === 0) first++;
    const L = n.choices.map(c => len(c.t)), o = Math.max(...L.filter((_, i) => i !== gi)); if (L[gi] > o * 1.15) sLong++;
    n.choices.forEach((c, i) => { if (i !== gi) ok(!ABSURDE.test(c.t), `${s.id} : réaction absurde « ${c.t} »`); }); }));
  ok(nodes === 0 || first / nodes <= 0.5, `aventures : la bonne réaction est la première dans ${first}/${nodes} scènes`);
  ok(nodes === 0 || sLong / nodes <= 0.3, `aventures : la bonne réaction est nettement la plus longue dans ${sLong}/${nodes} scènes`);
}

section("Pourquoi cette réponse est fausse (2.56)");
{
  const W = C.why || {}, byId = {}; C.questions.concat(C.mix || []).forEach(q => (byId[q.id] = q));
  let n = 0;
  Object.keys(W).forEach(id => {
    const q = byId[id]; ok(q && !q.type, `pourquoi-faux : question ${id} inconnue ou pas un QCM`); if (!q || q.type) return; n++;
    q.c.forEach((_, i) => { if (i === q.a) ok(!W[id][i], `${id} : la bonne réponse (${i}) ne doit pas avoir d’explication d’erreur`); else ok(W[id][i] && W[id][i].length >= 15 && W[id][i].length <= 260, `${id} : choix ${i} sans explication ou longueur hors 15–260 caractères`); });
    Object.keys(W[id]).forEach(k => ok(+k < q.c.length, `${id} : indice ${k} hors des choix`));
  });
  /* 2.60 : tous les mondes, FR et EN. PENDING = mondes pas encore couverts (à vider). */
  const PENDING = ["rifap", "e1", "n3", "n4", "e2", "nitrox", "ap-init", "ap-a1", "ap-a2", "ap-rifaa", "ap-a3", "ap-a4", "n2"];
  const WE = C.whyEn || {};
  Object.keys(WE).forEach(id => { const q = byId[id]; if (!q) return; q.c.forEach((_, i) => { if (i !== q.a && W[id] && W[id][i]) ok(WE[id][i] && WE[id][i].length >= 15 && WE[id][i].length <= 260, `${id} : choix ${i} sans explication EN ou longueur hors 15–260`); }); });
  const all = C.questions.concat(C.mix || []).filter(q => !q.type && !PENDING.includes(q.world));
  const missing = all.filter(q => !W[q.id] || !WE[q.id] || q.c.some((_, i) => i !== q.a && (!W[q.id][i] || !WE[q.id][i]))).map(q => q.id);
  ok(missing.length === 0, `${missing.length} QCM sans explication par réponse (FR+EN) : ${missing.slice(0, 10).join(", ")}`);
  console.log(`  ${n} questions expliquées réponse par réponse`);
}

var ABSURDE2 = /barbecue|faire joli|au hasard|n.importe (où|quoi)/i;
section("Ordre des questions (progression)");
const FP = path.join(__dirname, "question-ids.json");
const now = {}; C.questions.forEach(q => (now[q.id] = crypto.createHash("sha1").update(q.q).digest("hex").slice(0, 10)));
if (process.argv.includes("--update") || !fs.existsSync(FP)) { fs.writeFileSync(FP, JSON.stringify(now, null, 0).replace(/,"/g, ',\n"') + "\n"); console.log("  empreinte enregistrée (" + Object.keys(now).length + " questions)"); }
else {
  const before = JSON.parse(fs.readFileSync(FP, "utf8"));
  Object.keys(before).forEach(id => {
    ok(id in now, `question ${id} supprimée : la progression qui y est attachée serait perdue`);
    if (id in now && now[id] !== before[id]) console.warn(`  ! ${id} : texte modifié (normal si c’est une correction ; si l’ordre a changé, c’est une erreur). Lance --update après vérification.`);
  });
}

section("Calculs générés");
Object.entries(C.generators).forEach(([k, g]) => {
  ok(C.byId[g.m], `générateur ${k} : module ${g.m} inconnu`);
  for (let i = 0; i < 60; i++) {
    let q; try { q = g.make(); } catch (e) { ok(false, `générateur ${k} : erreur ${e.message}`); break; }
    ok(q && q.c && q.c.length >= 3 && q.a >= 0 && q.a < q.c.length, `générateur ${k} : QCM invalide`);
    ok(q && new Set(q.c).size === q.c.length, `générateur ${k} : choix en double (${q && q.c.join(" | ")})`);
    ok(q && !q.c.some(x => /NaN|Infinity|undefined/.test(x)), `générateur ${k} : valeur invalide (${q && q.c.join(" | ")})`);
  }
});

section("Flashcards");
ok(new Set(C.cards.map(c => c.id)).size === C.cards.length, "identifiants de cartes uniques");
C.cards.forEach(c => ok(C.byId[c.m] && c.f && c.b, `carte ${c.id} incomplète ou module inconnu`));

section("Glossaire");
C.glossary.forEach(g => {
  ok(g.t && g.d && g.d.length > 20, `terme ${g.id} : définition trop courte`);
  ok(!g.m || C.byId[g.m], `terme ${g.id} : module ${g.m} inconnu`);
  (g.see || []).forEach(s => ok(C.glossById[s], `terme ${g.id} : voir aussi ${s} inconnu`));
  ok(!g.dg || C.diagrams[g.dg], `terme ${g.id} : schéma ${g.dg} inconnu`);
});

section("Procédures d’urgence (gestes dans l’ordre)");
{
  const P = C.procs || [], ids = new Set(), W = new Set();
  ok(P.length >= 18, `${P.length} procédures (mini 18)`);
  P.forEach(p => {
    ok(!ids.has(p.id), `procédure ${p.id} en double`); ids.add(p.id);
    ok(C.byId[p.m], `procédure ${p.id} : thème ${p.m} inconnu`); if (C.byId[p.m]) W.add(C.byId[p.m].world);
    const fl = p.steps.reduce((a, g) => a.concat(Array.isArray(g) ? g : [g]), []);
    ok(fl.length >= 5, `procédure ${p.id} : ${fl.length} gestes (mini 5)`);
    ok((p.extra || []).length >= 4, `procédure ${p.id} : ${(p.extra || []).length} pièges (mini 4)`);
    ok(new Set(fl.concat(p.extra)).size === fl.length + p.extra.length, `procédure ${p.id} : geste en double`);
    ok(p.q && p.e && p.title, `procédure ${p.id} : question, titre ou explication manquant`);
    p.extra.forEach(x => ok(!ABSURDE.test(x), `procédure ${p.id} : piège absurde « ${x} »`));
    /* Anti-indice : les pièges ne doivent pas être nettement plus courts ou plus longs que les bons gestes. */
    const avg = l => l.reduce((a, x) => a + x.length, 0) / l.length, r = avg(p.extra) / avg(fl);
    ok(r > .6 && r < 1.5, `procédure ${p.id} : longueur des pièges trop différente (${r.toFixed(2)})`);
  });
  C.worlds.filter(w => !w.soon && C.inWorld(w.id).length).forEach(w => ok(W.has(w.id), `aucune procédure d’urgence pour ${w.short}`));
}

section("Sigles définis (2.6.1)");
{
  /* Tout sigle d'une question, d'une réponse ou d'une explication doit être
     développé dans content/fr/sigles.js (affiché dans « De quoi parle la question ? »). */
  const S = (C.sigles || []).map(s => new RegExp(s[1], "g")), OKW = new Set(C.siglesOk || []);
  const LV = /^(?:[NE][1-5]|MF[12]|GP|EANx?|O[2₂]|N[2₂])$/;
  const missing = {};
  const scan = (txt, where) => {
    const s = String(txt || ""), covered = [];
    S.forEach(re => { re.lastIndex = 0; let m; while ((m = re.exec(s))) covered.push([m.index, m.index + m[0].length]); });
    const re = /\b[A-Z][A-Z0-9]+\b|\bPp ?[A-Z]/g; let m;
    while ((m = re.exec(s))) {
      const w = m[0]; if (OKW.has(w) || LV.test(w)) continue;
      if (covered.some(([a, b]) => m.index >= a && m.index < b)) continue;
      (missing[w] = missing[w] || []).push(where);
    }
  };
  C.questions.forEach(q => { scan(q.q, q.id); (q.c || []).forEach(x => scan(x, q.id)); scan(q.e, q.id); });
  (C.procs || []).forEach(p => [p.q, p.e].concat(p.steps.flat(), p.extra).forEach(x => scan(x, p.id)));
  Object.keys(missing).forEach(w => ok(false, `sigle « ${w} » non défini (${missing[w].slice(0, 3).join(", ")}${missing[w].length > 3 ? "…" : ""})`));
  ok((C.sigles || []).length >= 30, `${(C.sigles || []).length} sigles définis`);
  (C.sigles || []).forEach(s => ok(s[2] && s[3] && s[3].length > 20, `sigle ${s[0]} : définition incomplète`));
}

section("Aventures");
C.stories.forEach(s => {
  ok(s.nodes[s.start], `${s.id} : scène de départ absente`);
  const seen = new Set(), stack = [s.start];
  while (stack.length) { const id = stack.pop(); if (seen.has(id)) continue; seen.add(id); const n = s.nodes[id]; if (!n) { ok(false, `${s.id} : scène ${id} absente`); continue; } (n.choices || []).forEach(c => c.go && stack.push(c.go)); if (n.calc && n.calc.go) stack.push(n.calc.go); if (n.rescue) [n.rescue.go, n.rescue.fail].forEach(g => g && stack.push(g)); Object.values(n.when || {}).forEach(g => stack.push(g)); }
  ok(Object.keys(s.nodes).every(id => seen.has(id)), `${s.id} : scènes inaccessibles`);
  ok([...seen].some(id => s.nodes[id] && s.nodes[id].end), `${s.id} : pas de fin atteignable`);
  Object.entries(s.nodes).forEach(([id, n]) => {
    if (n.end) return;
    if (n.calc) { /* 2.14 : scène de calcul à taper */
      const k = n.calc; ok(typeof k.a === "number" && isFinite(k.a), `${s.id}/${id} : réponse du calcul absente`); ok(k.e && k.e.length > 30, `${s.id}/${id} : explication du calcul absente`);
      ok(k.go && s.nodes[k.go], `${s.id}/${id} : le calcul doit mener quelque part`); ok(!k.m || C.byId[k.m], `${s.id}/${id} : module ${k.m} inconnu`); ok(!n.choices, `${s.id}/${id} : calcul ET choix`);
      ok(k.e.includes(String(k.a).replace(".", ",")), `${s.id}/${id} : l’explication doit donner le résultat ${k.a}`);
      return;
    }
    if (n.rescue) { /* 2.15 : plongeur en difficulté en direct */
      const R = n.rescue; ok(R.steps && R.steps.length >= 4 && R.steps.every(x => x.t), `${s.id}/${id} : au moins 4 gestes`); ok((R.traps || []).length >= 2 && R.traps.every(x => x.t && x.e), `${s.id}/${id} : au moins 2 pièges expliqués`);
      ok(R.time >= 20 && R.e && R.e.length > 40 && R.go && s.nodes[R.go], `${s.id}/${id} : chrono, explication et suite du secours`); ok(!n.choices && !n.calc, `${s.id}/${id} : secours ET choix`); return;
    }
    ok(n.choices && n.choices.filter(c => c.ok && !c.br).length === 1, `${s.id}/${id} : exactement un bon choix attendu`);
    n.choices.filter(c => c.slip).forEach(c => ok(!c.ok && c.flag && c.go, `${s.id}/${id} : une petite erreur (slip) a un flag et une suite`));
    n.choices.forEach(c => { ok(c.e, `${s.id}/${id} : explication manquante`); ok(!c.m || C.byId[c.m], `${s.id}/${id} : module ${c.m} inconnu`); ok(!c.ok || c.go, `${s.id}/${id} : le bon choix doit mener quelque part`); });
  });
});

section("Aventures wahou (2.14)");
{
  const N2 = ["n2-moines", "n2-epave"].map(id => C.storyById[id]);
  ok(N2.every(Boolean), "deux nouvelles aventures N2");
  N2.filter(Boolean).forEach(s => {
    const nodes = Object.values(s.nodes), main = []; let id = s.start; const seen = new Set();
    while (s.nodes[id] && !s.nodes[id].end && !seen.has(id)) { seen.add(id); main.push(s.nodes[id]); const n = s.nodes[id]; id = n.calc ? n.calc.go : n.choices.find(c => c.ok).go; }
    ok(main.length >= 10, `${s.id} : au moins 10 décisions (${main.length})`);
    ok(main.filter(n => n.calc).length >= 2, `${s.id} : au moins 2 calculs à taper`);
    ok(nodes.some(n => n.alt) && nodes.some(n => n.end && n.bad), `${s.id} : une conséquence rattrapable et une fin ratée`);
    ok(nodes.filter(n => !n.end).every(n => typeof n.air === "number"), `${s.id} : l’air est donné à chaque scène`);
    /* l'air ne remonte jamais le long du chemin principal */
    ok(main.every((n, i) => !i || n.air <= main[i - 1].air), `${s.id} : le manomètre ne remonte pas`);
    ok(main.every(n => (n.depth || 0) <= s.lim), `${s.id} : le chemin principal respecte la limite du jour`);
    ok(main[0].depth === 0 && main[main.length - 1].depth === 0 && Math.max(...main.map(n => n.depth || 0)) >= 15, `${s.id} : préparation en surface, fond, retour en surface`);
  });
  const b = C.storyById["boss-n2"];
  ok(b && Object.values(b.nodes).filter(n => n.calc).length >= 2 && Object.values(b.nodes).some(n => n.alt), "quête du boss N2 : 2 calculs et une conséquence");
  ok(AA.t("aw.go") !== "aw.go" && AA.t("tq.g.story") !== "tq.g.story", "textes 2.14 présents");
}

section("Aventures 2.15 : secours en direct, conséquences, rôles, sites, événements");
{
  const NEW = ["n2-fosse", "n2-derive", "n2-grotte", "n2-lac", "n2-dp"].map(id => C.storyById[id]);
  ok(NEW.every(Boolean), "cinq nouvelles aventures N2");
  ok(C.stories.every(s => C.awSites[s.site] && C.awRoles[s.roleK]), "chaque aventure a un site et un rôle connus");
  ["fosse", "epave", "grotte", "derive", "lac"].forEach(k => ok(C.stories.some(s => s.site === k), `au moins une aventure sur le site ${k}`));
  ["auto", "enc", "gp", "dp"].forEach(k => ok(C.stories.some(s => s.roleK === k), `au moins une aventure avec le rôle ${k}`));
  const all = C.stories.flatMap(s => Object.entries(s.nodes).map(([id, n]) => [s, id, n]));
  ok(all.filter(([, , n]) => n.rescue).length >= 3, "au moins 3 secours en direct");
  ok(all.filter(([, , n]) => n.talk).length >= 5, "au moins 5 dialogues");
  ok(all.some(([, , n]) => (n.choices || []).some(c => c.br)), "au moins un embranchement (deux bons choix)");
  all.filter(([, , n]) => n.cause).forEach(([s, id, n]) => {
    ok(Object.values(s.nodes).some(m => (m.choices || []).some(c => c.flag === n.cause)), `${s.id}/${id} : la conséquence « ${n.cause} » vient d’un choix`);
    ok(Object.values(s.nodes).some(m => m.when && m.when[n.cause] === id), `${s.id}/${id} : la conséquence est atteinte par « when »`);
  });
  ok(all.filter(([, , n]) => n.cause).length >= 4, "au moins 4 chaînes de conséquences");
  all.filter(([, , n]) => n.rescue).forEach(([s, id, n]) => ok(n.rescue.steps.filter(x => x.asc).length === 1, `${s.id}/${id} : une remontée contrôlée à jouer`));
  NEW.filter(s => s && s.lim).forEach(s => { let id = s.start; const seen = new Set(); while (s.nodes[id] && !s.nodes[id].end && !seen.has(id)) { seen.add(id); const n = s.nodes[id]; ok((n.depth || 0) <= s.lim, `${s.id}/${id} : sous la limite du jour`); id = n.calc ? n.calc.go : n.rescue ? n.rescue.go : n.choices.find(c => c.ok && !c.br).go; } });
  const E = C.awEvents || [];
  ok(E.length >= 8 && new Set(E.map(e => e.id)).size === E.length, "au moins 8 événements rares, identifiants uniques");
  E.forEach(e => { const ch = e.node.choices; ok(e.title && e.kind && e.icon && e.node.q && ch.filter(c => c.ok).length === 1 && ch.every(c => c.e && (!c.m || C.byId[c.m])), `événement ${e.id} : complet, un seul bon choix`);
    ok(!e.sites || e.sites.every(x => C.awSites[x]), `événement ${e.id} : sites connus`); ch.forEach(c => ok(!ABSURDE2.test(c.t), `événement ${e.id} : choix absurde`)); });
  ok(E.filter(e => e.node.choices[0].ok).length <= E.length / 2, "événements : la bonne réponse n’est pas toujours la première");
  ok(AA.t("aw2.rare") !== "aw2.rare" && AA.t("aw2.colT") !== "aw2.colT", "textes 2.15 présents");
}

section("Mises en situation (2.9)");
{
  const G29 = C.games29 || {};
  /* 2.11 : réserve d'erreurs et de leurres par scène, 3 à 5 erreurs tirées par partie, rien qui trahisse la réponse. */
  const R = G29.chRange || [5, 5];
  ok((G29.scenes || []).length >= 6, "chasse aux erreurs : au moins 6 scènes");
  ok(R[0] < R[1], "chasse aux erreurs : nombre d’erreurs variable d’une partie à l’autre");
  const allT = [], NEG = /(^|[\s,(])(sans|jamais|aucune?|ni|pas|ne|plus)(?=[\s,.]|$)|(^|\s)n’/i, avg = l => l.reduce((a, b) => a + b, 0) / l.length;
  let negB = 0, negO = 0, nB = 0, nO = 0, longB = 0;
  (G29.scenes || []).forEach(sc => {
    ok(sc.bad && sc.bad.length >= 8 && sc.ok && sc.ok.length >= 9, `chasse ${sc.id} : au moins 8 erreurs et 9 leurres en réserve`);
    ok(sc.ok.length >= 10 - R[0] && sc.bad.length >= R[1], `chasse ${sc.id} : assez d’observations pour 10 par partie`);
    sc.items.forEach(x => { ok(x[2] && x[2].length > 20, `chasse ${sc.id} : explication manquante`); ok(C.byId[x[3]], `chasse ${sc.id} : module ${x[3]} inconnu`); allT.push(x[0]); });
    const L = k => sc.items.filter(x => !!x[1] === k).map(x => x[0].length);
    ok(Math.abs(avg(L(true)) - avg(L(false))) < 6, `chasse ${sc.id} : erreurs et leurres de longueur comparable (${avg(L(true)).toFixed(0)} / ${avg(L(false)).toFixed(0)})`);
    sc.items.forEach(x => { if (x[1]) { nB++; if (NEG.test(x[0])) negB++; } else { nO++; if (NEG.test(x[0])) negO++; } });
    const sorted = sc.items.slice().sort((a, b) => b[0].length - a[0].length); longB += sorted.slice(0, 3).filter(x => x[1]).length;
  });
  ok(new Set(allT).size === allT.length, "chasse aux erreurs : aucune observation en double");
  ok(Math.abs(negB / Math.max(1, nB) - negO / Math.max(1, nO)) < .3, `chasse aux erreurs : les tournures négatives ne trahissent pas les erreurs (${negB}/${nB} contre ${negO}/${nO})`);
  ok(longB <= (G29.scenes || []).length * 3 * .7, "chasse aux erreurs : les observations les plus longues ne sont pas toujours des erreurs");
  const sg = G29.signs || [];
  ok(sg.length >= 12 && new Set(sg.map(x => x[1])).size === sg.length && new Set(sg.map(x => x[0])).size === sg.length, "signes : au moins 12, gestes et sens uniques");
  ok(C.byId[G29.signsModule], "signes : module de cours existant");
  (G29.incidents || []).forEach(inc => {
    ok(C.byId[inc.m] && inc.steps.length === 5 && inc.learn && inc.learn.length, `incident ${inc.id} : 5 étapes, module et points à retenir`);
    inc.steps.forEach((st, i) => { ok(st.c.length === 3 && st.c.filter(c => c.ok).length === 1 && st.c.every(c => c.e), `incident ${inc.id}/${i} : 3 choix, 1 bon, tous expliqués`);
      const g = st.c.find(c => c.ok).t.length, o = Math.max(...st.c.filter(c => !c.ok).map(c => c.t.length)); ok(g <= o * 1.15, `incident ${inc.id}/${i} : la bonne réponse ne doit pas être nettement la plus longue`);
      st.c.forEach(c => ok(!ABSURDE.test(c.t), `incident ${inc.id}/${i} : réaction absurde « ${c.t} »`)); });
    ok(new Set(inc.steps.map(st => st.c.findIndex(c => c.ok))).size >= 2, `incident ${inc.id} : la bonne réponse change de place`);
  });
}

section("Questions ni devinables ni répétées (2.9.1)");
{
  const nrm = s => String(s || "").replace(/<[^>]+>/g, " ").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const STOP = new Set("dans pour avec plus moins elle elles ils sont cette cela quand quel quelle quels quelles comment pourquoi entre leur leurs tout tous toute toutes votre vous nous etre avoir fait faire peut doit mais donc alors ainsi aussi tres bien encore apres avant sous chez sans selon dont plongee plongeur plongeurs".split(" "));
  const W = s => nrm(s).split(/[^a-z0-9]+/).filter(w => w.length >= 5 && !STOP.has(w));
  /* Indice « seulement / jamais » : seules les mauvaises réponses sont absolues ou incomplètes. */
  const ABS = /\b(toujours|jamais|uniquement|seulement|aucun|aucune|systematiquement|obligatoirement|tout de suite)\b/;
  const absClue = C.questions.filter(q => { const wr = q.c.filter((_, i) => i !== q.a); return !ABS.test(nrm(q.c[q.a])) && wr.length >= 2 && wr.filter(x => ABS.test(nrm(x))).length >= 2; }).map(q => q.id);
  ok(absClue.length <= 3, `indice « seulement / jamais » dans ${absClue.length} questions : ${absClue.slice(0, 10).join(", ")}`);
  /* Quasi-doublons dans un même cours (même énoncé et même réponse, mots différents), hors calculs. */
  const near = [];
  C.modules.forEach(m => { const qs = m.quiz.filter(q => !/\d/.test(q.q)); for (let i = 0; i < qs.length; i++) for (let j = i + 1; j < qs.length; j++) {
    const A = new Set(W(qs[i].q + " " + qs[i].c[qs[i].a])), B = new Set(W(qs[j].q + " " + qs[j].c[qs[j].a])), inter = [...A].filter(w => B.has(w)).length, uni = new Set([...A, ...B]).size;
    if (uni >= 4 && inter / uni >= .6) near.push(qs[i].id + "≈" + qs[j].id); } });
  ok(near.length === 0, `questions qui se répètent dans un même cours : ${near.join(" ; ")}`);
  /* Écho : un mot de l'énoncé repris seulement par la bonne réponse (au moins 2 mots). */
  const echo = C.questions.filter(q => { const sw = new Set(W(q.q).map(w => w.slice(0, 6))), okW = W(q.c[q.a]).map(w => w.slice(0, 6)).filter(w => sw.has(w)), wr = new Set(q.c.filter((_, i) => i !== q.a).flatMap(x => W(x).map(w => w.slice(0, 6)))); return okW.length >= 2 && okW.every(w => !wr.has(w)); }).map(q => q.id);
  ok(echo.length <= 2, `la bonne réponse reprend les mots de l’énoncé : ${echo.join(", ")}`);
  /* Chaque cours : assez de questions, au moins une question « pourquoi » ou de situation. */
  C.modules.forEach(m => ok(m.quiz.some(q => /pourquoi|\b(tu|ton|ta|tes)\b|\d|^(un|une|le|la|si|pendant|face) [^?…]{5,90}[.,] /i.test(q.q)), `${m.id} : aucune question de compréhension ou de situation`));
}

section("Réponses numériques : l’unité est toujours affichée (2.41)");
{
  const NUM = /^\s*[≈~]?\s*-?\d[\d\s\u00a0\u202f]*(?:[.,]\d+)?\s*(.*)$/, unit = x => { const m = String(x).match(NUM); return m ? m[1].trim() : null; };
  /* Rapports et indices sans unité par nature. */
  const SANS = new Set(["pression-8", "pression-11", "pression-12", "n4-physique-5", "nx-calculs-11"]);
  C.questions.concat(C.mix || []).forEach(q => {
    if (!q.c || !q.c.every(x => unit(x) === "")) return;
    ok(q.unit || SANS.has(q.id), q.id + " : réponse chiffrée sans unité (ajouter l’unité aux choix ou q.unit)");
  });
  Object.keys(C.generators).forEach(k => { for (let i = 0; i < 20; i++) { const q = C.generators[k].make(); ok(q.c.every(x => unit(x)), "calcul " + k + " : unité manquante (" + q.c.join(" | ") + ")"); } });
}

section("Questions croisées et à plusieurs réponses");
{
  const L = C.mix || [], ids = new Set(), base = new Set(C.questions.map(q => q.id)), len = s => String(s).length;
  ok(L.length >= 150, `${L.length} questions croisées ou à plusieurs réponses (mini 150)`);
  L.forEach(q => {
    const w = q.id + " « " + String(q.q).slice(0, 40) + " »";
    ok(!ids.has(q.id) && !base.has(q.id), w + " : identifiant en double"); ids.add(q.id);
    ok(C.byId[q.m] && q.world, w + " : thème inconnu");
    ok(typeof q.e === "string" && q.e.length > 20 && q.q.length > 10, w + " : énoncé ou explication manquant");
    if (q.mods) { ok(q.mods.length >= 2 && new Set(q.mods).size === q.mods.length && q.mods.every(m => C.byId[m]), w + " : au moins 2 cours différents et connus"); }
    if (q.type === "multi") {
      ok(Array.isArray(q.opts) && q.opts.length >= 4 && q.opts.length <= 6 && new Set(q.opts).size === q.opts.length, w + " : 4 à 6 propositions différentes");
      ok(Array.isArray(q.ok) && q.ok.length >= 2 && q.ok.length < q.opts.length && q.ok.every(i => Number.isInteger(i) && i >= 0 && i < q.opts.length) && new Set(q.ok).size === q.ok.length, w + " : au moins 2 bonnes réponses, et au moins une fausse");
      ok(q.c.length === 2 && q.a === 0, w + " : résumé de la bonne combinaison");
      q.opts.forEach((x, i) => { if (!q.ok.includes(i)) ok(!ABSURDE.test(x), `${q.id} : proposition absurde « ${x} »`); });
    } else {
      ok(Array.isArray(q.c) && q.c.length === 4 && new Set(q.c).size === 4 && Number.isInteger(q.a) && q.a >= 0 && q.a < 4, w + " : 4 choix différents et une bonne réponse");
      const a = len(q.c[q.a]), o = Math.max(...q.c.filter((_, i) => i !== q.a).map(len));
      ok(!(a > o * 1.3 && a - o > 8), w + " : la bonne réponse est nettement la plus longue");
      q.c.forEach((x, i) => { if (i !== q.a) ok(!ABSURDE.test(x), `${q.id} : choix absurde « ${x} »`); });
    }
  });
  /* Chaque thème a au moins une question à plusieurs réponses ; chaque niveau a des croisées. */
  C.modules.forEach(m => ok(L.some(q => q.type === "multi" && !q.mods && q.m === m.id), `${m.id} : aucune question à plusieurs réponses`));
  C.worlds.filter(w => C.inWorld(w.id).length >= 2).forEach(w => ok(L.filter(q => q.mods && q.world === w.id).length >= 3, `${w.id} : moins de 3 questions croisées`));
  /* Le nombre de bonnes réponses varie (sinon on devine « toujours 3 »). */
  const nOk = new Set(L.filter(q => q.type === "multi").map(q => q.ok.length));
  ok(nOk.size >= 3, "plusieurs réponses : le nombre de bonnes réponses varie (2, 3 ou 4)");
  /* Réécritures de l'audit : la bonne réponse et sa place n'ont pas bougé. */
  (C.auditMix ? C.auditMix.W : []).forEach(id => ok(C.qById[id] && new Set(C.qById[id].c).size === C.qById[id].c.length, `${id} : distracteurs réécrits invalides`));
  ok(C.auditMixStories && C.auditMixStories.length >= 15, "aventures : réactions réécrites appliquées");
}

section("Doublons d’énoncé (2.7.1)");
{
  /* Même clé que AA.quiz.key : énoncé normalisé, chiffres masqués. Les doublons déjà publiés restent
     (on ne supprime pas de questions) mais ne peuvent plus revenir dans une même série. Tout NOUVEAU doublon bloque. */
  const KNOWN = 6; /* 2.9.1 : 11 ; audit des quiz : 6 (calculs aux chiffres différents) */
  const normQ = s => String(s || "").replace(/<[^>]+>/g, " ").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim().replace(/\d+/g, "#");
  const g = {}; C.questions.forEach(q => { const k = normQ(q.q); (g[k] = g[k] || []).push(q.id); });
  const dups = Object.values(g).filter(l => l.length > 1);
  ok(dups.length <= KNOWN, `nouveaux énoncés en double (${dups.length} groupes, ${KNOWN} connus) : ${dups.slice(KNOWN - 2).map(l => l.join("=")).join(" ; ")}`);
}

section("Pièges, aquarium, boss");
C.pitfalls.forEach(p => {
  try { if (p.re) new RegExp(p.re, "i"); } catch (e) { ok(false, `piège ${p.id} : expression invalide`); }
  (p.m || []).forEach(m => ok(C.byId[m], `piège ${p.id} : module ${m} inconnu`));
  (p.gen || []).forEach(g => ok(C.generators[g], `piège ${p.id} : générateur ${g} inconnu`));
});
const shapes = fs.readFileSync(path.join(ROOT, "js/ui/creatures.js"), "utf8");
C.creatures.forEach(f => { ok(new RegExp("\\b" + f.shape + ":").test(shapes), `espèce ${f.id} : forme ${f.shape} inconnue`); ok(f.test && f.test.k, `espèce ${f.id} : condition manquante`); });
(C.companions || []).forEach(f => { ok(new RegExp("\\b" + f.shape + ":").test(shapes), `compagnon ${f.id} : forme inconnue`); ok(f.n && f.n.length === 5 && f.c.length === 3 && f.L.length === 3, `compagnon ${f.id} : 5 noms et 2 palettes attendus`); });
ok(new Set((C.companions || []).map(f => f.id)).size === (C.companions || []).length && C.companions.length >= 15, "compagnons : au moins 15, identifiants uniques");
C.decor.forEach(d => ok(d.how && d.test, `décor ${d.id} : condition manquante`));
C.worlds.filter(w => w.boss).forEach(w => { ok(new RegExp("\\b" + w.boss.creature + ":").test(shapes), `boss ${w.id} : créature inconnue`); ok(w.boss.hp <= w.boss.n, `boss ${w.id} : plus de points de vie que de questions`); });

section("Mise en scène des aventures (2.17)");
{ const Z = new Set(["deck", "quay", "beach", "poolside", "shore", "club", "surf", "shallow", "palier", "deep", "pool"]), BOSS = new Set(["far", "near", "face", "hide"]);
  C.stories.forEach(s => {
    if (s.stage && s.stage.z) ok(Z.has(s.stage.z), `${s.id} : décor par défaut inconnu (${s.stage.z})`);
    Object.entries(s.nodes).forEach(([k, n]) => { const st = n.st; if (!st) return;
      const keys = new Set(["me"].concat(Object.keys(s.cast || {}), Object.keys(st.add || {}))), w = `${s.id}/${k}`;
      if (st.z) ok(Z.has(st.z), `${w} : décor inconnu (${st.z})`);
      (st.who || []).forEach(x => ok(keys.has(x), `${w} : personnage inconnu ${x}`));
      if (st.lie) ok(keys.has(st.lie), `${w} : personnage allongé inconnu ${st.lie}`);
      if (st.far) ok(keys.has(st.far.k), `${w} : personnage au loin inconnu ${st.far.k}`);
      if (st.ev && st.ev.who) ok(keys.has(st.ev.who), `${w} : victime inconnue ${st.ev.who}`);
      if (st.say) ok(keys.has(st.say[0]) && typeof st.say[1] === "string", `${w} : réplique mal formée`);
      if (st.boss) ok(BOSS.has(st.boss), `${w} : position du boss inconnue (${st.boss})`);
      if (st.boss) ok(/^boss-/.test(s.id), `${w} : boss hors d’une quête de boss`);
    });
  });
  C.stories.filter(s => /^boss-/.test(s.id)).forEach(s => ok(Object.values(s.nodes).some(n => n.st && /far|near/.test(n.st.boss || "")), `${s.id} : le gardien n’apparaît dans aucune scène`));
}

section("Exemples pas à pas : un cours ne tire que des exemples qui relèvent de lui (2.42)");
(function () {
  const top = C.exampleTopics || {}, eg = C.exampleGens || {};
  const text = m => ((m.essentiel || "") + " " + (m.approfondir || "")).replace(/<[^>]+>/g, " ");
  Object.keys(eg).forEach(id => {
    const m = C.byId[id]; ok(!!m, "exampleGens : cours inconnu " + id); if (!m) return;
    eg[id].forEach(k => {
      ok(!!C.generators[k], id + " : calcul « " + k + " » inconnu");
      ok(top[k] && typeof top[k].test === "function", id + " : le calcul « " + k + " » n’a pas de sujet (C.exampleTopics)");
      ok(top[k] && top[k].test(text(m)), id + " : l’exemple « " + k + " » ne correspond pas au contenu du cours");
    });
  });
  /* Cours d'initiation : jamais d'exemple de calcul emprunté à un autre cours. */
  ["d-bapteme", "d-materiel", "n1-secu", "n1-accidents", "regles", "r-alerte", "n4-orga", "n3-cadre", "n3-materiel", "n4-assistance", "n4-guide", "physio", "r-cas", "n3-accidents"]
    .forEach(id => ok(!eg[id] && !Object.keys(C.generators).some(k => C.generators[k].m === id), id + " : pas d’exemple de calcul hors sujet"));
})();

section("Textes d'interface");
const dict = {}; vm.runInContext("AA.i18n", sandbox);
const used = new Set();
(function walk(d) { fs.readdirSync(d).forEach(f => { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (p.endsWith(".js")) { const s = fs.readFileSync(p, "utf8"); for (const m of s.matchAll(/\bt\("([a-zA-Z0-9_.\-]+)"/g)) if (!m[1].endsWith(".")) used.add(m[1]); } }); })(path.join(ROOT, "js"));
used.forEach(k => ok(AA.i18n.raw(k) != null, `texte « ${k} » manquant dans locales/fr.js`));

/* 2.43.4 : le texte « Pour aller plus loin » de l'onglet Approfondir parle du bon niveau (FR et EN). */
section("Introduction de l’Approfondir selon le niveau");
{
  const LV = { decouverte: /Découverte|Discovery/, n1: /\bN1\b/, n2: /\bN2\b/, rifap: /RIFAP/, nitrox: /Nitrox/, n3: /\bN3\b/, e1: /\bE1\b/, n4: /\bN4\b/, e2: /\bE2\b/, "ap-init": /Initiation|Initiation/, "ap-a1": /\bA1\b/, "ap-a2": /\bA2\b/, "ap-rifaa": /RIFAA/, "ap-a3": /\bA3\b/, "ap-a4": /\bA4\b/ };
  const SELF = { decouverte: 0, n1: 1, n2: 2, n3: 3, n4: 4 };
  const lang0 = AA.i18n.lang;
  ["fr", "en"].forEach(lg => {
    AA.i18n.lang = lg;
    C.worlds.filter(w => !w.soon && C.inWorld(w.id).length).forEach(w => {
      const key = w.id === "n2" ? "lesson.deepIntroS" : "lesson.deepIntroS." + w.id;
      const txt = AA.i18n.raw(key);
      ok(typeof txt === "string" && txt.length > 40, `${lg} · ${w.id} : texte « ${key} » manquant`);
      if (typeof txt !== "string") return;
      ok(LV[w.id] && LV[w.id].test(txt), `${lg} · ${w.id} : le texte ne nomme pas son propre niveau`);
      /* Pas de brevet d'un autre niveau présenté comme l'examen ou le programme du cours. */
      Object.keys(SELF).forEach(o => { if (o !== w.id && /^(?:N[1-4])$/.test(o.toUpperCase())) ok(!new RegExp("(écrit|programme|exam|syllabus)\\s+" + o.toUpperCase() + "\\b|" + o.toUpperCase() + "\\s+(written|syllabus)").test(txt), `${lg} · ${w.id} : parle de l’écrit ou du programme ${o.toUpperCase()}`); });
    });
    /* Le texte générique (monde sans texte propre) ne doit plus exister seul pour un autre monde que N2. */
    ok(/N2/.test(AA.i18n.raw("lesson.deepIntroS")), `${lg} · le texte générique est celui du N2`);
  });
  AA.i18n.lang = lang0;
  const learn = fs.readFileSync(path.join(ROOT, "js/views/learn.js"), "utf8");
  ok(/lesson\.deepIntroS\." \+ m\.world/.test(learn), "learn.js choisit le texte selon le monde du cours");
}

console.log(`\n${checks} vérifications, ${fails} échec(s).`);
process.exit(fails ? 1 : 0);
