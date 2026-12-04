/* Abysse Academy · audit cours et quiz bouteille (lot a) : compléments de cours, schémas, questions ajoutées EN FIN de quiz.
   Modules : monde découverte (d-bapteme, d-materiel, d-oreilles) et monde N1 (n1-signes, n1-physique, n1-accidents, n1-secu, n1-milieu). */
(function () {
  "use strict";
  const C = AA.content;
  const chk = t => `<div class="callout check"><span class="eyebrow">À faire valider avec ton moniteur</span>${t}</div>`;
  const tip = (eb, t) => `<div class="callout"><span class="eyebrow">${eb}</span>${t}</div>`;
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const fig = (vb, body, cap) => `<figure class="diagram anim"><svg viewBox="${vb}" style="min-width:0" role="img" aria-label="${esc(cap)}">${body}</svg><figcaption>${cap}</figcaption></figure>`;
  /* Question : bonne réponse placée à l'index pos parmi les 3 mauvaises. */
  const Q = (q, ok, bad, pos, e) => { const c = bad.slice(); c.splice(pos, 0, ok); return { q, c, a: pos, e }; };

  /* ------------------------------------------------------------------ Schémas */
  const D = {
    /* Découverte : le détendeur en deux étages. */
    "d-detendeur": () => fig("0 0 520 170", `
      <g class="an-step" style="--i:0"><rect x="10" y="40" width="110" height="70" rx="14" class="d-soft s-pri" stroke-width="2"/><text x="65" y="72" class="d-strong" text-anchor="middle">Bouteille</text><text x="65" y="94" class="t-bad" text-anchor="middle">≈ 200 bar</text></g>
      <g class="an-step" style="--i:1"><rect x="160" y="40" width="110" height="70" rx="14" class="d-soft s-pri" stroke-width="2"/><text x="215" y="72" class="d-strong" text-anchor="middle">1er étage</text><text x="215" y="94" class="t-gold" text-anchor="middle">pression moyenne</text></g>
      <g class="an-step" style="--i:2"><rect x="310" y="40" width="110" height="70" rx="14" class="d-soft s-pri" stroke-width="2"/><text x="365" y="72" class="d-strong" text-anchor="middle">2e étage</text><text x="365" y="94" class="t-ok" text-anchor="middle">à ta bouche</text></g>
      <g class="an-step" style="--i:3"><circle cx="476" cy="75" r="30" class="d-surf s-ok" stroke-width="2"/><text x="476" y="71" class="d-text" text-anchor="middle">pression</text><text x="476" y="88" class="d-text" text-anchor="middle">de l’eau</text></g>
      <path d="M120 75 L152 75 M270 75 L302 75 M420 75 L444 75" class="s-acc an-dash" stroke-width="3" fill="none"/>
      <text x="260" y="148" class="d-text" text-anchor="middle">L’air n’arrive qu’à l’inspiration, à la pression qui t’entoure.</text>`,
      "Le détendeur abaisse la pression en deux temps : de la bouteille (très haute pression) à la pression de l’eau autour de toi."),
    /* Découverte : la pression près de la surface (0 à 10 m). */
    "d-pression-0-10": () => { const P = [[0, 1], [1, 1.1], [2, 1.2], [3, 1.3], [5, 1.5], [10, 2]], H = p => p * 95;
      return fig("0 0 520 220", `${P.map(([d, p], i) => { const x = 40 + i * 78, h = H(p);
        return `<g class="an-step" style="--i:${i}"><rect x="${x}" y="${190 - h}" width="52" height="${h}" rx="8" class="${i === 0 ? "d-soft s-pri" : "d-pri"}" stroke-width="2"/>
        <text x="${x + 26}" y="${184 - h}" class="d-strong" text-anchor="middle">${String(p).replace(".", ",")}</text><text x="${x + 26}" y="210" class="d-text" text-anchor="middle">${d} m</text></g>`; }).join("")}
      <text x="480" y="46" class="t-gold" text-anchor="end">+10 % dès le 1er mètre</text><text x="480" y="66" class="t-ok" text-anchor="end">+5 % entre 9 et 10 m</text>`,
      "Pression absolue (bar) de 0 à 10 m : la première marche est la plus haute, en proportion. D’où l’équilibrage dès les premiers mètres."); },
    /* N1 : une même masse d'air, quatre profondeurs. */
    "n1-pv": () => { const V = [[0, 1, "1 L"], [10, 0.5, "½ L"], [20, 1 / 3, "⅓ L"], [30, 0.25, "¼ L"], [40, 0.2, "⅕ L"]];
      return fig("0 0 520 200", `${V.map(([d, v, t], i) => { const x = 50 + i * 100, r = 16 + 38 * Math.sqrt(v);
        return `<g class="an-step" style="--i:${i}"><circle cx="${x}" cy="90" r="${r.toFixed(1)}" class="d-soft s-pri" stroke-width="2"/><text x="${x}" y="95" class="d-strong" text-anchor="middle">${t}</text>
        <text x="${x}" y="170" class="d-text" text-anchor="middle">${d} m</text><text x="${x}" y="190" class="t-gold" text-anchor="middle">${i + 1} bar</text></g>`; }).join("")}`,
      "Un ballon de 1 L pris en surface : à 10 m il ne fait plus qu’un demi-litre, à 20 m un tiers. La pression absolue est le diviseur (Mariotte)."); },
    /* N1 : flottabilité */
    "n1-flot": () => fig("0 0 520 230", `
      ${[["Positive", "tu remontes", "s-ok", 90, 40, 80], ["Neutre", "tu restes là", "s-pri", 260, 90, 80], ["Négative", "tu coules", "s-bad", 430, 140, 80]].map(([t, s, c, x, y], i) => `<g class="an-step" style="--i:${i}">
        <rect x="${x - 70}" y="14" width="140" height="190" rx="14" class="d-soft"/><text x="${x}" y="36" class="d-strong" text-anchor="middle">${t}</text>
        <circle cx="${x}" cy="${y + 20}" r="20" class="d-pri"/><text x="${x}" y="196" class="d-text" text-anchor="middle">${s}</text>
        <line x1="${x + 40}" y1="${y + 20}" x2="${x + 40}" y2="${y - 4 + (i === 0 ? -6 : i === 1 ? 20 : 44)}" class="${c}" stroke-width="4"/></g>`).join("")}
      <text x="260" y="224" class="d-text" text-anchor="middle">Poussée d’Archimède contre poids apparent</text>`,
      "Ta flottabilité dépend du volume d’eau que tu déplaces : poumons, gilet, combinaison. Tu la règles au gilet et au lest, pas en palmant."),
    /* N1 : la lumière avec la profondeur */
    "n1-lumiere": () => { const B = [["Rouge", 5, "d-bad"], ["Orange", 10, "d-gold"], ["Jaune", 20, "d-acc"], ["Vert", 30, "d-ok"], ["Bleu", 60, "d-pri"]], X = d => 110 + d / 60 * 390;
      return fig("0 0 520 220", `${[0, 10, 20, 30, 60].map(d => `<line x1="${X(d)}" x2="${X(d)}" y1="6" y2="176" class="s-line" stroke-dasharray="3 4"/><text x="${X(d)}" y="196" class="d-text" text-anchor="middle">${d}${d === 60 ? " m" : ""}</text>`).join("")}
      ${B.map(([n, d, c], i) => `<text x="6" y="${i * 34 + 24}" class="d-strong">${n}</text><rect x="${X(0)}" y="${i * 34 + 8}" width="${X(d) - X(0)}" height="22" rx="11" class="${c} grow-bar" style="animation-delay:${i * .1}s"/>`).join("")}`,
      "Ordre de disparition des couleurs (ordres de grandeur, selon la limpidité de l’eau) : le rouge s’éteint en premier, le bleu voyage le plus loin."); },
    /* N1 : adaptations de la zone 0-20 m, remontée type */
    "pr-n1": () => C.dgb.profile({ depth: 20, palier: 4, down: "descente guidée", bottom: "fond : 20 m maximum", up: "remontée lente", stop: "palier de sécurité" }, "Une plongée N1 type : toujours avec le guide, remontée lente en purgeant le gilet, puis palier de sécurité de quelques minutes à 3-5 m."),
    "fl-panne-air": () => C.dgb.flow([["Je préviens", "Signe « plus d’air » : main à plat en travers de la gorge, bien visible."], ["Je prends la source", "L’octopus de mon guide ou de mon équipier, je purge et je respire."], ["Je me tiens", "Prise ferme sur le gilet ou la sangle, face à face."], ["On remonte ensemble", "Lentement, gilet purgé, en expirant en continu."], ["En surface", "On gonfle le gilet, on signe « ça va » ou on demande de l’aide."]], "La panne d’air : on la prévient d’abord, puis on la gère à deux, calmement."),
    "fl-n1-add": () => C.dgb.flow([["Je repère", "Fatigue anormale, fourmillements, douleurs, vertiges, peau qui démange… après la plongée."], ["Je préviens", "Tout de suite le responsable : on ne minimise pas."], ["On allonge, on oxygène", "Oxygène pur au débit élevé dès que possible, on garde la personne au calme."], ["On alerte", "VHF 16 en mer, 15 ou 112 à terre : message complet avec heure et profil de plongée."], ["On ne replonge pas", "Même si les signes disparaissent."]], "Un accident de plongée se suspecte sur des signes, pas sur la profondeur : dans le doute, on agit comme si c’en était un."),
    "fl-n1-piqure": () => C.dgb.flow([["Je préviens", "Sous l’eau : je signale. En surface : je préviens le responsable."], ["Je sors de l’eau", "Je m’installe au calme, je ne frotte pas."], ["Je retire ce qui reste", "Épines : à la pince ou à la main gantée, selon les consignes du club."], ["Je suis la consigne", "Chaleur, rinçage ou alerte selon l’animal : c’est le responsable qui décide."]], "Piqûre ou brûlure : on prévient, on ne frotte pas, on suit la consigne du club."),
    "sg-n1-reponses": () => C.dgb.signs([["Quelle pression ?", "Je montre mon manomètre"], ["Ralentis, détends-toi", "Je ralentis, j’expire longuement"], ["Demi-tour", "Je me retourne avec la palanquée"], ["Je ne sais pas / je n’ai pas compris", "Le guide se rapproche et recommence"]], "Quatre signes qui appellent une réponse précise : jamais un « ça va » automatique.")
  };
  C.addDiagrams(D);
  const F = id => `<figure data-diagram="${id}"></figure>`;

  /* ------------------------------------------------------------------ Découverte */
  C.enrich("d-bapteme", {
    approfondir: `
<h3>Avant de se mettre à l’eau : la santé</h3>
<p>Un baptême est ouvert à presque tout le monde, mais pas dans n’importe quel état. On te posera des questions : rhume ou nez bouché, asthme, problèmes de cœur ou d’oreilles, épilepsie, médicaments, grossesse… Ce n’est pas pour te faire peur : c’est pour repérer ce qui rend l’immersion risquée. Réponds franchement. Un « non » du moniteur est une protection, pas un jugement.</p>
<p>La veille : dors, bois de l’eau, évite l’alcool. Le jour même : repas léger, pas de plongée le ventre vide ni après un gros repas.</p>
<h3>Un peu de physique, sans formule</h3>
<p>À 5 m, la pression est de 1,5 bar (1 bar d’air + 0,5 bar d’eau). Cela paraît peu, mais l’air de tes poumons y est déjà comprimé d’un tiers. Si tu remontais en bloquant ta respiration, il regonflerait de moitié : 4 L à 5 m deviendraient 6 L en surface. Voilà pourquoi <b>même un baptême à faible profondeur</b> impose de ne jamais bloquer sa respiration.</p>
<h3>Ce que le moniteur fait pour toi</h3>
<ul><li>il vérifie ton équipement et ton air, et il règle ton gilet ;</li><li>il choisit le site, la profondeur et la durée en fonction de toi ;</li><li>il te garde à portée de main et surveille ta respiration, ton regard, tes signes ;</li><li>il décide de remonter dès qu’il le juge utile.</li></ul>
<h3>Et après ?</h3>
<p>Le baptême n’est <b>pas un brevet</b> : il ne te donne aucune autonomie et te laisse dépendre du moniteur. Si tu as aimé, la suite logique est la formation de Plongeur Niveau 1, qui t’apprend les gestes de sécurité pour plonger en palanquée jusqu’à 20 m avec un guide. Dans les heures qui suivent un baptême : bois de l’eau, repose-toi, et pose la question de l’avion (délai à respecter) à ton moniteur.</p>
${chk("L’âge minimum, la profondeur maximale du baptême et les pièces demandées (certificat, autorisation parentale) dépendent de ton club et de la réglementation en vigueur. Le délai à respecter avant de prendre l’avion après une plongée aussi.")}`,
    memo: [["Santé", "Rhume, asthme, cœur, oreilles : le dire au moniteur avant, jamais après."], ["À 5 m", "1,5 bar : l’air des poumons regonflerait de moitié si tu bloquais en remontant."]]
  });
  C.extend("d-bapteme", { quiz: [
    Q("Pourquoi le moniteur te pose-t-il des questions de santé avant le baptême ?", "Pour repérer ce qui peut rendre l’immersion dangereuse pour toi", ["Pour remplir le registre du club, sans effet sur ta plongée", "Pour choisir la taille de ta combinaison et de tes palmes", "Pour contrôler que tu sais déjà équilibrer tes oreilles"], 0, "Le but est de te protéger : certaines situations (nez bouché, asthme, problèmes cardiaques ou d’oreilles) rendent la plongée dangereuse. On répond franchement, c’est le moniteur qui décide."),
    Q("Quelle est la pression absolue à 6 m de profondeur en mer ?", "1,6 bar", ["0,6 bar", "6 bar", "2 bar"], 1, "On ajoute la pression de l’air (1 bar) à celle de l’eau : 6 m ≈ 0,6 bar, donc 1,6 bar en tout. 0,6 bar est la pression de l’eau seule."),
    Q("À 5 m (1,5 bar), tes poumons contiennent 4 L d’air. Si tu remontais en bloquant ta respiration, ils tendraient vers…", "6 L en arrivant en surface", ["4 L : ils ne bougent pas, la pression ne joue qu’en profondeur", "2,7 L : l’air se comprime en remontant", "8 L : le volume double à chaque mètre"], 2, "En remontant, la pression passe de 1,5 à 1 bar : le volume est multiplié par 1,5 (4 × 1,5 = 6 L). Un poumon n’est pas extensible à l’infini : on expire donc en continu."),
    Q("Au briefing, tu as la gorge qui picote et le nez un peu pris. Quelle est la meilleure attitude ?", "Tu le dis au moniteur : il peut décaler le baptême ou adapter la plongée", ["Tu n’en parles pas : ce n’est qu’un début de rhume", "Tu prends un décongestionnant juste avant et tu plonges comme prévu", "Tu plonges mais tu évites d’équilibrer pour ne pas te faire mal"], 3, "Un nez pris empêche d’équilibrer et risque de provoquer une douleur d’oreille ou de sinus. Le moniteur est là pour décider. Un médicament ne règle pas le problème : il peut même cesser d’agir en pleine plongée."),
    Q("Trouve l’erreur dans ce récit : « Après le briefing, il m’a équipé, je suis descendu doucement en équilibrant mes oreilles, puis en remontant j’ai soufflé tout mon air d’un coup. »", "Il suffit de respirer normalement : l’air en excès s’échappe seul", ["On ne s’équipe qu’après le briefing", "On ne descend pas doucement, mais vite pour passer les oreilles", "On n’équilibre pas ses oreilles pendant un baptême"], 1, "Remonter en respirant normalement suffit : l’air en excès s’échappe tout seul. Souffler d’un coup n’est pas nécessaire, bloquer est dangereux, et tout le reste du récit est correct."),
    Q("Ton masque est embué avant la mise à l’eau. Que fais-tu ?", "Tu le rinces avec un peu d’eau, avec antibuée si on t’en donne", ["Tu l’essuies avec ta main sèche pendant toute la descente", "Tu le portes quand même et tu attends que la buée parte", "Tu le retires et tu le mets dans l’eau après la descente"], 2, "La buée se traite avant de plonger : antibuée ou rinçage rapide. Voir net est une question de sécurité et de confort, surtout pour un débutant."),
    Q("Pourquoi un baptême ne remplace-t-il pas un brevet de plongeur ?", "Il ne valide aucune compétence : tu dépends de ton moniteur", ["Parce qu’il ne dure pas assez longtemps pour obtenir un brevet", "Parce que le baptême se fait en piscine alors que le brevet se passe en mer", "Parce qu’un baptisé n’a pas le droit de descendre sous 1 m"], 1, "Le baptême est une découverte encadrée. Pour plonger en palanquée, il faut une formation (Niveau 1) qui valide les gestes de sécurité."),
    Q("Après ton baptême en mer, tu comptes prendre l’avion le soir même. Que fais-tu ?", "Tu demandes à ton moniteur le délai à respecter avant de voler", ["Tu pars sans problème : le baptême est trop court pour changer quoi que ce soit", "Tu prends l’avion mais tu bois beaucoup d’eau pendant le vol", "Tu pars à condition de ne pas avoir plongé au-delà de 10 m"], 2, "Après une plongée, un délai est conseillé avant un vol (la pression de la cabine est plus basse). La valeur exacte dépend du protocole en vigueur : on la demande avant, pas après.")
  ] });

  C.enrich("d-materiel", {
    essentiel: `
<h3>Le détendeur, étage par étage</h3>
${F("d-detendeur")}`,
    approfondir: `
<h3>Les éléments un par un</h3>
<ul><li><b>Le robinet</b> : il se visse sur la bouteille. Il est ouvert pour plonger (on vérifie qu’il l’est vraiment : le manomètre se remplit) et fermé quand la bouteille n’est pas utilisée.</li>
<li><b>Le manomètre</b> : il te donne la pression qui reste dans la bouteille. Tu le regardes souvent, et tu annonces ta pression quand le guide la demande.</li>
<li><b>L’octopus</b> (embout jaune) : le détendeur de secours, que tu donnes à un équipier en panne d’air.</li>
<li><b>L’inflateur</b> du gilet : un bouton pour gonfler, un autre pour purger. Ta flottabilité se règle à sa seule main, pas en palmant.</li>
<li><b>La ceinture de lest</b> : elle se largue d’une main. Elle doit rester accessible et jamais coincée sous une sangle.</li>
<li><b>Le profondimètre et l’ordinateur</b> : ils mesurent profondeur et temps. Au N1, c’est le guide qui gère la plongée.</li></ul>
<h3>Régler son lest</h3>
<p>Le lest sert à compenser la flottabilité de ta combinaison et de ton corps. Une combinaison plus épaisse ou un passage de l’eau douce à l’eau de mer demandent plus de plomb. Test classique : gilet vide, poumons à moitié pleins, tu dois flotter les yeux à la surface.</p>
<h3>Avant et après la plongée</h3>
<p>Avant : robinet ouvert, manomètre plein, détendeur principal et octopus qui respirent, gilet qui gonfle et se vide, masque nettoyé. Après : on rince tout à l’eau douce (le sel cristallise et abîme), en gardant le bouchon sur l’entrée d’air du détendeur pour qu’aucune goutte n’entre dans le premier étage.</p>
${chk("Les contrôles exacts demandés par ton club (check-list de prise en main du matériel), les valeurs de pression moyenne et les règles de gonflage et de ré-épreuve des bouteilles.")}`,
    memo: [["Octopus", "Embout jaune : le secours que tu donnes à un équipier."], ["Après la plongée", "Rinçage à l’eau douce, bouchon sur le détendeur."]]
  });
  C.extend("d-materiel", { quiz: [
    Q("Deux plongeurs consomment chacun 1 200 L d’air détendu. Départ à 200 bar. L’un a un bloc de 12 L, l’autre de 15 L. Qui a le moins de pression à la fin ?", "Celui du 12 L : il lui reste 100 bar, contre 120 bar pour celui du 15 L", ["Celui du 15 L : un gros bloc se vide plus vite", "Les deux, car la même quantité d’air est consommée", "Celui du 12 L : il lui reste 40 bar, contre 120 bar pour l’autre"], 0, "Pression consommée = volume consommé ÷ volume du bloc : 1 200 ÷ 12 = 100 bar, 1 200 ÷ 15 = 80 bar. Un petit bloc perd plus de bar pour la même quantité d’air."),
    Q("Un bloc de 15 L est gonflé à 150 bar. Quel volume d’air contient-il à la pression de surface ?", "2 250 L", ["165 L", "1 500 L", "22 500 L"], 3, "Volume d’air détendu = volume du bloc × pression : 15 × 150 = 2 250 L."),
    Q("À 10 m de profondeur, à quelle pression le détendeur te délivre-t-il l’air ?", "2 bar, la pression de l’eau autour de toi", ["1 bar, comme en surface", "200 bar, celle de la bouteille", "10 bar, une pression par mètre"], 0, "Le deuxième étage équilibre toujours la pression ambiante : à 10 m, elle vaut 2 bar absolus. C’est pour cela que respirer demande peu d’effort, même profond."),
    Q("Au retour du bateau, que fais-tu de ton détendeur ?", "Tu le rinces à l’eau douce, le bouchon d’entrée d’air bien en place", ["Tu le laisses sécher au soleil sans le rincer pour qu’il ne rouille pas", "Tu le rinces en ouvrant la bouteille pour bien nettoyer l’intérieur", "Tu le plonges directement dans l’eau chaude pour dissoudre le sel"], 2, "Le sel cristallise et abîme les pièces. Le bouchon évite que l’eau douce ne pénètre dans le premier étage, qui n’est pas fait pour être mouillé à l’intérieur."),
    Q("Tu passes d’une combinaison de 3 mm à une combinaison de 7 mm. Que dois-tu penser à faire ?", "Reprendre ton lestage : la combinaison épaisse flotte plus", ["Rien changer : le lest ne dépend que de ta corpulence", "Enlever du plomb : la combinaison épaisse t’alourdit", "Gonfler plus ton gilet à la descente pour compenser"], 1, "Plus de néoprène égale plus de flottabilité, donc plus de plomb pour couler. Un lestage mal réglé fatigue et fait consommer davantage."),
    Q("Quelle séquence de vérification juste avant la mise à l’eau est correcte ?", "Robinet ouvert et manomètre lu, détendeur et octopus respirés, gilet gonflé et vidé", ["Robinet fermé pour le transport, gilet vide, un seul détendeur testé", "Robinet à moitié ouvert pour éviter de vider la bouteille, masque en place", "Manomètre lu à la fin de la plongée, détendeur testé sous l’eau"], 0, "On contrôle l’air (robinet ouvert, manomètre), les sources d’air (principal et octopus) et la flottabilité (gilet) avant d’entrer dans l’eau, jamais après."),
    Q("Ton détendeur se met à débiter de l’air en continu sous l’eau. Quelle est la meilleure réaction ?", "Prévenir tout de suite le guide, et rejoindre sa source d’air en remontant ensemble", ["Fermer le robinet de la bouteille et continuer sans air", "Le retirer de ta bouche et plonger sans respirer jusqu’à la surface", "Tapoter le détendeur pour le débloquer, puis continuer la plongée"], 1, "Un détendeur qui débite en continu vide très vite la bouteille. On le signale tout de suite et on passe sur une autre source avec le guide, au lieu de l’ignorer ou de bricoler."),
    Q("Tu consommes 20 L d’air par minute en surface. À 10 m (2 bar), combien de temps tiendrait en théorie un bloc de 12 L à 200 bar (2 400 L), sans réserve ?", "60 min", ["120 min", "30 min", "240 min"], 3, "À 10 m, ta consommation double : 40 L/min. 2 400 ÷ 40 = 60 min. En pratique on garde toujours une réserve, donc on part bien avant.")
  ] });

  C.enrich("d-oreilles", {
    essentiel: `
<h3>Les pressions près de la surface</h3>
${F("d-pression-0-10")}`,
    approfondir: `
<h3>Quelle technique choisir ?</h3>
<ul><li><b>Déglutir ou bouger la mâchoire</b> : la plus douce. Avaler ou bâiller ouvre la trompe d’Eustache. Bien pour les premières descentes.</li>
<li><b>Valsalva</b> : nez pincé, bouche fermée, souffle doux. La plus connue, mais forcée, c’est la plus risquée pour l’oreille.</li>
<li><b>Frenzel / Toynbee</b> : variantes qu’on apprend plus tard avec un moniteur.</li></ul>
<h3>Ce qui peut mal tourner</h3>
<p>Une oreille forcée peut subir un <b>barotraumatisme</b> : tympan irrité, voire perforé. Signes : douleur vive, sensation d’oreille bouchée qui dure, bourdonnement, vertiges (un vertige sous l’eau fait perdre ses repères : on arrête). À la remontée, l’air derrière le tympan se dilate et sort seul par la trompe ; si un blocage survient (« blocage inversé »), on redescend un peu, puis on remonte plus lentement en déglutissant.</p>
<h3>Ce qu’il ne faut jamais faire</h3>
<ul><li>Plonger avec <b>des bouchons d’oreilles étanches</b> : l’air emprisonné ne peut pas être compensé.</li><li>Plonger avec un nez bouché en comptant sur un <b>spray décongestionnant</b> : l’effet peut s’arrêter en pleine plongée.</li><li>Descendre <b>tête en bas</b> et vite quand l’oreille hésite.</li></ul>
${chk("Le choix des techniques d’équilibrage enseignées (Valsalva, Frenzel, Toynbee) et la conduite à tenir après une douleur d’oreille persistante (consultation médicale) relèvent de ton moniteur et de ton médecin.")}`,
    memo: [["Technique douce", "Déglutir ou bâiller d’abord ; Valsalva sans forcer."], ["Interdits", "Bouchons étanches, spray miracle, descente rapide."]]
  });
  C.extend("d-oreilles", { quiz: [
    Q("À 1 m la pression est 1,1 bar, à 2 m 1,2 bar. Entre 9 et 10 m elle passe de 1,9 à 2 bar. Quelle conclusion est juste ?", "La variation relative est environ deux fois plus forte entre 0 et 1 m qu’entre 9 et 10 m", ["Elle est identique : +0,1 bar à chaque mètre, donc même effet", "Elle est plus forte entre 9 et 10 m car la pression y est plus grande", "Elle est nulle près de la surface car l’air est déjà comprimé"], 0, "+0,1 bar sur 1 bar, c’est +10 %. +0,1 bar sur 1,9 bar, c’est environ +5 %. D’où le conseil d’équilibrer dès le premier mètre."),
    Q("Pourquoi avaler ou bâiller peut-il aider à équilibrer les oreilles ?", "Elles ouvrent la trompe d’Eustache, qui laisse passer l’air", ["Elles font entrer de l’eau dans l’oreille pour compenser la pression", "Elles durcissent le tympan pour qu’il résiste à la pression", "Elles baissent la pression de l’eau autour de la tête"], 1, "La trompe d’Eustache relie l’oreille moyenne à la gorge. Elle s’ouvre quand on avale ou bâille ; l’air peut alors égaliser les pressions de part et d’autre du tympan."),
    Q("Pourquoi les bouchons d’oreilles étanches sont-ils interdits en plongée ?", "L’air piégé devant le tympan ne peut pas être compensé", ["Ils font flotter la tête et gênent ton équilibre dans l’eau", "Ils laissent entrer l’eau froide par les côtés de l’oreille", "Ils bloquent le passage de l’air dans la trompe d’Eustache"], 2, "Un bouchon étanche crée une poche d’air fermée devant le tympan, que tu ne peux pas équilibrer : à la descente, le tympan est aspiré vers l’extérieur ou l’air se comprime. Il existe des protections adaptées, validées par un médecin."),
    Q("Tu as un spray décongestionnant dans ton sac. Un copain te propose d’en mettre avant de plonger malgré ton rhume. Pourquoi est-ce une mauvaise idée ?", "L’effet peut cesser en plongée et te bloquer à la remontée", ["Parce que le spray irrite les muqueuses et augmente la toux", "Parce que le spray est interdit en plongée par le Code du sport", "Parce que le spray n’agit que sur les sinus et pas sur l’oreille"], 3, "Le médicament masque le problème sans le régler. Si l’effet disparaît à 15 m, on se retrouve avec une trompe bouchée et une douleur importante à la remontée, au pire moment."),
    Q("À la remontée, tu sens une douleur à l’oreille. Que fais-tu ?", "Tu redescends un peu, tu avales, puis tu remontes plus lentement", ["Tu remontes plus vite pour que la douleur passe vite", "Tu souffles fort nez pincé pour pousser l’air vers l’extérieur", "Tu bloques ta respiration pour libérer la trompe d’Eustache"], 0, "Au retour, l’air de l’oreille moyenne se dilate et sort par la trompe. Si ça bloque, on redescend un peu pour relâcher, on avale, et on remonte plus doucement. Souffler fort ou aller plus vite aggrave le problème."),
    Q("Tu sens un vertige et tes repères disparaissent pendant que tu équilibres l’oreille. Que fais-tu ?", "Tu t’arrêtes, tu te stabilises et tu préviens le guide", ["Tu continues à descendre pour sortir de la zone où tu as mal", "Tu souffles plus fort pour rétablir la pression vite", "Tu fermes les yeux et tu attends que ça passe seul"], 1, "Un vertige sous l’eau fait perdre la verticale et le sens de la profondeur : on arrête, on se stabilise et on prévient. On évite aussi de remonter seul sans repères."),
    Q("Pourquoi les oreilles bloquent-elles plus souvent à la descente qu’à la remontée ?", "À la descente on pousse de l’air ; à la remontée il sort seul", ["Parce que l’eau est plus froide en profondeur, ce qui ferme la trompe", "Parce qu’on respire moins en descendant, donc l’oreille se vide moins", "Parce que le tympan se durcit au contact de l’eau salée"], 2, "L’air doit être envoyé activement vers l’oreille moyenne pour compenser la pression qui monte ; en remontant, il se dilate et s’échappe par lui-même. C’est pourquoi on équilibre surtout en descendant."),
    Q("Quelle pratique est la plus risquée pour l’oreille à la descente ?", "Souffler très fort nez pincé quand l’oreille résiste", ["Avaler plusieurs fois en descendant", "Commencer à équilibrer dès la surface", "Faire une pause de quelques secondes avant de continuer"], 3, "Un Valsalva trop violent peut blesser tympan et oreille interne. Les trois autres gestes sont doux et recommandés.")
  ] });
})();
