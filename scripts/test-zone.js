#!/usr/bin/env node
/* Lance les tests utiles pour une zone de travail (au lieu de la suite complète).
   Usage : npm run test:zone -- <zone> [<zone>…]     |     npm run test:zone       (liste les zones)
   Étapes enchaînées (jamais deux suites navigateur en parallèle), arrêt au premier échec. python3 build.py est toujours lancé d'abord.
   La suite complète (npm test) reste réservée au Chef technique en fin de lot. */
"use strict";
const { spawnSync } = require("child_process");
const path = require("path"), ROOT = path.resolve(__dirname, "..");
const T = f => "node tests/" + f;
const E = (...mots) => "node tests/e2e.test.js " + mots.map(m => JSON.stringify(m)).join(" ");
const BASE = ["python3 build.py", T("carte-code.test.js"), T("content.test.js")];
const ZONES = {
  contenu:       { quoi: "contenu FR (cours, quiz, aventures…) sans navigateur", cmd: [T("i18n.test.js"), T("i18n-content.test.js"), T("table-mn90.test.js")] },
  quiz:          { quoi: "questions, maîtrise, séries, vrai/faux", cmd: [T("i18n.test.js"), E("Maîtrise", "Jamais deux", "Plongée du jour", "Questions", "Procédures"), T("fermer-quiz.test.js"), T("ordre-glisser.test.js"), T("recommencer-quiz.test.js"), T("retour-telephone.test.js"), T("croix-retour-origine.test.js")] },
  cours:         { quoi: "cours, schémas, formules, faune", cmd: [T("approfondir.test.js"), T("onglet-cours-defilement.test.js"), T("largeur-cours.test.js") + " rapide", T("schemas-lisibles.test.js") + " rapide", T("faune-cartes.test.js"), E("Formules", "Calculatrice", "Faune"), T("sweep.test.js") + " rapide"] },
  traduction:    { quoi: "anglais : clés d'interface, contenu traduit, débordements EN", cmd: [T("i18n.test.js"), T("i18n-content.test.js"), T("onboarding-langue.test.js"), T("sweep.test.js") + " rapide"] },
  design:        { quoi: "styles, responsive, iPhone, contrastes", cmd: [T("largeur-cours.test.js") + " rapide", T("sweep.test.js") + " rapide", T("overlap.test.js") + " rapide", T("iphone.test.js"), T("contrast.test.js"), T("champs-safe-area.test.js"), T("explique-debordement.test.js"), T("legendaires.test.js")] },
  parcours:      { quoi: "parcours, tuteur, accueil, réglages, mode Simple", cmd: [E("Mon parcours", "Prochaine étape", "Cursus", "Un seul point", "Réglages", "Premier lancement"), T("mode-simple.test.js"), T("croix-retour-origine.test.js"), T("aventure-du-jour.test.js"), T("sweep.test.js") + " rapide"] },
  aventures:     { quoi: "aventures, boss, mer en coupe, scénarios", cmd: [E("Boss", "Combats", "Aventures", "Mise en scène", "Parties"), T("stage.test.js") + " rapide", T("overlap.test.js") + " rapide", T("secours-intervenir.test.js")] },
  apnee:         { quoi: "discipline apnée (contenu, outils, avatar)", cmd: [T("i18n.test.js"), T("i18n-content.test.js"), E("Premier lancement", "Mon parcours"), T("stage.test.js") + " rapide"] },
  signalements:  { quoi: "signalements, 👍/👎, journal d'erreurs, Worker", cmd: [T("signalement.test.js"), T("signalement-nav.test.js"), T("signalements-suivi.test.js"), T("signalements-worker.test.mjs"), T("retour-cours.test.js"), T("signalements-retour.test.js"), T("signalements-file.test.js")] },
  sauvegarde:    { quoi: "sauvegarde, synchro Drive, hors ligne, mise à jour", cmd: [T("sync-fusion.test.js"), T("synchro-appareils.test.js"), E("Sauvegarde", "Hors ligne", "Briefing"), T("maj-android.test.js")] },
  android:       { quoi: "build et appli Android (le détail est dans ANDROID.md)", cmd: [T("build-fresh.test.js"), T("maj-android.test.js")] },
  outils:        { quoi: "simulateur, calculatrice, calculs", cmd: [E("simulateur", "Calculatrice", "Bouton retour"), T("scenarios.test.js")] },
};
const noms = process.argv.slice(2);
if (!noms.length || noms.some(n => !ZONES[n])) {
  if (noms.some(n => !ZONES[n])) console.error("Zone inconnue : " + noms.filter(n => !ZONES[n]).join(", ") + "\n");
  console.log("Zones disponibles :\n" + Object.entries(ZONES).map(([k, z]) => `  ${k.padEnd(13)} ${z.quoi}`).join("\n") + "\n\nExemple : npm run test:zone -- quiz cours");
  process.exit(noms.length ? 2 : 0);
}
const seen = new Set(), steps = [];
for (const c of [...BASE, ...noms.flatMap(n => ZONES[n].cmd)]) if (!seen.has(c)) { seen.add(c); steps.push(c); }
const T0 = Date.now();
for (const c of steps) {
  const t = Date.now(); console.log("\n▶ " + c);
  const r = spawnSync(c, { cwd: ROOT, shell: true, stdio: "inherit" });
  if (r.status !== 0) { console.error(`\n✗ échec : ${c}\n(zone ${noms.join(" + ")} ; seul cet échec est à corriger, puis relance la zone)`); process.exit(r.status || 1); }
  console.log(`  ✓ ${((Date.now() - t) / 1000).toFixed(0)} s`);
}
console.log(`\nZone ${noms.join(" + ")} : tout est vert (${((Date.now() - T0) / 1000).toFixed(0)} s). La suite complète reste à lancer par le Chef technique.`);
