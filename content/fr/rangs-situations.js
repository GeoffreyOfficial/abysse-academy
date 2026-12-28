/* =====================================================================
   Abysse Academy 2.13 · couleur des mises en situation selon le résultat
   Libellés des 6 états, seuils et exploits (logique : js/views/rangs-situations.js).
   ===================================================================== */
(function () {
  "use strict";
  AA.i18n.add("fr", {
    "tq.none": "Jamais fait", "tq.fail": "Raté", "tq.meh": "Pas terrible", "tq.ok": "Réussi", "tq.top": "Totalement réussi", "tq.legend": "Légendaire",
    "tq.how": "Comment c’est calculé ?",
    "tq.rule": "Chaque bouton prend la couleur de ton meilleur résultat. Le score est ramené en pourcentage :",
    "tq.r.fail": "moins de 50 %, ou partie perdue (plus d’air, stress au maximum, plus de vies)",
    "tq.r.meh": "de 50 à 74 %",
    "tq.r.ok": "de 75 à 99 %",
    "tq.r.top": "100 % : sans aucune faute",
    "tq.r.legend": "sans faute ET l’exploit du jeu ci-dessous",
    "tq.exT": "Score et exploit légendaire",
    "tq.g.palier": "Simulateur", "tq.g.chasse": "Chasse aux erreurs", "tq.g.signes": "Signes sous l’eau", "tq.g.sauvetage": "Gestes d’urgence chrono", "tq.g.incident": "Incident en direct", "tq.g.scen": "Scénarios d’accident",
    "tq.ex.palier": "score du débrief. Légendaire : 100/100 deux fois de suite sur la même mission.",
    "tq.ex.chasse": "tout trouvé sans erreur 100 %, une vie perdue 85 %, deux vies 70 %. Légendaire : sans erreur en 60 s maximum.",
    "tq.ex.signes": "10 % par bonne réponse. Légendaire : 10/10, chaque réponse en 5 s maximum.",
    "tq.ex.sauvetage": "100 % sans erreur, 15 % de moins par erreur. Légendaire : sans erreur, 4 s maximum par geste en moyenne.",
    "tq.ex.incident": "20 % par bonne décision. Légendaire : 5/5, chaque décision en 6 s maximum.",
    "tq.ex.scen": "part des bons réflexes. Légendaire : sans faute du premier coup, ou trois sans-faute de suite.",
    "tq.best": "Seul ton meilleur résultat compte : une partie ratée ne fait jamais redescendre la couleur.",
    "tq.up": "Nouveau rang : {l}",
    "tq.upS.ok": "La lumière revient, continue !", "tq.upS.top": "Sans faute. Les abysses s’illuminent.", "tq.upS.legend": "Rang de nacre et d’or. Les plongeurs en parleront."
  });
})();
