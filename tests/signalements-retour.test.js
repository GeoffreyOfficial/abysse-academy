#!/usr/bin/env node
/* Boucle de retour des signalements : « Corrigé » automatique et XP de remerciement plafonné.
   node tests/signalements-retour.test.js [dossier de captures] */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8800, APP = `http://localhost:${PORT}/`, SHOTS = process.argv[2];
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml" };
const server = http.createServer((req, res) => { let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res); });
let fails = 0; const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { fails++; console.error("  ✗ " + m); } };
(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch();
  try {
    for (const [name, w, h] of [["mobile-390", 390, 844], ["pc", 1280, 800]]) {
      const ctx = await b.newContext({ viewport: { width: w, height: h }, locale: "fr-FR" }); await ctx.addInitScript(() => { window.AA_NOGUARD = 1; });
      let rejectRef = "";
      await ctx.route("**/abysse-signalements.*/**", r => {
        const refs = new globalThis.URL(r.request().url()).searchParams.get("refs") || "", o = {};
        refs.split(",").forEach(x => { if (x) o[x] = x.split("~")[0] === rejectRef ? { s: "closed", f: "", q: 0 } : { s: "closed", f: "2.66.0", q: 1 }; });
        r.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(o) });
      });
      const p = await ctx.newPage(); await p.goto(APP); await p.waitForFunction(() => window.AA && AA.router && AA.router.name);
      await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; AA.path.applyLevel("n1"); S.profile.goal = "n2"; AA.store.save(); });
      await p.reload(); await p.waitForFunction(() => document.documentElement.classList.contains("ready"));
      const xp0 = await p.evaluate(() => {
        const qs = AA.content.questions.filter(x => x.id && x.c && x.e && !(AA.REPORT.handled || {})[x.id]).slice(0, 6);
        AA.S.reports = qs.map((q, i) => ({ id: "r" + i, d: AA.u.today(), v: "2.65.0", kind: "wrong", type: "question", ref: q.id, qid: q.id, label: "Une question · test " + i, note: "", status: "sent" }));
        AA.store.save(); return AA.S.xp || 0;
      });
      rejectRef = await p.evaluate(() => AA.S.reports[4].qid);
      const n = await p.evaluate(() => AA.reportsStatus());
      const R = await p.evaluate(() => ({ r: AA.S.reports.map(r => ({ x: !!r.xpd, f: r.fix && r.fix.f, s: r.fix && r.fix.s })), cap: AA.S.repXp.n, xp: AA.S.xp || 0 }));
      ok(R.r[0].f === "2.66.0" && R.r[0].s === "closed", name + " : statut « corrigé en 2.66.0 » reçu");
      ok(R.cap === 3 && R.r.filter(r => r.x).length === 3, name + " : XP plafonné à 3 remerciements par jour");
      ok(R.xp - xp0 === 45, name + " : +45 XP au total (3 × 15)");
      ok(R.r[4].s === "closed" && !R.r[4].f && !R.r[4].x, name + " : fermée sans « fondé » = examiné, pas d'XP");
      await p.evaluate(() => AA.router.go("reports")); await p.waitForSelector(".rep-item");
      const txt = await p.evaluate(() => document.body.innerText); if (process.env.DBG) console.log(txt);
      ok(/Corrigé en 2\.66\.0/.test(txt) && /\+15 XP/.test(txt) && /Examiné/i.test(txt), name + " : écran « Mes signalements » affiche Corrigé, +15 XP et Examiné");
      await p.evaluate(() => AA.reportsStatus());
      const xp2 = await p.evaluate(() => AA.S.xp || 0); ok(xp2 - xp0 === 45, name + " : pas de double XP");
      if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); await p.evaluate(() => window.scrollTo(0, 0)); await p.screenshot({ path: path.join(SHOTS, "mes-signalements-" + name + ".png") }); }
      await ctx.close();
    }
  } finally { await b.close(); server.close(); }
  process.exitCode = fails ? 1 : 0; console.log(fails ? "\n" + fails + " échec(s)" : "\nTout est vert.");
})();
