/* =====================================================================
   Abysse Academy · liste des fichiers, dans l'ordre de chargement.
   Source unique : lue par build.py (index.html, sw.js, version un seul
   fichier), par prepare-www.js (Android) et par les tests.
   L'ORDRE COMPTE : un fichier peut compléter ou remplacer ce que les
   précédents ont défini (ex. AA.content.extend, AA.view redéfini).
   Pour ajouter un fichier : l'écrire ici, puis lancer python3 build.py.
   Les lignes « // » sont ignorées par build.py.
   ===================================================================== */
var AA_FILES = {
  css: [
    // Styles : du plus général au plus particulier (l'ordre compte)
    "assets/fonts/fonts.css", "css/tokens.css", "css/base.css", "css/mise-en-page-adaptative.css", "css/ecrans-profil-aide-cursus.css", "css/appli-ordinateur-cursus.css", "css/revisions-examens-briefing.css", "css/tuteur.css",
    "css/carte-jeux.css", "css/themes-cours.css", "css/themes-ambiances.css", "css/simulateur.css", "css/rangs-situations.css",
    "css/aventures.css", "css/rendu-jeu-video.css", "css/bossfight.css", "css/formules.css", "css/quiz-varies.css",
    "css/plongee-par-cours.css", "css/mise-en-scene.css", "css/corrections.css", "css/table-mn90.css", "css/faune.css", "css/legendaires.css", "css/parcours.css", "css/etat-cours.css", "css/niveaux-debutant.css", "css/mode-simple.css", "css/contrastes.css", "css/univers.css", "css/univers-transition.css", "css/pourquoi-faux.css", "css/ecran-question-quiz.css", "css/safari.css", "css/ordinateur-visuels.css", "css/correction.css", "css/circulation-animee.css"
  ],
  js: [
    // Noyau : espace de noms, textes, sauvegarde, utilitaires, effets, règles du jeu, navigation
    "js/core/ns.js", "js/core/reseau.js", "js/core/journal-erreurs.js", "js/core/i18n.js", "js/core/store.js", "js/core/plus-tard.js", "js/core/content.js", "js/core/vrai-faux.js", "js/ui/icons.js",
    "js/ui/legendaires-dessins.js", "js/ui/creatures.js", "js/ui/avatar.js", "js/ui/reset.js", "js/core/a11y.js", "js/core/fx.js", "js/ui/scene.js",
    "js/ui/gestures.js", "js/core/game.js", "js/core/path.js", "js/core/univers.js", "js/ui/univers-transition.js", "js/core/router.js", "js/ui/offscreen.js", "js/ui/ui.js", "js/core/pwa.js",
    "js/core/sync.js", "js/core/maj-android.js",
    // Écrans (un fichier par écran ou par fonction ; les derniers complètent ou remplacent les premiers)
    "js/views/home.js", "js/views/learn.js", "js/views/quiz.js", "js/views/train.js", "js/views/lab.js",
    "js/views/profile.js", "js/views/aquarium.js", "js/views/aventures-outils.js", "js/views/aventures-mer-en-coupe.js", "js/views/aventures.js", "js/views/recherche-base.js",
    "js/views/mistakes.js", "js/views/backup.js", "js/views/path.js", "js/views/help.js", "js/views/signaler-partout.js", "js/views/retour-cours.js", "js/views/cursus.js",
    "js/views/revisions-carnet.js", "js/views/examens-fiches-oral.js", "js/views/briefing-defis-duels.js",
    "js/views/tuteur.js", "js/views/recherche.js", "js/views/carte-gardiens-boss.js", "js/views/bossfight.js",
    "js/views/serie-club.js", "js/views/espace-jeux-visite.js", "js/views/reprise-session.js",
    "js/views/explique-moi.js", "js/views/themes-cours-premium.js", "js/views/schemas-lisibles.js", "js/views/examen-blanc-complet.js",
    "js/views/ambiance-sons.js", "js/views/maitrise.js", "js/views/aquarium-vivant.js", "js/views/legendaires.js",
    "js/views/hors-ligne-parcours.js", "js/views/confort-brevet-blanc.js", "js/views/mises-en-situation.js",
    "js/views/questions-variees.js", "js/views/combats-epiques.js", "js/views/maitrise-lisible-boss.js", "js/views/aventure-du-jour.js",
    "js/views/simulateur-plongee.js", "js/views/rangs-situations.js", "js/views/rendu-jeu-video.js",
    "js/views/formules-sigles-notes.js", "js/views/quiz-varies.js", "js/views/plongee-par-cours.js", "js/views/mise-en-scene.js",
    "js/views/corrections-lisibles.js", "js/views/table-mn90.js", "js/views/faune.js", "js/views/about.js", "js/views/raccourcis-nouveautes.js", "js/views/parcours.js", "js/views/etat-cours.js", "js/views/niveaux-debutant.js", "js/views/xp-directe.js", "js/views/exercices-parcours.js", "js/views/etapes-parcours.js", "js/views/mode-simple.js", "js/views/entrainer-regroupe.js", "js/views/retour-origine.js", "js/views/disciplines.js", "js/views/apnee-outils.js", "js/views/pourquoi-faux.js",
    // Textes de l'interface
    
    "locales/fr.js", "locales/fr-sauvegarde.js", "locales/fr-cours.js", "locales/fr-ecrans-jeux.js", "locales/fr-parcours.js", "locales/fr-aquarium.js",
    "locales/en.js", "locales/en-sauvegarde.js", "locales/en-cours.js", "locales/en-ecrans-jeux.js", "locales/en-parcours.js", "locales/en-aquarium.js",
    "locales/en-jeux.js", "locales/disciplines.js",
    // Contenus (mondes, cours, questions, aventures, jeux) : toujours chargés avant app.js
    "content/fr/worlds.js", "content/fr/decouverte.js", "content/fr/n1.js", "content/fr/n2.js",
    "content/fr/rifap.js", "content/fr/e1.js", "content/fr/n3.js", "content/fr/n4.js", "content/fr/cards.js",
    "content/fr/computer.js", "content/fr/scenarios.js", "content/fr/generators.js", "content/fr/table-mn90.js",
    "content/fr/generators-niveaux.js", "content/fr/diagrams.js", "content/fr/progress.js", "content/fr/aquarium.js", "content/fr/legendaires.js",
    "content/fr/companions.js", "content/fr/methods.js", "content/fr/glossary.js", "content/fr/aventures.js",
    "content/fr/pitfalls.js", "content/fr/help.js", "content/fr/complements-cours.js", "content/fr/cursus.js",
    "content/fr/deep-n3.js", "content/fr/deep-n4.js", "content/fr/deep-rifap-e1.js", "content/fr/diagrams-plus.js", "content/fr/circulation-animee.js",
    "content/fr/audit-cours.js", "content/fr/briefing-defis-saison.js", "content/fr/structure-pedagogique.js",
    "content/fr/illustrations-animees.js", "content/fr/recherche-synonymes.js",
    "content/fr/textes-carte-jeux-boss.js", "content/fr/textes-serie-club.js", "content/fr/n3-plus.js",
    "content/fr/n4-plus.js", "content/fr/e1-plus.js", "content/fr/e2-plus.js", "content/fr/rifap-nx-plus.js",
    "content/fr/n2-ordi.js", "content/fr/ordinateur-visuels.js", "content/fr/cours-enrichis.js", "content/fr/questions-complementaires.js",
    "content/fr/audit-qcm.js", "content/fr/aventures-audit.js", "content/fr/aventures-par-role.js",
    "content/fr/boss-quests.js", "content/fr/procs.js", "content/fr/sigles.js", "content/fr/mises-en-situation.js",
    "content/fr/chasse-erreurs.js", "content/fr/aventure-plongee-guidee.js", "content/fr/audit-qcm-indices.js", "content/fr/pourquoi-faux-lib.js", "content/fr/pourquoi-faux-n2.js",
    "content/fr/pourquoi-faux-n2-en.js", "content/fr/pourquoi-faux-decouverte.js", "content/fr/pourquoi-faux-n1.js", "content/fr/pourquoi-faux-wahou-2.js", "content/fr/pourquoi-faux-rifap.js", "content/fr/pourquoi-faux-n3.js", "content/fr/pourquoi-faux-n4.js", "content/fr/pourquoi-faux-e1.js", "content/fr/pourquoi-faux-e2.js", "content/fr/pourquoi-faux-nitrox.js", "content/fr/pourquoi-faux-apnee.js", "content/fr/pourquoi-faux-n2-wow.js", "content/fr/pourquoi-faux-wahou-2-n3-e1.js", "content/fr/pourquoi-faux-wahou-3.js", "content/fr/audit-doublons-256.js",
    "content/fr/simulateur-missions.js", "content/fr/rangs-situations.js", "content/fr/aventures-n2-wahou.js",
    "content/fr/aventures-sites-roles.js", "content/fr/boss-epic.js", "content/fr/mise-en-scene.js",
    "content/fr/boss-fights.js", "content/fr/quiz-varies.js", "content/fr/quiz-multi.js",
    "content/fr/audit-quiz-varies.js", "content/fr/complements-cours-n2.js", "content/fr/plongee-cours-n2.js",
    "content/fr/plongee-cours-niveaux.js", "content/fr/plongee-cours-plus-a.js", "content/fr/plongee-cours-plus-b.js",
    "content/fr/plongee-cours-plus-c.js", "content/fr/approfondir-complements.js", "content/fr/plongee-cours-plus-d.js", "content/fr/faune.js",
    "content/fr/audit-bouteille-a.js", "content/fr/audit-bouteille-b.js", "content/fr/audit-bouteille-c.js", "content/fr/audit-n3.js", "content/fr/audit-n4.js", "content/fr/audit-e1.js", "content/fr/audit-e2.js",
    // Apnée : après les sigles et les combats de boss
    "content/fr/apnee/apnee-mondes.js", "content/fr/apnee/apnee-init.js", "content/fr/apnee/apnee-a1.js", "content/fr/apnee/apnee-a2.js", "content/fr/apnee/apnee-rifaa.js", "content/fr/apnee/apnee-a3.js", "content/fr/apnee/apnee-a4.js", "content/fr/apnee/apnee-croises.js", "content/fr/apnee/apnee-schemas.js", "content/fr/apnee/apnee-complements.js", "content/fr/apnee/apnee-plus-1.js", "content/fr/apnee/apnee-plus-2.js", "content/fr/apnee/apnee-plus-3.js", "content/fr/apnee/apnee-plus-4.js", "content/fr/apnee/apnee-croises-2.js", "content/fr/apnee/apnee-croises-3.js", "content/fr/questions-wahou.js", "content/fr/questions-wahou-2.js", "content/fr/questions-wahou-3.js", "content/fr/apnee/apnee-renfort.js", "content/fr/apnee/apnee-revision.js", "content/fr/apnee/apnee-audit.js", "content/fr/apnee/apnee-trophees.js", "content/fr/apnee/apnee-formation.js", "content/fr/apnee/apnee-situs-2.js", "content/fr/apnee/apnee-aventures.js", "content/fr/apnee/apnee-quetes-boss.js", 
    // Démarrage
    "js/app.js"
  ]
};
/* Contenus traduits, par langue : mêmes identifiants que content/fr/, chargés APRÈS le français et par-dessus
   (un champ non traduit reste en français). Fichiers à part pour le site, fonctions embarquées dans la
   version un seul fichier. Une langue n'est proposée que si locales/<code>.js existe. */
var AA_LANG_FILES = {
  "en": ["content/en/titres.js", "content/en/decouverte.js", "content/en/n1.js", "content/en/n2-1.js", "content/en/n2-2.js", "content/en/n2-3.js", "content/en/n2-4.js", "content/en/n2-5.js", "content/en/rifap-1.js", "content/en/rifap-2.js", "content/en/rifap-3.js", "content/en/nitrox-1.js", "content/en/nitrox-2.js", "content/en/n3-1.js", "content/en/n3-2.js", "content/en/n3-3.js", "content/en/n4-1.js", "content/en/n4-2.js", "content/en/n4-3.js", "content/en/e1-1.js", "content/en/e1-2.js", "content/en/e2-1.js", "content/en/e2-2.js", "content/en/cards.js", "content/en/glossaire.js", "content/en/scenarios.js", "content/en/faune.js", "content/en/legendaires.js", "content/en/badges.js", "content/en/situs-lib.js", "content/en/situs-1.js", "content/en/situs-2.js", "content/en/situs-3.js", "content/en/situs-4.js", "content/en/situs-5.js", "content/en/situs-6.js", "content/en/situs-7.js", "content/en/situs-8.js", "content/en/situs-9.js", "content/en/mix-1.js", "content/en/mix-2.js", "content/en/mix-3.js", "content/en/mix-4.js", "content/en/chasse-erreurs.js", "content/en/incidents.js", "content/en/procs.js", "content/en/help.js", "content/en/sigles.js", "content/en/misc.js", "content/en/cursus.js", "content/en/brief-computer.js", "content/en/notions.js", "content/en/boss-aw.js", "content/en/stories-lib.js", "content/en/stories-1.js", "content/en/stories-2.js", "content/en/stories-3.js", "content/en/stories-4.js", "content/en/stories-5.js", "content/en/stories-6.js", "content/en/stories-7.js", "content/en/diagrams-add.js", "content/en/diagrams-add-ap.js", "content/en/diagrams.js", "content/en/generators.js", "content/en/approfondir-complements.js", "content/en/apnee-titres.js", "content/en/apnee-lib.js", "content/en/apnee-init.js", "content/en/apnee-a1.js", "content/en/apnee-a2.js", "content/en/apnee-rifaa.js", "content/en/apnee-a3.js", "content/en/apnee-a4.js", "content/en/apnee-mix-1.js", "content/en/apnee-mix-2.js", "content/en/apnee-mix-3.js", "content/en/apnee-diagrams.js", "content/en/apnee-aventures.js", "content/en/apnee-quetes-boss.js", "content/en/questions-wahou.js", "content/en/questions-wahou-2.js", "content/en/questions-wahou-3.js", "content/en/audit-n1.js", "content/en/audit-n2.js", "content/en/audit-rifap.js", "content/en/audit-nitrox.js", "content/en/audit-n3.js", "content/en/audit-n4.js", "content/en/audit-e1.js", "content/en/audit-e2.js"]
};
AA_FILES.lang = AA_LANG_FILES;
if (typeof module !== "undefined") module.exports = AA_FILES;
