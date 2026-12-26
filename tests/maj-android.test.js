#!/usr/bin/env node
/* =====================================================================
   Abysse Academy · bannière de mise à jour Android (2.43.0)
   Simule l'appli Android (window.Capacitor + plugin AppUpdate factice) :
   - mise à jour disponible : bannière « Nouvelle version disponible » ;
   - « Mettre à jour » lance la mise à jour flexible, puis « Redémarrer » termine ;
   - « Plus tard » masque la bannière pour 3 jours ;
   - mise à jour non flexible : repli vers la fiche Play Store ;
   - pas de mise à jour, ou plugin en erreur (hors Play Store) : aucune bannière ;
   - sur le site (non natif) : aucune bannière ;
   - le manifeste Android ne déclare aucune permission d'identifiant publicitaire.
   node tests/maj-android.test.js
   ===================================================================== */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8797, URL = `http://localhost:${PORT}/`;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".webp": "image/webp" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
});
let ok = 0, ko = 0;
const check = (c, m) => { if (c) { ok++; console.log("  ✓ " + m); } else { ko++; console.log("  ✗ " + m); } };

/* Plugin factice, configuré par scénario. */
const fake = cfg => `
  window.__calls = [];
  const cfg = ${JSON.stringify(cfg)};
  window.Capacitor = { isNativePlatform: () => ${cfg.native !== false}, Plugins: { AppUpdate: {
    getAppUpdateInfo: async () => { if (cfg.fail) throw new Error("not from play"); return Object.assign({ updateAvailability: 2, availableVersionCode: "99", flexibleUpdateAllowed: true }, cfg.info || {}); },
    startFlexibleUpdate: async () => { __calls.push("flex"); setTimeout(() => window.__cb && window.__cb({ installStatus: 11 }), 50); return { code: 0 }; },
    completeFlexibleUpdate: async () => { __calls.push("complete"); },
    openAppStore: async () => { __calls.push("store"); },
    addListener: async (n, f) => { window.__cb = f; return { remove() {} }; }
  } } };`;

async function run(b, name, cfg, fn) {
  console.log("• " + name);
  const ctx = await b.newContext({ viewport: { width: 360, height: 740 }, locale: "fr-FR" }), p = await ctx.newPage(), errs = [];
  p.on("pageerror", e => errs.push(e.message));
  await p.addInitScript(fake(cfg));
  await p.goto(URL, { waitUntil: "load" });
  await p.waitForFunction(() => document.documentElement.classList.contains("ready"));
  await p.waitForTimeout(7500);
  await fn(p);
  check(!errs.length, "aucune erreur JavaScript" + (errs.length ? " : " + errs[0] : ""));
  await ctx.close();
}

(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch();
  await run(b, "mise à jour disponible (flexible)", {}, async p => {
    check(await p.locator(".maj-bandeau").count() === 1, "bannière affichée");
    check(/Nouvelle version disponible/.test(await p.locator(".maj-bandeau").innerText()), "texte en français");
    const r = await p.locator(".maj-bandeau").boundingBox();
    check(r.x >= 0 && r.x + r.width <= 360, "bannière dans l'écran à 360 px");
    await p.click("#majGo"); await p.waitForTimeout(400);
    check((await p.evaluate(() => __calls)).includes("flex"), "mise à jour flexible lancée");
    check(/Redémarrer/.test(await p.locator(".maj-bandeau").innerText()), "« Redémarrer » après le téléchargement");
    await p.click("#majGo"); await p.waitForTimeout(200);
    check((await p.evaluate(() => __calls)).includes("complete"), "installation terminée au redémarrage");
  });
  await run(b, "« Plus tard »", {}, async p => {
    await p.click("#majLater");
    check(await p.locator(".maj-bandeau").count() === 0, "bannière masquée");
    check(await p.evaluate(() => !!localStorage.getItem("aa.majAndroid")), "choix mémorisé");
  });
  await run(b, "mise à jour non flexible : repli fiche Play Store", { info: { flexibleUpdateAllowed: false } }, async p => {
    await p.click("#majGo"); await p.waitForTimeout(200);
    check((await p.evaluate(() => __calls)).join() === "store", "ouvre la fiche Play Store");
  });
  await run(b, "aucune mise à jour", { info: { updateAvailability: 1 } }, async p => check(await p.locator(".maj-bandeau").count() === 0, "pas de bannière"));
  await run(b, "installée hors Play Store (erreur du plugin)", { fail: true }, async p => check(await p.locator(".maj-bandeau").count() === 0, "pas de bannière, pas d'erreur"));
  await run(b, "site / PWA (non natif)", { native: false }, async p => check(await p.locator(".maj-bandeau").count() === 0, "pas de bannière"));
  await b.close(); server.close();
  const man = fs.readFileSync(path.join(ROOT, "android/app/src/main/AndroidManifest.xml"), "utf8");
  console.log("• Manifeste Android");
  check(/AD_ID"[^>]*tools:node="remove"/.test(man), "AD_ID retirée");
  check((man.match(/<uses-permission /g) || []).length === 3, "aucune autre permission ajoutée (INTERNET, état du réseau + retrait AD_ID)");
  check(/android\.permission\.ACCESS_NETWORK_STATE/.test(man), "état du réseau lisible (sans elle, l'appli affichait « Hors ligne » à tort)");
  console.log(ko ? `\n${ko} échec(s).` : "\nTout est vert."); process.exit(ko ? 1 : 0);
})();
