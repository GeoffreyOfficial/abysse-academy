/* Abysse Academy 2.55.1 · APNÉE · nouveaux thèmes : A3 et A4.
   Contenu rédigé à partir de sources publiques : À FAIRE VALIDER par un moniteur d'apnée. */
(function () {
  "use strict";
  const C = AA.content, V = C.apnee.valid, S = C.apnee.safe, G = C.apnee.schema;
  const ex = (t, h) => `<div class="callout ex"><span class="eyebrow">${t}</span>${h}</div>`;

  /* ================= A3 ================= */
  C.module({
    id: "ap-physio3", world: "ap-a3", depth: "−20 m", icon: "lungs",
    title: "Physiologie de l’apnée plus profonde", sub: "Tolérance au CO₂, oxygène, rate, contractions",
    essentiel: V + `
<p>À l’A3, on comprend <b>ce que ressent et fait le corps</b> pendant une apnée de 20 m environ.</p>
<ul><li><b>Phase facile</b> : au début, aucune gêne ; le corps utilise son oxygène.</li><li><b>Phase de lutte</b> : les contractions du diaphragme apparaissent (CO₂).</li><li><b>Réserve d’oxygène</b> : elle s’épuise ; la syncope guette si on dépasse sa marge.</li></ul>
${G("ap-alarmes")}
<p>La <b>tolérance au CO₂</b> s’entraîne (tables CO₂), la <b>tolérance au manque d’oxygène</b> reste dangereuse à pousser : elle n’est pas un objectif.</p>
${S}`,
    approfondir: `
<h3>La rate et les globules rouges</h3>
<p>Pendant l’apnée, la <b>rate</b> se contracte et libère des globules rouges supplémentaires : le sang transporte un peu plus d’oxygène. Cet effet augmente avec les apnées répétées d’une même séance.</p>
${ex("Exemple", "Camille trouve sa 3ᵉ apnée plus facile que la première : le corps s’est « mis en route ». Elle s’en sert pour programmer des apnées en progression douce, jamais pour forcer la dernière.")}
<h3>Pourquoi la marge compte</h3>
<p>La limite d’un jour n’est pas celle du lendemain : fatigue, stress et froid la déplacent. Une apnée « facile » aujourd’hui peut devenir limite demain.</p>`,
    memo: [["Rate", "Se contracte et libère des globules rouges."], ["Marge", "La limite change d’un jour à l’autre."]],
    moniteur: ["Comment mesurer ma marge d’une séance à l’autre ?", "Quelle progression me conseilles-tu ?"],
    quiz: [
      { q: "Que libère la rate pendant l’apnée ?", c: ["Des globules rouges supplémentaires", "De l’eau salée", "Du CO₂ pur", "Du lest"], a: 0, e: "Plus de globules rouges, plus d’oxygène transporté." },
      { q: "Pourquoi une apnée devient-elle plus facile en milieu de séance ?", c: ["Le corps s’est mis en route", "Le lest s’est allégé", "Le masque s’est ajusté", "L’eau s’est réchauffée"], a: 0, e: "Rate et circulation s’adaptent au fil des apnées." },
      { q: "Qu’est-ce qui s’entraîne sans risque excessif ?", c: ["La tolérance au CO₂", "Le manque d’oxygène poussé", "L’apnée seule", "L’apnée sans repos"], a: 0, e: "On entraîne le CO₂ à sec avec un binôme ; l’hypoxie reste dangereuse." },
      { q: "Pourquoi la limite varie-t-elle d’un jour à l’autre ?", c: ["Fatigue, stress et froid la déplacent", "Le lest change de poids", "La combinaison rétrécit", "La ligne se raccourcit"], a: 0, e: "Les conditions du jour modifient la marge." },
      { q: "À l’A3, on cherche surtout…", c: ["à comprendre son corps et garder de la marge", "à dépasser sa limite chaque séance", "à plonger sans binôme", "à ignorer les contractions"], a: 0, e: "Comprendre, c’est se protéger.", lvl: 2 },
      { q: "La phase de lutte est celle où…", c: ["les contractions apparaissent", "on ne sent rien du tout", "la syncope est impossible", "l’oxygène est à son maximum"], a: 0, e: "Les contractions marquent l’arrivée du CO₂.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-physio3", "ap-physio3", "Une séance en progression douce", "Deux apnéistes · bassin · programme de 4 apnées", [
    [0, 0, "Première apnée", "Camille fait une première apnée facile ; elle ne ressent presque aucune contraction."],
    [3, 0, "Le corps se met en route", "À la troisième apnée, elle trouve l’effort plus aisé : la rate a libéré des globules rouges."],
    [6, 0, "Pas de forcing", "Elle ne cherche pas à battre son temps : elle garde de la marge et termine sereine.", "ok"]
  ], ["Rate : plus de globules rouges.", "Tolérance au CO₂ : s’entraîne.", "Garder de la marge."]);

  C.module({
    id: "ap-frenzel", world: "ap-a3", depth: "−20 m", icon: "sound",
    title: "L’équilibrage avancé : Frenzel", sub: "Équilibrer à grande profondeur avec peu d’air",
    essentiel: V + `
<p>À 20 m, le volume d’air des poumons est faible : le Valsalva classique, qui demande beaucoup d’air, devient difficile. Le <b>Frenzel</b> utilise la <b>langue et le fond de la gorge</b> comme un piston : il fonctionne avec peu d’air.</p>
<ol><li>Nez pincé, glotte fermée.</li><li>La langue remonte comme un piston, comprimant l’air de la bouche.</li><li>L’air passe par les trompes d’Eustache : l’oreille moyenne se remplit.</li></ol>
<p>On l’apprend d’abord <b>à sec</b>, puis en piscine, puis en profondeur progressive.</p>`,
    approfondir: `
${G("ap-oreilles")}
<h3>Pourquoi s’y prendre tôt</h3>
<p>Plus on descend, plus la pression verrouille les trompes. En Frenzel, on commence <b>dès les premiers mètres</b> et on répète très régulièrement.</p>
${ex("Exemple", "Sacha apprend le Frenzel assis : il pince le nez, déplace sa langue vers le palais, sent un « clic » dans l’oreille. En piscine, il l’utilise à chaque mètre ; en mer, à 10, 15, 20 m : tout passe.")}
<h3>Ne pas forcer</h3>
<p>Si l’équilibrage ne passe pas, on remonte de quelques mètres, on réessaie. Si la douleur persiste, on renonce : un barotraumatisme met des semaines à guérir.</p>`,
    memo: [["Frenzel", "Langue et gorge comme piston : peu d’air."], ["Tôt", "Dès les premiers mètres."]],
    moniteur: ["Peux-tu me corriger mon Frenzel à sec ?", "À quelle fréquence équilibrer sur la descente ?"],
    quiz: [
      { q: "Le Frenzel utilise…", c: ["la langue et le fond de la gorge", "la force des poumons", "les bras", "le lest"], a: 0, e: "La langue pousse l’air comme un piston." },
      { q: "Pourquoi le Frenzel convient-il à la profondeur ?", c: ["Il demande très peu d’air", "Il se fait sans nez", "Il remplace le masque", "Il fait flotter plus haut"], a: 0, e: "Les poumons étant comprimés, on économise l’air." },
      { q: "Où apprend-on le Frenzel en premier ?", c: ["À sec, assis", "Directement en mer", "À 20 m", "Sans binôme"], a: 0, e: "On apprend sans pression, puis on monte en difficulté." },
      { q: "Si l’équilibrage ne passe pas à 12 m, on…", c: ["remonte un peu et réessaie", "force plus fort", "descend plus vite", "retire le masque"], a: 0, e: "On allège la pression, puis on retente." },
      { q: "Pourquoi commencer dès les premiers mètres ?", c: ["La pression verrouille les trompes si on attend", "Pour passer le temps", "Pour consommer l’oxygène", "Pour détendre les palmes"], a: 0, e: "Avant d’avoir mal, c’est plus simple.", lvl: 2 },
      { q: "Un barotraumatisme d’oreille met souvent…", c: ["des semaines à guérir", "quelques secondes", "une nuit", "aucun temps"], a: 0, e: "Mieux vaut renoncer que forcer.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-frenzel", "ap-frenzel", "Un Frenzel à 15 mètres", "Deux apnéistes · ligne de descente · 20 m", [
    [0, 2, "Dès le départ", "Sacha pince son nez et pousse sa langue vers le palais : un petit « clic » dans l’oreille dès 2 m."],
    [3, 10, "À 10 m", "Il répète le geste tous les mètres ; l’air nécessaire est faible, ses oreilles passent facilement."],
    [5, 15, "À 15 m", "L’oreille droite résiste : il remonte de 2 m, réessaie, et le Frenzel passe.", "warn"],
    [8, 0, "Retour", "Il fait le protocole de surface devant Camille : OK et « ça va ».", "ok"]
  ], ["Frenzel : langue et gorge, peu d’air.", "Équilibrer tôt et souvent.", "Ne jamais forcer."]);

  C.module({
    id: "ap-ligne", world: "ap-a3", depth: "−20 m", icon: "flag",
    title: "La ligne, la bouée et la lanière", sub: "Descente guidée, sécurité, matériel de profondeur",
    essentiel: V + `
<p>Pour descendre à 20 m, on utilise une <b>ligne verticale</b> tendue entre la bouée et un lest. Elle guide, rassure et sert de repère à la sécurité.</p>
<ul><li><b>Lanière</b> : cordelette qui relie l’apnéiste à la ligne (selon le club et la discipline), avec un mousqueton à ouverture rapide.</li><li><b>Plaque ou repère</b> : marque la profondeur visée.</li><li><b>Descente</b> : on garde la ligne dans le champ de vision, on équilibre, on descend détendu.</li><li><b>Remontée</b> : face à la ligne, sans sprint.</li></ul>
${S}`,
    approfondir: `
${G("ap-profil")}
<h3>Se tenir à la ligne ?</h3>
<p>En poids constant, on ne tire pas sur la ligne : elle sert de repère. En immersion libre (FIM), on s’y tire pour descendre et remonter. Les règles changent : on respecte celles du club.</p>
${ex("Exemple", "Camille descend jusqu’à la plaque à 20 m, en gardant la ligne à quelques centimètres. Elle prend le tag, demi-tour, remonte en regardant la ligne. En surface : OK, « ça va ».")}
<h3>Pourquoi la ligne rassure</h3>
<p>Elle évite de perdre le fond, de dériver ou de se retrouver dans le bleu sans repère. Elle matérialise aussi l’endroit où la sécurité interviendra.</p>`,
    memo: [["Ligne", "Repère vertical : guide, rassure."], ["FIM", "Immersion libre : on se tire sur la ligne."]],
    moniteur: ["Utilise-t-on une lanière dans ce club ?", "Quelle profondeur marque la plaque aujourd’hui ?"],
    quiz: [
      { q: "À quoi sert la ligne en apnée profonde ?", c: ["À guider la descente et rassurer", "À mesurer la température", "À remorquer le bateau", "À fixer le lest du bateau"], a: 0, e: "Repère visuel et physique, aussi pour la sécurité." },
      { q: "En FIM, l’apnéiste…", c: ["se tire sur la ligne pour descendre", "palme sans la toucher", "attend au fond", "se détache de la ligne"], a: 0, e: "FIM : free immersion, on se tire sur la ligne." },
      { q: "En CWT, la ligne sert surtout…", c: ["de repère sans traction", "de moyen de propulsion", "de lest", "de bouée"], a: 0, e: "En poids constant, on palme sans s’y tirer." },
      { q: "Pourquoi la sécurité surveille-t-elle la ligne ?", c: ["Elle matérialise la trajectoire de l’apnéiste", "Elle sert d’éclairage", "Elle remplace la bouée", "Elle chauffe l’eau"], a: 0, e: "La sécurité sait où chercher et où descendre." },
      { q: "Que faire si la ligne s’emmêle ?", c: ["Remonter calmement et prévenir l’équipe", "Tirer de toutes ses forces", "Continuer à descendre", "La couper sans prévenir"], a: 0, e: "On ne force pas : on prévient.", lvl: 2 },
      { q: "À quoi sert la plaque ou le repère à la profondeur visée ?", c: ["À prouver et marquer la profondeur atteinte", "À fixer la combinaison", "À alourdir l’apnéiste", "À sécuriser la bouée"], a: 0, e: "Un repère concret rend l’objectif clair.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-ligne", "ap-ligne", "Descente jusqu’à la plaque", "Deux apnéistes · mer calme · ligne de 20 m", [
    [0, 0, "Préparation", "Camille respire calmement, Sacha vérifie la ligne et la bouée, la plaque est posée à 20 m."],
    [3, 10, "Descente guidée", "Camille descend en gardant la ligne dans son champ de vision, oreilles équilibrées."],
    [6, 20, "À la plaque", "Elle prend le repère, fait demi-tour sans précipitation et se met en position de remontée.", "warn"],
    [10, 0, "En surface", "Retour calme : OK, « ça va », surveillance de 30 secondes par Sacha.", "ok"]
  ], ["Ligne : repère vertical.", "CWT : sans traction, FIM : en se tirant.", "Sécurité : surveiller la ligne."]);

  /* ================= A4 ================= */
  C.module({
    id: "ap-mouthfill", world: "ap-a4", depth: "−40 m", icon: "gauge",
    title: "Équilibrage en grande profondeur", sub: "Au-delà de l’air des poumons : remplissage de la bouche",
    essentiel: V + `
<p>Vers 30 à 40 m, les poumons sont trop comprimés pour fournir l’air nécessaire à l’équilibrage. Les apnéistes utilisent alors le <b>mouthfill</b> (remplissage de la bouche) : à une profondeur choisie, ils <b>stockent de l’air dans la bouche</b> et s’en servent pour équilibrer ensuite.</p>
<ul><li>Technique <b>avancée</b>, enseignée par un cadre.</li><li>On ne l’essaie jamais seul ni en profondeur d’emblée.</li><li>On la travaille <b>à sec</b>, puis en piscine, puis en profondeur progressive.</li></ul>
${S}`,
    approfondir: `
<h3>Pourquoi c’est délicat</h3>
<p>Garder de l’air dans la bouche suppose de contrôler sa glotte tout en restant détendu. C’est un geste difficile, qui peut perturber la descente si on le maîtrise mal. On le teste d’abord à faible profondeur.</p>
${ex("Exemple", "Camille apprend avec son moniteur : d’abord assise, pour sentir la poche d’air en bouche ; puis à 5 m, 10 m, 15 m, en ajoutant de la profondeur seulement quand le geste est facile.")}
<h3>Autres adaptations</h3>
<p>Masque ajusté, combinaison fine pour limiter la flottabilité, gestes économes. Un apnéiste profond est un apnéiste <b>technique et prudent</b> : jamais de précipitation.</p>`,
    memo: [["Mouthfill", "Stocker de l’air dans la bouche pour équilibrer en profondeur."], ["Progressif", "À sec puis profondeur par paliers."]],
    moniteur: ["Quand puis-je commencer à travailler le mouthfill ?", "Quel exercice à sec me conseilles-tu ?"],
    quiz: [
      { q: "À quoi sert le mouthfill ?", c: ["À équilibrer quand les poumons ne fournissent plus assez d’air", "À gonfler le masque", "À remplacer le lest", "À chasser la buée"], a: 0, e: "Une réserve d’air dans la bouche permet d’équilibrer en grande profondeur." },
      { q: "Le mouthfill se travaille…", c: ["à sec puis en profondeur progressive", "directement à 40 m", "sans cadre", "seul en mer"], a: 0, e: "Toujours par paliers et avec un encadrant." },
      { q: "Pourquoi les poumons ne suffisent-ils plus vers 35 m ?", c: ["Leur volume est très réduit par la pression", "Ils se vident par le nez", "Ils se remplissent d’eau", "Ils se dilatent"], a: 0, e: "Peu de volume, peu d’air disponible." },
      { q: "Un apnéiste profond est avant tout…", c: ["technique et prudent", "pressé de battre des records", "indépendant de son équipe", "sans règle de sécurité"], a: 0, e: "La profondeur demande rigueur et prudence." },
      { q: "Quel réflexe à sec prépare le mouthfill ?", c: ["Sentir la poche d’air en bouche en restant détendu", "Respirer très vite", "Bloquer les oreilles", "Pincer le nez très fort"], a: 0, e: "On apprend le contrôle de la glotte sans pression.", lvl: 2 },
      { q: "Si le geste est difficile à 10 m, on…", c: ["reste à faible profondeur jusqu’à ce qu’il soit facile", "descend pour s’habituer", "arrête le binôme", "change de ligne"], a: 0, e: "On n’ajoute de la profondeur que quand le geste est maîtrisé.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-mouthfill", "ap-mouthfill", "Apprendre le mouthfill par paliers", "Deux apnéistes · ligne de 15 m · moniteur", [
    [0, 0, "À sec", "Camille apprend d’abord assise, avec son moniteur, à stocker de l’air dans la bouche en restant détendue."],
    [4, 5, "À 5 m", "Elle teste le geste à faible profondeur : l’équilibrage passe sans difficulté."],
    [7, 10, "À 10 m", "Le geste est facile : elle monte de quelques mètres, toujours sous le regard de son moniteur.", "ok"]
  ], ["Mouthfill : technique avancée, encadrée.", "À sec puis paliers.", "On n’ajoute de la profondeur qu’avec un geste facile."]);

  C.module({
    id: "ap-mental", world: "ap-a4", depth: "−40 m", icon: "brain",
    title: "Le mental de l’apnéiste", sub: "Stress, relaxation, visualisation, peur",
    essentiel: V + `
<p>La peur, le stress et la pression de « bien faire » consomment de l’oxygène. Un apnéiste profond <b>se prépare mentalement</b> autant que physiquement.</p>
<ul><li><b>Relaxation</b> : respiration calme, relâchement progressif.</li><li><b>Visualisation</b> : on « voit » la descente, la plaque, la remontée avant d’y aller.</li><li><b>Peur</b> : on l’écoute, on ne la nie pas ; une peur forte justifie de s’arrêter.</li><li><b>Confiance</b> : elle vient de la préparation et du binôme.</li></ul>`,
    approfondir: `
<h3>La routine d’avant apnée</h3>
<p>Une routine fixe aide : respirer, relâcher épaules et mâchoire, se rappeler le plan, s’engager. Le même enchaînement à chaque fois rassure.</p>
${ex("Exemple", "Avant de descendre, Camille ferme les yeux, passe mentalement chaque mètre de la ligne, repère l’endroit où elle équilibrera, la plaque, la remontée. Elle se sent préparée et détendue.")}
<h3>Accepter d’annuler</h3>
<p>Un sentiment de malaise, une mauvaise nuit, un doute : « pas aujourd’hui » est une décision de bon apnéiste, pas un échec.</p>`,
    memo: [["Visualiser", "Imaginer la descente avant de la faire."], ["Annuler", "Un bon apnéiste sait dire « pas aujourd’hui »."]],
    moniteur: ["Quelle routine mentale me conseilles-tu ?", "Comment gérer la peur de la profondeur ?"],
    quiz: [
      { q: "Pourquoi le stress est-il un problème en apnée ?", c: ["Il consomme de l’oxygène", "Il fait flotter plus haut", "Il rend la ligne plus lourde", "Il chauffe l’eau"], a: 0, e: "Un corps tendu consomme plus d’oxygène." },
      { q: "À quoi sert la visualisation ?", c: ["À préparer mentalement la descente", "À remplacer l’entraînement physique", "À éviter la surveillance", "À gonfler les poumons"], a: 0, e: "On répète mentalement chaque étape." },
      { q: "Une peur forte avant la descente : on…", c: ["l’écoute et on accepte d’arrêter", "la nie et on descend", "descend plus vite", "plonge seul"], a: 0, e: "La peur est une information, pas une faiblesse." },
      { q: "Que signifie « pas aujourd’hui » ?", c: ["Une décision de prudence", "Un échec", "Une faute", "Un oubli"], a: 0, e: "Annuler est une bonne décision." },
      { q: "Pourquoi une routine fixe est-elle utile ?", c: ["Elle rassure et automatise la préparation", "Elle rallonge la séance", "Elle réchauffe l’eau", "Elle remplace le lest"], a: 0, e: "La même séquence calme l’esprit.", lvl: 2 },
      { q: "D’où vient la confiance d’un apnéiste profond ?", c: ["De la préparation et du binôme", "Du hasard", "D’une seule performance", "D’une bouteille de secours"], a: 0, e: "La confiance se construit par la préparation.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-mental", "ap-mental", "Visualiser avant de descendre", "Deux apnéistes · bateau · ligne de 40 m", [
    [0, 0, "Sur le bateau", "Camille ferme les yeux et visualise toute la descente : oreilles, plaque, remontée."],
    [3, 0, "Un doute", "Elle ressent une tension inhabituelle et en parle franchement à Sacha.", "warn"],
    [5, 0, "Décision", "Ils décident de reporter la descente profonde et de faire un travail doux à faible profondeur.", "ok"]
  ], ["Relaxation et visualisation.", "Écouter sa peur.", "Savoir dire « pas aujourd’hui »."]);

  C.module({
    id: "ap-secu-profonde", world: "ap-a4", depth: "−40 m", icon: "users",
    title: "La sécurité en profondeur", sub: "Rôles, communication, retard de remontée",
    essentiel: V + `
<p>À 40 m, la sécurité est <b>organisée</b>. Chacun a un rôle précis :</p>
<ul><li><b>Apnéiste</b> : plonge selon le plan.</li><li><b>Sécurité en profondeur</b> : descend à la rencontre à une profondeur convenue.</li><li><b>Surface</b> : surveille ligne et temps, alerte.</li><li><b>Responsable</b> : décide, annule, déclenche le plan d’urgence.</li></ul>
<p>On convient à l’avance du <b>temps maximal</b>, du <b>signal de retard</b> et de la <b>profondeur de rencontre</b>.</p>
${S}`,
    approfondir: `
${G("ap-plan")}
<h3>Si l’apnéiste est en retard</h3>
<p>Dès que le temps prévu est dépassé de quelques secondes, la sécurité descend. La surface prépare l’oxygène. À l’arrivée, le protocole de surface et les gestes RIFAA sont appliqués.</p>
${ex("Exemple", "Camille doit remonter en 2 min 10. À 2 min 25 elle n’est pas là : Sacha descend le long de la ligne, la rencontre à 18 m, l’accompagne ; en surface, elle fait un OK clair.")}
<h3>Après la séance</h3>
<p>Débriefing : temps, sensations, difficultés, décisions. On note ce qui a bien marché et ce qu’on change pour la fois suivante.</p>`,
    memo: [["Retard", "On agit à quelques secondes du temps prévu."], ["Rencontre", "Profondeur convenue avant la séance."]],
    moniteur: ["Quels rôles tenons-nous aujourd’hui ?", "Quel est notre temps maximal et notre signal de retard ?"],
    quiz: [
      { q: "Quand la sécurité descend-elle en cas de retard ?", c: ["Dès que le temps prévu est dépassé de quelques secondes", "Après dix minutes d’attente", "Quand l’apnéiste appelle", "Au signal du public"], a: 0, e: "Chaque seconde compte : on agit vite." },
      { q: "Que prépare la surface pendant ce temps ?", c: ["L’oxygène et le matériel de secours", "Un repas", "Le lest", "Un nouveau plan"], a: 0, e: "On anticipe la prise en charge." },
      { q: "Qui tranche si la séance profonde est annulée ?", c: ["Le responsable de séance", "Le public", "L’apnéiste seul", "Le premier arrivé"], a: 0, e: "Une seule voix décide, pour éviter les hésitations." },
      { q: "Pourquoi convenir d’une profondeur de rencontre ?", c: ["Pour que la sécurité sache où intervenir", "Pour gagner du lest", "Pour changer de ligne", "Pour compter les mètres"], a: 0, e: "Chacun sait où et quand se retrouver." },
      { q: "Que fait-on à l’arrivée en surface après un retard ?", c: ["Protocole de surface, puis gestes RIFAA si besoin", "Rien de plus", "Nouvelle descente", "Retour au port sans rien dire"], a: 0, e: "On applique le protocole et on surveille.", lvl: 2 },
      { q: "Que fait-on pendant le débriefing de fin de séance ?", c: ["À ajuster la séance suivante", "À désigner un coupable", "À oublier l’incident", "À raccourcir la séance"], a: 0, e: "On apprend de chaque séance.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-secu-profonde", "ap-secu-profonde", "Un retard de remontée", "Équipe de quatre · bateau · ligne de 40 m", [
    [0, 0, "Briefing", "Le responsable annonce le plan : temps maximal 2 min 10, sécurité à 18 m, surface chronomètre."],
    [4, 40, "Au fond", "Camille atteint la plaque à 40 m et entame sa remontée."],
    [6, 18, "Retard", "À 2 min 25, Camille n’est pas là : Sacha descend, la rencontre à 18 m et l’accompagne vers la surface.", "warn"],
    [9, 0, "En surface", "Camille fait un OK clair et dit « ça va » ; l’équipe applique le protocole et note l’incident au débriefing.", "ok"]
  ], ["Rôles clairs : apnéiste, sécurité, surface, responsable.", "Retard : on agit en quelques secondes.", "Débriefing après chaque séance."]);

  C.addCards([
    { id: "ap-c29", m: "ap-physio3", f: "Rôle de la rate ?", b: "Libère des globules rouges pendant l’apnée." },
    { id: "ap-c30", m: "ap-frenzel", f: "Frenzel ?", b: "Langue et gorge comme piston : équilibrer avec peu d’air." },
    { id: "ap-c31", m: "ap-ligne", f: "CWT / FIM ?", b: "Poids constant sans traction / immersion libre en se tirant sur la ligne." },
    { id: "ap-c32", m: "ap-mouthfill", f: "Mouthfill ?", b: "Air stocké dans la bouche pour équilibrer en grande profondeur." },
    { id: "ap-c33", m: "ap-mental", f: "Un bon apnéiste sait dire… ?", b: "« Pas aujourd’hui »." },
    { id: "ap-c34", m: "ap-secu-profonde", f: "Retard de remontée ?", b: "La sécurité descend dès quelques secondes de retard." }
  ]);
  C.addGlossary([
    { id: "ap-fim", t: "FIM", d: "Free Immersion : descente et remontée en se tirant sur la ligne, sans palmes ni lest changeant.", m: "ap-ligne", art: "flag" },
    { id: "ap-mouthf", t: "Mouthfill", d: "Technique avancée : stocker de l’air dans la bouche pour équilibrer les oreilles en grande profondeur.", m: "ap-mouthfill", art: "gauge" },
    { id: "ap-tag", t: "Plaque (tag)", d: "Repère fixé à la profondeur visée sur la ligne pour prouver la descente.", m: "ap-ligne", art: "target" }
  ]);
})();
