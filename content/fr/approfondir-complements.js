/* Abysse Academy · contenu FR · Approfondir des cours qui n'en avaient pas (2.43.4) */
(function () {
  "use strict";
  const C = AA.content;
  C.extend("r-bilan", { approfondir: `<h3>Pourquoi cet ordre précis</h3>
<p>On cherche d’abord ce qui tue vite : une victime qui ne respire pas n’a que quelques minutes devant elle. Tant que ce bilan vital n’est pas fait, on ne s’occupe pas du reste. Le bilan complémentaire, lui, renseigne les secours et le médecin.</p>
<h3>Les erreurs classiques</h3>
<ul><li>Vérifier la respiration moins de 10 secondes, ou regarder sans basculer la tête : le souffle est alors mal jugé.</li><li>Prendre des hoquets lents et bruyants pour une respiration normale : c’est un signe d’arrêt cardiaque.</li><li>Oublier de noter l’heure : elle conditionne le traitement.</li></ul>
<h3>Ce qu’on transmet aux secours</h3>
<p>Une phrase courte et ordonnée : qui (âge, état), quoi (signes), quand (heure des premiers signes, de la sortie de l’eau, de la mise sous oxygène), la plongée (profondeur, durée, paliers, remontée), et l’évolution depuis. Rien ne se transmet de mémoire : tout est noté sur la fiche d’évacuation.</p>` });
  C.extend("r-rcp", { approfondir: `<h3>Pourquoi les compressions d’abord</h3>
<p>Après un arrêt cardiaque, le sang ne circule plus et le cerveau manque d’oxygène en quelques minutes. Les compressions remplacent le cœur : on fait circuler le sang qui reste chargé en oxygène. Les interrompre le moins possible est l’un des points les plus importants.</p>
<h3>Le défibrillateur</h3>
<p>Un défibrillateur automatique externe (DAE) analyse seul le rythme du cœur et ne délivre un choc que s’il est utile. On le pose le plus tôt possible : on suit ses instructions vocales, on s’assure que personne ne touche la victime pendant l’analyse et le choc, puis on reprend les compressions tout de suite. Sur le bateau, on sèche le torse avant de poser les électrodes.</p>
<h3>Spécificités du milieu aquatique</h3>
<ul><li>Chez le noyé, on commence par des insufflations : le cœur s’arrête par manque d’oxygène.</li><li>On évite de faire vomir : si cela arrive, on tourne la tête sur le côté et on dégage la bouche.</li><li>L’oxygène en réanimation est donné avec un insufflateur relié à la bouteille, par une personne formée.</li></ul>
<span class="eyebrow">À faire valider</span>Les chiffres exacts (rythme, profondeur, insufflations) évoluent avec les recommandations : ils s’apprennent en formation sur mannequin.` });
  C.extend("r-sortie", { approfondir: `<h3>Penser sécurité avant vitesse</h3>
<p>Un sauveteur épuisé ou blessé n’aide plus personne. On évalue le courant, la houle, la distance au bateau et son propre air avant de partir. Se faire aider par l’équipage est un réflexe, pas une faiblesse.</p>
<h3>Remontée d’une victime inconsciente</h3>
<p>Si la victime est encore au fond, on la remonte en la tenant, en purgeant son gilet pour contrôler la vitesse, et on garde ses voies aériennes dégagées (tête légèrement en arrière). Une victime inconsciente qui a respiré sous l’eau peut avoir de l’eau dans les voies respiratoires : en surface, on vérifie tout de suite sa respiration.</p>
<h3>Les pièges du bateau</h3>
<ul><li>Échelle et bastingage : gestes lents, victime à plat dès que possible.</li><li>Semi-rigide : la victime est hissée par le boudin, plusieurs personnes tirant ensemble.</li><li>Dès la victime à bord : à l’abri du soleil et du vent, bilan, oxygène, alerte, fiche.</li></ul>` });
  C.extend("r-acc", { approfondir: `<h3>Pourquoi les signes sont trompeurs</h3>
<p>L’accident de décompression peut débuter longtemps après la sortie de l’eau, avec des signes banals : fatigue, courbatures, démangeaisons. Les signes neurologiques (engourdissements, faiblesse, troubles de la parole ou de la vue) sont les plus graves. Dans le doute après une plongée, on traite comme un accident.</p>
<h3>Facteurs qui augmentent le risque</h3>
<ul><li>Remontée rapide, plongée profonde ou longue, plongées successives.</li><li>Effort, froid, déshydratation, fatigue.</li><li>Palier oublié ou écourté, vol en avion ou altitude trop tôt après la plongée.</li></ul>
<h3>La conduite à tenir</h3>
<p>Allonger la victime, lui faire respirer de l’oxygène pur au débit maximal, la garder au chaud, lui donner de l’eau plate si elle est consciente et sans trouble, alerter (CROSS, 196, ou secours) et préparer la fiche. On n’envoie jamais la victime « se recompresser » à l’eau.</p>` });
  C.extend("nx-calculs", { approfondir: `<h3>Vérifier un résultat avant de plonger</h3>
<p>Trois réflexes évitent la plupart des erreurs : retrouver un ordre de grandeur (le nitrox 32 % a une MOD autour de 33 m, le 36 % autour de 28 m), contrôler que la MOD diminue quand le pourcentage d’oxygène augmente, et refaire le calcul avec la Pp O₂ imposée par la structure (1,4 ou 1,6 bar).</p>
<h3>MOD, profondeur équivalente et décompression</h3>
<ul><li>La MOD protège contre l’oxygène (Paul Bert) : elle dépend de la Pp O₂ max choisie.</li><li>L’EAD indique la charge en azote : plus il y a d’oxygène, plus l’EAD est faible, donc moins de décompression que l’air à la même profondeur.</li><li>Ces deux valeurs ne se lisent pas à la place l’une de l’autre : un nitrox peut avoir une bonne EAD et une MOD dépassée.</li></ul>
<h3>Cas particulier : la Pp O₂ en décompression</h3>
<p>Plus on a besoin d’oxygène aux paliers, plus on s’intéresse à des Pp O₂ plus hautes à faible profondeur : c’est l’objet du nitrox confirmé, sous réserve du cursus.</p>` });
  C.extend("nx-toxo", { approfondir: `<h3>Deux toxicités, deux échelles de temps</h3>
<p>Paul Bert (neurologique) frappe vite et dépend de la Pp O₂ ; Lorrain Smith (pulmonaire) s’installe lentement et dépend de la dose cumulée. On évite la première en respectant la MOD, la seconde en limitant les expositions longues et répétées.</p>
<h3>Reconnaître et réagir</h3>
<ul><li>À la moindre alerte (vision en tunnel, bourdonnements, tremblement des lèvres) : on remonte calmement et on prévient l’équipier.</li><li>En cas de convulsion : l’équipier retient l’embout si possible, remonte la victime sans bloquer sa respiration, puis déclenche les secours.</li><li>Après une crise, la plongée est terminée et un avis médical est nécessaire.</li></ul>
<h3>Facteurs qui abaissent le seuil</h3>
<p>L’effort, le froid, le CO₂ (essoufflement) et l’immersion rendent la crise possible à une Pp O₂ plus basse : la limite est une barrière de sécurité, pas un seuil garanti.</p>` });
  C.extend("nx-confirme", { approfondir: `<h3>Pourquoi un gaz de décompression</h3>
<p>Aux paliers, respirer un mélange plus riche en oxygène augmente le gradient d’élimination de l’azote : on élimine plus vite. En contrepartie, il faut respecter la MOD de chaque mélange et ne l’utiliser qu’à la profondeur prévue.</p>
<h3>Règles de discipline</h3>
<ul><li>Chaque bloc est étiqueté : mélange, MOD, nom et analyse.</li><li>On analyse soi-même son mélange et on signe le registre.</li><li>On ne change de gaz qu’à la profondeur prévue, en annonçant et en vérifiant avec l’équipier.</li><li>L’ordinateur est réglé sur le gaz respiré, et on revient au gaz de fond en cas de doute.</li></ul>
<h3>Matériel et risque d’incendie</h3>
<p>Un mélange très riche en oxygène exige un matériel nettoyé et compatible oxygène : l’oxygène entretient la combustion, et une graisse ordinaire peut s’enflammer. On ne bricole jamais un robinet ou un détendeur oxygène.</p>
<span class="eyebrow">À faire valider</span>Le cursus nitrox confirmé et ses limites sont fixés par la fédération : vérifie avec ton moniteur.` });
  C.extend("e1-public", { approfondir: `<h3>Adapter sans abaisser la sécurité</h3>
<p>On adapte la forme (durée, vocabulaire, rythme, matériel), jamais le fond : un enfant ou une personne anxieuse a les mêmes règles de sécurité qu’un adulte, avec plus de surveillance.</p>
<h3>Observer plutôt qu’attendre une plainte</h3>
<ul><li>Enfant : lèvres violettes, frissons, silence soudain, regard fuyant : on sort de l’eau.</li><li>Anxieux : respiration rapide, gestes brusques, agrippement : on revient en surface, on rassure, on reprend plus doucement.</li><li>Senior : essoufflement, fatigue, froid : on écourte et on laisse récupérer.</li></ul>
<h3>La communication</h3>
<p>Phrases courtes, démonstration avant exécution, vérification de la compréhension (« montre-moi »), encouragements concrets. On valorise la progression plutôt que la performance.</p>
<span class="eyebrow">À faire valider</span>Limites d’âge, de profondeur et brevets spécifiques : à vérifier dans les textes en vigueur avec ton formateur.` });
  C.extend("e2-n1mer", { approfondir: `<h3>Les trois temps d’une plongée de formation</h3>
<p>Briefing (objectifs, signes, consignes), plongée (exercices puis découverte), débriefing (ce qui a marché, ce qu’on refait). Le débriefing, dans le bateau, avec un carnet, est ce qui fait progresser l’élève.</p>
<h3>Rester maître de la situation</h3>
<ul><li>Garder les élèves à portée de main et de vue, surtout au début.</li><li>Contrôler l’air de chacun à intervalles réguliers.</li><li>Prévoir une porte de sortie : si un élève est mal à l’aise, on interrompt, même si le programme n’est pas terminé.</li></ul>
<h3>Valider ou non une compétence</h3>
<p>Une compétence est validée quand elle est réalisée de façon fiable, en autonomie, dans les conditions du milieu naturel, pas quand elle a réussi une fois. Mieux vaut refaire une séance que valider trop tôt.</p>
<span class="eyebrow">À faire valider</span>Les critères exacts de validation des compétences N1 sont ceux de la fédération : à vérifier avec ton formateur.` });
  C.extend("e2-orga", { approfondir: `<h3>La chaîne de responsabilité</h3>
<p>Le directeur de plongée (DP) est responsable de l’organisation et de la sécurité de la plongée ; l’encadrant est responsable de sa palanquée. Chacun annonce ce qu’il fait et respecte les paramètres fixés : on ne modifie pas un plan sans prévenir.</p>
<h3>Préparer le matériel de secours</h3>
<ul><li>Oxygène vérifié (bouteille pleine, détendeur, masques), trousse de secours, moyen d’alerte.</li><li>Fiche de sécurité remplie avant le départ.</li><li>Plan d’évacuation connu de tous : où, par qui, comment.</li></ul>
<h3>Après la plongée</h3>
<p>Retour de tous les plongeurs, pointage sur la fiche, compte rendu des incidents, carnets remplis, matériel rincé. Un oubli de pointage est une situation d’alerte à part entière.</p>
<span class="eyebrow">À faire valider</span>Effectifs, qualifications et documents obligatoires : fixés par la réglementation en vigueur.` });
  C.extend("e2-exmer", { approfondir: `<h3>Démontrer, faire faire, corriger</h3>
<p>On montre l’exercice entier, lentement, puis l’élève le refait sous surveillance, puis on corrige un seul point à la fois. Corriger plusieurs défauts à la fois noie l’élève.</p>
<h3>Choisir l’exercice selon l’état de l’élève</h3>
<ul><li>Élève détendu et bien lesté : exercices de maîtrise (stabilisation, remontée).</li><li>Élève froid, essoufflé ou tendu : on simplifie, on raccourcit, on remonte.</li><li>Élève qui a réussi : on passe à la découverte, c’est la récompense.</li></ul>
<h3>Erreurs fréquentes de l’encadrant</h3>
<p>Trop parler sous l’eau, s’éloigner des élèves, enchaîner trop d’exercices, oublier de contrôler l’air, ne pas laisser de temps pour l’émerveillement.</p>` });
  C.extend("e2-incidents", { approfondir: `<h3>Prévenir plutôt que gérer</h3>
<p>La majorité des incidents se préviennent : lestage correct, matériel vérifié, briefing clair, élèves groupés, air contrôlé. Un élève qui s’éloigne ou s’agite est un signe d’alerte avant l’incident.</p>
<h3>Rester calme et visible</h3>
<ul><li>L’encadrant est le point de repère : son calme est contagieux.</li><li>On garde le contact visuel avec tous les élèves : si un incident en mobilise un, les autres restent groupés.</li><li>On évalue : l’élève respire-t-il, est-il conscient, a-t-il de l’air ? Puis on décide de remonter ou de poursuivre.</li></ul>
<h3>Rendre compte</h3>
<p>Après l’incident : prévenir le DP, noter les faits (heure, profondeur, circonstances) et adapter la suite de la formation. Un incident n’est jamais caché : il sert à protéger les prochains élèves.</p>
<span class="eyebrow">À faire valider</span>Les procédures précises (perte de palanquée, remontée d’urgence) se fixent avec le DP et le club.` });
})();
