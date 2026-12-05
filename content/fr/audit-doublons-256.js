/* =====================================================================
   Abysse Academy 2.56 · audit des doublons de questions
   Questions qui répétaient presque mot pour mot une autre (même réponse,
   autre niveau ou même niveau) : réécrites pour tester un AUTRE point du
   même sujet. L'identifiant, le nombre de choix et l'indice de la bonne
   réponse ne bougent pas (progression et traduction anglaise intactes).
   Mesure : node tests/quiz-metrics.js. Contenus « À faire valider ».
   ===================================================================== */
(function () {
  "use strict";
  const C = AA.content;
  const RW = {
    "n3-physique-13": { q: "Du lac à la mer, avec le même équipement, ton lest doit…", c: ["diminuer un peu", "augmenter un peu", "rester identique", "dépendre surtout de la profondeur"], a: 1, e: "L’eau de mer est plus dense (1,03 contre 1) : elle porte davantage, il faut un peu plus de lest pour descendre." },
    "n3-physio-12": { q: "Pourquoi les échanges gazeux sont-ils si efficaces dans les alvéoles ?", c: ["Leur paroi épaisse protège le sang", "Leur paroi très fine et leur énorme surface laissent passer les gaz", "Elles stockent l’air pour la plongée suivante", "Elles filtrent l’azote avant le sang"], a: 1, e: "Paroi très fine, grande surface au contact des capillaires : l’O₂ passe dans le sang, le CO₂ en sort." },
    "n3-materiel-12": { q: "Ton manomètre indique 50 bar à 20 m. Pour estimer l’air restant en litres, il te faut aussi connaître…", c: ["la température de l’eau", "la capacité du bloc, en litres", "la taille de ton gilet", "la marque de ton détendeur"], a: 1, e: "Volume d’air = pression × capacité : 50 bar dans 15 L = 750 L, dans 12 L = 600 L." },
    "n4-orga-0": { q: "Un guide veut augmenter la profondeur prévue pour sa palanquée. Il…", c: ["demande l’accord du directeur de plongée", "décide seul, c’est lui le responsable", "se met d’accord avec ses plongeurs", "suit l’ordinateur du plus expérimenté"], a: 0, e: "Le DP fixe les paramètres de chaque palanquée : le guide les respecte et ne les modifie pas à la hausse sans son accord." },
    "n3-cadre-1": { q: "La météo se dégrade avant la mise à l’eau. Qui décide d’annuler ou de modifier la plongée ?", c: ["Le directeur de plongée", "Le plongeur le plus expérimenté", "Le pilote, seul", "Chaque plongeur autonome, selon son envie"], a: 0, e: "Le DP organise la plongée et peut la modifier ou l’annuler selon les conditions, avec les informations du pilote." },
    "n3-physique-8": { q: "À 25 m, un objet rouge te paraît gris-brun. Que fais-tu pour retrouver ses vraies couleurs ?", c: ["Tu retires ton masque", "Tu mets une combinaison plus foncée", "Tu l’éclaires avec une lampe", "Tu attends que tes yeux s’habituent"], a: 2, e: "À courte distance, la lampe apporte toutes les couleurs, y compris le rouge que l’eau a absorbé." },
    "n4-milieu-0": { q: "Marnage de 6 m. De combien la mer monte-t-elle pendant la 2ᵉ heure ?", c: ["0,5 m", "1 m", "1,5 m", "3 m"], a: 1, e: "Règle des douzièmes : 1/12 la 1ʳᵉ heure, 2/12 la 2ᵉ, 3/12 la 3ᵉ. 6 m × 2/12 = 1 m." },
    "n3-gaz-3": { q: "À l’air, à quelle profondeur environ atteint-on une PpO₂ de 1,4 bar ?", c: ["≈ 47 m", "≈ 52 m", "≈ 57 m", "≈ 66 m"], a: 2, e: "1,4 ÷ 0,21 ≈ 6,7 bar absolus, soit ≈ 57 m (on retire 1 bar d’air, puis × 10)." },
    "x-n2-13": { q: "Pourquoi un plongeur à l’air ne craint-il pas la toxicité de l’oxygène dans la zone des 40 m ?", c: ["La PpO₂ y reste sous 1,6 bar (≈ 1,05 bar à 40 m)", "L’oxygène n’est toxique qu’en eau froide", "L’azote neutralise l’oxygène en profondeur", "Le détendeur filtre une partie de l’oxygène"], a: 0, e: "À 40 m, P abs = 5 bar : PpO₂ = 5 × 0,21 ≈ 1,05 bar, loin du seuil de 1,6 bar (atteint vers 66 m)." },
    "n4-modeles-1": { q: "Dans le modèle MN90, quelle est la période du compartiment le plus lent ?", c: ["5 min", "30 min", "120 min", "240 min"], a: 2, e: "Les 12 compartiments de la MN90 ont des périodes de 5 à 120 min ; les plus lents gouvernent les plongées longues et répétées." },
    "n4-modeles-6": { q: "Un ordinateur réglé sur des facteurs de gradient bas (30/85) plutôt que 100/100 impose…", c: ["des paliers plus courts", "un premier palier plus profond et des paliers plus longs", "aucun changement de paliers", "un temps sans palier plus long"], a: 1, e: "Des valeurs basses tolèrent moins de sursaturation : le premier palier arrive plus profond et les paliers durent plus longtemps." },
    "n3-physique-10": { q: "Pourquoi plus d’azote se dissout-il dans les tissus à 30 m qu’en surface ?", c: ["Les tissus sont plus chauds au fond", "La pression partielle de l’azote respiré est plus élevée", "Le sang circule plus vite au fond", "Le volume du bloc diminue"], a: 1, e: "Henry : la quantité dissoute est proportionnelle à la pression partielle ; à 30 m la Pp N₂ vaut 4 fois celle de la surface." },
    "n4-accidents-2": { q: "Quels signes peuvent alerter d’une intoxication au CO après la plongée ?", c: ["Des démangeaisons de la peau", "Maux de tête, nausées et malaise", "Une douleur à l’oreille", "Des vertiges uniquement en surface"], a: 1, e: "Le CO prive les tissus d’oxygène : maux de tête, nausées, malaise, parfois perte de connaissance. Oxygène pur et alerte." },
    "n3-accidents-5": { q: "Pourquoi ne pas se contenter de surveiller un ADD cutané (marbrures, démangeaisons) ?", c: ["Il peut précéder une forme plus grave : oxygène et avis médical", "Il est toujours bénin et passe seul", "Une douche chaude le soigne", "Il justifie de redescendre faire un palier"], a: 0, e: "Même d’apparence bénin, il peut annoncer un accident neurologique : oxygène, alerte, avis médical." },
    "n3-deco-5": { q: "Plus l’intervalle de surface est long, plus la majoration de la 2ᵉ plongée…", c: ["augmente", "diminue, jusqu’à disparaître au-delà de 12 h", "reste identique", "dépend seulement de la profondeur de la 1ʳᵉ"], a: 1, e: "L’azote résiduel s’élimine avec le temps : la majoration baisse puis devient nulle après 12 h d’intervalle." },
    "ap-sta-4": { q: "Pourquoi le repos entre deux apnées statiques doit-il être long ?", c: ["Pour évacuer le CO₂ accumulé et récupérer", "Pour réchauffer l’eau autour du corps", "Pour que le moniteur ait le temps de noter", "Pour que le chronomètre se remette à zéro"], a: 0, e: "Le CO₂ s’est accumulé et l’O₂ est entamé : sans repos suffisant, l’envie de respirer arrive tôt et le risque de syncope grimpe." },
    "e2-exmer-11": { q: "En mer, un élève panique pendant un exercice et veut remonter. Ton premier réflexe ?", c: ["le retenir calmement, le rassurer et le ramener doucement", "le laisser filer et le rejoindre en surface", "le laisser seul quelques secondes pour qu’il se calme", "remonter plus vite que lui pour l’attendre en surface"], a: 0, e: "On garde le contact, on le calme et on le ramène doucement : jamais de remontée libre ni rapide." },
    "n4-air-2": { q: "Bloc de 15 L, 20 L/min en surface, à 30 m. Environ combien de bar par minute ?", c: ["≈ 1,3 bar/min", "≈ 4 bar/min", "≈ 5,3 bar/min", "≈ 8 bar/min"], a: 2, e: "20 L/min × 4 bar = 80 L/min au fond ; 80 ÷ 15 ≈ 5,3 bar par minute." }
  };
  const b0 = C.build;
  C.build = () => {
    const r = b0();
    Object.keys(RW).forEach(id => { const q = C.qById[id], w = RW[id]; if (q && q.a === w.a && q.c.length === w.c.length) { q.q = w.q; q.c = w.c.slice(); q.e = w.e; q.rw = 256; } });
    return r;
  };
  C.audit256 = Object.keys(RW);
})();
