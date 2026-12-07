#!/usr/bin/env node
/* Abysse Academy · créatures légendaires (2.70)
   - rareté : jamais sur écran de quiz, jamais si délai/plafond/min jours non respectés, jamais la même deux fois ;
   - forcer via AA.legend.force : la créature apparaît, laisse passer les touchers hors de la créature ;
   - toucher : trophée + espèce dans l'aquarium + sauvegarde ; deuxième fois : pas de doublon ;
   - mouvement réduit : créature immobile ; fusion Drive : un trophée n'est jamais perdu.
   node tests/legendaires.test.js */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8798;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/json", ".png": "image/png", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".woff2": "font/woff2" };
const server = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split("?")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader("content-type", TYPES[path.extname(f)] || "application/octet-stream"); r.end(fs.readFileSync(f)); });
let ko = 0; const ok = (c, m) => { if (!c) { ko++; console.log("  ✗ " + m); } else console.log("  ✓ " + m); };
(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch();
  try {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }), p = await ctx.newPage(), errs = [];
    p.on("pageerror", e => errs.push(e.message));
    await p.goto(`http://localhost:${PORT}/`); await p.waitForFunction(() => window.AA && AA.router && AA.router.name);
    await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "T"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; S.days = ["2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04"]; AA.store.save(); });
    await p.reload(); await p.waitForFunction(() => document.documentElement.classList.contains("ready") && AA.legend);
    console.log("• rareté");
    const r = await p.evaluate(() => {
      const out = {}; AA.LEGEND_CFG.chance = 1; location.hash = "#/home";
      return new Promise(res => setTimeout(() => {
        AA.legend.roll(); out.spawned = AA.legend.active(); const first = AA.legend.state().log.last; AA.legend.clear();
        AA.legend.roll(); out.gap = !AA.legend.active(); /* délai minimum */
        AA.S.legendLog.t = 0; AA.S.legendLog.n = 1; AA.legend.roll(); out.cap = !AA.legend.active(); /* plafond du jour */
        AA.S.legendLog.n = 0; AA.S.days = ["2026-12-01"]; AA.legend.roll(); out.young = !AA.legend.active(); /* pas avant 3 jours */
        AA.S.days = ["a", "b", "c"]; AA.quiz.start("place", AA.content.byId.pression.quiz.slice(0, 5), { world: "n2", title: "t" }); setTimeout(() => { AA.legend.roll(); out.quiz = !AA.legend.active() && AA.router.name === "quiz"; out.first = first; res(out); }, 500);
      }, 600));
    });
    ok(r.spawned, "apparaît sur l'accueil quand tout est réuni"); ok(r.gap, "pas deux apparitions sous le délai minimum"); ok(r.cap, "plafond par jour"); ok(r.young, "pas avant quelques jours d'usage"); ok(r.quiz, "jamais pendant un quiz");
    console.log("• toucher");
    await p.evaluate(() => { AA.S.legend = {}; AA.S.aqua = {}; AA.S.badges = {}; location.hash = "#/home"; });
    await p.waitForTimeout(400);
    await p.evaluate(() => AA.legend.force("kraken")); await p.waitForSelector("#lgfx .lg-svg");
    const pe = await p.evaluate(() => ({ box: getComputedStyle(document.querySelector("#lgfx")).pointerEvents, svg: getComputedStyle(document.querySelector("#lgfx .lg-svg")).pointerEvents, shape: getComputedStyle(document.querySelector("#lgfx .lg-svg path")).pointerEvents }));
    ok(pe.box === "none" && pe.svg === "none" && pe.shape !== "none", "le fond laisse passer les touchers, seule la créature les reçoit");
    await p.evaluate(() => document.querySelector("#lgfx .lg-btn").click());
    await p.waitForSelector(".lg-sheet");
    const g = await p.evaluate(() => ({ legend: AA.S.legend.kraken, aqua: !!AA.S.aqua.kraken, badge: !!AA.S.badges["lg-kraken"] }));
    ok(g.legend && g.legend.n === 1 && g.aqua && g.badge, "trophée + espèce dans l'aquarium + compteur sauvegardé");
    await p.evaluate(() => { document.querySelector(".sheet-wrap [data-no]").click(); });
    await p.waitForFunction(() => !document.querySelector("#lgfx"), null, { timeout: 4000 });
    ok(true, "la créature repart après le toucher");
    await p.evaluate(() => { AA.legend.force("kraken"); }); await p.waitForSelector("#lgfx .lg-btn", { state: "attached" });
    await p.evaluate(() => document.querySelector("#lgfx .lg-btn").click()); await p.waitForTimeout(300);
    ok(await p.evaluate(() => Object.keys(AA.S.aqua).filter(k => k === "kraken").length === 1 && AA.S.legend.kraken.n === 2), "deuxième rencontre : pas de doublon");
    console.log("• fusion et mouvement réduit");
    const m = await p.evaluate(() => { const a = AA.S, bb = JSON.parse(JSON.stringify(AA.store.FRESH())); bb.legend = { "requin-blanc": { d: "2026-12-02", n: 1 } }; bb.aqua = { "requin-blanc": "2026-12-02" }; const x = AA.store.merge(a, bb); return Object.keys(x.legend).sort().join(); });
    ok(m === "kraken,requin-blanc", "fusion : les deux trophées sont gardés (" + m + ")");
    await p.evaluate(() => { AA.legend.clear(); AA.S.profile.motion = false; AA.legend.force("baleine"); }); await p.waitForSelector("#lgfx .lg-mover");
    ok(await p.evaluate(() => { const e = document.querySelector("#lgfx .lg-mover"); return e.getAnimations().length === 0 && +getComputedStyle(e).opacity > 0; }), "mouvement réduit : créature immobile et visible");
    ok(errs.length === 0, "aucune erreur JavaScript " + errs.slice(0, 2));
  } finally { await b.close(); server.close(); }
  console.log(ko ? `\n${ko} échec(s)` : "\nlegendaires OK"); process.exit(ko ? 1 : 0);
})();
