/* Abysse Academy 2.55 · APNÉE · A3 (ap-a3), environ 20 m
   Contenu rédigé à partir de sources publiques : À FAIRE VALIDER par un moniteur d'apnée. */
(function () {
  "use strict";
  const C = AA.content, V = C.apnee.valid, S = C.apnee.safe;

  C.module({
    id: "ap-barotraumas", world: "ap-a3", depth: "−20 m", icon: "gauge",
    title: "Barotraumatismes en apnée", sub: "Oreilles, sinus, masque, poumons",
    essentiel: V + `
<p>Un <b>barotraumatisme</b> est une lésion due à une variation de pression sur une cavité d’air. En apnée, il survient surtout à la <b>descente</b> (compression).</p>
<div class="tbl"><table><tr><th>Où</th><th>Cause</th><th>Prévention</th></tr>
<tr><td>Oreille moyenne</td><td>Trompe d’Eustache fermée</td><td>Équilibrer tôt, ne pas forcer</td></tr>
<tr><td>Sinus</td><td>Nez bouché ou rhume</td><td>Ne pas plonger enrhumé</td></tr>
<tr><td>Masque</td><td>Air non compensé</td><td>Souffler par le nez dedans</td></tr>
<tr><td>Poumons</td><td>Volume sous le volume résiduel</td><td>Progresser par paliers, garder du souffle</td></tr></table></div>
<div class="callout trap"><span class="eyebrow">Piège</span>Le <b>« squeeze »</b> pulmonaire arrive quand le thorax est trop comprimé en profondeur : toux, crachats rosés, gêne. L’apnéiste arrête la séance.</div>
${S}`,
    approfondir: `
<h3>Le volume résiduel</h3>
<p>C’est l’air qui reste dans les poumons après une expiration complète. En profondeur, le volume des poumons s’en rapproche : en dessous, le risque de lésion augmente. Il varie selon les personnes, d’où une progression prudente.</p>
<h3>Après la bouteille</h3>
<p>Après une plongée bouteille, on <b>évite l’apnée profonde</b> : l’azote dissous augmente le risque d’accident. Délais à valider avec ton moniteur.</p>`,
    memo: [["Barotraumatisme", "Lésion due à la pression sur une cavité d’air."], ["Squeeze", "Poumons trop comprimés : arrêt de séance."], ["Après bouteille", "Pas d’apnée profonde."]],
    moniteur: ["Comment évaluer ma profondeur sans me mettre en danger ?", "Quel délai après une plongée bouteille ?"],
    quiz: [
      { q: "Un barotraumatisme en apnée survient surtout…", c: ["à la descente", "au repos en surface", "à la sortie de l’eau", "pendant le briefing"], a: 0, e: "À la descente la pression comprime les cavités d’air." },
      { q: "Pour éviter un placage du masque, on…", c: ["souffle un peu d’air par le nez dedans", "serre fort la sangle autour de la tête", "retient son souffle", "retire le masque"], a: 0, e: "On compense la pression en soufflant par le nez dans le masque." },
      { q: "Toux et crachats rosés après une descente profonde évoquent…", c: ["un barotraumatisme pulmonaire", "une simple fatigue musculaire passagère", "un rhume", "un lest trop lourd"], a: 0, e: "Ces signes évoquent une lésion pulmonaire : arrêt, oxygène, médecin." },
      { q: "Un nez bouché empêche surtout…", c: ["d’équilibrer oreilles et sinus", "de voir le fond", "de se lester", "de tenir la ligne"], a: 0, e: "Nez bouché : on ne peut plus équilibrer oreilles et sinus, d’où le risque de barotraumatismes." },
      { q: "Ton volume résiduel est…", c: ["l’air qui reste après une expiration complète", "le volume d’air contenu dans un gilet", "la capacité du lest", "un nombre de coups de palme"], a: 0, e: "C’est le volume restant après une expiration complète.", lvl: 2 },
      { q: "Quel risque l’azote dissous ajoute-t-il juste après une plongée bouteille ?", c: ["Un accident de décompression en apnée profonde", "Une meilleure flottabilité en apnée profonde", "Un masque qui s’embue", "Un lest trop lourd"], a: 0, e: "L’azote dissous augmente le risque d’accident de décompression : on évite l’apnée profonde après la bouteille.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-barotraumas", "ap-barotraumas", "Une descente trop ambitieuse", "Deux apnéistes · tombant · descente de 20 m", [
    [0, 5, "Début de descente", "Camille équilibre ses oreilles et souffle un peu d’air par le nez dans le masque : pas de gêne."],
    [3, 15, "Plus profond", "À 15 m, ses poumons sont très comprimés ; elle sent une gêne dans la poitrine et décide de ne pas insister.", "warn"],
    [6, 0, "En surface", "Elle tousse un peu rose : Sacha arrête la séance, met l’oxygène et alerte, puis elle voit un médecin.", "bad"]
  ], ["Barotraumatismes à la descente.", "Crachats rosés : arrêt, oxygène, médecin.", "Pas d’apnée profonde après la bouteille."]);

  C.module({
    id: "ap-entrainement", world: "ap-a3", depth: "−20 m", icon: "timer",
    title: "S’entraîner : tables CO₂ et O₂", sub: "À sec, assis, avec quelqu’un",
    essentiel: V + `
<p>Pour progresser en apnée, on s’entraîne avec des <b>tables</b>, <b>à sec</b>, assis ou allongé, <b>avec un binôme présent</b>.</p>
<h3>Table CO₂</h3>
<p>Le temps de <b>récupération diminue</b> à chaque apnée, l’apnée reste fixe : on s’habitue à une <b>quantité croissante de CO₂</b>.</p>
<h3>Table O₂</h3>
<p>Le temps de <b>récupération reste fixe</b>, l’apnée augmente : on s’habitue à un <b>manque d’oxygène</b> croissant. Plus risquée : elle se fait avec un encadrement.</p>
<div class="callout trap"><span class="eyebrow">Règle</span>On s’entraîne aux tables <b>à sec, jamais seul dans l’eau</b>, ni en conduisant, ni dans un bain.</div>
${S}`,
    approfondir: `
<h3>Progression</h3>
<p>Des séances courtes, régulières, avec repos : mieux vaut peu et souvent. On note ses sensations, on ne force pas pour battre un chiffre.</p>
<h3>Après l’entraînement</h3>
<p>Une apnée à sec est plus sûre qu’en piscine, mais le malaise reste possible : on reste assis, avec quelqu’un.</p>`,
    memo: [["Table CO₂", "Récupération qui raccourcit."], ["Table O₂", "Apnée qui s’allonge."], ["À sec", "Jamais seul, jamais dans l’eau seul."]],
    moniteur: ["Quelle table me conseilles-tu pour ma progression ?", "Comment organiser une séance à sec sans risque ?"],
    quiz: [
      { q: "Dans une table CO₂, ce qui diminue, c’est…", c: ["la durée de l’apnée", "le temps de récupération", "la température", "la profondeur"], a: 1, e: "Le repos raccourcit, l’apnée reste fixe : le CO₂ s’accumule." },
      { q: "Dans une table O₂, ce qui augmente, c’est…", c: ["le repos", "la durée de l’apnée", "la taille du lest", "le nombre de binômes"], a: 1, e: "Le repos est fixe et l’apnée s’allonge." },
      { q: "Où s’entraîne-t-on aux tables ?", c: ["À sec, assis, avec quelqu’un", "Seul dans l’eau du bain tiède", "Au volant", "Seul en piscine"], a: 0, e: "À sec, assis ou allongé, avec un binôme présent." },
      { q: "Quelle table est la plus risquée ?", c: ["La table CO₂", "La table O₂", "Aucune", "Les deux sont sans risque"], a: 1, e: "La table O₂ habitue au manque d’oxygène : plus risquée, donc encadrée." },
      { q: "Pour progresser, mieux vaut…", c: ["des séances courtes et régulières", "une seule très longue séance", "battre son record chaque fois", "s’entraîner à jeun seul"], a: 0, e: "Courtes et régulières, avec des repos, sans forcer.", lvl: 2 },
      { q: "Pourquoi une table CO₂ ne remplace-t-elle pas la surveillance ?", c: ["Le malaise reste possible même à sec", "Elle est interdite par la fédération", "Elle chauffe les poumons", "Elle supprime le CO₂"], a: 0, e: "Même à sec, un malaise est possible : on reste avec quelqu’un.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-entrainement", "ap-entrainement", "Une table CO₂ à sec", "Deux apnéistes · salle · tapis", [
    [0, 0, "En place", "Camille s’installe assise, Sacha à côté de elle avec un chronomètre."],
    [2, 0, "Première apnée", "Elle fait sa première apnée, puis un repos long : la table CO₂ commence avec un repos généreux."],
    [5, 0, "Repos qui raccourcit", "À chaque série, le repos raccourcit : le CO₂ s’accumule, elle reste détendue et signale tout malaise.", "ok"]
  ], ["Table CO₂ : repos qui diminue.", "Table O₂ : apnée qui augmente.", "À sec, jamais seul."]);

  C.addCards([
    { id: "ap-c13", m: "ap-barotraumas", f: "Squeeze pulmonaire ?", b: "Thorax trop comprimé en profondeur : arrêt, oxygène, médecin." },
    { id: "ap-c14", m: "ap-entrainement", f: "Table CO₂ vs O₂ ?", b: "CO₂ : repos qui diminue. O₂ : apnée qui augmente." }
  ]);
  C.addGlossary([
    { id: "ap-squeeze", t: "Squeeze", d: "Lésion des poumons (ou d’une cavité) par compression trop forte en profondeur. Toux, crachats rosés : on arrête la séance.", m: "ap-barotraumas", art: "gauge" },
    { id: "ap-table", t: "Table d’entraînement", d: "Série d’apnées à sec avec des temps de repos prévus. CO₂ : repos qui diminue. O₂ : apnée qui augmente.", m: "ap-entrainement", art: "timer" }
  ]);

  C.procs = (C.procs || []).concat([
    { id: "proc-ap-squeeze", m: "ap-barotraumas", title: "Toux rosée après une descente",
      q: "Après une descente à 20 m, ton binôme tousse et crache un peu de rose. Remets les gestes dans l’ordre.",
      steps: ["Arrêter la séance", "L’installer au calme, demi-assis", "Mettre l’oxygène et noter l’heure", "Alerter les secours", "Surveiller sa respiration jusqu’au relais"],
      extra: ["Lui faire refaire une descente plus courte", "Le laisser nager pour se détendre", "Lui donner à boire très chaud", "Attendre le lendemain pour décider"],
      e: "Toux et crachats rosés évoquent une lésion pulmonaire : on arrête la séance, on installe la victime, on met l’oxygène, on alerte et on surveille. Pas de reprise sans avis médical." }
  ]);
})();
