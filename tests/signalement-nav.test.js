#!/usr/bin/env node
/* Signalement : chaque écran de jeu affiche « Signaler », et le bouton ouvre la feuille et enregistre une référence.
   node tests/signalement-nav.test.js */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8797, URL = `http://localhost:${PORT}/`;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => { let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); } res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res); });
let fails = 0; const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { fails++; console.error("  ✗ " + m); } };
(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch(), errs = [];
  try {
    const ctx = await b.newContext({ viewport: { width: 360, height: 740 }, locale: "fr-FR" }); await ctx.addInitScript(() => { window.AA_NOGUARD = 1; });
    const p = await ctx.newPage(); p.on("pageerror", e => errs.push(e.message));
    await p.goto(URL); await p.waitForFunction(() => window.AA && AA.router && AA.router.name);
    await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; AA.path.applyLevel("n1"); S.profile.goal = "n2"; S.xp = 500; AA.store.save(true); });
    await p.reload(); await p.waitForFunction(() => document.documentElement.classList.contains("ready"));
    const info = await p.evaluate(() => ({ screens: AA.REPORT_SCREENS, story: AA.content.stories[0].id, scen: AA.content.scenarios[0].id, mod: AA.content.modules[0].id, world: AA.content.modules[0].world }));
    const ARGS = { story: "story/" + info.story, scen: "scen/" + info.scen, gardien: "gardien/" + info.mod, boss: "boss/" + info.world };
    for (const name of info.screens) {
      const route = ARGS[name] || name;
      await p.evaluate(([r, n]) => { AA.S.reports = []; if (n === "quiz") AA.quiz.five(); else location.hash = "#/" + r; }, [route, name]);
      await p.waitForTimeout(500);
      const got = await p.evaluate(() => AA.router.name);
      if (got !== name) { ok(false, "« " + name + " » inaccessible dans le test (redirigé vers " + got + ")"); continue; }
      ok(await p.evaluate(() => !!document.querySelector("#view .rep-btn")), "« " + name + " » : bouton Signaler présent");
      const w = await p.evaluate(() => { const e = document.querySelector("#view .rep-btn"), r = e.getBoundingClientRect(); return [r.right, document.documentElement.scrollWidth]; });
      ok(w[0] <= 360 && w[1] <= 361, "« " + name + " » : bouton visible à 360 px sans débordement");
      await p.evaluate(() => document.querySelector("#view .rep-btn").click()); await p.waitForSelector("#repok", { timeout: 3000 }).catch(() => {});
      const opened = await p.$("#repok"); ok(!!opened, "« " + name + " » : la feuille s'ouvre");
      if (opened) { await p.click("#repok"); const r = await p.evaluate(() => AA.S.reports[0]); ok(r && r.ref && r.text, "« " + name + " » : signalement enregistré (" + (r && r.ref) + ")"); await p.evaluate(() => document.querySelector(".sheet .closebtn, .sheet [data-close]") && document.querySelector(".sheet .closebtn, .sheet [data-close]").click()); }
      await p.evaluate(() => { document.querySelectorAll(".sheet, .sheet-back, .scrim").forEach(x => x.remove()); });
    }
    ok(errs.length === 0, "aucune erreur JavaScript" + (errs.length ? " : " + errs[0] : ""));
  } finally { await b.close(); server.close(); }
  process.exitCode = fails ? 1 : 0; console.log(fails ? "\n" + fails + " échec(s)" : "\nTout est vert.");
})();
