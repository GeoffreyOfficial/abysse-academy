#!/usr/bin/env node
/* Fabrique les visuels de la fiche Google Play dans store/ :
   captures téléphone 1080×1920 et image de présentation 1024×500.
   Usage : node scripts/store-screenshots.js  (Playwright doit être installé) */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const ROOT = path.resolve(__dirname, ".."), OUT = path.join(ROOT, "store", "captures"), PORT = 8791;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
});
const SHOTS = process.argv.slice(2);
(async () => {
  fs.mkdirSync(OUT, { recursive: true }); await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, serviceWorkers: "block" });
  await ctx.addInitScript(() => { window.AA_NOGUARD = 1; });
  const p = await ctx.newPage();
  await p.goto(`http://localhost:${PORT}/`);
  await p.waitForFunction(() => window.AA && AA.router && AA.router.name && document.documentElement.classList.contains("ready"));
  await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Léa"; S.xp = 1450; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; AA.path.applyLevel("n1"); S.profile.goal = "n2"; AA.content.inWorld("n1").forEach(m => (S.read[m.id] = { e: AA.u.today() })); AA.content.inWorld("n2").slice(0, 4).forEach(m => (S.read[m.id] = { e: AA.u.today() })); AA.content.questions.slice(0, 60).forEach((q, i) => { S.stats[q.id] = { n: 2, ok: i % 3 ? 1 : 0 }; }); AA.store.save(true); });
  const mod = await p.evaluate(() => AA.content.inWorld("n2")[1].id);
  const list = [
    ["1-accueil", "#/home"], ["2-carte", "#/map/n2"], ["3-cours", "#/lesson/" + mod],
    ["4-faune", "#/faune"], ["6-simulateur", "#/lab"],
  ];
  for (const [name, hash] of list) {
    if (SHOTS.length && !SHOTS.some(s => name.includes(s))) continue;
    await p.evaluate(h => { location.hash = h; }, hash); await p.waitForTimeout(1800);
    await p.screenshot({ path: path.join(OUT, name + ".png") }); console.log("✓", name);
  }
  await b.close(); server.close();
})();
