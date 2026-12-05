/* =====================================================================
   Abysse Academy 2.18 · contenu FR · Mises en situation N2
   Une plongée réaliste par cours, racontée étape par étape (js/views/plongee-par-cours.js).
   Les valeurs d'ordinateur sont réalistes mais fictives : on ne les utilise
   jamais comme table. Les profondeurs, pressions et calculs sont exacts.
   ===================================================================== */
(function () {
  "use strict";
  const C = AA.content;
  const air = (v, l) => ({ g: "bar", l: l || "Ton manomètre", v, max: 200, u: "bar", mark: 50 });
  const ppn2 = d => ({ g: "bar", l: "Pp N₂", v: Math.round((1 + d / 10) * 0.79 * 100) / 100, max: 5, u: "bar", mark: 3.2, dir: "hi" });
  const ppo2 = (d, f) => ({ g: "bar", l: "Pp O₂", v: Math.round((1 + d / 10) * (f || 0.21) * 100) / 100, max: 2, u: "bar", mark: 1.6, dir: "hi" });

  /* ---------- Pression ---------- */
  C.situ({
    id: "n2-pression", m: "pression", title: "La descente le long du mouillage",
    ctx: "Calanques de Marseille · bateau au mouillage · fond à 20 m · toi et Léo, encadrés pour cette première sortie de la saison",
    team: 2, steps: [
      { t: 0, d: 0, h: "Sur le bateau, avant de sauter", p: "Au-dessus de toi, toute l’atmosphère pèse déjà : <b>1 bar</b>. Ton corps y est habitué, tu ne sens rien.", hud: [{ g: "bal", l: "Air dans ton masque", v: 1, txt: "volume normal" }] },
      { t: 1, d: 3, h: "À 3 m, les oreilles tirent", p: "Seulement 3 m d’eau et déjà <b>+0,3 bar</b> : la pression a augmenté de 30 %. Le tympan est poussé vers l’intérieur. Tu équilibres <b>avant</b> d’avoir mal, puis tu souffles un peu par le nez dans le masque.", why: "Les cavités d’air (oreille moyenne, masque) gardent la pression de la surface tant que tu n’y fais pas entrer d’air.", hud: [{ g: "bal", l: "Air dans ton masque", v: 0.77, txt: "÷ 1,3" }] },
      { t: 2, d: 10, h: "À 10 m, la pression a doublé", p: "P abs = 1 + 10/10 = <b>2 bar</b>. Tout volume d’air a été <b>divisé par deux</b> depuis la surface. C’est la zone où il faut équilibrer le plus souvent.", hud: [{ g: "bal", l: "Air dans ton masque", v: 0.5, txt: "÷ 2" }] },
      { t: 4, d: 20, h: "Au fond, à 20 m", p: "P abs = 1 + 20/10 = <b>3 bar</b>. De 10 à 20 m, la pression n’a été multipliée que par <b>1,5</b> : les oreilles demandent moins d’attention qu’entre 0 et 10 m.", why: "Ce qui compte n’est pas le nombre de mètres mais le <b>rapport</b> des pressions : ×2 entre 0 et 10 m, ×1,5 entre 10 et 20 m.", hud: [{ g: "bal", l: "Air dans ton masque", v: 0.33, txt: "÷ 3" }, ["Rapport 10 → 20 m", "× 1,5"]] },
      { t: 38, d: 10, h: "La remontée : la zone sensible arrive", p: "En remontant de 10 m à la surface, la pression est divisée par 2 : les volumes d’air <b>doublent</b>. Gilet, poumons, combinaison : tout gonfle d’un coup. Tu ralentis, tu purges, tu expires.", mood: "warn", hud: [["Rapport 10 → 0 m", "÷ 2", "warn"]] },
      { t: 42, d: 0, h: "Surface", p: "Retour à 1 bar. Tu gonfles ton gilet et tu fais signe au bateau que tout va bien.", mood: "ok" }
    ],
    retenir: ["<b>P abs = 1 + profondeur / 10</b> en mer : 2 bar à 10 m, 3 bar à 20 m, 5 bar à 40 m.", "La pression double entre 0 et 10 m : c’est là que les volumes changent le plus, à la descente comme à la remontée.", "On équilibre oreilles et masque <b>dès les premiers mètres</b>, avant la douleur."],
    defi: ["Quelle est la pression absolue à 27 m, et par combien elle est multipliée par rapport à la surface ?", "P abs = 1 + 2,7 = <b>3,7 bar</b>, soit 3,7 fois la pression de surface."]
  });

  /* ---------- Mariotte ---------- */
  C.situ({
    id: "n2-mariotte", m: "mariotte", title: "Le gilet qui s’emballe à la remontée",
    ctx: "Plongée autonome PA20 · tombant de Port-Cros · Lou (N2) et toi · 20 m",
    team: 2, marks: [{ d: 5, l: "palier de sécurité", cls: "ok" }],
    steps: [
      { t: 0, d: 20, h: "Stabilisé à 20 m", p: "Pour être équilibré au fond, tu as mis <b>3 L</b> d’air dans ton gilet, à 3 bar.", hud: [{ g: "bal", l: "Air dans le gilet", v: 1, txt: "3 L" }, ["Vitesse", "stable", "ok"]] },
      { t: 2, d: 10, h: "Tu remontes sans purger", p: "À 10 m (2 bar) : 3 × 3 = 2 × V, donc <b>V = 4,5 L</b>. Le gilet a pris 1,5 L de volume : tu deviens plus léger et tu accélères sans rien faire.", why: "P₁ × V₁ = P₂ × V₂ : la même quantité d’air occupe plus de place quand la pression baisse.", mood: "warn", hud: [{ g: "bal", l: "Air dans le gilet", v: 1.5, txt: "4,5 L" }, ["Vitesse", "↑ trop vite", "warn"], { g: "ordi", a: "10,2 m", b: "", c: "▲▲▲ SLOW", cls: "bad" }] },
      { t: 2.5, d: 6, h: "Si tu ne fais rien…", p: "À 6 m (1,6 bar), le gilet contiendrait <b>5,6 L</b>, puis 9 L en surface : la remontée devient incontrôlable. C’est le scénario de la surpression pulmonaire si tu bloques ta respiration.", mood: "bad", hud: [{ g: "bal", l: "Air dans le gilet", v: 1.9, txt: "5,6 L", cls: "bad" }] },
      { t: 3, d: 8, h: "Le bon réflexe", p: "Tu lèves la purge haute (ou tu tires la purge basse), tu <b>expires</b> longuement, tu palmes un peu vers le bas : la vitesse retombe. Lou fait pareil à côté de toi.", mood: "ok", hud: [{ g: "bal", l: "Air dans le gilet", v: 1, txt: "purgé" }, ["Vitesse", "≈ 10 m/min", "ok"]] },
      { t: 8, d: 5, h: "Palier de sécurité à 5 m", p: "Tu tiens 3 minutes à 5 m. Le gilet est presque vide : à cette profondeur, quelques centilitres de trop suffisent à te faire monter.", hud: [{ g: "bal", l: "Air dans le gilet", v: 0.3, txt: "presque vide" }] },
      { t: 10, d: 0, h: "Surface", p: "Tu regonfles le gilet <b>en surface</b> pour flotter. Remonter, c’est purger en continu ; arriver en surface, c’est gonfler.", mood: "ok" }
    ],
    retenir: ["<b>P₁ × V₁ = P₂ × V₂</b> avec des pressions <b>absolues</b>.", "À la remontée, l’air du gilet et des poumons se dilate : on purge et on expire <b>en continu</b>.", "Plus on est près de la surface, plus la dilatation est rapide : les derniers mètres demandent le plus de contrôle."],
    defi: ["Tu as 2 L d’air dans le gilet à 30 m. Quel volume à 10 m si tu ne purges pas ?", "4 × 2 = 2 × V → <b>V = 4 L</b> : le volume double."]
  });

  /* ---------- Archimède ---------- */
  C.situ({
    id: "n2-archimede", m: "archimede", title: "Lesté juste, du début à la fin",
    ctx: "Bloc de 15 L acier · combinaison 7 mm · mer · 18 m",
    team: 2, marks: [{ d: 3, l: "palier 3 m", cls: "ok" }],
    steps: [
      { t: 0, d: 0, h: "Le test en surface", p: "Gilet vide, poumons à mi-volume : tu flottes <b>les yeux au niveau de l’eau</b>. Ton lestage est juste. Trop de plomb, et tu passerais la plongée à compenser au gilet.", hud: [["Poids apparent", "≈ 0 kg", "ok"], air(200)] },
      { t: 3, d: 18, h: "La combinaison s’écrase", p: "Les bulles du néoprène se compriment (Mariotte) : ton volume diminue, donc la poussée aussi. Tu deviens plus lourd : tu ajoutes un peu d’air au gilet.", why: "Poussée = volume × densité de l’eau. Moins de volume = moins de poussée.", hud: [["Poids apparent", "plus lourd", "warn"], { g: "bal", l: "Air dans le gilet", v: 0.8, txt: "un peu" }] },
      { t: 15, d: 16, h: "Le poumon ballast", p: "Pour passer au-dessus d’une roche, tu inspires profondément : +2 L de volume, tu montes doucement. Pour redescendre, tu expires. C’est ton réglage fin, sans toucher au gilet." },
      { t: 38, d: 3, h: "Au palier, bloc à 50 bar", p: "Tu as consommé 15 × 150 = 2 250 L d’air, soit ≈ <b>2,9 kg</b> (1 L d’air ≈ 1,3 g). Tu es plus léger qu’au départ : grâce au test du début, tu tiens ton palier sans t’accrocher.", mood: "ok", hud: [air(50), ["Bloc allégé de", "≈ 2,9 kg", "ok"]] },
      { t: 42, d: 0, h: "Et en lac ?", p: "L’eau douce porte moins (densité 1 au lieu de 1,03). Avec un volume équipé de 90 L, la poussée baisse d’environ 2,7 kg. Ton lestage doit-il changer, et dans quel sens ? Réponds au défi ci-dessous.", mood: "warn" }
    ],
    retenir: ["<b>Poids apparent = poids réel − volume × densité de l’eau</b>.", "On vérifie le lestage pour la <b>fin</b> de plongée : le bloc s’allège de plusieurs kilos.", "Combinaison écrasée en profondeur = plus lourd : on compense au gilet, avec de petites quantités."],
    defi: ["De la mer au lac, faut-il ajouter ou retirer du lest ?", "L’eau douce porte <b>moins</b> : tu coules plus facilement, donc tu <b>retires</b> du lest (≈ 90 × 0,03 ≈ 2,7 kg pour un volume de 90 L)."]
  });

  /* ---------- Dalton et Henry ---------- */
  C.situ({
    id: "n2-dalton", m: "dalton", title: "Narcose sur le tombant à 38 m",
    ctx: "Plongée encadrée PE40 · guide N4 · tu es avec Sam (N2) · eau à 15 °C",
    team: 3, marks: [{ d: 30, l: "Pp N₂ ≈ 3,2 bar", cls: "" }],
    steps: [
      { t: 3, d: 20, h: "À 20 m, tout va bien", p: "Pp N₂ = 3 × 0,79 = <b>2,37 bar</b>. Pp O₂ = 3 × 0,21 = 0,63 bar. Pas d’effet notable.", hud: [ppn2(20), ppo2(20)] },
      { t: 6, d: 30, h: "Vers 30 m, l’azote se fait sentir", p: "Pp N₂ = 4 × 0,79 = <b>3,16 bar</b> : c’est le seuil où beaucoup de plongeurs ressentent la narcose. Tu lis ton manomètre deux fois pour être sûr du chiffre.", mood: "warn", hud: [ppn2(30), ppo2(30)] },
      { t: 9, d: 38, h: "À 38 m, Sam n’est plus vraiment là", p: "Pp N₂ = 4,8 × 0,79 = <b>3,79 bar</b>. Sam rit dans son détendeur et fixe son manomètre sans répondre à ton signe. Il ne voit pas qu’il passe à 100 bar.", why: "La narcose agit comme une ivresse : idée fixe, euphorie ou angoisse, réflexes lents. Le froid et la fatigue la renforcent.", mood: "bad", hud: [ppn2(38), ppo2(38)] },
      { t: 10, d: 33, h: "Le remède : remonter de quelques mètres", p: "Le guide prend Sam par la sangle et remonte avec lui de 5 m. En une minute, Sam redevient lui-même et fait « OK ». La narcose disparaît dès que la Pp N₂ baisse.", mood: "ok", hud: [ppn2(33)] },
      { t: 40, d: 0, h: "Surface : Henry prend le relais", p: "Pendant tout ce temps à 38 m, ton corps a <b>dissous</b> de l’azote (loi de Henry). En remontant, tes tissus sont en <b>sursaturation</b> : l’azote ressort, doucement grâce à la vitesse et aux paliers.", hud: [["Tissus", "sursaturés", "warn"]] }
    ],
    retenir: ["<b>Pp = P abs × % du gaz</b>. À 38 m : Pp N₂ ≈ 3,8 bar.", "Narcose : surveille ton binôme vers 30 m et plus. Le remède est de <b>remonter de quelques mètres</b>.", "Henry : plus la Pp N₂ est forte et longue, plus tu absorbes d’azote ; il ressort à la remontée."],
    defi: ["À quelle profondeur la Pp O₂ de l’air atteint 1,6 bar ?", "1,6 / 0,21 ≈ 7,6 bar absolus → (7,6 − 1) × 10 ≈ <b>66 m</b> : bien au-delà des 60 m autorisés à l’air."]
  });

  /* ---------- Physiologie ---------- */
  C.situ({
    id: "n2-physio", m: "physio", title: "Essoufflement contre le courant",
    ctx: "Autonomie PA20 · Banyuls · courant qui se lève · 18 m",
    team: 2, steps: [
      { t: 5, d: 18, h: "Le courant forcit", p: "Pour rejoindre la roche, tu palmes fort. Ton cœur accélère, ta respiration aussi.", hud: [["Respiration", "16 / min"], air(150)] },
      { t: 7, d: 18, h: "« Je manque d’air ! »", p: "Ta respiration devient <b>courte et rapide</b>. Tu as l’impression de ne plus avoir d’air, alors que ton manomètre affiche 140 bar.", why: "Ce n’est pas l’O₂ qui manque : le <b>CO₂</b> s’accumule parce que tu n’expires plus à fond. L’air dense à 2,8 bar circule plus difficilement dans le détendeur et les bronches.", mood: "bad", hud: [["Respiration", "30 / min", "bad"], ["CO₂", "en hausse", "bad"], air(140)] },
      { t: 8, d: 18, h: "Stop : on s’arrête et on souffle", p: "Tu t’accroches à la roche, tu arrêtes de palmer et tu fais le signe « essoufflé » à Noé. Tu <b>expires longuement</b>, à fond, puis tu inspires calmement.", mood: "warn", hud: [["Respiration", "ralentit", "warn"]] },
      { t: 10, d: 16, h: "Retour au calme", p: "En une à deux minutes, le rythme redescend. Vous remontez un peu et vous tournez le dos au courant : vous rentrez avec lui.", mood: "ok", hud: [["Respiration", "14 / min", "ok"], air(120)] },
      { t: 28, d: 0, h: "Sortie avec de la marge", p: "Ton effort a coûté beaucoup d’air : vous écourtez la plongée. Et un effort fort favorise aussi l’accident de désaturation : pas d’effort violent après.", hud: [air(70)] }
    ],
    retenir: ["L’envie de respirer vient surtout du <b>CO₂</b>, pas du manque d’O₂.", "Essoufflement : <b>stop effort</b>, s’accrocher, <b>expirer longuement</b>, prévenir le binôme.", "Plus on est profond, plus l’air est dense : l’effort essouffle plus vite."],
    defi: ["Pourquoi inspirer plus fort aggrave l’essoufflement ?", "Parce que le problème est le CO₂ qui reste dans les poumons : c’est l’<b>expiration</b> qu’il faut allonger pour l’évacuer."]
  });

  /* ---------- Accidents ---------- */
  C.situ({
    id: "n2-accidents", m: "accidents", title: "« J’ai l’épaule qui tire »",
    ctx: "Plongée encadrée à 35 m · 30 min · retour au bateau · Hugo (N2) est dans ta palanquée",
    team: 3, noP: false,
    steps: [
      { t: 0, d: 35, h: "Une plongée normale", p: "35 m, paliers faits selon l’ordinateur du guide. Rien d’anormal sous l’eau." },
      { t: 40, d: 0, h: "Sur le bateau, Hugo porte son bloc", p: "Il hisse son bloc à bout de bras et fait un effort pour remonter l’échelle avec. Un effort juste après la plongée favorise les bulles.", mood: "warn" },
      { t: 60, d: 0, h: "20 minutes plus tard", p: "Hugo est <b>très fatigué</b>, se gratte l’avant-bras et dit que son épaule « tire ». Il pense à un faux mouvement.", why: "Fatigue anormale, démangeaisons, douleur articulaire après une plongée : ce sont des signes possibles d’<b>ADD</b>. On ne cherche pas d’autre explication.", mood: "bad", hud: [["Signes", "fatigue · peau · épaule", "bad"]] },
      { t: 62, d: 0, h: "Tu alertes le DP", p: "Hugo est allongé, mis sous <b>oxygène</b> au masque à haut débit (≈ 15 L/min). Le DP appelle le <b>CROSS</b> (VHF canal 16 ou 196). On lui donne de l’eau plate, on le couvre, on note l’heure et les paramètres.", mood: "warn", hud: [["O₂", "15 L/min", "ok"], ["Alerte", "CROSS · 196 / VHF 16"]] },
      { t: 150, d: 0, h: "Au caisson", p: "Le médecin confirme un ADD et le traite en caisson hyperbare. Grâce à l’oxygène et à l’alerte rapides, Hugo récupère sans séquelle.", mood: "ok" }
    ],
    retenir: ["Tout signe après une plongée est un <b>accident jusqu’à preuve du contraire</b>.", "Geste n°1 : <b>oxygène</b> à fort débit et <b>alerte</b>, sans attendre.", "On ne remet <b>jamais</b> à l’eau une victime pour « refaire un palier »."],
    defi: ["Pourquoi l’oxygène pur aide-t-il en cas d’ADD ?", "En respirant 100 % d’O₂, la Pp N₂ dans les poumons tombe presque à zéro : l’azote des bulles et des tissus sort plus vite, et les tissus mal irrigués reçoivent plus d’oxygène."]
  });

  /* ---------- Décompression : remontée et paliers ---------- */
  C.situ({
    id: "n2-deco-vitesse", m: "deco", title: "Remonter à la bonne vitesse",
    ctx: "Plongée à 30 m · ordinateur et table · exemple de méthode (paliers fictifs, utilise ta table officielle)",
    team: 2, marks: [{ d: 6, l: "6 m" }, { d: 3, l: "3 m", cls: "ok" }],
    steps: [
      { t: 0, d: 0, h: "Immersion : le chrono démarre", p: "La <b>durée de plongée</b> se compte du moment où tu quittes la surface jusqu’au <b>début de la remontée</b>." },
      { t: 2, d: 30, h: "Au fond, à 30 m", p: "Profondeur maximale de la plongée : c’est elle qui compte pour la table, même si tu n’y restes qu’un instant.", hud: [["Prof. maxi", "30 m"]] },
      { t: 25, d: 30, h: "Début de la remontée à 25 min", p: "Profondeur maxi 30 m, durée 25 min : c’est la ligne que tu lis dans la table. Si ta durée n’existe pas dans la table, tu prends la durée <b>immédiatement supérieure</b>.", hud: [["Durée de plongée", "25 min"], ["Prof. maxi", "30 m"]] },
      { t: 27, d: 6, h: "Du fond au premier palier : 15 à 17 m/min", p: "30 → 6 m = 24 m à 15 m/min : ≈ <b>1 min 36 s</b>. Ton ordinateur demande souvent moins vite (≈ 10 m/min) : tu suis la consigne la plus lente.", hud: [["Vitesse MN90", "15 à 17 m/min"]] },
      { t: 29, d: 6, h: "Palier à 6 m", p: "Tu restes à 6 m le temps indiqué : profondeur du palier = <b>poitrine</b> à 6 m, stabilisé, sans t’accrocher à la chaîne qui bouge avec la houle.", hud: [["Palier", "6 m"]] },
      { t: 29.5, d: 3, h: "Entre les paliers : 6 m/min", p: "6 → 3 m = 3 m à 6 m/min : <b>30 secondes</b>. Lentement : c’est là que l’azote sort le plus.", hud: [["Vitesse", "6 m/min", "ok"]] },
      { t: 37, d: 3, h: "Palier à 3 m", p: "Le plus long en général. Tu en profites pour surveiller tes équipiers et ton air.", hud: [air(70)] },
      { t: 37.5, d: 0, h: "3 m → surface en 30 s", p: "Toujours à 6 m/min. En surface, tu restes calme, sans effort : les tissus continuent à rendre leur azote pendant des heures.", mood: "ok" }
    ],
    retenir: ["Durée de plongée : de l’immersion au <b>début de la remontée</b>.", "MN90 : <b>15 à 17 m/min</b> jusqu’au 1er palier, puis <b>6 m/min</b>.", "Profondeur ou durée absente de la table : on prend la valeur <b>immédiatement supérieure</b>."],
    defi: ["Tu commences ta remontée à 23 m après 42 min. Quelle ligne de la table lis-tu ?", "Profondeur <b>25 m</b> (valeur immédiatement supérieure à 23 m) et la durée <b>immédiatement supérieure ou égale à 42 min</b> dans cette ligne."]
  });

  /* ---------- Décompression : remontée rapide ---------- */
  C.situ({
    id: "n2-deco-rapide", m: "deco", title: "Remontée rapide : la procédure MN90",
    ctx: "Plongée à 26 m · le direct system de Jules reste bloqué en gonflage · ni signe ni malaise en surface",
    team: 2, marks: [{ d: 13, l: "mi-profondeur 13 m", cls: "" }, { d: 3, l: "3 m", cls: "ok" }],
    steps: [
      { t: 0, d: 26, h: "Le gilet se gonfle tout seul", p: "Le bouton de gonflage reste coincé. Jules part vers la surface ; tu n’arrives pas à le retenir.", mood: "bad" },
      { t: 1, d: 0, h: "Surface en moins d’une minute", p: "Vitesse bien supérieure à 17 m/min : c’est une <b>remontée rapide</b>. Jules n’a ni douleur ni trouble, toi non plus.", mood: "bad", hud: [["Vitesse", "> 17 m/min", "bad"]] },
      { t: 3, d: 13, h: "Réimmersion en moins de 3 min", p: "Avec le direct system débranché et aucun signe, vous redescendez <b>à la moitié de la profondeur maximale</b> (13 m) dans les 3 minutes, et vous y restez <b>5 min</b>.", why: "Recomprimer tôt les éventuelles bulles avant qu’elles ne grossissent.", mood: "warn", hud: [["Mi-profondeur", "26 ÷ 2 = 13 m"], ["Durée", "5 min"]] },
      { t: 8, d: 13, h: "On recalcule les paliers", p: "Durée prise en compte : de la <b>première immersion</b> jusqu’à la fin du palier de 5 min. Profondeur : la <b>maximale</b> (26 m → ligne 28 m). On lit les paliers de cette ligne, avec <b>au moins 2 min à 3 m</b>.", hud: [["Prof. de lecture", "max atteinte"]] },
      { t: 20, d: 3, h: "Paliers puis sortie", p: "Vous faites les paliers, sortez calmement, et prévenez le DP. Jules ne replonge pas de la journée et reste surveillé.", mood: "ok" },
      { t: 21, d: 0, h: "Et s’il avait des signes ?", p: "Si l’un de vous avait un signe d’accident, ou si les 3 minutes étaient dépassées : <b>pas de réimmersion</b>. Oxygène, alerte, évacuation.", mood: "warn" }
    ],
    retenir: ["Remontée rapide sans signe : réimmersion <b>dans les 3 min</b> à la <b>mi-profondeur</b> pendant <b>5 min</b>, puis paliers de la profondeur maxi avec la durée totale, 3 m d’au moins 2 min.", "Avec un signe ou hors délai : <b>jamais</b> de réimmersion, O₂ et alerte.", "À faire valider avec la table fédérale de ton club : procédures et durées exactes."],
    defi: ["Remontée rapide depuis 34 m, aucun signe. À quelle profondeur redescends-tu ?", "À la mi-profondeur : <b>17 m</b>, pendant 5 min, dans les 3 min qui suivent la sortie."]
  });

  /* ---------- Matériel ---------- */
  C.situ({
    id: "n2-materiel", m: "materiel", title: "Le détendeur givre au lac",
    ctx: "Lac d’Annecy en avril · eau à 8 °C · bloc à deux sorties, deux détendeurs complets",
    team: 2, noP: true, patm: 1,
    steps: [
      { t: 0, d: 0, h: "Préparation en eau froide", p: "Bloc équipé de <b>deux 1ers étages</b> sur deux sorties indépendantes. Tu ne respires pas sur ton détendeur avant l’immersion : l’air qui se détend le refroidit.", hud: [["Eau", "8 °C", "warn"]] },
      { t: 6, d: 15, h: "Tu gonfles longuement ton gilet", p: "Un gros débit d’air dans un détendeur glacé… Le 2e étage se met à fuser : <b>débit continu</b>.", why: "La détente de l’air refroidit fortement le mécanisme : en eau froide, de la glace peut le bloquer ouvert.", mood: "bad", hud: [["Détendeur", "débit continu", "bad"], air(150)] },
      { t: 7, d: 15, h: "Passer sur l’autre détendeur", p: "Tu prends le détendeur branché sur l’<b>autre sortie</b>. Ta binôme ferme le robinet de la sortie qui fuse. Le bloc ne se vide plus.", mood: "warn", hud: [["Détendeur 2", "OK", "ok"], air(130)] },
      { t: 10, d: 5, h: "Remontée contrôlée", p: "Signe « on remonte ». Vous remontez ensemble, lentement, avec un palier de sécurité, sans gros coup de gilet.", mood: "ok", hud: [air(110)] },
      { t: 14, d: 0, h: "Après", p: "Le détendeur sèche, au chaud, et part en révision. On note l’incident et on rince à l’eau douce, capuchon sec en place.", mood: "ok" }
    ],
    retenir: ["1er étage : HP du bloc → <b>moyenne pression</b> (≈ ambiante + 8 à 10 bar). 2e étage : air à la <b>pression ambiante</b>, à la demande.", "Eau froide : deux détendeurs complets sur <b>deux sorties</b> ; éviter les gros débits.", "Débit continu : on passe sur l’autre source et on <b>ferme le robinet</b> fautif."],
    defi: ["Pourquoi faut-il deux sorties indépendantes et pas seulement un octopus ?", "Un octopus est branché sur le <b>même 1er étage</b> : si ce 1er étage givre, les deux 2e étages fusent. Deux sorties permettent de fermer celle qui pose problème."]
  });

  /* ---------- Réglementation ---------- */
  C.situ({
    id: "n2-regles", m: "regles", title: "Ta première sortie en autonomie",
    ctx: "Club en Bretagne · le DP forme les palanquées · toi et Inès, N2, en PA20",
    team: 2, marks: [{ d: 20, l: "limite PA20 : 20 m", cls: "bad" }],
    steps: [
      { t: 0, d: 0, h: "Au bureau du club", p: "Le DP vérifie ta <b>carte N2</b>, ta <b>licence</b> (assurance), ton <b>certificat médical</b> et ton carnet. C’est lui qui décide de te mettre en autonomie.", hud: [["Aptitude", "PA20 · PE40"]] },
      { t: 2, d: 0, h: "Les paramètres du DP", p: "« Vous deux, en autonomie : <b>20 m maxi</b>, <b>40 min</b>, retour au bateau avec 50 bar. » Il les note sur la <b>fiche de sécurité</b>.", hud: [["Paramètres", "20 m · 40 min"]] },
      { t: 3, d: 0, h: "Le matériel obligatoire", p: "Chacun : gilet (système gonflable), <b>deuxième détendeur</b> pour donner de l’air sans partager l’embout, et de quoi gérer sa plongée et sa remontée (<b>ordinateur</b> ou montre, profondimètre et tables). Plus un parachute de palier.", hud: [["Contrôle mutuel", "fait", "ok"]] },
      { t: 18, d: 19, h: "Un mérou à 24 m…", p: "Il est juste là, plus bas. Mais vos paramètres sont clairs : vous restez au-dessus de <b>20 m</b>. En autonomie, c’est vous qui faites respecter la règle.", mood: "warn" },
      { t: 40, d: 0, h: "Retour et compte rendu", p: "À bord, tu donnes au DP <b>profondeur maxi, durée</b> et tout incident. Il les reporte sur la fiche. Pavillon Alpha hissé tant que des plongeurs sont à l’eau.", mood: "ok" }
    ],
    retenir: ["N2 : <b>PE40</b> (encadré jusqu’à 40 m) et <b>PA20</b> (autonome jusqu’à 20 m, 3 plongeurs autonomes maxi, sur décision du DP).", "Le DP fixe les paramètres et tient la fiche de sécurité : il a le dernier mot.", "Autonomie = gilet, détendeur de secours, ordinateur (ou montre, profondimètre, tables), plus un parachute de palier. À faire valider avec ton club."],
    defi: ["Ton binôme N2 veut descendre à 25 m « juste deux minutes ». Que réponds-tu ?", "Non : en PA20, la limite est <b>20 m</b> et ce sont les paramètres fixés par le DP. Les dépasser, c’est plonger hors cadre, sans assurance de bonne prise en charge."]
  });

  /* ---------- PA20 ---------- */
  C.situ({
    id: "n2-pa20", m: "pa20", title: "Panne d’air de ton binôme à 18 m",
    ctx: "Autonomie PA20 · Lucas a oublié de surveiller son manomètre",
    team: 2, marks: [{ d: 5, l: "palier de sécurité", cls: "ok" }],
    steps: [
      { t: 20, d: 18, h: "Le signe « plus d’air »", p: "Lucas arrive vers toi, main à plat, paume vers le bas, en travers de la gorge. Son détendeur ne donne plus rien.", mood: "bad", hud: [air(0, "Manomètre de Lucas"), air(110)] },
      { t: 20.3, d: 18, h: "Tu donnes ton octopus", p: "Tu lui présentes ton <b>détendeur de secours</b> (jaune), embout dans le bon sens. Vous vous tenez par la sangle du gilet, face à face.", mood: "warn" },
      { t: 21, d: 18, h: "Stabiliser, souffler, se regarder", p: "Avant de remonter, vous attendez quelques respirations que Lucas se calme. Signe « OK » ? Signe « on remonte ».", hud: [air(105)] },
      { t: 24, d: 5, h: "Remontée ensemble, lentement", p: "Une seule personne gère la vitesse (toi, avec ton gilet), l’autre purge. Vous consommez <b>à deux sur ton bloc</b> : ≈ 2 × 20 × 2 = 80 L/min à 10 m.", why: "Ta réserve est faite pour ça : arriver au palier avec assez d’air pour deux.", mood: "warn", hud: [air(80)] },
      { t: 27, d: 5, h: "Palier de sécurité si l’air le permet", p: "Avec 70 bar, vous faites un court palier à 5 m. Sinon, vous remontez directement à vitesse lente.", hud: [air(68)] },
      { t: 28, d: 0, h: "Surface", p: "Tu gonfles ton gilet, puis tu gonfles celui de Lucas à la bouche si besoin, et vous signalez au bateau. Au débriefing : manomètre toutes les 5 minutes.", mood: "ok" }
    ],
    retenir: ["Panne d’air : <b>donner l’octopus</b>, se tenir, se calmer, remonter ensemble à vitesse contrôlée.", "La réserve sert à la remontée et à l’imprévu, pas à la balade.", "On annonce <b>mi-pression</b> et <b>réserve</b> au binôme, et on vérifie son manomètre souvent."],
    defi: ["Pourquoi tient-on son binôme par la sangle pendant la remontée en partage d’air ?", "Pour ne pas être séparés (le flexible pourrait s’arracher de la bouche) et contrôler ensemble la vitesse."]
  });

  /* ---------- Environnement ---------- */
  C.situ({
    id: "n2-environnement", m: "environnement", title: "Plonger à l’étale en Bretagne",
    ctx: "Tombant en Bretagne nord · pleine mer à 14 h · marnage 6 m · eau à 15 °C",
    team: 2, noP: true,
    steps: [
      { t: 0, d: 0, h: "Choisir l’heure", p: "Sur ce site à courant, on plonge à l’<b>étale</b>, autour de la pleine mer. Règle des douzièmes : les courants sont faibles en 1re et 6e heure, maximaux en 3e et 4e.", hud: [["Mise à l’eau", "≈ 13 h 45"], ["Courant", "faible", "ok"]] },
      { t: 3, d: 5, h: "Le rouge a disparu", p: "À 5 m, ton parachute rouge paraît déjà brun. L’eau absorbe d’abord le rouge, puis l’orange et le jaune : il reste le bleu-vert.", hud: [["Couleurs", "rouge absorbé"]] },
      { t: 6, d: 12, h: "La thermocline", p: "D’un coup, l’eau passe de 15 à 13 °C : c’est la <b>thermocline</b>. L’eau te refroidit environ 20 fois plus vite que l’air à la même température.", mood: "warn", hud: [["Eau", "13 °C", "warn"]] },
      { t: 15, d: 18, h: "Sur le tombant", p: "Gorgones, éponges, un congre dans un trou. Tu palmes loin de la paroi : un coup de palme casse en une seconde ce qui a poussé en des années. Avec le masque, tout paraît <b>plus gros et plus proche</b>.", hud: [["Vision", "≈ × 4/3"]] },
      { t: 35, d: 10, h: "Le courant reprend", p: "L’étale est finie, les algues se couchent. Comme prévu au briefing, vous rentrez vers le mouillage avant le plus fort du courant.", mood: "warn", hud: [["Courant", "se lève", "warn"]] },
      { t: 42, d: 0, h: "Surface", p: "Le parachute signale la palanquée pendant le palier. Vous rentrez avant que la mer se forme avec la marée descendante.", mood: "ok" }
    ],
    retenir: ["Douzièmes : <b>1, 2, 3, 3, 2, 1</b>. Courants forts en 3e et 4e heures, faibles à l’étale.", "Couleurs : le <b>rouge</b> disparaît en premier. Vision : objets plus gros et plus proches.", "On ne touche rien, on palme loin du fond et des parois."],
    defi: ["Marnage 6 m : combien d’eau monte pendant la 3e heure ?", "3/12 de 6 m = <b>1,5 m</b> (c’est l’une des deux heures où la mer monte le plus)."]
  });

  /* ---------- Ordinateur ---------- */
  C.situ({
    id: "n2-ordi", m: "n2-ordi", title: "Le NDL qui fond sur l’épave",
    ctx: "Épave à 28 m · plongée encadrée PE40 · valeurs d’ordinateur fictives, pour comprendre",
    team: 3, marks: [{ d: 5, l: "palier de sécurité 3 min", cls: "ok" }],
    steps: [
      { t: 4, d: 28, h: "Sur le pont de l’épave", p: "Ton ordinateur affiche <b>NDL 9</b> : dans 9 minutes à cette profondeur, un palier deviendra obligatoire.", hud: [{ g: "ordi", a: "28,1 m", b: "NDL 9 min", c: "" }] },
      { t: 8, d: 28, h: "NDL 5", p: "Le temps sans palier fond vite en profondeur. Tu montres ton écran au guide : il fait signe de monter le long de l’épave.", mood: "warn", hud: [{ g: "ordi", a: "28,4 m", b: "NDL 5 min", c: "" }] },
      { t: 12, d: 16, h: "Plus haut, le NDL remonte", p: "À 16 m, l’azote entre moins vite : le NDL repasse à 18 min. L’ordinateur suit ton <b>profil réel</b>, pas seulement la profondeur maxi.", hud: [{ g: "ordi", a: "16,0 m", b: "NDL 18 min", c: "" }] },
      { t: 25, d: 10, h: "Alarme de vitesse", p: "En lâchant l’épave, tu montes un peu vite : flèches et bip. Tu purges, tu expires, tu te stabilises.", mood: "bad", hud: [{ g: "ordi", a: "10,3 m", b: "NDL 40 min", c: "▲▲▲ TROP VITE", cls: "bad" }] },
      { t: 29, d: 5, h: "Palier de sécurité", p: "3 minutes à 5 m. Dans la palanquée, on suit l’ordinateur <b>le plus pénalisant</b>.", mood: "ok", hud: [{ g: "ordi", a: "5,0 m", b: "STOP 2:15", c: "" }] },
      { t: 32, d: 0, h: "En surface, il calcule encore", p: "Désaturation, intervalle avant la prochaine plongée, interdiction de vol : tu ne l’éteins pas et tu ne le prêtes pas.", hud: [{ g: "ordi", a: "SURF 0:05", b: "DESAT 14 h", c: "NO FLY" }] }
    ],
    retenir: ["<b>NDL</b> = temps restant sans palier obligatoire : on remonte bien avant zéro.", "Alarme de vitesse : ralentir, purger, expirer, se stabiliser.", "Palanquée : on suit l’ordinateur <b>le plus pénalisant</b>. Un ordinateur par plongeur, toute la journée."],
    defi: ["Ton ordinateur affiche NDL 3 à 20 m. Que fais-tu ?", "Tu préviens ton binôme et vous remontez vers moins profond tout de suite : le NDL va remonter. On n’attend pas zéro."]
  });
})();
