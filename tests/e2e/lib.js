/* Outils communs des tests e2e (serveur, ok, sections en parallèle, newPage, seed). */
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, "../.."), PORT = 8790, URL = `http://localhost:${PORT}/`;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
});
const errs = []; const state = { fails: 0 };
const { AsyncLocalStorage } = require("async_hooks"), os = require("os"), ALS = new AsyncLocalStorage();
const say = s => { const buf = ALS.getStore(); if (buf) buf.push(s); else console.log(s); };
const ok = (c, m) => { if (c) say("  ✓ " + m); else { state.fails++; say("  ✗ " + m); } };
/* Sections en parallèle : E2E_JOBS=1 pour tout enchaîner ; arguments = filtre sur le nom des sections. */
/* Débordements écran par écran et largeur par largeur : voir tests/sweep.test.js (lancé par npm test). */
const JOBS = Math.max(1, +process.env.E2E_JOBS || Math.max(1, Math.min(3, os.cpus().length - 1)));
const ONLY = process.argv.slice(2).map(s => s.toLowerCase());
async function runSections(list) {
  const todo = list.filter(([n]) => !ONLY.length || ONLY.some(o => n.toLowerCase().includes(o)));
  const done = new Array(todo.length); let next = 0, shown = 0; const T0 = Date.now();
  const flush = () => { while (shown < todo.length && done[shown]) { const d = done[shown]; console.log(`• ${todo[shown][0]} (${(d.ms / 1000).toFixed(1)} s)`); d.buf.forEach(l => (/✗/.test(l) ? console.error : console.log)(l)); shown++; } };
  await Promise.all(Array.from({ length: Math.min(JOBS, todo.length) }, async () => {
    while (next < todo.length) {
      const i = next++, buf = [], t = Date.now();
      try { await ALS.run(buf, todo[i][1]); } catch (e) { state.fails++; buf.push("  ✗ " + String(e && e.message || e).split("\n").slice(0, process.env.E2E_DEBUG ? 12 : 1).join("\n")); }
      done[i] = { buf, ms: Date.now() - t }; flush();
    }
  }));
  console.log(`\n${todo.length} section(s) en ${((Date.now() - T0) / 1000).toFixed(0)} s avec ${JOBS} en parallèle.`);
}

async function newPage(b, w, h, rich) {
  const ctx = await b.newContext({ locale: "fr-FR", viewport: { width: w, height: h } }); const p = await ctx.newPage();
  /* Les anciens parcours répondent par QCM : sans procédures ni calculs à taper (testés à part). */
  if (!rich) await ctx.addInitScript(() => { window.AA_PLAIN = 1; });
  /* La garde de session (2.6.2) a son propre test : les anciens parcours naviguent librement. */
  await ctx.addInitScript(() => { window.AA_NOGUARD = 1; });
  p.on("pageerror", e => errs.push(`${w}px ${e.message}`));
  p.on("console", m => { if (m.type() === "error" && !/vibrate|favicon/.test(m.text())) errs.push(`${w}px ${m.text()}`); });
  return { ctx, p };
}
const ready = p => p.waitForFunction(() => window.AA && AA.router && AA.router.name && document.documentElement.classList.contains("ready"));
/* Entraîner replie ses groupes (« Voir tout ») : les tests déplient avant de cliquer une tuile repliée. */
const unfold = p => p.evaluate(() => { document.querySelectorAll('.ms-foldbtn[aria-expanded="false"]').forEach(b => b.click()); document.querySelectorAll("details.ms-adv").forEach(d => (d.open = true)); });
const seed = async p => { await ready(p); return p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.xp = 500; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; AA.path.applyLevel("n1"); S.profile.goal = "n2"; AA.content.inWorld("n2").forEach(m => (S.read[m.id] = { e: AA.u.today() })); AA.content.questions.slice(0, 30).forEach((q, i) => { S.stats[q.id] = { n: 2, ok: i % 2 }; if (i % 2) S.wrong[q.id] = { [(q.a + 1) % q.c.length]: 1 }; }); AA.store.save(true); }); };

module.exports = { server, PORT, URL, ROOT, fs, path, chromium, state, errs, say, ok, runSections, newPage, ready, unfold, seed };
