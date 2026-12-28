/* Abysse Academy · audit cours et quiz bouteille (lot b) : compléments de cours, schémas, questions ajoutées EN FIN de quiz. */
(function () {
  "use strict";
  const C = AA.content;
  /* ---------- Questions (ajoutées EN FIN de quiz ; explications par mauvaise réponse dans AA.content.why) ---------- */
  const WHY = (AA.content.why = AA.content.why || {});
  let rot = 1;
  /* it = [question, bonne réponse, [[faux, pourquoi]×3], explication] ; la bonne réponse tourne sur les positions 0-3. */
  const addQ = (mod, items) => {
    const m = C.byId[mod]; if (!m) return;
    const out = [];
    items.forEach(([q, g, w, e]) => {
      const pos = rot++ % 4, c = [], why = {}; let k = 0;
      for (let i = 0; i < 4; i++) { if (i === pos) c.push(g); else { c.push(w[k][0]); why[i] = w[k][1]; k++; } }
      out.push({ q, c, a: pos, e });
      WHY[mod + "-" + (m.quiz.length + out.length - 1)] = why;
    });
    C.extend(mod, { quiz: out });
  };

  addQ("pression", [
    ["À 47 m en mer, que vaut la pression totale subie par le plongeur ?", "5,7 bar", [["4,7 bar", "Tu as oublié l’atmosphère : 47 m d’eau donnent 4,7 bar, auxquels on ajoute 1 bar."], ["6,7 bar", "Tu as ajouté 2 bar d’atmosphère ; il n’y en a qu’un (47 ÷ 10 + 1)."], ["57 bar", "Tu as mélangé mètres et bar : on divise la profondeur par 10 avant d’ajouter 1."]], "P abs = 1 + 47/10 = 5,7 bar."],
    ["En mer, le capteur de ton ordinateur mesure 4,5 bar au total. Où te trouves-tu ?", "À 35 m", [["À 45 m", "Tu as lu 4,5 bar comme de l’eau seule ; il faut d’abord retirer 1 bar d’atmosphère."], ["À 25 m", "Tu as retranché 2 bar au lieu d’1 : 4,5 − 1 = 3,5 bar d’eau, soit 35 m."], ["À 40 m", "40 m donnent 5 bar absolus ; 4,5 bar ne correspondent pas à une profondeur arrondie."]], "On retire l’atmosphère : 4,5 − 1 = 3,5 bar d’eau, soit 35 m."],
    ["Entre 15 m et 25 m en mer, la pression absolue est multipliée par environ…", "× 1,4", [["× 1,67", "C’est le rapport des profondeurs (25/15) ; il faut comparer les pressions absolues 3,5 et 2,5."], ["× 2", "Le doublement n’a lieu qu’entre la surface et 10 m."], ["× 1,5", "1,5 est le rapport de 20 m à 10 m (3 bar contre 2 bar), pas celui de 25 m à 15 m."]], "3,5 ÷ 2,5 = 1,4. On compare toujours des pressions absolues."],
    ["Parmi ces affirmations sur les pressions, laquelle est fausse ?", "À 20 m, la pression absolue est le double de celle de la surface", [["En mer, la pression de l’eau augmente d’environ 1 bar tous les 10 m", "Vraie : c’est la base du calcul de la pression hydrostatique, donc pas la fausse."], ["La pression absolue est la somme de l’atmosphère et de la pression de l’eau", "Vraie : P abs = P atm + P hydro. Ce n’est pas l’affirmation fausse."], ["Le manomètre d’un bloc indique une pression relative", "Vraie : il affiche 0 quand le bloc est vide à l’air libre. Ce n’est pas l’erreur cherchée."]], "À 20 m on a 3 bar absolus, soit ×3 ; le doublement (×2) n’est vrai qu’à 10 m."],
    ["1 bar équivaut à…", "100 000 Pa", [["1 000 Pa", "1 000 Pa = 10 hPa, soit un centième de bar : le bar vaut cent fois plus."], ["10 000 Pa", "10 000 Pa = 0,1 bar : il en faut dix fois plus pour faire 1 bar."], ["1 000 000 Pa", "1 000 000 Pa = 10 bar, soit dix fois trop."]], "1 bar = 100 000 Pa = 1 000 hPa."],
    ["En toute rigueur, en mer, 1 bar de pression d’eau correspond à une colonne d’environ…", "9,7 m", [["10,3 m", "C’est l’ordre de grandeur de l’eau douce ; l’eau de mer, plus dense, demande moins de hauteur."], ["11 m", "Une colonne plus haute donnerait plus d’1 bar : l’eau de mer est plus dense, pas plus légère."], ["9 m", "9 m serait trop court : avec une densité de 1,03, on obtient 10 ÷ 1,03 ≈ 9,7 m."]], "10 ÷ 1,03 ≈ 9,7 m. Pour les calculs, on garde la convention 10 m = 1 bar."],
    ["Quelle pression règne dans l’air que tu inspires à 20 m, en mer ?", "3 bar (pression absolue)", [["2 bar", "2 bar est la pression de l’eau seule ; le détendeur délivre l’air à la pression absolue."], ["1 bar", "1 bar est la pression de surface, que ton air n’a plus à 20 m."], ["8 à 10 bar (moyenne pression)", "C’est la moyenne pression avant le 2e étage, que ce dernier détend jusqu’à la pression ambiante."]], "Le 2e étage ajuste l’air à la pression ambiante : 1 + 20/10 = 3 bar."],
    ["Pour doubler la pression absolue subie à 10 m, il faut descendre à…", "30 m", [["20 m", "À 20 m on passe de 2 à 3 bar : ×1,5 seulement."], ["40 m", "40 m donne 5 bar, soit ×2,5 : c’est plus qu’un doublement."], ["25 m", "25 m donne 3,5 bar, soit ×1,75 : pas encore le double."]], "À 10 m : 2 bar. Pour 4 bar, il faut 30 m."],
    ["Même profondeur de 20 m, en mer (P atm 1 bar) ou dans un lac d’altitude (P atm 0,8 bar) : où le rapport de pression fond/surface est-il le plus fort ?", "Au lac : 2,8 ÷ 0,8 = 3,5 contre 3 en mer", [["En mer, car l’eau salée est plus lourde", "L’écart de densité est faible ; c’est surtout la faible atmosphère du lac qui fait monter le rapport."], ["Il est identique, 20 m d’eau pèsent pareil", "Le poids de l’eau est presque le même, mais on divise par une pression de surface plus faible."], ["On ne peut pas comparer sans la température", "La température n’intervient pas dans un rapport de pressions absolues."]], "Rapport mer : 3/1 = 3 ; lac : 2,8/0,8 = 3,5. D’où les procédures altitude."]
  ]);

  addQ("mariotte", [
    ["Un ballon de 12 L en surface est descendu à 30 m, sans fuite. Son volume devient…", "3 L", [["4 L", "Tu as divisé par 3 (pression relative) ; à 30 m la pression absolue vaut 4 bar, donc ÷ 4."], ["36 L", "Tu as multiplié : en descendant, la pression augmente et le volume diminue."], ["6 L", "6 L correspond à 10 m (÷ 2), pas à 30 m."]], "1 × 12 = 4 × V, donc V = 3 L."],
    ["Tu inspires à fond 6 L à 10 m, puis tu remontes en bloquant ta respiration. Volume théorique en surface ?", "12 L : plus que la capacité des poumons", [["6 L, le volume ne varie pas", "Le volume varie : la pression passe de 2 à 1 bar, le volume double."], ["3 L : l’air se comprime en remontant", "En remontant, la pression baisse : l’air se dilate, il ne se comprime pas."], ["9 L, soit +50 %", "+50 % correspond à 20 m → 10 m ; entre 10 m et la surface le volume double."]], "2 × 6 = 1 × V, soit 12 L : les alvéoles se déchirent (surpression pulmonaire)."],
    ["À 40 m, un plongeur qui respire 15 L/min en surface utilise quel débit d’air du bloc ?", "75 L/min", [["60 L/min", "Tu as multiplié par 4 (pression à 30 m) ; à 40 m la pression absolue est de 5 bar."], ["600 L/min", "Tu as multiplié par la profondeur : on multiplie par la pression absolue (5)."], ["19 L/min", "La consommation ne s’additionne pas à la profondeur : elle se multiplie par la pression."]], "15 × 5 = 75 L/min."],
    ["Bloc 12 L à 200 bar, réserve 50 bar, 20 L/min en surface. Autonomie à 30 m, arrondie comme à l’examen ?", "22 min", [["23 min", "22,5 min arrondis vers le haut : on arrondit toujours vers le bas, pour garder une marge."], ["30 min", "30 min correspond à 20 m (60 L/min) ; à 30 m la consommation monte à 80 L/min."], ["90 min", "90 min suppose 20 L/min, la consommation de surface : la pression absolue est oubliée."]], "Air disponible 12 × 150 = 1 800 L ; conso 20 × 4 = 80 L/min ; 1 800 ÷ 80 = 22,5, soit 22 min."],
    ["Un bloc de 15 L est gonflé à 180 bar. Tu as consommé 2 250 L. Pression restante ?", "30 bar", [["150 bar", "150 bar est la pression consommée (2 250 ÷ 15), pas celle qui reste."], ["75 bar", "75 bar viendrait d’un volume consommé de 1 575 L ; ici 2 250 L correspondent à 150 bar."], ["45 bar", "45 bar ne découle d’aucun calcul : 180 − 150 = 30 bar."]], "2 250 ÷ 15 = 150 bar consommés ; 180 − 150 = 30 bar."],
    ["À quelle profondeur ta consommation vaut-elle le triple de celle de surface ?", "20 m", [["30 m", "À 30 m la pression absolue est de 4 bar : la consommation est multipliée par 4."], ["10 m", "À 10 m la pression absolue vaut 2 bar : consommation × 2."], ["15 m", "À 15 m la pression absolue vaut 2,5 bar : consommation × 2,5."]], "×3 pour 3 bar absolus, soit 20 m."],
    ["Parmi ces affirmations sur Mariotte, laquelle est fausse ?", "À effort égal, la consommation d’air est la même à toute profondeur", [["Un bloc de 12 L à 200 bar contient environ 2 400 L d’air détendu", "Vraie : 12 × 200 = 2 400. Ce n’est pas l’affirmation fausse."], ["En descendant, la pression augmente et le volume d’un gaz diminue", "Vraie : c’est la loi de Mariotte. Ce n’est pas l’affirmation fausse."], ["Le volume d’air d’un gilet double entre 10 m et la surface", "Vraie : de 2 bar à 1 bar, le volume double. Ce n’est pas l’erreur cherchée."]], "La consommation se multiplie par la pression absolue : elle augmente avec la profondeur."],
    ["Ton masque contient 200 mL d’air en surface. À 30 m, sans rien faire, ce volume est d’environ…", "50 mL", [["67 mL", "67 mL correspondrait à 20 m (3 bar) ; à 30 m la pression absolue est de 4 bar."], ["100 mL", "100 mL correspond à 10 m (2 bar), pas à 30 m."], ["800 mL", "En descendant l’air se comprime : le volume diminue, il n’augmente pas."]], "200 ÷ 4 = 50 mL : c’est le placage de masque, d’où le souffle par le nez."],
    ["Deux plongeurs consommant chacun 20 L/min en surface partagent un seul bloc à 20 m. Consommation sur ce bloc ?", "120 L/min", [["40 L/min", "40 = 2 × 20 : tu as oublié la pression, qui triple la consommation à 20 m."], ["60 L/min", "60 L/min est la consommation d’un seul plongeur à 20 m."], ["80 L/min", "80 = 2 × 20 × 2 : à 20 m la pression absolue vaut 3 bar, pas 2."]], "2 × 20 × 3 = 120 L/min : le partage d’air vide un bloc très vite."],
    ["Palier de 5 min à 3 m (pression absolue 1,3 bar), consommation de surface 20 L/min. Air consommé ?", "130 L", [["100 L", "100 = 5 × 20 : tu as oublié la pression de 1,3 bar."], ["300 L", "Tu as multiplié par 3 ; à 3 m la pression absolue est de 1,3 bar, pas de 3."], ["26 L", "26 L/min est la consommation par minute à 3 m, pas sur 5 minutes."]], "20 × 1,3 = 26 L/min ; × 5 min = 130 L."]
  ]);

  addQ("archimede", [
    ["Plongeur équipé de 82 kg occupant 80 L, en mer (densité 1,03). Son poids apparent est…", "−0,4 kg : il flotte très légèrement", [["+2 kg : il coule", "+2 vient de 82 − 80 sans tenir compte de la densité de l’eau de mer."], ["0 kg : parfaitement équilibré", "La poussée vaut 80 × 1,03 = 82,4 kg : il reste 0,4 kg d’écart."], ["+0,4 kg : il coule légèrement", "Bon ordre de grandeur, mais le signe est inversé : poids < poussée donne un poids apparent négatif."]], "Poussée 82,4 kg ; poids apparent = 82 − 82,4 = −0,4 kg."],
    ["Au palier, bloc presque vide, tu dois palmer vers le bas pour ne pas remonter. Le plus probable ?", "Un sous-lestage : le bloc s’est allégé de 2 à 3 kg", [["Un sur-lestage", "Sur-lesté tu coulerais ; tu n’aurais pas à lutter pour rester à 3 m."], ["Une eau devenue plus dense", "La densité de l’eau ne change pas pendant la plongée."], ["Une combinaison plus écrasée qu’au fond", "À faible profondeur la combinaison est peu écrasée ; ce n’est pas elle qui te fait flotter."]], "Le lestage se vérifie bloc presque vide : l’air consommé a une masse (≈ 1,3 g/L)."],
    ["Équilibré à 15 m, tu descends de 3 m sans toucher au gilet. Que se passe-t-il ?", "Tu deviens plus lourd et la descente s’accélère", [["Tu restes équilibré", "L’équilibre est instable : l’air du gilet et la combinaison se compriment dès que tu descends."], ["Tu deviens plus léger et tu remontes", "C’est l’inverse : plus profond, les volumes d’air diminuent, donc la poussée aussi."], ["Rien : la poussée ne dépend que de l’eau", "Elle dépend du volume déplacé, qui diminue quand l’air se comprime."]], "Mariotte + Archimède : plus profond, moins de volume, moins de poussée, donc encore plus lourd. D’où les petites touches de gilet."],
    ["En lac, un plongeur de 80 kg équipé déplace 82 L d’eau douce. Quel lestage ajoutes-tu ?", "2 kg", [["Environ 4,5 kg", "C’est la valeur en mer : 82 × 1,03 = 84,5 kg de poussée ; en eau douce, la densité vaut 1."], ["0 kg", "La poussée (82 kg) dépasse le poids (80 kg) : il faut 2 kg pour compenser."], ["Environ 10 kg", "Aucun calcul ne conduit à 10 kg : poussée − poids = 82 − 80."]], "Poussée 82 × 1 = 82 kg ; lest = 82 − 80 = 2 kg."],
    ["Pourquoi ne faut-il jamais s’attacher à une charge relevée par un parachute ?", "Elle peut s’emballer vers la surface avec toi", [["Le parachute se déchire sous le poids", "Le risque principal n’est pas la déchirure mais la remontée incontrôlée."], ["La charge s’alourdit en montant", "C’est l’inverse : l’air se dilate, la poussée augmente et la charge accélère."], ["Le parachute ne monte que si on le tire", "Il décolle seul dès que sa poussée dépasse le poids apparent de la charge."]], "L’air se dilate en remontant (Mariotte) : on purge et on reste libre de lâcher."],
    ["Tu gonfles ton gilet de 3 L d’air en mer. Poussée supplémentaire ?", "≈ 3 kg", [["≈ 0,3 kg", "0,3 kg ne correspond à rien : 3 L d’eau de mer déplacés pèsent ≈ 3 kg."], ["≈ 30 kg", "Trop : 3 L d’eau ne pèsent pas 30 kg."], ["Aucune : l’air ne pèse presque rien", "La poussée vient du volume d’eau déplacé, pas du poids de l’air ajouté."]], "3 L × 1,03 ≈ 3 kg de poussée en plus."],
    ["Un objet rigide de 10 L descend de 10 m à 30 m en mer. Sa poussée d’Archimède…", "reste ≈ 10,3 kg : volume inchangé", [["double, comme la pression absolue", "La pression double, mais un objet rigide ne se comprime pas : volume et poussée ne bougent pas."], ["est divisée par deux avec la profondeur", "La poussée ne baisse que si le volume baisse, ce qui n’arrive pas à un solide."], ["triple, comme la pression à 20 m", "À volume constant, la poussée ne varie pas, quelle que soit la profondeur."]], "Seuls les volumes de gaz (gilet, poumons, combinaison) varient avec la pression."],
    ["Test de lestage en surface (bloc proche de 50 bar, gilet vide, poumons à mi-volume). Tu dois…", "flotter, les yeux au niveau de l’eau", [["couler doucement", "Alors tu es sur-lesté : tu devras gonfler le gilet en permanence."], ["flotter avec les épaules hors de l’eau", "Trop léger : au palier, tu ne pourras pas tenir ta profondeur."], ["rester immobile entre deux eaux, 1 m sous la surface", "Neutre à 1 m en surface veut dire trop lourd : au fond, la combinaison s’écrase en plus."]], "Le bon lestage laisse flotter yeux à fleur d’eau avec un bloc presque vide."]
  ]);

  addQ("dalton", [
    ["À 25 m à l’air, quelle est la pression partielle d’azote ?", "2,8 bar", [["3,5 bar", "3,5 bar est la pression absolue ; il faut la multiplier par 0,79."], ["0,74 bar", "0,74 = 3,5 × 0,21 : c’est la Pp O₂, pas celle de l’azote."], ["2,0 bar", "Tu as pris la pression relative (2,5 bar) ; la loi de Dalton s’applique à la pression absolue."]], "P abs = 3,5 bar ; Pp N₂ = 3,5 × 0,79 ≈ 2,8 bar."],
    ["À l’air, la Pp N₂ atteint 3,2 bar vers…", "30 m", [["20 m", "À 20 m, la Pp N₂ vaut 3 × 0,79 ≈ 2,4 bar."], ["40 m", "À 40 m, la Pp N₂ vaut 5 × 0,79 ≈ 3,95 bar, au-delà du seuil."], ["10 m", "À 10 m, la Pp N₂ vaut 2 × 0,79 ≈ 1,6 bar."]], "4 × 0,79 ≈ 3,2 bar, soit 4 bar absolus, 30 m."],
    ["Dans un air appauvri à 10 % d’O₂, la Pp O₂ en surface vaut…", "0,1 bar, sous le seuil d’hypoxie", [["0,21 bar, comme l’air normal", "C’est la Pp O₂ de l’air normal à 21 %."], ["1 bar, la pression atmosphérique", "1 bar est la pression atmosphérique totale, pas la pression partielle de l’oxygène."], ["0,01 bar, à peine respirable", "Tu as perdu un facteur 10 : 1 bar × 10 % = 0,1 bar."]], "Pp = P abs × % = 1 × 0,10 = 0,1 bar, inférieur à 0,17 bar : hypoxie."],
    ["Un tissu de période 10 min, à l’équilibre en surface, reste 30 min à 30 m à l’air (Pp N₂ de 3,2 bar). Quelle part du chemin vers la saturation à cette profondeur a-t-il parcourue ?", "87,5 %", [["75 %", "75 % correspond à 2 périodes (20 min)."], ["93,75 %", "93,75 % correspond à 4 périodes (40 min)."], ["100 %", "On s’en approche, mais la saturation n’est considérée atteinte que vers 6 périodes."]], "3 périodes : 50 + 25 + 12,5 = 87,5 %."],
    ["Un tissu est saturé en azote à 30 m. Si tu restes 10 min de plus à la même profondeur, il…", "n’absorbe plus d’azote", [["se sursature", "La sursaturation n’apparaît qu’à la remontée, quand la pression baisse."], ["absorbe encore la moitié de l’écart", "Saturé, il n’y a plus d’écart à combler, donc plus de transfert."], ["rend de l’azote", "Il ne rend du gaz que lorsque la pression diminue."]], "Saturé = équilibre avec la Pp N₂ ambiante : rester plus longtemps n’ajoute rien, mais la désaturation sera longue."],
    ["À 60 m à l’air, la Pp O₂ est d’environ…", "1,5 bar", [["1,26 bar", "1,26 = 6 × 0,21 : tu as oublié l’atmosphère (60 m = 7 bar absolus)."], ["1,6 bar", "1,6 bar est le seuil, atteint vers 66 m, pas à 60 m."], ["2,1 bar", "2,1 bar = 10 × 0,21, soit environ 90 m."]], "7 × 0,21 ≈ 1,47 bar, mais à 60 m la narcose est déjà sévère."],
    ["Quelle toxicité de l’oxygène survient après une exposition longue à une Pp O₂ modérée ?", "La toxicité pulmonaire (effet Lorrain Smith)", [["La toxicité nerveuse (effet Paul Bert)", "Paul Bert est lié à une Pp O₂ élevée, avec effet rapide et risque de convulsion."], ["Une narcose à l’oxygène", "La narcose est liée à l’azote sous pression, pas à l’oxygène."], ["L’effet Joule-Thomson", "C’est le refroidissement d’un gaz qui se détend (givrage du détendeur), sans lien avec l’oxygène."]], "Paul Bert : pression élevée, court terme, nerveux ; Lorrain Smith : durée, poumons."],
    ["Parmi ces affirmations sur les gaz de l’air, laquelle est fausse ?", "À 30 m, l’air contient 4 fois plus d’oxygène en pourcentage qu’en surface", [["À 30 m, la Pp O₂ de l’air est 4 fois plus élevée qu’en surface", "Vraie : 4 bar × 21 %. Ce n’est pas l’affirmation fausse."], ["La proportion d’azote de l’air reste 79 % à toute profondeur", "Vraie : seule la pression partielle change. Ce n’est pas l’erreur cherchée."], ["La pression partielle d’un gaz = pression absolue × pourcentage", "Vraie : c’est la loi de Dalton."]], "Le pourcentage ne bouge pas ; c’est la pression partielle qui est multipliée."],
    ["Pourquoi l’hyperoxie est-elle peu probable à l’air dans le cadre du N2 ?", "Elle n’est atteinte qu’autour de 66 m", [["L’oxygène devient inactif sous pression", "Au contraire : plus la Pp O₂ est haute, plus l’oxygène est toxique."], ["Le détendeur filtre l’oxygène en excès", "Le détendeur ne filtre rien : il baisse la pression."], ["La combinaison protège les poumons", "Aucune protection : seule la Pp O₂ compte."]], "1,6 ÷ 0,21 ≈ 7,6 bar absolus, soit 66 m, au-delà du domaine du N2."]
  ]);

  addQ("physio", [
    ["Où les petites bulles veineuses formées après la plongée sont-elles normalement arrêtées ?", "Dans les capillaires des poumons", [["Dans le foie, qui filtre le sang", "Le foie n’est pas un filtre à bulles : le sang veineux repasse par le cœur droit, puis les poumons."], ["Dans les reins, avec les déchets", "Les reins filtrent des déchets dissous, pas des bulles de gaz."], ["Dans le cœur gauche", "Le cœur gauche envoie le sang vers le corps : une bulle qui y arrive a déjà passé les poumons."]], "Le filtre pulmonaire arrête les bulles veineuses ; le FOP permet de le contourner."],
    ["Après une expiration maximale, il reste dans tes poumons…", "1 à 1,5 L (le volume résiduel)", [["aucun air : les poumons sont vidés", "Les poumons ne se vident jamais : le volume résiduel les empêche de s’affaisser."], ["4 à 5 L, soit la capacité vitale", "C’est le volume mobilisable entre l’expiration et l’inspiration maximales."], ["0,5 L, soit le volume courant", "C’est ce que tu échanges à chaque respiration calme."]], "Le volume résiduel reste toujours dans les poumons."],
    ["À la descente, sans équilibrer tes oreilles, le tympan est…", "repoussé vers l’oreille moyenne", [["bombé vers l’extérieur", "C’est l’inverse : la pression extérieure dépasse celle de l’oreille moyenne."], ["inchangé : la trompe s’ouvre seule", "En descente la trompe d’Eustache ne s’ouvre pas spontanément : il faut l’aider."], ["déchiré aussitôt à 2 m", "Il peut se rompre si l’on insiste, mais pas aussitôt ; la douleur te prévient d’abord."]], "Pression extérieure plus forte : le tympan est poussé vers l’intérieur ; on équilibre tôt."],
    ["Vertige brutal à la remontée : une oreille s’équilibre moins bien que l’autre. Que fais-tu ?", "Tu t’arrêtes, te stabilises, redescends un peu", [["Tu accélères la remontée pour que ça passe", "Une remontée rapide aggrave la différence de pression et le risque."], ["Tu fais un Valsalva énergique", "Le Valsalva est déconseillé, et dangereux, à la remontée."], ["Tu fermes les yeux et tu continues", "Désorienté, tu risques une remontée incontrôlée."]], "Vertige alterno-barique : stabilisation, appui sur le binôme ou le mouillage, redescente si besoin."],
    ["Qu’est-ce qui distingue le Frenzel du Valsalva ?", "La langue pousse l’air vers le nez, glotte fermée", [["Il se fait en soufflant plus fort, nez pincé", "C’est justement le Valsalva."], ["Il s’exécute à la remontée", "Aucune manœuvre d’équilibrage n’est conseillée à la remontée."], ["Il consiste à déglutir, nez pincé", "C’est la manœuvre de Toynbee."]], "Le Frenzel est plus doux : il ne s’appuie pas sur les muscles respiratoires."],
    ["Pourquoi éviter une boisson gazeuse juste avant la plongée ?", "Les gaz digestifs se dilatent à la remontée", [["Elle fait baisser le CO₂ du sang", "Sans effet sur le CO₂ ; le problème est mécanique."], ["Elle bouche les trompes d’Eustache", "La trompe d’Eustache n’est pas concernée."], ["Elle rend l’azote plus soluble", "La solubilité de l’azote ne dépend pas de ce que tu bois."]], "Mariotte encore : les gaz de l’estomac et de l’intestin gonflent à la remontée."],
    ["Pourquoi a-t-on souvent envie d’uriner pendant la plongée ?", "L’immersion refoule le sang vers le thorax", [["L’azote dissous irrite la paroi de la vessie", "L’azote n’agit pas sur la vessie."], ["La pression de l’eau écrase la vessie", "La pression de quelques bar ne suffit pas à l’expliquer."], ["L’eau salée de la mer fait uriner", "Le sel de l’eau extérieure n’intervient pas."]], "Cette diurèse d’immersion favorise la déshydratation, un facteur d’ADD : on boit avant et après."],
    ["Respirer par petites inspirations rapides est inefficace parce que…", "l’air frais reste dans l’espace mort", [["les alvéoles se collent entre elles", "Ce n’est pas le mécanisme."], ["le CO₂ du sang est trop faible", "Au contraire, il s’accumule."], ["l’oxygène ne passe plus dans le sang", "L’oxygène passe, mais l’air frais n’arrive plus assez aux alvéoles."]], "Respirer ample et lent renouvelle l’air des alvéoles ; c’est le remède à l’essoufflement."]
  ]);

  addQ("accidents", [
    ["Eau à 12 °C, effort intense, plongeur de 55 ans : oppression, toux et crachats mousseux rosés, remontée normale. Hypothèse ?", "Un œdème pulmonaire d’immersion", [["Une narcose, liée à la Pp N₂", "La narcose touche le comportement (euphorie, angoisse), pas les poumons."], ["Un ADD cutané, de type puces", "L’ADD cutané donne démangeaisons et marbrures, pas des crachats mousseux."], ["Un placage de masque en descente", "Il donne des yeux rouges et des hématomes autour des yeux."]], "Froid, effort et immersion peuvent faire passer du liquide dans les alvéoles : oxygène et alerte."],
    ["À la sortie de l’eau, un plongeur grelotte. Premier geste ?", "Le sécher, le couvrir et lui donner une boisson chaude sucrée", [["Le frictionner fort et lui offrir de l’alcool", "L’alcool dilate les vaisseaux et accélère la perte de chaleur."], ["Le plonger dans une douche brûlante", "Un réchauffement brutal est mal toléré."], ["Le laisser en combinaison mouillée dans le vent", "Mouillé, il continue de perdre de la chaleur."]], "On limite les pertes (sécher, couvrir) avant de réchauffer doucement."],
    ["Douleur vive d’une dent pendant la remontée. Cause la plus probable ?", "Une bulle d’air piégée sous un plombage", [["Une otite barotraumatique, à la descente", "Elle touche l’oreille, pas une dent."], ["Une narcose légère à faible profondeur", "La narcose ne provoque pas de douleur dentaire."], ["Un placage de masque trop serré", "Il se manifeste autour des yeux."]], "L’air emprisonné se dilate à la remontée (Mariotte) : soins dentaires à jour."],
    ["Quelle habitude après la plongée limite le risque d’ADD ?", "Te reposer, t’hydrater et éviter tout effort intense", [["Faire du sport pour éliminer l’azote", "L’effort après la plongée favorise les bulles."], ["Prendre l’avion tout de suite pour rentrer", "La pression de cabine est basse : risque de bulles."], ["Boire de l’alcool pour te réchauffer", "L’alcool déshydrate, un facteur favorisant l’ADD."]], "Repos, eau, pas d’effort, pas d’apnée ni d’avion trop tôt."],
    ["Quand peuvent apparaître les signes d’un ADD ?", "Le plus souvent dans l’heure, parfois jusqu’à 24 h", [["Pendant la remontée, puis plus rien après", "Ils apparaissent surtout après la sortie de l’eau."], ["Pas après la sortie de l’eau, quel que soit le signe", "Faux : une fatigue anormale sur le bateau doit alerter."], ["Le lendemain matin, après une nuit de repos", "La plupart des signes apparaissent dans l’heure."]], "Tout signe après une plongée est suspect, même tardif."],
    ["Pourquoi respirer de l’oxygène pur aide-t-il en cas d’ADD ?", "Il accélère l’élimination de l’azote et oxygène les tissus", [["Il dissout toutes les bulles en quelques secondes", "L’effet est progressif ; l’oxygène limite l’aggravation et ne remplace pas le caisson."], ["Il permet de se remettre à l’eau pour un palier", "On ne renvoie jamais la victime dans l’eau."], ["Il calme la douleur comme un antalgique", "Ce n’est pas un antalgique : il agit sur l’élimination de l’azote."]], "L’oxygène réduit l’azote respiré, donc augmente le gradient d’élimination."],
    ["Dans quelle famille range-t-on la narcose, et quelle loi l’explique ?", "Accident toxique, loi de Dalton (Pp N₂)", [["Accident biophysique, loi de Henry", "Henry explique l’ADD (gaz dissous), pas la narcose."], ["Accident mécanique, loi de Mariotte", "Mariotte explique les barotraumatismes."], ["Accident mécanique, loi d’Archimède", "Archimède concerne la flottabilité."]], "Pp N₂ trop forte : effet toxique (Dalton)."],
    ["Peut-on faire une surpression pulmonaire en remontant de 2 m seulement ?", "Oui, dès quelques mètres, en bloquant l’expiration", [["Non, il faut au moins 10 m", "C’est dans les tout premiers mètres que le volume varie le plus."], ["Non, il faut dépasser 20 m de profondeur", "Le rapport de pression est maximal près de la surface."], ["Si le bloc est encore plein", "Le contenu du bloc n’a aucun rapport."]], "Entre 2 m et la surface la pression passe de 1,2 à 1 bar : le volume augmente de ≈ 20 % si on bloque."],
    ["Au retour d’une plongée, du sang s’écoule du nez et tu as mal au front. Le plus probable ?", "Un barotraumatisme des sinus", [["Une surpression pulmonaire", "Elle donne plutôt douleur thoracique et crachat sanglant."], ["Un ADD vestibulaire", "Il donne vertiges et nausées."], ["Un barotraumatisme de l’estomac", "Il donne ballonnements et douleurs au ventre."]], "Douleur au front et saignement de nez : sinus. On ne plonge pas enrhumé."],
    ["Laquelle est une erreur face à une suspicion d’ADD ?", "Le renvoyer à 3 m pour refaire un palier", [["Le mettre sous oxygène", "C’est le geste prioritaire, donc pas l’erreur."], ["Alerter les secours", "Indispensable, donc pas l’erreur."], ["Noter l’heure et les paramètres de plongée", "Utile aux médecins, donc pas l’erreur."]], "On ne remet jamais une victime à l’eau : oxygène, alerte, surveillance."]
  ]);

  addQ("deco", [
    ["Départ de la surface à 10 h 00, départ du fond à 10 h 32, sortie de l’eau à 10 h 50 (paliers inclus). Quelle durée de plongée lis-tu dans la table ?", "32 min, arrondie à la colonne supérieure", [["50 min, remontée et paliers inclus", "50 min comprend la remontée et les paliers : la durée de plongée s’arrête au départ du fond."], ["18 min, la durée de la remontée", "18 min est la durée de remontée, pas celle de la plongée."], ["40 min, une colonne qui existe toujours", "40 min n’est qu’une colonne possible ; on lit 32 min puis la durée immédiatement supérieure de la ligne."]], "Durée = de la surface au départ du fond : 32 min."],
    ["Tu es descendu à 20 m exactement. Quelle ligne de la table lis-tu ?", "La ligne 20 m", [["La ligne 25 m", "On ne passe à la ligne supérieure que si 20 m est dépassé."], ["La ligne 15 m", "On ne prend jamais la ligne inférieure : on aurait moins de paliers."], ["Une ligne intermédiaire à 22 m", "On n’interpole jamais entre deux lignes."]], "La valeur exacte se lit telle quelle ; on arrondit seulement quand elle est absente."],
    ["Deux plongées d’une même matinée sont séparées de 25 min en surface. Comment les traiter ?", "Plongée successive : lettre de groupe, intervalle, majoration", [["Plongée consécutive : profondeur maxi, durées additionnées", "Consécutive seulement si l’intervalle est inférieur à 15 min."], ["Deux plongées simples", "L’azote résiduel n’est pas éliminé en 25 min."], ["Une seule plongée, avec la durée de la deuxième seule", "Aucune règle ne permet d’ignorer la première."]], "Intervalle entre 15 min et 12 h : plongée successive."],
    ["Deux plongées sont séparées de 14 h. La seconde est traitée comme…", "une plongée simple, sans azote résiduel", [["une plongée successive avec la lettre du matin", "Au-delà de 12 h, la lettre n’est plus utilisée."], ["une plongée consécutive", "La consécutive concerne un intervalle inférieur à 15 min."], ["une successive avec majoration forfaitaire", "Aucune majoration forfaitaire n’existe."]], "Plus de 12 h : plongée simple."],
    ["Si l’intervalle en surface augmente, l’azote résiduel et la majoration…", "diminuent", [["augmentent", "Au contraire : l’azote continue de s’éliminer en surface."], ["restent identiques", "Ils dépendent justement de l’intervalle en surface."], ["doublent à chaque heure", "Ils diminuent avec le temps, ils ne doublent pas."]], "Plus on attend, moins il reste d’azote, donc moins de majoration."],
    ["Plongée successive avec la table : quelle est la bonne suite d’opérations ?", "Lettre + intervalle, azote résiduel, majoration, durée fictive, paliers", [["Majoration, lettre, intervalle, paliers, durée fictive", "On ne peut pas lire la majoration avant d’avoir l’azote résiduel."], ["Durée fictive, azote résiduel, lettre, intervalle, paliers", "La durée fictive se calcule en dernier, une fois la majoration connue."], ["Paliers, majoration, lettre, intervalle, azote résiduel", "On lit les paliers à la fin, pas au début."]], "Lettre du matin, intervalle, azote résiduel, majoration, durée fictive (réelle + majoration), paliers."],
    ["Aucun palier n’est imposé par ta table. Que fais-tu en fin de plongée ?", "Un palier de sécurité de quelques minutes vers 3 à 5 m", [["Tu accélères la remontée pour gagner du temps", "Dépasser la vitesse de remontée augmente la sursaturation."], ["Tu restes au fond tant qu’il reste de l’air", "Tu perds ta marge d’air et ta sécurité."], ["Rien : la table dispense de toute précaution", "Le palier de sécurité est recommandé même sans palier obligatoire."]], "Le palier de sécurité est une marge, pas une obligation de table."],
    ["Remontée rapide sans aucun signe ; tu es en surface depuis plus de 3 minutes. Conduite ?", "Pas de réimmersion : prévenir le DP et surveiller", [["Tu redescends à mi-profondeur pendant 5 min", "Cette réimmersion n’est possible que dans les 3 minutes."], ["Tu replonges avec un autre ordinateur", "Replonger est une erreur après un incident de décompression."], ["Tu ne dis rien, tu n’as aucun signe", "L’incident est signalé au DP et la surveillance est renforcée."]], "Au-delà de 3 min, la procédure de réimmersion ne s’applique plus (valider avec ton moniteur)."],
    ["Valeurs fictives : fond → 6 m : 2 min ; palier 6 m : 2 min ; 6 → 3 m : 0,5 min ; palier 3 m : 5 min ; 3 m → surface : 0,5 min. DTR ?", "10 min", [["7 min", "Tu as additionné les seuls paliers ; la DTR comprend aussi les remontées."], ["9,5 min", "Il te manque la dernière remontée de 3 m à la surface (0,5 min)."], ["12 min", "Tu as compté une remontée en double : 2 + 2 + 0,5 + 5 + 0,5 = 10."]], "DTR = toutes les remontées + tous les paliers. Valeurs inventées pour la méthode."],
    ["Pourquoi remonte-t-on plus lentement (6 m/min) sur les derniers mètres que du fond au premier palier ?", "C’est là que le rapport de pression est le plus fort", [["Pour économiser l’air du bloc", "La vitesse n’est pas liée à la consommation, mais à la sursaturation des tissus."], ["Parce que la visibilité y est meilleure", "La visibilité n’a aucun rapport avec la vitesse de remontée."], ["Parce que le gilet y est plus lourd à purger", "Le gilet n’est pas plus lourd ; c’est le volume d’air qui varie le plus dans cette zone."]], "Entre 10 m et la surface la pression est divisée par 2 : le plus fort changement relatif, donc la remontée la plus douce."]
  ]);

  addQ("materiel", [
    ["La pression d’épreuve gravée sur un bloc est…", "supérieure à la pression de service", [["égale à la pression de service", "L’épreuve est un test à une pression plus élevée que l’usage normal."], ["inférieure à la pression de service", "Un test sous la pression d’usage ne prouverait rien."], ["la pression actuelle du bloc", "C’est un marquage fixe, il ne suit pas le remplissage."]], "Le bloc est éprouvé au-dessus de sa pression de service."],
    ["Le gonfleur te tend un bloc dont la date de requalification est dépassée. Tu…", "le refuses : ni gonflé ni utilisé avant contrôle", [["le prends : seul le TIV compte", "TIV et requalification sont deux contrôles à jour."], ["le prends en le gonflant à moins de 150 bar", "Baisser la pression ne le rend pas conforme."], ["le prends s’il paraît neuf", "L’aspect extérieur ne prouve rien."]], "Les échéances de contrôle sont obligatoires (fréquences à faire valider avec ton moniteur)."],
    ["Le gilet gonfle sans s’arrêter à 15 m (inflateur bloqué). Premier geste ?", "Tu débranches le flexible de l’inflateur et tu purges", [["Tu palmes vers le bas jusqu’à ce que ça s’arrête", "Tu t’épuises et le gilet continue de gonfler."], ["Tu bloques ta respiration pour peser plus", "Bloquer sa respiration est dangereux, surtout à la remontée."], ["Tu fermes le robinet du bloc", "Tu te coupes l’air du détendeur."]], "Débrancher coupe l’alimentation ; on purge et on contrôle la remontée."],
    ["Une combinaison en néoprène protège du froid surtout parce que…", "elle emprisonne des bulles de gaz isolantes", [["elle est totalement étanche à l’eau et au froid", "Une combinaison humide laisse entrer un peu d’eau."], ["elle produit de la chaleur pour le corps", "Elle n’en produit pas : elle limite les pertes."], ["elle réfléchit le soleil comme un miroir", "Cela n’a aucun effet sur la chaleur du corps."]], "Le néoprène isole grâce à ses bulles ; il s’écrase en profondeur et isole moins."],
    ["Où doit se trouver l’octopus ?", "Dans le triangle menton-poitrine", [["Rangé dans une poche du gilet", "Introuvable en urgence."], ["Accroché dans le dos du gilet", "Inaccessible pour ton binôme."], ["Enroulé autour du robinet du bloc", "Il se coince et ne se déroule pas à temps."]], "Il doit être repéré au premier coup d’œil par le binôme."],
    ["Pourquoi ne faut-il pas appuyer sur le bouton de purge du 2e étage pendant le rinçage hors pression ?", "L’eau s’infiltre jusqu’au 1er étage", [["Il se bloque en position ouverte", "Le bouton ne se bloque pas."], ["Il fait monter la pression du bloc", "Il n’a aucun lien avec la pression du bloc."], ["Le rinçage devient inefficace", "C’est l’eau dans le circuit qui pose problème."]], "Un détendeur non pressurisé reste fermé : on ne l’ouvre pas."],
    ["Pourquoi évite-t-on de faire respirer longuement son détendeur hors de l’eau avant une plongée à 5 °C ?", "Il commence à se refroidir avant l’immersion", [["Cela vide beaucoup d’air du bloc trop vite", "Un peu d’air seulement."], ["L’humidité entre dans le bloc et le corrode", "Au contraire, c’est de l’air sec qui sort."], ["Cela fausse la lecture du manomètre", "Le manomètre ne dépend pas de la purge."]], "Joule-Thomson : la détente refroidit ; on limite les débits continus avant l’immersion."],
    ["Quelle position te permet de purger l’air de ton gilet à la remontée ?", "Tête vers le haut, inflateur levé", [["Tête en bas", "L’air irait vers les jambes."], ["À plat ventre, bras le long du corps", "L’air n’atteint pas la purge haute."], ["Sur le dos, jambes repliées", "Le point haut n’est pas celui de la purge."]], "L’air monte au point le plus haut du gilet : la purge doit s’y trouver."],
    ["Le lest doit pouvoir être largué…", "d’une main, sans autre sangle gênante", [["avec l’aide de ton binôme", "Tu dois pouvoir le faire seul."], ["après avoir d’abord retiré ton gilet", "En urgence, tu n’as pas le temps."], ["une fois en surface", "Il sert aussi dans l’eau, en cas de besoin."]], "Une ceinture se pose en dernier et se largue d’une main."]
  ]);

  addQ("regles", [
    ["Que conseille-t-on de souscrire en plus de la responsabilité civile de la licence ?", "Une assurance individuelle accident complémentaire", [["Rien : la licence couvre tout dommage corporel", "La RC couvre les dommages causés aux autres, pas tes blessures."], ["Une assurance pour le matériel du club", "Le matériel du club relève de la structure."], ["Une assurance annulation de voyage uniquement", "Elle ne couvre pas les accidents de plongée."]], "La licence apporte la RC ; une individuelle accident est conseillée."],
    ["Les conditions se dégradent et le DP annule la sortie alors que tu es PA20 et prêt. Tu…", "respectes sa décision : il a le dernier mot", [["plonges en autonomie ailleurs sur le site", "Les paramètres et les sites relèvent du DP."], ["contestes en groupe jusqu’à ce qu’il cède", "La sécurité n’est pas négociable."], ["plonges si ton binôme est d’accord", "L’accord du binôme ne remplace pas la décision du DP."]], "Le DP organise, compose et peut annuler."],
    ["Pourquoi note-t-on les heures d’immersion et de sortie sur la fiche de sécurité ?", "Pour savoir qui est à l’eau et déclencher les secours", [["Pour calculer la consommation d’air de chaque palanquée", "Le DP ne la calcule pas."], ["Pour choisir le prochain site", "Ce n’est pas son rôle."], ["Pour fixer la profondeur des palanquées", "Les paramètres se fixent avant l’immersion."]], "La fiche permet de suivre les palanquées en direct."],
    ["Un membre de ta palanquée autonome fait signe de remonter. Qui peut interrompre la plongée ?", "N’importe quel membre, à tout moment", [["Le plus gradé de la palanquée, à lui seul", "Le plus gradé n’a pas la priorité sur la sécurité d’un autre."], ["Le DP, depuis le bateau, par radio", "Le DP n’est pas sous l’eau."], ["Personne avant la pression de demi-tour", "On ne se prive pas d’interrompre pour une gêne."]], "Un seul problème suffit à terminer la plongée pour tous."],
    ["Tu es N2 en palanquée de 2 autonomes et vous voulez descendre à 25 m sans guide. Possible ?", "Non : le PA20 s’arrête à 20 m ; plus profond, encadré", [["Oui, jusqu’à 40 m entre deux N2 autonomes", "40 m correspond à PE40, encadré."], ["Oui, si l’ordinateur ne demande pas de palier", "Les limites réglementaires ne dépendent pas de l’ordinateur."], ["Oui, si le DP donne son accord oral", "Le DP ne peut pas dépasser les aptitudes."]], "PA20 = 20 m ; PE40 = 40 m avec guide (à confirmer avec ton moniteur)."],
    ["Un N2 peut-il plonger seul avec son PA20 ?", "Non : toujours en palanquée", [["Oui, s’il prévient le DP", "Le DP ne peut pas autoriser la plongée en solitaire."], ["Oui, jusqu’à 10 m", "Pas de dérogation de profondeur."], ["Oui, avec un parachute de palier", "Le parachute ne remplace pas le binôme."]], "L’autonomie est une autonomie de palanquée."],
    ["Une consigne de ton club est plus stricte que la règle minimale du Code du sport. Tu…", "appliques celle du club, la plus sévère", [["appliques seulement le minimum légal", "Le club peut imposer plus."], ["choisis la règle la plus souple", "On ne choisit pas selon l’envie."], ["suis la moyenne des deux", "Il n’y a pas de moyenne : on respecte les deux."]], "La règle la plus contraignante s’applique."],
    ["Lequel de ces éléments ne se renouvelle pas chaque année ?", "Le brevet de niveau 2, acquis", [["La licence", "Elle se prend chaque saison."], ["Le certificat médical", "Sa validité est limitée (souvent un an, à vérifier)."], ["L’assurance complémentaire", "Elle se renouvelle."]], "Le brevet est acquis ; licence et certificat se renouvellent."],
    ["Tu prends un nouveau médicament le matin d’une plongée. Tu…", "demandes l’avis d’un médecin avant de plonger", [["plonges si la notice ne parle pas de plongée", "Le silence de la notice n’est pas un feu vert."], ["demandes à ton binôme", "Seul un médecin peut juger."], ["attends d’avoir un malaise", "Il est trop tard."]], "Médicament, fatigue, maladie : avis médical d’abord."]
  ]);

  addQ("pa20", [
    ["A part de 200 bar et B de 170 bar, avec 50 bar de réserve. Où B annonce-t-il le retour (moitié de l’air disponible) ?", "110 bar", [["125 bar", "125 bar est le demi-tour de A ; B n’a que 120 bar utilisables."], ["85 bar", "85 = 170 ÷ 2 : la réserve est oubliée."], ["60 bar", "60 bar est l’air à consommer avant le demi-tour, pas la pression à lire."]], "(170 − 50) ÷ 2 = 60 bar à consommer ; 170 − 60 = 110 bar."],
    ["Ton binôme consomme 30 L/min en surface. Bloc de 12 L à 200 bar, réserve 50 bar. Autonomie à 20 m ?", "20 min", [["30 min", "30 = 1 800 ÷ 60 : tu as pris 20 L/min, la tienne."], ["40 min", "40 min suppose une pression de 1,5 bar ; à 20 m, elle vaut 3 bar."], ["13 min", "13 min correspond à la pression de 30 m (4 bar)."]], "1 800 ÷ (30 × 3) = 20 min."],
    ["Cap aller 300° au compas. Quel cap pour revenir sur tes pas ?", "120°", [["60°", "60° n’est pas l’opposé de 300° ; il faut retirer 180°."], ["210°", "210° est un cap à 90° du retour."], ["300°", "Le même cap t’éloigne encore."]], "300 − 180 = 120°."],
    ["Après une perte de binôme, tu es en surface et tu ne le vois pas. Que fais-tu ?", "Tu te signales au bateau et attends en surface", [["Tu redescends le chercher à la même profondeur", "On ne redescend pas : on se retrouve en surface."], ["Tu pars à la nage sans te signaler", "Reste visible pour le bateau."], ["Tu enlèves ton masque pour mieux le voir au loin", "Aucun intérêt : c’est le signal qui compte."]], "Principe courant : recherche brève, remontée normale, retrouvailles en surface."],
    ["À 20 m, ton binôme veut descendre à 24 m pour voir une épave. Que fais-tu ?", "Tu refuses : la limite du DP prime, tu le lui signifies", [["Tu le suis, 4 m de plus ne change rien", "Les paramètres du DP ne se négocient pas."], ["Tu le suis si l’ordinateur ne demande pas de palier", "L’ordinateur ne remplace pas la consigne."], ["Tu le laisses descendre seul", "La palanquée reste ensemble."]], "Limite du DP, limite PA20."],
    ["Deux plongeurs de 20 L/min se partagent un bloc de 12 L à une pression moyenne de 2,5 bar. Consommation en bar par minute ?", "≈ 8,3 bar/min", [["≈ 4,2 bar/min", "4,2 correspond à un seul plongeur."], ["≈ 6,7 bar/min", "6,7 correspond à une pression moyenne de 2 bar."], ["≈ 100 bar/min", "100 est la consommation en litres, à diviser par 12 L."]], "2 × 20 × 2,5 = 100 L/min ; 100 ÷ 12 ≈ 8,3 bar/min."],
    ["Un équipier claque des dents mais il lui reste 100 bar. Que décide la palanquée ?", "Terminer la plongée : l’inconfort d’un seul suffit", [["Continuer jusqu’à la mi-pression", "La plongée s’arrête sur le premier critère atteint, pas seulement l’air."], ["Continuer, il se réchauffera en palmant", "L’effort ne remplace pas la chaleur."], ["Le laisser remonter seul", "On ne sépare jamais la palanquée."]], "Froid, fatigue, stress : on remonte tous."],
    ["Tu lances ton parachute de palier. Quel geste est correct ?", "Être stabilisé, dévidoir libre, sans t’y attacher", [["T’attacher à la ligne pour tenir ton palier", "Tu risques d’être entraîné."], ["Le gonfler en remontant sans te stabiliser", "Tu risques de t’emballer."], ["Le lancer à la fin du palier", "Il signale ta présence pendant le palier."]], "Stabilisé, dévidoir libre, sans s’attacher."]
  ]);

  addQ("environnement", [
    ["Tu passes une thermocline à 15 m : l’eau est 8 °C plus froide. Quelle adaptation est la plus utile ?", "Surveiller ton air : le froid fait consommer davantage", [["Gonfler le gilet : l’eau froide est plus dense", "Le froid ne change presque pas la densité ; ton lestage reste valable."], ["Retirer ta cagoule pour mieux entendre", "Tu perdrais encore plus de chaleur par la tête, sans rien entendre de mieux."], ["Descendre plus vite pour traverser la couche", "Plus vite n’y change rien et accroît le risque de barotraumatisme."]], "Froid = consommation et essoufflement en hausse, et plus de risque d’ADD : tu contrôles ton air et ton binôme."],
    ["Houle de sud-ouest, vent de force 4. Deux sites : l’un exposé au sud-ouest, l’autre abrité. Le DP choisit…", "Le site abrité de la houle", [["Le site exposé : sous l’eau, la houle ne gêne pas", "Ressac et visibilité sont aussi touchés."], ["Le site exposé : plus de vie", "La vie ne prime pas sur la sécurité."], ["Aucun : la houle ne compte pas", "Elle compte beaucoup."]], "Le DP lit vent, houle et orientation du site."],
    ["Marnage de 9 m. Après 2 heures de marée montante, la mer est montée de…", "2,25 m", [["3 m", "3 m serait 1/3 : la marée n’est pas régulière."], ["1,5 m", "1,5 m = 2/12, seulement la 2e heure."], ["4,5 m", "4,5 m est la moitié, atteinte après 3 h."]], "(1 + 2) ÷ 12 × 9 = 2,25 m."],
    ["Pourquoi plonger à l’étale sur un site à courant ?", "Le courant est minimal autour de la pleine ou basse mer", [["L’eau est plus claire à pleine mer seulement", "La visibilité n’est pas la raison."], ["La pression est plus faible", "La pression ne dépend pas de la marée."], ["Les poissons ne bougent pas", "Ce n’est pas un critère."]], "Courants forts aux 3e et 4e heures, faibles à l’étale."],
    ["Un coefficient de marée de 105 annonce…", "Un grand marnage et des courants plus forts", [["Une mer plus calme et un marnage faible", "Ce sont les petits coefficients."], ["Une eau plus chaude", "Cela n’a rien à voir avec la température de l’eau."], ["Une marée qui ne change pas", "Le coefficient mesure l’ampleur."]], "Coefficient de 20 à 120 : plus il est fort, plus le marnage est grand."],
    ["Après un contact avec une méduse, tu rinces avec…", "De l’eau de mer, sans frotter", [["De l’eau douce, en frottant", "L’eau douce et le frottement font décharger les cellules urticantes."], ["De l’alcool à 90°", "L’alcool aggrave l’irritation."], ["Du sable que tu frottes", "Le sable frotté libère davantage de venin."]], "Eau de mer, retrait des filaments sans les frotter, avis médical (à valider avec ton moniteur)."],
    ["Sur le plan botanique, la posidonie est…", "Une plante à fleurs protégée", [["Une algue brune des fonds sableux", "C’est une plante à fleurs."], ["Une éponge fixée sur les rochers", "Les éponges sont des animaux."], ["Un corail rouge de Méditerranée", "Les coraux sont des animaux."]], "Elle abrite les alevins et stabilise les fonds."],
    ["Pourquoi une eau à 20 °C te refroidit-elle bien plus qu’un air à 20 °C ?", "L’eau évacue la chaleur bien plus vite que l’air", [["L’eau de mer est plus froide que sa température affichée", "La température affichée est la vraie."], ["La pression sur la peau chasse la chaleur", "La pression n’y change rien."], ["La combinaison est inefficace sous l’eau", "Elle est efficace, mais ne supprime pas la perte."]], "Environ vingt fois plus vite : on se refroidit même dans une eau « bonne »."]
  ]);

  addQ("n2-ordi", [
    ["Ton ordinateur impose un palier à 6 m ; par erreur tu es remonté à 4 m. Que fais-tu ?", "Tu redescends à 6 m et tu poursuis le palier", [["Tu restes à 4 m, plus près de la surface c’est mieux", "Le palier se fait à la profondeur indiquée, jamais au-dessus."], ["Tu files en surface pour gagner du temps", "Tu omets un palier : risque d’ADD."], ["Tu coupes l’alarme", "L’alarme te protège."]], "Respecte plafond et durée."],
    ["Au lac d’altitude, tu oublies le mode altitude. Conséquence ?", "Il sous-estime la décompression à faire", [["Il surestime : tu seras plus prudent", "La pression de surface plus faible exige plus de prudence, pas moins."], ["Il refuse de démarrer", "Il démarre et calcule faux."], ["La profondeur affichée est décalée de 3 m", "Le décalage vient de la décompression, pas d’un décalage de profondeur."]], "Règle l’altitude avant la plongée."],
    ["Au briefing, ton ordinateur affiche « batterie faible ». Que fais-tu ?", "Tu le recharges, sinon moyen de secours", [["Tu plonges : il en reste assez pour une plongée", "Une panne en plongée est un risque."], ["Tu l’éteins pour économiser la batterie", "Éteint, il perd la mémoire de ton azote."], ["Tu le prêtes à ton binôme qui a oublié le sien", "L’ordinateur est personnel."]], "Batterie, heure et réglages se vérifient avant."],
    ["Pourquoi commence-t-on par la partie profonde, puis remonte-t-on par étapes ?", "Un profil descendant limite l’azote absorbé", [["Pour économiser l’air du bloc au fond", "On consomme plus profond."], ["Pour que l’ordinateur oublie le début", "Il enregistre tout."], ["Pour voir mieux au début", "La visibilité n’est pas la raison."]], "Éviter les profils inversés et les yo-yo."],
    ["Que signifie « plafond 3 m » sur ton écran ?", "Tu ne remontes pas au-dessus de 3 m", [["Tu peux remonter à 3 m dès que tu veux", "Le plafond est une limite haute."], ["La profondeur maximale autorisée est 3 m", "C’est le contraire."], ["La vitesse de remontée est de 3 m/min", "Ce n’est pas une vitesse."]], "Plafond = profondeur au-dessus de laquelle on ne remonte pas."],
    ["Pourquoi les ordinateurs imposent-ils souvent une remontée plus lente que 17 m/min ?", "Leur modèle est plus prudent", [["Leur capteur est moins précis", "Le capteur n’est pas en cause."], ["La table MN90 l’exige", "La MN90 donne 15 à 17 m/min."], ["Pour économiser la batterie", "Aucun lien avec le calcul de la remontée."]], "Suis la vitesse de ton ordinateur."],
    ["Troisième jour de plongées profondes. Tu…", "augmentes la prudence : facteur, ou plongées moins profondes et repos", [["Gardes les mêmes paramètres : l’ordinateur corrige tout", "Le modèle ne voit ni la fatigue ni la répétition."], ["Plonges plus profond : tu es acclimaté", "Il n’y a pas d’acclimatation à l’azote."], ["Désactives l’alarme", "L’alarme te protège."]], "Plongées répétées : la prudence augmente."],
    ["Tu plonges en lac avec un ordinateur réglé sur eau de mer. Ta profondeur réelle est…", "Un peu supérieure à l’affichage (≈ 3 %)", [["Inférieure à celle qu’affiche l’appareil", "L’eau douce est moins dense : pour une même pression, tu es plus profond."], ["Rigoureusement égale à l’affichage", "Il y a un petit écart."], ["Supérieure de 20 % à l’affichage", "L’écart est de l’ordre de 3 %."]], "Il mesure la pression ; règle eau douce/eau de mer."],
    ["En mode « gauge » (profondimètre), ton ordinateur…", "Ne calcule plus la décompression : simple profondimètre", [["Calcule avec un modèle de décompression plus prudent", "Aucun calcul de ce type n’est fait en mode gauge."], ["Ajoute automatiquement 3 min de palier à chaque plongée", "Rien n’est ajouté."], ["Ne mémorise que ta consommation d’air et ta durée", "Il ne gère pas l’air."]], "Mode gauge : tu gères la décompression avec des tables."]
  ]);
  /* ---------- Schémas ---------- */
  const D = C.dgb;
  C.addDiagrams({
    /* Pression absolue en mer : barres, et part de la hausse à chaque palier de 10 m. */
    "b-pression-rapport": () => {
      const P = [1, 2, 3, 4, 5], lab = ["", "+100 % : ×2", "+50 % : ×1,5", "+33 % : ×1,33", "+25 % : ×1,25"];
      const rows = P.map((p, i) => { const y = 12 + i * 38;
        return `<g class="an-step" style="--i:${i}"><text x="6" y="${y + 20}" class="d-strong">${i * 10} m</text>
        <rect x="56" y="${y}" width="${p * 64}" height="28" rx="8" class="${i === 1 ? "d-gold" : "d-pri"}"/>
        <text x="${p * 64 + 64}" y="${y + 19}" class="d-strong">${p} bar</text>
        ${lab[i] ? `<text x="64" y="${y + 19}" class="t-on">${lab[i]}</text>` : ""}</g>`; }).join("");
      return `<figure class="diagram anim"><svg viewBox="0 0 440 210" style="min-width:0" role="img" aria-label="Pression absolue de 0 à 40 m et hausse relative à chaque palier de 10 m">${rows}</svg><figcaption>Chaque tranche de 10 m ajoute 1 bar, mais de moins en moins en proportion : c’est entre 0 et 10 m que la pression double, donc que les volumes d’air varient le plus.</figcaption></figure>`;
    },
    /* Un litre d'air de surface descend : son volume fond (Mariotte). */
    "b-mariotte-bulle": () => {
      const pts = [[0, 1, "1 L"], [10, 2, "0,5 L"], [20, 3, "0,33 L"], [30, 4, "0,25 L"], [40, 5, "0,2 L"]];
      const body = pts.map(([d, p, v], i) => { const cx = 48 + i * 86, r = (12 + 22 / Math.sqrt(p)).toFixed(1);
        return `<g class="an-step" style="--i:${i}"><circle cx="${cx}" cy="58" r="${r}" class="${i === 0 ? "d-pri" : "d-acc"}" fill-opacity=".85"/>
        <text x="${cx}" y="62" class="t-on" text-anchor="middle">${v}</text>
        <text x="${cx}" y="112" class="d-strong" text-anchor="middle">${d} m</text><text x="${cx}" y="128" class="d-text" text-anchor="middle">${p} bar</text></g>`; }).join("");
      return `<figure class="diagram anim"><svg viewBox="0 0 440 140" style="min-width:0" role="img" aria-label="Volume d’un litre d’air de surface selon la profondeur">${body}</svg><figcaption>Un litre d’air pris en surface : 0,5 L à 10 m, 0,33 L à 20 m, 0,25 L à 30 m. Dans l’autre sens, tout litre d’air du gilet double entre 10 m et la surface.</figcaption></figure>`;
    },
    "b-archi-instable": () => D.flow([
      ["Tu descends de quelques mètres", "Sans corriger, la pression augmente."],
      ["L’air se comprime", "Gilet, combinaison et poumons perdent du volume (Mariotte)."],
      ["La poussée diminue", "Moins de volume déplacé, donc moins de poussée (Archimède)."],
      ["Tu deviens plus lourd", "Tu descends plus vite : la boucle s’emballe. À la remontée, c’est le même mécanisme en sens inverse."],
      ["Ta parade : les petites touches", "On corrige tôt, d’un peu d’air ou d’un peu de purge, avant que ça parte."]
    ], "L’équilibre sous l’eau est instable : sans correction, l’écart s’amplifie."),
    "b-deco-successive": () => D.flow([
      ["Lettre de sortie de la 1re plongée", "Prise sur la table, d’après la profondeur et la durée."],
      ["Intervalle en surface", "De 15 min à 12 h : plongée successive. Moins de 15 min : consécutive. Plus de 12 h : plongée simple."],
      ["Azote résiduel", "Lettre + intervalle : ce qu’il reste d’azote dans ton corps."],
      ["Majoration", "Azote résiduel + profondeur de la 2e plongée : des minutes à ajouter."],
      ["Durée fictive, puis paliers", "Durée réelle + majoration, lue à la profondeur de la 2e plongée."]
    ], "Plongée successive avec la table : toujours dans cet ordre. Aucune valeur n’est donnée ici : utilise la table officielle."),
    "b-pa20-demitour": () => D.flow([
      ["Chacun annonce son air de départ", "Exemple : A 200 bar, B 170 bar. Réserve de 50 bar pour tous."],
      ["On calcule sur le plus bas", "B : 170 − 50 = 120 bar utilisables ; la moitié, 60 bar, se consomme avant le demi-tour."],
      ["Pression de demi-tour", "170 − 60 = 110 bar. C’est B qui l’annonce : tout le monde fait demi-tour à ce moment-là."],
      ["On rentre avec la réserve intacte", "Le retour, les paliers et l’imprévu se font sur l’air restant."]
    ], "Demi-tour d’une palanquée autonome : c’est le plongeur qui a le moins d’air qui fixe la pression.")
  });

  /* ---------- Cours : compléments (C.enrich : le texte survit à la traduction) ---------- */
  const chk = t => `<div class="callout check"><span class="eyebrow">À faire valider avec ton moniteur</span>${t}</div>`;
  const ex = (t, b) => `<div class="callout ex"><span class="eyebrow">${t}</span>${b}</div>`;
  const trap = b => `<div class="callout trap"><span class="eyebrow">Piège d’examen</span>${b}</div>`;

  C.enrich("pression", {
    approfondir: `<h3>Lire le rapport de pression d’un coup d’œil</h3>
      <figure data-diagram="b-pression-rapport"></figure>
      <h3>Dans les deux sens : de la profondeur à la pression, et inversement</h3>
      <p>Retire toujours l’atmosphère avant de convertir en mètres : <b>profondeur (m) = (P abs − 1) × 10</b> en mer.</p>
      ${ex("Exemple chiffré · à l’envers", "Le capteur de ton ordinateur mesure 4,5 bar au total. P hydro = 4,5 − 1 = 3,5 bar, soit <b>35 m</b>. Et 5,7 bar au total correspondent à 4,7 bar d’eau, donc 47 m.")}
      <h3>Ce que respire vraiment ton détendeur</h3>
      <p>Le 2e étage délivre l’air à la <b>pression ambiante</b> : à 20 m en mer, tu inspires de l’air à <b>3 bar absolus</b>, quelle que soit la pression (haute ou moyenne) en amont. C’est pour cela que ton corps reçoit trois fois plus de molécules à chaque inspiration.</p>
      ${trap("Pour doubler la pression subie à 10 m (2 bar), il faut atteindre 4 bar, soit 30 m. Le double de la profondeur n’est pas le double de la pression.")}`,
    memo: [["Aller-retour", "Profondeur → pression : P abs = 1 + prof/10. Pression → profondeur : (P abs − 1) × 10."]]
  });

  C.enrich("mariotte", {
    approfondir: `<h3>Un litre d’air qui descend</h3>
      <figure data-diagram="b-mariotte-bulle"></figure>
      <h3>Trois chiffres à savoir refaire de tête</h3>
      <ul><li>Un masque de 200 mL d’air en surface n’en contient plus que <b>50 mL à 30 m</b> (÷ 4) : c’est le placage de masque, d’où le souffle par le nez.</li>
      <li>Tu inspires 6 L à 10 m et tu remontes en bloquant : <b>12 L</b> en surface, bien plus que tes poumons ne peuvent contenir. C’est la surpression pulmonaire, et elle se produit même sur quelques mètres.</li>
      <li>Deux plongeurs de 20 L/min qui se partagent un bloc à 20 m consomment 2 × 20 × 3 = <b>120 L/min</b>.</li></ul>
      ${ex("Exemple chiffré · le palier", "Palier de 5 min à 3 m (pression absolue 1,3 bar), consommation de surface 20 L/min : 20 × 1,3 = 26 L/min, soit <b>130 L</b> pour le palier. Faible, mais pas nul : la réserve est là pour ça.")}
      ${ex("Exemple chiffré · pression restante", "Bloc de 15 L gonflé à 180 bar, 2 250 L consommés : 2 250 ÷ 15 = 150 bar consommés, il reste <b>30 bar</b>. Ne confonds pas pression consommée et pression restante.")}`,
    memo: [["Consommation", "À effort égal, conso au fond = conso de surface × pression absolue. Le partage d’air double encore le débit."]]
  });

  C.enrich("archimede", {
    approfondir: `<h3>L’équilibre est instable</h3>
      <figure data-diagram="b-archi-instable"></figure>
      <p>C’est pourquoi on gonfle et on purge le gilet <b>par petites touches</b>, et pourquoi la combinaison ou le gilet de quelques litres suffisent à te faire monter ou descendre.</p>
      <h3>Ce qui change la poussée, et ce qui ne la change pas</h3>
      <ul><li>Un <b>solide rigide</b> (un bloc plein, une ancre) déplace le même volume à toute profondeur : sa poussée ne change pas.</li>
      <li>Seuls les <b>gaz</b> (poumons, gilet, néoprène) changent de volume avec la pression, donc de poussée.</li>
      <li>3 L d’air ajoutés au gilet déplacent 3 L d’eau de mer : <b>≈ 3 kg</b> de poussée en plus, même si l’air ne pèse presque rien.</li></ul>
      ${ex("Exemple chiffré · eau douce", "Plongeur de 80 kg pour 82 L. En lac : 82 − 80 = <b>2 kg</b> de lest. En mer : 82 × 1,03 = 84,5, donc ≈ 4,5 kg.")}
      <h3>Tester son lestage</h3>
      <p>En surface, bloc proche de la réserve (≈ 50 bar), gilet vide, poumons à mi-volume : tu dois flotter les <b>yeux au niveau de l’eau</b>. Si tu coules, tu es sur-lesté ; si tu émerges jusqu’aux épaules, tu es sous-lesté et tu auras du mal à tenir ton palier.</p>`,
    memo: [["Instabilité", "Plus profond : l’air se comprime, la poussée baisse, tu t’alourdis, donc tu descends plus. Petites touches !"]]
  });

  C.enrich("dalton", {
    approfondir: `<h3>Les pressions partielles de l’air, de 0 à 60 m</h3>
      <div class="tbl"><table><thead><tr><th>Profondeur</th><th>P abs</th><th>Pp O₂ (21 %)</th><th>Pp N₂ (79 %)</th></tr></thead><tbody>
      <tr><td>0 m</td><td>1 bar</td><td>0,21 bar</td><td>0,79 bar</td></tr>
      <tr><td>20 m</td><td>3 bar</td><td>0,63 bar</td><td>2,4 bar</td></tr>
      <tr><td>30 m</td><td>4 bar</td><td>0,84 bar</td><td>3,2 bar</td></tr>
      <tr><td>40 m</td><td>5 bar</td><td>1,05 bar</td><td>3,95 bar</td></tr>
      <tr><td>60 m</td><td>7 bar</td><td>1,47 bar</td><td>5,5 bar</td></tr></tbody></table></div>
      <p>À 60 m la Pp O₂ reste sous 1,6 bar : ce n’est pas l’oxygène qui te limite, c’est la narcose. L’hyperoxie à l’air n’apparaît que vers 66 m.</p>
      ${ex("Exemple chiffré · air appauvri", "Un air à 10 % d’O₂ donne, en surface, Pp O₂ = 1 × 0,10 = <b>0,1 bar</b> : sous le seuil d’hypoxie (≈ 0,17 bar). La loi de Dalton marche dans les deux sens : un air riche est toxique en profondeur, un air pauvre l’est même en surface.")}
      ${ex("Exemple chiffré · tissu de période 10 min", "Après 1, 2, 3, 4 périodes (10, 20, 30, 40 min) : 50 %, 75 %, <b>87,5 %</b>, 93,75 % de chargement. Un tissu saturé n’absorbe plus rien : rester plus longtemps n’ajoute pas d’azote, mais rendra la désaturation plus longue.")}
      ${trap("Le pourcentage d’un gaz dans l’air ne change jamais avec la profondeur (21 % / 79 %). Ce qui est multiplié, c’est la pression partielle.")}`,
    memo: [["Deux toxicités de l’O₂", "Paul Bert : Pp élevée, court terme, nerveux. Lorrain Smith : durée, poumons."]]
  });

  C.enrich("physio", {
    approfondir: `<h3>Respirer efficacement</h3>
      <p>À chaque inspiration, une partie de l’air reste dans les voies aériennes (trachée, bronches) : c’est l’<b>espace mort</b>, qui n’échange rien avec le sang. Respirer par petites inspirations rapides renouvelle surtout cet air-là, pas celui des alvéoles. Mieux vaut respirer <b>ample et lent</b>, avec une expiration complète.</p>
      <h3>Pourquoi l’on a envie d’uriner en plongée</h3>
      <p>L’immersion repousse du sang vers le thorax : le corps élimine de l’eau (<b>diurèse d’immersion</b>). Résultat : une déshydratation possible, un des facteurs de l’ADD. On boit de l’eau avant et après la plongée.</p>
      <h3>Le filtre pulmonaire</h3>
      <p>Les petites bulles formées après la plongée circulent dans les veines et sont normalement <b>arrêtées dans les capillaires des poumons</b>, puis évacuées à l’expiration. Un foramen ovale perméable permet à certaines de contourner ce filtre.</p>
      <h3>Après une expiration maximale</h3>
      <p>Il reste toujours environ 1 à 1,5 L d’air : le volume résiduel. Le tympan, à la descente, est <b>repoussé vers l’oreille moyenne</b> tant qu’on n’a pas fait passer d’air par la trompe d’Eustache.</p>
      ${trap("Valsalva fort à la remontée : jamais. Si un vertige apparaît à la remontée, on s’arrête, on se stabilise et on redescend un peu si besoin.")}`,
    memo: [["Espace mort", "Respirer ample et lent : l’air frais doit atteindre les alvéoles."]]
  });

  C.enrich("accidents", {
    approfondir: `<h3>L’œdème pulmonaire d’immersion</h3>
      <p>Eau froide, effort, parfois chez un plongeur d’âge mûr ou hypertendu : essoufflement inhabituel, toux, <b>crachats mousseux ou rosés</b>, oppression. Du liquide passe dans les alvéoles. On met le plongeur hors de l’eau, assis, sous <b>oxygène</b>, et on alerte. C’est un accident de l’immersion (froid, effort), pas de la décompression, même si la conduite à tenir est la même au début.</p>
      <h3>Ce qui aide ou aggrave après la plongée</h3>
      <ul><li><b>Aide</b> : se reposer, boire de l’eau, rester au calme, surveiller son état.</li>
      <li><b>Aggrave</b> : effort intense, apnée profonde, avion ou montagne trop tôt, alcool (déshydratation).</li></ul>
      <h3>Pourquoi l’oxygène pur</h3>
      <p>Il remplace l’azote de l’air par de l’oxygène : le gradient d’élimination de l’azote augmente et les tissus sont mieux oxygénés. Il ne dissout pas les bulles d’un coup et ne remplace pas le caisson, d’où l’alerte immédiate.</p>
      <h3>Douleur dentaire, sinus, sang au nez</h3>
      <p>Une dent qui fait mal à la remontée trahit souvent une bulle d’air sous un plombage ou une carie. Un front douloureux avec du sang au nez évoque les <b>sinus</b>. Une narcose, elle, est un accident toxique (Dalton), l’ADD un accident biophysique (Henry) et les barotraumatismes des accidents mécaniques (Mariotte).</p>
      <h3>Un plongeur qui grelotte</h3>
      <p>On le sort du vent, on le sèche, on le couvre, on lui donne une boisson chaude et sucrée, sans alcool. On évite la friction énergique et la douche brûlante.</p>
      ${chk("Le protocole de ton club (oxygène, boisson, surveillance) et l’aspirine éventuelle.")}`,
    memo: [["Trois familles", "Mécanique (Mariotte), toxique (Dalton), biophysique (Henry)."]]
  });

  C.enrich("deco", {
    approfondir: `<h3>Plongée successive, étape par étape</h3>
      <figure data-diagram="b-deco-successive"></figure>
      <h3>Lire la durée et la profondeur sans se tromper</h3>
      <ul><li><b>Durée de plongée</b> : de la surface au départ du fond, sans les paliers. Exemple : départ de la surface à 10 h 00, départ du fond à 10 h 32 : <b>32 min</b>.</li>
      <li><b>Profondeur exacte</b> : si tu es à 20 m exactement, tu lis la ligne 20 m ; on ne monte à la ligne suivante que si la profondeur est dépassée. Jamais d’interpolation.</li>
      <li><b>Plus l’intervalle en surface est long</b>, plus l’azote résiduel et la majoration diminuent. Au-delà de 12 h, c’est une plongée simple.</li></ul>
      ${ex("Exemple fictif · DTR", "Fond → 6 m : 2 min ; palier 6 m : 2 min ; 6 → 3 m : 0,5 min ; palier 3 m : 5 min ; 3 m → surface : 0,5 min. DTR = 2 + 2 + 0,5 + 5 + 0,5 = <b>10 min</b>. Valeurs inventées pour la méthode : utilise ta table officielle.")}
      <h3>Pourquoi 6 m/min près de la surface</h3>
      <p>Entre 10 m et la surface la pression est divisée par 2 : c’est le plus fort changement relatif, donc la remontée la plus douce.</p>
      <h3>Palier de sécurité</h3>
      <p>Même sans palier imposé, on s’arrête quelques minutes vers 3 à 5 m. C’est une marge, pas une obligation de table.</p>
      ${chk("La procédure de remontée rapide quand tu es en surface depuis plus de 3 minutes (pas de réimmersion, prévenir le DP, surveillance, pas de nouvelle plongée) : à confirmer sur la table et les consignes de ton club.")}`,
    memo: [["Durée de plongée", "Surface → départ du fond. Les paliers ne comptent pas."]]
  });

  C.enrich("materiel", {
    approfondir: `<h3>Marquages et contrôles du bloc</h3>
      <p>La <b>pression d’épreuve</b> gravée sur l’ogive est supérieure à la pression de service : c’est la pression du test, pas celle du remplissage. Un bloc dont la date de requalification ou de TIV est dépassée ne se gonfle pas et ne s’utilise pas tant qu’il n’est pas contrôlé.</p>
      <h3>Petites pannes, bons réflexes</h3>
      <ul><li><b>Gilet qui gonfle sans arrêt</b> : on débranche le flexible de l’inflateur et on purge ; on ne bloque pas sa respiration.</li>
      <li><b>Purger le gilet à la remontée</b> : tête vers le haut, inflateur levé, car l’air monte vers le point le plus haut.</li>
      <li><b>Rinçage</b> : on n’appuie pas sur le bouton du 2e étage tant que le détendeur n’est pas sous pression, sinon l’eau entre dans le circuit.</li>
      <li><b>Eau très froide</b> : on évite de faire respirer longuement le détendeur hors de l’eau, car la détente d’un air sec refroidit déjà le mécanisme.</li></ul>
      <h3>L’octopus et le lest</h3>
      <p>L’octopus se place dans le triangle <b>menton-poitrine</b>, visible. Le lest se largue <b>d’une main</b>, sans qu’une autre sangle gêne. La combinaison humide isole grâce aux bulles de gaz du néoprène et à la fine couche d’eau qu’elle retient, mais le néoprène s’écrase en profondeur.</p>
      ${chk("Fréquences de TIV et de requalification, matériel d’autonomie exigé par ton club.")}`,
    memo: [["Octopus", "Dans le triangle menton-poitrine. Lest largable d’une main."]]
  });

  C.enrich("regles", {
    approfondir: `<h3>Qui décide, qui peut arrêter</h3>
      <ul><li>Le <b>DP</b> a le dernier mot : s’il annule la sortie ou change tes paramètres, tu t’y tiens, même si tu te sens prêt.</li>
      <li>Tout membre d’une palanquée autonome peut interrompre la plongée à tout moment ; toute la palanquée remonte.</li>
      <li>Le N2 plonge en <b>palanquée</b>, jamais seul : en autonomie PA20, la limite est 20 m ; plus profond, il faut un guide.</li></ul>
      <h3>La fiche de sécurité, à quoi ça sert</h3>
      <p>Elle note les palanquées, leurs paramètres et les <b>heures d’immersion et de sortie</b> pour savoir qui est à l’eau et déclencher les secours en cas de retard.</p>
      <h3>Papiers, assurance, santé</h3>
      <ul><li>La licence apporte une assurance de <b>responsabilité civile</b> (les dommages causés aux autres) ; une assurance individuelle accident complémentaire est conseillée pour tes propres blessures.</li>
      <li>Le brevet de N2 est acquis ; la licence et le certificat médical se renouvellent.</li>
      <li>Nouveau médicament, maladie, fatigue : on demande l’avis d’un médecin avant de plonger.</li>
      <li>Si une consigne de ton club est plus stricte que le minimum réglementaire, on applique la plus stricte.</li></ul>
      ${chk("Profondeurs d’autonomie et d’encadré, durée de validité du certificat médical, matériel exigé : texte en vigueur cette saison.")}`,
    memo: [["Règle d’or", "On applique la règle la plus stricte entre le texte, la FFESSM et le club."]]
  });

  C.enrich("pa20", {
    approfondir: `<h3>Calculer le demi-tour à plusieurs</h3>
      <figure data-diagram="b-pa20-demitour"></figure>
      <h3>S’orienter : le cap retour</h3>
      <p>Le cap du retour est le cap de l’aller <b>± 180°</b>. Aller au 300°, retour au 300 − 180 = <b>120°</b>. Aller au 90°, retour au 270°.</p>
      <h3>Consommer à deux</h3>
      ${ex("Exemple chiffré · l’air à deux", "Bloc de 12 L, deux plongeurs de 20 L/min à une pression moyenne de 2,5 bar : 2 × 20 × 2,5 = 100 L/min, soit 100 ÷ 12 ≈ <b>8,3 bar par minute</b>. Un plongeur seul n’en consommerait que ≈ 4,2.")}
      ${ex("Exemple chiffré · consommation d’un binôme", "Ton binôme respire 30 L/min en surface : à 20 m il consomme 30 × 3 = 90 L/min. Avec 1 800 L utilisables, il tient 1 800 ÷ 90 = <b>20 min</b>.")}
      <h3>Quelques décisions de palanquée</h3>
      <ul><li><b>Perdu ton binôme, en surface sans le voir</b> : tu gonfles le gilet, tu te signales au bateau, tu attends en surface, tu ne redescends pas.</li>
      <li><b>Un équipier a froid</b>, même avec beaucoup d’air : la plongée s’arrête, le premier critère atteint décide.</li>
      <li><b>Un binôme veut dépasser la limite du DP</b> : tu refuses, la limite du DP prime.</li>
      <li><b>Parachute de palier</b> : on est stabilisé, dévidoir libre, sans s’y attacher.</li></ul>`,
    memo: [["Demi-tour", "On calcule sur le plongeur qui a le moins d’air : (départ − réserve) ÷ 2."]]
  });

  C.enrich("environnement", {
    approfondir: `<h3>Thermocline, marée, houle : décider avec la météo</h3>
      <ul><li><b>Thermocline</b> : en la traversant, la température chute brusquement. Le froid fait consommer plus d’air et favorise l’essoufflement : tu surveilles ton manomètre et ton binôme.</li>
      <li><b>Étale</b> : sur un site à courant, on plonge à l’étale (pleine ou basse mer), quand le courant est minimal.</li>
      <li><b>Coefficient</b> : un coefficient élevé (par exemple 105) annonce un grand marnage et des courants plus forts.</li>
      <li><b>Houle et orientation</b> : à vent et houle égaux, on choisit le site abrité plutôt que le site exposé.</li></ul>
      ${ex("Exemple chiffré · douzièmes", "Marnage de 9 m. Après 2 h de marée montante : (1 + 2) ÷ 12 × 9 = <b>2,25 m</b>. La mer ne monte pas de 1/3 en 2 h : la 3e heure est la plus rapide.")}
      <h3>Pourquoi l’eau refroidit plus que l’air</h3>
      <p>L’eau évacue la chaleur du corps bien plus vite que l’air à la même température : on se refroidit même dans une eau « bonne ».</p>
      <h3>Piqûres de méduse</h3>
      <p>On rince à l’eau de mer sans frotter, on retire les filaments sans les frotter, on ne se sert pas d’eau douce, et on demande un avis médical si la douleur ou la réaction persiste.</p>
      ${chk("Le geste de premiers secours après une piqûre de méduse, adapté à la faune de ta région.")}`,
    memo: [["Étale", "Courant minimal autour de la pleine et de la basse mer : le bon moment pour plonger sur un site à courant."]]
  });

  C.enrich("n2-ordi", {
    approfondir: `<h3>Les mots de l’écran qui piègent</h3>
      <ul><li><b>Plafond</b> (ceiling) : la profondeur au-dessus de laquelle tu ne dois pas remonter tant que le palier n’est pas fini. À 4 m avec un plafond à 6 m, tu redescends à 6 m.</li>
      <li><b>Mode gauge</b> : l’ordinateur ne calcule plus la décompression, c’est un profondimètre-chronomètre. Tu gères alors avec des tables.</li>
      <li><b>Eau douce ou eau de mer</b> : il mesure une pression. En lac avec un réglage « eau de mer », il affiche une profondeur un peu plus faible que la réelle (≈ 3 %).</li>
      <li><b>Altitude</b> : si tu oublies le mode altitude, il sous-estime la décompression à faire.</li></ul>
      <h3>Avant et pendant plusieurs jours</h3>
      <ul><li>Batterie faible au briefing : tu recharges ou tu changes, sinon moyen de secours et DP prévenu ; éteint, il perd la mémoire de ton azote.</li>
      <li>Plusieurs jours de plongées profondes : on augmente la prudence (facteur de prudence, profondeur moindre, jour de repos).</li>
      <li>Les ordinateurs demandent souvent une remontée plus lente que 17 m/min : leur modèle est plus prudent. On suit le sien.</li>
      <li>On fait la partie profonde en premier : un profil descendant limite l’azote absorbé.</li></ul>`,
    memo: [["Plafond", "Profondeur sous laquelle on reste tant que le palier n’est pas fini."]]
  });
})();
