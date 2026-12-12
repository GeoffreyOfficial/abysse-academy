#!/usr/bin/env node
/* Changer d'onglet d'un cours (À retenir, À approfondir…) garde la position de défilement ; la croix de la pastille de synchro est assez grande (44 px).
   node tests/onglet-cours-defilement.test.js */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8827, URL = `http://localhost:${PORT}/`;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
});


let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log("  ✗ " + m); } };
(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch();
  try {
    const ctx = await b.newContext({ viewport: { width: 390, height: 700 } });
    await ctx.addInitScript(() => { window.AA_NOGUARD = 1; });
    const p = await ctx.newPage(); const errs = []; p.on("pageerror", e => errs.push(e.message));
    await p.goto(URL); await p.waitForFunction(() => window.AA && AA.router && document.documentElement.classList.contains("ready"));
    const id = await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; AA.path.applyLevel("n1"); S.profile.goal = "n2"; const m = AA.content.modules.find(x => AA.game.unlocked(x) && x.approfondir) || AA.content.modules[0]; return m.id; });
    await p.evaluate(i => { location.hash = "#/lesson/" + i; }, id);
    await p.waitForSelector(".lesson-tabs [data-tab='approfondir']");
    await p.evaluate(() => { document.body.style.minHeight = "4000px"; window.scrollTo(0, 400); });
    await p.waitForFunction(() => scrollY > 300);
    const y0 = await p.evaluate(() => scrollY);
    await p.evaluate(() => document.querySelector(".lesson-tabs [data-tab='approfondir']").click());
    await p.waitForFunction(() => /approfondir/.test(location.hash));
    await p.waitForFunction(() => document.querySelector(".lesson-tabs [data-tab='approfondir'][aria-pressed='true']"));
    await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    const y1 = await p.evaluate(() => scrollY);
    ok(y1 > 0 && Math.abs(y1 - y0) < 80, "changer d'onglet remonte la page (avant " + y0 + ", après " + y1 + ")");
    const sz = await p.evaluate(() => { const d = document.createElement("div"); d.className = "sync-pastille"; d.innerHTML = '<button class="sp-x">×</button>'; document.body.appendChild(d); const r = d.querySelector(".sp-x").getBoundingClientRect(); return [r.width, r.height]; });
    ok(sz[0] >= 44 && sz[1] >= 44, "croix de la pastille trop petite : " + sz);
    ok(!errs.length, "erreur JS : " + errs[0]);
  } finally { await b.close(); server.close(); }
  console.log(fails ? "ÉCHEC" : "  ✓ onglets du cours : défilement conservé, croix 44 px"); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
