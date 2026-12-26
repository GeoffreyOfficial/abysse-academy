#!/usr/bin/env node
/* Abysse Academy 2.57 · raccourcis clavier et « Nouveautés ».
   - mise à jour (seenVer ancien) : carte sur l'accueil, « Tout voir » ouvre l'écran, la carte ne revient pas ;
   - nouvel utilisateur : pas de carte ;
   - Alt+2 ouvre le Parcours, « ? » ouvre la liste, Échap la ferme, rien ne se passe dans un champ de saisie.
   node tests/raccourcis-nouveautes.test.js */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8798, URL = `http://localhost:${PORT}/`;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".webp": "image/webp" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
});
let ko = 0; const check = (c, m) => { if (!c) ko++; console.log((c ? "  ✓ " : "  ✗ ") + m); };
const seed = o => `try{ localStorage.setItem("abysse-academy", JSON.stringify(${JSON.stringify(o)})); }catch(e){}`;
async function open(b, st) {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, locale: "fr-FR" }), p = await ctx.newPage(), errs = []; p.errs = errs;
  p.on("pageerror", e => errs.push(e.message));
  if (st) await p.addInitScript(seed(st));
  await p.goto(URL, { waitUntil: "load" });
  await p.waitForFunction(() => document.documentElement.classList.contains("ready"));
  return p;
}
(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch();
  const base = { xp: 400, schema: 4, createdAt: "2026-11-01", savedAt: Date.now(), profile: { onboarded: true, level: "n1", goal: "n2", name: "Test", seenVer: "2.40.0", theme: "abysse", lang: "fr" } };
  console.log("• Après une mise à jour");
  let p = await open(b, base);
  await p.waitForSelector("#newscard", { timeout: 15000 }).catch(() => {});
  check(await p.locator("#newscard").count() === 1, "carte « Nouveautés » sur l'accueil");
  await p.click("#newsgo"); await p.waitForFunction(() => location.hash === "#/news");
  await p.waitForFunction(() => /Version 2\.57/.test(document.querySelector("#view").innerText), null, { timeout: 15000 }).catch(() => {});
  check(/Version 2\.57/.test(await p.locator("#view").innerText()), "l'écran liste la version 2.57");
  check(/Nouveau/.test(await p.locator("#view").innerText()), "les entrées récentes portent « Nouveau »");
  check(await p.evaluate(() => AA.S.profile.seenVer === AA.VERSION), "version marquée comme vue");
  await p.evaluate(() => AA.router.go("home")); await p.waitForTimeout(600);
  check(await p.locator("#newscard").count() === 0, "la carte ne revient pas");
  console.log("• Raccourcis clavier");
  await p.keyboard.press("Alt+Digit2"); await p.waitForFunction(() => AA.router.name === "cours", null, { timeout: 5000 }).catch(() => {});
  check(await p.evaluate(() => AA.router.name) === "cours", "Alt+2 ouvre l’onglet Cours");
  await p.keyboard.press("Shift+Slash"); await p.waitForSelector(".sheet-wrap", { timeout: 3000 }).catch(() => {});
  check(await p.locator(".sheet-wrap").count() === 1 && /Alt/.test(await p.locator(".sheet-wrap").innerText()), "« ? » ouvre la liste des raccourcis");
  await p.keyboard.press("Escape"); await p.waitForTimeout(200);
  check(await p.locator(".sheet-wrap").count() === 0, "Échap ferme la liste");
  await p.evaluate(() => AA.router.go("search")); await p.waitForSelector("#sq");
  await p.focus("#sq"); await p.keyboard.press("Alt+Digit1"); await p.keyboard.type("?"); await p.waitForTimeout(200);
  check(await p.evaluate(() => AA.router.name) === "search" && await p.locator(".sheet-wrap").count() === 0, "rien ne se déclenche dans un champ de saisie");
  console.log("• Versions sautées");
  await p.evaluate(() => { AA.S.profile.seenVer = "2.56.1"; AA.router.go("home"); });
  await p.waitForSelector("#newscard", { timeout: 5000 }).catch(() => {});
  const card = await p.locator("#newscard").innerText().catch(() => "");
  check(await p.locator("#newscard li").count() === 3, "depuis 2.56 : les 3 nouveautés les plus récentes sont listées");
  await p.evaluate(() => { AA.S.profile.seenVer = AA.VERSION; AA.router.go("home"); }); await p.waitForTimeout(600);
  check(await p.locator("#newscard").count() === 0, "à jour : aucune carte");
  check(!p.errs.length, "aucune erreur JavaScript" + (p.errs[0] ? " : " + p.errs[0] : ""));
  await p.context().close();
  console.log("• Nouvel utilisateur");
  p = await open(b, Object.assign({}, base, { xp: 0, createdAt: new Date().toISOString().slice(0, 10), profile: Object.assign({}, base.profile, { seenVer: "" }) }));
  await p.waitForTimeout(1500);
  check(await p.locator("#newscard").count() === 0, "pas de carte pour un nouvel utilisateur");
  await b.close(); server.close();
  console.log(ko ? `\n${ko} échec(s).` : "\nTout est vert."); process.exit(ko ? 1 : 0);
})();
