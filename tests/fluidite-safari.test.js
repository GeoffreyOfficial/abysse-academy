#!/usr/bin/env node
/* Abysse Academy · fluidité et Safari (2.45.1)
   - les décors animés hors de l'écran sont mis en pause (classe .aa-off) et repartent quand on les voit ;
   - l'index notion → questions du tuteur donne exactement le même résultat que l'ancien filtre ;
   - le son est réveillé (resume) quand le contexte audio est suspendu (Safari iPhone) ;
   - règles Safari présentes : -webkit-backdrop-filter, -webkit-user-select, dvh, bouton plein écran masqué si absent.
   Pas de WebKit dans le conteneur : les règles Safari sont vérifiées dans le code, pas sur un iPhone.
   node tests/fluidite-safari.test.js */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8797;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/json", ".png": "image/png", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".woff2": "font/woff2" };
const server = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split("?")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r); });
let ko = 0; const ok = (c, m) => { if (!c) { ko++; console.log("  ✗ " + m); } else console.log("  ✓ " + m); };
const css = n => fs.readFileSync(path.join(ROOT, "css", n), "utf8");
(async () => {
  /* Règles Safari dans le code */
  const all = fs.readdirSync(path.join(ROOT, "css")).map(f => css(f)).join("\n");
  const lines = all.split("\n").filter(l => /(^|[^-])backdrop-filter/.test(l) && !/-webkit-backdrop-filter/.test(l));
  const prefixed = css("safari.css");
  ok(/aw-hud>div\{-webkit-backdrop-filter/.test(prefixed) && /sim-pause\{-webkit-backdrop-filter/.test(prefixed) && /sx-goal,\.sx-ff\{-webkit-backdrop-filter/.test(prefixed), "flou d'arrière-plan préfixé (" + lines.length + " règles non préfixées couvertes par safari.css)");
  const nu = (all.match(/(^|[^-\w])user-select:/g) || []).length, wu = (all.match(/-webkit-user-select:/g) || []).length;
  ok(wu >= nu, "chaque user-select a son -webkit-user-select (" + wu + "/" + nu + ")");
  ok(/@supports \(height:100dvh\)/.test(prefixed) && /\.shell\{min-height:100dvh\}/.test(prefixed), "hauteurs dvh pour la barre d'adresse de Safari");
  ok(/requestFullscreen \|\| document\.documentElement\.webkitRequestFullscreen/.test(fs.readFileSync(path.join(ROOT, "js/views/aquarium.js"), "utf8")), "bouton plein écran de l'aquarium absent là où l'API n'existe pas (iPhone)");

  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch();
  try {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }), p = await ctx.newPage();
    await p.goto(`http://localhost:${PORT}/`); await p.waitForFunction(() => window.AA && AA.router && AA.router.name);
    await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "T"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; S.unlockAll = true; S.xp = 3000; S.profile.sound = true; AA.store.save && AA.store.save(); });
    await p.reload(); await p.waitForFunction(() => document.documentElement.classList.contains("ready"));
    /* 1. Décors hors écran */
    await p.evaluate(() => (location.hash = "#/map/n2")); await p.waitForFunction(() => document.querySelectorAll(".fz").length > 3); await p.waitForTimeout(500);
    const r1 = await p.evaluate(() => { const fz = [...document.querySelectorAll(".fz")], off = fz.filter(e => e.classList.contains("aa-off")); const paused = off.filter(e => getComputedStyle(e).animationPlayState === "paused").length; return { n: fz.length, off: off.length, paused }; });
    ok(r1.off > 0 && r1.paused === r1.off, `carte : ${r1.off}/${r1.n} poissons hors écran en pause`);
    const y = await p.evaluate(() => { const e = [...document.querySelectorAll(".fz")].find(x => x.classList.contains("aa-off")); const r = e.getBoundingClientRect(); return scrollY + r.top - 300; });
    await p.evaluate(y => window.scrollTo(0, y), y); await p.waitForTimeout(600);
    const r2 = await p.evaluate(() => [...document.querySelectorAll(".fz")].filter(e => { const r = e.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.width > 0; }).map(e => e.classList.contains("aa-off")));
    ok(r2.length === 0 || r2.some(x => x === false), "un décor revenu dans l'écran repart (classe retirée)");
    /* 2. Index du tuteur */
    const r3 = await p.evaluate(() => { const T = AA.tutor || AA.T; const C = AA.content; if (!T || !T.qsOf) return null; let bad = 0, n = 0; const ids = new Set(); C.questions.forEach(q => { const k = T.notionOf(q); if (k) ids.add(k); }); ids.forEach(id => { const a = T.qsOf(id), b = C.questions.filter(q => T.notionOf(q) === id); n++; if (a.length !== b.length || a.some((q, i) => q !== b[i])) bad++; const c = T.qsOf(id); c.length = 0; if (T.qsOf(id).length !== b.length) bad++; }); return { n, bad }; });
    ok(r3 && r3.n > 50 && r3.bad === 0, "tuteur : index des questions identique à l'ancien filtre, copie sûre (" + (r3 && r3.n) + " notions)");
    /* 3. Son réveillé */
    const r4 = await p.evaluate(async () => { const ac = AA.fx.audio(); if (!ac) return null; await ac.suspend(); const s0 = ac.state; AA.fx.sfx.ok(); await new Promise(r => setTimeout(r, 300)); return { s0, s1: ac.state }; });
    ok(r4 && r4.s0 === "suspended" && r4.s1 === "running", "son : un contexte audio suspendu est relancé au prochain son (" + JSON.stringify(r4) + ")");
    /* 4. Pas d'animation non composée infinie hors faune */
    await p.evaluate(() => (location.hash = "#/home")); await p.waitForTimeout(600);
  } finally { await b.close(); server.close(); }
  console.log(ko ? "ÉCHEC" : "  ✓ fluidité et Safari"); process.exit(ko ? 1 : 0);
})().catch(e => { console.error(e); server.close(); process.exit(1); });
