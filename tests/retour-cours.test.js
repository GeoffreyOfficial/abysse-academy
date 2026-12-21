#!/usr/bin/env node
/* 👍/👎 « Ce cours était clair ? » et journal d'erreurs joint aux signalements.
   node tests/retour-cours.test.js [dossier de captures] */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8799, URL = `http://localhost:${PORT}/`, SHOTS = process.argv[2];
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml" };
const server = http.createServer((req, res) => { let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res); });
let fails = 0; const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { fails++; console.error("  ✗ " + m); } };
(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch();
  try {
    for (const [name, w, h] of [["mobile-390", 390, 844], ["pc", 1280, 800]]) {
      const ctx = await b.newContext({ viewport: { width: w, height: h }, locale: "fr-FR" }); await ctx.addInitScript(() => { window.AA_NOGUARD = 1; });
      const posts = []; await ctx.route("**/abysse-signalements.*/**", r => { if (r.request().method() !== "POST") return r.fulfill({ status: 200, contentType: "application/json", body: '{"sitekey":""}' }); posts.push(JSON.parse(r.request().postData())); r.fulfill({ status: 200, body: "ok" }); });
      const p = await ctx.newPage(); await p.goto(URL); await p.waitForFunction(() => window.AA && AA.router && AA.router.name);
      await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; AA.path.applyLevel("n1"); S.profile.goal = "n2"; AA.store.save(); });
      await p.reload(); await p.waitForFunction(() => document.documentElement.classList.contains("ready"));
      const mid = await p.evaluate(() => AA.content.modules.find(m => m.world === "n2").id);
      await p.evaluate(m => AA.router.go("lesson/" + m), mid); await p.waitForSelector("[data-thumb=down]");
      await p.evaluate(() => { setTimeout(() => { throw new Error("erreur de test"); }, 0); }); await p.waitForTimeout(100);
      await p.click("[data-thumb=down]"); await p.waitForFunction(() => document.querySelector("[data-thumbmsg]").textContent);
      ok(posts.length === 1 && posts[0].reports[0].kind === "flou" && posts[0].reports[0].ref === mid, name + " : 👎 envoyé au Worker (motif flou, cours " + mid + ")");
      ok(/^[0-9a-f]{24}$/.test(posts[0].dev) && posts[0].hp === "" && posts[0].ts === "", name + " : appareil, champ piège vide, pas de jeton quand Turnstile est désactivé");
      ok(await p.evaluate(m => AA.S.thumbs[m].v === -1 && AA.S.thumbs[m].sent, mid), name + " : vote gardé et marqué envoyé");
      ok(await p.evaluate(() => document.querySelector("[data-thumb=down]").getAttribute("aria-pressed") === "true"), name + " : bouton actif");
      const el = await p.$(".thumbs"); await el.scrollIntoViewIfNeeded();
      if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); await p.screenshot({ path: path.join(SHOTS, "cours-clair-" + name + ".png") }); }
      await p.evaluate(m => { AA.S.reports = []; AA.report({ type: "lesson", m, tab: "essentiel" }); }, mid); await p.waitForSelector("#repok"); await p.click("#repok"); await p.click("#repnow");
      await p.waitForFunction(() => document.querySelector("#repmsg2").textContent);
      const rp = posts[posts.length - 1].reports[0];
      ok(rp.kind === "wrong" && Array.isArray(rp.errs) && rp.errs.some(e => /erreur de test/.test(e.m)), name + " : signalement avec les dernières erreurs JS");
      await ctx.close();
    }
  } finally { await b.close(); server.close(); }
  process.exitCode = fails ? 1 : 0; console.log(fails ? "\n" + fails + " échec(s)" : "\nTout est vert.");
})();
