#!/usr/bin/env node
/* =====================================================================
   Abysse Academy · balayage visuel
   Chaque écran et chaque cours (tous les onglets), à toutes les largeurs
   (280 px → 4K) et aux tailles de texte extrêmes : aucun débordement
   horizontal, aucune erreur, aucun texte « undefined/NaN ».
   node tests/sweep.test.js [rapide]
   ===================================================================== */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8792, URL = `http://localhost:${PORT}/`;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
});
const FAST = process.argv[2] === "rapide";
const SCREENS = ["home", "map/n2", "map/n4", "train", "reviser", "examens", "express", "calculs", "flash", "lab", "sim", "pc", "scen", "scen/s1", "calc", "tables", "profile", "club", "settings", "cours", "cours/n3", "progres", "progres/n3", "moniteur", "search/palier", "jeux", "jeux/n2", "aquarium", "quests", "story", "boss/n2", "boss/n1", "map/decouverte", "map/n3", "fiches/e2/e2-evaluer", "palier", "chasse", "signes", "sauvetage", "incident", "story/n2-guidee", "story/n2-fosse", "collection", "notes", "lesson/pression/moniteur", "gardien/pression", "paires", "vraifaux", "glossary", "mistakes", "backup", "parcours", "cursus", "cursus/e2", "carnet", "examen", "examen/n3/quick", "fiches/n2", "brief", "brief/gp", "brief/auto", "succ", "succ/go", "reports", "sources", "valider"];
const CASES = FAST ? [[280, 1.4], [390, 1], [1440, 1.25]] : [[280, 1], [280, 1.4], [360, 1.25], [390, 1.4], [600, 1.4], [884, 1.4], [1024, 1], [1440, 1.4], [3840, 1]];

(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch(); const bad = [], errs = []; let n = 0;
  try {
    /* Les largeurs tournent en parallèle (SWEEP_JOBS=1 pour les enchaîner). */
    const JOBS = Math.max(1, +process.env.SWEEP_JOBS || Math.min(4, require("os").cpus().length)); let k = 0;
    const one = async ([w, ts]) => {
      const ctx = await b.newContext({ viewport: { width: w, height: 800 } }); await ctx.addInitScript(() => { window.AA_NOGUARD = 1; }); const p = await ctx.newPage();
      p.on("pageerror", e => errs.push(`${w}px ${e.message}`));
      await p.goto(URL); await p.waitForFunction(() => window.AA && AA.router && AA.router.name);
      await p.evaluate(ts => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Balayage"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; S.unlockAll = true; S.profile.textSize = ts; S.profile.motion = false; S.profile.examDate = AA.u.addDays(30); S.days = Array.from({ length: 120 }, (_, i) => AA.u.addDays(-i)).reverse(); S.xp = 123456; S.nb = { a: { id: "a", txt: "Une très longue note de test sans espaces aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa et des mots", ref: { k: "lesson", m: "pression", sec: "Les trois pressions" }, quote: "Pression atmosphérique : le poids de l’air", pin: true, c: 1, t: 2 }, b: { id: "b", txt: "Note de question", ref: { k: "q", q: "pression-1", m: "pression" }, c: 1, t: 3 }, c: { id: "c", txt: "Libre", c: 1, t: 4 } }; AA.store.save(); }, ts);
      await p.reload(); await p.waitForFunction(() => document.documentElement.classList.contains("ready"));
      const lessons = await p.evaluate(() => AA.content.modules.map(m => m.id));
      const routes = SCREENS.concat(FAST && w > 300 ? [] : lessons.flatMap(id => [`lesson/${id}/essentiel`, `lesson/${id}/approfondir`, `lesson/${id}/memo`]));
      for (const r of routes) {
        await p.evaluate(r => new Promise(res => { const go = () => requestAnimationFrame(() => requestAnimationFrame(res)); addEventListener("hashchange", go, { once: true }); setTimeout(res, 400); location.hash = "#/" + r; }), r); if (r.startsWith("map")) await p.waitForTimeout(300); n++;
        const res = await p.evaluate(() => {
          const W = innerWidth, over = document.documentElement.scrollWidth - W, out = [];
          if (over > 1) document.querySelectorAll("#view *").forEach(e => { const rc = e.getBoundingClientRect(); if (rc.right > W + 1 && out.length < 2 && !e.closest(".tbl, .ttable, pre, .diagram")) out.push(e.tagName.toLowerCase() + "." + [...e.classList].slice(0, 2).join(".") + "(+" + Math.round(rc.right - W) + ")"); });
          const txt = (document.querySelector("#view") || {}).innerText || "";
          const items = [...document.querySelectorAll("#topbar .brand, #topbar .pill, #topbar .iconbtn, #topbar button")].filter(e => e.getBoundingClientRect().width > 0).map(e => [e, e.getBoundingClientRect()]);
          let clash = "";
          items.forEach(([a, ra], i) => items.slice(i + 1).forEach(([c, rc]) => { if (!clash && !a.contains(c) && !c.contains(a) && ra.left < rc.right - 2 && rc.left < ra.right - 2 && ra.top < rc.bottom - 2 && rc.top < ra.bottom - 2) clash = (a.className || a.tagName) + " / " + (c.className || c.tagName); }));
          if (clash) out.push("barre du haut : " + clash);
          return { over: clash ? Math.max(over, 2) : over, out: out.join(" "), nan: /\bNaN\b|\bundefined\b|\[object Object\]/.test(txt), name: AA.router.name };
        });
        if (res.over > 1) bad.push(`${r} à ${w}px, texte ×${ts} : +${res.over}px ${res.out}`);
        if (res.nan) bad.push(`${r} à ${w}px : « NaN/undefined » affiché`);
      }
      /* Flashcards : le tirage est aléatoire, on teste donc toujours les cartes aux textes les plus longs (mot le plus long, puis texte entier). */
      const longs = await p.evaluate(() => { const sc = c => Math.max(...(c.f + " " + c.b).split(/\s+/).map(x => x.length)) * 1000 + c.f.length + c.b.length; return AA.content.cards.slice().sort((a, b) => sc(b) - sc(a)).slice(0, 12).map(c => c.id).concat(["c15", "x4-m1", "x6-e2-com-2"]); });
      for (const id of [...new Set(longs)]) {
        for (const side of ["front", "back"]) {
          const r = await p.evaluate(([id, side]) => new Promise(res => { const c = AA.content.cards.find(x => x.id === id); if (!c) return res(null); AA.ctx.flash = { mid: "", deck: [c], i: 0, flipped: side === "back", done: 0, all: true }; const go = () => requestAnimationFrame(() => requestAnimationFrame(() => { const f = document.querySelector("#fc ." + (side === "back" ? "back" : "front")); if (!f) return res(null); const W = innerWidth, b = f.getBoundingClientRect(); res({ over: document.documentElement.scrollWidth - W, inner: f.scrollWidth - f.clientWidth, right: Math.round(b.right - W) }); })); if (location.hash === "#/flash") { AA.router.refresh(); go(); } else { addEventListener("hashchange", go, { once: true }); location.hash = "#/flash"; } }), [id, side]);
          n++; if (r && (r.over > 1 || r.inner > 1 || r.right > 1)) bad.push(`flash ${id} (${side}) à ${w}px, texte ×${ts} : +${Math.max(r.over, r.inner, r.right)}px`);
        }
      }
      await ctx.close();
    };
    await Promise.all(Array.from({ length: Math.min(JOBS, CASES.length) }, async () => { while (k < CASES.length) await one(CASES[k++]); }));
  } finally { await b.close(); server.close(); }
  bad.forEach(x => console.error("  ✗ " + x)); [...new Set(errs)].slice(0, 10).forEach(x => console.error("  ✗ erreur JS " + x));
  console.log(`\n${n} écrans vérifiés. ${bad.length + errs.length ? bad.length + errs.length + " problème(s)." : "Tout est vert."}`);
  process.exit(bad.length + errs.length ? 1 : 0);
})().catch(e => { console.error(e); server.close(); process.exit(1); });
