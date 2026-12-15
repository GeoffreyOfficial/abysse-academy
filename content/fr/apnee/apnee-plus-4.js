/* Abysse Academy 2.57.1 · APNÉE · audit de couverture : 6 thèmes manquants (réglementation, vivant, disciplines,
   préparation, gaz et pressions partielles, apnée et bouteille). Contenu issu de sources publiques : À FAIRE VALIDER par un moniteur d'apnée. */
(function () {
  "use strict";
  const C = AA.content, V = C.apnee.valid, S = C.apnee.safe, D = C.dgb || {};
  const G = id => `<figure data-diagram="${id}"></figure>`;
  const ex = (t, h) => `<div class="callout ex"><span class="eyebrow">${t}</span>${h}</div>`;
  const out = {};
  if (D.flow) {
    out["ap-syncope-remontee"] = () => D.flow([["À la descente", "La pression monte : l’oxygène des poumons est « tassé » et reste disponible."], ["Au fond", "L’oxygène est consommé, mais la pression le maintient dans le sang."], ["À la remontée", "La pression baisse vite : l’oxygène disponible chute, surtout près de la surface."], ["Derniers mètres", "Le risque de syncope est maximal : on reste surveillé jusqu’au protocole de surface."]], "Pourquoi la syncope survient surtout à la fin de la remontée.");
    out["ap-disciplines"] = () => D.flow([["Statique (STA)", "Immobile, visage dans l’eau : durée."], ["Dynamique (DYN, DNF)", "Distance sous l’eau, avec ou sans palmes."], ["Poids constant (CWT, CNF)", "Profondeur, avec ou sans palmes, en remontant par ses propres moyens."], ["Immersion libre (FIM)", "Profondeur en se tirant sur la ligne."]], "Les disciplines d’apnée : durée, distance, profondeur.");
    out["ap-signalisation"] = () => D.flow([["Avant : prévenir", "Bouée visible, zone dégagée, club ou capitainerie informés."], ["Pendant : signaler", "La bouée reste au-dessus de l’apnéiste ; un équipier la surveille."], ["Si problème : alerter", "112, CROSS (196 en mer) ou VHF canal 16."], ["Après : ranger", "On relève la bouée, on compte les équipiers."]], "Réglementation et alerte : prévenir, signaler, alerter.");
  }
  if (C.addDiagrams) C.addDiagrams(out);

  /* ================= A1 ================= */
  C.module({
    id: "ap-reglement", world: "ap-a1", depth: "−6 m", icon: "shield",
    title: "Règles, responsabilité et signalisation", sub: "Certificat, assurance, bouée, zones, alerte en mer",
    essentiel: V + `
<p>Pratiquer l’apnée suppose quelques <b>règles simples</b> qui protègent l’apnéiste et les autres usagers de la mer.</p>
<ul><li><b>Certificat médical</b> : délivré par un médecin, à jour, avant de s’inscrire en club.</li><li><b>Licence et assurance</b> : elles couvrent les accidents de pratique et la responsabilité civile.</li><li><b>Bouée de signalisation</b> : elle signale la présence d’un apnéiste aux bateaux, surtout hors des zones de baignade.</li><li><b>Zones</b> : on évite chenaux, mouillages et ports ; on respecte les zones balisées et les interdictions locales.</li></ul>
${G("ap-signalisation")}
<p>En mer, <b>on alerte</b> par le <b>112</b>, par le <b>196</b> (CROSS, secours en mer) ou par la <b>VHF canal 16</b>.</p>
${S}`,
    approfondir: `
<h3>Qui est responsable de quoi ?</h3>
<p>Chaque apnéiste reste <b>responsable de sa propre sécurité</b> et de celle de son binôme. Le moniteur ou le responsable de séance organise et surveille, mais il ne peut pas plonger à la place de chacun. Savoir dire « non, pas aujourd’hui » est une compétence.</p>
${ex("Exemple", "Le club prévoit une séance en mer, mais la houle se lève et la visibilité chute. Le responsable annule : c’est une décision de sécurité, pas un échec.")}
<h3>Une bouée ne protège pas tout</h3>
<p>La bouée <b>aide</b> les bateaux à voir l’apnéiste, mais elle ne remplace ni la surveillance, ni la prudence. Un bateau qui passe vite peut ne pas la voir : on garde un œil sur l’eau.</p>
<h3>Avant l’alerte, savoir où l’on est</h3>
<p>Un message d’alerte clair donne <b>la position</b> (plage, repère, GPS), le nombre de personnes, l’état de la victime et ce qui est déjà fait. Sans position, les secours perdent un temps précieux.</p>`,
    memo: [["Certificat", "Un certificat médical à jour avant la pratique."], ["Bouée", "Elle signale l’apnéiste, elle ne remplace pas la surveillance."], ["Alerte", "112, 196 en mer, VHF 16."]],
    moniteur: ["Quelle assurance couvre mon apnée en mer ?", "Quelles zones sont interdites près de notre site ?"],
    quiz: [
      { q: "Quel numéro permet d’alerter les secours en mer ?", c: ["Le 196 (CROSS)", "Le 3636 du club", "Le 118 des commerces", "Le 17 de la plage"], a: 0, e: "Le 196 joint le CROSS, qui coordonne les secours en mer ; la VHF 16 et le 112 existent aussi." },
      { q: "À quoi sert la bouée de signalisation ?", c: ["À signaler l’apnéiste aux bateaux", "À remplacer le lest", "À fournir de l’air sous l’eau", "À mesurer la profondeur"], a: 0, e: "Elle rend l’apnéiste visible ; elle n’apporte ni air ni lest." },
      { q: "Pourquoi un certificat médical est-il demandé avant l’apnée ?", c: ["Pour vérifier l’absence de contre-indication", "Pour obtenir un lest gratuit", "Pour remplacer le binôme", "Pour choisir son masque"], a: 0, e: "Le médecin cherche une contre-indication cardiaque, de l’oreille ou respiratoire avant l’effort.", lvl: 2 },
      { q: "Quelle zone évite-t-on pour s’entraîner en mer ?", c: ["Les chenaux et mouillages fréquentés", "Une crique calme et dégagée", "Une zone proche du club", "Une zone surveillée et balisée"], a: 0, e: "Les bateaux y passent : le risque de collision y est le plus élevé." },
      { q: "Qui est responsable de la sécurité d’un apnéiste ?", c: ["Lui-même et son binôme, avec le responsable de séance", "Le moniteur à la place de chacun", "Uniquement le bateau voisin", "Personne en particulier"], a: 0, e: "La responsabilité est partagée ; chacun reste vigilant.", lvl: 2 },
      { q: "Un message d’alerte efficace contient d’abord…", c: ["la position, l’état de la victime et ce qui est fait", "le nom du club et sa date de création", "la météo de la veille", "la marque du matériel"], a: 0, e: "Sans position et sans état de la victime, les secours ne peuvent pas agir vite.", lvl: 2 },
      { q: "Que fait un responsable de séance si la houle se lève et que la visibilité chute ?", c: ["Il annule ou reporte la séance", "Il demande de descendre plus vite", "Il retire la bouée", "Il laisse faire chacun seul"], a: 0, e: "Annuler, c’est choisir la sécurité.", lvl: 3 }
    ]
  });
  C.apnee.situ("ap-situ-reglement", "ap-reglement", "La houle se lève", "Club · séance en mer · bouée et zone dégagée", [
    [0, 0, "Avant la séance", "Le responsable vérifie la bouée, la zone dégagée et les certificats médicaux à jour."],
    [3, 0, "Les conditions changent", "La houle se lève et la visibilité chute : le responsable décide d’annuler la séance en mer."],
    [6, 0, "Un bateau approche", "Un bateau passe près de la bouée : l’équipier de surface alerte et rappelle l’apnéiste.", "ok"]
  ], ["Certificat médical à jour.", "La bouée signale, elle ne remplace pas la surveillance.", "Alerte : 112, 196 en mer, VHF 16."]);

  C.module({
    id: "ap-vivant", world: "ap-a1", depth: "−6 m", icon: "turtle",
    title: "Faune, flore et respect du vivant", sub: "Méduses, oursins, poissons venimeux, gestes à éviter",
    essentiel: V + `
<p>En apnée, on est <b>un invité</b> dans le milieu marin : on regarde sans toucher et on évite les contacts qui blessent l’animal ou l’apnéiste.</p>
<ul><li><b>Méduses</b> : piqûres douloureuses ; on évite les zones où elles abondent.</li><li><b>Oursins et poissons venimeux</b> (rascasse, vive) : on ne pose ni mains ni palmes sur le fond.</li><li><b>Herbiers et coraux</b> : fragiles ; on ne s’y appuie pas.</li><li><b>Aucun nourrissage</b> ni poursuite d’un animal.</li></ul>
<p>Après un contact urticant, on <b>rince à l’eau de mer</b>, on retire sans frotter et on consulte si un malaise apparaît.</p>
${S}`,
    approfondir: `
<h3>Pourquoi on ne frotte pas</h3>
<p>Frotter une piqûre de méduse fait éclater les cellules urticantes restées sur la peau et <b>aggrave</b> la douleur. Rincer à l’eau de mer et retirer délicatement les filaments est le bon réflexe ; l’eau douce peut les faire éclater aussi.</p>
${ex("Exemple", "Inès sent une brûlure au bras en remontant. Elle sort, rince à l’eau de mer, retire les filaments avec une carte plastique et demande l’avis du responsable de séance.")}
<h3>Les aires protégées</h3>
<p>Certaines zones sont des <b>aires marines protégées</b> : règles de plongée, de mouillage, de pêche. On s’informe avant l’eau ; l’ignorer peut coûter une amende et surtout abîmer le milieu.</p>
<h3>Le bon réflexe en bas</h3>
<p>Le poids de la combinaison et le lestage évitent de racler le fond : <b>flotter neutre</b> au-dessus de l’herbier protège le vivant.</p>`,
    memo: [["Regarder, pas toucher", "On observe sans poser ni main ni palme."], ["Piqûre", "Rincer à l’eau de mer, retirer sans frotter."]],
    moniteur: ["Quelles espèces à risque sur notre site ?", "Comment m’informer sur les aires protégées ?"],
    quiz: [
      { q: "Après une piqûre de méduse, que fait-on en premier ?", c: ["Rincer à l’eau de mer et retirer sans frotter", "Frotter vivement avec du sable", "Rincer à l’eau douce chaude", "Plonger plus profond"], a: 0, e: "Frotter aggrave : les cellules urticantes éclatent." },
      { q: "Pourquoi évite-t-on de poser les mains sur le fond ?", c: ["Oursins et poissons venimeux s’y cachent", "Le fond est toujours froid", "Le fond détecte le lest", "Le fond fait remonter"], a: 0, e: "Oursins, rascasses et vives blessent ; on observe sans toucher." },
      { q: "Quel est le bon comportement face à un animal curieux ?", c: ["Le regarder sans le toucher ni le poursuivre", "Le nourrir pour qu’il reste", "L’attraper pour une photo", "Lui bloquer le passage"], a: 0, e: "Le milieu appartient aux animaux ; on s’en tient à l’observation." },
      { q: "Qu’est-ce qu’une aire marine protégée ?", c: ["Une zone aux règles spécifiques à respecter", "Une zone réservée aux compétitions", "Une zone sans aucun poisson", "Une zone réservée aux bateaux"], a: 0, e: "Plongée, mouillage et pêche y sont encadrés.", lvl: 2 },
      { q: "Comment protège-t-on l’herbier pendant une apnée ?", c: ["En restant neutre au-dessus sans le racler", "En s’appuyant dessus pour souffler", "En y ancrant la bouée", "En le coupant pour passer"], a: 0, e: "Un bon lestage évite de toucher le fond.", lvl: 2 },
      { q: "Quelle est la bonne conduite si un malaise apparaît après une piqûre ?", c: ["Sortir de l’eau et alerter le responsable", "Continuer la séance en silence", "Appliquer de l’eau douce chaude seule", "Rester seul à l’eau"], a: 0, e: "Un malaise après une piqûre justifie un avis médical.", lvl: 3 }
    ]
  });
  C.apnee.situ("ap-situ-vivant", "ap-vivant", "Une brûlure en remontant", "Lagon · apnéiste et binôme · méduses", [
    [0, 0, "Une brûlure au bras", "En remontant, l’apnéiste sent une brûlure : une méduse a laissé des filaments sur sa peau."],
    [3, 0, "Le bon geste", "Il sort, rince à l’eau de mer, retire les filaments sans frotter et prévient le responsable."],
    [6, 0, "Respecter le milieu", "Il évite de s’appuyer sur le fond ou l’herbier et continue d’observer sans toucher.", "ok"]
  ], ["Regarder, pas toucher.", "Rincer à l’eau de mer, sans frotter.", "Un malaise justifie un avis médical."]);

  /* ================= A2 ================= */
  C.module({
    id: "ap-disciplines", world: "ap-a2", depth: "−10 m", icon: "trophy",
    title: "Les disciplines d’apnée", sub: "Statique, dynamique, poids constant, immersion libre, règles de compétition",
    essentiel: V + `
<p>L’apnée se pratique sous plusieurs formes, chacune avec <b>ses risques et son protocole</b>.</p>
${G("ap-disciplines")}
<ul><li><b>STA</b> (statique) : durée, immobile, visage dans l’eau.</li><li><b>DYN</b> (dynamique avec palmes) et <b>DNF</b> (sans palmes) : distance en piscine.</li><li><b>CWT</b> (poids constant avec palmes), <b>CNF</b> (sans palmes) et <b>FIM</b> (en se tirant sur la ligne) : profondeur.</li></ul>
<p>En compétition, le <b>protocole de surface</b> valide la performance : signe OK, « I’m OK » dans les 15 secondes. Un juge donne un <b>carton blanc</b> (validé) ou <b>rouge</b> (non validé) selon le respect du protocole.</p>
${S}`,
    approfondir: `
<h3>Pourquoi tant de formes ?</h3>
<p>Chaque discipline entraîne un aspect : <b>la durée</b> (tolérance au CO₂ et à l’hypoxie), <b>la distance</b> (technique de palmage et économie d’énergie), <b>la profondeur</b> (équilibrage, narcose, remontée). Un débutant commence par la statique et la dynamique en piscine, avec un binôme à côté.</p>
${ex("Exemple", "En DYN, Léa vise 50 m sans forcer. Son binôme la suit en surface et la récupère à la sortie. Elle respecte la règle : jamais seule, même en piscine.")}
<h3>Le protocole, un filet de sécurité</h3>
<p>Le protocole de surface existe pour <b>détecter vite une LMC ou une syncope</b> : un signe OK clair, la parole, et la surveillance par le binôme. Un carton rouge ne sanctionne pas l’apnéiste : il signale une performance non validée ou un protocole non respecté.</p>`,
    memo: [["STA, DYN, CWT", "Durée, distance, profondeur."], ["Protocole", "Signe OK et « I’m OK » dans les 15 s."], ["Jamais seul", "Même en piscine, un binôme surveille."]],
    moniteur: ["Quelle discipline me conseilles-tu pour commencer ?", "Quelle différence entre DNF et DYN ?"],
    quiz: [
      { q: "Que mesure la discipline statique (STA) ?", c: ["La durée de l’apnée immobile", "La distance sous l’eau", "La profondeur atteinte", "La vitesse de nage"], a: 0, e: "STA mesure la durée, immobile." },
      { q: "Quelle différence entre DYN et DNF ?", c: ["Avec palmes ou sans palmes", "Mer ou piscine", "Jour ou nuit", "Équipée ou non équipée en gilet"], a: 0, e: "DYN avec palmes, DNF sans palmes." },
      { q: "Que signifie CWT ?", c: ["Poids constant avec palmes", "Plongée libre sans lest", "Statique en eau froide", "Dynamique avec masque"], a: 0, e: "CWT : profondeur, palmes, en remontant par ses propres moyens." },
      { q: "Quel est le rôle du protocole de surface ?", c: ["Détecter vite une LMC ou une syncope", "Chronométrer le lest", "Choisir la discipline suivante", "Remplacer le binôme"], a: 0, e: "Le signe OK et la parole montrent que l’apnéiste va bien.", lvl: 2 },
      { q: "Pourquoi commence-t-on par la statique et la dynamique en piscine ?", c: ["On apprend avec un binôme, sans profondeur", "Elles se pratiquent sans surveillance", "La mer est toujours plus froide", "Elles n’ont pas de protocole"], a: 0, e: "La piscine permet de progresser avec peu de risques.", lvl: 2 },
      { q: "Qu’indique un carton rouge en compétition ?", c: ["Une performance non validée", "Une performance validée", "Un record du monde", "Un changement de binôme"], a: 0, e: "Rouge : protocole non respecté ou performance invalidée.", lvl: 3 }
    ]
  });
  C.apnee.situ("ap-situ-disciplines", "ap-disciplines", "Une première dynamique en piscine", "Piscine · apnéiste et binôme · couloir de 50 m", [
    [0, 0, "Choisir la discipline", "Léa débute : elle choisit la dynamique avec palmes plutôt que la profondeur."],
    [3, 0, "Binôme à côté", "Son binôme la suit en surface et vérifie le signe OK à l’arrivée."],
    [6, 0, "Protocole de surface", "Elle dit « I’m OK » dans les 15 secondes : le protocole est respecté.", "ok"]
  ], ["STA, DYN, CWT : durée, distance, profondeur.", "Jamais seul, même en piscine.", "Protocole : signe OK, « I’m OK »."]);

  C.module({
    id: "ap-prepa", world: "ap-a2", depth: "−10 m", icon: "timer",
    title: "Préparer sa séance et progresser", sub: "Échauffement, ventilation, repos entre apnées, progression et journal",
    essentiel: V + `
<p>Une bonne séance commence <b>avant l’eau</b> : échauffement, respiration, repos suffisants, progression raisonnable.</p>
<ol><li><b>Échauffement</b> : marche, mobilité des épaules et du thorax, étirements doux.</li><li><b>Ventilation calme</b> : respirer lentement par le ventre, sans hyperventiler.</li><li><b>Apnées en progression</b> : on commence facile, on monte par paliers.</li><li><b>Repos</b> entre deux apnées : au moins <b>2 fois la durée</b> de l’apnée précédente.</li></ol>
<p>Un <b>journal</b> (durée, ressenti, conditions) aide à progresser sans forcer. Si un jour on est fatigué, on <b>diminue</b> : la marge compte plus que la performance.</p>
${S}`,
    approfondir: `
<h3>Pourquoi ne pas augmenter vite ?</h3>
<p>Une progression de <b>5 à 10 % par séance</b> laisse au corps le temps de s’adapter. Les syncopes arrivent surtout quand on cherche à gagner trop vite, ou quand le repos est trop court.</p>
${ex("Exemple", "Marc note : 1 min 40 sans effort, 2 min 00 avec contractions. Il garde 1 min 40 pour la séance et vise 1 min 45 la semaine suivante.")}
<h3>Échauffer le corps et la tête</h3>
<p>Un thorax souple et un diaphragme relâché limitent les contractions précoces. <b>Respirer par le ventre</b> puis par la poitrine remplit les poumons sans forcer, sans hyperventilation.</p>
<h3>Récupérer entre deux séances</h3>
<p>Le sommeil, l’hydratation et un repas léger aident à récupérer. On évite l’alcool la veille et les apnées en cas de fatigue importante ou de maladie.</p>`,
    memo: [["Repos", "Au moins deux fois la durée de l’apnée."], ["Progression", "Par petits paliers, jamais d’un coup."], ["Journal", "Noter durée, ressenti et conditions."]],
    moniteur: ["Quel échauffement me conseilles-tu ?", "Comment organiser mes apnées sur 4 semaines ?"],
    quiz: [
      { q: "Quel repos prévoit-on entre deux apnées ?", c: ["Au moins deux fois la durée de l’apnée", "Un repos réduit à chaque apnée", "Dix secondes de pause", "Le temps d’une gorgée d’eau"], a: 0, e: "Un repos court laisse le CO₂ s’accumuler." },
      { q: "À quoi sert la ventilation calme avant l’apnée ?", c: ["À se détendre sans hyperventiler", "À gonfler les poumons au maximum", "À vider l’air des poumons", "À retenir son souffle plus longtemps"], a: 0, e: "On respire calmement, sans hyperventilation dangereuse." },
      { q: "Pourquoi progresse-t-on par petits paliers ?", c: ["Le corps a besoin de temps pour s’adapter", "Le lest finit par s’alléger", "Le masque s’ajuste mieux", "La mer se réchauffe"], a: 0, e: "Une progression trop rapide augmente le risque de syncope." },
      { q: "À quoi sert un journal d’apnée ?", c: ["À suivre ressenti et conditions pour progresser", "À remplacer le binôme", "À corriger les erreurs d’équilibrage", "À choisir son matériel"], a: 0, e: "Noter permet d’adapter sans forcer.", lvl: 2 },
      { q: "Que fait-on un jour de grande fatigue ?", c: ["On réduit ou on renonce aux apnées", "On double les apnées", "On supprime le repos", "On allonge la durée sans échauffement"], a: 0, e: "La marge de sécurité diminue avec la fatigue.", lvl: 2 },
      { q: "Quel pourcentage d’augmentation reste raisonnable d’une séance à l’autre ?", c: ["Environ 5 à 10 %", "Environ 50 %", "Environ 100 %", "Environ 200 %"], a: 0, e: "Une hausse modérée évite d’outrepasser sa marge.", lvl: 3 }
    ]
  });
  C.apnee.situ("ap-situ-prepa", "ap-prepa", "Une séance sans forcer", "Piscine · apnéiste et binôme · échauffement et apnées", [
    [0, 0, "Échauffement", "Marc mobilise ses épaules et son thorax, puis respire calmement par le ventre."],
    [3, 0, "Repos suffisant", "Entre deux apnées, il laisse au moins deux fois la durée de l’apnée précédente."],
    [6, 0, "Journal et prudence", "Il note durée et ressenti, et garde sa marge : il ne cherche pas à battre son temps.", "ok"]
  ], ["Repos : au moins deux fois l’apnée.", "Progression par petits paliers.", "Noter pour progresser sans forcer."]);

  /* ================= A3 ================= */
  C.module({
    id: "ap-gaz", world: "ap-a3", depth: "−20 m", icon: "lungs",
    title: "Gaz, pressions partielles et syncope de remontée", sub: "Dalton, oxygène, CO₂, hyperventilation, fin de remontée",
    essentiel: V + `
<p>L’air contient environ <b>21 % d’oxygène</b>. À la surface, l’oxygène exerce une <b>pression partielle</b> d’environ 0,21 bar. En descendant, la pression absolue augmente et la pression partielle d’oxygène dans les poumons comprimés aussi (<b>loi de Dalton</b>).</p>
${G("ap-syncope-remontee")}
<p>À la remontée, la pression baisse vite : la <b>pression partielle d’oxygène chute</b> et le cerveau peut manquer d’oxygène. C’est pourquoi la <b>syncope de remontée</b> survient surtout dans les derniers mètres.</p>
<p>L’<b>hyperventilation</b> fait baisser le CO₂ mais n’ajoute presque pas d’oxygène : elle retarde l’envie de respirer et <b>masque le danger</b>.</p>
${S}`,
    approfondir: `
<h3>Un calcul simple</h3>
<p>À 10 m, la pression absolue vaut 2 bar. La pression partielle d’oxygène dans les poumons comprimés est donc d’environ 0,21 × 2 = <b>0,42 bar</b> : elle reste correcte. À la remontée, elle redescend vers 0,21 bar puis plus bas si l’oxygène a été consommé : <b>le risque est en haut</b>, pas en bas.</p>
${ex("Exemple", "À 20 m, la pression absolue est de 3 bar : 0,21 × 3 = 0,63 bar d’oxygène. Après 2 min d’apnée, l’oxygène consommé réduit cette valeur. En arrivant près de la surface, la pression partielle tombe sous le seuil de conscience.")}
<h3>Pourquoi l’hyperventilation trompe</h3>
<p>Le besoin de respirer est déclenché par le <b>CO₂</b>. Si on hyperventile, le CO₂ baisse, on ne ressent plus l’envie de respirer… alors que l’oxygène est déjà bas : <b>le signal d’alarme est coupé</b>.</p>
<h3>Narcose et azote en apnée</h3>
<p>En apnée profonde, la quantité d’azote reste faible ; la narcose existe surtout dans les profondeurs extrêmes. Elle peut troubler le jugement : le binôme reste vigilant.</p>`,
    memo: [["Dalton", "Pression partielle = pourcentage du gaz × pression absolue."], ["Syncope de remontée", "Risque maximal dans les derniers mètres."], ["Hyperventilation", "Coupe l’alarme du CO₂, pas d’oxygène en plus."]],
    moniteur: ["Peux-tu refaire le calcul de pression partielle ?", "Comment surveiller la fin de remontée ?"],
    quiz: [
      { q: "Quelle est la pression partielle d’oxygène de l’air à la surface ?", c: ["Environ 0,21 bar", "Environ 2,1 bar", "Environ 21 bar", "Environ 0,021 bar"], a: 0, e: "21 % de 1 bar donne 0,21 bar." },
      { q: "Pourquoi la syncope de remontée survient-elle dans les derniers mètres ?", c: ["La pression baisse et l’oxygène disponible chute", "Le lest devient trop léger", "Le masque se remplit d’eau", "La bouée gêne la nage"], a: 0, e: "À la remontée, la pression partielle d’oxygène tombe vite." },
      { q: "Pourquoi l’hyperventilation est-elle dangereuse ?", c: ["Elle coupe l’alarme du CO₂ sans ajouter d’oxygène", "Elle remplit les poumons de CO₂", "Elle refroidit le sang", "Elle ralentit le cœur trop fort"], a: 0, e: "Le besoin de respirer est retardé alors que l’oxygène reste bas.", lvl: 2 },
      { q: "Quelle est la pression partielle d’oxygène d’un air à 21 % à 20 m (3 bar absolus) ?", c: ["Environ 0,63 bar", "Environ 0,21 bar", "Environ 2,1 bar", "Environ 6,3 bar"], a: 0, e: "0,21 × 3 = 0,63 bar.", lvl: 2 },
      { q: "Pourquoi surveille-t-on l’apnéiste jusqu’à la sortie complète de l’eau ?", c: ["Le risque de syncope reste élevé près de la surface", "L’apnéiste doit être pesé", "La bouée risque de couler", "Le lest doit être récupéré"], a: 0, e: "Le protocole de surface couvre le moment le plus à risque.", lvl: 2 },
      { q: "Que peut-on dire de la narcose en apnée ?", c: ["Elle apparaît surtout en profondeur extrême", "Elle n’existe jamais", "Elle remplace la syncope", "Elle guérit l’hyperventilation"], a: 0, e: "Elle reste rare mais peut troubler le jugement.", lvl: 3 }
    ]
  });
  C.apnee.situ("ap-situ-gaz", "ap-gaz", "La fin de remontée", "Grand bleu · apnéiste, binôme et bouée · remontée de 20 m", [
    [0, 0, "Remontée détendue", "L’apnéiste remonte de 20 m ; la pression baisse et l’oxygène disponible diminue."],
    [3, 0, "Derniers mètres", "Près de la surface, le risque de syncope est maximal : le binôme garde l’œil sur lui."],
    [6, 0, "Protocole de surface", "Il fait le signe OK et dit « I’m OK » ; le binôme le surveille encore.", "ok"]
  ], ["Dalton : pression partielle croissante avec la pression.", "La syncope survient dans les derniers mètres.", "L’hyperventilation coupe l’alarme du CO₂."]);

  C.module({
    id: "ap-bouteille", world: "ap-a3", depth: "−20 m", icon: "tank",
    title: "Apnée, bouteille, avion et altitude", sub: "Enchaîner les activités sans accident de décompression",
    essentiel: V + `
<p>Un apnéiste peut aussi plonger en bouteille, mais les <b>règles de décompression</b> s’appliquent différemment.</p>
<ul><li><b>Apnée après bouteille</b> : de l’azote reste dissous dans le corps. Une apnée profonde juste après peut provoquer un accident de décompression.</li><li><b>Bouteille après apnée</b> : possible, mais on reste prudent après une séance fatigante.</li><li><b>Avion et altitude</b> : après des apnées profondes et répétées, on respecte un délai et on demande l’avis du responsable.</li></ul>
<p>On suit <b>le délai conseillé par l’organisme</b> du club et on privilégie le plus long en cas de doute.</p>
${S}`,
    approfondir: `
<h3>Pourquoi l’azote compte aussi en apnée</h3>
<p>Plusieurs apnées profondes et rapprochées chargent le corps en azote, même si chacune est brève. Les <b>intervalles de surface courts</b> aggravent le risque : on parle parfois d’accident de décompression en apnée (« taravana »).</p>
${ex("Exemple", "Pierre vient de faire une plongée bouteille à 25 m. Il veut enchaîner avec de l’apnée profonde dans l’heure. Le moniteur refuse : l’azote dissous augmente le risque.")}
<h3>Quand faire quoi ?</h3>
<p>L’ordre le plus prudent est <b>d’abord l’apnée, puis la bouteille</b> si les apnées sont modérées ; l’inverse demande un délai bien plus long. On suit les consignes du club.</p>
<h3>Avion et altitude</h3>
<p>Après une séance profonde et répétée, prendre l’avion ou monter en altitude trop vite peut déclencher des symptômes (fatigue, douleurs). On attend, on boit, on se repose, et on demande l’avis du responsable.</p>`,
    memo: [["Azote", "Il reste dissous après la bouteille et gêne l’apnée profonde."], ["Délai", "Suivre le délai du club et choisir le plus long en cas de doute."], ["Taravana", "Accident de décompression des apnées répétées."]],
    moniteur: ["Quel délai appliquons-nous entre bouteille et apnée ?", "Et avant de prendre l’avion ?"],
    quiz: [
      { q: "Pourquoi évite-t-on l’apnée profonde juste après une plongée bouteille ?", c: ["Il reste de l’azote dissous dans le corps", "Le masque est encore humide", "Le lest est trop lourd", "La combinaison est mouillée"], a: 0, e: "L’azote dissous augmente le risque d’accident de décompression." },
      { q: "Que désigne le « taravana » ?", c: ["Un accident de décompression d’apnées répétées", "Une technique de palmage", "Un lestage de secours", "Un protocole de surface"], a: 0, e: "Il survient après plusieurs apnées profondes rapprochées." },
      { q: "Quel intervalle de surface limite le risque ?", c: ["Un intervalle long entre les apnées profondes", "Un intervalle de dix secondes", "Un intervalle réduit au minimum", "Un intervalle réduit à chaque apnée"], a: 0, e: "Un repos long laisse l’azote s’éliminer.", lvl: 2 },
      { q: "Avant l’avion après une séance profonde et répétée, que fait-on ?", c: ["On attend et on demande l’avis du responsable", "On prend l’avion tout de suite", "On double les apnées la veille", "On supprime l’hydratation"], a: 0, e: "Un délai prudent limite les symptômes.", lvl: 2 },
      { q: "Quel ordre est le plus prudent entre apnée modérée et bouteille ?", c: ["D’abord l’apnée, puis la bouteille", "D’abord la bouteille profonde, puis l’apnée profonde", "Les deux en même temps", "Peu importe l’ordre"], a: 0, e: "La bouteille laisse de l’azote ; l’inverse demande plus de précautions.", lvl: 3 },
      { q: "Pourquoi suit-on le délai le plus long en cas de doute ?", c: ["Parce qu’un accident de décompression est grave", "Parce que le délai court est interdit", "Parce que le lest change", "Parce que la mer est froide"], a: 0, e: "La prudence prime sur le gain de temps.", lvl: 3 }
    ]
  });
  C.apnee.situ("ap-situ-bouteille", "ap-bouteille", "Enchaîner bouteille et apnée", "Club · plongeur en bouteille et apnéiste · séance du jour", [
    [0, 0, "Après la bouteille", "Pierre sort d’une plongée bouteille à 25 m et veut enchaîner avec une apnée profonde."],
    [3, 0, "Le moniteur refuse", "Le moniteur rappelle l’azote dissous : une apnée profonde juste après est risquée."],
    [6, 0, "Délai long", "Pierre attend, s’hydrate et choisit plutôt une apnée légère plus tard.", "ok"]
  ], ["L’azote reste dissous après la bouteille.", "Suivre le délai du club, le plus long en cas de doute.", "Avion : demander l’avis du responsable."]);
})();
