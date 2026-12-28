/* =====================================================================
   Abysse Academy 2.11 · Chasse aux erreurs, version exigeante.
   Chaque scène a une réserve d'erreurs (bad) et de leurres plausibles
   (ok) : à chaque partie, 3 à 5 erreurs et le reste en leurres, tirés au
   hasard, sans annoncer le nombre exact. Règles de rédaction :
   - même ton neutre et factuel pour les erreurs et les leurres ;
   - longueurs comparables (vérifié par tests/content.test.js) ;
   - des leurres qui « sonnent » risqués mais sont corrects, et des
     erreurs qui se cachent dans un chiffre ou un détail.
   Format : [texte, explication, module]. Contenus « À faire valider » par
   ton moniteur : les pratiques varient selon les clubs.
   ===================================================================== */
(function () {
  "use strict";
  const C = AA.content, G = (C.games29 = C.games29 || {});
  G.chRange = [3, 5];
  G.scenes = [
    { id: "pont", title: "Sur le bateau, avant la mise à l’eau", art: "boat", sub: "Palanquée autonome PA20 : toi, Jade et Paul.",
      bad: [
        ["Paul a pris un décongestionnant ce matin pour déboucher son nez.", "Le médicament peut cesser d’agir pendant la plongée : les sinus et les oreilles se bloquent à la remontée. Nez bouché = on ne plonge pas.", "accidents"],
        ["L’aiguille du manomètre de Jade baisse un peu à chaque inspiration.", "Robinet mal ouvert ou premier étage qui débite mal : en profondeur, l’air pourrait manquer. On ouvre en grand et on refait le test.", "materiel"],
        ["La sangle de ton bloc a été serrée à sec, avant d’être mouillée.", "Une sangle en tissu se détend une fois mouillée : le bloc peut glisser du gilet. On la mouille avant de la serrer.", "materiel"],
        ["Jade a un vol prévu trois heures après le retour au port.", "Après une plongée, on attend au moins 12 à 24 h avant de prendre l’avion : la baisse de pression en cabine peut déclencher un accident de désaturation.", "deco"],
        ["Ton lestage est celui réglé la semaine dernière en eau douce.", "L’eau de mer porte davantage : avec le lest de l’eau douce, tu risques de ne pas pouvoir tenir le palier en fin de plongée.", "archimede"],
        ["Paul a encore les oreilles qui grésillent depuis son rhume de mardi.", "Un rhume mal fini gêne l’équilibrage : risque de barotraumatisme de l’oreille. Il en parle au DP et ne force pas.", "accidents"],
        ["Vous comptez décider du demi-tour une fois au fond, selon l’air restant.", "En autonomie, la pression de demi-tour et la réserve se décident au briefing, avant de sauter : au fond, on a tendance à rentrer trop tard.", "pa20"],
        ["Jade a rangé son détendeur de secours dans la poche du gilet.", "La source de secours doit être visible et attrapable d’une main, dans le triangle poitrine. Rangée dans une poche, on ne la trouve pas dans l’urgence.", "materiel"],
        ["Le seul parachute de palier de la palanquée est resté dans la caisse.", "Sans moyen de se signaler, une palanquée qui fait surface loin du bateau est difficile à repérer.", "pa20"]
      ],
      ok: [
        ["Jade ouvre son robinet à fond, puis revient d’un quart de tour.", "Vieille habitude sans danger : le robinet reste largement ouvert, l’air passe normalement.", "materiel"],
        ["L’ordinateur de Paul garde de l’azote de la plongée de ce matin.", "Normal pour une deuxième plongée : il en tient compte. L’important est de garder le même ordinateur toute la journée.", "n2-ordi"],
        ["Paul porte une combinaison de 5 mm pour une eau à 22 °C.", "Choix de confort raisonnable : avoir un peu chaud vaut mieux que se refroidir pendant la plongée.", "physio"],
        ["Tu n’as mangé qu’un repas léger une heure avant la mise à l’eau.", "C’est ce qu’on conseille : ni à jeun, ni un repas lourd juste avant.", "physio"],
        ["Tu ne mets qu’un peu d’air dans ton gilet avant de sauter du bateau.", "Un peu d’air dans le gilet permet de flotter tranquillement en surface après le saut.", "materiel"],
        ["Le bloc de Jade est un 15 L, plus lourd que les blocs de 12 L.", "Plus d’air disponible ; il suffit d’adapter le lest et le calcul de consommation.", "materiel"],
        ["Vous révisez les signes et la conduite à tenir en cas de perte.", "Exactement ce qu’on fait au briefing de palanquée avant une plongée autonome.", "pa20"],
        ["Le DP vous fixe 20 m au maximum et 45 minutes de plongée.", "Paramètres annoncés par le directeur de plongée, adaptés à une palanquée PA20.", "regles"],
        ["Paul vérifie que son ordinateur est bien réglé en air.", "Bon réflexe : un ordinateur réglé sur un autre mélange donnerait de mauvaises indications.", "n2-ordi"],
        ["Tu respires trois fois sur ton détendeur en regardant le manomètre.", "C’est le bon test : si l’aiguille ne bouge pas, le robinet est ouvert et l’air passe bien.", "materiel"]
      ] },

    { id: "descente", title: "Pendant la descente", art: "ascent", sub: "Descente le long du bout de mouillage, fond à 18 m.",
      bad: [
        ["Tu forces un Valsalva énergique à 8 m pour faire passer ton oreille.", "Forcer peut léser l’oreille interne. On remonte d’un ou deux mètres et on réessaie doucement, sinon on arrête.", "accidents"],
        ["Paul descend tête la première, déjà trois ou quatre mètres sous vous.", "La palanquée descend groupée et en vue ; un écart de profondeur empêche toute assistance rapide.", "pa20"],
        ["Tu attends d’arriver au fond pour souffler dans ton masque.", "Le masque se plaque dès les premiers mètres : sans équilibrer, c’est le barotraumatisme du masque (yeux rouges, saignement).", "accidents"],
        ["Jade se laisse couler à pleine vitesse jusqu’au contact du sable.", "Arrivée non contrôlée : on abîme le fond, on soulève du sable et on peut dépasser la profondeur prévue.", "archimede"],
        ["Paul sent une douleur au front qui augmente à chaque mètre.", "Barotraumatisme du sinus frontal : on stoppe la descente et on remonte un peu ; si ça persiste, on arrête la plongée.", "accidents"],
        ["Ton ordinateur affiche 23 m alors que la limite fixée est de 20 m.", "La limite du DP et de la PA20 est dépassée : on remonte au-dessus de 20 m et on prévient la palanquée.", "regles"],
        ["Jade a une gêne d’oreille mais continue pour suivre le rythme du groupe.", "On ne descend jamais avec une oreille qui gêne : on s’arrête, on le signale, la palanquée attend.", "accidents"],
        ["Vous descendez dans le bleu, loin du bout, les yeux sur les poissons.", "Sans repère visuel ni contrôle de la profondeur, on dépasse facilement la limite sans s’en rendre compte.", "pa20"]
      ],
      ok: [
        ["Tu n’attends pas la gêne : Valsalva doux à chaque mètre dès la surface.", "C’est la bonne méthode : équilibrer tôt et souvent, sans forcer.", "accidents"],
        ["Tu souffles un peu par le nez dans ton masque quand il appuie.", "Le bon geste pour équilibrer le masque pendant la descente.", "accidents"],
        ["Vous vous arrêtez vers 3 m pour un dernier signe « ça va ».", "Un court arrêt pour vérifier que tout le monde va bien avant de continuer : très bien.", "pa20"],
        ["Jade descend pieds en avant, une main sur le bout de mouillage.", "Descente contrôlée, avec un repère : rien à redire.", "pa20"],
        ["Paul remonte d’un mètre parce que son oreille ne passe pas.", "C’est exactement ce qu’il faut faire avant de réessayer doucement.", "accidents"],
        ["Tu ajoutes de petites bouffées d’air dans ton gilet en descendant.", "Le gilet s’écrase avec la pression : on compense par petites touches pour rester équilibré.", "mariotte"],
        ["Ton ordinateur affiche 17 m pour une limite fixée à 20 m.", "Tu restes dans la limite prévue : tout est normal.", "regles"],
        ["Vous descendez côte à côte, à moins de deux mètres les uns des autres.", "Palanquée groupée et en vue : idéal pour se surveiller.", "pa20"],
        ["Tu sens l’eau fraîchir d’un coup en passant la thermocline.", "Simple changement de température de l’eau, sans danger.", "environnement"],
        ["La palanquée s’arrête deux mètres au-dessus du fond pour s’équilibrer.", "Bonne pratique : on règle sa flottabilité avant d’approcher le fond.", "archimede"]
      ] },

    { id: "fond", title: "Au fond, à 18 m", art: "reef", sub: "Vous êtes trois en autonomie, demi-tour prévu à 100 bar.",
      bad: [
        ["Ton manomètre affiche 90 bar et vous continuez à vous éloigner.", "Le demi-tour (100 bar) est dépassé : il fallait déjà repartir. On le signale et on rentre.", "pa20"],
        ["Jade palme fort contre le courant, ses bulles sortent en rafale.", "Début d’essoufflement : on s’arrête, on s’abrite du courant et on expire longuement.", "physio"],
        ["Paul répond aux signes avec retard et fixe longuement un poisson.", "Comportement inhabituel : narcose, stress ou malaise. On se rapproche, on vérifie, on remonte de quelques mètres.", "physio"],
        ["L’ordinateur indique 4 minutes sans palier et vous restez à 18 m.", "Marge trop faible en autonomie : on remonte un peu pour rester dans la courbe sans palier.", "deco"],
        ["Jade s’aide du corail pour rester stable face au courant.", "Le corail est vivant et fragile, parfois urticant : on se stabilise au gilet et au poumon.", "environnement"],
        ["Vous entrez sous une longue arche dont la sortie reste invisible.", "Pas de milieu fermé en autonomie N2 : sans formation ni fil d’Ariane, on peut s’y perdre.", "regles"],
        ["Le binôme de Paul l’a perdu de vue depuis une bonne minute.", "Perte de palanquée : on applique la procédure (tour d’horizon, recherche brève, puis remontée).", "pa20"],
        ["Ton détendeur fuse doucement depuis le début de la plongée.", "Un débit continu vide le bloc plus vite que prévu : on surveille le manomètre et on écourte.", "materiel"]
      ],
      ok: [
        ["Ton manomètre affiche 120 bar, le demi-tour est prévu à 100 bar.", "Il reste de la marge avant le demi-tour : la plongée continue normalement.", "pa20"],
        ["Vous échangez le signe « ça va » toutes les deux ou trois minutes.", "Se surveiller régulièrement, c’est ce qu’on attend d’une palanquée autonome.", "pa20"],
        ["Un mérou vous suit de loin, sans jamais s’approcher de Paul.", "On l’observe sans le toucher ni le nourrir : aucune raison de s’inquiéter.", "environnement"],
        ["L’ordinateur indique 18 minutes sans palier à 18 m.", "Information normale : vous êtes loin de la limite sans palier.", "deco"],
        ["Jade se stabilise au poumon, sans toucher le fond, devant une nudibranche.", "Bonne maîtrise de la flottabilité : elle n’a pas besoin de toucher le fond.", "archimede"],
        ["Tu gardes un peu d’air dans ton gilet et restes équilibré.", "À 18 m, un peu d’air dans le gilet compense le lest : c’est normal.", "archimede"],
        ["Vous longez le tombant, la paroi sur votre épaule droite.", "Garder la paroi du même côté est un repère simple pour revenir.", "pa20"],
        ["Paul te montre son manomètre quand tu le lui demandes par signe.", "Échanger les pressions fait partie de la surveillance mutuelle.", "pa20"],
        ["Vous partez contre le courant et rentrez en vous laissant porter.", "On commence face au courant pour revenir avec lui quand on est plus fatigué : c’est la règle.", "pa20"],
        ["Ton ordinateur affiche 19 m pour une limite fixée à 20 m.", "Tu es dans la limite : rien d’anormal.", "regles"]
      ] },

    { id: "remontee", title: "Pendant la remontée", art: "ascent", sub: "Fin de plongée en autonomie, il reste 70 bar.",
      bad: [
        ["Tu remontes à la même vitesse que tes plus grosses bulles.", "Les grosses bulles montent vite : la référence, ce sont les plus petites. Trop rapide, on purge et on ralentit.", "deco"],
        ["Tu attends 6 m pour purger ton gilet, qui gonfle depuis 15 m.", "L’air du gilet se dilate en montant : sans purge au fur et à mesure, la remontée s’emballe.", "mariotte"],
        ["Jade fait surface pendant que tu finis ta photo sur le palier.", "La palanquée remonte et sort ensemble : on ne laisse jamais son binôme seul.", "pa20"],
        ["Tu retiens ton souffle quelques secondes en lâchant le bout vers 4 m.", "Près de la surface, le volume des poumons varie le plus : bloquer sa respiration expose à la surpression pulmonaire.", "accidents"],
        ["Paul accélère sur les trois derniers mètres pour sortir plus vite.", "Les derniers mètres sont ceux où les volumes changent le plus : on les fait le plus lentement.", "mariotte"],
        ["L’ordinateur demande 2 minutes à 3 m ; vous sortez au bout d’une.", "Un palier obligatoire écourté expose à un accident de désaturation : on le fait en entier.", "deco"],
        ["Vous faites trois minutes de palier à 9 m, puis montez d’un trait.", "Le palier de sécurité se fait vers 3 à 5 m ; remonter ensuite 9 m d’un trait annule une partie de son intérêt.", "deco"],
        ["Tu montes les yeux rivés sur ton ordinateur, tête baissée.", "Sur les derniers mètres, on regarde vers le haut et on tourne sur soi : bateaux et obstacles.", "pa20"]
      ],
      ok: [
        ["Tu purges ton gilet par petites touches pendant toute la remontée.", "Le bon geste : l’air du gilet se dilate en montant, on l’évacue au fur et à mesure.", "mariotte"],
        ["Vous faites trois minutes de palier de sécurité entre 3 et 5 m.", "Le palier de sécurité est recommandé, même sans palier obligatoire.", "deco"],
        ["Tu remontes moins vite que tes plus petites bulles.", "C’est la bonne référence de vitesse.", "deco"],
        ["Vous restez face à face, à portée de bras, jusqu’en surface.", "Chacun surveille l’autre pendant la phase la plus sensible : parfait.", "pa20"],
        ["Tu lèves un bras au-dessus de la tête sur les derniers mètres.", "Le bras levé protège la tête d’une coque ou d’un obstacle en surface.", "pa20"],
        ["Tu tournes sur toi-même en regardant vers le haut avant de sortir.", "Tour d’horizon avant de sortir : on repère les bateaux.", "pa20"],
        ["Jade expire doucement en continu sur les deux derniers mètres.", "Pas indispensable si elle respire normalement, mais sans aucun danger.", "accidents"],
        ["Ton ordinateur bipe et tu ralentis jusqu’à ce qu’il se taise.", "L’alarme de vitesse sert à ça : tu as bien réagi.", "n2-ordi"],
        ["Vous commencez la remontée à 70 bar, la réserve prévue est à 50.", "Vous gardez la réserve pour le palier et la surface : bien géré.", "pa20"],
        ["Paul remonte en tournant lentement autour du bout de mouillage.", "Remontée lente avec un repère : rien d’anormal.", "pa20"]
      ] },

    { id: "surface", title: "En surface, retour au bateau", art: "boat", sub: "Vous venez de sortir, le bateau est à 40 m.",
      bad: [
        ["Tu remontes ton masque sur ton front en attendant le bateau.", "Masque sur le front : il peut tomber, et c’est souvent lu comme un signe de détresse. On le garde sur le visage ou au cou.", "pa20"],
        ["Paul dégonfle son gilet en attendant le bateau en surface.", "En surface, on garde le gilet gonflé pour flotter sans effort et ne pas s’épuiser.", "archimede"],
        ["Jade nage vers l’arrière du bateau, le moteur encore en marche.", "Danger de l’hélice : on attend le signal du pilote et on approche moteur coupé, par l’échelle.", "regles"],
        ["Vous nagez vers le bateau chacun à votre rythme, dispersés.", "La palanquée reste groupée jusqu’au bateau : un plongeur isolé en surface se repère mal.", "pa20"],
        ["Jade a des fourmis dans le bras et dit que ça va passer.", "Signe possible d’accident de désaturation : on prévient le DP tout de suite, oxygène et surveillance.", "accidents"],
        ["Paul tousse et crache un peu de mousse rosée après la sortie.", "Signe possible de surpression pulmonaire : alerte immédiate du DP, oxygène, secours.", "accidents"],
        ["Pour dire que tout va bien, tu agites ton bras de haut en bas.", "Le bras qui s’agite, c’est le signe de détresse en surface. « Tout va bien », c’est la main posée sur la tête.", "n1-signes"],
        ["Tu lâches ton lest pour remonter à l’échelle plus facilement.", "On tend son lest au pilote ; lâché, il coule et peut blesser un plongeur en dessous.", "regles"]
      ],
      ok: [
        ["Tu gonfles ton gilet dès que ta tête sort de l’eau, en surface.", "Premier réflexe en surface : flotter sans effort.", "archimede"],
        ["Vous faites le signe « tout va bien », main posée sur la tête.", "C’est le signe de surface que le bateau attend.", "n1-signes"],
        ["Tu ne retires pas ton masque avant d’être arrivé à l’échelle.", "Le masque reste en place : on voit, on respire au tuba, il ne se perd pas.", "pa20"],
        ["Paul tend son lest puis son bloc au pilote avant de monter.", "Monter allégé à l’échelle évite les chutes : c’est l’usage.", "materiel"],
        ["Vous restez groupés en attendant que le bateau vienne à vous.", "Une palanquée groupée se repère facilement : c’est parfait.", "pa20"],
        ["Jade respire sur son tuba, le détendeur à portée de main.", "Elle économise son air et garde son détendeur accessible : très bien.", "materiel"],
        ["Tu annonces au DP votre profondeur maxi et votre durée.", "Le DP note les paramètres de chaque palanquée : c’est attendu.", "regles"],
        ["Tu bois un verre d’eau dès que tu es remonté sur le bateau.", "S’hydrater après la plongée aide l’élimination de l’azote.", "physio"],
        ["Vous attendez que le pilote coupe le moteur pour approcher.", "On n’approche jamais d’un bateau moteur en marche : bon réflexe.", "regles"]
      ] },

    { id: "apres", title: "Après la plongée", art: "boat", sub: "Retour au port, deux plongées prévues aujourd’hui.",
      bad: [
        ["Paul enchaîne des longueurs en apnée dans la piscine de l’hôtel.", "L’apnée et l’effort juste après une plongée favorisent l’accident de désaturation.", "deco"],
        ["Jade a mal à l’épaule et pense à un faux mouvement avec le bloc.", "Une douleur articulaire après plongée peut être un accident de désaturation : on le signale au DP, sans attendre.", "accidents"],
        ["Tu replonges en apnée à 8 m pour récupérer ta palme tombée.", "Une apnée profonde juste après une plongée en scaphandre est déconseillée : risque d’accident de désaturation.", "deco"],
        ["Paul prend une douche très chaude puis un sauna juste après.", "La chaleur intense juste après plongée favorise la formation de bulles : on attend.", "deco"],
        ["Jade rentre en voiture par un col à 1 200 m d’altitude.", "Monter en altitude juste après une plongée revient à baisser la pression : risque d’accident de désaturation.", "deco"],
        ["Tu fais une séance de musculation intense une heure après.", "Les efforts violents après une plongée favorisent l’accident de désaturation.", "deco"],
        ["Paul, très fatigué et engourdi, part faire la sieste dans sa cabine.", "Fatigue anormale et engourdissement après plongée : on prévient le DP, ce sont des signes d’alerte.", "accidents"],
        ["La deuxième plongée est prévue plus profonde que la première.", "Profil inversé : on fait la plongée la plus profonde en premier.", "deco"]
      ],
      ok: [
        ["Tu bois un grand verre d’eau en rentrant au port.", "Bonne hydratation : elle aide l’élimination de l’azote.", "physio"],
        ["Vous remplissez vos carnets de plongée sur le bateau.", "Garder la trace de ses plongées est utile pour la suite et pour le moniteur.", "regles"],
        ["Jade rince son détendeur à l’eau douce, le bouchon en place.", "Le bon entretien : le bouchon empêche l’eau d’entrer dans le premier étage.", "materiel"],
        ["Paul garde son ordinateur au poignet jusqu’au lendemain.", "L’ordinateur continue de suivre la désaturation : c’est très bien.", "n2-ordi"],
        ["Tu signales au DP une petite gêne d’oreille qui disparaît.", "Signaler une gêne, même passagère, c’est le bon réflexe.", "accidents"],
        ["Vous attendez 24 h avant de prendre l’avion du retour.", "Délai prudent après plusieurs plongées : c’est ce qui est conseillé.", "deco"],
        ["Jade ne reste pas au soleil et se repose avant la deuxième plongée.", "Repos et pas de coup de chaud entre deux plongées : parfait.", "physio"],
        ["La deuxième plongée est prévue moins profonde que la première.", "Profil classique : la plus profonde d’abord.", "deco"],
        ["Paul range son bloc couché et calé au fond du bateau.", "Un bloc debout peut tomber et blesser : couché et calé, c’est le bon rangement.", "materiel"]
      ] }
  ];
  /* Compatibilité : items = toutes les observations, [texte, erreur ?, explication, module]. */
  G.scenes.forEach(s => { s.items = s.bad.map(x => [x[0], 1, x[1], x[2]]).concat(s.ok.map(x => [x[0], 0, x[1], x[2]])); });
})();
