/* Abysse Academy 2.57.3 · APNÉE · renfort des cours les plus courts : mécanismes, exemples chiffrés, erreurs fréquentes,
   2 questions difficiles ajoutées à chaque cours (identifiants nouveaux, rien n'est réordonné).
   Contenu issu de sources publiques : À FAIRE VALIDER par un moniteur d'apnée. */
(function () {
  "use strict";
  const C = AA.content; if (!C.extend) return;
  const G = id => `<figure data-diagram="${id}"></figure>`;
  const ex = (t, h) => `<div class="callout ex"><span class="eyebrow">${t}</span>${h}</div>`;
  const err = l => `<h3>Erreurs fréquentes</h3><ul>${l.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const Q = (q, ok, bad, e) => ({ q, c: [ok, ...bad], a: 0, e, lvl: 3 });
  const X = {
    "ap-mental": [`<h3>Le stress consomme de l’oxygène</h3>
<p>Un cœur qui s’emballe et des muscles tendus <b>consomment plus d’oxygène</b> : une apnée tranquille de 2 min peut devenir limite en 1 min si l’on est crispé. La relaxation n’est donc pas un confort, c’est de la <b>sécurité</b>.</p>
${ex("Exemple", "Nina arrive en retard, pressée. Sa première apnée est courte et pénible. Elle prend 5 minutes de respiration calme, relâche la nuque et la mâchoire : la suivante dure presque deux fois plus, avec moins de contractions.")}
<h3>Une routine qui rassure</h3>
<p>Une routine identique avant chaque apnée (ventilation, relâchement, visualisation du trajet, signe au binôme) donne des repères et diminue l’anxiété. La peur du fond sombre ou de la descente se travaille <b>par petits pas</b>, avec le binôme.</p>${err(["Se forcer à plonger malgré une peur forte.", "Cacher son stress au binôme.", "Visualiser seulement la performance et oublier la sécurité."])}`,
      [Q("Pourquoi une apnée crispée est-elle plus courte qu’une apnée détendue ?", "Le stress et la tension musculaire consomment plus d’oxygène", ["La crispation fait remonter le lest", "La détente augmente le volume des poumons", "Le stress supprime les contractions"], "Un corps tendu brûle plus d’oxygène : la détente allonge la durée en sécurité."),
       Q("Que fait-on face à une peur forte avant une descente ?", "On progresse par petits pas et on en parle au binôme", ["On plonge plus vite pour la dépasser", "On la cache pour ne pas inquiéter le groupe", "On augmente le lestage de la ceinture"], "La peur se travaille avec progressivité et communication, jamais en s’y forçant.")]],
    "ap-frenzel": [`<h3>Pourquoi un air si limité ?</h3>
<p>À 20 m, la pression est de 3 bar : un poumon de 6 L ne contient plus que <b>2 L</b> d’air utilisable. Le Valsalva, qui comprime l’air du thorax, devient inefficace. Le Frenzel déplace seulement <b>l’air de la bouche et du nez</b>, qu’il suffit de renouveler à chaque équilibrage.</p>
${ex("Exemple", "Sacha descend à 15 m : équilibrage à 1 m, 2 m, 3 m, 5 m, 8 m, 11 m, 15 m. Plus il descend, plus l’équilibrage devient fréquent au début, car l’oreille se ferme vite près de la surface.")}${err(["Attendre d’avoir mal pour équilibrer.", "Forcer en pinçant le nez très fort.", "Équilibrer en position inclinée avec la tête vers le bas sans s’être entraîné."])}`,
      [Q("Pourquoi le Frenzel est-il utile à 20 m ?", "Il n’utilise que l’air de la bouche, quand les poumons sont comprimés", ["Il remplit les poumons de nouveau d’air", "Il supprime la pression sur le tympan", "Il remplace la descente en canard"], "À 20 m, le Valsalva demande trop d’air ; le Frenzel utilise l’air de la bouche."),
       Q("Quand équilibre-t-on le plus souvent pendant la descente ?", "Au début, car la pression varie le plus près de la surface", ["À la fin, car la profondeur est maximale", "Seulement en cas de douleur forte", "Uniquement quand le masque se plaque"], "La pression relative change le plus dans les premiers mètres : on équilibre tôt et souvent.")]],
    "ap-froid": [`<h3>Le froid raccourcit l’apnée de deux façons</h3>
<p>Le corps qui a froid <b>frissonne</b> et consomme plus d’oxygène ; les vaisseaux de la peau se resserrent. Une eau à 16 °C peut diminuer sensiblement la durée d’apnée, même chez un apnéiste entraîné.</p>
${ex("Exemple", "En eau à 28 °C, Marc tient une statique de 3 min. En eau à 16 °C sans combinaison épaisse, il stoppe à 2 min avec des frissons. Avec 5 mm, il retrouve presque son temps.")}
<h3>Une combinaison change le lestage</h3>
<p>Le néoprène flotte : <b>plus la combinaison est épaisse, plus on ajoute de lest</b>. En profondeur, le néoprène s’écrase et perd de la flottabilité, ce qui demande de vérifier le lestage à 10 m.</p>${err(["Rester dans l’eau en frissonnant par bravade.", "Oublier de réchauffer après la séance (boisson chaude, vêtements secs).", "Garder la même ceinture en changeant de combinaison."])}`,
      [Q("Pourquoi une combinaison plus épaisse demande-t-elle plus de lest ?", "Le néoprène flotte davantage en surface", ["Le néoprène alourdit l’eau autour de soi", "L’eau froide fait couler le néoprène", "La ceinture s’allège avec la chaleur"], "Plus de néoprène donne plus de flottabilité à compenser."),
       Q("Que fait-on après une séance en eau froide ?", "On se réchauffe : vêtements secs et boisson chaude", ["On reste mouillé pour se sécher à l’air", "On enchaîne une apnée de plus en statique", "On retire la combinaison et on attend dehors"], "Se réchauffer vite limite l’hypothermie après la séance.")]],
    "ap-signes": [`<h3>Un signe ambigu est un danger</h3>
<p>Un signe doit être <b>volontaire, lent et lisible</b> à distance. Le signe OK fait avec la main près du visage, puis la parole « je vais bien », valident une sortie propre. Un geste incomplet est considéré comme <b>pas OK</b> et déclenche l’aide du binôme.</p>
${ex("Exemple", "En remontant, Léo lève un pouce trop vite et sa tête retombe. Son binôme interprète « pas OK » et le soutient aussitôt : c’est la bonne lecture.")}${err(["Faire le signe OK par habitude, sans y penser.", "Rire à la place d’un signe clair.", "Lâcher la bouée avant d’avoir vu le signe."])}`,
      [Q("Quelle est la bonne lecture d’un signe OK incomplet ?", "Un « pas OK » : le binôme intervient", ["Un OK acceptable en fin de séance", "Un message de fatigue sans gravité", "Un signe de départ pour la suivante"], "Dans le doute, on aide : un signe doit être complet et volontaire."),
       Q("Pourquoi associe-t-on parole et signe en sortie d’apnée ?", "Pour confirmer que l’apnéiste est conscient et cohérent", ["Pour vérifier le lest de la ceinture", "Pour appeler le bateau à la bouée", "Pour annoncer la profondeur atteinte"], "La parole s’ajoute au signe : conscience et cohérence sont vérifiées.")]],
    "ap-sante": [`<h3>Pourquoi la forme du jour compte</h3>
<p>Un rhume, une fatigue, un repas lourd ou une consommation d’alcool la veille <b>changent la tolérance</b>. Le sang qui circule mal, une oreille fermée ou une digestion difficile rendent l’apnée plus pénible et moins sûre.</p>
${ex("Exemple", "Clara a un nez bouché. Elle sait qu’elle n’équilibrera pas correctement : elle renonce à la séance en mer et fait seulement quelques longueurs de piscine sans profondeur.")}${err(["Plonger avec un nez bouché sous décongestionnant.", "Prendre un repas copieux juste avant.", "Boire de l’alcool la veille d’une séance profonde."])}`,
      [Q("Pourquoi renonce-t-on à descendre avec un nez bouché ?", "L’équilibrage échoue et expose à un barotraumatisme", ["Le nez bouché allège le lest", "Le nez bouché supprime les contractions", "L’eau froide dégage les sinus"], "Sans équilibrage, les oreilles et les sinus subissent la pression."),
       Q("Quel repas convient avant une séance ?", "Un repas léger, pris quelques heures avant", ["Un repas copieux juste avant l’eau", "Aucune hydratation de la journée", "Une boisson alcoolisée pour se détendre"], "Léger et anticipé : la digestion ne doit pas gêner la séance.")]],
    "ap-eau-libre": [`<h3>Des repères avant de partir</h3>
<p>En eau libre, il n’y a plus de mur ni de lignes de bassin. On choisit des <b>repères fixes</b> sur la côte, on regarde le courant avant de se mettre à l’eau, et on prévoit un <b>point de sortie</b> en cas de fatigue.</p>
${ex("Exemple", "Avant la séance, Inès relève un phare et un rocher blanc : en nageant, elle vérifie qu’elle ne dérive pas. Au retour, elle sait où se trouve la sortie la plus proche.")}${err(["Partir loin sans repère ni binôme.", "Se mettre à l’eau sans avoir regardé le courant.", "Négliger la fatigue en rentrant face au courant."])}`,
      [Q("Pourquoi relève-t-on des repères fixes sur la côte ?", "Pour détecter une dérive et rejoindre la sortie", ["Pour mesurer la profondeur au fond", "Pour remplacer la bouée", "Pour éviter de regarder le courant"], "Des repères fixes montrent que le courant fait dériver."),
       Q("Que fait-on si la fatigue apparaît loin du bord ?", "On se signale, on s’appuie sur la bouée et on rentre avec le binôme", ["On accélère pour finir plus vite", "On quitte le binôme pour gagner du temps", "On plonge pour retrouver de l’énergie"], "La fatigue se gère avec le binôme et la bouée, pas en forçant.")]],
    "ap-secours-a1": [`<h3>D’abord se protéger</h3>
<p>Secourir à la surface suppose de <b>ne pas devenir une deuxième victime</b> : on s’approche avec la bouée entre soi et le binôme, on appelle de l’aide, on garde la tête de la victime hors de l’eau.</p>
${G("ap-secours")}
${ex("Exemple", "Un binôme tousse et panique à 30 m du bord. Rémi lui tend la bouée, l’appelle calmement, le ramène vers la ligne et alerte le responsable.")}${err(["Se jeter à l’eau sans bouée ni appel à l’aide.", "Laisser la victime seule pour chercher de l’aide.", "Tirer la victime par la tête ou le cou."])}`,
      [Q("Comment s’approche-t-on d’un binôme qui panique ?", "Avec la bouée entre soi et lui, en appelant l’aide", ["Directement, en l’attrapant par la tête", "Par-dessous, en plongeant sous lui", "En criant d’une grande distance"], "La bouée protège le sauveteur ; on appelle l’aide sans se mettre en danger."),
       Q("Pourquoi ne laisse-t-on pas la victime seule pour chercher de l’aide ?", "Elle peut perdre connaissance et couler", ["Elle risque de dériver vers la côte", "Elle va s’occuper de son matériel", "Elle perd le signe OK du binôme"], "Quelqu’un reste toujours auprès d’elle ; on alerte sans la lâcher.")]],
    "ap-mouthfill": [`<h3>Un air « mis en réserve »</h3>
<p>À grande profondeur, le volume de l’air des poumons est trop faible. Le <b>mouthfill</b> consiste à <b>garder dans la bouche une réserve d’air</b> prise plus haut, que l’on envoie vers les oreilles quand les poumons ne suffisent plus. Il demande un apprentissage guidé.</p>
${ex("Exemple", "Vers 30 m, Yann prend un dernier équilibrage classique, ferme sa glotte et garde la bouche remplie. À 40 m, il utilise cette réserve pour équilibrer sans toucher à l’air des poumons.")}${err(["Essayer le mouthfill seul, sans encadrement.", "Équilibrer trop tard, une fois la douleur installée.", "Perdre la réserve en toussant ou en parlant."])}`,
      [Q("Que contient la « réserve » du mouthfill ?", "De l’air gardé dans la bouche et envoyé vers les oreilles", ["De l’air gardé dans le masque à la place du nez", "De l’eau salée stockée pour le lest", "Du CO₂ pour retarder la contraction"], "Le mouthfill sert à équilibrer quand les poumons n’ont plus assez d’air."),
       Q("Qui encadre l’apprentissage du mouthfill ?", "Un moniteur d’apnée, avec progression et sécurité", ["Un camarade sans formation ni surveillance", "Un apnéiste seul en eau libre", "Un plongeur en bouteille à la place"], "Technique avancée : on apprend avec un encadrant.")]],
    "ap-secu-profonde": [`<h3>Des rôles précis</h3>
<p>Une séance profonde repose sur <b>trois rôles clairs</b> : l’apnéiste, le sécurité en surface (qui surveille la ligne et le temps) et, selon le cas, un sécurité en profondeur. Chacun connaît les signaux et le <b>retard maximal toléré</b> avant d’intervenir.</p>
${G("ap-plan")}
${ex("Exemple", "Le plan prévoit une apnée de 2 min 30 à 35 m. À 3 min, l’apnéiste n’est pas revenu : le sécurité en profondeur descend sans attendre et le sécurité en surface prépare l’alerte.")}${err(["Improviser les rôles sur place.", "Attendre longtemps avant d’intervenir.", "Plonger avec un sécurité qui n’a jamais entraîné la remontée."])}`,
      [Q("Que fait-on si l’apnéiste dépasse le retard prévu ?", "Le sécurité intervient selon le plan, sans attendre", ["On attend dix minutes pour voir", "On retire la ligne pour ne pas l’emmêler", "On annonce le résultat à son retour"], "Le retard maximal est fixé d’avance : on agit dès qu’il est atteint."),
       Q("Pourquoi définit-on les rôles avant la séance ?", "Pour que chacun sache quoi faire en cas d’incident", ["Pour répartir le matériel équitablement", "Pour choisir la discipline du jour", "Pour déterminer le vainqueur"], "Un incident ne laisse pas le temps d’improviser.")]]
  };
  for (const id in X) C.extend(id, { approfondir: X[id][0], quiz: X[id][1] });
})();
