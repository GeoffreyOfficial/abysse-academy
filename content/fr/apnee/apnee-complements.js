/* Abysse Academy 2.55.1 · APNÉE · compléments des cours existants : Approfondir plus long,
   exemples, schémas, questions supplémentaires (ajoutées à la suite : les identifiants restent stables).
   Contenu rédigé à partir de sources publiques : À FAIRE VALIDER par un moniteur d'apnée. */
(function () {
  "use strict";
  const C = AA.content, G = C.apnee.schema;
  const ex = (t, h) => `<div class="callout ex"><span class="eyebrow">${t}</span>${h}</div>`;

  /* ---------------- Initiation ---------------- */
  C.extend("ap-decouverte", {
    approfondir: `
<h3>Pourquoi on commence en bassin</h3>
<p>Un bassin offre une eau calme, une profondeur connue, un bord toujours proche et un encadrement visible. Les premières séances servent à apprendre <b>à se détendre</b>, à <b>surveiller</b> et à <b>être surveillé</b>, bien avant de chercher un temps ou une distance.</p>
${G("ap-chaine")}
${ex("Exemple", "Séance type d’initiation : échauffement doux à sec, respiration, trois apnées statiques courtes en alternant les rôles, un parcours de dynamique de 10 à 15 m, retour au calme. Aucune performance chiffrée n’est demandée.")}
<h3>Les familles de pratique</h3>
<ul><li><b>Piscine</b> : statique (STA), dynamique avec palmes (DYN) ou sans palmes (DNF).</li><li><b>Mer ou fosse</b> : profondeur sur ligne, avec palmes (CWT), sans palmes (CNF) ou en se tirant sur la ligne (FIM).</li><li><b>Loisir</b> : observation, photo, chasse sous-marine (réglementation et formation à part).</li></ul>
<h3>Ce que les niveaux apportent</h3>
<p>A1 : premiers pas encadrés, jusqu’à environ 6 m. A2 : premier niveau d’autonomie. A3 : environ 20 m. A4 : environ 40 m. Les profondeurs et conditions exactes sont à faire confirmer par ton moniteur.</p>`,
    memo: [["DNF / CNF", "Dynamique ou profondeur sans palmes."], ["Bassin d’abord", "Eau calme, bord proche : on apprend à se détendre avant la performance."]],
    quiz: [
      { q: "Pourquoi commence-t-on l’apnée en bassin ?", c: ["Eau calme, profondeur connue et bord toujours proche", "Parce que la mer est interdite aux débutants", "Parce qu’on y tient plus longtemps", "Pour éviter d’avoir un binôme"], a: 0, e: "Le bassin offre un cadre sûr pour apprendre détente et surveillance." },
      { q: "CWT désigne en mer…", c: ["la descente avec palmes le long d’une ligne", "l’apnée statique au bord", "une table d’entraînement à sec", "le protocole de surface"], a: 0, e: "CWT : poids constant, descente et remontée avec palmes le long de la ligne." },
      { q: "Dans une séance d’initiation, on demande surtout…", c: ["de se détendre et de bien se surveiller", "de battre un record de durée", "de descendre le plus profond possible", "d’enchaîner dix apnées de suite"], a: 0, e: "On vise détente et surveillance, pas la performance chiffrée." }
    ]
  });
  C.extend("ap-respirer", {
    approfondir: `
${G("ap-alarmes")}
<h3>Respirer avant l’apnée : ce qui est utile</h3>
<p>Une bonne préparation tient en trois temps : <b>respirations calmes</b> (ventre puis poitrine), <b>expirations un peu plus longues</b> que les inspirations pour s’apaiser, puis une <b>dernière inspiration ample sans forcer</b>. Aucune série de respirations rapides.</p>
${ex("Exemple", "Léa respire 2 minutes en comptant 4 secondes d’inspiration et 6 d’expiration, garde les épaules lourdes, puis inspire à environ 80 % de sa capacité. Elle sent moins de tension qu’en « gonflant à fond ».")}
<h3>Pourquoi « inspirer à fond » n’est pas le but</h3>
<p>Remplir les poumons à bloc tend le thorax et la nuque : on se crispe, on consomme plus d’oxygène et le réflexe d’immersion est moins efficace. Une inspiration ample mais confortable est meilleure.</p>
<h3>Reprise après l’apnée</h3>
<p>Premières respirations <b>actives mais calmes</b> pour renouveler l’air et éliminer le CO₂, puis retour à une respiration normale. On ne remplace jamais le repos par une hyperventilation.</p>`,
    memo: [["80 %", "Dernière inspiration ample mais confortable."], ["Expirer long", "Une expiration plus longue que l’inspiration apaise."]],
    quiz: [
      { q: "Pourquoi éviter de « gonfler à fond » les poumons avant l’apnée ?", c: ["Le thorax se tend, on se crispe et on consomme plus d’oxygène", "L’air est plus froid à pleins poumons", "Les poumons ne peuvent pas se vider ensuite", "Le masque se remplit d’eau"], a: 0, e: "Une inspiration confortable laisse le corps détendu : moins d’oxygène consommé." },
      { q: "Pour s’apaiser avant l’apnée, on fait plutôt…", c: ["des expirations un peu plus longues que les inspirations", "des inspirations très courtes et rapides", "des blocages successifs de quelques secondes", "des mouvements de bras vigoureux"], a: 0, e: "Une expiration plus longue ralentit le rythme et détend." },
      { q: "À la fin d’une apnée, les premières respirations sont…", c: ["actives mais calmes", "remplacées par une nouvelle apnée", "très rapides pendant une minute", "bloquées quelques secondes"], a: 0, e: "On renouvelle l’air sans s’emballer, puis on revient à une respiration normale." }
    ]
  });

  /* ---------------- A1 ---------------- */
  C.extend("ap-reflexe", {
    approfondir: `
${G("ap-profil")}
<h3>Trois adaptations à connaître</h3>
<ol><li><b>Bradycardie</b> : le cœur ralentit, parfois de 20 à 30 % ; l’oxygène est économisé.</li><li><b>Vasoconstriction périphérique</b> : bras et jambes reçoivent moins de sang, ce qui réserve l’oxygène aux organes vitaux.</li><li><b>Blood shift</b> : en profondeur, du sang afflue vers le thorax et protège les poumons de l’écrasement.</li></ol>
${ex("Exemple", "Deux apnéistes font la même apnée statique : l’un a mouillé le visage et s’est détendu quelques minutes, l’autre a démarré tendu et sec. Le premier ressent des contractions plus tard : son réflexe a mieux joué.")}
<h3>Ce que le réflexe ne fait pas</h3>
<p>Il ne supprime ni le besoin de respirer, ni le risque de syncope. Il aide, il ne protège pas : le binôme reste la règle.</p>`,
    memo: [["Bradycardie", "Le cœur ralentit."], ["Vasoconstriction", "Le sang se concentre vers les organes vitaux."]],
    quiz: [
      { q: "Quel est l’effet de la vasoconstriction périphérique ?", c: ["Le sang est réservé aux organes vitaux", "Les mains deviennent plus chaudes", "Le cœur accélère nettement", "Les poumons se gonflent plus"], a: 0, e: "Bras et jambes reçoivent moins de sang : l’oxygène est gardé pour cœur et cerveau." },
      { q: "Ce que le réflexe d’immersion ne fait pas…", c: ["supprimer le risque de syncope", "ralentir le cœur", "resserrer certains vaisseaux", "économiser l’oxygène"], a: 0, e: "Il aide mais ne protège pas de la syncope : le binôme reste indispensable." },
      { q: "Pourquoi se détendre avant l’apnée aide-t-il le réflexe ?", c: ["Un corps relâché consomme moins d’oxygène et laisse le réflexe agir", "Parce que l’eau devient plus chaude", "Parce que les poumons se vident mieux", "Parce que le masque s’embue moins"], a: 0, e: "Détente et réflexe se renforcent : moins d’oxygène consommé." }
    ]
  });
  C.extend("ap-pression", {
    approfondir: `
${G("ap-volume")}
<h3>Les calculs à savoir faire de tête</h3>
<ul><li>Pression absolue = 1 + profondeur ÷ 10 (en bar, en mer).</li><li>Volume d’un gaz = volume en surface ÷ pression absolue.</li><li>Un ballon de 6 L en surface : 3 L à 10 m, 2 L à 20 m, 1,5 L à 30 m.</li></ul>
${ex("Exemple", "Tes poumons contiennent 6 L à pleine capacité en surface. À 30 m, la pression est de 4 bar : 6 ÷ 4 = 1,5 L. Ils ne font plus que le quart de leur volume, mais ta cage thoracique et le sang qui afflue s’adaptent.")}
<h3>Et le volume résiduel ?</h3>
<p>C’est l’air qui reste après une expiration forcée (souvent autour de 1 à 1,5 L). Quand le volume des poumons s’en approche, le risque de lésion augmente : d’où une progression par petits paliers.</p>`,
    memo: [["Calcul", "Volume = volume en surface ÷ pression absolue."], ["Résiduel", "Air qui reste après une expiration complète."]],
    quiz: [
      { q: "Des poumons de 6 L en surface : quel volume à 20 m (3 bar) ?", c: ["2 L", "3 L", "1,5 L", "6 L"], a: 0, e: "6 ÷ 3 = 2 L." },
      { q: "À 20 mètres sous la surface, quelle pression absolue s’exerce ?", c: ["3 bar", "2 bar", "4 bar", "20 bar"], a: 0, e: "1 + 20 ÷ 10 = 3 bar absolus." },
      { q: "Pourquoi progresse-t-on par petits paliers en profondeur ?", c: ["Le volume pulmonaire se rapproche du volume résiduel, avec un risque de lésion", "Pour économiser du lest", "Parce que la ligne est trop courte", "Pour éviter que le masque se remplisse"], a: 0, e: "Plus on s’approche du volume résiduel, plus le risque augmente : on avance prudemment." }
    ]
  });
  C.extend("ap-oreilles", {
    approfondir: `
${G("ap-oreilles")}
<h3>Pourquoi ça se bloque</h3>
<p>La <b>trompe d’Eustache</b> relie l’oreille moyenne à la gorge. Quand la pression extérieure augmente, elle se <b>ferme comme un clapet</b> : l’air ne passe plus et le tympan est poussé vers l’intérieur. Il faut ouvrir cette trompe avec un geste d’équilibrage <b>avant</b> qu’elle soit verrouillée.</p>
${ex("Exemple", "Sacha descend à 8 m : s’il équilibre à 1 m, 2 m, 4 m puis 6 m, tout passe. S’il attend 5 m pour essayer, la pression a déjà verrouillé la trompe : il doit remonter de 2 m pour la déverrouiller.")}
<h3>Les erreurs courantes</h3>
<ul><li>Souffler <b>très fort</b> : risque pour le tympan et l’oreille interne.</li><li>Plonger enrhumé ou avec le nez bouché.</li><li>Descendre la tête en haut sans technique : l’équilibrage est plus difficile.</li></ul>`,
    memo: [["Trompe d’Eustache", "Relie l’oreille moyenne à la gorge ; se ferme sous la pression."], ["Tôt", "Avant la douleur : sinon la trompe est verrouillée."]],
    quiz: [
      { q: "Que relie la trompe d’Eustache ?", c: ["L’oreille moyenne et la gorge", "Le nez et le masque", "Les poumons et le cœur", "L’oreille externe et le tympan"], a: 0, e: "Elle permet à l’air de passer entre gorge et oreille moyenne." },
      { q: "Pourquoi faut-il équilibrer avant d’avoir mal ?", c: ["Sous la pression, la trompe se verrouille et ne s’ouvre plus", "Parce que la douleur disparaît toute seule", "Parce que le tympan se renforce", "Parce que l’eau refroidit l’oreille"], a: 0, e: "Une fois verrouillée, la trompe s’ouvre difficilement : il faut remonter." },
      { q: "Que faire si la trompe est déjà bloquée à 5 m ?", c: ["Remonter de quelques mètres, puis réessayer doucement", "Descendre plus vite pour passer", "Souffler le plus fort possible", "Retirer le masque"], a: 0, e: "Remonter allège la pression et permet de déverrouiller." }
    ]
  });
  C.extend("ap-binome", {
    approfondir: `
${G("ap-protocole")}
<h3>Ce que le binôme regarde</h3>
<ul><li>Pendant la descente : le rythme, la technique, tout geste inhabituel.</li><li>À la remontée : il se rapproche, reste à portée de main, regarde le visage et la respiration.</li><li>À la surface : il attend le signe OK <b>et</b> « ça va », puis surveille encore environ 30 secondes.</li></ul>
${ex("Exemple", "Camille remonte et fait un « OK » mou, sans parler. Sacha la rattrape aussitôt, la maintient le visage hors de l’eau, la fait respirer : elle était sur le point de perdre connaissance.")}
<h3>Organiser les tours</h3>
<p>On alterne : un apnéiste plonge pendant que l’autre surveille. Pas de deuxième apnée tant que le temps de repos n’est pas écoulé, et on note les temps pour ne pas « s’emballer ».</p>`,
    memo: [["OK + parole", "Les deux sont nécessaires."], ["Tour par tour", "Un plonge, l’autre surveille."]],
    quiz: [
      { q: "Camille fait un « OK » mou sans rien dire. Que fait son binôme ?", c: ["Il la rattrape et la fait respirer, le visage hors de l’eau", "Il considère que tout va bien", "Il lui demande de replonger", "Il attend de voir la suite"], a: 0, e: "Un OK flou ou sans parole doit alerter : on agit tout de suite." },
      { q: "Pourquoi noter les temps de repos ?", c: ["Pour ne pas enchaîner les apnées trop vite", "Pour comparer avec les autres", "Pour remplir un carnet à la fin", "Pour calculer le lestage"], a: 0, e: "Un repos suffisant réduit le risque de syncope." },
      { q: "À quelle distance le binôme se tient-il à la remontée ?", c: ["À portée de main", "À quelques mètres de là", "Sur le bateau", "Au fond de l’eau"], a: 0, e: "Il reste proche pour intervenir immédiatement." }
    ]
  });

  /* ---------------- A2 ---------------- */
  C.extend("ap-flotte", {
    approfondir: `
${G("ap-flotte")}
<h3>Pourquoi on devient plus lourd en descendant</h3>
<p>Trois effets s’ajoutent : le volume des <b>poumons</b> diminue, la <b>combinaison</b> s’écrase (le néoprène contient des bulles), et le <b>lest</b> ne change pas. La poussée d’Archimède baisse, le poids reste : la flottabilité devient négative.</p>
${ex("Exemple", "Léo porte 4 kg avec une combinaison de 5 mm : il flotte juste en surface, neutre vers 10 m, puis tombe doucement. Avec 6 kg, il coule dès 3 ou 4 m : il peine à remonter.")}
<h3>Régler son lestage</h3>
<ol><li>En surface, poumons pleins, tête sortie, on doit flotter juste au niveau des yeux.</li><li>Poumons vides, on coule doucement.</li><li>On ajuste de 500 g en 500 g, avec le moniteur.</li></ol>
<h3>Cas particuliers</h3>
<p>Combinaison neuve : plus flottante. Eau douce : moins de lest. Après une séance, le néoprène est plus compressé : le lestage évolue. On vérifie à chaque changement.</p>`,
    memo: [["Trois effets", "Poumons, combinaison, lest : le lest, lui, ne change pas."], ["500 g", "Ajuster par petits pas."]],
    quiz: [
      { q: "Pourquoi devient-on plus lourd en descendant ?", c: ["Poumons et combinaison se compriment, le lest reste le même", "Le lest grossit", "L’eau devient plus froide", "Le masque se remplit"], a: 0, e: "Moins de volume, moins de poussée : le poids reste." },
      { q: "Poumons pleins, tête sortie, on flotte…", c: ["au niveau des yeux", "au niveau des chevilles", "complètement sorti de l’eau", "au fond"], a: 0, e: "Test classique : flotter juste au niveau des yeux." },
      { q: "En eau douce, comparé à la mer, il faut…", c: ["moins de lest", "plus de lest", "exactement le même lest", "aucun lest"], a: 0, e: "L’eau douce porte moins : on se lest moins." },
      { q: "Pourquoi un lestage trop lourd est-il risqué ?", c: ["La remontée demande beaucoup d’effort, donc d’oxygène", "Il fait flotter plus haut", "Il rend la ceinture plus courte", "Il réchauffe le corps"], a: 0, e: "Trop de lest oblige à lutter pour remonter : l’effort consomme de l’oxygène." }
    ]
  });
  C.extend("ap-hypo", {
    approfondir: `
${G("ap-hypo-ch")}
<h3>Les formes de perte de connaissance</h3>
<ul><li><b>LMC</b> (perte de contrôle moteur) : gestes saccadés, l’apnéiste « samba », puis reprend.</li><li><b>Syncope hypoxique</b> (blackout) : perte de connaissance complète.</li></ul>
<h3>Quand est-ce le plus probable ?</h3>
<p>Surtout en <b>fin de remontée</b> et dans les <b>premières secondes en surface</b>, après une apnée longue, des apnées rapprochées, ou une préparation avec hyperventilation.</p>
${ex("Exemple", "Inès enchaîne quatre apnées avec 1 minute de repos entre chaque. À la quatrième, elle remonte, fait un geste brusque, perd l’équilibre : LMC. Son binôme la soutient, elle reprend ses esprits. La séance s’arrête.")}
<h3>Réflexes de prévention</h3>
<p>Repos suffisants, pas d’hyperventilation, apnée loin de la limite, surveillance constante, arrêt dès un signe d’alerte.</p>`,
    memo: [["Fin de remontée", "Période la plus à risque pour la syncope."], ["Arrêt de séance", "Après LMC : on s’arrête et on en parle."]],
    quiz: [
      { q: "La syncope hypoxique est plus probable…", c: ["après des apnées longues ou trop rapprochées", "après une longue période de repos", "après une respiration lente", "avant d’entrer dans l’eau"], a: 0, e: "Fatigue, apnées proches et efforts augmentent le risque." },
      { q: "Qu’est-ce qui distingue une LMC d’une syncope complète ?", c: ["L’apnéiste garde conscience mais perd la coordination", "La LMC arrive à sec, en dehors de l’eau", "La LMC provoque un réveil spontané garanti", "La LMC est sans danger"], a: 0, e: "LMC : gestes saccadés, conscience partielle ; la syncope est totale." },
      { q: "Après quatre apnées rapprochées, Inès a une LMC. Que fait-on ?", c: ["On la soutient et on arrête la séance", "On la laisse refaire une apnée", "On lui demande de nager", "On ignore l’incident"], a: 0, e: "LMC : on sécurise, on arrête et on analyse." },
      { q: "Que peut-on faire pour réduire le risque de syncope ?", c: ["Garder de la marge et respecter les repos", "Chercher à dépasser sa limite", "Faire des apnées plus courtes mais sans repos", "Plonger seul pour se concentrer"], a: 0, e: "Marge, repos, surveillance : la prévention tient là." }
    ]
  });
  C.extend("ap-technique", {
    approfondir: `
${G("ap-chaine")}
<h3>Le canard en trois temps</h3>
<ol><li>On inspire, le buste se plie vers l’avant, les mains vers le bas.</li><li>Les jambes montent à la verticale : leur poids propulse vers le fond.</li><li>On se redresse la tête en bas, bras relâchés ou sur la ligne.</li></ol>
${ex("Exemple", "Camille fait trop vite le canard et se retrouve de travers, avec un souffle court. Elle le fait plus lentement, regarde ses pieds partir, et descend droite sur la ligne.")}
<h3>Palmage économe</h3>
<p>Petit déplacement de hanches, jambes quasi tendues, pointes des pieds relâchées. Le mouvement part du bassin et non des genoux. En chute libre, on arrête de palmer : on laisse la flottabilité négative travailler.</p>
<h3>Remontée</h3>
<p>Palmage ample, tête dans l’axe, regard vers la surface. Les derniers mètres : on ne se précipite pas, on reste détendu pour préserver l’oxygène.</p>`,
    memo: [["Hanches", "Le palmage part du bassin."], ["Chute libre", "On arrête de palmer quand la flottabilité devient négative."]],
    quiz: [
      { q: "D’où part un palmage économe ?", c: ["Des hanches", "Des genoux", "Des chevilles", "Des épaules"], a: 0, e: "Un mouvement ample des hanches gaspille moins d’énergie." },
      { q: "En chute libre, on…", c: ["arrête de palmer pour économiser l’oxygène", "palme plus fort", "retient son souffle encore plus", "remonte aussitôt"], a: 0, e: "La flottabilité négative suffit à descendre." },
      { q: "Pourquoi faire le canard lentement ?", c: ["Pour descendre droit et garder du souffle", "Pour gagner du temps", "Pour gonfler plus ses poumons", "Pour éviter le masque"], a: 0, e: "Un canard précis évite de se retrouver de travers et de gaspiller de l’oxygène." }
    ]
  });

  /* ---------------- RIFAA ---------------- */
  C.extend("ap-rifaa-syncope", {
    approfondir: `
${G("ap-btt")}
${G("ap-secours")}
<h3>Dans l’eau : détails qui comptent</h3>
<ul><li>Se placer <b>derrière ou à côté</b> de la victime, la maintenir à la surface, visage hors de l’eau.</li><li>Retirer le masque <b>sans lâcher la tête</b>.</li><li>Vérifier la respiration pendant une dizaine de secondes, en regardant, écoutant, sentant.</li></ul>
${ex("Exemple", "Léo perd connaissance à la surface. Inès le retourne face au ciel, retire son masque, souffle sur son visage et tapote ses joues. Léo inspire, tousse, ouvre les yeux. Elle le garde maintenu, fait alerter, puis le ramène au bord.")}
<h3>Si la victime ne respire pas</h3>
<p>On alerte et on ventile (selon ta formation : insufflations initiales puis rythme régulier). Dès que possible, sortie de l’eau, oxygène, réanimation si arrêt cardiaque, défibrillateur à proximité.</p>`,
    quiz: [
      { q: "Pour retirer le masque d’une victime, on…", c: ["lui maintient la tête à la surface avant de le retirer", "le retire en laissant sa tête libre", "le laisse en place pour le protéger", "le retire après l’alerte seulement"], a: 0, e: "On garde le visage hors de l’eau pendant tout le geste." },
      { q: "Combien de temps dure le contrôle de la respiration (regarder, écouter, sentir) ?", c: ["une dizaine de secondes", "une seconde", "une minute entière", "trente minutes"], a: 0, e: "Une dizaine de secondes suffit pour décider." },
      { q: "Pourquoi tapoter les joues dans le BTT ?", c: ["Pour stimuler la victime et obtenir une réaction", "Pour la réchauffer", "Pour retirer l’eau de la bouche", "Pour dégager le masque"], a: 0, e: "Le tapotement et la voix cherchent à réveiller la victime." }
    ]
  });
  C.extend("ap-rifaa-bilan", {
    approfondir: `
<h3>Le message d’alerte, mot à mot</h3>
<ol><li><b>Qui</b> appelle et d’où : nom du bateau ou du site, position, numéro de rappel.</li><li><b>Quoi</b> : syncope en apnée, nombre de victimes.</li><li><b>État</b> : consciente ou non, respire ou non.</li><li><b>Gestes faits</b> : BTT, ventilation, oxygène depuis quelle heure.</li><li>Paramètres : profondeur, durée, nombre d’apnées.</li></ol>
${ex("Exemple", "« Ici le bateau Alizé, devant la pointe Est, rappel au 06… Un apnéiste de 35 ans a fait une syncope à la surface après une apnée à 25 m. Il est conscient depuis 2 minutes, respire, il est sous oxygène depuis 14 h 10. »")}
<h3>Le bilan écrit</h3>
<p>On note : l’heure, la durée de l’apnée, les signes (toux, crachats rosés, vertiges), les gestes réalisés. Ce bilan est remis aux secours.</p>`,
    quiz: [
      { q: "Quelle information est utile dans le message d’alerte pour une syncope en apnée ?", c: ["La profondeur et la durée de la dernière apnée", "La marque de la combinaison", "Le nombre de séances de la saison", "Le nom du fabricant du lest"], a: 0, e: "Ces paramètres aident le médecin à comprendre l’accident." },
      { q: "À quoi sert le bilan écrit ?", c: ["À transmettre les heures, signes et gestes aux secours", "À remplir le carnet du club seulement", "À décider d’une nouvelle séance", "À calculer le lestage"], a: 0, e: "Il garde la trace de ce qui a été fait et observé." },
      { q: "Qui raccroche en premier à la fin d’un appel d’urgence ?", c: ["Les secours", "L’appelant", "Personne ne raccroche", "Le témoin le plus âgé"], a: 0, e: "On attend d’être libéré par les secours." }
    ]
  });
  C.extend("ap-rifaa-accidents", {
    approfondir: `
<h3>Le froid</h3>
<p>Frissons, lèvres bleues, confusion : hypothermie. On sort la victime de l’eau, on la sèche, on la couvre (couverture de survie), on la réchauffe progressivement. On évite la douche chaude brutale.</p>
${ex("Exemple", "Après une longue séance en lac, Sacha tremble et répond mal. Inès le sort de l’eau, le sèche, le couvre et prévient les secours : l’hypothermie peut s’aggraver même après la sortie de l’eau.")}
<h3>Noyade et inhalation</h3>
<p>Une victime qui a inhalé de l’eau tousse, parfois sans gravité apparente. Elle doit être <b>surveillée</b> et vue par un médecin, même si elle va mieux : l’état peut se dégrader dans les heures qui suivent.</p>
<h3>Œdème pulmonaire d’immersion</h3>
<p>Essoufflement anormal, toux, parfois crachats rosés, pendant ou juste après l’immersion. On sort de l’eau, on met en position demi-assise, oxygène, alerte.</p>`,
    quiz: [
      { q: "Pourquoi surveille-t-on une victime qui a inhalé de l’eau, même si elle va mieux ?", c: ["Son état peut se dégrader dans les heures suivantes", "Pour la remettre à l’eau plus vite", "Parce qu’elle doit rester allongée sans bouger", "Pour lui faire boire du chaud"], a: 0, e: "L’inhalation peut abîmer les poumons avec retard." },
      { q: "Face à une hypothermie, on évite…", c: ["la douche chaude brutale", "la couverture de survie", "de sécher la victime", "d’alerter"], a: 0, e: "Le réchauffement doit être progressif." },
      { q: "En position pour un œdème pulmonaire d’immersion, on installe la victime…", c: ["demi-assise", "à plat ventre", "debout", "tête en bas"], a: 0, e: "Demi-assise facilite la respiration." }
    ]
  });

  /* ---------------- A3 ---------------- */
  C.extend("ap-barotraumas", {
    approfondir: `
${G("ap-oreilles")}
<h3>Les quatre zones, une par une</h3>
<ul><li><b>Oreille moyenne</b> : tympan poussé vers l’intérieur, douleur, parfois saignement.</li><li><b>Sinus</b> : douleur au front ou aux pommettes, saignement de nez.</li><li><b>Masque</b> : œil rouge, paupières gonflées si l’on ne souffle pas dedans.</li><li><b>Poumons</b> : toux, crachats rosés, essoufflement après une descente profonde.</li></ul>
${ex("Exemple", "En descendant, Camille oublie de souffler dans son masque : au retour, ses yeux sont rouges (« œil de lapin »). Rien de grave, mais cela rappelle qu’il faut compenser aussi le masque.")}
<h3>Après un barotraumatisme</h3>
<p>On arrête de plonger jusqu’à un avis médical si l’oreille saigne, si une douleur persiste, si un vertige apparaît. Le repos est plus sûr que d’« essayer encore ».</p>`,
    quiz: [
      { q: "Quel signe fait penser à un barotraumatisme du masque ?", c: ["Des yeux rouges après la descente", "Une toux rosée", "Une douleur au genou", "Un vertige en surface"], a: 0, e: "Sans compensation, le masque « aspire » le visage : yeux rouges." },
      { q: "Après une oreille qui saigne, on…", c: ["arrête de plonger et prend un avis médical", "reprend le lendemain sans avis", "souffle plus fort pour déboucher", "plonge plus profond"], a: 0, e: "Un saignement d’oreille impose un avis médical." },
      { q: "Quel signe indique un possible problème pulmonaire ?", c: ["Des crachats rosés", "Un masque qui s’embue", "Un lest trop léger", "Un palmage fatigué"], a: 0, e: "Les crachats rosés suggèrent un saignement pulmonaire." }
    ]
  });
  C.extend("ap-entrainement", {
    approfondir: `
${G("ap-tables")}
<h3>Exemple de table CO₂</h3>
<p>8 apnées de 1 min 30 chacune, avec un repos qui passe de 2 min à 30 s (par exemple : 2:00, 1:45, 1:30, 1:15, 1:00, 0:45, 0:30). On s’arrête dès que la gêne devient trop forte ou en cas de malaise.</p>
<h3>Exemple de table O₂</h3>
<p>Repos fixe de 2 min, apnées de 1:00, 1:15, 1:30, 1:45, 2:00… selon son niveau. Cette table est plus exigeante pour l’organisme : on la fait avec un encadrant.</p>
${ex("Précaution", "On s’entraîne <b>toujours à sec</b>, assis ou allongé, avec quelqu’un qui chronomètre et surveille. Jamais dans l’eau seul, jamais debout, jamais au volant.")}
<h3>Autres exercices</h3>
<p>Respiration diaphragmatique, étirements du thorax et du diaphragme, relaxation : ils préparent le corps sans risque.</p>`,
    quiz: [
      { q: "Dans la table CO₂ citée, ce qui diminue est…", c: ["le temps de repos entre deux apnées", "la durée des apnées", "la température de la salle", "le nombre de binômes"], a: 0, e: "On raccourcit le repos pour habituer au CO₂." },
      { q: "Pourquoi encadrer une table O₂ ?", c: ["Elle habitue au manque d’oxygène et est plus risquée", "Elle est plus longue à lire", "Elle se fait avec une ligne", "Elle est faite en piscine"], a: 0, e: "La table O₂ augmente le risque de malaise : encadrement." },
      { q: "Quel exercice prépare le corps sans risque ?", c: ["Respiration diaphragmatique et étirements", "Apnée statique en solo", "Apnée sans binôme au volant", "Hyperventilation assise"], a: 0, e: "Respiration et étirements sont sûrs et utiles." }
    ]
  });

  /* ---------------- A4 ---------------- */
  C.extend("ap-profondeur", {
    approfondir: `
${G("ap-volume")}
<h3>Ce qui change au-delà de 30 m</h3>
<ul><li>Les poumons se rapprochent du volume résiduel : le <b>blood shift</b> devient important.</li><li>La <b>narcose</b> peut rendre le geste moins précis et le jugement flou.</li><li>Les <b>apnées répétées</b> avec des intervalles de surface courts exposent à la décompression.</li></ul>
${ex("Exemple", "Camille fait trois descentes à 35 m avec 3 minutes de repos entre chacune. À la remontée de la troisième, elle ressent des vertiges : signe possible d’un accident de décompression. L’équipe applique le protocole d’alerte et d’oxygène.")}
<h3>Règle de prudence</h3>
<p>On raisonne en « marge » : une apnée plus courte et plus facile vaut mieux qu’une apnée « limite ». Un intervalle de surface long, une bonne hydratation et du repos ensuite réduisent le risque.</p>`,
    quiz: [
      { q: "Quel danger guette celui qui enchaîne les descentes profondes sans récupérer ?", c: ["Un accident de décompression", "Une meilleure tolérance au CO₂", "Une meilleure flottabilité", "Une narcose plus faible"], a: 0, e: "Les gaz dissous n’ont pas le temps de s’éliminer." },
      { q: "Quel signe après une descente profonde doit alerter ?", c: ["Vertiges ou troubles de la vue", "Un léger sourire", "Une soif légère", "Un masque embué"], a: 0, e: "Des signes neurologiques peuvent signaler un accident de décompression." },
      { q: "Mieux vaut, en profondeur…", c: ["une apnée plus facile avec de la marge", "une apnée à la limite chaque fois", "une apnée très longue en solo", "une apnée sans repos"], a: 0, e: "La marge est la meilleure sécurité." }
    ]
  });
  C.extend("ap-planif", {
    approfondir: `
${G("ap-plan")}
<h3>Rôles dans une séance profonde</h3>
<ul><li><b>Responsable de séance</b> : décide, annule en cas de doute.</li><li><b>Apnéiste</b> : plonge, respecte le plan.</li><li><b>Sécurité</b> : descend à la rencontre à une profondeur convenue.</li><li><b>Surface</b> : surveille la ligne, chronomètre, alerte.</li></ul>
${ex("Exemple", "Séance à 30 m : le responsable annonce la profondeur maximale, la sécurité descend à 15 m à la rencontre, la surface chronomètre l’apnée. À 1 min 30 de l’heure prévue sans nouvelle, le plan d’urgence se déclenche.")}
<h3>Après la séance</h3>
<p>Repos, hydratation, observation de l’apnéiste. Un débriefing court : profondeur, temps, sensations, difficultés. On adapte la prochaine séance.</p>`,
    quiz: [
      { q: "Qui chronomètre et surveille la ligne ?", c: ["L’équipe de surface", "Le plongeur de sécurité seulement", "Le plus expérimenté qui plonge", "Personne"], a: 0, e: "La surface garde le fil de la séance." },
      { q: "À quoi sert un point de rendez-vous à mi-profondeur avec la sécurité ?", c: ["À accueillir l’apnéiste et intervenir vite en cas de souci", "À poser le lest", "À changer de masque", "À équilibrer les oreilles"], a: 0, e: "La sécurité accompagne la remontée quand le risque est le plus élevé." },
      { q: "Qu’est-ce qui déclenche le plan d’urgence ?", c: ["Un retard sur le temps prévu sans nouvelle", "Une belle journée", "Un changement de ligne", "Une pause déjeuner"], a: 0, e: "Retard sans nouvelle : on agit sans attendre." }
    ]
  });
})();
