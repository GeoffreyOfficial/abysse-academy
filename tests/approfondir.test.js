#!/usr/bin/env node
/* =====================================================================
   Abysse Academy · partie « Approfondir » (2.43.4)
   - aucun cours n'a une partie Approfondir vide (sinon : ne pas afficher l'onglet) ;
   - un cours SANS Approfondir : pas d'onglet, l'adresse /approfondir retombe sur
     l'essentiel, et lire l'essentiel suffit : pas de « À approfondir », cours
     « Cours lu », maîtrise possible, badge « Plus profond » atteignable.
   node tests/approfondir.test.js
   ===================================================================== */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8801, URL = `http://localhost:${PORT}/`;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
});

let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log("  ✗ " + m); } };
(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch();
  try {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.addInitScript(() => { window.AA_NOGUARD = 1; });
    const p = await ctx.newPage(); const errs = []; p.on("pageerror", e => errs.push(e.message));
    await p.goto(URL); await p.waitForFunction(() => window.AA && AA.router && document.documentElement.classList.contains("ready"));
    const empty = await p.evaluate(() => AA.content.modules.filter(m => !String(m.approfondir || "").replace(/<[^>]+>/g, "").trim() || String(m.approfondir).replace(/<[^>]+>/g, "").trim().length < 150).map(m => m.id));
    ok(!empty.length, "cours à Approfondir vide ou presque : " + empty.join(", "));
    /* Cours rendu volontairement sans Approfondir. */
    await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; AA.path.applyLevel("n1"); S.profile.goal = "n2"; AA.store.save(true); });
    const id = await p.evaluate(() => { const m = AA.content.modules.find(x => AA.game.unlocked(x)) || AA.content.modules[0]; m.approfondir = ""; AA.S.read[m.id] = { e: AA.u.today() }; return m.id; });
    await p.evaluate(i => { location.hash = "#/lesson/" + i + "/approfondir"; }, id);
    await p.waitForTimeout(800); if (process.env.DBG) console.log(await p.evaluate(() => location.hash + " | " + AA.router.name + " | " + document.body.innerText.slice(0, 200)));
    await p.waitForSelector(".lesson-tabs");
    const tabs = await p.$$eval(".lesson-tabs [data-tab]", e => e.map(x => x.dataset.tab));
    ok(!tabs.includes("approfondir") && tabs.includes("essentiel"), "onglet Approfondir affiché pour un cours sans Approfondir : " + tabs);
    ok(await p.$eval('.lesson-tabs [aria-pressed="true"]', e => e.dataset.tab !== "approfondir") && !(await p.$(".lesson-body .empty")), "l'adresse /approfondir affiche une partie vide");
    const r = await p.evaluate(i => ({ todo: !!AA.tutor.deepTodo(i), stage: AA.tutor.stage(i), steps: !!AA.tutor.steps(i).deepTodo, chips: /todo|À approfondir/.test(AA.tutor.stageChips(i)) }), id);
    ok(!r.todo && !r.steps && !r.chips, "« À approfondir » proposé pour un cours sans Approfondir");
    ok(r.stage !== "essential" && r.stage !== "new", "étape du cours sans Approfondir : " + r.stage);
    /* Badge « Plus profond » : l'objectif ne dépasse jamais le nombre de cours qui ont un Approfondir. */
    const met = await p.evaluate(() => { AA.content.modules.forEach(m => { if (String(m.approfondir || "").trim()) AA.S.read[m.id] = Object.assign({}, AA.S.read[m.id], { a: AA.u.today() }); }); return AA.game.met({ k: "deep", n: 9999 }); });
    ok(met, "badge « Approfondir » inatteignable quand tous les Approfondir existants sont lus");
    ok(errs.length === 0, "erreur JavaScript : " + errs[0]);
  } finally { await b.close(); server.close(); }
  console.log(fails ? "ÉCHEC" : `  ✓ ${checks} vérifications`); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
