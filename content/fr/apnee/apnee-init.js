/* Abysse Academy 2.55 · APNÉE · Initiation (ap-init)
   Contenu rédigé à partir de sources publiques : À FAIRE VALIDER par un moniteur d'apnée. */
(function () {
  "use strict";
  const C = AA.content, V = C.apnee.valid, S = C.apnee.safe;

  C.module({
    id: "ap-decouverte", world: "ap-init", depth: "Surface", icon: "wave",
    title: "Découvrir l’apnée", sub: "Ce que c’est, ce que ce n’est pas, la règle d’or",
    essentiel: V + `
<p>L’<b>apnée</b>, c’est rester sous l’eau <b>en retenant son souffle</b>, sans bouteille. Tu pars avec l’air de tes poumons : la durée, la profondeur et la sécurité dépendent de ton corps, de ta détente et de ton binôme.</p>
<h3>Deux grandes familles</h3>
<div class="tbl"><table><tr><th>En piscine</th><th>En mer</th></tr>
<tr><td>Statique (STA) : immobile, le visage dans l’eau.<br>Dynamique (DYN) : une distance sous l’eau.</td><td>Profondeur (CWT, FIM) : descente et remontée le long d’une ligne.<br>Plaisir, observation, photo, chasse (autre cadre).</td></tr></table></div>
<h3>La règle d’or</h3>
<p>On ne pratique <b>jamais seul</b>. Un apnéiste qui perd connaissance sous l’eau ne peut pas se sauver lui-même : son binôme le surveille du début à la fin, et reste prêt à intervenir.</p>
${S}`,
    approfondir: `
<h3>Pourquoi un cursus par niveaux ?</h3>
<p>Chaque niveau (A1, A2, A3, A4 à la FFESSM) ajoute de la profondeur autorisée, mais surtout de <b>l’autonomie</b> : connaître son corps, savoir surveiller, savoir secourir. Les équivalences avec d’autres organismes (AIDA, PADI, SSI, Molchanovs) existent mais ne sont pas automatiques : demande à ton moniteur.</p>
<h3>Apnée et plongée bouteille</h3>
<p>Les deux disciplines se complètent, mais leurs règles s’opposent parfois : en bouteille on ne bloque <b>jamais</b> sa respiration, en apnée on la retient volontairement. C’est pour cela que l’appli sépare les deux parcours.</p>`,
    memo: [["Apnée", "Retenir son souffle, sans bouteille."], ["Règle d’or", "Jamais seul : un binôme surveille toujours."], ["STA / DYN / CWT", "Statique, dynamique, profondeur avec palmes."]],
    moniteur: ["Quelles disciplines pratique-t-on dans notre club ?", "Comment organisez-vous la surveillance du binôme ?"],
    quiz: [
      { q: "L’apnée, c’est…", c: ["nager sous l’eau en retenant son souffle", "plonger avec une bouteille d’air", "nager en surface avec un tuba", "plonger avec un recycleur"], a: 0, e: "En apnée, on part avec l’air de ses poumons, sans bouteille." },
      { q: "Quelle règle ne souffre aucune exception ?", c: ["On porte toujours un lest lourd", "On ne pratique jamais seul", "On descend le plus vite possible", "On évite de parler au binôme"], a: 1, e: "Une perte de connaissance sous l’eau est grave : un binôme présent peut intervenir à temps." },
      { q: "STA désigne…", c: ["la descente le long d’une ligne", "une distance parcourue sous l’eau", "l’apnée statique, immobile", "une table d’entraînement"], a: 2, e: "STA = apnée statique : on reste immobile, le visage dans l’eau." },
      { q: "DYN désigne…", c: ["l’apnée statique, immobile, le visage dans l’eau", "une distance parcourue sous l’eau en piscine", "la profondeur en mer", "le protocole de surface"], a: 1, e: "DYN = apnée dynamique : on parcourt une distance sous l’eau, avec ou sans palmes." },
      { q: "Pourquoi sépare-t-on apnée et plongée bouteille dans l’appli ?", c: ["Leurs règles peuvent s’opposer, comme la respiration", "Elles n’ont rien en commun", "Parce que l’une est un sport et l’autre non", "Pour avoir deux fois plus de questions"], a: 0, e: "On ne retient jamais son souffle en bouteille, alors qu’on le fait volontairement en apnée : mélanger les règles est dangereux.", lvl: 2 },
      { q: "Un niveau supérieur (A1 vers A4) apporte surtout…", c: ["un équipement plus cher", "plus d’autonomie et de responsabilité", "le droit de plonger seul", "une durée d’apnée minimale imposée à tous"], a: 1, e: "Chaque niveau ajoute profondeur, mais surtout autonomie : connaître son corps, surveiller, secourir.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-decouverte", "ap-decouverte", "Première séance en bassin", "Deux débutants · bassin de 2 m · moniteur au bord", [
    [0, 0, "Le briefing", "Le moniteur rappelle la règle d’or : on pratique à deux, l’un fait l’apnée, l’autre surveille de près, jamais seul."],
    [2, 1, "Apnée statique", "Tu fais une apnée statique, le visage dans l’eau, immobile. Ton binôme reste à tes côtés et te regarde sans te quitter des yeux."],
    [4, 0, "Retour calme", "Tu sors le visage de l’eau, tu respires calmement et tu fais le signe OK à ton binôme avant de changer de rôle.", "ok"]
  ], ["Jamais seul : un binôme surveille toujours.", "STA : l’apnée statique, immobile.", "Chacun son tour : un fait l’apnée, l’autre surveille."]);

  C.module({
    id: "ap-respirer", world: "ap-init", depth: "Surface", icon: "lungs",
    title: "Respirer et se détendre", sub: "Ventilation, détente, premiers temps d’apnée",
    essentiel: V + `
<p>En apnée, <b>la détente est ton premier outil</b> : un corps tendu consomme beaucoup d’oxygène. Avant de plonger, on respire calmement et on se relâche.</p>
<h3>Avant l’apnée</h3>
<ul><li>Respirer <b>lentement et amplement</b>, en soufflant plus longtemps qu’on n’inspire.</li><li>Se relâcher : épaules, mâchoire, visage, jambes.</li><li>Une dernière inspiration <b>ample mais sans forcer</b>, puis on part.</li></ul>
<div class="callout trap"><span class="eyebrow">Piège</span>Respirer très vite et très fort plusieurs fois (<b>hyperventilation</b>) fait baisser le CO₂ : l’envie de respirer arrive plus tard, mais le manque d’oxygène, lui, est toujours là. C’est la voie royale vers la syncope.</div>
<h3>Après l’apnée</h3>
<p>On sort le visage de l’eau, on reprend des respirations calmes et amples, puis on attend <b>quelques minutes</b> avant la suivante. Plus l’apnée est longue ou profonde, plus la récupération est longue.</p>`,
    approfondir: `
<h3>Le rôle du CO₂</h3>
<p>Ce n’est pas le manque d’oxygène qui te donne envie de respirer, mais l’<b>accumulation de gaz carbonique</b> (CO₂). Premiers signaux : une gêne dans la gorge, puis des contractions du diaphragme. Ils sont désagréables mais, en apnée détendue, ils arrivent bien avant le danger.</p>
<h3>Pourquoi on évite l’hyperventilation</h3>
<p>En hyperventilant, on chasse du CO₂ sans apporter plus d’oxygène. Le signal d’alarme est retardé : on peut manquer d’oxygène <b>sans l’avoir senti venir</b>.</p>`,
    memo: [["Détente", "Corps relâché = moins d’oxygène consommé."], ["Hyperventilation", "Interdite : retarde l’envie de respirer, pas le manque d’O₂."], ["Récupération", "Respirer calmement, puis laisser du temps."]],
    moniteur: ["Quelle routine de respiration conseilles-tu avant l’apnée ?", "Combien de temps de repos entre deux apnées statiques ?"],
    quiz: [
      { q: "Avant une apnée, la bonne respiration est…", c: ["très rapide et très forte", "lente et ample, sans forcer", "bloquée trois fois", "saccadée par petits coups"], a: 1, e: "On respire lentement et amplement, en relâchant le corps." },
      { q: "L’hyperventilation avant l’apnée est dangereuse car…", c: ["elle retarde l’envie de respirer sans ajouter d’oxygène", "elle refroidit les poumons et ralentit le cœur", "elle augmente la pression", "elle bouche les oreilles"], a: 0, e: "On chasse du CO₂, donc l’alarme arrive tard, alors que l’oxygène baisse toujours." },
      { q: "Qu’est-ce qui donne l’envie de respirer ?", c: ["Le manque d’oxygène seulement", "Le froid de l’eau", "L’accumulation de CO₂", "La pression sur les oreilles"], a: 2, e: "C’est le CO₂ qui déclenche l’envie de respirer, pas le manque d’oxygène." },
      { q: "Pour consommer moins d’oxygène pendant l’apnée, on cherche…", c: ["à bouger vite pour aller plus loin", "à tendre les muscles", "à se détendre complètement", "à parler à son binôme"], a: 2, e: "Un corps détendu consomme moins d’oxygène, donc l’apnée dure plus longtemps." },
      { q: "Après une apnée, on…", c: ["en refait une aussitôt pour gagner du temps", "respire calmement puis se repose avant la suivante", "bloque encore quelques secondes", "sort de l’eau sans rien dire"], a: 1, e: "On reprend des respirations calmes et on laisse un temps de repos suffisant." },
      { q: "Pourquoi l’envie de respirer arrive-t-elle avant le danger réel ?", c: ["Parce que le corps réagit au CO₂, avant que l’oxygène ne manque", "Parce que les poumons se vident plus vite que le sang", "Parce que l’eau est froide", "Parce qu’on a trop mangé"], a: 0, e: "Le CO₂ monte et déclenche le signal avant que l’oxygène ne devienne critique, sauf si on a hyperventilé.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-respirer", "ap-respirer", "Une apnée statique qui tourne mal", "Un apnéiste et son binôme · bassin · piscine calme", [
    [0, 0, "Avant l’apnée", "Léo respire rapidement et très fort plusieurs fois, pour tenir plus longtemps. Sa binôme Inès fronce les sourcils."],
    [2, 1, "Trop tard", "Léo ne ressent presque aucune envie de respirer : l’hyperventilation a retardé le signal d’alarme du CO₂, mais l’oxygène baisse.", "bad"],
    [4, 0, "Inès intervient", "Inès voit un geste saccadé et sort Léo du bassin. Elle lui explique ensuite pourquoi on respire calmement et amplement, jamais en hyperventilant.", "warn"]
  ], ["On respire lentement et amplement avant l’apnée.", "L’hyperventilation retarde l’envie de respirer, pas le manque d’oxygène.", "Le binôme surveille du début à la fin."]);

  C.addCards([
    { id: "ap-c0", m: "ap-decouverte", f: "Règle d’or de l’apnée ?", b: "Ne jamais pratiquer seul : un binôme surveille toujours." },
    { id: "ap-c1", m: "ap-respirer", f: "Qui déclenche l’envie de respirer ?", b: "Le CO₂, pas le manque d’oxygène." },
    { id: "ap-c2", m: "ap-respirer", f: "Pourquoi éviter l’hyperventilation ?", b: "Elle retarde l’envie de respirer sans ajouter d’oxygène : risque de syncope." }
  ]);
  C.addGlossary([
    { id: "ap-apnee", t: "Apnée", d: "Retenir son souffle, sous l’eau, sans bouteille. On ne la pratique jamais seul.", m: "ap-decouverte", art: "lungs" },
    { id: "ap-hyperv", t: "Hyperventilation", d: "Respirer très vite et très fort avant l’apnée. Interdit : elle baisse le CO₂, retarde l’envie de respirer et masque le manque d’oxygène.", m: "ap-respirer", art: "lungs" },
    { id: "ap-co2", t: "Gaz carbonique (CO₂)", d: "Gaz produit par le corps. Son accumulation déclenche l’envie de respirer pendant l’apnée.", m: "ap-respirer", art: "o2" }
  ]);

  C.procs = (C.procs || []).concat([
    { id: "proc-ap-init-fin", m: "ap-respirer", title: "Fin d’une apnée statique",
      q: "Tu viens de finir ta première apnée statique, le visage encore dans l’eau. Remets les bons gestes dans l’ordre.",
      steps: ["Sortir le visage de l’eau", "Reprendre des respirations amples et calmes", "Faire le signe OK à ton binôme", "Dire à voix haute que tout va bien", "Attendre quelques minutes avant la suivante"],
      extra: ["Replonger tout de suite pour battre ton temps", "Respirer très vite et très fort plusieurs fois", "Bloquer ton souffle encore un moment pour récupérer", "Partir nager seul vers l’autre bout du bassin"],
      e: "On sort d’abord le visage, on respire calmement, puis on rassure son binôme par le signe OK et la voix. Le repos évite d’enchaîner les apnées trop vite." }
  ]);
})();
