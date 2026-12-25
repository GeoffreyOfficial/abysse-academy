/* =====================================================================
   Abysse Academy 2.19 · combats de boss « jeu vidéo »
   Chaque boss incarne les risques de son niveau. Le combat suit le
   déroulé d'une vraie plongée (ou d'une vraie séance) en 3 phases.
   - diff : 1 (Découverte) à 4 (N3, N4) : air consommé, chronos, dégâts,
     carapace, attaques disponibles ;
   - phases : nom, repère (profondeur ou moment), réplique du boss ;
   - names : nom de chaque attaque pour ce boss (l'effet reste le même) ;
   - last : réplique quand il puise dans ses dernières forces ;
   - lose : ce qui se passe quand ton air est épuisé (fin réaliste).
   Effets des attaques (js/views/bossfight.js) :
   bite = question classique ; trouble = eau trouble, les réponses
   cachées se découvrent une à une dans un ordre tiré au hasard
   (répondre à l'aveugle et se tromper : dégâts doublés) ; narcose = réponses floues
   qui changent de place ; courant = chrono très court ; souffle = ton
   air file 2,5 fois plus vite ; proc = procédure d'urgence à remettre
   dans l'ordre ; calc = calcul sous pression ; charge = attaque ultime
   (dégâts doublés, contre-attaque si tu réponds juste) ; last = s'il te
   reste peu de PV à lui prendre et que tu te trompes, il se soigne.
   ===================================================================== */
(function () {
  "use strict";
  const C = window.AA.content;
  C.bossFight = {
    decouverte: { diff: 1,
      phases: [
        { n: "La mise à l'eau", d: "0 m", say: "Alors, petit plongeur, on a peur de se mouiller ?" },
        { n: "Le baptême", d: "−3 m", say: "Tes oreilles tiennent le coup ? Moi, j'ai huit bras pour te faire douter !" },
        { n: "Le retour", d: "−4 m → surface", say: "Je change de couleur… et toi, tu changes d'avis ?" }],
      names: { bite: "Coup de tentacule", trouble: "Nuage d'encre", courant: "Vaguelette surprise", souffle: "Respiration trop rapide", proc: "Petit souci sous l'eau", last: "Camouflage" },
      last: "Le poulpe se cache dans un nuage d'encre pour reprendre des forces !",
      lose: "Ta réserve est vide : ton moniteur te ramène en surface. Le poulpe s'amuse de toi… pour cette fois." },
    n1: { diff: 2,
      phases: [
        { n: "La descente", d: "0 → −10 m", say: "Tes oreilles, ton masque, ton lest… tout est en ordre, vraiment ?" },
        { n: "La balade", d: "−20 m", say: "À 20 mètres, ton air part deux fois plus vite. Le savais-tu ?" },
        { n: "La remontée", d: "−20 m → palier", say: "Remonte trop vite et c'est moi qui gagne !" }],
      names: { bite: "Pince des rochers", trouble: "Sable soulevé", courant: "Courant de la crique", souffle: "Essoufflement", proc: "Incident en palanquée", calc: "Calcul express", charge: "Double pince", last: "Carapace de secours" },
      last: "Le crabe s'enfouit dans le sable pour se refaire une carapace !",
      lose: "Plus d'air : ton encadrant te donne son octopus et vous remontez. Le crabe garde le passage." },
    n2: { diff: 3,
      phases: [
        { n: "La descente", d: "0 → −20 m", say: "Tu entres dans mon domaine. Chaque mètre te coûte de l'air." },
        { n: "Le fond", d: "−40 m", say: "À 40 mètres, l'azote te monte à la tête… Tu vois double ?" },
        { n: "La remontée", d: "−40 m → paliers", say: "Ta déco, tes paliers, ta vitesse : une erreur et tu restes ici !" }],
      names: { bite: "Coup de mâchoire", trouble: "Nuage de sédiments", narcose: "Ivresse des profondeurs", courant: "Courant du tombant", souffle: "Essoufflement au fond", proc: "Accident en palanquée", calc: "Calcul sous pression", charge: "Charge du Gardien", last: "Souffle du grand bleu" },
      last: "Le Gardien aspire l'eau du grand bleu pour se régénérer !",
      lose: "Ton manomètre est à zéro. Ton binôme te passe son octopus et vous remontez à 10 m/min : le Gardien garde son passage." },
    rifap: { diff: 3,
      phases: [
        { n: "L'alerte", d: "Sortie de l'eau", say: "Un plongeur ne va pas bien. Sauras-tu seulement le voir ?" },
        { n: "Les gestes", d: "Sur le bateau", say: "Oxygène, position, bilan : chaque minute compte !" },
        { n: "L'évacuation", d: "Vers les secours", say: "Qui appelles-tu ? Que dis-tu ? Le temps file…" }],
      names: { bite: "Morsure du récif", trouble: "Cohue sur le pont", narcose: "Panique à bord", courant: "Bateau qui tangue", souffle: "Stress du sauveteur", proc: "Urgence vitale", calc: "Débit d'oxygène", charge: "Morsure fatale", last: "Repli dans le corail" },
      last: "La murène se replie dans le corail pour reprendre des forces !",
      lose: "Tu as trop hésité : un autre secouriste prend le relais. La murène retourne dans son trou." },
    n3: { diff: 4,
      phases: [
        { n: "La descente", d: "0 → −40 m", say: "Autonome, vraiment ? Ici personne ne te dira quoi faire." },
        { n: "Le fond", d: "−60 m", say: "À 60 mètres, la narcose est mon alliée. Tes idées se brouillent…" },
        { n: "La décompression", d: "Paliers", say: "Ton ordinateur, tes tables, tes paliers : je guette la moindre erreur." }],
      names: { bite: "Morsure du congre", trouble: "Vase de l'épave", narcose: "Narcose des 60 m", courant: "Courant de l'épave", souffle: "Essoufflement profond", proc: "Problème à 60 m", calc: "Calcul de gaz", charge: "Assaut de l'épave", last: "Retraite dans l'épave" },
      last: "Le congre se réfugie dans l'épave pour se régénérer !",
      lose: "Air épuisé : ta palanquée te prend en charge et interrompt la plongée. Le congre reste maître de l'épave." },
    e1: { diff: 3,
      phases: [
        { n: "La préparation", d: "Avant la séance", say: "Objectif, matériel, briefing : es-tu prêt à transmettre ?" },
        { n: "La séance", d: "Dans la fosse ou au bord", say: "Ton élève te regarde. Le moindre faux geste, il le copiera !" },
        { n: "La sécurité", d: "Fin de séance", say: "Un élève panique : que fais-tu, initiateur ?" }],
      names: { bite: "Coup d'aile", trouble: "Bassin troublé", narcose: "Panique d'un élève", courant: "Séance qui déraille", souffle: "Stress du moniteur", proc: "Incident pendant la séance", charge: "Piqué de la raie", last: "Envol vers le large" },
      last: "La raie s'envole vers le large pour reprendre des forces !",
      lose: "Ta séance a tourné court : le moniteur reprend la main. La raie continue de tourner autour de l'île." },
    n4: { diff: 4,
      phases: [
        { n: "Le briefing", d: "Sur le bateau", say: "Une palanquée de quatre, un courant, une visibilité médiocre. Ton briefing ?" },
        { n: "La conduite", d: "−40 m", say: "Tu guides, tu surveilles, tu gères l'air de tous. Tiendras-tu ?" },
        { n: "L'assistance", d: "Remontée", say: "Un plongeur en difficulté, trois autres à surveiller : à toi de jouer, guide." }],
      names: { bite: "Frappe du banc", trouble: "Banc qui masque tout", narcose: "Narcose de la palanquée", courant: "Courant du large", souffle: "Palanquée essoufflée", proc: "Incident de palanquée", calc: "Gestion de l'air", charge: "Attaque du banc entier", last: "Le banc se reforme" },
      last: "Le banc de barracudas se reforme autour de toi !",
      lose: "La palanquée n'a plus assez d'air : tu interromps la plongée. Les barracudas ont gagné cette manche." },
    e2: { diff: 3,
      phases: [
        { n: "L'objectif", d: "Préparation", say: "Quel est ton objectif de séance ? Il me faut une réponse précise." },
        { n: "La démonstration", d: "−6 à −20 m", say: "Démontre, explique, corrige… sans jamais quitter tes élèves des yeux." },
        { n: "La sécurité", d: "Remontée", say: "Un élève remonte trop vite. Tu es le moniteur : décide !" }],
      names: { bite: "Coup de nageoire", trouble: "Fond remué", narcose: "Élève dissipé", courant: "Courant de surface", souffle: "Débit de parole", proc: "Urgence en séance", charge: "Plongeon du poisson-lune", last: "Bain de soleil" },
      last: "Le poisson-lune remonte prendre un bain de soleil pour se régénérer !",
      lose: "Ta séance est interrompue : la sécurité passe avant tout. Le poisson-lune repart vers le large." }
  };
})();
