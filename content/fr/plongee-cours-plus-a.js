/* =====================================================================
   Abysse Academy 2.21 · contenu FR · Mises en situation (suite)
   Découverte, N1, RIFAP, Nitrox : une plongée animée pour chaque cours.
   ===================================================================== */
(function () {
  "use strict";
  const C = AA.content;
  const air = (v, l) => ({ g: "bar", l: l || "Ton manomètre", v, max: 200, u: "bar", mark: 50 });
  const pp = (l, v, mark, max) => ({ g: "bar", l, v, max: max || 2, u: "bar", mark, dir: "hi" });

  /* ---------- Découverte ---------- */
  C.situ({
    id: "dec-materiel", m: "d-materiel", title: "S’équiper pour la première fois",
    ctx: "Ponton du club · le moniteur t’aide à t’équiper · eau à 22 °C", shore: true, team: 2,
    steps: [
      { t: 0, d: 0, h: "Masque, palmes, combinaison", p: "Le masque doit tenir sur ton visage sans la sangle quand tu inspires par le nez : c’est qu’il est étanche. Les palmes ne doivent pas serrer." },
      { t: 3, d: 0, h: "Le bloc et le détendeur", p: "Le moniteur ouvre le robinet. Tu respires dans le détendeur : l’air vient quand tu inspires, sans effort. Le manomètre indique <b>200 bar</b>.", hud: [air(200)] },
      { t: 5, d: 0, h: "Le gilet", p: "Un bouton pour gonfler, un pour purger. En surface, gilet gonflé, tu flottes sans effort.", mood: "ok" },
      { t: 8, d: 3, h: "Sous l’eau, le gilet se vide", p: "Pour descendre, on purge le gilet. À 3 m, le moniteur ajoute un peu d’air pour que tu flottes entre deux eaux.", hud: [{ g: "bal", l: "Air dans le gilet", v: 0.5, txt: "un peu" }] },
      { t: 20, d: 0, h: "Après la plongée", p: "Tout se rince à l’eau douce. Le bloc n’est jamais vidé complètement.", mood: "ok" }
    ],
    retenir: ["Masque étanche, palmes à ta taille, combinaison adaptée à l’eau.", "Le détendeur donne l’air quand on inspire ; le manomètre dit combien il en reste.", "Le gilet sert à flotter en surface et à s’équilibrer sous l’eau."]
  });
  C.situ({
    id: "dec-oreilles", m: "d-oreilles", title: "Respirer calmement et équilibrer",
    ctx: "Baptême en mer · 4 m · un moniteur à tes côtés", shore: true, team: 2,
    steps: [
      { t: 0, d: 0, h: "Respirer lentement", p: "Tête dans l’eau, tu inspires et expires <b>lentement et complètement</b>. Respirer vite et court essouffle." },
      { t: 1, d: 1.5, h: "Première gêne", p: "À 1,5 m, la pression pousse sur tes tympans. Tu pinces le nez et souffles doucement : « pop ».", mood: "warn" },
      { t: 3, d: 4, h: "On équilibre souvent", p: "Tous les mètres, tu recommences, avant d’avoir mal. Le masque appuie : tu souffles un peu par le nez dedans.", mood: "ok" },
      { t: 15, d: 0, h: "La remontée", p: "Tu respires normalement, sans bloquer ton souffle : l’air des poumons et des oreilles sort tout seul.", mood: "ok" }
    ],
    retenir: ["On ne bloque <b>jamais</b> sa respiration sous l’eau.", "Équilibrer tôt et souvent à la descente, sans forcer.", "Gêne qui ne passe pas : on le signale, on remonte un peu."]
  });

  /* ---------- N1 ---------- */
  C.situ({
    id: "n1-situ-signes", m: "n1-signes", title: "Une plongée sans un mot",
    ctx: "Plongée N1 encadrée · 15 m · ton guide et ta binôme Zoé", team: 3,
    steps: [
      { t: 2, d: 8, h: "« Ça va ? » « Ça va. »", p: "Le guide fait le rond avec pouce et index. Tu réponds <b>par le même signe</b>. Pas de réponse = le guide vient voir.", mood: "ok" },
      { t: 10, d: 15, h: "« Combien d’air ? »", p: "Il tapote son manomètre. Tu montres <b>120 bar</b> avec les doigts.", hud: [air(120)] },
      { t: 16, d: 15, h: "« Ça ne va pas »", p: "Zoé a froid. Elle fait la main à plat qui oscille, puis montre ses bras qui frissonnent. Le guide fait « on remonte ».", mood: "warn" },
      { t: 20, d: 5, h: "« Palier de sécurité »", p: "Signe du palier (poing, un doigt tendu) : on s’arrête à la profondeur annoncée. Tout le monde se stabilise face au guide.", mood: "ok" },
      { t: 24, d: 0, h: "En surface : « tout va bien »", p: "Bras en rond au-dessus de la tête pour le bateau. Ou bras qui s’agite si quelqu’un a besoin d’aide." }
    ],
    retenir: ["On répond toujours à un signe, par le même signe.", "« Ça ne va pas » + montrer où : le guide adapte.", "Réserve et panne d’air ont leurs signes : on les connaît par cœur."]
  });
  C.situ({
    id: "n1-situ-masque", m: "n1-accidents", title: "Le masque qui serre et le froid",
    ctx: "Plongée N1 encadrée · eau à 14 °C · 18 m", team: 3,
    steps: [
      { t: 3, d: 12, h: "Le masque plaque", p: "Le masque appuie sur ton visage : l’air dedans s’est comprimé. Tu souffles un peu par le nez dans le masque : la gêne disparaît.", why: "À 12 m, l’air du masque occupe deux fois moins de place qu’en surface.", mood: "warn", hud: [{ g: "bal", l: "Air du masque", v: 0.45, txt: "÷ 2,2" }] },
      { t: 18, d: 18, h: "Tu commences à frissonner", p: "Le froid est un signal : il fatigue, fait consommer plus d’air et favorise l’accident de désaturation. Tu le signales au guide.", mood: "warn" },
      { t: 20, d: 10, h: "On écourte la plongée", p: "Le guide fait remonter la palanquée. Pas de héros : une plongée écourtée ne coûte rien.", mood: "ok" },
      { t: 26, d: 0, h: "Se réchauffer", p: "À bord : se sécher, se couvrir, boire chaud. Pas d’effort violent après la plongée.", mood: "ok" }
    ],
    retenir: ["Masque qui serre : souffler un peu par le nez.", "Froid : on le signale et on écourte.", "Tout problème se signale au guide, même petit."]
  });
  C.situ({
    id: "n1-situ-milieu", m: "n1-milieu", title: "Un herbier de posidonies",
    ctx: "Méditerranée · 10 m · palanquée N1 encadrée", team: 3,
    steps: [
      { t: 3, d: 8, h: "Au-dessus de l’herbier", p: "La posidonie est une <b>plante à fleurs</b> protégée. Tu restes au-dessus, sans y poser les palmes ni le genou.", mood: "ok" },
      { t: 8, d: 10, h: "Une grande nacre", p: "Coquillage géant protégé, très menacé. On regarde, on ne touche pas.", mood: "ok" },
      { t: 14, d: 10, h: "Le sable soulevé", p: "Un coup de palme près du fond et l’eau devient trouble : la palanquée suivante ne voit plus rien. Tu remontes d’un mètre et palmes plus doucement.", mood: "warn" },
      { t: 20, d: 9, h: "Une rascasse immobile", p: "Ses épines sont venimeuses. On ne pose pas la main sur les rochers sans regarder.", mood: "warn" },
      { t: 30, d: 0, h: "Rien pris, rien laissé", p: "On rapporte ses souvenirs en photos, et on remonte les déchets trouvés.", mood: "ok" }
    ],
    retenir: ["On ne touche pas, on ne prélève pas, on ne nourrit pas.", "Bonne stabilisation = fond intact et eau claire.", "Posidonie, grande nacre, mérou : protégés."]
  });

  /* ---------- RIFAP ---------- */
  C.situ({
    id: "r-situ-role", m: "r-role", title: "Le RIFAP sur un bateau de club",
    ctx: "Sortie de 16 plongeurs · tu es le RIFAP désigné par le DP", noP: true, team: 1,
    steps: [
      { t: 0, d: 0, h: "Avant de partir", p: "Tu vérifies le matériel de secours : bouteille d’<b>oxygène</b> pleine, masques, ballon, trousse, couverture, eau, fiche d’évacuation, moyen d’alerte." },
      { t: 30, d: 0, h: "Pendant les plongées", p: "Tu restes disponible et tu observes les plongeurs qui remontent : visage, comportement, plainte." },
      { t: 65, d: 0, h: "Un plongeur pas bien", p: "Tu sais quoi faire : mettre en sécurité, oxygéner, faire alerter, surveiller. Le DP dirige, tu agis.", mood: "warn" },
      { t: 90, d: 0, h: "Après", p: "Tu remets le matériel en état et tu signales ce qui manque (bouteille à recharger).", mood: "ok" }
    ],
    retenir: ["Le RIFAP sait intervenir sur un accident de plongée en attendant les secours.", "Il connaît et vérifie le matériel de secours.", "Il agit sous la direction du DP."]
  });
  C.situ({
    id: "r-situ-alerte", m: "r-alerte", title: "Passer l’alerte depuis le bateau",
    ctx: "Large de Cassis · un plongeur suspect d’ADD · VHF à bord", noP: true, team: 1,
    steps: [
      { t: 0, d: 0, h: "Qui appeler ?", p: "En mer : le <b>CROSS</b>, par la VHF <b>canal 16</b> ou le <b>196</b> au téléphone. À terre : le 15 ou le 112." },
      { t: 1, d: 0, h: "Le message", p: "Qui appelle et d’où (nom du bateau, position GPS), ce qui se passe, nombre de victimes, leur état, ce qui est fait (oxygène), les paramètres de plongée.", hud: [["Position", "43°11' N 5°32' E"]] },
      { t: 3, d: 0, h: "Ne pas raccrocher le premier", p: "Le CROSS pose des questions, met en relation avec un médecin et décide du moyen d’évacuation.", mood: "warn" },
      { t: 5, d: 0, h: "Rester joignable", p: "Canal 16 en veille, téléphone libre. On prépare le point de débarquement indiqué.", mood: "ok" }
    ],
    retenir: ["Mer : CROSS (VHF 16, 196). Terre : 15 ou 112.", "Message complet : qui, où, quoi, combien, état, gestes faits.", "On ne raccroche pas le premier."]
  });
  C.situ({
    id: "r-situ-vict", m: "r-vict", title: "Inconsciente, mais elle respire",
    ctx: "Plongeuse remontée inconsciente, sortie de l’eau · elle respire", noP: true, team: 1,
    steps: [
      { t: 0, d: 0, h: "Elle ne répond pas", p: "Tu lui parles, tu lui serres la main : aucune réponse. Tu libères les voies aériennes : tête basculée, menton relevé.", mood: "bad" },
      { t: 0.5, d: 0, h: "Respire-t-elle ?", p: "Tu regardes le ventre, écoutes, sens le souffle pendant <b>10 secondes</b> : elle respire normalement.", mood: "warn" },
      { t: 1, d: 0, h: "Position latérale de sécurité", p: "Tu la tournes sur le côté (PLS) : sa langue ne bouche plus la gorge, et un vomissement s’écoule dehors.", mood: "warn" },
      { t: 2, d: 0, h: "Oxygène et alerte", p: "Masque à haute concentration, <b>15 L/min</b>. L’alerte est passée. Tu la couvres.", hud: [["Oxygène", "15 L/min", "ok"]] },
      { t: 5, d: 0, h: "Surveiller sans relâche", p: "Tu vérifies sa respiration en permanence : si elle s’arrête, on passe tout de suite à la RCP.", mood: "ok" }
    ],
    retenir: ["Inconsciente qui respire : <b>PLS</b> + oxygène + alerte.", "Respiration vérifiée 10 s, puis surveillée en continu.", "Respiration qui s’arrête : RCP immédiate."]
  });
  C.situ({
    id: "r-situ-cas", m: "r-cas", title: "Deux victimes, un seul RIFAP",
    ctx: "Retour de plongée à 38 m · deux plongeurs se plaignent", noP: true, team: 1,
    steps: [
      { t: 0, d: 0, h: "Trier", p: "Marc a des démangeaisons. Léa a une jambe faible et parle mal : <b>signes neurologiques</b>, elle est la plus grave.", mood: "bad" },
      { t: 1, d: 0, h: "Oxygène pour les deux", p: "Une bouteille, deux masques si possible ; sinon Léa d’abord. Tu demandes de l’aide à un autre plongeur formé.", mood: "warn", hud: [["Oxygène", "2 victimes", "warn"]] },
      { t: 2, d: 0, h: "Alerte", p: "Le DP passe l’alerte au CROSS en précisant <b>deux victimes</b> : les secours prévoient en conséquence." },
      { t: 30, d: 0, h: "Gérer l’oxygène", p: "Tu surveilles la pression de la bouteille : à 15 L/min, une bouteille de 5 L à 200 bar dure ≈ 1 000 / 15 ≈ <b>1 h</b>. Pour deux, moitié moins.", hud: [{ g: "bar", l: "Bouteille d’O₂", v: 110, max: 200, u: "bar", mark: 30 }] },
      { t: 45, d: 0, h: "Évacuation", p: "Les deux partent au caisson, avec leurs paramètres notés sur la fiche.", mood: "ok" }
    ],
    retenir: ["Plusieurs victimes : traiter d’abord la plus grave.", "Calculer la durée d’oxygène disponible.", "Demander de l’aide aux autres plongeurs."]
  });
  C.situ({
    id: "r-situ-bilan", m: "r-bilan", title: "Faire parler la victime",
    ctx: "Plongeur fatigué après une plongée à 30 m · conscient", noP: true, team: 1,
    steps: [
      { t: 0, d: 0, h: "Ce que tu vois", p: "Il est pâle, se frotte l’épaule, répond lentement. Tu notes l’heure.", mood: "warn" },
      { t: 1, d: 0, h: "Ce qu’il dit", p: "« Depuis quand ? Où as-tu mal ? Fourmillements, vertige, envie de vomir ? » Et la plongée : profondeur, durée, paliers, remontée rapide ?", hud: [["Plongée", "30 m · 35 min"]] },
      { t: 3, d: 0, h: "Ce que tu cherches", p: "Force des bras et des jambes, sensibilité, parole, vision, équilibre. Une jambe un peu faible change tout.", mood: "bad" },
      { t: 4, d: 0, h: "Transmettre", p: "Tu donnes au DP et aux secours un bilan clair : signes, heure d’apparition, paramètres, gestes faits.", mood: "ok" }
    ],
    retenir: ["Bilan : ce qu’on voit, ce que la victime dit, ce qu’on cherche.", "Noter les heures et les paramètres de plongée.", "Recommencer le bilan régulièrement : il évolue."]
  });
  C.situ({
    id: "r-situ-sortie", m: "r-sortie", title: "Hisser une victime sur le bateau",
    ctx: "Plongeur épuisé en surface · bateau semi-rigide · houle faible", noP: true, team: 1,
    steps: [
      { t: 0, d: 0, h: "En surface", p: "Gilet gonflé, lest largué, masque relevé : il flotte sans effort.", mood: "warn" },
      { t: 1, d: 0, h: "Déséquiper dans l’eau", p: "On retire le bloc et le gilet : à bord, ils pèseraient 15 à 20 kg de trop." },
      { t: 2, d: 0, h: "Hisser à deux", p: "Deux personnes à bord le prennent sous les aisselles, en tirant avec les jambes, au rythme de la houle.", mood: "warn" },
      { t: 3, d: 0, h: "Allonger et oxygéner", p: "À l’abri, allongé, couvert, oxygène si besoin, et bilan.", mood: "ok" }
    ],
    retenir: ["Rendre la victime flottante : gilet gonflé, lest largué.", "Déséquiper dans l’eau avant de hisser.", "Hisser à plusieurs, sans se blesser."]
  });
  C.situ({
    id: "r-situ-acc", m: "r-acc", title: "ADD ou surpression ?",
    ctx: "Plongée à 25 m · panique et remontée en apnée · retour à bord", noP: true, team: 1,
    steps: [
      { t: 0, d: 0, h: "Juste à la sortie", p: "Il tousse, crache un peu de sang mousseux, a mal à la poitrine : c’est le tableau d’une <b>surpression pulmonaire</b>.", mood: "bad" },
      { t: 1, d: 0, h: "Même conduite à tenir", p: "Qu’on pense ADD ou surpression : allongé, <b>oxygène</b>, alerte, surveillance. On ne cherche pas le bon nom avant d’agir.", mood: "warn", hud: [["Oxygène", "15 L/min", "ok"]] },
      { t: 2, d: 0, h: "Ne rien faire boire ?", p: "S’il a des troubles de conscience ou vomit, rien par la bouche. Sinon de l’eau plate par petites gorgées." },
      { t: 30, d: 0, h: "Transmettre", p: "Remontée rapide en apnée depuis 25 m : c’est l’info clé pour le médecin.", mood: "ok" }
    ],
    retenir: ["Surpression : signes rapides, poitrine, toux, crachat sanglant, troubles neurologiques.", "ADD : souvent dans l’heure, fatigue, peau, articulations, neurologique.", "Conduite à tenir identique : O₂, alerte, surveillance."]
  });

  /* ---------- Nitrox ---------- */
  C.situ({
    id: "nx-situ-secu", m: "nx-securite", title: "Le bloc qui n’était pas le tien",
    ctx: "Sortie nitrox · plusieurs blocs Nx32 et Nx36 sur le pont", team: 2,
    marks: [{ d: 28.9, l: "MOD Nx36 : 28,9 m", cls: "bad" }],
    steps: [
      { t: 0, d: 0, h: "Analyser son propre bloc", p: "Ton binôme a pris le bloc voisin sans l’analyser. L’analyseur affiche <b>36 %</b>, pas 32 % : il a failli plonger à 32 m avec un Nx36.", mood: "bad", hud: [["Analyse", "36 %", "warn"]] },
      { t: 2, d: 0, h: "Recalculer la MOD", p: "MOD à 1,4 bar = (1,4 / 0,36 − 1) × 10 ≈ <b>28,9 m</b>. Le site descend à 32 m : on reste au-dessus de 28 m.", hud: [["MOD", "28,9 m", "warn"]] },
      { t: 3, d: 0, h: "Étiqueter et régler", p: "Il écrit pourcentage, MOD, date et nom, et règle son ordinateur sur 36 %.", mood: "ok" },
      { t: 15, d: 27, h: "Au fond, sous la MOD", p: "Pp O₂ = 3,7 × 0,36 = <b>1,33 bar</b> : sous la limite de 1,4.", mood: "ok", hud: [pp("Pp O₂", 1.33, 1.4)] }
    ],
    retenir: ["Chacun analyse <b>son</b> bloc, avant chaque plongée.", "Étiquette : %, MOD, date, nom.", "Ordinateur réglé sur le % analysé."]
  });
  C.situ({
    id: "nx-situ-pratique", m: "nx-pratique", title: "Gonfler et plonger au nitrox",
    ctx: "Station de gonflage du club · bloc dédié nitrox", team: 2,
    steps: [
      { t: 0, d: 0, h: "Un bloc dédié", p: "Bloc marqué nitrox, robinet et détendeur compatibles oxygène, propres et sans graisse ordinaire : l’O₂ sous pression peut s’enflammer au contact de graisse.", mood: "warn" },
      { t: 2, d: 0, h: "Après le gonflage", p: "On laisse le mélange s’homogénéiser, puis on analyse, on note dans le registre et sur l’étiquette.", hud: [["Analyse", "32,4 %"]] },
      { t: 15, d: 25, h: "En plongée", p: "Le nitrox donne plus de temps sans palier qu’à l’air à 25 m : on garde de la marge et on fait quand même le palier de sécurité.", mood: "ok", hud: [pp("Pp O₂", 1.13, 1.4)] },
      { t: 40, d: 5, h: "Palier de sécurité", p: "3 minutes à 5 m. Ton ordinateur, réglé sur 32 %, gère ta décompression.", mood: "ok" }
    ],
    retenir: ["Matériel compatible oxygène, propre, sans graisse.", "Analyser après gonflage, noter au registre.", "Le nitrox sert la sécurité, pas la profondeur."]
  });
  C.situ({
    id: "nx-situ-calc", m: "nx-calculs", title: "Choisir son mélange pour une épave à 30 m",
    ctx: "Préparation de plongée · Pp O₂ maxi 1,4 bar", team: 2,
    marks: [{ d: 30, l: "fond de l’épave : 30 m" }],
    steps: [
      { t: 0, d: 0, h: "Meilleur mélange", p: "Pour 30 m à 1,4 bar : %O₂ = 1,4 / 4 = <b>35 %</b>. On prend souvent un Nx32 ou un Nx34 pour garder de la marge.", hud: [["Mélange idéal", "35 %"]] },
      { t: 1, d: 0, h: "MOD du Nx32", p: "(1,4 / 0,32 − 1) × 10 ≈ <b>33,7 m</b> : bien sous le fond de 30 m.", hud: [["MOD Nx32", "33,7 m", "ok"]] },
      { t: 2, d: 0, h: "Profondeur équivalente", p: "À 30 m au Nx32 : Pp N₂ = 4 × 0,68 = 2,72 bar. EAD = (2,72 / 0,79 − 1) × 10 ≈ <b>24 m</b> : tu « charges » comme à 24 m à l’air.", hud: [["EAD", "≈ 24 m", "ok"]] },
      { t: 20, d: 30, h: "Sur l’épave", p: "Pp O₂ = 4 × 0,32 = <b>1,28 bar</b>.", mood: "ok", hud: [pp("Pp O₂", 1.28, 1.4)] }
    ],
    retenir: ["Meilleur mélange : %O₂ = Pp O₂ maxi / P abs.", "MOD = (Pp O₂ maxi / %O₂ − 1) × 10.", "EAD = (P abs × %N₂ / 0,79 − 1) × 10."],
    defi: ["EAD d’un Nx36 à 25 m ?", "Pp N₂ = 3,5 × 0,64 = 2,24 bar → (2,24 / 0,79 − 1) × 10 ≈ <b>18,4 m</b>."]
  });
  C.situ({
    id: "nx-situ-toxo", m: "nx-toxo", title: "Trop d’oxygène à 40 m",
    ctx: "Un plongeur descend par erreur à 40 m au Nx32", team: 2,
    marks: [{ d: 33.75, l: "MOD 1,4 : 33,7 m", cls: "bad" }, { d: 40, l: "Pp O₂ 1,6 : 40 m", cls: "bad" }],
    steps: [
      { t: 5, d: 30, h: "Sous la MOD", p: "Pp O₂ = 1,28 bar. Tout va bien.", mood: "ok", hud: [pp("Pp O₂", 1.28, 1.6)] },
      { t: 9, d: 40, h: "Pp O₂ à 1,6 bar", p: "À 40 m : 5 × 0,32 = <b>1,6 bar</b>. Le risque de <b>crise convulsive</b> (effet Paul Bert) devient réel, d’autant plus avec l’effort et le froid.", mood: "bad", hud: [pp("Pp O₂", 1.6, 1.6)] },
      { t: 10, d: 30, h: "Remonter tout de suite", p: "Son binôme le ramène au-dessus de la MOD. Signes possibles avant la crise : contractions des lèvres, troubles de la vue, vertige, malaise : on n’attend pas de les voir.", mood: "warn", hud: [pp("Pp O₂", 1.28, 1.6)] },
      { t: 40, d: 0, h: "Après", p: "Il le signale au DP. Une crise sous l’eau entraîne souvent une noyade : c’est pour ça que la MOD est une limite stricte.", mood: "ok" }
    ],
    retenir: ["Toxicité nerveuse (Paul Bert) : Pp O₂ forte, crise convulsive.", "Toxicité pulmonaire (Lorrain Smith) : longue exposition.", "Ne jamais dépasser la MOD."]
  });
  C.situ({
    id: "nx-situ-conf", m: "nx-confirme", title: "Un nitrox riche pour les paliers",
    ctx: "Nitrox confirmé · plongée à 40 m à l’air · bloc relais Nx80 pour les paliers", team: 2,
    marks: [{ d: 10, l: "MOD Nx80 à 1,6 : 10 m", cls: "bad" }],
    steps: [
      { t: 20, d: 40, h: "Fond à l’air", p: "Le bloc relais Nx80 est clippé sur le côté, robinet fermé.", hud: [["Respire", "air"]] },
      { t: 26, d: 9, h: "Ne pas changer trop tôt", p: "MOD du Nx80 à 1,6 bar = (1,6 / 0,8 − 1) × 10 = <b>10 m</b>. On attend d’être au palier de 6 m pour changer.", mood: "warn" },
      { t: 28, d: 6, h: "Le changement de gaz", p: "Profondeur vérifiée, binôme qui confirme, étiquette lue : tu passes sur le Nx80. Pp O₂ = 1,6 × 0,8 = <b>1,28 bar</b>.", mood: "ok", hud: [pp("Pp O₂", 1.28, 1.6)] },
      { t: 40, d: 3, h: "Des paliers plus efficaces", p: "Presque pas d’azote respiré : il sort plus vite des tissus.", mood: "ok" },
      { t: 44, d: 0, h: "Surface", p: "Ordinateur multi-gaz réglé avant la plongée sur les deux mélanges.", mood: "ok" }
    ],
    retenir: ["Mélange riche = MOD faible : changer de gaz à la bonne profondeur.", "Changement de gaz : profondeur, étiquette, binôme.", "Ordinateur réglé sur tous les mélanges."]
  });
})();
