#!/usr/bin/env node
/* « Recommencer » en fin de quiz relance vraiment le quiz (défi éclair de 3 questions).
   node tests/recommencer-quiz.test.js */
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
    const p = await ctx.newPage(); await p.goto(URL); await p.waitForFunction(() => window.AA && AA.router && AA.router.name);
    await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; S.unlockAll = true; AA.path.applyLevel("n1"); S.profile.goal = "n2"; AA.store.save(); });
    await p.reload(); await p.waitForFunction(() => document.documentElement.classList.contains("ready"));
    await p.evaluate(() => { Math.random = () => 0.99; });
    const finish = async () => {
      for (let i = 0; i < 60 && !(await p.$("#again")); i++) {
        await p.evaluate(() => { const nx = document.querySelector("#nextq"); if (nx) return nx.click(); const bt = document.querySelector(".choice[data-ci]:not([disabled])"); bt && bt.click(); });
        await p.waitForTimeout(120);
      }
      return !!(await p.$("#again"));
    };
    const cases = {
      eclair: () => { const m = AA.content.modules.find(x => x.quiz.filter(q => q.lvl !== 2).length >= 3 && x.quiz.filter(q => q.lvl !== 2).every(q => !q.type)); AA.tutor.eclair(m.id); },
    };
    for (const [mode, go] of Object.entries(cases)) {
      await p.evaluate(go); await p.waitForSelector("#qclose");
      const ids = await p.evaluate(() => AA.ctx.items.map(i => i.q.id).join());
      ok(await finish(), mode + " : l'écran de fin s'affiche");
      await p.click("#again"); await p.waitForTimeout(600); await p.waitForSelector("#qclose");
      const st = await p.evaluate(() => ({ idx: AA.ctx.idx, n: AA.ctx.items.length, mode: AA.ctx.mode, ans: AA.ctx.answers.length, ids: AA.ctx.items.map(i => i.q.id).join() }));
      ok(st.mode === mode && st.idx === 0 && st.ans === 0, mode + " : Recommencer relance le quiz au début (mode " + st.mode + ", question " + st.idx + ")");
      ok(st.ids === ids, mode + " : mêmes " + st.n + " questions");
    }
  } finally { await b.close(); server.close(); }
  process.exitCode = fails ? 1 : 0; console.log(fails ? "\n" + fails + " échec(s)" : "\nTout est vert.");
})();
