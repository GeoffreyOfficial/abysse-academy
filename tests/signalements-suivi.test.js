#!/usr/bin/env node
/* Signalements : relecture, modification, détection de mise à jour, sélection d'un passage de cours.
   node tests/signalements-suivi.test.js */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8798, URL = `http://localhost:${PORT}/`;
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
    /* 1. signalement d'une question puis d'un passage de cours */
    const qid = await p.evaluate(() => { const q = AA.content.questions.find(x => x.id && x.c && x.e); AA.S.reports = []; AA.report({ type: "question", q, mode: "quiz" }); return q.id; });
    await p.waitForSelector("#repok"); await p.fill("#repn", "ma remarque"); await p.click("#repok");
    let r = await p.evaluate(() => AA.S.reports[0]); ok(r && r.qid === qid && r.h, "signalement de question enregistré avec l'empreinte du contenu");
    await p.evaluate(() => document.querySelectorAll(".sheet, .sheet-wrap, .sheet-back, .scrim").forEach(x => x.remove()));
    ok(await p.evaluate(() => AA.reportsChanged().length === 0), "rien n'a changé : pas de notification");
    /* 2. le contenu change (nouvelle version de l'appli) → détecté, visible dans la liste */
    await p.evaluate(id => { AA.content.qById[id].e += " (corrigé)"; }, qid);
    ok(await p.evaluate(() => AA.reportsChanged().length === 1), "la question corrigée est détectée");
    await p.evaluate(() => { location.hash = "#/reports"; }); await p.waitForSelector(".rep-item");
    ok(await p.evaluate(() => /Mis à jour/.test(document.querySelector(".rep-item").innerText) && !!document.querySelector(".rep-item details")), "la liste affiche « Mis à jour » et la version actuelle");
    /* 3. modifier le signalement : remplace l'ancien, note préremplie */
    await p.click("[data-rupd]"); await p.waitForSelector("#repok");
    ok(await p.evaluate(() => document.querySelector("#repn").value === "ma remarque"), "la feuille de modification est préremplie");
    await p.fill("#repn", "toujours faux"); await p.click("#repok");
    r = await p.evaluate(() => ({ n: AA.S.reports.length, note: AA.S.reports[0].note, ch: AA.reportsChanged().length }));
    ok(r.n === 1 && r.note === "toujours faux" && r.ch === 0, "le signalement est remplacé (pas de doublon) et n'est plus « à jour »");
    await p.evaluate(() => document.querySelectorAll(".sheet, .sheet-wrap, .sheet-back, .scrim").forEach(x => x.remove()));
    /* 4. suppression */
    await p.click("[data-rdel]"); ok(await p.evaluate(() => AA.S.reports.length === 0), "suppression d'un signalement");
    /* 5. cours : sélection d'un passage */
    const mod = "n3-gaz";
    await p.evaluate(m => { location.hash = "#/lesson/" + m + "/essentiel"; }, mod); await p.waitForSelector(".prose p");
    await p.evaluate(() => { const e = Array.from(document.querySelectorAll(".prose p")).find(x => x.innerText.length > 40), g = getSelection(), rg = document.createRange(); rg.selectNodeContents(e); g.removeAllRanges(); g.addRange(rg); });
    await p.waitForSelector(".rep-sel", { timeout: 3000 }).catch(() => {});
    ok(!!(await p.$(".rep-sel")), "sélection dans le cours : bouton « Signaler ce passage »");
    await p.evaluate(() => document.querySelector(".rep-sel").click()); await p.waitForSelector("#repok");
    ok(await p.evaluate(() => !!document.querySelector(".rep-quote")), "le passage cité est montré dans la feuille");
    await p.click("#repok"); r = await p.evaluate(() => AA.S.reports[0]);
    ok(r && r.quote && r.quote.length <= 300 && r.type === "lesson", "passage enregistré (" + (r && r.quote.length) + " car.)");
    const c = await p.evaluate(() => JSON.stringify(AA.S.reports[0]).length); ok(c < 4000, "signalement local léger (" + c + " octets)");
    ok(errs.length === 0, "aucune erreur JavaScript" + (errs.length ? " : " + errs[0] : ""));
  } finally { await b.close(); server.close(); }
  process.exitCode = fails ? 1 : 0; console.log(fails ? "\n" + fails + " échec(s)" : "\nTout est vert.");
})();
