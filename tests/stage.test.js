#!/usr/bin/env node
/* =====================================================================
   Abysse Academy · mer en coupe des aventures (2.15.3)
   Pour chaque aventure, sur PC large, PC bas, tablette, téléphone
   portrait et paysage : briefing puis scènes jouées.
   - le dessin couvre tout le cadre (pas de bande vide à droite) ;
   - la scène occupe toute la largeur de sa carte ;
   - aucun texte du dessin (profondeurs, « Limite 20 m », thermocline,
     repères de la fosse) n'est rogné par le cadre ni caché par le HUD ;
   - le plongeur a ses deux bras et une posture.
   node tests/stage.test.js [rapide] [captures]
   ===================================================================== */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8797, URL = `http://localhost:${PORT}/`;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
});
const FAST = process.argv.includes("rapide"), SHOTS = process.argv.includes("captures");
const OUT = process.env.STAGE_OUT || path.join(require("os").tmpdir(), "abysse-stage");
const SIZES = FAST ? [[1950, 1050], [390, 844], [844, 390]] : [[2560, 1300], [1950, 1050], [1366, 600], [1280, 800], [820, 1180], [1180, 820], [390, 844], [320, 568], [844, 390], [667, 375]];
const STEPS = FAST ? 2 : 4;
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log("  ✗ " + m); } };

/* Mesure dans la page : cadre couvert, textes entiers, bras présents. */
function measure() {
  const out = [];
  document.querySelectorAll("#view .aw-stage").forEach(st => {
    const R = st.getBoundingClientRect(), sv = st.querySelector("svg.x3-back");
    if (!sv) return out.push("pas de dessin");
    const S = sv.getBoundingClientRect();
    if (S.left > R.left + 1 || S.right < R.right - 1 || S.top > R.top + 1 || S.bottom < R.bottom - 1) out.push(`dessin plus petit que le cadre (${Math.round(S.width)}×${Math.round(S.height)} pour ${Math.round(R.width)}×${Math.round(R.height)})`);
    const card = st.closest(".story-scene, .aw-brief, .aw-deb");
    if (card && st.classList.contains("m-play")) { const C = card.getBoundingClientRect(); if (R.width < C.width - 4) out.push(`scène moins large que sa carte (${Math.round(R.width)} / ${Math.round(C.width)})`); }
    const hud = st.parentElement && st.parentElement.querySelector(".aw-hud");
    const H = hud ? hud.getBoundingClientRect() : null;
    sv.querySelectorAll("text").forEach(tx => {
      if (!tx.textContent.trim() || tx.closest(".aw-boss")) return;
      const r = tx.getBoundingClientRect(); if (r.width < 1) return;
      if (r.left < R.left - .5 || r.right > R.right + .5 || r.top < R.top - .5 || r.bottom > R.bottom + .5) out.push(`texte rogné « ${tx.textContent} »`);
      if (H && r.bottom > H.top + 1 && r.top < H.bottom && r.right > H.left && r.left < H.right) out.push(`texte caché par le HUD « ${tx.textContent} »`);
    });
    const dv = sv.querySelector(".aw-diver");
    if (!dv || !dv.dataset.pose) out.push("plongeur sans posture");
    else {
      const pz = dv.querySelector(".aw-dv .aw-pose"), d = pz.getBoundingClientRect();
      if (pz.querySelectorAll(":scope > .aw-arm").length !== 2) out.push("plongeur sans ses deux bras");
      if (d.left < R.left - 3 || d.right > R.right + 3 || d.top < R.top - 3) out.push(`plongeur coupé par le cadre (${dv.dataset.pose} ${Math.round(d.left - R.left)},${Math.round(d.top - R.top)},${Math.round(R.right - d.right)})`);
    }
  });
  return out;
}

(async () => {
  await new Promise(r => server.listen(PORT, r));
  if (SHOTS) fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch();
  const errs = [];
  try {
    const ctx0 = await b.newContext(); const p0 = await ctx0.newPage(); await p0.goto(URL);
    await p0.waitForFunction(() => window.AA && AA.content && AA.content.stories);
    const ids = await p0.evaluate(() => AA.content.stories.map(s => s.id)); await ctx0.close();
    const list = FAST ? ids.filter((_, i) => i % 4 === 0).concat(["n1-mer", "n2-derive", "n2-grotte", "n2-lac", "n2-fosse", "n2-epave", "n2-moines"]).filter((x, i, a) => a.indexOf(x) === i && ids.includes(x)) : ids;
    const poses = new Set(); let debs = 0;
    for (const [w, h] of SIZES) {
      const ctx = await b.newContext({ viewport: { width: w, height: h } });
      await ctx.addInitScript(() => { window.AA_NOGUARD = 1; });
      const p = await ctx.newPage();
      p.on("pageerror", e => errs.push(`${w}×${h} ${e.message}`));
      await p.goto(URL); await p.waitForFunction(() => window.AA && AA.router && AA.router.name && document.documentElement.classList.contains("ready"));
      await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; S.unlockAll = true; AA.awEvChance = 0; AA.store.save(true); });
      for (const id of list) {
        const tag = `${w}×${h} ${id}`;
        await p.evaluate(s => { AA.ctx.story = null; delete AA.S.story[s]; location.hash = "#/story/" + s; }, id);
        await p.waitForSelector("#awGo");
        let m = await p.evaluate(measure); ok(!m.length, `${tag} briefing : ${m.join(" ; ")}`);
        await p.click("#awGo"); await p.waitForSelector(".story-scene");
        /* une aventure jouée jusqu'au bout pour voir la coupe du débrief */
        const lim = id === "n1-mer" ? 30 : STEPS;
        for (let k = 0; k < lim; k++) {
          await p.waitForTimeout(950);
          m = await p.evaluate(measure); ok(!m.length, `${tag} scène ${k + 1} : ${m.join(" ; ")}`);
          const ps = await p.evaluate(() => { const d = document.querySelector(".story-scene .aw-diver"); return d ? d.dataset.pose : null; }); if (ps) poses.add(ps);
          if (SHOTS && (k === 1 || id === "n2-derive")) await p.screenshot({ path: path.join(OUT, `${w}x${h}-${id}-${k + 1}.png`) });
          /* scène suivante : bon calcul, ou bonne réponse */
          const act = await p.evaluate(() => { const c = AA.ctx.story, n = AA.content.storyById[c.id].nodes[c.node]; if (!n || n.end || n.rescue) return null; if (n.calc) return { calc: String(n.calc.a).replace(".", ",") }; const i = n.choices.findIndex(x => x.ok); return { i: Math.max(0, i) }; });
          if (!act) break;
          if (act.calc) { await p.fill("#awNum", act.calc); await p.click("#awCalcGo"); }
          else { const bt = await p.$(`.st-choice[data-i="${act.i}"]`); if (!bt) break; await bt.click(); }
          if (!(await p.waitForSelector("#stnext", { timeout: 3000 }).then(() => true, () => false))) break;
          await p.click("#stnext"); await p.waitForSelector(".story-scene, .aw-end", { timeout: 4000 }).catch(() => {});
          if (await p.$(".aw-end")) { await p.waitForTimeout(400); m = await p.evaluate(measure); ok(!m.length, `${tag} débrief : ${m.join(" ; ")}`); if (id === "n1-mer") { debs++; if (SHOTS) await (await p.$(".aw-deb")).screenshot({ path: path.join(OUT, `${w}x${h}-debrief.png`) }); } break; }
        }
      }
      /* Redimensionnement : le dessin suit la nouvelle forme du cadre. */
      await p.evaluate(() => { AA.ctx.story = null; delete AA.S.story["n2-derive"]; location.hash = "#/story/n2-derive"; }); await p.waitForSelector("#awGo"); await p.click("#awGo"); await p.waitForSelector(".story-scene");
      await p.setViewportSize({ width: Math.max(320, Math.round(w * .6)), height: h }); await p.waitForTimeout(500);
      const m2 = await p.evaluate(measure); ok(!m2.length, `${w}×${h} après redimensionnement : ${m2.join(" ; ")}`);
      await ctx.close();
      console.log(`  ${w}×${h} : ${list.length} aventures vérifiées`);
    }
    ok(debs === SIZES.length, `débrief atteint et vérifié à chaque taille (${debs}/${SIZES.length})`);
    /* La coupe en mode jeu peut être remplacée par une autre scène : on ne compte les postures que si elle est là. */
    if (poses.size > 1) ok((FAST ? ["down", "surf"] : ["swim", "down", "surf"]).every(x => poses.has(x)), "postures du plongeur variées : " + [...poses].join(", "));
  } finally { await b.close(); server.close(); }
  errs.forEach(e => { fails++; console.log("  ✗ erreur JS : " + e); });
  console.log(`\nMer en coupe : ${checks - fails}/${checks} contrôles OK${SHOTS ? ` · captures dans ${OUT}` : ""}`);
  process.exit(fails ? 1 : 0);
})();
