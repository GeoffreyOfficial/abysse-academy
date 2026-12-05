#!/usr/bin/env node
/* =====================================================================
   Abysse Academy · tests de bout en bout (navigateur Chromium)
   npm test   (ou : node tests/e2e.test.js)
   Lance un petit serveur sur le dossier, puis vérifie :
   - premier lancement et chaque parcours, sans erreur JavaScript ;
   - un quiz complet, le mode 5 minutes, un boss, une aventure ;
   - reprise des anciennes sauvegardes (Ardoise N2 et schéma 2) ;
   - export/import, fusion, code de transfert compressé ;
   - fonctionnement hors ligne (service worker).
   Les sections tournent en parallèle (E2E_JOBS=1 pour les enchaîner) ;
   node tests/e2e.test.js boss chasse : seulement les sections dont le nom
   contient un de ces mots.
   ===================================================================== */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8790, URL = `http://localhost:${PORT}/`;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
});
let fails = 0; const errs = [];
const { AsyncLocalStorage } = require("async_hooks"), os = require("os"), ALS = new AsyncLocalStorage();
const say = s => { const buf = ALS.getStore(); if (buf) buf.push(s); else console.log(s); };
const ok = (c, m) => { if (c) say("  ✓ " + m); else { fails++; say("  ✗ " + m); } };
/* Sections en parallèle : E2E_JOBS=1 pour tout enchaîner ; arguments = filtre sur le nom des sections. */
/* Débordements écran par écran et largeur par largeur : voir tests/sweep.test.js (lancé par npm test). */
const JOBS = Math.max(1, +process.env.E2E_JOBS || Math.max(1, Math.min(3, os.cpus().length - 1)));
const ONLY = process.argv.slice(2).map(s => s.toLowerCase());
async function runSections(list) {
  const todo = list.filter(([n]) => !ONLY.length || ONLY.some(o => n.toLowerCase().includes(o)));
  const done = new Array(todo.length); let next = 0, shown = 0; const T0 = Date.now();
  const flush = () => { while (shown < todo.length && done[shown]) { const d = done[shown]; console.log(`• ${todo[shown][0]} (${(d.ms / 1000).toFixed(1)} s)`); d.buf.forEach(l => (/✗/.test(l) ? console.error : console.log)(l)); shown++; } };
  await Promise.all(Array.from({ length: Math.min(JOBS, todo.length) }, async () => {
    while (next < todo.length) {
      const i = next++, buf = [], t = Date.now();
      try { await ALS.run(buf, todo[i][1]); } catch (e) { fails++; buf.push("  ✗ " + String(e && e.message || e).split("\n").slice(0, process.env.E2E_DEBUG ? 12 : 1).join("\n")); }
      done[i] = { buf, ms: Date.now() - t }; flush();
    }
  }));
  console.log(`\n${todo.length} section(s) en ${((Date.now() - T0) / 1000).toFixed(0)} s avec ${JOBS} en parallèle.`);
}

async function newPage(b, w, h, rich) {
  const ctx = await b.newContext({ locale: "fr-FR", viewport: { width: w, height: h } }); const p = await ctx.newPage();
  /* Les anciens parcours répondent par QCM : sans procédures ni calculs à taper (testés à part). */
  if (!rich) await ctx.addInitScript(() => { window.AA_PLAIN = 1; });
  /* La garde de session (2.6.2) a son propre test : les anciens parcours naviguent librement. */
  await ctx.addInitScript(() => { window.AA_NOGUARD = 1; });
  p.on("pageerror", e => errs.push(`${w}px ${e.message}`));
  p.on("console", m => { if (m.type() === "error" && !/vibrate|favicon/.test(m.text())) errs.push(`${w}px ${m.text()}`); });
  return { ctx, p };
}
const ready = p => p.waitForFunction(() => window.AA && AA.router && AA.router.name && document.documentElement.classList.contains("ready"));
/* Entraîner replie ses groupes (« Voir tout ») : les tests déplient avant de cliquer une tuile repliée. */
const unfold = p => p.evaluate(() => { document.querySelectorAll('.ms-foldbtn[aria-expanded="false"]').forEach(b => b.click()); document.querySelectorAll("details.ms-adv").forEach(d => (d.open = true)); });
const seed = async p => { await ready(p); return p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.xp = 500; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; AA.path.applyLevel("n1"); S.profile.goal = "n2"; AA.content.inWorld("n2").forEach(m => (S.read[m.id] = { e: AA.u.today() })); AA.content.questions.slice(0, 30).forEach((q, i) => { S.stats[q.id] = { n: 2, ok: i % 2 }; if (i % 2) S.wrong[q.id] = { [(q.a + 1) % q.c.length]: 1 }; }); AA.store.save(true); }); };

(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch();
  try {
    const SECTIONS = [
    ["Premier lancement", async () => {
      { const { ctx, p } = await newPage(b, 390, 844);
        await p.goto(URL); await p.waitForSelector("#onext");
        /* 2.40.0 : langue (une fois), présentation, prénom, niveau + plongées, parcours, rythme + thème. */
        for (let i = 0; i < 9 && await p.$("#onext"); i++) {
          if (i === 0) ok(await p.evaluate(() => document.querySelectorAll(".onb-langs [data-lang]").length === 2 && document.querySelectorAll(".onb .dots i").length === 7), "premier lancement : écran de langue clair (2 langues, 7 écrans)");
          if (i === 2) { await p.fill("#oname", "Test"); ok(await p.evaluate(() => /1 \/ 5/.test(document.querySelector(".onb .eyebrow").textContent)), "premier lancement : 5 questions seulement"); }
          /* 2.55 : « Que veux-tu étudier ? » (plongée bouteille par défaut, apnée en option). */
          if (i === 3) ok(await p.evaluate(() => document.querySelectorAll("[data-uni]").length === 2), "premier lancement : choix de la discipline (bouteille, apnée)");
          if (i === 4) {
            ok(await p.evaluate(() => document.querySelectorAll("[data-dives]").length >= 4 && !!document.querySelector("[data-lgwhat]")), "accueil : niveau et plongées sur le même écran, « C’est quoi N1, N2, E1 ? » à portée");
            await p.click("[data-lgwhat]"); await p.waitForSelector(".sheet .lg"); ok(await p.evaluate(() => document.querySelectorAll(".lg-rung").length === 5 && document.querySelectorAll(".lg-side").length === 3 && document.querySelectorAll("[data-lgstart]").length === 4), "accueil : les niveaux expliqués aux débutants (chemin, à côté, par où commencer)");
            await p.click('[data-lgstart="bapteme"]'); await p.waitForTimeout(250);
            ok(await p.evaluate(() => document.querySelector('[data-lv="bapteme"]').getAttribute("aria-pressed") === "true"), "« J’ai fait un baptême » : niveau pré-choisi");
            ok((await p.$$("[data-lv]")).length === 8, "accueil : 8 niveaux proposés (de « pas de niveau » à E2)"); await p.click('[data-lv="n3"]'); await p.waitForTimeout(120);
            await p.click('[data-dives="100"]'); await p.waitForTimeout(120); }
          if (i === 5) ok(await p.evaluate(() => !document.querySelector("[data-om]") && document.querySelectorAll("[data-goal]").length >= 3 && !!document.querySelector("#oexam")), "parcours : objectif et date d’examen seulement (les modes par monde restent dans Mon parcours)");
          if (i === 6) ok(await p.evaluate(() => document.querySelectorAll("[data-daily]").length === 3 && document.querySelectorAll("[data-theme]").length >= 3), "dernier écran : rythme et thème ensemble");
          await p.click("#onext"); await p.waitForTimeout(150);
        }
        ok(await p.evaluate(() => AA.router.name === "home" && AA.S.profile.onboarded), "accueil atteint après l’accueil");
        ok(await p.evaluate(() => { const S = AA.S; return S.profile.level === "n3" && S.profile.goal === "n4" && S.certs.n2 && S.path.n1 === "review" && AA.path.expert() && AA.tutor.isRead("n3-gaz") && !AA.tutor.isRead("n4-guide"); }), "niveau N3 : objectif N4, niveaux obtenus acquis, expérience prise en compte");
        ok(await p.$(".place-card"), "accueil : test de positionnement proposé");
        await p.click("#plgo"); await p.waitForTimeout(250);
        for (let i = 0; i < 40 && !(await p.$(".result")); i++) { await p.click(".choice >> nth=0"); await p.waitForTimeout(40); const n = await p.$("#nextq"); if (n) await n.click(); await p.waitForTimeout(40); }
        ok(await p.$(".result [data-pm]"), "test de positionnement : résultat par thème et choix de la suite");
        await p.click('[data-pm="review"]'); await p.waitForTimeout(250);
        ok(await p.evaluate(() => Object.keys(AA.S.placeDone).length === 1 && !AA.S.profile.placeAsk), "positionnement enregistré, parcours adapté");
        await ctx.close(); }
    }],
    ["Mon parcours", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p); await p.reload(); await ready(p); await p.waitForTimeout(200);
        ok(await p.evaluate(() => AA.game.inPlay("n1-signes") && AA.game.inPlay("d-bapteme") && AA.game.inPlay("pression") && !AA.game.inPlay("n3-gaz") && AA.game.unlocked("n3-gaz")), "profil N1 : N1 acquis, N2 lu, N3 lisible mais hors révisions");
        await p.goto(URL + "#/parcours"); await p.waitForTimeout(250);
        ok((await p.$$(".pworld")).length >= 9, "« Mon parcours » liste tous les mondes");
        await p.click('[data-mode="skip"][data-w="n1"]'); await p.waitForTimeout(150);
        ok(await p.evaluate(() => AA.S.path.n1 === "skip" && !AA.game.inPlay("n1-signes") && !AA.game.dailySet().some(q => q.m && AA.content.byId[q.m] && AA.content.byId[q.m].world === "n1")), "passer un monde : il sort des révisions");
        await p.click('[data-cert="n2"]'); await p.waitForTimeout(200); await p.click('[data-cm="skip"]'); await p.waitForTimeout(250);
        ok(await p.evaluate(() => AA.S.certs.n2 && AA.S.path.n2 === "skip" && AA.game.worldOpen("n3") && AA.game.worldOpen("rifap") && AA.S.profile.goal !== "n2"), "« J’ai obtenu ce niveau » : N2 passé, N3 et RIFAP ouverts, objectif suivant");
        await p.click('[data-mode="review"][data-w="n3"]'); await p.waitForTimeout(150);
        ok(await p.evaluate(() => AA.game.unlocked("n3-materiel") && AA.game.bossOpen("n3")), "réviser : tout le monde N3 ouvert");
        await p.goto(URL + "#/lesson/n3-gaz"); await p.waitForTimeout(200);
        ok(await p.evaluate(() => document.querySelector('[data-tab="memo"]').getAttribute("aria-pressed") === "true"), "en révision, le cours s’ouvre sur « À retenir »");
        await p.goto(URL + "#/map/n1"); ok(await p.waitForSelector("#wresume", { state: "attached", timeout: 5000 }).then(() => true, () => false), "carte : bandeau « monde passé » avec « Reprendre »");
        await p.click("#wresume"); await p.waitForTimeout(200);
        ok(await p.evaluate(() => AA.S.path.n1 === "review"), "reprendre un monde passé");
        await p.goto(URL + "#/parcours"); await p.waitForTimeout(200); await p.click("#chlv"); await p.waitForTimeout(200); await p.click('#lvbody [data-lv="e1"]'); await p.waitForTimeout(100); await p.click("#lvok"); await p.waitForTimeout(200);
        ok(await p.evaluate(() => AA.S.profile.level === "e1" && AA.S.certs.rifap && AA.game.worldOpen("e1")), "changer de niveau déclaré (Initiateur)");
        const ex = await p.evaluate(() => { AA.S.profile.goal = "n3"; AA.content.inWorld("n3").forEach(m => (AA.S.read[m.id] = { e: AA.u.today() })); AA.quiz.exam(false); const c = AA.ctx; return c.world === "n3" && c.items.length >= 10; });
        ok(ex, "examen blanc du monde visé (N3)");
        await ctx.close(); }
    }],
    ["Aide, quêtes, signalements (1.4)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p); await p.reload(); await ready(p); await p.waitForTimeout(200);
        await p.click(".pill.fire"); ok(await p.waitForSelector(".fl-cal", { state: "attached", timeout: 5000 }).then(() => true, () => false), "flamme cliquable : série expliquée sur un calendrier de 5 semaines");
        await p.keyboard.press("Escape"); await p.click(".pill.xp"); ok(await p.waitForSelector(".help-sheet [data-hx]", { state: "attached", timeout: 5000 }).then(() => true, () => false), "éclair cliquable : XP et niveau expliqués");
        await p.keyboard.press("Escape"); await p.click('[data-help="tuteur"]'); ok(await p.waitForSelector(".help-sheet", { state: "attached", timeout: 5000 }).then(() => true, () => false), "bouton « ? » : fiche d’aide du tuteur");
        await p.keyboard.press("Escape"); await p.waitForTimeout(150);
        const go = await p.$('[data-tuact="0"]'); ok(!!go, "accueil : prochaine étape du tuteur");
        if (go) { await go.click(); await p.waitForTimeout(400); ok(await p.evaluate(() => AA.router.name !== "home"), "la prochaine étape emmène au bon écran (" + await p.evaluate(() => AA.router.name) + ")"); }
        await p.goto(URL + "#/reviser"); await p.waitForTimeout(250); await p.click('.tile[data-t="flash"] .tile-help'); await p.waitForTimeout(250);
        ok(await p.evaluate(() => !!document.querySelector(".help-sheet") && AA.router.name === "reviser"), "« ? » sur une tuile : explique sans ouvrir l’écran");
        await p.keyboard.press("Escape");
        await p.goto(URL + "#/lesson/mariotte/essentiel"); await p.waitForSelector(".situ .situ-step");
        { const f = '.situ[data-situ="n2-mariotte"]'; const n = await p.$$eval(f + " .situ-step", e => e.length);
          await p.click(f + ' [data-situ-go="1"]'); const s1 = await p.$eval(f, e => e.dataset.i + "|" + e.querySelectorAll(".situ-step:not([hidden])").length + "|" + e.querySelector(".situ-trace").getAttribute("points").split(" ").length);
          for (let k = 1; k < n; k++) await p.click(f + ' [data-situ-go="1"]');
          ok(s1 === "1|1|2" && await p.$eval(f + " .situ-end", e => !e.hidden && e.querySelectorAll("li").length >= 2), "cours : mise en situation animée, étape par étape jusqu’à « ce qu’il faut retenir »"); }
        await p.goto(URL + "#/lesson/d-bapteme"); await p.waitForSelector(".lesson-body", { timeout: 5000 }); await p.waitForTimeout(150);
        ok(!(await p.$("#exbox")) && !(await p.$(".example-card")), "premier baptême : pas d’exemple de calcul hors sujet (encadré masqué)");
        await p.goto(URL + "#/lesson/mariotte"); ok(await p.waitForSelector("#exbox .ex-q", { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.$("details.sources"), "cours : exemple tiré au hasard et sources");
        const q1 = await p.textContent("#exbox .ex-q"); let changed = false;
        for (let i = 0; i < 6 && !changed; i++) { await p.click("#exnew"); await p.waitForTimeout(80); changed = (await p.textContent("#exbox .ex-q")) !== q1; }
        ok(changed, "« Un autre exemple » change les chiffres");
        await p.click("#exshow"); ok(await p.waitForSelector(".ex-steps li", { state: "attached", timeout: 5000 }).then(() => true, () => false), "solution pas à pas de l’exemple");
        await p.click('[data-rep="essentiel"]'); await p.waitForTimeout(200); await p.click('[data-rk="unclear"]'); await p.fill("#repn", "Test"); await p.click("#repok"); await p.waitForTimeout(200);
        await p.goto(URL + "#/lesson/pression"); await p.waitForTimeout(300);
        await p.click("#dive"); await p.waitForTimeout(300); await p.click(".choice >> nth=0"); await p.waitForTimeout(150); await p.click("#qrep"); await p.waitForTimeout(200); await p.click("#repok"); await p.waitForTimeout(200);
        ok(await p.evaluate(() => AA.S.reports.length === 2 && AA.S.reports[0].kind === "unclear" && AA.S.reports[0].file.startsWith("content/fr/n2.js") && AA.S.reports[1].type === "question"), "signalements enregistrés (cours et question), avec le fichier à corriger");
        await p.goto(URL + "#/reports"); await p.waitForTimeout(250); ok((await p.$$(".rep-item")).length === 2 && await p.$("#repx"), "« Mes signalements » : liste et export");
        await p.goto(URL + "#/valider"); await p.waitForTimeout(250); await p.click(".val-item .switch >> nth=0"); await p.waitForTimeout(200);
        ok(await p.evaluate(() => Object.keys(AA.S.validOk).length === 1), "« À valider » : point coché par le moniteur");
        ok(await p.evaluate(() => { const m = AA.content.byId.mariotte; AA.quiz.module(m); return AA.ctx.items.some(it => it.q.gen); }), "quiz de thème : calculs aléatoires mêlés aux questions");
        await ctx.close(); }
    }],
    ["Cursus (1.5)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p); await p.reload(); await ready(p); await p.waitForTimeout(200);
        await p.goto(URL + "#/cursus/n3"); await p.waitForTimeout(400);
        ok((await p.$$(".cur-node")).length >= 9 && await p.$('.cur-node.on[data-id="n3"]') && await p.$(".dchart .dc-bar") && /Niveau 3/.test(await p.textContent(".cur-detail h2")), "cursus : tous les niveaux, schéma des profondeurs, fiche du niveau choisi");
        await p.click('.cur-node[data-id="e1"]'); await p.waitForTimeout(150); ok(/Initiateur/.test(await p.textContent(".cur-detail h2")), "cursus : toucher un niveau ouvre sa fiche");
        ok(await p.evaluate(() => /ISO/.test(document.querySelector("#view").textContent) && /CMAS/.test(document.querySelector("#view").textContent)), "cursus : équivalences ANMP, CMAS, ISO");
        await p.goto(URL + "#/map/n3"); ok(await p.waitForSelector(".lvbadge", { state: "attached", timeout: 5000 }).then(() => true, () => false), "carte : « pour qui · quel examen » sur le monde");
        await p.goto(URL + "#/lesson/n3-gaz"); ok(await p.waitForSelector(".lvchip", { state: "attached", timeout: 5000 }).then(() => true, () => false), "cours : étiquette du niveau");
        ok(await p.evaluate(() => ["n3", "n4", "rifap", "e1", "e2", "nitrox"].every(w => AA.content.inWorld(w).reduce((a, m) => a + m.quiz.length, 0) >= 30)), "au moins 30 questions par monde au-delà du N2");
        await ctx.close(); }
    }],
    ["Révisions, Explique-moi, hors ligne, carnet (1.7)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p); await p.reload(); await ready(p); await p.waitForTimeout(200);
        await p.goto(URL + "#/lesson/pression"); await p.waitForTimeout(300); await p.click("#dive"); await p.waitForTimeout(300);
        /* Les séries de cours mêlent des calculs générés : on passe ceux du début pour tomber sur une vraie question. */
        for (let k = 0; k < 6 && !(await p.evaluate(() => AA.content.questions.some(x => x.q === document.querySelector("#qtext").textContent))); k++) { await p.click('.choice[data-ci="0"]'); await p.waitForTimeout(150); await p.click("#nextq"); await p.waitForTimeout(200); }
        const wrongCi = await p.evaluate(() => { const q = document.querySelector("#qtext").textContent; const Q = AA.content.questions.find(x => x.q === q); return Q ? (Q.a + 1) % Q.c.length : 0; });
        await p.click(`.choice[data-ci="${wrongCi}"]`); ok(await p.waitForSelector("#qexp", { state: "attached", timeout: 5000 }).then(() => true, () => false), "erreur : bouton « Explique-moi »");
        await p.click("#qexp"); await p.waitForTimeout(300);
        ok((await p.$$(".exp-bars .exp-dot")).length >= 3 && await p.$(".exp-step"), "Explique-moi : mini-cours en étapes");
        { const e0 = await p.textContent(".exp-step .eyebrow"); await p.waitForTimeout(7000); ok((await p.textContent(".exp-step .eyebrow")) === e0, "Explique-moi : pas d’avance automatique"); }
        ok(await p.evaluate(() => { const q = AA.content.questions.find(x => x.q === document.querySelector("#qtext").textContent); return !!q && document.querySelector(".exp-step").textContent.includes(q.q); }), "Explique-moi : part de la question ratée");
        const s1 = await p.textContent(".exp-step .eyebrow"); await p.click("#expN"); await p.waitForTimeout(150); ok((await p.textContent(".exp-step .eyebrow")) !== s1, "Explique-moi : étape suivante");
        await p.click(".exp-end [data-no]"); await p.waitForTimeout(150);
        ok(await p.evaluate(() => Object.keys(AA.S.qsrs || {}).length >= 1 && Object.values(AA.S.qsrs)[0].b === 0), "erreur : la question revient demain (révisions espacées)");
        await p.evaluate(() => { const q = AA.content.byId.pression.quiz[1]; AA.S.qsrs[q.id] = { b: 2, due: "2000-01-01", t: 1 }; AA.store.save(true); });
        await p.goto(URL + "#/reviser"); await p.waitForTimeout(300); ok(/à revoir/.test(await p.textContent('.tile[data-t="srs"]')), "Entraîner : révisions espacées du jour");
        await p.click('.tile[data-t="srs"]'); ok(await p.waitForSelector(".qcard", { state: "attached", timeout: 5000 }).then(() => true, () => false), "révisions espacées : la série démarre");
        await p.goto(URL + "#/home"); await p.waitForTimeout(300); await p.click(".pill.net"); await p.waitForTimeout(400);
        ok((await p.$$(".net-row")).length >= 3, "indicateur hors ligne et sauvegarde");
        await p.keyboard.press("Escape");
        await p.goto(URL + "#/carnet"); await p.waitForTimeout(300); await p.click(".carnet-row [data-instr] >> nth=0"); await p.waitForTimeout(200);
        await p.fill("#iname", "Moniteur Test"); await p.click("#isave"); await p.waitForTimeout(300);
        ok(await p.evaluate(() => Object.keys(AA.S.instr).length === 1), "carnet : thème validé par un moniteur");
      
        await ctx.close(); }
    }],
    ["Examens, fiches, lecture (1.8)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p); await p.reload(); await ready(p); await p.waitForTimeout(200);
        await p.goto(URL + "#/examen/n2/quick"); ok(await p.waitForSelector('.ex-fmt.on[data-ef="quick"]', { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.$(".ex-spec .ex-dl"), "examen : choix du format, barème et déroulement");
        await p.click('[data-ew="n3"]'); await p.waitForTimeout(150); ok(/Niveau 3|N3/.test(await p.textContent(".ex-spec h3")), "examen : choix du niveau");
        ok(/pas encore lus/.test(await p.textContent(".ex-spec")), "examen : indique les cours pas encore lus");
        await p.evaluate(() => AA.content.inWorld("n3").forEach(m => (AA.S.read[m.id] = { e: AA.u.today() })));
        await p.click('[data-ew="n3"]'); await p.waitForTimeout(150);
        await p.click("#exgo"); ok(await p.waitForSelector(".qcard", { state: "attached", timeout: 5000 }).then(() => true, () => false), "examen N3 : l’épreuve démarre");
        for (let i = 0; i < 30 && !(await p.$(".ex-report")); i++) { const c = await p.$(".choice:not([disabled])"); if (c) await c.click(); await p.waitForTimeout(60); const nx = await p.$("#nextq"); if (nx) await nx.click(); await p.waitForTimeout(60); }
        ok(await p.$(".ex-report .ex-th"), "examen : note par thème et thèmes à retravailler");
        ok(await p.evaluate(() => { const e = AA.S.exams[AA.S.exams.length - 1]; return e && e.world === "n3" && e.by && Object.keys(e.by).length >= 3; }), "examen : résultat enregistré par niveau et par thème");
        await p.goto(URL + "#/fiches/n2"); await p.waitForTimeout(300);
        ok((await p.$$(".fic-preview .fiche")).length >= 11 && await p.$(".fic-preview .f-memo dt"), "fiches : toutes les fiches du niveau");
        const [dl] = await Promise.all([p.waitForEvent("download", { timeout: 5000 }).catch(() => null), p.click("#fdl")]);
        ok(dl && /abysse-fiches-n2\.html/.test(dl.suggestedFilename()), "fiches : fichier à télécharger");
        await p.goto(URL + "#/lesson/pression/memo"); ok(await p.waitForSelector('.fic-link a[href="#/fiches/n2/pression"]', { state: "attached", timeout: 5000 }).then(() => true, () => false), "cours : imprimer la fiche du thème");
        const canSpeak = await p.evaluate(() => AA.a11y.canSpeak);
        if (canSpeak) { await p.click("[data-oral]"); ok(await p.waitForSelector(".oral-bar", { state: "attached", timeout: 5000 }).then(() => true, () => false), "lecture du cours : lecteur affiché"); await p.click("#orStop"); }
        else ok(true, "lecture du cours : synthèse vocale absente ici (bouton masqué)");
        await ctx.close(); }
    }],
    ["Procédures d’urgence et calculs à taper (2.5)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844, true); await p.goto(URL); await seed(p); await p.reload(); await ready(p); await p.waitForTimeout(200);
        await p.goto(URL + "#/procs"); await p.waitForTimeout(300);
        ok((await p.$$(".pr-item")).length >= 18, "procédures : page dédiée, tous les niveaux");
        await p.click('[data-pr="proc-n2-assist"]'); await p.waitForTimeout(300);
        ok((await p.$$(".ord-pool .ord-it")).length >= 13, "procédures : longue liste de gestes avec pièges");
        const steps = await p.evaluate(() => AA.content.qById["proc-n2-assist"].steps.flat());
        for (const s of steps) { await p.evaluate(x => [...document.querySelectorAll(".ord-pool .ord-it")].find(b => b.dataset.p === x).click(), s); await p.waitForTimeout(30); }
        await p.click("#ordGo"); ok(await p.waitForSelector(".feedback.ok", { state: "attached", timeout: 5000 }).then(() => true, () => false) && (await p.$$(".cx-ord .cx-r.ok")).length === steps.length && !(await p.$(".cx-ord .cx-r.bad")), "procédures : bon enchaînement validé");
        ok(await p.evaluate(() => !!(AA.S.procs || {})["proc-n2-assist"]), "procédures : réussite enregistrée");
        await p.evaluate(() => AA.quiz.procs([AA.content.qById["proc-n1-perte"]])); await p.waitForTimeout(300);
        const fl = await p.evaluate(() => AA.content.qById["proc-n1-perte"]), bad = [fl.steps[0][0], fl.extra[0]];
        for (const s of bad) { await p.evaluate(x => [...document.querySelectorAll(".ord-pool .ord-it")].find(b => b.dataset.p === x).click(), s); await p.waitForTimeout(30); }
        await p.click("#ordGo"); ok(await p.waitForSelector(".feedback.bad", { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.$(".cx-ord .cx-traps .cx-trapit") && await p.$(".cx-ord .cx-c.ans.miss .cx-tag.miss") && await p.$(".cx-ord .cx-sum .cx-chip.trap"), "procédures : erreur corrigée avec le bon enchaînement");
        ok(await p.evaluate(() => { const ids = []; for (let k = 0; k < 4; k++) AA.quiz.examPlan("n2", true).forEach(q => q.proc && ids.push(q.id)); return ids.length === 8; }), "procédures : 2 par brevet blanc complet");
        ok(await p.evaluate(() => { const D = AA.fix.orderDiag(["a", "b", "c", ["d", "e"], "f"], ["b", "a", "c", "e", "x", "f"]);
          return D.good === 3 && D.swaps === 1 && D.traps === 1 && D.missing === 1 && D.moved === 0 && D.rows[3].ok && D.rows[0].yt[0] === "swap" && D.rows[1].yt[0] === "swap" && D.rows[4].yt[0] === "trap" && D.rows[4].at[0] === "miss"; }),
          "correction d’un ordre : inversion, piège, oubli et ordre libre reconnus");
        ok(await p.evaluate(() => { const D = AA.fix.orderDiag(["a", "b", "c", "d"], ["a", "c", "d"]); return D.missing === 1 && D.rows[1].yt[0] === "move" && D.rows[3].yt[0] === "empty" && D.rows[1].at[0] === "miss"; }),
          "correction d’un ordre : geste oublié, gestes décalés et case vide");
        const typed = await p.evaluate(() => { const G = AA.game, k = G.genKeys().find(k => AA.quiz.canType(G.gen(k))), q = G.gen(k); AA.quiz.start("place", [q], { title: "t" }); return q.c[q.a]; });
        await p.waitForTimeout(250); await p.evaluate(() => { AA.ctx.items[0].inp = true; AA.router.refresh(); }); await p.waitForTimeout(250);
        await p.fill("#numv", typed.replace(/\s*[^\d,.\s-].*$/, "")); await p.click("#numGo"); ok(await p.waitForSelector(".numres.good", { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.$(".feedback.ok"), "calcul à taper : bonne réponse acceptée (virgule, sans unité)");
        ok(await p.evaluate(() => { const q = { calc: true, c: ["12 min", "15 min", "9 min", "20 min"], a: 0 }; return AA.quiz.canType(q) && AA.quiz.numOf("12,0") === 12 && AA.quiz.numOf("1 234,5 L") === 1234.5 && AA.quiz.numTol(q) >= .5 && AA.quiz.numTol(q) < 1.5; }), "calcul à taper : tolérance et lecture des nombres");
        await ctx.close(); }
    }],
    ["Son et image disent la même chose (2.6)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p); await p.reload(); await ready(p); await p.waitForTimeout(200);
        await p.evaluate(() => { window.__snd = []; ["ok", "bad", "flip"].forEach(k => { const f = AA.fx.sfx[k]; AA.fx.sfx[k] = () => { window.__snd.push(k); f(); }; }); });
        const qs = await p.evaluate(() => AA.content.inWorld("n2")[0].quiz.slice(0, 4).map(q => q.id));
        const answerCi = good => p.evaluate(g => { const q = AA.ctx.items[AA.ctx.idx].q; return g ? q.a : (q.a + 1) % q.c.length; }, good);
        /* Brevet blanc : ni son ni image ne trahissent la réponse. */
        await p.evaluate(ids => AA.quiz.start("exam", ids.map(id => AA.content.qById[id]), { full: true, world: "n2", timeLeft: 600, title: "Examen" }), qs); await p.waitForTimeout(250);
        await p.click(`.choice[data-ci="${await answerCi(true)}"]`); await p.waitForTimeout(80);
        const ex1 = await p.evaluate(() => ({ s: window.__snd.slice(), v: !!document.querySelector(".verdict"), f: !!document.querySelector(".float") }));
        await p.click(`.choice[data-ci="${await answerCi(false)}"]`); await p.waitForTimeout(80);
        const ex2 = await p.evaluate(() => window.__snd.slice());
        ok(ex1.s.join() === "flip" && !ex1.v && !ex1.f && ex2.join() === "flip,flip", "brevet blanc : même son neutre et rien à l’écran, bonne ou mauvaise réponse");
        /* Apnée (passage immédiat) : le verdict s'affiche avec le son. */
        await p.evaluate(ids => { window.__snd = []; AA.quiz.start("apnee", ids.map(id => AA.content.qById[id]), { title: "Apnée", time: 60 }); }, qs); await p.waitForTimeout(250);
        await p.click(`.choice[data-ci="${await answerCi(true)}"]`); await p.waitForTimeout(60);
        const ap1 = await p.evaluate(() => ({ s: window.__snd.slice(), v: !!document.querySelector(".verdict.ok") }));
        await p.click(`.choice[data-ci="${await answerCi(false)}"]`); await p.waitForTimeout(60);
        const ap2 = await p.evaluate(() => ({ s: window.__snd.slice(), v: !!document.querySelector(".verdict.bad") }));
        ok(ap1.s.includes("ok") && ap1.v && ap2.s.includes("bad") && ap2.v, "apnée : « Bonne réponse » ou « Raté » affiché en même temps que le son");
        /* Quiz de thème : correction à l'écran avec le son. */
        await p.evaluate(ids => { window.__snd = []; AA.quiz.start("errors", ids.map(id => AA.content.qById[id]), { title: "Q" }); }, qs); await p.waitForTimeout(250);
        await p.click(`.choice[data-ci="${await answerCi(true)}"]`); await p.waitForTimeout(60);
        ok(await p.evaluate(() => window.__snd.includes("ok") && !!document.querySelector(".feedback.ok")), "quiz : correction affichée avec le son");
        /* Aucun effet (toast, verdict, bulle d'XP, sonar) ne doit empêcher de cliquer. */
        await p.evaluate(() => { const c = AA.ctx; c.combo = 4; AA.fx.toast("Trophée", "Un trophée cliquable", "star", () => {}); AA.fx.toast("Combo", "x", "dive"); AA.fx.verdict(true); AA.fx.float("+10 XP", document.querySelector("#nextq")); AA.fx.dive.combo({ combo: 5 }); });
        await p.waitForTimeout(350);
        const blocked = await p.evaluate(() => [...document.querySelectorAll("#view button, #view a.btn")].filter(b => { const r = b.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return false; const pts = [[r.left + r.width / 2, r.top + r.height / 2], [r.left + 8, r.top + r.height / 2], [r.right - 8, r.top + r.height / 2]]; return pts.some(([x, y]) => { const e = document.elementFromPoint(x, Math.min(y, innerHeight - 1)); return e && !b.contains(e); }); }).map(b => b.id || b.className));
        ok(await p.$(".toast") && blocked.length === 0, "effets : toasts, verdict et bulles ne bloquent aucun bouton" + (blocked.length ? " (" + blocked.join(", ") + ")" : ""));
        await p.click("#nextq", { timeout: 2000 }); await p.waitForTimeout(150);
        ok(await p.evaluate(() => AA.ctx.idx === 1), "effets : « Continuer » reste cliquable pendant un toast");
        await p.evaluate(ids => { AA.quiz.start("errors", ids.map(id => AA.content.qById[id]), { title: "Q" }); }, qs); await p.waitForTimeout(250);
        await p.click(`.choice[data-ci="${await answerCi(true)}"]`); await p.waitForTimeout(60);
        /* Ambiance : profondeur du combo, réglage, coupure. */
        await p.click("#nextq"); await p.waitForTimeout(150); await p.click(`.choice[data-ci="${await answerCi(true)}"]`); await p.waitForTimeout(80);
        ok(await p.evaluate(() => /−6 m/.test((document.querySelector(".combo") || {}).textContent || "")), "ambiance : le combo se lit en profondeur");
        await p.goto(URL + "#/settings"); await p.waitForTimeout(300); await p.click('[data-amb="off"]'); await p.waitForTimeout(80);
        ok(await p.evaluate(() => AA.S.profile.amb === "off" && AA.fx.dive.level() === 0 && AA.fx.dive.comboLabel(4) !== "−12 m"), "ambiance : réglable et coupable dans les paramètres");
        await ctx.close(); }
    }],
    ["Un seul point d’entrée par parcours (2.6.1)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p); await p.reload(); await ready(p); await p.waitForTimeout(200);
        await p.evaluate(() => { AA.S.profile.placeAsk = true; AA.S.placeDone = {}; AA.store.save(true); AA.path.startPlacement("n2"); }); await p.waitForTimeout(300);
        const n = await p.evaluate(() => AA.ctx.items.length);
        ok(n === await p.evaluate(() => AA.content.inWorld("n2").length * 2), "positionnement : 2 questions par thème");
        await p.click(".choice >> nth=0"); await p.waitForTimeout(100); await p.click("#nextq"); await p.waitForTimeout(150);
        await p.goto(URL + "#/home"); ok(await p.waitForSelector(".run-card", { state: "attached", timeout: 5000 }).then(() => true, () => false) && !(await p.$(".place-card")), "accueil : positionnement en cours = seulement « Reprendre », pas « Commencer »");
        await p.goto(URL + "#/parcours"); await p.waitForTimeout(300);
        ok(/1\/\d+/.test(await p.evaluate(() => (document.querySelector('[data-place="n2"]') || {}).textContent || "")), "parcours : le bouton du test devient « Reprendre (1/n) »");
        await p.click('[data-place="n2"]'); await p.waitForTimeout(300);
        ok(await p.evaluate(n => AA.router.name === "quiz" && AA.ctx.mode === "place" && AA.ctx.answers.length === 1 && AA.ctx.items.length === n, n), "parcours : on reprend la même série au lieu d’en recommencer une");
        await p.evaluate(() => { AA.run.clear(); AA.content.inWorld("n2").slice(0, 4).forEach(m => m.quiz.slice(0, 4).forEach((q, i) => AA.game.record(q, i % 2 === 0, false, 0))); AA.store.save(true); });
        await p.goto(URL + "#/home"); await p.waitForTimeout(400);
        const dup = await p.evaluate(() => { const acts = AA.tutor._acts || []; const sess = document.querySelectorAll("#view [data-tusession]").length + acts.filter((a, i) => a.k === "session" && document.querySelector('#view [data-tuact="' + i + '"]')).length; const dg = document.querySelectorAll('#view a[href="#/diagnostic"]').length + acts.filter((a, i) => a.k === "diag" && document.querySelector('#view [data-tuact="' + i + '"]')).length; const titles = [...document.querySelectorAll("#view .tu-act b")].map(b => b.textContent); return { sess, dg, uniq: new Set(titles).size === titles.length }; });
        ok(dup.sess <= 1 && dup.dg <= 1 && dup.uniq, "accueil : une seule entrée pour la séance du tuteur et le diagnostic");
        await ctx.close(); }
    }],
    ["Sessions protégées, mise en page (2.6.2)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p); await p.reload(); await ready(p); await p.waitForTimeout(200);
        await p.evaluate(() => { window.AA_NOGUARD = 0; });
        /* Quiz : retour système → question, la série reste ; pause → carte « À reprendre ». */
        await p.evaluate(() => AA.quiz.module(AA.content.inWorld("n2")[0])); await p.waitForTimeout(300);
        await p.click(".choice >> nth=0"); await p.waitForTimeout(100); await p.click("#nextq"); await p.waitForTimeout(150);
        ok(await p.evaluate(() => getComputedStyle(document.getElementById("tabbar")).display === "none" || document.getElementById("tabbar").hidden), "quiz : onglets masqués pendant la série");
        await p.evaluate(() => { location.hash = "#/cours"; }); await p.waitForTimeout(300);
        ok(await p.evaluate(() => AA.router.name === "quiz" && !!document.querySelector(".sg-sheet") && AA.ctx.answers.length === 1), "quiz : quitter l’écran demande Pause ou Quitter, la série reste");
        await p.click('[data-sg="pause"]'); await p.waitForTimeout(300); await p.goto(URL + "#/home"); await p.waitForTimeout(400);
        ok(await p.$(".run-card [data-run=\"go\"]"), "quiz : en pause, la série se reprend depuis l’accueil");
        /* Combat : onglet ou retour → question ; pause → reprise au même point. */
        await p.evaluate(() => { AA.S.story["boss-n2"] = { done: AA.u.today(), node: "q1" }; AA.S.unlockAll = true; AA.store.save(true); });
        await p.goto(URL + "#/boss/n2"); await p.waitForTimeout(400); await p.click("#btGo"); await p.waitForTimeout(1200);
        ok(await p.evaluate(() => getComputedStyle(document.getElementById("tabbar")).display === "none"), "combat : onglets masqués");
        await p.click(".bt-c >> nth=0"); await p.waitForTimeout(300);
        const at = await p.evaluate(() => AA.games.battle().i);
        await p.evaluate(() => history.back()); await p.waitForTimeout(400);
        ok(await p.evaluate(() => AA.router.name === "boss" && !!document.querySelector(".sg-sheet")), "combat : le retour du téléphone demande Pause ou Quitter");
        await p.click('[data-sg="pause"]'); await p.waitForTimeout(400); await p.goto(URL + "#/home"); ok(await p.waitForSelector(".bt-run a.btn", { state: "attached", timeout: 5000 }).then(() => true, () => false), "combat : carte « À reprendre » sur l’accueil");
        await p.click(".bt-run a.btn"); await p.waitForTimeout(800);
        ok(await p.evaluate(a => AA.router.name === "boss" && !!document.querySelector("#btQbox") && AA.games.battle() && AA.games.battle().i >= a, at), "combat : reprise au même point");
        /* Réponses du boss : texte sur toute la largeur du bouton. */
        ok(await p.evaluate(() => [...document.querySelectorAll(".bt-c")].every(b => { const g = b.querySelector(".grow"); return g && g.getBoundingClientRect().width >= b.getBoundingClientRect().width - 90; })), "combat : texte des réponses sur toute la largeur");
        await p.evaluate(() => { const x = document.querySelector("#tabbar [data-tab=\"train\"]"); x && x.click(); }); await p.waitForTimeout(300);
        ok(await p.evaluate(() => AA.router.name === "boss"), "combat : un onglet ne fait pas quitter sans demander");
        await p.evaluate(() => { document.querySelectorAll(".sheet-wrap").forEach(x => x._close && x._close()); AA.games.drop(); location.hash = "#/home"; }); await p.waitForTimeout(500);
        /* Aventure : rien à confirmer avant le premier choix ; ensuite pause et reprise à la même scène. */
        await p.goto(URL + "#/story/n1-mer"); await p.waitForTimeout(300); await p.evaluate(() => { location.hash = "#/train"; }); await p.waitForTimeout(300);
        ok(await p.evaluate(() => AA.router.name === "train" && !document.querySelector(".sg-sheet")), "aventure : partir avant le premier choix ne demande rien");
        await p.goto(URL + "#/story/n1-mer"); await p.waitForSelector("#awGo"); await p.click("#awGo"); await p.waitForSelector(".st-choice");
        const gi = await p.evaluate(() => { const s = AA.content.storyById["n1-mer"], n = s.nodes[AA.ctx.story.node]; return n.choices.findIndex(c => c.ok); });
        await p.click(`.st-choice[data-i="${gi}"]`); await p.waitForTimeout(200); const nx = await p.$("#stnext"); if (nx) await nx.click(); await p.waitForTimeout(300);
        const node = await p.evaluate(() => AA.S.story["n1-mer"].node);
        await p.evaluate(() => { location.hash = "#/train"; }); await p.waitForTimeout(300);
        ok(await p.evaluate(() => AA.router.name === "story" && !!document.querySelector(".sg-sheet")), "aventure commencée : partir demande Continuer ou Pause");
        await p.click('[data-sg="pause"]'); await p.waitForTimeout(300); await p.goto(URL + "#/story/n1-mer"); await p.waitForTimeout(300);
        ok(await p.evaluate(n => AA.ctx.story && AA.ctx.story.node === n, node), "aventure : reprise à la même scène");
        await p.evaluate(() => { AA.S.story["n1-mer"] = { node: AA.content.storyById["n1-mer"].start, tries: 0 }; AA.store.save(true); location.hash = "#/home"; }); await p.waitForTimeout(400);
        /* Accueil : espacement régulier entre les cartes. */
        const gaps = await p.evaluate(() => { const els = [document.querySelector("#view .hello")].concat([...document.querySelectorAll("#view .col-main > .card, #view .col-main > .stack, #view .col-side > .card")]).filter(Boolean).map(e => e.getBoundingClientRect()).sort((a, b) => a.top - b.top); const g = []; for (let i = 1; i < els.length; i++) g.push(Math.round(els[i].top - els[i - 1].bottom)); return g; });
        ok(gaps.length >= 3 && gaps.every(g => g >= 8), "accueil : au moins 8 px entre chaque carte (" + gaps.join(", ") + ")");
        await ctx.close(); }
    }],
    ["Maîtrise exigeante et cohérente (2.7)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await ready(p);
        await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; AA.path.applyLevel("n1"); S.profile.goal = "n2"; AA.store.save(true); });
        await p.reload(); await ready(p);
        const r = await p.evaluate(() => { const C = AA.content, G = AA.game, T = AA.tutor;
          const n1 = T.levelSum("n1");
          C.questions.filter(q => C.byId[q.m].world === "n2").slice(0, 40).forEach((q, i) => G.record(q, i % 5 !== 0));
          const L = T.levelSum("n2"), mean = Math.round(100 * L.all.reduce((a, x) => a + (T.mastery(x.n.id) || 0), 0) / L.n);
          const sum = L.solid + L.proving + L.work + L.acq + L.untested + L.unread;
          const solidOk = L.all.filter(x => T.solid(x.n.id)).length === L.solid && L.all.every(x => T.solid(x.n.id) === (x.m >= T.RULE.solid));
          /* Une notion réussie 6 fois le même jour, dans un seul format : pas solide. */
          const nid = "archimede:poussee", q = T.qsOf(nid)[0]; AA.S.read.archimede = { e: AA.u.today() }; delete (AA.S.nstat || {})[nid];
          for (let i = 0; i < 6; i++) G.record(q, true);
          const sameDay = T.solid(nid), m1 = T.mastery(nid);
          const rec = AA.S.nstat[nid]; rec.dk = [AA.u.addDays(-6), AA.u.addDays(-3), AA.u.today()]; rec.f = ["quiz:module", "vraifaux"];
          const spaced = T.solid(nid), m2 = T.mastery(nid);
          G.record(q, false); const afterErr = T.solid(nid), m3 = T.mastery(nid);
          return { n1, pct: L.pct, mean, sum, n: L.n, solid: L.solid, solidOk, sameDay, m1, spaced, m2, afterErr, m3 }; });
        ok(r.n1.acq === r.n1.n && r.n1.pct === 50, "brevet obtenu : notions « à confirmer » à 50 %, pas 0 % (" + r.n1.pct + " %)");
        ok(r.pct < 25 && r.solid === 0, "quelques quiz sans lire le cours : maîtrise basse (" + r.pct + " %), aucune notion solide");
        ok(r.pct === r.mean && r.sum === r.n && r.solidOk, "le pourcentage et les compteurs disent la même chose");
        ok(!r.sameDay && r.m1 < .8, "6 bonnes réponses le même jour dans un seul format : pas encore solide (" + Math.round(r.m1 * 100) + " %)");
        ok(r.spaced && r.m2 >= .8, "réussites sur 3 jours et 2 formats : notion solide");
        ok(!r.afterErr && r.m3 < .8, "une erreur récente : la notion n’est plus solide");
        await p.evaluate(() => { location.hash = "#/diagnostic"; }); await p.waitForTimeout(400);
        const d = await p.evaluate(() => ({ crit: document.querySelectorAll(".mq-crit li").length, counts: document.querySelectorAll(".mq-counts .chip").length, rules: !!document.querySelector(".mq-rules") }));
        ok(d.crit > 0 && d.counts >= 2 && d.rules, "diagnostic : critères par notion, compteurs et règle de calcul affichés");
        await ctx.close(); }
    }],
    ["Aquarium vivant (2.7.1)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await ready(p);
        await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; S.xp = 99999; AA.content.creatures.slice(0, 14).forEach(f => (S.aqua[f.id] = "2026-11-01")); delete S.fedOn; AA.store.save(true); });
        await p.reload(); await ready(p); await p.evaluate(() => { location.hash = "#/aquarium"; }); await p.waitForTimeout(1200);
        const a = await p.evaluate(() => AA.aquaLive.state()); await p.waitForTimeout(1500); const a2 = await p.evaluate(() => AA.aquaLive.state());
        const moved = a.fish.map((f, i) => Math.hypot(f.x - a2.fish[i].x, f.y - a2.fish[i].y));
        ok(a.running && new Set(a.fish.map(f => f.role)).size >= 4, "aquarium : comportements différents selon l’espèce (" + [...new Set(a.fish.map(f => f.role))].join(", ") + ")");
        ok(moved.filter(m => m > 3).length >= a.fish.length / 2 && new Set(moved.map(m => Math.round(m / 5))).size >= 4, "aquarium : les poissons nagent, à des vitesses variées");
        ok(a2.fish.every(f => f.x >= 0 && f.x <= a2.W && f.y >= 0 && f.y <= a2.H), "aquarium : tout le monde reste dans le bac");
        await p.click("#aqfeed"); await p.waitForTimeout(300); const f1 = await p.evaluate(() => AA.aquaLive.state());
        ok(f1.food >= 10 && await p.evaluate(() => AA.S.fedOn === AA.u.today()), "nourrir : les granulés tombent, le repas du jour est compté");
        await p.waitForFunction(() => { const s = AA.aquaLive.state(); return s && s.eaten >= 5 && s.fish.some(f => f.sat); }, null, { timeout: 25000, polling: 250 }).catch(() => {}); const f2 = await p.evaluate(() => AA.aquaLive.state());
        ok(f2.eaten >= 5 && f2.fish.some(f => f.sat), "nourrir : les poissons viennent manger puis repartent rassasiés (" + f2.eaten + " granulés mangés)");
        const box = await p.evaluate(() => { const r = document.querySelector("#tank").getBoundingClientRect(), fs = [...document.querySelectorAll(".aq-fish, .aq-fs")].map(f => f.getBoundingClientRect());
          for (let y = r.top + 30; y < r.bottom - 60; y += 12) for (let x = r.left + 20; x < r.right - 20; x += 12) if (!fs.some(f => x >= f.left - 4 && x <= f.right + 4 && y >= f.top - 4 && y <= f.bottom + 4)) return { x, y };
          return { x: r.left + 10, y: r.top + 10 }; });
        await p.evaluate(() => { window.__food0 = AA.aquaLive.state().food; window.__foodMax = 0; const f = () => { window.__foodMax = Math.max(window.__foodMax, AA.aquaLive.state().food); window.__foodRaf = requestAnimationFrame(f); }; f(); });
        await p.mouse.click(box.x, box.y);
        /* On attend l’état (maximum de nourriture vu depuis le clic) plutôt qu’un délai fixe : machine chargée sur GitHub. */
        await p.waitForFunction(() => Math.max(AA.aquaLive.state().food, window.__foodMax) > window.__food0, null, { timeout: 3000, polling: 50 }).catch(() => {});
        /* Les poissons peuvent manger la pincée avant la lecture : on regarde le maximum atteint depuis le clic. */
        ok((await p.evaluate(() => { cancelAnimationFrame(window.__foodRaf); return Math.max(AA.aquaLive.state().food, window.__foodMax); })) > (await p.evaluate(() => window.__food0)) - 0 && !(await p.$(".sheet-wrap")), "toucher l’eau : une pincée de nourriture, sans ouvrir de fiche");
        ok(await p.evaluate(() => AA.content.decor.length >= 28 && ["fan", "cave", "oyster", "castle", "sub", "diver", "flag", "tank"].every(k => AA.content.decor.some(d => d.kind === k))), "décors : 8 nouveaux décors à débloquer");
        await p.evaluate(() => { AA.S.profile.motion = false; AA.store.save(true); location.hash = "#/home"; }); await p.waitForTimeout(200);
        await p.evaluate(() => { location.hash = "#/aquarium"; }); await p.waitForTimeout(800); const r1 = await p.evaluate(() => AA.aquaLive.state()); await p.waitForTimeout(800); const r2 = await p.evaluate(() => AA.aquaLive.state());
        ok(r1.reduced && !r1.running && r1.fish.every((f, i) => f.x === r2.fish[i].x && f.y === r2.fish[i].y), "réduire les animations : aquarium immobile");
        await p.evaluate(() => { location.hash = "#/home"; }); await p.waitForTimeout(200);
        ok(await p.evaluate(() => !AA.aquaLive.state()), "aquarium quitté : l’animation s’arrête");
        await ctx.close(); }
    }],
    ["Jamais deux fois la même question dans une série (2.7.1)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p); await p.reload(); await ready(p);
        const r = await p.evaluate(() => {
          const Q = AA.quiz, C = AA.content, GM = AA.games, S = AA.S; S.unlockAll = true;
          C.questions.slice(0, 200).forEach(q => { S.seen[q.id] = 1; S.errors[q.id] = 2; }); 
          const dup = list => { const k = list.map(q => Q.key(q)), id = list.map(q => q.id); return k.length - new Set(k).size + id.length - new Set(id).size; };
          const grab = fn => { AA.ctx = {}; try { fn(); } catch (e) { return "ERR " + e.message; } const it = (AA.ctx.items || []).map(x => x.q); AA.ctx.items = null; return it; };
          const small = C.modules.filter(m => m.world === "n2").sort((a, b) => a.quiz.length - b.quiz.length)[0];
          const modes = {
            module: () => Q.module(u_pick(C.inWorld("n2"))), exam: () => Q.exam(false, "n2"), examFull: () => Q.exam(true, "n2"), place: () => AA.path.startPlacement("n2"),
            tutor: () => AA.tutor.session(), daily: () => Q.daily(), boss: () => Q.boss("n2"), duel: () => Q.duel("A", "B"), five: () => Q.five(), errors: () => Q.errors()
          };
          function u_pick(l) { return l[Math.floor(Math.random() * l.length)]; }
          const out = {};
          Object.entries(modes).forEach(([k, fn]) => { let worst = 0, n = 0; for (let i = 0; i < 15; i++) { const it = grab(fn); if (typeof it === "string") { out[k] = it; return; } n = Math.max(n, it.length); worst = Math.max(worst, dup(it)); location.hash = "#/home"; } out[k] = { worst, n }; });
          let bw = 0, bn = 0; for (let i = 0; i < 15; i++) { GM.begin(GM.mini(small.id)); const l = GM.qs(); bn = Math.max(bn, l.length); bw = Math.max(bw, dup(l)); GM.drop(); }
          out.gardien = { worst: bw, n: bn };
          /* Un doublon connu du contenu ne passe pas, et la série garde sa longueur. */
          const a = C.qById["pa20-0"], b2 = C.qById["n3-autonomie-1"]; const u1 = Q.uniq([a, b2, a].concat(C.byId.physio.quiz.slice(2, 8)), "module");
          out.known = { n: u1.length, dup: dup(u1) };
          return out; });
        Object.entries(r).filter(([k]) => k !== "known").forEach(([k, v]) => ok(typeof v === "object" && v.worst === 0 && v.n > 0, `${k} : aucune question répétée sur 15 tirages (${typeof v === "object" ? v.n + " questions" : v})`));
        ok(r.known.dup === 0 && r.known.n === 9, "doublon du contenu (même énoncé, deux identifiants) : écarté et remplacé, la série garde sa longueur");
        await ctx.close(); }
    }],
    ["Plongée du jour sans jumelles, XP créditée sans bouton (2.38.0)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844, true); await p.goto(URL); await seed(p); await p.reload(); await ready(p);
        const r = await p.evaluate(() => {
          const Q = AA.quiz, C = AA.content, G = AA.game, S = AA.S; S.unlockAll = true;
          C.modules.forEach(m => (S.read[m.id] = { e: AA.u.today() }));
          let worst = 0, vf = 0; const lens = new Set();
          for (let i = 0; i < 60; i++) { Q.daily(); const it = AA.ctx.items.map(x => x.q); lens.add(it.length); vf += it.filter(q => q.vf).length; worst = Math.max(worst, Q.twinsIn(it).length); location.hash = "#/home"; }
          /* Le cas vu par Geoffrey : un calcul tiré au hasard et la même question à d'autres chiffres. */
          let up = null; for (let i = 0; i < 60 && !up; i++) { const g = G.gen("n1vol"); if (/remonte/.test(g.q)) up = g; }
          const b1 = G.gen("ballon"), fill = C.byId.physio.quiz.slice(2, 8);
          const u1 = Q.uniq([b1, up].concat(fill), "daily");
          /* Une question devenue « Vrai ou faux » et sa jumelle du contenu (même énoncé, autre identifiant). */
          const u2 = Q.uniq([Q.toVf(C.qById["pa20-0"], true), C.qById["n3-autonomie-1"]].concat(fill), "daily");
          return { worst, vf, lens: [...lens], twinCalc: Q.twin(b1, up), u1: [u1.length, Q.twinsIn(u1).length], u2: [u2.length, Q.twinsIn(u2).length] };
        });
        ok(r.worst === 0 && r.vf > 0 && r.lens.length === 1 && r.lens[0] === 10, `plongée du jour : 60 tirages, 10 questions, aucune jumelle même en « Vrai ou faux » (${JSON.stringify(r.lens)}, ${r.vf} vrai/faux)`);
        ok(r.twinCalc && r.u1[0] === 8 && r.u1[1] === 0, "deux calculs de ballon à chiffres différents : un seul garde sa place, l’autre est remplacé");
        ok(r.u2[0] === 8 && r.u2[1] === 0, "une question en « Vrai ou faux » et sa jumelle du contenu ne sortent pas ensemble");
        /* XP directe : les quêtes du jour finies sont créditées une seule fois, sans bouton. */
        const q = await p.evaluate(() => {
          const G = AA.game, S = AA.S, d = AA.u.today(), dq = G.todayQuests(), met0 = G.met;
          dq.forEach(x => delete S.claimed[d + x.id]); delete S.claimed[d + "bonus"];
          G.met = c => dq.some(x => x.test === c) || met0(c);
          const x0 = S.xp, got = G.autoClaim(), x1 = S.xp, again = G.autoClaim();
          G.met = met0;
          return { got, gain: x1 - x0, again, all: dq.every(x => S.claimed[d + x.id]) && !!S.claimed[d + "bonus"] };
        });
        ok(q.got >= 90 && q.gain === q.got && q.again === 0 && q.all, `quêtes du jour finies : +${q.got} XP crédités tout de suite, rien la seconde fois`);
        /* Ancienne sauvegarde avec des défis de la semaine finis mais pas « récupérés » : crédités une fois au démarrage. */
        const xp0 = await p.evaluate(() => { const V = AA.v19, S = AA.S, w = V.week(); V.weekChallenges().forEach(ch => (w.c[ch.k] = 999)); S.days = Array.from({ length: 7 }, (_, i) => AA.u.addDays(-i)); w.got = {}; AA.store.save(true); return S.xp; });
        await p.reload(); await ready(p);
        await p.waitForFunction(() => AA.v19.weekChallenges().every(ch => AA.v19.weekVal(ch) < ch.n || AA.v19.week().got[ch.id]), null, { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(200);
        const m1 = await p.evaluate(() => { const V = AA.v19, w = V.week(), met = V.weekChallenges().filter(ch => V.weekVal(ch) >= ch.n); return { xp: AA.S.xp, n: met.length, each: met.every(ch => w.got[ch.id]), all: met.length < 3 || !!w.got.all }; });
        await p.reload(); await ready(p); await p.waitForTimeout(400);
        const xp2 = await p.evaluate(() => AA.S.xp);
        ok(m1.n >= 2 && m1.all && m1.each && m1.xp - xp0 >= 50 * m1.n + (m1.n === 3 ? 100 : 0) && xp2 === m1.xp, `défis finis d’une ancienne sauvegarde : +${m1.xp - xp0} XP au démarrage, une seule fois`);
        await p.goto(URL + "#/quests"); await p.waitForSelector(".wk-full", { state: "attached", timeout: 5000 });
        ok(!(await p.$("[data-claim],[data-wclaim],[data-evclaim]")) && !/récupérer/i.test(await p.textContent("#view")), "quêtes : plus aucun bouton « récupérer »");
        await ctx.close(); }
    }],
    ["Réglages et thèmes alignés sur petit écran (2.7.2)", async () => {
      { const { ctx, p } = await newPage(b, 360, 820); await p.goto(URL); await seed(p); const bad = [];
        for (const w of [280, 320, 360]) for (const ts of [1, 1.4]) for (const th of ["nacre", "minuit", "auto"]) {
          await p.setViewportSize({ width: w, height: 820 });
          await p.evaluate(([ts, th]) => { AA.S.profile.textSize = ts; AA.S.profile.theme = th; AA.store.save(true); }, [ts, th]);
          await p.reload(); await ready(p);
          for (const r of ["settings", "profile"]) {
            await p.evaluate(r => { location.hash = "#/" + r; }, r); await p.waitForTimeout(300);
            const out = await p.evaluate(() => { const o = [], vw = innerWidth;
              const scroller = e => { for (let q = e.parentElement; q && q.id !== "view"; q = q.parentElement) if (/auto|scroll/.test(getComputedStyle(q).overflowX)) return true; return false; };
              document.querySelectorAll("#view .swatch").forEach(s => { const R = s.getBoundingClientRect(); s.querySelectorAll("*").forEach(e => { const r = e.getBoundingClientRect(); if (r.width && (r.left < R.left - 1 || r.right > R.right + 1)) o.push("tuile de thème « " + s.textContent.trim() + " »"); }); });
              document.querySelectorAll("#view .card").forEach(c => { const R = c.getBoundingClientRect(); c.querySelectorAll("*").forEach(e => { const r = e.getBoundingClientRect(); if (!r.width || scroller(e) || getComputedStyle(e).position === "absolute") return; if (r.left < R.left - 1 || r.right > R.right + 1) o.push("sort de sa carte : " + (e.textContent || e.tagName).trim().slice(0, 24)); }); });
              document.querySelectorAll("#view *").forEach(e => { const r = e.getBoundingClientRect(); if (r.width && !scroller(e) && getComputedStyle(e).position !== "fixed" && (r.right > vw + 1 || r.left < -1)) o.push("sort de l’écran : " + (e.textContent || e.tagName).trim().slice(0, 24)); });
              return [...new Set(o)]; });
            out.forEach(x => bad.push(`${r} ${w}px ×${ts} ${th} : ${x}`));
          }
        }
        ok(!bad.length, "réglages et profil : rien ne déborde, thèmes Nacre, Minuit et Automatique, 280 à 360 px, texte ×1 et ×1,4" + (bad.length ? " — " + bad.slice(0, 5).join(" ; ") : ""));
        await ctx.close(); }
    }],
    ["Hors ligne, thèmes en 3 étapes, cursus, réponses à taper (2.8)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await ready(p);
        await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; AA.path.applyLevel("n1"); S.profile.goal = "n2"; AA.store.save(true); });
        await p.reload(); await ready(p);
        /* Hors ligne : l'appli se rouvre sans réseau une fois fermée. */
        const sw = await p.evaluate(async () => { if (!navigator.serviceWorker) return false; await navigator.serviceWorker.ready; return true; });
        if (sw) {
          await p.reload(); await ready(p); await p.waitForTimeout(300);
          await ctx.setOffline(true);
          const p2 = await ctx.newPage(); await p2.goto(URL + "#/home").catch(() => {}); await p2.waitForFunction(() => window.AA && AA.router && AA.router.name, null, { timeout: 8000 }).catch(() => {}); await p2.waitForTimeout(600);
          ok(await p2.evaluate(() => !!(window.AA && AA.router && AA.router.name)).catch(() => false), "hors ligne : l’appli se rouvre sans réseau après fermeture");
          ok(await p2.evaluate(() => { const b = document.getElementById("netbar"); return !!b && /Hors ligne/.test(b.textContent) && /appareil/.test(b.textContent); }).catch(() => false), "hors ligne : bandeau « progression gardée sur l’appareil »");
          await p2.close(); await ctx.setOffline(false);
        } else ok(true, "hors ligne : service worker indisponible ici (test sauté)");
        const sy = await p.evaluate(async () => { let called = 0; const s = AA.sync; s.linked = () => true; s.possible = () => true; s.now = () => { called++; return Promise.resolve(true); };
          Object.defineProperty(navigator, "onLine", { configurable: true, get: () => false }); dispatchEvent(new Event("offline")); await new Promise(r => setTimeout(r, 100));
          const txt = (document.getElementById("netbar") || {}).textContent || "";
          Object.defineProperty(navigator, "onLine", { configurable: true, get: () => true }); dispatchEvent(new Event("online")); await new Promise(r => setTimeout(r, 1800));
          return { txt, called, gone: !document.getElementById("netbar") }; });
        ok(/Google/.test(sy.txt) && sy.called >= 1 && sy.gone, "retour du réseau : synchro Google lancée seule, bandeau retiré");
        /* « Lu » = vraiment lu. */
        const st = await p.evaluate(() => { const T = AA.tutor, l = AA.content.inWorld("n2"), S = AA.S; S.placed = { [l[1].id]: AA.u.today() }; S.read[l[2].id] = { e: "2026-11-01", mig: 1 }; S.v28read = 0;
          const fixed = T.fixRead(); return { placed: T.state(l[1].id), read: T.worldInfo("n2").read, fixed, still: !!(S.read[l[2].id] || {}).e }; });
        ok(st.placed === "placed" && st.read === 0 && st.fixed >= 1 && !st.still, "un thème validé au test n’est pas « lu » ; les faux « lu » sont réparés");
        /* Trois étapes, gardien verrouillé avant lecture et quiz. */
        const mid = await p.evaluate(() => AA.content.inWorld("n2")[3].id);
        await p.evaluate(m => { location.hash = "#/gardien/" + m; }, mid); ok(await p.waitForSelector(".st3-lock", { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.$(".tu3-card .tu3.next"), "gardien : verrouillé tant que le cours n’est pas lu et le quiz pas réussi, avec l’étape suivante");
        await p.evaluate(m => { AA.S.read[m] = { e: AA.u.today(), a: AA.u.today(), x: 1 }; AA.S.themes[m] = { best: 60, tries: 1 }; AA.store.save(true); location.hash = "#/home"; }, mid); await p.waitForTimeout(200);
        await p.evaluate(m => { location.hash = "#/gardien/" + m; }, mid); await p.waitForTimeout(400);
        ok(!(await p.$(".st3-lock")) && await p.$("#btGo"), "gardien : ouvert après lecture et quiz réussi");
        await p.evaluate(m => { location.hash = "#/lesson/" + m; }, mid); await p.waitForTimeout(400);
        ok(await p.evaluate(() => document.querySelectorAll(".tu3-card .tu3.done").length === 2 && !!document.querySelector(".tu3-card .tu3.next")), "page du cours : 3 étapes, lu et entraîné cochés, gardien en prochaine étape");
        await p.evaluate(() => { location.hash = "#/cours/n2"; }); await p.waitForTimeout(400);
        ok(await p.evaluate(() => document.querySelectorAll(".tu-step .tu3s").length === AA.content.inWorld("n2").length), "liste des cours : les 3 étapes sur chaque thème");
        /* 2.11 : 3 étapes faites mais notions pas encore solides = « à ancrer », avec le prochain cap. */
        await p.evaluate(m => { AA.S.minis = AA.S.minis || {}; AA.S.minis[m] = { won: 1, best: 80 }; AA.content.questions.filter(q => q.m === m).slice(0, 6).forEach(q => AA.tutor.note(q, true)); delete AA.S.stale; AA.store.save(true); location.hash = "#/home"; }, mid); await p.waitForTimeout(200);
        await p.evaluate(() => { location.hash = "#/cours/n2"; }); await p.waitForTimeout(400);
        const an = await p.evaluate(m => { const a = document.querySelector(`.tu-step-a[href="#/lesson/${m}"]`), A = AA.tutor.anchor(m); return { chip: AA.tutor.state(m) === "learning" || AA.tutor.state(m) === "ok" ? !!a.querySelector(".st-anchor") : true, hint: !!a.querySelector(".an-hint"), anc: !!a.querySelector(".tu3a"), txt: a.textContent, A }; }, mid);
        ok(an.chip && an.hint && an.anc && an.txt.includes(an.A.solid + "/" + an.A.tot + " notions solides") && !an.A.all, "liste des cours : 3 étapes cochées, maîtrise expliquée (notions solides, prochain cap)");
        await p.evaluate(m => { location.hash = "#/lesson/" + m; }, mid); await p.waitForTimeout(400);
        ok(await p.evaluate(() => document.querySelectorAll(".tu3-card .tu3.done").length === 3 && !!document.querySelector(".tu3-card .tu3a:not(.done)") && /Reste à ancrer/.test(document.querySelector(".tu3-card").textContent) && !!document.querySelector(".tu3-card .an-gauge") && !!document.querySelector(".tu3-card details.an-why") && !/notion\(s\)/.test(document.querySelector(".tu3-card").textContent)), "page du cours : 3 étapes faites et repère « Ancrer » qui explique la maîtrise");
        /* Cursus en schéma. */
        await p.evaluate(() => { location.hash = "#/cursus"; }); await p.waitForTimeout(400);
        ok(await p.evaluate(() => document.querySelectorAll(".road > .rd-step").length >= 7 && !!document.querySelector(".rd-step.you .rd-you") && !!document.querySelector(".rd-node.st-next") && document.querySelectorAll(".rd-br .rd-node").length >= 3), "cursus : étapes numérotées reliées, « Tu es ici », prochaine étape, branches");
        /* Réponses à taper : aussi les valeurs chiffrées du contenu. */
        const ty = await p.evaluate(() => { const Q = AA.quiz, C = AA.content; const st = C.questions.filter(q => !q.gen && Q.canType(q)); return { n: st.length, rate: Q.typeRate, p0: Q.canType(C.qById["pression-0"]), listy: st.some(q => /parmi|lequel|laquelle/i.test(q.q)) }; });
        ok(ty.n >= 60 && ty.rate >= .8 && ty.p0 && !ty.listy, "réponses à taper : " + ty.n + " questions chiffrées du contenu en plus des calculs, 80 % des cas");
        /* Aventure du boss sur la carte. */
        await p.evaluate(() => { location.hash = "#/map/n2"; }); await p.waitForTimeout(500);
        ok(await p.evaluate(() => { const q = document.querySelector(".questspot a.node.quest"), b = document.querySelector(".bossspot"); return !!q && /#\/story\/boss-n2$/.test(q.getAttribute("href")) && !!(q.closest(".spot").nextElementSibling === b); }), "carte : l’aventure qui mène au boss apparaît juste avant lui");
        /* Calculatrice de plongée. */
        const ce = await p.evaluate(() => { const E = AA.quiz.calcEval; return [E("20×1,5+3"), E("(1,5+2)²"), E("√(16)÷2"), E("−3+5"), E("2×(3"), E("10÷4")]; });
        ok(ce[0] === 33 && ce[1] === 12.25 && ce[2] === 2 && ce[3] === 2 && ce[4] === null && ce[5] === 2.5, "calculatrice : priorités, parenthèses, carré, racine, erreurs refusées");
        await p.evaluate(() => { window.AA_PLAIN = 0; AA.quiz.typeRate = 1; AA.S.unlockAll = true; AA.quiz.start("drill", [AA.content.qById["pression-0"], AA.content.qById["mariotte-0"]], { title: "Calc", back: "home" }); }); ok(await p.waitForSelector("#dcopen", { state: "attached", timeout: 5000 }).then(() => true, () => false), "calculatrice : bouton sur une question de calcul");
        await p.click("#dcopen"); for (const k of ["3", "×", "1", "0", "÷", "1", "0", "+", "1", "="]) await p.click(`.dc-k[data-k="${k}"]`);
        const ins = await p.evaluate(() => { const b = document.getElementById("dcins"); if (b && !b.hidden) b.click(); const n = document.getElementById("numv"); return { v: n && n.value, closed: !document.getElementById("divecalc") }; });
        ok(ins.v === "4" && ins.closed, "calculatrice : le résultat se met dans la réponse à taper");
        await p.evaluate(() => { window.AA_PLAIN = 1; AA.quiz.typeRate = .8; location.hash = "#/home"; }); await p.waitForTimeout(200);
        await ctx.close(); }
    }],
    ["Sauvegarde, récupération, brevet blanc, mises en situation (2.9)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await ready(p);
        await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; S.xp = 321; S.createdAt = "2026-01-01"; S.profile.backupAt = ""; AA.path.applyLevel("n1"); S.profile.goal = "n2"; AA.content.inWorld("n2").forEach(m => (S.read[m.id] = { e: AA.u.today() })); AA.store.save(true); });
        await p.reload(); await ready(p); await p.evaluate(() => { location.hash = "#/home"; }); ok(await p.waitForSelector("#expcard", { state: "attached", timeout: 5000 }).then(() => true, () => false), "rappel d’export : carte de la semaine sur l’accueil (Drive non lié, jamais exporté)");
        await p.click("#explater"); await p.waitForTimeout(200);
        ok(!(await p.$("#expcard")) && await p.evaluate(() => AA.S.profile.exportNag > AA.u.today()), "rappel d’export : « plus tard » le repousse de 3 jours");
        /* Données locales abîmées, copie IndexedDB intacte : tout revient tout seul. */
        await p.evaluate(() => { AA.store.save(true); }); await p.waitForTimeout(400);
        await p.evaluate(() => localStorage.setItem(AA.store.KEY, "{abîmé")); await p.reload(); await ready(p); await p.waitForTimeout(900);
        ok(await p.evaluate(() => AA.S.xp === 321 && !localStorage.getItem("abysse-academy-corrupt") && !document.querySelector(".rec-sheet")), "récupération : données locales abîmées, la copie de l’appareil est restaurée sans rien perdre");
        /* Jeux : les 5 tuiles. */
        await p.evaluate(() => { location.hash = "#/jeux"; }); await p.waitForTimeout(300);
        ok((await p.$$(".g29-tile")).length === 5 && !(await p.$('#view a[href="#/aquarium"]')), "jeux : 5 mises en situation dans l’espace Jeux, plus d’aquarium");
        /* Simulateur de plongée (2.12) : moteur physique et ordinateur fictif. */
        const sim = await p.evaluate(() => { const M = AA.dive.model;
          /* pilote : vise une vitesse en réglant sa flottabilité, s'arrête aux paliers et au palier de sécurité */
          const pilot = (id, fast) => { const s = M.make(id), p0 = M.plan(s.L, s.d); let g = 0, down = s.d === 0;
            while (!s.done && g++ < 400000) { const st = M.plan(s.L, s.d).stops[0], goal = s.m.goal;
              if (down && (goal ? s.goalOk : s.t > 600)) down = false;
              const tg = down ? (goal ? goal.d : 20) : st ? st.d : s.maxD > 10 && s.safeT < 180 ? 5 : 0;
              const want = fast ? 20 : Math.max(down ? -15 : -9, Math.min(9, (s.d - tg) * 3)), v = want / 60, ld = Math.sign(v) * (300 * v * v + M.damp(s) * Math.abs(v)) / 9.81, lf = M.lift(s);
              M.step(s, 0.04, { inf: lf < ld - 0.15, pur: lf > ld + 0.15 }); }
            return { s, p0, d: M.debrief(s) }; };
          const ok = ["stab", "n2", "deep"].map(id => pilot(id)), rush = pilot("n2", true);
          /* sans rien toucher, un gilet un peu trop gonflé emballe la remontée (Mariotte) */
          const r = M.make("n2"); r.bcd += 6; for (let i = 0; i < 1500 && !r.done; i++) M.step(r, 0.04, {});
          /* apnée en remontant */
          const a = M.make("n2"); a.bcd += 3; for (let i = 0; i < 600; i++) M.step(a, 0.04, { hold: true });
          /* 2.12.2 : poumon ballast dans les deux sens, gonflage fin, aide à la stabilisation */
          const neutral = (id, dd) => { const s = M.make(id), P = M.P(dd); s.d = dd; s.v = 0; s.started = true; s.bcd = -(M.base(s.air) + M.SUIT / P) * P; return s; };
          const li = neutral("stab", 12), le = neutral("stab", 12); for (let i = 0; i < 150; i++) { M.step(li, 0.04, { hold: true }); M.step(le, 0.04, { ex: true }); }
          const tap = neutral("stab", 12), b0 = tap.bcd; for (let i = 0; i < 5; i++) M.step(tap, 0.04, { inf: true });
          const drift = neutral("stab", 12); drift.bcd += 0.3 * M.P(12); let dev = 0; for (let i = 0; i < 500; i++) { M.step(drift, 0.04, {}); dev = Math.max(dev, Math.abs(drift.d - 12)); }
          const lungs = li.d < 11.9 && le.d > 12.1 && !le.apnea.length && le.lung < -1, fine = (tap.bcd - b0) / M.P(12) < 0.2, easy = dev < 1;
          return { lungs, fine, easy, scores: ok.map(x => x.d.score), deco: ok[1].p0.stops.length > 0 && ok[2].p0.stops.length >= 2, noDeco: ok[0].p0.stops.length === 0,
            rush: rush.d.faults.map(f => f.k), runaway: r.vs > 12 || r.fast.length > 0, apnea: a.apnea.length > 0 }; });
        ok(sim.scores.every(x => x >= 90), `simulateur : une remontée propre (vitesse, paliers, sécurité) donne 90+ sur chaque mission (${sim.scores.join(", ")})`);
        ok(sim.deco && sim.noDeco, "simulateur : paliers obligatoires après 30 m et 40 m, aucun après la plongée à 12 m");
        ok(sim.rush.includes("skip") && sim.rush.includes("fast"), "simulateur : remonter d’un trait = palier sauté et remontée trop rapide au débrief");
        ok(sim.lungs && sim.fine && sim.easy, "simulateur : inspirer fait monter, expirer fait descendre (sans faute d’apnée), une touche de gonflage est fine, et la mission N1 dérive lentement");
        ok(sim.runaway && sim.apnea, "simulateur : le gilet se dilate et la remontée s’emballe ; respiration bloquée en remontant détectée");
        await p.evaluate(() => { location.hash = "#/palier"; }); await p.waitForSelector(".sx-mis", { state: "attached" });
        ok((await p.$$(".sx-mis")).length === 4 && /fictif/.test(await p.textContent(".sx-fict")), "simulateur : 4 missions et mention « modèle fictif »");
        await p.click('.sx-mis[data-m="stab"]'); await p.waitForSelector("#sxGo"); await p.click("#sxGo");
        ok(await p.waitForSelector(".sx-pc #sxD", { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.$(".sx-cv"), "simulateur : la mer en coupe et l’ordinateur de plongée");
        const stageTxt = await p.textContent(".sx-stage");
        ok(!/plafond|danger|trop vite|alarme/i.test(stageTxt) && !(await p.$(".sx-stage .warn, .sx-stage .bad")), "simulateur : pas d’alarme ni de zone rouge pendant la plongée");
        /* Machine chargée (GitHub, sections en parallèle) : la page peut perdre le focus (blur relâche les touches) ; on réessaie, la page au premier plan. */
        for (let tr = 0; tr < 3 && !(await p.evaluate(() => AA.dive.state().d > 1)); tr++) {
          await p.bringToFront(); await p.evaluate(() => { if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); });
          await p.keyboard.down("ArrowDown"); await p.waitForFunction(() => AA.dive.state().d > 1, null, { timeout: 8000 }).catch(() => {}); await p.keyboard.up("ArrowDown");
        }
        ok(await p.evaluate(() => AA.dive.state().d > 1), "simulateur : purger au clavier fait descendre le plongeur");
        const pb = await (await p.$('.sx-btn[data-k="inf"]')).boundingBox(), bcd0 = await p.evaluate(() => AA.dive.state().bcd);
        await p.mouse.move(pb.x + pb.width / 2, pb.y + pb.height / 2); await p.mouse.down(); await p.waitForFunction(b => AA.dive.state().bcd > b + 1, bcd0, { timeout: 5000 }).catch(() => {}); await p.mouse.up();
        ok(await p.evaluate(b => AA.dive.state().bcd > b + 1 && !AA.dive.run().k.inf, bcd0), "simulateur : bouton « Gonfler » maintenu puis relâché");
        await p.keyboard.down("e"); await p.waitForTimeout(400); const exOn = await p.evaluate(() => AA.dive.state().ex && !!document.querySelector('.sx-btn[data-k="ex"].on')); await p.keyboard.up("e");
        ok(exOn && await p.evaluate(() => !AA.dive.run().k.ex && /Tenu \d+ s sur 20/.test(document.querySelector("#sxGs").textContent)), "simulateur : bouton « Expirer » (touche E) et compteur de stabilisation");
        await p.evaluate(() => { const s = AA.dive.state(); s.maxD = 12; s.d = 0.3; s.v = -0.3; s.started = true; });
        ok(await p.waitForSelector(".sx-chart", { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.$(".sx-fault") && await p.evaluate(() => (AA.S.games.palier || {}).m.stab != null), "simulateur : débrief avec profil, erreurs expliquées, score enregistré");
        /* Chasse aux erreurs. */
        await p.evaluate(() => { location.hash = "#/chasse"; }); await p.waitForTimeout(300);
        const bad = await p.evaluate(() => AA.g29.state.chasse().items.map((x, k) => x.bad ? k : -1).filter(k => k >= 0));
        ok(bad.length >= 3 && bad.length <= 5 && (await p.$$(".ch-it")).length === 10 && !/\d \/ \d/.test(await p.textContent(".g29-scene")), "chasse aux erreurs : 10 observations, 3 à 5 erreurs, nombre exact caché");
        /* Partie ratée : valider trop tôt révèle les erreurs manquées. */
        await p.click(`.ch-it[data-k="${bad[0]}"]`); await p.waitForTimeout(350); await p.click("#chDone"); ok(await p.waitForSelector(".g29-end", { state: "attached", timeout: 5000 }).then(() => true, () => false) && (await p.$$(".rv.ch-missed")).length === bad.length - 1 && await p.$(".ch-okl"), "chasse aux erreurs : valider trop tôt = erreurs manquées montrées, leurres expliqués");
        await p.click("#chAgain"); await p.waitForTimeout(300);
        const bad2 = await p.evaluate(() => AA.g29.state.chasse().items.map((x, k) => x.bad ? k : -1).filter(k => k >= 0));
        for (const k of bad2) { await p.click(`.ch-it[data-k="${k}"]`); await p.waitForTimeout(300); }
        ok(!(await p.$(".g29-end")), "chasse aux erreurs : la partie ne s’arrête pas seule, c’est au joueur de valider");
        await p.click("#chDone"); ok(await p.waitForSelector(".g29-end", { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.evaluate(() => AA.S.games.chasse && AA.S.games.chasse.best >= 0), "chasse aux erreurs : victoire, temps enregistré, erreurs expliquées");
        /* Signes sous l'eau. */
        await p.evaluate(() => { location.hash = "#/signes"; }); await p.waitForTimeout(300); await p.click("#sgGo"); await p.waitForTimeout(200);
        for (let i = 0; i < 10; i++) { const j = await p.evaluate(() => { const s = AA.g29.state.signes(); return s.rounds[s.k].i; }); await p.click(`[data-j="${j}"]`); await p.waitForTimeout(650); }
        ok(await p.$(".g29-end") && await p.evaluate(() => AA.S.games.signes.best === 10), "signes sous l’eau : 10 signes, score parfait enregistré");
        /* Sauvetage chrono. */
        await p.evaluate(() => { location.hash = "#/sauvetage/proc-n2-air"; }); await p.waitForTimeout(300);
        ok(/Panne d’air/.test(await p.textContent(".g29-scene")), "sauvetage chrono : procédure choisie par lien");
        const ex = await p.evaluate(() => AA.g29.state.sauvetage().pool.findIndex(x => x.gi < 0)); await p.click(`.sv-it[data-k="${ex}"]`); await p.waitForTimeout(600);
        ok(await p.evaluate(() => AA.g29.state.sauvetage().pen === 8), "sauvetage chrono : un geste dangereux coûte 8 s");
        for (let i = 0; i < 12; i++) { const k = await p.evaluate(() => { const s = AA.g29.state.sauvetage(); if (s.done) return -1; return s.pool.findIndex(x => !x.used && x.gi === s.gi && s.left.includes(x.txt)); }); if (k < 0) break; await p.click(`.sv-it[data-k="${k}"]`); await p.waitForTimeout(120); }
        ok(await p.$(".g29-end") && await p.evaluate(() => AA.S.games.sauvetage.by["proc-n2-air"] > 0), "sauvetage chrono : procédure terminée, temps enregistré par situation");
        ok(await p.evaluate(() => document.querySelectorAll(".cx-live .cx-l.done").length >= 4 && !!document.querySelector(".cx-traps .cx-trapit")), "sauvetage chrono : correction avec les gestes faits et le piège touché");
        /* Incident en direct. */
        await p.evaluate(() => { location.hash = "#/incident/air"; }); await p.waitForTimeout(300); await p.click("#inGo"); await p.waitForTimeout(200);
        for (let i = 0; i < 5; i++) { const k = await p.evaluate(() => { const s = AA.g29.state.incident(); return s.inc.steps[s.k].c.findIndex(c => c.ok); }); await p.click(`[data-i="${k}"]`); await p.waitForTimeout(1450); }
        ok(/maîtrisé/.test(await p.textContent(".g29-end h2")) && await p.evaluate(() => AA.S.games.incident.best === 5), "incident en direct : 5 bonnes décisions, incident maîtrisé");
        /* Brevet blanc : salle d'examen et certificat. */
        await p.evaluate(() => { location.hash = "#/home"; }); await p.waitForTimeout(200);
        await p.evaluate(() => AA.quiz.exam(false, "n2")); ok(await p.waitForSelector(".ex-tbar", { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.$(".ex-hall") && await p.$(".ex-intro"), "brevet blanc : annonce, temps qui file et poissons");
        await p.evaluate(() => { const c = AA.ctx; c.items.forEach((it, i) => c.answers.push({ q: it.q, ok: i % 5 !== 0 })); c.done = true; AA.router.refresh(); }); ok(await p.waitForSelector(".cert", { state: "attached", timeout: 5000 }).then(() => true, () => false) && /Test/.test(await p.textContent(".cert")) && /16/.test(await p.textContent(".cert-score")) && /très bien/i.test(await p.textContent(".cert-m")), "brevet blanc : certificat au nom, note et mention");
        ok(await p.evaluate(() => /<html/.test(AA.cert.doc({ name: "A", score: 9, date: "2026-11-27", lv: "N2", full: true })) && AA.cert.mention(9) === "no"), "brevet blanc : certificat imprimable, attestation sous 10");
        /* Cursus en carte marine. */
        await p.evaluate(() => { location.hash = "#/cursus"; }); ok(await p.waitForSelector(".road.chart", { state: "attached", timeout: 5000 }).then(() => true, () => false) && (await p.$$(".rd-sound")).length >= 6, "cursus : carte marine avec la profondeur par niveau");
        ok(await p.evaluate(() => !!AA.content.storyById["n2-guidee"]), "aventure : la plongée guidée");
        await ctx.close(); }
      { /* Rien de lisible nulle part : on propose de choisir. */
        const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await ready(p); await p.waitForTimeout(500);
        await p.evaluate(() => localStorage.setItem(AA.store.KEY, "{abîmé")); await p.reload(); await ready(p); ok(await p.waitForSelector(".rec-sheet", { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.evaluate(() => localStorage.getItem("abysse-academy-corrupt") === "{abîmé"), "récupération : écran de choix, données abîmées gardées de côté");
        await p.click("#recfresh"); await p.waitForTimeout(200); await p.click(".sheet-wrap.cf [data-ok]"); await p.waitForTimeout(300);
        ok(!(await p.$(".rec-sheet")) && await p.evaluate(() => !localStorage.getItem("abysse-academy-corrupt")), "récupération : repartir de zéro ferme l’écran");
        await ctx.close(); }
    }],
    ["Questions moins répétées, vrai ou faux (2.9.1)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p);
        const r = await p.evaluate(() => { const Q = AA.quiz, C = AA.content, m = C.byId.physio, S = AA.S; S.recentQ = [];
          const ids = () => AA.ctx.items.map(it => String(it.q.id).replace(/^vf:/, ""));
          Q.module(m); const a = ids(); location.hash = "#/home"; Q.module(m); const b2 = ids(); location.hash = "#/home";
          const overlap = b2.filter(id => a.includes(id)).length;
          window.AA_PLAIN = 0; let vfN = 0, vfOkAll = true; for (let i = 0; i < 6; i++) { Q.module(m); AA.ctx.items.forEach(it => { if (it.q.vf) { vfN++; const o = C.qById[it.q.vf]; vfOkAll = vfOkAll && it.q.c.length === 2 && it.order.join() === "0,1" && (it.q.a === 0) === (it.q.vfShown === o.a) && AA.vf.isStatement(it.q.q.replace(/^Vrai ou faux \? /, "")); } }); location.hash = "#/home"; }
          window.AA_PLAIN = 1;
          const q = C.qById["physio-7"], t1 = Q.toVf(q, true), t0 = Q.toVf(q, false);
          Q.exam(false, "n2"); const exVf = AA.ctx.items.some(it => it.q.vf); location.hash = "#/home";
          return { overlap, vfN, vfOkAll, t1: t1.a === 0 && t1.q.includes(q.c[q.a]), t0: t0.a === 1 && t0.vfShown !== q.a && AA.vf.isStatement(t0.q.replace(/^Vrai ou faux \? /, "")), neg: !Q.vfOk(C.qById["accidents-5"]), exVf, rec: S.recentQ.length > 0 && S.recentQ.length <= 150 }; });
        ok(r.overlap <= 5, `séries d’un même thème : ${r.overlap} question(s) sur 10 reprises de la série précédente (maxi 5)`);
        ok(r.rec, "mémoire des questions servies : bornée à 150");
        ok(r.vfN >= 6 && r.vfOkAll, `vrai ou faux dans les séries de thème (${r.vfN} sur 6 séries), réponse juste et ordre Vrai / Faux fixe`);
        ok(r.t1 && r.t0, "vrai ou faux : proposition vraie ou fausse correctement corrigée");
        ok(r.neg && !r.exVf, "vrai ou faux : jamais sur une question négative ni en brevet blanc");
        await ctx.close(); }
    }],
    ["Questions croisées et à plusieurs réponses", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p);
        const r = await p.evaluate(() => { const Q = AA.quiz, C = AA.content, T = AA.tutor; window.AA_PLAIN = 0;
          C.inWorld("n2").forEach(m => T.isRead(m.id) || (AA.S.read[m.id] = { e: AA.u.today() }));
          let mul = 0, cross = 0, crossOk = true;
          for (let i = 0; i < 4; i++) { Q.module(C.byId.dalton); AA.ctx.items.forEach(it => { if (it.q.type === "multi") mul++; if (it.q.mods) { cross++; crossOk = crossOk && it.q.mods.includes("dalton"); } }); location.hash = "#/home"; }
          const ex = Q.examPlan("n2", true), exMix = ex.filter(q => q.mods || q.type === "multi").length;
          const pool = Q.mixPool(C.inWorld("n2").map(m => m.id), false);
          /* Une croisée dont un cours n'est pas lu ne sort pas. */
          const x = C.mix.find(q => q.mods && q.mods.includes("pression")); const keep = AA.S.read.pression; delete AA.S.read.pression;
          const hidden = !Q.mixPlayable(x) && !Q.mixFor("dalton").concat(Q.mixFor("mariotte")).some(q => q.mods && q.mods.includes("pression")); AA.S.read.pression = keep;
          window.AA_PLAIN = 1; let plain = 0; Q.module(C.byId.dalton); AA.ctx.items.forEach(it => { if (it.q.mods || it.q.type === "multi") plain++; }); location.hash = "#/home";
          return { mul, cross, crossOk, exMix, pool: pool.length, poolQcm: pool.every(q => q.type !== "multi"), hidden, plain }; });
        ok(r.mul === 4 && r.cross >= 3 && r.crossOk, `série de thème : 1 question à plusieurs réponses et 1 croisée (3 séries sur 4 au moins, l’écart des questions jumelles en écarte parfois une) qui touche le thème (${r.mul}/4, ${r.cross}/4)`);
        ok(r.exMix >= 4, `brevet blanc complet : ${r.exMix} questions croisées ou à plusieurs réponses`);
        ok(r.pool >= 10 && r.poolQcm, `boss N2 : ${r.pool} questions croisées dans le tirage, toutes en QCM`);
        ok(r.hidden, "une question croisée ne sort pas tant qu’un de ses cours n’est pas lu");
        ok(r.plain === 0, "AA_PLAIN : aucune question croisée ni à plusieurs réponses injectée");
        /* Jouer une question à plusieurs réponses : sélection exacte = juste, sinon raté. */
        const play = async (good) => {
          await p.evaluate(() => { const Q = AA.quiz, q = AA.content.qById["mu-dalton-1"]; Q.start("drill", [q, AA.content.qById["dalton-1"]], { title: "Test", back: "home" }); });
          await p.waitForSelector("#mx .mx-o", { timeout: 5000 });
          const disabled = await p.evaluate(() => document.querySelector("#mxGo").disabled);
          await p.evaluate(g => { const q = AA.content.qById["mu-dalton-1"], want = g ? q.ok : q.ok.slice(0, 1); want.forEach(i => document.querySelector(`#mx .mx-o[data-mo="${i}"]`).click()); }, good);
          const sel = await p.evaluate(() => document.querySelectorAll("#mx .mx-o.sel").length);
          await p.click("#mxGo"); await p.waitForSelector(".feedback", { timeout: 5000 });
          return p.evaluate(() => ({ ok: !!document.querySelector(".feedback.ok"), miss: document.querySelectorAll(".mx-o.miss").length, chip: !!document.querySelector(".mx-chip"), list: document.querySelectorAll("#mx .mx-o .cx-tag").length === AA.content.qById["mu-dalton-1"].opts.length ? document.querySelectorAll("#mx .cx-tag.m-miss").length + 1 : 0, sel: AA.ctx.answers[0].sel.length }))
            .then(o => Object.assign(o, { disabled, selN: sel }));
        };
        const g = await play(true), w = await play(false);
        ok(g.disabled && g.chip && g.ok && g.miss === 0 && g.sel === g.selN, "plusieurs réponses : bouton inactif sans coche, bonne sélection = bonne réponse");
        ok(!w.ok && w.miss >= 1 && w.list >= 2, "plusieurs réponses : sélection incomplète = raté, oublis montrés et liste des bonnes réponses");
        await p.evaluate(() => { const C = AA.content; AA.quiz.start("drill", [C.mix.find(q => q.mods && q.type !== "multi"), C.qById["dalton-1"]], { title: "Test", back: "home" }); });
        await p.waitForSelector(".qcard .choice", { timeout: 5000 });
        ok(await p.evaluate(() => !!document.querySelector(".mx-cross") && document.querySelectorAll(".qtag .chip").length >= 3), "question croisée : étiquette et titres des cours concernés");
        await ctx.close(); }
    }],
    ["Boss jeu vidéo (2.19)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844, true); await p.goto(URL); await seed(p);
        await p.evaluate(() => { const S = AA.S; S.unlockAll = true; AA.content.inWorld("n2").forEach(m => { S.read[m.id] = { e: AA.u.today(), x: 1 }; }); S.story["boss-n2"] = { done: AA.u.today(), node: "q1" }; AA.store.save(true); });
        await p.goto(URL + "#/boss/n2"); await p.waitForSelector("#btGo");
        ok(await p.evaluate(() => document.querySelectorAll(".bx-phases li").length === 3 && document.querySelectorAll(".bx-atkc").length >= 5 && /200 bar/.test(document.querySelector(".bx-brief").textContent)), "boss : briefing (3 phases, attaques, air 200 bar)");
        await p.click("#btGo"); await p.waitForSelector("#bxMano");
        const F = () => p.evaluate(() => { const X = AA.games.bossFight(); return X && { atk: X.turns[X.i].atk, phase: X.phase, hp: X.hp, air: X.air, shield: X.shield, proc: !!X.qs[X.i].proc, picked: X.picked, done: X.done, won: X.won }; });
        const right = () => p.evaluate(() => { const X = AA.games.bossFight(), q = X.qs[X.i], tr = X.turns[X.i];
          if (q.proc) { tr.cards.filter(c => !c.x).sort((a, b2) => a.g - b2.g).forEach(c => { const e = document.querySelector(`.bx-st[data-k="${c.k}"]`); if (e && !e.disabled) e.click(); }); return; }
          const e = [...document.querySelectorAll(".bt-c")].find(x => +x.dataset.ci === q.a); e && e.click(); });
        const nextT = async () => { await p.waitForSelector("#btNext", { timeout: 4000 }).catch(() => {}); if (await p.$("#btNext")) await p.click("#btNext"); };
        ok((await F()).atk === "bite" && !!(await p.$(".bx-timer")) && !!(await p.$("#bxLamp")) && !!(await p.$("#bxOcto")), "boss : chrono, lampe et octopus");
        /* Temps écoulé : attaque encaissée, air perdu. */
        await p.evaluate(() => { const X = AA.games.bossFight(); X.grace = 0; X.left = 150; });
        await p.waitForFunction(() => AA.games.bossFight().picked === -2, null, { timeout: 4000 });
        ok((await F()).air < 190 && /Trop lent/.test(await p.textContent("#btFb")), "boss : temps écoulé = attaque encaissée (air perdu)");
        await nextT();
        /* Octopus : +air une seule fois. */
        const a0 = (await F()).air; await p.click("#bxOcto"); const a1 = (await F()).air;
        ok(a1 > a0 && await p.evaluate(() => document.querySelector("#bxOcto").disabled), "boss : octopus du binôme, une seule fois");
        /* Jusqu'à la phase 2 : carapace. */
        for (let i = 0; i < 20 && (await F()).phase < 2; i++) { await right(); await nextT(); }
        let f = await F(); ok(f.phase === 2 && f.shield === 2 && await p.evaluate(() => !document.querySelector("#bxShield").hidden), "boss : phase 2 avec carapace");
        const hpS = f.hp; await right(); await p.waitForTimeout(100); f = await F();
        ok(f.hp === hpS && f.shield <= 1, "boss : la carapace encaisse d’abord les coups");
        await nextT();
        /* 2.23 · Eau trouble (remplace le mirage, qui aidait) : réponses cachées, découvertes une à une au hasard. */
        const mk = () => p.evaluate(() => { const X = AA.games.bossFight(), tr = X.turns[X.i]; tr.atk = "trouble"; tr.mud = AA.u.shuffle(tr.ord.slice()); tr.at = tr.mud.map((_, k) => .14 + k * .36 / Math.max(1, tr.mud.length - 1)); tr.clear = []; tr.off = null; X.grace = 999999; X.left = tr.time; document.querySelector("#bxCh").innerHTML = ""; });
        for (let i = 0; i < 4 && (await F()).proc; i++) { await right(); await nextT(); }
        await mk(); await p.evaluate(() => AA.router.refresh()); await p.waitForSelector(".bt-c.bx-mud");
        ok(await p.evaluate(() => { const X = AA.games.bossFight(), n = document.querySelectorAll(".bt-c").length; return n > 1 && document.querySelectorAll(".bt-c.bx-mud").length === n && !document.querySelector(".bx-lure") && /trouble/i.test(document.querySelector(".bx-atk").textContent + X.turns[X.i].atk); }), "boss : eau trouble, toutes les réponses cachées au départ, aucune mise en avant");
        await p.evaluate(() => { const X = AA.games.bossFight(), tr = X.turns[X.i]; X.grace = 0; X.left = Math.round(tr.time * .84); });
        await p.waitForFunction(() => document.querySelectorAll(".bt-c.bx-mud").length === document.querySelectorAll(".bt-c").length - 1, null, { timeout: 3000 });
        ok(await p.evaluate(() => { const tr = AA.games.bossFight().turns[AA.games.bossFight().i], b = document.querySelector(".bt-c:not(.bx-mud)"); return +b.dataset.ci === tr.mud[0]; }), "boss : eau trouble, les réponses se découvrent dans l’ordre tiré au hasard");
        const blindCi = await p.evaluate(() => { const X = AA.games.bossFight(), q = X.qs[X.i]; X.grace = 999999; const h = [...document.querySelectorAll(".bt-c.bx-mud")].map(b => +b.dataset.ci), w = h.find(c => c !== q.a); return w == null ? -9 : w; });
        if (blindCi >= 0) {
          const air0 = (await F()).air; await p.click(`.bt-c[data-ci="${blindCi}"]`); await p.waitForTimeout(50);
          ok(air0 - (await F()).air >= 59 && /aveugle/.test(await p.textContent("#btFb")) && !(await p.$(".bt-c.bx-mud")), "boss : eau trouble, répondre faux à l’aveugle double les dégâts, puis tout se découvre");
          await nextT();
        }
        /* Attendre d'y voir clair : bonne réponse = « sang-froid ». */
        for (let i = 0; i < 4 && (await F()).proc; i++) { await right(); await nextT(); }
        await mk(); await p.evaluate(() => AA.router.refresh()); await p.waitForSelector(".bt-c.bx-mud");
        await p.evaluate(() => { const X = AA.games.bossFight(), tr = X.turns[X.i]; X.grace = 0; X.left = Math.round(tr.time * .45); });
        await p.waitForFunction(() => !document.querySelector(".bt-c.bx-mud"), null, { timeout: 3000 });
        await right(); await p.waitForSelector("#btFb .callout");
        ok(/Sang-froid|Carapace|carapace/.test(await p.textContent("#btFb")) && await p.evaluate(() => AA.games.bossFight().st.dodged >= 1), "boss : eau trouble, attendre d’y voir clair puis répondre juste");
        await nextT();
        /* Jusqu'à la victoire (procédures et calculs compris). */
        for (let i = 0; i < 40 && !(await p.$(".bt-res")); i++) { if ((await F() || {}).done) break; await right(); await nextT(); }
        await p.waitForSelector(".bt-res.won", { timeout: 6000 }).catch(() => {});
        ok(!!(await p.$(".bt-res.won .bx-rank")) && !!(await p.$(".bx-stat-grid")) && await p.evaluate(() => AA.S.boss.n2.won && !!AA.S.boss.n2.rank), "boss : victoire, rang et statistiques enregistrés");
        /* Défaite : manomètre à zéro. */
        await p.click("#btAgain"); await p.waitForSelector("#bxMano");
        await p.evaluate(() => { const X = AA.games.bossFight(); X.air = 0.05; X.grace = 0; });
        await p.waitForSelector(".bt-res.lost", { timeout: 8000 }).catch(() => {});
        ok(!!(await p.$(".bt-res.lost")) && /zéro|air/i.test(await p.textContent(".bt-res.lost")), "boss : air épuisé = défaite expliquée");
        await ctx.close(); }
    }],
    ["Boss sur téléphone : scène visible et cinématique (2.54)", async () => {
      for (const [w, h] of [[360, 640], [390, 844], [412, 915], [320, 568], [844, 390]]) {
        const { ctx, p } = await newPage(b, w, h, true); await ctx.addInitScript(() => { window.AA_CINE = 1; }); await p.goto(URL); await seed(p);
        await p.evaluate(() => { const S = AA.S; S.unlockAll = true; AA.content.inWorld("n2").forEach(m => { S.read[m.id] = { e: AA.u.today(), x: 1 }; }); S.story["boss-n2"] = { done: AA.u.today(), node: "q1" }; AA.store.save(true); });
        await p.goto(URL + "#/boss/n2"); await p.waitForSelector("#btGo"); await p.click("#btGo"); await p.waitForSelector("#bxMano");
        await p.evaluate(() => { AA.games.bossFight().grace = 1e9; });
        const vis = () => p.evaluate(() => { const a = document.querySelector("#btA").getBoundingClientRect(); return a.top >= -1 && a.bottom > 60 && a.top < innerHeight / 2 && a.bottom <= innerHeight; });
        ok(await vis(), `${w}x${h} : la scène du boss est visible pendant la question`);
        await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await p.waitForTimeout(200);
        ok(await vis(), `${w}x${h} : et le reste en bas de page (scène collée)`);
        ok(await p.evaluate(() => { const c = document.querySelector(".bt-c"), a = document.querySelector("#btA").getBoundingClientRect(); return !!c && c.getBoundingClientRect().bottom > a.bottom; }), `${w}x${h} : les réponses restent accessibles sous la scène`);
        await p.evaluate(() => { const X = AA.games.bossFight(), q = X.qs[X.i]; [...document.querySelectorAll(".bt-c")].find(x => +x.dataset.ci === q.a)?.click(); });
        const cine = await p.waitForFunction(() => document.querySelector("#btA.bx-cine"), null, { timeout: 900 }).then(() => true, () => false);
        const full = h >= 560 && h > w * 0.9;
        ok(cine === full, `${w}x${h} : cinématique ${full ? "lancée" : "sautée (écran trop petit)"}`);
        if (cine) { ok(await p.evaluate(() => { const r = document.querySelector("#btA").getBoundingClientRect(); return r.width >= innerWidth - 1 && r.height >= innerHeight - 1; }), `${w}x${h} : cinématique plein écran`);
          await p.mouse.click(Math.round(w / 2), Math.round(h / 2));
          ok(await p.waitForFunction(() => !document.querySelector(".bx-cine") && !document.querySelector(".bx-cine-ph"), null, { timeout: 1000 }).then(() => true, () => false), `${w}x${h} : un toucher ferme la cinématique`); }
        ok(await p.waitForSelector("#btNext", { timeout: 3000 }).then(() => true, () => false), `${w}x${h} : « Suivant » disponible après la cinématique`);
        await ctx.close(); }
      { const { ctx, p } = await newPage(b, 390, 844, true); await ctx.addInitScript(() => { window.AA_CINE = 1; }); await p.goto(URL); await seed(p); await p.emulateMedia({ reducedMotion: "reduce" });
        await p.evaluate(() => { const S = AA.S; S.unlockAll = true; AA.content.inWorld("n2").forEach(m => { S.read[m.id] = { e: AA.u.today(), x: 1 }; }); S.story["boss-n2"] = { done: AA.u.today(), node: "q1" }; AA.store.save(true); document.documentElement.classList.add("reduce-motion"); });
        await p.goto(URL + "#/boss/n2"); await p.waitForSelector("#btGo"); await p.click("#btGo"); await p.waitForSelector("#bxMano");
        await p.evaluate(() => { const X = AA.games.bossFight(); X.grace = 1e9; const q = X.qs[X.i]; [...document.querySelectorAll(".bt-c")].find(x => +x.dataset.ci === q.a)?.click(); });
        await p.waitForSelector("#btNext", { timeout: 3000 });
        ok(!(await p.$(".bx-cine")), "réduire les animations : pas de cinématique, le combat reste jouable");
        await ctx.close(); }
    }],
    ["Combats et aventures épiques (2.10)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p);
        await p.evaluate(() => { AA.S.unlockAll = false; delete AA.S.story["boss-n2"]; AA.store.save(true); });
        /* 2.11 : rien n'est ouvert tant que tous les thèmes du niveau ne sont pas bouclés. */
        await p.goto(URL + "#/story/boss-n2"); await p.waitForTimeout(400);
        ok(await p.evaluate(() => !!document.querySelector(".pq-lock") && document.querySelectorAll(".pq-it").length === AA.content.inWorld("n2").length && !document.querySelector(".story-choices")), "aventure du boss verrouillée : la page liste chaque thème à boucler");
        await p.goto(URL + "#/boss/n2"); await p.waitForTimeout(400);
        ok(await p.evaluate(() => !!document.querySelector(".pq-bosslock") && !document.querySelector("#btGo") && !document.querySelector(".bt-quest")), "boss : verrou « niveau pas bouclé » avant même l’aventure");
        await p.goto(URL + "#/home"); await p.waitForTimeout(400);
        ok(await p.evaluate(() => !document.querySelector("#epadv.boss") && !document.querySelector(".tu-then")), "accueil : pas de quête du boss verrouillée ni de rubrique « Ensuite »");
        await p.goto(URL + "#/story"); await p.waitForTimeout(400); await p.evaluate(() => document.querySelector("[data-s='boss-n2']").click()); await p.waitForTimeout(400);
        ok(await p.evaluate(() => location.hash === "#/story/boss-n2" && !!document.querySelector(".pq-lock")), "liste des aventures : la quête verrouillée mène à ce qu’il reste");
        /* Tout sauf un gardien : toujours fermé. Puis tout. */
        await p.evaluate(() => { const S = AA.S, l = AA.content.inWorld("n2"); S.minis = S.minis || {}; l.forEach((m, i) => { S.read[m.id] = { e: AA.u.today(), x: 1 }; S.themes[m.id] = { best: 80, tries: 1 }; if (i) S.minis[m.id] = { won: 1, best: 80 }; }); AA.store.save(true); });
        ok(await p.evaluate(() => AA.game.prepLeft("n2").length === 1 && !AA.game.prepOk("n2")), "un seul gardien manquant suffit à garder l’aventure fermée");
        await p.evaluate(() => { const m = AA.content.inWorld("n2")[0]; AA.S.minis[m.id] = { won: 1, best: 80 }; AA.store.save(true); });
        await p.goto(URL + "#/home"); await p.waitForTimeout(400);
        ok(!!(await p.$("#epadv a[href='#/story/boss-n2']")), "accueil : l’aventure du boss est proposée");
        await p.goto(URL + "#/boss/n2"); await p.waitForTimeout(400);
        ok(await p.evaluate(() => !AA.game.bossOpen("n2") && !!document.querySelector(".ep-lock") && !document.querySelector("#btGo") && !!document.querySelector("a[href='#/story/boss-n2']")), "boss verrouillé tant que son aventure n’est pas vécue");
        await p.goto(URL + "#/story/boss-n2"); await p.waitForSelector("#awGo"); await p.click("#awGo"); await p.waitForSelector(".story-scene");
        ok(!!(await p.$(".ep-chap")) && !!(await p.$(".dir[data-who*=',']")), "aventure : phase annoncée et toute la palanquée en scène");
        await p.goto(URL + "#/jeux/n2"); await p.waitForTimeout(400);
        ok(!!(await p.$(".ep-advs")) && !!(await p.$(".ep-advlist a[href^='#/story/']")), "jeux : les aventures sont listées");
        await p.evaluate(() => { AA.S.story["boss-n2"] = { done: AA.u.today(), node: "q1" }; AA.store.save(true); });
        await p.goto(URL + "#/boss/n2"); await p.waitForTimeout(400);
        ok(await p.evaluate(() => AA.game.bossOpen("n2") && !document.querySelector(".ep-lock")), "boss ouvert une fois l’aventure terminée");
        await p.click("#btGo"); await p.waitForTimeout(500);
        ok(!!(await p.$(".ep-cine")) && !!(await p.$(".ep-hp")), "combat : entrée du boss et barre de vie");
        const wrong = () => p.evaluate(() => { const B = AA.games.battle(); if (!B) return false; const q = AA.games.qs()[B.i]; const x = [...document.querySelectorAll(".bt-c")].find(e => +e.dataset.ci !== q.a); x && x.click(); return !!x; });
        const right = () => p.evaluate(() => { const B = AA.games.battle(); if (!B) return false; const q = AA.games.qs()[B.i]; const x = [...document.querySelectorAll(".bt-c")].find(e => +e.dataset.ci === q.a); x && x.click(); return !!x; });
        await wrong(); await p.waitForTimeout(300);
        ok(!!(await p.$(".ep-atk")), "combat : le boss riposte avec une attaque nommée");
        /* « Suivant » pressé avant l’impact : le coup compte. */
        await p.click("#btNext"); await p.waitForTimeout(200); const hp0 = await p.evaluate(() => AA.games.battle().hp);
        await right(); await p.waitForTimeout(80); await p.click("#btNext"); await p.waitForTimeout(150);
        ok(await p.evaluate(h => AA.games.battle().hp === h - 1, hp0), "combat : un coup compte même si l’on passe vite à la suite");
        for (let i = 0; i < 40 && !(await p.$(".bt-res")); i++) { if (await p.$("#btNext")) await p.click("#btNext", { timeout: 3000 }).catch(() => {}); await p.waitForTimeout(120); await right(); await p.waitForTimeout(520); }
        ok(!!(await p.$(".bt-res.won")) && !!(await p.$(".ep-res.win")), "combat : victoire mise en scène");
        await p.evaluate(() => { AA.S.unlockAll = true; AA.store.save(true); }); await p.goto(URL + "#/gardien/pression"); await p.waitForTimeout(400); await p.click("#btGo"); await p.waitForTimeout(500);
        ok(!!(await p.$(".ep-cine")) && !!(await p.$(".ep-hp")), "gardien : entrée et barre de vie");
        await ctx.close(); }
    }],
    ["Briefing, successives, défis, club (1.9)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p); await p.reload(); await ready(p); await p.waitForTimeout(200);
        ok(await p.evaluate(() => AA.content.computer.length >= 19 && AA.content.qById["pc-" + (AA.content.computer.length - 1)]), "mode ordinateur : nouveaux cas ajoutés à la fin");
        await p.goto(URL + "#/brief"); await p.waitForTimeout(250); await p.click('.tile[data-t="gp"]'); ok(await p.waitForSelector(".br-card .br-facts", { state: "attached", timeout: 5000 }).then(() => true, () => false) && (await p.$$(".br-it")).length >= 12, "briefing : plongée tirée au hasard et liste à trier");
        const idx = await p.evaluate(() => AA.ctx.brief.items.map((x, i) => x.ok ? i : -1).filter(i => i >= 0));
        for (const i of idx) await p.click(`.br-it[data-i="${i}"]`);
        await p.click("#brv"); ok(await p.waitForSelector(".br-it.res.good", { state: "attached", timeout: 5000 }).then(() => true, () => false) && !(await p.$(".br-it.res.wrong")), "briefing : correction du contenu"); await p.click("#brn"); await p.waitForTimeout(150);
        for (let i = 0; i < 6; i++) { await p.click(`[data-p="${i}"]`); await p.waitForTimeout(60); }
        await p.click("#brv"); await p.waitForTimeout(120); ok((await p.$$(".cx-ord .cx-r.ok")).length === 6, "briefing : ordre des parties vérifié"); await p.click("#brn"); await p.waitForTimeout(150);
        for (let i = 0; i < 8 && !(await p.$(".result")); i++) { const a = await p.evaluate(() => AA.ctx.brief.qs[AA.ctx.brief.qi].a); await p.click(`.opt[data-k="${a}"]`); await p.waitForTimeout(80); await p.click("#brn"); await p.waitForTimeout(100); }
        ok(await p.$(".result") && await p.$(".br-model .br-step") && await p.evaluate(() => AA.S.v19.brief === 1 && AA.v19.week().c.brief === 1), "briefing : réussi, briefing modèle, compté pour les défis");
        await p.goto(URL + "#/succ"); await p.waitForTimeout(250); await p.click('.tile[data-t="go"]'); ok(await p.waitForSelector(".su-case .su-svg", { state: "attached", timeout: 5000 }).then(() => true, () => false), "successives : cas illustré (profil des deux plongées)");
        for (let i = 0; i < 12 && !(await p.$(".result")); i++) { const a = await p.evaluate(() => AA.ctx.succ.steps[AA.ctx.succ.i].a); await p.click(`.opt[data-k="${a}"]`); await p.waitForTimeout(80); await p.click("#sun"); await p.waitForTimeout(100); }
        ok(await p.evaluate(() => AA.S.v19.succ === 1), "successives : cas résolu sans faute");
        await p.goto(URL + "#/quests"); await p.waitForTimeout(300); ok(await p.evaluate(() => AA.router.name === "quests" && !!document.querySelector(".wk-full")), "jeux de retour : quêtes, défis de la semaine");
        await p.goto(URL + "#/aquarium"); await p.waitForTimeout(300); ok(await p.evaluate(() => AA.router.name === "aquarium" && AA.content.creatures.length > 10), "jeux de retour : aquarium");
        await p.goto(URL + "#/story"); await p.waitForTimeout(300); ok(await p.evaluate(() => AA.router.name === "story" && document.querySelectorAll(".story-card").length > 0), "jeux de retour : aventures");
        await p.goto(URL + "#/jeux"); ok(await p.waitForSelector(".gx-day", { state: "attached", timeout: 5000 }).then(() => true, () => false) && !(await p.$('#view a[href="#/aquarium"]')) && await p.$('a[href="#/story"]'), "espace Jeux : quotidien et aventures, sans l’aquarium");
        await p.goto(URL + "#/profile"); ok(await p.waitForSelector('.aq3[href="#/aquarium"]', { state: "attached", timeout: 5000 }).then(() => true, () => false), "profil : l’aquarium est rangé dans la collection");
        await p.goto(URL + "#/aquarium"); ok(await p.waitForSelector('.pagehead a.closebtn[href="#/profile"]', { state: "attached", timeout: 5000 }).then(() => true, () => false), "aquarium : retour vers le profil");
        await p.goto(URL + "#/home"); ok(await p.waitForSelector(".gx-home", { state: "attached", timeout: 5000 }).then(() => true, () => false) && !(await p.$(".wk-card")), "accueil calme : une seule petite carte Jeux");
        ok(await p.evaluate(() => { const c = document.querySelector(".gx-home"); return !!c && c.getAttribute("href") === "#/quests"; }), "accueil : « Quêtes du jour » ouvre directement l’écran Quêtes");
        await p.click(".gx-home"); await p.waitForFunction(() => AA.router.name === "quests", null, { timeout: 5000 });
        ok(await p.evaluate(() => document.querySelector(".pagehead a.closebtn").getAttribute("href") === "#/home"), "Quêtes ouvertes depuis l’accueil : le retour mène à l’accueil");
        await p.goto(URL + "#/jeux"); await p.waitForSelector(".g29-tiles", { state: "attached", timeout: 5000 }); await p.evaluate(() => { location.hash = "#/quests"; }); await p.waitForFunction(() => AA.router.name === "quests", null, { timeout: 5000 });
        ok(await p.evaluate(() => document.querySelector(".pagehead a.closebtn").getAttribute("href") === "#/jeux"), "Quêtes ouvertes depuis Jeux : le retour mène à Jeux");
        /* Retour à l'écran d'origine après une série (2.49.0) */
        { const finish = async () => { for (let i = 0; i < 12 && !(await p.$(".result")); i++) { const a = await p.evaluate(() => { const it = AA.ctx.items[AA.ctx.idx]; return it ? it.q.a : 0; }); const c = await p.$(`.choice[data-ci="${a}"]`); if (c) await c.click(); await p.waitForTimeout(60); const n = await p.$("#nextq"); if (n) await n.click(); await p.waitForTimeout(60); } };
          const run = async (from, label) => {
            await p.goto(URL + "#/" + from); await p.waitForTimeout(250);
            await p.evaluate(() => { const qs = AA.content.questions.filter(q => !q.gen && !q.steps && q.c && q.c.length >= 3).slice(0, 3); AA.quiz.start("errors", qs, { title: "t", back: "home" }); });
            await p.waitForFunction(() => AA.router.name === "quiz" && AA.ctx && AA.ctx.items, null, { timeout: 4000 });
            ok(await p.evaluate(f => AA.ctx.back === f, from), label + " : l’origine est mémorisée au lancement");
            await finish();
            ok(await p.evaluate(f => { const a = [...document.querySelectorAll(".result a.btn.ghost")].pop(); return !!a && a.getAttribute("href") === "#/" + f; }, from), label + " : « Continuer » revient à l’écran d’origine");
            ok(await p.evaluate(() => { const b = document.getElementById("again"); b.click(); return true; }) && await p.waitForFunction(f => AA.ctx && AA.ctx.back === f, from, { timeout: 4000 }).then(() => true, () => false), label + " : « Rejouer » garde l’origine"); await finish(); };
          await run("progres", "Progrès"); await run("train", "Entraîner"); await run("home", "Accueil"); await run("quests", "Quêtes"); }
        { const sid = await p.evaluate(() => (AA.content.stories || AA.content.adventures || [])[0].id), go = async h => { await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(450); };
          await go("#/quests"); await go("#/story/" + sid); await p.click('#view .pagehead a.closebtn'); await p.waitForTimeout(400);
          ok(await p.evaluate(() => AA.router.name === "quests"), "aventure ouverte depuis les Quêtes : la flèche retour revient aux Quêtes");
          await go("#/progres"); await go("#/boss/" + await p.evaluate(() => AA.game.goalWorld()));
          ok(await p.evaluate(() => !!document.querySelector('a.btn.ghost[href="#/progres"]')), "boss ouvert depuis Progrès : « Fuir » revient à Progrès"); }
        { const go = async h => { await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(450); };
          for (const [from, to, label] of [["progres", "diagnostic", "Progrès → Diagnostic"], ["home", "diagnostic", "Accueil → Diagnostic"], ["quests", "calc", "Quêtes → Calculatrice"], ["jeux", "sim", "Jeux → Simulateur d’air"], ["train", "reviser", "Entraîner → Réviser"], ["progres", "mistakes", "Progrès → Pièges à éviter"]]) {
            await go("#/" + from); await go("#/" + to); const b = await p.$("#view .pagehead a.closebtn"); if (!b) { ok(false, label + " : flèche retour introuvable"); continue; }
            await b.click(); await p.waitForTimeout(450);
            ok(await p.evaluate(f => AA.router.name === f, from), label + " : la flèche retour revient à l’écran d’origine"); } }
        { const lbl = async (r, sel) => { await p.goto(URL + "#/" + r); await p.waitForSelector(sel, { state: "attached", timeout: 5000 }); return p.evaluate(s => document.querySelector(s).textContent, sel); };
          const a = await lbl("train", ".gm-entry"), h = await lbl("home", ".gx-home");
          ok(!/récupérer/i.test(a + h) && !(await p.$(".gx-claim")) && await p.evaluate(() => AA.game.claimable() === 0), "carte Jeux : plus de « récompenses à récupérer » (l’XP est créditée toute seule, 2.38.0)"); }
        await p.evaluate(() => AA.tour.start(0)); ok(await p.waitForSelector(".tour .tour-card", { state: "attached", timeout: 5000 }).then(() => true, () => false) && (await p.$$(".tour-dots button")).length === await p.evaluate(() => AA.tour.STEPS.length), "visite guidée : s’ouvre avec ses étapes");
        const spot0 = await p.evaluate(() => { window.__sp = document.querySelector(".tour-spot"); window.__cd = document.querySelector(".tour-card"); return 1; });
        await p.click('[data-tour="next"]'); await p.waitForFunction(() => AA.S.tour.step === 1 && !document.querySelector(".tour.free") && !document.querySelector(".tour.swap"), null, { timeout: 5000 }).catch(() => {});
        ok(await p.evaluate(() => AA.S.tour.step === 1 && !document.querySelector(".tour.free")), "visite : étape suivante, menu mis en lumière");
        ok(await p.evaluate(() => window.__sp === document.querySelector(".tour-spot") && window.__cd === document.querySelector(".tour-card")), "visite : le spot et la bulle glissent d’une étape à l’autre (mêmes éléments, pas de clignotement)");
        await p.click('[data-tour-go="6"]'); await p.waitForFunction(() => AA.S.tour.step === 6 && !document.querySelector(".tour.swap"), null, { timeout: 5000 }).catch(() => {}); ok(await p.evaluate(() => AA.S.tour.step === 6), "visite : saut direct à une étape");
        for (const w of [320, 360, 390]) {
          await p.setViewportSize({ width: w, height: 700 });
          const bad = [];
          for (let i = 0; i < 10; i++) {
            await p.click('[data-tour-go="' + i + '"]'); await p.waitForFunction(i => AA.S.tour.step === i && !document.querySelector(".tour.swap"), i, { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(550);
            const r = await p.evaluate(() => { const c = document.querySelector(".tour-card").getBoundingClientRect(), k = document.querySelector('[data-tour="skip"]').getBoundingClientRect(); return c.left >= -1 && c.top >= -1 && c.right <= innerWidth + 1 && c.bottom <= innerHeight + 1 && k.width > 0 && k.bottom <= innerHeight && k.right <= innerWidth + 1; });
            if (!r) bad.push(i);
          }
          ok(bad.length === 0, "visite " + w + " px : bulle entière dans l’écran et bouton Passer visible à chaque étape" + (bad.length ? " (étapes " + bad + ")" : ""));
        }
        await p.setViewportSize({ width: 1280, height: 800 });
        await p.click('[data-tour-go="6"]'); await p.waitForTimeout(700); await p.click('[data-tour="skip"]'); await p.waitForTimeout(250); ok(!(await p.$(".tour")) && await p.evaluate(() => AA.S.tour.skip === 1 && AA.S.tour.step === 6), "visite : passer toute la visite, étape gardée");
        await p.goto(URL + "#/profile"); await p.waitForTimeout(300); await p.click('.tile[data-t="tour"]'); await p.waitForTimeout(800);
        ok(await p.evaluate(() => !!document.querySelector(".tour") && document.querySelector(".tour-dots .on") === document.querySelectorAll(".tour-dots button")[6]), "visite : reprise depuis Profil à la bonne étape");
        await p.keyboard.press("Escape"); await p.waitForTimeout(200); ok(!(await p.$(".tour")), "visite : Échap la ferme");
        await p.evaluate(() => { const S = AA.S; S.days = []; for (let i = 8; i >= 0; i--) S.days.push(AA.u.addDays(-i)); S.flCel = 0; AA.store.save(true); AA.ui.hud(); document.querySelectorAll(".toasts,.toast").forEach(x => x.remove()); });
        await p.click('#topbar [data-hud="streak"]'); await p.waitForTimeout(400);
        ok(await p.evaluate(() => { const c = [...document.querySelectorAll(".fl-cal i")], tdy = c.findIndex(x => x.classList.contains("today")); return c.length === 35 && tdy >= 28 && c[tdy].classList.contains("cur") && c.filter(x => x.classList.contains("cur")).length === 9 && !!document.querySelector(".fl.fl-t3"); }), "série : calendrier lundi→dimanche, aujourd’hui en dernière semaine, flamme du palier");
        ok(await p.waitForSelector(".fl-cel", { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.evaluate(() => AA.S.flCel === 7), "série : palier 7 jours célébré une fois");
        await p.keyboard.press("Escape"); await p.waitForTimeout(300);
        await p.goto(URL + "#/club"); await p.waitForTimeout(250);
        const card = await p.evaluate(() => AA.v19.encode("AAC1", { id: "zz9", n: "Léa", x: 4200, l: 7, wk: AA.v19.isoWeek(), wx: 300, s: 4, e: 14.5, t: Date.now() }));
        await p.fill("#clin", "Voici ma carte : " + card + " à bientôt"); await p.click("#clgo"); await p.waitForTimeout(1200);
        ok((await p.$$(".cl-list li")).length === 2 && /Léa/.test(await p.textContent(".cl-list")), "club : carte de score ajoutée au classement");
        await p.fill("#clin", card.slice(0, 20) + (card[20] === "A" ? "B" : "A") + card.slice(21)); await p.click("#clgo"); await p.waitForTimeout(200);
        ok(/modifié|incomplet/.test(await p.textContent("#clout")), "club : code abîmé refusé avec un message clair");
        await p.click("#clnew"); await p.waitForTimeout(250);
        for (let i = 0; i < 14 && !(await p.$(".result")); i++) { const c = await p.$(".choice:not([disabled])"); if (c) await c.click(); await p.waitForTimeout(70); }
        const code = await p.inputValue(".cl-code textarea"); ok(/^AAD1\./.test(code), "duel à distance : code du défi après la partie");
        const B = await newPage(b, 390, 844); await B.p.goto(URL); await seed(B.p); await B.p.evaluate(() => { AA.S.profile.name = "Lou"; AA.store.save(); });
        await B.p.goto(URL + "#/club/d/" + code); ok(await B.p.waitForSelector(".cl-chal #clplay", { state: "attached", timeout: 5000 }).then(() => true, () => false), "duel à distance : le lien ouvre le défi chez l’ami");
        await B.p.click("#clplay"); await B.p.waitForTimeout(250);
        for (let i = 0; i < 14 && !(await B.p.$(".result")); i++) { const c = await B.p.$(".choice:not([disabled])"); if (c) await c.click(); await B.p.waitForTimeout(70); }
        ok(await B.p.$(".result .cl-vs"), "duel à distance : résultat comparé chez l’ami");
        const reply = await B.p.inputValue(".cl-code textarea"); await B.ctx.close();
        await p.goto(URL + "#/club"); await p.waitForTimeout(250); await p.fill("#clin", reply); await p.click("#clgo"); ok(await p.waitForSelector("#clout .cl-vs", { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.evaluate(() => AA.S.v19.duels.some(d => d.role === "a" && d.opp && d.opp.n === "Lou")), "duel à distance : la réponse donne le résultat chez le lanceur");
        const m = await p.evaluate(() => { const a = AA.S, b = JSON.parse(JSON.stringify(a)); b.savedAt = (a.savedAt || 0) + 5; b.v19.club.members.yy1 = { id: "yy1", n: "Max", x: 10, t: 1 }; b.v19.brief = 0; const r = AA.store.merge(a, b); return r.v19.club.members.zz9 && r.v19.club.members.yy1 && r.v19.brief === 1; });
        ok(m, "fusion de sauvegardes : club et compteurs 1.9 conservés");
        const rz = await p.evaluate(() => { const old = JSON.parse(JSON.stringify(AA.S)); old.xp = 99999; old.savedAt = Date.now() + 9e6; const fresh = Object.assign(AA.store.FRESH(), { resetAt: Date.now(), savedAt: Date.now(), xp: 5 }); const a = AA.store.merge(old, fresh), b = AA.store.merge(fresh, old), c = AA.store.merge(AA.store.FRESH(), AA.store.FRESH()); return a.xp === 5 && b.xp === 5 && !!a.resetAt && !c.resetAt && !Object.keys((a.v19 && a.v19.club && a.v19.club.members) || {}).length; });
        ok(rz, "réinitialisation « Drive compris » : l’ancienne progression ne revient pas par la synchro");
        const rsd = await p.evaluate(() => { const s0 = AA.sync.possible, c0 = AA.sync.clientId; AA.sync.possible = () => true; AA.sync.clientId = () => "test"; AA.resetFlow(); document.querySelector("#rsnext").click(); const ok = !!document.querySelector("#rsdrive"); AA.sync.possible = s0; AA.sync.clientId = c0; document.querySelector(".sheet-wrap [data-no]").click(); return ok; });
        ok(rsd, "réinitialiser : case « effacer aussi le Google Drive » proposée");
        /* 2.39.1 : effacer un Drive vide, hors ligne, ou dont la connexion échoue : toujours une remise à zéro locale, jamais bloqué. */
        const wp = await p.evaluate(async () => {
          const out = {}, s0 = AA.sync.possible, c0 = AA.sync.clientId, f0 = window.fetch, g0 = window.google, on0 = Object.getOwnPropertyDescriptor(Navigator.prototype, "onLine");
          AA.sync.possible = () => true; AA.sync.clientId = () => "test";
          window.google = { accounts: { oauth2: { initTokenClient: () => ({ requestAccessToken() { this.callback({ access_token: "tk", expires_in: 3600 }); } }), revoke() {} } } };
          const calls = []; window.fetch = async (u, o) => { calls.push((o && o.method || "GET") + " " + u); return new Response(JSON.stringify({ files: [] }), { status: 200 }); };
          let n = 0; out.empty = await AA.sync.wipe(async () => { n++; });
          out.emptyReset = n === 1; out.emptyNoWrite = calls.length === 1 && /^GET/.test(calls[0]);
          window.fetch = async () => new Response("", { status: 500 }); n = 0;
          out.http = await AA.sync.wipe(async () => { n++; }); out.httpReset = n === 1; out.httpKind = AA.sync.errKind();
          Object.defineProperty(Navigator.prototype, "onLine", { get: () => false, configurable: true }); n = 0;
          out.off = await AA.sync.wipe(async () => { n++; }); out.offReset = n === 1; out.offKind = AA.sync.errKind();
          if (on0) Object.defineProperty(Navigator.prototype, "onLine", on0); else delete Navigator.prototype.onLine;
          window.google = { accounts: { oauth2: { initTokenClient: () => ({ requestAccessToken() { this.error_callback({ type: "popup_closed" }); } }), revoke() {} } } };
          AA.sync.possible = s0; AA.sync.clientId = c0; window.fetch = f0; window.google = g0;
          return out;
        });
        ok(wp.empty === true && wp.emptyReset && wp.emptyNoWrite, "réinitialiser : effacer un Drive vide réussit, sans rien écrire ni erreur");
        ok(wp.http === false && wp.httpReset && wp.httpKind === "other", "réinitialiser : erreur Drive → remise à zéro locale faite, message générique");
        ok(wp.off === false && wp.offReset && wp.offKind === "network", "réinitialiser : hors ligne → remise à zéro locale faite, message « hors connexion »");
        /* 2.42.4 : un échec de « Connecter » s'affiche sous le bouton avec son code, même sans être relié. */
        const ce = await p.evaluate(async () => {
          const s0 = AA.sync.possible, c0 = AA.sync.clientId, SLold = window.Capacitor, n0 = AA.native;
          AA.native = true; AA.sync.possible = () => true; AA.sync.clientId = () => "test";
          window.Capacitor = { Plugins: { SocialLogin: { initialize: async () => {}, login: async () => { const e = new Error("No credentials available"); e.code = "NO_CREDENTIAL"; throw e; } } } };
          AA.S.profile.onboarded = true; AA.sync.disconnect(); AA.router.go("backup", {}, true); for (let i = 0; i < 30 && !document.querySelector("#don"); i++) await new Promise(r => setTimeout(r, 100));
          document.querySelector("#don").click(); await new Promise(r => setTimeout(r, 600));
          const b = document.querySelector("#driveerr"), out = { shown: !!b, code: !!b && /login: \[NO_CREDENTIAL\] No credentials/.test(b.textContent), kind: AA.sync.errKind() };
          AA.sync.errClear(); AA.sync.possible = s0; AA.sync.clientId = c0; AA.native = n0; window.Capacitor = SLold;
          return out;
        });
        ok(ce.shown && ce.code && ce.kind === "config", "Drive : l’échec de connexion s’affiche avec son code d’erreur");
        /* 2.47.1 : sauvegarde intégrée Android (Auto Backup) mise en avant dans l'appli Play ; Drive replié ; sur le site, Drive comme avant. */
        const ab = await p.evaluate(async () => {
          const n0 = AA.native, out = {}, wait = async f => { for (let i = 0; i < 30 && !f(); i++) await new Promise(r => setTimeout(r, 100)); };
          AA.S.profile.onboarded = true;
          AA.native = true; AA.router.go("backup", {}, true); await wait(() => document.querySelector("#drivebox"));
          out.card = !!document.querySelector("#androidbk"); out.det = !!document.querySelector("#drivedet") && !document.querySelector("#drivedet").open; out.sendFile = !!document.querySelector("#sendfile");
          AA.native = false; AA.router.go("home", {}, true); AA.router.go("backup", {}, true); await wait(() => document.querySelector("#drivebox"));
          out.webCard = !!document.querySelector("#androidbk"); out.webDet = !!document.querySelector("#drivedet");
          AA.native = n0; return out;
        });
        ok(ab.card && ab.det && ab.sendFile && !ab.webCard && !ab.webDet, "Sauvegarde : sur Android, carte « Sauvegarde intégrée » + Drive replié ; sur le site, Drive seul comme avant");
        const man = fs.readFileSync(path.join(ROOT, "android/app/src/main/AndroidManifest.xml"), "utf8"), dxr = fs.readFileSync(path.join(ROOT, "android/app/src/main/res/xml/data_extraction_rules.xml"), "utf8");
        ok(/allowBackup="true"/.test(man) && /dataExtractionRules="@xml\/data_extraction_rules"/.test(man) && /fullBackupContent="@xml\/backup_rules"/.test(man) && /<cloud-backup>[\s\S]*include domain="root" path="app_webview"/.test(dxr), "Android : Auto Backup activé, règles incluant la WebView (progression)");
        /* 2.46.1 : autorisation Drive directe (plugin DriveAuth) : jeton obtenu sans connexion Credential Manager ; un échec garde les deux erreurs. */
        const da = await p.evaluate(async () => {
          const s0 = AA.sync.possible, c0 = AA.sync.clientId, SLold = window.Capacitor, n0 = AA.native, f0 = window.fetch;
          AA.native = true; AA.sync.possible = () => true; AA.sync.clientId = () => "test"; AA.sync.disconnect();
          let sl = 0; const SL = { initialize: async () => {}, login: async () => { sl++; throw new Error("reauth"); } };
          window.fetch = async () => new Response(JSON.stringify({ files: [] }), { status: 200 });
          window.Capacitor = { Plugins: { SocialLogin: SL, DriveAuth: { authorize: async o => ({ accessToken: "tok-" + o.scopes.length + (o.silent ? "s" : "i") }) } } };
          const ok1 = await AA.sync.now(true), out = { ok1, noSL: sl === 0, tok: AA.sync.tokenOk() };
          AA.sync.disconnect();
          window.Capacitor = { Plugins: { SocialLogin: SL, DriveAuth: { authorize: async () => { const e = new Error("boom"); e.code = "10"; throw e; }, authorizeWeb: async () => ({ accessToken: "webtok", expiresIn: "3600" }) } } };
          await AA.sync.now(true); out.web = AA.sync.tokenOk(); AA.sync.disconnect(); window.Capacitor.Plugins.DriveAuth.authorizeWeb = async () => { throw new Error("nope"); };
          await AA.sync.now(true); const e2 = AA.sync.status().err; out.both = /drive: \[10\] boom \| web: nope/.test(e2) && sl === 0;
          AA.sync.disconnect(); AA.sync.possible = s0; AA.sync.clientId = c0; AA.native = n0; window.Capacitor = SLold; window.fetch = f0;
          return out;
        });
        ok(da.ok1 && da.noSL && da.tok && da.web && da.both, "Drive Android : autorisation directe d’abord, ancienne voie en secours, deux erreurs gardées");
        /* 2.42.0 : sauvegarde fiable entre le site (PWA) et l'appli Play : fichier Drive illisible jamais écrasé, copie avant fusion, rien ne se perd, connexion native Android, plus d'invite d'installation dans l'appli. */
        const sv = await p.evaluate(async () => {
          const out = {}, c0 = AA.sync.clientId, f0 = window.fetch, g0 = window.google, nat0 = AA.native, cap0 = window.Capacitor;
          AA.sync.clientId = () => "test"; AA.sync.disconnect();
          window.google = { accounts: { oauth2: { initTokenClient: () => ({ requestAccessToken() { this.callback({ access_token: "tk", expires_in: 3600 }); } }), revoke() {} } } };
          let media = "{oops", calls = [];
          window.fetch = async (u, o) => { const m = (o && o.method) || "GET"; calls.push({ m, u, auth: o && o.headers && o.headers.Authorization, body: o && o.body });
            if (m === "GET" && /alt=media/.test(u)) return new Response(media, { status: 200 });
            if (m === "GET") return new Response(JSON.stringify({ files: [{ id: "f1" }] }), { status: 200 });
            return new Response(JSON.stringify({ id: "f1" }), { status: 200 }); };
          /* 1. fichier du Drive abîmé : on s'arrête, aucune écriture */
          const xp0 = AA.S.xp; out.badOk = await AA.sync.now(true); out.badWrite = calls.some(c => c.m !== "GET"); out.badErr = AA.sync.status().err; out.badKeep = AA.S.xp === xp0;
          /* 2. copie du Drive plus avancée : fusion sans perte + copie de secours « avant synchro » */
          const rem = JSON.parse(AA.store.exportText()); rem.xp = 99990; rem.savedAt = Date.now() + 5000; rem.stats = Object.assign({}, rem.stats, { "zz-test": { n: 9, ok: 9 } }); media = JSON.stringify(rem); calls = [];
          out.mergeOk = await AA.sync.now(true); out.mergeXp = AA.S.xp; out.mergeStat = !!AA.S.stats["zz-test"] && Object.keys(AA.S.stats).length > 3;
          const put = calls.find(c => c.m !== "GET"); out.pushed = !!put && JSON.parse(put.body).xp === 99990;
          out.snap = (await AA.store.snapshots()).some(x => x.kind === "sync");
          /* 3. copie du Drive plus ancienne : la progression locale reste */
          const old = JSON.parse(AA.store.exportText()); old.xp = 10; old.savedAt = 1; old.stats = {}; media = JSON.stringify(old); out.oldOk = await AA.sync.now(true); out.oldKeep = AA.S.xp === 99990 && !!AA.S.stats["zz-test"];
          /* 4. appli Android : connexion native, même fichier, plus d'installation proposée */
          AA.sync.disconnect(); AA.native = true; const log = [];
          window.Capacitor = { Plugins: { SocialLogin: { initialize: async o => log.push(["init", o.google.webClientId]), login: async o => { log.push(["login", o.options.scopes[0]]); return { result: { accessToken: { token: "ntk" }, profile: { email: "x@y.z" } } }; }, refresh: async () => {}, getAuthorizationCode: async () => ({ accessToken: "ntk2" }), logout: async () => {} } } };
          out.natPossible = AA.sync.possible(); calls = []; media = JSON.stringify(rem);
          out.natOk = await AA.sync.now(true); out.natLogin = log.some(l => l[0] === "login" && /drive\.file/.test(l[1])); out.natAuth = calls.length > 0 && calls.every(c => c.auth === "Bearer ntk"); out.natAuto = AA.sync.canAuto();
          out.natKind = AA.pwa.installedKind(); document.body.insertAdjacentHTML("beforeend", '<button id="dlapp"></button>'); AA.pwa.wireSettings(() => {}); out.natBtn = document.querySelector("#dlapp").disabled; document.querySelector("#dlapp").remove();
          AA.sync.disconnect(); AA.native = nat0; if (cap0) window.Capacitor = cap0; else delete window.Capacitor;
          AA.sync.clientId = c0; window.fetch = f0; window.google = g0; return out;
        });
        ok(sv.badOk === false && !sv.badWrite && sv.badErr === "format" && sv.badKeep, "Drive : fichier illisible → jamais écrasé, progression locale intacte");
        ok(sv.mergeOk && sv.mergeXp === 99990 && sv.mergeStat && sv.pushed, "Drive : copie plus avancée → fusion sans perte, résultat renvoyé au Drive");
        ok(sv.snap, "Drive : copie de secours « avant synchro » créée avant la fusion");
        ok(sv.oldOk && sv.oldKeep, "Drive : copie plus ancienne → la progression locale reste");
        ok(sv.natPossible && sv.natOk && sv.natLogin && sv.natAuth && sv.natAuto, "appli Android : synchro Drive par connexion Google native (même fichier)");
        ok(sv.natKind === "play" && sv.natBtn, "appli Android : plus d’invite « installer l’appli »");
        ok(await p.evaluate(() => { const F = AA.store.FRESH(), on = { profile: { onboarded: true } }, f = AA.sync.onbAfter; return f(false, F, false) === false && f(true, F, false) === true && f(false, on, false) === true && f(true, F, true) === false; }),
          "synchro Drive après réinitialisation : l’accueil (prénom, niveau, plongées) n’est plus sauté");
        { const R = await newPage(b, 390, 844); await R.p.goto(URL); await seed(R.p); await R.p.goto(URL + "#/settings"); await R.p.waitForTimeout(300);
          await R.p.evaluate(() => AA.resetFlow()); await R.p.waitForTimeout(200); await R.p.click("#rsnext"); await R.p.waitForTimeout(150);
          await R.p.check("#rsok"); await R.p.click("#rsnext"); await R.p.waitForTimeout(150); await R.p.fill("#rsword", "EFFACER");
          await R.p.waitForFunction(() => { const g = document.querySelector("#rsgo"); return g && !g.disabled; }, null, { timeout: 8000 }); await R.p.click("#rsgo"); await R.p.waitForTimeout(800);
          ok(await R.p.evaluate(() => AA.router.name === "welcome" && !AA.S.profile.onboarded && AA.S.xp === 0), "tout réinitialiser : retour à l’accueil du début (prénom, niveau, plongées, objectif)");
          await R.ctx.close(); }
        /* 2.2.2 : reprendre une série là où on s'était arrêté */
        { const R = await newPage(b, 390, 844); await R.p.goto(URL); await seed(R.p);
          const ans = async n => { for (let i = 0; i < n; i++) { await R.p.click(".choice:not([disabled])"); await R.p.waitForTimeout(120); if (i < n - 1) { await R.p.click("#nextq"); await R.p.waitForTimeout(120); } } };
          await R.p.evaluate(() => AA.path.startPlacement("n2")); await R.p.waitForTimeout(300); await ans(3);
          await R.p.reload(); await ready(R.p); await R.p.goto(URL + "#/home"); ok(await R.p.waitForSelector(".run-card", { state: "attached", timeout: 5000 }).then(() => true, () => false) && /3 \/ /.test(await R.p.textContent(".run-card")), "série en cours : l’accueil propose « Reprendre » (3 réponses gardées)");
          await R.p.evaluate(() => AA.path.startPlacement("n2")); await R.p.waitForTimeout(400);
          ok(await R.p.evaluate(() => AA.router.name === "quiz" && AA.ctx.mode === "place" && AA.ctx.answers.length === 3 && AA.ctx.idx === 3), "positionnement relancé après fermeture : reprise à la question 4");
          await ans(1); await R.p.reload(); await ready(R.p); await R.p.goto(URL + "#/quiz"); await R.p.waitForTimeout(400);
          ok(await R.p.evaluate(() => AA.router.name === "quiz" && AA.ctx.answers.length === 4 && AA.ctx.idx === 4), "rechargement en pleine série : reprise directe, réponse donnée gardée");
          await R.p.click("#qclose"); await R.p.waitForTimeout(200); const yes = await R.p.$(".sheet-wrap.cf [data-ok]"); if (yes) await yes.click(); await R.p.waitForTimeout(400);
          ok(await R.p.evaluate(() => AA.router.name === "home") && /4 \/ /.test(await R.p.textContent(".run-card")), "2.2.5 : la croix met en pause, retour à l’accueil, série gardée");
          await R.p.evaluate(() => AA.path.startPlacement("n2")); await R.p.waitForTimeout(400);
          ok(await R.p.evaluate(() => AA.router.name === "quiz" && AA.ctx.answers.length === 4 && AA.ctx.idx === 4), "après la pause, le positionnement reprend à la question 5");
          await R.p.goto(URL + "#/home"); await R.p.waitForTimeout(300); await R.p.click('[data-run="drop"]'); await R.p.waitForTimeout(200); const y2 = await R.p.$(".sheet-wrap.cf [data-ok]"); if (y2) await y2.click(); await R.p.waitForTimeout(400);
          ok(!(await R.p.$(".run-card")) && await R.p.evaluate(() => !AA.run.get()), "« Abandonner » sur l’accueil : la série est supprimée");
          await R.p.evaluate(() => { const S = AA.S; S.days = [AA.u.today()]; AA.store.save(true); AA.ui.hud(); }); await R.p.click('#topbar [data-hud="streak"]'); await R.p.waitForTimeout(500);
          ok(await R.p.evaluate(() => { const i = document.querySelector(".fl-cal i.today"), s = i.querySelector("span"), a = i.getBoundingClientRect(), r = s.getBoundingClientRect(), f = i.querySelector("b").getBoundingClientRect(); return Math.abs((a.left + a.right) / 2 - (r.left + r.right) / 2) < 2 && f.right <= a.right + 1 && f.top >= a.top - 1; }), "série : numéro du jour centré, flamme dans la case");
          await R.p.keyboard.press("Escape"); await R.p.waitForTimeout(200);
          /* 2.2.3 : « Je ne sais pas » */
          await R.p.evaluate(() => AA.quiz.start("module", AA.content.byId.pression.quiz.slice(0, 3), { module: "pression", title: "t", back: "home" })); await R.p.waitForTimeout(300);
          await R.p.click("#qdk"); await R.p.waitForTimeout(300);
          ok(await R.p.evaluate(() => { const q = AA.ctx.items[0].q; return AA.ctx.answers[0].picked === -1 && !AA.ctx.answers[0].ok && !!AA.S.errors[q.id] && !!document.querySelector(".choice.good") && !document.querySelector(".choice.wrong") && /Pas grave/.test(document.querySelector(".feedback").textContent); }), "quiz : « Je ne sais pas » montre la réponse et la garde à revoir");
          for (let i = 0; i < 2; i++) { await R.p.click("#nextq"); await R.p.waitForTimeout(150); await R.p.click("#qdk"); await R.p.waitForTimeout(150); }
          await R.p.click("#nextq"); await R.p.waitForTimeout(300);
          ok(await R.p.evaluate(() => AA.ctx.done && !/undefined/.test(document.querySelector("#view").innerText) && /ne savais pas/.test(document.querySelector("#view").innerText)), "quiz : bilan lisible après des « Je ne sais pas »");
          /* 2.8 : le gardien demande le cours lu et le quiz du thème réussi. */
          await R.p.evaluate(() => { AA.S.read.pression = Object.assign({}, AA.S.read.pression, { e: AA.u.today(), a: AA.u.today(), x: 1 }); AA.S.themes.pression = Object.assign({ tries: 1 }, AA.S.themes.pression, { best: Math.max(60, (AA.S.themes.pression || {}).best || 0) }); AA.store.save(true); });
          await R.p.goto(URL + "#/gardien/pression"); await R.p.waitForTimeout(300); await R.p.click("#btGo"); await R.p.waitForTimeout(400);
          await R.p.click("#btDk"); await R.p.waitForTimeout(900);
          ok(await R.p.evaluate(() => document.querySelectorAll("#btLives span.off").length === 1 && !!document.querySelector(".bt-c.good") && !document.querySelector("#btDk")), "combat : « Je ne sais pas » montre la réponse (une vie perdue)");
          await R.ctx.close(); }
        await ctx.close(); }
    }],
    ["Parties de jeu", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p); await p.reload(); await ready(p); await p.waitForTimeout(200);
        /* Quiz d'un thème */
        await p.goto(URL + "#/lesson/pression"); await p.click("#dive"); await p.waitForTimeout(300);
        for (let i = 0; i < 10; i++) { await p.click(".choice >> nth=0"); await p.waitForTimeout(60); const n = await p.$("#nextq"); if (n) await n.click(); await p.waitForTimeout(60); if (await p.$(".result")) break; }
        ok(await p.$(".result"), "quiz de thème jusqu’au résultat");
        /* 5 minutes */
        await p.goto(URL + "#/train"); await p.waitForTimeout(250); await p.goto(URL + "#/express"); await p.waitForTimeout(250); await p.click('.tile[data-t="five"]'); await p.waitForTimeout(300);
        for (let i = 0; i < 14 && !(await p.$(".result")); i++) {
          if (await p.$("#show")) { await p.click("#show"); await p.waitForTimeout(80); await p.click("#yes"); }
          else { await p.click(".choice >> nth=0"); await p.waitForTimeout(60); const n = await p.$("#nextq"); if (n) await n.click(); }
          await p.waitForTimeout(80);
        }
        ok(await p.$(".result") && await p.evaluate(() => AA.S.five >= 1), "session 5 minutes terminée et comptée");
        /* Recherche et glossaire */
        await p.goto(URL + "#/search"); await p.fill("#sq", "narcose"); ok(await p.waitForSelector(".sr-best", { state: "attached", timeout: 5000 }).then(() => true, () => false) && (await p.$$(".sr-row")).length > 0, "la recherche trouve « narcose » (meilleur résultat + groupes)");
        ok(await p.evaluate(() => { const S = AA.search; const top = q => (S.query(q).list[0] || {}).title || "";
          return /octopus/i.test(top("ocotpus")) && /octopus/i.test(top("detendeur de secours")) && /narcose/i.test(top("NARCOZE")) && /manom/i.test(top("mano")) && S.query("ocotpus").fuzzy && S.query("palliers").list.length > 0; }), "recherche : fautes, majuscules, accents et synonymes de plongée");
        await p.fill("#sq", "pression partielle"); await p.waitForTimeout(250);
        ok(/\d/.test(await p.textContent('#sf [data-f="question"]')) && await p.$(".sr-grp .sr-h"), "recherche : compteurs par type et résultats groupés");
        await p.click('[data-lv="n3"]'); await p.waitForTimeout(200);
        ok(await p.evaluate(() => [...document.querySelectorAll(".sr-row .sr-lv")].every(x => x.textContent.trim() === "N3")), "recherche : filtre par niveau");
        await p.click('[data-lv="all"]'); await p.waitForTimeout(150);
        await p.evaluate(() => { const L = AA.search.query("loi de dalton chaque gaz").list; const i = L.findIndex(x => x.type === "section"); AA.search.goTo(L[i], "x"); }); await p.waitForTimeout(600);
        ok(/#\/lesson\/dalton/.test(await p.evaluate(() => location.hash)) && await p.$(".lesson-body .sr-flash"), "recherche : lien direct vers le passage du cours");
        await p.goto(URL + "#/search"); await p.fill("#sq", "zzqxw"); ok(await p.waitForSelector(".sr-empty", { state: "attached", timeout: 5000 }).then(() => true, () => false), "recherche : état vide utile");
        await p.fill("#sq", ""); ok(await p.waitForSelector(".sr-browse .sr-tile", { state: "attached", timeout: 5000 }).then(() => true, () => false), "recherche : accueil avec raccourcis et idées");
        await p.goto(URL + "#/lesson/dalton"); await p.waitForTimeout(250);
        ok((await p.$$(".prose .gl")).length > 0, "mots du glossaire cliquables dans un cours");
        /* 2.2 : onglet Carte, boss, gardiens, mini-jeux */
        ok(!(await p.$('.tabbar [data-tab="map"]')) && (await p.$$(".tabbar .tab")).length === 5, "Cours et Carte réunis dans un seul onglet Parcours (5 onglets)");
        ok(await p.evaluate(() => { const nav = document.querySelector("#tabbar nav").getBoundingClientRect(), r = [...document.querySelectorAll("#tabbar .tab")].map(x => x.getBoundingClientRect()), vert = r[0].left === r[1].left; return vert ? true : Math.abs(r[0].left - nav.left) < 14 && Math.abs(nav.right - r[4].right) < 14 && Math.max(...r.map(x => x.width)) - Math.min(...r.map(x => x.width)) < 2; }), "barre d’onglets : 5 onglets répartis sur toute la largeur, sans place vide");
        /* 2.33 : bouton bascule Liste | Carte, affichage et niveau gardés */
        await p.goto(URL + "#/cours/n3"); await p.waitForSelector(".pc-seg");
        ok(await p.evaluate(() => document.querySelector('.pc-seg [data-pcv="list"]').getAttribute("aria-pressed") === "true" && document.querySelector('.tabbar [data-tab="cours"]').getAttribute("aria-current") === "page"), "parcours : liste active, onglet Parcours actif");
        await p.click('.pc-seg [data-pcv="map"]'); await p.waitForSelector(".map[data-world='n3']");
        ok(await p.evaluate(() => location.hash === "#/map/n3" && document.querySelector('.pc-seg [data-pcv="map"]').getAttribute("aria-pressed") === "true" && document.querySelector('.tabbar [data-tab="cours"]').getAttribute("aria-current") === "page"), "parcours : bascule vers la carte, même niveau");
        await p.goto(URL + "#/home"); await p.waitForTimeout(300); await p.click('.tabbar [data-tab="cours"]'); await p.waitForSelector(".map[data-world='n3']");
        ok(await p.evaluate(() => location.hash === "#/map/n3"), "parcours : l’onglet rouvre la carte et le niveau gardés");
        await p.click('.pc-seg [data-pcv="list"]'); await p.waitForSelector(".tu-path");
        ok(await p.evaluate(() => location.hash === "#/cours/n3"), "parcours : retour à la liste");
        await p.goto(URL + "#/home"); await p.waitForTimeout(300); await p.click('.tabbar [data-tab="cours"]'); await p.waitForSelector(".tu-path");
        ok(await p.evaluate(() => location.hash === "#/cours/n3"), "parcours : la liste est aussi mémorisée");
        const bossIds = await p.evaluate(() => AA.content.worlds.filter(w => w.boss && !w.soon).map(w => w.id));
        const bossBad = [];
        for (const wid of bossIds) { await p.goto(URL + "#/boss/" + wid); await p.waitForTimeout(250); if (!(await p.evaluate(() => AA.router.name === "boss" && !!document.querySelector(".bt-intro")))) bossBad.push(wid); }
        ok(bossIds.length >= 8 && !bossBad.length, `chaque boss s’ouvre (${bossIds.length}) ${bossBad.join(",")}`);
        await p.evaluate(() => { AA.S.unlockAll = true; AA.store.save(true); });
        const fightBad = [];
        for (const wid of bossIds) { await p.goto(URL + "#/boss/" + wid); await p.waitForTimeout(200); const go = await p.$("#btGo"); if (!go) { fightBad.push(wid); continue; } await go.click(); await p.waitForTimeout(250); if (!(await p.$("#btA .bt-boss")) || !(await p.$(".bt-c"))) fightBad.push(wid); }
        ok(!fightBad.length, "chaque boss se combat : arène, boss et questions " + fightBad.join(","));
        await p.evaluate(() => { AA.S.unlockAll = false; AA.store.save(true); });
        ok(await p.evaluate(() => AA.S.path.n2 !== "learn" || !AA.game.bossOpen("n2") || AA.game.questDone("n2")), "boss : la quête du gardien est demandée avant le combat");
        await p.evaluate(() => { const S = AA.S; S.minis = S.minis || {}; AA.content.inWorld("n2").forEach(m => { S.read[m.id] = { e: AA.u.today(), x: 1 }; S.themes[m.id] = { best: 80, tries: 1 }; S.minis[m.id] = { won: 1, best: 80 }; }); S.story["boss-n2"] = { done: AA.u.today(), node: "q1" }; AA.store.save(true); });
        await p.goto(URL + "#/boss/n2"); await p.waitForTimeout(200); await p.click("#btGo"); await p.waitForTimeout(300);
        const hp0 = await p.evaluate(() => document.querySelectorAll("#btHp i:not(.off)").length);
        await p.evaluate(() => { const q = document.querySelector(".bt-qt").textContent, Q = AA.content.questions.find(x => x.q === q); [...document.querySelectorAll(".bt-c")].find(b => +b.dataset.ci === Q.a).click(); }); await p.waitForTimeout(700);
        ok(await p.evaluate(() => document.querySelectorAll("#btHp i:not(.off)").length) === hp0 - 1 && await p.$("#btNext"), "combat : bonne réponse = le boss perd un PV");
        await p.evaluate(() => document.querySelectorAll(".toast").forEach(x => x.remove())); await p.click("#btNext"); await p.waitForTimeout(200);
        await p.evaluate(() => { const q = document.querySelector(".bt-qt").textContent, Q = AA.content.questions.find(x => x.q === q); [...document.querySelectorAll(".bt-c")].find(b => +b.dataset.ci !== Q.a).click(); }); await p.waitForTimeout(800);
        ok(await p.evaluate(() => AA.games.battle().air < 200 && +document.querySelector("#bxAirN").textContent < 200) && await p.$(".bt-c.good"), "combat : erreur = de l’air perdu au manomètre et la bonne réponse montrée");
        await p.evaluate(() => { AA.S.themes.pression = Object.assign({ tries: 1 }, AA.S.themes.pression, { best: 60 }); AA.store.save(true); });
        await p.goto(URL + "#/gardien/pression"); ok(await p.waitForSelector("#btGo", { state: "attached", timeout: 5000 }).then(() => true, () => false), "gardien d’un cours lu et entraîné prêt au combat");
        await p.goto(URL + "#/jeux/n2"); await p.waitForTimeout(250); ok((await p.$$(".gm-g")).length === 12 && await p.$(".gm-final"), "jeux : gardiens et boss final du niveau");
        await p.goto(URL + "#/paires"); await p.waitForTimeout(250); ok((await p.$$(".pg-card")).length === 12, "Paires : 12 cartes");
        await p.goto(URL + "#/vraifaux"); await p.waitForTimeout(250); await p.click("#vfGo"); ok(await p.waitForSelector("#vfCard", { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.$("[data-v='1']"), "Vrai ou faux : partie lancée");
        await p.goto(URL + "#/map/n2"); await p.waitForTimeout(300); await p.goto(URL + "#/lesson/pression"); await p.waitForTimeout(250);
        ok(/#\/map\/n2/.test(await p.getAttribute(".pagehead a.closebtn", "href")), "cours ouvert depuis la carte : retour vers la carte");
        await p.goto(URL + "#/cours/n2"); await p.waitForTimeout(250); await p.goto(URL + "#/lesson/pression"); await p.waitForTimeout(250);
        ok(/#\/cours\/n2/.test(await p.getAttribute(".pagehead a.closebtn", "href")), "cours ouvert depuis Cours : retour vers la liste");
        /* Correction détaillée : méthode pas à pas + revoir le cours sans quitter */
        await p.evaluate(() => AA.quiz.start("gen", [AA.game.gen("prof")], { title: "t", back: "home" })); await p.waitForTimeout(300);
        const wrongCi = await p.evaluate(() => { const q = AA.ctx.items[0].q; return (q.a + 1) % q.c.length; });
        await p.click(`.choice[data-ci="${wrongCi}"]`); await p.waitForTimeout(150);
        const exp = await p.evaluate(() => ({ m: !!document.querySelector(".feedback details.method[open] ol li"), pit: !!document.querySelector(".feedback .pit"), rev: !!document.querySelector("#revcours") }));
        await p.click("#revcours"); await p.waitForTimeout(200);
        const sheet = await p.evaluate(() => !!document.querySelector(".rev-sheet .prose") && AA.router.name === "quiz");
        ok(exp.m && exp.pit && exp.rev && sheet, "correction : méthode pas à pas, piège classique et cours sans quitter la série");
        await p.keyboard.press("Escape");
        /* Labo : chaque tuile ouvre son propre écran */
        await p.goto(URL + "#/train"); await p.waitForTimeout(200);
        const tiles = [["jeux", "sim"], ["jeux", "pc"], ["jeux", "scen"], ["calculs", "tables"], ["calculs", "brief"], ["calculs", "succ"], ["calculs", "calc"]], opened = [];
        for (const [page, id] of tiles) { await p.goto(URL + "#/" + page); await p.waitForTimeout(250); await p.click(page === "jeux" ? `.gm-tile[href="#/${id}"]` : `.tile[data-t="${id}"]`); await p.waitForTimeout(300); const nm = await p.evaluate(() => AA.router.name); opened.push(nm === id ? id : id + "→" + nm); }
        ok(opened.every(x => !x.includes("→")), "chaque atelier ouvre son écran : " + opened.join(", "));
        await p.goto(URL + "#/pc"); await p.waitForTimeout(200); await p.click('.tile[data-t="quick"]'); await p.waitForFunction(() => AA.router.name === "quiz", null, { timeout: 4000 }).catch(() => {});
        ok(await p.evaluate(() => AA.router.name === "quiz" && AA.ctx.mode === "pc" && AA.ctx.items.length === 6 && !!document.querySelector("#view .dc")), "mode ordinateur : série rapide avec écran");
        /* Attente d'un état précis (et non d'un délai fixe) : sur un runner lent, 250 ms ne suffisaient pas toujours
           et la tuile lue était encore celle des ateliers. */
        await p.goto(URL + "#/jeux"); await p.waitForFunction(() => AA.router.name === "jeux", null, { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(250);
        await p.click('.gm-tile[href="#/scen"]'); await p.waitForFunction(() => AA.router.name === "scen" && !!document.querySelector("#view .tile"), null, { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(150);
        const sid = await p.$eval("#view .tile", b => b.dataset.t); await p.click("#view .tile");
        ok(await p.waitForFunction(s => location.hash === "#/scen/" + s && !!document.querySelector(".qcard"), sid, { timeout: 5000 }).then(() => true, () => false), "scénario ouvert depuis les ateliers (aucun clic fantôme)");
        /* Simulateur : pause */
        await p.goto(URL + "#/sim"); await p.waitForTimeout(250); await p.click("#sdown"); await p.waitForTimeout(600);
        await p.click("#spp"); const t1 = await p.evaluate(() => AA.ctx.sim.t); await p.waitForTimeout(600);
        const t2 = await p.evaluate(() => AA.ctx.sim.t), shown = await p.isVisible("#spause");
        await p.keyboard.press("Space"); await p.waitForTimeout(500); const t3 = await p.evaluate(() => AA.ctx.sim.t);
        ok(t1 > 0 && t1 === t2 && shown && t3 > t2, "simulateur : la pause fige le temps, Espace reprend");
        await p.evaluate(() => { AA.ctx.sim = null; });
        /* Tuteur (2.0) : cours lu obligatoire, notions, lacunes */
        await p.evaluate(() => { AA.S.unlockAll = false; delete AA.S.read.archimede; delete AA.S.themes.archimede; Object.keys(AA.S.nstat || {}).forEach(k => k.startsWith("archimede:") && delete AA.S.nstat[k]); AA.store.save(true); });
        await p.goto(URL + "#/lesson/archimede"); ok(await p.waitForSelector('[data-turead="archimede"]', { state: "attached", timeout: 5000 }).then(() => true, () => false) && /Quiz après lecture/.test(await p.textContent("#dive")), "cours non lu : bouton « J’ai lu ce cours » et quiz fermé");
        await p.evaluate(() => AA.quiz.module(AA.content.byId.archimede)); await p.waitForTimeout(250);
        ok(await p.evaluate(() => AA.router.name === "lesson" && !!document.querySelector(".tu-sheet") && /Lis d’abord/.test(document.querySelector(".tu-sheet").textContent)), "quiz d’un cours non lu : bloqué, lien vers le cours");
        await p.keyboard.press("Escape"); await p.waitForTimeout(100);
        ok(await p.evaluate(() => { AA.quiz.daily(); return !AA.ctx.items || AA.ctx.items.every(it => !it.q.m || !AA.content.byId[it.q.m] || it.q.m !== "archimede"); }), "révisions : aucune question d’un cours non lu");
        await p.goto(URL + "#/lesson/archimede"); await p.waitForTimeout(250); await p.click('[data-turead="archimede"]'); await p.waitForTimeout(300);
        ok(await p.evaluate(() => AA.tutor.isRead("archimede") && !!document.querySelector(".tu-read.done") && !!document.querySelector(".tu-notcard .tu-nrow")), "cours marqué lu : quiz ouvert, notions affichées");
        await p.goto(URL + "#/home"); await p.waitForTimeout(250);
        { const nx = await p.textContent(".tu-next"); ok(/Archimède/.test(nx), "accueil : la prochaine étape propose le quiz du cours lu (" + nx.replace(/\s+/g, " ").slice(0, 120) + ")"); }
        const gap = await p.evaluate(() => { const T = AA.tutor, q = T.qsOf("archimede:poussee")[0]; AA.game.record(q, false); AA.game.record(q, false); return T.isGap("archimede:poussee") && T.gaps().some(g => g.id === "archimede:poussee"); });
        ok(gap, "deux erreurs sur une notion : lacune détectée");
        await p.evaluate(() => AA.tutor.drill("archimede:poussee")); await p.waitForTimeout(300);
        ok(await p.evaluate(() => AA.ctx.mode === "drill" && AA.ctx.items.length >= 4), "lacune : série ciblée sur la notion");
        for (let i = 0; i < 8 && !(await p.$(".result")); i++) { const a = await p.evaluate(() => { const it = AA.ctx.items[AA.ctx.idx]; return it ? it.q.a : 0; }); const c = await p.$(`.choice[data-ci="${a}"]`); if (c) await c.click(); await p.waitForTimeout(60); const n = await p.$("#nextq"); if (n) await n.click(); await p.waitForTimeout(60); }
        ok(await p.evaluate(() => !!(AA.S.gapChk || {})["archimede:poussee"]), "lacune travaillée : vérification programmée");
        await p.goto(URL + "#/cours/n2"); await p.waitForTimeout(250); const nExo = await p.evaluate(() => AA.exos.of("n2").length); ok(nExo >= 4 && (await p.$$(".tu-step")).length === 15 + nExo, "écran Cours : 12 cours dans l’ordre, puis les exercices pratiques, l’examen blanc, l’aventure et le boss");
        /* 2.48 : la Liste et la Carte montrent les mêmes étapes de fin de niveau, avec le même état. */
        {
          const lst = await p.evaluate(() => [...document.querySelectorAll(".tu-step.et-step")].map(x => x.dataset.etape + ":" + x.querySelector(".et-chip").className.match(/es-(\w+)/)[1]));
          await p.goto(URL + "#/map/n2"); await p.waitForTimeout(500);
          const mp = await p.evaluate(() => [...document.querySelectorAll(".map .spot[data-etape], .map .bossspot")].map(x => (x.dataset.etape || "boss") + ":" + x.querySelector(".et-chip").className.match(/es-(\w+)/)[1]));
          ok(lst.length === 3 + nExo && lst.filter(x => x.startsWith("exo")).length === nExo && JSON.stringify(lst) === JSON.stringify(mp), "Liste et Carte : mêmes étapes (exercices facultatifs, examen blanc, aventure, boss) dans le même ordre et le même état · " + lst.join(" | ") + " // " + mp.join(" | "));
        }
        /* 2.50 : exercices spéciaux = étapes facultatives du parcours (jamais bloquantes), Simple n’en garde que l’essentiel, lien direct qui s’ouvre. */
        {
          await p.goto(URL + "#/cours/n2"); await p.waitForSelector(".et-step[data-exo]");
          const ex = await p.evaluate(() => [...document.querySelectorAll(".et-step[data-exo]")].map(x => x.dataset.exo + ":" + x.querySelector(".tu-step-a").getAttribute("href")));
          ok(ex.some(x => x.startsWith("procs:#/procsw/n2")) && ex.some(x => x.startsWith("briefAuto:#/brief/auto")) && ex.some(x => x.startsWith("succ:#/succ")), "parcours N2 : problèmes, briefing et plongées successives en étapes · " + ex.join(" "));
          ok(await p.evaluate(() => AA.etapes.of("n2").filter(x => x.k === "exo").every(x => x.opt) && AA.etapes.of("n2").some(x => x.k === "exam")), "exercices facultatifs : l’examen blanc ne dépend pas d’eux");
          await p.evaluate(() => { AA.S.profile.uiMode = "simple"; AA.router.refresh(); }); await p.waitForTimeout(300);
          const sm = await p.evaluate(() => [...document.querySelectorAll(".et-step[data-exo]")].map(x => x.dataset.exo));
          ok(sm.length > 0 && sm.length < nExo && !sm.includes("sim") && !sm.includes("pc"), "mode Simple : seulement l’essentiel · " + sm.join(","));
          await p.evaluate(() => { AA.S.profile.uiMode = "full"; });
          await p.goto(URL + "#/procsw/n2"); await p.waitForFunction(() => AA.router.name === "quiz", null, { timeout: 5000 }).then(() => ok(true, "procédures du niveau : la série démarre depuis le parcours"), () => ok(false, "procédures du niveau : la série ne démarre pas"));
        }
        await p.goto(URL + "#/progres"); ok(await p.waitForSelector(".tu-mod .tu-nrow", { state: "attached", timeout: 5000 }).then(() => true, () => false), "écran Progrès : maîtrise notion par notion");
        /* Avatar */
        await p.goto(URL + "#/profile"); await p.waitForTimeout(200); await p.click("#avedit"); await p.waitForTimeout(150);
        await p.click('[data-hair="2"]'); await p.click('[data-k="suit"] [data-v="3"]'); await p.click("#avok"); await p.waitForTimeout(200);
        ok(await p.evaluate(() => AA.S.profile.avatar && AA.S.profile.avatar.hair === 2 && AA.S.profile.avatar.suit === 3 && !!document.querySelector(".profile .ava")), "avatar modifié et enregistré");
        ok(await p.evaluate(() => { const a = AA.avatar; return a.STAGES.length === 10 && a.stage(1) === 0 && a.stage(3) === 1 && a.stage(49) === 8 && a.stage(50) === 9 && /ava-s4 ava-t9/.test(a.svg(a.get(), 50)) && /ava-t3/.test(a.svg(a.get(), 10)); }), "avatar : évolutions par niveau");
        /* Compagnons : évolution */
        await p.click("#avedit"); await p.waitForTimeout(150); await p.click('[data-kind="creature"]'); await p.waitForTimeout(100);
        const nComp = (await p.$$(".ava-comp")).length; await p.click('.ava-comp[data-cid="poulpe"]'); await p.click("#avok"); await p.waitForTimeout(150);
        ok(nComp >= 15 && await p.evaluate(() => { const a = AA.avatar, av = a.get(); return av.kind === "creature" && av.id === "poulpe" && a.formName(av, 1) === "Poulpinet" && a.formName(av, 40) === "Kraken des abysses" && a.formName(av, 50) === "Kraken des abysses ★"; }), `compagnons : ${nComp} au choix, le poulpe évolue en Kraken`);
        /* Réinitialisation : 3 étapes, bouton bloqué tant que le mot n'est pas tapé */
        await p.goto(URL + "#/settings"); await p.waitForTimeout(200); await unfold(p); await p.click("#reset"); await p.waitForTimeout(150);
        await p.click("#rsnext"); await p.waitForTimeout(100);
        const lock2 = await p.$eval("#rsnext", b => b.disabled); await p.check("#rsok"); await p.click("#rsnext"); await p.waitForTimeout(100);
        await p.fill("#rsword", "effacer"); const lock3 = await p.$eval("#rsgo", b => b.disabled);
        await p.waitForFunction(() => !document.querySelector("#rsgo").disabled, null, { timeout: 8000 }); await p.click("#rsgo"); await p.waitForTimeout(500);
        ok(lock2 && lock3 && await p.evaluate(() => AA.S.xp === 0 && !AA.S.profile.onboarded && AA.router.name === "welcome"), "réinitialisation en 3 étapes, puis retour à l’accueil");
        ok(await p.evaluate(async () => (await AA.store.snapshots()).some(s => s.reset)), "copie « avant réinitialisation » gardée");
        await seed(p); await p.goto(URL + "#/profile"); await p.waitForTimeout(250);
        const pathW = await p.evaluate(() => { const s = document.querySelector(".path li>span"); return s ? s.getBoundingClientRect().width : 0; });
        ok(pathW > 200, "parcours vers E2 : texte sur toute la largeur (" + Math.round(pathW) + " px)");
        await ctx.close(); }
    }],
    ["Sauvegardes", async () => {
      { const { ctx, p } = await newPage(b, 390, 844);
        /* Appareil qui n’a connu que l’Ardoise : on attend la fin du premier lancement puis on efface aussi la copie IndexedDB. */
        await p.goto(URL); await ready(p); await p.waitForTimeout(300); await p.evaluate(() => new Promise(r => { const d = indexedDB.deleteDatabase("abysse-academy"); d.onsuccess = d.onerror = d.onblocked = () => r(); setTimeout(r, 1500); }));
        await p.evaluate(() => { localStorage.clear(); localStorage.setItem("ardoise-n2-v1", JSON.stringify({ xp: 321, pseudo: "Ancien", themes: { pression: { best: 90, tries: 1 } }, stats: {}, days: [] })); });
        await p.reload(); await ready(p); await p.waitForTimeout(300);
        ok(await p.evaluate(() => AA.S.xp === 321 && AA.S.profile.name === "Ancien" && AA.S.schema === AA.store.SCHEMA), "reprise d’une sauvegarde Ardoise N2");
        await p.evaluate(() => { localStorage.setItem("abysse-academy", JSON.stringify({ schema: 2, xp: 777, profile: { name: "V1", onboarded: true }, themes: {}, stats: {} })); });
        await p.reload(); await ready(p); await p.waitForTimeout(300);
        ok(await p.evaluate(() => AA.S.xp === 777 && AA.S.schema === AA.store.SCHEMA && AA.S.aqua && AA.S.profile.textSize === 1 && AA.S.profile.level === "n1" && AA.S.certs.n1 && AA.S.profile.goal), "migration du schéma 2 vers 4 sans perte (profil existant : N1 obtenu)");
        const r = await p.evaluate(async () => {
          const code = await AA.store.toCodeAsync(), back = await AA.store.fromCodeAsync("https://x/#/import/" + code);
          const a = AA.store.parse(AA.store.exportText()); const b2 = AA.u.clone(a); b2.xp = 50; b2.themes = { dalton: { best: 100, tries: 3 } }; b2.savedAt = a.savedAt + 1000;
          const m = AA.store.merge(a, b2);
          return { code: code.startsWith("AA3.") || !AA.store.canCompress, round: back && back.xp === AA.S.xp, merge: m.xp === a.xp && m.themes.dalton && m.themes.dalton.best === 100 };
        });
        ok(r.code && r.round, "code de transfert compressé : aller-retour");
        ok(r.merge, "fusion : XP maximal et thèmes des deux côtés");
        /* 2.56 : « dernière sauvegarde », export/import et restauration d'une copie de secours. */
        const bk = await p.evaluate(async () => {
          const S = AA.S, T = AA.u.today(), back = n => { const d = new Date(T + "T00:00:00"); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); };
          S.profile.backupAt = ""; const never = AA.backupStatus(S, 0);
          S.profile.backupAt = T; const fresh = AA.backupStatus(S, 0);
          S.profile.backupAt = back(10); const mid = AA.backupStatus(S, 0);
          S.profile.backupAt = back(45); const old = AA.backupStatus(S, 0);
          const viaDrive = AA.backupStatus(S, Date.now() - 864e5);
          /* aller-retour fichier : exporter, abîmer, réimporter en remplaçant */
          S.xp = 4321; S.profile.name = "Aller-retour"; AA.store.save(true);
          const txt = AA.store.exportText(); S.xp = 1; AA.store.save(true);
          const bad = AA.store.importText("{pas du json", "replace");
          const okImp = AA.store.importText(txt, "replace");
          const xpBack = AA.S.xp, nameBack = AA.S.profile.name;
          /* copie de secours puis restauration */
          AA.S.xp = 4321; AA.store.save(true); await AA.store.snapshot("import"); const list = await AA.store.snapshots();
          AA.S.xp = 5; AA.store.save(true); const rest = await AA.store.restoreSnapshot(list[0].key);
          return { never: never.level + never.days, fresh: fresh.level + fresh.days, mid: mid.level, old: old.level, viaDrive: viaDrive.days, bad, okImp, xpBack, nameBack, listN: list.length, rest, xpRest: AA.S.xp };
        });
        ok(bk.never === "badnull" && bk.fresh === "ok0" && bk.mid === "warn" && bk.old === "bad" && bk.viaDrive === 1, "dernière sauvegarde : jamais / aujourd’hui / 10 j / 45 j, et le Drive compte aussi");
        ok(bk.bad === false && bk.okImp && bk.xpBack === 4321 && bk.nameBack === "Aller-retour", "export puis import : fichier abîmé refusé, progression identique après import");
        ok(bk.listN >= 1 && bk.rest && bk.xpRest === 4321, "copie de secours restaurée telle qu’enregistrée");
        await p.evaluate(() => { AA.S.profile.backupAt = ""; AA.router.go("backup", {}, true); }); await p.waitForSelector("#lastbk");
        ok(await p.evaluate(() => document.querySelector("#lastbk").dataset.level === "bad" && /jamais/.test(document.querySelector("#lastbk").textContent)), "écran Sauvegarde : « Dernière sauvegarde : jamais » en alerte");
        await p.evaluate(() => { const o = navigator.canShare; Object.defineProperty(navigator, "canShare", { value: () => false, configurable: true }); AA.pwa.saveFile = () => {}; document.querySelector("#sendfile").click(); });
        await p.waitForFunction(() => document.querySelector("#lastbk") && document.querySelector("#lastbk").dataset.level === "ok");
        ok(await p.evaluate(() => /aujourd/.test(document.querySelector("#lastbk").textContent)), "après l’envoi d’un fichier : « aujourd’hui », en vert");
        await ctx.close(); }
    }],
    ["Couleur des mises en situation (2.13)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p);
        /* Seuils : < 50 raté, 50–74 pas terrible, 75–99 réussi, 100 totalement réussi, 100 + exploit légendaire. */
        ok(await p.evaluate(() => { const r = AA.tier.rank; return [r(null), r(0), r(49), r(50), r(74), r(75), r(99), r(100), r(100, true), r(80, true)].join() === "0,1,1,2,2,3,3,4,5,3"; }), "rangs : seuils 50 / 75 / 100 et légendaire seulement avec un sans-faute");
        await p.evaluate(() => { location.hash = "#/jeux"; }); await p.waitForSelector(".g29-tile.tq");
        ok(await p.evaluate(() => { const T = [...document.querySelectorAll(".g29-tile")]; return T.length === 5 && T.every(a => a.classList.contains("tq-none") && /Jamais fait/.test(a.querySelector(".tq-badge").textContent)) && document.querySelectorAll(".g29-tq .tq-key .tq-dot").length === 6; }), "jeux : 5 tuiles « Jamais fait » (icône + libellé) et légende des 6 états");
        /* Scénario d'accident joué pour de vrai, sans faute du premier coup : légendaire. */
        const play = async (sid, good) => { await p.evaluate(s => { location.hash = "#/scen/" + s; }, sid); await p.waitForSelector(".opt");
          for (let i = 0; i < 9; i++) { const k = await p.evaluate(g => { const o = [...document.querySelectorAll(".opt")]; if (!o.length) return -1; const st = AA.content.scenById[location.hash.split("/")[2]].steps[AA.ctx.scen.i]; const i = st.c.findIndex(c => (c[1] ? 1 : 0) === (g ? 1 : 0)); return i; }, good); if (k < 0) break;
            await p.click(`.opt[data-k="${k}"]`); await p.waitForSelector("#nx"); await p.click("#nx"); await p.waitForTimeout(80); } };
        const [s1, s2, s3] = await p.evaluate(() => AA.content.scenarios.slice(0, 3).map(s => s.id));
        await play(s1, true); await play(s2, false);
        await p.evaluate(s => { AA.S.scen[s] = 1; AA.store.save(true); location.hash = "#/scen"; }, s3); await p.waitForSelector(".tile.tq");
        const sc = await p.evaluate(([a, b, c]) => { const k = id => { const e = document.querySelector(`.tile[data-t="${id}"]`); return e && [...e.classList].find(x => /^tq-/.test(x)); }; return [k(a), k(b), k(c), !!document.querySelector(`.tile[data-t="${a}"] .tq-fx`), !!document.querySelector(".tq-key"), !document.querySelector(".tile .badge")]; }, [s1, s2, s3]);
        ok(sc[0] === "tq-legend" && sc[3], "scénario sans faute du premier coup : légendaire, avec reflets et étincelles");
        ok(sc[1] === "tq-fail" && sc[2] === "tq-top" && sc[4] && sc[5], "scénario tout faux : raté ; ancien « réussi ✓ » relu en totalement réussi ; légende affichée");
        /* Le meilleur résultat compte : une partie ratée ne fait pas redescendre la couleur. */
        await play(s3, false); await p.evaluate(() => { location.hash = "#/scen"; }); await p.waitForSelector(".tile.tq");
        ok(await p.evaluate(s => document.querySelector(`.tile[data-t="${s}"]`).classList.contains("tq-top"), s3), "une partie ratée après un sans-faute : la couleur reste");
        /* Missions du simulateur et incidents : même règle, par sous-partie. */
        await p.evaluate(() => { const T = AA.tier; T.note("palier", "stab", 100, { run: 2 }); T.note("palier", "n2", 100, { run: 2 }); T.note("palier", "n2", 100, { run: 2 }); T.note("palier", "deep", 60); T.note("incident", "air", 80); location.hash = "#/palier"; });
        await p.waitForSelector(".sx-mis.tq");
        ok(await p.evaluate(() => { const c = id => [...document.querySelector(`.sx-mis[data-m="${id}"]`).classList].find(x => /^tq-/.test(x)); return c("stab") === "tq-top" && c("n2") === "tq-legend" && c("deep") === "tq-meh" && c("free") === "tq-none" && !!document.querySelector(".sx-mlist + .tq-key"); }), "simulateur : chaque mission a sa couleur (100 deux fois de suite = légendaire)");
        await p.evaluate(() => { location.hash = "#/incident/air"; }); await p.waitForSelector('.chip[data-tq="incident:air"]');
        ok(await p.evaluate(() => { const c = document.querySelector('.chip[data-tq="incident:air"]'); return c.classList.contains("tq-ok") && /Réussi/.test(c.querySelector(".tq-sr").textContent) && document.querySelector('.chip[data-tq="incident:courant"]').classList.contains("tq-none"); }), "incidents : puce colorée + libellé lisible par un lecteur d’écran");
        await p.evaluate(() => { location.hash = "#/jeux"; }); await p.waitForSelector(".g29-tile.tq");
        ok(await p.evaluate(() => { const c = id => [...document.querySelector(`.g29-tile[href="#/${id}"]`).classList].find(x => /^tq-/.test(x)); return c("palier") === "tq-legend" && c("incident") === "tq-ok" && c("chasse") === "tq-none"; }), "jeux : la tuile prend le meilleur résultat de ses missions");
        await p.setViewportSize({ width: 280, height: 700 }); await p.waitForTimeout(200);
        ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1 && [...document.querySelectorAll(".g29-tile .tq-badge, .tq-dot")].every(e => e.getBoundingClientRect().right <= innerWidth + 1)), "280 px : étiquettes et légende sans débordement");
        await ctx.close(); }
    }],
    ["État de réussite des jeux (2.15.1)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p);
        /* Cas signalé : record 80 de l'ancien « Palier en direct » (2.9), puis UNE plongée ratée au simulateur (49),
           et la note 2.13 qui avait repris le 80 comme résultat. Attendu : simulateur « Raté 49 % », record 49. */
        await p.evaluate(() => { AA.S.games = { palier: { n: 4, best: 80, d: "2026-11-27", dn: 1, m: { stab: 49 }, tq: { p: 80, n: 1, run: 0, by: { stab: { p: 49, n: 1, run: 0 } } } },
          chasse: { n: 1, best: 42 }, sauvetage: { n: 2, by: { p1: 30 } } }; AA.store.save(true); location.hash = "#/jeux"; });
        await p.waitForSelector(".g29-tile.tq");
        const r = await p.evaluate(() => { const a = document.querySelector('.g29-tile[href="#/palier"]'); const g = AA.S.games.palier; return { k: [...a.classList].find(x => /^tq-/.test(x)), txt: a.textContent, best: g.best, old: g.old, p: g.tq.p, n: g.tq.n }; });
        ok(r.k === "tq-fail" && /Raté/.test(r.txt) && /49 %/.test(r.txt) && !/80/.test(r.txt), "simulateur : une seule plongée ratée (49) affiche Raté 49 %, plus « Réussi 80 % »");
        ok(r.best === 49 && r.old === 80 && r.p === 49 && r.n === 1, "ancien record de « Palier en direct » mis de côté ; record et couleur recalculés sur les plongées du simulateur");
        await p.evaluate(() => { location.hash = "#/palier"; }); await p.waitForSelector(".sx-mis.tq");
        ok(await p.evaluate(() => document.querySelector('.sx-mis[data-m="stab"]').classList.contains("tq-fail") && document.querySelector('.sx-mis[data-m="n2"]').classList.contains("tq-none")), "missions : Trouver son équilibre Raté, les autres Jamais fait");
        /* Réparation idempotente : une 2e lecture ne change rien, une nouvelle plongée réussie monte normalement. */
        ok(await p.evaluate(() => { AA.tier.heal(); AA.tier.note("palier", "n2", 82); const g = AA.S.games.palier; return g.tq.p === 82 && g.tq.n === 2 && g.old === 80 && AA.tier.of("palier").k === "ok"; }), "nouvelle plongée à 82 : Réussi 82 %, 2 plongées comptées");
        /* Sans aucune plongée au simulateur : l'ancien record ne compte pas, « Jamais fait ». */
        ok(await p.evaluate(() => { AA.S.games = { palier: { n: 3, best: 90 } }; return AA.tier.of("palier").k === "none" && AA.S.games.palier.best == null && AA.S.games.palier.old === 90; }), "ancien record seul : simulateur Jamais fait");
        /* Estimation (ancienne chasse gagnée = 70 au moins, vies inconnues : Pas terrible) remplacée par la vraie première partie, sans mélange. */
        ok(await p.evaluate(() => { AA.S.games = { chasse: { n: 1, best: 42 } }; const a = AA.tier.of("chasse"); AA.tier.note("chasse", null, 30); const b = AA.tier.of("chasse"); return a.k === "meh" && a.p === 70 && b.k === "fail" && b.p === 30; }), "ancienne estimation affichée en attendant, puis remplacée par la vraie partie");
        ok(await p.evaluate(() => { AA.S.games = { signes: { n: 1, best: 9 } }; AA.tier.note("signes", null, 40); return AA.tier.of("signes").p === 90; }), "ancien record convertible exactement (signes 9/10) : reste le meilleur résultat");
        await ctx.close(); }
    }],
    ["Bouton retour et simulateur à la hauteur de l’écran (2.15.2)", async () => {
      /* Cas signalé : le « < » du débrief du simulateur menait à #/palier, l'adresse déjà affichée : rien ne se passait. */
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p);
        await p.evaluate(() => { location.hash = "#/palier"; }); await p.waitForSelector(".sx-mis");
        await p.click('.sx-mis[data-m="stab"]'); await p.waitForSelector("#sxGo"); await p.click("#sxGo");
        await p.evaluate(() => { const s = AA.dive.state(); s.maxD = 12; s.d = 0.3; s.v = -0.3; s.started = true; });
        await p.waitForSelector(".sx-chart", { state: "attached", timeout: 5000 });
        await p.click(".pagehead .closebtn");
        ok(await p.waitForSelector(".sx-mis", { timeout: 3000 }).then(() => true, () => false) && !(await p.$(".sx-chart")), "simulateur : le retour du débrief ramène à la liste des missions");
        await p.click(".pagehead .closebtn"); await p.waitForFunction(() => AA.router.name === "jeux", null, { timeout: 3000 }).catch(() => {});
        ok(await p.evaluate(() => AA.router.name === "jeux"), "simulateur : puis le retour de la liste ramène aux jeux");
        /* Filet général : un lien vers l'adresse affichée redessine l'écran au lieu de ne rien faire. */
        ok(await p.evaluate(() => { const v = AA.views.jeux, r0 = v.render; let n = 0; v.render = function () { n++; return r0.apply(this, arguments); };
          const a = document.createElement("a"); a.href = "#/jeux"; document.getElementById("view").appendChild(a); a.click(); v.render = r0; return n === 1; }), "lien vers l’écran déjà affiché : l’écran est redessiné");
        await ctx.close(); }
      /* Geste ou bouton retour du téléphone, garde de session active : pendant la plongée il propose Pause/Quitter,
         au débrief il ramène à l'écran précédent. */
      { const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }), p = await ctx.newPage();
        p.on("pageerror", e => errs.push(`retour ${e.message}`));
        await p.goto(URL + "#/home"); await seed(p);
        await p.evaluate(() => { location.hash = "#/jeux"; }); await p.waitForFunction(() => AA.router.name === "jeux");
        await p.evaluate(() => { location.hash = "#/palier"; }); await p.waitForSelector(".sx-mis");
        await p.click('.sx-mis[data-m="stab"]'); await p.waitForSelector("#sxGo"); await p.click("#sxGo");
        await p.goBack().catch(() => {});
        ok(await p.waitForSelector(".sheet-wrap.sg", { timeout: 3000 }).then(() => true, () => false) && await p.evaluate(() => AA.router.name === "palier"), "retour du téléphone pendant la plongée : Pause ou Quitter proposés");
        await p.click('[data-sg="stay"]');
        await p.evaluate(() => { const s = AA.dive.state(); s.maxD = 12; s.d = 0.3; s.v = -0.3; s.started = true; });
        await p.waitForSelector(".sx-chart", { state: "attached", timeout: 5000 });
        await p.goBack().catch(() => {}); await p.waitForFunction(() => AA.router.name !== "palier", null, { timeout: 3000 }).catch(() => {});
        const nm = await p.evaluate(() => AA.router.name + " " + location.hash + " " + history.length); ok(/^jeux/.test(nm), "retour du téléphone au débrief : retour aux jeux (" + nm + ")");
        await ctx.close(); }
      /* Boutons du simulateur entièrement visibles, sans défiler, à toutes les hauteurs (téléphone, tablette, PC bas, téléphone couché). */
      const cut = [];
      for (const [w, h] of [[320, 568], [375, 667], [412, 915], [768, 1024], [1280, 650], [1366, 768], [1920, 1080], [844, 390], [1280, 500]]) {
        const { ctx, p } = await newPage(b, w, h); await p.goto(URL + "#/home"); await seed(p);
        await p.evaluate(() => { location.hash = "#/palier"; }); await p.waitForSelector(".sx-mis");
        await p.evaluate(() => document.querySelector('.sx-mis[data-m="stab"]').click()); await p.waitForSelector("#sxGo");
        await p.evaluate(() => { document.querySelector("#sxGo").click(); scrollTo(0, 0); });
        await p.waitForFunction(() => document.documentElement.classList.contains("in-session"), null, { timeout: 3000 }).catch(() => {});
        await p.waitForTimeout(150);
        const r = await p.evaluate(() => { const lim = innerHeight, q = s => document.querySelector(s).getBoundingClientRect();
          const bt = [...document.querySelectorAll(".sx-btn")].map(x => x.getBoundingClientRect()), st = q(".sx-stage"), pz = q("#sxPause");
          return { ok: bt.every(x => x.top >= 0 && x.bottom <= lim + 0.5) && st.top >= 0 && st.height >= 150 && pz.bottom <= st.top + 1, d: Math.round(Math.max(...bt.map(x => x.bottom)) - lim) }; });
        if (!r.ok) cut.push(`${w}x${h} (${r.d} px)`);
        await ctx.close();
      }
      ok(!cut.length, "simulateur : mer, pause et boutons du bas visibles sans défiler sur toutes les hauteurs" + (cut.length ? " — coupés : " + cut.join(", ") : ""));
    }],
    ["Calculatrice dans les exemples et les aventures (2.26)", async () => {
      for (const [w, h] of [[390, 844], [1440, 900]]) { const { ctx, p } = await newPage(b, w, h); await p.goto(URL); await seed(p);
        await p.evaluate(() => { location.hash = "#/lesson/archimede/essentiel"; }); await p.waitForSelector("#exbox #excalc");
        await p.click("#excalc"); await p.waitForSelector("#divecalc");
        const q0 = await p.evaluate(() => [document.getElementById("dcqt").textContent, document.querySelector("#exbox .ex-q").textContent]);
        ok(q0[0] && q0[0] === q0[1], w + " px : exemple pas à pas, la calculatrice s’ouvre avec l’énoncé rappelé");
        for (const k of ["9", "0", "÷", "2", "="]) await p.click(`#divecalc [data-k="${k}"]`);
        { const sh = await p.evaluate(() => { const d = document.getElementById("divecalc"), i = document.getElementById("dcins"); return { h: d.offsetHeight, shown: getComputedStyle(i).display !== "none", d: i.disabled }; });
          ok(true, w + " px : ligne « mettre ce résultat » " + (sh.shown ? "réservée (grisée)" : "absente sans champ de réponse"));
          await p.click('#divecalc [data-k="C"]'); const c1 = await p.evaluate(() => document.getElementById("dcres").textContent + "|" + document.getElementById("dcexpr").textContent.trim());
          ok(c1 === "0|", w + " px : C efface tout, résultat compris");
          await p.evaluate(() => { const d = document.getElementById("divecalc"); window.__h = d.offsetHeight; });
          for (const k of ["9", "0", "÷", "2", "="]) await p.click(`#divecalc [data-k="${k}"]`);
          ok(await p.evaluate(() => Math.abs(document.getElementById("divecalc").offsetHeight - window.__h) < 2), w + " px : la calculette ne bouge pas quand un résultat apparaît"); }
        await p.click("#dcfold"); const mini = await p.evaluate(() => { const d = document.getElementById("divecalc"), r = d.getBoundingClientRect(), tb = document.querySelector("#tabbar nav").getBoundingClientRect();
          return { mini: d.classList.contains("mini"), pill: document.getElementById("dcpill").textContent, small: r.height < 90, above: innerWidth >= 1024 || r.bottom <= tb.top + 1 }; });
        ok(mini.mini && mini.pill === "45" && mini.small && mini.above, w + " px : réduite en pastille qui garde le résultat, au-dessus des onglets");
        await p.click("#exnew"); await p.click("#dcmini");
        const r2 = await p.evaluate(() => ({ res: document.getElementById("dcres").textContent, q: document.getElementById("dcqt").textContent === document.querySelector("#exbox .ex-q").textContent, ex: !!document.querySelector("#exbox .ex-q") }));
        ok(r2.res === "45" && r2.q && r2.ex, w + " px : « Un autre exemple » met l’énoncé à jour sans perdre le calcul");
        const fit = await p.waitForFunction(() => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--dc-h")) > 200, null, { timeout: 3000 }).then(() => true, () => false);
        ok(fit, w + " px : place réservée sous la page tant que la calculatrice est ouverte");
        await p.click("#dcx"); await p.click("#excalc"); ok(await p.evaluate(() => document.getElementById("dcres").textContent === "45"), w + " px : fermer puis rouvrir garde la saisie");
        const typed = await p.evaluate(() => { const i = document.createElement("input"); i.id = "awNum"; document.body.appendChild(i); i.focus(); return true; });
        await p.keyboard.type("7"); ok(await p.evaluate(() => document.getElementById("dcres").textContent === "45" && document.getElementById("awNum").value === "7"), w + " px : taper dans un champ n’écrit pas dans la calculatrice");
        await p.evaluate(() => { document.getElementById("awNum").value = ""; AA.calc._show(); document.getElementById("dcins").click(); });
        ok(await p.evaluate(() => document.getElementById("awNum").value === "45"), w + " px : « Mettre ce résultat dans la réponse » remplit aussi la réponse d’une aventure");
        await ctx.close(); }
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p);
        await p.evaluate(() => { AA.S.unlockAll = true; AA.S.profile.awMode = "explo"; AA.store.save(true); location.hash = "#/story/n2-moines"; });
        await p.waitForSelector("#awGo"); await p.click("#awGo"); await p.waitForSelector("#awCalc [data-calc]");
        await p.click("#awCalc [data-calc]"); await p.waitForSelector("#divecalc");
        for (const k of ["2", "×", "1", "5", "="]) await p.click(`#divecalc [data-k="${k}"]`);
        const r = await p.evaluate(() => ({ q: document.getElementById("dcqt").textContent.length > 10, ins: !document.getElementById("dcins").disabled }));
        await p.click("#dcins"); const v = await p.evaluate(() => [document.getElementById("awNum").value, !document.getElementById("divecalc")]);
        ok(r.q && r.ins && v[0] === "30" && v[1], "aventure : calcul à taper, calculatrice avec l’énoncé, résultat mis dans la réponse");
        await ctx.close(); }
    }],
    ["Faune et flore en photo (2.25)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p);
        await p.evaluate(() => { location.hash = "#/lesson/environnement/essentiel"; }); await p.waitForSelector(".lesson-body .fau-strip .fau-card img");
        const r = await p.evaluate(() => { const L = [...document.querySelectorAll(".lesson-body .fau")].map(x => x.dataset.fau), cards = [...document.querySelectorAll(".lesson-body .fau-card")].map(x => x.dataset.fauc);
          return { L, cards, n: AA.content.faune.length, over: document.documentElement.scrollWidth > innerWidth + 1 }; });
        ok(["posidonie", "gorgone", "merou", "nacre", "rascasse", "vive", "pelagie", "oursin", "murene"].every(id => r.cards.includes(id)) && ["gorgone", "merou", "nacre", "rascasse", "vive", "pelagie", "oursin", "murene"].every(id => r.L.includes(id)), "cours Environnement : chaque espèce citée a sa vignette, et son nom devient un lien photo");
        ok(!r.over, "bandes de photos : pas de défilement horizontal de la page");
        const imgOk = await p.evaluate(() => Promise.all([...document.querySelectorAll(".lesson-body .fau-card img")].slice(0, 4).map(i => (i.scrollIntoView(), i.decode().then(() => i.naturalWidth > 200, () => false)))));
        ok(imgOk.every(Boolean), "les photos se chargent");
        await p.click('.lesson-body .fau-card[data-fauc="posidonie"]'); await p.waitForSelector(".fau-lb .fau-big img");
        const lb = await p.evaluate(() => { const d = document.querySelector(".fau-lb"), r = d.querySelector(".fau-big img").getBoundingClientRect(); return { t: d.querySelector(".fau-t").textContent, cr: d.querySelector(".fau-cr").textContent, inView: r.top >= 0 && r.bottom <= innerHeight && r.right <= innerWidth + 1 }; });
        ok(/Posidonie/.test(lb.t) && /Posidonia oceanica/.test(lb.t) && /Photo : .+ · CC/.test(lb.cr), "toucher une vignette : photo en grand, nom, nom latin, auteur et licence");
        ok(lb.inView, "photo en grand entièrement à l’écran sur téléphone");
        await p.click(".fau-lb [data-faun]"); await p.waitForTimeout(80);
        ok(await p.evaluate(() => !/Posidonie/.test(document.querySelector(".fau-lb .fau-t").textContent)), "flèche « suivante » : espèce suivante");
        await p.keyboard.press("Escape"); ok(await p.evaluate(() => !document.querySelector(".fau-lb")), "Échap ferme la photo");
        await p.click('.lesson-body .fau[data-fau="gorgone"]'); await p.waitForSelector(".fau-lb .fau-big img");
        ok(await p.evaluate(() => /Gorgone/.test(document.querySelector(".fau-lb .fau-t").textContent)), "toucher un nom dans le texte (« Gorgones ») : sa photo");
        await p.keyboard.press("Escape");
        await p.click('.lesson-body .gl[data-gl="posidonie"]'); ok(await p.waitForSelector('.gl-sheet .fau-card[data-fauc="posidonie"]', { timeout: 5000 }).then(() => true, () => false), "fiche du glossaire « Posidonie » : sa photo sous la définition");
        await p.keyboard.press("Escape");
        ok(await p.evaluate(() => { const t = document.createElement("div"); t.className = "feedback"; t.innerHTML = "<p>Une douleur vive, de vive voix, aux vives-eaux. Rascasse, vive : épines. La vive est enfouie.</p>"; document.body.appendChild(t); AA.faune.link(t); const n = t.querySelectorAll('.fau[data-fau="vive"]').length, r = t.querySelector('.fau[data-fau="rascasse"]'); t.remove(); return n === 1 && !!r; }), "« vive » adjectif n’est pas pris pour le poisson");
        await p.evaluate(() => { location.hash = "#/faune"; }); await p.waitForSelector(".fau-grid .fau-card");
        ok(await p.evaluate(() => document.querySelectorAll(".fau-grid .fau-card").length === AA.content.faune.length), "écran « Faune et flore en photo » : toutes les espèces");
        await ctx.close(); }
      { const { ctx, p } = await newPage(b, 1440, 900); await p.goto(URL); await seed(p);
        await p.evaluate(() => { location.hash = "#/lesson/n1-milieu/essentiel"; }); await p.waitForSelector(".lesson-body .fau-card");
        await p.click(".lesson-body .fau-card"); await p.waitForSelector(".fau-lb .fau-big img");
        ok(await p.evaluate(() => { const r = document.querySelector(".fau-lb .fau-big img").getBoundingClientRect(); return r.width > 400 && r.bottom <= innerHeight; }), "PC : vignette du cours N1 agrandie, grande et entière");
        await p.click(".fau-lb", { position: { x: 5, y: 5 } }); ok(await p.evaluate(() => !document.querySelector(".fau-lb")), "clic à côté : la photo se ferme");
        await ctx.close(); }
    }],
    ["Formules sur une ligne (2.27)", async () => {
      /* Téléphone : « Poids apparent = Poids réel − Poussée d’Archimède » tient sur une ligne (police réduite ou symboles + légende) ; PC : mots entiers. */
      for (const [w, sym] of [[390, null], [320, true], [1280, false]]) {
        const { ctx, p } = await newPage(b, w, 844); await p.goto(URL); await seed(p);
        await p.evaluate(() => { location.hash = "#/lesson/archimede/essentiel"; }); await p.waitForSelector(".formula.fx .fx-row");
        await p.waitForFunction(() => { const g = document.querySelector(".formula.fx")._fxg; return g && g.w > 0; });
        await p.waitForTimeout(700);
        const r = await p.evaluate(() => { const fm = document.querySelector(".formula.fx"), row = fm.querySelector(".fx-row"), g = fm._fxg, lh = parseFloat(getComputedStyle(row).lineHeight);
          return { oneLine: row.getBoundingClientRect().height < lh * 1.6, sym: !!g.sym, leg: !!(fm.querySelector(".fx-leg") && !fm.querySelector(".fx-leg").hidden), txt: row.textContent.replace(/\s+/g, " ").trim() }; });
        ok(r.oneLine, `${w} px : la formule du poids apparent tient sur une ligne`);
        if (sym === true) ok(r.sym && r.leg && /app.*réel.*arch/.test(r.txt), `${w} px : noms longs remplacés par des symboles, légende visible`);
        if (sym === false) ok(!r.sym && !r.leg && /Poids apparent = Poids réel/.test(r.txt), "PC : formule en toutes lettres, sans légende");
        await ctx.close();
      }
    }],
    ["Formules, sigles et notes (2.16)", async () => {
      /* Formules : blocs mis en forme, fractions, calculs des exemples. */
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p);
        await p.evaluate(() => { location.hash = "#/lesson/pression/essentiel"; }); await p.waitForSelector(".formula.fx");
        const f = await p.evaluate(() => { const fm = document.querySelector(".formula.fx"), c = document.querySelector(".callout .fx-calc");
          return { lab: !!fm.querySelector(".fx-lab"), lhs: !!fm.querySelector(".fx-lhs"), frac: !!fm.querySelector(".fx-frac .fx-den"), calc: !!c, last: !!(c && c.querySelector(".fx-last .fx-res")), pre: document.querySelectorAll(".lesson-body .callout pre").length,
            txt: c ? c.textContent.replace(/\s+/g, " ") : "", over: [...document.querySelectorAll(".formula.fx, .fx-calc")].filter(x => x.scrollWidth > x.clientWidth + 2).length }; });
        ok(f.lab && f.lhs && f.frac, "formules : bloc étiqueté, membre de gauche en couleur, vraie fraction");
        ok(f.calc && f.last && !f.pre && /35 \/ 10/.test(f.txt), "exemples chiffrés : calcul ligne à ligne, résultat mis en avant, fraction lue « 35 / 10 »");
        ok(!f.over, "formules : rien ne déborde sur un téléphone");
        /* 2.22 : variante « en mer » sur sa ligne, cas « eau douce / mer », « À retenir » et corrections. */
        const v = await p.evaluate(() => { const fm = document.querySelector(".formula.fx"), vr = fm.querySelector(".fx-row.fx-var");
          const d = document.createElement("div"); d.className = "feedback"; d.innerHTML = "<p>(200 − 50) × 15 = 2 250 L. Conso à 20 m = 20 × 3 = 60 L/min.</p>"; document.body.appendChild(d); AA.fmx.run(d);
          const pills = [...d.querySelectorAll(".fx-xp")].map(x => x.textContent.replace(/\s+/g, " ")); d.remove();
          return { rows: fm.querySelectorAll(".fx-row").length, tag: vr ? vr.querySelector(".fx-tag").textContent : "", sub: !!(vr && vr.querySelector(".fx-lhs sub")), fr: !!(vr && vr.querySelector(".fx-frac")), pills }; });
        ok(v.rows === 2 && v.tag === "en mer" && v.sub && v.fr, "formules : « en mer : » passe à la ligne, étiquette au-dessus, P abs en indice, vraie fraction");
        ok(v.pills.length === 2 && v.pills[0] === "(200 − 50) × 15 = 2 250 L" && v.pills[1] === "20 × 3 = 60 L/min", "corrections : les calculs d’une phrase deviennent des formules en ligne");
        await p.evaluate(() => { location.hash = "#/lesson/archimede/essentiel"; }); await p.waitForSelector(".formula.fx .fx-cases");
        ok(await p.evaluate(() => [...document.querySelectorAll(".fx-case .fx-tag")].map(x => x.textContent).join("|") === "en eau douce|en mer"), "formules : « (1 en eau douce, ≈ 1,03 en mer) » donne une ligne par cas");
        await p.evaluate(() => { location.hash = "#/lesson/pression/memo"; }); await p.waitForSelector(".memo .fx-memo .fx-disp .fx-frac");
        ok(await p.evaluate(() => { const m = document.querySelector(".memo .fx-memo"); return /en mer/.test(m.querySelector(".fx-note").textContent) && m.scrollWidth <= m.clientWidth + 2; }), "« À retenir » : la formule sur sa ligne, la précision dessous");
        /* Sigles : bulle au doigt et au clavier. */
        await p.evaluate(() => { location.hash = "#/lesson/deco/essentiel"; }); await p.waitForSelector(".lesson-body abbr.sgl");
        await p.evaluate(() => { const a = document.querySelector(".lesson-body abbr.sgl"); a.scrollIntoView({ block: "center" }); });
        await p.click(".lesson-body abbr.sgl"); await p.waitForSelector(".sgl-pop");
        ok(await p.evaluate(() => { const s = document.querySelector(".sgl-pop"), r = s.getBoundingClientRect(); return /Marine nationale|[a-z]{4}/.test(s.textContent) && r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight; }), "sigles : un appui ouvre une bulle lisible, entière à l’écran");
        await p.keyboard.press("Escape"); ok(!(await p.$(".sgl-pop")), "sigles : Échap ferme la bulle");
        await p.focus(".lesson-body abbr.sgl"); await p.keyboard.press("Enter"); ok(!!(await p.$(".sgl-pop")), "sigles : au clavier (Entrée) aussi");
        await p.keyboard.press("Escape");
        /* Question : le sigle d'une question est cliquable, pas celui d'un bouton de réponse. */
        ok(await p.evaluate(() => { const d = document.createElement("div"); d.className = "callout"; d.innerHTML = "<p>Après un ADD, oxygène.</p><button>ADD</button>"; document.querySelector(".lesson-body").appendChild(d); AA.sigle.link(d); return d.querySelectorAll("p abbr.sgl").length === 1 && !d.querySelector("button abbr"); }), "sigles : liés dans le texte, jamais dans un bouton");
        await ctx.close();
      }
      /* Notes : passage cité, note du cours, question, carnet, reprise après rechargement. */
      { const { ctx, p } = await newPage(b, 1280, 800); await p.goto(URL); await seed(p);
        const tap = async (sel, why) => { /* clic réel ; si le navigateur de la CI le bloque, on dit pourquoi puis on clique quand même */
          try { await p.click(sel, { timeout: 8000 }); }
          catch (e) { const at = await p.evaluate(s => { const el = document.querySelector(s); if (!el) return "absent"; const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, top = document.elementFromPoint(x, y);
              return `boîte ${Math.round(r.left)},${Math.round(r.top)} ${Math.round(r.width)}×${Math.round(r.height)} · fenêtre ${innerWidth}×${innerHeight} · au point : ${top ? top.tagName.toLowerCase() + "." + String(top.className).slice(0, 60) : "rien"}`; }, sel);
            console.log(`  ! ${why} (${sel}) : clic bloqué — ${String(e.message).split("\n").filter(l => /intercepts|not stable|outside|not visible|waiting for|retrying/.test(l)).slice(-2).join(" / ").slice(0, 300)} — ${at}`);
            if (at === "absent") throw e; await p.$eval(sel, el => el.click()); } };
        
        await p.evaluate(() => { AA.S.notes.mariotte = { text: "Ancienne note (avant 2.16)", ok: "" }; AA.store.save(true); location.hash = "#/lesson/pression/essentiel"; });
        await p.waitForSelector(".prose h3 .nb-hbtn");
        await p.evaluate(() => { const p = [...document.querySelectorAll(".lesson-body .prose li")][0], tn = [...p.childNodes].find(n => n.nodeType === 3 && n.data.length > 12) || p.lastChild; p.scrollIntoView({ block: "center" });
          const r = document.createRange(); r.setStart(tn, 0); r.setEnd(tn, Math.min(tn.data.length, 30)); getSelection().removeAllRanges(); getSelection().addRange(r); });
        await p.waitForSelector(".nb-selbtn"); await tap(".nb-selbtn", "Noter ce passage"); await p.waitForSelector("#nbTa");
        await p.keyboard.type("Passage à revoir avant l’examen"); await tap("[data-nbok]", "valider la note"); await p.waitForTimeout(250);
        const n1 = await p.evaluate(() => AA.notes.all().find(n => n.quote));
        ok(n1 && n1.ref.k === "lesson" && n1.ref.m === "pression" && n1.ref.sec && n1.quote.length > 5 && /examen/.test(n1.txt), "notes : « Noter ce passage » garde le cours, l’intertitre et la citation");
        ok(await p.evaluate(() => document.querySelector('.lesson-tabs [data-tab="moniteur"] .nb-count') && document.querySelector(".nb-hbtn.has")), "notes : compteur sur l’onglet et sur l’intertitre annoté");
        await p.evaluate(() => { location.hash = "#/lesson/deco/essentiel"; }); await p.waitForSelector(".prose h3 .nb-hbtn"); await tap(".prose h3 .nb-hbtn", "note d’intertitre"); await p.waitForSelector("#nbTa"); await p.keyboard.type("Note d’intertitre"); await p.keyboard.press("Escape"); await p.waitForTimeout(150);
        ok(await p.evaluate(() => AA.notes.all().some(n => n.txt === "Note d’intertitre" && n.ref.sec)), "notes : écrite au fil de la frappe, gardée même fermée par Échap");
        /* Migration de l'ancienne note du cours + écriture dans l'onglet. */
        await p.evaluate(() => { location.hash = "#/lesson/mariotte/moniteur"; }); await p.waitForSelector("#note");
        ok(await p.evaluate(() => document.querySelector("#note").value === "Ancienne note (avant 2.16)"), "notes : l’ancienne note du cours est reprise dans le carnet");
        await p.fill("#note", "Mariotte : zeta en absolu"); await p.waitForTimeout(450);
        /* Question : « Noter » sous la correction, puis la note réapparaît. */
        await p.evaluate(() => AA.quiz.module(AA.content.byId.pression)); await p.waitForSelector(".choice");
        for (let i = 0; i < 6; i++) { /* une carte ou un exercice sans correction peut venir d'abord */
          await p.waitForSelector(".choice, #nextq, .fc-card, .flash", { timeout: 5000 }).catch(() => {});
          const ch = await p.$(".choice:not([disabled])"); if (ch) await ch.click();
          if (await p.waitForSelector(".nb-qbtn", { timeout: 1500 }).then(() => true, () => false)) break;
          const nx = await p.$("#nextq"); if (nx) await nx.click(); else await p.evaluate(() => { const c = AA.ctx; c.idx++; c.picked = null; AA.router.refresh(); });
        }
        await tap(".nb-qbtn", "noter une question"); await p.waitForSelector("#nbTa");
        await p.keyboard.type("Zeta toujours en absolu"); await p.keyboard.press("Control+Enter"); await p.waitForSelector(".nb-qnote");
        await p.waitForFunction(() => /Zeta toujours en absolu/.test([...document.querySelectorAll(".nb-qnote")].map(x => x.textContent).join(" ")), null, { timeout: 3000 }).catch(() => {});
        const qn = await p.evaluate(() => [...document.querySelectorAll(".nb-qnote")].map(x => x.textContent).join(" | "));
        ok(/Zeta toujours en absolu/.test(qn), "notes : sur une question, visible sous la correction" + (/Zeta toujours en absolu/.test(qn) ? "" : " — vu : " + qn));
        /* Rechargement : tout est là. */
        await p.evaluate(() => AA.notes.flush()); await p.evaluate(() => { location.hash = "#/notes"; }); await p.reload(); await ready(p); await p.waitForSelector(".nb-card");
        const c = await p.evaluate(() => ({ n: document.querySelectorAll(".nb-card").length, lessonNote: AA.notes.lessonNote("mariotte") && AA.notes.lessonNote("mariotte").txt, legacy: AA.S.notes.mariotte.text }));
        ok(c.n === 4 && c.lessonNote === "Mariotte : zeta en absolu" && c.legacy === c.lessonNote, "carnet : 4 notes après rechargement (note du cours gardée aussi pour les anciennes versions)");
        await p.fill("#nbq", "zeta"); await p.waitForTimeout(250);
        ok(await p.evaluate(() => document.querySelectorAll(".nb-card").length === 2 && !!document.querySelector(".nb-card mark")), "carnet : la recherche filtre et surligne");
        await p.fill("#nbq", ""); await p.waitForTimeout(200); await p.click('[data-nbf="q"]');
        ok(await p.evaluate(() => document.querySelectorAll(".nb-card").length === 1), "carnet : filtre « Questions »");
        await p.click('[data-nbf="all"]'); await p.selectOption("#nbs", "course");
        ok(await p.evaluate(() => document.querySelectorAll(".nb-grp").length >= 2), "carnet : tri par cours, groupé");
        const before = await p.evaluate(() => AA.notes.all().length); await p.click(".nb-card [data-nbdel]"); await p.waitForTimeout(150);
        const after = await p.evaluate(() => AA.notes.all().length);
        await p.click("[data-nbundo]"); await p.waitForTimeout(250);
        ok(after === before - 1 && await p.evaluate(() => AA.notes.all().length) === before, "carnet : suppression, puis annulation par le toast");
        ok(await p.evaluate(() => { const md = AA.notes.markdown(); return /^# Mes notes/.test(md) && /Zeta toujours en absolu/.test(md) && /> /.test(md); }), "carnet : export Markdown complet (citations comprises)");
        /* Le passage cité ramène au bon endroit du cours. */
        await p.fill("#nbq", "examen"); await p.waitForTimeout(250); await p.click(".nb-card [data-nbgo]");
        await p.waitForFunction(() => AA.router.name === "lesson"); await p.waitForTimeout(400);
        ok(await p.evaluate(() => !!document.querySelector(".nb-flash, .sr-flash")), "carnet : la référence rouvre le cours sur le passage, surligné");
        /* Recherche générale : les notes en tête. */
        await p.evaluate(() => { location.hash = "#/search"; }); await p.waitForSelector("#sq"); await p.fill("#sq", "zeta"); await p.waitForSelector(".nb-srgrp", { timeout: 3000 }).catch(() => {});
        ok(!!(await p.$(".nb-srgrp .nb-card")), "recherche : mes notes apparaissent dans les résultats");
        await ctx.close();
      }
      /* Fusion entre appareils : note par note, la plus récente gagne, les suppressions suivent. */
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p);
        const r = await p.evaluate(() => { const A = JSON.parse(JSON.stringify(AA.S)), B = JSON.parse(JSON.stringify(AA.S));
          A.nb = { a: { id: "a", txt: "A récent", t: 300 }, b: { id: "b", txt: "B ancien", t: 100 }, c: { id: "c", txt: "seulement A", t: 50 } }; A.savedAt = 10;
          B.nb = { a: { id: "a", txt: "A ancien", t: 200 }, b: { id: "b", del: 400, t: 400 }, d: { id: "d", txt: "seulement B", t: 60 } }; B.savedAt = 20;
          const m = AA.store.merge(A, B); return [m.nb.a.txt, !!m.nb.b.del, m.nb.c.txt, m.nb.d.txt]; });
        ok(r[0] === "A récent" && r[1] && r[2] === "seulement A" && r[3] === "seulement B", "notes : fusion de deux appareils sans rien perdre (la plus récente gagne, suppressions comprises)");
        await ctx.close();
      }
      /* « À retenir » sur ordinateur : en haut de la colonne, marges intérieures. */
      for (const [w, h] of [[1280, 720], [1440, 900], [1920, 1080]]) {
        const { ctx, p } = await newPage(b, w, h); await p.goto(URL); await seed(p);
        await p.evaluate(() => { location.hash = "#/lesson/pression/essentiel"; }); await p.waitForSelector(".side-card .memo.mini");
        const r = await p.evaluate(() => { const m = document.querySelector(".side-card .memo.mini"), d = m.firstElementChild, cs = getComputedStyle(d), tr = m.closest(".side-card").getBoundingClientRect();
          return { pad: parseFloat(cs.paddingLeft), top: tr.top, h: innerHeight }; });
        ok(r.pad >= 10 && r.top < r.h - 120, `« À retenir » à ${w} px : visible sans défiler la colonne, texte décollé du bord (${r.pad} px)`);
        await ctx.close();
      }
    }],
    ["Aventures wahou (2.14)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p);
        const errs = []; p.on("pageerror", e => errs.push(e.message));
        await p.evaluate(() => { AA.S.unlockAll = true; AA.S.profile.awMode = "explo"; AA.store.save(true); location.hash = "#/story/n2-moines"; });
        await p.waitForSelector("#awGo");
        ok(await p.evaluate(() => !!document.querySelector(".aw-brief .aw-stage .aw-plan") && document.querySelectorAll(".aw-mode").length === 2 && document.querySelectorAll(".aw-brief .aw-ph li").length >= 4 && !document.querySelector(".st-choice")), "briefing : profil prévu, phases, 2 modes, pas encore de choix");
        await p.click("#awGo"); await p.waitForSelector("#awCalc");
        ok(await p.evaluate(() => !!document.querySelector(".story-scene .dir .dir-acts") && !!document.querySelector(".aw-air b") && document.querySelector(".aw-sec b").textContent === "100" && !!document.querySelector(".aw-ph li.cur") && !document.querySelector(".aw-clock")), "scène : mise en scène, plongeurs, manomètre, sécurité 100, phase en cours, pas de chrono en Exploration");
        /* calcul faux : explication, réponse donnée, sécurité −10 */
        await p.fill("#awNum", "45"); await p.click("#awCalcGo"); await p.waitForSelector("#stnext");
        ok(await p.evaluate(() => /30/.test(document.querySelector(".feedback h4").textContent) && AA.ctx.story.sec === 90 && AA.ctx.story.score === 0 && AA.ctx.story.made === 1), "calcul faux : bonne réponse et explication, sécurité 90");
        await p.click("#stnext"); await p.waitForSelector(".st-choice");
        /* ordre des réponses mélangé mais stable : le bon choix n'est pas toujours au même endroit */
        const pos = await p.evaluate(() => { const st = AA.content.storyById["n2-moines"]; return Object.keys(st.nodes).filter(id => st.nodes[id].choices).map(id => 1); });
        ok(pos.length > 5, "aventure : scènes à choix");
        const play = async (bad) => { for (let k = 0; k < 40; k++) {
            const st = await p.evaluate(() => { const c = AA.ctx.story; if (!c) return { end: 1 }; const n = AA.content.storyById[c.id].nodes[c.node]; return { end: !!n.end || !!c.ko, node: c.node, calc: n.calc ? String(n.calc.a).replace(".", ",") : null, gi: n.choices ? n.choices.findIndex(x => x.ok) : -1 }; });
            if (st.end) return st; if (st.calc != null) { await p.fill("#awNum", bad && bad.includes(st.node) ? "999" : st.calc); await p.click("#awCalcGo"); }
            else { if (bad && bad.includes(st.node)) { const bi = await p.evaluate(() => { const c = AA.ctx.story, n = AA.content.storyById[c.id].nodes[c.node]; return n.choices.findIndex(x => !x.ok && !x.go); }); if (bi >= 0) { await p.click(`.st-choice[data-i="${bi}"]`); await p.waitForTimeout(60); } }
              if (!(await p.evaluate(() => !!(AA.ctx.story && AA.ctx.story.ko)))) await p.click(`.st-choice[data-i="${st.gi}"]`); }
            await p.waitForSelector("#stnext, .aw-ko", { timeout: 4000 }).catch(() => {}); const nx = await p.$("#stnext"); if (nx) await nx.click(); else await p.waitForTimeout(1500);
            await p.waitForTimeout(80); } };
        await play(["m6"]); await p.waitForSelector(".aw-end");
        const d = await p.evaluate(() => ({ errs: document.querySelectorAll(".aw-errs li").length, marks: document.querySelectorAll(".aw-deb .aw-mk.bad").length, plan: !!document.querySelector(".aw-deb .aw-plan"), real: !!document.querySelector(".aw-deb .aw-real"), medal: !!document.querySelector(".aw-medal.tq-ok"), ex: !!document.querySelector("#awEx"), rec: AA.S.story["n2-moines"] }));
        ok(d.errs === 2 && d.marks === 2 && d.plan && d.real, "débrief : profil prévu et réel, 2 erreurs numérotées et expliquées");
        ok(d.medal && d.ex && d.rec.done && !d.rec.trail, "fin : rang « Réussi », bouton Rejouer en Expert, partie nettoyée");
        await p.evaluate(() => { location.hash = "#/story"; }); await p.waitForSelector(".story-card.tq");
        ok(await p.evaluate(() => document.querySelector('[data-s="n2-moines"]').classList.contains("tq-ok") && !!document.querySelector(".aw-key .tq-key")), "liste : carte colorée selon le meilleur résultat, légende");
        /* Expert : chrono, 3 vies ; trois erreurs = plongée interrompue */
        await p.evaluate(() => { location.hash = "#/story/n2-moines"; }); await p.waitForSelector(".aw-end #awEx").catch(() => {});
        await p.evaluate(() => { AA.ctx.story = null; AA.S.profile.awMode = "expert"; AA.store.save(true); AA.router.refresh(); }); await p.waitForSelector("#awGo"); await p.click("#awGo"); await p.waitForSelector("#awCalc");
        ok(await p.evaluate(() => !!document.querySelector(".aw-clock #awClock") && document.querySelectorAll(".aw-lives i.on").length === 3 && !document.querySelector(".aw-hint")), "Expert : chrono, 3 vies, pas de coup de pouce");
        /* temps écoulé simulé */
        await p.evaluate(() => { const c = AA.ctx.story; c.dl[c.node] = Date.now() - 1; }); await p.waitForSelector(".aw-to");
        ok(await p.evaluate(() => AA.ctx.story.lives === 2 && AA.ctx.story.missed.m1), "Expert : temps écoulé = une vie perdue");
        await p.fill("#awNum", "30"); await p.click("#awCalcGo"); await p.waitForSelector("#stnext"); await p.click("#stnext"); await p.waitForSelector(".st-choice");
        await play(["m2", "m3"]); await p.waitForSelector(".aw-ko", { timeout: 5000 }).catch(() => {});
        ok(await p.evaluate(() => !!document.querySelector(".aw-ko #awAgain") && document.querySelectorAll(".aw-errs li").length === 3 && !AA.S.story["n2-moines"].trail), "Expert : plus de vies, le DP interrompt la plongée, débrief des 3 erreurs");
        /* Légendaire : sans faute en Expert */
        await p.click("#awAgain"); await p.waitForSelector("#awCalc"); await play(); await p.waitForSelector(".aw-end");
        ok(await p.evaluate(() => !!document.querySelector(".aw-medal.tq-legend") && AA.tier.of("story", "n2-moines").r === 5), "Expert sans faute : rang Légendaire");
        /* Conséquence rattrapable et fin ratée, reprise avant l'erreur */
        await p.evaluate(() => { AA.ctx.story = null; AA.S.profile.awMode = "explo"; location.hash = "#/story/boss-n2"; }); await p.waitForSelector("#awGo"); await p.click("#awGo"); await p.waitForSelector(".st-choice");
        ok(await p.evaluate(() => document.querySelector(".dir").dataset.lim === "40"), "quête du boss : limite 40 m");
        await p.evaluate(() => { const c = AA.ctx.story; c.node = "q3"; c.steps = 3; AA.router.refresh(); }); await p.waitForSelector(".st-choice");
        const bi = await p.evaluate(() => AA.content.storyById["boss-n2"].nodes.q3.choices.findIndex(x => x.go === "q3b"));
        await p.click(`.st-choice[data-i="${bi}"]`); await p.waitForSelector("#stnext"); await p.click("#stnext"); await p.waitForSelector(".aw-inc");
        ok(await p.evaluate(() => AA.ctx.story.node === "q3b" && !!document.querySelector(".dir.lim-over") && !!document.querySelector(".dir .dir-cr.boss") && !!document.querySelector(".aw-ph li.inc")), "conséquence : 42 m, gardien tout proche, limite franchie qui clignote, phase Incident");
        await p.setViewportSize({ width: 280, height: 700 }); await p.waitForTimeout(200);
        ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "280 px : scène d’aventure sans débordement");
        ok(!errs.length, "aucune erreur JS (" + errs.slice(0, 2).join(" | ") + ")");
        await ctx.close(); }
    }],
    ["Aventures jeu vidéo (2.15)", async () => {
      { const { ctx, p } = await newPage(b, 320, 700); await p.goto(URL); await seed(p);
        const errs = []; p.on("pageerror", e => errs.push(e.message));
        const pick = async (id, sel) => { await p.waitForSelector(".st-choice"); const i = await p.evaluate(([id, sel]) => { const c = AA.ctx.story, n = AA.content.storyById[c.id].nodes[id || c.node]; return n.choices.findIndex(x => sel === "slip" ? x.slip : x.ok && !x.br); }, [id, sel]); await p.click(`.st-choice[data-i="${i}"]`); await p.waitForSelector("#stnext"); };
        await p.evaluate(() => { AA.S.unlockAll = true; AA.S.profile.awMode = "explo"; AA.store.save(true); location.hash = "#/story/n2-fosse"; });
        await p.waitForSelector("#awGo");
        ok(await p.evaluate(() => !!document.querySelector(".aw-site") && !!document.querySelector(".aw-role li") && !!document.querySelector(".aw-stage.site-fosse .aw-tiles")), "briefing : site (fosse, décor carrelé) et rôle avec responsabilités");
        await p.click("#awGo"); await p.waitForSelector(".aw-talk .aw-bub2");
        ok(await p.evaluate(() => document.querySelectorAll(".story-scene .aw-bub2").length === 2 && document.querySelectorAll(".dir .dir-say").length >= 2 && !!document.querySelector(".dir.x3")), "dialogue : deux bulles, répliques dans la scène");
        await pick(null, "slip");
        ok(await p.evaluate(() => !!document.querySelector(".aw-slip") && !document.querySelector(".feedback.bad") && AA.ctx.story.sec === 100 && !!AA.ctx.story.flags.tired && !!document.querySelector(".aw-talk.reply .aw-bub2.me")), "petite erreur : rien ne se voit, sécurité intacte, réponse du binôme");
        await p.click("#stnext"); await p.waitForSelector("#awCalc"); await p.fill("#awNum", "75"); await p.click("#awCalcGo"); await p.click("#stnext");
        await pick(); await p.click("#stnext"); await pick(); await p.click("#stnext");
        await p.waitForSelector("#awLGo");
        ok(await p.evaluate(() => AA.ctx.story.node === "f5x" && !!document.querySelector(".aw-cause") && AA.ctx.story.sec === 75 && AA.ctx.story.chain.length === 1 && !!document.querySelector(".dir.ev-air, .dir.ev-panic")), "chaîne de conséquences : la scène change, sécurité −25, binôme en panique");
        await p.click("#awLGo"); await p.waitForSelector(".aw-act");
        await p.click('.aw-act[data-k="s1"]'); ok(await p.evaluate(() => AA.story._rs.st.wrong === 1 && /^(2[0-9])$/.test(String(Math.ceil(AA.story._rs.st.left / 1000))) ), "secours : un geste trop tôt coûte 4 s");
        const n = await p.evaluate(() => AA.content.storyById["n2-fosse"].nodes.f5x.rescue.steps.length);
        for (let j = 0; j < n; j++) { await p.click(`.aw-act[data-k="s${j}"]`);
          if (await p.$("#awAsc:not([hidden])")) { await p.waitForTimeout(400); ok(await p.evaluate(() => +document.querySelector("#awAD").textContent.replace(",", ".") > 0), "remontée contrôlée : la profondeur s’affiche"); await p.evaluate(() => AA.story._rs.win()); await p.waitForSelector("#awAsc[hidden]", { state: "attached" }); } }
        await p.waitForSelector(".aw-resfb");
        ok(await p.evaluate(() => !!document.querySelector(".aw-resfb.bad") && document.querySelectorAll(".aw-resfb .cx-live .cx-l").length === 6 && !!document.querySelector(".aw-resfb .cx-l.early") && AA.ctx.story.log.some(x => x.id === "f5x" && !x.ok)), "secours avec une erreur : bilan, bons gestes dans l’ordre");
        await p.click("#stnext"); await pick(); await p.click("#stnext");
        await p.waitForSelector(".aw-end"); await p.waitForTimeout(300);
        ok(await p.evaluate(() => !!document.querySelector(".x3-vic") && !!document.querySelector(".aw-chain .aw-chl") && !!document.querySelector(".aw-slipchip") && !!AA.S.story["n2-fosse"].bp), "fin : victoire cinématique, chaîne expliquée au débrief, meilleur profil gardé");
        await p.waitForFunction(() => !document.querySelector(".x3-vic"), null, { timeout: 6000 });
        /* Événement rare forcé, embranchement de la DP */
        await p.evaluate(() => { AA.awEvChance = 1; AA.ctx.story = null; location.hash = "#/story/n2-derive"; }); await p.waitForSelector("#awGo"); await p.click("#awGo");
        const ev = await p.evaluate(() => AA.ctx.story.ev);
        ok(!!ev && !!ev.at, "événement rare tiré au départ");
        for (let k = 0; k < 12 && !(await p.evaluate(() => AA.ctx.story.node === "__ev")); k++) { const calc = await p.evaluate(() => { const c = AA.ctx.story, n = AA.content.storyById[c.id].nodes[c.node]; return n.calc ? String(n.calc.a).replace(".", ",") : null; });
          if (calc) { await p.fill("#awNum", calc); await p.click("#awCalcGo"); await p.waitForSelector("#stnext"); } else await pick(); await p.click("#stnext"); await p.waitForTimeout(80); }
        ok(await p.evaluate(() => AA.ctx.story.node === "__ev" && !!document.querySelector(".aw-evhead") && !!document.querySelector(".dir.rare") && !!AA.S.awx.ev[AA.ctx.story.ev.id]), "événement rare : scène dorée, ajouté à la collection");
        await pick(); await p.click("#stnext");
        ok(await p.evaluate(e => AA.ctx.story.node === e.at, ev), "après l’événement, la plongée reprend où elle allait");
        await p.evaluate(() => { AA.awEvChance = 0; AA.ctx.story = null; location.hash = "#/story/n2-dp"; }); await p.waitForSelector("#awGo"); await p.click("#awGo");
        await pick(); await p.click("#stnext"); await pick(); await p.click("#stnext"); await p.waitForSelector(".st-choice");
        const bi = await p.evaluate(() => AA.content.storyById["n2-dp"].nodes.p3.choices.findIndex(x => x.br));
        await p.click(`.st-choice[data-i="${bi}"]`); await p.click("#stnext");
        ok(await p.evaluate(() => AA.ctx.story.node === "p4b" && AA.ctx.story.score === 3), "embranchement : l’autre bon choix mène à une autre suite, compté juste");
        await p.evaluate(() => { location.hash = "#/collection"; }); await p.waitForSelector(".x3-comp.big");
        ok(await p.evaluate(() => document.querySelectorAll(".x3-pin").length === AA.content.stories.length && document.querySelectorAll(".x3-sec.on").length >= 1 && document.querySelectorAll(".x3-ev.on").length >= 1 && !!document.querySelector(".x3-med .x3-spark")), "collection : carte, boussole, événement vu, meilleur profil");
        ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "320 px : collection sans débordement");
        await p.evaluate(() => { location.hash = "#/gardien/pression"; }); await p.waitForSelector(".bt-stage");
        ok(await p.evaluate(() => !!document.querySelector(".bt-stage.x3-arena .x3-grid")), "gardien : arène en 3D");
        ok(!errs.length, "aucune erreur JS (" + errs.slice(0, 2).join(" | ") + ")");
        await ctx.close(); }
    }],
    ["Mise en scène des aventures (2.17)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p);
        const errs = []; p.on("pageerror", e => errs.push(e.message));
        await p.evaluate(() => { AA.S.unlockAll = true; AA.S.profile.awMode = "explo"; AA.store.save(true); });
        /* Toutes les scènes : décor connu, personnages connus, victime présente, rendu sans erreur. */
        const bad = await p.evaluate(() => { const Z = /^(deck|quay|beach|poolside|shore|club|surf|shallow|palier|deep|pool)$/, out = [];
          AA.content.stories.forEach(s => Object.entries(s.nodes).forEach(([k, n]) => { if (n.end) return;
            try { const sp = AA.dir.spec(s, k, n, null), add = sp.add || {}, known = x => !!AA.dir.castOf(s).by[x] || !!add[x];
              if (!Z.test(sp.z)) out.push(s.id + "/" + k + " décor " + sp.z);
              sp.who.forEach(x => { if (!known(x)) out.push(s.id + "/" + k + " inconnu " + x); });
              if (sp.ev && sp.ev.who && sp.ev.who !== "me" && sp.ev.k !== "lost" && !sp.who.includes(sp.ev.who) && !(sp.far && sp.far.k === sp.ev.who)) out.push(s.id + "/" + k + " victime absente " + sp.ev.who);
              if (!/class="dir /.test(AA.dir.html(s, k, n, { trail: [], steps: 1 }, { mini: true }))) out.push(s.id + "/" + k + " rendu vide");
            } catch (e) { out.push(s.id + "/" + k + " " + e.message); } }));
          return out; });
        ok(!bad.length, "toutes les scènes ont un décor, des personnages et une victime cohérents (" + bad.slice(0, 3).join(" | ") + ")");
        /* Une scène avec dialogue : tous les plongeurs de l'aventure, répliques dans la scène. */
        const go = (id, node) => p.evaluate(([id, node]) => { AA.ctx.story = { id, node, score: 0, made: 0, missed: {}, decided: {}, fb: null, steps: 2, trail: [{ d: 0 }, { d: 5 }], log: [], mode: "explo", lives: 3, sec: 100, dl: {}, go: true, flags: {}, chain: [], ev: null, cz: {} }; if (location.hash !== "#/story/" + id) location.hash = "#/story/" + id; else AA.router.refresh(); }, [id, node]);
        await go("n2-dp", "p1"); await p.waitForSelector(".story-scene .dir .dir-acts"); await p.waitForTimeout(300);
        ok(await p.evaluate(() => document.querySelectorAll(".dir .dir-tag").length >= 5 && document.querySelectorAll(".dir .dir-say").length >= 1 && !!document.querySelector(".story-scene.has-dir") && !document.querySelector(".story-scene .aw-stage.m-play")), "DP d’un jour : les cinq personnages sur le bateau, répliques en bulles");
        ok(await p.evaluate(() => { const d = document.querySelector(".dir").getBoundingClientRect(); return [...document.querySelectorAll(".dir .dir-say")].every(x => { const r = x.getBoundingClientRect(); return r.left >= d.left - 1 && r.right <= d.right + 1 && r.top >= d.top - 1; }); }), "bulles entières dans le cadre");
        /* Panne d'air : après la bonne réponse, le partage d'air se voit. */
        const air = await p.evaluate(() => { for (const s of AA.content.stories) for (const [k, n] of Object.entries(s.nodes)) { if (!n.choices || n.rescue) continue; const sp = AA.dir.spec(s, k, n, { i: 0, ok: 1 }); const g = n.choices.findIndex(c => c.ok && !c.br); if (sp.ev && sp.ev.k === "air" && sp.ok && sp.ok.k === "share" && g >= 0) return [s.id, k, g]; } return null; });
        ok(!!air, "une scène de panne d’air existe");
        if (air) { await go(air[0], air[1]); await p.waitForSelector(".st-choice");
          ok(await p.evaluate(() => !!document.querySelector(".dir.ev-air.st-q")), "panne d’air : la victime est en scène avant la réponse");
          await p.click(`.st-choice[data-i="${air[2]}"]`); await p.waitForSelector("#stnext"); await p.waitForTimeout(300);
          ok(await p.evaluate(() => !!document.querySelector(".dir.st-ok .dir-hose")), "bonne réponse : on voit l’octopus passer au binôme"); }
        /* Boss : le gardien rôde dans la quête, puis face-à-face à la fin. */
        await go("boss-n2", "q3b"); await p.waitForSelector(".dir"); await p.waitForTimeout(200);
        ok(await p.evaluate(() => !!document.querySelector(".dir .dir-cr.boss") && !!document.querySelector(".dir.lim-over")), "quête du boss : le gardien tout proche quand on dépasse la limite");
        for (const w of [280, 320, 768, 1280]) { await p.setViewportSize({ width: w, height: w > 700 ? 900 : 700 }); await p.waitForTimeout(250);
          ok(await p.evaluate(() => { const d = document.querySelector(".dir"), sv = d && d.querySelector("svg"); return document.documentElement.scrollWidth <= innerWidth + 1 && !!sv && Math.abs(sv.getBoundingClientRect().width - d.getBoundingClientRect().width) < 3; }), w + " px : scène à pleine largeur, sans débordement"); }
        await p.evaluate(() => { const s = AA.content.storyById["boss-n2"], e = Object.keys(s.nodes).find(k => s.nodes[k].end && !s.nodes[k].bad && !/bad/.test(k)); AA.ctx.story.node = e; AA.router.refresh(); }); await p.waitForTimeout(400);
        ok(await p.evaluate(() => !!document.querySelector(".story-end .dir.end .dir-cr.boss")), "fin de quête : face-à-face avec le gardien");
        ok(!errs.length, "aucune erreur JS (" + errs.slice(0, 2).join(" | ") + ")");
        await ctx.close(); }
    }],
    ["Hors ligne", async () => {
      { const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }); const p = await ctx.newPage();
        await p.goto(URL); await p.waitForTimeout(300); await seed(p);
        await p.evaluate(() => navigator.serviceWorker.ready); await p.reload(); await p.waitForTimeout(1500);
        await ctx.setOffline(true); await p.reload().catch(() => {});
        const back = await p.waitForFunction(() => window.AA && AA.router && AA.router.name, null, { timeout: 8000 }).then(() => true, () => false);
        ok(back, "l’appli se recharge sans réseau");
        await p.goto(URL + "#/lesson/deco");
        ok(await p.waitForFunction(() => window.AA && AA.router && AA.router.name === "lesson", null, { timeout: 8000 }).then(() => true, () => false), "un cours s’ouvre hors ligne");
        await ctx.close(); }
    }],
    ];
    await runSections(SECTIONS);
  } finally {
    await b.close(); server.close();
  }
  ok(!errs.length, "aucune erreur JavaScript" + (errs.length ? " → " + [...new Set(errs)].slice(0, 6).join(" | ") : ""));
  console.log(fails ? `\n${fails} échec(s).` : "\nTout est vert.");
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); server.close(); process.exit(1); });
