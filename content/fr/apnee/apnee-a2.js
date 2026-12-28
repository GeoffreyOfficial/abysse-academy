/* Abysse Academy 2.55 · APNÉE · A2 (ap-a2)
   Contenu rédigé à partir de sources publiques : À FAIRE VALIDER par un moniteur d'apnée. */
(function () {
  "use strict";
  const C = AA.content, V = C.apnee.valid, S = C.apnee.safe;

  C.module({
    id: "ap-flotte", world: "ap-a2", depth: "−10 m", icon: "scale",
    title: "Flottabilité et lestage", sub: "Être léger en surface, neutre vers 10 m",
    essentiel: V + `
<p>En apnée, la <b>flottabilité</b> change vite : en descendant, le volume des poumons et de la combinaison diminue, donc on devient plus lourd.</p>
<h3>Le lestage</h3>
<ul><li>On se lest pour <b>flotter légèrement en surface</b>, poumons pleins.</li><li>Souvent, on cherche à être <b>neutre vers 10 m</b> : au-delà on tombe sans effort, en-dessous on remonte avec un coup de palme.</li><li>Une combinaison épaisse flotte plus : il faut plus de lest, qui se tasse en profondeur.</li></ul>
<div class="callout trap"><span class="eyebrow">Sécurité</span>Le lest se porte à la ceinture, avec une boucle qui se <b>largue d’un seul geste</b>, boucle libre devant. On ne le fixe jamais d’une façon qui empêche de le lâcher.</div>
<h3>Chute libre</h3>
<p>Quand on devient plus lourd que l’eau, on tombe en <b>chute libre</b> : on n’a plus à palmer, on économise l’oxygène. À la remontée, on doit lutter contre la flottabilité négative jusqu’à la zone neutre.</p>`,
    approfondir: `
<h3>Ajuster son lest</h3>
<p>Le bon lestage dépend de la combinaison, de ton volume pulmonaire et du lieu (eau douce ou mer). On le règle avec le moniteur, par petites touches, plutôt que « au jugé ».</p>
<h3>Eau douce ou eau de mer ?</h3>
<p>L’eau salée porte davantage que l’eau douce : il faut <b>plus de lest en mer</b> qu’en lac ou en piscine. À régler à chaque changement de lieu.</p>`,
    memo: [["Neutre ≈ 10 m", "Un repère de lestage courant, à valider avec ton moniteur."], ["Ceinture", "Se largue d’un geste, boucle libre."], ["Mer", "Plus de lest qu’en eau douce."]],
    moniteur: ["Quel lestage pour ma combinaison ?", "Comment tester ma flottabilité en surface ?"],
    quiz: [
      { q: "En descendant, ta flottabilité…", c: ["augmente", "devient négative peu à peu", "reste identique à toute profondeur", "devient nulle"], a: 1, e: "Les volumes diminuent, donc on devient plus lourd et on tend vers la flottabilité négative." },
      { q: "Le bon lestage rend, en surface…", c: ["très lourd", "légèrement flottant", "totalement immergé", "instable"], a: 1, e: "On flotte légèrement en surface, poumons pleins." },
      { q: "Où cherche-t-on souvent à être neutre ?", c: ["En surface", "Vers 10 m", "Au fond", "Après la remontée"], a: 1, e: "Un repère courant : neutre vers 10 m, à valider avec le moniteur." },
      { q: "La ceinture de lest se…", c: ["verrouille sans pouvoir se larguer", "largue d’un seul geste", "fixe sous le gilet", "ferme avec un nœud"], a: 1, e: "On doit pouvoir larguer le lest d’un seul geste, boucle libre." },
      { q: "Pourquoi plus de lest en mer qu’en eau douce ?", c: ["L’eau salée porte davantage", "La mer est plus froide", "Il y a plus de vagues", "Les poissons tirent"], a: 0, e: "L’eau de mer est plus dense, donc plus portante : on ajoute du lest.", lvl: 2 },
      { q: "Une combinaison plus épaisse demande…", c: ["plus de lest", "moins de lest", "aucun lest", "un lest sur la poitrine"], a: 0, e: "Elle flotte davantage : on compense avec plus de lest.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-flotte", "ap-flotte", "Bien lester en mer", "Deux apnéistes · mer · combinaison de 5 mm", [
    [0, 0, "Flotter en surface", "Sacha est légèrement flottant en surface, poumons pleins : son lestage est bon pour cette combinaison épaisse."],
    [3, 10, "Neutre vers 10 m", "À 10 m, Sacha est neutre : il n’a plus besoin de palmer pour descendre, il économise son oxygène."],
    [6, 12, "Chute libre", "Plus profond, il devient plus lourd et tombe sans effort ; il surveille la ligne et garde le calme."],
    [9, 0, "Remontée", "À la remontée, il lutte un peu contre le poids jusqu’à la zone neutre, puis flotte vers la surface.", "ok"]
  ], ["Flottant en surface, neutre vers 10 m.", "Ceinture larguable d’un geste.", "Plus de lest en mer qu’en eau douce."]);

  C.module({
    id: "ap-hypo", world: "ap-a2", depth: "−10 m", icon: "o2",
    title: "Le besoin de respirer et la syncope", sub: "CO₂, hypoxie, signes d’alerte",
    essentiel: V + `
<p>Deux signaux distincts : le <b>besoin de respirer</b> (CO₂) et le <b>manque d’oxygène</b> (hypoxie). Le premier te prévient, le second ne prévient presque pas.</p>
<h3>Le besoin de respirer</h3>
<p>Contractions du diaphragme, gêne dans la gorge : <b>c’est le CO₂</b>. On peut souvent poursuivre un peu, mais il faut penser à la remontée.</p>
<h3>La syncope hypoxique</h3>
<p>Quand l’oxygène baisse trop, le cerveau « se coupe » : c’est la <b>syncope</b> (ou « blackout »). Elle survient souvent <b>en fin de remontée ou à la surface</b>, parce que la pression chute et l’oxygène avec.</p>
<ul><li>Signes avant-coureurs : gestes saccadés (<b>LMC</b>), vue qui se rétrécit, picotements.</li><li>Facteurs : hyperventilation, apnée trop longue, efforts, apnées enchaînées.</li></ul>
${S}`,
    approfondir: `
<h3>Samba et LMC</h3>
<p>La <b>perte de contrôle moteur (LMC)</b> est une syncope partielle : l’apnéiste « samba », tremble, perd l’équilibre. Il peut reprendre seul, mais doit être surveillé de près : c’est un signal pour réduire le programme.</p>
<h3>Récupération</h3>
<p>Après un incident, on arrête la séance et on ne reprend pas avant l’avis d’un médecin si la syncope a duré.</p>`,
    memo: [["Besoin de respirer", "CO₂ : un avertissement."], ["Syncope", "Hypoxie : sans avertissement, surtout en fin de remontée."], ["LMC", "Gestes saccadés : signal d’alerte."]],
    moniteur: ["Quels signes précoces surveille-t-on chez un élève ?", "Que fait-on après une LMC ?"],
    quiz: [
      { q: "Le besoin de respirer vient surtout…", c: ["du manque d’oxygène", "du CO₂ qui s’accumule", "du froid", "de la pression"], a: 1, e: "C’est le CO₂ qui donne envie de respirer." },
      { q: "La syncope hypoxique survient souvent…", c: ["au tout début de la descente", "en fin de remontée ou à la surface", "au fond seulement", "pendant le briefing"], a: 1, e: "La pression baisse en remontant, l’oxygène aussi : la syncope guette la fin de remontée." },
      { q: "LMC signifie…", c: ["Longue Maîtrise du Corps pendant l’apnée", "Loss of Motor Control, perte de contrôle moteur", "Lourde Mise à Chaud", "Limite Maximale de Charge"], a: 1, e: "LMC : gestes saccadés, signal d’une syncope partielle." },
      { q: "Quel facteur favorise la syncope ?", c: ["La détente", "L’hyperventilation", "Une combinaison moulante", "Une eau calme"], a: 1, e: "L’hyperventilation retarde l’envie de respirer et masque le manque d’oxygène." },
      { q: "Pourquoi la syncope n’est-elle pas annoncée par le besoin de respirer ?", c: ["Le CO₂ n’a pas encore dépassé son seuil alors que l’oxygène baisse déjà", "L’oxygène sert d’alarme au cerveau, bien avant que le CO₂ ne monte", "Le cœur s’arrête avant", "L’eau étouffe le signal"], a: 0, e: "Si on a hyperventilé, le CO₂ est bas : l’alarme n’arrive pas alors que l’oxygène baisse.", lvl: 2 },
      { q: "Après une LMC, la bonne décision est de…", c: ["refaire une apnée plus longue le jour même", "arrêter la séance et en parler au moniteur", "cacher l’incident", "plonger plus profond"], a: 1, e: "Une LMC est un avertissement : on s’arrête, on analyse, on informe.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-hypo", "ap-hypo", "Une remontée à risque", "Deux apnéistes · tombant · surveillance de surface", [
    [0, 10, "Au fond", "Léo atteint 10 m. L’envie de respirer apparaît sous forme de contractions : c’est le CO₂, un avertissement."],
    [3, 5, "En remontant", "Plus il remonte, plus la pression baisse et l’oxygène avec : le risque de syncope approche de la surface.", "warn"],
    [5, 0, "À la surface", "Inès voit ses gestes saccadés (LMC) : elle le soutient aussitôt, lui fait respirer calmement, puis arrête la séance.", "bad"]
  ], ["Le besoin de respirer vient du CO₂.", "La syncope guette la fin de remontée.", "LMC : on arrête la séance."]);

  C.module({
    id: "ap-technique", world: "ap-a2", depth: "−10 m", icon: "dive",
    title: "Technique de descente et de palmage", sub: "Canard, palmage ample, détente",
    essentiel: V + `
<p>Une bonne technique économise l’oxygène : mouvements amples et lents, corps allongé, tête dans l’axe.</p>
<h3>La descente</h3>
<ul><li><b>Canard</b> : on plie le buste, on lève les jambes en l’air : on s’enfonce d’un coup, sans effort.</li><li>On équilibre les oreilles <b>pendant</b> la descente, sans attendre.</li><li>Puis on se laisse couler, ou on palme doucement, selon la flottabilité.</li></ul>
<h3>Le palmage</h3>
<p>Coups <b>amples et lents</b>, depuis les hanches, jambes quasi tendues. Un palmage rapide gaspille l’oxygène.</p>
<h3>La remontée</h3>
<p>Remonter <b>face à la surface</b>, bras relâchés, sans sprint. Le regard reste sur la surface et le binôme.</p>`,
    approfondir: `
<h3>La ligne</h3>
<p>En profondeur, la ligne guide et sécurise. On évite de s’y accrocher avec tout le poids : elle est parfois sous tension et sert au binôme.</p>
<h3>Fin de remontée</h3>
<p>Les derniers mètres sont les plus critiques : on garde du souffle, on ne force pas, on prépare le protocole de surface.</p>`,
    memo: [["Canard", "Buste plié, jambes en l’air : on s’enfonce d’un coup."], ["Palmage", "Ample et lent."], ["Remontée", "Face à la surface, sans sprint."]],
    moniteur: ["Peux-tu corriger mon canard ?", "Comment travailler un palmage plus économe ?"],
    quiz: [
      { q: "Le « canard » consiste à…", c: ["plier le buste et lever les jambes pour s’enfoncer", "nager sur le dos en regardant le fond de l’eau", "palmer vite en gardant la tête hors de l’eau", "s’accrocher à la ligne pour descendre à la force des bras"], a: 0, e: "On plie le buste et on lève les jambes : le poids des jambes fait descendre." },
      { q: "Un bon palmage est…", c: ["rapide et nerveux", "ample et lent", "saccadé", "uniquement avec les genoux"], a: 1, e: "Ample et lent : on gaspille moins d’oxygène." },
      { q: "On équilibre les oreilles…", c: ["pendant la descente, dès les premiers mètres", "une fois arrivé tout au fond", "pas du tout, le corps s’adapte seul", "à la remontée, quand ça fait mal"], a: 0, e: "On équilibre pendant la descente, avant la douleur." },
      { q: "À la remontée, on regarde…", c: ["le fond, pour repérer la ligne de descente", "vers la surface, en gardant un œil sur le binôme", "ses pieds", "le manomètre"], a: 1, e: "On remonte face à la surface, détendu." },
      { q: "Les derniers mètres de la remontée sont…", c: ["les plus critiques", "sans risque", "inutiles", "plus rapides"], a: 0, e: "La pression baisse vite : on y garde du souffle et on se prépare au protocole.", lvl: 2 },
      { q: "Pourquoi éviter de s’accrocher de tout son poids à la ligne ?", c: ["Elle sert de repère et de sécurité, donc doit rester disponible", "Elle est dangereuse en elle-même pour tous les plongeurs", "Elle casse toujours", "Elle gêne le palmage"], a: 0, e: "La ligne guide et peut servir au binôme : on la tient légèrement.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-technique", "ap-technique", "Un canard et un palmage économe", "Deux apnéistes · eau calme · ligne de descente", [
    [0, 0, "Le canard", "Sacha plie le buste, lève les jambes : il s’enfonce d’un coup, sans effort, et équilibre ses oreilles dès les premiers mètres."],
    [3, 8, "Palmage lent", "Il descend en palmage ample et lent, depuis les hanches, sans gaspiller d’oxygène."],
    [6, 5, "Face à la surface", "Il remonte face à la surface, bras relâchés, sans sprint, et garde un œil sur son binôme.", "ok"]
  ], ["Canard, palmage ample et lent.", "Équilibrer pendant la descente.", "Remonter face à la surface, sans sprint."]);

  C.addCards([
    { id: "ap-c7", m: "ap-flotte", f: "Où vise-t-on la flottabilité neutre ?", b: "Vers 10 m (repère à valider avec ton moniteur)." },
    { id: "ap-c8", m: "ap-hypo", f: "Qui donne l’envie de respirer ?", b: "Le CO₂. La syncope vient du manque d’oxygène, sans prévenir." },
    { id: "ap-c9", m: "ap-technique", f: "Palmage économe ?", b: "Ample et lent, depuis les hanches." }
  ]);
  C.addGlossary([
    { id: "ap-lest", t: "Lestage", d: "Poids ajouté à la ceinture pour flotter légèrement en surface et être neutre vers 10 m. La boucle se largue d’un seul geste.", m: "ap-flotte", art: "scale" },
    { id: "ap-syncope", t: "Syncope hypoxique", alt: ["blackout"], d: "Perte de connaissance par manque d’oxygène, souvent en fin de remontée ou à la surface. Elle prévient peu : le binôme surveille.", m: "ap-hypo", art: "o2" },
    { id: "ap-lmc", t: "LMC", d: "Perte de contrôle moteur : gestes saccadés, tremblements. Signal d’alerte avant la syncope.", m: "ap-hypo", art: "o2" }
  ]);

  C.procs = (C.procs || []).concat([
    { id: "proc-ap-envie", m: "ap-hypo", title: "Envie de respirer à 8 m",
      q: "À 8 m, une forte envie de respirer te prend avec des contractions. Remets les bons gestes dans l’ordre.",
      steps: ["Renoncer à continuer la descente", "Faire demi-tour calmement", "Remonter à vitesse tranquille, face à la surface", "Faire le protocole de surface", "Prendre un repos plus long avant la suivante"],
      extra: ["Accélérer le palmage pour finir plus vite", "Descendre encore pour vérifier ta limite", "Hyperventiler au retour avant de repartir", "Rester au fond pour attendre que ça passe"],
      e: "Le besoin de respirer est un avertissement : on s’arrête, on remonte tranquillement, puis on applique le protocole de surface et on se repose davantage avant de repartir." }
  ]);
})();
