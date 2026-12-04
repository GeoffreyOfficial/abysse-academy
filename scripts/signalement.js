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
if (args[0] === "--id") reports = args.slice(1).map(id => ({ qid: id, ref: id, kind: "?" }));
else {
  const raw = fs.readFileSync(args[0] || 0, "utf8");
  const m = raw.match(/```json\s*([\s\S]*?)```/);
  const j = JSON.parse(m ? m[1] : raw);
  reports = j.reports || j;
}
let missing = 0;
reports.forEach((r, i) => {
  const id = r.qid || (r.type === "question" ? r.ref : "");
  const q = id && C.qById[id];
  console.log(`\n#${i + 1} [${r.kind}] ${r.label || ""}  (v${r.v || "?"}, ${r.lang || "?"}${r.mode ? ", " + r.mode : ""})`);
  if (r.note) console.log("  Remarque : " + r.note);
  if (r.given) console.log("  Réponse donnée : " + r.given);
  if (q) {
    console.log("  Question " + q.id + " (cours " + q.m + ", monde " + q.world + ")\n  " + q.q);
    (q.c || q.opts || []).forEach((c, k) => console.log("   " + (k === q.a ? "✓" : "·") + " " + c));
    if (q.steps) console.log("   ordre : " + q.steps.map(g => Array.isArray(g) ? g.join(" + ") : g).join(" → "));
    console.log("  Explication : " + q.e + "\n  Fichier : " + r.file);
  } else if (r.type === "lesson") console.log("  Cours " + r.ref + " → " + r.file);
  else { missing++; console.log("  ⚠ question introuvable (" + (r.ref || "?") + ") — générée, supprimée ou renommée ?\n" + (r.text || "")); }
});
process.exitCode = missing ? 2 : 0;
