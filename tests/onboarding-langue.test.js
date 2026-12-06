#!/usr/bin/env node
/* Abysse Academy · changer de langue pendant le premier lancement
   node tests/onboarding-langue.test.js
   - drapeau visible à chaque étape (hors écran de langue), à 360 px sans débordement ;
   - le choisir change la langue sans perdre le prénom saisi ni l'étape ;
   - « Retour » ramène à l'écran de langue après un changement. */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8797, URL = `http://localhost:${PORT}/`;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".webp": "image/webp" };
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
    const ctx = await b.newContext({ viewport: { width: 360, height: 740 }, locale: "fr-FR" });
    const p = await ctx.newPage(); p.on("pageerror", e => errs.push(e.message));
    await p.goto(URL); await p.waitForSelector(".onb-langs");
    ok(!(await p.$("#oflag")), "pas de drapeau sur l'écran de langue");
    await p.click('[data-lang="fr"]'); await p.click("#onext"); /* présentation */
    await p.waitForSelector("#oflag"); await p.click("#onext"); /* prénom */
    await p.waitForSelector("#oname"); await p.fill("#oname", "Zoé");
    ok(!!(await p.$("#oflag")), "drapeau visible à l'étape prénom");
    const ov = await p.evaluate(() => { const r = document.querySelector("#oflag").getBoundingClientRect(); return r.right <= innerWidth && r.left >= 0 && document.documentElement.scrollWidth <= innerWidth; });
    ok(ov, "drapeau sans débordement à 360 px");
    await Promise.all([p.waitForNavigation(), p.click("#oflag")]);
    await p.waitForSelector("#oname");
    ok(await p.evaluate(() => AA.i18n.lang) === "en", "langue passée en anglais");
    ok(await p.inputValue("#oname") === "Zoé", "prénom conservé");
    await p.click("#oback"); await p.click("#oback");
    await p.waitForSelector(".onb-langs");
    ok(true, "retour jusqu'à l'écran de langue possible");
    await p.click('[data-lang="fr"]'); await p.waitForSelector(".onb-langs");
    /* choix de niveau : même conteneur, pas de nouvel écran (pas de flash) */
    await p.click("#onext"); await p.click("#onext"); await p.fill("#oname", "Zoé"); await p.click("#onext");
    /* 2026-12-06 : aucune discipline cochée au départ, Continuer reste désactivé tant qu'on n'en coche pas une */
    await p.waitForSelector("[data-uni]");
    ok(await p.evaluate(() => document.querySelectorAll("[data-uni][aria-pressed=true]").length === 0 && document.getElementById("onext").disabled), "disciplines : rien de coché, Continuer désactivé");
    await p.click('[data-uni="bouteille"]'); await p.click('[data-uni="apnee"]');
    ok(await p.evaluate(() => document.querySelectorAll("[data-uni][aria-pressed=true]").length === 2 && !document.getElementById("onext").disabled), "disciplines : les deux cochables, Continuer actif");
    await p.click('[data-uni="apnee"]'); await p.click("#onext");
    await p.waitForSelector("[data-lv]");
    await p.evaluate(() => { window.__v = document.getElementById("view"); window.__h = location.hash; });
    const lvs = await p.$$("[data-lv]");
    for (const b of lvs.slice(0, 3)) { await p.evaluate(() => 0); await (await p.$$("[data-lv]"))[lvs.indexOf(b)].click(); }
    ok(await p.evaluate(() => window.__v === document.getElementById("view")), "choix de niveau : l'écran n'est pas reconstruit");
    ok(await p.evaluate(() => document.querySelectorAll("[data-lv][aria-pressed=true]").length === 1), "un seul niveau sélectionné");
    ok(await p.evaluate(() => AA.i18n.lang) === "fr", "retour en français");
    await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "T"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; AA.store.save(true); location.hash = "#/settings"; });
    await p.waitForTimeout(1200);
    const rises = await p.evaluate(() => { AA.router.refresh(); return new Promise(r => requestAnimationFrame(() => r(document.getAnimations().filter(a => a.animationName === "rise" && a.playState === "running").length))); });
    ok(rises === 0, "redessin d'un écran (réglages) : aucune animation d'entrée rejouée (" + rises + ")");
  } finally { await b.close(); server.close(); }
  ok(!errs.length, "aucune erreur JS " + errs.join("|"));
  process.exit(fails ? 1 : 0);
})();
