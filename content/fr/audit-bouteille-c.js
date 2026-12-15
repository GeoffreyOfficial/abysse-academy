/* Abysse Academy · audit cours et quiz bouteille (lot c) : compléments de cours, schémas, questions ajoutées EN FIN de quiz.
   Monde RIFAP (r-*) et monde nitrox (nx-*). Texte ajouté par C.enrich (survit à la traduction), questions par C.extend. */
(function () {
  "use strict";
  const C = AA.content;
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const chk = t => `<div class="callout check"><span class="eyebrow">À faire valider avec ton moniteur</span>${t}</div>`;
  const trap = t => `<div class="callout trap"><span class="eyebrow">Piège</span>${t}</div>`;
  const ex = (t, lab) => `<div class="callout ex"><span class="eyebrow">${lab || "Exemple"}</span>${t}</div>`;
  /* Bonne réponse placée à tour de rôle sur les positions 0 à 3 (rotation fixe, équilibrée). */
  const POS = [2, 0, 3, 1, 1, 3, 0, 2]; let K = 0;
  const Q = (q, good, bad, e) => { const p = POS[K++ % POS.length], c = bad.slice(); c.splice(p, 0, good); return { q, c, a: p, e }; };

  /* ---------- Schémas : mini constructeurs (même style que diagrams-plus.js) ---------- */
  const wrap = (s, n) => { const L = []; let cur = ""; String(s).split(" ").forEach(x => { if ((cur + " " + x).trim().length > n && cur) { L.push(cur.trim()); cur = x; } else cur += " " + x; }); if (cur.trim()) L.push(cur.trim()); return L; };
  const lines = (x, y, arr, cls, lh) => `<text x="${x}" y="${y}" class="${cls}">${arr.map((l, i) => `<tspan x="${x}" dy="${i ? lh : 0}">${esc(l)}</tspan>`).join("")}</text>`;
  const fig = (vb, body, cap) => `<figure class="diagram anim"><svg viewBox="${vb}" role="img" aria-label="${esc(cap)}">${body}</svg><figcaption>${cap}</figcaption></figure>`;
  const flow = (steps, cap) => {
    let y = 10; const rows = steps.map(([title, det], i) => {
      const d = det ? wrap(det, 52) : [], h = 30 + d.length * 18, g = `<g class="an-step" style="--i:${i}">
        <circle cx="24" cy="${y + 14}" r="14" class="d-pri"/><text x="24" y="${y + 19}" class="t-num" text-anchor="middle">${i + 1}</text>
        <text x="50" y="${y + 19}" class="d-strong">${esc(title)}</text>${d.length ? lines(50, y + 40, d, "d-text", 18) : ""}</g>
        ${i < steps.length - 1 ? `<line x1="24" y1="${y + 30}" x2="24" y2="${y + h + 2}" class="s-pri an-dash" stroke-width="2"/>` : ""}`;
      y += h + 4; return g; }).join("");
    return fig(`0 0 520 ${y + 4}`, rows, cap);
  };
  /* Deux colonnes à comparer : [titre, [lignes]] à gauche et à droite. */
  const duo = (L, R, cap) => {
    const col = (x, [t, arr], cls) => { let y = 62; const body = arr.map(s => { const w = wrap(s, 28), r = lines(x + 14, y, w, "d-text", 16); y += 8 + w.length * 16; return r; }).join(""); return { body: `<text x="${x + 115}" y="34" class="${cls}" text-anchor="middle">${esc(t)}</text>${body}`, y }; };
    const a = col(20, L, "t-ok"), b = col(270, R, "t-bad"), h = Math.max(a.y, b.y) + 10;
    return fig(`0 0 520 ${h}`, `<rect x="20" y="8" width="230" height="${h - 14}" rx="16" class="d-soft"/><rect x="270" y="8" width="230" height="${h - 14}" rx="16" class="d-soft"/>${a.body}${b.body}`, cap);
  };
  C.addDiagrams({
    "rf-bilan": () => flow([["Conscience", "Je lui parle, je lui demande de serrer ma main. Hémorragie visible : je l’arrête tout de suite."], ["Respiration", "Tête basculée, menton élevé : je regarde, j’écoute, je sens pendant 10 secondes."], ["Circulation", "Saignement, couleur de la peau, sueurs."], ["Plaintes et signes", "Douleur, fourmillements, vision, équilibre, marbrures."], ["Plongée et heures", "Profondeur, durée, paliers, incidents, heure des premiers signes."], ["Refaire et noter", "À chaque changement : nouveau bilan, fiche mise à jour."]], "Le bilan : d’abord ce qui menace la vie, ensuite ce qui renseigne les secours."),
    "rf-rcp": () => flow([["Ne répond pas, ne respire pas normalement", "Hoquets rares = arrêt cardiaque. On ne perd pas de temps."], ["Alerter et faire apporter le DAE", "Une autre personne appelle ; toi, tu restes sur la victime."], ["30 compressions", "Centre de la poitrine, bras tendus, fortes et rapides, poitrine qui remonte."], ["2 insufflations (BAVU sur l’O₂)", "Poitrine qui se soulève, une seconde environ chacune."], ["DAE dès qu’il arrive", "Électrodes sur poitrine sèche, personne ne touche pendant l’analyse."], ["Reprendre tout de suite", "Après le choc comme après « pas de choc ». Relais environ toutes les 2 minutes."]], "L’enchaînement de la réanimation, de l’arrêt constaté à l’arrivée des secours."),
    "rf-sortie": () => flow([["Flottabilité positive", "Gilet de la victime (et le tien) gonflé, lest largué si besoin."], ["Visage hors de l’eau", "Masque retiré s’il gêne, signe de détresse vers le bateau."], ["Tractage sur le dos", "Tête ou robinetterie tenue, tu parles à la victime."], ["Déséquiper dans l’eau", "Lest et bloc retirés avec l’aide de l’équipage."], ["Hisser à plat, à plusieurs", "Sans effort de la victime, tête protégée."], ["Bilan, oxygène, alerte", "À l’abri du soleil et du vent, couverte, surveillée."]], "De l’eau au pont : chaque étape protège la victime et le sauveteur."),
    "rf-acc": () => duo(["Signes d’alerte", ["ADD : fatigue, douleurs, fourmillements, marbrures", "Surpression : douleur thoracique, toux, crachat de sang", "Noyade : toux, mousse, peau bleutée", "Hypothermie : frissons, confusion, gestes lents", "Malaise cardiaque : douleur serrée dans la poitrine"]], ["Réflexe commun", ["Allonger ou installer à l’abri", "Oxygène au plus tôt, sans attendre la certitude", "Alerter avec les paramètres de plongée", "Noter l’heure des premiers signes", "Surveiller : le déni retarde les secours"]], "Reconnaître sans diagnostiquer : des signes variés, une conduite commune."),
    "nx-calc": () => flow([["Choisis la Pp O₂ max", "1,4 bar (fond), parfois 1,6 : fixée par ta structure."], ["Divise par la fraction d’O₂", "1,4 ÷ 0,36 = 3,89 bar absolus."], ["Retire 1 bar", "3,89 − 1 = 2,89 bar."], ["Multiplie par 10", "28,9 m."], ["Arrondis vers le bas", "MOD = 28 m, à écrire sur l’étiquette."]], "La MOD pas à pas (exemple : nitrox 36 %, Pp O₂ max 1,4 bar)."),
    "nx-toxo": () => duo(["Paul Bert · neurologique", ["Pp O₂ trop haute, même brève", "Vision tunnel, bourdonnements, tics, nausées", "Convulsions possibles sans prévenir", "Danger : perte de l’embout, noyade", "Prévention : MOD, pas d’effort"]], ["Lorrain Smith · pulmonaire", ["Pp O₂ modérée mais longue exposition", "Brûlure thoracique, toux, gêne respiratoire", "Plongées longues et répétées, O₂ thérapeutique", "Danger : irritation du poumon", "Prévention : limiter la dose cumulée"]], "Deux toxicités de l’oxygène : une affaire de niveau, l’autre de durée."),
    "nx-gaz": () => flow([["S’arrêter et se stabiliser", "À la profondeur prévue, sous la MOD du gaz de déco."], ["Identifier le bloc et le détendeur", "Étiquette : mélange, MOD, nom, analyse."], ["Faire vérifier par l’équipier", "Bon détendeur, bonne MOD, bonne profondeur."], ["Passer sur le nouveau gaz", "Premières respirations calmes, un œil sur la profondeur."], ["Régler l’ordinateur", "Il doit connaître le gaz respiré."]], "Le changement de gaz, geste par geste : le risque, c’est la précipitation.")
  });
  const setDiag = (id, d) => { const m = C.byId[id]; if (m && !m.diagram) m.diagram = d; };
  setDiag("r-bilan", "rf-bilan"); setDiag("r-rcp", "rf-rcp"); setDiag("r-sortie", "rf-sortie"); setDiag("r-acc", "rf-acc");
  setDiag("nx-calculs", "nx-calc"); setDiag("nx-toxo", "nx-toxo"); setDiag("nx-confirme", "nx-gaz"); setDiag("nx-base", "mod");

  /* =================== MONDE RIFAP =================== */

  /* ---- r-role ---- */
  C.enrich("r-role", {
    approfondir: `<h3>Le poste de secours d’un bateau</h3>
      <p>Avant d’appareiller, le plongeur RIFAP sait <strong>où est</strong> et <strong>ce que contient</strong> le poste de secours :</p>
      <ul><li>une bouteille d’oxygène, son détendeur-débitmètre, des masques à haute concentration (adulte) avec réserve ;</li>
      <li>un insufflateur manuel (BAVU) et des masques faciaux de plusieurs tailles ;</li>
      <li>un défibrillateur (DAE) avec électrodes de rechange et un rasoir ;</li>
      <li>couvertures de survie, eau plate, trousse de premiers secours, fiche d’évacuation, stylo ;</li>
      <li>le moyen d’alerte : VHF, téléphone, numéros affichés.</li></ul>
      <p>On n’y trouve <strong>aucun médicament à distribuer</strong> : le plongeur RIFAP ne soigne pas, il protège, surveille, oxygène et transmet.</p>
      <h3>Qui décide, qui exécute</h3>
      <p>Le <strong>directeur de plongée (DP)</strong> organise la sécurité et déclenche les secours. Dans l’urgence, une seule personne coordonne et répartit les rôles : alerte, oxygène, surveillance, fiche, accueil des secours. Trois sauveteurs qui s’agitent sans chef font moins bien qu’un seul bien guidé. Un plongeur RIFAP se met sous la direction du DP et exécute sa tâche.</p>
      <h3>Une obligation qui dépasse le club</h3>
      <p>En France, <strong>porter assistance à une personne en danger</strong> est une obligation légale pour toute personne qui peut le faire sans risque pour elle-même ni pour les tiers. Ne rien faire n’est donc pas neutre. Mais l’obligation porte sur l’<strong>action possible</strong> : alerter, aider selon ses moyens, jamais se mettre en péril.</p>
      <h3>Ce que le RIFAP apporte en plus du PSC1</h3>
      <p>Le PSC1 forme aux gestes de tous les jours. Le RIFAP y ajoute le <strong>milieu aquatique et la plongée</strong> : reconnaître les signes d’un accident de plongée, mettre en œuvre l’oxygène, sortir une victime de l’eau, remplir la fiche d’évacuation.</p>
      ${chk("Les prérequis exacts du RIFAP, son contenu à jour et la durée de validité de tes compétences dépendent de la fédération et de ton club. Le matériel minimum du poste de secours est fixé par la réglementation et par le règlement de ta structure.")}`,
    memo: [["Poste de secours", "O₂, BAVU, DAE, couvertures, eau plate, fiche, moyen d’alerte. Pas de médicaments."], ["Qui décide", "Le DP. Un seul coordonnateur, des rôles répartis."]],
    moniteur: ["Faire ouvrir le poste de secours au bateau : chaque stagiaire nomme et montre chaque élément, puis refait le même exercice les yeux fermés sur la trousse.", "Mettre en scène un accident où personne ne coordonne, puis rejouer avec un coordonnateur désigné : la différence de calme est le meilleur argument."]
  });
  C.extend("r-role", { quiz: [
    Q("Quel élément n’a pas sa place dans le poste de secours d’un bateau de plongée ?", "Des comprimés d’antalgique à distribuer", ["Des masques faciaux de plusieurs tailles pour le BAVU", "Un DAE avec ses électrodes de rechange, sèches", "Une couverture de survie et une bouteille d’eau plate"], "Le plongeur RIFAP ne donne aucun médicament : il protège, oxygène, surveille et transmet. Le reste est du matériel de secours normal."),
    Q("Sur le pont, quatre plongeurs entourent la victime, chacun fait un geste différent et personne n’appelle. Quel principe d’organisation manque ?", "Un coordonnateur qui répartit les rôles", ["Un maximum de personnes autour de la victime, pour aider", "Le retour immédiat au port, sans attendre de consignes", "Une discussion préalable sur la cause de l’accident"], "Sans chef, les tâches essentielles (surtout l’alerte) tombent entre les mailles. Un coordonnateur distribue des rôles clairs : alerte, O₂, surveillance, fiche."),
    Q("Un plongeur formé au RIFAP assiste à un malaise et ne fait rien : « ce n’est pas mon rôle, je ne suis pas le DP ». Sur le plan légal…", "l’obligation d’assistance vaut pour tous, sans risque pour soi", ["seul le directeur de plongée peut être mis en cause en cas de carence", "le diplôme RIFAP le dégage de toute obligation d’agir ensuite", "seul un médecin est tenu d’intervenir devant un accident"], "Porter assistance à une personne en danger est une obligation générale, dans la limite de ce qu’on peut faire sans se mettre en danger : alerter, aider, protéger."),
    Q("Qu’apporte le RIFAP que le secourisme de base ne couvre pas ?", "L’oxygène, les signes d’ADD, la sortie de l’eau, la fiche", ["Le massage cardiaque et le défibrillateur, absents du secourisme de base", "La position latérale de sécurité et l’alerte aux secours", "L’arrêt des hémorragies et l’aide à une victime qui s’étouffe"], "Le secourisme de base couvre les gestes de tous les jours. Le RIFAP ajoute ce qui est propre à la plongée et à l’eau."),
    Q("Un briefing annonce : « En cas d’accident, on remonte la victime, puis on cherche où est l’oxygène et quel est le numéro du CROSS. » Où est l’erreur ?", "Matériel, numéros et rôles se connaissent avant la plongée", ["Il faut appeler le CROSS avant de remonter la victime", "L’oxygène est inutile tant que la victime est dans l’eau", "Seul le DP doit connaître l’emplacement du matériel"], "Un secours se prépare avant. Chercher le matériel ou le numéro pendant l’accident fait perdre un temps précieux."),
    Q("Une palanquée remonte un équipier inconscient en surface, mais le bateau ne s’en rend pas compte. Quel maillon est rompu, et quel geste le rétablit ?", "L’alerte : le signe de détresse, répété jusqu’à la réaction du bateau", ["L’examen : on attend que le bateau remarque la palanquée", "La surveillance : on le laisse flotter le temps de vérifier le bateau", "La protection : on le tracte vite sans rien signaler à personne"], "Alerter, c’est d’abord faire savoir qu’il y a un accident. En surface, c’est le signe de détresse, avant tout autre geste."),
    Q("Pourquoi un plongeur RIFAP ne cherche-t-il pas à poser un diagnostic ?", "Il agit sur les signes ; le diagnostic revient au médecin", ["Le diagnostic est interdit tant que le bateau est en mer", "Un diagnostic erroné annule automatiquement l’assurance du club", "Il ne sert qu’à choisir le caisson de recompression adapté"], "Face à un signe suspect, la conduite est la même quelle que soit la cause : oxygène, alerte, surveillance. Le diagnostic n’est pas utile pour agir."),
    Q("Au retour, un plongeur saigne du doigt et un autre est inconscient et ne respire pas. Tu es seul pour deux victimes. Ta priorité ?", "Celui qui ne respire pas : alerter et réanimer", ["Le saignement, car on voit le sang et on peut l’arrêter vite", "Celui qui est conscient, car il peut t’aider ensuite", "Les deux en même temps, en alternant toutes les minutes"], "On traite d’abord ce qui menace la vie dans les minutes qui viennent : l’arrêt respiratoire passe avant une petite plaie."),
    Q("Après l’évacuation de la victime, quel geste reste utile au plongeur RIFAP ?", "Noter les faits et remettre le poste de secours en état", ["Ranger le bateau sans parler de l’accident à personne", "Reprendre la plongée prévue pour ne pas gâcher la sortie", "Jeter le matériel d’oxygène qui a servi, pour l’hygiène"], "Un poste de secours incomplet est un maillon cassé pour la sortie suivante ; les faits notés servent aux secours, au médecin et au retour d’expérience.")
  ] });

  /* ---- r-alerte ---- */
  C.enrich("r-alerte", {
    approfondir: `<h3>Quand le réseau manque</h3>
      <p>En mer, le téléphone n’a pas toujours de réseau. La <strong>VHF du bateau</strong> reste le moyen de référence : canal 16 pour la détresse, avec l’appel « MAYDAY » répété, le nom du bateau, la position. On connaît le fonctionnement de la VHF <em>avant</em> la plongée, pas pendant.</p>
      <h3>Donner des faits, pas des interprétations</h3>
      <p>« Elle va mal » ne dit rien. « Consciente, respire, douleur à l’épaule depuis 10 h 40, fourmillements dans la main » permet au médecin régulateur de décider. De même, tu décris ce que tu observes : tu n’annonces pas « c’est un ADD » comme une certitude.</p>
      <h3>Préparer l’arrivée des secours</h3>
      <ul><li>Une personne est désignée pour <strong>rester joignable</strong> et rappeler si besoin ; le téléphone reste libre.</li>
      <li>La <strong>fiche d’évacuation</strong> est prête : identité, heure des premiers signes, paramètres de la plongée, gestes réalisés, traitements et allergies connus.</li>
      <li>Le pilote garde la position et suit les consignes du CROSS : le <strong>point de rendez-vous</strong> est choisi par les secours, pas par le bateau.</li>
      <li>En cas d’<strong>hélitreuillage</strong>, on dégage le pont, on sécurise les objets légers, on suit les consignes de l’équipage de l’hélicoptère. La victime reste sous oxygène, surveillée, jusqu’au dernier moment.</li></ul>
      <h3>À terre</h3>
      <p>Le 15 (SAMU) et le 112 (numéro européen) conduisent à un médecin régulateur : tu lui donnes les mêmes informations qu’en mer, plus l’adresse exacte et les repères pour guider l’ambulance.</p>
      ${chk("Numéros et canaux exacts selon ta zone (CROSS, canal de travail, couverture réseau, numéro local à l’étranger) : ils figurent sur la fiche de sécurité du club. Vérifie-les avec ton moniteur avant chaque saison.")}`,
    memo: [["Faits", "Ce que tu vois, pas ce que tu supposes."], ["Après l’appel", "Rester joignable, fiche prête, position gardée."]]
  });
  C.extend("r-alerte", { quiz: [
    Q("Au mouillage, ton téléphone n’a pas de réseau mais le bateau a une VHF. Que fais-tu ?", "Appel de détresse sur la VHF, canal 16", ["Tu attends d’avoir du réseau en rentrant au port", "Tu appelles le club sur un canal de plaisance libre", "Tu fais des signes aux bateaux voisins, sans appeler"], "La VHF est le moyen de référence en mer : le canal 16 est surveillé pour la détresse. Attendre le retour au port serait dramatique."),
    Q("Un message d’alerte dit : « Ici Marie, un plongeur ne va pas bien, venez vite ! » Quelle information essentielle manque d’abord ?", "Où est le bateau et comment te rappeler", ["Le niveau de plongée de la victime et son âge", "La météo prévue pour l’après-midi sur la zone", "Le nom du pilote et celui du club de plongée"], "Sans position, personne ne sait où aller ; sans rappel, le dialogue coupe. Ce sont les deux premiers éléments à donner."),
    Q("Pourquoi vaut-il mieux dire « consciente, respire, douleur à l’épaule depuis 10 h 40 » que « elle va mal, c’est sûrement un ADD » ?", "Les faits aident le médecin ; une supposition l’égare", ["Un sigle comme ADD est interdit dans un message radio", "Un message court est toujours plus facile à enregistrer", "Le diagnostic n’est donné qu’après l’arrivée au port"], "Les secours cherchent des faits observables. Une supposition annoncée comme une certitude peut orienter mal."),
    Q("Un hélicoptère va hélitreuiller la victime. Que fait l’équipe du bateau ?", "Elle sécurise le pont et suit les consignes de l’équipage", ["Elle déploie voiles et bâches pour mieux signaler la zone", "Elle coupe l’oxygène pour alléger la victime avant le treuillage", "Elle fonce vers la côte pour raccourcir la distance"], "L’hélitreuillage est une manœuvre délicate dirigée par les secours. L’équipe prépare la zone (objets légers fixés) et obéit ; l’oxygène continue."),
    Q("Quelle information est la moins utile sur une fiche d’évacuation ?", "Le tarif de la sortie de plongée", ["Le profil de la plongée et les paliers réalisés", "Les traitements et allergies connus de la victime", "L’heure de sortie de l’eau et des premiers signes"], "La fiche sert à l’équipe médicale : horaires, paramètres de plongée, gestes réalisés, antécédents utiles."),
    Q("Pourquoi désigner quelqu’un qui reste joignable après l’appel ?", "Le médecin régulateur peut rappeler pour des consignes", ["Pour garder la ligne occupée et bloquer les autres appels", "Parce que le CROSS rappelle toujours pour vérifier l’identité", "Pour que le pilote ne touche pas à son propre téléphone"], "Une ligne libre et une personne qui répond évitent de perdre le contact pendant l’évolution de l’état de la victime."),
    Q("À terre, un accident de plongée a lieu au bord d’un lac. Que dis-tu en plus de ce qui est dit en mer ?", "L’adresse précise et un repère pour guider l’ambulance", ["Le canal VHF du lac, pour tenir les secours informés", "Le nom du bateau, qui sert aussi à terre pour se repérer", "Rien de plus : les secours retrouvent seuls le site"], "À terre, l’accès est le problème : quelqu’un va guider les secours à la route, et tu donnes l’adresse exacte."),
    Q("Après ton message, le CROSS te demande de rester à l’écoute et de passer sur un autre canal. Tu…", "passes sur ce canal en gardant la veille", ["restes sur le 16 pour ne pas manquer d’autres appels", "coupes la radio pour économiser la batterie du bateau", "demandes au club de gérer le canal à ta place"], "Le CROSS organise la suite des communications : on suit ses consignes sans discuter."),
    Q("Le bateau doit-il rentrer au port sans attendre pendant que le CROSS est en ligne ?", "Seulement si les secours le demandent", ["Oui : plus on est près de la côte, plus les secours sont rapides", "Oui, mais en coupant la radio pour se concentrer sur la route", "Non : il doit rester à la même position, quoi qu’il arrive"], "Le point de rendez-vous (port, plage, hélitreuillage) dépend des moyens engagés : le bateau suit les consignes du centre de secours.")
  ] });

  /* ---- r-o2 ---- */
  C.enrich("r-o2", {
    approfondir: `<h3>Pourquoi l’oxygène pur aide</h3>
      <p>Respirer de l’oxygène pur supprime l’azote de l’air inspiré : le gradient d’azote entre les tissus et le sang augmente, l’azote en excès <strong>s’élimine plus vite</strong>, et les tissus mal irrigués reçoivent plus d’oxygène. C’est pourquoi on le donne <strong>au plus tôt</strong>, sans attendre une certitude.</p>
      <h3>Le matériel, de la bouteille au visage</h3>
      <ul><li><strong>Bouteille</strong> d’oxygène médical, calée et à l’abri de la chaleur et des chocs ;</li>
      <li><strong>détendeur-débitmètre</strong> : on règle le débit en L/min ;</li>
      <li><strong>masque à haute concentration</strong> avec ballon réserve : le ballon doit rester <strong>gonflé</strong> pendant que la victime inspire, sinon elle aspire de l’air ambiant et la concentration chute ;</li>
      <li><strong>BAVU</strong> relié à l’oxygène pour la victime qui ne respire pas.</li></ul>
      <h3>Ouvrir doucement, et pourquoi</h3>
      <p>Une ouverture brutale comprime et échauffe le gaz dans le détendeur : en présence d’un résidu gras, c’est un risque d’<strong>incendie</strong>. Le robinet s’ouvre lentement, sans se tenir face au manomètre.</p>
      <h3>Calculer à l’envers : combien de pression me faut-il ?</h3>
      <p>La formule se retourne : <strong>pression minimale = débit × durée ÷ volume</strong>.</p>
      ${ex("Évacuation estimée à 45 min, débit 15 L/min, bouteille de 5 L : 15 × 45 = 675 L ; 675 ÷ 5 = <strong>135 bar</strong> au minimum, avant de partir. Avec deux victimes sous O₂ en même temps, le débit double et l’autonomie est divisée par deux : 5 L à 200 bar donnent environ 33 min.", "Exemple chiffré")}
      <h3>Après usage</h3>
      <p>On signale la consommation au responsable, la bouteille est rechargée ou remplacée avant la sortie suivante, et on note l’heure de mise sous oxygène et de fin sur la fiche.</p>
      ${chk("Le débit exact, le matériel utilisé selon l’état de la victime et la réglementation sur l’oxygène médical (rechargement, contrôles) : à confirmer avec ton formateur et ton club.")}`,
    memo: [["Pression minimale", "Débit × durée ÷ volume."], ["Ballon réserve", "Reste gonflé, sinon la concentration chute."], ["Ouverture", "Lente : un choc de gaz échauffe, et le gras brûle."]]
  });
  C.extend("r-o2", { quiz: [
    Q("Petite bouteille d’O₂ du bateau : 2 L gonflés à 180 bar. Au débit de 15 L/min, elle tient environ…", "≈ 24 min", ["≈ 12 min", "≈ 48 min", "≈ 36 min"], "Volume : 2 × 180 = 360 L ; 360 ÷ 15 = 24 min. Une petite bouteille se vide vite."),
    Q("Évacuation estimée à 45 min, débit 15 L/min, bouteille de 5 L. Pression minimale à lire avant de partir ?", "135 bar", ["90 bar", "225 bar", "68 bar"], "Besoin : 15 × 45 = 675 L ; 675 ÷ 5 = 135 bar. On calcule à l’envers pour savoir si la bouteille suffit."),
    Q("Bouteille de 4 L à 150 bar. Pour tenir 40 minutes, quel débit maximal peut-on délivrer ?", "15 L/min", ["10 L/min", "24 L/min", "6 L/min"], "Volume : 4 × 150 = 600 L ; 600 ÷ 40 = 15 L/min, soit le débit du masque à haute concentration."),
    Q("Une bouteille de 5 L à 200 bar a déjà débité 20 minutes à 15 L/min. Combien de temps d’oxygène reste-t-il à ce débit ?", "≈ 47 min", ["≈ 66 min", "≈ 33 min", "≈ 20 min"], "Consommé : 20 × 15 = 300 L ; reste 1 000 − 300 = 700 L ; 700 ÷ 15 ≈ 47 min. Le calcul se refait en cours d’évacuation."),
    Q("Quel est le bon ordre de mise en route de l’oxygène ?", "Ouvrir doucement, régler le débit, gonfler la réserve, poser le masque", ["Poser le masque, ouvrir, régler le débit, gonfler la réserve", "Régler le débit, poser le masque, gonfler la réserve, ouvrir", "Gonfler la réserve, poser le masque, ouvrir, régler le débit"], "Le masque se pose quand l’oxygène arrive déjà et que la réserve est pleine : sinon la victime respire un ballon vide."),
    Q("Pourquoi faut-il ouvrir lentement le robinet d’une bouteille d’oxygène ?", "Un choc de gaz échauffe et peut enflammer un résidu gras", ["Pour que le manomètre se stabilise plus vite à l’ouverture", "Pour éviter de gaspiller de l’oxygène à chaque ouverture", "Pour que le froid du gaz ne givre pas le masque"], "La compression rapide du gaz échauffe le détendeur ; en milieu oxygène, un peu de graisse suffit à provoquer un incendie."),
    Q("Pourquoi le ballon réserve du masque doit-il rester gonflé pendant l’inspiration ?", "Il fournit le débit instantané, sinon la concentration chute", ["Il protège la victime du bruit de l’oxygène à l’oreille", "Il évite que le masque se colle sur le visage en inspirant", "Il permet de mesurer le volume d’oxygène consommé"], "À l’inspiration, la victime demande plus de gaz que le débit réglé : le ballon complète. Vide, il aspire de l’air extérieur."),
    Q("Pourquoi l’oxygène pur est-il utile en cas de suspicion d’ADD ?", "Il chasse l’azote en excès et oxygène les tissus", ["Il dissout les bulles d’azote en les écrasant dans le sang", "Il réchauffe la victime et ralentit sa circulation sanguine", "Il remplace le caisson de recompression sur le bateau"], "L’oxygène pur accroît le gradient d’élimination de l’azote et oxygène les tissus en souffrance : il ne remplace pas le caisson."),
    Q("Une bouteille d’O₂ est laissée couchée sur le pont, en plein soleil, sans calage. Où est l’erreur ?", "Elle doit être calée, à l’abri de la chaleur et des chocs", ["Elle doit rester là pour être accessible, sans rien changer", "Elle doit être vidée à moitié avant de naviguer, par prudence", "Elle doit être placée près du moteur pour rester tiède"], "Une bouteille sous pression se cale à l’abri de la chaleur et des chocs, tout en restant accessible."),
    Q("Après une évacuation où la bouteille d’O₂ du bateau a servi, que fais-tu ?", "Tu la signales et la fais recharger avant la sortie suivante", ["Tu la remets en place telle quelle : elle n’a servi qu’une fois", "Tu la ranges au fond du coffre jusqu’à la fin de la saison", "Tu la vides complètement pour gagner de la place à bord"], "Un poste de secours doit toujours être opérationnel : une bouteille entamée peut ne pas suffire pour le prochain accident.")
  ] });

  /* ---- r-vict ---- */
  C.enrich("r-vict", {
    approfondir: `<h3>Les gestes qui sauvent, au-delà du bilan</h3>
      <p><strong>Réaction de la victime.</strong> On lui pose une question simple et on secoue doucement les épaules : pas de réponse, pas de mouvement, c’est une inconscience.</p>
      <p><strong>Respiration bruyante.</strong> Une victime inconsciente qui ronfle ou gargouille a les voies aériennes partiellement bouchées : on rebascule la tête, on dégage la bouche et on revérifie.</p>
      <p><strong>Hémorragie.</strong> Un saignement abondant se traite <em>en priorité</em> par une <strong>compression directe</strong> avec la main (ou un tampon), puis un pansement compressif ; on alerte. Le garrot reste un ultime recours pour un membre.</p>
      <p><strong>Étouffement.</strong> Une personne qui ne peut plus parler ni tousser s’étouffe : on alterne claques dans le dos et compressions abdominales selon ta formation, et on alerte si l’obstruction persiste.</p>
      <p><strong>Convulsions.</strong> On protège la tête, on ne retient pas la victime, on ne met rien dans sa bouche ; la crise passée, on la met en PLS si elle respire.</p>
      <p><strong>Froid.</strong> Une victime inconsciente et mouillée se refroidit vite : on enlève les vêtements mouillés si possible, on la couvre (couverture de survie) tout en gardant la respiration sous surveillance.</p>
      <p><strong>Combinaison.</strong> Pour la réanimation, il faut découvrir la poitrine : on ouvre ou on coupe la combinaison, on sèche, on pose les électrodes.</p>
      ${trap("Laisser une victime inconsciente seule « le temps de chercher du matériel ». Elle ne reste jamais seule : on envoie quelqu’un d’autre chercher.")}
      ${chk("Le détail des gestes (positions, rythme des claques et compressions, hémorragie, garrot) évolue avec les recommandations : seule la formation pratique avec ton formateur valide ces gestes.")}`,
    memo: [["Hémorragie", "Compression directe d’abord, alerte."], ["Ronflement", "Voies aériennes bouchées : rebasculer la tête."], ["Seule", "Une victime inconsciente n’est jamais laissée seule."]]
  });
  C.extend("r-vict", { quiz: [
    Q("Une victime inconsciente respire bruyamment, avec un ronflement. Que fais-tu ?", "Rebasculer la tête, dégager la bouche, revérifier", ["Tu la secoues fort pour la réveiller complètement", "Tu la laisses telle quelle : elle respire donc ça va", "Tu lui donnes un peu d’eau pour dégager la gorge"], "Un ronflement signale des voies aériennes partiellement obstruées, souvent par la langue : on rebascule la tête et on contrôle."),
    Q("Pendant la PLS, comment doit être la tête de la victime ?", "En arrière, bouche vers le sol, main sous la joue", ["Penchée en avant, menton posé sur la poitrine", "Droite, le visage tourné vers le plafond", "Tournée vers l’épaule opposée, bouche fermée"], "La tête en arrière garde les voies aériennes ouvertes ; la bouche vers le bas laisse sortir liquides et vomissements."),
    Q("La victime en PLS cesse de respirer normalement. Tu…", "la remets sur le dos et réanimes", ["la gardes en PLS et attends tranquillement les secours", "lui donnes de l’eau pour la réveiller doucement", "la secoues jusqu’à ce qu’elle respire à nouveau"], "Un arrêt de la respiration en cours de surveillance est un arrêt cardiaque : on repasse sur le dos et on réanime, avec l’alerte."),
    Q("Un plongeur se coupe profondément la jambe sur une hélice et saigne abondamment. Première action ?", "Appuyer fort sur la plaie, puis pansement compressif", ["Poser un garrot en premier, pour gagner du temps", "Laver la plaie à l’eau douce avant toute chose", "Lui faire boire de l’eau sucrée pour compenser"], "La compression directe arrête la plupart des hémorragies. Le garrot est un dernier recours."),
    Q("Un plongeur mange sur le bateau, s’étrangle, ne peut plus parler ni tousser. Que fais-tu ?", "Gestes d’étouffement et alerte", ["Tu le fais boire de l’eau pour faire passer l’aliment", "Tu le laisses se débrouiller en toussant tout seul", "Tu le fais allonger sur le dos pour le calmer"], "S’il ne peut plus tousser ni parler, l’obstruction est grave : claques dans le dos et compressions abdominales selon ta formation, et alerte."),
    Q("Une victime inconsciente est mouillée et grelotte sur le pont par temps frais. Ta conduite ?", "Surveiller sa respiration, retirer le mouillé, la couvrir", ["La frictionner vigoureusement avec de l’eau chaude", "Lui donner une boisson chaude sucrée sans attendre", "La laisser dans sa combinaison mouillée pour garder la chaleur"], "Le froid aggrave l’état : on retire le mouillé, on couvre. On ne donne jamais à boire à une victime inconsciente."),
    Q("Un plongeur fait une convulsion sur le pont. Que fais-tu pendant la crise ?", "Protéger sa tête, sans le retenir ni rien lui mettre en bouche", ["Tu lui serres les mâchoires avec un chiffon plié", "Tu le maintiens fermement jusqu’à la fin de la crise", "Tu lui verses de l’eau sur le visage pour le réveiller"], "On évite de se blesser ou de blesser la victime. Après la crise : bilan, PLS si elle respire, oxygène, alerte."),
    Q("Pour poser les électrodes du défibrillateur sur un plongeur en combinaison, tu…", "dégages et sèches la poitrine, même en coupant la combinaison", ["poses les électrodes directement sur la combinaison", "attends que la victime enlève sa combinaison seule", "mouilles la combinaison pour améliorer le contact"], "Les électrodes doivent adhérer à une peau nue et sèche : on découvre rapidement la poitrine."),
    Q("Pour évaluer la réaction d’une victime allongée, le geste correct est…", "de lui parler fort et secouer doucement ses épaules", ["de la gifler pour la réveiller rapidement et sans attendre", "de verser de l’eau froide sur son visage et son cou", "de la soulever par les épaules pour la mettre assise"], "Voix + secousse douce : on cherche une réponse sans brutalité. Pas de réponse : inconsciente.")
  ] });

  /* ---- r-cas ---- */
  C.enrich("r-cas", {
    approfondir: `<h3>Quatre cas de plus pour s’entraîner</h3>
      <p><strong>Cas 5 · Le plongeur qui a bu la tasse.</strong> Après une panique, un plongeur a avalé de l’eau, il tousse, puis dit que « ça va ». Ton réflexe : oxygène, surveillance et avis médical <em>même s’il se sent bien</em> : une noyade peut se dégrader dans les heures qui suivent.</p>
      <p><strong>Cas 6 · Remontée bloquée.</strong> Un plongeur a paniqué et remonté vite en retenant sa respiration. En surface, douleur thoracique, toux, crachats sanglants. Ton réflexe : penser surpression pulmonaire, oxygène, position où il respire le mieux, alerte médicalisée, surveillance serrée.</p>
      <p><strong>Cas 7 · Plaie à l’échelle.</strong> Un plongeur se coupe en montant à bord et saigne beaucoup. Compression directe, alerte, surveillance de l’état général : l’hémorragie passe avant le reste.</p>
      <p><strong>Cas 8 · Retour à la maison.</strong> Six heures après la sortie, chez lui, un plongeur a des fourmillements dans les jambes. Il n’y a plus de club : il appelle le 15, dit qu’il a plongé, donne ses paramètres. Il ne conduit pas lui-même.</p>
      <h3>Les trois erreurs de ces cas</h3>
      <ul><li><strong>Attendre</strong> que ça passe.</li><li><strong>Se rassurer</strong> avec ce que dit la victime (« ça va »).</li><li><strong>Oublier</strong> de noter les heures et de transmettre les paramètres.</li></ul>`,
    memo: [["Aspiré de l’eau", "Même si ça va : O₂, surveillance, avis médical."], ["Hors du club", "15 ou 112, dire « j’ai plongé », ne pas conduire."]]
  });
  C.extend("r-cas", { quiz: [
    Q("Après une panique, un plongeur a avalé de l’eau et toussé. Il dit « ça va, c’est passé ». Ta conduite ?", "O₂, surveillance et avis médical, même s’il va bien", ["Tu le laisses repartir : il a toussé, l’eau est sortie", "Tu lui fais faire une deuxième plongée pour le rassurer", "Tu notes l’incident et tu le revérifies le lendemain"], "Une noyade, même discrète, peut se dégrader plusieurs heures après. L’avis médical est nécessaire."),
    Q("Un plongeur en surpression pulmonaire suspectée respire avec peine et préfère rester assis. Quelle position retiens-tu ?", "Celle où il respire le mieux, sous oxygène", ["Allongé à plat dos, de force, pour faciliter l’oxygène", "En PLS, même s’il est conscient et qu’il refuse", "Tête en bas, pour irriguer le cerveau"], "Une victime consciente qui respire mal choisit souvent sa meilleure position : on la lui laisse, on donne l’O₂ et on alerte."),
    Q("Un plongeur se coupe profondément en montant à bord et saigne beaucoup, mais il est conscient et parle. Tu…", "comprimes directement la plaie et fais alerter", ["lui demandes de rester debout pour surveiller la plaie", "attends qu’il se plaigne de la douleur pour t’en occuper", "nettoies la plaie à l’eau douce avant de comprimer"], "Une hémorragie abondante est une urgence : compression directe d’abord, alerte, surveillance."),
    Q("Chez lui, six heures après la dernière plongée, un plongeur a des fourmillements dans les jambes. Que doit-il faire ?", "Appeler le 15, dire qu’il a plongé, ne pas conduire", ["Attendre le lendemain, à son club, pour demander conseil", "Prendre une douche chaude et se coucher tôt", "Prendre sa voiture pour aller directement à l’hôpital"], "Les signes peuvent apparaître hors du club. Appeler les secours médicaux en disant qu’on a plongé, avec ses paramètres, et ne pas conduire."),
    Q("Tu es seul avec le pilote. Une victime est inconsciente et ne respire pas, le pilote ne connaît pas la radio. Que fais-tu ?", "Tu lui montres vite l’alerte puis tu réanimes", ["Tu pars en urgence au port sans alerter personne", "Tu commences la réanimation et alertes après dix minutes", "Tu attends que la victime ouvre les yeux pour alerter"], "L’alerte ne peut pas attendre : une consigne simple au pilote, puis tu te consacres à la victime."),
    Q("Le DAE annonce « pas de choc conseillé ». Que fais-tu ?", "Tu reprends les compressions et insufflations", ["Tu arrêtes la réanimation : le cœur va repartir", "Tu retires les électrodes et mets la victime en PLS", "Tu attends la prochaine analyse sans masser"], "« Pas de choc » ne veut pas dire « tout va bien » : la RCP continue jusqu’à l’arrivée des secours ou la reprise d’une respiration normale."),
    Q("Sous masque à oxygène, une victime consciente vomit. Que fais-tu ?", "Retirer le masque, tourner la tête, nettoyer, remettre", ["Tu laisses le masque en place : l’oxygène prime sur tout", "Tu coupes l’oxygène et attends la fin des nausées", "Tu la fais boire pour rincer l’estomac et continuer"], "Le vomi dans le masque est dangereux : on dégage, on nettoie la bouche, on remet le masque et on poursuit la surveillance."),
    Q("Les secours demandent les paramètres de plongée de la victime inconsciente, mais la fiche est vide. Que fais-tu ?", "Relever son ordinateur et interroger son équipier et le DP", ["Tu donnes des valeurs approximatives pour aller vite", "Tu réponds que ces informations n’ont aucune utilité", "Tu attends que la victime se réveille pour les demander"], "Les paramètres viennent de l’ordinateur de la victime, de son équipier et du DP. On ne les invente jamais : on dit ce qu’on sait, on précise ce qu’on ignore."),
    Q("Un plongeur veut quitter le bateau en voiture malgré des fourmillements ; il refuse l’oxygène. Tu…", "insistes, préviens le DP et alertes : il ne part pas seul", ["le laisses partir : c’est un adulte, il décide pour lui", "lui donnes une aspirine et tu le laisses rentrer chez lui", "attends qu’il revienne te demander de l’aide"], "Le déni est classique. On explique, on prévient le DP, on alerte : un plongeur symptomatique ne conduit pas.")
  ] });

  /* ---- r-bilan ---- */
  C.enrich("r-bilan", {
    approfondir: `<h3>Les questions qui renseignent vraiment</h3>
      <p>Pour le médecin, quatre infos pèsent lourd : <strong>quels signes</strong>, <strong>depuis quand</strong> (l’heure exacte du premier signe), <strong>quelle plongée</strong> (profondeur, durée, paliers, remontée) et <strong>quels antécédents</strong> (traitements, allergies, maladies connues).</p>
      <h3>Un test neurologique simple</h3>
      <p>Sans matériel : lui demander de <strong>serrer tes deux mains</strong>, de bouger les pieds, de dire s’il sent ton contact sur chaque membre, de parler. Tu ne le fais <strong>pas marcher</strong> ni tenir debout : un test se fait allongé, pour ne pas l’exposer à une chute.</p>
      <h3>Reconnaître un état de choc</h3>
      <p>Peau pâle, sueurs froides, pouls rapide et faible, victime agitée ou très lente : on l’allonge, on arrête une éventuelle hémorragie, on donne l’oxygène, on couvre et on alerte. La victime peut dire « ça va » alors que son état est grave.</p>
      <h3>Plusieurs victimes</h3>
      <p>On <strong>trie</strong> : d’abord celle qui ne respire pas, puis celle qui est inconsciente mais respire, puis les victimes conscientes avec signes. Une victime qui saigne abondamment est traitée très tôt. Un seul sauveteur ne peut pas tout faire : on alerte tout de suite pour obtenir des moyens.</p>
      ${trap("Faire attendre l’oxygène pour finir le bilan. Dès qu’un signe est suspect, l’O₂ part : le bilan se poursuit sous oxygène.")}`,
    memo: [["Test neuro", "Serrer les mains, bouger les pieds, sentir le contact : allongé."], ["Tri", "Ne respire pas, puis inconscient qui respire, puis conscient."]]
  });
  C.extend("r-bilan", { quiz: [
    Q("Une victime inconsciente saigne abondamment de la jambe. Pendant le bilan vital, que fais-tu ?", "Arrêter l’hémorragie dès que tu la vois", ["Tu termines le bilan complémentaire avant de t’en occuper", "Tu attends l’arrivée du DAE avant d’agir sur la plaie", "Tu ne fais rien de particulier : la victime est inconsciente"], "Une hémorragie abondante menace la vie en quelques minutes : elle se traite dès qu’elle est repérée, avant de poursuivre."),
    Q("Quelle question donne le plus d’informations utiles sur un possible ADD ?", "« Quels signes, et depuis quelle heure ? »", ["« As-tu bien mangé ce matin, avant de plonger ? »", "« Quel est le nom de ton club et de ton moniteur ? »", "« Préfères-tu boire du chaud ou du froid ? »"], "L’heure et la nature des premiers signes orientent la décision médicale. Le reste est secondaire."),
    Q("Peau pâle, sueurs froides, pouls rapide et faible, victime agitée. Ces signes évoquent…", "un état de choc : allonger, O₂, couvrir, alerter", ["un coup de soleil : mettre à l’ombre et laisser boire", "une simple fatigue : attendre au calme pendant une heure", "un mal de mer : ouvrir les hublots de la cabine"], "Ces signes témoignent d’une circulation défaillante. Même si la victime « va bien », l’état peut se dégrader."),
    Q("Quel test neurologique simple peut-on faire avec la victime allongée ?", "Serrer tes mains, bouger les pieds, dire ce qu’elle sent", ["La faire marcher en ligne droite sur le pont du bateau", "Lui faire tenir debout les yeux fermés quelques secondes", "Lui demander de courir sur place un instant"], "On teste en position allongée, pour ne pas risquer une chute. Une faiblesse ou une insensibilité d’un membre est un signe grave."),
    Q("Deux victimes : un plongeur conscient avec douleur à l’épaule, un autre inconscient qui respire. Qui prend-on en premier si tu es seul ?", "Le plus menacé, sans connaissance : PLS, O₂, alerte", ["Le conscient, car il peut te dire ce qui s’est passé", "Aucun des deux : tu attends les renforts sans agir", "Le plus lourd, pour le sortir plus vite de l’eau"], "On traite d’abord celui dont la vie est le plus menacée. L’alerte permet d’obtenir de l’aide pour le deuxième."),
    Q("Un plongeur est soupçonné d’ADD. Doit-on attendre la fin du bilan complet pour donner l’oxygène ?", "Non : l’O₂ part dès le premier signe suspect", ["Oui, sinon on masque les signes pour le médecin", "Oui, si le bilan dure moins d’une minute", "Non, on le donne quand la victime le demande"], "L’oxygène ne cache rien et son retard est dangereux : il est donné au plus tôt, le bilan continue sous O₂."),
    Q("Quelles informations sur la victime sont à transmettre en plus des signes et de la plongée ?", "Ses traitements, allergies et antécédents", ["Sa pointure et sa taille de combinaison de plongée", "Le nombre total de plongées inscrites à son carnet", "La couleur de son équipement et de son bloc"], "Le médecin doit connaître les traitements et allergies pour choisir les soins."),
    Q("« Pour que la victime soit plus à l’aise, je l’ai fait tenir debout pendant le bilan. » Où est l’erreur ?", "Avec des signes graves, elle doit être allongée", ["Il faut la faire tenir debout encore plus longtemps", "Le bilan ne se fait pas sur le pont du bateau", "La position debout masque les signes d’ADD au médecin"], "Allongée, la circulation est mieux assurée et le risque de chute disparaît. On adapte ensuite la position à l’état."),
    Q("Pendant la surveillance, l’état de la victime se dégrade nettement. Tu…", "refais le bilan, préviens les secours, notes l’évolution", ["attends le bilan prévu dans quinze minutes, comme d’habitude", "n’en parles qu’à l’arrivée des secours sur place", "retires le masque d’oxygène pour l’aider à respirer"], "Une dégradation change l’urgence : les secours doivent le savoir immédiatement, et le bilan est refait sans attendre.")
  ] });

  /* ---- r-rcp ---- */
  C.enrich("r-rcp", {
    approfondir: `<h3>Des compressions de qualité</h3>
      <ul><li><strong>Où</strong> : centre de la poitrine, sur une surface dure (on ne masse pas sur un matelas gonflable) ;</li>
      <li><strong>comment</strong> : bras tendus, épaules au-dessus de la victime, thorax enfoncé d’environ 5 à 6 cm chez l’adulte ;</li>
      <li><strong>rythme</strong> : 100 à 120 par minute ;</li>
      <li><strong>relâcher</strong> : la poitrine remonte complètement entre deux compressions ;</li>
      <li><strong>interruptions</strong> : aussi courtes que possible ; on se relaie vite pour ne pas s’épuiser.</li></ul>
      <h3>Insuffler avec le BAVU</h3>
      <p>Tête basculée, masque bien plaqué (pouce et index en C, autres doigts sous le menton), on presse le ballon environ <strong>une seconde</strong> : on vise le <strong>soulèvement visible</strong> de la poitrine, pas le gonflement maximal du ballon. À deux, l’un tient le masque, l’autre presse. Si la victime vomit, on la tourne sur le côté, on dégage la bouche, puis on reprend.</p>
      <h3>Le défibrillateur, quelques précautions</h3>
      <ul><li>Poitrine nue et <strong>sèche</strong> ; un patch médicamenteux gêne : on le retire et on essuie ;</li>
      <li>électrodes comme l’indique le schéma : sous la clavicule droite et sur le côté gauche ;</li>
      <li>pendant l’analyse et le choc, <strong>personne ne touche</strong> la victime ;</li>
      <li>on reprend immédiatement les compressions, qu’un choc ait été délivré ou non.</li></ul>
      <h3>Si on n’est pas formé aux insufflations</h3>
      <p>Des compressions continues valent mieux que rien. Mais un sauveteur formé au milieu aquatique fait compressions + insufflations.</p>
      <h3>Pourquoi on masse</h3>
      <p>La réanimation ne « redémarre » pas le cœur : elle <strong>maintient une circulation</strong> d’oxygène vers le cerveau en attendant le défibrillateur et les secours.</p>
      ${chk("Profondeur, rythme, nombre d’insufflations initiales du noyé (souvent cinq, puis les cycles 30:2) : valeurs des recommandations en vigueur, à valider sur mannequin avec ton formateur.")}`,
    memo: [["Qualité", "Dur, centre, bras tendus, 100 à 120/min, relâcher."], ["BAVU", "On vise le soulèvement de la poitrine, pas la force."], ["DAE", "Sec, personne ne touche, reprise immédiate."]]
  });
  C.extend("r-rcp", { quiz: [
    Q("Chez l’adulte, de combien environ enfonce-t-on le thorax à chaque compression ?", "5 à 6 cm", ["1 à 2 cm, pour ne pas blesser la victime", "8 à 10 cm, pour être sûr d’être efficace", "Le moins possible, de peur de casser des côtes"], "Les compressions doivent être efficaces : 5 à 6 cm environ. Des côtes cassées sont possibles, mais mieux vaut cela qu’une compression inefficace."),
    Q("Que cherche-t-on à obtenir en pressant le ballon du BAVU ?", "Le soulèvement visible de la poitrine, en 1 s", ["Le gonflement maximal du ballon, le plus fort possible", "Un son de ballon qui se vide complètement", "Une insufflation longue d’environ cinq secondes"], "L’objectif est le soulèvement visible du thorax. Trop de force ou de volume gonfle l’estomac et favorise les vomissements."),
    Q("La victime porte un patch médicamenteux sur la poitrine, à l’endroit de l’électrode. Que fais-tu ?", "Le retirer, essuyer la peau, poser l’électrode", ["Tu poses l’électrode par-dessus, sans le retirer", "Tu attends que le patch tombe de lui-même", "Tu cherches un autre DAE conçu pour les patchs"], "Un patch gêne le contact et peut brûler. On le retire et on essuie."),
    Q("Où se placent les électrodes du défibrillateur chez l’adulte ?", "Sous la clavicule droite et sur le côté gauche", ["Sur le dos et sur le milieu de l’abdomen", "Sur les deux épaules, symétriquement", "Au centre du thorax, l’une sur l’autre"], "Le courant doit traverser le cœur : les électrodes sont placées de part et d’autre, comme le schéma de chaque électrode l’indique."),
    Q("Tu n’es pas formé aux insufflations mais tu es seul avec une victime en arrêt. Que fais-tu ?", "Alerter, puis des compressions continues", ["Tu attends un sauveteur formé sans rien faire", "Tu fais des insufflations improvisées en continu", "Tu fais une compression toutes les dix secondes"], "Des compressions continues valent mieux que rien : le cerveau reste irrigué en attendant du renfort."),
    Q("La victime est allongée sur un matelas pneumatique mou du bateau. Que faut-il faire avant de masser ?", "La poser sur un plan dur et plat", ["La laisser sur le matelas, c’est plus confortable", "La surélever sur des coussins pour faciliter sa respiration", "La placer assise contre un bastingage du bateau"], "Sur une surface molle, la compression écrase le matelas au lieu d’enfoncer le thorax : il faut un plan dur."),
    Q("Pendant les insufflations, la victime vomit. Que fais-tu ?", "La tourner sur le côté, dégager la bouche, reprendre", ["Tu continues sans te préoccuper des vomissements", "Tu arrêtes définitivement la réanimation à ce stade", "Tu lui verses de l’eau dans la bouche pour la rincer"], "On évite que les vomissements obstruent les voies aériennes : on tourne, on dégage, on reprend."),
    Q("Quel est le but de la réanimation cardio-pulmonaire ?", "Irriguer le cerveau en attendant le DAE et les secours", ["Faire redémarrer le cœur à elle seule, par les compressions", "Réveiller la victime pour qu’elle parle aux secours", "Vider les poumons de l’eau avalée par la victime"], "La RCP ne redémarre généralement pas le cœur : elle maintient une circulation d’oxygène vers le cerveau et gagne du temps jusqu’au choc et aux soins."),
    Q("Pour changer de sauveteur pendant les compressions, on…", "change vite, par exemple pendant l’analyse du DAE", ["fait une pause d’une minute pour se concerter d’abord", "change au bout d’une heure de massage", "reste le même sauveteur du début à la fin"], "Chaque interruption réduit le flux sanguin : le relais est rapide et prévu à l’avance."),
    Q("Pourquoi réanimer un noyé en commençant par des insufflations est-il logique ?", "Son cœur s’est arrêté faute d’oxygène : on en apporte d’abord", ["Parce que ses poumons sont forcément pleins d’eau", "Parce que les compressions sont dangereuses chez un noyé", "Parce que le défibrillateur ne marche pas sur un noyé"], "Chez le noyé, l’oxygène manque en premier : les insufflations initiales apportent l’oxygène que les compressions feront circuler.")
  ] });

  /* ---- r-sortie ---- */
  C.enrich("r-sortie", {
    approfondir: `<h3>Remonter la victime depuis le fond</h3>
      <p>Une victime inconsciente au fond : on l’attrape, on gonfle progressivement son gilet, on peut larguer son lest (et au besoin le tien) pour avoir une flottabilité positive, et on <strong>contrôle la vitesse</strong> en purgeant : une remontée trop rapide ajoute le risque de surpression et d’ADD. Les voies aériennes sont dégagées (tête légèrement en arrière), le détendeur reste en place tant qu’elle respire.</p>
      <h3>Si elle ne respire pas en surface</h3>
      <p>Le temps compte : un sauveteur formé peut commencer des <strong>insufflations pendant le tractage</strong>, en faisant venir le bateau. Les gestes se pratiquent en eau avec un formateur.</p>
      <h3>Fatigue, courant, distance</h3>
      <ul><li>Fatigué ? Plutôt que de t’épuiser, tu fais venir le bateau à toi.</li>
      <li>Courant ? Tu te laisses dériver et le bateau te rejoint : lutter contre le courant fait deux victimes.</li>
      <li>Tu ne lâches jamais ton propre matériel flottant avant d’être sûr de flotter toi-même.</li></ul>
      <h3>Hisser à bord</h3>
      <ul><li><strong>Plateforme arrière</strong> : la victime est amenée à plat, sortie par l’équipage à plusieurs.</li>
      <li><strong>Hissage</strong> avec élingue ou palan : sangles sous les bras, tête soutenue.</li>
      <li>Pas d’aide à bord ? On utilise le moyen de hissage prévu et on demande l’aide de plongeurs en surface.</li></ul>
      <h3>Dès qu’elle est à bord</h3>
      <p>On l’essuie, on la couvre (couverture de survie), on la protège du soleil et du vent, puis bilan, oxygène, alerte.</p>
      ${chk("Les gestes de sauvetage aquatique (insufflations en tractant, largage de lest, hissage) et le matériel du bateau sont propres à chaque structure : à travailler en eau avec ton formateur.")}`,
    memo: [["Fatigué", "Fais venir le bateau."], ["Courant", "Ne lutte pas : dérive, le bateau te rejoint."], ["À bord", "Essuyer, couvrir, protéger, puis bilan, O₂, alerte."]]
  });
  C.extend("r-sortie", { quiz: [
    Q("Pendant la remontée, la victime inconsciente respire encore. Que fais-tu de son détendeur ?", "Le laisser en bouche, tête légèrement en arrière", ["Le retirer pour qu’elle respire librement l’eau libre", "Le remplacer par ton octopus sans lui tenir la tête", "Le purger sans arrêt pour la réveiller"], "Tant qu’elle respire, le détendeur reste en bouche et la tête est maintenue légèrement en arrière pour garder les voies aériennes ouvertes."),
    Q("Une victime ne respire pas en surface et le bateau est à 80 m. Ta conduite ?", "Détresse, bateau appelé, insufflations en tractant si formé", ["Tu la tractes sans rien faire jusqu’au bateau, même si c’est long", "Tu la laisses flotter et pars chercher du renfort à la nage", "Tu retires son bloc et reprends la plongée"], "En surface, l’air manque : on commence les insufflations dès que possible (sauveteur formé) tout en faisant venir le bateau."),
    Q("Après 50 m de tractage, tu es épuisé et le bateau est encore loin. Que fais-tu ?", "Tu signales ta détresse et fais venir le bateau", ["Tu forces jusqu’au bout : un sauveteur ne s’arrête jamais", "Tu abandonnes la victime pour aller plus vite", "Tu t’accroches à la victime pour te reposer sur elle"], "Un sauveteur épuisé devient une deuxième victime. Faire venir le bateau est la bonne décision."),
    Q("Le courant t’éloigne du bateau pendant que tu tractes la victime. Tu…", "te laisses dériver, fais signe, le bateau te rejoint", ["luttes à contre-courant pour revenir plus vite", "lâches la victime pour nager plus vite vers le bateau", "descends au fond pour sortir du courant de surface"], "Lutter contre le courant épuise : le bateau, plus mobile, vient te chercher."),
    Q("Arrivé à la plateforme arrière, comment la victime inconsciente est-elle sortie ?", "À plat, par l’équipage, sans effort de sa part", ["Elle monte seule, guidée à la voix par l’équipage", "On la laisse accrochée jusqu’au retour au port", "On la hisse par le bloc, en un seul geste"], "La victime ne fait aucun effort : plusieurs personnes la sortent horizontalement."),
    Q("Pour hisser une victime avec une élingue, où passent les sangles ?", "Sous les bras, tête soutenue", ["Autour du cou, pour bien la tenir", "Autour des chevilles, la tête en bas", "Autour de la taille, sans soutien de la tête"], "Le soutien sous les bras et de la tête évite les blessures et facilite la respiration."),
    Q("Tu es seul sur le bateau avec la victime en surface, sans équipage disponible. Ta solution ?", "Le moyen de hissage prévu, avec l’aide de plongeurs", ["Remorquer la victime jusqu’au port à vitesse maximale", "L’attacher à l’ancre en attendant l’arrivée des secours", "La hisser seul à la force des bras, en un effort"], "Hisser une personne seul expose à la blessure. On utilise le matériel prévu et on appelle de l’aide."),
    Q("La victime est à bord. Quelle est la première chose à faire après l’avoir allongée ?", "L’essuyer, la couvrir, puis bilan et oxygène", ["Rincer son équipement à l’eau douce sur le pont", "L’interroger longuement sur les détails de sa plongée", "L’asseoir pour qu’elle récupère plus vite"], "Un corps mouillé perd sa chaleur : on l’essuie et on le couvre en même temps que le bilan et l’oxygène."),
    Q("Pourquoi gonfler aussi son propre gilet en surface pendant un sauvetage ?", "Tu dois flotter sans effort pour pouvoir aider", ["Pour aller plus vite dans l’eau en tractant", "Pour que la victime s’accroche à toi plus facilement", "Pour économiser ton air pendant le tractage"], "Un sauveteur qui lutte pour rester à la surface s’épuise. Flotter est la base de tout sauvetage.")
  ] });

  /* ---- r-acc ---- */
  C.enrich("r-acc", {
    approfondir: `<h3>Au-delà de l’ADD : autres accidents à reconnaître</h3>
      <ul><li><strong>Hypothermie</strong> : frissons violents puis arrêt des frissons, parole lente, confusion. On met à l’abri, on retire le mouillé, on couvre, boisson chaude sucrée seulement si conscient ; pas d’alcool, pas de friction.</li>
      <li><strong>Intoxication au monoxyde de carbone</strong> (air pollué au gonflage) : maux de tête, nausées, vertiges, confusion. Oxygène, alerte, et on <strong>conserve le bloc</strong> pour analyse.</li>
      <li><strong>Barotraumatisme</strong> de l’oreille ou des sinus : douleur ou vertige, surtout si l’on a forcé à la compensation. Un vertige brutal avec nausées mérite un avis médical.</li>
      <li><strong>Narcose</strong> : euphorie, confusion en profondeur ; les signes <em>disparaissent</em> en remontant de quelques mètres, contrairement à un ADD.</li>
      <li><strong>Malaise cardiaque</strong> : douleur serrée dans la poitrine qui irradie, sueurs, essoufflement. Repos immédiat, position confortable, O₂, alerte : on peut le confondre avec un ADD, la conduite est la même.</li>
      <li><strong>Coup de chaleur</strong> : peau chaude et sèche, confusion, après effort et soleil. Ombre, déséquiper, refroidir, alerter.</li>
      <li><strong>Piqûres</strong> (vive, oursin, méduse) : retirer ce qui reste, eau chaude <em>supportable</em> pour les vives, avis médical si douleur intense ou malaise.</li></ul>
      <h3>Pourquoi le vol en avion est dangereux</h3>
      <p>La pression de la cabine est plus basse qu’au niveau de la mer : des bulles d’azote résiduelles peuvent grossir. D’où un <strong>délai</strong> à respecter entre la dernière plongée et un vol.</p>
      ${chk("Délais avant le vol et en altitude, soins pour les piqûres de la faune de ta région, conduite à tenir devant l’hypothermie : à confirmer avec ton moniteur et ton médecin de plongée.")}`,
    memo: [["Narcose", "Les signes s’effacent en remontant."], ["CO", "Maux de tête après le gonflage : O₂, alerte, garder le bloc."], ["Avion", "Un délai avant le vol : consulte la règle de ton club."]]
  });
  C.extend("r-acc", { quiz: [
    Q("À la sortie de l’eau, un plongeur grelotte violemment, parle lentement et paraît confus. Premier geste ?", "L’abriter, retirer le mouillé, le couvrir", ["Une douche brûlante et un verre d’alcool", "Le frictionner énergiquement avec une serviette", "Le faire courir pour se réchauffer rapidement"], "Hypothermie : on protège du froid, on retire le mouillé, on couvre (boisson chaude sucrée s’il est conscient). La friction et l’alcool aggravent la situation."),
    Q("Après une plongée avec des blocs gonflés près d’un compresseur thermique, deux plongeurs ont des maux de tête, des nausées et des vertiges. Tu penses à…", "une intoxication au CO : O₂, alerte, blocs gardés", ["un ADD cutané : on les couvre de crème solaire", "un mal de mer généralisé : air frais et repos", "une narcose tardive : on attend qu’elle passe"], "Un air pollué au gonflage explique des symptômes simultanés chez plusieurs plongeurs. L’O₂ est le traitement, les blocs sont une preuve."),
    Q("Euphorie et confusion à 40 m qui disparaissent en remontant de quelques mètres. C’est…", "une narcose, qui s’efface avec la profondeur", ["un ADD neurologique évolutif, à traiter d’urgence", "une toxicité pulmonaire de l’oxygène", "une surpression pulmonaire discrète"], "La narcose est liée à la pression de l’azote : en remontant, elle s’efface. Un ADD, lui, ne disparaît pas en remontant."),
    Q("Un plongeur de 55 ans ressent une douleur serrée dans la poitrine irradiant dans le bras gauche, avec sueurs. Conduite ?", "Repos, position confortable, O₂, alerte", ["Reprendre la plongée après une courte pause", "Lui faire boire de l’eau gazeuse pour la digestion", "Lui demander de marcher pour faire passer la douleur"], "Une douleur thoracique serrée est une urgence : repos, oxygène, alerte. L’origine importe peu pour agir."),
    Q("Pourquoi respecter un délai entre la dernière plongée et un vol ?", "Pression cabine plus basse : les bulles résiduelles grossissent", ["Parce que l’oxygène de l’avion est plus toxique", "Parce que l’air sec de l’avion déshydrate trop le plongeur", "Parce que le vol fatigue davantage après une plongée profonde"], "En altitude, la pression ambiante baisse : un reste d’azote dissous peut former ou agrandir des bulles."),
    Q("Un plongeur est piqué au pied par une vive : douleur intense. Que faire ?", "Eau chaude supportable et avis médical", ["Appliquer de la glace directement et serrer un garrot", "Sucer la plaie pour retirer le venin", "Ne rien faire : la douleur passe seule en quelques minutes"], "La chaleur détruit le venin thermolabile ; un avis médical est utile si la douleur est intense. Pas de garrot ni de succion."),
    Q("Vertige brutal avec nausées apparu à la remontée après une compensation forcée. À quoi penser ?", "À une atteinte de l’oreille : repos, avis médical", ["À une simple fatigue qui passera en dormant", "À un coup de soleil sur la nuque", "À une narcose tardive de remontée"], "Un vertige brutal peut traduire une atteinte de l’oreille interne : il faut arrêter de plonger et consulter."),
    Q("Sur le pont par forte chaleur, un plongeur est confus, rouge, avec une peau chaude et sèche. Il s’agit…", "d’un coup de chaleur : ombre, refroidir, alerter", ["d’une hypothermie : on le couvre davantage", "d’un ADD articulaire : on le met sous O₂ en priorité", "d’une simple fatigue : on le laisse dormir"], "Chaleur excessive : l’urgence est de refroidir. Ce n’est pas un tableau d’ADD."),
    Q("Un plongeur avec des signes d’ADD veut « se recompresser » en redescendant à l’eau. Pourquoi est-ce une mauvaise idée ?", "Risques d’hypothermie et de noyade : c’est médical", ["Parce que l’opération est trop longue à organiser", "Parce que la victime n’a plus de bloc utilisable", "Parce que l’eau abîme la combinaison de la victime"], "La recompression se fait en caisson médical, avec oxygène et surveillance. Dans l’eau, les risques dépassent les bénéfices."),
    Q("Un plongeur refuse que tu alertes malgré ses fourmillements. Tu respectes son refus ?", "Non : DP prévenu, alerte faite, il ne conduit pas", ["Oui : c’est son droit absolu, il ne faut rien faire", "Oui, mais tu notes son refus pour t’en protéger", "Non : tu lui fais boire beaucoup d’eau salée"], "Un blessé en déni n’est pas en état de juger. Prévenir le DP, alerter et garder un œil sur lui est la conduite attendue.")
  ] });

  /* =================== MONDE NITROX =================== */

  /* ---- nx-base ---- */
  C.enrich("nx-base", {
    approfondir: `<h3>L’air et le nitrox : de quoi parle-t-on ?</h3>
      <p>L’air contient environ 21 % d’oxygène et 79 % d’azote (on arrondit : il reste un peu d’argon). Un « nitrox » est tout mélange azote-oxygène dont l’oxygène dépasse 21 %. On l’écrit <strong>Nitrox 32</strong>, <strong>EAN32</strong> ou « 32 % », et en calcul <strong>FO₂ = 0,32</strong>, <strong>FN₂ = 0,68</strong>.</p>
      <h3>Dalton en une ligne</h3>
      <p>La pression partielle d’un gaz est sa fraction multipliée par la pression absolue : <strong>Pp = P abs × fraction</strong>. À 25 m (3,5 bar) avec un nitrox 36 % : Pp N₂ = 3,5 × 0,64 = <strong>2,24 bar</strong> (à l’air : 3,5 × 0,79 = 2,77 bar). Moins d’azote respiré, c’est tout l’intérêt.</p>
      <h3>Trois idées reçues à corriger</h3>
      <ul><li><strong>« On peut plonger plus profond »</strong> : faux. L’oxygène limite la profondeur, la MOD baisse quand le % monte.</li>
      <li><strong>« La narcose disparaît »</strong> : non. L’oxygène est lui aussi narcotique. Pour la narcose, on raisonne sur la profondeur <em>réelle</em>, pas sur l’EAD.</li>
      <li><strong>« On consomme moins »</strong> : non. La consommation dépend de l’effort et de la profondeur, pas du mélange.</li></ul>
      <h3>Comment planifier</h3>
      <ul><li><strong>Ordinateur nitrox</strong> : on règle le pourcentage, il calcule déco et Pp O₂ ;</li>
      <li><strong>tables nitrox</strong> dédiées, ou <strong>tables air à l’EAD</strong> (profondeur équivalente air, arrondie vers le haut) ;</li>
      <li>lire une table air à la profondeur <em>réelle</em> reste possible : c’est plus prudent, mais on ne profite pas du nitrox.</li></ul>
      <h3>Quand est-il utile ?</h3>
      <p>Surtout pour des plongées de 15 à 35 m, souvent répétées, où l’azote est le facteur limitant. À 45 m, un nitrox 32 % n’est pas utilisable : sa MOD est dépassée. L’azote résiduel d’une plongée nitrox se compte aussi pour la suivante, même au retour à l’air : l’ordinateur suit l’azote, quel que soit le mélange.</p>
      ${chk("Dans le cursus fédéral, le nitrox « simple » couvre en général les mélanges jusqu’à 40 % d’O₂ ; les mélanges plus riches relèvent du nitrox confirmé. Vérifie la limite exacte, les Pp O₂ retenues et les prérogatives avec ton moniteur.")}`,
    memo: [["Dalton", "Pp = P abs × fraction du gaz."], ["EAD", "Pour lire une table air. Pas pour la narcose."], ["Consommation", "Inchangée par le mélange."]],
    moniteur: ["Faire calculer à chaque stagiaire la Pp N₂ de l’air et d’un nitrox 32 % à 30 m avant de parler de MOD : le gain d’azote devient concret.", "Provoquer l’erreur « avec le nitrox, je descends plus bas » pour la corriger collectivement."]
  });
  C.extend("nx-base", { quiz: [
    Q("Un plongeur dit : « Au nitrox 36, j’irai à 40 m : moins d’azote, donc moins de narcose. » Où est l’erreur ?", "La MOD du 36 % est plus faible, la narcose demeure", ["Rien à corriger : le nitrox permet de descendre plus bas", "Il faut juste ajouter un palier de principe à 6 m", "Il suffit d’abaisser la Pp O₂ max sur l’ordinateur"], "À 1,4 bar, un nitrox 36 % a une MOD d’environ 28 m ; à 1,6 bar, environ 34 m. À 40 m, la Pp O₂ dépasse la limite, et l’oxygène reste narcotique."),
    Q("Pp N₂ d’un nitrox 36 % à 25 m ?", "≈ 2,24 bar", ["≈ 1,26 bar", "≈ 2,77 bar", "≈ 3,50 bar"], "P abs = 3,5 bar ; FN₂ = 0,64 ; 3,5 × 0,64 = 2,24 bar, contre 2,77 bar à l’air."),
    Q("Nitrox 32 %, plongée prévue à 45 m. Que peut-on dire ?", "Mélange inadapté : sa MOD est dépassée", ["Il convient : l’azote réduit compense la profondeur", "Il convient à condition de limiter la durée du fond", "Il convient avec un ordinateur réglé sur l’air"], "La MOD du 32 % est d’environ 33 m à 1,4 bar. À 45 m, la Pp O₂ approche 1,76 bar : danger neurologique."),
    Q("Tu lis une table air à la profondeur réelle pour une plongée au nitrox 32 %. Conséquence ?", "Plus prudent, mais sans profiter du nitrox", ["Plongée plus risquée : la table air sous-évalue l’azote", "Plongée impossible : une table air ne s’utilise pas ici", "Plongée équivalente : le mélange n’a aucun effet sur la déco"], "L’azote respiré est plus faible que prévu par la table air : la marge augmente. On perd seulement l’avantage du nitrox."),
    Q("Nitrox 40 %, Pp O₂ max 1,4 bar. MOD environ ?", "25 m", ["35 m", "30 m", "21 m"], "1,4 ÷ 0,40 = 3,5 bar ; moins 1 bar = 2,5 ; × 10 = 25 m."),
    Q("Pour utiliser directement un mélange nitrox sans calcul d’EAD, il faut…", "un ordinateur à mélange réglable ou des tables dédiées", ["un ordinateur réglé sur l’air, plus prudent", "des tables air lues à la profondeur maximale", "un profondimètre gradué en EAD"], "L’ordinateur nitrox intègre FO₂ et Pp O₂. Sinon, il faut des tables dédiées ou la méthode EAD."),
    Q("Pourquoi l’EAD ne sert-elle pas à estimer la narcose ?", "L’oxygène est narcotique aussi : la profondeur réelle compte", ["Parce que l’EAD n’est calculée qu’en surface", "Parce que la narcose dépend surtout de la température", "Parce que l’EAD ne concerne que le mélange de fond"], "L’EAD compare les pressions d’azote pour la décompression. La narcose dépend de tous les gaz respirés à la profondeur réelle."),
    Q("Plongée nitrox le matin, plongée à l’air l’après-midi. L’azote résiduel du matin…", "reste compté : l’ordinateur suit l’azote, quel que soit le gaz", ["disparaît car l’air de l’après-midi est un autre gaz", "n’existe pas, car le nitrox contient moins d’azote", "compte si l’intervalle dépasse deux heures"], "L’azote dissous ne disparaît pas parce qu’on change de bloc. L’ordinateur doit être remis sur le bon mélange."),
    Q("« Avec le nitrox, je consomme moins d’air. » Cette affirmation est…", "fausse : la consommation dépend de l’effort et de la profondeur", ["vraie : un gaz plus riche en oxygène incite à moins respirer", "vraie : le nitrox s’épuise plus lentement dans le bloc", "vraie à partir de 30 m de profondeur"], "On respire le même volume pour un effort donné. L’avantage du nitrox porte sur l’azote, pas sur la consommation.")
  ] });

  /* ---- nx-securite ---- */
  C.enrich("nx-securite", {
    approfondir: `<h3>Une check-list simple avant chaque plongée</h3>
      <ol><li><strong>Analyser</strong> le bloc soi-même ;</li><li><strong>étiqueter</strong> : % d’O₂, MOD, date, nom, et signer le registre ;</li><li><strong>régler l’ordinateur</strong> (mélange et Pp O₂ max) ;</li><li><strong>annoncer</strong> sa MOD à ses équipiers et la comparer avec le plan de plongée.</li></ol>
      <h3>Deux réglages faux, deux dangers différents</h3>
      <ul><li><strong>Ordinateur sur 32 % alors que le bloc est à 36 %</strong> : il croit respirer moins d’oxygène que la réalité, l’alarme de Pp O₂ vient <em>trop tard</em>. Danger : l’oxygène.</li>
      <li><strong>Ordinateur sur 36 % alors que le bloc est à 32 %</strong> : il croit respirer moins d’azote que la réalité, les paliers sont <em>trop courts</em>. Danger : l’ADD.</li></ul>
      <h3>Dans la palanquée</h3>
      <p>La profondeur de la palanquée respecte la <strong>MOD la plus faible</strong> parmi les mélanges emportés. Chaque plongeur contrôle <em>sa</em> MOD et <em>son</em> ordinateur.</p>
      <h3>Choisir sa Pp O₂ max</h3>
      <p>On retient en général 1,4 bar au fond pour garder une marge ; les valeurs plus hautes sont réservées à des usages précis (paliers, cursus supérieurs). Un mélange « à peu près 32 » n’existe pas : on <strong>mesure</strong> et on calcule avec la mesure.</p>
      ${ex("Plongée prévue à 28 m (3,8 bar), Pp O₂ max 1,4. Meilleur mélange : 1,4 ÷ 3,8 = 0,368, soit 36 %. Sa MOD : 1,4 ÷ 0,36 = 3,89 bar, soit 28,9 m, arrondie à <strong>28 m</strong>. On est pile à la limite : un 32 % (MOD 33 m) donne plus de marge.")}
      ${chk("La Pp O₂ max au fond et en décompression, le seuil de compatibilité oxygène du matériel et les règles de marquage varient selon la structure et le cursus : à confirmer avec ton moniteur.")}`,
    memo: [["Ordi trop bas en O₂", "Alarme O₂ trop tardive."], ["Ordi trop haut en O₂", "Paliers trop courts."], ["Palanquée", "MOD la plus faible."]]
  });
  C.extend("nx-securite", { quiz: [
    Q("Quel est le bon ordre avant une plongée au nitrox ?", "Analyser, étiqueter, régler l’ordinateur, annoncer sa MOD", ["Régler l’ordinateur, analyser, étiqueter, annoncer sa MOD", "Étiqueter, régler l’ordinateur, annoncer sa MOD, analyser", "Annoncer sa MOD, régler l’ordinateur, analyser, étiqueter"], "On règle l’ordinateur avec la valeur mesurée : l’analyse vient donc avant. L’annonce de la MOD à l’équipier clôt la préparation."),
    Q("Une étiquette indique « 36 % · MOD 29 m (Pp 1,4) ». Quelle est l’erreur ?", "29 m dépasse le calcul (28,9 m) : arrondir à 28 m", ["Il faut écrire la Pp O₂ en mètres, pas en bar", "Le pourcentage doit être noté en fraction décimale", "La MOD ne figure pas sur une étiquette"], "On arrondit toujours la MOD vers le bas : 1,4 ÷ 0,36 = 3,89 bar, soit 28,9 m, donc 28 m."),
    Q("Pour descendre à 28 m en gardant 1,4 bar de Pp O₂ au maximum, quel nitrox gonfler ?", "36 %", ["40 %", "32 %", "38 %"], "1,4 ÷ 3,8 bar = 0,368 : on arrondit vers le bas, 36 %. Sa MOD est 28 m : on est à la limite."),
    Q("Réglage de l’ordinateur : 32 %. Contenu réel du bloc : 36 %. Quel est le danger principal ?", "L’alarme de Pp O₂ se déclenche trop tard", ["Les paliers sont trop longs, la plongée est gâchée", "L’ordinateur refuse de démarrer la plongée", "La consommation est supérieure à ce qu’il affiche"], "Il croit respirer moins d’oxygène qu’en réalité : la MOD réelle (28 m) est plus faible que celle qu’il surveille (33 m)."),
    Q("À l’inverse, l’ordinateur est réglé sur 36 % alors que le bloc contient 32 %. Danger principal ?", "Il sous-estime l’azote : paliers trop courts", ["Il surestime la Pp O₂ et coupe la plongée trop tôt", "Il double la consommation affichée du bloc", "Aucun : un réglage trop riche reste plus prudent"], "Il croit respirer 64 % d’azote alors que c’est 68 % : la déco est sous-évaluée. Un réglage trop riche n’est pas prudent côté azote."),
    Q("Pourquoi retient-on 1,4 bar plutôt que 1,6 bar de Pp O₂ au fond ?", "Pour garder une marge contre la toxicité de l’O₂", ["Parce que 1,6 bar détruit les détendeurs en peu de temps", "Parce que 1,4 bar est imposé par le fabricant du bloc", "Parce que la narcose disparaît sous 1,4 bar"], "Plus la Pp O₂ est basse, plus la marge est grande. Les valeurs hautes sont réservées à des cas précis."),
    Q("Ton bloc est étiqueté « 32 % · MOD 33 m ». Ta plongée prévue va à 35 m. Que fais-tu ?", "Changer le plan : rester au-dessus de 33 m ou changer de mélange", ["Tu plonges : 2 m de dépassement ne comptent pas", "Tu règles l’ordinateur sur 28 % pour gagner de la marge", "Tu plonges, mais en descendant très lentement"], "La MOD est une limite, pas une moyenne. On adapte le plan, pas l’ordinateur."),
    Q("Le gonfleur te dit : « C’est du nitrox, à peu près 32 %. » Que fais-tu ?", "Mesurer toi-même, puis calculer avec ta mesure", ["Tu règles l’ordinateur sur 32 %, c’est assez proche", "Tu retires 2 % du chiffre annoncé par prudence", "Tu demandes à ton équipier de confirmer sa propre analyse"], "L’« à peu près » n’a pas sa place : la mesure personnelle fixe la MOD et les réglages."),
    Q("Pourquoi noter la date sur l’étiquette d’analyse ?", "Elle prouve que l’analyse est récente, le bloc a pu être regonflé", ["Elle indique la date de validité légale du bloc", "Elle sert à calculer l’âge du mélange pour la déco", "Elle remplace la signature du plongeur"], "Un bloc peut avoir été vidé et regonflé depuis une ancienne analyse : la date limite le risque de se tromper de mélange.")
  ] });

  /* ---- nx-pratique ---- */
  C.enrich("nx-pratique", {
    approfondir: `<h3>L’analyseur, instrument fragile</h3>
      <p>Le plus souvent, l’analyseur contient une <strong>cellule galvanique</strong> qui s’use avec le temps et l’exposition à l’oxygène. Une cellule fatiguée donne des valeurs fausses : si, après calibrage, l’appareil ne revient pas à 20,9 % à l’air, il faut le faire vérifier ou remplacer la cellule avant toute utilisation.</p>
      <h3>Une lecture fiable</h3>
      <ul><li>Calibrage à l’air, à l’abri des courants d’air et des vapeurs ;</li>
      <li>débit lent et constant sur le capteur ;</li>
      <li>on lit quand la valeur est <strong>stable</strong> ;</li>
      <li>le capteur retrouve l’air libre avant d’être rangé.</li></ul>
      <h3>Changer de bloc, c’est tout refaire</h3>
      <p>Entre deux plongées, tu changes de bloc : nouvelle analyse, nouvelle étiquette, <strong>nouveau réglage</strong> de l’ordinateur. On ne « complète » pas un bloc nitrox à l’air pour le remplir : le pourcentage change, il faut le réanalyser.</p>
      <h3>Tracer</h3>
      <p>Le carnet de plongée note le mélange, la MOD et la profondeur atteinte : c’est la mémoire de ton exposition à l’oxygène. Une étiquette effacée par l’eau de mer se refait après une nouvelle analyse.</p>
      ${ex("L’analyseur lit 29 % sur ton bloc. Avec Pp O₂ max 1,4 bar : 1,4 ÷ 0,29 = 4,83 bar ; (4,83 − 1) × 10 = 38,3 m, arrondi à <strong>38 m</strong>. Tu écris 29 %, pas 32 % comme commandé.")}
      ${chk("Fréquence de calibrage, durée de vie de la cellule, règles de gonflage et de marquage dépendent de ton club et de la réglementation : demande-les à ton moniteur.")}`,
    memo: [["Cellule", "Usée si l’air ne donne plus 20,9 %."], ["Nouveau bloc", "Nouvelle analyse, étiquette, réglage."], ["Compléter à l’air", "Change le %, on réanalyse."]]
  });
  C.extend("nx-pratique", { quiz: [
    Q("Après calibrage, l’analyseur n’affiche pas 20,9 % à l’air libre. Que fais-tu ?", "Tu ne l’utilises pas : cellule à vérifier", ["Tu mesures quand même et tu retranches l’écart", "Tu le laisses se réchauffer une heure en plein soleil", "Tu analyses plus vite, avec un débit plus fort"], "Une cellule usée donne de fausses valeurs : l’écart n’est pas constant. L’appareil est mis de côté."),
    Q("À quel moment lit-on la valeur de l’analyseur ?", "Quand l’affichage est stable, débit lent et constant", ["Dès les premières secondes, la valeur monte vite", "Après un coup de robinet fort pour purger le capteur", "Quand l’appareil sonne, sans regarder l’écran"], "La valeur se stabilise après quelques instants. Lire trop tôt, c’est lire une valeur transitoire."),
    Q("À quoi sert la Pp O₂ max réglée dans l’ordinateur ?", "À déclencher l’alarme quand la Pp O₂ atteint cette valeur", ["À ajuster la durée de la plongée dans l’eau", "À fixer la pression maximale de gonflage du bloc", "À remplacer le réglage du pourcentage d’O₂"], "L’ordinateur compare sa Pp O₂ calculée à la valeur retenue et alerte : mélange et Pp O₂ max sont deux réglages distincts."),
    Q("Ton analyse donne 29 % d’O₂. Pour une Pp O₂ max de 1,4 bar, quelle MOD notes-tu sur l’étiquette ?", "38 m", ["43 m", "33 m", "48 m"], "1,4 ÷ 0,29 = 4,83 bar ; moins 1 = 3,83 ; × 10 = 38,3 m, arrondi à 38 m."),
    Q("Entre deux plongées, tu passes d’un bloc à 32 % à un bloc à 36 %. Que fais-tu ?", "Nouvelle analyse, étiquette et réglage sur 36 %", ["Tu gardes les réglages du matin pour gagner du temps", "Tu changes le pourcentage seulement", "Tu règles sur 34 %, la moyenne des deux"], "Chaque bloc a son mélange : analyse, étiquette et réglage se refont à chaque changement."),
    Q("Un bloc nitrox est « complété » avec de l’air pour le remplir. Conséquence ?", "Le pourcentage baisse : on réanalyse", ["Aucune : le mélange reste le même", "Le pourcentage monte un peu, par compression", "Le bloc devient impropre à la plongée"], "Ajouter de l’air dilue l’oxygène : l’ancien chiffre n’est plus vrai et la MOD change."),
    Q("Pourquoi noter le mélange et la MOD dans ton carnet de plongée ?", "C’est la trace de ton exposition à l’O₂ et à l’azote", ["C’est obligatoire pour l’assurance du club uniquement", "Cela sert à prouver ta consommation d’air du jour", "Cela remplace l’étiquette collée sur le bloc"], "Mélange et profondeur permettent de suivre l’exposition cumulée, utile pour la suite des plongées."),
    Q("L’étiquette de ton bloc est effacée par l’eau de mer. Que fais-tu ?", "Refaire l’analyse et réétiqueter", ["Tu écris le pourcentage d’après ta mémoire", "Tu plonges comme à l’air, par prudence", "Tu demandes au gonfleur ce qu’il avait écrit"], "Sans étiquette, rien ne prouve le contenu : on mesure de nouveau, on marque, on signe."),
    Q("Pourquoi le débit de gaz vers le capteur doit-il rester lent et constant ?", "Un flux variable fausse la lecture", ["Pour ne pas givrer le robinet du bloc", "Pour que le capteur chauffe plus vite", "Pour faire durer le mélange du bloc"], "La cellule réagit aussi à la pression du flux : un débit instable donne une valeur instable.")
  ] });

  /* ---- nx-calculs ---- */
  C.enrich("nx-calculs", {
    approfondir: `<h3>Les formules, côte à côte</h3>
      <div class="tbl"><table><thead><tr><th>Je cherche</th><th>Formule</th><th>Arrondi</th></tr></thead><tbody>
      <tr><td>Pp d’un gaz</td><td>P abs × fraction</td><td>au centième</td></tr>
      <tr><td>MOD</td><td>(Pp max ÷ FO₂ − 1) × 10</td><td>vers le bas</td></tr>
      <tr><td>Meilleur mélange</td><td>Pp max ÷ P abs prévue</td><td>vers le bas</td></tr>
      <tr><td>EAD</td><td>(P abs × FN₂ ÷ 0,79 − 1) × 10</td><td>vers le haut</td></tr></tbody></table></div>
      <h3>Pp O₂ à toute profondeur</h3>
      <p>La pression absolue est (profondeur ÷ 10) + 1. À l’air, la Pp O₂ vaut 1,4 bar vers 56 m et 1,6 bar vers 66 m ; au nitrox 32 %, elle atteint 1,6 bar à 40 m. Plus le mélange est riche, plus ces profondeurs reculent vers la surface.</p>
      <h3>Calculer à l’envers</h3>
      <p>L’ordinateur affiche une Pp O₂ de 1,3 bar à 30 m (4 bar) : FO₂ = 1,3 ÷ 4 = 0,325, soit environ 32 %. Cette lecture à l’envers permet de contrôler un réglage douteux.</p>
      <h3>Les erreurs les plus fréquentes</h3>
      <ul><li><strong>Oublier de retirer 1 bar</strong> avant de multiplier par 10 (MOD trop grande).</li>
      <li><strong>Confondre FO₂ et FN₂</strong> : 0,32 pour l’oxygène, 0,68 pour l’azote.</li>
      <li><strong>Arrondir dans le mauvais sens</strong> : MOD et meilleur mélange vers le bas, EAD vers le haut.</li>
      <li><strong>Garder une valeur « de mémoire »</strong> : on calcule avec la valeur mesurée du bloc.</li></ul>
      ${ex("Nitrox 50 % à 18 m (2,8 bar) : Pp O₂ = 2,8 × 0,50 = <strong>1,4 bar</strong>. C’est aussi la MOD de ce mélange à 1,4 bar : (1,4 ÷ 0,5 − 1) × 10 = 18 m.", "Exemple chiffré")}`,
    memo: [["Pabs", "Profondeur ÷ 10 + 1."], ["À l’envers", "FO₂ = Pp ÷ Pabs."], ["Arrondi", "MOD et mélange vers le bas, EAD vers le haut."]]
  });
  C.extend("nx-calculs", { quiz: [
    Q("Avec un nitrox 28 % et une Pp O₂ max de 1,4 bar, jusqu’à quelle profondeur descendre au plus ?", "40 m", ["50 m", "34 m", "28 m"], "1,4 ÷ 0,28 = 5 bar ; moins 1 = 4 ; × 10 = 40 m."),
    Q("Ton bloc est à 34 % d’O₂ et ta limite à 1,4 bar. Quelle profondeur maximale annonces-tu ?", "31 m", ["41 m", "36 m", "27 m"], "1,4 ÷ 0,34 = 4,12 bar ; moins 1 = 3,12 ; × 10 = 31,2 m, arrondi à 31 m."),
    Q("Tu veux plonger à 35 m en respectant 1,4 bar de Pp O₂. Quel mélange demandes-tu au gonfleur ?", "31 %", ["35 %", "28 %", "40 %"], "P abs = 4,5 bar ; 1,4 ÷ 4,5 = 0,311 : on arrondit vers le bas, 31 %."),
    Q("Pour 28 m avec une limite de 1,6 bar, quel est le nitrox le plus riche utilisable ?", "42 %", ["36 %", "32 %", "45 %"], "P abs = 3,8 bar ; 1,6 ÷ 3,8 = 0,421 : on arrondit vers le bas, 42 %."),
    Q("Côté décompression, 25 m avec ce mélange 32 % reviennent à une plongée à l’air à quelle profondeur ?", "20 m", ["25 m", "15 m", "29 m"], "P abs 3,5 bar ; 3,5 × 0,68 ÷ 0,79 ≈ 3,01 bar ; moins 1 = 2,01 ; × 10 ≈ 20 m."),
    Q("Tu respires un nitrox 32 % à 38 m. Quelle Pp O₂ subis-tu ?", "≈ 1,54 bar", ["≈ 1,22 bar", "≈ 1,82 bar", "≈ 1,28 bar"], "P abs = 4,8 bar ; 4,8 × 0,32 = 1,54 bar : au-dessus de 1,4 bar, juste sous 1,6."),
    Q("Un élève écrit : « nitrox 32 %, 1,4 bar : 1,4 ÷ 0,32 = 4,375 bar, donc 43 m ». Où est l’erreur ?", "Il n’a pas retiré 1 bar avant de multiplier par 10", ["Il aurait dû diviser par 0,68, la fraction d’azote", "Il aurait dû multiplier par 4 et non par 10", "Il a arrondi vers le bas alors qu’il fallait monter"], "(4,375 − 1) × 10 = 33,75 m. Oublier de retirer 1 bar donne une MOD de 10 m trop profonde."),
    Q("Un élève calcule l’azote respiré à 20 m avec un nitrox 32 % : « 3 bar × 0,32 ». Où est l’erreur ?", "Il a pris la part d’O₂ ; l’azote prend 0,68", ["La Pp N₂ se calcule avec la loi de Mariotte", "Il faut diviser par P abs, pas multiplier", "L’azote vaut 0,79 dans tous les mélanges"], "FN₂ = 1 − FO₂ = 0,68. Confondre les deux fractions fausse tous les calculs d’azote."),
    Q("L’ordinateur indique 1,3 bar de Pp O₂ à 30 m. Quel mélange est réglé, environ ?", "32 %", ["28 %", "36 %", "40 %"], "P abs 4 bar ; FO₂ = 1,3 ÷ 4 = 0,325, soit environ 32 %. Le calcul à l’envers contrôle le réglage."),
    Q("Quelle Pp O₂ respire-t-on avec un nitrox 32 % au fond d’une plongée à 40 m ?", "1,6 bar", ["1,28 bar", "1,12 bar", "2,0 bar"], "P abs 5 bar ; 5 × 0,32 = 1,6 bar : la limite haute, très au-delà de la MOD à 1,4 bar."),
    Q("En déco, tu respires un nitrox 50 % à 18 m. Quelle est la Pp O₂ ?", "1,4 bar", ["1,0 bar", "1,8 bar", "0,9 bar"], "P abs 2,8 bar ; 2,8 × 0,50 = 1,4 bar. Le mélange est donc à sa MOD à 1,4 bar.")
  ] });

  /* ---- nx-toxo ---- */
  C.enrich("nx-toxo", {
    approfondir: `<h3>Les signes précurseurs, en un mot-clé</h3>
      <p>On les retient par le mot <strong>VENTIDC</strong> : <strong>V</strong>ision (tunnel, flou), <strong>E</strong>ars (bourdonnements), <strong>N</strong>ausées, <strong>T</strong>remblements ou <strong>T</strong>ics (lèvres, visage), <strong>I</strong>rritabilité, <strong>D</strong>izziness (vertiges), <strong>C</strong>onvulsions. Aucun n’est garanti avant la crise : elle peut arriver sans prévenir.</p>
      <h3>Plus la Pp O₂ monte, moins on tient</h3>
      <p>La durée d’exposition tolérée diminue quand la Pp O₂ augmente. L’ordinateur suit une <strong>« horloge » d’exposition</strong> (souvent exprimée en % d’une limite). Si elle approche de 100 %, on remonte, on termine la plongée, et on ne replonge pas avant retour à un niveau bas.</p>
      <h3>Surface, évacuation : pas le même risque</h3>
      <p>L’oxygène pur au masque à 15 L/min, <em>en surface</em>, correspond à une Pp O₂ d’environ 1 bar : aucun risque neurologique pour la durée d’une évacuation. Le danger vient de la combinaison <strong>pression + durée</strong> : à 6 m, l’oxygène pur atteint 1,6 bar.</p>
      <h3>Reconnaître une toxicité pulmonaire</h3>
      <p>Après plusieurs jours de plongées intenses au nitrox : brûlure thoracique, toux sèche à l’inspiration profonde, gêne respiratoire. Elle vient de la <strong>dose cumulée</strong> et peut survenir même sans jamais dépasser la MOD : on se repose et on demande un avis médical.</p>
      <h3>Face à une convulsion sous l’eau</h3>
      <p>L’équipier tient la victime, garde le détendeur en place si possible, la remonte à vitesse contrôlée sans lui boucher les voies aériennes (elle expire en remontant), puis déclenche les secours. Après une crise : plongée terminée, avis médical.</p>
      ${ex("Nitrox 40 % à 34 m (4,4 bar) : Pp O₂ = 4,4 × 0,40 = <strong>1,76 bar</strong>. C’est au-delà de 1,6 bar : la MOD de ce mélange à 1,6 bar est de 30 m. Cette plongée n’était pas permise.", "Exemple chiffré")}
      ${chk("Les limites d’exposition (horloge SNC), les Pp O₂ retenues et la conduite exacte devant une crise sont fixées par le cursus : confirme-les avec ton moniteur.")}`,
    memo: [["VENTIDC", "Vision, oreilles, nausées, tics, irritabilité, vertiges, convulsions."], ["Surface", "O₂ pur à 1 bar : sans risque neurologique le temps d’une évacuation."], ["Pulmonaire", "Dose cumulée, même sans dépasser la MOD."]]
  });
  C.extend("nx-toxo", { quiz: [
    Q("Lequel de ces signes n’est PAS un signe précurseur typique d’une toxicité neurologique de l’oxygène ?", "Des démangeaisons avec marbrures de la peau", ["Une vision qui se rétrécit en tunnel", "Des bourdonnements dans les oreilles", "Des tics des lèvres ou du visage"], "Les marbrures et démangeaisons relèvent plutôt d’un ADD cutané. Vision, oreilles, nausées, tics, irritabilité et vertiges forment la liste des signes d’alerte."),
    Q("Un équipier convulse à 25 m et perd son détendeur. Que fais-tu ?", "Le tenir, remettre l’embout si possible, remonter à vitesse contrôlée", ["Le lâcher pour remonter chercher du renfort", "Le remonter le plus vite possible en lui serrant la bouche", "Attendre au fond la fin de la crise sans le toucher"], "On garde la victime et ses voies aériennes ouvertes pendant une remontée contrôlée. On ne bloque pas sa respiration et on ne l’abandonne pas."),
    Q("Un plongeur a eu une crise convulsive à la fin de sa plongée, puis va bien. Reprend-il une plongée l’après-midi ?", "Non : plongée terminée pour la journée, avis médical", ["Oui, s’il choisit un mélange plus pauvre en O₂", "Oui, à condition de rester au-dessus de 10 m", "Oui, s’il a dormi une heure entre les deux plongées"], "Une crise est un événement médical. Même complètement rétabli, le plongeur arrête de plonger et consulte."),
    Q("Une victime d’ADD respire de l’oxygène pur à 15 L/min sur le bateau pendant l’évacuation. Risque neurologique de l’O₂ ?", "Pas de risque : la Pp O₂ en surface reste voisine de 1 bar", ["Risque élevé : l’O₂ pur est toxique à toute pression", "Risque réel au-delà de dix minutes d’utilisation", "Risque élevé chez une victime qui respire lentement"], "En surface, l’O₂ pur correspond à environ 1 bar : sans danger neurologique pour la durée d’une évacuation. À 6 m, il atteindrait 1,6 bar."),
    Q("Après quatre jours de plongées nitrox intenses, un plongeur ressent une brûlure thoracique et tousse en inspirant profondément, sans jamais avoir dépassé sa MOD. À quoi penser ?", "À une toxicité pulmonaire par dose cumulée : repos, avis médical", ["À un ADD articulaire : retour à l’eau pour se recompresser", "À une crise neurologique de l’oxygène : plonger plus profond", "À une simple allergie au caoutchouc de l’embout"], "La toxicité pulmonaire dépend de la dose cumulée, pas d’un dépassement de MOD. Elle se traite par l’arrêt de l’exposition et un avis médical."),
    Q("L’ordinateur affiche « O₂ 85 % » en milieu de plongée. Que fais-tu ?", "Tu remontes et termines la plongée, sans replonger de sitôt", ["Tu poursuis tranquillement : il reste 15 % de marge", "Tu changes le mélange réglé sur l’ordinateur", "Tu descends pour finir le parcours prévu"], "L’horloge approche de sa limite : on arrête, et on laisse l’exposition redescendre avant de replonger."),
    Q("Plus la Pp O₂ de la plongée est élevée, la durée d’exposition tolérée…", "diminue, et la marge de sécurité avec elle", ["augmente, car le corps s’habitue vite à l’oxygène", "reste identique, seule la profondeur compte", "double pour chaque 0,1 bar de Pp O₂ de plus"], "La toxicité dépend du niveau et de la durée : à Pp O₂ haute, la durée tolérée est courte."),
    Q("Nitrox 40 % à 34 m. Quelle est la Pp O₂, et que faut-il en conclure ?", "≈ 1,76 bar : au-delà de 1,6 bar, plongée inadaptée", ["≈ 1,36 bar : dans la limite, plongée valide", "≈ 1,40 bar : à la limite, plongée possible", "≈ 2,10 bar : toujours acceptable sur courte durée"], "4,4 bar × 0,40 = 1,76 bar. La MOD de ce mélange à 1,6 bar est de 30 m : la plongée n’est pas permise."),
    Q("Quelle toxicité peut survenir même si la MOD n’est jamais dépassée ?", "La toxicité pulmonaire, par dose cumulée", ["La toxicité neurologique, par la narcose", "La narcose à l’azote, par la profondeur", "L’ADD cutané, par le froid"], "Paul Bert dépend du niveau de Pp O₂, Lorrain Smith de la dose cumulée : on peut accumuler une dose sans jamais franchir la MOD.")
  ] });

  /* ---- nx-confirme ---- */
  C.enrich("nx-confirme", {
    approfondir: `<h3>Les MOD des gaz de décompression</h3>
      <p>Avec une Pp O₂ de 1,6 bar en décompression : un <strong>nitrox 50 %</strong> a une MOD d’environ <strong>22 m</strong> ; un <strong>nitrox 80 %</strong> d’environ <strong>10 m</strong> ; l’<strong>oxygène pur</strong> de <strong>6 m</strong> (Pp O₂ = 1,6 bar). Un gaz riche se respire donc seulement quand on est remonté <em>au-dessus</em> de sa MOD.</p>
      ${ex("À 12 m (2,2 bar), le nitrox 80 % donne 2,2 × 0,80 = <strong>1,76 bar</strong> de Pp O₂ : trop haut, on n’y passe pas. Sur l’oxygène pur à 6 m, une vague qui t’emmène à 9 m donne 1,9 bar : on remonte aussitôt ou on repasse sur le gaz de fond.")}
      <h3>Marquer aussi le détendeur</h3>
      <p>Chaque détendeur de déco porte le <strong>mélange et la MOD</strong>, pour ne pas le saisir par erreur à grande profondeur. Le bloc relais est étiqueté de la même façon : « Nitrox 50 · MOD 22 m ».</p>
      <h3>Planifier le gaz de déco</h3>
      <ul><li>On emporte la quantité nécessaire à la <strong>durée des paliers prévue, avec marge</strong> pour un retard ou un problème ;</li>
      <li>l’ordinateur multigaz ne doit connaître que les gaz <strong>réellement emportés</strong> : un gaz déclaré mais absent fausse la déco ;</li>
      <li>le gaz de déco est analysé comme le gaz de fond, par le plongeur.</li></ul>
      <h3>Que faire si le gaz de déco manque ?</h3>
      <p>Perte ou panne du gaz de déco : on repasse sur le <strong>gaz de fond</strong>, l’ordinateur recalcule des paliers plus longs, et on prévient l’équipier. On ne force pas sur un gaz douteux.</p>
      ${chk("Pp O₂ maximale de décompression, mélanges autorisés, procédures de perte de gaz et prérogatives du nitrox confirmé : elles sont fixées par la fédération et ton cursus. Confirme-les avec ton moniteur avant d’appliquer ces exemples.")}`,
    memo: [["MOD déco", "Nitrox 50 : ≈ 22 m ; nitrox 80 : ≈ 10 m ; O₂ pur : 6 m (à 1,6 bar)."], ["Détendeur", "Marqué avec le mélange et la MOD."], ["Gaz perdu", "Repasser sur le gaz de fond."]]
  });
  C.extend("nx-confirme", { quiz: [
    Q("Gaz de déco à 50 % d’O₂ : jusqu’à quelle profondeur le respirer, avec 1,6 bar de Pp O₂ maximale ?", "≈ 22 m", ["≈ 32 m", "≈ 18 m", "≈ 12 m"], "1,6 ÷ 0,50 = 3,2 bar ; moins 1 = 2,2 ; × 10 = 22 m."),
    Q("À partir de quelle profondeur peut-on respirer un nitrox 80 % avec une Pp O₂ max de 1,6 bar ?", "À partir de 10 m, en remontant", ["À partir de 20 m, en remontant", "À partir de 6 m, en remontant", "À toute profondeur sous 40 m"], "1,6 ÷ 0,80 = 2 bar ; moins 1 = 1 ; × 10 = 10 m. Plus profond, la Pp O₂ dépasse la limite."),
    Q("Quelle est la Pp O₂ de l’oxygène pur à 6 m ?", "1,6 bar", ["1,0 bar", "1,3 bar", "2,0 bar"], "À 6 m, P abs = 1,6 bar ; × 1,00 = 1,6 bar : la limite haute de décompression."),
    Q("Tu respires un nitrox 80 % à 12 m par erreur. Quelle est la Pp O₂, et quel risque ?", "≈ 1,76 bar : risque de crise hyperoxique", ["≈ 0,96 bar : aucun risque particulier", "≈ 1,20 bar : risque de narcose", "≈ 2,2 bar : risque d’ADD immédiat"], "2,2 bar × 0,80 = 1,76 bar : au-dessus de la limite. Une crise neurologique devient possible."),
    Q("En perdant ton gaz de déco, tu fais quoi ?", "Je repasse sur le gaz de fond et prolonge les paliers", ["Je remonte à la surface sans palier", "Je respire le gaz de mon équipier sans prévenir", "Je continue le palier en respirant à vide"], "On revient au gaz de fond : l’ordinateur rallonge les paliers. On prévient l’équipier et on suit le plan de secours."),
    Q("Pourquoi marque-t-on aussi le détendeur de décompression avec le mélange et la MOD ?", "Pour ne pas le prendre par erreur à grande profondeur", ["Pour que le gonfleur le reconnaisse plus vite", "Pour distinguer le détendeur du bloc d’air", "Pour calculer sa consommation à part"], "Un gaz de déco se respire sous sa MOD : le marquage évite de le saisir en profondeur, où il est toxique."),
    Q("Un ordinateur multigaz connaît trois gaz, mais tu n’en as emporté que deux. Conséquence ?", "La déco peut être fausse : il prévoit un gaz que tu n’as pas", ["Rien : il ignore automatiquement le gaz absent", "L’ordinateur est plus prudent, c’est donc sans danger", "Il choisit tout seul le gaz le plus riche en O₂"], "Seuls les gaz réellement emportés doivent être déclarés : sinon la déco repose sur un gaz que tu ne peux pas respirer."),
    Q("Comment dimensionne-t-on le gaz de décompression à emporter ?", "Durée des paliers prévue, avec marge pour un retard", ["Un bloc plein, quelle que soit la plongée", "La moitié du gaz de fond, par règle générale", "Une quantité fixe qui ne dépend pas du plan"], "On calcule le besoin d’après la déco prévue, avec une marge pour les aléas. Un bloc « au hasard » n’a pas de sens."),
    Q("Tu respires de l’O₂ pur au palier à 6 m. Une vague t’entraîne à 9 m. Que fais-tu ?", "Je remonte aussitôt vers 6 m ou je repasse sur le gaz de fond", ["Je reste là : 3 m de plus n’ont pas d’importance", "Je descends encore pour stabiliser mon palier", "Je coupe l’alarme et je termine tout le palier"], "À 9 m, la Pp O₂ de l’oxygène pur atteint 1,9 bar : au-dessus de la limite. On corrige tout de suite.")
  ] });

  /* ---- Flashcards ---- */
  C.addCards([
    { id: "ac-o2-1", m: "r-o2", f: "Pression minimale d’une bouteille d’O₂ pour une évacuation ?", b: "Débit × durée ÷ volume. Ex. : 15 L/min × 45 min ÷ 5 L = 135 bar." },
    { id: "ac-o2-2", m: "r-o2", f: "Pourquoi ouvrir lentement le robinet d’O₂ ?", b: "Un choc de gaz échauffe le détendeur : un résidu gras peut s’enflammer." },
    { id: "ac-rcp-1", m: "r-rcp", f: "Qualité des compressions chez l’adulte ?", b: "Centre de la poitrine, plan dur, 5 à 6 cm, 100 à 120/min, relâcher complètement. À valider en formation." },
    { id: "ac-sortie-1", m: "r-sortie", f: "Sauveteur épuisé ou courant fort : que faire ?", b: "Se laisser dériver et faire venir le bateau. Lutter fait deux victimes." },
    { id: "ac-nxs-1", m: "nx-securite", f: "Ordinateur réglé sur 36 % pour un bloc à 32 % : danger ?", b: "Il sous-estime l’azote : paliers trop courts, risque d’ADD." },
    { id: "ac-nxs-2", m: "nx-securite", f: "Ordinateur réglé sur 32 % pour un bloc à 36 % : danger ?", b: "L’alarme de Pp O₂ vient trop tard : la vraie MOD est plus faible." },
    { id: "ac-nxc-1", m: "nx-calculs", f: "Trois erreurs classiques de calcul au nitrox ?", b: "Oublier de retirer 1 bar ; confondre FO₂ et FN₂ ; arrondir dans le mauvais sens." },
    { id: "ac-nxt-1", m: "nx-toxo", f: "Paul Bert ou Lorrain Smith ?", b: "Paul Bert : neurologique, Pp O₂ haute. Lorrain Smith : pulmonaire, dose cumulée." },
    { id: "ac-nxcf-1", m: "nx-confirme", f: "MOD des gaz de déco à 1,6 bar de Pp O₂ ?", b: "Nitrox 50 : ≈ 22 m ; nitrox 80 : ≈ 10 m ; O₂ pur : 6 m. À valider avec ton moniteur." }
  ]);
})();
