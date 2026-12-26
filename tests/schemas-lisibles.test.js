#!/usr/bin/env node
/* Tous les schémas des cours : aucun texte coupé, hors cadre, hors de sa case ou superposé ;
   taille à l'écran lisible (≥ 5,5 px) et jamais « super gros » (≤ 1,45 × le texte du cours).
   node tests/schemas-lisibles.test.js [rapide] */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8797, URL = `http://localhost:${PORT}/`, QUICK = process.argv.includes("rapide");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp" };
const server = http.createServer((req, res) => { let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res); });
let fails = 0;
(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch();
  try {
    for (const [name, w, h] of QUICK ? [["mobile-390", 390, 844], ["pc", 1280, 800]] : [["mobile-320", 320, 640], ["mobile-390", 390, 844], ["pc", 1280, 800]]) {
      const ctx = await b.newContext({ viewport: { width: w, height: h }, locale: "fr-FR", serviceWorkers: "block" });
      const p = await ctx.newPage(); await p.goto(URL); await p.waitForFunction(() => window.AA && AA.router && AA.router.name);
      await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; S.unlockAll = true; AA.path.applyLevel("n1"); S.profile.goal = "n2"; AA.store.save(); });
      await p.reload(); await p.waitForFunction(() => document.documentElement.classList.contains("ready") && AA.schemas);
      const mods = await p.evaluate(() => AA.content.modules.map(m => m.id));
      const bad = []; let n = 0;
      for (const m of mods) for (const tab of ["essentiel", "approfondir"]) {
        await p.evaluate(([m, t]) => { location.hash = "#/lesson/" + m + "/" + t; }, [m, tab]);
        await p.waitForTimeout(350);
        const r = await p.evaluate(() => {
          AA.schemas.run(); const out = [], body = parseFloat(getComputedStyle(document.querySelector(".lesson-body") || document.body).fontSize);
          let count = 0;
          document.querySelectorAll("#view .diagram svg:not(.aa-i):not(.o2co2)").forEach(svg => {
            const vb = svg.viewBox && svg.viewBox.baseVal; if (!vb || !vb.width || svg.getBoundingClientRect().width < 80) return; count++;
            const lab = ((svg.querySelector("text") || {}).textContent || "?").trim().slice(0, 24), s = svg.getBoundingClientRect().width / vb.width;
            AA.schemas.audit(svg).forEach(x => out.push(lab + " → " + x));
            svg.querySelectorAll("text").forEach(t => { if (!t.textContent.trim() || !t.getClientRects().length) return; const fs = parseFloat(getComputedStyle(t).fontSize) * s; if (fs < 5.5) out.push(lab + " → trop petit (" + fs.toFixed(1) + " px) : " + t.textContent.trim().slice(0, 20)); if (fs > body * 1.45) out.push(lab + " → trop gros (" + fs.toFixed(1) + " px) : " + t.textContent.trim().slice(0, 20)); });
          });
          return { out, count };
        });
        n += r.count; r.out.forEach(x => bad.push(m + "/" + tab + " : " + x));
      }
      if (bad.length) { fails += bad.length; console.error("  ✗ " + name + " : " + bad.length + " problème(s) sur " + n + " schémas"); bad.slice(0, 40).forEach(x => console.error("     " + x)); }
      else console.log("  ✓ " + name + " : " + n + " schémas sans texte coupé, superposé ni démesuré");
      await ctx.close();
    }
  } finally { await b.close(); server.close(); }
  process.exitCode = fails ? 1 : 0; console.log(fails ? "\n" + fails + " échec(s)" : "\nTout est vert.");
})();
