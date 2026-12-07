#!/usr/bin/env node
/* Section « Faune et flore » : une seule section, toutes les espèces en cartes photo alignées, sans débordement (FR et EN).
   node tests/faune-cartes.test.js */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8793, URL = `http://localhost:${PORT}/`;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => { let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res); });
let fails = 0; const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { fails++; console.error("  ✗ " + m); } };
(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch();
  try {
    for (const lang of ["fr", "en"]) for (const [w, h] of [[320, 640], [390, 844], [1280, 800]]) {
      const ctx = await b.newContext({ viewport: { width: w, height: h }, locale: lang === "fr" ? "fr-FR" : "en-US", serviceWorkers: "block" });
      const p = await ctx.newPage(); await p.goto(URL); await p.waitForFunction(() => window.AA && AA.router && AA.router.name);
      await p.evaluate(l => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; S.unlockAll = true; S.lang = l; if (S.profile) S.profile.lang = l; AA.store.save(); }, lang);
      await p.reload(); await p.waitForFunction(() => document.documentElement.classList.contains("ready"));
      await p.evaluate(() => { location.hash = "#/lesson/environnement/essentiel"; }); await p.waitForSelector(".lesson-body .fa-card");
      const r = await p.evaluate(() => {
        const cards = [...document.querySelectorAll(".lesson-body .fa-card")], ids = cards.map(c => c.dataset.fauc), bad = [];
        const heads = [...document.querySelectorAll(".lesson-body h3")].filter(h => /Faune|Wildlife/.test(h.textContent)).length;
        cards.forEach(c => { const r = c.getBoundingClientRect(); if (r.right > innerWidth + 1 || r.left < -1) bad.push("hors écran " + c.dataset.fauc); if (c.scrollWidth > c.clientWidth + 1) bad.push("texte coupé " + c.dataset.fauc); });
        const rows = {}; cards.forEach(c => { const k = Math.round(c.getBoundingClientRect().top); (rows[k] = rows[k] || []).push(Math.round(c.getBoundingClientRect().height)); });
        const uneven = Object.values(rows).some(a => Math.max(...a) - Math.min(...a) > 1);
        return { n: cards.length, dup: ids.length - new Set(ids).size, bad, uneven, heads, over: document.documentElement.scrollWidth - innerWidth, txt: cards[0].textContent };
      });
      const tag = lang + " " + w + " px";
      ok(r.n >= 30 && !r.dup && r.heads === 1, tag + " : une seule section, " + r.n + " cartes sans doublon");
      ok(!r.bad.length && r.over <= 1 && !r.uneven, tag + " : cartes alignées (même hauteur par ligne), rien ne déborde" + (r.bad.length ? " " + r.bad.slice(0, 3) : ""));
      if (lang === "en") ok(/Posidonia/.test(r.txt) && !/Plante à fleurs/.test(r.txt), tag + " : textes en anglais");
      await ctx.close();
    }
  } finally { await b.close(); server.close(); }
  process.exitCode = fails ? 1 : 0; console.log(fails ? "\n" + fails + " échec(s)" : "\nTout est vert.");
})();
