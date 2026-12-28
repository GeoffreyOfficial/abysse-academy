/* Abysse Academy 2.55 · APNÉE · RIFAA (ap-rifaa)
   Réactions et intervention face à un accident d'apnée : équivalent apnée du RIFAP.
   Gestes de secours : À FAIRE VALIDER par un moniteur d'apnée / formateur secourisme,
   selon les recommandations en vigueur et ta formation. */
(function () {
  "use strict";
  const C = AA.content, V = C.apnee.valid;
  const SEC = `<div class="callout check"><span class="eyebrow">Ta formation d’abord</span>Ces gestes suivent les recommandations publiques de secourisme. Ta formation RIFAA et ton moniteur priment : fais-les valider.</div>`;

  C.module({
    id: "ap-rifaa-syncope", world: "ap-rifaa", depth: "Récif 3", icon: "buoy",
    title: "Réagir à une syncope en apnée", sub: "Sortir, dégager, BTT, ventiler",
    essentiel: V + SEC + `
<p>Une syncope en apnée est une <b>urgence immédiate</b> : la victime est souvent le visage dans l’eau, sans réaction. Chaque seconde compte, mais <b>sans te mettre en danger</b>.</p>
<h3>Les gestes dans l’ordre</h3>
<ol><li><b>Sortir le visage de l’eau</b> et maintenir la tête : la bouche et le nez hors de l’eau.</li><li><b>Retirer le masque</b> et dégager le visage.</li><li><b>BTT</b> : souffler (<i>blow</i>) sur le visage, tapoter (<i>tap</i>) les joues, parler (<i>talk</i>) fort pour obtenir une réaction.</li><li>Si pas de reprise rapide : <b>alerter</b> et <b>ventiler</b> (insufflations) jusqu’à la reprise de la respiration.</li><li>Dès que possible, <b>sortir de l’eau</b> et mettre l’oxygène.</li></ol>
<div class="callout ex"><span class="eyebrow">Souvent</span>Après un BTT et quelques secondes d’air, beaucoup d’apnéistes reprennent conscience. Mais on <b>alerte et on surveille quand même</b>.</div>`,
    approfondir: `
<h3>Dans l’eau ou au bord ?</h3>
<p>Si la victime ne respire pas, on ventile <b>dès que possible</b>, même dans l’eau si on sait le faire en sécurité, sinon on la ramène au bord ou au bateau.</p>
<h3>Pourquoi ventiler ?</h3>
<p>Le problème est le <b>manque d’oxygène</b>, pas un arrêt du cœur au départ. Redonner de l’air tôt évite que le cœur ne s’arrête.</p>`,
    memo: [["BTT", "Blow, Tap, Talk : souffler, tapoter, parler."], ["Voies aériennes", "Visage hors de l’eau, masque retiré."], ["Ventiler", "Si pas de respiration : insufflations, alerter."]],
    moniteur: ["Quel protocole de ventilation en eau applique-t-on ici ?", "Comment s’entraîne-t-on au BTT ?"],
    quiz: [
      { q: "Première action face à une syncope en apnée ?", c: ["Sortir le visage de l’eau", "Attendre le réveil", "Lui retirer le lest en dernier", "Appeler sans bouger"], a: 0, e: "On libère d’abord les voies aériennes : le visage hors de l’eau." },
      { q: "Que signifie BTT ?", c: ["Blow, Tap, Talk", "Breathe, Test, Time", "Bring, Tow, Tell", "Bag, Tube, Tank"], a: 0, e: "Souffler sur le visage, tapoter les joues, parler fort." },
      { q: "Pourquoi retire-t-on le masque ?", c: ["Pour dégager le visage et la bouche", "Pour le garder avec soi au retour", "Pour le nettoyer", "Pour l’alléger"], a: 0, e: "On dégage le visage pour vérifier la respiration et ventiler." },
      { q: "Si la victime ne respire pas malgré le BTT, on…", c: ["attend deux minutes", "alerte et ventile", "la laisse flotter", "lui donne à boire"], a: 1, e: "Sans respiration, on alerte et on ventile sans attendre." },
      { q: "Pourquoi ventiler tôt ?", c: ["Le manque d’oxygène est la cause : en redonner évite l’arrêt cardiaque", "Pour la réchauffer plus vite qu’avec une couverture de survie", "Pour la réveiller en la secouant", "Pour économiser de l’oxygène"], a: 0, e: "La syncope vient d’un manque d’oxygène : redonner de l’air protège le cœur.", lvl: 2 },
      { q: "Après une reprise rapide, on…", c: ["laisse l’apnéiste replonger", "alerte quand même et surveille", "ne dit rien", "le rentre à la nage seul"], a: 1, e: "Même après reprise, on alerte et on surveille : des complications peuvent apparaître.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-rifaa-syncope", "ap-rifaa-syncope", "Un apnéiste inerte à la surface", "Équipe de trois · bouée · mer calme", [
    [0, 0, "Repérage", "Léo remonte et s’affaisse, le visage dans l’eau, sans réponse. Inès se précipite, sans se mettre en danger."],
    [1, 0, "Voies aériennes", "Elle sort son visage de l’eau, retire le masque et dégage la bouche et le nez.", "warn"],
    [2, 0, "BTT", "Elle souffle sur son visage, tapote ses joues et lui parle fort : Léo ouvre les yeux et respire.", "ok"],
    [4, 0, "Alerte et surveillance", "Inès fait quand même alerter, rejoint le bord et donne l’oxygène, en surveillant sa respiration."]
  ], ["Visage hors de l’eau, masque retiré.", "BTT : souffler, tapoter, parler.", "Alerter et ventiler si pas de respiration."]);

  C.module({
    id: "ap-rifaa-bilan", world: "ap-rifaa", depth: "Récif 3", icon: "phone",
    title: "Alerter, oxygène et bilan", sub: "Message d’alerte, oxygène, surveillance",
    essentiel: V + SEC + `
<h3>Alerter</h3>
<p>Un message d’alerte clair : <b>qui</b> appelle, <b>où</b> (position du bateau ou du site), <b>quoi</b> (syncope en apnée), <b>état</b> de la victime, <b>gestes déjà faits</b>. En mer : <b>VHF canal 16</b> ou <b>196</b> ; sur terre : <b>15</b> ou <b>112</b>.</p>
<h3>L’oxygène</h3>
<p>On met l’oxygène <b>dès que possible</b>, même si la victime se sent bien : un manque d’oxygène a duré. On note l’heure de mise en route.</p>
<h3>Le bilan</h3>
<ul><li>Répond-elle ? Respire-t-elle normalement ?</li><li>Que s’est-il passé : apnée, profondeur, durée, heure de la syncope.</li><li>La garder <b>au chaud</b>, au calme, <b>demi-assise ou allongée</b> selon son état.</li></ul>`,
    approfondir: `
<h3>Pourquoi garder la victime en observation ?</h3>
<p>Après une syncope en apnée, des complications peuvent apparaître plus tard (poumon, cœur). On ne reprend pas l’eau le même jour sans avis médical.</p>
<h3>Matériel</h3>
<p>Le matériel de secours (oxygène, couverture de survie, trousse) doit être accessible et vérifié avant la séance.</p>`,
    memo: [["Alerte", "Qui, où, quoi, état, gestes faits."], ["Oxygène", "Dès que possible, noter l’heure."], ["Surveillance", "Au chaud, au calme, on ne remet pas à l’eau."]],
    moniteur: ["Où se trouve le matériel de secours sur ce site ?", "Qui alerte et qui fait le bilan dans l’équipe ?"],
    quiz: [
      { q: "En mer, pour alerter, on utilise…", c: ["la VHF canal 16 ou le 196", "une bouteille à la mer", "un message à un ami", "un appel au club le lendemain"], a: 0, e: "En mer : canal 16 de la VHF (CROSS) ou 196." },
      { q: "Dans un message d’alerte, on précise…", c: ["la couleur du lest", "la position et l’état de la victime", "le palmarès de l’apnéiste", "le nom du moniteur seulement"], a: 1, e: "La position et l’état de la victime sont indispensables aux secours." },
      { q: "Quand met-on l’oxygène ?", c: ["Dès que possible", "Après l’arrivée à l’hôpital", "Si elle le demande au bord", "Au bout d’une heure d’attente"], a: 0, e: "Dès que possible, même si elle se sent bien." },
      { q: "Pourquoi noter l’heure où l’oxygène est mis en route pour la victime ?", c: ["Pour guider les secours et le médecin", "Pour remplir le carnet du club", "Pour le planning du club", "Pour décider du prochain horaire"], a: 0, e: "La durée d’oxygénothérapie aide à la suite de la prise en charge." },
      { q: "Après une syncope en apnée, la victime…", c: ["peut replonger après avoir bu un café chaud", "reste en surveillance et ne replonge pas ce jour-là", "boit de l’alcool pour se remettre", "doit nager pour se réchauffer"], a: 1, e: "On la surveille, au chaud, sans reprise de l’eau sans avis médical.", lvl: 2 },
      { q: "Quel élément du message d’alerte aide à préparer la prise en charge ?", c: ["Les gestes déjà faits, comme l’oxygène depuis telle heure", "La météo prévue pour le mois prochain à terre", "Le nom du fabricant du masque", "Le lieu du prochain stage"], a: 0, e: "Les gestes déjà faits et leur heure orientent le médecin.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-rifaa-bilan", "ap-rifaa-bilan", "Alerter après une syncope", "Équipe de trois · bateau · VHF à bord", [
    [0, 0, "Alerte", "Pendant qu’Inès soigne Léo, Sacha appelle la VHF canal 16 et donne la position, l’état de Léo et les gestes déjà faits."],
    [3, 0, "Oxygène", "Inès met l’oxygène à Léo, note l’heure et garde le masque en place."],
    [6, 0, "Surveillance", "Léo est gardé au chaud et au calme, sa respiration est surveillée en attendant les secours.", "ok"]
  ], ["Alerte : qui, où, quoi, état, gestes faits.", "Oxygène dès que possible, noter l’heure.", "Surveillance au chaud, pas de remise à l’eau."]);

  C.module({
    id: "ap-rifaa-accidents", world: "ap-rifaa", depth: "Récif 3", icon: "cross",
    title: "Les autres accidents d’apnée", sub: "Barotraumatisme pulmonaire, œdème, noyade, froid",
    essentiel: V + SEC + `
<p>La syncope n’est pas le seul accident. Les secours reconnaissent aussi :</p>
<div class="tbl"><table><tr><th>Accident</th><th>Signes</th><th>Conduite</th></tr>
<tr><td>Barotraumatisme pulmonaire</td><td>Toux, crachats rosés, gêne respiratoire après une descente profonde</td><td>Oxygène, alerte, repos</td></tr>
<tr><td>Œdème pulmonaire d’immersion</td><td>Essoufflement, toux, crachats rosés</td><td>Sortir de l’eau, oxygène, alerte</td></tr>
<tr><td>Noyade</td><td>Eau inhalée, détresse</td><td>Sortir, ventiler, alerter</td></tr>
<tr><td>Hypothermie</td><td>Frissons, confusion</td><td>Sortir, réchauffer, surveiller</td></tr></table></div>
<div class="callout trap"><span class="eyebrow">Règle</span>Un apnéiste qui crache du sang ou a du mal à respirer après une apnée <b>arrête la séance</b> et est évalué par un médecin.</div>`,
    approfondir: `
<h3>Accident de désaturation ?</h3>
<p>Des apnées très profondes et répétées, avec peu de repos, peuvent provoquer un accident de décompression (« taravana »). Signes : vertiges, troubles de la vue ou de la parole. Oxygène et alerte, comme en plongée bouteille.</p>`,
    memo: [["Crachats rosés", "Arrêt de la séance, oxygène, médecin."], ["Noyade", "Sortir, ventiler, alerter."], ["Froid", "Sortir, réchauffer."]],
    moniteur: ["Quels signes me font arrêter la séance ?", "Que fait-on après un œdème d’immersion ?"],
    quiz: [
      { q: "Tu vois ton binôme tousser et cracher rose après une apnée : tu…", c: ["arrêtes la séance, alertes, oxygène en route", "continue la séance pour s’échauffer encore", "boit de l’eau chaude", "fait une apnée plus courte"], a: 0, e: "Ces signes évoquent une atteinte pulmonaire : arrêt, oxygène, médecin." },
      { q: "Une hypothermie se traite en…", c: ["sortant de l’eau et en réchauffant", "en replongeant plus profond pour s’échauffer", "faisant une apnée longue", "buvant froid"], a: 0, e: "On sort la victime de l’eau, on la réchauffe et on la surveille." },
      { q: "Sur une noyade, on…", c: ["sort, ventile et alerte", "attend", "masse le ventre", "lui donne à boire"], a: 0, e: "On sort la victime, on ventile et on alerte." },
      { q: "Le taravana désigne…", c: ["un accident de décompression en apnée répétée très profonde", "un type de palme longue conçue pour la profondeur", "une combinaison", "une ligne de descente"], a: 0, e: "Des apnées profondes répétées sans repos suffisant peuvent donner un accident de décompression.", lvl: 2 },
      { q: "Quel signe fait suspecter un problème pulmonaire ?", c: ["Des crachats rosés", "Un masque embué", "Un lest trop léger", "Une ligne emmêlée"], a: 0, e: "Les crachats rosés signalent un saignement pulmonaire.", lvl: 2 },
      { q: "Avant de reprendre l’eau après un incident pulmonaire, on…", c: ["attend l’avis d’un médecin", "reprend le lendemain sans avis", "fait un test de souffle seul", "plonge plus profond pour vérifier"], a: 0, e: "Un avis médical est nécessaire avant toute reprise." }
    ]
  });
  C.apnee.situ("ap-situ-rifaa-accidents", "ap-rifaa-accidents", "Crachats rosés après une descente", "Deux apnéistes · quai · séance profonde", [
    [0, 0, "Un signe inquiétant", "Après une descente profonde, Sacha tousse et crache un peu de rose. Inès arrête aussitôt la séance."],
    [2, 0, "Conduite", "Elle l’installe au calme, met l’oxygène, note l’heure et alerte les secours.", "warn"],
    [4, 0, "Avis médical", "Sacha est évalué par un médecin avant toute reprise de l’eau : il ne replonge pas ce jour-là.", "ok"]
  ], ["Crachats rosés : arrêt, oxygène, alerte.", "Noyade : sortir, ventiler, alerter.", "Pas de reprise sans avis médical."]);

  C.addCards([
    { id: "ap-c10", m: "ap-rifaa-syncope", f: "BTT ?", b: "Blow, Tap, Talk : souffler sur le visage, tapoter, parler fort." },
    { id: "ap-c11", m: "ap-rifaa-bilan", f: "Message d’alerte ?", b: "Qui, où, quoi, état de la victime, gestes déjà faits." },
    { id: "ap-c12", m: "ap-rifaa-accidents", f: "Crachats rosés après une apnée ?", b: "Arrêt de la séance, oxygène, alerte, médecin." }
  ]);
  C.addGlossary([
    { id: "ap-btt", t: "BTT", d: "Blow, Tap, Talk : souffler sur le visage, tapoter les joues, parler fort. Premier réflexe face à une syncope en apnée.", m: "ap-rifaa-syncope", art: "buoy" },
    { id: "ap-rifaa", t: "RIFAA", d: "Réactions et intervention face à un accident d’apnée : la qualification de secours de l’apnée, équivalent du RIFAP en plongée bouteille.", m: "ap-rifaa-syncope", art: "buoy" }
  ]);

  C.procs = (C.procs || []).concat([
    { id: "proc-ap-syncope", m: "ap-rifaa-syncope", title: "Syncope à la surface",
      q: "Un apnéiste remonte et s’affaisse, le visage dans l’eau, sans réaction. Remets les gestes du RIFAA dans l’ordre.",
      steps: ["Sortir son visage de l’eau", "Retirer le masque et dégager le visage", "Souffler sur le visage, tapoter, parler (BTT)", "Alerter et ventiler s’il ne respire pas", "Mettre l’oxygène dès que possible"],
      extra: ["Le laisser flotter le temps de chercher de l’aide", "Le secouer fortement par les épaules", "Attendre son réveil sans toucher", "Lui faire boire de l’eau sucrée"],
      e: "On libère d’abord les voies aériennes, puis on tente le BTT. Sans respiration, on alerte et on ventile, puis on met l’oxygène : le manque d’air est la cause." },
    { id: "proc-ap-reprise", m: "ap-rifaa-bilan", title: "Après la reprise de conscience",
      q: "Un apnéiste a repris conscience après une syncope. Remets les gestes dans l’ordre.",
      steps: ["Le sortir de l’eau", "L’installer au chaud et au calme", "Mettre l’oxygène et noter l’heure", "Alerter malgré l’amélioration", "Surveiller respiration et conscience"],
      extra: ["Le laisser replonger après quelques minutes", "Le faire marcher pour se réchauffer", "Lui donner un café très chaud", "Le renvoyer seul chez lui en voiture"],
      e: "Même s’il va mieux, on le sort de l’eau, on le garde au chaud, on met l’oxygène et on alerte : des complications peuvent apparaître. Il ne reprend pas l’eau ce jour-là." }
  ]);
})();
