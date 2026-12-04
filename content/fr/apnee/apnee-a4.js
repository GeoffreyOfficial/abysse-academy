/* Abysse Academy 2.55 · APNÉE · A4 (ap-a4), environ 40 m
   Contenu rédigé à partir de sources publiques : À FAIRE VALIDER par un moniteur d'apnée. */
(function () {
  "use strict";
  const C = AA.content, V = C.apnee.valid, S = C.apnee.safe;

  C.module({
    id: "ap-profondeur", world: "ap-a4", depth: "−40 m", icon: "dive",
    title: "La profondeur et ton corps", sub: "Blood shift, narcose, décompression, répétitions",
    essentiel: V + `
<p>Vers 40 m, la pression atteint <b>5 bar</b> : le volume des poumons est divisé par cinq. Le corps s’adapte, mais ses limites se rapprochent.</p>
<ul><li><b>Blood shift</b> : le sang des membres afflue vers le thorax pour compenser.</li><li><b>Narcose à l’azote</b> : l’ivresse des profondeurs peut apparaître, même en apnée, avec des gestes moins précis.</li><li><b>Décompression</b> : des apnées profondes répétées, avec peu de repos, peuvent provoquer un accident (« taravana »).</li></ul>
<div class="callout trap"><span class="eyebrow">À retenir</span>La profondeur ne s’improvise pas : on y arrive par <b>petits paliers</b>, séance après séance, avec une équipe de sécurité.</div>
${S}`,
    approfondir: `
<h3>Repos entre deux apnées profondes</h3>
<p>Plus on va profond, plus l’intervalle de surface doit être long. On ne « rattrape » pas une mauvaise récupération.</p>
<h3>Un seuil individuel</h3>
<p>Chaque corps réagit différemment : on se fie à ses sensations et à l’avis du moniteur, pas à un chiffre copié.</p>`,
    memo: [["40 m", "5 bar : volume pulmonaire divisé par 5."], ["Narcose", "Possible en apnée profonde."], ["Répétitions", "Repos long, risque de décompression."]],
    moniteur: ["Comment progresser par paliers en sécurité ?", "Quel intervalle de surface entre deux apnées profondes ?"],
    quiz: [
      { q: "À 40 m, la pression absolue est de…", c: ["2 bar", "3 bar", "5 bar", "10 bar"], a: 2, e: "1 bar d’air plus 4 bar d’eau : 5 bar absolus." },
      { q: "Le volume des poumons à 40 m est…", c: ["la moitié", "divisé par cinq", "inchangé", "multiplié par deux"], a: 1, e: "Pression multipliée par 5, volume divisé par 5 (loi de Mariotte)." },
      { q: "La narcose à l’azote en apnée…", c: ["est impossible", "peut apparaître en profondeur", "ne concerne que la bouteille", "est une maladie du froid"], a: 1, e: "Elle peut apparaître en apnée profonde et dégrader le jugement." },
      { q: "Des apnées profondes répétées sans repos peuvent donner…", c: ["un accident de décompression", "un gain de souffle", "une meilleure flottabilité", "un simple vertige sans suite"], a: 0, e: "On parle de taravana : un accident de décompression." },
      { q: "Pour progresser en profondeur, on…", c: ["va par petits paliers avec une équipe de sécurité", "va le plus profond possible dès la première fois", "plonge seul de nuit", "copie le record d’un ami"], a: 0, e: "Progression par paliers, avec sécurité.", lvl: 2 },
      { q: "Que fait le blood shift ?", c: ["Il pousse le sang des membres vers le thorax", "Il change la couleur du sang en profondeur", "Il fait perdre du sang", "Il chauffe les jambes"], a: 0, e: "Le sang est concentré vers le thorax pour compenser la compression.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-profondeur", "ap-profondeur", "Une descente à 40 m", "Équipe de quatre · ligne lestée · bouée", [
    [0, 0, "Briefing", "Sacha rappelle le plan : plongée par paliers, binôme de sécurité en place, signal prévu."],
    [4, 25, "À 25 m", "Camille sent la pression monter et ses poumons se comprimer : elle reste détendue, le blood shift fait son travail."],
    [6, 40, "À 40 m", "La pression atteint 5 bar : les poumons sont au cinquième de leur volume. Elle ne s’attarde pas.", "warn"],
    [11, 0, "Remontée", "Elle remonte calmement, fait le protocole de surface devant son équipe et se repose longuement avant la suivante.", "ok"]
  ], ["40 m : 5 bar, volume divisé par 5.", "Narcose possible en profondeur.", "Repos long entre apnées profondes."]);

  C.module({
    id: "ap-planif", world: "ap-a4", depth: "−40 m", icon: "plan",
    title: "Organiser une séance profonde", sub: "Météo, bouée, sécurité, après la bouteille",
    essentiel: V + `
<p>Une séance profonde se prépare à l’avance, comme une plongée encadrée.</p>
<ul><li><b>Météo et courant</b> : on renonce si le courant est fort ou la mer formée.</li><li><b>Bouée et ligne</b> : repère de surface, ligne lestée pour guider la descente.</li><li><b>Sécurité</b> : un apnéiste de sécurité, formé, descend à la rencontre de l’apnéiste à une profondeur convenue.</li><li><b>Médical</b> : en forme, sans rhume, avec le certificat de non contre-indication.</li><li><b>Délais</b> : jamais d’apnée profonde juste après une plongée bouteille (délai à valider avec ton moniteur).</li></ul>
<div class="callout trap"><span class="eyebrow">Règle</span>Un seul décide : le responsable de séance. En cas de doute, <b>on annule</b>.</div>
${S}`,
    approfondir: `
<h3>Le plan d’urgence</h3>
<p>Avant de partir : qui alerte, où est l’oxygène, où est l’hôpital le plus proche. Chacun connaît son rôle RIFAA.</p>
<h3>Le débriefing</h3>
<p>Après la séance, on note les profondeurs, les temps, les sensations. On ajuste le prochain programme.</p>`,
    memo: [["Météo", "Courant ou mer formée : on renonce."], ["Sécurité", "Un apnéiste de sécurité formé descend à la rencontre."], ["Après bouteille", "Pas d’apnée profonde."]],
    moniteur: ["Quel plan d’urgence suivons-nous ?", "Quel délai après une plongée bouteille ?"],
    quiz: [
      { q: "Mer formée et courant fort : on…", c: ["renonce ou reporte", "plonge plus profond", "plonge seul", "retire la ligne"], a: 0, e: "En cas de doute sur les conditions, on annule." },
      { q: "Qui décide d’annuler une séance ?", c: ["Le responsable de séance", "Le plus âgé", "La majorité à main levée", "Le dernier arrivé"], a: 0, e: "Le responsable de séance tranche, en cas de doute on annule." },
      { q: "Quel est le rôle de ton apnéiste de sécurité ?", c: ["Descendre à la rencontre de l’apnéiste à une profondeur convenue", "Rester sur la plage pour guetter le retour au bateau", "Tenir la ligne sans bouger", "Prendre des photos"], a: 0, e: "Il accueille l’apnéiste en remontée et peut intervenir." },
      { q: "Après une plongée bouteille, une apnée profonde est…", c: ["à éviter", "conseillée", "obligatoire", "sans importance"], a: 0, e: "L’azote dissous augmente le risque d’accident : on l’évite." },
      { q: "Que contient un plan d’urgence ?", c: ["Qui alerte, où est l’oxygène, où est l’hôpital", "La liste du matériel à racheter", "Le programme de la prochaine séance", "Les horaires du dîner d’équipe"], a: 0, e: "Qui alerte, où est le matériel de secours, où aller.", lvl: 2 },
      { q: "À quoi sert le débriefing ?", c: ["À noter profondeurs, temps et sensations pour ajuster la suite", "À désigner le gagnant de la séance en profondeur du jour", "À oublier la séance", "À remplir un carnet de vacances"], a: 0, e: "On apprend de chaque séance pour mieux préparer la suivante.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-planif", "ap-planif", "Annuler à temps", "Équipe de quatre · bateau · courant annoncé fort", [
    [0, 0, "Briefing", "Le responsable annonce courant fort et mer formée au site prévu : le plan est revu, la profondeur réduite."],
    [3, 0, "Doute", "Sur la bouée, le courant tire plus que prévu : le responsable décide d’annuler la descente profonde.", "warn"],
    [6, 0, "Débriefing", "L’équipe note les conditions et les sensations, et reporte la séance profonde.", "ok"]
  ], ["Courant fort : on annule.", "Un responsable décide.", "Sécurité formée et plan d’urgence."]);

  C.addCards([
    { id: "ap-c15", m: "ap-profondeur", f: "Pression et volume à 40 m ?", b: "5 bar, volume des poumons divisé par 5." },
    { id: "ap-c16", m: "ap-planif", f: "Rôle de l’apnéiste de sécurité ?", b: "Descendre à la rencontre de l’apnéiste, à une profondeur convenue." }
  ]);
  C.addGlossary([
    { id: "ap-taravana", t: "Taravana", d: "Accident de décompression observé chez des plongeurs en apnée répétant des descentes profondes sans repos suffisant.", m: "ap-profondeur", art: "gauge" },
    { id: "ap-securite", t: "Apnéiste de sécurité", d: "Apnéiste formé qui descend à la rencontre de l’apnéiste en remontée, à une profondeur convenue.", m: "ap-planif", art: "shield" }
  ]);

  C.procs = (C.procs || []).concat([
    { id: "proc-ap-retard", m: "ap-planif", title: "Retard de remontée à 30 m",
      q: "Ton coéquipier est en retard sur son temps de remontée depuis 30 m. Remets les gestes dans l’ordre.",
      steps: ["Donner l’alerte à l’équipe", "Envoyer l’apnéiste de sécurité le long de la ligne", "Surveiller la ligne et la surface", "Accueillir à la surface avec le protocole", "Appliquer les gestes RIFAA si besoin"],
      extra: ["Attendre dix minutes de plus avant d’agir", "Plonger seul sans prévenir", "Tirer la ligne de toutes ses forces", "Rentrer au port sans lui"],
      e: "On alerte l’équipe et on envoie la sécurité sur la ligne, tandis que le reste surveille la surface. À la surface, protocole puis gestes RIFAA si nécessaire." }
  ]);
})();
