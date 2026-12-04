#!/usr/bin/env node
/* =====================================================================
   Abysse Academy · aucun défilement horizontal sur téléphone (2.35.1)
   Téléphone tactile émulé de 320 à 430 px, animations actives, premier
   lancement compris :
   - le garde-fou est en place (html hidden, body clip, pas de zoom au double-tap) ;
   - un défilement horizontal forcé reste à 0 ;
   - aucun élément ne déborde réellement (garde-fou levé pour la mesure) ;
   - aucun champ de saisie sous 16 px (Safari iOS zoomerait au toucher) ;
   - 2.37.3 : chaque icône a une vraie taille en CSS. Sans elle, Safari iPhone
     dessine le SVG à 300 px (chevrons géants hors des cartes) et Chrome l'écrase
     à 0. On simule Safari en levant max-width : l'icône doit rester ≤ 48 px.
   node tests/iphone.test.js
   ===================================================================== */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8796, URL = `http://localhost:${PORT}/`;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".webp": "image/webp" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
});
const WIDTHS = [320, 360, 375, 390, 414, 430];
const SCREENS = ["home", "parcours", "jeux", "map/n1", "map/n2", "train", "reviser", "examens", "express", "calculs", "lesson/pression/essentiel", "lesson/flottabilite/essentiel", "jeux", "aquarium", "collection", "calc", "club", "settings", "search/palier", "profile", "examen", "scen", "faune"];

(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch(); const bad = [], errs = []; let n = 0;
  const probe = (p, where) => p.evaluate(() => {
    const H = document.documentElement, cs = getComputedStyle(H), bs = getComputedStyle(document.body), W = H.clientWidth;
    const guard = cs.overflowX === "hidden" && bs.overflowX === "clip" && cs.touchAction === "manipulation";
    scrollTo(300, scrollY); const sx = scrollX; scrollTo(0, scrollY);
    const small = [...document.querySelectorAll("input,select,textarea")].filter(e => !/checkbox|radio|range|hidden|file/.test(e.type) && e.getBoundingClientRect().width && parseFloat(getComputedStyle(e).fontSize) < 15.9).map(e => (e.className || e.tagName) + " " + getComputedStyle(e).fontSize);
    /* Mesure des vrais débordements, garde-fou levé */
    H.dataset.xraw = "1"; H.style.overflowX = "visible";
    const over = H.scrollWidth - W; let who = "";
    if (over > 1) for (const e of document.querySelectorAll("body *")) { const r = e.getBoundingClientRect(); if (r.width && r.right > W + 1) { let a = e.parentElement, cl = false; while (a && a !== document.body) { if (getComputedStyle(a).overflowX !== "visible") { cl = true; break; } a = a.parentElement; } if (!cl) { who = e.tagName.toLowerCase() + "." + [...e.classList].slice(0, 2).join(".") + " (+" + Math.round(r.right - W) + ")"; break; } } }
    delete H.dataset.xraw; H.style.overflowX = "";
    /* Icônes : taille réelle, même sans le plafond max-width (comportement Safari). */
    const icons = [];
    for (const sv of document.querySelectorAll("svg[viewBox=\"0 0 24 24\"][aria-hidden]")) {
      const pr = sv.parentElement.getBoundingClientRect(); if (!pr.width || !pr.height || getComputedStyle(sv).display === "none") continue;
      const old = sv.style.maxWidth; sv.style.maxWidth = "none"; const r = sv.getBoundingClientRect(); sv.style.maxWidth = old;
      if (r.width > 48 || r.height > 48 || r.width < 8) icons.push(sv.parentElement.tagName.toLowerCase() + "." + [...sv.parentElement.classList].slice(0, 2).join(".") + " " + Math.round(r.width) + "×" + Math.round(r.height));
    }
    return { guard, sx, over, who, small, icons: [...new Set(icons)] };
  }).then(r => {
    n++;
    if (!r.guard) bad.push(`${where} : garde-fou absent`);
    if (r.sx > 0) bad.push(`${where} : défilement horizontal possible (${r.sx}px)`);
    if (r.over > 1) bad.push(`${where} : déborde de ${r.over}px ${r.who}`);
    if (r.icons.length) bad.push(`${where} : icône sans taille (Safari la grossit, Chrome l'efface) : ${r.icons.slice(0, 4).join(", ")}`);
    if (r.small.length) bad.push(`${where} : champ sous 16 px (zoom iOS) : ${r.small.join(", ")}`);
  });
  try {
    for (const w of WIDTHS) {
      const ctx = await b.newContext({ viewport: { width: w, height: 760 }, isMobile: true, hasTouch: true, locale: "fr-FR" });
      await ctx.addInitScript(() => { window.AA_NOGUARD = 1; window.AA_XGUARD = 1; });
      const p = await ctx.newPage(); p.on("pageerror", e => errs.push(`${w}px ${e.message}`));
      await p.goto(URL); await p.waitForFunction(() => window.AA && AA.router && document.documentElement.classList.contains("ready"));
      await p.waitForTimeout(300); await probe(p, `premier lancement à ${w}px`);
      await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Iphone"; S.evoSeen = 99; S.profile.driveNag = "2099-01-01"; S.unlockAll = true; AA.store.save(); });
      await p.reload(); await p.waitForFunction(() => document.documentElement.classList.contains("ready"));
      for (const r of SCREENS) {
        await p.evaluate(r => new Promise(res => { addEventListener("hashchange", () => setTimeout(res, 350), { once: true }); setTimeout(res, 700); location.hash = "#/" + r; }), r);
        await probe(p, `${r} à ${w}px`);
      }
      /* Suggestions du tuteur sur Parcours (cartes « Lire … », « Renforcer … » + chevron) :
         l'état exact est long à fabriquer, on pose le balisage réel de la vue. */
      await p.evaluate(() => { const d = document.createElement("div"); d.innerHTML = `<details open class="pc-more"><summary>x</summary><div class="stack tu-then"><button class="card tu-act"><span class="medal">${AA.icon("book")}</span><span class="grow"><b>Lire « Le matériel de base »</b><span class="small muted">Cours 2/3 de ton parcours Découverte.</span></span>${AA.icon("next")}</button></div></details>`; (document.querySelector("#view") || document.body).prepend(d); });
      await probe(p, `suggestions du tuteur à ${w}px`);
      await ctx.close();
    }
  } finally { await b.close(); server.close(); }
  bad.forEach(x => console.error("  ✗ " + x)); [...new Set(errs)].slice(0, 10).forEach(x => console.error("  ✗ erreur JS " + x));
  console.log(`\n${n} écrans vérifiés sur téléphone (320 à 430 px). ${bad.length + errs.length ? bad.length + errs.length + " problème(s)." : "Tout est vert."}`);
  process.exit(bad.length + errs.length ? 1 : 0);
})().catch(e => { console.error(e); server.close(); process.exit(1); });
