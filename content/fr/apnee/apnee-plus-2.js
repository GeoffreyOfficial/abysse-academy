/* Abysse Academy 2.55.1 · APNÉE · nouveaux thèmes : A2 et RIFAA.
   Contenu rédigé à partir de sources publiques : À FAIRE VALIDER par un moniteur d'apnée / formateur secourisme. */
(function () {
  "use strict";
  const C = AA.content, V = C.apnee.valid, S = C.apnee.safe, G = C.apnee.schema;
  const ex = (t, h) => `<div class="callout ex"><span class="eyebrow">${t}</span>${h}</div>`;
  const SEC = `<div class="callout check"><span class="eyebrow">Ta formation d’abord</span>Gestes selon les recommandations publiques de secourisme. Ta formation RIFAA et ton moniteur priment : à faire valider.</div>`;

  /* ================= A2 ================= */
  C.module({
    id: "ap-dyn", world: "ap-a2", depth: "−10 m", icon: "wave",
    title: "L’apnée dynamique en piscine", sub: "Distance sous l’eau, avec ou sans palmes, sécurité",
    essentiel: V + `
<p>L’<b>apnée dynamique</b> (DYN) consiste à parcourir une <b>distance sous l’eau</b>, en piscine. Avec palmes (DYN), sans palmes (DNF) ou en brasse sous l’eau.</p>
<ul><li><b>Position</b> : corps allongé, tête dans l’axe, bras devant ou le long du corps.</li><li><b>Palmage</b> : ample, lent, régulier ; pas de départ en force.</li><li><b>Sécurité</b> : un binôme <b>marche le long du bord</b> ou nage au-dessus, et reste prêt à intervenir.</li><li><b>Arrivée</b> : on sort la tête, on fait le protocole de surface.</li></ul>
${S}`,
    approfondir: `
<h3>Pourquoi c’est risqué</h3>
<p>En dynamique, l’effort consomme de l’oxygène et la syncope peut survenir <b>loin du bord</b>, sous l’eau, sans que le binôme la voie tout de suite. D’où la règle : un surveillant <b>par apnéiste</b> et un parcours court au départ.</p>
${ex("Exemple", "Léo vise 25 m. Camille marche le long du bord, au niveau de sa tête. À 18 m, il ralentit puis s’arrête : Camille l’aide à remonter et vérifie son OK. La distance sera réduite la fois suivante.")}
<h3>Les repères</h3>
<p>Marquer les 5 m, les 10 m et les 25 m aide l’apnéiste à s’autoévaluer. On progresse en <b>mètres</b>, jamais en « forcer pour battre un chiffre ».</p>
<h3>Palmes ou sans palmes</h3>
<p>Les palmes sont plus économes. Sans palmes, l’effort est plus intense : on commence avec des distances plus courtes.</p>`,
    memo: [["DYN / DNF", "Dynamique avec ou sans palmes."], ["Un surveillant par apnéiste", "Il suit le long du bord."]],
    moniteur: ["Quelle distance me conseilles-tu pour débuter ?", "Comment organiser la surveillance le long du bassin ?"],
    quiz: [
      { q: "DNF désigne…", c: ["la dynamique sans palmes", "la statique au bord", "la descente en mer", "la table d’entraînement"], a: 0, e: "DNF : dynamic no fins, la distance sous l’eau sans palmes." },
      { q: "Qui surveille un apnéiste en dynamique ?", c: ["Un binôme qui suit le long du bord", "Personne si l’eau est claire", "Le nageur le plus rapide", "Le maître-nageur seul"], a: 0, e: "Un surveillant dédié reste à son niveau." },
      { q: "Pourquoi la dynamique est-elle plus risquée que la statique ?", c: ["L’effort consomme de l’oxygène et la syncope est moins visible", "Le bassin est trop profond", "Les palmes retiennent l’eau", "La combinaison pèse plus"], a: 0, e: "L’effort accélère le manque d’oxygène, loin du bord." },
      { q: "On progresse en dynamique…", c: ["par petits ajouts de distance", "en doublant la distance chaque fois", "en forçant pour battre un chiffre", "sans repos entre les essais"], a: 0, e: "Petites étapes, avec de la marge." },
      { q: "Un apnéiste ralentit et s’arrête à 18 m : le surveillant…", c: ["l’aide à remonter et contrôle son OK", "le laisse finir seul", "s’éloigne du bord", "lui donne un lest"], a: 0, e: "On intervient sans attendre.", lvl: 2 },
      { q: "Pourquoi marquer les distances au bord du bassin ?", c: ["Pour s’autoévaluer et progresser prudemment", "Pour compter les nageurs du bassin", "Pour faire plus de bruit", "Pour compter les nageurs"], a: 0, e: "Des repères permettent une progression mesurée.", lvl: 2 },
      { q: "Quel risque supplémentaire sans palmes ?", c: ["Un effort plus intense donc plus d’oxygène consommé", "Un lest trop léger", "Un masque qui se remplit", "Une flottabilité plus positive"], a: 0, e: "Sans palmes, on dépense plus d’énergie.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-dyn", "ap-dyn", "Un 25 mètres en bassin", "Deux apnéistes · piscine de 25 m · surveillance le long du bord", [
    [0, 1, "Départ", "Léo se prépare, respire calmement et part en palmage ample ; Camille longe le bord au niveau de sa tête."],
    [2, 1, "Premier tiers", "Il garde un rythme régulier, détendu, sans départ en force, et regarde le mur du fond."],
    [3, 1, "Ralentissement", "À 18 m, Léo ralentit puis s’arrête : Camille l’aide à remonter à la surface, vérifie son OK.", "warn"],
    [5, 0, "Retour au calme", "Léo respire calmement, dit « ça va ». Ils notent 18 m : la distance suivante sera plus courte.", "ok"]
  ], ["Dynamique : distance sous l’eau.", "Un surveillant par apnéiste.", "On progresse sans forcer."]);

  C.module({
    id: "ap-sta", world: "ap-a2", depth: "−10 m", icon: "timer",
    title: "L’apnée statique", sub: "Immobile, contractions, relaxation, récupération",
    essentiel: V + `
<p>L’<b>apnée statique</b> (STA) se fait <b>immobile</b>, le visage dans l’eau, le corps flottant. C’est l’exercice de base du souffle : on y apprend la détente et la gestion des contractions.</p>
<h3>Les phases</h3>
<ol><li><b>Détente</b> : respiration calme, relâchement du corps.</li><li><b>Immobilité</b> : on ne bouge pas, on économise l’oxygène.</li><li><b>Contractions</b> : le diaphragme se contracte (CO₂) : on reste relâché.</li><li><b>Fin</b> : on sort le visage, on fait le protocole de surface.</li></ol>
${S}`,
    approfondir: `
${G("ap-alarmes")}
<h3>Apprivoiser les contractions</h3>
<p>Elles sont désagréables mais pas dangereuses en elles-mêmes. On les accueille avec le souffle : détendre mâchoire, épaules, ventre. Si la gêne devient forte, on termine l’apnée calmement sans attendre.</p>
${ex("Exemple", "Camille fait 1 min 30 de statique. À 1 min, les premières contractions apparaissent ; elle relâche la mâchoire, garde les yeux fermés, et termine sereine à 1 min 30 plutôt que de forcer jusqu’à 2 minutes.")}
<h3>Le repos</h3>
<p>Entre deux apnées, on respire calmement et on laisse au moins <b>le même temps</b> que la précédente (souvent le double). On note temps et sensations.</p>`,
    memo: [["Contractions", "Signal du CO₂ : on reste relâché."], ["Repos", "Au moins la durée de l’apnée précédente."]],
    moniteur: ["Comment gérer mes premières contractions ?", "Quelle durée de repos conseilles-tu ?"],
    quiz: [
      { q: "Que signifie STA ?", c: ["Apnée statique, immobile", "Distance sous l’eau", "Descente le long d’une ligne", "Respiration d’avant apnée"], a: 0, e: "STA : static apnea, l’apnée immobile." },
      { q: "Les contractions du diaphragme viennent…", c: ["du CO₂ qui s’accumule", "du manque de lest", "du froid", "des palmes"], a: 0, e: "Le CO₂ déclenche les contractions." },
      { q: "En statique, on économise l’oxygène en…", c: ["restant immobile et détendu", "bougeant les jambes", "gonflant le ventre", "serrant la mâchoire"], a: 0, e: "Détente et immobilité font durer l’apnée." },
      { q: "Quand les contractions deviennent trop fortes, on…", c: ["termine l’apnée calmement", "serre les dents pour tenir", "repart pour une nouvelle apnée", "bouge pour se distraire"], a: 0, e: "On ne force pas : on termine sereinement." },
      { q: "Quel temps de repos entre deux apnées ?", c: ["Au moins la durée de la précédente", "Dix secondes", "Aucun", "Une minute dans tous les cas"], a: 0, e: "Le repos évite l’accumulation de CO₂ et la fatigue.", lvl: 2 },
      { q: "Pourquoi relâcher la mâchoire pendant les contractions ?", c: ["La détente économise l’oxygène", "Cela fait flotter plus haut", "Cela retire le masque", "Cela fait durer le lest"], a: 0, e: "Un corps relâché consomme moins d’oxygène.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-sta", "ap-sta", "Une statique de 1 min 30", "Deux apnéistes · bassin · eau calme", [
    [0, 0, "Détente", "Camille respire calmement, relâche épaules, mâchoire et ventre. Sacha, à côté, tient le chronomètre."],
    [2, 0, "Immobile", "Camille reste immobile, le visage dans l’eau, le corps flottant et totalement détendu."],
    [3, 0, "Contractions", "À 1 min, les premières contractions apparaissent : elle les accueille, relâche la mâchoire.", "warn"],
    [4, 0, "Fin", "À 1 min 30, elle sort le visage, respire, fait le OK et dit « ça va » : l’apnée se termine sereinement.", "ok"]
  ], ["STA : immobile, visage dans l’eau.", "Contractions = CO₂ : on reste relâché.", "Repos au moins égal à l’apnée."]);

  C.module({
    id: "ap-froid", world: "ap-a2", depth: "−10 m", icon: "sun",
    title: "Le froid et la combinaison", sub: "Hypothermie, néoprène, préparer sa chaleur",
    essentiel: V + `
<p>L’eau enlève la chaleur du corps <b>25 fois plus vite que l’air</b>. Le froid fait trembler et consomme de l’oxygène : l’apnée devient courte et la syncope plus probable.</p>
<ul><li><b>Combinaison</b> : épaisseur adaptée (3, 5, 7 mm selon la température).</li><li><b>Cagoule, gants, chaussons</b> : limitent la perte de chaleur.</li><li><b>Avant</b> : être au chaud, éviter de rester mouillé et immobile.</li><li><b>Après</b> : se sécher, se couvrir, boire chaud.</li></ul>
<h3>Les signes d’hypothermie</h3>
<p>Frissons violents, lèvres bleues, lenteur, confusion. On sort de l’eau et on réchauffe doucement.</p>`,
    approfondir: `
<h3>Néoprène et flottabilité</h3>
<p>Une combinaison épaisse flotte plus : il faut plus de lest. À mesure qu’on descend, elle s’écrase : on peut devenir plus lourd qu’on ne l’avait prévu.</p>
${ex("Exemple", "Camille passe d’une combinaison de 3 mm à une de 5 mm sans changer son lest : elle flotte trop et doit forcer pour descendre. Elle ajoute 1 kg et retrouve sa neutralité vers 10 m.")}
<h3>Les erreurs à éviter</h3>
<p>Rester dans l’eau « un peu plus » en grelottant, plonger à jeun, enchaîner les apnées au lieu de se réchauffer. Un frisson prolongé est un signal d’arrêt.</p>`,
    memo: [["Eau vs air", "L’eau refroidit environ 25 fois plus vite que l’air."], ["Frissons", "Signal d’arrêt, pas de défi."]],
    moniteur: ["Quelle épaisseur me conseilles-tu pour cette eau ?", "Quand sort-on de l’eau à cause du froid ?"],
    quiz: [
      { q: "Pourquoi le froid raccourcit-il l’apnée ?", c: ["Il fait trembler et consomme de l’oxygène", "Il rend le lest plus lourd", "Il fait flotter plus haut", "Il rend les palmes plus rigides"], a: 0, e: "Trembler consomme de l’énergie, donc de l’oxygène." },
      { q: "L’eau refroidit le corps plus vite que l’air…", c: ["environ 25 fois", "à peu près pareil", "deux fois moins", "à peine plus"], a: 0, e: "L’eau conduit la chaleur bien plus vite." },
      { q: "Après la séance, on…", c: ["se sèche, se couvre et boit chaud", "reste mouillé au vent", "retourne dans l’eau pour se réchauffer", "prend une douche glacée"], a: 0, e: "On limite la perte de chaleur." },
      { q: "Passer à une combinaison de 7 mm demande…", c: ["plus de lest", "moins de lest", "aucun lest", "un lest au cou"], a: 0, e: "Plus de néoprène, plus de poussée à compenser." },
      { q: "Des frissons violents en séance : on…", c: ["sort de l’eau et réchauffe", "persévère pour s’habituer", "plonge plus profond", "chronomètre pour voir"], a: 0, e: "Les frissons sont un signal d’arrêt.", lvl: 2 },
      { q: "Pourquoi une combinaison peut-elle rendre plus lourd en profondeur ?", c: ["Le néoprène s’écrase avec la pression", "Le lest grossit", "L’eau l’alourdit de sel", "Elle se remplit d’air"], a: 0, e: "Les bulles du néoprène se compriment.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-froid", "ap-froid", "Les frissons d’un apnéiste", "Deux apnéistes · lac à 14 °C · combinaison de 5 mm", [
    [0, 0, "Au départ", "Sacha enfile combinaison, cagoule et gants avant d’entrer dans l’eau fraîche du lac."],
    [3, 3, "Première heure", "Il enchaîne les apnées, mais ses mains commencent à trembler : un signe de froid."],
    [5, 0, "Arrêt", "Camille lui demande de sortir. Ils se sèchent, se couvrent et boivent chaud : la séance s’arrête.", "ok"]
  ], ["Combinaison adaptée, cagoule, gants.", "Frissons : on sort.", "Se sécher, se couvrir, boire chaud."]);

  /* ================= RIFAA ================= */
  C.module({
    id: "ap-rifaa-materiel", world: "ap-rifaa", depth: "Récif 3", icon: "o2",
    title: "Le matériel de secours", sub: "Oxygène, ballon, couverture, trousse, moyen d’alerte",
    essentiel: V + SEC + `
<p>Une séance d’apnée en sécurité prévoit un <b>matériel de secours prêt à l’emploi</b> et <b>connu de tous</b>.</p>
<div class="tbl"><table><tr><th>Matériel</th><th>Usage</th></tr>
<tr><td>Bouteille d’oxygène + masque</td><td>Oxygène normobare dès que possible</td></tr>
<tr><td>Ballon-masque</td><td>Ventiler une victime qui ne respire pas</td></tr>
<tr><td>Couverture de survie</td><td>Éviter le refroidissement</td></tr>
<tr><td>Trousse de secours</td><td>Soins courants</td></tr>
<tr><td>VHF, téléphone</td><td>Alerter les secours</td></tr>
<tr><td>Défibrillateur</td><td>Si arrêt cardiaque, à proximité</td></tr></table></div>
<p>On vérifie <b>avant la séance</b> : pression de la bouteille, état du masque, accès.</p>`,
    approfondir: `
${G("ap-secours")}
<h3>Autonomie de l’oxygène</h3>
<p>Une bouteille de 5 L à 200 bar contient environ 1 000 L d’oxygène. À 15 L/min : environ 66 minutes. Avec une bouteille moins pleine, la durée diminue : on calcule avant.</p>
${ex("Exemple", "Bouteille de 5 L à 150 bar : 750 L. À 15 L/min, 750 ÷ 15 = 50 minutes. Le responsable décide d’en prévoir une seconde pour une séance longue.")}
<h3>Sécurité du matériel</h3>
<p>Pas de graisse, pas de flamme, bouteille calée. On range le matériel de secours à un endroit connu de tous et facile d’accès.</p>`,
    memo: [["Autonomie", "Volume (L) = taille × pression ; divisé par le débit."], ["Contrôle", "Avant chaque séance."]],
    moniteur: ["Où est le matériel de secours sur ce site ?", "Qui le contrôle avant la séance ?"],
    quiz: [
      { q: "Une bouteille de 5 L à 150 bar à 15 L/min dure environ…", c: ["50 min", "25 min", "100 min", "10 min"], a: 0, e: "5 × 150 = 750 L ; 750 ÷ 15 = 50 min." },
      { q: "Quand vérifie-t-on le matériel de secours ?", c: ["Avant la séance", "Après l’accident", "Une fois par an", "Jamais"], a: 0, e: "Il doit être prêt avant d’en avoir besoin." },
      { q: "À quoi sert le ballon-masque ?", c: ["À ventiler une victime qui ne respire pas", "À gonfler la bouée", "À réchauffer la victime", "À alerter les secours"], a: 0, e: "Il permet d’insuffler de l’air à la victime." },
      { q: "Pourquoi pas de graisse sur le matériel d’oxygène ?", c: ["Risque d’inflammation au contact de l’oxygène", "Elle abîme le masque", "Elle ralentit le débit", "Elle fait fuir les poissons"], a: 0, e: "Oxygène et graisse : risque de combustion.", lvl: 2 },
      { q: "À quoi sert la couverture de survie ?", c: ["À limiter le refroidissement de la victime", "À protéger du soleil seulement", "À faire flotter", "À mesurer la température"], a: 0, e: "Elle garde la chaleur du corps.", lvl: 2 },
      { q: "Quel est le bon réflexe pour l’oxygène en séance longue ?", c: ["Calculer l’autonomie et prévoir de quoi tenir", "Compter sur la bouteille d’un voisin", "N’en apporter qu’une petite", "L’utiliser pour gonfler une bouée"], a: 0, e: "On anticipe la durée avant la séance.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-rifaa-materiel", "ap-rifaa-materiel", "Vérifier le matériel avant la séance", "Équipe de trois · bateau · séance programmée", [
    [0, 0, "Avant de partir", "Inès ouvre la bouteille d’oxygène et lit le manomètre : 150 bar, le masque et le ballon sont propres."],
    [3, 0, "Le calcul", "5 L × 150 bar = 750 L ; à 15 L/min, cela donne 50 minutes : suffisant pour une séance de deux heures avec une deuxième bouteille."],
    [6, 0, "Rangement", "Le matériel de secours est rangé à portée de main et tout le monde sait où il se trouve.", "ok"]
  ], ["Contrôler pression et accessoires avant la séance.", "Autonomie = volume ÷ débit.", "Tout le monde sait où est le matériel."]);

  C.module({
    id: "ap-rifaa-noyade", world: "ap-rifaa", depth: "Récif 3", icon: "stop",
    title: "Noyade et réanimation", sub: "Ventilations, compressions, défibrillateur",
    essentiel: V + SEC + `
<p>Une victime inconsciente qui <b>ne respire pas</b> est en arrêt respiratoire, puis cardiaque. En apnée, la cause est souvent le <b>manque d’oxygène</b> : on commence par <b>ventiler</b>.</p>
<ol><li><b>Vérifier</b> la respiration pendant une dizaine de secondes.</li><li><b>Alerter</b> (ou faire alerter) : 112, 15, VHF 16.</li><li><b>5 insufflations initiales</b>, une toutes les 5 secondes environ.</li><li>Pas de signe de vie : <b>compressions thoraciques</b> (30) et insufflations (2), défibrillateur dès que possible.</li><li>Continuer jusqu’à la reprise ou l’arrivée des secours.</li></ol>`,
    approfondir: `
<h3>Pourquoi commencer par des insufflations ?</h3>
<p>Une noyade est un manque d’oxygène : le cœur ne s’arrête qu’après. Redonner de l’air tôt donne une chance au cœur de repartir.</p>
${ex("Exemple", "Léo ne respire pas. Camille fait 5 insufflations avec le ballon-masque, vérifie : pas de signe de vie. Elle commence 30 compressions puis 2 insufflations, pendant que Sacha va chercher le défibrillateur.")}
<h3>Après la reprise</h3>
<p>Même si la victime respire à nouveau, on la met en PLS ou demi-assise, sous oxygène, et on la surveille. Elle sera vue par un médecin.</p>`,
    memo: [["5 insufflations", "Début de la réanimation après noyade."], ["30 + 2", "30 compressions puis 2 insufflations."]],
    moniteur: ["Quel protocole exact applique-t-on ?", "Où se trouve le défibrillateur ?"],
    quiz: [
      { q: "Après une noyade, la réanimation débute par…", c: ["des insufflations", "des compressions seulement", "une attente de deux minutes", "un lavage de l’estomac"], a: 0, e: "La cause est le manque d’oxygène : on ventile d’abord." },
      { q: "Le rythme des compressions et insufflations est…", c: ["30 compressions puis 2 insufflations", "2 compressions puis 30 insufflations", "5 compressions puis 5 insufflations", "10 compressions seulement"], a: 0, e: "Le cycle classique est 30 et 2." },
      { q: "Quand utilise-t-on le défibrillateur ?", c: ["Dès qu’il est disponible, si pas de signe de vie", "Après l’hôpital", "Avant d’alerter", "Seulement si la victime tousse"], a: 0, e: "Le plus tôt possible chez une victime en arrêt." },
      { q: "Pourquoi 5 insufflations avant les compressions ?", c: ["Le manque d’oxygène est la cause de l’arrêt", "Pour mouiller la victime", "Pour réveiller la victime", "Pour évaluer le poids"], a: 0, e: "Redonner de l’air tôt agit sur la cause.", lvl: 2 },
      { q: "Qui alerte pendant la réanimation ?", c: ["Un autre secouriste, pour ne pas interrompre les gestes", "Le sauveteur qui ventile, en s’arrêtant", "La victime", "Personne"], a: 0, e: "On répartit les rôles.", lvl: 2 },
      { q: "Après une reprise, la victime reste…", c: ["surveillée, sous oxygène, vue par un médecin", "libre de repartir", "immergée", "debout"], a: 0, e: "Un avis médical est indispensable.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-rifaa-noyade", "ap-rifaa-noyade", "Une victime qui ne respire pas", "Équipe de trois · bateau · défibrillateur à bord", [
    [0, 0, "Constat", "Léo est sorti de l’eau, il ne répond pas et ne respire pas. Camille appelle les secours et commence les gestes."],
    [1, 0, "Insufflations", "Elle fait cinq insufflations avec le ballon-masque, une toutes les cinq secondes environ.", "warn"],
    [3, 0, "Compressions", "Pas de signe de vie : trente compressions puis deux insufflations ; Sacha apporte le défibrillateur.", "bad"],
    [6, 0, "Reprise", "Léo respire à nouveau. On le met en PLS, sous oxygène, en attendant les secours.", "ok"]
  ], ["Noyade : ventiler d’abord.", "30 compressions puis 2 insufflations.", "Défibrillateur dès que possible."]);

  C.module({
    id: "ap-rifaa-remorquage", world: "ap-rifaa", depth: "Récif 3", icon: "users",
    title: "Remorquage et sortie de l’eau", sub: "Ramener une victime sans se mettre en danger",
    essentiel: V + SEC + `
<p>Une victime inconsciente doit être ramenée <b>au bord ou au bateau</b> pour recevoir oxygène et soins. On se déplace <b>vite mais sans se mettre en danger</b>.</p>
<ul><li><b>Prise</b> : par-derrière, un bras sous l’aisselle ou sous le menton, visage hors de l’eau.</li><li><b>Nage</b> : sur le dos, jambes ou palmes, victime sur soi.</li><li><b>Lest</b> : larguer le sien et, si besoin, celui de la victime.</li><li><b>Appeler</b> : bouée, bateau, aide.</li><li><b>Sortie</b> : à plusieurs si possible, allongée, tête protégée.</li></ul>`,
    approfondir: `
${G("ap-secours")}
<h3>Ventiler en route</h3>
<p>Si on est formé, on peut insuffler pendant le remorquage (bouche-à-bouche ou ballon) tant que la victime ne respire pas. On évite de perdre du temps : au bord, on enchaîne la suite des gestes.</p>
${ex("Exemple", "Camille ramène Léo sur 30 m, en le maintenant sur le dos et en lui insufflant de l’air tous les 5 coups de palme. Sacha prépare l’oxygène et le défibrillateur au bord.")}
<h3>Se protéger</h3>
<p>On n’entre dans l’eau qu’avec de la flottabilité : bouée, gilet si besoin. On ne s’épuise pas : on appelle de l’aide plutôt que de s’engager seul.</p>`,
    memo: [["Sur le dos", "Remorquer la victime sur soi, visage hors de l’eau."], ["Lest", "Larguer le sien, puis celui de la victime."]],
    moniteur: ["Quelle prise utilises-tu pour remorquer ?", "Comment sortir une victime d’un bateau ?"],
    quiz: [
      { q: "Pour remorquer une victime, on…", c: ["la maintient sur le dos, visage hors de l’eau", "la tire par les pieds", "la laisse sur le ventre", "la tient par un bras"], a: 0, e: "Voies aériennes libres pendant tout le trajet." },
      { q: "Avant de remorquer, que fait-on du lest ?", c: ["On largue le sien, puis celui de la victime", "On le garde tous les deux", "On l’échange", "On le donne au bateau"], a: 0, e: "Le lest alourdit et empêche de flotter." },
      { q: "Pourquoi appeler de l’aide pendant le remorquage ?", c: ["Pour ne pas s’épuiser seul", "Pour remplir un registre", "Pour économiser de l’oxygène", "Pour décoller le masque"], a: 0, e: "On partage l’effort et on prépare la suite." },
      { q: "Peut-on ventiler pendant le remorquage ?", c: ["Oui, si on est formé", "Non, c’est interdit", "Oui, mais au bord", "Oui, avec un défibrillateur"], a: 0, e: "Selon la formation, on insuffle pendant le trajet.", lvl: 2 },
      { q: "À la sortie de l’eau, on allonge la victime…", c: ["en protégeant sa tête", "debout", "sur le ventre", "en la secouant"], a: 0, e: "Sortie prudente pour ne pas aggraver.", lvl: 2 },
      { q: "Pourquoi entrer à l’eau avec une bouée ?", c: ["Pour garder de la flottabilité et ne pas se noyer", "Pour réchauffer la victime en nageant", "Pour réchauffer la victime", "Pour compter les secondes"], a: 0, e: "Le sauveteur ne doit pas devenir victime.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-rifaa-remorquage", "ap-rifaa-remorquage", "Ramener un apnéiste inconscient", "Équipe de trois · mer calme · bateau à 30 m", [
    [0, 0, "L’appel", "Léo a fait une syncope : Camille largue son lest, saisit la bouée et nage vers lui."],
    [2, 0, "La prise", "Elle le met sur le dos, le visage hors de l’eau, et commence le remorquage en palmant."],
    [4, 0, "En route", "Elle insuffle de l’air tous les cinq coups de palme, pendant que Sacha prépare l’oxygène au bord.", "warn"],
    [7, 0, "Au bateau", "Léo est sorti à plusieurs, allongé, la tête protégée ; l’oxygène démarre aussitôt.", "ok"]
  ], ["Sur le dos, visage hors de l’eau.", "Larguer le lest.", "Appeler de l’aide."]);

  C.addCards([
    { id: "ap-c23", m: "ap-dyn", f: "DNF ?", b: "Dynamique sans palmes : distance sous l’eau, effort plus intense." },
    { id: "ap-c24", m: "ap-sta", f: "Les contractions viennent de ?", b: "Du CO₂ : on reste relâché, on termine calmement si c’est trop fort." },
    { id: "ap-c25", m: "ap-froid", f: "Frissons violents ?", b: "Signal d’arrêt : sortir de l’eau, sécher, couvrir, réchauffer." },
    { id: "ap-c26", m: "ap-rifaa-materiel", f: "Autonomie de l’oxygène ?", b: "Taille × pression ÷ débit." },
    { id: "ap-c27", m: "ap-rifaa-noyade", f: "Noyade : par quoi commence-t-on ?", b: "Par des insufflations : la cause est le manque d’oxygène." },
    { id: "ap-c28", m: "ap-rifaa-remorquage", f: "Remorquage ?", b: "Sur le dos, visage hors de l’eau, lest largué." }
  ]);
  C.addGlossary([
    { id: "ap-dnf", t: "DNF", d: "Dynamic No Fins : dynamique sans palmes. Effort plus intense qu’avec palmes.", m: "ap-dyn", art: "wave" },
    { id: "ap-hypoth", t: "Hypothermie", d: "Baisse de la température du corps : frissons, lèvres bleues, lenteur. On sort de l’eau et on réchauffe progressivement.", m: "ap-froid", art: "sun" },
    { id: "ap-plsap", t: "Position latérale de sécurité (PLS)", d: "Position pour une victime inconsciente qui respire : sur le côté, voies aériennes libres.", m: "ap-rifaa-noyade", art: "cross" }
  ]);
})();
