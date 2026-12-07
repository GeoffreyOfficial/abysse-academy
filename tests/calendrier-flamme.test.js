#!/usr/bin/env node
/* Calendrier de la flamme : la grille tient dans la fiche (320 px → PC), chaque case est centrée sous son initiale, rien ne déborde.
   node tests/calendrier-flamme.test.js [dossier de captures] */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8794, URL = `http://localhost:${PORT}/`, SHOTS = process.argv[2];
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => { let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res); });
let fails = 0; const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { fails++; console.error("  ✗ " + m); } };
(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch();
  try {
    for (const [name, w, h, mobile] of [["320", 320, 640, true], ["390", 390, 844, true], ["pc", 1280, 800, false]]) {
      const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: mobile, hasTouch: mobile, locale: "fr-FR", serviceWorkers: "block", deviceScaleFactor: 2 });
      await ctx.addInitScript(() => { window.AA_NOGUARD = 1; });
      const p = await ctx.newPage(); await p.goto(URL); await p.waitForFunction(() => window.AA && AA.router && AA.router.name);
      await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; S.days = [0, 1, 2, 3, 4, 8, 9, 15, 16, 17, 18, 22].map(n => AA.u.addDays(-n)); AA.store.save(); });
      await p.reload(); await p.waitForFunction(() => document.documentElement.classList.contains("ready"));
      await p.evaluate(() => AA.hudSheet("streak")); await p.waitForSelector(".fl-cal i"); await p.waitForTimeout(900);
      const r = await p.evaluate(() => {
        const cal = document.querySelector(".fl-cal"), sheet = cal.closest(".sheet"), c = cal.getBoundingClientRect(), s = sheet.getBoundingClientRect();
        const heads = [...cal.children].filter(x => x.tagName === "SPAN").map(x => { const r = x.getBoundingClientRect(); return r.left + r.width / 2; });
        const cells = [...cal.querySelectorAll("i")], bad = [];
        cells.forEach((e, i) => { const r = e.getBoundingClientRect(); if (r.left < c.left - 0.5 || r.right > c.right + 0.5) bad.push("case " + i + " hors grille"); if (r.left < 0 || r.right > innerWidth) bad.push("case " + i + " hors écran"); if (Math.abs(r.left + r.width / 2 - heads[i % 7]) > 1.5) bad.push("case " + i + " pas sous son initiale"); if (Math.abs(r.width - r.height) > 1.5) bad.push("case " + i + " pas carrée"); });
        return { bad, size: cells[0].getBoundingClientRect().width, over: document.documentElement.scrollWidth - innerWidth, inSheet: c.left >= s.left - 0.5 && c.right <= s.right + 0.5, flames: cal.querySelectorAll("i.on b").length, n: cells.length };
      });
      ok(!r.bad.length, name + " : 35 cases alignées sous L M M J V S D, carrées, dans la grille" + (r.bad.length ? " : " + r.bad.slice(0, 4).join(", ") : ""));
      ok(r.size >= 30, name + " : cases lisibles (" + Math.round(r.size) + " px)");
      ok(r.inSheet && r.over <= 1, name + " : la grille tient dans la fiche, pas de défilement horizontal");
      ok(r.flames > 0, name + " : petites flammes sur les jours actifs (" + r.flames + ")");
      if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); const el = await p.$(".fl-cal"); await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(300); await p.screenshot({ path: path.join(SHOTS, "calendrier-flamme-" + name + ".png") }); }
      await ctx.close();
    }
  } finally { await b.close(); server.close(); }
  process.exitCode = fails ? 1 : 0; console.log(fails ? "\n" + fails + " échec(s)" : "\nTout est vert.");
})();
