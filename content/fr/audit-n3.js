/* Abysse Academy · audit cours et quiz n3 : compléments de cours (C.enrich), schémas (C.addDiagrams), questions ajoutées EN FIN de quiz. */
(function () {
  "use strict";
  const C = AA.content;
  const F = C.dgb;

  /* Schéma maison : le cap retour est le cap aller ± 180°. */
  const capSvg = () => {
    const cx = 260, cy = 110, r = 80, P = (a, k) => [cx + r * k * Math.sin(a * Math.PI / 180), cy - r * k * Math.cos(a * Math.PI / 180)];
    const [ax, ay] = P(70, 1), [bx, by] = P(250, 1);
    return `<figure class="diagram"><svg viewBox="0 0 520 220" role="img" aria-label="Cap aller 70 degrés, cap retour 250 degrés"><circle cx="${cx}" cy="${cy}" r="${r}" class="d-soft s-line" stroke-width="2"/>
      <text x="${cx}" y="${cy - r - 8}" class="d-strong" text-anchor="middle">N 0°</text><text x="${cx + r + 10}" y="${cy + 5}" class="d-text">E 90°</text><text x="${cx}" y="${cy + r + 20}" class="d-text" text-anchor="middle">S 180°</text><text x="${cx - r - 10}" y="${cy + 5}" class="d-text" text-anchor="end">O 270°</text>
      <line x1="${cx}" y1="${cy}" x2="${ax}" y2="${ay}" class="s-acc" stroke-width="4" stroke-linecap="round"/><circle cx="${ax}" cy="${ay}" r="6" class="d-acc"/><text x="${ax + 12}" y="${ay - 6}" class="t-acc">aller 70°</text>
      <line x1="${cx}" y1="${cy}" x2="${bx}" y2="${by}" class="s-pri" stroke-width="4" stroke-linecap="round" stroke-dasharray="8 6"/><circle cx="${bx}" cy="${by}" r="6" class="d-pri"/><text x="${bx - 12}" y="${by + 18}" class="t-pri" text-anchor="end">retour 250°</text></svg>
      <figcaption>Le cap retour est à l’opposé du cap aller : on ajoute 180° (ou on les retire si le total dépasse 360°). 70° + 180° = 250°.</figcaption></figure>`;
  };

  C.addDiagrams({
    "a3-co2": () => F.cycle(["Effort ou stress", "Respiration courte", "CO₂ qui s’accumule", "Envie de respirer"], "Le cercle vicieux du CO₂", "Le CO₂ s’accumule quand on respire court et vite : l’envie de respirer augmente, on respire encore plus vite. On casse le cercle en s’arrêtant, en se stabilisant et en expirant longuement."),
    "a3-deco": () => F.profile({ depth: 50, palier: 3, down: "descente contrôlée", bottom: "temps au fond limité", up: "vitesse de remontée lente", stop: "palier en fin de remontée" }, "Une plongée profonde à paliers : tout se joue sur la durée au fond, la remontée lente et le respect du palier. Valeurs exactes : table ou ordinateur."),
    "a3-perte": () => F.flow([["Stop", "Je m’arrête, je ne pars pas à leur recherche en nageant vite."], ["Je regarde autour", "360°, y compris vers le haut et vers le bas, environ une minute."], ["Je remonte lentement", "Vitesse normale, en surveillant l’air et la profondeur ; palier si nécessaire."], ["En surface", "Gilet gonflé, je signale ma position et j’attends le regroupement."]], "Perte de palanquée : une minute de recherche, puis on remonte seul, calmement, sans paniquer."),
    "a3-add": () => F.flow([["Reconnaître", "Fatigue anormale, douleur, fourmillements, vertiges, troubles de la parole."], ["Allonger, au calme", "Victime à l’abri, couverte, surveillée en continu."], ["Oxygène à haut débit", "Masque avec réservoir, dès que possible."], ["Alerter", "Moyens de secours et médecin : les secours organisent le transfert vers un caisson."], ["Noter", "Profil de plongée, heure des signes, oxygène donné, ordinateur ou table."]], "Conduite à tenir devant une suspicion d’accident de décompression : on n’attend pas de voir si ça passe."),
    "a3-immersion": () => F.flow([["Immersion", "La pression de l’eau repousse le sang des jambes vers le thorax."], ["Le cœur se remplit plus", "Le corps croit avoir trop de volume sanguin."], ["Les reins éliminent", "L’envie d’uriner arrive vite, parfois dès la première demi-heure."], ["Le corps se déshydrate", "Moins de volume sanguin, sang plus épais : froid et ADD favorisés."]], "L’immersion modifie la circulation : bien s’hydrater avant et après la plongée, sans alcool."),
    "a3-succ": () => F.flow([["Fin de la 1ʳᵉ plongée", "Noter profondeur maximale, durée et palier réalisé."], ["Lettre de groupe", "On la lit dans la table avec la profondeur et la durée réelles."], ["Intervalle en surface", "On le mesure de la sortie de l’eau à la nouvelle immersion."], ["Azote résiduel", "L’intervalle donne la majoration de la 2ᵉ plongée."], ["2ᵉ plongée", "On lit les paramètres avec profondeur et durée majorée."]], "Plongée successive à la table : on suit toujours le même fil, et on vérifie chaque lecture par un second plongeur."),
    "a3-cap": capSvg,
    "a3-nuit": () => F.flow([["Même site de jour", "Je repère mouillage, relief et sortie avant de plonger de nuit."], ["Matériel", "Lampe principale, lampe de secours, repère lumineux sur le bloc."], ["Briefing", "Signes à la lampe, parcours, profondeur, consigne en cas de séparation."], ["Plongée", "Lampe toujours tournée vers le bas ou le sol, jamais dans les yeux."], ["Retour", "Mouillage et lumière de la surface bien visibles."]], "Plongée de nuit : on joue la prudence, on reste près du mouillage."),
    "a3-bloc": () => F.flow([["Contrôles", "Date de requalification, TIV, état extérieur, filetage."], ["Raccord", "Raccord propre, pas de joint abîmé, robinet purgé avant branchement."], ["Montée en pression lente", "Bloc dans l’eau ou ventilé, pour limiter l’échauffement."], ["Refroidissement", "On laisse le bloc revenir à température."], ["Contrôle final", "La pression lue à froid peut être plus basse ; on complète si besoin."]], "Gonflage d’un bloc : un geste lent et des contrôles avant et après."),
    "a3-baro": () => F.flow([["Je me sens bloqué·e", "Oreille, sinus, masque ou dent : douleur qui augmente."], ["Je m’arrête", "Je ne continue pas la descente en forçant."], ["Je remonte un peu", "Quelques mètres, jusqu’à ce que la pression diminue."], ["Je réessaie doucement", "Manœuvre douce, nez pincé, sans souffler fort."], ["J’abandonne si ça ne passe pas", "Fin de plongée : mieux vaut sortir sain que forcer."]], "Barotraumatisme à la descente : on ne force jamais.")
  });

  /* ---------- GAZ ---------- */
  C.enrich("n3-gaz", {
    essentiel: `
<h3>Repères à connaître par cœur : l’air, de 30 à 60 m</h3>
<div class="tbl"><table><tr><th>Profondeur</th><th>P absolue</th><th>Pp O₂ (21 %)</th><th>Pp N₂ (79 %)</th></tr>
<tr><td>30 m</td><td>4 bar</td><td>0,84 bar</td><td>3,16 bar</td></tr>
<tr><td>40 m</td><td>5 bar</td><td>1,05 bar</td><td>3,95 bar</td></tr>
<tr><td>50 m</td><td>6 bar</td><td>1,26 bar</td><td>4,74 bar</td></tr>
<tr><td>60 m</td><td>7 bar</td><td>1,47 bar</td><td>5,53 bar</td></tr></table></div>
<p>Remarque : à 60 m, la Pp O₂ approche 1,5 bar. C’est <b>la marge qui reste</b> avant le seuil de toxicité, et c’est pour cela qu’on s’arrête à 60 m à l’air.</p>
<h3>Le cercle vicieux du CO₂</h3>
<figure data-diagram="a3-co2"></figure>
<p>Autre piège : le <b>skip-breathing</b>, c’est-à-dire retenir sa respiration par à-coups « pour économiser l’air ». On économise peu et on laisse monter le CO₂ : maux de tête après la plongée, fatigue, narcose aggravée.</p>`,
    approfondir: `
<h3>Et avec un mélange enrichi ? La formule de la MOD</h3>
<p>Avec un nitrox, la profondeur maximale (<b>MOD</b>) pour une Pp O₂ limite se calcule à l’envers : <b>MOD = (Pp O₂ limite ÷ fraction d’O₂ − 1) × 10</b>.</p>
<div class="callout ex"><span class="eyebrow">Exemple</span>Mélange 32 % avec une limite de 1,4 bar : 1,4 ÷ 0,32 = 4,375 bar absolu ; − 1 = 3,375 ; × 10 ≈ 33,7 m. On <b>arrondit toujours vers le bas</b> : MOD ≈ 33 m.</div>
<p>Plonger au nitrox demande une formation spécifique : ce passage sert à comprendre le principe. Le seuil exact retenu est à faire valider par ton moniteur.</p>`,
    memo: [["Air à 60 m", "P abs 7 bar, Pp O₂ ≈ 1,47 bar : presque à la limite, aucune marge."], ["Skip-breathing", "Retenir la respiration pour économiser : inefficace, CO₂ qui monte."], ["MOD", "(Pp limite ÷ fraction O₂ − 1) × 10, arrondi vers le bas."]],
    moniteur: ["Demande de remplir à l’ardoise le tableau Pp O₂ / Pp N₂ à 30, 40, 50 et 60 m, puis de retrouver la profondeur où la Pp O₂ de l’air atteint 1,4 bar.", "Fais repérer en exercice le skip-breathing chez un élève fatigué et propose une alternative (respiration ample, régulière)."]
  });
  C.addQuestions("n3-gaz", [
    { q: "Un mélange à 32 % d’O₂ est respiré à 35 m. Quelle est la Pp O₂ ?", c: ["1,15 bar","1,6 bar","1,44 bar","0,95 bar"], a: 2, e: "P abs = 4,5 bar ; 4,5 × 0,32 = 1,44 bar." },
    { q: "À quelle profondeur environ la Pp N₂ de l’air atteint-elle 4 bar ?", c: ["40 m","30 m","50 m","Le calcul ne dépend pas du gaz"], a: 0, e: "4 ÷ 0,79 ≈ 5,06 bar absolu ; − 1 = 4,06 bar d’eau, soit environ 40 m." },
    { q: "Pour « économiser l’air », un plongeur retient sa respiration par à-coups. Conséquence la plus probable ?", c: ["Une meilleure flottabilité, sans aucun inconvénient","Une baisse de la Pp N₂ dans le sang du plongeur","Un équilibrage des oreilles bien plus facile","CO₂ qui s’accumule : maux de tête, fatigue, narcose"], a: 3, e: "Retenir sa respiration (skip-breathing) fait monter le CO₂ et économise très peu d’air." },
    { q: "Laquelle de ces affirmations sur la narcose est incorrecte ?", c: ["Elle s’aggrave avec le froid et l’anxiété","Un plongeur expérimenté en est complètement protégé","Elle disparaît en remontant de quelques mètres","Elle peut se manifester dès 30 m chez certains"], a: 1, e: "L’expérience aide à mieux la gérer, jamais à l’éviter totalement." },
    { q: "Mélange à 36 % d’O₂ et Pp O₂ limite de 1,4 bar. Quelle MOD en arrondissant vers le bas ?", c: ["39 m","35 m","24 m","28 m"], a: 3, e: "1,4 ÷ 0,36 ≈ 3,89 bar absolu ; − 1 ≈ 2,89 ; × 10 ≈ 28,9 m, arrondi à 28 m." },
    { q: "Après une exposition prolongée à une Pp O₂ modérée, un plongeur tousse et ressent une gêne thoracique. Quel effet est évoqué ?", c: ["Effet Paul Bert (toxicité neurologique)","Loi de Henry sur la dissolution des gaz","Effet Lorrain Smith (toxicité pulmonaire)","Narcose à l’azote des plongées profondes"], a: 2, e: "Lorrain Smith : toxicité pulmonaire, lente. Paul Bert est neurologique et rapide." },
    { q: "Pourquoi une crise de toxicité neurologique de l’oxygène est-elle particulièrement grave sous l’eau ?", c: ["Convulsions : le détendeur est perdu, risque de noyade","Elle fait baisser la température du corps du plongeur","Elle augmente la Pp N₂ dans les tissus du plongeur","Elle empêche seulement de lire l’ordinateur de plongée"], a: 0, e: "Convulsions : le détendeur est recraché, la victime se noie ou remonte sans contrôle." }
  ]);

  /* ---------- DÉCOMPRESSION ---------- */
  C.enrich("n3-deco", {
    essentiel: `
<h3>Organiser sa journée de plongée</h3>
<figure data-diagram="a3-deco"></figure>
<ul><li><b>La plus profonde en premier</b> : la 2ᵉ plongée de la journée se fait moins profonde, avec un fond plus court.</li>
<li><b>Évite le yo-yo</b> : remonter puis redescendre plusieurs fois laisse des micro-bulles que la pression ne dissout plus bien.</li>
<li><b>Ton ordinateur est personnel</b> : il calcule ta charge d’azote. Ne le prête pas et ne le laisse pas à un autre avant la fin de la journée.</li>
<li><b>Panne ou remise à zéro</b> de l’ordinateur : ton azote résiduel est inconnu. Tu n’enchaînes pas ; tu attends le délai prévu et tu demandes l’avis d’un moniteur.</li></ul>
<div class="callout ex"><span class="eyebrow">Calcul d’air pour les paliers</span>Deux plongeurs sur le même bloc de 15 L, 10 min à 3 m (1,3 bar absolu), conso 20 L/min à la surface : 20 × 1,3 × 2 × 10 = 520 L, soit 520 ÷ 15 ≈ <b>35 bar</b>. Il faut donc que ces bar restent dans le bloc <b>en plus</b> de la réserve et de la remontée.</div>`,
    approfondir: `
<h3>Quand augmenter la prudence</h3>
<p>Fatigue, froid, effort au fond, déshydratation, surpoids, plongée répétée : ce sont des facteurs d’ADD. Si l’ordinateur propose un niveau de prudence, on le choisit le plus élevé dans ces cas. Un palier de principe (quelques minutes entre 3 et 5 m) coûte très peu et réduit les bulles silencieuses.</p>
<p>Durées et valeurs de remise à zéro de l’ordinateur : à faire valider par ton moniteur.</p>`,
    memo: [["Yo-yo", "À éviter : remonter-redescendre multiplie les bulles."], ["Ordinateur", "Personnel. Remis à zéro ou en panne : azote résiduel inconnu."], ["Air des paliers", "Litres = conso × P abs × nombre de plongeurs × minutes."]],
    moniteur: ["Fais calculer l’air nécessaire à une remontée avec palier pour deux plongeurs sur un seul bloc.", "Mets les plongeurs face à une panne d’ordinateur simulée : que décident-ils pour la suite de la journée ?"]
  });
  C.addQuestions("n3-deco", [
    { q: "Un tissu saturé en azote à 30 m (période 10 min) revient en surface. Après 20 min, quelle part de sa charge garde-t-il environ ?", c: ["La moitié", "Un quart", "Un dixième", "Les trois quarts"], a: 1, e: "20 min = 2 périodes : 50 % puis 25 % de la charge de départ restent." },
    { q: "Remonter puis redescendre plusieurs fois pendant la plongée (yo-yo) est dangereux car…", c: ["des bulles silencieuses se forment et sont mal éliminées","l’azote ne se dissout plus du tout dans les tissus","cela augmente la Pp O₂ au fond de manière dangereuse","le lest change à chaque variation de profondeur"], a: 0, e: "Les variations répétées de pression entretiennent des micro-bulles, bien plus gênantes qu’une plongée régulière." },
    { q: "Plongée à 32 m sans palier obligatoire. Que penser d’un palier de principe de quelques minutes vers 3-5 m ?", c: ["C’est dangereux car on repart au fond","C’est inutile car l’ordinateur le déconseille","Il remplace le palier obligatoire des plongées profondes","C’est une marge de sécurité utile pour un faible coût"], a: 3, e: "Il ne remplace jamais un palier obligatoire, mais limite les bulles." },
    { q: "Ton ordinateur s’est éteint et a redémarré à zéro après ta première plongée du matin (40 m). Que fais-tu pour l’après-midi ?", c: ["Tu plonges avec ses indications, comme si de rien n’était","Tu augmentes la profondeur de 5 m pour compenser le calcul","Tu ne te crois pas « vierge » et demandes l’avis d’un moniteur","Tu empruntes l’ordinateur d’un ami pour la 2ᵉ plongée"], a: 2, e: "Une remise à zéro efface l’azote résiduel du calcul, pas de ton corps." },
    { q: "10 min de palier à 3 m (1,3 bar abs.) à deux sur le même bloc de 15 L, conso 20 L/min en surface. Air consommé environ ?", c: ["10 bar", "35 bar", "70 bar", "100 bar"], a: 1, e: "20 × 1,3 × 2 × 10 = 520 L ; 520 ÷ 15 ≈ 35 bar." },
    { q: "Deux plongées dans la journée : l’une à 40 m, l’autre à 25 m. Quel ordre est le plus prudent ?", c: ["La moins profonde en premier","L’ordre n’a aucune importance","La plus profonde en premier","On fait la plus profonde en dernier pour se réchauffer"], a: 2, e: "On charge moins d’azote avec une plongée profonde sur un corps encore vierge." },
    { q: "Pourquoi ne faut-il pas prêter son ordinateur de plongée à un autre plongeur entre deux plongées ?", c: ["Il calcule la charge d’azote de son porteur, pas la tienne","Il s’abîme plus vite quand plusieurs personnes l’utilisent","Le profil d’un autre est trop lourd à charger dans sa mémoire","On risque de perdre la pile ou la sangle pendant le prêt"], a: 0, e: "Il suit un seul corps. Le prêter rend ses indications fausses pour les deux." }
  ]);

  /* ---------- AUTONOMIE ---------- */
  C.enrich("n3-autonomie", {
    essentiel: `
<h3>Un plan d’air chiffré, de A à Z</h3>
<div class="callout ex"><span class="eyebrow">Exemple</span>Bloc 15 L à 200 bar, plongée à 40 m, conso 20 L/min, réserve 50 bar.<br>1) Air utilisable : 200 − 50 = 150 bar.<br>2) Conso au fond : 20 × 5 = 100 L/min, soit 100 ÷ 15 ≈ 6,7 bar/min.<br>3) Temps au fond avec remontée déjà réservée ailleurs : 150 ÷ 6,7 ≈ 22 min.<br>4) Il reste à retirer l’air de la descente et de la remontée : le temps au fond <b>réel</b> est plus court.</div>
<div class="callout"><span class="eyebrow">Piège</span>Le plan « 40 min à 40 m avec un bloc de 12 L » ne tient pas : il faudrait plus de 300 bar. Quand le plan ne tient pas, on réduit le temps ou la profondeur, jamais la réserve.</div>
<h3>La panne d’air du binôme, chiffrée</h3>
<p>Pour remonter de 40 m à deux sur un seul bloc : profondeur moyenne 20 m (3 bar), 4 min, conso 20 L/min : 20 × 3 × 2 × 4 = 480 L, soit 40 bar pour un bloc de 12 L. Ce volume s’ajoute au palier éventuel. C’est pour cela que la réserve n’est jamais « de luxe ».</p>
<figure data-diagram="a3-perte"></figure>`,
    approfondir: `
<h3>Autonomie à trois : un équipage, pas trois solistes</h3>
<ul><li>Les trois sont à portée de vue ; le plongeur qui consomme le plus fixe le demi-tour.</li>
<li>Un seul incident, c’est toute la palanquée qui remonte ensemble, sans exception.</li>
<li>Au retour, on <b>informe le DP</b> : profondeur réelle, durée, air restant, incident éventuel.</li>
<li>Bloc de départ plus bas que prévu (160 bar au lieu de 200) : <b>on recalcule</b> demi-tour et temps, ou on change de bloc.</li>
<li>Eau froide, effort ou stress : la conso peut grimper nettement. On garde de la marge.</li></ul>`,
    memo: [["Plan d’air", "Utilisable = départ − réserve. Temps = utilisable ÷ bar/min au fond."], ["Panne d’air", "Remontée à deux sur un bloc : conso × 2 × P moyenne × durée."], ["Retour", "Je préviens le DP, avec les vrais paramètres."]],
    moniteur: ["Donne aux élèves un plan « impossible » (bloc trop petit) et demande-leur de trouver l’erreur avant la mise à l’eau.", "Simule un bloc non plein (160 bar) : que changent-ils au plan ?"]
  });
  C.addQuestions("n3-autonomie", [
    { q: "Règle des tiers appliquée à un bloc de départ à 210 bar. À quelle pression au plus tard le demi-tour ?", c: ["70 bar","105 bar","150 bar","140 bar"], a: 3, e: "Un tiers utilisé à l’aller : 210 ÷ 3 = 70 bar, donc demi-tour à 210 − 70 = 140 bar." },
    { q: "Dans ta palanquée de trois autonomes, un plongeur ne parvient plus à équilibrer ses oreilles à 12 m et veut abandonner. Que fait-on ?", c: ["Les deux autres continuent sans lui", "Toute la palanquée remonte ensemble avec lui", "Il remonte seul, les autres poursuivent à 40 m", "On attend qu’il se débloque à 12 m, sans bouger du tout"], a: 1, e: "Un incident concerne toute la palanquée : on remonte ensemble, personne ne reste seul." },
    { q: "Plongée à deux sur un seul bloc de 12 L pour remonter de 40 m en 4 min, conso 20 L/min en surface, pression moyenne 3 bar. Air nécessaire environ ?", c: ["20 bar","80 bar","120 bar","40 bar"], a: 3, e: "20 × 3 × 2 × 4 = 480 L ; 480 ÷ 12 = 40 bar." },
    { q: "Plan annoncé : 40 min à 40 m, bloc 12 L à 200 bar, réserve 50 bar, conso 20 L/min. Ce plan est…", c: ["réalisable avec de la marge","réalisable en remontant à 100 bar","irréalisable : environ 18 min d’air utilisable au fond","irréalisable : quelques minutes seulement, en prenant une plus grosse marge de sécurité par rapport à ce qui est prévu"], a: 2, e: "À 40 m : 20 × 5 = 100 L/min, soit 8,3 bar/min. 150 bar utilisables ÷ 8,3 ≈ 18 min." },
    { q: "Au retour d’une plongée autonome, que dois-tu communiquer au DP ?", c: ["Ton retour et les paramètres réels de ta palanquée","Rien : la plongée est terminée et sans suite","La profondeur prévue sur le plan initial de plongée","Ta pression de fin de plongée, sans autre précision"], a: 0, e: "Le DP doit savoir que tu es revenu, avec profondeur, durée et incident éventuel." },
    { q: "Ton bloc n’est qu’à 160 bar au départ, alors que le plan supposait 200 bar. Que fais-tu ?", c: ["Tu gardes les pressions de demi-tour du plan prévu","Tu recalcules demi-tour et temps, ou prends un autre bloc","Tu retires la réserve de 50 bar pour compenser l’écart","Tu descends plus vite pour gagner du temps au fond"], a: 1, e: "Les repères de pression dépendent de la pression de départ." },
    { q: "En eau froide, avec un effort soutenu, ta consommation réelle risque d’être…", c: ["plus élevée que calculée au calme : marge nécessaire","plus faible, car on bouge moins sous l’eau","inchangée, quelles que soient les conditions","indépendante de la profondeur et de la durée du fond"], a: 0, e: "Froid, effort et stress augmentent la consommation." }
  ]);

  /* ---------- ACCIDENTS ---------- */
  C.enrich("n3-accidents", {
    essentiel: `
<h3>Reconnaître l’accident : quel signe, quelle hypothèse ?</h3>
<div class="tbl"><table><tr><th>Signes</th><th>Hypothèse</th><th>Réflexe</th></tr>
<tr><td>Douleur d’articulation, fourmillements, fatigue anormale après une plongée</td><td>ADD</td><td>Oxygène, alerte</td></tr>
<tr><td>Jambes lourdes, troubles urinaires</td><td>ADD médullaire (moelle)</td><td>Oxygène, alerte immédiate</td></tr>
<tr><td>Douleur thoracique d’un côté, gêne respiratoire</td><td>Pneumothorax (surpression)</td><td>Oxygène, position, alerte</td></tr>
<tr><td>Crépitations sous la peau du cou</td><td>Emphysème sous-cutané</td><td>Oxygène, alerte</td></tr>
<tr><td>Toux, essoufflement, crachats mousseux roses en eau froide</td><td>Œdème pulmonaire d’immersion</td><td>Sortir de l’eau, oxygène, alerte</td></tr>
<tr><td>Maux de tête, nausées, confusion après un bloc suspect</td><td>Intoxication au CO</td><td>Air pur, oxygène, alerte</td></tr></table></div>
<figure data-diagram="a3-add"></figure>`,
    approfondir: `
<h3>Ce qu’il ne faut surtout pas faire</h3>
<ul><li><b>Se recomprimer dans l’eau</b> pour « faire passer » les symptômes : dangereux et interdit.</li>
<li><b>Attendre</b> « pour voir » : le plus souvent, un ADD apparaît peu après la sortie, parfois quelques heures plus tard.</li>
<li><b>Reprendre la plongée</b> après un accident sans l’avis d’un médecin compétent.</li></ul>
<p>L’oxygène pur à haut débit remplace l’azote dissous par de l’O₂ dans le sang, réduit la taille des bulles et aide à les éliminer. Pour le CO, il chasse le monoxyde fixé sur l’hémoglobine.</p>
<p>Délais de reprise et protocoles : à faire valider par ton moniteur et le médecin.</p>`,
    memo: [["ADD médullaire", "Jambes lourdes, troubles urinaires : urgence."], ["Pneumothorax", "Douleur d’un côté et gêne respiratoire après remontée rapide."], ["Interdit", "Recompression dans l’eau."]],
    moniteur: ["Donne trois cas cliniques (jambes, thorax, essoufflement en eau froide) et fais associer hypothèse et réflexe.", "Rappelle les infos à noter pour le médecin : profil, horaires, oxygène donné."]
  });
  C.addQuestions("n3-accidents", [
    { q: "Quand un ADD apparaît-il le plus souvent ?", c: ["Exclusivement un jour entier après la plongée","Pendant la plongée, au fond, avant le début de la remontée","Plus du tout après une plongée sans palier obligatoire","Peu après la sortie, parfois quelques heures plus tard"], a: 3, e: "Le plus souvent rapidement, mais on surveille plusieurs heures et on n’exclut rien." },
    { q: "Pourquoi donner de l’oxygène pur à un plongeur suspect d’ADD ?", c: ["Pour le réchauffer pendant l’attente des secours","Pour calmer la douleur avant l’arrivée des secours","Pour faire baisser l’azote dissous et réduire les bulles","Pour tester sa capacité respiratoire avant le transfert"], a: 2, e: "L’O₂ à haut débit accélère l’élimination de l’azote." },
    { q: "Un plongeur a des fourmillements. Son binôme propose de se remettre à l’eau pour « se recomprimer ». Que fais-tu ?", c: ["Tu acceptes si la mer est calme", "Tu refuses : dangereux, on donne O₂ et on alerte", "Tu acceptes si vous plongez moins profond", "Tu remets une plongée de 5 min seulement, avec un palier long"], a: 1, e: "La recompression dans l’eau est dangereuse et à proscrire." },
    { q: "Après une plongée, un plongeur ne sent plus ses jambes et ne parvient plus à uriner. Quelle forme évoque-t-on ?", c: ["Narcose tardive","Hypothermie légère","ADD médullaire","Barotraumatisme de l’oreille"], a: 2, e: "Troubles moteurs et sphinctériens : atteinte de la moelle, urgence maximale." },
    { q: "Maux de tête, nausées et confusion après avoir respiré dans un bloc suspect. Pourquoi l’oxygène est-il utile ?", c: ["Il chasse le CO fixé sur l’hémoglobine","Il réchauffe le sang de la victime intoxiquée","Il fait baisser la Pp N₂ dans les tissus","Il remplace l’eau perdue par le plongeur"], a: 0, e: "Le CO se fixe sur l’hémoglobine : l’O₂ à haut débit aide à l’éliminer." },
    { q: "À 12 m, en eau froide, après un effort : toux, essoufflement et crachats mousseux roses. Hypothèse ?", c: ["ADD cutané","Narcose","Barotraumatisme de l’oreille interne","Œdème pulmonaire d’immersion"], a: 3, e: "Signe typique en eau froide et effort : on sort de l’eau et on alerte." },
    { q: "Un plongeur a avalé de l’eau au moment de la sortie, tousse, puis affirme que tout va bien. Que fais-tu ?", c: ["Tu le laisses se reposer, c’est fini", "Tu le fais surveiller et examiner par un médecin : une aggravation tardive est possible", "Tu lui fais refaire une plongée pour tester sa récupération", "Tu lui donnes une boisson chaude et tu le laisses rentrer seul"], a: 1, e: "Une inhalation d’eau peut s’aggraver plusieurs heures plus tard : surveillance et avis médical." }
  ]);

  /* ---------- MATÉRIEL ---------- */
  C.enrich("n3-materiel", {
    essentiel: `
<h3>Pannes courantes et bons réflexes</h3>
<div class="tbl"><table><tr><th>Problème</th><th>Réflexe</th></tr>
<tr><td>Inflateur de gilet bloqué en gonflage</td><td>Débrancher le flexible, vider par la purge, remonter en contrôlant avec les palmes</td></tr>
<tr><td>Fil du parachute enroulé autour du bras</td><td>Lâcher le dévidoir ; couper au besoin, sans tirer</td></tr>
<tr><td>Combinaison étanche qui plaque à la descente</td><td>Injecter un peu d’air dans la combinaison</td></tr>
<tr><td>Besoin de remonter vite en urgence</td><td>Jamais en larguant le lest au fond : remontée incontrôlée</td></tr></table></div>
<h3>Régler son lestage</h3>
<p>Le lestage se règle en <b>fin de plongée</b> : gilet vide, bloc presque vide (environ 50 bar), tu dois pouvoir tenir un palier à 3 m sans effort. Au départ avec un bloc plein, tu seras plus lourd de quelques kilos : le gilet compense.</p>`,
    approfondir: `
<h3>Entretien de base d’un détendeur</h3>
<ul><li>Bouchon de protection du 1ᵉʳ étage <b>bien en place</b> avant de rincer : l’eau ne doit pas entrer dans le filtre.</li>
<li>Rincer à l’eau douce, sécher, ne jamais appuyer sur la purge du 2ᵉ étage pendant le trempage.</li>
<li>Révision par un professionnel selon la périodicité prévue par le fabricant.</li>
<li>L’octopus se place toujours au même endroit, bien visible, connu de toute la palanquée au briefing.</li></ul>`,
    memo: [["Inflateur bloqué", "On débranche le flexible, on vide, on contrôle la remontée."], ["Lestage", "Réglé en fin de plongée, bloc à ~50 bar, stabilisé à 3 m."], ["Bouchon", "1ᵉʳ étage protégé avant de rincer."]],
    moniteur: ["Simule un gilet en gonflage continu, hors de l’eau puis à faible profondeur.", "Vérifie que chaque élève connaît l’emplacement du détendeur de secours de son binôme."]
  });
  C.addQuestions("n3-materiel", [
    { q: "Le fil de ton dévidoir s’enroule autour de ton bras pendant un lancer de parachute. Que fais-tu en premier ?", c: ["Tu tires fort pour le dégager","Tu remontes en larguant ton lest","Tu fixes le fil sur ton bloc pour le tendre davantage","Tu lâches le dévidoir ou tu coupes le fil au besoin, calmement"], a: 3, e: "Ne jamais se laisser entraîner par un fil : lâcher ou couper." },
    { q: "Ton inflateur se bloque en gonflage continu à 30 m. Quel réflexe ?", c: ["Larguer le lest immédiatement pour remonter vite","Souffler dans le gilet pour le stabiliser en profondeur","Débrancher le flexible, vider, contrôler la remontée","Attendre calmement qu’il se vide de lui-même seul"], a: 2, e: "On coupe l’arrivée d’air au gilet, puis on gère la remontée." },
    { q: "Avec une combinaison étanche, tu sens à la descente qu’elle te plaque. Tu dois…", c: ["injecter un peu d’air dans la combinaison","serrer plus fort ta ceinture de lest et le gilet","remonter immédiatement vers la surface sans attendre","ouvrir la valve de purge pour évacuer l’air"], a: 0, e: "Le placage (squeeze) se corrige en ajoutant un peu d’air." },
    { q: "À 45 m, un plongeur largue sa ceinture de lest pour remonter plus vite. Quel est le risque principal ?", c: ["Aucun, c’est un geste d’urgence tout à fait normal","Une remontée incontrôlée : surpression ou ADD","Une perte de flottabilité négative sans conséquence","Un simple coup de froid pendant la remontée"], a: 1, e: "Le lest ne se largue pas en profondeur pour se simplifier la vie." },
    { q: "Pourquoi le bouchon du 1ᵉʳ étage doit-il être en place avant de rincer ?", c: ["Pour éviter que l’eau n’entre dans le filtre","Pour ne pas abîmer le flexible du détendeur","Pour purger l’air restant dans le bloc de plongée","Pour modifier la pression intermédiaire du détendeur"], a: 0, e: "L’eau entrerait dans le filtre et dans le détendeur, avec corrosion ou givrage." },
    { q: "Comment régler son lestage correctement ?", c: ["Avec un bloc plein et un gilet gonflé en surface","Avec un bloc vide et sans gilet, seulement en piscine","D’après le poids du plongeur, sans essai dans l’eau","En fin de plongée, bloc à ~50 bar, stable à 3 m"], a: 3, e: "Le bloc s’allège : on règle pour la fin de plongée, quand on est le plus léger." },
    { q: "Pourquoi l’octopus doit-il toujours être au même endroit sur chaque plongeur ?", c: ["Pour des raisons purement esthétiques de rangement","Pour qu’il pèse moins et gêne moins pendant la nage","Pour que le binôme le trouve sans hésiter en urgence","Pour qu’il ne touche jamais l’ordinateur de plongée"], a: 2, e: "En cas de panne d’air, chaque seconde compte : on doit retrouver le détendeur sans chercher." }
  ]);

  /* ---------- CADRE ---------- */
  C.enrich("n3-cadre", {
    essentiel: `
<h3>Avant d’embarquer : ce que tu dois avoir</h3>
<ul><li><b>Brevet</b> N3 (ou équivalent reconnu), <b>licence</b> en cours et <b>certificat médical</b> valide.</li>
<li><b>Carnet de plongée</b> à jour, pour justifier ton expérience et tes paramètres.</li>
<li><b>Assurance</b> adaptée (responsabilité civile et, de préférence, individuelle accident).</li>
<li>Matériel complet : détendeur de secours, ordinateur ou profondimètre et montre, parachute, outil coupant, lampe.</li></ul>
<h3>Sur le bateau et sur le site</h3>
<ul><li>Le DP doit disposer de <b>l’oxygène</b>, d’une trousse de secours et d’un <b>moyen d’alerte</b>.</li>
<li>La <b>fiche de sécurité</b> note la composition de chaque palanquée, la profondeur et la durée : en cas de problème, les secours savent qui est où.</li>
<li>En autonomie, <b>chacun reste responsable de lui-même et de son binôme</b> ; le DP fixe le cadre, il ne plonge pas à ta place.</li></ul>`,
    approfondir: `
<h3>Après une longue pause</h3>
<p>Avant de reprendre la plongée à 50 m après des mois d’arrêt, on commence par une plongée moins profonde, avec un encadrant, pour retrouver ses gestes. Délais et conditions précises : à faire valider par ton moniteur.</p>
<h3>N3, N4 : qui peut quoi ?</h3>
<p>Le N3 plonge en <b>autonomie</b> jusqu’à 60 m, mais il n’encadre pas. C’est le <b>N4</b> qui peut guider une palanquée. Les prérogatives exactes sont à faire valider par ton moniteur.</p>`,
    memo: [["À avoir", "Brevet, licence, certificat médical, carnet, assurance."], ["Fiche de sécurité", "Qui, où, jusqu’à quand : indispensable pour les secours."], ["N3 / N4", "Le N3 est autonome, le N4 peut guider."]],
    moniteur: ["Fais lister à chaque élève les documents à présenter à un club étranger.", "Propose un mini-jeu de rôle : le DP refuse un plan trop ambitieux, l’élève doit en proposer un autre."]
  });
  C.addQuestions("n3-cadre", [
    { q: "Pour plonger en club, en plus de ton brevet, que doit-on avoir impérativement ?", c: ["Rien de plus : le brevet seul suffit à plonger","Une licence et un certificat médical valides","Une carte de crédit pour régler les plongées","Un carnet avec cent plongées au minimum"], a: 1, e: "Brevet, licence et certificat médical : sans eux, pas de plongée encadrée en club." },
    { q: "Que doit-il y avoir à bord pour la sécurité du plongeur ?", c: ["Un guide personnel pour chaque plongeur à bord","Un gilet de rechange pour chaque passager à bord","Oxygène, trousse de secours et moyen d’alerte","Un bloc d’air supplémentaire pour chaque palanquée"], a: 2, e: "Le DP organise les secours : oxygène, alerte, trousse." },
    { q: "Pourquoi note-t-on les palanquées et leurs paramètres sur la fiche de sécurité ?", c: ["Pour savoir qui est où et jusqu’à quand, si problème","Pour afficher les équipes dans le local du club","Pour établir le planning des locations de matériel","Pour calculer l’azote de chaque plongeur à sa place"], a: 0, e: "Elle permet aux secours de réagir vite et sans erreur." },
    { q: "En plongée autonome N3, qui porte la responsabilité de la sécurité de la palanquée ?", c: ["Le DP seul, pour tous les plongeurs du bateau","Le patron du bateau, pour tous les participants","Le plongeur le plus ancien de la palanquée","Chaque plongeur, pour lui-même et son binôme"], a: 3, e: "L’autonome est responsable de ses décisions ; le DP fixe le cadre." },
    { q: "Quelle différence de prérogatives entre un N3 et un N4 ?", c: ["Aucune : ils ont exactement les mêmes droits","Le N3 est autonome ; le N4 peut guider","Le N3 peut descendre plus bas que le N4","Le N4 plonge sans directeur de plongée"], a: 1, e: "Le N4 ajoute l’encadrement. À faire valider par un moniteur pour les détails." },
    { q: "Tu n’as pas plongé depuis un an. Avant 50 m, la meilleure idée est…", c: ["plonger directement à 50 m pour te remettre en confiance","annuler toute plongée à l’avenir par précaution","réduire ton lestage de moitié avant de reprendre","refaire une plongée moins profonde avec un encadrant"], a: 3, e: "Reprise progressive : retrouver gestes et aisance avant la profondeur." }
  ]);

  /* ---------- PHYSIO ---------- */
  C.enrich("n3-physio", {
    essentiel: `
<h3>Immersion : ce qui change dans ton corps</h3>
<figure data-diagram="a3-immersion"></figure>
<h3>Comprendre sa consommation d’air</h3>
<p>La conso augmente avec l’effort, le froid et le stress. À la surface, une nage tranquille ne consomme pas la même chose qu’un effort intense. Au fond, <b>tout est multiplié par la pression absolue</b> : si en effort tu respires 45 L/min à la surface, à 40 m (5 bar) tu en tires <b>225 L/min</b> du bloc.</p>
<h3>Pourquoi les mains refroidissent en premier ?</h3>
<p>Le corps protège son cœur et ses organes : les vaisseaux des extrémités se resserrent, la peau refroidit vite. Sentir les doigts engourdis est un signal précoce.</p>`,
    approfondir: `
<h3>Le piège de l’alcool et de l’hyperventilation</h3>
<ul><li><b>Alcool avant la plongée</b> : le verre « pour se réchauffer » dilate les vaisseaux de la peau, on perd en réalité plus de chaleur ; il déshydrate aussi.</li>
<li><b>Hyperventiler</b> avant de descendre en scaphandre n’apporte rien : le sang est déjà saturé d’oxygène, on baisse seulement le CO₂ et on risque le malaise.</li>
<li>La fréquence cardiaque a tendance à ralentir en immersion, surtout dans l’eau froide.</li></ul>`,
    memo: [["Immersion", "Le sang monte vers le thorax : on urine, on se déshydrate."], ["Conso au fond", "Conso de surface × pression absolue."], ["Alcool", "Il fait perdre de la chaleur : à éviter avant la plongée."]],
    moniteur: ["Demande à l’élève de calculer sa conso à 30 m à partir de sa conso moyenne de surface.", "Aborde le cas d’un plongeur qui boit un verre « pour se réchauffer » avant la sortie."]
  });
  C.addQuestions("n3-physio", [
    { q: "En immersion verticale, le sang des jambes est repoussé vers…", c: ["les pieds","le cerveau uniquement","le thorax","la peau"], a: 2, e: "La pression de l’eau pousse le sang vers le cœur : d’où la diurèse d’immersion." },
    { q: "En effort, un plongeur tire 45 L/min de surface. À 40 m, que lui fournit le bloc par minute ?", c: ["225 L","45 L","180 L","405 L"], a: 0, e: "À 40 m, la pression absolue est de 5 bar : 45 × 5 = 225 L/min." },
    { q: "Pourquoi les mains se refroidissent-elles avant le tronc ?", c: ["La peau y est un peu plus fine que sur le tronc","Le corps resserre les vaisseaux des extrémités","L’eau est plus froide au niveau des mains","Le gant isole beaucoup mieux que la combinaison"], a: 1, e: "Vasoconstriction périphérique : réflexe de protection du cœur et du cerveau." },
    { q: "Avant une plongée en eau froide, un verre d’alcool « pour se réchauffer » est…", c: ["une mauvaise idée : perte de chaleur, déshydratation","recommandé : il réchauffe réellement le corps","neutre pour le corps du plongeur en général","utile à condition qu’il soit servi bien chaud"], a: 0, e: "Il donne une fausse sensation de chaleur et favorise la perte de chaleur." },
    { q: "Hyperventiler avant de descendre en scaphandre…", c: ["permet de rester plus longtemps sans respirer","augmente l’oxygène du sang de moitié","protège de l’ADD","n’apporte rien et peut provoquer un malaise"], a: 3, e: "Le sang est déjà saturé en O₂ : on ne gagne rien." },
    { q: "La fréquence cardiaque en immersion dans l’eau froide a tendance à…", c: ["s’emballer systématiquement","s’arrêter","ralentir","rester exactement identique"], a: 2, e: "Bradycardie d’immersion : réflexe fréquent, surtout dans l’eau froide." }
  ]);

  /* ---------- PHYSIQUE ---------- */
  C.enrich("n3-physique", {
    essentiel: `
<h3>La lumière sous l’eau : l’ordre des couleurs</h3>
<p>L’eau absorbe les couleurs dans cet ordre : <b>rouge, orange, jaune, vert, bleu</b>. Le rouge disparaît dès quelques mètres. À 25 m, il ne reste surtout que du bleu : une lampe rend les vraies couleurs.</p>
<h3>Exemples chiffrés à savoir refaire</h3>
<div class="callout ex"><span class="eyebrow">Parachute</span>Un parachute de 8 L rempli à 30 m (4 bar) contient à 10 m (2 bar) : 8 × 4 ÷ 2 = <b>16 L</b>. Il doit donc pouvoir se purger à la remontée.</div>
<div class="callout ex"><span class="eyebrow">Volume mini</span>Un objet de poids apparent 12 kg demande au moins 12 ÷ 1,03 ≈ <b>11,7 L</b> d’air dans le parachute pour décoller, en eau de mer. Ne multiplie pas par 1,03.</div>
<div class="callout ex"><span class="eyebrow">Poumons</span>6 L d’air inspiré à 30 m, glotte fermée : en surface, 6 × 4 = <b>24 L</b>. Aucun poumon ne les contient : d’où l’importance de souffler.</div>`,
    approfondir: `
<h3>Pourquoi le détendeur givre-t-il ?</h3>
<p>Quand l’air se détend brusquement, il se refroidit. En eau froide, avec un fort débit, ce froid peut geler l’humidité du 2ᵉ étage : c’est l’une des causes du débit continu.</p>
<h3>Régler son lestage, l’intérêt de la physique</h3>
<p>Le bloc se vide en cours de plongée : environ 2 kg de moins pour un 12 L qui passe de 200 à 50 bar. Si tu es neutre à 3 m en fin de plongée, tu auras 2 kg de trop au départ, compensés par le gilet.</p>`,
    memo: [["Couleurs", "Rouge, orange, jaune, vert, bleu : l’ordre de disparition."], ["Parachute", "Volume doublé à chaque diminution de moitié de la pression."], ["Détente", "L’air qui se détend se refroidit : givrage possible."]],
    moniteur: ["Fais lancer un parachute rempli à 20 m et observer son gonflement à la remontée.", "Montre des objets colorés à 5, 15 et 25 m, avec et sans lampe."]
  });
  C.addQuestions("n3-physique", [
    { q: "Un parachute de 8 L est rempli à 30 m. Quel volume à 10 m, s’il n’est pas purgé ?", c: ["8 L","16 L","12 L","24 L"], a: 1, e: "30 m = 4 bar ; 10 m = 2 bar. 8 × 4 ÷ 2 = 16 L." },
    { q: "Un objet de poids apparent 12 kg. Quel volume d’air minimal pour le soulever, en mer (1,03) ?", c: ["12,4 L","6 L","11,7 L","1,2 L"], a: 2, e: "12 ÷ 1,03 ≈ 11,7 L : on divise la force par la densité." },
    { q: "Dans quel ordre l’eau absorbe-t-elle les couleurs ?", c: ["Rouge, orange, jaune, vert, bleu","Bleu, vert, jaune, rouge","Jaune, rouge, bleu, vert","Toutes ensemble"], a: 0, e: "Le rouge disparaît le premier, le bleu en dernier." },
    { q: "Pourquoi le détendeur givre-t-il parfois en eau froide à fort débit ?", c: ["L’eau de mer est trop salée pour lui","L’air du bloc est devenu trop sec","Le bloc est trop plein pour fonctionner","L’air se détend et se refroidit"], a: 3, e: "La détente de l’air refroidit le 2ᵉ étage, qui peut geler." },
    { q: "Tu règles ton lestage : à quel moment dois-tu être stabilisé à 3 m, palmes immobiles ?", c: ["Bloc plein, gilet vide, au tout début","En fin de plongée, bloc à ~50 bar, gilet vide","Gilet à moitié gonflé, au départ de la plongée","Peu importe : il suffit d’un lest standard"], a: 1, e: "Le bloc s’allège : on règle pour le moment où l’on est le plus léger." },
    { q: "Tu inspires 6 L à 30 m puis remontes glotte fermée. Quel volume en surface ?", c: ["6 L", "12 L", "18 L", "24 L"], a: 3, e: "30 m = 4 bar : 6 × 4 = 24 L. D’où la surpression pulmonaire." }
  ]);

  /* ---------- BARO ---------- */
  C.enrich("n3-baro", {
    essentiel: `
<h3>Prévenir mieux que guérir</h3>
<ul><li><b>Équilibre tôt, équilibre souvent</b> : dès les premiers mètres, avant que la douleur n’apparaisse.</li>
<li><b>Masque</b> : si le masque plaque, on souffle un peu d’air par le nez dedans.</li>
<li><b>Jamais de bouchons d’oreilles hermétiques</b> : l’air emprisonné ne peut pas s’équilibrer et le tympan souffre.</li>
<li><b>Pas de spray décongestionnant « pour passer »</b> : son effet peut s’arrêter en pleine plongée, et l’oreille se bloque à la remontée.</li>
<li><b>Après un barotraumatisme</b> : avis médical d’un médecin spécialiste de l’oreille avant de reprendre.</li></ul>
<figure data-diagram="a3-baro"></figure>`,
    approfondir: `
<h3>Surpression pulmonaire : les signes à connaître</h3>
<div class="tbl"><table><tr><th>Atteinte</th><th>Signes</th></tr>
<tr><td>Pneumothorax</td><td>Douleur d’un côté du thorax, gêne respiratoire</td></tr>
<tr><td>Emphysème sous-cutané</td><td>Crépitations sous la peau du cou, voix modifiée</td></tr>
<tr><td>Embolie gazeuse</td><td>Signes neurologiques immédiats : perte de conscience, paralysie, troubles de la vue</td></tr></table></div>
<p>Dans tous les cas : oxygène, alerte et surveillance continue.</p>`,
    memo: [["Équilibrage", "Tôt, souvent, doucement."], ["Bouchons", "Les bouchons d’oreilles hermétiques sont proscrits."], ["Décongestionnant", "Mauvaise idée : effet qui s’arrête en cours de plongée."]],
    moniteur: ["Observe la fréquence d’équilibrage de chaque élève pendant les 10 premiers mètres.", "Aborde les gestes interdits (Valsalva forcé, spray, bouchons)."]
  });
  C.addQuestions("n3-baro", [
    { q: "À quelle fréquence faut-il équilibrer ses oreilles à la descente ?", c: ["Une seule fois, vers 10 m de profondeur","Seulement en cas de douleur à l’oreille","Dès les premiers mètres, souvent, avant la douleur","À chaque palier, tous les trois mètres environ"], a: 2, e: "La trompe d’Eustache se verrouille quand on attend." },
    { q: "Après une remontée rapide : douleur thoracique d’un côté, gêne respiratoire, murmure plus faible. Atteinte probable ?", c: ["Pneumothorax", "Sinusite", "Rage de dents", "Hypothermie"], a: 0, e: "Air entre le poumon et la paroi : le poumon se rétracte." },
    { q: "Après une remontée d’urgence : sensation de crépitement sous la peau du cou, voix modifiée. De quoi s’agit-il ?", c: ["Narcose","Emphysème sous-cutané","ADD cutané","Placage de masque"], a: 1, e: "De l’air s’est infiltré sous la peau, après une surpression pulmonaire." },
    { q: "Un plongeur enrhumé prend un spray décongestionnant « pour passer ». Le risque principal est…", c: ["que l’effet s’arrête en cours de plongée : blocage au retour","que le spray fasse baisser la pression dans le gilet","qu’il avale trop d’eau en respirant sur le détendeur","aucun : ce geste est même recommandé pour passer"], a: 0, e: "L’effet du spray est limité dans le temps : l’oreille peut se bloquer à la remontée." },
    { q: "À 10 m, ton masque te plaque le visage. Que fais-tu ?", c: ["Tu serres la sangle pour le maintenir en place","Tu retires le masque pour le remettre aussitôt","Tu remontes en urgence jusqu’à la surface","Tu souffles un peu d’air par le nez dans le masque"], a: 3, e: "Le volume d’air du masque se rééquilibre avec le souffle du nez." },
    { q: "Pourquoi les bouchons d’oreilles hermétiques sont-ils proscrits ?", c: ["Ils tombent trop facilement dans l’eau","Ils bloquent seulement une partie des bruits","L’air bloqué ne s’équilibre pas : tympan blessé","Ils réchauffent trop le conduit auditif"], a: 2, e: "Un volume d’air fermé devant le tympan subit la pression sans compensation." },
    { q: "Après un barotraumatisme de l’oreille, avant de reprendre, tu…", c: ["Tu replonges dès le lendemain", "Tu demandes l’avis d’un médecin spécialiste", "Tu prends un spray décongestionnant", "Tu attends deux heures de repos"], a: 1, e: "Une oreille mal guérie risque un nouvel accident plus grave." }
  ]);

  /* ---------- TABLES ---------- */
  C.enrich("n3-tables", {
    essentiel: `
<h3>La plongée successive, pas à pas</h3>
<figure data-diagram="a3-succ"></figure>
<h3>Quelques règles de lecture</h3>
<ul><li>Profondeur maximale <b>réelle</b>, arrondie à la valeur de la table <b>supérieure</b> si elle n’existe pas.</li>
<li>Deux plongeurs sortent avec des lettres de groupe différentes : la plongée successive n’est pas la même pour eux.</li>
<li>Impossible de passer de l’ordinateur à la table en cours de journée : la table a besoin d’une lettre de groupe, que l’ordinateur ne donne pas.</li>
<li>En altitude, on convertit la profondeur en <b>profondeur fictive</b> plus grande : à faire valider par un moniteur.</li></ul>
<div class="callout ex"><span class="eyebrow">Calcul d’air pour la DTR</span>DTR de 12 min à deux sur un bloc de 15 L, profondeur moyenne 6 m (1,6 bar), conso 20 L/min : 20 × 1,6 × 2 × 12 = 768 L, soit environ <b>51 bar</b>.</div>`,
    approfondir: `
<h3>Avion et altitude après la plongée</h3>
<p>Plus la charge d’azote est importante (plongées successives, paliers), plus le délai avant un vol ou un col de montagne est long. Les délais précis sont à faire valider par ton moniteur.</p>`,
    memo: [["Profondeur à la table", "Maximale réelle, arrondie au-dessus."], ["Ordinateur → table", "Impossible en cours de journée."], ["DTR", "À inclure dans le calcul d’air."]],
    moniteur: ["Fais refaire par chaque élève une lecture de succession avec contrôle croisé.", "Demande le calcul d’air pour une DTR donnée."]
  });
  C.addQuestions("n3-tables", [
    { q: "Ta profondeur maximale est de 31 m et la table propose 30 m et 35 m. Que prends-tu ?", c: ["30 m","32 m","35 m","La moyenne des deux"], a: 2, e: "On arrondit à la profondeur supérieure, jamais inférieure." },
    { q: "Pourquoi le délai avant un vol est-il plus long après des plongées successives avec paliers ?", c: ["La charge en azote restante est plus importante", "Les valves d’avion sont plus sensibles", "L’air est plus sec en cabine", "Les bouteilles sont plus lourdes"], a: 0, e: "Plus d’azote dissous : le délai est plus long. Valeurs à faire valider par un moniteur." },
    { q: "DTR de 12 min à deux sur un bloc de 15 L, profondeur moyenne 6 m, conso 20 L/min en surface. Air nécessaire ?", c: ["20 bar","100 bar","12 bar","51 bar"], a: 3, e: "20 × 1,6 × 2 × 12 = 768 L ; 768 ÷ 15 ≈ 51 bar." },
    { q: "Pourquoi ne peut-on pas faire la 1ʳᵉ plongée à l’ordinateur puis la 2ᵉ à la table ?", c: ["La table donne des profondeurs différentes de l’ordinateur","L’ordinateur ne donne pas la lettre de groupe de la table","La table est interdite à l’utilisation l’après-midi","L’ordinateur coûte trop cher pour une deuxième plongée"], a: 1, e: "Les deux outils ne se mélangent pas." },
    { q: "Deux plongeurs sortent d’une même plongée avec des lettres de groupe différentes. Leurs successives…", c: ["seront exactement identiques en toutes circonstances","seront interdites pour les deux plongeurs ensemble","ne dépendent absolument pas de la lettre de groupe","diffèrent : la lettre la plus haute garde plus d’azote"], a: 3, e: "Lettre de groupe = azote résiduel : le calcul de la majoration diffère." },
    { q: "En lac d’altitude, la table de la mer…", c: ["s’utilise sans aucun changement de profondeur","devient plus indulgente à cause de la faible pression","demande une conversion en profondeur fictive plus grande","s’utilise exclusivement le matin avant midi"], a: 2, e: "La pression en surface est plus faible : on corrige la profondeur. À faire valider." }
  ]);

  /* ---------- ORIENTATION ---------- */
  C.enrich("n3-orientation", {
    essentiel: `
<h3>Calculer sans se tromper</h3>
<figure data-diagram="a3-cap"></figure>
<ul><li>Cap retour = cap aller + 180°, ou − 180° si le résultat dépasse 360°. Aller 355° : retour 175°.</li>
<li><b>Carré</b> : on tourne de 90° à chaque angle. Départ à 40°, virage à droite : 130°, 220°, 310°.</li>
<li><b>Coups de palme</b> : on étalonne la distance par palmée. 20 coups pour 15 m : pour 60 m, 80 coups.</li>
<li><b>Courant</b> : 0,5 nœud ≈ 15 m/min. En 10 min sans corriger, tu es dérivé d’environ 150 m.</li></ul>`,
    approfondir: `
<h3>Le compas montre le nord magnétique</h3>
<p>La boussole pointe vers le nord magnétique, pas géographique. La différence (déclinaison) varie selon le lieu. Pour une navigation de retour au mouillage, ce n’est pas un souci : le même instrument sert à l’aller et au retour.</p>
<p>Un mur ou un tombant suivi à droite à l’aller sera à gauche au retour.</p>`,
    memo: [["Retour", "Cap aller ± 180°."], ["Carré", "4 côtés, 90° à chaque angle."], ["Courant", "0,5 nœud ≈ 15 m/min."]],
    moniteur: ["Demande d’étalonner ses coups de palme sur 20 m en piscine.", "Propose un parcours en carré avec retour au point de départ."]
  });
  C.addQuestions("n3-orientation", [
    { q: "Une erreur de cap de 5° sur un aller de 100 m provoque un décalage latéral d’environ…", c: ["4 m", "50 m", "9 m", "18 m"], a: 2, e: "Décalage ≈ 100 × tan 5° ≈ 8,7 m, soit environ 9 m : une petite erreur de cap se paie cher sur de longues distances." },
    { q: "Parcours en carré, premier côté au cap 40° avec virages à droite. Quel cap pour le troisième côté ?", c: ["130°", "220°", "310°", "40°"], a: 1, e: "40°, 130°, 220°, 310° : le 3ᵉ côté est à 220°." },
    { q: "Tu comptes 20 coups de palme pour 15 m. Combien pour 60 m ?", c: ["80 coups","60 coups","100 coups","45 coups"], a: 0, e: "20 ÷ 15 = 1,33 coup/m ; 60 × 1,33 = 80 coups." },
    { q: "Courant de 0,5 nœud (≈ 15 m/min) pendant 10 min à cap fixe sans corriger. Dérive approximative ?", c: ["15 m","50 m","500 m","150 m"], a: 3, e: "15 m/min × 10 min = 150 m." },
    { q: "Tu suis un tombant avec le mur à ta droite à l’aller. Au retour il sera…", c: ["à droite","au-dessus","à gauche","derrière toi"], a: 2, e: "En faisant demi-tour, la droite devient la gauche." },
    { q: "La boussole indique…", c: ["le nord géographique", "le nord magnétique", "le sud uniquement", "le courant"], a: 1, e: "L’aiguille s’aligne sur le champ magnétique terrestre." }
  ]);

  /* ---------- SPÉCIALES ---------- */
  C.enrich("n3-speciales", {
    essentiel: `
<h3>La plongée de nuit, étape par étape</h3>
<figure data-diagram="a3-nuit"></figure>
<h3>En surface, en dérivante</h3>
<p>Si le bateau ne te voit pas : gilet gonflé, groupe resserré, parachute de palier lancé, sifflet et bras levé. On reste groupés et on ne s’éloigne pas.</p>
<h3>À l’étranger et sur épave</h3>
<ul><li>La <b>règle locale</b> s’applique : si le pays ou le centre limite la profondeur, tu la respectes malgré ton niveau.</li>
<li>Sur épave : filets et câbles sont fréquents. Immobilise-toi, ne tire pas, coupe calmement avec l’aide du binôme.</li>
<li>En mer à marée : on plonge de préférence à <b>l’étale</b>, quand le courant est faible.</li></ul>`,
    approfondir: `
<h3>Panne de lampe de nuit</h3>
<p>Lampe principale en panne : on passe à la lampe de secours, on prévient le binôme, on termine la plongée sans s’éloigner du mouillage.</p>`,
    memo: [["Nuit", "Plonger de jour d’abord sur le même site, deux lampes, retour au mouillage."], ["À l’étranger", "La règle locale s’impose."], ["Marée", "On plonge à l’étale."]],
    moniteur: ["Simule une panne de lampe de nuit en piscine ou à faible profondeur.", "Aborde le sujet du retour à la surface en dérivante quand le bateau n’est pas visible."]
  });
  C.addQuestions("n3-speciales", [
    { q: "Ta lampe principale s’éteint de nuit à 20 m. Que fais-tu ?", c: ["Tu remontes en urgence sans prévenir ton binôme","Tu éteins aussi ta lampe de secours pour économiser","Tu prends la lampe de secours et préviens ton binôme","Tu continues la plongée dans le noir complet"], a: 2, e: "On a une lampe de secours pour cela : on termine la plongée sans s’éloigner." },
    { q: "En surface après une dérivante, le bateau est loin et ne vous voit pas. Que faites-vous ?", c: ["Vous gonflez les gilets, restez groupés, signalez-vous","Vous nagez vers lui, chacun de votre côté","Vous replongez tous ensemble pour vous cacher","Vous attendez la nuit sans bouger ni signaler"], a: 0, e: "Groupés et visibles : c’est le moyen d’être repérés." },
    { q: "Dans un pays qui limite la profondeur à 30 m pour les plongeurs loisir, avec ta carte N3, tu…", c: ["plonges à 60 m","demandes simplement un délai","descends à 40 m seulement pour ne pas te faire repérer","respectes la limite locale"], a: 3, e: "La réglementation locale s’impose." },
    { q: "Tu rencontres un filet abandonné sur une épave. Que fais-tu ?", c: ["Tu tires fort pour le dégager de l’épave","Tu t’immobilises, restes calme, coupes avec le binôme","Tu remontes tout de suite en larguant ton lest","Tu éteins ta lampe pour ne pas l’attirer"], a: 1, e: "Se débattre empire l’emmêlement : calme et outil coupant." },
    { q: "Dans une zone de marée, quel est le meilleur moment pour plonger ?", c: ["En plein courant montant, quand l’eau est forte","Au milieu du jusant, quand l’eau est la plus claire","Peu importe : la marée n’a aucun effet","À l’étale, quand le courant est faible"], a: 3, e: "L’étale offre le courant le plus faible." },
    { q: "Pourquoi une plongée de nuit se fait-elle de préférence sur un site déjà vu de jour ?", c: ["Pour réduire le coût de la sortie du club","Pour une meilleure visibilité des couleurs la nuit","On connaît mouillage, reliefs et sortie : repères utiles","Il n’y a aucune raison particulière à cela"], a: 2, e: "La connaissance du site compense le manque de repères visuels." }
  ]);

  /* ---------- BLOC ---------- */
  C.enrich("n3-bloc", {
    essentiel: `
<h3>Gonfler en sécurité</h3>
<figure data-diagram="a3-bloc"></figure>
<div class="callout ex"><span class="eyebrow">Calcul</span>Bloc de 15 L à 150 bar : 15 × 150 = <b>2 250 L</b> d’air disponible à pression atmosphérique.</div>
<ul><li>Un <b>TIV</b> qui révèle de la corrosion interne importante entraîne un avis d’expert, voire la mise hors service.</li>
<li>Les filtres du compresseur ont une <b>durée de vie</b> : saturés, ils laissent passer huile, humidité et CO.</li>
<li>Après la plongée : <b>fermer le robinet</b>, purger le détendeur, puis seulement le démonter.</li></ul>`,
    approfondir: `
<h3>Les dangers d’un bloc qui tombe et de l’oxygène</h3>
<ul><li>Un bloc plein qui tombe sur son robinet peut le casser et partir en projectile : on le transporte couché, calé, robinet protégé.</li>
<li>Un détendeur utilisé à l’air ne doit pas servir à de l’oxygène pur sans nettoyage « O₂ » : traces d’huile et risque d’inflammation.</li></ul>`,
    memo: [["Volume d’air", "Volume gravé × pression."], ["Filtres", "Ont une durée de vie, à remplacer."], ["Après plongée", "Robinet fermé, purge, puis démontage."]],
    moniteur: ["Montre un TIV et explique ce qu’il détecte.", "Fais calculer le volume d’air de plusieurs blocs."]
  });
  C.addQuestions("n3-bloc", [
    { q: "Un bloc de 15 L est à 150 bar. Quel volume d’air « surface » contient-il ?", c: ["2 250 L","150 L","1 500 L","22 500 L"], a: 0, e: "15 × 150 = 2 250 L." },
    { q: "Un TIV révèle une corrosion interne importante. Que se passe-t-il ?", c: ["On regonfle le bloc comme d’habitude","Avis d’expert, voire mise hors service du bloc","On rince simplement le bloc à l’eau douce","On revend le bloc tel quel à un autre plongeur"], a: 1, e: "Une paroi attaquée peut être dangereuse sous pression." },
    { q: "Pourquoi remplace-t-on les filtres d’un compresseur à intervalles réguliers ?", c: ["Saturés, ils laissent passer huile, humidité et CO","Pour changer la couleur de l’air qui sort","Pour économiser l’électricité du compresseur","Pour gonfler les blocs plus rapidement qu’avant"], a: 0, e: "Filtres saturés = air de qualité douteuse." },
    { q: "Quel est le plus gros danger d’un bloc plein qui tombe sur son robinet ?", c: ["Une simple bosse sur le bloc, sans suite","Un changement de couleur de la peinture","La perte de sa date d’épreuve sur le bloc","Un robinet cassé : le bloc part en projectile"], a: 3, e: "Le robinet cassé laisse échapper l’air avec une force considérable." },
    { q: "Après la plongée, dans quel ordre démonte-t-on son détendeur ?", c: ["Dévisser d’abord, puis fermer le robinet ensuite","Purger d’abord, puis fermer le robinet ensuite","Fermer le robinet, purger, puis démonter","Démonter le détendeur avec le robinet resté ouvert"], a: 2, e: "On évacue la pression avant tout démontage." },
    { q: "Pourquoi un détendeur utilisé à l’air ne doit-il pas servir à de l’oxygène pur sans nettoyage ?", c: ["Pour une question de couleur du matériel","Des traces d’huile peuvent s’enflammer avec l’O₂ pur","Il gèlerait plus vite avec un gaz plus sec","Il consommerait beaucoup trop de gaz"], a: 1, e: "L’O₂ pur enflamme les graisses : matériel « O₂ clean » obligatoire." }
  ]);
})();
