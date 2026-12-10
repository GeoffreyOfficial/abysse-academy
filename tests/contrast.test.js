#!/usr/bin/env node
/* =====================================================================
   Abysse Academy · contrastes des textes (WCAG 2.1 AA)
   1. Jetons : pour chaque thème (et le mode daltonien), les couleurs de
      texte sur les fonds (4,5:1), le texte des boutons pleins sur leur
      couleur (4,5:1). Sans navigateur, quelques millisecondes.
   2. Écrans : dans Chromium, chaque texte visible de chaque écran, dans
      chaque thème, comparé à son vrai fond (calques semi-transparents et
      dégradés compris : le pire arrêt du dégradé compte). 4,5:1, ou 3:1
      pour le grand texte (24 px, ou 18,7 px en gras).
   node tests/contrast.test.js            jetons + écrans (rapide)
   node tests/contrast.test.js complet    jetons + tous les écrans et cours
   node tests/contrast.test.js cours      jetons + chaque cours (Essentiel, Approfondir)
   node tests/contrast.test.js jetons     jetons seulement
   CONTRAST_REPORT=fichier.json : écrit le détail des mesures.
   ===================================================================== */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, ".."), MODE = process.argv[2] || "rapide";

/* ---------- Couleurs ---------- */
const hex = h => { h = h.replace("#", ""); if (h.length === 3) h = h.split("").map(c => c + c).join(""); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)).concat(h.length === 8 ? parseInt(h.slice(6), 16) / 255 : 1); };
const parse = s => { s = s.trim(); if (s[0] === "#") return hex(s); const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[,\s/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p[3] == null ? 1 : p[3]]; };
const over = (top, bot) => { const a = top[3]; return [0, 1, 2].map(i => top[i] * a + bot[i] * (1 - a)).concat(1); };
const lum = c => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

/* ---------- 1. Jetons ---------- */
function readThemes() {
  const css = ["css/tokens.css", "css/themes-cours.css", "css/themes-ambiances.css"].map(f => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n").replace(/\/\*[\s\S]*?\*\//g, "");
  const themes = {};
  const re = /([^{}]*?)\{([^{}]*)\}/g; let m;
  while ((m = re.exec(css))) {
    const sel = m[1].trim();
    const ids2 = sel.split(",").map(s => s.trim()).map(s => s === ":root" ? "abysse" : (s.match(/^\[data-aa-theme="([a-z]+)"\]$/) || [])[1]).filter(Boolean);
    if (!ids2.length) continue;
    const vars = {}; m[2].replace(/--([\w-]+)\s*:\s*([^;]+)/g, (_, k, v) => { vars[k] = v.trim(); });
    if (!vars.ink) continue;
    ids2.forEach(id => { themes[id] = Object.assign(themes[id] || {}, vars); });
  }
  /* Mode daltonien (css/mise-en-page-adaptative.css) */
  const ad = fs.readFileSync(path.join(ROOT, "css/mise-en-page-adaptative.css"), "utf8");
  const cvd = {}; ad.replace(/\/\*[\s\S]*?\*\//g, "").replace(/([^{}]*)\{([^{}]*)\}/g, (_, sel, body) => { if (!/data-aa-cvd\]\s*$/.test(sel.trim()) || !/--ok/.test(body)) return; const v = {}; body.replace(/--([\w-]+)\s*:\s*([^;]+)/g, (_, k, x) => { v[k] = x.trim(); }); sel.split(",").forEach(x => { const id = (x.match(/data-aa-theme="([a-z]+)"/) || [])[1]; cvd[id || "*"] = Object.assign(cvd[id || "*"] || {}, v); }); });
  Object.keys(themes).forEach(id => { themes[id + "+daltonien"] = Object.assign({}, themes[id], cvd["*"], cvd[id] || {}); });
  return themes;
}
function tokenAudit() {
  const themes = readThemes(), bad = [], rows = [];
  for (const [id, v] of Object.entries(themes)) {
    const C = k => parse(v[k]), bgs = ["bg", "surface", "surface-2", "surface-3"];
    const check = (fg, bgName, bgCol, min, why) => { const r = ratio(fg[3] < 1 ? over(fg, bgCol) : fg, bgCol); rows.push({ theme: id, pair: why, ratio: +r.toFixed(2), min }); if (r < min) bad.push(`${id} : ${why} = ${r.toFixed(2)}:1 (< ${min})`); };
    const texts = id.endsWith("+daltonien") ? ["ok", "bad"] : ["ink", "ink-2", "muted", "primary", "accent", "gold", "ok", "bad"];
    for (const k of texts) for (const b of bgs) check(C(k), b, C(b), 4.5, `--${k} sur --${b}`);
    /* Texte coloré sur sa pastille douce (chip.gold, chip.pri…) posée sur une carte */
    for (const k of id.endsWith("+daltonien") ? ["ok", "bad"] : ["primary", "accent", "gold", "ok", "bad"]) if (v[k + "-soft"]) check(C(k), `--${k}-soft`, over(C(k + "-soft"), C("surface")), 4.5, `--${k} sur --${k}-soft (carte)`);
    if (!id.endsWith("+daltonien")) {
      for (const k of ["primary", "accent", "gold"]) check(C(k + "-ink"), `--${k}`, C(k), 4.5, `--${k}-ink sur --${k} (bouton plein)`);
      /* Couleurs de monde : écrites en texte (« Monde 3 », « Prochaine étape ») */
      Object.keys(v).filter(k => k.startsWith("world-")).forEach(k => ["bg", "surface", "surface-3"].forEach(b => check(C(k), b, C(b), 4.5, `--${k} sur --${b}`)));
    }
  }
  /* Chaque thème déclaré dans AA.THEMES (js/core/ns.js, js/views/themes-cours-premium.js) a ses jetons CSS et son nom FR + EN. */
  const decl = fs.readFileSync(path.join(ROOT, "js/core/ns.js"), "utf8") + fs.readFileSync(path.join(ROOT, "js/views/themes-cours-premium.js"), "utf8");
  const ids = [...decl.matchAll(/\{ id: "([a-z]+)", preview: \[/g)].map(m => m[1]).filter(id => id !== "auto");
  const loc = l => fs.readFileSync(path.join(ROOT, "locales", l + ".js"), "utf8");
  for (const id of ids) {
    if (!themes[id]) bad.push(`${id} : thème déclaré sans jetons CSS`);
    for (const l of ["fr", "en"]) if (!new RegExp(`"theme\\.${id}"\\s*:`).test(loc(l))) bad.push(`${id} : nom manquant dans locales/${l}.js`);
  }
  if (ids.length < 10) bad.push(`seulement ${ids.length} thèmes repérés dans AA.THEMES`);
  return { bad, rows, n: Object.keys(themes).length };
}

/* ---------- 2. Écrans ---------- */
const SCREENS_FAST = ["home", "map/n2", "train", "lab", "profile", "settings", "jeux", "story", "boss/n2", "progres", "cursus", "lesson/pression/essentiel", "lesson/pression/approfondir", "examen", "collection", "quests"];
const SCREENS_FULL = SCREENS_FAST.concat(["map/n4", "flash", "sim", "pc", "scen", "scen/s1", "calc", "tables", "club", "cours", "cours/n3", "progres/n3", "moniteur", "search/palier", "jeux/n2", "aquarium", "boss/n1", "map/decouverte", "map/n3", "fiches/e2/e2-evaluer", "palier", "chasse", "signes", "sauvetage", "incident", "story/n2-guidee", "story/n2-fosse", "notes", "gardien/pression", "paires", "vraifaux", "glossary", "mistakes", "backup", "parcours", "cursus/e2", "carnet", "examen/n3/quick", "fiches/n2", "brief", "succ", "reports", "sources", "valider", "faune", "lesson/pression/memo", "lesson/archimede/essentiel", "lesson/desat/essentiel"]);

/* Mesure dans la page : chaque nœud texte visible, sa couleur réelle et son fond réel. */
function measure() {
  const cv = document.createElement("canvas"); cv.width = cv.height = 1; const cx = cv.getContext("2d", { willReadFrequently: true });
  const norm = s => { cx.clearRect(0, 0, 1, 1); cx.fillStyle = "#000"; cx.fillStyle = s; cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  const over = (t, b) => { const a = t[3]; return [0, 1, 2].map(i => t[i] * a + b[i] * (1 - a)).concat(1); };
  const lum = c => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const root = getComputedStyle(document.documentElement), pageBg = norm(root.getPropertyValue("--bg"));
  const stops = img => (img.match(/(rgba?\([^)]*\)|color\([^)]*\)|#[0-9a-f]{3,8}\b)/gi) || []).map(norm);
  /* Fonds possibles d'un élément : liste de couleurs (plusieurs si un dégradé est en jeu). */
  const bgOf = el => {
    const layers = []; let e = el, img = null;
    for (; e && e.nodeType === 1; e = e.parentElement) {
      const cs = getComputedStyle(e), c = norm(cs.backgroundColor);
      if (cs.backgroundImage && cs.backgroundImage !== "none" && !img) { if (/url\(/.test(cs.backgroundImage)) return null; const st = stops(cs.backgroundImage).filter(s => s[3] > 0); if (st.length) { img = { st, at: layers.length }; } }
      if (c[3] > 0) layers.push(c);
      if (c[3] >= 0.99 || (img && img.st.every(s => s[3] >= 0.99))) break;
    }
    const compose = base => { let col = base; for (let i = layers.length - 1; i >= 0; i--) col = over(layers[i], col); return col; };
    const base = layers.length && layers[layers.length - 1][3] >= 0.99 ? null : pageBg;
    if (!img) return [compose(base || layers.pop() || pageBg)];
    /* Dégradé : on teste chaque arrêt de couleur comme fond. */
    return img.st.map(s => { let col = over(s, base || pageBg); for (let i = img.at - 1; i >= 0; i--) col = over(layers[i], col); return col; });
  };
  const out = [], seen = new Set();
  const walker = document.createTreeWalker(document.querySelector("#app") || document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = walker.nextNode());) {
    const el = n.parentElement; if (!el || !n.textContent.trim() || seen.has(el)) continue; seen.add(el);
    if (el.closest("svg, [aria-hidden='true'], .sr-only, .visually-hidden, script, style, button:disabled, [disabled], #scene, canvas")) continue;
    const rc = el.getBoundingClientRect(); if (rc.width < 2 || rc.height < 2) continue;
    const cs = getComputedStyle(el); if (cs.visibility === "hidden" || +cs.opacity === 0) continue;
    let op = 1; for (let e = el; e; e = e.parentElement) { const o = +getComputedStyle(e).opacity; op *= o; if (o === 0) break; }
    if (op < 0.05) continue;
    const bgs = bgOf(el); if (!bgs) continue;
    const fg = norm(cs.color); if (cs.webkitTextFillColor && cs.webkitTextFillColor !== cs.color) { const f2 = norm(cs.webkitTextFillColor); if (f2[3] === 0) continue; }
    const fs = parseFloat(cs.fontSize), bold = +cs.fontWeight >= 700, large = fs >= 24 || (bold && fs >= 18.66);
    const r = Math.min(...bgs.map(b => ratio(over([fg[0], fg[1], fg[2], fg[3] * op], b), b)));
    const min = large ? 3 : 4.5;
    if (r < min) {
      const path = []; for (let e = el; e && e.id !== "view" && path.length < 3; e = e.parentElement) path.unshift(e.tagName.toLowerCase() + [...e.classList].slice(0, 2).map(c => "." + c).join(""));
      out.push({ sel: path.join(" > "), txt: n.textContent.trim().slice(0, 40), r: +r.toFixed(2), min, fg: cs.color, bg: bgs.map(b => `rgb(${b.slice(0, 3).map(Math.round)})`)[0] });
    }
  }
  return out;
}

/* Calculatrice flottante (#divecalc, hors #app donc absente de measure) : texte et boutons-icônes (3:1), sur chaque arrêt du dégradé du panneau.
   Un thème clair donnait aux boutons du haut un fond blanc sous une icône claire : ce cas n'était mesuré nulle part. */
function measureCalc() {
  const cv = document.createElement("canvas"); cv.width = cv.height = 1; const cx = cv.getContext("2d", { willReadFrequently: true });
  const norm = s => { cx.clearRect(0, 0, 1, 1); cx.fillStyle = "#000"; cx.fillStyle = s; cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  const over = (t, b) => [0, 1, 2].map(i => t[i] * t[3] + b[i] * (1 - t[3])).concat(1);
  const lum = c => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const P = document.getElementById("divecalc"); if (!P) return [{ sel: "#divecalc", txt: "panneau absent", r: 0, min: 1, fg: "", bg: "" }];
  const stops = (getComputedStyle(P).backgroundImage.match(/rgba?\([^)]*\)/g) || []).map(norm);
  const out = [], seen = new Set();
  const chk = (el, label, min) => {
    const rc = el.getBoundingClientRect(); if (rc.width < 2 || rc.height < 2) return;
    const cs = getComputedStyle(el); if (cs.visibility === "hidden" || +cs.opacity === 0) return;
    const layers = []; for (let e = el; e && e !== P; e = e.parentElement) { const c = norm(getComputedStyle(e).backgroundColor); if (c[3] > 0) layers.push(c); }
    const fg = norm(cs.color);
    const own = (cs.backgroundImage.match(/rgba?\([^)]*\)/g) || []).map(norm).filter(c => c[3] > 0.5), bases = own.length ? own : stops;
    const r = Math.min(...bases.map(st => { let b = st; for (let i = layers.length - 1; i >= 0; i--) b = over(layers[i], b); return ratio(over(fg, b), b); }));
    if (r < min) out.push({ sel: "#divecalc " + label, txt: (el.id || el.className || el.tagName).toString().slice(0, 30), r: +r.toFixed(2), min, fg: cs.color, bg: "panneau" });
  };
  P.querySelectorAll(".iconbtn").forEach(b => chk(b, "icône " + (b.id || ""), 3));
  const w = document.createTreeWalker(P, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) { const el = n.parentElement; if (!n.textContent.trim() || seen.has(el) || el.closest(".dc-sea, svg, [aria-hidden='true'], button:disabled")) continue; seen.add(el); if (getComputedStyle(el).position === "absolute" && el.getBoundingClientRect().width < 3) continue; chk(el, el.tagName.toLowerCase() + "." + [...el.classList].join("."), 4.5); }
  return out;
}

async function screenAudit(screens, themes) {
  let chromium; try { ({ chromium } = require("playwright")); } catch (e) { ({ chromium } = require("@playwright/test")); }
  const PORT = 8794, URL = `http://localhost:${PORT}/`;
  const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".webp": "image/webp" };
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
    const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
  });
  await new Promise(r => server.listen(PORT, r));
  const b = await chromium.launch(), found = {}, errs = []; let n = 0;
  try {
    const JOBS = Math.max(1, +process.env.CONTRAST_JOBS || Math.min(4, require("os").cpus().length)); let k = 0;
    const one = async th => {
      const [theme, cvd] = th.split("+");
      const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce", locale: "fr-FR" }); await ctx.addInitScript(() => { window.AA_NOGUARD = 1; }); const p = await ctx.newPage();
      p.on("pageerror", e => errs.push(`${th} ${e.message}`));
      await p.goto(URL); await p.waitForFunction(() => window.AA && AA.router && AA.router.name);
      await p.evaluate(([theme, cvd]) => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Contraste"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; S.unlockAll = true; S.profile.motion = false; S.profile.theme = theme; if (cvd) S.profile.cvd = true; S.profile.examDate = AA.u.addDays(30); S.days = Array.from({ length: 20 }, (_, i) => AA.u.addDays(-i)).reverse(); S.xp = 4321; AA.store.save(); }, [theme, cvd]);
      await p.reload(); await p.waitForFunction(() => document.documentElement.classList.contains("ready"));
      if (cvd) await p.evaluate(() => { document.documentElement.dataset.aaCvd = "1"; });
      const list = screens === "cours" ? await p.evaluate(() => AA.content.modules.flatMap(m => [`lesson/${m.id}/essentiel`, `lesson/${m.id}/approfondir`])) : screens;
      for (const r of list) {
        await p.evaluate(r => new Promise(res => { const go = () => requestAnimationFrame(() => requestAnimationFrame(res)); addEventListener("hashchange", go, { once: true }); setTimeout(res, 400); location.hash = "#/" + r; }), r);
        await p.waitForTimeout(250); n++;
        const res = await p.evaluate(measure);
        for (const x of res) { const key = `${th}|${x.sel}|${x.fg}`; (found[key] = found[key] || Object.assign({ theme: th, screens: [] }, x)).screens.push(r); if (x.r < found[key].r) Object.assign(found[key], { r: x.r, bg: x.bg, txt: x.txt }); }
      }
      /* Calculatrice ouverte puis réduite, dans chaque thème. */
      for (const st of ["calc", "calc-mini"]) {
        await p.evaluate(m => { AA.calc.open({}); const pn = document.getElementById("divecalc"); if (pn) pn.classList.toggle("mini", m); }, st === "calc-mini");
        await p.waitForTimeout(300); n++;
        const res = await p.evaluate(measureCalc);
        for (const x of res) { const key = `${th}|${st}|${x.sel}|${x.fg}`; (found[key] = found[key] || Object.assign({ theme: th, screens: [st] }, x)); }
      }
      await ctx.close();
    };
    await Promise.all(Array.from({ length: Math.min(JOBS, themes.length) }, async () => { while (k < themes.length) await one(themes[k++]); }));
  } finally { await b.close(); server.close(); }
  return { found: Object.values(found).sort((a, b) => a.r - b.r), errs, n };
}

(async () => {
  const tk = tokenAudit();
  tk.bad.forEach(x => console.error("  ✗ jeton " + x));
  console.log(`Jetons : ${tk.n} thèmes, ${tk.rows.length} paires mesurées, ${tk.bad.length} sous le seuil.`);
  let sc = { found: [], errs: [], n: 0 };
  if (MODE !== "jetons") {
    const themes = ["abysse", "lagon", "corail", "contraste", "nacre", "minuit", "recif", "aube", "kelp", "biolum", "epave", "crepuscule", "abysse+cvd", "lagon+cvd", "recif+cvd", "kelp+cvd"];
    sc = await screenAudit(MODE === "complet" ? SCREENS_FULL : MODE === "cours" ? "cours" : SCREENS_FAST, themes);
    sc.found.forEach(x => console.error(`  ✗ ${x.theme} ${x.r}:1 (< ${x.min}) ${x.sel} « ${x.txt} » ${x.fg} sur ${x.bg} [${[...new Set(x.screens)].slice(0, 3).join(", ")}]`));
    [...new Set(sc.errs)].slice(0, 5).forEach(x => console.error("  ✗ erreur JS " + x));
    console.log(`Écrans : ${sc.n} écrans × thèmes vérifiés, ${sc.found.length} texte(s) sous le seuil.`);
  }
  if (process.env.CONTRAST_REPORT) fs.writeFileSync(process.env.CONTRAST_REPORT, JSON.stringify({ tokens: tk.rows, tokenBad: tk.bad, screens: sc.found }, null, 1));
  const total = tk.bad.length + sc.found.length + sc.errs.length;
  console.log(total ? `\n${total} problème(s) de contraste.` : "\nTous les contrastes sont au niveau AA.");
  process.exit(total ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
