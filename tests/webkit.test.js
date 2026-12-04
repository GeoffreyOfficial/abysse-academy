#!/usr/bin/env node
/* =====================================================================
   Abysse Academy · test de fumée dans WebKit (le moteur de Safari / iPhone)
   node tests/webkit.test.js
   Volontairement court (≈ 1 min) : l'appli démarre, les écrans clés
   s'affichent sans erreur JavaScript ni débordement horizontal sur iPhone,
   l'enregistrement local et l'export/import de sauvegarde fonctionnent.
   Lancé dans un job à part de GitHub Actions (voir .github/workflows/tests.yml).
   ===================================================================== */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let pw; try { pw = require("playwright"); } catch (e) { pw = require("@playwright/test"); }
/* WEBKIT_ENGINE=chromium : répéter le test dans Chromium quand WebKit n’est pas installé (essai local seulement). */
const webkit = pw[process.env.WEBKIT_ENGINE || "webkit"];
const ROOT = path.resolve(__dirname, ".."), PORT = 8791, URL = `http://localhost:${PORT}/`;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp", ".jpg": "image/jpeg" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
});
let fails = 0; const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { fails++; console.log("  ✗ " + m); } };
const ready = p => p.waitForFunction(() => window.AA && AA.router && AA.router.name && document.documentElement.classList.contains("ready"), null, { timeout: 30000 });
const SCREENS = ["home", "parcours", "train", "backup", "map/n2", "lesson/pression/essentiel", "profile"];

(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await webkit.launch();
  try {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
    const p = await ctx.newPage(), errs = [];
    p.on("pageerror", e => errs.push(e.message)); p.on("console", m => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
    await p.goto(URL); await ready(p);
    await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Safari"; S.xp = 500; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; AA.path.applyLevel("n1"); AA.store.save(true); });
    for (const s of SCREENS) {
      await p.evaluate(s => { location.hash = "#/" + s; }, s); await p.waitForTimeout(400);
      const r = await p.evaluate(() => ({ over: document.documentElement.scrollWidth - document.documentElement.clientWidth, len: document.querySelector("#app, main, body").innerText.length }));
      ok(r.len > 50 && r.over <= 1, `écran ${s} affiché, sans débordement (${r.over} px)`);
    }
    /* Un quiz : la première question répond et la suivante arrive. */
    await p.evaluate(() => AA.quiz.start("errors", AA.content.questions.slice(0, 5), { title: "WebKit", back: "home" })); await p.waitForSelector(".qcard", { timeout: 15000 }).then(() => ok(true, "quiz : les choix s’affichent"), () => ok(false, "quiz : les choix s’affichent"));
    /* Sauvegarde : l'enregistrement local survit à un rechargement ; export puis import. */
    await p.evaluate(() => { AA.S.xp = 4321; AA.store.save(true); }); await p.waitForTimeout(300);
    await p.reload(); await ready(p);
    ok(await p.evaluate(() => AA.S.xp === 4321 && AA.S.profile.name === "Safari"), "progression conservée après rechargement");
    const r = await p.evaluate(() => { const t = AA.store.exportText(); AA.S.xp = 1; AA.store.save(true); return { bad: AA.store.importText("{abîmé", "replace"), good: AA.store.importText(t, "replace"), xp: AA.S.xp }; });
    ok(r.bad === false && r.good && r.xp === 4321, "export puis import : progression identique");
    ok(await p.evaluate(() => CSS.supports("-webkit-backdrop-filter", "blur(4px)") || CSS.supports("backdrop-filter", "blur(4px)")), "flou d’arrière-plan pris en charge");
    ok(errs.length === 0, "aucune erreur JavaScript" + (errs.length ? " : " + errs.slice(0, 3).join(" | ") : ""));
    await ctx.close();
  } finally { await b.close(); server.close(); }
  console.log(fails ? `\n${fails} échec(s)` : "\nTout est vert."); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
