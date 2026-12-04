#!/usr/bin/env node
/* =====================================================================
   Abysse Academy · chevauchements (2.5)
   Sur chaque écran, en petit mobile avec gros texte, en mobile clair et
   sur PC : aucun bouton, titre, texte ou barre ne doit en recouvrir un
   autre. Une série « à reprendre » est créée pour tester la carte de
   l'accueil. Les schémas, décors et animations sont ignorés.
   node tests/overlap.test.js [rapide]
   ===================================================================== */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8794, URL = `http://localhost:${PORT}/`;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
});
const FAST = process.argv[2] === "rapide";
const SCREENS = ["home", "map/n2", "map/n4", "train", "reviser", "examens", "express", "calculs", "flash", "lab", "sim", "pc", "scen", "scen/s1", "calc", "tables", "profile", "club", "settings", "cours", "cours/n3", "progres", "progres/n3", "moniteur", "search/palier", "palier", "jeux", "jeux/n2", "aquarium", "quests", "story", "story/n1-mer", "story/rifap-port", "story/n2-lac", "collection", "notes", "lesson/pression/moniteur", "diagnostic", "boss/n2", "boss/n1", "gardien/pression", "paires", "vraifaux", "glossary", "mistakes", "backup", "parcours", "cursus", "cursus/e2", "carnet", "examen", "examen/n3/quick", "fiches/n2", "brief", "brief/gp", "brief/auto", "succ", "succ/go", "reports", "sources", "valider", "procs"];
const CASES = [[280, 1, "abysse"], [320, 1.4, "minuit"], [390, 1, "nacre"], [1366, 1, "abysse"]];

function scan() {
  const SKIP = ".sticky-cta, #scene, #bubbles, .diagram, svg, .map-scene, .aquarium, .aq-tank, .tank, .boss-art, .decor, #diver, .toast, .toasts, .sheet-wrap, [aria-hidden='true'], .sr-only, .visually-hidden, .reveal:not(.in), .face.back, .rip, .flip";
  const SEL = "button, .btn, .chip, h1, h2, h3, h4, p, .eyebrow, .bar, .medal, select, textarea, label, .xs, .small, .tu-step, .choice";
  const els = [...document.querySelectorAll("#view " + SEL.split(", ").join(", #view "))].filter(e => {
    if (e.closest(SKIP) || (e.closest("details:not([open])") && !e.closest("summary"))) return false;
    const cs = getComputedStyle(e); if (cs.display === "inline" || cs.display === "contents" || cs.visibility === "hidden") return false;
    if (e.checkVisibility && !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    const r = e.getBoundingClientRect(); return r.width > 3 && r.height > 3;
  }).map(e => [e, e.getBoundingClientRect()]);
  const name = e => e.tagName.toLowerCase() + ([...e.classList].slice(0, 2).map(c => "." + c).join("")) + (e.textContent.trim() ? " « " + e.textContent.trim().slice(0, 24) + " »" : "");
  const out = [];
  for (let i = 0; i < els.length && out.length < 3; i++) for (let j = i + 1; j < els.length && out.length < 3; j++) {
    const [a, ra] = els[i], [c, rc] = els[j];
    if (a.contains(c) || c.contains(a)) continue;
    const ix = Math.min(ra.right, rc.right) - Math.max(ra.left, rc.left), iy = Math.min(ra.bottom, rc.bottom) - Math.max(ra.top, rc.top);
    if (ix <= 3 || iy <= 3) continue;
    const area = ix * iy, small = Math.min(ra.width * ra.height, rc.width * rc.height);
    if (area > small * 0.2) out.push(name(a) + " / " + name(c));
  }
  return out;
}

/* 2.10 : texte qui déborde de son propre bouton, pastille ou étiquette
   (ex. « Calculatrice » coincé dans une colonne trop étroite). */
function spill() {
  const SKIP = "#scene, #bubbles, .diagram, svg, .map-scene, .aquarium, .aq-tank, .tank, .decor, .toast, .toasts, [aria-hidden='true'], .sr-only, .visually-hidden, .face.back, .ep-cine, .ep-res, .ep-chap";
  const SEL = "button, .btn, .chip, .pill, .badge, .tag, .kbd, .eyebrow, .tab, a.quick, .seg > *, .medal";
  const out = [];
  document.querySelectorAll("#view " + SEL.split(", ").join(", #view ") + ", .tabbar .tab").forEach(e => {
    if (out.length >= 4 || e.closest(SKIP)) return;
    const cs = getComputedStyle(e); if (cs.display === "none" || cs.visibility === "hidden" || cs.textOverflow === "ellipsis") return;
    if (e.checkVisibility && !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return;
    const r = e.getBoundingClientRect(); if (r.width < 4 || r.height < 4 || !e.textContent.trim()) return;
    const rg = document.createRange(); rg.selectNodeContents(e); const t = rg.getBoundingClientRect();
    const over = Math.max(r.left - t.left, t.right - r.right);
    /* Le cadre du texte suffit : il reste mesuré même quand le bouton coupe ce qui dépasse. */
    if (over > 2) out.push("texte qui déborde : " + e.tagName.toLowerCase() + [...e.classList].slice(0, 2).map(c => "." + c).join("") + " « " + e.textContent.trim().slice(0, 24) + " »");
  });
  return out;
}

/* 2.12 : un compteur « 1 / 6 » ne se coupe jamais en deux lignes. */
function fracs() {
  const out = [];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n && out.length < 4; n = w.nextNode()) {
    const e = n.parentElement; if (!e || !e.closest("#view, #topbar") || e.closest("svg, [aria-hidden='true'], .sr-only")) continue;
    const m = /\d+\s*\/\s*\d+/.exec(n.textContent); if (!m || !e.getClientRects().length) continue;
    const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
    const rects = [...r.getClientRects()].filter(x => x.width > 0);
    if (new Set(rects.map(x => Math.round(x.top))).size > 1) out.push("compteur coupé sur deux lignes : « " + m[0] + " » dans « " + e.textContent.trim().slice(0, 24) + " »");
  }
  return out;
}

(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch(); const bad = [], errs = []; let n = 0;
  try {
    /* Les cas tournent en parallèle (OVERLAP_JOBS=1 pour les enchaîner). */
    const JOBS = Math.max(1, +process.env.OVERLAP_JOBS || Math.min(4, require("os").cpus().length)); let k = 0;
    const one = async ([w, ts, theme]) => {
      const ctx = await b.newContext({ viewport: { width: w, height: 820 } }); await ctx.addInitScript(() => { window.AA_NOGUARD = 1; window.AA_PLAIN = 1; }); const p = await ctx.newPage();
      p.on("pageerror", e => errs.push(`${w}px ${e.message}`));
      await p.goto(URL); await p.waitForFunction(() => window.AA && AA.router && AA.router.name);
      await p.evaluate(([ts, theme]) => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Maximilien-Alexandre"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; S.unlockAll = true; S.profile.textSize = ts; S.profile.motion = false; S.profile.theme = theme; S.profile.examDate = AA.u.addDays(30); S.xp = 123456; S.nb = { a: { id: "a", txt: "Une très longue note de test sans espaces aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa et des mots", ref: { k: "lesson", m: "pression", sec: "Les trois pressions" }, quote: "Pression atmosphérique : le poids de l’air", pin: true, c: 1, t: 2 }, b: { id: "b", txt: "Note de question", ref: { k: "q", q: "pression-1", m: "pression" }, c: 1, t: 3 }, c: { id: "c", txt: "Libre", c: 1, t: 4 } }; AA.store.save(); }, [ts, theme]);
      await p.reload(); await p.waitForFunction(() => document.documentElement.classList.contains("ready"));
      /* Une série « à reprendre » au titre long, pour la carte de l'accueil. */
      await p.evaluate(() => AA.quiz.start("place", AA.content.byId.pression.quiz.slice(0, 12), { world: "n2", title: "Test de positionnement · Niveau 2 complet" }));
      await p.waitForTimeout(400); await p.click(".choice"); await p.waitForTimeout(300);
      await p.evaluate(() => (location.hash = "#/home")); await p.waitForTimeout(400);
      const lessons = await p.evaluate(() => AA.content.modules.map(m => m.id));
      const routes = SCREENS.concat(FAST || w > 340 ? [] : lessons.map(id => `lesson/${id}/essentiel`));
      for (const r of routes) {
        await p.evaluate(r => new Promise(res => { const go = () => requestAnimationFrame(() => requestAnimationFrame(res)); addEventListener("hashchange", go, { once: true }); setTimeout(res, 400); location.hash = "#/" + r; }), r);
        await p.waitForTimeout(r.startsWith("map") ? 400 : 120); n++;
        let sp = await p.evaluate(spill); if (sp.length) { await p.waitForTimeout(700); sp = await p.evaluate(spill); } /* ignore une animation en cours */
        const out = (await p.evaluate(scan)).concat(sp, await p.evaluate(fracs));
        if (r === "home" && !(await p.$(".run-card"))) bad.push("accueil : la carte « À reprendre » n’apparaît pas");
        out.forEach(x => bad.push(`${r} à ${w}px (${theme}, texte ×${ts}) : ${x}`));
      }
      /* Écrans de jeu : question de calcul (bouton Calculatrice), combat de boss, gardien. */
      const PLAYS = {
        "quiz calcul": () => { const Q = AA.quiz, qs = AA.content.questions.filter(q => Q.needsCalc && Q.needsCalc(q)).slice(0, 6); Q.start("module", qs, { world: "n2", title: "Calculs" }); },
        "quiz titre long": () => AA.quiz.start("module", AA.content.byId.pression.quiz.slice(0, 6), { world: "n2", title: "Révision de tout ce que tu savais déjà" }),
        "simulateur": () => { location.hash = "#/palier"; setTimeout(() => { const m = document.querySelector('.sx-mis[data-m="n2"]'); m && m.click(); setTimeout(() => { const g = document.querySelector("#sxGo"); g && g.click(); }, 150); }, 300); },
        "boss": () => { location.hash = "#/boss/n2"; setTimeout(() => { const g = document.querySelector("#btGo"); g && g.click(); }, 300); },
        "gardien": () => { location.hash = "#/gardien/pression"; setTimeout(() => { const g = document.querySelector("#btGo"); g && g.click(); }, 300); }
      };
      for (const [k, fn] of Object.entries(PLAYS)) {
        await p.evaluate(() => (location.hash = "#/home")); await p.waitForTimeout(200);
        await p.evaluate(fn); await p.waitForTimeout(3400); n++;
        const out = (await p.evaluate(scan)).concat(await p.evaluate(spill), await p.evaluate(fracs));
        out.forEach(x => bad.push(`${k} à ${w}px (${theme}, texte ×${ts}) : ${x}`));
      }
      await ctx.close();
    };
    await Promise.all(Array.from({ length: Math.min(JOBS, CASES.length) }, async () => { while (k < CASES.length) await one(CASES[k++]); }));
  } finally { await b.close(); server.close(); }
  bad.forEach(x => console.error("  ✗ " + x)); [...new Set(errs)].slice(0, 10).forEach(x => console.error("  ✗ erreur JS " + x));
  console.log(`\n${n} écrans vérifiés. ${bad.length + errs.length ? bad.length + errs.length + " chevauchement(s) ou erreur(s)." : "Aucun chevauchement."}`);
  process.exit(bad.length + errs.length ? 1 : 0);
})().catch(e => { console.error(e); server.close(); process.exit(1); });
