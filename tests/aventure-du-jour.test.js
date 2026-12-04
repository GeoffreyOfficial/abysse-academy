#!/usr/bin/env node
/* Abysse Academy · Aventure du jour + « Mets ça en pratique » (2.50.0)
   node tests/aventure-du-jour.test.js */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8797, URL = `http://localhost:${PORT}/`;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".png": "image/png" };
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
    await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; S.profile.goal = "n2"; AA.store.save(true); });
    await p.reload(); await p.waitForFunction(() => document.documentElement.classList.contains("ready"));
    const go = async r => { await p.evaluate(r => { location.hash = "#/" + r; }, r); await p.waitForFunction(r => AA.router.name === r.split("/")[0], r, { timeout: 8000 }); await p.waitForTimeout(250); };
    await go("home");
    ok(await p.locator("#advday").count() === 1, "accueil : carte « Aventure du jour » présente dès le début (quête du boss fermée)");
    const href = await p.locator("#advday a.btn").getAttribute("href");
    ok(/^#\/story\/(?!boss-)/.test(href), "elle mène à une aventure ordinaire : " + href);
    ok(await p.locator("#epadv").count() === 0, "pas de doublon avec l'ancienne carte");
    /* Une aventure liée à un cours : la ligne apparaît dans le cours, puis après un quiz réussi. */
    const mid = await p.evaluate(() => { const C = AA.content; return C.modules.find(m => C.stories.some(s => !/^boss-/.test(s.id) && (!s.unlock || AA.game.met(s.unlock)) && Object.values(s.nodes || {}).some(n => (n.choices || []).some(c => c.m === m.id)))).id; });
    await go("lesson/" + mid);
    ok(await p.locator(".lesson-side .sticky-cta .ad-line").count() === 1, "cours « " + mid + " » : « Mets ça en pratique » dans la même barre que les questions");
    ok(await p.evaluate(() => { const c = document.querySelector(".sticky-cta .card"); return !!c.querySelector("#dive") && !!c.querySelector(".ad-line"); }), "la barre regroupe questions et aventure");
    await p.screenshot({ path: "/tmp/ad-lesson.png" });
    /* Aventure terminée : elle n'est plus proposée. */
    const sid = (await p.locator(".ad-line").getAttribute("href")).split("/")[2];
    await p.evaluate(s => { AA.S.story[s] = { done: 1, steps: 5 }; AA.store.save(true); }, sid);
    await go("home");
    ok(!(await p.locator("#advday a.btn").getAttribute("href")).endsWith(sid), "une aventure terminée n'est plus proposée");
    await p.screenshot({ path: "/tmp/ad-home.png" });
    /* Mode Simple : la carte reste visible. */
    await p.evaluate(() => { AA.S.profile.uiMode = "simple"; AA.store.save(true); AA.router.refresh(); }); await p.waitForTimeout(300);
    ok(await p.locator("#advday").isVisible(), "mode Simple : carte visible");
    /* 280 px : pas de débordement. */
    await p.setViewportSize({ width: 280, height: 700 }); await p.waitForTimeout(200);
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "280 px : aucun débordement horizontal (accueil)");
    await go("lesson/" + mid);
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "280 px : aucun débordement horizontal (cours)");
    ok(errs.length === 0, "aucune erreur JS" + (errs.length ? " : " + errs[0] : ""));
  } catch (e) { fails++; console.error(e); }
  await b.close(); server.close();
  if (fails) { console.error(fails + " échec(s)"); process.exit(1); } console.log("OK");
})();
