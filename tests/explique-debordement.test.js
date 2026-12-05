#!/usr/bin/env node
/* =====================================================================
   Abysse Academy · « Explique-moi » : aucun défilement horizontal (05/12/2026)
   La feuille « Le point de cours » (titre, graphique, légende, tableau) ne doit
   jamais être plus large que l'écran : on ouvre la feuille pour une question de
   chaque module, on parcourt toutes les étapes, de 320 à 412 px, et on vérifie
   que la feuille et son contenu tiennent dans la largeur (tableaux et graphiques
   compris), en français et en anglais.
   node tests/explique-debordement.test.js
   ===================================================================== */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8797, URL = `http://localhost:${PORT}/`;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
});
const WIDTHS = [320, 360, 390, 412];

/* Dans la page : ouvre la feuille de chaque question (une par module), parcourt les étapes, renvoie les débordements. */
const run = async () => {
  const bad = [], seen = {}; let sheets = 0, steps = 0;
  const qs = AA.content.questions.filter(q => q.m && !q.gen && AA.content.byId[q.m] && (seen[q.m] = (seen[q.m] || 0) + 1) <= 3);
  for (const q of qs) {
    try { AA.explainMe(q, (q.a + 1) % q.c.length); } catch (e) { continue; }
    const root = document.querySelector(".exp-sheet"); if (!root) continue; sheets++;
    const sh = root.closest(".sheet"), n = root.querySelectorAll(".exp-dot").length;
    for (let i = 0; i < n; i++) {
      steps++;
      const W = sh.clientWidth, over = sh.scrollWidth - W; let who = "";
      if (over > 1) { const sr = sh.getBoundingClientRect(); for (const e of sh.querySelectorAll("*")) { const r = e.getBoundingClientRect(); if (r.width && r.right > sr.right + 1) { who = e.tagName.toLowerCase() + "." + String(e.className && e.className.baseVal != null ? e.className.baseVal : e.className).split(" ")[0]; break; } } }
      const page = document.documentElement.scrollWidth - document.documentElement.clientWidth;
      if (over > 1 || page > 1) bad.push(`${q.m} étape ${i + 1}/${n} : +${over}px dans la feuille (${who || "?"}), +${page}px page`);
      const nx = document.getElementById("expN"); if (i < n - 1 && nx) nx.click();
      await new Promise(r => setTimeout(r, 30));
    }
    const x = document.querySelector(".sheet-x, [data-no]"); if (x) x.click();
    await new Promise(r => setTimeout(r, 30));
    document.querySelectorAll(".sheet-wrap").forEach(e => e.remove());
  }
  return { bad, sheets, steps };
};

(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch(); const fails = [], errs = []; let total = 0;
  for (const lang of ["fr", "en"]) for (const w of WIDTHS) {
    const ctx = await b.newContext({ viewport: { width: w, height: 740 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, locale: lang === "fr" ? "fr-FR" : "en-GB", serviceWorkers: "block" });
    await ctx.addInitScript(() => { window.AA_NOGUARD = 1; });
    const p = await ctx.newPage(); p.on("pageerror", e => errs.push(e.message));
    await p.goto(URL); await p.waitForFunction(() => window.AA && AA.router && document.documentElement.classList.contains("ready"));
    await p.evaluate(l => { const S = AA.S; S.profile.onboarded = true; S.profile.driveNag = "2099-01-01"; S.profile.lang = l; S.unlockAll = true; AA.store.save(true); if (AA.i18n && AA.i18n.set) AA.i18n.set(l); }, lang);
    const r = await p.evaluate(run); total += r.steps;
    if (!r.sheets) fails.push(`${lang} ${w}px : aucune feuille ouverte`);
    r.bad.forEach(m => fails.push(`${lang} ${w}px : ${m}`));
    await ctx.close();
  }
  await b.close(); server.close();
  if (errs.length) fails.push("erreur JavaScript : " + errs[0]);
  if (fails.length) { console.error(`\n✗ ${fails.length} problème(s) :\n  ` + [...new Set(fails)].slice(0, 25).join("\n  ")); process.exit(1); }
  console.log(`✓ ${total} étapes « Explique-moi » vérifiées de 320 à 412 px (FR + EN) : aucun débordement horizontal.`);
})();
