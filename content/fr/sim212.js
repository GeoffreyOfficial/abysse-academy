/* =====================================================================
   Abysse Academy 2.12 · Simulateur de plongée (remplace « Palier en
   direct ») et textes associés.
   Missions : où l'on commence, ce qu'on doit faire, l'état des tissus
   (temps passé au fond avant le début, modèle FICTIF) et l'air.
   Les explications du débrief sont à faire valider par ton moniteur :
   les vitesses et paliers dépendent de ta table ou de ton ordinateur.
   ===================================================================== */
(function () {
  "use strict";
  const C = AA.content;
  C.dive = {
    missions: [
      { id: "stab", lvl: "N1", help: 1, d0: 0, bt: 0, air: 200, floor: 20, goal: { k: "stab", d: 12, s: 20 }, max: 14,
        t: "Trouver son équilibre", s: "Descends à 12 m, reste stable 20 secondes, puis remonte en faisant ton palier de sécurité.",
        brief: "Tu es en surface, le gilet un peu gonflé. Fond de sable à 20 m. Plan : 12 m maximum." },
      { id: "n2", lvl: "N2", help: 0.45, d0: 30, bt: 25, air: 120, floor: 34,
        t: "Retour de 30 m", s: "25 minutes passées à 30 m. Lis ton ordinateur et remonte sans erreur.",
        brief: "Fin de plongée sur l’épave. Tu es stabilisé à 30 m. Ton ordinateur annonce peut-être des paliers : à toi de les lire." },
      { id: "deep", lvl: "N3", help: 0.2, d0: 40, bt: 16, air: 140, floor: 43,
        t: "Remontée de 40 m", s: "Plongée profonde, plusieurs paliers possibles, air compté.",
        brief: "Au pied du tombant, à 40 m, après 16 minutes. Chaque minute coûte de l’air : lis bien l’ordinateur." },
      { id: "free", lvl: "Libre", help: 0.6, d0: 0, bt: 0, air: 200, floor: 28,
        t: "Plongée libre", s: "Aucune consigne : descends, explore, remonte. Le débrief dira tout.",
        brief: "Tu es en surface. Fond à 28 m. Fais ta plongée comme tu le sens, puis reviens en surface." }
    ]
  };

  AA.i18n.add("fr", {
    /* Tuile et écran d'accueil */
    "g29.pl.t": "Simulateur de plongée", "g29.pl.s": "Gère ton gilet, lis ton ordinateur, fais tes paliers",
    "sx.title": "Simulateur de plongée",
    "sx.intro": "Une vraie plongée vue en coupe. Tu ne contrôles que ton gilet et tes poumons : à toi de descendre, de te stabiliser et de remonter au bon rythme.",
    "sx.silent": "Ton ordinateur est en mode silencieux : pas d’alarme, pas de couleur. Tout est dans les chiffres, à toi de les lire. Le débrief expliquera tes erreurs.",
    "sx.fict": "Modèle de désaturation fictif et simplifié, pour apprendre à lire un ordinateur. Ce n’est ni la table MN90 ni un vrai ordinateur : ne l’utilise jamais pour plonger.",
    "sx.missions": "Missions", "sx.go": "Plonger", "sx.best": "Record {n}", "sx.new": "Pas encore jouée",
    "sx.how": "Comment lire l’ordinateur",
    "sx.leg": [["PROF", "Ta profondeur actuelle, en mètres."], ["TEMPS", "Durée de la plongée (minutes:secondes)."], ["MAX", "Profondeur maximale atteinte."],
      ["↑ m/min", "Ta vitesse verticale. Flèche vers le haut : tu remontes. Repère à suivre : 10 m/min au plus (à faire valider avec ton moniteur)."],
      ["NDL", "Temps restant sans palier obligatoire à cette profondeur (No Decompression Limit)."],
      ["PALIER 6 m 4'", "Palier obligatoire : profondeur et durée. Ne remonte pas au-dessus avant la fin."],
      ["DTR", "Durée totale de remontée : paliers compris, à 10 m/min."],
      ["SÉCU", "Palier de sécurité conseillé : 3 minutes entre 3 et 6 m, compte à rebours."],
      ["BAR", "Pression de ton bloc. Garde ta réserve : 50 bar en surface."]],
    "sx.ctlT": "Commandes",
    "sx.ctl": [["Gonfler", "Maintiens le bouton (ou ↑) : de l’air entre dans le gilet. Plus tu es profond, plus il en faut."],
      ["Purger", "Maintiens le bouton (ou ↓) : l’air sort du gilet par la purge."],
      ["Inspirer", "Maintiens (ou Espace) : inspiration profonde, tes poumons gonflent (environ +1,5 L) et tu montes doucement. Ne bloque jamais en remontant !"],
      ["Expirer", "Maintiens (ou E) : expiration longue, poumons presque vides (environ −1,3 L), tu descends doucement."],
      ["Poumon ballast", "Tes poumons sont un petit gilet : le gilet pour les gros réglages, la respiration pour les petits. Relâche et tu respires normalement."],
      ["Temps ×6", "Accélère le temps pendant un palier (touche F). Il s’arrête dès que tu touches le gilet."]],
    "sx.keys": "Clavier : ↑ gonfler · ↓ purger · Espace inspirer · E expirer · F accélérer · Échap pause",
    /* Pendant la plongée */
    "sx.inf": "Gonfler", "sx.pur": "Purger", "sx.lung": "Inspirer", "sx.exh": "Expirer", "sx.lungG": "Poumon ballast", "sx.ff": "Temps ×6", "sx.vest": "Gilet",
    "sx.pause": "Pause", "sx.resume": "Reprendre", "sx.abort": "Abandonner la plongée", "sx.paused": "Plongée en pause",
    "sx.pc": "Ordinateur de plongée", "sx.goal": "Objectif", "sx.goalShort": "stable {s} s à {d} m, puis palier de sécurité", "sx.breathe": "Il faut respirer : tu relâches.", "sx.breatheEx": "Il faut reprendre de l’air : tu relâches.",
    "sx.tipIn": "Poumon ballast : inspiration", "sx.tipEx": "Poumon ballast : expiration",
    "sx.tipS": "Poumons pleins, tu montes un peu ; poumons vides, tu descends un peu. Effet lent et doux : parfait pour les derniers centimètres.",
    "sx.tipBrief": "Gilet pour les gros réglages, respiration pour les petits : inspire pour monter un peu, expire pour descendre un peu. Fais une petite correction, puis attends son effet.",
    "sx.help3": "Aide forte : l’eau freine bien tes mouvements, idéal pour apprendre.", "sx.help2": "Aide moyenne : un peu d’amortissement.", "sx.help1": "Aide légère : presque comme en vrai, anticipe tes réglages.",
    "sx.gs": "Tenu {n} s sur {s}", "sx.gsOk": "Tenu ! Remonte maintenant.",
    "sx.goalOk": "Objectif atteint", "sx.goalOkS": "Tu as tenu ta profondeur. Maintenant, remonte proprement.",
    "sx.stage": "Coupe de la mer : ton plongeur, la surface, le bateau et le fond",
    /* Débrief */
    "sx.debrief": "Débrief", "sx.doneT": "Surface !", "sx.outT": "Panne d’air", "sx.abortT": "Plongée abandonnée",
    "sx.profile": "Ton profil de plongée", "sx.legDepth": "Ta profondeur", "sx.legCeil": "Plafond (modèle fictif)", "sx.legFast": "Remontée trop rapide",
    "sx.faults": "Ce qui n’allait pas", "sx.goods": "Ce qui était bien", "sx.noFault": "Aucune erreur : plongée propre !",
    "sx.again": "Rejouer cette mission", "sx.other": "Choisir une autre mission", "sx.stars": "{n} étoile(s) sur 3",
    "sx.at": "à {t}", "sx.fix": "Ce qu’il fallait faire :",
    "sx.f.fast": "Remontée trop rapide ({n} fois, jusqu’à {v} m/min)", "sx.f.fastS": "Entre {a} et {b} m. Trop vite, l’azote n’a pas le temps de s’éliminer : risque d’accident de désaturation. Le gilet se dilate en remontant (Mariotte), donc ça accélère tout seul.",
    "sx.f.fastX": "Purge un peu avant de monter, puis purge régulièrement pendant la remontée. Lis la vitesse sur l’ordinateur : 10 m/min au plus.",
    "sx.f.ceil": "Plafond franchi pendant un palier", "sx.f.ceilS": "À {d} m alors que l’ordinateur demandait de rester sous {c} m. C’est l’équivalent d’un palier interrompu.",
    "sx.f.ceilX": "Reste au niveau du palier affiché jusqu’à la fin du décompte, un peu plus profond plutôt que plus haut.",
    "sx.f.skip": "Palier obligatoire sauté", "sx.f.skipS": "Tu es arrivé en surface alors que l’ordinateur affichait encore un palier ({c} m). Risque majeur d’accident de désaturation.",
    "sx.f.skipX": "Ne quitte pas un palier avant que l’ordinateur l’ait effacé. En vrai : préviens le directeur de plongée, oxygène, et procédure d’urgence.",
    "sx.f.safe": "Palier de sécurité oublié ou écourté ({s} sur 3 min)", "sx.f.safeS": "Après une plongée à plus de 10 m, on reste 3 minutes entre 3 et 6 m. Ça réduit nettement le risque.",
    "sx.f.safeX": "Stabilise-toi vers 5 m et regarde le compte à rebours SÉCU de l’ordinateur.",
    "sx.f.yoyo": "Profil en yo-yo ({n} redescente(s))", "sx.f.yoyoS": "Monter puis redescendre pendant la remontée favorise les micro-bulles.",
    "sx.f.yoyoX": "Remonte progressivement, sans à-coups : de petites corrections au gilet, tôt.",
    "sx.f.apnea": "Respiration bloquée en remontant", "sx.f.apneaS": "Tu retenais ton souffle en montant de {m} m : l’air des poumons se dilate et peut déchirer les alvéoles (surpression pulmonaire).",
    "sx.f.apneaX": "Ne bloque jamais ta respiration en remontant. Le poumon ballast, c’est pour de petits ajustements en restant à la même profondeur.",
    "sx.f.floor": "Contact avec le fond", "sx.f.floorS": "Tu t’es posé sur le fond à {d} m : sédiments soulevés, faune abîmée, et souvent signe d’un gilet mal réglé.",
    "sx.f.floorX": "Commence à gonfler avant d’arriver à la profondeur voulue, par petites touches.",
    "sx.f.deep": "Profondeur prévue dépassée ({d} m pour {p} m prévus)", "sx.f.deepS": "En descente, le gilet et la combinaison s’écrasent : tu deviens de plus en plus lourd et tu accélères.",
    "sx.f.deepX": "Gonfle un peu avant d’atteindre la profondeur prévue, puis stabilise-toi.",
    "sx.f.air": "Réserve entamée ({b} bar en surface)", "sx.f.airS": "On garde au moins 50 bar en arrivant en surface, pour un imprévu.",
    "sx.f.airX": "Surveille la pression pendant les paliers et prévois la remontée plus tôt.",
    "sx.f.out": "Plus d’air", "sx.f.outS": "Ton bloc est vide à {d} m. En vrai : signe « je n’ai plus d’air » et source de secours de ton binôme.",
    "sx.f.outX": "Surveille ta pression : la remontée et les paliers consomment de l’air.",
    "sx.f.goal": "Objectif non atteint", "sx.f.goalS": "Tu ne t’es pas stabilisé {s} secondes à {d} m (à 1 m près).",
    "sx.f.goalX": "Approche la profondeur doucement, puis fais de petites corrections au gilet et attends leur effet avant d’en refaire.",
    "sx.f.abort": "Plongée interrompue", "sx.f.abortS": "Tu as abandonné en cours de route.", "sx.f.abortX": "Reprends la mission quand tu veux.",
    "sx.g.speed": "Vitesse de remontée maîtrisée", "sx.g.stops": "Paliers obligatoires respectés", "sx.g.safe": "Palier de sécurité de 3 minutes fait",
    "sx.g.air": "{b} bar en surface : réserve gardée", "sx.g.goal": "Stabilisation réussie à {d} m", "sx.g.trim": "Pas de contact avec le fond",
    "sx.learn": "Pour aller plus loin", "sx.l.archi": "Le poumon ballast et le gilet (Archimède)", "sx.l.mariotte": "Pourquoi le gilet se dilate (Mariotte)", "sx.l.deco": "Paliers et désaturation", "sx.l.ordi": "Lire son ordinateur",
    /* Aquarium : rangé dans le profil, avec la collection */
    "gx.moreT": "Aventures", "gx.moreS": "Pour le plaisir : des plongées à choix où chaque décision compte.",
    "gx.tileS": "Quêtes, défis, événements, gardiens, boss, mini-jeux, simulateur, aventures",
    "aq3.secT": "Ta collection", "aq3.t": "Mon aquarium", "aq3.s": "{n} / {t} espèces gagnées. Décore-le, nourris tes poissons."
  });
})();
