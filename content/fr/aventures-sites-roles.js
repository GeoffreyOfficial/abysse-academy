/* =====================================================================
   Abysse Academy 2.15 · aventures « jeu vidéo »
   - Sites de plongée (mer, tombant, épave, grotte, dérive, lac, fosse) :
     décor, couleurs et risques propres (C.awSites).
   - Rôles à jouer (C.awRoles) : plongeur autonome, encadré, guide de
     palanquée, directeur de plongée… avec leurs responsabilités.
   - Événements rares (C.awEvents) : tirés au hasard pendant une partie
     (rencontre, orage, panne d'ordinateur…), à collectionner.
   - Cinq nouvelles aventures N2 qui utilisent les nouveautés du moteur :
     plongeur en difficulté en direct (rescue), chaîne de conséquences
     (choix « slip » + flag, scène « when » / « cause »), dialogues (talk,
     say) et embranchements (bon choix « br »).
   Personnages et lieux inventés. Règles : Code du sport et cursus FFESSM
   (N2 : autonome 20 m, encadré 40 m ; DP en exploration : au moins N5).
   ===================================================================== */
(function () {
  "use strict";
  const C = AA.content;
  AA.i18n.add("fr", {
    "aw2.rare": "Événement rare", "aw.ph.ev": "Événement rare", "aw2.live": "En direct", "aw2.thermo": "Thermocline", "aw2.me": "Toi",
    "aw2.site": "Site", "aw2.role": "Ton rôle", "aw2.fLive": "Secours en direct", "aw2.fTalk": "Dialogues", "aw2.fChain": "Chaîne de conséquences", "aw2.fChainV": "possible",
    "aw2.briefEv": "Parfois, un événement rare surgit : chaque partie est différente.",
    "aw2.slipT": "C’est noté.", "aw2.slipS": "La plongée continue… On verra bien si ce choix a des suites.", "aw2.slipChip": "a eu des suites plus tard",
    "aw2.causeT": "Conséquence d’un choix", "aw2.causeS": "Plus tôt, tu as choisi : « {t} ». Voilà ce que ça donne.",
    "aw2.chainT": "Chaîne de conséquences", "aw2.chainLater": "Plus tard :",
    "aw2.evDeb": "Événement rare vécu : {t}. Il rejoint ta collection.",
    "aw2.resTag": "Secours", "aw2.resIntro": "{n} gestes à faire dans le bon ordre, avant la fin du chrono. Un piège ou un geste trop tôt : −4 s.",
    "aw2.resGo": "Intervenir", "aw2.stepQ": "?", "aw2.stepOk": "Bien. Et maintenant ?", "aw2.tooSoon": "Pas encore : il y a plus urgent avant ce geste.",
    "aw2.speed": "Vitesse", "aw2.gilet": "Gilets", "aw2.purge": "Purger", "aw2.infl": "Gonfler",
    "aw2.ascHelp": "Maintiens Purger ou Gonfler (clavier : P ou Espace, G). En montant, l’air des gilets se dilate : purge pour rester sous 15 m/min.",
    "aw2.ascGo": "Remontée contrôlée : garde la vitesse dans la zone verte jusqu’à la surface.",
    "aw2.ascOk": "Remontée maîtrisée. Vous êtes en surface.", "aw2.ascBad": "remontée trop rapide", "aw2.ascBadE": "Remontée trop rapide : l’air des gilets s’est dilaté sans que tu purges assez. Risque de surpression pulmonaire et d’accident de désaturation.",
    "aw2.resOk": "Intervention réussie", "aw2.resBad": "Intervention à revoir", "aw2.resTo": "Trop tard : le chrono est écoulé.",
    "aw2.resTime": "Temps de réaction : {s} s", "aw2.resErr": "Gestes de trop ou pièges : {n}", "aw2.resAsc": "Vitesse maxi : {v} m/min, {f} s au-dessus de 15 m/min",
    "aw2.resOrder": "Les bons gestes, dans l’ordre", "aw2.resPick": "{n} faux geste(s), {s} s",
    "aw2.vicK": "Plongée réussie",
    "aw2.colT": "Collection des aventures", "aw2.colS": "Médailles, sites explorés, rôles joués, événements rares et meilleurs profils.",
    "aw2.colHero": "Ta collection", "aw2.colHeroS": "{n} médailles · {s} sites sur {S} · {e} événements rares",
    "aw2.compass": "Boussole des sites", "aw2.compassS": "Un secteur s’allume quand tu finis une aventure sur ce site.",
    "aw2.map": "Carte des aventures", "aw2.medals": "Médailles et meilleurs profils", "aw2.roles": "Rôles joués", "aw2.events": "Événements rares", "aw2.eventsS": "{n} sur {t} vécus. Ils surgissent au hasard pendant les aventures.",
    "aw2.resc": "Plongeurs secourus en direct : {n}", "aw2.none": "Pas encore joué", "aw2.best": "Meilleur : {p} %", "aw2.unknown": "Encore inconnu", "aw2.rolesN": "{n} aventure(s) finie(s)",
    "aw2.siteN": "{n}/{t}"
  });

  /* ---------- Sites ---------- */
  C.awSites = {
    mer: { label: "Pleine mer", short: "Mer", icon: "wave", risks: ["houle", "courant", "bateaux"] },
    tombant: { label: "Tombant", icon: "gauge", risks: ["profondeur qui file", "pas de fond pour se repérer"] },
    epave: { label: "Épave", icon: "shield", risks: ["tôles coupantes", "filets", "pénétration interdite"] },
    grotte: { label: "Grotte", icon: "eye", risks: ["obscurité", "plafond", "vase qui trouble l’eau"] },
    derive: { label: "Dérive", icon: "compass", risks: ["courant fort", "palanquée dispersée", "bateau qui suit"] },
    lac: { label: "Lac", icon: "flag", risks: ["eau froide", "givrage", "visibilité faible"] },
    fosse: { label: "Fosse", icon: "target", risks: ["profondeur constante", "pas de décor pour se distraire"] }
  };
  /* ---------- Rôles ---------- */
  C.awRoles = {
    bapt: { label: "Baptisé", short: "Baptême", icon: "sparkle", duty: ["Tu découvres la plongée : ton moniteur s’occupe de tout.", "Tu lui dis tout de suite si quelque chose ne va pas."] },
    enc1: { label: "Plongeur encadré (N1)", short: "Encadré N1", icon: "users", duty: ["Tu plonges avec un guide, jusqu’à 20 m.", "Tu restes près de lui et tu lui signales ton air."] },
    auto: { label: "Plongeur autonome (N2)", short: "Autonome N2", icon: "compass", duty: ["Tu plonges sans guide avec ton binôme, jusqu’à 20 m.", "Tu respectes les consignes du DP : profondeur, durée, heure de sortie.", "Tu veilles sur ton binôme : air, paliers, signes."] },
    enc: { label: "Plongeur encadré (N2)", short: "Encadré N2", icon: "users", duty: ["Tu plonges avec un guide de palanquée, jusqu’à 40 m.", "Tu restes près de lui et tu lui annonces ton air aux repères qu’il a donnés.", "Tu surveilles tes équipiers et toi-même : narcose, froid, essoufflement."] },
    gp: { label: "Guide de palanquée (N4)", short: "Guide", icon: "users", duty: ["Tu conduis la palanquée et tu en es responsable sous l’eau.", "Tu appliques les consignes du DP et tu décides du demi-tour.", "Tu surveilles l’air, la profondeur et l’état de chacun."] },
    dp: { label: "Directeur de plongée", short: "DP", icon: "plan", duty: ["Tu organises la plongée : palanquées, consignes, horaires.", "Tu as le matériel de secours à bord : oxygène, trousse, moyen d’alerte.", "Tu déclenches les secours et tu remplis la fiche de sécurité."] },
    n3: { label: "Plongeur autonome (N3)", short: "Autonome N3", icon: "compass", duty: ["Tu plonges en autonomie jusqu’à 60 m, sur décision du DP.", "Tu planifies ton gaz et ta décompression."] },
    secu: { label: "Secouriste (RIFAP)", short: "Secouriste", icon: "buoy", duty: ["Tu sors la victime de l’eau et tu fais le bilan.", "Tu donnes l’oxygène et tu alertes les secours."] },
    init: { label: "Initiateur (E1)", short: "Initiateur", icon: "teach", duty: ["Tu enseignes en piscine et jusqu’à 6 m.", "Tu sécurises tes élèves avant tout."] },
    mon: { label: "Moniteur (E2)", short: "Moniteur", icon: "teach", duty: ["Tu enseignes jusqu’à 20 m.", "Tu évalues et tu valides des compétences."] },
    nx: { label: "Plongeur Nitrox", short: "Nitrox", icon: "mol", duty: ["Tu analyses ton mélange avant de plonger.", "Tu respectes ta profondeur maximale d’utilisation."] }
  };
  /* Sites et rôles des aventures existantes */
  const TAG = { "bapt-mer": ["mer", "bapt"], "n1-mer": ["mer", "enc1"], "anse": ["tombant", "auto"], "n2-courant": ["derive", "auto"], "n2-guidee": ["tombant", "enc"],
    "n2-moines": ["tombant", "auto"], "n2-epave": ["epave", "enc"], "n3-tombant": ["tombant", "n3"], "n4-guide": ["mer", "gp"], "e1-piscine": ["fosse", "init"], "e2-mer": ["mer", "mon"],
    "rifap-port": ["mer", "secu"], "nx-epave": ["epave", "nx"] };
  const roleOf = r => /baptis/i.test(r) ? "bapt" : /guide/i.test(r) ? "gp" : /directeur|DP/.test(r) ? "dp" : /secour|RIFAP/i.test(r) ? "secu" : /initiateur/i.test(r) ? "init" : /moniteur/i.test(r) ? "mon" : /nitrox/i.test(r) ? "nx" : /N3/.test(r) ? "n3" : /N1/.test(r) ? "enc1" : /encadr/i.test(r) ? "enc" : "auto";
  const tagAll = () => C.stories.forEach(s => { const g = TAG[s.id]; if (!s.site) s.site = g ? g[0] : "mer"; if (!s.roleK) s.roleK = g ? g[1] : roleOf(s.role || ""); });

  const O = (t, e, m, go, x) => Object.assign({ t, ok: 1, e, m, go }, x || {});
  const X = (t, e, m, go, x) => Object.assign(go ? { t, ok: 0, e, m, go } : { t, ok: 0, e, m }, x || {});
  /* Petite erreur qui ne se voit pas tout de suite : elle reviendra plus tard. */
  const SL = (t, e, m, go, flag, x) => Object.assign({ t, ok: 0, e, m, go, slip: 1, flag }, x || {});
  const K = (a, unit, e, m, go, hint, tol) => ({ a, unit, e, m, go, hint, tol });

  /* ---------- Événements rares ---------- */
  C.awEvents = [
    { id: "dauphins", kind: "Rencontre", icon: "fish", title: "Des dauphins !", sites: ["mer", "derive", "tombant", "epave"],
      node: { scene: "Un sifflement aigu, puis trois dauphins passent à quelques mètres de vous.", q: "Que fais-tu ?",
        choices: [
          X("Je palme vite derrière eux pour les suivre au large.", "Tu t’éloignes de ta palanquée et tu t’essouffles. Les animaux ne se poursuivent pas.", "environnement"),
          O("Je reste avec ma palanquée et je les regarde passer, sans les poursuivre.", "On profite du spectacle sans les déranger ni quitter sa palanquée : c’est eux qui décident de s’approcher.", "environnement", "_"),
          X("Je remonte de quelques mètres pour mieux les voir passer.", "Monter et descendre pour un animal, c’est un profil en yo-yo : mauvais pour la désaturation. Et tu quittes ta palanquée.", "deco") ] } },
    { id: "orage", kind: "Météo", icon: "bolt", title: "Orage en surface", sites: ["mer", "derive", "tombant", "epave", "lac", "grotte"],
      node: { scene: "Un grondement sourd traverse l’eau, la lumière baisse d’un coup. Puis le signal de rappel convenu au briefing.", q: "Que faites-vous ?",
        choices: [
          X("On remonte le plus vite possible pour rejoindre le bateau.", "Une remontée rapide expose à la surpression pulmonaire et à l’accident de désaturation. On remonte vite… mais à la bonne vitesse.", "accidents"),
          X("On reste au fond, à l’abri, jusqu’à ce que l’orage passe.", "Le rappel du DP veut dire : on revient. Rester au fond, c’est consommer son air et inquiéter tout le bateau.", "regles"),
          O("On interrompt la plongée et on remonte à vitesse normale, paliers compris.", "Signal de rappel = fin de plongée pour tout le monde. On remonte sans précipitation, en respectant vitesse et paliers.", "pa20", "_") ] } },
    { id: "ordi", kind: "Panne", icon: "watch", title: "Ton ordinateur s’éteint", sites: null,
      node: { scene: "Ton ordinateur clignote, puis l’écran devient noir. Plus de profondeur ni de durée.", q: "Que fais-tu ?",
        choices: [
          O("Je préviens mon équipier, on remonte avec son ordinateur, paliers compris.", "Sans ordinateur, la plongée s’arrête : tu remontes avec ton équipier en suivant le sien (vitesse et paliers), puis tu ne replonges pas de la journée.", "n2-ordi", "_"),
          X("Je continue la plongée en restant toujours à côté de mon équipier.", "Une plongée sans tes instruments ne se continue pas : on la termine, en suivant l’ordinateur de ton équipier.", "n2-ordi"),
          X("Je tape sur l’écran et j’attends au fond qu’il se rallume.", "Pendant ce temps, l’azote s’accumule et tu ne sais plus où tu en es. On remonte avec l’équipier.", "n2-ordi") ] } },
    { id: "filet", kind: "Imprévu", icon: "shield", title: "Pris dans un fil de pêche", sites: ["epave", "mer", "tombant", "lac"],
      node: { scene: "En longeant le fond, un fil de pêche s’accroche à ta robinetterie. Tu es retenu.", q: "Que fais-tu ?",
        choices: [
          X("Je tire d’un coup sec pour m’arracher au fil.", "Tirer resserre le fil et peut arracher un flexible. On s’arrête et on se fait aider.", "materiel"),
          X("J’enlève mon gilet pour me dégager plus facilement.", "Retirer son gilet sous l’eau, c’est risquer de perdre son air et sa flottabilité. Ton équipier peut t’aider.", "materiel"),
          O("Je m’arrête, j’appelle mon équipier qui me dégage, au couteau s’il le faut.", "Calme d’abord : on s’immobilise, l’équipier voit ce que tu ne vois pas dans ton dos et coupe le fil si besoin. Le couteau est fait pour ça.", "materiel", "_") ] } },
    { id: "bateau", kind: "Imprévu", icon: "sound", title: "Un moteur au-dessus de vous", sites: ["mer", "derive", "tombant", "epave", "lac"], zone: "rem",
      node: { scene: "Pendant la remontée, un bruit de moteur grandit au-dessus de vous.", q: "Que faites-vous ?",
        choices: [
          X("On fait surface tout de suite, pour que le pilote nous voie.", "C’est exactement ce qu’il ne faut pas : une hélice ne voit pas un plongeur. On attend que le bruit s’éloigne.", "pa20"),
          O("On reste sous la surface, on attend que le bruit s’éloigne, puis on sort en regardant au-dessus.", "On ne sort jamais sous un moteur. On attend, on fait un tour d’horizon en montant, bras tendu au-dessus de la tête.", "pa20", "_"),
          X("On fait de grands gestes vers le bateau depuis le palier.", "Le pilote ne vous voit pas sous l’eau. Restez sous la surface jusqu’à ce que le bruit s’éloigne.", "pa20") ] } },
    { id: "meduses", kind: "Rencontre", icon: "wave", title: "Un banc de méduses", sites: ["mer", "derive"],
      node: { scene: "Un nuage de petites méduses mauves dérive juste devant vous.", q: "Que fais-tu ?",
        choices: [
          X("Je les écarte avec les mains pour passer au milieu.", "Leurs filaments piquent, même à travers des gants fins. On ne les touche pas.", "environnement"),
          X("Je fonce à travers le banc, ça ira plus vite.", "Le visage et les mains sont exposés : tu risques des brûlures. On contourne.", "environnement"),
          O("Je fais signe à mon équipier et on les contourne par en dessous.", "On les évite sans les toucher. Si tu es piqué, on rince à l’eau de mer, sans frotter, et on en parle au DP.", "environnement", "_") ] } },
    { id: "merou", kind: "Rencontre", icon: "fish", title: "Un mérou géant", sites: ["tombant", "epave", "mer"],
      node: { scene: "Un mérou énorme sort de son trou et te fixe, immobile.", q: "Que fais-tu ?",
        choices: [
          O("Je reste à distance, calme, sans le toucher ni le nourrir.", "On observe sans déranger : ni contact, ni nourriture. C’est une espèce protégée en Méditerranée.", "environnement", "_"),
          X("Je lui tends la main doucement pour qu’il s’approche.", "Toucher un animal le stresse et peut abîmer son mucus protecteur. On ne touche pas.", "environnement"),
          X("Je regarde dans son trou s’il y en a d’autres.", "Mettre la tête ou la main dans un trou, c’est déranger l’animal et risquer une morsure. On reste à distance.", "environnement") ] } },
    { id: "courant", kind: "Météo", icon: "compass", title: "Le courant forcit", sites: ["derive", "tombant", "mer", "epave"],
      node: { scene: "D’un coup, le courant forcit : tu palmes sans avancer.", q: "Que faites-vous ?",
        choices: [
          X("On palme fort contre le courant pour rester sur le site.", "Lutter contre le courant, c’est s’essouffler et vider son bloc. On s’abrite et on adapte la plongée.", "accidents"),
          O("On se rapproche du fond, à l’abri du relief, et on fait demi-tour avec lui.", "Près du fond, le courant est plus faible. On repart dans son sens, on surveille l’air : la plongée sera plus courte.", "environnement", "_"),
          X("On se laisse emporter en pleine eau, le bateau nous retrouvera.", "Loin du site et du mouillage, la palanquée risque de se disperser et le bateau de vous perdre. On reste près du fond.", "environnement") ] } },
    { id: "lampe", kind: "Panne", icon: "bulb", title: "Ta lampe faiblit", sites: ["epave", "lac"],
      node: { scene: "Le faisceau de ta lampe jaunit et faiblit de seconde en seconde.", q: "Que fais-tu ?",
        choices: [
          X("Je continue avec ce qu’il reste, elle tiendra bien encore un peu.", "Une lampe qui faiblit finit par s’éteindre au pire moment. On passe sur la lampe de secours et on prévient.", "materiel"),
          O("Je passe sur ma lampe de secours et je préviens ma palanquée.", "Deux lampes, c’est fait pour ça. On prévient, et la palanquée décide de raccourcir si besoin.", "materiel", "_"),
          X("Je l’éteins et la rallume plusieurs fois pour la relancer.", "Ça ne recharge rien et tu restes dans le noir par moments. Lampe de secours, et on prévient.", "materiel") ] } }
  ];

  /* ---------- 1. La fosse de 20 m : Malik panique (secours en direct) ---------- */
  const panic = {
    time: 40, m: "accidents",
    e: "Un plongeur essoufflé respire vite et court : le gaz carbonique s’accumule, il a l’impression de manquer d’air et veut monter d’un coup. On le contrôle face à face, on lui fait expirer à fond pour casser l’essoufflement, puis on le remonte en gérant les gilets à vitesse lente. En surface : flottabilité d’abord, puis signe de détresse.",
    steps: [
      { t: "Lui faire face et capter son regard", ok: "Il te voit. Il n’est plus seul." },
      { t: "Le saisir fermement par son gilet", ok: "Tu le tiens : il ne partira pas en flèche vers la surface." },
      { t: "Lui faire signe d’expirer à fond, lentement", ok: "Il souffle. L’essoufflement commence à céder." },
      { t: "Le remonter en gérant nos gilets", asc: 1 },
      { t: "En surface : gonfler son gilet", ok: "Sa tête reste hors de l’eau." },
      { t: "Faire le signe de détresse vers le bord", ok: "Léna a vu. Elle arrive." } ],
    traps: [
      { t: "Lui donner mon détendeur de secours", e: "Il a de l’air : son problème, c’est l’essoufflement (trop de gaz carbonique). Il lui faut expirer, pas un autre détendeur." },
      { t: "Le lâcher pour aller chercher Léna", e: "On ne laisse jamais seul un plongeur en difficulté. Tu restes avec lui." },
      { t: "Gonfler son gilet à fond pour qu’il monte", e: "Une remontée sans contrôle, c’est le risque de surpression pulmonaire et d’accident de désaturation." } ]
  };
  C.addStory({
    id: "n2-fosse", world: "n2", role: "Plongeur autonome (N2)", site: "fosse", roleK: "auto", icon: "buoy", xp: 130, lim: 20,
    title: "La fosse de 20 m", sub: "Entraînement à l’autonomie. Ton binôme a mal dormi… et il va paniquer. À toi d’intervenir, en direct.",
    unlock: null, start: "f1", cast: { lena: "Léna, directrice de plongée", malik: "Malik, ton binôme N2" },
    nodes: {
      f1: { depth: 0, air: 200, scene: "Bord de la fosse, 19 h. L’eau est à 28 °C.",
        talk: [["lena", "Entraînement autonomie : 20 m maximum, 30 minutes, vous sortez à 50 bar."], ["malik", "J’ai mal dormi et j’ai couru depuis le parking… Mais ça va aller, on y va !"]],
        q: "Que réponds-tu à Malik ?",
        choices: [
          SL("Ça ira : tu récupéreras tranquillement pendant la descente.", "Fatigue et effort juste avant de plonger favorisent l’essoufflement. Il fallait en parler à Léna et prévoir une plongée calme.", "accidents", "f2", "tired", { say: ["malik", "Carrément. Allez, on se met à l’eau !"] }),
          O("On en parle à Léna, et on prévoit une plongée calme, sans effort.", "Fatigue et effort avant de plonger favorisent l’essoufflement. Le DP doit le savoir : c’est lui qui adapte la plongée.", "accidents", "f2", { say: ["lena", "Merci de me le dire. Restez tranquilles, et au moindre doute, vous remontez."] }),
          X("Respire plus vite pendant cinq minutes, ça va te réveiller.", "Respirer vite et court, c’est justement le début de l’essoufflement. On le dit au DP et on reste calme.", "accidents") ] },
      f2: { depth: 0, air: 200, scene: "Vous vous équipez. Malik a un bloc de 15 L à 200 bar.", who: "malik", text: "En surface, je consomme 25 L/min. Combien à 20 m ?",
        q: "Sa consommation au fond de la fosse, à 20 m ?",
        calc: K(75, "L/min", "À 20 m, la pression absolue est de 3 bar : 25 × 3 = 75 L/min. S’il s’essouffle, ce sera bien plus : son bloc se viderait encore plus vite.", "mariotte", "f3",
          "Consommation au fond = consommation en surface × pression absolue (1 + 20/10).") },
      f3: { depth: 8, air: 190, scene: "Descente le long du mur de la fosse. Malik palme fort pour descendre plus vite.", q: "Que fais-tu ?",
        choices: [
          X("Je le suis au même rythme pour ne pas le perdre de vue.", "Palmer fort pour descendre, c’est un effort inutile qui essouffle. Il faut le ralentir.", "accidents"),
          X("Je vide mon gilet à fond pour descendre plus vite que lui.", "Tu risques de couler trop vite et de rater tes oreilles. On descend calmement, ensemble.", "archimede"),
          O("Je lui fais signe de ralentir et de se laisser couler au gilet.", "On descend sans effort : le gilet et le poumon ballast font le travail. Moins d’effort, moins d’essoufflement.", "accidents", "f4") ] },
      f4: { depth: 16, air: 170, scene: "16 m. Malik respire vite, ses bulles sortent en continu.", q: "Quel signe lui fais-tu d’abord ?",
        choices: [
          O("Le signe « ça ne va pas ? », en me plaçant face à lui.", "On demande d’abord ce qui ne va pas, face à face, pour voir son regard et sa réponse.", "accidents", "f5"),
          X("Le signe « on remonte », et je commence à monter.", "Avant de remonter, il faut savoir ce qui se passe et rester avec lui : s’il panique, il ne te suivra pas calmement.", "accidents"),
          X("Le signe « ok », pour lui montrer que tout va bien.", "Il n’a pas l’air d’aller bien : on demande « ça ne va pas ? » plutôt que d’affirmer que tout va bien.", "accidents") ] },
      f5: { depth: 18, air: 150, scene: "18 m. Les yeux de Malik s’écarquillent. Il montre la surface : il veut monter, tout de suite.", when: { tired: "f5x" },
        q: "Malik panique. Interviens !", rescue: Object.assign({}, panic, { go: "f6" }) },
      f5x: { depth: 19, air: 145, cause: "tired", inc: 1, scene: "19 m. Fatigué depuis le départ, Malik a craqué plus vite : il cherche déjà à arracher son détendeur.",
        q: "Malik panique, et vite. Interviens !", rescue: Object.assign({}, panic, { time: 32, go: "f6" }) },
      f6: { depth: 0, air: 130, scene: "En surface, au bord. Malik reprend son souffle. Léna arrive.", q: "Que dis-tu à Léna ?",
        choices: [
          X("Rien de grave : on se change et on n’en parle plus.", "Un incident se raconte toujours au DP : c’est lui qui décide de la surveillance, et ça sert à tout le club.", "regles"),
          O("Malik s’est essoufflé à 18 m : remontée contrôlée, sans palier.", "On dit tout au DP : profondeur, ce qui s’est passé, la vitesse, le palier sauté. Il surveille Malik et donne l’oxygène si des signes apparaissent.", "accidents", "f7"),
          X("Il va mieux : on redescend finir les trente minutes prévues.", "Après un incident, la plongée est finie. Et Malik doit être surveillé.", "accidents") ] },
      f7: { end: true, title: "Malik est sauf", text: "Léna le surveille vingt minutes : aucun signe inquiétant. « Tu as fait exactement ce qu’il fallait », dit-elle.",
        learn: ["Fatigue et effort avant la plongée : on le dit au DP.", "Essoufflement : face à face, on tient, on fait expirer à fond.", "Remontée contrôlée : l’air des gilets se dilate, on purge (Mariotte).", "Tout incident se raconte au DP."] }
    }
  });

  /* ---------- 2. La dérive du Cap Corbeau ---------- */
  C.addStory({
    id: "n2-derive", world: "n2", role: "Plongeur encadré à 30 m (N2)", site: "derive", roleK: "enc", icon: "compass", xp: 130, lim: 30,
    title: "La dérive du Cap Corbeau", sub: "Le courant vous porte le long du cap. Deux kilos de trop au départ peuvent tout compliquer au palier…",
    unlock: null, start: "d1", cast: { marc: "Marc, directeur de plongée", yanis: "Yanis, guide de palanquée (N4)", clara: "Clara, ta binôme N2" },
    nodes: {
      d1: { depth: 0, air: 200, scene: "Sur le bateau, au large du Cap Corbeau. Courant d’un nœud annoncé.",
        talk: [["marc", "Dérive le long du cap : 30 m maximum, 45 minutes. Le bateau suit vos bulles et le parachute de Yanis."], ["clara", "Je prends deux kilos de plus pour descendre vite dans le courant. Tu en veux aussi ?"]],
        q: "Que réponds-tu à Clara ?",
        choices: [
          X("J’en prends deux de moins : je remonterai plus facilement au palier.", "Sous-lesté, tu risques de ne pas tenir ton palier en fin de plongée, quand le bloc s’est allégé de plusieurs kilos d’air.", "archimede"),
          SL("Oui, deux kilos de plus, c’est plus sûr dans le courant.", "Trop lourd, tu compenses avec plus d’air dans le gilet : ce volume varie avec la profondeur (Mariotte), et la stabilisation devient difficile, surtout au palier.", "archimede", "d2", "lest", { say: ["clara", "Super, on va descendre comme des pierres !"] }),
          O("Non : je garde mon lestage habituel, vérifié à l’équilibre.", "Le bon lestage se vérifie à l’équilibre en surface, bloc presque vide en tête. On ne l’alourdit pas pour descendre plus vite.", "archimede", "d2", { say: ["clara", "Bon… je garde le mien aussi, alors."] }) ] },
      d2: { depth: 0, air: 200, scene: "Le bateau se place en amont du cap.", who: "yanis", text: "Tout le monde est prêt ? On y va.", q: "Comment vous mettez-vous à l’eau ?",
        choices: [
          X("Chacun bascule quand il est prêt, on se retrouve au fond.", "Dans le courant, ceux qui attendent en surface sont emportés. Voyons…", "environnement", "d2bad"),
          O("Ensemble, au signal de Yanis, et on descend sans attendre.", "En dérive, mise à l’eau groupée et descente immédiate : sinon le courant disperse la palanquée avant même la descente.", "environnement", "d3"),
          X("On s’attend en surface, gilets gonflés, pour se regrouper.", "Pendant que vous attendez, le courant vous emporte loin du site. On descend tout de suite, ensemble.", "environnement") ] },
      d2bad: { depth: 0, end: true, bad: true, retry: "d2", title: "Palanquée dispersée", text: "Clara a basculé une minute après toi : le courant l’a déjà emportée à cinquante mètres. Marc annule la plongée et récupère tout le monde au bateau.",
        why: "En dérive, la mise à l’eau est groupée et la descente immédiate. Sinon le courant sépare la palanquée.", learn: ["Dérive : mise à l’eau groupée, au signal.", "Descente immédiate, sans attendre en surface."] },
      d3: { depth: 15, air: 185, scene: "Descente dans le bleu. Le courant vous pousse, la vitesse augmente.", q: "Que fais-tu avec ton gilet ?",
        choices: [
          O("J’injecte un peu d’air, par petites touches, pour rester à hauteur de Yanis.", "En descendant, l’air du gilet se comprime : on en remet peu à peu pour garder une descente contrôlée.", "archimede", "d4"),
          X("Je laisse faire et je purgerai tout une fois au fond.", "Sans air dans le gilet, tu coules de plus en plus vite : risque de dépasser la profondeur et de rater tes oreilles.", "archimede"),
          X("Je palme vers le haut pour freiner la descente.", "Palmer pour compenser, c’est s’essouffler. C’est le gilet qui doit te stabiliser.", "accidents") ] },
      d4: { depth: 28, air: 165, scene: "28 m. Tu t’es stabilisé avec 2 L d’air dans ton gilet.", q: "Si tu remontais à 8 m sans purger, quel volume d’air aurait ton gilet ?",
        calc: K(4.2, "L", "À 28 m, 3,8 bar ; à 8 m, 1,8 bar. P × V reste constant : 3,8 × 2 = 7,6, et 7,6 ÷ 1,8 ≈ 4,2 L : plus du double. C’est pour ça qu’on purge en remontant !", "mariotte", "d5",
          "P1 × V1 = P2 × V2. Pression absolue = 1 + profondeur / 10.", .3) },
      d5: { depth: 26, air: 145, scene: "Le long du cap, le courant forcit. Derrière toi, Clara palme fort et décroche.", q: "Que fais-tu ?",
        choices: [
          X("Je rejoins Yanis devant : Clara nous rattrapera avec le courant.", "On ne laisse pas un équipier décrocher : dans le courant, l’écart grandit vite et la palanquée se disperse.", "pa20"),
          X("Je lui fais signe de palmer plus fort pour suivre.", "Palmer fort à 26 m, c’est l’essoufflement assuré. Il faut prévenir le guide.", "accidents"),
          O("Je reste avec Clara et j’alerte Yanis en lui montrant qu’elle peine.", "On reste groupés et le guide est prévenu : c’est lui qui adapte la plongée (plus près du fond, plus court).", "pa20", "d6") ] },
      d6: { depth: 20, air: 120, scene: "Yanis vous regroupe à l’abri d’un rocher. Il écrit sur son ardoise.", who: "yanis", text: "« Remontée dans 5 min. Vos pressions ? » Clara montre 90 bar.", q: "Que fais-tu ?",
        choices: [
          O("Je montre mes 120 bar, puis je lui désigne Clara, déjà sous 100 bar.", "Chacun annonce son air, et on veille sur l’autre : c’est le plus bas qui fixe le retour de la palanquée.", "pa20", "d7"),
          X("Je fais le signe « ok » sans regarder mon manomètre.", "« Ok » ne veut rien dire pour le guide : il lui faut ta pression réelle pour décider.", "pa20"),
          X("Je montre mes 120 bar : Clara annoncera son air elle-même.", "En palanquée, chacun veille aussi sur l’autre. Clara est passée sous 100 bar : ça change la décision de Yanis.", "pa20") ] },
      d7: { depth: 3, air: 85, scene: "Palier de sécurité à 3 m sous le parachute de Yanis. La houle fait danser le bout.", when: { lest: "d7x" }, q: "Comment tiens-tu ton palier ?",
        choices: [
          X("Je m’accroche fort au bout du parachute pour ne pas bouger.", "Tirer sur le bout fait plonger le parachute et gêne Yanis. On se stabilise seul, au gilet et au poumon.", "archimede"),
          O("Je me stabilise au gilet et à la respiration, près du bout, sans le tirer.", "Au palier, on reste stable à la bonne profondeur grâce au gilet et au poumon ballast, sans tirer sur le parachute.", "archimede", "d8"),
          X("Je monte à 1 m pour voir si le bateau arrive.", "Le palier se fait à 3 m pendant toute sa durée. Le bateau suit le parachute : il saura où vous êtes.", "deco") ] },
      d7x: { depth: 3, air: 80, cause: "lest", inc: 1, scene: "Palier à 3 m. Avec tes deux kilos de trop, tu coules : 4 m, 5 m… Ton gilet est déjà bien gonflé.", q: "Que fais-tu ?",
        choices: [
          X("Je m’accroche au bout de Yanis pour tenir ma profondeur.", "Tu entraînes le parachute vers le fond et toute la palanquée avec. Corrige au gilet.", "archimede"),
          X("Je palme fort vers le haut jusqu’à la fin du palier.", "Tu t’essouffles et ta profondeur fait le yo-yo. Une petite injection au gilet suffit.", "accidents"),
          O("J’injecte par petites touches, je me cale à 3 m et je surveille mon ordinateur.", "Trop lourd, on compense au gilet, doucement : près de la surface, chaque touche d’air compte double. Et au retour, on revoit son lestage.", "archimede", "d8") ] },
      d8: { depth: 0, air: 75, scene: "Surface. Clapot. Le bateau approche.", q: "Que faites-vous en surface ?",
        choices: [
          X("Je nage vers l’échelle tout de suite pour monter en premier.", "Le bateau approche : nager vers lui, c’est risquer l’hélice. On attend groupés le signal du pilote.", "pa20"),
          O("Gilets gonflés, groupés, on attend le signal du pilote pour approcher.", "En surface : flottabilité, palanquée groupée, et on attend que le pilote ait coupé l’hélice et fasse signe d’approcher.", "pa20", "d9"),
          X("Je retire mon détendeur et je cale mon masque sur le front.", "Avec du clapot, on garde masque et détendeur (ou tuba) jusqu’au bateau : une vague suffit pour boire la tasse.", "materiel") ] },
      d9: { end: true, title: "Belle dérive", text: "Marc vous récupère tous les trois. « Quel courant aujourd’hui ! Bien joué, la palanquée. »",
        learn: ["Dérive : mise à l’eau groupée, descente immédiate.", "Le bon lestage se vérifie à l’équilibre, pas pour descendre vite.", "Le plus bas en air fixe le retour de la palanquée.", "En surface : groupés, on attend le signal du pilote."] }
    }
  });

  /* ---------- 3. La grotte des Échos ---------- */
  C.addStory({
    id: "n2-grotte", world: "n2", role: "Plongeur encadré (N2)", site: "grotte", roleK: "enc", icon: "eye", xp: 130, lim: 20,
    title: "La grotte des Échos", sub: "Une grande salle ouverte des deux côtés, à 15 m. Une lampe oubliée peut te laisser dans le noir…",
    unlock: null, start: "g1", cast: { ines: "Inès, guide de palanquée (N4)", sam: "Sam, ton binôme N2" },
    nodes: {
      g1: { depth: 0, air: 200, scene: "Sur le bateau, devant la falaise.",
        talk: [["ines", "La grotte des Échos : une salle à 15 m, ouverte des deux côtés. On voit toujours la lumière de la sortie. Chacun prend une lampe principale et une lampe de secours."], ["sam", "Moi je prends juste ma grosse lampe. La petite, elle ne sert jamais."]],
        q: "Et toi ?",
        choices: [
          X("Aucune lampe : avec deux sorties, la lumière du jour suffit.", "Au fond d’une grotte, la lumière du jour ne suffit pas pour voir le relief ni ton manomètre. Et c’est une consigne d’Inès.", "materiel"),
          O("Ma lampe principale ET ma lampe de secours, chargées.", "Dans une cavité, une lampe peut lâcher : la lampe de secours n’est pas un luxe, c’est la consigne de sécurité.", "materiel", "g2", { say: ["sam", "Bon, d’accord… je vais chercher la mienne aussi."] }),
          SL("Comme Sam : une bonne lampe principale, ça suffit.", "Dans une grotte, une lampe peut lâcher : la lampe de secours est obligatoire, c’était la consigne d’Inès.", "materiel", "g2", "nolamp", { say: ["sam", "Voilà ! On voyage léger."] }) ] },
      g2: { depth: 0, air: 200, scene: "Briefing d’Inès devant la carte du site.", q: "Dans la grotte, comment se déplace la palanquée ?",
        choices: [
          X("Chacun explore à son rythme : la salle n’est pas si grande.", "Dans une grotte, on ne se disperse jamais : on reste groupés derrière le guide.", "pa20"),
          O("En file derrière Inès, la sortie toujours en vue, sans toucher le fond.", "On suit le guide, on garde la lumière de la sortie en vue et on ne touche pas le fond pour ne pas soulever la vase.", "pa20", "g3"),
          X("On peut aller au fond de la galerie si on a assez d’air.", "Au-delà de la zone où l’on voit la sortie, c’est de la plongée souterraine : une autre formation, un autre matériel.", "regles") ] },
      g3: { depth: 12, air: 185, scene: "Entrée de la grotte, 12 m. Le fond est couvert d’une vase très fine.", q: "Comment palmes-tu ?",
        choices: [
          X("Grands battements puissants, pour traverser vite.", "Chaque battement soulève la vase. Voyons ce qui arrive…", "environnement", "g3x"),
          O("Palmage doux, jambes un peu relevées, loin du fond.", "Palmage lent et jambes relevées : la vase reste au fond et la visibilité aussi.", "environnement", "g4"),
          X("Je m’aide en poussant sur le fond avec les mains.", "Toucher le fond soulève la vase et abîme la vie fixée. On se stabilise au gilet.", "environnement") ] },
      g3x: { depth: 12, air: 180, alt: 1, scene: "Un nuage de vase monte autour de vous : tu ne vois plus tes mains.", q: "Que fais-tu ?",
        choices: [
          X("Je palme plus fort pour sortir du nuage.", "Tu soulèves encore plus de vase et tu risques de perdre la palanquée.", "environnement"),
          O("Je m’arrête, je garde le contact avec Sam et je cherche la lumière de la sortie.", "On s’immobilise, on garde le contact physique avec l’équipier et on se repère à la lumière de la sortie, puis on suit Inès.", "pa20", "g4"),
          X("Je remonte droit au-dessus de moi pour retrouver la clarté.", "Dans une grotte, il y a un plafond au-dessus de toi : on ne remonte jamais à la verticale.", "pa20") ] },
      g4: { depth: 15, air: 160, scene: "Dans la salle, à 15 m. Ta lampe principale clignote… puis s’éteint.", when: { nolamp: "g4x" }, q: "Que fais-tu ?",
        choices: [
          X("Je secoue ma lampe pour la rallumer, et je continue.", "Une lampe qui a lâché peut relâcher. Lampe de secours, et on prévient.", "materiel"),
          X("Je continue sans lampe en suivant les bulles de Sam.", "Sans lumière dans une grotte, tu ne vois ni le plafond ni tes instruments. Lampe de secours tout de suite.", "materiel"),
          O("J’allume ma lampe de secours et je préviens Inès : on sort.", "Une lampe en panne dans une grotte : lampe de secours, on prévient, et la palanquée sort. C’est la règle.", "materiel", "g5") ] },
      g4x: { depth: 15, air: 160, cause: "nolamp", inc: 1, scene: "Ta lampe s’éteint. Tu n’as pas de lampe de secours : il fait noir autour de toi.", q: "Que fais-tu ?",
        choices: [
          O("Je ne bouge plus, j’agite la main dans le faisceau de Sam et je me tiens à lui.", "Dans le noir, on ne bouge pas, on se signale dans la lumière de l’équipier, on garde le contact et on sort avec la palanquée vers la lumière.", "pa20", "g5"),
          X("Je pars vers l’endroit où je crois que se trouve la sortie.", "Sans lumière, tu risques de te perdre ou de t’enfoncer plus loin. On se signale et on garde le contact.", "pa20"),
          X("Je remonte droit au-dessus de moi pour trouver la surface.", "Il y a un plafond au-dessus de toi : on ne remonte jamais à la verticale dans une grotte.", "pa20") ] },
      g5: { depth: 14, air: 130, scene: "Vers la sortie. Sam montre son manomètre : 100 bar dans un bloc de 12 L.", text: "Réserve : 50 bar. Sam consomme 20 L/min en surface.",
        q: "À 15 m, combien de minutes avant que Sam n’entame sa réserve ?",
        calc: K(12, "min", "À 15 m, 2,5 bar : 20 × 2,5 = 50 L/min. Air avant la réserve : (100 − 50) × 12 = 600 L. 600 ÷ 50 = 12 min. Assez pour sortir et remonter tranquillement.", "mariotte", "g6",
          "Air disponible = (100 − 50) × 12 L. Consommation à 15 m = 20 × (1 + 15/10).") },
      g6: { depth: 5, air: 110, scene: "Hors de la grotte, vous remontez le long de la falaise.", q: "Comment remontez-vous ?",
        choices: [
          X("Vite : on a eu chaud, mieux vaut sortir de l’eau.", "Une remontée rapide n’arrange rien : surpression pulmonaire et accident de désaturation. On garde la bonne vitesse.", "deco"),
          X("En tenant la falaise, sans regarder l’ordinateur.", "La paroi ne donne pas ta vitesse : c’est l’ordinateur qui te la donne. On le surveille.", "n2-ordi"),
          O("Lentement, en suivant l’ordinateur, puis palier de sécurité à 3 m.", "Vitesse lente indiquée par l’ordinateur, puis 3 minutes à 3 m : on laisse l’azote s’éliminer.", "deco", "g7") ] },
      g7: { depth: 0, air: 100, scene: "Sur le bateau.", who: "ines", text: "Alors, qu’est-ce qu’on retient de la grotte ?", q: "Que réponds-tu ?",
        choices: [
          X("Qu’une grotte, c’est trop dangereux : un N2 ne devrait jamais y aller.", "Une grotte ouverte, avec un guide et des consignes claires, reste accessible. Ce qui compte, ce sont les règles.", "regles"),
          O("Deux lampes, en file, la sortie toujours en vue, sans toucher le fond.", "Ce sont les quatre règles d’or d’une cavité ouverte. Au-delà, c’est la plongée souterraine, une autre formation.", "pa20", "g8"),
          X("Qu’il faut aller tout au fond de la galerie pour vraiment en profiter.", "Au-delà de la lumière de la sortie, c’est de la plongée souterraine : formation spécifique obligatoire.", "regles") ] },
      g8: { end: true, title: "Les Échos de la grotte", text: "Inès sourit : « Je vous y ramène quand vous voulez. »",
        learn: ["Cavité : lampe principale et lampe de secours.", "On reste en file, sortie en vue, sans toucher le fond.", "Dans le noir : on s’immobilise et on garde le contact.", "Jamais de remontée à la verticale sous un plafond."] }
    }
  });

  /* ---------- 4. Le lac de Brumeval : eau froide et givrage ---------- */
  const givre = {
    time: 40, m: "materiel",
    e: "Un détendeur qui givre se met en débit continu. Avec deux détendeurs complets sur deux sorties, on ferme celui qui fuse et on passe sur l’autre. Avec un seul premier étage, tout fuse : l’équipier donne sa source d’air de secours, on se tient face à face et on remonte ensemble, à vitesse contrôlée.",
    steps: [
      { t: "Lui présenter mon détendeur de secours", ok: "Il le prend et respire. Ouf." },
      { t: "Le saisir par le gilet, face à face", ok: "Vous êtes reliés : il ne partira pas seul." },
      { t: "Lui faire signe : on remonte ensemble", ok: "Il fait « ok ». On y va." },
      { t: "Remonter ensemble en gérant nos gilets", asc: 1 },
      { t: "En surface : gonfler son gilet", ok: "Il flotte." },
      { t: "Faire le signe de détresse vers la berge", ok: "Sophie a vu. Elle arrive." } ],
    traps: [
      { t: "Lui faire signe de remonter seul, vite", e: "Sans air et seul, il remonterait trop vite : surpression pulmonaire. On reste ensemble, sur ton détendeur de secours." },
      { t: "Partir chercher Sophie en surface", e: "Il n’a plus d’air : tu ne le quittes pas une seconde." },
      { t: "Lâcher mon lest pour remonter plus vite", e: "Une remontée sans contrôle, c’est le danger. On garde son lest et on gère les gilets." } ]
  };
  C.addStory({
    id: "n2-lac", world: "n2", role: "Plongeur autonome (N2)", site: "lac", roleK: "auto", icon: "flag", xp: 130, lim: 20,
    title: "Le lac de Brumeval", sub: "Eau à 6 °C sous la thermocline. Un détendeur peut givrer : ce que tu dis au départ décidera de la suite.",
    unlock: null, start: "l1", cast: { sophie: "Sophie, directrice de plongée", hugo: "Hugo, ton binôme N2" },
    nodes: {
      l1: { depth: 0, air: 200, scene: "Sur la berge, il fait 2 °C. L’eau est calme et grise.",
        talk: [["sophie", "Eau à 6 °C sous 10 m. 20 m maximum, 30 minutes. Chacun deux détendeurs complets, sur deux sorties de robinet."], ["hugo", "Mon bloc n’a qu’une sortie, mais j’ai un octopus. Ça revient au même, non ?"]],
        q: "Que réponds-tu à Hugo ?",
        choices: [
          SL("Oui, l’octopus suffit : ne perdons pas de temps.", "Avec une seule sortie et un octopus, tout passe par le même premier étage : s’il givre, tout fuse. Deux détendeurs complets permettent de fermer celui qui givre.", "materiel", "l2", "onefirst", { say: ["hugo", "Parfait, on y va !"] }),
          X("Il peut même plonger sans octopus : l’eau est calme.", "Le calme de l’eau ne change rien au froid : en eau froide, il faut deux détendeurs complets, sur deux sorties.", "materiel"),
          O("Non : en eau froide, il faut deux détendeurs complets sur deux sorties.", "En eau froide, un premier étage peut givrer et fuser. Deux détendeurs complets, sur deux sorties, permettent de fermer celui qui fuse.", "materiel", "l2", { say: ["sophie", "Bien vu. Hugo, prends le bloc à deux sorties dans le camion."] }) ] },
      l2: { depth: 0, air: 200, scene: "Hugo teste son détendeur en respirant dedans depuis plusieurs minutes, au froid.", q: "Que lui dis-tu ?",
        choices: [
          X("Je fais pareil, pour bien vérifier le mien aussi.", "Respirer longtemps dans un détendeur hors de l’eau, au froid, favorise le givrage. Quelques inspirations suffisent.", "materiel"),
          O("D’arrêter : quelques inspirations suffisent, le reste favorise le givrage.", "Hors de l’eau, par grand froid, l’air qui se détend refroidit encore le détendeur. On teste brièvement, on le garde au chaud.", "materiel", "l3"),
          X("D’appuyer plusieurs fois sur le bouton de surpression.", "Un gros débit d’air refroidit fortement le détendeur : c’est justement ce qui le fait givrer.", "materiel") ] },
      l3: { depth: 12, air: 185, scene: "À 10 m, la température tombe d’un coup à 6 °C : la thermocline. Visibilité : 3 m.", q: "Que fais-tu ?",
        choices: [
          O("Je me rapproche de Hugo pour ne jamais le perdre de vue.", "Avec 3 m de visibilité, on plonge côte à côte : à 5 m l’un de l’autre, vous vous perdriez.", "pa20", "l4"),
          X("Je garde ma distance habituelle de cinq mètres.", "Avec 3 m de visibilité, cinq mètres suffisent à se perdre. On se rapproche.", "pa20"),
          X("J’allume ma lampe et je pars devant pour ouvrir le chemin.", "Partir devant, c’est se séparer. On reste côte à côte.", "pa20") ] },
      l4: { depth: 18, air: 165, scene: "18 m. Hugo grelotte un peu.", who: "hugo", text: "En surface je consomme 20 L/min, mais avec ce froid, c’est 50 % de plus.", q: "Sa consommation à 18 m ?",
        calc: K(84, "L/min", "Avec le froid : 20 × 1,5 = 30 L/min en surface. À 18 m, 2,8 bar : 30 × 2,8 = 84 L/min. Le froid fait fondre l’air : on surveille son manomètre plus souvent.", "mariotte", "l5",
          "Conso avec le froid = 20 × 1,5. Puis × pression absolue (1 + 18/10).", 1) },
      l5: { depth: 18, air: 150, scene: "Soudain, le détendeur de Hugo se met à fuser : un torrent de bulles.", when: { onefirst: "l5x" }, q: "Que fais-tu ?",
        choices: [
          X("Je lui fais signe de taper sur son détendeur pour le dégivrer.", "Ça ne dégivre rien et il perd son air pendant ce temps. Il faut fermer le détendeur qui fuse.", "materiel"),
          O("Je l’aide à fermer le robinet qui fuse ; il passe sur l’autre détendeur.", "Deux détendeurs complets : on ferme la sortie qui fuse, on respire sur l’autre, et la plongée s’arrête : on remonte ensemble.", "materiel", "l6"),
          X("Je ferme les deux sorties de son robinet pour arrêter les bulles.", "Il n’aurait plus d’air du tout ! On ne ferme que la sortie du détendeur qui fuse.", "materiel") ] },
      l5x: { depth: 18, air: 150, cause: "onefirst", inc: 1, scene: "Le seul premier étage de Hugo givre : son détendeur et son octopus fusent. Il te fait le signe « je n’ai plus d’air ».",
        q: "Hugo n’a plus d’air. Interviens !", rescue: Object.assign({}, givre, { go: "l7" }) },
      l6: { depth: 3, air: 120, scene: "Palier à 3 m. Hugo respire sur son second détendeur.", q: "Que faites-vous ?",
        choices: [
          X("Je le laisse au palier et je monte prévenir Sophie.", "On ne laisse pas un équipier qui vient d’avoir une panne. On reste face à face jusqu’en surface.", "pa20"),
          O("On fait le palier de sécurité, face à face, puis on sort ensemble.", "La panne est maîtrisée : on fait le palier de sécurité si tout va bien, en restant collés, puis surface ensemble.", "deco", "l7"),
          X("On redescend finir la plongée, puisque tout fonctionne.", "Après une panne, la plongée est terminée : on ne redescend pas.", "pa20") ] },
      l7: { depth: 0, air: 110, scene: "Sur la berge, Sophie vous attend avec des couvertures.", q: "Que dis-tu à Sophie ?",
        choices: [
          X("Rien de spécial, tout s’est bien fini.", "Un givrage se signale toujours au DP : il faut faire réviser le détendeur, et ça peut arriver à d’autres.", "regles"),
          X("Que Hugo n’avait pas assez respiré dans son détendeur avant.", "C’est le contraire : respirer longtemps dedans au froid favorise le givrage. Et on raconte ce qui s’est passé.", "materiel"),
          O("Le détendeur de Hugo a givré à 18 m ; on est remontés ensemble. À faire réviser.", "On dit tout au DP : où, quand, ce qu’on a fait. Le détendeur part en révision avant de replonger.", "materiel", "l8") ] },
      l8: { end: true, title: "Givrage maîtrisé", text: "Sophie note tout sur la fiche. « Le froid, ça ne pardonne pas l’à-peu-près. Vous avez été carrés. »",
        learn: ["Eau froide : deux détendeurs complets sur deux sorties.", "On ne respire pas longtemps dans son détendeur au froid, hors de l’eau.", "Givrage : on ferme le détendeur qui fuse, on passe sur l’autre.", "Sans air : source de secours, face à face, remontée ensemble."] }
    }
  });

  /* ---------- 5. Dans la peau de la DP (embranchements) ---------- */
  C.addStory({
    id: "n2-dp", world: "n2", role: "Directeur de plongée (jeu de rôle)", site: "mer", roleK: "dp", icon: "plan", xp: 140,
    title: "Dans la peau de la DP", sub: "Pour une fois, Nadia te laisse décider à sa place (en vrai, un DP en exploration est au moins N5). Tes choix changent la matinée.",
    unlock: null, start: "p1", cast: { nadia: "Nadia, directrice de plongée", bastien: "Bastien, pilote du bateau", lou: "Lou, plongeuse N2", jade: "Jade, plongeuse N1" },
    nodes: {
      p1: { depth: 0, scene: "8 h 30, au port. Nadia te tend le cahier du DP.",
        talk: [["bastien", "Météo : le vent forcit cet après-midi, rafales à 25 nœuds vers 14 h. Ce matin, c’est calme."], ["nadia", "C’est toi qui décides, aujourd’hui."]],
        q: "Que décides-tu ?",
        choices: [
          X("On attend 14 h pour voir comment le vent évolue.", "Attendre le coup de vent, c’est plonger dans les pires conditions. On profite du créneau calme.", "regles"),
          O("On plonge ce matin, au Rocher Rouge, abrité. Retour au port avant midi.", "Le DP choisit le site et l’horaire selon la météo : un site abrité, dans le créneau calme, avec de la marge.", "regles", "p2"),
          X("On va à la sèche du large comme prévu : il ne fera mauvais qu’à 14 h.", "Un site exposé avec un coup de vent annoncé, sans marge : si la météo s’avance, le retour devient dangereux.", "regles") ] },
      p2: { depth: 0, scene: "Avant de partir, tu vérifies le matériel de secours à bord.", q: "Que doit-il y avoir ?",
        choices: [
          SL("Une bouteille d’oxygène à 50 bar, ça suffira pour la matinée.", "Une bouteille d’oxygène presque vide ne tient que quelques minutes à fort débit. Il faut assez d’O2 pour tenir jusqu’à l’arrivée des secours.", "accidents", "p3", "o2low"),
          O("De l’oxygène en quantité suffisante, la trousse de secours, la VHF.", "Oxygène en quantité suffisante, trousse de secours, moyen d’alerte (VHF ou téléphone) et fiche de sécurité : c’est l’armement de secours du DP.", "accidents", "p3"),
          X("La trousse et un téléphone : l’oxygène, c’est pour l’hôpital.", "L’oxygène se donne sur place, le plus tôt possible : c’est le premier geste face à un accident de plongée.", "accidents") ] },
      p3: { depth: 0, scene: "Au mouillage du Rocher Rouge. Lou vient te voir.",
        talk: [["lou", "Max et moi, on aimerait descendre à 30 m sur le tombant. On est N2 !"]], q: "Que décides-tu ?",
        choices: [
          O("En autonomie, c’est 20 m : vous restez à 20 m, 40 minutes, sortie à 10 h 15.", "Un N2 autonome plonge dans l’espace 0-20 m. Le DP fixe la profondeur, la durée et l’heure de sortie.", "regles", "p4a", { say: ["lou", "D’accord, 20 m. On sera là à 10 h 15."] }),
          O("Vous rejoignez la palanquée de Rémi, avec Jade : limite 20 m, à cause d’elle.", "Possible aussi : encadrés par un guide, mais une palanquée suit la limite du moins qualifié. Avec une N1, c’est 20 m.", "regles", "p4b", { br: 1, say: ["lou", "Ok, avec Rémi alors. Ce sera 20 m quand même…"] }),
          X("D’accord pour 30 m, si vous restez bien ensemble.", "En autonomie, un N2 est limité à 20 m. À 30 m, il lui faut un guide de palanquée.", "regles"),
          X("D’accord pour 30 m si l’un de vous a un ordinateur.", "L’ordinateur ne change pas les prérogatives : autonomes, c’est 20 m maximum.", "regles") ] },
      p4a: { depth: 0, scene: "10 h 15. La palanquée de Rémi est remontée. Lou et Max ne sont pas en surface.", q: "Que fais-tu ?",
        choices: [
          X("J’attends une demi-heure : ils avaient peut-être encore de l’air.", "Une palanquée en retard se recherche tout de suite : chaque minute compte si quelque chose ne va pas.", "regles"),
          O("Je cherche leurs bulles, je note l’heure, et je prépare l’alerte.", "Le DP surveille l’heure de sortie : on cherche les bulles et un parachute, on note l’heure, et on se tient prêt à alerter si rien ne vient.", "regles", "p5a"),
          X("J’envoie Rémi les chercher seul au fond, tout de suite.", "Envoyer quelqu’un seul, sans air ni plan, c’est risquer une deuxième victime. On cherche d’abord depuis la surface.", "regles") ] },
      p5a: { depth: 0, scene: "10 h 22. Bastien repère un parachute à 200 m, emporté par le courant.", q: "Que fais-tu ?",
        choices: [
          X("Je leur fais signe de nager jusqu’au bateau.", "Contre le courant, ils s’épuiseraient. C’est le bateau qui va les chercher.", "pa20"),
          X("On les laisse : ils reviendront au mouillage par le fond.", "Ils sont déjà en surface, loin du bateau : on va les chercher.", "pa20"),
          O("On va les chercher, en approchant doucement, moteur au point mort près d’eux.", "On récupère les plongeurs avec le bateau, en approchant lentement, hélice débrayée près des plongeurs.", "pa20", "p6") ] },
      p4b: { depth: 0, scene: "10 h 10. La palanquée de Rémi fait surface. Jade est essoufflée et grelotte.", q: "Que fais-tu ?",
        choices: [
          X("Elle se repose dans l’eau, à l’échelle, pendant que les autres montent.", "Une plongeuse fatiguée et froide sort en premier : dans l’eau, elle se refroidit encore.", "accidents"),
          O("On la sort en premier, on la sèche, on la couvre et on lui demande ce qu’elle ressent.", "On la met au sec et au chaud, et on fait parler : les signes d’un accident peuvent apparaître après la sortie.", "accidents", "p5b"),
          X("Je la laisse se changer seule pendant que je range le matériel.", "Après une plongée difficile, on ne laisse pas un plongeur seul : on le surveille.", "accidents") ] },
      p5b: { depth: 0, scene: "Dix minutes plus tard.", talk: [["jade", "J’ai des fourmillements dans le bras… c’est bizarre."]], when: { o2low: "p5bx" }, q: "Que fais-tu ?",
        choices: [
          O("Oxygène à fort débit, bilan, et j’alerte le CROSS : VHF canal 16 ou le 196.", "Des fourmillements après une plongée : accident de désaturation possible. Oxygène tout de suite, bilan, alerte du CROSS (VHF 16, ou 196 au téléphone), et on note tout.", "accidents", "p6"),
          X("C’est le froid : on attend que ça passe en la réchauffant.", "Un signe neurologique après plongée n’est pas « le froid » tant qu’on n’a pas prouvé le contraire : oxygène et alerte.", "accidents"),
          X("On rentre au port et elle verra un médecin demain.", "Un accident de désaturation se traite au plus vite : oxygène sur place et alerte immédiate.", "accidents") ] },
      p5bx: { depth: 0, cause: "o2low", inc: 1, scene: "Tu ouvres l’oxygène pour Jade : le manomètre de la bouteille est presque à zéro. Quelques minutes, pas plus.", q: "Que fais-tu ?",
        choices: [
          X("J’arrête l’oxygène pour garder le peu qui reste au cas où.", "C’est maintenant que Jade en a besoin. On donne tout ce qu’il reste et on cherche une autre bouteille.", "accidents"),
          O("Je lui donne ce qu’il reste, j’alerte le CROSS et je demande de l’O2 aux bateaux voisins.", "On donne l’O2 restant, on alerte le CROSS en précisant que l’oxygène va manquer, et on en demande à un bateau voisin par VHF. Leçon : on vérifie l’O2 avant de partir.", "accidents", "p6"),
          X("Je lui fais respirer sur un bloc de plongée à la place.", "L’air d’un bloc contient 21 % d’oxygène, pas 100 % : ce n’est pas le même traitement. On alerte et on cherche de l’O2.", "accidents") ] },
      p6: { depth: 0, scene: "Retour au port. Il reste la fiche de sécurité.", q: "Qu’y écris-tu ?",
        choices: [
          X("Seulement le nom des plongeurs et le site du jour.", "La fiche de sécurité doit permettre de tout retracer : palanquées, niveaux, paramètres prévus et réalisés.", "regles"),
          X("La météo et l’état de la mer : le reste est dans les ordinateurs.", "Les ordinateurs ne remplacent pas la fiche : elle doit lister palanquées, plongeurs, niveaux et paramètres.", "regles"),
          O("Les palanquées, leurs plongeurs et niveaux, les paramètres prévus et réalisés.", "La fiche de sécurité du DP : composition des palanquées, niveaux, heures, profondeurs et durées prévues et réalisées. Elle est gardée par le club.", "regles", "p7") ] },
      p7: { end: true, title: "Matinée de DP", text: "Nadia reprend le cahier. « Tu vois tout ce que le DP porte ? La prochaine fois que je te donne une consigne, tu sauras pourquoi. »",
        learn: ["Le DP choisit site et horaire selon la météo, avec de la marge.", "À bord : oxygène suffisant, trousse, moyen d’alerte, fiche de sécurité.", "N2 autonome : 20 m. Une palanquée suit la limite du moins qualifié.", "Signe après plongée : oxygène, bilan, CROSS (VHF 16 ou 196)."] }
    }
  });

  /* Les événements rares utilisent « _ » : remplacé par la scène d'arrivée au moment du tirage. */
  tagAll();
})();
