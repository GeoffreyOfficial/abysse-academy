#!/usr/bin/env node
/* Envoi différé des signalements : file locale hors réseau, renvoi automatique au retour du réseau, sans doublon.
   node tests/signalements-file.test.js [dossier de captures] */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8801, APP = `http://localhost:${PORT}/`, SHOTS = process.argv[2];
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml" };
const server = http.createServer((req, res) => { let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res); });
let fails = 0; const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { fails++; console.error("  ✗ " + m); } };
(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch();
  try {
    for (const [name, w, h] of [["mobile-390", 390, 844], ["pc", 1280, 800]]) {
      const ctx = await b.newContext({ viewport: { width: w, height: h }, locale: "fr-FR" }); await ctx.addInitScript(() => { window.AA_NOGUARD = 1; });
      let down = false; const got = []; await ctx.route("**/abysse-signalements.*/**", r => { if (down) return r.abort("internetdisconnected"); const rq = r.request(); if (rq.method() === "POST") got.push(...JSON.parse(rq.postData()).reports.map(x => x.id)); r.fulfill({ status: 200, body: "ok", headers: { "access-control-allow-origin": "*" } }); });
      const p = await ctx.newPage(); await p.goto(APP); await p.waitForFunction(() => window.AA && AA.router && AA.router.name);
      await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; AA.path.applyLevel("n1"); S.profile.goal = "n2"; AA.store.save(); });
      await p.reload(); await p.waitForFunction(() => document.documentElement.classList.contains("ready"));
      await p.evaluate(() => { const q = AA.content.questions.find(x => x.id && x.c && x.e); AA.S.reports = [{ id: "off1", d: AA.u.today(), v: AA.VERSION, kind: "wrong", type: "question", ref: q.id, qid: q.id, label: "Une question · hors réseau", note: "test", status: "new" }]; AA.store.save(); });
      down = true; await ctx.setOffline(true);
      const res = await p.evaluate(() => AA.reportsSend(AA.S.reports));
      ok(res.k === "fail" && /enregistré/i.test(res.text), name + " : sans réseau, message clair « enregistré »");
      ok(await p.evaluate(() => AA.S.reports[0].status === "queued"), name + " : signalement mis en file (queued)");
      await p.evaluate(() => AA.router.go("reports")); await p.waitForSelector(".rep-item");
      ok(/réseau/i.test(await p.evaluate(() => document.querySelector(".rep-item").innerText)), name + " : état « envoi dès que tu as du réseau » visible dans Mes signalements");
      await p.waitForTimeout(900); if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); await p.screenshot({ path: require("path").join(SHOTS, "en-attente-" + name + ".png") }); }
      ok(got.length === 0, name + " : rien envoyé tant qu'il n'y a pas de réseau");
      down = false; await ctx.setOffline(false);
      await p.evaluate(() => { window.dispatchEvent(new Event("online")); window.dispatchEvent(new Event("online")); });   /* deux déclenchements : pas de doublon */
      await p.waitForFunction(() => AA.S.reports[0].status === "sent", null, { timeout: 8000 });
      ok(got.length === 1 && got[0] === "off1", name + " : envoyé une seule fois au retour du réseau");
      await p.evaluate(() => AA.reportsFlush(true)); ok(got.length === 1, name + " : aucun renvoi d'un signalement déjà envoyé");
      await ctx.close();
    }
  } finally { await b.close(); server.close(); }
  process.exitCode = fails ? 1 : 0; console.log(fails ? "\n" + fails + " échec(s)" : "\nTout est vert.");
})();
