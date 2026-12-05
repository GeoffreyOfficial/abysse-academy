#!/usr/bin/env node
/* =====================================================================
   Abysse Academy · tests de bout en bout (navigateur Chromium)
   npm test   (ou : node tests/e2e.test.js)
   Lance un petit serveur sur le dossier, puis vérifie :
   - premier lancement et chaque parcours, sans erreur JavaScript ;
   - un quiz complet, le mode 5 minutes, un boss, une aventure ;
   - reprise des anciennes sauvegardes (Ardoise N2 et schéma 2) ;
   - export/import, fusion, code de transfert compressé ;
   - fonctionnement hors ligne (service worker).
   Les sections tournent en parallèle (E2E_JOBS=1 pour les enchaîner) ;
   node tests/e2e.test.js boss chasse : seulement les sections dont le nom
   contient un de ces mots.
   Les sections sont rangées par thème dans tests/e2e/*.js (outils communs : tests/e2e/lib.js).
   ===================================================================== */
"use strict";
const lib = require("./e2e/lib.js");
const { server, chromium, state, errs, ok, runSections } = lib;
const THEMES = ["demarrage-parcours", "sauvegarde-revision", "quiz-maitrise", "boss-aventures", "cours-outils"];

(async () => {
  await new Promise(r => server.listen(lib.PORT, r));
  const b = await chromium.launch();
  try {
    const SECTIONS = THEMES.flatMap(t => require(`./e2e/${t}.js`)({ ...lib, b }));
    await runSections(SECTIONS);
  } finally {
    await b.close(); server.close();
  }
  ok(!errs.length, "aucune erreur JavaScript" + (errs.length ? " → " + [...new Set(errs)].slice(0, 6).join(" | ") : ""));
  console.log(state.fails ? `\n${state.fails} échec(s).` : "\nTout est vert.");
  process.exit(state.fails ? 1 : 0);
})().catch(e => { console.error(e); server.close(); process.exit(1); });
