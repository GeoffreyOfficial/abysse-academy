#!/usr/bin/env node
/* Génère docs/CARTE-CODE.md : la carte du code (rôle de chaque fichier, écrans, clés de sauvegarde, tests associés).
   Usage : node scripts/carte-code.js            écrit docs/CARTE-CODE.md
           node scripts/carte-code.js --check    échoue si le fichier est périmé (utilisé par tests/carte-code.test.js)
   Tout est déduit du code (en-têtes de fichiers, AA.view(...), AA.S.xxx, références dans tests/) : rien à écrire à la main.
   Un nouveau fichier doit donc avoir un en-tête qui dit son rôle dans sa première ligne de commentaire. */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "docs/CARTE-CODE.md");
const rd = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const walk = d => fs.existsSync(path.join(ROOT, d)) ? fs.readdirSync(path.join(ROOT, d), { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(d + "/" + e.name) : [d + "/" + e.name]).sort() : [];
const manifest = require(path.join(ROOT, "js/manifest.js"));
const ORDER = new Map(); [...manifest.js, ...manifest.css].forEach((f, i) => { if (!ORDER.has(f)) ORDER.set(f, ORDER.size + 1); });

/* Rôle = première phrase utile du premier commentaire du fichier. */
function role(f) {
  const t = rd(f);
  const m = t.match(/^\s*(?:#!.*\n)?\s*\/\*([\s\S]*?)\*\//) || t.match(/^\s*(?:(?:\/\/|#)[^\n]*\n)+/);
  if (!m) return "(sans en-tête : à ajouter)";
  let lines = (m[1] !== undefined ? m[1] : m[0]).split("\n").map(l => l.replace(/^\s*(\/\/|\*|#)?\s*/, "").replace(/^[=\-─]{3,}.*$/, "").trim()).filter(Boolean);
  if (!lines.length) return "(sans en-tête : à ajouter)";
  const clean = x => x.replace(/^Abysse Academy\b\s*/i, "").replace(/^v?\d+(\.\d+)*\s*/, "").replace(/^[·:\-–]+\s*/, "").replace(/^contenu (FR|EN)\s*[·:]?\s*[\d.]*\s*[·:\-–]?\s*/i, "").replace(/^[·:\-–]+\s*/, "").trim();
  let s = clean(lines[0]);
  if (s.length < 3) s = clean(lines[1] || "") || lines[0];
  else if (s.length < 40 && lines[1] && !/[.:]$/.test(s)) s += " : " + clean(lines[1]).replace(/^[-•]\s*/, "");
  s = s.split(/(?<=[.!?])\s/)[0].replace(/\|/g, "/");
  return s.length > 120 ? s.slice(0, 117).replace(/\s+\S*$/, "") + "…" : s;
}
const uniq = a => [...new Set(a)];
const top = (a, n) => { const c = {}; a.forEach(x => (c[x] = (c[x] || 0) + 1)); return Object.keys(c).sort((x, y) => c[y] - c[x] || x.localeCompare(y)).slice(0, n); };
const tests = [...walk("tests"), ...walk("tests/e2e")].filter(f => /\.(js|mjs)$/.test(f)); /* walk("tests") inclut déjà tests/e2e */
const TESTS = uniq(tests).map(f => ({ f, t: rd(f) }));
const testsFor = (f, views) => {
  const base = path.basename(f), hits = TESTS.filter(x => (x.f !== f) && (x.t.includes(base) || views.some(v => new RegExp("(#/|router\\.go\\([\"'])" + v + "\\b").test(x.t)))).map(x => path.basename(x.f).replace(/\.test\.(m?js)$/, ".test.$1"));
  const specific = hits.filter(h => !/^(e2e|sweep|overlap|iphone|contrast|content)\./.test(h) && !/^(boss-aventures|cours-outils|demarrage-parcours|quiz-maitrise|sauvegarde-revision)\.js$/.test(h));
  const e2e = TESTS.filter(x => /tests\/e2e\//.test(x.f) && x.f !== f && (x.t.includes(base) || views.some(v => new RegExp("(#/|router\\.go\\([\"'])" + v + "\\b").test(x.t)))).map(x => path.basename(x.f));
  const all = uniq(specific.concat(e2e.map(x => "e2e/" + x)));
  return all.length > 3 ? all.slice(0, 3).join(", ") + " +" + (all.length - 3) : all.join(", ") || "sweep/overlap (balayage général)";
};

const viewDefs = {}; /* nom d'écran -> fichiers qui le (re)définissent, dans l'ordre du manifeste */
const rows = { core: [], ui: [], views: [] };
for (const f of manifest.js.filter(f => /^js\/(core|ui|views)\//.test(f)).concat(manifest.js.filter(f => f === "js/app.js"))) {
  const t = rd(f), views = uniq([...t.matchAll(/AA\.view\("([\w-]+)"/g)].map(m => m[1]));
  views.forEach(v => (viewDefs[v] = (viewDefs[v] || []).concat(f)));
  const exp = uniq([...t.matchAll(/^ {0,2}AA\.([A-Za-z_]\w*)\s*=[^=>]/gm)].map(m => m[1])).filter(x => x !== "view").slice(0, 6);
  const keys = top([...t.matchAll(/\b(?:AA\.S|S)\.([a-zA-Z_]\w*)/g)].map(m => m[1]).filter(k => !/^(profile|save|stats)$/.test(k) || true), 6);
  const kind = f.startsWith("js/core/") ? "core" : f.startsWith("js/ui/") ? "ui" : "views";
  rows[kind].push({ f, n: ORDER.get(f), role: role(f), views, exp, keys, tests: testsFor(f, views) });
}
const code = s => s.length ? s.map(x => "`" + x + "`").join(" ") : "";
const esc = s => s.replace(/\|/g, "\\|");
const table = (list, withViews) => ["| N° | Fichier | Rôle | " + (withViews ? "Écrans · exports" : "Exports") + " | Clés de sauvegarde (`AA.S.…`) | Tests |", "|---|---|---|---|---|---|"]
  .concat(list.map(r => `| ${r.n} | \`${r.f.replace(/^js\/(core|ui|views)\//, "")}\` | ${esc(r.role)} | ${withViews ? code(r.views.map(v => "#/" + v)) + (r.views.length && r.exp.length ? " · " : "") : ""}${code(r.exp.map(x => "AA." + x))} | ${code(r.keys)} | ${esc(r.tests)} |`)).join("\n");

let md = `# CARTE-CODE.md · carte du code (généré, ne pas modifier à la main)

> Généré par \`node scripts/carte-code.js\` à partir des en-têtes de fichiers, des \`AA.view(...)\`, des \`AA.S.xxx\` et des références dans \`tests/\`. \`tests/carte-code.test.js\` échoue si ce fichier est périmé : relance la commande puis commite. Un fichier sans en-tête apparaît « sans en-tête : à ajouter ».
> **N°** = rang de chargement dans \`js/manifest.js\` (un fichier chargé plus tard peut redéfinir un écran ou un export des précédents). Pour savoir où modifier quoi, commence par l'index de \`docs/EQUIPE.md\`.

## Écrans (\`AA.view\`) : qui les définit

Le **dernier** fichier de la liste est celui qui est affiché ; les précédents sont des versions anciennes encore chargées. Modifie le dernier.

| Écran | Fichiers (ordre de chargement) |
|---|---|
`;
md += Object.keys(viewDefs).sort().map(v => `| \`#/${v}\` | ${viewDefs[v].map((f, i, a) => (i === a.length - 1 ? "**" : "") + "`" + f.replace("js/views/", "").replace("js/", "") + "`" + (i === a.length - 1 ? "**" : "")).join(" → ")} |`).join("\n") + "\n";
md += `\n## Moteur (\`js/core/\`)\n\n${table(rows.core, false)}\n\n## Éléments d'interface (\`js/ui/\`)\n\n${table(rows.ui, false)}\n\n## Écrans (\`js/views/\`) et démarrage\n\n${table(rows.views, true)}\n`;

/* CSS */
const css = manifest.css.map(f => ({ f, n: ORDER.get(f), role: role(f), kb: Math.round(rd(f).length / 1024) }));
md += `\n## Styles (\`css/\`), dans l'ordre de la cascade\n\n| N° | Fichier | Rôle | Ko |\n|---|---|---|---|\n` + css.map(r => `| ${r.n} | \`${r.f.replace(/^css\//, "")}\` | ${esc(r.role)} | ${r.kb} |`).join("\n") + "\n";

/* Contenu */
const contentRows = lang => walk("content/" + lang).filter(f => f.endsWith(".js")).map(f => {
  const t = rd(f), api = uniq([...t.matchAll(/\b(?:C|AA\.content)\.(module|world|rename|story|boss|cards|scenarios|questions|diagram[s]?|extend|[a-z]+)\s*\(/g)].map(m => m[1])).filter(x => !/^(i18n|add)$/.test(x)).slice(0, 4);
  return `| \`${f.replace("content/" + lang + "/", "")}\` | ${esc(role(f))} | ${code(api)} |`;
});
md += `\n## Contenu français (\`content/fr/\`, référence)\n\nChaque fichier est chargé par \`js/manifest.js\` (liste \`js\`). L'anglais a les **mêmes noms** dans \`content/en/\` (ou \`content/en/apnee-*.js\` pour l'apnée) et est chargé à la demande (\`AA_LANG_FILES\`).\n\n| Fichier | Rôle | Appels de l'API contenu |\n|---|---|---|\n${contentRows("fr").join("\n")}\n`;
const en = walk("content/en").filter(f => f.endsWith(".js")).map(f => "`" + path.basename(f) + "`");
md += `\n## Contenu anglais (\`content/en/\`)\n\n${en.length} fichiers : ${en.join(" ")}\n`;

/* Textes d'interface */
const loc = walk("locales").map(f => { const t = rd(f); const ks = [...t.matchAll(/^\s*"([a-zA-Z0-9_-]+)\.[^"]*":/gm)].map(m => m[1]); return `| \`${path.basename(f)}\` | ${esc(role(f))} | ${code(top(ks, 8))} |`; });
md += `\n## Textes d'interface (\`locales/\`)\n\nUne clé va dans le fichier de son préfixe, en FR **et** EN, avec le même nom de fichier.\n\n| Fichier | Rôle | Préfixes de clés les plus fréquents |\n|---|---|---|\n${loc.join("\n")}\n`;

/* Tests et outils */
const trows = tests.filter(f => !/\/(i18n-keys|i18n-leaks|i18n-pending|quiz-metrics|xp-sim)\.js$/.test(f)).map(f => `| \`${f.replace(/^tests\//, "")}\` | ${esc(role(f))} |`);
md += `\n## Tests (\`tests/\`)\n\nLancer par zone : \`npm run test:zone -- <zone>\` (voir \`docs/EQUIPE.md\`). Suite complète : \`npm test\`.\n\n| Fichier | Ce qu'il vérifie |\n|---|---|\n${trows.join("\n")}\n`;
const scripts = walk("scripts").filter(f => f.endsWith(".js")).map(f => `| \`${f.replace("scripts/", "")}\` | ${esc(role(f))} |`);
const wf = walk(".github/workflows").map(f => `| \`${f.replace(".github/workflows/", "")}\` | ${esc(role(f).replace(/^#\s*/, ""))} |`);
md += `\n## Scripts et workflows\n\n| Fichier | Rôle |\n|---|---|\n${scripts.join("\n")}\n${wf.join("\n")}\n`;

md = md.replace(/\n{3,}/g, "\n\n");
if (process.argv.includes("--check")) {
  const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : "";
  if (cur !== md) { console.error("docs/CARTE-CODE.md est périmé : lance `node scripts/carte-code.js` puis commite le résultat."); process.exit(1); }
  console.log("CARTE-CODE.md à jour");
} else { fs.writeFileSync(OUT, md); console.log("docs/CARTE-CODE.md écrit (" + md.split("\n").length + " lignes, " + Math.round(md.length / 1024) + " Ko)"); }
