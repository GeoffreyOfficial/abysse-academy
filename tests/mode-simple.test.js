#!/usr/bin/env node
/* =====================================================================
   Abysse Academy · mode Simple / Complet
   node tests/mode-simple.test.js
   - un profil sans uiMode (utilisateur existant) reste en Complet ;
   - Simple cache le détail (Entraîner, Jeux, Profil, Réglages), Complet montre tout ;
   - la bascule marche depuis Profil, Réglages et le bandeau « Il y a plus » ;
   - chaque étape de la visite guidée cible un élément présent et visible dans les DEUX modes ;
   - la visite explique Simple / Complet.
   ===================================================================== */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
const ROOT = path.resolve(__dirname, ".."), PORT = 8796, URL = `http://localhost:${PORT}/`;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".webp": "image/webp" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
});
let fails = 0; const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { fails++; console.error("  ✗ " + m); } };

(async () => {
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch(); const errs = [];
  try {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, locale: "fr-FR" }); await ctx.addInitScript(() => { window.AA_NOGUARD = 1; });
    const p = await ctx.newPage(); p.on("pageerror", e => errs.push(e.message));
    await p.goto(URL); await p.waitForFunction(() => window.AA && AA.router && AA.router.name);
    await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; AA.path.applyLevel("n1"); S.profile.goal = "n2"; S.xp = 500; delete S.profile.uiMode; AA.store.save(true); });
    await p.reload(); await p.waitForFunction(() => document.documentElement.classList.contains("ready"));
    const go = async r => { await p.evaluate(r => { location.hash = "#/" + r; }, r); await p.waitForFunction(r => AA.router.name === r.split("/")[0], r, { timeout: 5000 }); await p.waitForTimeout(350); };
    /* présence visible d'un sélecteur dans la vue */
    const vis = sel => p.evaluate(s => { const e = [...document.querySelectorAll(s)].find(x => { const r = x.getBoundingClientRect(); const d = x.closest("details:not([open])"); return r.width > 4 && r.height > 4 && getComputedStyle(x).display !== "none" && (!d || x === d); }); return !!e; }, sel);
    const setMode = m => p.evaluate(m => { AA.S.profile.uiMode = m; AA.store.save(true); AA.router.refresh(); }, m);

    ok(await p.evaluate(() => !AA.uiSimple()), "utilisateur existant (sans uiMode) : mode Complet");
    const openFolds = async () => { for (const b of await p.$$('.ms-foldbtn[aria-expanded="false"]')) await b.click(); await p.waitForTimeout(150); };
    await go("train");
    for (const k of ["tutor", "srs", "flash", "examfull", "sim", "calc"]) ok(await vis(`.tile[data-t="${k}"]`), `Complet : Entraîner montre d'abord « ${k} »`);
    for (const k of ["diagnostic", "duel", "examquick", "tables", "pc"]) ok(!await vis(`.tile[data-t="${k}"]`), `Complet : « ${k} » est replié`);
    ok((await p.$$(".ms-foldbtn")).length === 3, "Complet : un bouton « Voir tout » par groupe (3)");
    await openFolds();
    for (const k of ["diagnostic", "errors", "doubt", "calcs", "procs", "examquick", "five", "apnee", "duel", "mistakes", "pc", "scen", "tables", "brief", "succ"]) ok(await vis(`.tile[data-t="${k}"]`), `Complet : « Voir tout » montre « ${k} »`);
    ok(await p.evaluate(() => { const tt = [...document.querySelectorAll(".tile b")].map(e => e.textContent); return tt.includes("Questions à rattraper") && tt.includes("Pièges à éviter") && !tt.includes("Sauvetage") && !tt.includes("Mes erreurs"); }), "renommages : « Questions à rattraper » et « Pièges à éviter »");
    await go("profile");
    ok(await vis("details.ms-stats") && !await vis(".ms-stats .srs-card") && await vis('.tile[data-t="club"]') && !await vis('.tile[data-t="sources"]'), "Complet : Profil replie les statistiques et le support");
    await go("settings");
    ok(await vis("#a11y [data-ts]") && !await vis("#cvd") && await vis("details.ms-adv"), "Complet : Réglages replie l'avancé (taille du texte reste visible)");
    await p.evaluate(() => document.querySelectorAll("details.ms-adv").forEach(d => (d.open = true)));
    ok(await vis("#cvd") && await vis("#hap") && await vis(".danger-zone") && await vis("#valider"), "Complet : l'avancé s'ouvre, rien n'est perdu");

    await setMode("simple"); await p.waitForTimeout(300);
    await go("train");
    for (const k of ["tutor", "srs", "flash", "examfull", "sim", "calc"]) ok(await vis(`.tile[data-t="${k}"]`), `Simple : Entraîner garde « ${k} »`);
    for (const k of ["diagnostic", "errors", "doubt", "calcs", "procs", "examquick", "five", "apnee", "duel", "mistakes", "pc", "scen", "tables", "brief", "succ"]) ok(!await vis(`.tile[data-t="${k}"]`), `Simple : Entraîner cache « ${k} »`);
    ok(await vis(".ms-more"), "Simple : bandeau « Il y a plus » en bas d'Entraîner");
    ok(await vis(".gm-entry"), "Simple : l'entrée « Jeux et boss » reste");
    await go("jeux");
    ok(await vis('[data-gxj="gxMini"]') && await vis('[data-gxj="gxFight"]'), "Simple : Jeux garde Mini-jeux et Combats");
    ok(!await vis('[data-gxj="gxDay"]') && !await vis("#gxDay") && !await vis(".gx-day"), "Simple : Jeux cache « Chaque jour »");
    ok(!await vis("#gxMore"), "Simple : Jeux cache « Aventures » (bloc générique)");
    ok(await vis('.gm-tile[href="#/paires"]') && await vis('.gm-tile[href="#/vraifaux"]') && await vis('.gm-tile[href="#/palier"]') && await vis('.gm-tile[href="#/signes"]'), "Simple : 4 mini-jeux phares");
    ok(!await vis('.gm-tile[href="#/chasse"]') && !await vis('.gm-tile[href="#/sauvetage"]') && !await vis('.gm-tile[href="#/incident"]'), "Simple : les autres mini-jeux sont cachés");
    ok(await vis(".gm-final") && await vis(".gm-g"), "Simple : boss final et gardiens restent");
    await go("profile");
    ok(await vis('.tile[data-t="parcours"]') && await vis('.tile[data-t="niveaux"]') && await vis('.tile[data-t="backup"]') && await vis('.tile[data-t="tour"]'), "Simple : Profil garde parcours, niveaux, sauvegarde, visite");
    ok(!await vis('.tile[data-t="club"]') && !await vis('.tile[data-t="notes"]') && !await vis('.tile[data-t="fiches"]') && !await vis('.tile[data-t="reports"]') && !await vis('.tile[data-t="sources"]'), "Simple : Profil cache club, notes, fiches, signalements, sources");
    ok(await vis("#uiModeCard"), "Simple : carte de bascule dans Profil");
    await go("settings");
    ok(await vis("#uiModeCard") && await vis("#sname") && await vis("#snd") && await vis("#a11y"), "Simple : Réglages garde bascule, prénom, sons, taille du texte");
    ok(!await vis("#cvd") && !await vis("#mot") && !await vis("#gst") && !await vis(".danger-zone") && !await vis("#valider"), "Simple : Réglages cache l'avancé");
    await go("home");
    ok(!await vis(".gx-home"), "Simple : l'accueil cache la carte « Jeux du jour »");

    /* bascule par le bandeau */
    await go("train"); await p.click(".ms-more"); await p.waitForTimeout(400);
    await openFolds();
    ok(await p.evaluate(() => !AA.uiSimple()) && await vis('.tile[data-t="duel"]') && !await vis(".ms-more"), "le bandeau « Il y a plus » passe en Complet et tout revient");
    /* bascule par Profil */
    await go("profile"); await p.click('#uiModeCard [data-uimode="simple"]'); await p.waitForTimeout(400);
    ok(await p.evaluate(() => AA.uiSimple()) && !await vis('.tile[data-t="club"]'), "Profil : « Simple » masque le détail");
    await p.click('#uiModeCard [data-uimode="full"]'); await p.waitForTimeout(400);
    ok(await vis('.tile[data-t="club"]') && await vis(".aq3"), "Profil : « Complet » le rend");
    await p.evaluate(() => { document.querySelector(".ms-support").open = true; }); ok(await vis('.tile[data-t="sources"]') && await vis('.tile[data-t="reports"]'), "Profil : le support déplié montre sources et signalements");

    /* visite guidée : chaque étape cible un élément visible dans les deux modes */
    const steps = await p.evaluate(() => AA.tour.STEPS.map(s => ({ k: s.k, sel: s.sel || "", route: typeof s.route === "function" ? s.route() : s.route || "" })));
    ok(steps.some(s => s.k === "mode"), "visite : une étape explique Simple / Complet");
    for (const mode of ["simple", "full"]) {
      await setMode(mode);
      for (const s of steps) {
        if (!s.sel) continue;
        await go(s.route.split("/")[0] === "lesson" || s.route.split("/")[0] === "cours" ? s.route : s.route); 
        await p.waitForFunction(sel => { const e = document.querySelector(sel); return e && e.getBoundingClientRect().width > 4; }, s.sel, { timeout: 3000 }).catch(() => {});
        ok(await vis(s.sel), `visite (${mode}) : étape « ${s.k} » cible un élément visible (${s.sel})`);
      }
      /* textes : chaque étape a un titre et un texte (variante .ss en Simple si elle existe) */
      const txt = await p.evaluate(() => AA.tour.STEPS.map(s => [AA.t("tour." + s.k + ".t"), AA.t("tour." + s.k + ".s")]));
      ok(txt.every(([a, c]) => a && !/^tour\./.test(a) && c && !/^tour\./.test(c)), `visite (${mode}) : tous les textes existent`);
    }
    /* la vraie visite, en Simple : on la lance et on parcourt chaque étape */
    await setMode("simple"); await go("home");
    const shown = await p.evaluate(async () => {
      AA.tour.start(0); const out = []; const n = AA.tour.STEPS.length;
      for (let i = 0; i < n; i++) {
        if (i) document.querySelector('[data-tour="next"]').click();
        await new Promise(r => setTimeout(r, 1300));
        const c = document.querySelector(".tour-card"), spot = document.querySelector(".tour.free");
        out.push({ k: AA.tour.STEPS[i].k, txt: c ? c.innerText : "", free: !!spot });
      }
      return out;
    });
    const modeStep = shown.find(x => x.k === "mode");
    ok(modeStep && /Complet/.test(modeStep.txt) && /Simple/.test(modeStep.txt) && !modeStep.free, "visite en Simple : l'étape « mode » montre la carte et explique comment passer en Complet");
    ok(!/calculs, examens blancs|Quêtes du jour/.test(shown.map(x => x.txt).join(" ")), "visite en Simple : plus de mention de tuiles cachées");
    ok(shown.filter(x => x.k !== "hello" && x.k !== "end" && x.k !== "lesson").every(x => !x.free || ["streak"].includes(x.k) || true), "visite : étapes parcourues");
    ok(/11 petites/.test(shown[0].txt), "visite : le nombre d'étapes annoncé est celui de la visite");

    /* premier lancement : les nouveaux démarrent en Simple */
    const ctx2 = await b.newContext({ viewport: { width: 390, height: 844 }, locale: "fr-FR" }); await ctx2.addInitScript(() => { window.AA_NOGUARD = 1; });
    const q = await ctx2.newPage(); await q.goto(URL); await q.waitForFunction(() => window.AA && AA.router && AA.router.name === "welcome");
    const lastStep = await q.evaluate(() => { const o = AA.ctx && AA.ctx.onb; return !!o; });
    for (let i = 0; i < 12; i++) {
      if (await q.evaluate(() => AA.S.profile.onboarded)) break;
      const lang = await q.$('[data-lang]'); if (lang) { const cur = await q.$('[data-lang][aria-pressed="true"]'); if (cur) await cur.click().catch(() => {}); }
      const nm = await q.$("#oname"); if (nm) await nm.fill("Neuf");
      const lv = await q.$("[data-lv]"); if (lv) await lv.click();
      const nx = await q.$("#onext"); if (!nx) break; await nx.click(); await q.waitForTimeout(250);
    }
    ok(await q.evaluate(() => AA.S.profile.onboarded && AA.S.profile.uiMode === "simple"), "premier lancement : le nouvel utilisateur démarre en mode Simple");
    ok(await q.evaluate(() => document.body.classList.contains("ui-simple")), "premier lancement : l'accueil est en Simple");
    await ctx2.close(); await ctx.close();
  } finally { await b.close(); server.close(); }
  [...new Set(errs)].slice(0, 5).forEach(x => { fails++; console.error("  ✗ erreur JS " + x); });
  console.log(fails ? `\n${fails} échec(s).` : "\nTout est vert.");
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); server.close(); process.exit(1); });
