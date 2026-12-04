#!/usr/bin/env node
/* Retrouve les questions (ou cours) d'un export de signalements.
   Usage : node scripts/signalement.js fichier.json      (export « Exporter le fichier »)
           node scripts/signalement.js < colle.txt       (texte copié/partagé : le bloc ```json est lu)
           node scripts/signalement.js --id n2-12        (une question par identifiant)
   Affiche pour chaque signalement : motif, remarque, réponse donnée, et la question actuelle (texte, choix,
   bonne réponse, explication) avec le fichier à corriger. Après correction, ajouter l'identifiant dans
   AA.REPORT.handled (js/views/help.js) pour afficher « Corrigé en x.y.z » chez l'utilisateur. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, ".."), FILES = require(path.join(ROOT, "js/manifest.js"));
const sb = { window: {}, console, Intl, Math, Date, JSON, navigator: {}, matchMedia: () => ({ matches: false }) };
sb.window = sb; vm.createContext(sb);
const load = f => vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), sb, { filename: f });
["js/core/ns.js", "js/core/i18n.js", "js/core/content.js", "js/core/vrai-faux.js"].forEach(load);
vm.runInContext("AA.game = { mkCalc: null }; AA.S = { profile: {} };", sb);
FILES.js.filter(f => f.startsWith("content/") || f.startsWith("locales/")).forEach(load);
vm.runInContext("AA.content.build()", sb);
const C = sb.AA.content;
const args = process.argv.slice(2);
let reports = [];
if (args[0] === "--issues") {   /* Synthèse : issues ouvertes « signalement », les plus signalées d'abord (nécessite gh). */
  const out = require("child_process").execFileSync("gh", ["api", "-X", "GET", "repos/geoffreyofficial/abysse-academy/issues", "-f", "labels=signalement", "-f", "state=open", "-f", "per_page=100", "--paginate", "--jq", ".[] | [.number, .title, .labels[].name] | @json"], { encoding: "utf8" });
  const rows = out.split("\n").filter(Boolean).map(l => JSON.parse(l)).map(a => ({ n: a[0], title: a[1], c: +((a[1].match(/\((\d+)\)$/) || [])[1] || 1), kinds: a.slice(2).filter(x => x.startsWith("motif:")).map(x => x.slice(6)) })).sort((x, y) => y.c - x.c);
  console.log(rows.length + " élément(s) signalé(s), " + rows.reduce((s, r) => s + r.c, 0) + " signalement(s)\n");
  rows.forEach(r => console.log("#" + r.n + "  ×" + r.c + "  " + r.title.replace(/\s*\(\d+\)$/, "") + "  " + r.kinds.join(",")));
  process.exit(0);
}
if (args[0] === "--id") reports = args.slice(1).map(id => ({ qid: id, ref: id, kind: "?" }));
else {
  const raw = fs.readFileSync(args[0] || 0, "utf8");
  const m = raw.match(/```json\s*([\s\S]*?)```/);
  const j = JSON.parse(m ? m[1] : raw);
  reports = j.reports || j;
}
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith(".js") ? [path.join(d, e.name)] : []);
const SRC = walk(path.join(ROOT, "content/fr")).concat(walk(path.join(ROOT, "js/views")));
const grep = needle => { if (!needle) return ""; const hits = SRC.filter(f => fs.readFileSync(f, "utf8").includes(needle)); return hits.map(f => path.relative(ROOT, f)).join(", "); };
let missing = 0;
reports.forEach((r, i) => {
  const ref = String(r.ref || ""), id = r.qid || (r.type === "question" ? ref : "");
  const sm = ref.match(/^story:([^:]+):(.+)$/), cm = ref.match(/^scen:([^:]+):(\d+)$/);
  const q = id && C.qById[id];
  console.log(`\n#${i + 1} [${r.kind}] ${r.label || ""}  (v${r.v || "?"}, ${r.lang || "?"}${r.mode ? ", " + r.mode : ""})`);
  if (r.note) console.log("  Remarque : " + r.note);
  if (r.given) console.log("  Réponse donnée : " + r.given);
  if (sm) {
    const st = C.storyById[sm[1]], n = st && st.nodes[sm[2]];
    console.log(st ? "  Aventure " + st.id + " « " + st.title + " », scène " + sm[2] + (n ? "\n  " + (n.q || n.text || "") : " (scène introuvable)") : "  ⚠ aventure introuvable : " + sm[1]);
    if (n && n.choices) n.choices.forEach(c => console.log("   " + (c.ok ? "✓" : "·") + " " + c.t + "  → " + c.e));
    if (st) console.log("  Fichier : " + grep('id: "' + st.id + '"'));
  } else if (cm) {
    const sc = C.scenById[cm[1]], stp = sc && sc.steps[+cm[2]];
    console.log(sc ? "  Scénario " + sc.id + " « " + sc.title + " », étape " + (+cm[2] + 1) + (stp ? "\n  " + stp.q : "") : "  ⚠ scénario introuvable : " + cm[1]);
    if (stp) stp.c.forEach(o => console.log("   " + (o[1] ? "✓" : "·") + " " + o[0]));
    if (sc) console.log("  Fichier : " + grep('id: "' + sc.id + '"'));
  } else if (ref.startsWith("screen:") || (r.type === "step" && r.qtext)) {
    const needle = (r.qtext || r.text || "").slice(0, 45);
    console.log("  Écran " + ref + (r.given ? " · réponse donnée : " + r.given : "") + "\n  " + String(r.text || "").slice(0, 400));
    const where = grep(needle); console.log(where ? "  Trouvé dans : " + where : "  ⚠ texte introuvable dans le contenu (généré ?)");
  } else if (q) {
    console.log("  Discipline : " + (/^ap-/.test(q.world || "") ? "apnée" : "plongée bouteille") + "\n  Question " + q.id + " (cours " + q.m + ", monde " + q.world + ")\n  " + q.q);
    (q.c || q.opts || []).forEach((c, k) => console.log("   " + (k === q.a ? "✓" : "·") + " " + c));
    if (q.steps) console.log("   ordre : " + q.steps.map(g => Array.isArray(g) ? g.join(" + ") : g).join(" → "));
    console.log("  Explication : " + q.e + "\n  Fichier : " + (r.file || r.ref));
  } else if (r.type === "lesson") console.log("  Cours " + r.ref + " → " + (r.file || r.ref));
  else { missing++; console.log("  ⚠ question introuvable (" + (r.ref || "?") + ") — générée, supprimée ou renommée ?\n" + (r.text || "")); }
});
process.exitCode = missing ? 2 : 0;
