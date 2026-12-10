#!/usr/bin/env node
/* Retour du téléphone (2.71.0) : Retour QUITTE une série (jamais « question précédente »),
   revient à l'écran d'origine, puis suit l'historique sans retomber dans la série.
   node tests/retour-telephone.test.js */
"use strict";
const { server, PORT, URL, chromium, seed, ready } = require("./e2e/lib.js");
let fails = 0; const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { fails++; console.error("  ✗ " + m); } };
(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch();
  try {
    for (const [name, w, h] of [["mobile-390", 390, 844], ["pc", 1280, 800]]) {
      for (const mode of ["module", "five"]) {
        const ctx = await b.newContext({ viewport: { width: w, height: h }, locale: "fr-FR" }); await ctx.addInitScript(() => { window.AA_PLAIN = 1; });
        const p = await ctx.newPage(); await p.goto(URL); await seed(p); await p.reload(); await ready(p);
        const mid = await p.evaluate(() => AA.content.modules.find(m => m.world === "n2").id);
        const nav = async x => { await p.evaluate(x => { location.hash = x; }, x); await p.waitForFunction(x => location.hash === x, x); await p.waitForTimeout(250); };
        const at = () => p.evaluate(() => location.hash), sheet = () => p.evaluate(() => !!document.querySelector(".sheet-wrap.sg"));
        const back = async () => { await p.goBack(); await p.waitForTimeout(500); };
        await nav("#/parcours"); await nav("#/lesson/" + mid);
        await p.evaluate(([m, mode]) => AA.quiz.start(mode, AA.content.byId[m].quiz.slice(0, 5), { title: "T", module: m, world: "n2" }), [mid, mode]);
        await p.waitForFunction(() => location.hash === "#/quiz");
        for (let k = 0; k < 2; k++) { await p.click(".choice:not([disabled])"); await p.click("#nextq"); await p.waitForTimeout(250); }
        const idx = await p.evaluate(() => AA.ctx.idx);
        await back();
        const tag = name + " · " + mode;
        if (mode === "module") {
          ok(await at() === "#/lesson/" + mid && !(await sheet()), tag + " : Retour quitte le quiz (pas de question précédente) et revient au cours");
          ok(idx === 2, tag + " : le quiz était à la question 3");
        } else {
          ok(await at() === "#/quiz" && await sheet(), tag + " : série perdue → demande de confirmation");
          await p.click("[data-sg=stay]"); ok(await at() === "#/quiz", tag + " : « Continuer » reste dans la série");
          await back(); await p.click("[data-sg=quit]"); await p.waitForTimeout(400);
          ok(await at() === "#/lesson/" + mid, tag + " : « Quitter » revient au cours");
        }
        await back(); ok(await at() === "#/parcours", tag + " : Retour suivant → écran d'avant (pas la série)");
        await back(); ok(await at() === "#/home", tag + " : puis l'accueil");
        await ctx.close();
      }
    }
  } finally { await b.close(); server.close(); }
  process.exitCode = fails ? 1 : 0; console.log(fails ? "\n" + fails + " échec(s)" : "\nTout est vert.");
})();
