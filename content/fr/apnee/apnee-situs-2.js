/* Abysse Academy 2.55.2 · APNÉE · deuxième mise en situation de chaque cours (placée dans l'Approfondir).
   Vrais apnéistes : combinaison, masque, tuba, palmes, bouée et ligne, jamais de bouteille.
   Contenu rédigé à partir de sources publiques : À FAIRE VALIDER par un moniteur d'apnée. */
(function () {
  "use strict";
  const C = AA.content;
  const S2 = (m, title, ctx, steps, retenir) => C.situ({ id: "ap-sx-" + m.replace(/^ap-/, ""), m, tab: "approfondir", title, ctx, team: 2,
    steps: steps.map(([t, d, h, p, mood]) => (mood ? { t, d, h, p, mood } : { t, d, h, p })), retenir });

  S2("ap-decouverte", "De l’initiation au premier niveau", "Un groupe de débutants · bassin · moniteur de bord", [
    [0, 0, "Le groupe", "Quatre débutants se placent par deux : dans chaque binôme, un apnéiste fait l’exercice pendant que l’autre surveille de près."],
    [3, 1, "Statique", "Chacun fait une apnée statique, le visage dans l’eau. Le surveillant garde la main près de l’épaule de son binôme."],
    [6, 1, "Dynamique", "Le moniteur propose 10 m de dynamique avec palmes : le surveillant marche le long du bord à hauteur de l’apnéiste."],
    [9, 0, "Bilan", "Le groupe fait le point : détente, binôme, protocole. Aucun chiffre de performance n’est relevé.", "ok"]
  ], ["Binômes : un fait, l’autre surveille.", "Statique puis dynamique, en douceur.", "Pas de performance chiffrée en initiation."]);
  S2("ap-respirer", "Préparer sa respiration à sec", "Une apnéiste · tapis · coach à côté", [
    [0, 0, "Installation", "Léa s’allonge sur le dos, un coussin sous la tête, les mains sur le ventre, avec un coach près d’elle."],
    [3, 0, "Respiration calme", "Elle inspire 4 secondes et expire 6, en relâchant épaules et mâchoire : le rythme ralentit."],
    [6, 0, "Dernière inspiration", "Elle inspire ample mais confortable, sans gonfler à fond ni hyperventiler, puis commence son apnée."],
    [8, 0, "Retour", "En fin d’apnée, elle reprend des respirations calmes et actives, puis laisse un long repos.", "ok"]
  ], ["Expirer plus longtemps qu’inspirer.", "Dernière inspiration sans forcer.", "Repos long entre apnées."]);
  S2("ap-materiel", "Un masque qui se plaque", "Un apnéiste · lagon · masque grand volume", [
    [0, 0, "Au bord", "Théo a acheté un masque à grand volume en pensant mieux voir, avec un tuba et des palmes longues."],
    [2, 6, "À 6 m", "Le masque se plaque sur son visage : il doit souffler beaucoup d’air par le nez pour le compenser.", "warn"],
    [4, 4, "Le conseil", "Son binôme lui montre un masque à faible volume : moins d’air à compenser, le nez reste accessible pour équilibrer."],
    [7, 8, "Essai concluant", "Avec le nouveau masque, Théo descend à 8 m sans gêne et remonte détendu.", "ok"]
  ], ["Faible volume : moins d’air à compenser.", "Le nez doit rester accessible.", "Essayer le matériel avant de l’acheter."]);
  S2("ap-milieu", "Lire la mer avant la séance", "Trois apnéistes · plage · vent qui se lève", [
    [0, 0, "Sur la plage", "Le groupe observe la mer : houle courte, vent de travers, eau claire, un léger courant parallèle à la plage."],
    [3, 0, "Questions", "Température de l’eau ? Visibilité ? Courant ? Houle ? Ils notent chaque réponse avant de décider."],
    [5, 2, "Décision", "La houle gêne la surveillance : ils choisissent une zone abritée, à 5 m de fond maximum.", "warn"],
    [8, 0, "Retour", "À la sortie, ils comptent tout le monde, notent les conditions et rangent sans rien laisser sur la plage.", "ok"]
  ], ["Température, courant, houle, visibilité.", "Une zone abritée si la houle gêne.", "Décompte et respect du site."]);
  S2("ap-signes", "Briefing de signes", "Deux apnéistes et un moniteur · bassin", [
    [0, 0, "Le briefing", "Le moniteur rappelle les signes : OK suivi de « ça va », main à plat pour stop, bras levé pour l’aide."],
    [3, 1, "Un faux OK", "Au retour d’une apnée, Lou fait un OK sans parler. Son binôme le remarque et lui demande de répondre à voix haute.", "warn"],
    [5, 0, "Un malaise", "Lou admet qu’il se sent flou : le binôme l’aide à respirer et la séance s’arrête pour lui.", "ok"],
    [8, 0, "Débriefing", "Le moniteur félicite le binôme : mieux vaut une fausse alerte qu’un malaise ignoré."]
  ], ["OK + « ça va » : les deux ensemble.", "Un OK sans parole alerte.", "Dire « pas bien » est une bonne décision."]);
  S2("ap-reflexe", "Eau froide et détente", "Deux apnéistes · lac à 16 °C · combinaison", [
    [0, 0, "Avant l’apnée", "Anna mouille le visage, se détend, respire calmement. Le binôme note ses sensations."],
    [2, 3, "Visage immergé", "Dans l’eau fraîche, son cœur ralentit : le réflexe d’immersion se déclenche."],
    [4, 3, "Le sang se redistribue", "Ses vaisseaux des bras et des jambes se resserrent : le sang est dirigé vers le cœur, le cerveau et les poumons."],
    [7, 0, "Retour calme", "Anna sort le visage, respire, dit « ça va ». Le binôme surveille encore 30 secondes.", "ok"]
  ], ["Cœur plus lent, vaisseaux resserrés.", "La détente renforce le réflexe.", "Surveillance même quand tout va bien."]);
  S2("ap-pression", "Le calcul de Mariotte en direct", "Deux apnéistes · ligne de 20 m · bouée", [
    [0, 0, "Surface", "En surface, la pression est de 1 bar. Les poumons de Sam contiennent environ 6 litres."],
    [3, 10, "À 10 mètres", "La pression est de 2 bar : le volume de ses poumons est divisé par deux, soit 3 litres. Il équilibre ses oreilles."],
    [6, 20, "À 20 mètres", "La pression est de 3 bar : 6 ÷ 3 = 2 litres. Il se sent plus lourd et reste détendu."],
    [9, 0, "Remontée", "En remontant, le volume de ses poumons revient : il garde son souffle et remonte sans sprint.", "ok"]
  ], ["Pression absolue = 1 + profondeur ÷ 10.", "Volume = volume de surface ÷ pression.", "Le volume revient à la remontée."]);
  S2("ap-oreilles", "Équilibrer, tôt et souvent", "Un apnéiste · ligne de 12 m · lagon", [
    [0, 1, "Dès 1 m", "Hugo pince le nez et équilibre doucement : le premier « clic » est facile."],
    [2, 4, "À 4 m", "Il répète le geste tous les mètres. La trompe d’Eustache reste ouverte."],
    [4, 8, "À 8 m", "Une gêne apparaît à gauche. Il remonte d’un mètre, équilibre doucement et la gêne disparaît.", "warn"],
    [7, 0, "En surface", "Il dit à son binôme que l’oreille gauche était limite : ils s’arrêtent à 8 m pour la séance.", "ok"]
  ], ["Équilibrer dès le premier mètre.", "Gêne : remonter, réessayer doucement.", "S’arrêter plutôt que forcer."]);
  S2("ap-binome", "Le surveillant distrait", "Deux apnéistes · lagon · bouée", [
    [0, 0, "Le départ", "Nina part pour une apnée pendant que son binôme Eli règle son tuba et regarde ailleurs.", "warn"],
    [3, 5, "En descente", "Eli lève les yeux et perd de vue Nina quelques secondes : il se rapproche aussitôt."],
    [5, 0, "À la remontée", "Nina fait surface. Eli est à portée de main, attend le OK et le « ça va », et surveille 30 secondes."],
    [8, 0, "Leçon", "Ils se promettent de ne plus se distraire : le surveillant garde les yeux sur l’apnéiste du début à la fin.", "ok"]
  ], ["Le surveillant ne quitte jamais l’apnéiste des yeux.", "À portée de main à la remontée.", "OK, parole, 30 secondes."]);
  S2("ap-sante", "Quand on ne se sent pas bien", "Deux apnéistes · piscine · matin froid", [
    [0, 0, "Au vestiaire", "Maya a le nez pris et mal dormi. Elle hésite à plonger."],
    [2, 0, "La décision", "Elle prévient son binôme et le moniteur : pas de plongée avec un rhume qui bloque les oreilles.", "warn"],
    [5, 0, "Un rôle utile", "Elle devient surveillante : elle reste attentive et apprend le protocole pour sa prochaine séance."],
    [8, 0, "Plus tard", "Une semaine après, rétablie, elle plonge reposée et sans gêne.", "ok"]
  ], ["Rhume : on ne plonge pas.", "Prévenir le moniteur.", "Surveiller est un rôle utile."]);
  S2("ap-eau-libre", "Une séance A1 bien organisée", "Quatre apnéistes · lagon · bouée à 100 m de la plage", [
    [0, 0, "Briefing", "Le responsable présente la zone, la bouée, les signes et le plan d’urgence."],
    [3, 1, "Mise à l’eau", "Les binômes entrent calmement et rejoignent la bouée en nageant sur le ventre."],
    [6, 3, "Apnées peu profondes", "Chacun alterne apnée et surveillance autour de la bouée, à 3 m maximum."],
    [10, 0, "Décompte", "À la sortie, le responsable compte quatre apnéistes : personne ne manque.", "ok"]
  ], ["Briefing complet avant l’eau.", "Rester près de la bouée.", "Décompte final."]);
  S2("ap-secours-a1", "Aider sans se faire entraîner", "Deux apnéistes · mer calme · bouée", [
    [0, 0, "L’alerte", "Paul fait surface en toussant et agite la main : il a avalé de l’eau et panique."],
    [2, 0, "Approche", "Zoé s’arrête à un bras de distance, lui tend sa bouée et lui parle calmement.", "warn"],
    [4, 0, "Soutien", "Paul s’accroche à la bouée, tient le visage hors de l’eau. Zoé reste à côté."],
    [7, 0, "Alerte", "Zoé appelle le responsable, qui aide Paul à sortir. Il est surveillé et resté au repos.", "ok"]
  ], ["Tendre un objet plutôt que se jeter sur la victime.", "Visage hors de l’eau.", "Alerter le responsable."]);
  S2("ap-flotte", "Régler son lest en piscine", "Un apnéiste et un moniteur · fosse de 5 m", [
    [0, 0, "Test en surface", "Tom met 4 kg et une combinaison de 5 mm. Poumons pleins, il flotte au niveau des yeux : bon début."],
    [3, 5, "Descente", "À 5 m, il commence à couler doucement : les poumons et le néoprène se compressent."],
    [6, 5, "Poumons vides", "Poumons vides, il coule sans effort : le moniteur propose de retirer 500 g pour rester neutre vers 10 m."],
    [9, 0, "Ajustement noté", "Tom note le lestage avec cette combinaison pour les prochaines séances.", "ok"]
  ], ["Flotter au niveau des yeux poumons pleins.", "Ajuster par petits pas.", "Noter lest et combinaison."]);
  S2("ap-hypo", "Une série d’apnées trop rapprochées", "Deux apnéistes · tombant · séance de 10 m", [
    [0, 5, "Apnée 1", "Ben enchaîne une première apnée à 10 m, repos correct, tout va bien."],
    [4, 10, "Apnée 3", "À la troisième apnée, le repos est court : il ressent des contractions dès le fond.", "warn"],
    [6, 0, "Fin de remontée", "Près de la surface, ses gestes deviennent saccadés : LMC. Son binôme le soutient aussitôt.", "bad"],
    [9, 0, "Arrêt", "Ben reprend ses esprits, la séance s’arrête. Ils prévoient des repos plus longs la prochaine fois.", "ok"]
  ], ["Repos trop courts : le risque monte.", "LMC : soutenir et arrêter.", "La fin de remontée est la zone à risque."]);
  S2("ap-technique", "Un canard raté puis réussi", "Une apnéiste · ligne de 8 m · mer calme", [
    [0, 0, "Premier essai", "Lina plie le buste trop vite : les jambes partent de travers et elle perd le fil de la ligne.", "warn"],
    [3, 0, "Reprise", "Elle recommence plus lentement, en regardant ses pieds monter à la verticale."],
    [5, 8, "Descente fluide", "Elle descend droite le long de la ligne, oreilles équilibrées, sans palmer en chute libre."],
    [9, 0, "Remontée", "Elle remonte face à la surface, palmage ample et lent, et fait le protocole.", "ok"]
  ], ["Canard lent et vertical.", "Chute libre sans palmer.", "Remonter face à la surface."]);
  S2("ap-dyn", "Progresser de 15 à 20 m", "Deux apnéistes · piscine de 25 m", [
    [0, 1, "15 mètres", "Inès réussit 15 m en palmage ample. Son surveillant marche le long du bord."],
    [3, 1, "Repos", "Elle respire calmement 3 minutes : un repos au moins égal à l’effort."],
    [6, 1, "20 mètres", "Elle tente 20 m, ralentit à 18 m, termine doucement. Le surveillant l’accompagne à la surface.", "warn"],
    [9, 0, "Consolidation", "Elles décident de refaire 18 m dans une prochaine séance avant d’aller plus loin.", "ok"]
  ], ["Progresser par petits ajouts.", "Repos suffisants.", "Surveillant le long du bord."]);
  S2("ap-sta", "Gérer les contractions", "Une apnéiste · bassin · surveillance au bord", [
    [0, 0, "Détente", "Rita respire calmement 2 minutes et se relâche, le visage dans l’eau."],
    [2, 0, "Immobile", "Elle reste immobile. Son binôme tient le chronomètre."],
    [3, 0, "Premières contractions", "À 1 min 15, les contractions du diaphragme apparaissent : elle relâche la mâchoire et se rappelle que c’est le CO₂.", "warn"],
    [5, 0, "Fin sereine", "À 1 min 40 elle termine calmement, fait OK et « ça va », sans chercher à dépasser sa limite.", "ok"]
  ], ["Contractions : CO₂, pas danger immédiat.", "Relâcher la mâchoire.", "Finir sereinement."]);
  S2("ap-froid", "Du frisson à la sortie de l’eau", "Deux apnéistes · lac à 14 °C", [
    [0, 0, "Équipement", "Max met une combinaison de 7 mm, une cagoule, des gants et des chaussons."],
    [4, 4, "Les premiers frissons", "Après 40 minutes, ses mains tremblent et il enchaîne mal ses apnées.", "warn"],
    [6, 0, "Sortie", "Son binôme lui demande de sortir. Il se sèche, se couvre et boit chaud."],
    [10, 0, "Récupération", "Il se réchauffe progressivement : pas de douche brûlante. Il ne replonge pas.", "ok"]
  ], ["Frissons = signal d’arrêt.", "Se sécher, se couvrir, boire chaud.", "Réchauffer progressivement."]);
  S2("ap-rifaa-syncope", "Syncope à 1 m de la bouée", "Trois apnéistes · mer calme · bouée de surface", [
    [0, 0, "L’alerte", "Éva fait surface, s’affaisse le visage dans l’eau. Karim la saisit par derrière."],
    [1, 0, "Voies aériennes", "Il lui sort le visage de l’eau, retire le masque et dégage la bouche.", "warn"],
    [2, 0, "BTT", "Souffler sur le visage, tapoter les joues, parler fort : Éva ouvre les yeux, tousse et respire."],
    [5, 0, "Suite", "Karim fait alerter, ramène Éva au bord et demande l’oxygène : elle est surveillée, pas remise à l’eau.", "ok"]
  ], ["Voies aériennes d’abord.", "BTT en trois gestes.", "Alerter même après reprise."]);
  S2("ap-rifaa-bilan", "Un appel qui aide vraiment", "Deux secouristes · bateau · VHF", [
    [0, 0, "Le message", "Noé appelle le CROSS sur le canal 16 : bateau Alizé, position, syncope en apnée, victime consciente depuis 2 minutes."],
    [2, 0, "Détails", "Il précise les gestes faits : BTT, oxygène depuis 14 h 10, respiration normale."],
    [4, 0, "Écoute", "Il ne raccroche pas avant que les secours aient tout compris et lui demandent de rester en ligne."],
    [8, 0, "Bilan écrit", "Pendant l’attente, Lisa note l’heure de l’oxygène, la durée de l’apnée et les signes observés.", "ok"]
  ], ["Message : qui, où, quoi, état, gestes.", "Ne pas raccrocher avant les secours.", "Bilan écrit remis aux secours."]);
  S2("ap-rifaa-accidents", "Hypothermie après une longue séance", "Deux apnéistes · lac · fin de séance", [
    [0, 0, "Signe", "Ali sort de l’eau en grelottant, répond avec lenteur et a les lèvres bleues.", "warn"],
    [2, 0, "Soins", "Chloé le sèche, le couvre d’une couverture de survie et lui donne une boisson chaude."],
    [4, 0, "Surveillance", "Elle surveille sa conscience et sa respiration, et alerte les secours si l’état empire."],
    [8, 0, "Retour au calme", "Ali se réchauffe progressivement et ne reprend pas l’eau.", "ok"]
  ], ["Hypothermie : sortir, sécher, couvrir.", "Boisson chaude, surveillance.", "Pas de remise à l’eau."]);
  S2("ap-rifaa-materiel", "Un contrôle qui change tout", "Deux secouristes · quai · matériel de secours", [
    [0, 0, "Avant la séance", "Lou ouvre la bouteille d’oxygène et lit 110 bar : 5 × 110 = 550 litres."],
    [2, 0, "Calcul", "À 15 litres par minute, 550 ÷ 15 ≈ 36 minutes : trop court pour deux heures de séance.", "warn"],
    [4, 0, "Décision", "Elle fait remplir la bouteille et prévoit une seconde bouteille de réserve."],
    [7, 0, "Rangement", "Le masque, le ballon et la couverture sont propres, rangés à portée de main.", "ok"]
  ], ["Contrôler la pression.", "Autonomie = volume ÷ débit.", "Prévoir une réserve."]);
  S2("ap-rifaa-noyade", "Réanimation à deux", "Deux secouristes · bateau · ballon-masque", [
    [0, 0, "Constat", "Une victime sort de l’eau, inconsciente et sans respiration. Un secouriste appelle les secours."],
    [1, 0, "Insufflations", "L’autre donne cinq insufflations avec le ballon-masque.", "warn"],
    [3, 0, "Cycle", "Pas de signe de vie : trente compressions, deux insufflations. Le défibrillateur est apporté.", "bad"],
    [8, 0, "Reprise", "La victime respire : PLS, oxygène, surveillance jusqu’aux secours.", "ok"]
  ], ["Commencer par ventiler.", "30 compressions, 2 insufflations.", "Défibrillateur dès que possible."]);
  S2("ap-rifaa-remorquage", "Remorquer sur 40 mètres", "Deux secouristes · mer calme · bateau à 40 m", [
    [0, 0, "L’appel", "Une apnéiste est inconsciente à 40 m du bateau. Dan largue son lest et prend la bouée."],
    [2, 0, "La prise", "Il la prend par derrière, la met sur le dos, le visage hors de l’eau, et palme."],
    [5, 0, "En route", "Il insuffle de l’air tous les cinq coups de palme, pendant que Mia prépare l’oxygène.", "warn"],
    [9, 0, "Sortie", "À plusieurs, ils la sortent de l’eau, allongée, la tête protégée. L’oxygène démarre.", "ok"]
  ], ["Larguer le lest.", "Sur le dos, visage hors de l’eau.", "Sortie à plusieurs."]);
  S2("ap-barotraumas", "Un masque et des yeux rouges", "Deux apnéistes · ligne de 20 m", [
    [0, 5, "Début", "Yann descend en équilibrant ses oreilles, mais oublie de souffler dans son masque."],
    [3, 15, "Placage", "À 15 m, le masque se plaque et lui tire les yeux : il remonte aussitôt.", "warn"],
    [6, 0, "En surface", "Ses yeux sont rouges : un barotraumatisme du masque. Pas grave, mais il note l’oubli."],
    [9, 0, "Prévention", "À la séance suivante, il souffle un peu d’air dans le masque à chaque équilibrage.", "ok"]
  ], ["Masque : souffler par le nez.", "Yeux rouges : barotraumatisme du masque.", "Prévention : compenser tous les espaces d’air."]);
  S2("ap-entrainement", "Une table CO₂ à sec", "Deux apnéistes · salle · tapis", [
    [0, 0, "Installation", "Elio s’assoit confortablement. Son binôme tient le chronomètre."],
    [3, 0, "Séries", "Huit apnées de 1 min 30 avec un repos qui passe de 2 minutes à 30 secondes."],
    [6, 0, "Contractions", "Aux dernières séries, les contractions arrivent plus vite : c’est le but d’une table CO₂.", "warn"],
    [10, 0, "Arrêt", "Dès que la gêne devient trop forte, Elio termine calmement. Son binôme note les temps.", "ok"]
  ], ["Table CO₂ : repos qui diminue.", "À sec, avec un binôme.", "S’arrêter sans forcer."]);
  S2("ap-physio3", "La troisième apnée", "Une apnéiste · piscine · série de quatre", [
    [0, 0, "Apnée 1", "Clara fait une première apnée de 1 min 30 : quelques contractions en fin."],
    [3, 0, "Apnée 2", "La seconde est un peu plus facile : sa rate libère déjà des globules rouges."],
    [6, 0, "Apnée 3", "Elle trouve la troisième encore plus aisée : le corps est « en route »."],
    [9, 0, "Pas de forcing", "Elle ne cherche pas à battre son record avec la quatrième : elle garde de la marge.", "ok"]
  ], ["Rate : plus de globules rouges.", "Les premières apnées sont plus dures.", "Marge toujours."]);
  S2("ap-frenzel", "Frenzel à sec puis à 10 m", "Un apnéiste et un moniteur", [
    [0, 0, "À sec", "Marc pince le nez, pousse la langue contre le palais : il sent un clic dans les oreilles."],
    [3, 3, "En piscine", "À 3 m, il répète le geste à chaque mètre. Il remarque qu’il lui faut très peu d’air."],
    [6, 10, "En mer", "À 10 m, l’oreille droite résiste : il remonte de 2 m, essaie encore et passe.", "warn"],
    [9, 0, "Bilan", "Le moniteur note qu’il équilibre tôt et sans forcer : il peut tenter 15 m.", "ok"]
  ], ["Frenzel : peu d’air.", "Équilibrer tôt.", "Remonter si ça bloque."]);
  S2("ap-ligne", "Descendre sans s’agripper", "Deux apnéistes · ligne de 20 m · plaque", [
    [0, 0, "Préparation", "Sacha vérifie la bouée, la ligne tendue et la plaque posée à 20 m."],
    [3, 10, "Descente", "Nora descend en CWT, la ligne dans le champ de vision, sans tirer dessus."],
    [6, 20, "Plaque", "Elle prend le repère, fait demi-tour et remonte détendue.", "warn"],
    [10, 0, "Surface", "OK et « ça va », puis Sacha la surveille encore 30 secondes.", "ok"]
  ], ["CWT : sans traction.", "La ligne reste un repère.", "Protocole en surface."]);
  S2("ap-profondeur", "À 35 mètres, calmement", "Équipe de trois · ligne de 40 m", [
    [0, 0, "Plan", "Le responsable rappelle la profondeur maximale, les temps et le point de rencontre."],
    [5, 35, "Au fond", "À 35 m, la pression est de 4,5 bar : les poumons sont très comprimés. Lila garde la détente.", "warn"],
    [8, 18, "Rencontre", "La sécurité la rejoint à 18 m et l’accompagne jusqu’à la surface."],
    [12, 0, "Repos", "Elle respecte un long repos avant la suivante pour éviter la décompression.", "ok"]
  ], ["Pression à 35 m : 4,5 bar.", "Sécurité à mi-chemin.", "Repos long entre apnées profondes."]);
  S2("ap-planif", "Briefing d’une séance profonde", "Équipe de quatre · bateau · ligne de 30 m", [
    [0, 0, "Conditions", "Le responsable lit la météo : courant faible, mer peu agitée, bonne visibilité. Il peut maintenir la séance."],
    [3, 0, "Rôles", "Il attribue les rôles : apnéiste, sécurité, surface, observateur de la ligne."],
    [6, 0, "Plan d’urgence", "Il rappelle qui alerte, où est l’oxygène et quel est l’hôpital le plus proche."],
    [10, 0, "Débriefing", "Après la séance, l’équipe note les temps, les sensations et un point à améliorer.", "ok"]
  ], ["Conditions d’abord.", "Rôles clairs.", "Plan d’urgence connu."]);
  S2("ap-mouthfill", "Le mouthfill par paliers", "Deux apnéistes et un moniteur · ligne de 15 m", [
    [0, 0, "À sec", "Eva apprend à stocker une petite poche d’air en bouche, assise, sans tension."],
    [3, 5, "À 5 m", "Elle teste le geste à 5 m puis à 10 m, sous le regard du moniteur."],
    [6, 10, "Un doute", "À 10 m, elle sent qu’elle se crispe : elle remonte et en parle.", "warn"],
    [9, 0, "Décision", "Le moniteur lui conseille de rester à faible profondeur jusqu’à ce que le geste soit facile.", "ok"]
  ], ["Mouthfill : technique avancée.", "Rester à faible profondeur tant que c’est difficile.", "Toujours encadré."]);
  S2("ap-mental", "Gérer l’appréhension", "Une apnéiste et son binôme · bateau", [
    [0, 0, "Avant l’apnée", "Ava visualise la descente : oreilles, plaque, remontée. Elle respire calmement."],
    [3, 0, "La peur", "Une tension monte dans sa poitrine. Elle en parle à son binôme au lieu de la cacher.", "warn"],
    [5, 0, "Routine", "Elle fait sa routine de respiration et relâche les épaules : la tension diminue."],
    [9, 0, "Décision", "Elle fait une descente à mi-profondeur, sereine, et remet la profondeur à plus tard.", "ok"]
  ], ["Visualiser et respirer.", "Parler de sa peur.", "Choisir la prudence."]);
  S2("ap-secu-profonde", "Un retard et une rencontre", "Équipe de quatre · ligne de 30 m", [
    [0, 0, "Plan", "Temps maximal : 2 min. Signal de retard : 15 secondes. Rencontre à 15 m."],
    [3, 30, "Au fond", "Léa atteint la plaque à 30 m et commence sa remontée."],
    [4, 15, "Retard", "À 2 min 15, la surface donne le signal : la sécurité descend et rejoint Léa à 15 m.", "warn"],
    [7, 0, "Surface", "Léa fait un OK clair. L’équipe applique le protocole et note l’incident au débriefing.", "ok"]
  ], ["Signal de retard convenu.", "Rencontre à profondeur fixée.", "Protocole et débriefing."]);
})();
