#!/usr/bin/env node
/* =====================================================================
   Abysse Academy · tests de la version anglaise
   node tests/i18n.test.js            clés + écrans livrés (échoue s'il reste du français)
   node tests/i18n.test.js scan       montre tout le français encore affiché en anglais (diagnostic, n'échoue pas)
   1. Clés : chaque clé de locales/fr.js existe dans locales/en.js (et inversement),
      avec les mêmes {variables} et la même forme (texte, pluriel, fonction, liste).
   2. Navigateur : l'appli est lancée en anglais, chaque écran livré est ouvert et
      son texte visible est cherché pour du français (accents, mots-outils).
   Les écrans dont le contenu n'est pas encore traduit sont dans PENDING (repli
   volontaire sur le français) ; la liste se vide au fil des lots.
   ===================================================================== */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, ".."), PORT = 8795, URL = `http://localhost:${PORT}/`;
const SCAN = process.argv.includes("scan");
let fails = 0;
const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { fails++; console.error("  ✗ " + m); } };

/* ---------- 1. Clés ---------- */
const dicts = {};
global.window = global; global.AA = { i18n: { add(l, d) { dicts[l] = Object.assign(dicts[l] || {}, d); } } };
const loadLocale = f => new Function(fs.readFileSync(path.join(ROOT, f), "utf8"))();
/* Les textes d'interface que le français déclare dans les fichiers de contenu (content/fr/*.js), dans l'ordre de chargement. */
const FR_BLOCKS = require("./i18n-keys.js");
const manifest = require(path.join(ROOT, "js/manifest.js"));
/* Le français est réparti en locales/fr.js (noyau) et locales/fr-<domaine>.js : on les charge tous. */
for (const f of manifest.js.filter(f => /^locales\/fr(\.|-)/.test(f))) loadLocale(f);
for (const f of manifest.js) for (const blk of FR_BLOCKS[f] || []) Object.assign(dicts.fr, blk.dict);
const { frLeaks } = require("./i18n-leaks.js");
/* Langues déclarées dans AA.LANGS (js/core/ns.js), le français étant la référence : ajouter une langue l'ajoute ici. */
const LANGS = [...fs.readFileSync(path.join(ROOT, "js/core/ns.js"), "utf8").matchAll(/\{ id: "(\w+)", name:/g)].map(m => m[1]).filter(l => l !== "fr");
ok(LANGS.length > 0, "langues déclarées : fr, " + LANGS.join(", "));
for (const L of LANGS) {
for (const f of manifest.js.filter(f => new RegExp("^locales/" + L + "(\\.|-)").test(f))) loadLocale(f);
dicts[L] = dicts[L] || {};
for (const f of (manifest.lang[L] || [])) { const src = fs.readFileSync(path.join(ROOT, f), "utf8"); for (const blk of require("./i18n-keys.js").fromSource(src)) Object.assign(dicts[L], blk.dict); }
const vars = v => { const s = typeof v === "function" ? v.toString() : JSON.stringify(v); return [...new Set((s.match(/\{(\w+)\}/g) || []))].sort().join(" "); };
const shape = v => typeof v === "function" ? "fn" : Array.isArray(v) ? "list" : v && typeof v === "object" ? "plural" : "text";
console.log("• Clés de l'interface : " + L);
const miss = Object.keys(dicts.fr).filter(k => !(k in dicts[L])), extra = Object.keys(dicts[L]).filter(k => !(k in dicts.fr));
ok(!miss.length, `aucune clé manquante (${Object.keys(dicts.fr).length} clés)` + (miss.length ? " : " + miss.slice(0, 12).join(", ") : ""));
ok(!extra.length, "aucune clé en trop" + (extra.length ? " : " + extra.slice(0, 12).join(", ") : ""));
const bad = Object.keys(dicts.fr).filter(k => k in dicts[L] && (shape(dicts.fr[k]) !== shape(dicts[L][k]) || (shape(dicts.fr[k]) !== "fn" && vars(dicts.fr[k]) !== vars(dicts[L][k]))));
ok(!bad.length, "mêmes variables {…} et même forme dans les deux langues" + (bad.length ? " : " + bad.slice(0, 12).map(k => `${k} (${vars(dicts.fr[k])} / ${vars(dicts[L][k])})`).join("; ") : ""));
const same = Object.keys(dicts.fr).filter(k => typeof dicts.fr[k] === "string" && dicts.fr[k] === dicts[L][k] && /[a-zà-ÿ]{4,}/i.test(dicts.fr[k]) && !/^(app\.name|theme\.|cx\.n|nb\.title)/.test(k));
if (same.length) console.log("  i  textes identiques au français (à vérifier) : " + same.slice(0, 15).join(", "));
const langText = Object.values(dicts[L]).flat(3).map(x => typeof x === "string" ? x : "").join("\n");
ok(!frLeaks(langText).length, "les textes anglais ne contiennent aucun mot français" + (frLeaks(langText).length ? " : " + frLeaks(langText).slice(0, 5).join(" | ") : ""));
}

/* ---------- 2. Navigateur ---------- */
/* Écrans dont le contenu (cours, quiz, aventures…) n'est pas encore traduit : repli volontaire sur le français. */
const PENDING = require("./i18n-pending.js");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
});
(async () => {
  let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch();
  try {
    console.log("• Écrans en anglais" + (SCAN ? " (diagnostic)" : ""));
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, locale: "en-GB" }); const p = await ctx.newPage();
    const errs = []; p.on("pageerror", e => errs.push(e.message));
    await ctx.addInitScript(() => { window.AA_NOGUARD = 1; try { localStorage.setItem("abysse-academy-lang", "en"); } catch (e) {} });
    await p.goto(URL); await p.waitForFunction(() => window.AA && AA.router && document.documentElement.classList.contains("ready"));
    ok(await p.evaluate(() => document.documentElement.lang === "en" && AA.i18n.lang === "en"), "langue anglaise active (<html lang=\"en\">)");
    /* Premier lancement en anglais */
    const welcome = await p.evaluate(() => document.body.innerText);
    ok(!frLeaks(welcome).length, "premier lancement : accueil entièrement en anglais" + (frLeaks(welcome).length ? " : " + frLeaks(welcome).slice(0, 6).join(" | ") : ""));
    await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.xp = 500; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; AA.path.applyLevel("n2"); AA.content.inWorld("n2").forEach(m => (S.read[m.id] = { e: AA.u.today() })); AA.content.questions.slice(0, 30).forEach((q, i) => { S.stats[q.id] = { n: 2, ok: i % 2 }; if (i % 2) S.wrong[q.id] = { [(q.a + 1) % q.c.length]: 1 }; }); AA.store.save(true); });
    const routes = await p.evaluate(() => Object.keys(AA.router.views || {}));
    const list = routes.length ? routes : ["home", "map", "train", "lab", "profile", "settings", "search", "glossary", "about", "backup", "mistakes", "cursus", "notes", "reports", "sources", "valider", "quests", "club", "examen", "fiches", "parcours", "diagnostic", "flash", "calc", "tables", "sim", "scen", "pc", "story", "faune", "collection", "aquarium", "jeux"];
    const total = {};
    for (const r of list) {
      if (r === "welcome") continue;
      await p.evaluate(r => { try { AA.router.go(r, {}, true); } catch (e) {} }, r).catch(() => {});
      await p.waitForTimeout(120);
      const txt = await p.evaluate(() => [document.getElementById("topbar"), document.getElementById("view"), document.getElementById("tabbar")].map(e => e ? e.innerText : "").join("\n")).catch(() => "");
      let lk = frLeaks(txt);
      /* Texte venu d'un contenu pas encore traduit (cours, quiz, aventures…) : repli volontaire, compté à part. */
      const fromContent = await p.evaluate(lines => {
        if (!window.__frc) { const set = new Set(); const walk = (o, d) => { if (d > 7 || o == null) return; if (typeof o === "string") { o.replace(/<[^>]+>/g, "\n").split(/\n+/).forEach(x => { x = x.replace(/\s+/g, " ").trim(); if (x.length >= 5 && x.length < 400) set.add(x); }); } else if (typeof o === "object") for (const k in o) walk(o[k], d + 1); }; walk(AA.content, 0); window.__frc = [...set]; }
        return lines.map(l => { const n = l.replace(/\s+/g, " "); const nl = n.toLowerCase(); return window.__frc.some(c => nl.includes(c.toLowerCase())); });
      }, lk).catch(() => lk.map(() => false));
      const fromC = lk.filter((_, i) => fromContent[i]).length; lk = lk.filter((_, i) => !fromContent[i]);
      const pending = PENDING.includes(r);
      if (SCAN) { if (lk.length || fromC) console.log(`  · ${r}${pending ? " (en attente)" : ""} : ${lk.length} interface + ${fromC} contenu — ${lk.slice(0, 4).join(" | ").slice(0, 200)}`); total[r] = lk.length; if (process.env.DUMP) require("fs").appendFileSync(process.env.DUMP, lk.map(x => r + "\t" + x).join("\n") + "\n"); }
      else if (!pending) ok(!lk.length, `écran « ${r} » sans français` + (lk.length ? " : " + lk.slice(0, 5).join(" | ").slice(0, 300) : ""));
    }
    ok(!errs.length, "aucune erreur JavaScript" + (errs.length ? " : " + errs[0] : ""));
    if (SCAN) console.log("  total : " + Object.values(total).reduce((a, c) => a + c, 0) + " phrases en français sur " + Object.keys(total).length + " écrans");
  } finally { await b.close(); server.close(); }
  if (fails) { console.error(`\n${fails} échec(s)`); process.exit(SCAN ? 0 : 1); }
  console.log("\nTout est bon.");
})().catch(e => { console.error(e); process.exit(1); });
