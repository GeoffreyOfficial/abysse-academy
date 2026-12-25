#!/usr/bin/env node
/* La croix (et le retour du téléphone) de chaque écran ramène à l'écran d'origine, jamais en boucle sur l'écran quitté.
   Écrans : exercices spéciaux du parcours, quiz, jeux, outils, aventure, boss. Origines : parcours et deux autres.
   node tests/croix-retour-origine.test.js */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8799, URL = `http://localhost:${PORT}/`;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp" };
const server = http.createServer((req, res) => { let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res); });
let fails = 0; const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { fails++; console.error("  ✗ " + m); } };
/* [adresse, bouton de départ éventuel] */
const SCREENS = [
  ["procsw/n2"], ["procsw/n1"], ["brief/auto"], ["succ"], ["scen"], ["pc"], ["palier"], ["sim"], ["procs"], ["chasse"], ["signes"], ["sauvetage"], ["incident"],
  ["paires"], ["vraifaux"], ["flash"], ["diagnostic"], ["examen/n2/quick"], ["story/anse", "#awGo"], ["boss/n2", null, "#view .bt-card a.btn.ghost:not(.ms-hide)[href^='#/']"], ["gardien/@mod", null, "#view .bt-card a.btn.ghost:not(.ms-hide)[href^='#/']"]
];
const ORIGINS = ["parcours", "progres", "train"];
const CLOSE = "#qclose, #view .pagehead a.closebtn";
(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
  try {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, locale: "fr-FR", serviceWorkers: "block" });
    const p = await ctx.newPage(); await p.goto(URL); await p.waitForFunction(() => window.AA && AA.router && AA.router.name);
    await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; S.unlockAll = true; AA.path.applyLevel("n1"); S.profile.goal = "n2"; AA.store.save(); });
    await p.reload(); await p.waitForFunction(() => document.documentElement.classList.contains("ready"));
    const go = async h => { await p.evaluate(h => { location.hash = h; }, "#/" + h); await p.waitForTimeout(450); };
    const hash = () => p.evaluate(() => location.hash.replace(/^#\/?/, ""));
    const settle = async () => { /* confirme une éventuelle fenêtre de sortie (pause ou quitter) */
      for (let i = 0; i < 3; i++) {
        await p.waitForTimeout(250);
        const c = await p.evaluate(() => { const o = document.querySelector(".sheet-wrap [data-sg=pause], .sheet-wrap [data-sg=quit], .sheet-wrap.cf [data-ok]"); if (o) { o.click(); return true; } return false; });
        if (!c) break;
      }
      await p.waitForTimeout(450);
    };
    for (const [route0, start, closeSel] of SCREENS) {
      if (process.env.ONLY && !route0.startsWith(process.env.ONLY)) continue;
      const route = route0.replace("@mod", await p.evaluate(() => (AA.content.worldById.n2.modules || AA.content.modules.filter(m => m.world === "n2")).map(m => m.id || m)[0]));
      for (const origin of ORIGINS) {
        const label = `${route0} depuis ${origin}`;
        /* 1. la croix */
        await go(origin); await go(route);
        if (start) { await p.waitForSelector(start, { timeout: 3000 }).catch(() => {}); await p.click(start).catch(() => {}); await p.waitForTimeout(500); }
        if (closeSel) await p.waitForSelector(closeSel, { state: "visible", timeout: 6000 }).catch(() => {});
        let c = await p.$(closeSel || CLOSE);
        if (!c) { ok(false, label + " : aucune croix trouvée (" + await hash() + ")"); continue; }
        await c.click(); await settle();
        ok(await hash() === origin, label + " : la croix revient à l'origine (" + await hash() + ")");
        /* 2. le retour du téléphone */
        await go(origin); await go(route);
        if (start) { await p.waitForSelector(start, { timeout: 3000 }).catch(() => {}); await p.click(start).catch(() => {}); await p.waitForTimeout(500); }
        await p.evaluate(() => history.back()); await settle();
        const h2 = await hash();
        ok(h2 === origin, label + " : Retour du téléphone revient à l'origine (" + h2 + ")");
        await p.evaluate(() => { document.querySelectorAll(".sheet-wrap").forEach(x => x.remove()); });
      }
    }
  } finally { await b.close(); server.close(); }
  process.exitCode = fails ? 1 : 0; console.log(fails ? "\n" + fails + " échec(s)" : "\nTout est vert.");
})();
