#!/usr/bin/env node
/* =====================================================================
   Abysse Academy · Aventures : étape « Intervenir » (secours en direct) lisible (25/12/2026)
   Les gestes (.aw-act) occupent toute la largeur, aucun mot coupé au milieu (le texte
   ne se casse pas lettre par lettre : un bouton .choice sans pastille tombait dans la
   colonne de 36 px), hauteur raisonnable (les gestes tiennent dans 1,3 écran).
   320/360/390/412 px, paysage 844x390, PC 1280, texte x1,4, FR+EN, clair et sombre.
   node tests/secours-intervenir.test.js
   ===================================================================== */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8798, URL = `http://localhost:${PORT}/`;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
});
const CASES = [[320, 568], [360, 640], [390, 844], [412, 915], [844, 390], [1280, 800]];

/* Dans la page : reprend l'aventure n2-fosse à l'étape de secours, ouvre les gestes, mesure. */
const mesure = async ({ lang, theme, zoom }) => {
  const S = AA.S; S.profile.lang = lang; if (AA.i18n && AA.i18n.set) AA.i18n.set(lang);
  S.profile.awMode = "explo"; S.profile.theme = theme; try { AA.applyTheme && AA.applyTheme(theme); } catch (e) {}
  document.documentElement.style.fontSize = (zoom * 100) + "%";
  const s = AA.content.storyById["n2-fosse"];
  S.story["n2-fosse"] = { node: "f5x", score: 0, made: 0, steps: 3, trail: [], log: [], mode: "explo", lives: 3, sec: 100, missed: {}, decided: {}, flags: {}, chain: [], ev: null, cz: {}, go: true };
  AA.store.save(true); location.hash = "#/story/n2-fosse"; AA.router.go && AA.router.go("story/n2-fosse", undefined, true);
  const wait = ms => new Promise(r => setTimeout(r, ms));
  for (let i = 0; i < 60 && !document.querySelector("#awLGo"); i++) await wait(100);
  const go = document.querySelector("#awLGo"); if (!go) return { err: "pas d'étape de secours" };
  go.click(); for (let i = 0; i < 30 && !document.querySelector(".aw-act"); i++) await wait(100);
  const acts = [...document.querySelectorAll(".aw-act")], box = document.querySelector("#awActs");
  if (!acts.length) return { err: "pas de gestes" };
  const bad = [], vw = document.documentElement.clientWidth, bw = box.getBoundingClientRect().width, vh = window.innerHeight;
  acts.forEach((a, i) => {
    const r = a.getBoundingClientRect(), sp = a.querySelector("span"), cs = getComputedStyle(sp);
    if (r.width < Math.min(bw, 14 * 16 * zoom) - 2) bad.push(`geste ${i + 1} étroit (${Math.round(r.width)}px pour ${Math.round(bw)}px)`);
    if (r.right > vw + 1) bad.push(`geste ${i + 1} déborde de l'écran`);
    if (cs.overflowWrap === "anywhere" || cs.wordBreak === "break-all") bad.push(`geste ${i + 1} : coupure agressive`);
    /* mot coupé : le texte est plus haut que ligne x (nb de mots) => une lettre par ligne */
    const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.3, lines = Math.round(sp.getBoundingClientRect().height / lh);
    if (lines > 5) bad.push(`geste ${i + 1} : ${lines} lignes`);
    /* aucun mot (tronçon sans espace) plus large que la boîte du texte */
    const w = sp.getBoundingClientRect().width; if (sp.scrollWidth > w + 1) bad.push(`geste ${i + 1} : mot plus large que la carte`);
  });
  const h = acts.reduce((m, a) => Math.max(m, a.getBoundingClientRect().bottom), 0) - acts[0].getBoundingClientRect().top;
  if (h > vh * (zoom > 1 ? 1.8 : 1.3)) bad.push(`les ${acts.length} gestes font ${Math.round(h)}px (trop haut pour un écran de ${vh}px)`);
  const page = document.documentElement.scrollWidth - vw; if (page > 1) bad.push(`+${page}px de défilement horizontal`);
  return { bad, n: acts.length, h: Math.round(h) };
};

(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch(); const fails = [], errs = []; let total = 0;
  for (const lang of ["fr", "en"]) for (const theme of ["light", "dark"]) for (const [w, h] of CASES) for (const zoom of [1, 1.4]) {
    if (zoom > 1 && w > 500) continue;
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 900, hasTouch: w < 900, locale: lang === "fr" ? "fr-FR" : "en-GB", serviceWorkers: "block" });
    await ctx.addInitScript(() => { window.AA_NOGUARD = 1; });
    const p = await ctx.newPage(); p.on("pageerror", e => errs.push(e.message));
    await p.goto(URL); await p.waitForFunction(() => window.AA && AA.router && document.documentElement.classList.contains("ready"));
    await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.driveNag = "2099-01-01"; S.unlockAll = true; AA.store.save(true); });
    const r = await p.evaluate(mesure, { lang, theme, zoom }); total++;
    const tag = `${lang} ${theme} ${w}x${h}${zoom > 1 ? " x1,4" : ""}`;
    if (r.err) fails.push(`${tag} : ${r.err}`); else r.bad.forEach(m => fails.push(`${tag} : ${m}`));
    await ctx.close();
  }
  await b.close(); server.close();
  if (errs.length) fails.push("erreur JavaScript : " + errs[0]);
  if (fails.length) { console.error(`\n✗ ${fails.length} problème(s) :\n  ` + [...new Set(fails)].slice(0, 25).join("\n  ")); process.exit(1); }
  console.log(`✓ ${total} configurations « Intervenir » vérifiées : gestes pleine largeur, aucun mot coupé, hauteur raisonnable.`);
})();
