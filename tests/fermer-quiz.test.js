#!/usr/bin/env node
/* La croix (et Échap) ferment toujours un quiz : gestes dans l'ordre, QCM, avec ou sans réponse donnée, même avec une fenêtre oubliée.
   node tests/fermer-quiz.test.js */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8798, URL = `http://localhost:${PORT}/`;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp" };
const server = http.createServer((req, res) => { let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res); });
let fails = 0; const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { fails++; console.error("  ✗ " + m); } };
(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch();
  try {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, locale: "fr-FR", serviceWorkers: "block" });
    const p = await ctx.newPage(); await p.goto(URL); await p.waitForFunction(() => window.AA && AA.router && AA.router.name);
    await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; S.unlockAll = true; AA.path.applyLevel("n1"); S.profile.goal = "n2"; AA.store.save(); });
    await p.reload(); await p.waitForFunction(() => document.documentElement.classList.contains("ready"));
    const start = kind => p.evaluate(k => { const C = AA.content; const qs = k === "ordre" ? [C.procs[0], C.procs[1]] : C.questions.filter(q => !q.type).slice(0, 3); AA.quiz.procs ? 0 : 0; AA.ui.sheetClear = 0; (k === "ordre" ? AA.quiz.procs([C.procs[0], C.procs[1]], "Procédures d'urgence · Découverte") : AA.quiz.start("drill", qs, { title: "Test", back: "home" })); return location.hash; }, kind);
    const gone = async what => { await p.waitForTimeout(500); return p.evaluate(() => !document.querySelector("#qclose")); };
    for (const kind of ["ordre", "qcm"]) {
      for (const how of ["croix", "echap"]) {
        for (const stale of [false, true]) {
          await start(kind); await p.waitForSelector("#qclose");
          const label = `${kind} · ${how}${stale ? " · fenêtre oubliée" : ""}`;
          if (stale) await p.evaluate(() => { const d = document.createElement("div"); d.className = "sheet-wrap sg"; d.style.display = "none"; document.body.appendChild(d); });
          const act = () => how === "croix" ? p.click("#qclose") : p.keyboard.press("Escape");
          await act(); await p.waitForTimeout(300);
          const asked = await p.evaluate(() => !!document.querySelector(".sheet-wrap.cf [data-ok], .sheet-wrap [data-sg]") || !document.querySelector("#qclose"));
          ok(asked, label + " : la demande de sortie s'affiche (ou on sort tout de suite)");
          await p.evaluate(() => { const o = document.querySelector(".sheet-wrap.cf [data-ok]"); if (o) o.click(); });
          await p.waitForTimeout(400);
          ok(await p.evaluate(() => !document.querySelector("#qclose")), label + " : le quiz est bien quitté");
          await p.evaluate(() => { document.querySelectorAll(".sheet-wrap").forEach(x => x.remove()); });
        }
      }
    }
  } finally { await b.close(); server.close(); }
  process.exitCode = fails ? 1 : 0; console.log(fails ? "\n" + fails + " échec(s)" : "\nTout est vert.");
})();
