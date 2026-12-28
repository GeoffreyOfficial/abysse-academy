/* Abysse Academy · audit cours et quiz e2 : compléments de cours (C.enrich), schémas (C.addDiagrams), questions ajoutées EN FIN de quiz. */
(function () {
  "use strict";
  const C = AA.content, D = C.dgb || {};
  const VAL = `<div class="callout trap"><span class="eyebrow">À faire valider</span>`;

  if (D.flow) C.addDiagrams({
    "e2a-methode": () => D.cycle(["Annoncer l’objectif", "Démontrer lentement", "L’élève essaie", "Corriger un point", "Valider ou répéter"], "Méthode", "La boucle d’un exercice bien enseigné : on la répète autant de fois que nécessaire, un seul point corrigé à chaque tour."),
    "e2a-secu": () => D.flow([["Avant", "Forme, matériel, lest, consignes simples."], ["Au départ de l’exercice", "Air contrôlé, élève face à toi, secours prêt."], ["Pendant", "Yeux, respiration, position, flottabilité."], ["Au moindre doute", "Contact, signe calme, arrêt, stabilisation."], ["Après", "Air, état de l’élève, note au carnet."]], "La surveillance d’un élève, de la préparation au retour."),
    "e2a-eval": () => D.flow([["Critères écrits", "Observables, connus de l’élève avant."], ["Observation", "Un point à la fois, dans plusieurs situations."], ["Retour", "Réussi d’abord, une correction, un geste montré."], ["Décision", "Validé, à refaire, ou conditions à changer."], ["Trace", "Carnet : date, lieu, critères atteints."]], "De l’observation à la validation d’une compétence."),
    "e2a-n1mer": () => D.flow([["Briefing à terre", "Objectif, signes, mise à l’eau, que faire si…"], ["Surface", "Contrôle du lestage, des signes, de l’état de l’élève."], ["Descente", "Au bout, oreilles, élève face à toi."], ["Exercices", "Peu profond, sur le sable, avant la découverte."], ["Remontée et retour", "Lente, palier ensemble, aide à l’échelle."]], "Une plongée du N1 en mer, étape par étape."),
    "e2a-alerte": () => D.flow([["Constat", "Un problème en surface ou au fond."], ["Premiers gestes", "Mettre en sécurité, secourir, oxygène si besoin."], ["Alerte du DP", "Il décide et organise les secours."], ["Appel des secours", "Moyen de communication prévu avant le départ."], ["Accueil et compte rendu", "Heure, profondeur, gestes, fiche de sécurité."]], "La chaîne d’alerte d’un accident, à connaître avant de quitter le port."),
    "e2a-demande": () => D.flow([["Signe", "L’élève fait « manque d’air » et se tourne vers toi."], ["Octopus", "Tu lui donnes ton détendeur de secours, il le prend en main."], ["Contact", "Tu le tiens par le gilet, face à face."], ["Respiration", "Tu attends qu’il respire calmement."], ["Palmage", "Vous palmez ensemble, puis on reprend son propre détendeur."]], "Demande d’air : ce que fait l’encadrant, dans l’ordre."),
    "e2a-remonte": () => D.flow([["Repérer", "L’élève monte, vide son gilet ou palme vers le haut."], ["Freiner", "Saisir, purger le gilet, appuyer sur la tête de l’élève si besoin."], ["Garder les autres", "Les élèves restants restent groupés."], ["En surface", "Respiration, conscience, état général."], ["Informer", "DP, surveillance, note sur la fiche."]], "Remontée incontrôlée : l’ordre des priorités (procédure exacte à fixer avec le DP).")
  });

  C.enrich("e2-enseigner20", {
    essentiel: `<figure data-diagram="e2a-methode"></figure>
<h3>Trois types d’objectif à bien distinguer</h3>
<div class="tbl"><table><tr><th>Type</th><th>Ce que l’élève fait</th><th>Exemple</th></tr>
<tr><td>Savoir</td><td>Il explique ou reconnaît</td><td>Citer les signes de remontée</td></tr>
<tr><td>Savoir-faire</td><td>Il exécute un geste</td><td>Vider son masque à 6 m</td></tr>
<tr><td>Savoir-être</td><td>Il se comporte avec sécurité</td><td>Regarder son encadrant avant de s’éloigner</td></tr></table></div>
<h3>Une consigne efficace</h3>
<ul><li><b>Courte</b> : un verbe d’action, une seule idée (« souffle par le nez »).</li>
<li><b>Positive</b> : on dit ce qu’il faut faire, pas ce qu’il faut éviter.</li>
<li><b>Vérifiée</b> : l’élève la reformule ou la montre avant de plonger.</li></ul>
<h3>Adapter à l’élève</h3>
<ul><li><b>Anxieux</b> : exercices plus courts, contact physique rassurant, victoire facile pour commencer.</li>
<li><b>Confiant ou pressé</b> : lui rappeler les critères, car il valide vite en apparence.</li>
<li><b>Enfant ou adolescent</b> : consignes très simples, jeux, séances plus courtes. Règles propres aux mineurs : à faire valider par un moniteur.</li>
<li><b>Élève qui apprend vite</b> : ajouter de la difficulté (autre position, autre profondeur), pas des exercices en plus.</li></ul>
<div class="callout ex"><span class="eyebrow">Exemple</span>Élève qui lâche son détendeur de façon brusque : plutôt que « ne fais pas ça », tu dis « expire doucement pendant que ton détendeur est dehors » et tu montres. Consigne positive, une seule idée, démonstration.</div>`,
    approfondir: `<h3>Pourquoi démontrer sans parler</h3><p>Sous l’eau, la démonstration est le seul vrai support : lente, exagérée, face à l’élève et à sa hauteur. On annonce le contenu <b>avant</b> la mise à l’eau, on le montre sans commentaire, puis on laisse faire.</p>
<h3>Le cercle de contrôle</h3><p>Avant chaque exercice, trois vérifications : air suffisant, élève détendu, environnement dégagé. Si l’une manque, l’exercice est reporté, pas forcé.</p>`,
    memo: [["Objectif", "Un seul, mesurable, annoncé à l’avance."], ["Consigne", "Courte, positive, vérifiée."], ["Boucle", "Démontrer, essayer, corriger un point, répéter."]],
    moniteur: ["Comment adaptes-tu une même séance à un élève anxieux et à un élève très sûr de lui ?"]
  });
  C.addQuestions("e2-enseigner20", [
    { q: "Un moniteur dit à son élève « ne remonte surtout pas pendant le vidage ». Qu’est-ce qui n’est pas optimal dans cette consigne ?", c: ["Elle est trop courte pour que l’élève la retienne", "Elle dit ce qu’il faut éviter plutôt que le geste à faire", "Elle devrait être donnée uniquement sous l’eau", "Elle est correcte, car elle insiste sur le danger principal"], a: 1, e: "Une consigne positive (« reste à la même profondeur, souffle par le nez ») guide mieux le geste." },
    { q: "Citer les signes de remontée est un objectif de type…", c: ["savoir-faire", "savoir-être", "savoir, car il porte sur une connaissance", "savoir-faire et savoir-être à la fois"], a: 2, e: "Un savoir se vérifie par l’explication ; un savoir-faire par un geste exécuté." },
    { q: "Ton élève réussit trop vite, sans effort apparent. La meilleure réaction ?", c: ["Valider tout de suite pour gagner du temps", "Lui faire refaire l’exercice cinq fois identique", "Compliquer la situation (position ou profondeur) en gardant les critères", "Passer à une compétence totalement différente"], a: 2, e: "On ajoute de la difficulté, pas du volume : on vérifie la maîtrise." },
    { q: "Quelle démonstration est correcte pour un exercice de lâcher-reprise d’embout ?", c: ["Lente, face à l’élève, en exagérant l’expiration continue", "Rapide, pour montrer que c’est facile", "Dos à l’élève, pour qu’il voie comme toi", "Complète mais commentée avec des gestes continus"], a: 0, e: "Lenteur, face à face, gestes exagérés : l’élève copie ce qu’il voit." },
    { q: "Avant de lancer un exercice, laquelle des trois vérifications suffit-elle ?", c: ["Le souhait de l’élève de le faire", "On s’adapte en cours d’exercice", "Air suffisant, élève détendu et environnement dégagé : toutes les trois", "L’air, qui reste le principal risque à ce stade"], a: 2, e: "Si l’une manque, on reporte l’exercice." },
    { q: "Un élève anxieux est bloqué sur un exercice. Quelle stratégie convient ?", c: ["Répéter plus fort la consigne", "Le laisser seul trouver sa solution", "Lui faire refaire l’exercice cinq fois sans pause", "Simplifier, lui donner une réussite facile, puis reprendre"], a: 3, e: "Une victoire rapide restaure la confiance." },
    { q: "Pourquoi faire reformuler la consigne avant la mise à l’eau ?", c: ["Pour s’assurer qu’elle est comprise, car sous l’eau on ne peut plus l’expliquer", "Pour occuper les élèves pendant l’équipement des autres", "Pour tester la mémoire des élèves avant l’évaluation finale", "Pour gagner du temps pendant la plongée suivante"], a: 0, e: "Impossible de reformuler sous l’eau : tout se joue à terre." }
  ]);

  C.enrich("e2-securite", {
    essentiel: `<figure data-diagram="e2a-secu"></figure>
<h3>Lire un élève en quelques secondes</h3>
<div class="tbl"><table><tr><th>Ce que tu vois</th><th>Ce que ça peut dire</th><th>Ta réaction</th></tr>
<tr><td>Regard fixe, yeux écarquillés</td><td>Stress qui monte</td><td>Contact, signe « calme », attendre</td></tr>
<tr><td>Bulles rapides et courtes</td><td>Essoufflement</td><td>Arrêt, expirations longues</td></tr>
<tr><td>Palmage qui s’accélère</td><td>Effort, remontée à venir</td><td>Le saisir, le stabiliser</td></tr>
<tr><td>Main vers l’embout ou le masque</td><td>Gêne, panne possible</td><td>Vérifier air et matériel</td></tr>
<tr><td>S’éloigne du groupe</td><td>Perte de repère</td><td>Le ramener à portée de main</td></tr></table></div>
<h3>La pression de l’élève</h3>
<p>Un débutant consomme plus qu’un plongeur aguerri, surtout en début de formation. On <b>fixe la pression de remontée selon l’élève qui consomme le plus</b> et on la vérifie avant chaque exercice. Les valeurs précises sont fixées par le club : à faire valider.</p>
<div class="callout ex"><span class="eyebrow">Exemple</span>Deux élèves, 200 bar au départ. À 10 minutes, l’un a 150 bar, l’autre 110. C’est le second qui fixe le rythme : on abrège les exercices et on prévoit le retour sur lui.</div>`,
    approfondir: `<h3>Prévenir l’ADD pendant l’enseignement</h3><p>Plongées successives, yo-yo d’exercices, remontées trop rapides : l’enseignement multiplie les situations à risque. On regroupe les exercices à une profondeur, on remonte lentement et on respecte le palier de sécurité ensemble.</p>
<h3>Le matériel qui sécurise</h3><p>Un élève mal lesté, un gilet sans purge facile d’accès ou un détendeur qui respire mal créent des incidents. Le contrôle du matériel est une action de sécurité, pas une formalité.</p>`,
    memo: [["Lire", "Regard, respiration, position."], ["Consommation", "L’élève qui consomme le plus fixe le retour."], ["Intervenir", "Tôt, par contact et signe calme."]],
    moniteur: ["Comment réagis-tu au premier signe de stress chez un élève, au fond ?"]
  });
  C.addQuestions("e2-securite", [
    { q: "Deux élèves : à 10 min, l’un a 150 bar, l’autre 110 bar. Qui fixe le retour ?", c: ["Celui qui a 150 bar", "Celui qui a 110 bar, qui consomme le plus", "La moyenne des deux", "Le moniteur, selon sa propre pression uniquement"], a: 1, e: "La palanquée vit au rythme du plus gros consommateur." },
    { q: "Un élève s’éloigne tranquillement du groupe pendant que tu aides un autre. Quelle priorité ?", c: ["Finir d’abord l’aide, car il ne manifeste aucun problème", "Le rattraper en palmant vite, sans signe, puis le ramener à portée", "Faire signe à tous de remonter immédiatement", "Le laisser explorer, l’autonomie est un objectif"], a: 1, e: "Un élève éloigné est un signe d’alerte : il revient à portée de main." },
    { q: "Des bulles rapides, courtes, avec un regard fixe chez un élève : quelle interprétation ?", c: ["Il est détendu et respire à pleins poumons", "Il fait une pause normale avant un exercice", "Il est essoufflé ou stressé : on s’arrête et on le stabilise", "Il manque de lest et doit en reprendre"], a: 2, e: "Respiration rapide et courte : essoufflement ou stress." },
    { q: "Pourquoi regrouper les exercices à une même profondeur ?", c: ["Pour faciliter la photo-souvenir du groupe", "Pour limiter les remontées répétées", "Pour consommer moins d’air à chaque exercice", "Pour éviter de réchauffer l’élève trop vite"], a: 1, e: "Les yo-yo répétés augmentent le risque d’accident de désaturation." },
    { q: "Un élève mal lesté flotte trop à 3 m pendant un exercice. Pourquoi est-ce un problème de sécurité ?", c: ["Il consomme moins d’air, ce qui est dangereux pour l’exercice", "Il risque une remontée incontrôlée et se dépense à rester au fond", "Il gêne la visibilité des autres élèves au fond", "Il se réchauffe trop vite avec l’effort"], a: 1, e: "Un mauvais lestage entraîne un effort et un risque de remontée : on corrige le lest avant." },
    { q: "Avant un exercice de remontée avec une élève, tu vérifies ses 70 bar. Que fais-tu ?", c: ["Tu fais l’exercice, car 70 bar suffisent toujours", "Tu l’annules ou le raccourcis : la réserve doit rester suffisante pour le retour", "Tu lui donnes ton octopus pendant tout l’exercice", "Tu demandes à un autre élève de la surveiller"], a: 1, e: "La pression doit permettre exercice, retour et marge de sécurité ; valeur exacte à faire valider avec le club." },
    { q: "Pourquoi le matériel de l’élève (purge, lestage, détendeur) est-il contrôlé avant l’immersion ?", c: ["Parce que la fiche de sécurité le demande, sans autre raison", "Parce qu’un défaut non vu est la première cause d’incident évitable", "Parce que l’élève n’a pas le droit de le régler lui-même", "Parce que le matériel du club est peu fiable"], a: 1, e: "Prévenir coûte moins que gérer un incident au fond." }
  ]);

  C.enrich("e2-evaluer", {
    essentiel: `<figure data-diagram="e2a-eval"></figure>
<h3>Trois moments d’évaluation</h3>
<div class="tbl"><table><tr><th>Type</th><th>Quand</th><th>Rôle</th></tr>
<tr><td>Diagnostique</td><td>Avant de commencer</td><td>Où en est l’élève ? Acquis, craintes, expérience</td></tr>
<tr><td>Formative</td><td>Pendant l’apprentissage</td><td>Corriger, encourager, ajuster la séance</td></tr>
<tr><td>Certificative</td><td>En fin de parcours</td><td>Valider officiellement la compétence</td></tr></table></div>
<h3>Donner un retour qui fait progresser</h3>
<ul><li><b>Réussi</b> : un point précis (« tu es resté stable à 6 m »).</li>
<li><b>À améliorer</b> : une seule chose, avec un geste concret.</li>
<li><b>Suite</b> : ce qu’on fait la prochaine fois.</li></ul>
<h3>Autres biais à connaître</h3>
<ul><li><b>Indulgence</b> : on valide par gentillesse ou par peur de décevoir.</li>
<li><b>Sévérité</b> : on exige plus que les critères.</li>
<li><b>Fatigue de l’évaluateur</b> : on juge différemment en fin de journée.</li></ul>
<div class="callout ex"><span class="eyebrow">Exemple</span>Élève sympathique, mais son arrêt à 3 m varie de 2 m. Tu ne valides pas : « Ton arrêt est à plus ou moins 1 m, on vise une stabilité sur 30 secondes. On retravaille avec le repère. » La gentillesse n’entre pas dans les critères.</div>`,
    approfondir: `<h3>Évaluer la sécurité d’abord</h3><p>Les critères de sécurité (contrôle de remontée, gestion de l’air, communication) passent avant le style ou l’aisance. Un geste élégant mais dangereux ne se valide pas.</p>
<h3>Que faire d’un échec</h3><p>Un échec est une information : trop profond, trop tôt, trop froid, consigne mal comprise ? On cherche d’abord la cause avant de blâmer l’élève.</p>
<h3>Le carnet, un outil de suivi</h3><p>Date, site, conditions, critères atteints, point à retravailler. Il permet à un autre moniteur de reprendre sans perdre de temps.</p>`,
    memo: [["Trois évaluations", "Diagnostique, formative, certificative."], ["Retour", "Réussi, une correction, suite."], ["Biais", "Halo, première impression, indulgence."]],
    moniteur: ["Quels critères observables utilises-tu pour valider une remontée contrôlée ?"]
  });
  C.addQuestions("e2-evaluer", [
    { q: "Avant la première séance, tu demandes à l’élève son expérience et ses craintes. C’est une évaluation…", c: ["certificative", "formative, car elle sert à corriger", "diagnostique, car elle situe le point de départ", "sommative, parce qu’elle clôt la formation"], a: 2, e: "L’évaluation diagnostique précède l’apprentissage." },
    { q: "Un élève très sympathique rate son arrêt à 3 m une fois sur deux. Que fais-tu ?", c: ["Tu valides : son attitude compense", "Tu refuses de continuer avec lui", "Tu ne valides pas et tu précises le critère à atteindre", "Tu valides à condition qu’il paie une séance de plus"], a: 2, e: "On évalue sur critères, pas sur la personnalité (effet de halo)." },
    { q: "Quel biais consiste à valider par peur de décevoir un élève ?", c: ["Sévérité", "Comparaison", "Indulgence", "Première impression"], a: 2, e: "L’indulgence pousse à valider trop vite." },
    { q: "Un élève réussit un exercice mais en panique légère, gilet mal géré. Priorité d’évaluation ?", c: ["La sécurité et le contrôle du gilet, avant le style", "La rapidité du geste", "L’esthétique de la position", "Rien : la réussite suffit à valider"], a: 0, e: "Les critères de sécurité passent avant l’aisance." },
    { q: "Une élève rate un exercice en fin de journée après trois plongées. Ta première démarche ?", c: ["Lui noter l’échec dans le carnet", "Chercher la cause (fatigue, froid, consigne) avant de conclure", "La changer de groupe", "Valider pour éviter de la décourager"], a: 1, e: "L’échec est une information sur les conditions autant que sur l’élève." },
    { q: "Quelle entrée de carnet aide vraiment un autre moniteur ?", c: ["« Bien, continuer »", "« Élève à l’aise »", "« Remontée de 10 m à vitesse lente, arrêt à 3 m 30 s, à refaire sans repère »", "« Validé, quel plongeur ! »"], a: 2, e: "Date, conditions, critères atteints et point à retravailler." },
    { q: "Tu es fatigué en fin de journée et plus exigeant qu’au matin. Quel remède ?", c: ["S’appuyer sur la grille de critères écrite, la même pour tous", "Ne plus évaluer après midi", "Demander l’avis des autres élèves", "Se fier à son intuition globale"], a: 0, e: "Des critères écrits protègent des variations de l’évaluateur." }
  ]);

  C.enrich("e2-n1mer", {
    essentiel: `<figure data-diagram="e2a-n1mer"></figure>
<h3>Le contrôle du lestage en mer</h3>
<p>Le lestage change avec la combinaison, le sel et le bloc. On le contrôle <b>en surface</b>, gilet vide, poumons moyennement pleins : l’élève doit flotter au niveau des yeux. Un élève trop lesté consomme et s’épuise ; trop léger, il est instable et monte.</p>
<h3>S’orienter à son niveau</h3>
<ul><li>L’élève suit l’encadrant, le bout ou le relief : il ne s’oriente pas seul.</li>
<li>On fixe un repère simple au briefing (« le gros rocher noir »).</li>
<li>Au retour, on retrouve le bateau grâce au bout de mouillage ou à l’encadrant.</li></ul>
<div class="tbl"><table><tr><th>Condition</th><th>Adaptation de l’enseignant</th></tr>
<tr><td>Courant faible à moyen</td><td>Partir contre le courant, revenir portés</td></tr>
<tr><td>Eau froide</td><td>Exercices plus courts, vêtements adaptés, boissons chaudes en surface</td></tr>
<tr><td>Mauvaise visibilité</td><td>Élèves collés, signes plus gros, exercices très simples</td></tr>
<tr><td>Houle</td><td>Regroupement rapide en surface, aide à l’échelle</td></tr></table></div>
<div class="callout ex"><span class="eyebrow">Exemple</span>Visibilité de 3 m le matin. Tu annonces au briefing : « On reste en grappe, sans aucun éloignement, deux exercices simples puis on observe. » Tu adaptes l’objectif plutôt que de forcer le programme.</div>`,
    approfondir: `<h3>La surface, une phase à enseigner</h3><p>La surface est le moment le plus fatigant et le plus oublié : regroupement, contrôle des signes de ça va, gonflage du gilet, déplacement vers le bout. On y fait un point sur l’état de chacun avant de descendre.</p>
<h3>Observer les adaptations d’élèves</h3><p>Un élève qui descend lentement, regarde partout ou serre trop l’embout n’est pas prêt : on le laisse ralentir et on le rassure.</p>
<h3>Une plongée réussie</h3><p>Exercices faits, élèves heureux, tous en forme au retour. Le reste se rattrape.</p>`,
    memo: [["Lestage", "Contrôle en surface, gilet vide."], ["Mauvaise visibilité", "Élèves collés, programme simplifié."], ["Surface", "Phase à enseigner : regroupement et signes."]],
    moniteur: ["Quels repères choisis-tu pour retrouver le bateau avec des élèves N1 ?"]
  });
  C.addQuestions("e2-n1mer", [
    { q: "Comment contrôle-t-on le lestage d’un élève en mer ?", c: ["En surface, gilet vide, poumons moyennement pleins : flottaison au niveau des yeux", "Au fond, en vérifiant s’il remonte quand il inspire profondément", "À terre, en pesant le lest sur une balance de club", "Selon son poids uniquement, sans test dans l’eau"], a: 0, e: "On teste le lestage en conditions réelles, avec le matériel du jour." },
    { q: "Pourquoi un élève trop lesté pose-t-il problème ?", c: ["Il flotte trop et remonte tout seul", "Il s’épuise et consomme plus à palmer ou à gérer son gilet", "Il voit moins bien sans lumière", "Il est plus facilement sujet au mal de mer"], a: 1, e: "Un excès de lest fatigue et gonfle la consommation." },
    { q: "Visibilité de 3 m le jour du briefing. Que fais-tu ?", c: ["Tu maintiens le programme tel que prévu", "Tu annules toute plongée", "Tu laisses les élèves se débrouiller en surface", "Tu adaptes : élèves groupés, exercices simples, objectif réduit"], a: 3, e: "Les conditions dictent le programme, pas l’inverse." },
    { q: "Un courant léger est annoncé sur le site. Quel principe de trajet pour les élèves ?", c: ["Partir contre le courant et revenir portés", "Partir avec le courant et revenir contre", "Rester immobile au fond", "Faire de grandes distances rapidement"], a: 0, e: "On garde de l’énergie pour le retour." },
    { q: "Pourquoi faire le point en surface avant de descendre ?", c: ["Pour prendre des photos-souvenir", "Pour permettre aux élèves de se reposer un quart d’heure", "Pour vérifier l’état, les signes et le matériel de chacun", "Pour que le bateau se mette en route"], a: 2, e: "La surface est le moment de détecter tension, froid, matériel mal réglé." },
    { q: "Un élève descend lentement en regardant partout, embout serré. Quel signal ?", c: ["Il est à l’aise", "Il s’adapte au milieu mais risque de se crisper : on le laisse ralentir et on le rassure", "Il veut aller plus profond", "Il a trop de lest"], a: 1, e: "Ce comportement signale une tension : on ralentit, on rassure." },
    { q: "Le matin, un élève a très froid après 15 minutes d’eau à 14 °C. Quelle adaptation pour la plongée suivante ?", c: ["Vêtements plus chauds, exercices plus courts, boisson chaude en surface", "Faire palmer plus longtemps pour le réchauffer", "Lui retirer la combinaison pour qu’il bouge mieux", "Supprimer le briefing"], a: 0, e: "Le froid dégrade l’apprentissage et le jugement : on le prévient." }
  ]);

  C.enrich("e2-orga", {
    essentiel: `<figure data-diagram="e2a-alerte"></figure>
<h3>Qui fait quoi, avant, pendant, après</h3>
<div class="tbl"><table><tr><th>Moment</th><th>DP</th><th>Encadrant E2</th></tr>
<tr><td>Avant</td><td>Choix du site, composition des palanquées, matériel de secours</td><td>Objectifs, élèves prêts, matériel contrôlé</td></tr>
<tr><td>Pendant</td><td>Surveillance de surface, gestion du bateau</td><td>Palanquée, paramètres respectés</td></tr>
<tr><td>Après</td><td>Pointage de tous, retours, incidents</td><td>Compte rendu, carnets, matériel</td></tr></table></div>
<h3>Le briefing sécurité du bateau</h3>
<ul><li>Où se tient le matériel de secours et l’oxygène.</li>
<li>Comment on monte et on descend de l’échelle.</li>
<li>Qui prévient qui et par quel moyen en cas d’urgence.</li>
<li>Signal de rappel (par exemple, corne ou flotteur) : à fixer avec le DP.</li></ul>
<div class="callout ex"><span class="eyebrow">Exemple</span>Au retour, il manque un plongeur à l’appel de la fiche de sécurité. Le DP ne cherche pas « un peu » : il déclenche la procédure de recherche et d’alerte prévue. Un oubli de pointage est une urgence.</div>
${VAL}Moyens d’alerte exacts (VHF, numéro d’urgence en mer) et conditions de composition des palanquées : à vérifier avec ton DP et les textes en vigueur.</div>`,
    approfondir: `<h3>Le plan B concret</h3><p>Avant le départ : un site de repli abrité si le vent tourne, un exercice allégé si le froid arrive, un retour anticipé si la houle monte. Le plan B est annoncé au briefing, pas improvisé.</p>
<h3>Gérer le temps de l’élève</h3><p>Un débutant sur un bateau perd en lucidité : fatigue, soleil, mal de mer. On prévoit eau, protection et un temps d’adaptation avant de plonger.</p>`,
    memo: [["Avant", "Météo, site, plan B, élèves."], ["Chaîne d’alerte", "Constat, secours, DP, appel."], ["Pointage", "Tout le monde de retour, sinon alerte."]],
    moniteur: ["Quel est ton plan B si le vent se lève avant la sortie ?"]
  });
  C.addQuestions("e2-orga", [
    { q: "À la fin de la sortie, il manque un plongeur à l’appel de la fiche de sécurité. Que fait-on ?", c: ["On attend dix minutes, il va sûrement émerger", "On déclenche la procédure de recherche et d’alerte prévue", "On l’appelle sur son téléphone pour savoir", "On range le matériel pour ne pas perdre de temps"], a: 1, e: "Un pointage incomplet est une urgence." },
    { q: "Quel moment du briefing sécurité du bateau est indispensable ?", c: ["L’emplacement du matériel de secours et de l’oxygène", "L’historique du bateau", "La liste des espèces", "Les consignes de baignade sur la plage voisine"], a: 0, e: "Chacun doit savoir où se trouve le matériel de secours." },
    { q: "Le vent se lève avant le départ. Quel plan B est le plus cohérent ?", c: ["Maintenir le site prévu mais avec un seul exercice", "Un site de repli abrité, annoncé au briefing", "Plonger de toute façon et vérifier au retour", "Laisser les élèves choisir"], a: 1, e: "Le plan B est prévu avant, pas improvisé." },
    { q: "Qui décide d’abord de la composition des palanquées ?", c: ["L’élève le plus expérimenté", "Chaque encadrant, selon ses préférences", "Le directeur de plongée, en lien avec les encadrants", "Le propriétaire du bateau"], a: 2, e: "Le DP organise ; les effectifs exacts relèvent du Code du sport (à faire valider)." },
    { q: "Pourquoi prévoir eau et protection solaire pour les élèves avant la plongée ?", c: ["Pour le confort commercial du club", "Parce que fatigue, soleil et mal de mer diminuent la lucidité", "Parce qu’ils boiront moins en plongeant", "Parce que c’est l’habitude du DP"], a: 1, e: "Un élève fatigué avant l’eau accroît le risque d’incident." },
    { q: "Tu veux changer ta profondeur prévue pendant la séance parce que tout va bien. Que fais-tu ?", c: ["Tu changes, car tu es le seul à voir la situation", "Tu respectes les paramètres du DP, sauf si tu l’en informes avant", "Tu changes et tu notes après", "Tu demandes à l’élève de décider"], a: 1, e: "On ne modifie pas un plan sans prévenir : le DP doit pouvoir localiser sa palanquée." },
    { q: "Quel est le rôle du signal de rappel entre bateau et plongeurs ?", c: ["Faire remonter ou revenir tous les plongeurs rapidement si les conditions changent", "Signaler que le repas est prêt", "Indiquer l’heure de départ aux élèves restés à terre", "Marquer la fin du briefing"], a: 0, e: "Il se fixe avec le DP et sert à rappeler les palanquées." }
  ]);

  C.enrich("e2-exmer", {
    essentiel: `<figure data-diagram="e2a-demande"></figure>
<h3>Les erreurs fréquentes, exercice par exercice</h3>
<div class="tbl"><table><tr><th>Exercice</th><th>Erreur typique</th><th>Correction</th></tr>
<tr><td>Vidage de masque</td><td>Retenir sa respiration ou lever la tête</td><td>« Regarde en haut, souffle par le nez »</td></tr>
<tr><td>Lâcher-reprise</td><td>Bloquer la respiration embout dehors</td><td>« Un petit filet de bulles en continu »</td></tr>
<tr><td>Demande d’air</td><td>Se précipiter vers la surface</td><td>Signe, regard, contact, octopus</td></tr>
<tr><td>Stabilisation</td><td>Trop gonfler puis purger brusquement</td><td>Petites touches, poumon-ballast</td></tr>
<tr><td>Remontée contrôlée</td><td>Remonter plus vite que ses bulles</td><td>Suivre l’encadrant, expirer</td></tr></table></div>
<h3>Ordre conseillé d’une séance d’exercices</h3>
<ol><li>Échauffement : respiration, stabilisation.</li><li>Exercices demandant le plus de concentration.</li><li>Exercices de sécurité (octopus, demande d’air).</li><li>Découverte, remontée, palier.</li></ol>
<div class="callout ex"><span class="eyebrow">Exemple</span>Vidage de masque raté trois fois à cause du regard vers le bas. Une correction : « regarde vers moi et souffle par le nez ». Pas de théorie de pression, un geste concret, essai suivant.</div>`,
    approfondir: `<h3>Le niveau de réussite attendu</h3><p>En mer, on n’attend pas la perfection de piscine : on attend un geste <b>sûr</b>. Le critère reste la sécurité : l’élève ne remonte pas, ne panique pas, reprend une respiration normale.</p>
<h3>Quand renoncer à un exercice</h3><p>Froid, houle, visibilité nulle, élève tendu, air bas : on supprime l’exercice et on continue en découverte. Ne rien forcer est un choix pédagogique.</p>`,
    memo: [["Vidage", "Regard haut, souffle par le nez."], ["Lâcher-reprise", "Filet de bulles continu."], ["Renoncer", "Quand froid, tension ou air bas."]],
    moniteur: ["Quel exercice supprimes-tu en premier quand les conditions se dégradent ?"]
  });
  C.addQuestions("e2-exmer", [
    { q: "Un élève rate trois fois son vidage de masque en regardant vers le bas. Quelle correction ?", c: ["« Retiens bien ta respiration »", "« Regarde vers moi et souffle par le nez » en le montrant", "Une explication complète sur la pression de l’eau", "Le laisser recommencer sans rien dire"], a: 1, e: "Une seule correction concrète, montrée." },
    { q: "Au lâcher-reprise, l’élève bloque sa respiration, embout dehors. Risque principal ?", c: ["Surpression pulmonaire à la remontée", "Mal d’oreilles", "Perte de lest", "Buée dans le masque"], a: 0, e: "Retenir son souffle en remontant est dangereux : l’expiration doit rester continue." },
    { q: "Dans l’ordre conseillé, quel exercice vient en premier ?", c: ["La remontée contrôlée", "La demande d’air, pour sécuriser vite", "Un échauffement : respiration et stabilisation", "Le lâcher-reprise d’embout"], a: 2, e: "On commence par le calme avant les exercices exigeants." },
    { q: "Pendant la stabilisation, l’élève gonfle puis purge brusquement. Que lui conseilles-tu ?", c: ["Utiliser de petites touches et son poumon-ballast", "Mettre plus de lest", "Se tenir au fond avec les mains", "Arrêter l’exercice définitivement"], a: 0, e: "Petits ajustements, respiration comme régulateur." },
    { q: "Il y a houle, froid et visibilité nulle. Le plus cohérent ?", c: ["Faire tous les exercices prévus", "Supprimer ou alléger les exercices et poursuivre en découverte", "Reporter les exercices à la fin de la plongée", "Descendre plus profond pour trouver de l’eau calme"], a: 1, e: "Ne rien forcer est un choix pédagogique." },
    { q: "Pendant la demande d’air, que doit-on voir avant la prise de l’octopus ?", c: ["Que l’élève remonte seul", "Un signe « manque d’air » et le regard de l’élève vers toi", "Que l’élève retire son masque", "Que l’élève gonfle son gilet"], a: 1, e: "Signe, regard, contact, puis octopus." },
    { q: "Quel est le critère de réussite en mer d’un vidage de masque ?", c: ["Le geste le plus rapide possible", "Un geste sûr : pas de remontée, pas de panique, respiration normale", "Un masque parfaitement sec", "Cinq exercices enchaînés"], a: 1, e: "La sécurité prime sur l’aspect parfait." }
  ]);

  C.enrich("e2-incidents", {
    essentiel: `<figure data-diagram="e2a-remonte"></figure>
<h3>Distinguer vite : incident, accident, urgence</h3>
<div class="tbl"><table><tr><th>Type</th><th>Définition</th><th>Exemple</th><th>Action</th></tr>
<tr><td>Incident</td><td>Problème résolu sans conséquence</td><td>Masque inondé</td><td>Régler, noter</td></tr>
<tr><td>Accident</td><td>Conséquence physique possible</td><td>Remontée rapide, malaise</td><td>Surveiller, oxygène, DP</td></tr>
<tr><td>Urgence vitale</td><td>Danger immédiat</td><td>Inconscience, noyade</td><td>Secours, alerte, oxygène</td></tr></table></div>
<h3>Signes qui doivent alerter après la sortie</h3>
<ul><li>Fatigue anormale, maux de tête, vertiges.</li><li>Douleurs articulaires, fourmillements, troubles de la vue.</li><li>Difficulté respiratoire, toux, essoufflement.</li></ul>
<p>Dans le doute, <b>oxygène, repos, alerte</b> : c’est le DP qui décide de la suite.</p>
<div class="callout ex"><span class="eyebrow">Exemple</span>Une élève remonte en 10 secondes depuis 8 m, puis dit « je vais bien ». Trente minutes plus tard, elle se plaint d’un fourmillement dans le bras. Tu préviens le DP, tu mets de l’oxygène et tu notes les paramètres. Elle n’est pas « juste fatiguée ».</div>
${VAL}Numéros et moyens d’alerte en mer, ainsi que la conduite en cas d’accident de désaturation : à faire valider avec ton DP et ton formateur.</div>`,
    approfondir: `<h3>Après l’incident : le débriefing sans culpabiliser</h3><p>Ce qui s’est passé, pourquoi, comment l’éviter. L’élève ne doit pas retenir « j’ai raté », mais « on a trouvé la cause ».</p>
<h3>Les incidents du moniteur lui-même</h3><p>Le moniteur peut avoir froid, un souci de matériel ou un malaise : il signale et fait remonter, comme il le demande à ses élèves. Un encadrant qui cache son problème met toute la palanquée en danger.</p>`,
    memo: [["Trois niveaux", "Incident, accident, urgence vitale."], ["Doute", "Oxygène, repos, alerte."], ["Moniteur", "Il signale aussi ses propres problèmes."]],
    moniteur: ["Comment annonces-tu un incident à un élève sans le culpabiliser ?"]
  });
  C.addQuestions("e2-incidents", [
    { q: "Un masque se remplit d’eau, l’élève le vide et poursuit. On parle de…", c: ["accident de désaturation", "urgence vitale", "incident, résolu sans conséquence", "panne d’air"], a: 2, e: "Un incident se règle sur place et se note." },
    { q: "Une élève remonte vite, dit aller bien, puis ressent des fourmillements 30 minutes plus tard. Réaction ?", c: ["Elle est fatiguée : repos au soleil", "Oxygène, DP prévenu, paramètres notés", "Un nouveau plongeon pour recompresser", "Attendre le lendemain"], a: 1, e: "Des signes tardifs après remontée rapide imposent oxygène et alerte." },
    { q: "Dans le doute sur un état de santé après plongée, l’ordre correct est…", c: ["Attendre, puis noter", "Alerter, puis oxygène", "Oxygène, repos, alerte", "Boire de l’eau, puis rentrer"], a: 2, e: "Mettre en sécurité d’abord, puis le DP décide." },
    { q: "Pourquoi l’encadrant doit-il signaler ses propres malaises ou pannes ?", c: ["Pour mériter la confiance du club", "Parce qu’un encadrant dissimulant son problème met la palanquée en danger", "Parce que l’assurance l’exige toujours", "Pour changer de palanquée"], a: 1, e: "Le moniteur applique ce qu’il exige des élèves." },
    { q: "Pendant une remontée incontrôlée d’élève, tu freines puis tu regardes d’abord…", c: ["Les autres élèves, qui restent seuls à 12 m", "L’heure d’arrivée du bateau", "Si l’élève est sain en surface : respiration, conscience", "Ton propre ordinateur"], a: 2, e: "On s’assure de l’état de l’élève, après avoir protégé ceux qui restent groupés." },
    { q: "Au débriefing d’un incident, quelle phrase est la plus formatrice ?", c: ["« Tu as encore raté »", "« Ce n’est rien, on oublie »", "« Voici ce qui s’est passé, pourquoi, et comment on l’évite »", "« La prochaine fois, tu ne feras pas ça »"], a: 2, e: "On cherche la cause sans culpabiliser." },
    { q: "Pourquoi noter même un incident bénin ?", c: ["Pour protéger les élèves suivants et adapter la formation", "Pour remplir une case administrative", "Pour faire un bilan annuel du club", "Pour s’en servir en cas de litige uniquement"], a: 0, e: "Un incident n’est jamais caché : il sert à protéger." }
  ]);
})();
