#!/usr/bin/env node
/* Captures de validation pour Geoffrey : 1 à 3 écrans, en mobile 390 px et en PC 1280 px. Rapide, sans balayage.
   Usage : node scripts/capture-validation.js <vue> [<vue>…] [--out dossier] [--lang fr|en]
                                              [--click "sélecteur"] [--wait ms] [--full]
   <vue> = route de l'appli : "#/faune", "map/n2", "story/rifap-port", "lesson/mariotte"…
   --click : clique sur ce sélecteur après l'ouverture (ex. démarrer un quiz/combat) ; --full : page entière.
   Sortie : <out>/<vue>-mobile-390.png et <out>/<vue>-pc-1280.png (out par défaut : /mnt/project-files/captures/<AA.VERSION>-validation).
   Profil de démonstration identique aux captures du Play Store (N1, parcours N2 entamé). Playwright requis. */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const ROOT = path.resolve(__dirname, ".."), PORT = 8793;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2" };
const flag = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
/* --apnee : bascule sur la discipline apnée avant de capturer. */
const VALUE_FLAGS = ["--out", "--lang", "--click", "--wait", "--theme"];
const THEME = flag("--theme"); /* --theme recif : capture dans ce thème (id de AA.THEMES) */
const views = process.argv.slice(2).filter((a, i, all) => !a.startsWith("--") && !VALUE_FLAGS.includes(all[i - 1]));
if (!views.length) { console.error("Usage : node scripts/capture-validation.js <vue> [<vue>…] [--out dossier] [--lang fr|en] [--click sélecteur] [--wait ms] [--full]"); process.exit(2); }
if (views.length > 3) { console.error("3 vues au maximum : cible l'essentiel."); process.exit(2); }
const lang = flag("--lang") || "fr", click = flag("--click"), wait = +(flag("--wait") || 1500), full = process.argv.includes("--full");
const version = (fs.readFileSync(path.join(ROOT, "js/core/ns.js"), "utf8").match(/AA\.VERSION = "([^"]+)"/) || [])[1] || "x";
const OUT = flag("--out") || path.join("/mnt/project-files/captures", version + "-validation");
const DEVICES = {
  "mobile-390": { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  "pc-1280": { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 },
};
const LOCALES = { fr: { locale: "fr-FR", name: "Léa" }, en: { locale: "en-GB", name: "Leah" } };

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
});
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
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch();
  for (const [dev, opts] of Object.entries(DEVICES)) for (const v of views) {
    const ctx = await b.newContext({ ...opts, locale: LOCALES[lang].locale, serviceWorkers: "block" });
    await ctx.addInitScript(() => { window.AA_NOGUARD = 1; let x = 20261205; Math.random = () => ((x = (x * 1103515245 + 12345) % 2147483648) / 2147483648); });
    const p = await ctx.newPage(); const errs = [];
    p.on("pageerror", e => errs.push(e.message));
    await p.goto(`http://localhost:${PORT}/`);
    await p.waitForFunction(() => window.AA && AA.router && AA.router.name && document.documentElement.classList.contains("ready"));
    await p.evaluate(setup, LOCALES[lang].name);
    if (process.argv.includes("--apnee")) await p.evaluate(() => { AA.univers.use("apnee"); AA.path.applyLevel("a1"); AA.S.unlockAll = true; AA.store.save(true); AA.ui.applyTheme(); });
    if (THEME) await p.evaluate(id => { AA.S.profile.theme = id; AA.store.save(true); AA.ui.applyTheme(); }, THEME);
    const h = v.startsWith("#") ? v : "#/" + v.replace(/^\//, "");
    await p.evaluate(x => { location.hash = "#/home"; }, 0); await p.waitForTimeout(500);
    await p.evaluate(x => { location.hash = x; }, h); await p.waitForTimeout(wait);
    if (click) { await p.click(click, { timeout: 5000 }).catch(e => console.error("  clic impossible :", e.message.split("\n")[0])); await p.waitForTimeout(wait); }
    await p.evaluate(() => document.querySelectorAll(".toast, .xp-pop").forEach(e => e.remove()));
    const slug = v.replace(/^#?\/?/, "").replace(/[^a-z0-9]+/gi, "-").replace(/-$/, "") || "accueil";
    const file = path.join(OUT, `${slug}${THEME ? "-" + THEME : ""}-${dev}.png`);
    await p.screenshot({ path: file, fullPage: full });
    console.log("✓", file, errs.length ? "(erreurs page : " + errs.join(" | ") + ")" : "");
    await ctx.close();
  }
  await b.close(); server.close();
})().catch(e => { console.error(e); process.exit(1); });
