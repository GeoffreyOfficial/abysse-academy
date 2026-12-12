/* =====================================================================
   Abysse Academy 2.14 · aventures « wahou »
   - Textes de l'interface (briefing, ordinateur, mode Expert, débrief).
   - Deux grandes aventures N2 enchaînées comme une vraie plongée :
     planification (calculs), mise à l'eau, descente, fond, incident,
     remontée, palier, surface, compte rendu au DP. Chaque scène donne
     l'air au manomètre (champ air), cohérent avec les calculs.
   - Quête du boss N2 plus exigeante : deux calculs à taper et une
     conséquence (dépasser 40 m) à rattraper.
   - Limite du jour (lim) affichée sur la mer en coupe.
   Personnages et lieux inventés. Calculs : P abs = 1 + prof/10 ;
   P × V = constante ; consommation au fond = conso surface × P abs.
   ===================================================================== */
(function () {
  "use strict";
  const C = AA.content;
  AA.i18n.add("fr", {
    "aw.order": "Ordre de plongée", "aw.go": "Se mettre à l’eau", "aw.briefS": "Les réponses sont mélangées à chaque partie. Une erreur peut t’emmener ailleurs : il faudra rattraper la situation. Le débrief compare ton profil réel au profil prévu.",
    "aw.fMax": "Profondeur prévue", "aw.fLim": "Limite du jour", "aw.fDec": "Décisions", "aw.fCalc": "Calculs à taper", "aw.fConseq": "Conséquences possibles", "aw.cast": "Ta palanquée et l’encadrement", "aw.best": "Ton meilleur résultat :",
    "aw.modeA": "Mode de jeu", "aw.mode.explo": "Exploration", "aw.mode.expert": "Expert",
    "aw.modeS.explo": "Sans chrono. Un coup de pouce pour les calculs. Idéal pour apprendre.",
    "aw.modeS.expert": "30 s par décision (75 s pour un calcul), 3 vies, sans coup de pouce. Sans faute = rang Légendaire.",
    "aw.hud": "Instruments", "aw.prof": "Prof", "aw.max": "Max", "aw.air": "Manomètre", "aw.sec": "Sécurité", "aw.lives": "Vies", "aw.livesA": "{n} vies sur 3", "aw.phases": "Phases de la plongée",
    "aw.ph.prep": "Préparation", "aw.ph.eau": "Mise à l’eau", "aw.ph.desc": "Descente", "aw.ph.fond": "Fond", "aw.ph.rem": "Remontée", "aw.ph.surf": "Surface", "aw.ph.inc": "Incident",
    "aw.inc": "Incident", "aw.lim": "Limite {m} m",
    "aw.calc": "Calcul", "aw.calcL": "Tape ton résultat (l’unité est indiquée) :", "aw.calcBad": "Pas tout à fait : c’était {a} {u}", "aw.hint": "Un coup de pouce",
    "aw.clockA": "Temps restant pour décider", "aw.toT": "Temps écoulé", "aw.toS": "Sous l’eau, hésiter coûte de l’air et de la sécurité. Décide maintenant : la scène compte comme une erreur.", "aw.toPick": "Pas de décision à temps",
    "aw.koE": "Plus de vies", "aw.koT": "Le DP interrompt ta plongée", "aw.koS": "Trop d’erreurs ou d’hésitations : la palanquée remonte et la plongée s’arrête là. Regarde ce qui a coincé, puis retente.", "aw.koAgain": "Retenter en Expert", "aw.koExplo": "Rejouer en Exploration",
    "aw.debT": "Débrief de la plongée", "aw.lgPlan": "prévu", "aw.lgReal": "réel", "aw.lgBad": "erreur", "aw.sFirst": "Justes du 1er coup",
    "aw.over": "Tu es descendu à {m} m alors que la limite du jour était {l} m.",
    "aw.errT": "Tes erreurs expliquées ({n})", "aw.yours": "Ton choix :", "aw.right": "Il fallait :",
    "aw.perfect": "Plongée parfaite : aucune erreur.", "aw.tryEx": "Sans faute ! Rejoue en mode Expert pour viser le rang Légendaire.", "aw.replayEx": "Rejouer en Expert", "aw.pct": "{p} % justes du premier coup",
    "tq.g.story": "Aventures", "tq.ex.story": "pourcentage de décisions justes du premier coup (une fin ratée ou plus de vies : au plus 45 %). Légendaire : sans faute en mode Expert."
  });

  const O = (t, e, m, go) => ({ t, ok: 1, e, m, go });
  const X = (t, e, m, go) => (go ? { t, ok: 0, e, m, go } : { t, ok: 0, e, m });
  const K = (a, unit, e, m, go, hint, tol) => ({ a, unit, e, m, go, hint, tol });

  /* ---------- 1. Le tombant des Moines : autonomie à 20 m ---------- */
  C.addStory({
    id: "n2-moines", world: "n2", role: "Plongeur autonome (N2)", icon: "compass", xp: 120, lim: 20,
    title: "Le tombant des Moines", sub: "De la préparation au compte rendu : une plongée autonome complète, avec une panne d’air à gérer.",
    unlock: null, start: "m1", cast: { nadia: "Nadia, directrice de plongée", theo: "Théo, ton binôme N2" },
    nodes: {
      m1: { depth: 0, air: 200, scene: "8 h 30, à quai. Mer belle, 15 m de visibilité.", who: "nadia", text: "Théo et toi, vous êtes en autonomie : 20 m maximum, 40 minutes. Ton bloc fait 12 litres, gonflé à 200 bar. Réserve : 50 bar. Tu consommes environ 20 L/min en surface.",
        q: "À 20 m, combien de minutes peux-tu rester au fond avant d’entamer ta réserve ?",
        calc: K(30, "min", "À 20 m, la pression absolue est de 3 bar : tu consommes 20 × 3 = 60 L/min. Air utilisable : (200 − 50) × 12 = 1 800 L. 1 800 ÷ 60 = 30 min. Nadia donne 40 min : c’est l’air qui décidera avant la montre.", "mariotte", "m2",
          "Air utilisable = (200 − 50) × 12 L. Conso au fond = conso surface × pression absolue (1 + 20/10).") },
      m2: { depth: 0, air: 200, scene: "Sur le bateau, vous préparez la plongée.", who: "theo", text: "On part face au courant, et on revient au mouillage. Mais on fait demi-tour quand ?", q: "Que proposes-tu ?",
        choices: [
          X("Quand l’ordinateur de l’un de nous affiche la réserve de 50 bar.", "50 bar, c’est ce qu’il doit encore rester en arrivant au palier. Il faut faire demi-tour bien avant.", "pa20"),
          O("À 100 bar pour le premier de nous deux : on compare souvent les manos.", "Un repère de retour fixé à l’avance, et le premier qui l’atteint donne le signal : c’est la palanquée qui suit le plus gourmand.", "pa20", "m3"),
          X("À mi-temps des 40 minutes données par Nadia, quel que soit l’air.", "Le temps compte, mais à 20 m l’air part deux fois plus vite que tu ne le crois. On se fixe aussi un repère au manomètre.", "pa20") ] },
      m3: { depth: 0, air: 200, scene: "Théo s’équipe. Vous faites la vérification croisée.", q: "Que vérifies-tu en priorité sur son équipement ?",
        choices: [
          X("Que sa combinaison est bien fermée et ses sangles de palmes serrées.", "C’est utile pour le confort, mais ce n’est pas ce qui peut le mettre en danger. D’abord l’air et la flottabilité.", "materiel"),
          X("Que son ordinateur est réglé à la même heure et à la même date que le mien.", "L’heure n’a aucune importance pour la sécurité. On vérifie ce qui lui permet de respirer et de flotter.", "materiel"),
          O("Bloc ouvert, pression lue, gilet qui gonfle et purge, lest largable.", "Air, flottabilité, lest : ce sont les trois points qui sauvent une plongée. On les vérifie chez soi et chez son binôme.", "materiel", "m4") ] },
      m4: { depth: 0, air: 200, scene: "Assis sur le boudin du bateau, dos à la mer.", q: "Juste avant de basculer, que fais-tu ?",
        choices: [
          O("Je regarde que la surface est libre derrière moi, une main sur le masque.", "On vérifie que personne n’est en dessous, et on tient masque et détendeur pour ne pas les perdre à l’impact.", "pa20", "m5"),
          X("Je retire le détendeur de ma bouche pour ne pas l’arracher en tombant.", "Au contraire : on garde le détendeur en bouche et on le tient. On doit pouvoir respirer dès l’entrée dans l’eau.", "materiel"),
          X("Je bascule tout de suite après Théo, pour ne pas le perdre de vue.", "Si tu tombes sur lui, tu peux le blesser. On attend qu’il se soit écarté et que la surface soit libre.", "pa20") ] },
      m5: { depth: 6, air: 195, scene: "6 m, le long du bout. Ton oreille droite fait mal, ça ne passe pas.", q: "Que fais-tu ?",
        choices: [
          X("Je pince le nez et je souffle de plus en plus fort jusqu’à ce que ça passe.", "Forcer la manœuvre peut léser le tympan ou l’oreille interne. Voyons ce qui arrive…", "accidents", "m5bad"),
          X("Je continue de descendre : en général, ça finit par passer plus bas.", "Plus bas, l’écart de pression augmente : la douleur aussi. On ne descend jamais avec une oreille qui ne passe pas.", "accidents"),
          O("Je remonte d’un mètre ou deux et je refais la manœuvre, doucement.", "En remontant un peu, l’écart de pression diminue et la trompe s’ouvre plus facilement. Doucement, sans forcer.", "accidents", "m6") ] },
      m5bad: { depth: 0, end: true, bad: true, retry: "m5", title: "Plongée annulée", text: "Un craquement, une douleur vive, puis tout se met à tourner. Théo te ramène en surface. Nadia annule votre plongée : direction le médecin.",
        why: "Forcer un Valsalva sur une oreille qui ne passe pas peut déchirer le tympan ou toucher l’oreille interne (vertiges). Il fallait remonter un peu et recommencer doucement, ou renoncer.", learn: ["Une oreille qui ne passe pas : on remonte un peu, on recommence doucement.", "Jamais forcer la manœuvre.", "Si ça ne passe toujours pas, on renonce à la plongée."] },
      m6: { depth: 20, air: 175, scene: "Au pied du tombant. Les gorgones sont immenses.", text: "Tu jettes un œil à ton ordinateur : 22 m. Vous êtes descendus sans vous en rendre compte.", q: "Que fais-tu ?",
        choices: [
          X("Je reste à 22 m mais je surveille de près mon ordinateur.", "Surveiller ne change rien : la limite fixée par la DP est 20 m. On remonte au-dessus tout de suite.", "regles"),
          O("Je préviens Théo et on remonte ensemble au-dessus de 20 m.", "La limite donnée par la DP est un contrat. Deux mètres de trop, on les corrige aussitôt, et on en parlera au retour.", "regles", "m7"),
          X("Je regarde l’ordinateur de Théo : s’il affiche moins, on reste.", "La profondeur ne se négocie pas entre deux ordinateurs : au-delà de 20 m, vous sortez de vos prérogatives.", "regles") ] },
      m7: { depth: 18, air: 130, scene: "18 m. Vous comparez les manomètres.", text: "Toi : 130 bar. Théo : 100 bar.", q: "Que faites-vous ?",
        choices: [
          X("On continue : à nous deux, il nous reste en moyenne 115 bar.", "Une moyenne ne veut rien dire : c’est le bloc le plus bas qui décide pour la palanquée.", "pa20"),
          X("On continue jusqu’à ce que moi aussi j’arrive au repère de 100 bar.", "Le repère vaut pour le premier qui l’atteint. Théo y est : on fait demi-tour maintenant.", "pa20"),
          O("Demi-tour : Théo vient d’atteindre notre repère de retour.", "C’est le plan fixé au bateau : le premier à 100 bar donne le signal, et la palanquée rentre ensemble.", "pa20", "m8") ] },
      m8: { depth: 15, air: 125, inc: true, scene: "15 m, sur le chemin du retour. Une colonne de bulles jaillit de la robinetterie de Théo.", text: "Son manomètre chute à vue d’œil. Il te fait le signe « je n’ai plus d’air ».", q: "Que fais-tu ?",
        choices: [
          O("Je lui présente mon octopus et je le tiens par le gilet, face à moi.", "On donne l’air d’abord, on se tient ensuite : face à face, en contact, on peut tout contrôler.", "accidents", "m9"),
          X("Je lui fais signe de remonter vite : la surface n’est qu’à 15 m.", "Sans air, il risque de remonter en apnée, poumons bloqués. Voyons la suite…", "accidents", "m8bad"),
          X("Je lui montre la direction du mouillage pour qu’il le rejoigne seul.", "Sans air, chaque seconde compte : c’est toi sa source d’air. On ne le laisse pas partir seul.", "accidents") ] },
      m8bad: { depth: 0, end: true, bad: true, retry: "m8", title: "Remontée en catastrophe", text: "Théo fonce vers la surface. Il jaillit, tousse, crache un peu de sang. Nadia déclenche l’alerte et l’oxygène.",
        why: "Sans air, on panique et on bloque sa respiration : une remontée rapide poumons pleins expose à la surpression pulmonaire. Il fallait lui donner ton octopus et remonter ensemble, lentement.", learn: ["Panne d’air du binôme : octopus d’abord, contact ensuite.", "On remonte ensemble, lentement, en expirant.", "Jamais de remontée en apnée."] },
      m9: { depth: 15, air: 120, scene: "Théo respire sur ton octopus. Il est crispé, il respire vite.", q: "Comment remontez-vous ?",
        choices: [
          X("Je gonfle mon gilet pour nous remonter tous les deux plus vite.", "Le gilet emporte la palanquée. Voyons ce qui se passe…", "mariotte", "m9b"),
          O("Face à face, en le tenant, lentement, chacun purge son gilet.", "Vitesse lente, contact permanent, purge régulière : la remontée reste sous contrôle même à deux sur un bloc.", "accidents", "m10"),
          X("Je me place derrière lui et je le pousse vers la surface par la bouteille.", "Derrière lui, tu ne vois ni son visage ni son détendeur. On reste face à face pour surveiller.", "accidents") ] },
      m9b: { depth: 9, air: 112, alt: true, scene: "9 m. Vous montez de plus en plus vite. L’ordinateur bipe : vitesse excessive.", q: "Que fais-tu ?",
        choices: [
          X("Je laisse filer : plus vite il sera en surface, mieux ce sera.", "Une remontée rapide expose à la surpression pulmonaire et à l’accident de décompression. On freine.", "accidents"),
          O("Je purge mon gilet à fond, je freine et on reprend une vitesse lente.", "Bien rattrapé : le gilet se dilate en remontant, il faut le purger pour garder une vitesse lente.", "mariotte", "m10"),
          X("Je lâche Théo pour avoir les deux mains libres et purger.", "Lâcher un plongeur qui respire sur ton octopus, c’est risquer de le perdre sans air. On purge d’une main.", "accidents") ] },
      m10: { depth: 10, air: 108, scene: "10 m. Ton gilet gonfle tout seul pendant que vous remontez.", text: "À 15 m, il contenait 3 litres d’air.", q: "Si tu ne purges pas, combien de litres contiendra-t-il à 5 m ?",
        calc: K(5, "L", "P × V reste constant. À 15 m : 2,5 bar × 3 L = 7,5. À 5 m (1,5 bar) : 7,5 ÷ 1,5 = 5 L. Le gilet grossit en remontant : on purge tout au long de la remontée, sinon elle s’emballe.", "mariotte", "m11",
          "Pression absolue : 2,5 bar à 15 m, 1,5 bar à 5 m. P1 × V1 = P2 × V2.") },
      m11: { depth: 5, air: 100, scene: "5 m. Théo est plus calme. Ton manomètre : 100 bar.", text: "Vous respirez à deux sur ton bloc de 12 L. Chacun consomme 20 L/min en surface.", q: "Combien de bar va te coûter un palier de 3 minutes à 5 m ?",
        calc: K(15, "bar", "À 5 m, 1,5 bar : chacun consomme 20 × 1,5 = 30 L/min, donc 60 L/min à deux. 3 min = 180 L. 180 ÷ 12 L = 15 bar. Il te restera environ 85 bar : le palier est possible.", "mariotte", "m12",
          "Conso à deux = 2 × 20 × 1,5 L/min. Puis litres ÷ volume du bloc = bar.") },
      m12: { depth: 5, air: 100, scene: "Toujours 5 m. Ton ordinateur n’indique aucun palier obligatoire.", q: "Que faites-vous ?",
        choices: [
          O("Le palier de sécurité de 3 minutes : l’air suffit et ça calme tout le monde.", "Le calcul le montre : il reste de l’air pour deux. Le palier de sécurité termine la remontée en douceur.", "deco", "m13"),
          X("On saute le palier : Théo n’a plus de bloc, il faut sortir au plus vite.", "Théo respire normalement sur ton octopus et il reste de l’air. Rien ne presse : le palier reste recommandé.", "deco"),
          X("On reste au palier jusqu’à ce que mon manomètre arrive à 50 bar.", "Un palier de sécurité dure environ 3 minutes. Rester plus longtemps use ta réserve pour rien.", "deco") ] },
      m13: { depth: 0, air: 85, scene: "Surface. Le bateau est à 50 m.", q: "Comment assures-tu la flottabilité de Théo ?",
        choices: [
          X("J’appuie sur son inflateur jusqu’à ce que son gilet soit bien plein.", "Son bloc est vide : son inflateur ne peut plus rien donner. Il faut gonfler son gilet à la bouche.", "materiel"),
          O("Je gonfle son gilet à la bouche : son inflateur n’a plus d’air.", "Bien vu : bloc vide = inflateur inutile. On gonfle à la bouche, puis signe « OK » au bateau.", "materiel", "m14"),
          X("On garde les gilets vides et on palme pour rester en surface.", "Palmer épuise et la tête passe sous l’eau. En surface, on flotte avec son gilet, pas avec ses jambes.", "materiel") ] },
      m14: { depth: 0, air: 85, scene: "À bord. Nadia vous écoute.", who: "nadia", text: "Alors, cette plongée ?", q: "Que lui racontes-tu ?",
        choices: [
          X("Que tout s’est bien passé : on est remontés sans souci, inutile d’en faire une histoire.", "Taire un incident empêche la DP de surveiller Théo et de faire vérifier le bloc.", "regles"),
          X("Seulement que le bloc de Théo fuit, pour qu’elle le fasse réviser.", "Le bloc compte, mais aussi les 22 m, la vitesse de remontée et l’état de Théo : la DP doit tout savoir.", "regles"),
          O("Tout : les 22 m, la fuite, le partage d’air, la vitesse, et on surveille Théo.", "Le compte rendu au DP sert à la sécurité de tous : surveiller Théo, faire réviser le bloc, tirer les leçons.", "regles", "end") ] },
      end: { depth: 0, end: true, title: "Plongée maîtrisée", text: "Nadia hoche la tête : « Vous avez fait demi-tour au bon moment, géré la panne d’air et calculé votre air au palier. C’est exactement ça, être autonome. »",
        learn: ["Conso au fond = conso surface × P absolue ; réserve 50 bar.", "Le premier au repère de retour donne le signal.", "Panne d’air du binôme : octopus, contact, remontée lente.", "Le gilet se dilate en remontant : on purge.", "Bloc vide : gilet gonflé à la bouche.", "Tout se raconte au DP."] }
    }
  });

  /* ---------- 2. L'épave du Saint-Lys : encadré à 35 m ---------- */
  C.addStory({
    id: "n2-epave", world: "n2", role: "Plongeur encadré à 40 m (N2)", icon: "dive", xp: 120, lim: 40,
    title: "L’épave du Saint-Lys", sub: "35 m sur une épave avec ton guide : narcose, perte de palanquée et surveillance après la plongée.",
    unlock: null, start: "e1", cast: { yann: "Yann, guide de palanquée", ines: "Inès, plongeuse N2", helene: "Hélène, directrice de plongée" },
    nodes: {
      e1: { depth: 0, air: 200, scene: "Le bateau tangue au-dessus de l’épave.", who: "yann", text: "Le pont du Saint-Lys est à 35 m. Avant de descendre, on révise.", q: "Quelle est la pression absolue sur le pont de l’épave ?",
        calc: K(4.5, "bar", "1 bar d’atmosphère + 35 ÷ 10 = 3,5 bar d’eau : 4,5 bar. Tout ce qui est gazeux est comprimé 4,5 fois.", "pression", "e2", "Pression absolue = 1 + profondeur ÷ 10.", 0.05) },
      e2: { depth: 0, air: 200, scene: "Inès range son ardoise.", who: "ines", text: "Moi, je consomme 20 L/min en surface.", q: "Combien de litres par minute consommera-t-elle sur le pont, à 35 m ?",
        calc: K(90, "L/min", "20 L/min × 4,5 bar = 90 L/min : à 35 m, un bloc se vide 4,5 fois plus vite qu’en surface.", "mariotte", "e3", "Conso au fond = conso surface × pression absolue.", 1) },
      e3: { depth: 0, air: 200, scene: "Briefing de Yann.", who: "yann", text: "La vase peut se soulever très vite là-dessous.", q: "Si vous me perdez de vue, que faites-vous ?",
        choices: [
          X("On reste au fond, près de l’épave, à attendre que tu reviennes nous chercher.", "Attendre au fond consomme l’air et la marge de décompression. La procédure est connue de tous : courte recherche, puis remontée.", "pa20"),
          O("On se tient, on cherche une minute autour de nous, puis on remonte ensemble.", "Une courte recherche sur place, puis remontée en respectant vitesse et paliers. Le guide fait de même : on se retrouve en surface.", "pa20", "e4"),
          X("On remonte tout de suite, le plus vite possible, pour prévenir le bateau.", "Une remontée rapide depuis 35 m est dangereuse. On cherche un peu, puis on remonte à vitesse normale.", "deco") ] },
      e4: { depth: 12, air: 190, scene: "12 m, le long du bout de descente.", text: "Inès s’arrête : son masque se remplit d’eau. Elle te regarde, les yeux grands ouverts.", q: "Que fais-tu ?",
        choices: [
          X("Je lui fais signe de remonter seule le vider tranquillement en surface.", "On ne renvoie jamais un plongeur seul en surface. Et un masque se vide sous l’eau.", "pa20"),
          O("Je la fixe dans les yeux et je lui montre : souffle par le nez, main en haut du masque.", "Le contact visuel rassure, et le geste se montre : air par le nez, haut du masque tenu, tête un peu relevée.", "materiel", "e5"),
          X("Je lui donne mon octopus : avec de l’eau dans le masque, elle respire mal.", "Elle a de l’air : c’est son masque qui pose problème. Lui donner ton octopus ajoute de la confusion.", "materiel") ] },
      e5: { depth: 35, air: 150, scene: "35 m, sur le pont. L’hélice est couverte de gorgones.", text: "Inès rit dans son détendeur. Elle ne répond plus à tes signes et se dirige vers une ouverture étroite de la coque.", q: "Que fais-tu ?",
        choices: [
          O("Je la retiens par le bras, je préviens Yann et on remonte de quelques mètres.", "Rire sans raison, ne plus répondre : narcose probable. Elle s’atténue en remontant un peu. Et on n’entre jamais dans une épave sans formation.", "dalton", "e6"),
          X("Je la suis à l’intérieur pour la récupérer avant qu’elle ne s’enfonce.", "Entrer dans une épave sans formation, narcosé, c’est le piège parfait. Voyons ce qui arrive…", "dalton", "e5b"),
          X("Je la laisse faire : elle a l’air de passer un très bon moment.", "Un équipier qui ne répond plus normalement est en danger. C’est une alerte, pas un bon moment.", "accidents") ] },
      e5b: { depth: 36, air: 140, alt: true, scene: "Dans la cale. Ta palme soulève la vase : plus rien ne se voit.", text: "Tu as encore la main sur le bras d’Inès.", q: "Que fais-tu ?",
        choices: [
          X("Je fouille la cale à tâtons pour retrouver l’ouverture par laquelle on est entrés.", "Fouiller à l’aveugle soulève encore plus de vase et use l’air. On ressort vers la lumière, calmement.", "pa20"),
          X("Je palme très fort vers le haut : il y a forcément une sortie au-dessus.", "Palmer fort soulève la vase et essouffle. Et au-dessus, c’est peut-être le pont : tu peux rester coincé.", "physio"),
          O("Je garde Inès, je ressors lentement vers la lueur, sans toucher le fond.", "Bien rattrapé : calme, contact, palmage doux vers la lumière. Une fois dehors, on remonte de quelques mètres.", "pa20", "e6") ] },
      e6: { depth: 32, air: 130, scene: "32 m. Un nuage de vase vous enveloppe.", text: "Quand il se dissipe, Yann a disparu.", q: "Que faites-vous ?",
        choices: [
          X("On fouille l’épave pour le retrouver : il ne peut pas être bien loin.", "Fouiller une épave, c’est s’y perdre et user son air. La procédure prévue : courte recherche, puis remontée.", "pa20"),
          X("On remonte en flèche pour arriver avant lui et donner l’alerte.", "Une remontée rapide depuis 32 m expose à l’accident de décompression. Voyons…", "deco", "e6bad"),
          O("On se tient, un tour d’horizon d’une minute, puis on remonte ensemble.", "C’est la procédure annoncée par Yann : il remonte de son côté, vous vous retrouvez en surface.", "pa20", "e7") ] },
      e6bad: { depth: 0, end: true, bad: true, retry: "e6", title: "Remontée trop rapide", text: "Vous jaillissez en surface. Dix minutes plus tard, Inès a des fourmis dans les jambes. Hélène lance l’alerte et met Inès sous oxygène.",
        why: "Après une plongée à 35 m, les tissus sont chargés d’azote : une remontée trop rapide sans palier fait apparaître des bulles. Perte de palanquée : courte recherche, puis remontée lente avec paliers.", learn: ["Perte de palanquée : une minute de recherche, puis remontée normale.", "Vitesse de remontée et paliers ne se sacrifient jamais.", "Fourmillements après plongée : accident probable, oxygène et alerte."] },
      e7: { depth: 15, air: 95, scene: "15 m. Vous remontez lentement, côte à côte.", text: "Vos ordinateurs demandent de remonter à 10 m/min. Vous avez commencé la remontée à 32 m (vous en êtes à 15 m maintenant) et le palier est à 3 m.", q: "Au total, depuis le départ à 32 m, combien de minutes doit durer cette remontée jusqu’au palier ?",
        calc: K(2.9, "min", "32 − 3 = 29 m à parcourir. 29 ÷ 10 = 2,9 min, soit un peu moins de 3 minutes. Remonter plus vite, c’est risquer l’accident de décompression.", "deco", "e8", "Distance = 32 − 3 m. Durée = distance ÷ vitesse.", 0.15) },
      e8: { depth: 3, air: 70, scene: "3 m, au palier. Tu lances ton parachute pour signaler votre position.", text: "Ton ordinateur : palier de 4 minutes. Celui d’Inès : 6 minutes.", q: "Combien de temps restez-vous au palier ?",
        choices: [
          X("4 minutes : c’est mon ordinateur qui a été le plus fiable jusqu’ici.", "Chaque ordinateur calcule pour son plongeur. La palanquée suit toujours le plus pénalisant.", "n2-ordi"),
          X("5 minutes : la moyenne des deux, ça devrait suffire à chacun.", "Une moyenne n’a pas de sens en décompression : Inès aurait 1 minute de trop peu.", "n2-ordi"),
          O("6 minutes pour tous les deux : on suit l’ordinateur le plus pénalisant.", "La palanquée reste groupée et suit celui qui demande le plus. Et il vous reste assez d’air pour 6 minutes à 3 m.", "n2-ordi", "e9") ] },
      e9: { depth: 0, air: 60, scene: "Surface. Yann est déjà là et vous fait signe.", q: "Que fais-tu en arrivant ?",
        choices: [
          O("Gilet gonflé, signe « OK » au bateau, et je reste à côté d’Inès.", "En surface : flotter, se signaler, rester groupés. La palanquée se reforme.", "pa20", "e10"),
          X("J’enlève mon masque et mon détendeur pour mieux respirer et parler à Yann.", "Masque et détendeur restent en place tant qu’on n’est pas à bord : une vague arrive vite.", "materiel"),
          X("Je nage vite vers le bateau pour raconter à Hélène ce qui s’est passé.", "Nager vite juste après la plongée est un effort à éviter. Et on ne laisse pas Inès seule.", "deco") ] },
      e10: { depth: 0, air: 60, scene: "À bord, vingt minutes plus tard.", who: "helene", text: "Inès dit qu’elle a mal à l’épaule depuis la sortie de l’eau.", q: "Que faites-vous ?",
        choices: [
          X("C’est sûrement le bloc qu’elle a porté : on attend demain pour voir.", "Après une plongée, une douleur articulaire est un accident de décompression jusqu’à preuve du contraire.", "accidents"),
          O("Accident de décompression possible : oxygène, alerte, et on ne la laisse pas seule.", "Toute douleur ou fourmillement après plongée : on pense accident, on met sous oxygène et on alerte les secours.", "accidents", "end"),
          X("On lui fait boire beaucoup d’eau et elle s’allonge à l’ombre jusqu’au port.", "Boire aide, mais ne soigne pas un accident. Oxygène et alerte, sans attendre.", "accidents") ] },
      end: { depth: 0, end: true, title: "Bien surveillée", text: "Les secours prennent Inès en charge, sous oxygène depuis le début. Hélène te dit : « Ta vigilance a tout changé. On remplit la fiche d’évacuation ensemble. »",
        learn: ["4,5 bar à 35 m : conso × 4,5.", "Narcose : on remonte de quelques mètres. Pas d’épave sans formation.", "Perte de palanquée : une minute de recherche, puis remontée normale.", "La palanquée suit l’ordinateur le plus pénalisant.", "Douleur après plongée : oxygène et alerte."] }
    }
  });

  /* ---------- Limites du jour sur des aventures existantes ---------- */
  const set = (id, o) => { if (C.storyById[id]) Object.assign(C.storyById[id], o); };
  set("n2-courant", { lim: 20 });
  set("boss-n2", { lim: 40 });

  /* ---------- Quête du boss N2 plus exigeante ---------- */
  const q = C.storyById["boss-n2"];
  if (q && !q.nodes.q2c) {
    const N = q.nodes, ch = (id, start) => (N[id].choices || []).find(c => c.t.indexOf(start) === 0);
    const okq2 = N.q2.choices.find(c => c.ok); okq2.go = "q2c";
    N.q2c = { depth: 0, scene: "Sam sort son ardoise.", who: "sam", text: "Mon bloc fait 15 L, gonflé à 200 bar. Je garde 50 bar de réserve. Et au fond, je consomme 100 L/min.", q: "Combien de minutes au fond, au maximum, avant d’entamer sa réserve ?",
      calc: K(22.5, "min", "(200 − 50) × 15 = 2 250 L utilisables. 2 250 ÷ 100 = 22,5 min. Et la remontée et les paliers consomment aussi : on prévoit nettement moins.", "mariotte", "q3", "Air utilisable = (200 − 50) × 15 L, puis divise par la consommation au fond.", 0.5) };
    const deeper = ch("q3", "On descend encore");
    if (deeper) { deeper.go = "q3b"; deeper.e = "Plus profond = narcose plus forte, et au-delà de 40 m tu sors des prérogatives du N2. Voyons…"; }
    N.q3b = { depth: 42, alt: true, scene: "42 m. Ton ordinateur bipe : vous avez dépassé les 40 m.", text: "Sam plane, le regard vide. Tu as du mal à lire tes propres instruments.", q: "Que fais-tu ?",
      choices: [
        X("On se stabilise à 42 m, le temps que les idées s’éclaircissent un peu.", "La narcose ne passe pas en restant à la même profondeur. Elle passe en remontant.", "dalton"),
        O("Je saisis Sam par le gilet et on remonte au-dessus de 40 m, puis encore un peu.", "Bien rattrapé : en remontant, la Pp N₂ baisse et la narcose s’efface. Contact maintenu avec Sam.", "dalton", "q4"),
        X("Je lâche Sam et je remonte vite chercher Lou pour qu’elle vienne l’aider.", "Laisser un plongeur narcosé seul à 42 m est très dangereux, et la remontée rapide aussi.", "accidents") ] };
    const okq4 = N.q4.choices.find(c => c.ok); okq4.go = "q4c";
    N.q4c = { depth: 20, scene: "Vous entamez la remontée. Ton gilet se met à gonfler tout seul.", text: "À 30 m, il contenait 3 litres d’air.", q: "Sans purger, combien de litres contiendra-t-il à 5 m ?",
      calc: K(8, "L", "P × V reste constant : 4 bar × 3 L = 12. À 5 m (1,5 bar) : 12 ÷ 1,5 = 8 L. Près de trois fois plus : on purge tout au long de la remontée.", "mariotte", "q5", "Pression absolue : 4 bar à 30 m, 1,5 bar à 5 m. P1 × V1 = P2 × V2.", 0.2) };
    q._path = null; q._len = null; q._ph = null; q._max = null;
  }
})();
