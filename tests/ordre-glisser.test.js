#!/usr/bin/env node
/* Questions « gestes dans l'ordre » : glisser-déposer (souris, doigt via poignée), clavier, tap pour retirer.
   node tests/ordre-glisser.test.js */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8799, URL = `http://localhost:${PORT}/`;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp" };
const server = http.createServer((req, res) => { let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res); });
let fails = 0; const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { fails++; console.error("  ✗ " + m); } };
(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch();
  try {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, locale: "fr-FR", serviceWorkers: "block" });
    const p = await ctx.newPage(); p.on("pageerror", e => { fails++; console.error("  ✗ erreur page : " + e.message); });
    await p.goto(URL); await p.waitForFunction(() => window.AA && AA.router && AA.router.name);
    await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; S.unlockAll = true; AA.path.applyLevel("n1"); S.profile.goal = "n2"; AA.store.save(); });
    await p.reload(); await p.waitForFunction(() => document.documentElement.classList.contains("ready"));
    await p.evaluate(() => { const C = AA.content; AA.quiz.procs([C.procs[0], C.procs[1]], "Test ordre"); });
    await p.waitForSelector("#ord .ord-pool .ord-it");
    const texts = () => p.$$eval("#ord .ord-seq .ord-it span", a => a.map(x => x.textContent));
    for (let i = 0; i < 4; i++) await p.click("#ord .ord-pool .ord-it");
    const t0 = await texts(); ok(t0.length === 4, "4 gestes choisis");
    await p.evaluate(() => { const l = document.querySelector("#ord .ord-seq"); window.scrollTo(0, window.scrollY + l.getBoundingClientRect().top - 200); });
    const box = async i => (await (await p.$$("#ord .ord-seq .ord-it"))[i].boundingBox());
    /* souris : glisser le 1er sous le 3e */
    let a = await box(0), c = await box(3);
    await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await p.mouse.down();
    await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2 + 15, { steps: 3 });
    await p.mouse.move(c.x + c.width / 2, c.y + c.height + 6, { steps: 10 });
    ok(JSON.stringify(await p.$$eval("#ord .ord-seq .ord-it b", n => n.map(x => x.textContent))) === '["1","2","3","4"]', "numéros renumérotés pendant le glisser");
    await p.mouse.up();
    const t1 = await texts(); ok(t1.join("|") === [t0[1], t0[2], t0[3], t0[0]].join("|"), "souris : 1er geste glissé en dernier");
    ok(t1.length === 4, "le glisser ne retire rien (pas de clic parasite)");
    /* doigt : poignée du 4e vers le haut */
    const g = await p.$eval("#ord .ord-seq li:nth-child(4) .ord-grip", e => { const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
    const top = await p.$eval("#ord .ord-seq li:nth-child(1) .ord-it", e => e.getBoundingClientRect().y + 4);
    const cdp = await ctx.newCDPSession(p), tp = (type, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x: g.x, y }] });
    await tp("touchStart", g.y); for (let k = 1; k <= 8; k++) await tp("touchMove", g.y + (top - g.y) * k / 8); await tp("touchEnd");
    await p.waitForTimeout(150);
    const t2 = await texts(); ok(t2.join("|") === [t1[3], t1[0], t1[1], t1[2]].join("|"), "doigt : poignée, 4e geste remonté en 1er");
    /* doigt : appui long sur le texte, puis glisser le 1er vers le bas */
    const bd = await box(0), bl = await box(3), tx = bd.x + bd.width / 2;
    const tq = (type, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x: tx, y }] });
    await tq("touchStart", bd.y + bd.height / 2); await p.waitForTimeout(450);
    for (let k = 1; k <= 10; k++) await tq("touchMove", bd.y + bd.height / 2 + (bl.y + bl.height + 6 - bd.y - bd.height / 2) * k / 10);
    await tq("touchEnd"); await p.waitForTimeout(150);
    const t2b = await texts(); ok(t2b.join("|") === [t2[1], t2[2], t2[3], t2[0]].join("|"), "doigt : appui long sur la ligne, glissé en dernier");
    await p.evaluate(() => 0);
    /* clavier */
    await p.focus("#ord .ord-seq li:nth-child(1) .ord-it"); await p.keyboard.press("ArrowDown");
    const t3 = await texts(); ok(t3[1] === t2b[0] && t3[0] === t2b[1], "clavier : flèche bas descend le geste");
    ok(await p.evaluate(() => document.activeElement && document.activeElement.dataset.s) === "1", "le focus suit le geste");
    /* tap = retire encore ; tap poignée = rien */
    await p.click("#ord .ord-seq li:nth-child(1) .ord-grip"); ok((await texts()).length === 4, "tap sur la poignée : rien");
    await p.click("#ord .ord-seq li:nth-child(2) .ord-it span"); ok((await texts()).length === 3, "tap sur un geste choisi : retiré");
  } finally { await b.close(); server.close(); }
  if (fails) { console.error(`\n${fails} échec(s)`); process.exit(1); }
  console.log("\nOK");
})();
