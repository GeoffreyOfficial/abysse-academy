#!/usr/bin/env node
/* Champs de saisie : aucun (date, texte, nombre, liste, recherche, zone de texte) ne dépasse son conteneur ni l'écran,
   à 320 et 390 px, dont chaque étape du démarrage. Les champs date n'ont pas de largeur propre (iOS).
   Zone sûre : viewport-fit=cover, le contenu commence sous la barre d'état (marge ≥ 14 px + env), bande pleine sous l'heure.
   node tests/champs-safe-area.test.js */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8795, URL = `http://localhost:${PORT}/`;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => { let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res); });
let fails = 0; const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { fails++; console.error("  ✗ " + m); } };
const PROBE = () => [...document.querySelectorAll("input,select,textarea")].filter(e => !/checkbox|radio|range|hidden|file/.test(e.type) && e.getBoundingClientRect().width).map(e => {
  const r = e.getBoundingClientRect(), p = (e.closest(".field,.card,section,form,label,div") || document.body).getBoundingClientRect(), W = document.documentElement.clientWidth, cs = getComputedStyle(e);
  const bad = []; if (r.right > W + 1 || r.left < -1) bad.push("hors écran"); if (r.right > p.right + 1 || r.left < p.left - 1) bad.push("dépasse son conteneur");
  if (/date|time/.test(e.type) && (cs.minWidth !== "0px" || cs.webkitAppearance !== "none" && cs.appearance !== "none")) bad.push("largeur propre iOS non neutralisée");
  return bad.length ? (e.id || e.className || e.type) + " : " + bad.join(", ") + " (" + Math.round(r.left) + "→" + Math.round(r.right) + " / écran " + W + ")" : null;
}).filter(Boolean);
(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch();
  try {
    for (const w of [320, 390]) {
      const ctx = await b.newContext({ viewport: { width: w, height: 760 }, isMobile: true, hasTouch: true, locale: "fr-FR", serviceWorkers: "block" });
      await ctx.addInitScript(() => { window.AA_NOGUARD = 1; });
      const p = await ctx.newPage(); await p.goto(URL); await p.waitForFunction(() => window.AA && AA.router && AA.router.name);
      const bad = [];
      /* démarrage : toutes les étapes */
      for (let i = 0; i < 9; i++) {
        await p.evaluate(i => { AA.S.profile.onboarded = false; location.hash = "#/home"; AA.router.render && AA.router.render(); const o = AA.ctx.onb; if (o) { o.unis = ["bouteille", "apnee"]; o.step = i; } AA.router.refresh(); }, i);
        await p.waitForTimeout(150); (await p.evaluate(PROBE)).forEach(x => bad.push("démarrage " + i + " : " + x));
      }
      await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; S.unlockAll = true; AA.store.save(); });
      await p.reload(); await p.waitForFunction(() => document.documentElement.classList.contains("ready"));
      for (const s of ["settings", "search", "club", "reviser", "carnet", "profile", "backup", "help", "reports", "lesson/pression/essentiel", "train"]) {
        await p.evaluate(s => { location.hash = "#/" + s; }, s); await p.waitForTimeout(300);
        (await p.evaluate(PROBE)).forEach(x => bad.push(s + " : " + x));
      }
      /* zone sûre */
      const sa = await p.evaluate(() => { const sh = document.querySelector(".shell"); return { meta: document.querySelector('meta[name=viewport]').content, pt: parseFloat(getComputedStyle(sh).paddingTop), sb: getComputedStyle(document.documentElement, "::before").position, st: (document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]') || {}).content, tc: !!document.querySelector('meta[name="theme-color"]') }; });
      ok(/viewport-fit=cover/.test(sa.meta), w + " px : viewport-fit=cover");
      ok(sa.pt >= 10, w + " px : le contenu commence ≥ 10 px sous la zone sûre (" + sa.pt + ")");
      ok(sa.sb === "fixed" && sa.tc && !!sa.st, w + " px : bande pleine sous la barre d'état + theme-color + style de barre d'état");
      ok(!bad.length, w + " px : tous les champs restent dans leur conteneur et l'écran" + (bad.length ? "\n     " + bad.slice(0, 12).join("\n     ") : ""));
      await ctx.close();
    }
  } finally { await b.close(); server.close(); }
  process.exitCode = fails ? 1 : 0; console.log(fails ? "\n" + fails + " échec(s)" : "\nTout est vert.");
})();
