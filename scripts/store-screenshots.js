#!/usr/bin/env node
/* Fabrique les captures d'écran de la fiche Google Play, en français et en anglais.
   Sorties : store/captures/<langue>/<appareil>/N-nom.png
     telephone       1080×1920 (portrait 9:16)
     tablette-7      1080×1920 (portrait 9:16, tablette 7 pouces)
     tablette-10     2560×1440 (paysage 16:9, tablette 10 pouces / grand écran)
   Usage : node scripts/store-screenshots.js [--lang fr,en] [--device telephone,tablette-7,tablette-10] [filtre…]
   (Playwright doit être installé.) La langue de l'interface suit celle du navigateur simulé. */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const ROOT = path.resolve(__dirname, ".."), OUT = path.join(ROOT, "store", "captures"), PORT = 8791;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
});

const LANGS = { fr: { locale: "fr-FR", name: "Léa" }, en: { locale: "en-GB", name: "Leah" } };
const DEVICES = {
  telephone: { viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
  "tablette-7": { viewport: { width: 540, height: 960 }, deviceScaleFactor: 2, isMobile: false, hasTouch: true },
  "tablette-10": { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 2, isMobile: false, hasTouch: true },
};
const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1].split(",") : null; };
const langs = arg("--lang") || Object.keys(LANGS), devices = arg("--device") || Object.keys(DEVICES);
const FILTER = process.argv.slice(2).filter((a, i, all) => !a.startsWith("--") && !(all[i - 1] || "").startsWith("--"));

/* Profil de démonstration : N1 obtenu, en route vers le N2, 12 jours d'affilée. */
const setup = name => {
  const S = AA.S, C = AA.content, u = AA.u;
  S.profile.onboarded = true; S.profile.name = name; S.xp = 1450; S.evoSeen = 9; S.profile.driveNag = "2099-01-01";
  AA.path.applyLevel("n1"); S.profile.goal = "n2"; S.unlockAll = true;
  const d = new Date(); S.days = []; for (let i = 0; i < 12; i++) { S.days.unshift(u.dstr(d)); d.setDate(d.getDate() - 1); }
  C.inWorld("n1").forEach(m => (S.read[m.id] = { e: u.today() }));
  C.inWorld("n2").slice(0, 4).forEach(m => (S.read[m.id] = { e: u.today() }));
  C.questions.slice(0, 60).forEach((q, i) => { S.stats[q.id] = { n: 2, ok: i % 3 ? 1 : 0 }; });
  AA.store.save(true);
};
/* Les actions passent dans la page en texte (une fermeture JavaScript ne traverse pas evaluate). */
const go = h => `location.hash = ${JSON.stringify(h)}`;

/* [nom, action dans la page, attente (ms), action suivante facultative] */
const SHOTS = [
  ["1-accueil", go("#/home")],
  ["2-parcours", go("#/map/n2")],
  ["3-cours", go("#/lesson/mariotte"), 1800, () => {
    /* Titre du cours et « L'essentiel en 30 secondes » plutôt que le suivi du parcours. */
    const h = document.querySelector("#view h1, main h1"), card = h && (h.closest(".card, section, .hero") || h);
    if (card && innerWidth < 700) scrollBy(0, card.getBoundingClientRect().top - 120);
  }],
  ["4-quiz", () => {
    /* Toujours la même question à choix (même ordre dans les deux langues), bonne réponse affichée. */
    const m = AA.content.inWorld("n2").find(x => x.id === "mariotte");
    const qs = m.quiz.filter(q => !q.calc && !q.gen && !q.ok && !q.steps && Array.isArray(q.c) && q.c.length === 4 && q.c.every(c => String(c).length < 40 && !/\d/.test(c)));
    /* Le quiz peut tourner une question en « vrai ou faux » : on retire jusqu'à tomber sur le QCM à 4 choix. */
    for (let k = 0; k < 30; k++) { AA.quiz.start("module", qs.slice(0, 10), { title: m.title, back: "lesson/" + m.id }); const it = AA.ctx.items[AA.ctx.idx]; if (it && it.q.c && it.q.c.length === 4) break; }
  }, 1800, () => { const q = AA.ctx.items[AA.ctx.idx].q, c = document.querySelector('.choice[data-ci="' + q.a + '"]'); if (c) c.click(); }],
  ["5-aventure", go("#/story/rifap-port"), 1800, () => { const b = document.querySelector("#view .btn.gold, main .btn.gold"); if (b) b.click(); }, () => {
    /* La scène, la question et les premiers choix. */
    const c = document.querySelectorAll(".st-choice"), last = c[0];
    if (last && innerWidth < 700) scrollBy(0, last.getBoundingClientRect().bottom - (innerHeight - 90));
  }],
  ["6-boss", go("#/boss/n2"), 1800, () => { const b = document.querySelector("#view .bt-go, main .bt-go"); if (b) b.click(); }],
  ["7-faune", go("#/faune")],
  ["8-progression", go("#/progres")],
];

(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch();
  for (const lang of langs) for (const dev of devices) {
    const dir = path.join(OUT, lang, dev); fs.mkdirSync(dir, { recursive: true });
    for (const [name, act, wait, then, after] of SHOTS) {
      if (FILTER.length && !FILTER.some(s => name.includes(s))) continue;
      /* Un contexte neuf par capture : aucune session (quiz, combat) ne déborde sur la suivante. */
      const ctx = await b.newContext({ ...DEVICES[dev], locale: LANGS[lang].locale, serviceWorkers: "block" });
      await ctx.addInitScript(() => {
        window.AA_NOGUARD = 1;
        /* Hasard rejouable : mêmes tirages (questions, ordre des choix) en français et en anglais. */
        let x = 20261202; Math.random = () => ((x = (x * 1103515245 + 12345) % 2147483648) / 2147483648);
      });
      const p = await ctx.newPage();
      p.on("pageerror", e => console.error("  erreur page :", e.message));
      await p.goto(`http://localhost:${PORT}/`);
      await p.waitForFunction(() => window.AA && AA.router && AA.router.name && document.documentElement.classList.contains("ready"));
      const got = await p.evaluate(() => AA.i18n.lang);
      if (got !== lang) throw new Error(`langue ${got} au lieu de ${lang}`);
      await p.evaluate(setup, LANGS[lang].name);
      await p.evaluate(go("#/home")); await p.waitForTimeout(600);
      await p.evaluate(act); await p.waitForTimeout(wait || 1800);
      if (then) { await p.evaluate(then); await p.waitForTimeout(2200); }
      if (after) { await p.evaluate(after); await p.waitForTimeout(900); }
      await p.evaluate(() => { document.querySelectorAll(".toast, .xp-pop").forEach(e => e.remove()); });
      await p.screenshot({ path: path.join(dir, name + ".png") });
      console.log("✓", lang, dev, name);
      await ctx.close();
    }
  }
  await b.close(); server.close();
})().catch(e => { console.error(e); process.exit(1); });
