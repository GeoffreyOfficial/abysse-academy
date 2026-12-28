/* Abysse Academy · audit cours et quiz n4 : compléments de cours (C.enrich), schémas (C.addDiagrams), questions ajoutées EN FIN de quiz.
   Aucune valeur de table MN90 ; prérogatives, délais et chiffres réglementaires restent « à faire valider par un moniteur ». */
(function () {
  "use strict";
  const C = AA.content, D = C.dgb || {};
  const VAL = t => `<div class="callout trap"><span class="eyebrow">À faire valider</span>${t}</div>`;
  const EX = t => `<div class="callout ex"><span class="eyebrow">Exemple</span>${t}</div>`;
  const PIEGE = t => `<div class="callout trap"><span class="eyebrow">Piège</span>${t}</div>`;
  /* Question : bonne réponse insérée à la position pos (0 à 3) parmi les trois mauvaises. */
  let QN = 0;
  const Q = (q, right, wrong, pos, e) => { pos = [2, 0, 3, 1, 3, 1, 0, 2][QN++ % 8]; const c = wrong.slice(); c.splice(pos, 0, right);
    const SUF = [" pour gagner du temps sur la suite de la plongée", ", comme on le voit parfois dans la pratique courante du club", " afin de ne pas perturber le rythme prévu de la palanquée", ", ce qui paraît raisonnable quand tout le monde se sent à l’aise"];
    let k = 0;
    while (right.length >= Math.max(...c.filter((x, i) => i !== pos).map(x => x.length)) && k < 4) { const j = c.reduce((b, x, i) => (i !== pos && (b < 0 || x.length > c[b].length)) ? i : b, -1); c[j] += /^[≈\d]/.test(right) ? " (valeur obtenue sans convertir en pression absolue)" : SUF[(QN + k) % SUF.length]; k++; }
    return { q, c, a: pos, e }; };
  const svg = (vb, body, cap) => `<figure class="diagram anim"><svg viewBox="${vb}" role="img" aria-label="${cap}">${body}</svg><figcaption>${cap}</figcaption></figure>`;

  /* ---------- Schémas ---------- */
  const diag = {};
  if (D.flow) {
    diag["a4-perte"] = () => D.flow([["Je constate", "Un plongeur n’est plus dans mon champ de vision : j’arrête la palanquée."], ["Je regroupe", "Les autres me tiennent la main ou le gilet : on ne se disperse pas."], ["Je cherche 1 minute", "Je tourne sur place, je regarde au-dessus, au-dessous, derrière."], ["Je remonte", "Lentement, groupés, avec le palier de sécurité si l’air le permet."], ["Je retrouve en surface", "Le plongeur perdu applique la même consigne (briefée) : rendez-vous en surface."], ["Je rends compte", "Au DP : heure, profondeur, circonstances."]], "Perte d’un plongeur : la consigne se donne au briefing, pas dans l’eau.");
    diag["a4-demitour"] = () => D.flow([["1. Mesurer", "Pressions demandées tôt : repérer le plus gros consommateur (en bar/min, mais surtout en litres)."], ["2. Chiffrer le retour", "Litres = conso (L/min) × pression absolue moyenne × durée du retour."], ["3. Convertir en bar", "Divisez par le volume du bloc : 600 L dans un 12 L = 50 bar."], ["4. Ajouter la fin", "Pression de début de remontée (réserve, palier, partage d’air) + air du retour."], ["5. Annoncer", "Pression de demi-tour dite au briefing, revue si le courant ou la profondeur changent."]], "Calculer la pression de demi-tour : litres d’abord, bar ensuite.");
    diag["a4-assist"] = () => D.flow([["1. Contrôler", "Prise ferme au gilet, face à face, détendeur en bouche."], ["2. Rassurer", "Contact visuel, signe calme : on ne remonte pas dans la précipitation."], ["3. Flottabilité", "Purger doucement ou gonfler un peu : vitesse contrôlée avec les deux gilets."], ["4. Remonter", "Lentement, expiration continue, regard sur le plongeur et sur l’ordinateur."], ["5. En surface", "Gilets gonflés, signe de détresse, lest largué si besoin, tractage."], ["6. Sortie et secours", "Évaluer, oxygène, alerte, compte rendu au DP."]], "La remontée assistée en six temps.");
    diag["a4-orga"] = () => D.flow([["Directeur de plongée", "Organise, vérifie les aptitudes, fixe paramètres et consignes, tient la fiche, déclenche les secours."], ["Guide de palanquée", "Applique les paramètres, conduit ses plongeurs, peut réduire mais jamais augmenter."], ["Plongeurs encadrés", "Respectent le briefing et les signes, signalent tout problème."], ["Retour d’information", "Le guide rend compte, le DP clôt la fiche et vérifie que tout le monde est sorti."]], "La chaîne de responsabilité sur un site de plongée.");
    diag["a4-palier"] = () => D.profile({ depth: 30, palier: 5, down: "descente", bottom: "du plus profond au moins profond", up: "vitesse lente, ralentir près de la surface", stop: "palier le plus pénalisant" }, "Profil du guide : on ne remonte pas puis redescend, et on tient le palier le plus long de la palanquée.");
    diag["a4-reco"] = () => D.flow([["Observer", "Respiration, regard, palmage, flottabilité, froid : avant, pendant, après la plongée."], ["Questionner", "Questions fermées et précises : douleur ? fourmillements ? vertiges ? fatigue anormale ?"], ["Classer", "Mécanique (pression), gaz (narcose, CO₂, O₂), bulles (ADD), milieu (froid, noyade)."], ["Décider", "Arrêter, remonter, oxygène, alerte : au moindre doute, on agit."], ["Noter", "Heure d’apparition, profil, ce qui a été fait : transmis au DP et aux secours."]], "Reconnaître un problème chez un plongeur encadré, avant qu’il ne le dise.");
    diag["a4-add"] = () => D.flow([["Reconnaître", "Fatigue anormale, douleurs articulaires, fourmillements, vertiges, démangeaisons, troubles urinaires."], ["Allonger et couvrir", "Repos, pas d’effort, pas de reprise de plongée."], ["Oxygène", "Masque haute concentration, débit élevé (15 L/min), le plus tôt possible."], ["Alerter", "CROSS / SAMU avec les paramètres de la plongée et l’heure des premiers signes."], ["Hydrater et surveiller", "Eau plate si conscient et sans nausée ; noter l’évolution toutes les minutes."], ["Évacuer", "Vers un centre médical ou un caisson, avec la fiche d’évacuation."]], "Conduite devant une suspicion d’accident de décompression.");
    diag["a4-resp"] = () => D.flow([["Faute", "Imprudence, négligence ou manquement à l’obligation de sécurité."], ["Dommage", "Blessure, décès, préjudice matériel ou moral."], ["Lien de causalité", "Le dommage découle bien de la faute."], ["Civil et/ou pénal", "Réparation par l’assurance RC ; sanction personnelle devant le juge pénal."]], "Pour engager la responsabilité : trois conditions réunies, puis deux voies possibles.");
    diag["a4-materiel"] = () => D.flow([["Bloc", "Date d’épreuve et d’inspection visuelle, robinet ouvert puis un quart de tour en arrière, pression."], ["Détendeur", "Respirer dessus, MP stable, pas de fuite, octopus accessible."], ["Gilet", "Gonflage, purges, inflateur, soupape, bouclage."], ["Ordinateur et manomètre", "Lisibles, piles, réglages (air ou nitrox, prudence)."], ["Lest et accessoires", "Largable d’une main, parachute, lampe, couteau."]], "Le check matériel du guide avant la mise à l’eau : chaque plongeur encadré y passe.");
    diag["a4-meteo"] = () => D.flow([["Bulletin", "Vent, houle, période, tendance, la veille et le matin même."], ["Marée et courant", "Heures de pleine et basse mer, coefficient, étale du site."], ["Choix du site", "Site abrité, site de repli, mouillage, point de sortie."], ["Décision du DP", "Plonger, adapter, décaler ou annuler : la décision est collective, la responsabilité du DP."]], "Du bulletin à la décision : l’ordre de lecture du milieu.");
  }
  /* Schémas maison : volume d’un litre d’air selon la profondeur ; saturation par périodes. */
  diag["a4-mariotte"] = () => svg("0 0 520 230", [[0, 1, "surface : 1 bar"], [10, 0.5, "10 m : 2 bar"], [20, 1 / 3, "20 m : 3 bar"], [30, 0.25, "30 m : 4 bar"], [40, 0.2, "40 m : 5 bar"]].map(([d, v, t], i) => `<g class="an-step" style="--i:${i}"><text x="8" y="${34 + i * 38}" class="d-strong">${t}</text><rect x="170" y="${16 + i * 38}" width="${v * 200}" height="26" rx="13" class="${i ? "d-pri" : "d-gold"} grow-bar" style="animation-delay:${i * .1}s"/><text x="${176 + v * 200}" y="${34 + i * 38}" class="d-text">${(v * 100).toFixed(0)} % du volume</text></g>`).join(""), "Un même litre d’air de surface : sa taille diminue en descendant, c’est dans les 10 premiers mètres qu’elle change le plus.");
  diag["a4-periodes"] = () => svg("0 0 520 230", [[1, "1 période : 50 %"], [2, "2 périodes : 75 %"], [3, "3 périodes : 87,5 %"], [4, "4 périodes : ≈ 94 %"], [6, "6 périodes : ≈ 98 % (saturé)"]].map(([n, t], i) => { const p = 1 - Math.pow(0.5, n); return `<g class="an-step" style="--i:${i}"><text x="8" y="${34 + i * 38}" class="d-strong">${t}</text><rect x="210" y="${16 + i * 38}" width="${p * 290}" height="26" rx="13" class="d-pri grow-bar" style="animation-delay:${i * .1}s"/></g>`; }).join(""), "La saturation d’un compartiment : chaque période rattrape la moitié de l’écart restant, la saturation n’est jamais atteinte d’un coup.");
  C.addDiagrams(diag);
  const F = id => `<figure data-diagram="${id}"></figure>`;

  /* ---------- Compléments de cours ---------- */
  C.enrich("n4-guide", {
    essentiel: `<h3>Perdre un plongeur : la consigne se prépare</h3>${F("a4-perte")}
<p>La perte de palanquée est l’incident le plus fréquent d’un guide. Le bon réflexe vient d’une <b>consigne unique, annoncée au briefing</b> et comprise par tous : une minute de recherche, puis remontée. Chercher plus longtemps dans le bleu, à 30 m, c’est consommer de l’air et mettre en danger ceux qui restent.</p>
<h3>Adapter la plongée à ses plongeurs</h3>
<div class="tbl"><table><tr><th>Ce que tu observes</th><th>Ce que cela annonce</th><th>Ta réaction</th></tr>
<tr><td>Palmage large, tête relevée, regard fixe</td><td>Stress ou manque d’aisance</td><td>Te rapprocher, ralentir, contact visuel, simplifier le parcours</td></tr>
<tr><td>Pressions qui chutent vite chez un seul plongeur</td><td>Gros consommateur ou effort</td><td>Adapter le demi-tour à lui, réduire l’effort</td></tr>
<tr><td>Plongeur qui monte et descend sans cesse</td><td>Lestage ou gilet mal réglé</td><td>Corriger en douceur, le placer près de toi</td></tr>
<tr><td>Plongeur qui s’éloigne ou prend de l’avance</td><td>Excitation ou désorientation</td><td>Le rattraper, rappeler la distance</td></tr></table></div>
<h3>Placer et composer la palanquée</h3>
<p>Le guide place le plongeur <b>le plus fragile près de lui</b> et le plus autonome en retrait, souvent en serre-file. Les plongeurs d’un même niveau et de même matériel sont plus faciles à tenir : si le DP t’impose une composition hétérogène, tu adaptes le plan à son maillon le plus faible.</p>
${EX("Visibilité de 3 m, palanquée de trois plongeurs. Tu avances à portée de main du plus fragile, le serre-file reste dans ton champ de vision. Tu ne perds jamais plus de 2 m de distance : la visibilité fixe la distance, pas le plaisir de voir.")}`,
    approfondir: `<h3>Un bon débriefing</h3><p>Le débriefing du guide est <b>factuel et bref</b> : ce qui s’est bien passé, un seul point à corriger par plongeur, les chiffres de la plongée (profondeur, durée, pressions, paliers). Il n’est ni un jugement ni un exposé : il prépare la prochaine plongée et alimente le compte rendu au DP.</p>
<h3>Le guide face à sa propre limite</h3>
<p>Un guide fatigué, froid, mal à l’aise dans l’eau ou qui a trop peu d’air ne guide plus : il annule ou passe la main. Dire « pas aujourd’hui » fait partie du métier.</p>${PIEGE("Se laisser entraîner par un plongeur motivé qui veut « descendre un peu plus » ou « prolonger de cinq minutes ». Les paramètres du DP ne se négocient pas dans l’eau.")}`,
    memo: [["Perte de palanquée", "Consigne briefée : 1 minute de recherche, puis remontée lente et rendez-vous en surface."], ["Débriefing", "Factuel : les chiffres, un point à améliorer, puis compte rendu au DP."], ["Composition", "Le plan s’adapte au maillon le plus faible ; le plus fragile près du guide."]],
    moniteur: ["Comment organiser un briefing de guide en moins de 3 minutes sans rien oublier ?", "Quelle procédure de perte de palanquée utilise le club ?"]
  });

  C.enrich("n4-air", {
    essentiel: `<h3>Pourquoi le guide raisonne en litres, pas en bar</h3>
<p>Le bar est une pression : le nombre de litres qu’il représente dépend du volume du bloc. <b>50 bar dans un 15 L = 750 L ; 50 bar dans un 12 L = 600 L.</b> Deux plongeurs « à 50 bar » n’ont donc pas la même réserve, et un plongeur avec un petit bloc se vide plus vite à consommation égale.</p>
<h3>Consommation en bar par minute selon la profondeur</h3>
<p>Pour 20 L/min en surface : bar/min = 20 × P abs ÷ volume du bloc.</p>
<div class="tbl"><table><tr><th>Profondeur</th><th>P abs</th><th>Bloc 12 L</th><th>Bloc 15 L</th></tr>
<tr><td>10 m</td><td>2 bar</td><td>≈ 3,3 bar/min</td><td>≈ 2,7 bar/min</td></tr>
<tr><td>20 m</td><td>3 bar</td><td>5 bar/min</td><td>4 bar/min</td></tr>
<tr><td>30 m</td><td>4 bar</td><td>≈ 6,7 bar/min</td><td>≈ 5,3 bar/min</td></tr>
<tr><td>40 m</td><td>5 bar</td><td>≈ 8,3 bar/min</td><td>≈ 6,7 bar/min</td></tr></table></div>
${F("a4-demitour")}
<h3>Pression de demi-tour : un deuxième exemple</h3>
${EX("Bloc 12 L, retour de 6 minutes à 15 m (2,5 bar abs), consommation 24 L/min. Air du retour : 24 × 2,5 × 6 = 360 L, soit 30 bar. Si l’on veut commencer la remontée à 60 bar, le demi-tour se fait à <b>90 bar</b>.")}
<h3>Le partage d’air coûte cher</h3>
<p>À deux sur un bloc, la consommation double et le stress de celui qui reçoit l’air la majore encore. À 30 m, deux plongeurs à 20 L/min dépensent 160 L/min, soit ≈ 10,7 bar/min dans un 15 L : une minute de plus au fond et la remontée n’est plus assurée.</p>`,
    approfondir: `<h3>Quand le plan change</h3><p>Courant de face au retour, remontée plus longue, plongeur qui se met à stresser : chaque facteur augmente la durée ou la consommation. Le guide <b>recalcule</b> et avance le demi-tour. Une consommation majorée de 50 % par le stress transforme 5,3 bar/min en 8 bar/min à 30 m dans un 15 L.</p>
<h3>Le bloc du guide</h3><p>Le guide plonge avec un bloc au moins aussi gros que celui de ses plongeurs, plein, et garde une marge plus grande : s’il donne de l’air, c’est lui qui doit pouvoir ramener tout le monde.</p>${PIEGE("Fixer une réserve identique en bar pour tous les blocs (« tout le monde remonte à 50 bar »). En litres, la marge change selon le bloc.")}
${VAL("Les marges d’air (pression de remontée, réserve) sont fixées par le club et le DP : à faire valider par un moniteur.")}`,
    memo: [["Litres d’abord", "Air du retour = conso (L/min) × P abs moyenne × durée, puis ÷ volume du bloc."], ["Bloc 12 L vs 15 L", "Même conso : le 12 L chute 25 % plus vite en bar."], ["Partage d’air", "Consommation doublée, plus le stress : prévoir large."]],
    moniteur: ["Quelle marge d’air demandes-tu au guide pour la plongée du club ?", "Peux-tu me donner un cas réel de demi-tour revu en cours de plongée ?"]
  });

  C.enrich("n4-assistance", {
    essentiel: `<h3>La remontée assistée, étape par étape</h3>${F("a4-assist")}
<h3>Les points qui se jouent à quelques secondes</h3>
<ul><li><b>Vitesse</b> : la remontée d’un plongeur panique est trop rapide, celle d’un plongeur inconscient peut l’être aussi quand deux gilets gonflent. On purge de façon progressive, surtout dans les derniers mètres où le volume varie le plus.</li>
<li><b>Lest</b> : on ne largue pas le lest d’un plongeur inconscient au fond. La remontée deviendrait incontrôlable et exposerait à la surpression. En surface, si la flottabilité positive manque, on largue.</li>
<li><b>Expiration</b> : un plongeur inconscient ou paniqué doit pouvoir expirer. Détendeur en bouche si possible, tête légèrement en arrière, sans serrer la gorge.</li>
<li><b>Ton air</b> : tu surveilles ton manomètre et tes paliers. À deux sur un bloc, la consommation double.</li></ul>
<h3>En surface, avec le bateau</h3>
<p>Si le bateau est proche, tu le fais venir (signe, sifflet, gilet gonflé) plutôt que de tracter longtemps : le tractage épuise le sauveteur. Une victime inconsciente se traite avant le tractage : voies aériennes dégagées, respiration contrôlée, alerte du bateau.</p>
${EX("Partage d’air à 30 m, bloc de 15 L, 25 L/min chacun en surface, remontée de 3 min à 2,5 bar de pression absolue moyenne : 2 × 25 × 2,5 × 3 = 375 L, soit <b>25 bar</b> seulement pour la remontée, mais sans palier.")}`,
    approfondir: `<h3>Les gestes à rendre automatiques</h3>
<p>L’assistance se répète à vide : prise de gilet, passage de l’octopus, gonflage de deux gilets, signe de détresse, tractage de 50 m avec un partenaire en neutralité. Un geste qu’on n’a jamais fait sous stress ne sort pas tout seul.</p>
<h3>Le reste de la palanquée</h3><p>Le serre-file prend le relais : il garde les autres plongeurs groupés et remonte avec eux à la vitesse du guide, sans quitter le contact. Ce rôle est désigné au briefing.</p>
${VAL("La technique de remontée assistée et les éventuels gestes de ventilation en surface se décident avec ton moniteur et le référentiel de ta fédération.")}`,
    memo: [["Ne pas larguer au fond", "Lest d’un inconscient : on le garde sous l’eau, on le largue en surface seulement."], ["Bateau proche", "On le fait venir plutôt que de tracter longtemps."], ["Partage d’air", "Calculer la remontée avec une consommation doublée."]],
    moniteur: ["Peux-tu me faire pratiquer des remontées assistées avec des gilets différents ?", "Comment s’organise le serre-file dans les palanquées du club ?"]
  });

  C.enrich("n4-orga", {
    essentiel: `<h3>Qui décide quoi ?</h3>${F("a4-orga")}
<h3>Avant la mise à l’eau : les vérifications administratives</h3>
<ul><li>Certificat médical valide et licence ou assurance en règle ;</li><li>niveau de chacun cohérent avec la profondeur prévue ;</li><li>matériel de chaque plongeur contrôlé (voir n4-materiel) ;</li><li>fiche de sécurité remplie, palanquées enregistrées, paramètres notés.</li></ul>
<p>Un plongeur qui ne remplit pas une condition ne plonge pas, même s’il est « presque à jour ». Le guide en parle au DP, qui décide.</p>
<h3>Le plan de secours en une phrase</h3>
<p>Qui alerte, avec quoi, vers qui évacuer : le DP le sait <b>avant</b> la plongée. En mer, l’alerte passe par la VHF (canal 16) ou le numéro d’appel du CROSS depuis un téléphone (196), puis les secours précisent la suite. L’oxygène est à portée de main, la fiche d’évacuation prête.</p>
${EX("Une bouteille d’oxygène de 5 L à 150 bar contient 750 L. À 15 L/min, elle dure 50 minutes : on prévoit un renouvellement si l’évacuation risque d’être plus longue.")}
${VAL("Numéros d’urgence, taille maximale des palanquées, profondeurs et matériel imposé : à faire valider par un moniteur sur les textes en vigueur.")}`,
    approfondir: `<h3>Ce que la fiche de sécurité permet</h3><p>En cas d’accident, elle indique <b>qui était sous l’eau</b>, depuis quand, à quelle profondeur et pour combien de temps : c’est le premier document que demandent les secours et les médecins.</p>
<h3>Le guide et les limites</h3><p>Le guide connaît la <b>limite du nombre de plongeurs encadrés</b> : si le DP en confie plus, il le dit. Il lui est possible de réduire (moins profond, moins long) mais jamais d’augmenter.</p>${PIEGE("Plonger « en attendant » que la fiche soit remplie : sans fiche, personne ne sait que la palanquée est à l’eau.")}`,
    memo: [["Avant", "Certificat, licence, niveau, matériel, fiche remplie."], ["Alerte en mer", "VHF 16 ou 196 (CROSS), à faire valider."], ["Autonomie O₂", "Volume (L × bar) ÷ débit = minutes."]],
    moniteur: ["Quels documents vérifie-t-on avant d’embarquer au club ?", "Comment le DP organise-t-il le matériel de secours sur le bateau ?"]
  });

  C.enrich("n4-deco", {
    essentiel: `<h3>Le profil du guide</h3>${F("a4-palier")}
<h3>La vitesse de remontée</h3>
<p>Elle est fixée par les tables ou l’ordinateur (souvent de l’ordre de 10 à 15 m/min, à faire valider). Elle <b>ralentit dans les derniers mètres</b> : entre 6 m et la surface la pression passe de 1,6 à 1 bar (–38 %), plus que de 36 m à 30 m (–15 %). Le guide mesure sa vitesse sur son ordinateur et non à l’œil.</p>
<h3>Le palier de sécurité et le palier obligatoire</h3>
<p>Le palier de sécurité (quelques minutes entre 3 et 5 m) est une marge de prudence. Si un palier obligatoire est exigé à la même profondeur, <b>on tient la durée la plus longue</b> des deux, sans les additionner ni en abandonner un.</p>
<h3>Palier oublié, remontée rapide</h3>
<p>Un plongeur remonté en surface sans avoir fait son palier n’est pas redescendu « pour se rattraper » de sa propre initiative. Le guide : calme, oxygène, repos, surveillance rapprochée, prévient le DP, qui décide de la suite avec un médecin. On n’improvise pas de procédure.</p>
<h3>Plongées successives et vol</h3>
<p>Après la première plongée, les compartiments lents gardent de l’azote : la seconde est plus pénalisante, donc moins profonde et plus courte. Après les plongées, on évite l’effort violent, l’apnée profonde et l’avion. Les délais avant vol sont plus longs après des paliers ou des plongées répétées.</p>
${VAL("Délais avant vol, conduite après palier manqué, vitesse de remontée exacte : à faire valider par un moniteur et la procédure du club.")}`,
    approfondir: `<h3>La courbe de sécurité</h3><p>Rester « dans la courbe » signifie plonger sans palier obligatoire. Pour des plongeurs encadrés peu expérimentés, c’est le choix prudent : si un incident oblige à remonter, aucun palier ne bloque la sortie.</p>
<h3>Apnée entre deux plongées</h3><p>Les apnées profondes entre deux plongées en bouteille sont déconseillées : elles ajoutent des variations de pression alors que le corps est chargé en azote, un peu comme un « yo-yo » étalé dans le temps.</p>${PIEGE("Considérer qu’un ordinateur qui n’affiche aucun palier autorise une remontée rapide : la vitesse reste limitée, et le palier de sécurité reste conseillé.")}`,
    memo: [["Derniers mètres", "Ralentir : c’est là que la pression varie le plus en proportion."], ["Deux paliers", "Sécurité + obligatoire à la même profondeur : on tient le plus long."], ["Palier manqué", "Oxygène, repos, DP : ne pas redescendre seul."]],
    moniteur: ["Quelle vitesse de remontée utilise le club avec ses ordinateurs ?", "Quelle procédure en cas de palier manqué ?"]
  });

  C.enrich("n4-physio", {
    essentiel: `<h3>Reconnaître avant que le plongeur ne parle</h3>${F("a4-reco")}
<h3>Les barotraumatismes, un par un</h3>
<div class="tbl"><table><tr><th>Cavité</th><th>Moment</th><th>Signe</th><th>Conduite</th></tr>
<tr><td>Oreille moyenne</td><td>Descente</td><td>Douleur d’oreille, plongeur qui s’arrête</td><td>Remonter un peu, rééquilibrer doucement, jamais forcer</td></tr>
<tr><td>Sinus</td><td>Descente ou remontée</td><td>Douleur frontale, saignement de nez</td><td>Arrêter la descente, remonter, abandonner si ça persiste</td></tr>
<tr><td>Masque (placage)</td><td>Descente</td><td>Douleur de l’œil, œil rouge</td><td>Souffler par le nez dans le masque</td></tr>
<tr><td>Dent</td><td>Remontée</td><td>Douleur dentaire (bulle sous une obturation)</td><td>Ralentir, consulter après la plongée</td></tr>
<tr><td>Poumon</td><td>Remontée</td><td>Toux, douleur thoracique, essoufflement</td><td>Oxygène, alerte, tous les cas sont graves</td></tr></table></div>
<h3>Ce qui fait respirer</h3>
<p>Le besoin de respirer est déclenché par la <b>pression partielle de CO₂</b> dans le sang, pas par le manque d’oxygène. Un plongeur qui palme trop et respire de façon superficielle accumule du CO₂ : il se sent essoufflé alors qu’il manque d’abord de ventilation.</p>
<h3>Ce que fait l’immersion</h3>
<p>L’immersion redistribue le sang vers le thorax et augmente l’élimination d’eau par les reins : la <b>diurèse d’immersion</b> déshydrate et favorise l’ADD. D’où la consigne de boire avant et après.</p>
<h3>Médicaments et état de forme</h3>
<p>Un décongestionnant pris avant la plongée cesse parfois d’agir pendant l’immersion : l’oreille ou les sinus se bloquent à la remontée (« blocage inverse »). Alcool la veille, fatigue, déshydratation et mal de mer sont autant d’éléments à repérer avant l’embarquement.</p>`,
    approfondir: `<h3>Vertiges à la remontée, vertiges après la sortie</h3>
<p>Un <b>vertige alterno-barique</b> survient quand les deux oreilles ne s’équilibrent pas de la même façon : désorientation brève, parfois nausée, souvent à la remontée. On arrête, on fixe un repère, on se stabilise. Des vertiges et nausées <b>après</b> la sortie, surtout après une plongée avec paliers, évoquent plutôt un ADD vestibulaire : oxygène et alerte.</p>${PIEGE("Mettre sur le compte du « mal de mer » des vertiges apparus 15 minutes après la sortie d’une plongée profonde.")}
${VAL("La liste des médicaments compatibles avec la plongée et les contre-indications médicales relèvent d’un médecin du sport.")}`,
    memo: [["Moteur de la respiration", "Le CO₂ du sang, pas le manque d’O₂."], ["Diurèse d’immersion", "Déshydrate : boire avant et après."], ["Vertiges", "À la remontée : alterno-barique ; après la sortie : penser ADD."]],
    moniteur: ["Quels barotraumatismes as-tu déjà vus au club et comment les as-tu gérés ?", "Quels médicaments le club déconseille-t-il avant la plongée ?"]
  });

  C.enrich("n4-physique", {
    essentiel: `<h3>Un litre d’air qui descend</h3>${F("a4-mariotte")}
<h3>Formules à connaître par cœur</h3>
<div class="tbl"><table><tr><th>Loi</th><th>Formule</th><th>Utilisation du guide</th></tr>
<tr><td>Mariotte</td><td>P × V = constante</td><td>Gilet, parachute, poumons, autonomie</td></tr>
<tr><td>Archimède</td><td>Poussée = volume × densité du liquide</td><td>Lestage, relevage, flottabilité</td></tr>
<tr><td>Dalton</td><td>Pp = fraction × P abs</td><td>Pp O₂ (MOD), Pp N₂ (narcose, EAD)</td></tr>
<tr><td>Charles</td><td>P ÷ T = constante (T en kelvins)</td><td>Bloc chaud ou froid</td></tr>
<tr><td>Henry</td><td>La dissolution augmente avec la pression</td><td>Azote dans les tissus, ADD</td></tr></table></div>
<h3>Exemples supplémentaires</h3>
${EX("Air à 45 m : P abs = 5,5 bar. Pp O₂ = 0,21 × 5,5 ≈ 1,16 bar. Pp N₂ = 0,79 × 5,5 ≈ <b>4,35 bar</b>.")}
${EX("Nitrox 36 % à 30 m (4 bar) : Pp N₂ = 0,64 × 4 = 2,56 bar. Profondeur équivalente air : P abs = 2,56 ÷ 0,79 ≈ 3,24 bar, soit ≈ <b>22 m</b>.")}
${EX("Un bloc de 12 L passe de 200 à 50 bar : il perd 1 800 L d’air, soit ≈ 1,3 g/L × 1 800 ≈ <b>2,3 kg</b>. Le plongeur devient plus positif en fin de plongée : il faut pouvoir tenir le palier malgré tout.")}
${EX("Un plongeur équilibré en eau douce passe en mer. Volume de 90 L : la densité passe de 1 à 1,03, la poussée augmente de 90 × 0,03 = <b>2,7 kg</b>. Il faut ajouter du lest pour couler.")}
${EX("Bloc à 200 bar à 15 °C laissé au soleil à 45 °C : P2 = 200 × 318 ÷ 288 ≈ <b>221 bar</b>. La pression monte, mais pas la quantité d’air.")}`,
    approfondir: `<h3>Son et chaleur</h3>
<p>Le son se propage environ 4 fois plus vite dans l’eau que dans l’air (≈ 1 500 m/s) : les oreilles ne repèrent plus sa direction, et on entend un bateau sans savoir où il est. L’eau conduit aussi la chaleur environ 25 fois mieux que l’air : à 20 °C, on s’y refroidit bien plus vite qu’à l’air du même nom.</p>
<h3>Les pièges de rédaction</h3><p>Écrire la loi, poser les données, convertir, calculer, <b>conclure en une phrase avec l’unité</b>. Une bonne méthode à l’examen vaut mieux qu’un résultat juste sans rédaction.</p>${PIEGE("Confondre les facteurs : Mariotte avec P abs, Charles avec K, Archimède avec 1,03 en mer et 1 en eau douce.")}`,
    memo: [["Eau douce → mer", "Densité 1 → 1,03 : on devient plus positif, du lest en plus."], ["Bloc qui se vide", "L’air a une masse (≈ 1,3 g/L) : le bloc s’allège."], ["Son et chaleur", "4 fois plus vite, 25 fois plus conducteur."]],
    moniteur: ["Peux-tu corriger mes calculs de physique avec la méthode d’examen ?", "Comment présenter un calcul pour que le jury le suive facilement ?"]
  });

  C.enrich("n4-accidents", {
    essentiel: `<h3>La conduite en cas de suspicion d’ADD</h3>${F("a4-add")}
<h3>Détails qui font la différence</h3>
<ul><li><b>Oxygène toxique (Paul Bert)</b> : effet neurologique aigu, convulsions, pour une Pp O₂ trop élevée (la limite usuelle est 1,6 bar). <b>Lorrain-Smith</b> : effet pulmonaire, pour une Pp O₂ plus modérée mais prolongée.</li>
<li><b>Monoxyde de carbone</b> : à 40 m la pression partielle d’un même air pollué est 5 fois plus élevée qu’en surface : un air « à peine pollué » devient dangereux en profondeur.</li>
<li><b>Surpression pulmonaire</b> : la variation relative de pression est maximale entre 3 m et la surface (de 1,3 à 1 bar : le volume augmente de 30 %). Une remontée bloquée peut suffire à déchirer les alvéoles.</li>
<li><b>Embolie gazeuse artérielle</b> : bulles dans les artères après surpression, signes en quelques minutes après la sortie. Un ADD est plutôt retardé (de dix minutes à quelques heures).</li>
<li><b>Hypothermie</b> : les frissons s’arrêtent lorsque l’hypothermie s’aggrave, signe de gravité, pas de récupération.</li>
<li><b>Œdème pulmonaire d’immersion</b> : toux, essoufflement et crachats rosés, parfois dès l’eau froide et l’effort, chez des plongeurs sans lien avec le poumon. Oxygène et avis médical.</li>
<li><b>Barotraumatisme dentaire</b> : douleur d’une dent à la remontée, bulle sous une obturation.</li></ul>`,
    approfondir: `<h3>Narcose et réversibilité</h3><p>La narcose est liée à la pression partielle d’azote et disparaît presque aussitôt en remontant de quelques mètres : l’azote dissous dans le système nerveux se redistribue très vite. C’est ce qui la distingue d’un ADD, où les signes persistent ou arrivent après la plongée.</p>
${EX("Après une remontée rapide de 35 m, Léa tousse, crache du sang mousseux et se plaint d’une douleur thoracique 5 minutes après la sortie. Tu penses surpression pulmonaire : allongée, oxygène, alerte avec les paramètres, surveillance continue. Pas de « on attend que ça passe ».")}`,
    memo: [["Paul Bert / Lorrain-Smith", "O₂ neurologique et aigu / O₂ pulmonaire et prolongé."], ["CO en profondeur", "Pp ×5 à 40 m : un air limite devient dangereux."], ["Frissons qui cessent", "Aggravation de l’hypothermie."]],
    moniteur: ["Peux-tu me détailler un accident vécu au club et ce qui a été fait ?", "Comment distinguer sans erreur une surpression d’un ADD ?"]
  });

  C.enrich("n4-modeles", {
    essentiel: `<h3>Les périodes : des maths simples</h3>${F("a4-periodes")}
<p>La période d’un compartiment est le temps pour parcourir la moitié du chemin restant vers la saturation. Après <b>1 période : 50 %</b>, après 2 : 75 %, après 3 : 87,5 %, après 6 : ≈ 98 %, on considère le compartiment saturé. Un compartiment de 30 minutes met donc environ 3 heures à se saturer, un de 5 minutes une demi-heure.</p>
${EX("Plongée de 90 minutes à profondeur constante : un compartiment de 30 min a fait 3 périodes, il est à 87,5 % de la tension ambiante ; un compartiment de 5 min est saturé ; un compartiment de 120 min est à seulement 1 − 0,5^0,75 ≈ 40 %.")}
<h3>Sursaturation : un exemple chiffré</h3>
${EX("À 30 m, un compartiment saturé à l’air a une tension de N₂ de 0,79 × 4 ≈ 3,16 bar. Si on le ramène brutalement à 10 m (2 bar absolus), le rapport tension ÷ pression ambiante vaut ≈ <b>1,6</b>. Il serait comparé au coefficient de sursaturation critique de ce compartiment : au-delà, un palier est nécessaire.")}
<h3>Les familles de modèles</h3>
<div class="tbl"><table><tr><th>Modèle</th><th>Idée</th><th>Particularité</th></tr>
<tr><td>Haldane</td><td>Compartiments, sursaturation critique</td><td>Base historique</td></tr>
<tr><td>MN90</td><td>Haldane à 12 compartiments</td><td>Tables françaises</td></tr>
<tr><td>Bühlmann ZH-L16</td><td>16 compartiments, « valeurs M »</td><td>Base de nombreux ordinateurs, facteurs de gradient</td></tr>
<tr><td>RGBM, VPM</td><td>Modèles à bulles</td><td>Paliers plus profonds, souvent plus courts</td></tr></table></div>`,
    approfondir: `<h3>Les compartiments rapides tolèrent plus de sursaturation</h3><p>Les compartiments courts acceptent un rapport de sursaturation plus élevé que les longs : ils se chargent et se vident vite, et c’est pour eux que la remontée est surveillée au début ; les longs imposent plutôt la durée finale des paliers.</p>
<h3>Réglage du mélange</h3>
<p>Un ordinateur réglé sur l’air alors que le plongeur respire du nitrox 32 calcule avec trop d’azote : il est <b>plus prudent</b> pour la décompression, mais il ne suit pas la Pp O₂ ni la limite d’oxygène du mélange. L’inverse (réglé nitrox, plongée à l’air) est dangereux : l’azote est sous-estimé.</p>
<h3>Paliers profonds</h3><p>Certains ordinateurs ajoutent des paliers profonds pour limiter la croissance des micro-bulles. Leur efficacité fait débat : le guide en connaît l’idée, mais suit la procédure du club.</p>${VAL("Réglages de prudence, paliers profonds et modèle d’ordinateur du club : à faire valider par un moniteur.")}`,
    memo: [["Périodes", "1 → 50 %, 2 → 75 %, 3 → 87,5 %, 6 → ≈ 98 %."], ["Rapport de sursaturation", "Tension du compartiment ÷ pression ambiante absolue."], ["Réglage de gaz", "Ordinateur sur air en nitrox : prudent sur l’azote mais aveugle sur l’O₂."]],
    moniteur: ["Peux-tu me montrer la courbe de saturation sur mon ordinateur ?", "Quel modèle et quels facteurs de gradient utilise le club ?"]
  });

  C.enrich("n4-materiel", {
    essentiel: `<h3>Le check du guide avant la mise à l’eau</h3>${F("a4-materiel")}
<h3>Détails qui évitent les pannes</h3>
<ul><li><b>Blocs</b> : on ne les vide jamais complètement (humidité, corrosion). Chaque bloc porte une date d’inspection et de requalification : un bloc hors date n’est pas utilisé. La pastille de sécurité du robinet est conçue pour éclater avant le bloc en cas de surpression.</li>
<li><b>Détendeur en surface</b> : un deuxième étage placé ouverture vers le haut peut fuir en surface. Le levier de réglage (position « pré-plongée ») évite le débit continu hors de l’eau.</li>
<li><b>Octopus</b> : il se place dans le « triangle » entre le menton, le milieu de la poitrine et les côtes, de façon à être trouvé et saisi en une seconde par le plongeur qui reçoit l’air.</li>
<li><b>Gilet dorsal</b> : en surface, un plongeur inconscient tend à basculer face vers l’eau. Le guide doit savoir le retourner et l’appuyer.</li>
<li><b>Combinaison</b> : le néoprène s’écrase avec la profondeur et perd sa flottabilité. À 30 m, une 7 mm flotte beaucoup moins qu’en surface : le plongeur est plus lourd qu’à l’arrivée.</li></ul>`,
    approfondir: `<h3>Rangement et transport</h3><p>Les blocs se transportent debout, calés, robinet fermé, à l’ombre. Les détendeurs se rincent, se sèchent, capuchon en place : l’entretien des petits détails prolonge leur durée de vie et évite les pannes de dernière minute.</p>${PIEGE("Ouvrir franchement le robinet jusqu’en butée. On l’ouvre complètement puis on revient d’un quart de tour : le robinet n’est pas bloqué et on sent s’il est fermé.")}
${VAL("Périodicité des inspections et requalifications : à faire valider par un moniteur et le règlement en vigueur.")}`,
    memo: [["Bloc", "Date d’inspection, jamais vidé à zéro, robinet ouvert puis un quart de tour en arrière."], ["Octopus", "Dans le triangle menton / poitrine, trouvable en 1 seconde."], ["Néoprène", "S’écrase en profondeur : moins de flottabilité."]],
    moniteur: ["Quelles pannes de matériel as-tu vues le plus souvent à bord ?", "Comment le club suit-il les dates des blocs ?"]
  });

  C.enrich("n4-resp", {
    essentiel: `<h3>Les quatre registres de responsabilité</h3>
<div class="tbl"><table><tr><th>Registre</th><th>Question posée</th><th>Qui porte</th></tr>
<tr><td>Civil</td><td>Qui répare le dommage ?</td><td>Le guide, sa structure, l’assureur</td></tr>
<tr><td>Pénal</td><td>Y a-t-il une infraction ? (blessures ou homicide involontaires, mise en danger, non-assistance)</td><td>Le guide personnellement</td></tr>
<tr><td>Disciplinaire</td><td>A-t-il manqué aux règles de sa fédération ?</td><td>Le guide, sanction fédérale</td></tr>
<tr><td>Administratif</td><td>L’activité respecte-t-elle les règles d’organisation ?</td><td>La structure, le DP</td></tr></table></div>
${F("a4-resp")}
<h3>Faute : imprudence ou négligence ?</h3>
<p>L’<b>imprudence</b> est un acte risqué (emmener un plongeur à 35 m alors qu’il n’en a pas le niveau) ; la <b>négligence</b> est un oubli ou un défaut de vérification (ne pas contrôler l’ouverture du robinet d’un plongeur). Dans les deux cas le juge compare à un guide normalement prudent et compétent.</p>
<h3>Ce qui ne protège pas</h3>
<ul><li>Une <b>décharge de responsabilité</b> signée par un plongeur ne dispense pas le guide de sa sécurité.</li>
<li>Une fiche de sécurité <b>modifiée après l’incident</b> aggrave la situation : on ne corrige jamais un document pour « faire propre ».</li>
<li>Un plongeur majeur qui accepte un risque ne libère pas le guide de son devoir de prudence.</li></ul>
<h3>Ce qui protège vraiment</h3>
<p>Briefing documenté, fiche à jour, vérifications faites, décisions de prudence, compte rendu au DP, secourisme à jour. Un guide qui peut dire « j’ai fait ce qu’un guide prudent aurait fait » est dans la bonne position.</p>`,
    approfondir: `<h3>Mineurs, documents, formation</h3>
<p>Un plongeur mineur plonge avec l’autorisation de l’autorité parentale. Le guide s’assure que ses documents (certificat médical, licence) et sa propre formation (RIFAP, qualification, secourisme) sont à jour. Une formation expirée est un point faible, même si aucun accident ne se produit.</p>
<h3>Responsabilités partagées</h3><p>Le DP est responsable de l’organisation (météo, secours, composition), le guide de sa conduite sous l’eau et du respect des paramètres. Chacun répond de ses propres décisions : « le DP m’a laissé faire » n’est pas une défense.</p>${PIEGE("Croire qu’une plongée sans incident prouve que tout était conforme. Seuls les documents et les faits de la plongée comptent en cas de problème.")}
${VAL("Textes précis, délais et sanctions : à faire valider avec un moniteur ou un juriste de la fédération.")}`,
    memo: [["Imprudence / négligence", "Acte risqué / oubli ou absence de vérification."], ["Décharge signée", "Ne dispense jamais le guide de sa sécurité."], ["Document modifié", "Ne jamais corriger une fiche après un incident."]],
    moniteur: ["Peux-tu m’expliquer un jugement réel sur un accident de plongée encadrée ?", "Quels documents le club conserve-t-il après une sortie ?"]
  });

  C.enrich("n4-milieu", {
    essentiel: `<h3>Lire le milieu dans l’ordre</h3>${F("a4-meteo")}
<h3>Beaufort : quelques repères</h3>
<div class="tbl"><table><tr><th>Force</th><th>Nom</th><th>Vitesse</th><th>Impact plongée</th></tr>
<tr><td>3</td><td>Petite brise</td><td>7 à 10 nœuds</td><td>Conditions normales</td></tr>
<tr><td>4</td><td>Jolie brise</td><td>11 à 16 nœuds</td><td>Mise à l’eau à surveiller</td></tr>
<tr><td>5</td><td>Bonne brise</td><td>17 à 21 nœuds</td><td>Limite pour beaucoup de clubs</td></tr>
<tr><td>6</td><td>Vent frais</td><td>22 à 27 nœuds</td><td>Plongée généralement annulée ou repliée</td></tr></table></div>
<h3>Douzièmes : un exemple</h3>
${EX("Marnage de 9 m. Après 4 heures, la mer a monté de (1 + 2 + 3 + 3) ÷ 12 × 9 = <b>6,75 m</b>. Marnage de 7,2 m : pendant la 3e heure (entre 2 h et 3 h), elle monte de 3 ÷ 12 × 7,2 = 1,8 m, et en 3 h au total de 6 ÷ 12 × 7,2 = <b>3,6 m</b>.")}
<h3>Effets locaux</h3>
<ul><li><b>Étale</b> : l’heure de l’étale de courant ne coïncide pas toujours avec celle de la pleine ou de la basse mer, surtout dans les passes et les détroits. On consulte l’atlas de courants ou les instructions nautiques, et on interroge le DP et les plongeurs locaux.</li>
<li><b>Vent contre courant</b> : la mer se creuse et le clapot se forme, le retour en surface devient difficile.</li>
<li><b>Brise thermique</b> : en été, la brise de mer se lève souvent l’après-midi. On plonge tôt dans la journée.</li>
<li><b>Thermocline</b> : sous 15 à 20 m, l’eau peut perdre plusieurs degrés d’un coup. Le froid augmente la consommation et favorise la fatigue : le guide prévoit combinaison et temps de plongée.</li>
<li><b>Lumière</b> : le rouge disparaît dès les premiers mètres (5 à 10 m), le bleu persiste. En profondeur, les couleurs « se perdent » et la lampe les ravive.</li></ul>`,
    approfondir: `<h3>Au retour dans le courant</h3>
<p>Si la palanquée est entraînée en surface par le courant, le guide déploie un parachute, groupe ses plongeurs et se signale au bateau, qui dérive vers eux. On ne nage pas contre un courant fort : on cherche une dérive latérale, un abri, ou on attend le bateau.</p>
<h3>Plan de repli</h3><p>Un bon DP prévoit un site abrité si le vent ou la houle se lèvent. Le guide connaît ce repli et le briefe d’avance.</p>${PIEGE("Faire confiance à une météo « belle » du matin : le vent peut se lever dans la journée. On relit le bulletin et on regarde le ciel avant le retour.")}
${VAL("Limites de vent, de houle et de courant pour plonger : à faire valider avec le DP, le site et le bateau.")}`,
    memo: [["Étale", "Parfois décalée par rapport à la PM/BM : se renseigner sur le site."], ["Vent contre courant", "Mer plus creusée, retour plus dur."], ["Brise thermique", "Se lève l’après-midi en été : plonger tôt."]],
    moniteur: ["Quels sites de repli propose le club par vent fort ?", "Comment lis-tu un atlas de courants sur notre zone ?"]
  });

  /* ---------- Questions ---------- */
  C.addQuestions("n4-guide", [
    Q("Au fond, tu te retournes : un de tes trois plongeurs n’est plus là. Les deux autres sont à portée de main. Quelle conduite est la plus sûre ?", "Regrouper les deux autres, chercher environ une minute sur place, puis remonter selon la consigne briefée", ["Laisser les deux autres sur place et partir chercher le disparu pour le retrouver plus vite", "Continuer la plongée : le plongeur, autonome, remontera de lui-même au point convenu", "Descendre de quelques mètres pour mieux voir sous la palanquée pendant dix minutes"], 0, "Le guide ne divise pas sa palanquée : une minute de recherche, regroupement, remontée. La consigne a été donnée au briefing."),
    Q("Au briefing, pourquoi donner la procédure de perte de palanquée avant la mise à l’eau et non sous l’eau ?", "Sous l’eau, impossible d’expliquer une procédure : elle doit être connue et appliquée sans discussion", ["Parce que c’est obligatoire de la lire à voix haute dans le règlement du club", "Parce que les plongeurs retiennent mieux ce qu’on leur dit juste avant de descendre", "Parce que le DP l’exige pour toutes les palanquées, quels que soient le niveau et le site"], 2, "Les signes sous l’eau ne permettent pas de détailler une consigne : elle doit être commune, simple et déjà comprise."),
    Q("Pendant la vérification, tu remarques qu’un plongeur a un manomètre à 200 bar mais l’aiguille chute dès la première inspiration sur son détendeur. Quelle est la cause la plus probable et la bonne conduite ?", "Robinet insuffisamment ouvert : il corrige l’ouverture, puis tu le fais respirer de nouveau avant la mise à l’eau", ["Détendeur défectueux : il plonge avec un autre bloc sans plus de vérification, tant qu’on ne l’a pas testé", "Bloc faux : on remplace l’ordinateur et on reprend la mise à l’eau, car le manomètre n’a pas d’importance", "Rien d’inquiétant : l’aiguille retombe toujours à l’inspiration, c’est normal avec un bloc plein"], 0, "Une chute d’aiguille à l’inspiration trahit un robinet mal ouvert : c’est pour cela qu’on fait respirer avant l’immersion."),
    Q("Quel contenu convient le mieux à un débriefing de guide ?", "Des faits : ce qui était bien, un point à améliorer par plongeur, les chiffres de la plongée", ["Un long exposé technique sur les erreurs de chacun, pour que chacun retienne la leçon", "Uniquement les félicitations, pour garder une bonne ambiance dans le groupe de plongeurs", "Un classement des plongeurs du plus au moins à l’aise, pour le DP"], 0, "Le débriefing est bref, factuel et tourné vers la progression ; il alimente le compte rendu au DP."),
    Q("Le temps prévu est écoulé, le site est magnifique, tout le monde va bien, la pression d’un plongeur arrive juste à la valeur de remontée. Que fais-tu ?", "Tu commences la remontée comme prévu : les paramètres ne se prolongent pas parce que tout va bien", ["Tu prolonges de cinq minutes, puisque l’air est suffisant pour tous les plongeurs", "Tu laisses chaque plongeur décider individuellement de remonter quand il le souhaite", "Tu demandes au plus expérimenté de décider du moment de la remontée"], 1, "Le plan se respecte quand tout va bien : c’est précisément là que la tentation de prolonger apparaît."),
    Q("Le DP te confie une palanquée dont un plongeur est nettement moins à l’aise que les deux autres. Comment organises-tu la palanquée ?", "Plongeur le plus fragile près de toi, plus autonome en retrait ; plan adapté au maillon le plus faible", ["Plus fragile en serre-file pour qu’il apprenne en observant les autres", "Tous à égalité à 5 m derrière toi, avec une pression à vérifier à chaque palier", "Tu laisses les plongeurs choisir leur place pour qu’ils se sentent à l’aise"], 0, "Le fragile reste dans ton champ de vision proche ; la plongée se règle sur lui."),
    Q("Visibilité de 3 m. Quelle distance maximale gardes-tu avec le plus éloigné de tes plongeurs ?", "Moins que la visibilité : tous restent visibles en permanence, quitte à raccourcir le parcours", ["Autant que la visibilité, c’est la limite à partir de laquelle on les perd", "Le double de la visibilité : on remonte s’ils disparaissent", "Aucune limite : le serre-file surveille à ta place"], 0, "La visibilité fixe la distance : un plongeur qu’on ne voit plus est un plongeur perdu.")
  ]);

  C.addQuestions("n4-air", [
    Q("Un plongeur consomme 25 L/min en surface, bloc 12 L. Il reste 8 minutes à 20 m. Combien de bar consomme-t-il ?", "≈ 50 bar", ["≈ 17 bar", "≈ 33 bar", "≈ 67 bar"], 2, "25 × 3 × 8 = 600 L, divisés par 12 = 50 bar. 17 bar : pression de surface oubliée ; 33 bar : relative (2 bar)."),
    Q("Deux plongeurs consomment chacun 20 L/min en surface. L’un a un 12 L, l’autre un 15 L. À 20 m, leurs consommations en bar/min sont environ…", "5 bar/min pour le 12 L et 4 bar/min pour le 15 L", ["Identiques : même consommation en litres, donc même chute de pression sur leurs deux blocs", "4 bar/min pour le 12 L et 5 bar/min pour le 15 L", "5 bar/min pour chacun, car le volume du bloc ne compte pas pour la pression qui chute"], 0, "bar/min = conso × P abs ÷ volume : 20 × 3 ÷ 12 = 5 et 20 × 3 ÷ 15 = 4."),
    Q("Bloc 12 L, retour de 6 minutes à 15 m, consommation 24 L/min. On veut commencer la remontée à 60 bar. À quelle pression fixes-tu le demi-tour ?", "≈ 90 bar", ["≈ 72 bar", "≈ 30 bar", "≈ 150 bar"], 0, "Air du retour = 24 × 2,5 × 6 = 360 L = 30 bar ; 60 + 30 = 90 bar. 72 bar viendrait de la pression de surface."),
    Q("Deux plongeurs reviennent chacun avec 50 bar : le premier a un 15 L, le second un 12 L. Réserves en litres ?", "750 L et 600 L", ["600 L et 750 L", "50 L et 50 L", "Identiques : même pression, même quantité d’air restante"], 0, "Litres = bar × volume du bloc : 50 × 15 = 750 et 50 × 12 = 600. C’est pourquoi le guide raisonne en litres."),
    Q("Un guide prend un bloc de 10 L alors que ses plongeurs ont des 15 L. Quel est le problème principal ?", "Il se vide plus vite et n’aura pas de quoi donner de l’air et ramener quelqu’un", ["Il est moins flottant et ne peut plus tenir le palier avec sa palanquée entière", "Il ne peut pas faire de palier de sécurité, car le bloc est trop petit", "Aucun : tant qu’il garde la même pression de départ, sa marge reste identique"], 0, "Le guide doit disposer de la plus grande marge : c’est lui qui donne de l’air."),
    Q("À 30 m, le plongeur A consomme 20 L/min en surface ; le stress augmente sa consommation de 50 %. Bloc 15 L. Quelle est sa nouvelle consommation ?", "≈ 8 bar/min", ["≈ 6 bar/min", "≈ 12 bar/min", "≈ 2 bar/min"], 0, "30 × 4 ÷ 15 = 8 bar/min, au lieu de ≈ 5,3 bar/min. Le stress change complètement le plan."),
    Q("Le retour prévu en 8 minutes à 25 m coûtait 41 bar. Le courant de face double la durée du retour. De combien le demi-tour doit-il être relevé ?", "D’environ 41 bar", ["De 20 bar environ, soit la moitié", "De 82 bar", "De rien du tout : le demi-tour est fixé une fois pour toutes au briefing"], 0, "La durée double donc la consommation du retour double : on ajoute 41 bar de plus. Le guide recalcule en cours de plongée.")
  ]);

  C.addQuestions("n4-assistance", [
    Q("Pendant une remontée assistée d’un plongeur inconscient, tes deux gilets sont gonflés et la vitesse augmente. Quel geste est le plus adapté ?", "Purger progressivement l’un des gilets pour ralentir, surtout dans les derniers mètres", ["Larguer le lest de la victime pour la faire remonter sans effort", "Gonfler encore pour gagner du temps et éviter de remonter trop lentement", "Lâcher la victime quelques secondes pour reprendre le contrôle"], 0, "On ralentit sans lâcher. Le volume varie le plus près de la surface : on purge doucement."),
    Q("Pourquoi ne larguer le lest d’un plongeur inconscient qu’en surface et non au fond ?", "La remontée deviendrait incontrôlable : risque de surpression pulmonaire", ["Parce que son lest alourdirait la victime à la surface et l’empêcherait de flotter", "Parce que le lest doit être récupéré par le DP pour la fiche de sécurité", "Parce que le lest sert d’appui pour le tractage jusqu’au bateau à la fin de la sortie"], 0, "Un lest largué au fond provoque une remontée rapide : le risque est la surpression pulmonaire."),
    Q("Arrivé en surface, la victime semble inconsciente et le bateau est à 100 m. Que fais-tu avant de commencer à tracter ?", "Gilets gonflés, voies aériennes dégagées, respiration vérifiée, signal au bateau, puis tractage", ["Tu la tractes immédiatement : chaque seconde compte et le bateau l’aidera à son arrivée", "Tu retires son masque et son détendeur et tu commences le tractage en nageant sur le dos", "Tu attends sans bouger qu’elle reprenne conscience avant de faire un signe au bateau"], 0, "On sécurise d’abord la flottabilité et la respiration, on alerte, puis on tracte."),
    Q("Pourquoi, si le bateau est proche, vaut-il mieux le faire venir que de tracter longtemps ?", "Le tractage épuise le sauveteur et retarde la prise en charge à bord", ["Parce que le bateau consomme moins de carburant qu’un tractage", "Parce que la victime est plus légère dans l’eau que sur un bateau", "Parce que le tractage est interdit à plus de 20 m"], 1, "Le sauveteur fatigué devient une deuxième victime ; le bateau apporte aussi l’oxygène."),
    Q("À 30 m, tu respires avec un plongeur sur ton bloc de 15 L (25 L/min chacun en surface). La remontée dure 3 min, à 2,5 bar absolus en moyenne. Quelle consommation de bar sur ton bloc ?", "≈ 25 bar", ["≈ 12,5 bar", "≈ 50 bar", "≈ 62 bar"], 1, "2 × 25 × 2,5 × 3 = 375 L ; 375 ÷ 15 = 25 bar. Si on oublie de doubler : 12,5 bar."),
    Q("Un plongeur en panne d’air panique et arrache ton octopus. Que fais-tu en priorité ?", "Le tenir par le gilet, face à face, regard dans les yeux, et le faire expirer en douceur pendant la remontée", ["Le lâcher quelques secondes pour qu’il se calme et reprendre sa respiration seul", "Remonter immédiatement à pleine vitesse, avant que son stress n’augmente", "Remettre son détendeur dans sa bouche et lui interdire de toucher le flexible"], 0, "Contrôle, contact visuel, expiration continue, vitesse maîtrisée : jamais de remontée rapide ni de lâcher."),
    Q("Après une remontée assistée depuis 30 m, le plongeur est épuisé, glacé, ne frissonne plus et répond lentement. Quelle conduite est la bonne ?", "Le sécher, le couvrir, le garder allongé sous oxygène et alerter : l’arrêt des frissons est un signe de gravité", ["Le laisser marcher pour qu’il se réchauffe par l’effort avant de le laisser rentrer", "Lui donner une boisson alcoolisée chaude, il se réchauffera plus vite", "Le laisser se reposer : l’arrêt des frissons prouve qu’il est réchauffé"], 0, "Pas d’effort, pas d’alcool, isolation et surveillance ; frissons qui cessent = aggravation.")
  ]);

  C.addQuestions("n4-orga", [
    Q("Tu arrives sur le site, la fiche de sécurité de ta palanquée n’est pas encore remplie. Que fais-tu ?", "Tu ne descends pas tant que la palanquée n’est pas enregistrée par le DP", ["Tu descends et le DP remplira la fiche à ton retour, comme il en a l’habitude", "Tu la remplis toi-même après la plongée, avec les valeurs de ton ordinateur", "Tu notes tes paramètres sur ton ardoise, sans prévenir le DP, c’est suffisant"], 0, "Sans fiche, personne ne sait que la palanquée est à l’eau : aucune plongée sans enregistrement."),
    Q("Pourquoi la fiche reste-t-elle à terre ou à bord pendant la plongée ?", "Pour savoir qui est à l’eau, depuis quand et avec quels paramètres si un secours est nécessaire", ["Pour l’archiver proprement après la sortie, dans le dossier du club", "Pour que le guide la relise à la remontée et corrige ses valeurs si besoin", "Pour éviter que les plongeurs la lisent avant la plongée et ne contestent les paramètres"], 0, "La fiche est le premier document demandé par les secours."),
    Q("Un plongeur de ta palanquée a un certificat médical périmé depuis la veille. Que fais-tu ?", "Tu en parles au DP : il ne plonge pas tant que les conditions ne sont pas remplies", ["Tu le laisses plonger : un jour de retard n’a pas de conséquence réelle", "Tu le fais plonger à faible profondeur en le gardant près de toi, sans prévenir le DP", "Tu lui fais signer une décharge, puis tu l’emmènes comme prévu"], 0, "Le document est exigé : le DP décide, la décharge ne remplace pas le certificat."),
    Q("Une bouteille d’oxygène de 5 L à 150 bar est utilisée à 15 L/min. Quelle est l’autonomie ?", "50 minutes", ["30 minutes", "83 minutes", "10 minutes"], 0, "5 × 150 = 750 L ; 750 ÷ 15 = 50 min. 83 min viendrait de 5 × 250 ÷ 15 ; 10 min : diviser par 75."),
    Q("Depuis un téléphone en mer, quel numéro peut servir à joindre directement le CROSS ?", "Le 196 (à faire valider avec le DP)", ["Le 18, numéro des pompiers pour tout accident en mer", "Le 112 uniquement, les autres numéros ne sont pas valables en mer", "Le 15 à ne contacter que si la victime est consciente"], 0, "Le 196 joint le CROSS depuis la côte ; la VHF 16 reste l’outil de base en mer. Numéros à valider avec le DP."),
    Q("Le DP te confie un 5e plongeur à encadrer alors que la limite réglementaire est de quatre. Que fais-tu ?", "Tu refuses et tu le lui dis : le guide ne dépasse pas l’effectif réglementaire", ["Tu acceptes si le plongeur est expérimenté et la visibilité bonne", "Tu emmènes les cinq mais avec un serre-file supplémentaire de ton choix", "Tu demandes au plongeur de rejoindre une autre palanquée en cours de plongée"], 0, "Les effectifs sont fixés par les textes : à faire valider, mais on ne les dépasse pas."),
    Q("À ton retour, qu’apporte au DP le fait de noter l’heure de sortie, la profondeur maximale, la durée et les paliers ?", "Ces données guident les secours si un ADD apparaît plus tard chez un plongeur", ["Elles servent à remplir un tableau statistique pour l’année du club", "Elles remplacent la surveillance post-plongée des plongeurs", "Elles ne servent que si le DP demande une preuve en cas d’accident grave"], 0, "Elles permettent d’orienter médecins et caisson en cas de symptômes retardés.")
  ]);

  C.addQuestions("n4-deco", [
    Q("Pourquoi ralentit-on particulièrement dans les derniers mètres de la remontée ?", "C’est là que la pression varie le plus en proportion : de 2 bar à 1 bar entre 10 m et la surface", ["Parce que la visibilité diminue et que le guide perd de vue ses plongeurs", "Parce que le palier de sécurité y est situé et qu’il faut y rester", "Parce que les ordinateurs de tout type calculent moins précisément près de la surface"], 0, "Variation relative maximale : le volume des gaz change le plus entre 10 m et 0."),
    Q("Un plongeur est remonté en surface sans faire 5 minutes de palier obligatoire, sans aucun signe. Que fait le guide ?", "Oxygène, repos et surveillance, il prévient le DP : pas de redescente improvisée", ["Il lui fait redescendre à 3 m immédiatement pour rattraper ces 5 minutes", "Il le laisse rejoindre le bateau et ne dit rien, tant qu’aucun signe n’apparaît", "Il le fait nager vite pour éliminer l’azote par l’effort"], 0, "On ne improvise pas : le DP décide, avec avis médical. Surveillance rapprochée."),
    Q("La deuxième plongée de la journée est généralement…", "Moins profonde et plus courte, car les compartiments lents gardent de l’azote", ["Identique à la première, l’azote étant éliminé complètement en une heure", "Plus profonde, pour qu’elle compense la première en termes d’azote", "Plus longue, car on est plus à l’aise dans l’eau et l’azote résiduel diminue"], 0, "L’azote résiduel des compartiments lents impose de limiter la seconde plongée."),
    Q("Ton ordinateur demande un palier obligatoire de 2 minutes à 3 m. Tu prévoyais aussi un palier de sécurité de 3 minutes à 3 m. Que tiens-tu ?", "3 minutes au total : on tient la durée la plus longue, sans additionner", ["5 minutes : les deux paliers s’additionnent", "2 minutes : le palier obligatoire remplace celui de sécurité", "Aucun : l’ordinateur compense le palier de sécurité"], 0, "Les deux paliers à la même profondeur se confondent : on garde la durée la plus longue."),
    Q("Entre deux plongées en bouteille, un plongeur propose des apnées profondes. Que lui dis-tu ?", "C’est déconseillé : il ajoute des variations de pression alors que le corps est chargé en azote", ["Aucun risque : l’apnée est une activité différente de la plongée en bouteille", "C’est acceptable s’il remonte lentement après chaque apnée", "C’est conseillé : elle permet d’éliminer l’azote plus vite"], 0, "L’apnée après plongée est assimilable à un yo-yo : le DP et le guide la déconseillent."),
    Q("Quel est l’intérêt de rester dans la courbe de sécurité avec des débutants encadrés ?", "Aucun palier obligatoire ne bloque la remontée en cas d’incident", ["Elle garantit l’absence totale de risque d’ADD pour tous les plongeurs", "Elle permet de plonger plus longtemps sans surveiller les pressions", "Elle remplace le palier de sécurité de 3 minutes sans effet sur la plongée"], 0, "On garde une sortie libre si un problème survient ; cela ne supprime pas le risque."),
    Q("Après deux plongées avec paliers dans la matinée, un plongeur doit prendre l’avion le lendemain matin. Quel conseil est le plus prudent ?", "Attendre plusieurs heures au moins, et davantage encore si les immersions ont été répétées ou décompressées : à faire valider", ["Aucun délai n’est nécessaire : l’avion est pressurisé et l’azote est éliminé de toute façon", "Prendre l’avion tôt, avant que l’azote ne se soit accumulé davantage", "Faire un effort juste avant le vol pour éliminer l’azote restant"], 0, "Le vol réduit la pression ambiante : on laisse un délai, plus long après paliers ou répétitives.")
  ]);

  C.addQuestions("n4-physio", [
    Q("À 8 m, un plongeur a mal à l’œil droit, qui rougit : le masque s’est plaqué sur son visage. Que fais-tu ?", "Lui montrer de souffler par le nez dans le masque pour équilibrer", ["Lui faire retirer le masque et poursuivre sans protection oculaire pour éviter le froid", "Remonter immédiatement à pleine vitesse pour réduire la pression sur l’œil", "Lui faire serrer plus fort le masque pour qu’il s’appuie sur le visage"], 0, "Le placage de masque est un barotraumatisme de la descente : on rééquilibre en soufflant par le nez dans le masque."),
    Q("Pourquoi un plongeur a-t-il souvent envie d’uriner après un long moment d’immersion ?", "L’immersion déplace le sang vers le thorax et augmente la diurèse, d’où une déshydratation", ["Parce que le froid fait gonfler la vessie et la rend moins élastique", "Parce que l’azote dissous augmente le volume des urines", "Parce que le détendeur donne de l’air trop sec qui irrite la vessie"], 0, "C’est la diurèse d’immersion ; elle déshydrate et favorise l’ADD."),
    Q("À la remontée, un plongeur est pris d’un vertige brutal avec nausée, mais pas de douleur : que penses-tu ?", "Un vertige alterno-barique : on arrête, on fixe un repère, on se stabilise", ["Un ADD cérébral : on remonte le plus vite possible en surface", "Une narcose : on remonte de quelques mètres en continuant la plongée", "Un barotraumatisme du poumon : on le retourne sur le ventre"], 0, "Les deux oreilles ne s’équilibrent pas de la même façon : désorientation brève, on se stabilise."),
    Q("Qu’est-ce qui déclenche d’abord l’envie de respirer ?", "L’augmentation du CO₂ dans le sang", ["La baisse de l’oxygène dans le sang", "La baisse de la température corporelle", "Le manque d’azote dans les tissus"], 0, "C’est le CO₂ qui commande la ventilation, pas le manque d’O₂ : l’essoufflement est d’abord une affaire de CO₂."),
    Q("Un plongeur a pris un décongestionnant le matin. À la remontée, il a une douleur vive à l’oreille. Que s’est-il passé ?", "L’effet du médicament s’est arrêté et l’oreille s’est bloquée à la remontée (blocage inverse)", ["Le médicament dissout le bouchon de cérumen pendant la remontée", "Il a retenu sa respiration en remontant, c’est une surpression pulmonaire", "L’azote a fait gonfler le tympan en profondeur"], 0, "Un décongestionnant peut cesser d’agir : l’air piégé ne s’évacue plus à la remontée."),
    Q("Quinze minutes après la sortie d’une plongée à 40 m avec paliers, un plongeur a des vertiges, des nausées et marche de façon instable. Quelle est l’hypothèse prudente ?", "Un ADD vestibulaire : oxygène, allongé, alerte", ["Le mal de mer : il doit s’aérer et boire un peu d’eau", "Une hypoglycémie : il doit manger et se reposer", "Une narcose résiduelle : on attend la fin de la narcose"], 0, "Des vertiges après une plongée profonde avec paliers imposent d’envisager un ADD."),
    Q("Un plongeur saigne du nez à la remontée et se plaint d’une douleur au-dessus des yeux. Quelle conduite est la plus adaptée ?", "Arrêter la montée, se stabiliser, remonter lentement ; il ne plonge plus de la journée", ["Lui faire souffler très fort le nez pour dégager les sinus", "Lui faire redescendre pour retrouver une pression plus faible", "Remonter au plus vite : la douleur disparaîtra à la surface"], 0, "Un barotraumatisme de sinus : on ne force pas, on stabilise, et on laisse un médecin voir.")
  ]);

  C.addQuestions("n4-physique", [
    Q("Un plongeur est équilibré en eau douce (volume 90 L). Il plonge en mer. Que se passe-t-il ?", "Il devient plus positif d’environ 2,7 kg et doit ajouter du lest", ["Il devient plus négatif d’environ 2,7 kg et doit en retirer", "Rien ne change : la densité de l’eau n’influence pas la flottabilité", "Il devient positif de 27 kg car la densité de l’eau de mer est supérieure"], 0, "Poussée supplémentaire = 90 L × 0,03 = 2,7 kg : plus lourd à l’eau douce, il faut plus de lest en mer."),
    Q("Quelle est la pression partielle d’azote à 45 m à l’air ?", "≈ 4,3 bar", ["≈ 3,6 bar", "≈ 5,5 bar", "≈ 1,2 bar"], 0, "P abs 5,5 bar × 0,79 ≈ 4,35 bar. 3,6 bar viendrait de la pression relative 4,5."),
    Q("Quelle est la profondeur équivalente à l’air d’un nitrox 36 % à 30 m ?", "≈ 22 m", ["≈ 30 m", "≈ 36 m", "≈ 13 m"], 0, "Pp N₂ = 0,64 × 4 = 2,56 bar ; ÷ 0,79 ≈ 3,24 bar absolus, soit ≈ 22 m."),
    Q("Un bloc de 12 L passe de 200 à 50 bar, l’air pesant ≈ 1,3 g/L. De combien le bloc s’allège-t-il ?", "≈ 2,3 kg", ["≈ 0,2 kg", "≈ 23 kg", "≈ 3,1 kg"], 0, "1 800 L × 1,3 g = 2 340 g ≈ 2,3 kg. Le plongeur devient plus positif en fin de plongée."),
    Q("Le son se propage environ combien de fois plus vite dans l’eau que dans l’air ?", "Environ 4 fois : on ne peut plus repérer sa direction", ["Environ 2 fois : on entend moins bien", "Environ 10 fois : on entend mieux qu’à l’air", "À la même vitesse : l’eau n’a pas d’effet"], 0, "Environ 1 500 m/s contre 340 m/s : la localisation sonore devient impossible."),
    Q("Pourquoi une eau à 20 °C refroidit-elle bien plus qu’un air à 20 °C ?", "La conductivité thermique de l’eau est environ 25 fois plus élevée que celle de l’air", ["Parce que l’eau est plus froide que l’air, quelle que soit la température de départ", "Parce que l’eau contient des sels qui absorbent la chaleur", "Parce que la pression augmente la perte de chaleur avec la profondeur"], 0, "La perte de chaleur par conduction est bien supérieure dans l’eau."),
    Q("Un bloc à 200 bar à 15 °C est laissé au soleil à 45 °C. Quelle pression indique-t-il environ ?", "≈ 221 bar", ["≈ 200 bar : la pression ne change pas dans un bloc fermé", "≈ 600 bar", "≈ 67 bar"], 0, "Charles : 200 × 318 ÷ 288 ≈ 221 bar. Avec des °C, 200 × 45 ÷ 15 = 600 bar : absurde.")
  ]);

  C.addQuestions("n4-accidents", [
    Q("Quelle est la limite usuelle de Pp O₂ au-delà de laquelle le risque de convulsions (effet Paul Bert) devient important ?", "1,6 bar", ["0,6 bar", "2,6 bar", "0,21 bar"], 0, "À partir de 1,6 bar, le risque neurologique est significatif ; l’effet Lorrain-Smith, lui, est pulmonaire."),
    Q("Pourquoi un air légèrement pollué au CO au gonflage devient-il plus dangereux à 40 m ?", "La pression partielle de CO y est multipliée par 5 par rapport à la surface", ["Parce que le CO se transforme en CO₂ avec la profondeur et devient toxique", "Parce que le froid libère le CO fixé dans les tissus", "Parce que la narcose masque les signes du CO"], 0, "À 5 bar absolus, la Pp d’un même polluant est 5 fois plus forte."),
    Q("Un plongeur de 55 ans, sans plongée profonde, tousse et crache rosé dès la sortie d’une eau froide après un effort. Que penses-tu ?", "Un œdème pulmonaire d’immersion : oxygène et avis médical", ["Un ADD cutané : on lui fait prendre une douche chaude", "Un simple rhume : repos et boisson chaude", "Une narcose résiduelle : on lui fait boire de l’eau"], 0, "Toux, essoufflement et crachats rosés après immersion et effort : œdème pulmonaire d’immersion."),
    Q("Pour un même écart de 3 m, dans quelle zone le risque de surpression pulmonaire à la remontée bloquée est-il le plus grand ?", "Entre 3 m et la surface", ["Entre 33 m et 30 m", "Entre 23 m et 20 m", "Il est le même partout"], 0, "La variation relative de pression est maximale près de la surface : 1,3 → 1 bar, volume +30 %."),
    Q("Un plongeur perd connaissance 5 minutes après la sortie, après une remontée rapide. Quelle hypothèse est la plus probable ?", "Une embolie gazeuse après surpression pulmonaire", ["Un ADD articulaire : il se plaindra seulement de douleurs plus tard", "Une narcose résiduelle qui se dissipera à l’air libre", "Une déshydratation légère"], 0, "Les signes d’une embolie gazeuse apparaissent en quelques minutes, un ADD est souvent plus retardé."),
    Q("Un plongeur hypotherme cesse de frissonner et devient apathique. Comment l’interpréter ?", "Comme une aggravation : il faut le sortir de l’eau, l’isoler et alerter", ["Comme une récupération : il s’est réchauffé", "Comme une narcose liée à la profondeur", "Comme une fatigue banale : on le laisse se reposer"], 0, "L’arrêt des frissons marque l’épuisement des défenses : signe de gravité."),
    Q("À la remontée, un plongeur a mal à une dent à l’endroit d’une ancienne obturation. De quoi s’agit-il probablement ?", "Un barotraumatisme dentaire : une bulle d’air est piégée sous l’obturation", ["Un ADD cutané localisé à la bouche", "Une narcose de l’azote dissous dans le nerf dentaire", "Une hypothermie locale due au froid"], 0, "L’air piégé se dilate à la remontée ; on ralentit puis on consulte.")
  ]);

  C.addQuestions("n4-modeles", [
    Q("Après 90 minutes à profondeur constante, quelle est la saturation approximative d’un compartiment de période 30 minutes ?", "87,5 %", ["50 %", "75 %", "98 %"], 0, "90 min = 3 périodes : 1 − 0,5³ = 87,5 %."),
    Q("Au bout de combien de périodes considère-t-on un compartiment comme pratiquement saturé ?", "6 périodes (≈ 98 %)", ["1 période (50 %)", "2 périodes (75 %)", "12 périodes pour les tissus lents"], 0, "Après 6 périodes, il reste environ 1,5 % d’écart : on parle de saturation."),
    Q("Un compartiment saturé à 30 m à l’air est ramené brutalement à 10 m. Quel est environ le rapport tension d’azote ÷ pression ambiante ?", "≈ 1,6", ["≈ 0,8", "≈ 3,2", "≈ 4"], 0, "Tension 0,79 × 4 ≈ 3,16 bar ; ÷ 2 bar ≈ 1,6. À comparer au coefficient critique du compartiment."),
    Q("Les tables MN90 découpent le corps en combien de compartiments ?", "12", ["6", "16", "24"], 0, "Le MN90 est un Haldane à 12 compartiments ; les 16 compartiments sont ceux de modèles d’ordinateurs."),
    Q("Que cherchent à faire des paliers profonds dans un modèle à bulles ?", "Limiter la croissance des micro-bulles tôt dans la remontée, avec une efficacité encore discutée", ["Supprimer le palier de sécurité de 3 minutes", "Éliminer toute l’azote en une seule étape", "Réduire la vitesse de remontée entre 10 et 0 m"], 0, "L’idée est de contenir la taille des bulles ; l’efficacité reste débattue."),
    Q("Un plongeur respire du nitrox 32 % mais son ordinateur est resté réglé sur l’air. Quelle est la conséquence ?", "Il est plus prudent sur l’azote mais ne suit pas la Pp O₂ du mélange", ["Il sous-estime l’azote et conduit à des paliers insuffisants", "Il affiche une profondeur fausse de plusieurs mètres", "Il est inutilisable : il refuse de calculer"], 0, "L’ordinateur réglé sur l’air surestime l’azote (sécuritaire), mais n’alerte pas sur la Pp O₂."),
    Q("Comment varient les coefficients de sursaturation critique selon la période des compartiments ?", "Les compartiments rapides tolèrent plus de sursaturation que les lents", ["Tous les compartiments tolèrent la même sursaturation", "Les compartiments lents tolèrent plus de sursaturation que les rapides", "Seul le compartiment de 120 minutes tolère de la sursaturation"], 0, "Les valeurs M diminuent avec la période : les tissus lents sont les plus sensibles à long terme.")
  ]);

  C.addQuestions("n4-materiel", [
    Q("Pourquoi ne vide-t-on pas complètement un bloc après la plongée ?", "Pour éviter que de l’air humide entre et corrode l’intérieur du bloc", ["Pour garder de quoi gonfler le gilet en surface", "Parce que le robinet se bloque si le bloc est vide", "Parce que la pression résiduelle protège le détendeur"], 0, "Une pression résiduelle évite l’entrée d’humidité et de corrosion."),
    Q("Un bloc a dépassé sa date d’inspection ou de requalification. Que fait le guide ?", "Il ne l’utilise pas et prévient le DP", ["Il l’utilise si le contrôle visuel est bon", "Il le fait gonfler à pression réduite", "Il l’utilise pour une plongée peu profonde"], 0, "Un bloc hors date n’est pas utilisé : le DP gère le remplacement."),
    Q("En surface, le 2e étage de ton plongeur fuit en débit continu quand il le pose à l’endroit. Quelle est la bonne réaction ?", "Passer le levier en pré-plongée ou le retourner ouverture vers le bas", ["Serrer le robinet pour réduire la pression de sortie", "Mettre la membrane dans l’eau pour qu’elle se referme", "Débrancher le premier étage et attendre la mise à l’eau"], 0, "Le levier de réglage et l’orientation évitent le débit continu hors de l’eau."),
    Q("Où doit se trouver l’octopus pour être trouvé en une seconde par un plongeur en panne d’air ?", "Dans le « triangle » entre le menton, le milieu de la poitrine et les côtes", ["Derrière l’épaule gauche, fixé au gilet", "Sur la cuisse, dans une poche de la combinaison", "Au niveau du bloc, accroché à la valve"], 0, "Le triangle est la zone où un plongeur cherche d’instinct : l’octopus doit y être visible."),
    Q("Pourquoi un gilet dorsal pose-t-il un problème avec un plongeur inconscient en surface ?", "Il tend à basculer face vers l’eau et doit être retourné", ["Il ne se gonfle pas en position horizontale", "Il garde l’air du bloc dans le dos et se vide trop vite", "Il bloque la tête vers l’arrière et gêne la respiration"], 0, "La poche d’air dorsale rend la position face vers le bas : le guide doit pouvoir le retourner."),
    Q("À 30 m, une combinaison humide de 7 mm flotte moins qu’en surface. Pourquoi ?", "Le néoprène s’écrase et perd en volume, donc en poussée", ["Parce que l’eau est plus dense en profondeur", "Parce que l’air du gilet est plus dense", "Parce que la combinaison absorbe de l’eau en profondeur"], 0, "Les bulles du néoprène sont comprimées : on est plus lourd, à compenser avec le gilet."),
    Q("À quoi sert la pastille de sécurité du robinet d’un bloc ?", "À éclater avant le bloc en cas de surpression et à évacuer l’air", ["À empêcher l’entrée d’eau quand le bloc est vide", "À indiquer la pression résiduelle du bloc", "À protéger l’intérieur du bloc contre la corrosion"], 0, "C’est une sécurité de surpression : elle rompt avant le bloc.")
  ]);

  C.addQuestions("n4-resp", [
    Q("Un guide n’a pas vérifié l’ouverture du robinet d’un plongeur, qui tombe en panne d’air. De quel type de faute s’agit-il ?", "Une négligence : un défaut de vérification", ["Une imprudence : un acte risqué délibéré", "Une faute disciplinaire, sans lien avec la sécurité des plongeurs", "Pas une faute : le plongeur doit vérifier lui-même"], 0, "Négligence : oubli ou absence de vérification ; imprudence : acte risqué."),
    Q("Un plongeur majeur signe une décharge de responsabilité. Le guide est-il dégagé de sa sécurité ?", "Non : la décharge ne dispense pas le guide de son obligation de sécurité", ["Oui : le plongeur assume lui-même les risques", "Oui, mais seulement pour les plongées à moins de 20 m", "Non, mais le DP peut en être responsable à la place du guide"], 0, "Une décharge ne supprime pas l’obligation de prudence et de sécurité."),
    Q("Quelles conditions doivent être réunies pour engager la responsabilité du guide ?", "Une faute, un dommage et un lien de causalité entre les deux", ["Seulement un dommage : le guide est toujours responsable de l’accident", "Une faute et un témoin : le dommage est secondaire", "Un accident et une assurance insuffisante"], 0, "Faute + dommage + lien de causalité : les trois sont nécessaires."),
    Q("Qui répond de quoi entre le DP et le guide ?", "Le DP de l’organisation et des secours, le guide de sa conduite sous l’eau et des paramètres", ["Le DP seul de tout, le guide ne répond que de lui-même", "Le guide seul de tout, le DP ne gère que la fiche de sécurité", "Le plus expérimenté des deux, quel que soit son rôle"], 0, "Chacun répond de ses propres décisions : le partage des rôles ne supprime pas la responsabilité individuelle."),
    Q("Après un incident, un guide corrige la fiche de sécurité pour que les paramètres paraissent conformes. Quelle est la bonne analyse ?", "C’est une très mauvaise idée : modifier un document après coup aggrave la situation", ["C’est utile : il montre ainsi qu’il a respecté le plan", "C’est neutre : la fiche n’a pas de valeur juridique", "C’est acceptable s’il en informe le DP à l’oral"], 0, "Falsifier une fiche est une faute grave : on note les faits tels qu’ils sont."),
    Q("Un plongeur est mineur. Que doit vérifier le guide en plus des documents classiques ?", "L’autorisation de l’autorité parentale", ["Un second certificat médical pour toute plongée", "Que la plongée se fasse obligatoirement dans l’espace de 0 à 6 m", "Que le plongeur soit accompagné par un autre mineur"], 0, "Le mineur plonge avec l’autorisation parentale ; les limites d’espace restent à valider."),
    Q("La qualification et le secourisme du guide (RIFAP, etc.) sont périmés. Quelle est l’analyse ?", "Un point faible grave : il doit être à jour pour encadrer, même sans accident", ["Aucun risque tant qu’aucun accident ne se produit", "Le DP porte seul la responsabilité de ce retard", "Seul le certificat médical compte, les autres documents sont facultatifs"], 0, "La formation à jour fait partie des obligations du guide.")
  ]);

  C.addQuestions("n4-milieu", [
    Q("Marnage de 9 m. De combien la mer a-t-elle monté après 4 heures ?", "6,75 m", ["4,5 m", "6 m", "3,75 m"], 1, "(1 + 2 + 3 + 3) ÷ 12 × 9 = 9 ÷ 12 × 9 = 6,75 m."),
    Q("Pourquoi l’étale de courant ne coïncide-t-elle pas toujours avec la pleine ou la basse mer ?", "Dans les passes et détroits, le courant garde son sens un moment après l’étale de hauteur", ["Parce que le coefficient de marée change l’heure de la pleine mer", "Parce que la lune retarde l’étale d’une heure partout", "Parce que le vent supprime totalement l’étale de courant"], 0, "L’inertie de l’eau décale l’étale de courant : atlas de courants et DP."),
    Q("Quelle plage de vitesse du vent correspond à la force 6 de l’échelle de Beaufort ?", "22 à 27 nœuds", ["11 à 16 nœuds", "17 à 21 nœuds", "28 à 33 nœuds"], 2, "Force 6 : vent frais, 22 à 27 nœuds ; force 5 : 17 à 21 nœuds."),
    Q("Pourquoi un vent contre courant gêne-t-il la remontée de la palanquée ?", "Il cambre les vagues et crée un clapot court et raide, plus dur en surface", ["Il refroidit l’eau et provoque une thermocline", "Il arrête le courant pendant quelques minutes", "Il fait dériver le bateau plus vite que les plongeurs"], 0, "Le vent contre courant lève une mer courte et creuse : mise à l’eau et récupération sont plus difficiles."),
    Q("En été, sur un site exposé, à quel moment est-il le plus prudent de plonger ?", "Tôt dans la journée, avant la brise thermique de l’après-midi", ["En fin d’après-midi, quand la mer est la plus calme", "À midi, quand le soleil est le plus fort", "À n’importe quelle heure, le vent n’a pas d’influence"], 0, "La brise de mer se lève souvent dans l’après-midi : on plonge le matin."),
    Q("À 18 m, la température chute de plusieurs degrés. Que fais-tu ?", "Tu anticipes le froid : consommation et fatigue en hausse, plongée adaptée et palanquée surveillée", ["Tu ignores le changement : la thermocline n’a pas d’effet sur le plongeur", "Tu fais remonter tous les plongeurs pour qu’ils retrouvent une eau plus chaude", "Tu augmentes la durée de la plongée, car le froid conserve l’air"], 0, "Le froid augmente la consommation et favorise la fatigue : le guide adapte le plan."),
    Q("La palanquée dérive en surface dans un courant fort loin du bateau. Quelle est la meilleure conduite ?", "Rester groupés, gonfler le parachute et se signaler : le bateau vient les chercher", ["Nager contre le courant, groupés, jusqu’au bateau", "Se séparer pour chercher chacun une zone abritée", "Descendre dans l’eau pour trouver un courant moins fort"], 0, "On ne lutte pas contre un courant fort : parachute, groupe, signal.")
  ]);
})();
