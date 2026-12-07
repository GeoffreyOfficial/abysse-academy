#!/usr/bin/env node
/* Largeur des cours : TOUS les blocs d'un cours (texte, listes, tables, schémas, callouts, exemples, mises en situation…)
   occupent la même colonne que leurs voisins, sans déborder ni laisser un vide à droite.
   Règle : jamais de max-width sur un bloc de cours (voir docs/PIEGES.md).
   node tests/largeur-cours.test.js [rapide] [detail] */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8798, URL = `http://localhost:${PORT}/`, QUICK = process.argv.includes("rapide"), DETAIL = process.argv.includes("detail");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp" };
const server = http.createServer((req, res) => { let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res); });
const ONLY = (process.argv.find(a => a.startsWith("w=")) || "").slice(2);
const SIZES = (QUICK ? [[390, 844], [1280, 800]] : [[390, 844], [768, 900], [1280, 800], [1600, 900]]).filter(([w]) => !ONLY || String(w) === ONLY);
let fails = 0;
(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch();
  try {
    for (const lang of QUICK ? ["fr"] : ["fr", "en"]) for (const [w, h] of SIZES) {
      const ctx = await b.newContext({ viewport: { width: w, height: h }, locale: lang === "fr" ? "fr-FR" : "en-GB", serviceWorkers: "block" });
      const p = await ctx.newPage(); await p.goto(URL); await p.waitForFunction(() => window.AA && AA.router && AA.router.name);
      await p.evaluate(l => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; S.unlockAll = true; AA.path.applyLevel("n1"); S.profile.goal = "n2"; S.profile.lang = l; S.lang = l; AA.store.save(); }, lang);
      await p.reload(); await p.waitForFunction(() => document.documentElement.classList.contains("ready") && AA.schemas);
      const mods = await p.evaluate(() => AA.content.modules.map(m => m.id));
      const bad = []; let n = 0;
      for (const m of mods) for (const tab of ["essentiel", "approfondir"]) {
        await p.evaluate(([m, t]) => { location.hash = "#/lesson/" + m + "/" + t; }, [m, tab]);
        await p.waitForFunction(([m, t]) => location.hash === "#/lesson/" + m + "/" + t && document.querySelector(".lesson-body"), [m, tab]);
        await p.waitForTimeout(150);
        const r = await p.evaluate(() => {
          const body = document.querySelector(".lesson-body"), out = [], pr = body.querySelector(".prose"); let count = 0;
          if (!pr) return { out, count };
          const col = { width: pr.offsetWidth }, vw = document.documentElement.clientWidth;
          const label = e => (e.tagName.toLowerCase() + (e.className && typeof e.className === "string" ? "." + e.className.trim().split(/\s+/).slice(0, 2).join(".") : "")).slice(0, 40);
          /* blocs du texte du cours + blocs frères du cours (schéma, exemple pas à pas) */
          const blocs = [...pr.children, ...[...body.children].filter(e => e !== pr && e.matches(".diagram,.example-card,.callout,.situ,figure"))];
          blocs.forEach(e => {
            const cs = getComputedStyle(e); if (cs.display === "none" || cs.display.startsWith("inline") || cs.position === "fixed" || cs.position === "absolute") return;
            const r = { width: e.offsetWidth, right: e.getBoundingClientRect().right }; if (!e.offsetHeight) return; count++;
            const ref = col;
            if (Math.abs(r.width - ref.width) > 2 && !e.matches("h3,h4")) out.push(label(e) + " : " + Math.round(r.width) + " px au lieu de " + Math.round(ref.width));
            if (e.matches(".tbl,table,.diagram,figure,.callout,.situ,.example-card,pre") && e.scrollWidth > e.clientWidth + 2 && cs.overflowX === "visible") out.push(label(e) + " déborde : " + e.textContent.slice(0, 60));
          });
          /* tout bloc du cours doit n'avoir aucun max-width */
          body.querySelectorAll(".prose, .prose>*, .example-card, .diagram").forEach(e => { const mw = getComputedStyle(e).maxWidth; if (mw !== "none" && !/%$/.test(mw) && !e.matches("svg,img,.diagram svg")) out.push(label(e) + " a un max-width (" + mw + ")"); });
          return { out, count };
        });
        n += r.count; r.out.forEach(x => bad.push(m + "/" + tab + " : " + x));
      }
      const name = `${lang} ${w}px`;
      if (bad.length) { fails += bad.length; console.error("  ✗ " + name + " : " + bad.length + " écart(s) sur " + n + " blocs"); [...new Set(bad.map(x => x.replace(/^[^:]+: /, "")))].slice(0, DETAIL ? 200 : 12).forEach(x => console.error("     " + x)); if (DETAIL) bad.slice(0, 20).forEach(x => console.error("       " + x)); }
      else console.log("  ✓ " + name + " : " + n + " blocs, tous sur la même colonne");
      await ctx.close();
    }
  } finally { await b.close(); server.close(); }
  process.exitCode = fails ? 1 : 0; console.log(fails ? "\n" + fails + " échec(s)" : "\nTout est vert.");
})();
