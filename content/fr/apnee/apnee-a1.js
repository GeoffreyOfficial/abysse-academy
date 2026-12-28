/* Abysse Academy 2.55 · APNÉE · A1 (ap-a1)
   Contenu rédigé à partir de sources publiques : À FAIRE VALIDER par un moniteur d'apnée. */
(function () {
  "use strict";
  const C = AA.content, V = C.apnee.valid, S = C.apnee.safe;

  C.module({
    id: "ap-reflexe", world: "ap-a1", depth: "−3 m", icon: "heart",
    title: "Le réflexe d’immersion", sub: "Ce que fait ton corps quand le visage touche l’eau",
    essentiel: V + `
<p>Quand ton visage entre dans l’eau, surtout si elle est fraîche, ton corps déclenche le <b>réflexe d’immersion</b>, hérité des mammifères marins. Il t’aide à économiser l’oxygène.</p>
<h3>Ce qui se passe</h3>
<ul><li>Le <b>cœur ralentit</b> (bradycardie).</li><li>Les <b>vaisseaux des bras et des jambes se resserrent</b> : le sang va surtout au cœur, au cerveau et aux poumons.</li><li>Plus on est <b>détendu</b>, plus le réflexe est efficace.</li></ul>
<div class="callout ex"><span class="eyebrow">Astuce</span>Mouiller le visage avant l’apnée prépare le réflexe. Se détendre aide encore davantage.</div>
<h3>Le sang remonte vers le thorax</h3>
<p>En profondeur, le sang des membres est poussé vers le thorax pour compenser la compression des poumons : c’est le <b>« blood shift »</b>, vu surtout en A3 et A4.</p>`,
    approfondir: `
<h3>Un effet limité</h3>
<p>Le réflexe est plus net en eau froide et avec le visage immergé. Il ne remplace ni la détente, ni la surveillance : il ne rend personne invulnérable.</p>
<h3>Et si on a froid ?</h3>
<p>Le froid trop fort fait trembler et brûle de l’énergie, donc de l’oxygène. On préfère une combinaison adaptée plutôt que de « résister ».</p>`,
    memo: [["Réflexe d’immersion", "Cœur plus lent, vaisseaux des membres resserrés."], ["Détente", "Plus on est détendu, plus il aide."], ["Blood shift", "Le sang se concentre vers le thorax en profondeur."]],
    moniteur: ["Comment prépares-tu ton réflexe d’immersion avant une séance ?", "Que fait-on quand un élève grelotte pendant l’apnée ?"],
    quiz: [
      { q: "Le réflexe d’immersion se déclenche surtout quand…", c: ["on mouille le visage, surtout dans l’eau fraîche", "on respire très vite et très fort juste avant", "on a mal aux oreilles", "on porte un lest"], a: 0, e: "Le visage immergé, surtout dans l’eau fraîche, déclenche le réflexe." },
      { q: "Que fait le cœur pendant ce réflexe ?", c: ["Il accélère", "Il ralentit", "Il s’arrête", "Il ne change pas"], a: 1, e: "Le cœur ralentit (bradycardie) pour économiser l’oxygène." },
      { q: "Les vaisseaux des bras et des jambes…", c: ["s’élargissent", "se resserrent", "se bouchent", "restent identiques"], a: 1, e: "Ils se resserrent : le sang va surtout au cœur, au cerveau et aux poumons." },
      { q: "Le réflexe fonctionne mieux quand on est…", c: ["très tendu", "détendu", "essoufflé", "ivre"], a: 1, e: "La détente renforce le réflexe et fait économiser l’oxygène." },
      { q: "Le « blood shift » désigne…", c: ["le sang qui afflue vers le thorax en profondeur", "un changement de couleur de la peau en profondeur", "une perte de sang", "un type de combinaison"], a: 0, e: "En profondeur, le sang des membres est poussé vers le thorax.", lvl: 2 },
      { q: "Pourquoi une combinaison est-elle préférable à « résister au froid » ?", c: ["Le froid fait trembler et brûle de l’oxygène", "Le froid rend plus léger", "Le froid empêche d’avoir envie de respirer", "Le froid protège des syncopes"], a: 0, e: "Trembler consomme de l’énergie, donc de l’oxygène : on s’équipe.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-reflexe", "ap-reflexe", "Visage dans l’eau fraîche", "Deux apnéistes · lagon à 22 °C · surveillance en surface", [
    [0, 0, "Avant la descente", "Camille mouille son visage et se détend. Son binôme Sacha reste à côté, toujours attentif à sa respiration."],
    [2, 2, "Le réflexe se déclenche", "Dans l’eau fraîche, son cœur ralentit et ses vaisseaux se resserrent : le sang va surtout vers le cœur, le cerveau et les poumons."],
    [4, 0, "Retour en surface", "Camille respire calmement, fait signe OK et dit que tout va bien, comme le veut le protocole de surface.", "ok"]
  ], ["Réflexe d’immersion : cœur plus lent, vaisseaux resserrés.", "La détente le renforce.", "Il ne remplace pas la surveillance."]);

  C.module({
    id: "ap-pression", world: "ap-a1", depth: "−6 m", icon: "gauge",
    title: "La pression et tes poumons", sub: "Mariotte en apnée : le volume se réduit",
    essentiel: V + `
<p>Plus tu descends, plus la <b>pression</b> augmente : 1 bar tous les 10 m en plus de la pression de l’air. Ton volume de gaz diminue (loi de <b>Mariotte</b>).</p>
<div class="tbl"><table><tr><th>Profondeur</th><th>Pression absolue</th><th>Volume des poumons</th></tr>
<tr><td>0 m</td><td>1 bar</td><td>100 %</td></tr><tr><td>10 m</td><td>2 bar</td><td>50 %</td></tr><tr><td>30 m</td><td>4 bar</td><td>25 %</td></tr></table></div>
<p>Les <b>variations les plus fortes sont près de la surface</b> : entre 0 et 10 m, le volume est divisé par deux. C’est là qu’on équilibre le plus souvent.</p>
<div class="callout trap"><span class="eyebrow">À retenir</span>À la remontée, le volume revient. En apnée, tu remontes avec l’air que tu as emporté : pas de risque de surpression comme en bouteille.</div>`,
    approfondir: `
<h3>Les cavités à équilibrer</h3>
<p>Les poumons suivent la pression. Les <b>oreilles</b>, les <b>sinus</b> et le <b>masque</b> contiennent de l’air qui ne se comprime pas tout seul : il faut y ajouter de l’air (voir le cours sur les oreilles).</p>
<h3>Flottabilité</h3>
<p>Plus on descend, plus le volume des poumons diminue, donc plus on devient lourd : la flottabilité change (voir le cours de l’A2).</p>`,
    memo: [["Pression", "1 bar de plus tous les 10 m."], ["Mariotte", "Volume divisé par 2 à 10 m, par 4 à 30 m."], ["Surface", "Les plus fortes variations sont entre 0 et 10 m."]],
    moniteur: ["Peux-tu me montrer la compression des poumons avec une bouteille vide ?", "Pourquoi les oreilles font-elles mal d’abord près de la surface ?"],
    quiz: [
      { q: "Un apnéiste est à 10 m en mer : quelle pression absolue subit-il ?", c: ["1 bar", "2 bar", "3 bar", "10 bar"], a: 1, e: "1 bar de l’air plus 1 bar de l’eau : 2 bar absolus." },
      { q: "En passant de la surface à 10 m, l’air de tes poumons prend quel volume ?", c: ["identique", "divisé par deux", "multiplié par deux", "divisé par dix"], a: 1, e: "Loi de Mariotte : pression doublée, volume divisé par deux." },
      { q: "À 30 m, le volume de tes poumons est…", c: ["la moitié", "le tiers", "le quart", "le dixième"], a: 2, e: "À 30 m, 4 bar absolus : le volume est divisé par quatre." },
      { q: "Où la variation de volume est-elle la plus forte, en proportion ?", c: ["Entre 0 et 10 m", "Entre 20 et 30 m", "Entre 30 et 40 m", "Elle est constante"], a: 0, e: "Entre 0 et 10 m, la pression double." },
      { q: "À la remontée, le volume de l’air de tes poumons…", c: ["continue de diminuer jusqu’à la surface", "revient peu à peu à sa valeur de départ", "devient nul", "double"], a: 1, e: "L’air emporté à la descente reprend son volume en remontant." },
      { q: "Pourquoi une descente fait-elle devenir plus lourd ?", c: ["Le volume des poumons diminue, donc la poussée d’Archimède aussi", "Le lest grossit quand la pression augmente en descente", "L’eau devient plus dense", "Le corps absorbe du plomb"], a: 0, e: "Moins de volume, moins de poussée : on devient plus lourd.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-pression", "ap-pression", "Descendre à 10 mètres", "Deux apnéistes · mer calme · ligne de descente", [
    [0, 0, "En surface", "Tu inspires doucement, tes poumons sont pleins. La pression est de 1 bar, le volume est à 100 %."],
    [3, 10, "À 10 mètres", "La pression est à 2 bar absolus : le volume de tes poumons est divisé par deux. Tu équilibres tes oreilles à temps."],
    [6, 20, "À 20 mètres", "La pression atteint 3 bar : les poumons ne font plus qu’un tiers de leur volume. Tu te sens plus lourd, tu restes détendu."],
    [9, 0, "Retour", "En remontant, le volume revient peu à peu à sa valeur de départ. Tu fais le signe OK à ton binôme.", "ok"]
  ], ["Pression : 1 bar de plus tous les 10 m.", "Volume divisé par 2 à 10 m, par 4 à 30 m.", "Les plus fortes variations sont près de la surface."]);

  C.module({
    id: "ap-oreilles", world: "ap-a1", depth: "−6 m", icon: "sound",
    title: "Équilibrer oreilles et masque", sub: "Valsalva, Frenzel, masque : tôt et sans forcer",
    essentiel: V + `
<p>Quand la pression augmente, les cavités remplies d’air doivent être <b>équilibrées</b> : oreilles, sinus, masque.</p>
<h3>Les oreilles</h3>
<ul><li>On équilibre <b>tôt</b> et <b>souvent</b>, dès les premiers mètres, avant que ça fasse mal.</li><li><b>Valsalva</b> : on pince le nez et on souffle doucement.</li><li><b>Frenzel</b> : on pince le nez et on pousse l’air avec la langue et la gorge (plus utile en apnée).</li></ul>
<div class="callout trap"><span class="eyebrow">Règle</span>Douleur à l’oreille : <b>on arrête de descendre</b>. On ne force jamais, au risque de percer le tympan.</div>
<h3>Le masque</h3>
<p>En descendant, le masque se plaque sur le visage. On <b>souffle un peu d’air par le nez</b> dans le masque pour équilibrer. Un masque à faible volume réduit le problème.</p>`,
    approfondir: `
<h3>Pourquoi tôt ?</h3>
<p>Plus on attend, plus les trompes d’Eustache se verrouillent sous la pression : l’équilibrage devient impossible. À la douleur, on remonte de quelques mètres, on réessaie doucement.</p>
<h3>Rhume</h3>
<p>Nez bouché, oreilles bloquées : on ne plonge pas. Insister crée des barotraumatismes.</p>`,
    memo: [["Tôt et souvent", "Équilibrer avant la douleur."], ["Douleur", "On arrête de descendre, on ne force pas."], ["Masque", "On souffle un peu d’air par le nez dedans."]],
    moniteur: ["Quelle méthode d’équilibrage me conseilles-tu ?", "Comment tester mes oreilles avant d’aller profond ?"],
    quiz: [
      { q: "Quand équilibre-t-on les oreilles ?", c: ["Quand la douleur apparaît", "Tôt et souvent, avant la douleur", "Une seule fois au fond", "Jamais en apnée"], a: 1, e: "On équilibre dès les premiers mètres, avant que la douleur ne s’installe." },
      { q: "Douleur vive à l’oreille en descente : on…", c: ["descend plus vite", "souffle très fort", "arrête de descendre", "retire le masque"], a: 2, e: "On arrête de descendre : forcer risque de percer le tympan." },
      { q: "Pour équilibrer le masque, on…", c: ["souffle un peu d’air par le nez dedans", "avale un peu d’eau pour égaliser", "serre plus la sangle", "retient son souffle"], a: 0, e: "On expire un peu d’air par le nez dans le masque." },
      { q: "Le Valsalva consiste à…", c: ["pincer le nez et souffler doucement", "bâiller très fort en inclinant la tête", "plonger la tête en bas", "tousser"], a: 0, e: "On pince le nez et on souffle doucement pour envoyer de l’air vers l’oreille." },
      { q: "Avec un rhume bien installé, on…", c: ["plonge doucement", "ne plonge pas", "plonge en profondeur", "plonge sans masque"], a: 1, e: "Nez et trompes bouchés : l’équilibrage est impossible, on renonce." },
      { q: "Pourquoi le Frenzel est-il plus adapté à l’apnée ?", c: ["Il fonctionne avec peu d’air, même en profondeur", "Il se fait sans pincer le nez, à la surface", "Il se fait sans oreille", "Il remplace le masque"], a: 0, e: "Frenzel utilise la langue et la gorge, donc peu d’air, ce qui aide quand les poumons se compriment.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-oreilles", "ap-oreilles", "Oreille qui tire à 3 m", "Deux apnéistes · lagon · descente sur ligne", [
    [0, 1, "Premiers mètres", "Tu équilibres tôt, dès le premier mètre, en pinçant le nez et en soufflant doucement."],
    [2, 3, "Une douleur", "À 3 m, ton oreille gauche tire et la douleur augmente. Tu arrêtes de descendre sans forcer.", "warn"],
    [4, 2, "On réessaie", "Tu remontes d’un mètre, tu équilibres doucement. La douleur persiste : tu renonces et tu préviens ton binôme.", "ok"]
  ], ["Équilibrer tôt et souvent.", "Douleur : on arrête de descendre, on ne force pas.", "Masque : un peu d’air par le nez."]);

  C.module({
    id: "ap-binome", world: "ap-a1", depth: "−6 m", icon: "users",
    title: "Le binôme et le protocole de surface", sub: "Surveiller, récupérer, signaler",
    essentiel: V + `
<p>En apnée, le binôme est la <b>sécurité n° 1</b>. Un apnéiste plonge, l’autre surveille <b>sans le quitter des yeux</b> pendant toute l’apnée, puis après la remontée.</p>
<h3>Le protocole de surface</h3>
<p>À la remontée, l’apnéiste, dès la surface : retire le masque, fait le <b>signe OK</b> et dit <b>« ça va »</b>, puis respire calmement. Son binôme le surveille encore <b>environ 30 secondes</b> : c’est le moment où la syncope est la plus probable.</p>
<ul><li>Pas de signe OK clair ? Le binôme réagit tout de suite.</li><li>Le temps de repos entre deux apnées est <b>au moins égal à la durée de la précédente</b> (souvent plus), selon le moniteur.</li></ul>
${S}`,
    approfondir: `
<h3>Les rôles</h3>
<p>Celui qui surveille reste en surface en eau libre, au plus près, et jamais distrait. On change de rôle après chaque apnée.</p>
<h3>Le signe OK</h3>
<p>Un « OK » doit être <b>clair et volontaire</b> : un geste mou ou un faux OK doit alerter. En cas de doute, on agit.</p>`,
    memo: [["Binôme", "Surveille avant, pendant et après l’apnée."], ["Protocole", "Masque retiré, signe OK, « ça va »."], ["30 secondes", "Surveillance après la remontée."]],
    moniteur: ["Quel est le protocole exact de surface dans notre club ?", "Combien de temps de repos entre deux apnées profondes ?"],
    quiz: [
      { q: "Quand le binôme surveille-t-il ?", c: ["Pendant la descente, pas après", "Avant, pendant et après l’apnée", "Au retour", "Quand il y pense"], a: 1, e: "La surveillance couvre toute l’apnée, y compris la phase de récupération." },
      { q: "Au retour en surface, que fait l’apnéiste ?", c: ["Il replonge aussitôt pour profiter de son souffle", "Il retire le masque, fait le signe OK et dit « ça va »", "Il se met sur le dos sans bouger", "Il rejoint le bateau"], a: 1, e: "C’est le protocole de surface : masque retiré, OK, parole." },
      { q: "Combien de temps le binôme surveille-t-il encore après la remontée ?", c: ["≈ 5 secondes", "≈ 30 secondes", "≈ 5 minutes", "Pas besoin"], a: 1, e: "Environ 30 secondes : c’est la période à risque pour la syncope." },
      { q: "Le temps de repos entre deux apnées doit être…", c: ["plus court à chaque apnée pour gagner du temps", "au moins égal à la durée de l’apnée précédente", "nul", "toujours de 10 secondes"], a: 1, e: "On laisse au moins le temps de l’apnée précédente, souvent plus." },
      { q: "Le binôme ne voit pas le signe OK : il…", c: ["attend un peu", "réagit tout de suite", "plonge à son tour", "regarde ailleurs"], a: 1, e: "Pas de signe OK clair : on réagit immédiatement." },
      { q: "Pourquoi la syncope est-elle plus probable à la remontée ?", c: ["La pression baisse et l’oxygène dans le sang chute", "L’eau est plus froide près de la surface", "Le lest change", "Le masque se remplit"], a: 0, e: "En remontant, la pression partielle d’oxygène chute d’un coup : la syncope peut survenir en fin de remontée ou juste à la surface.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-binome", "ap-binome", "Retour de Sacha", "Deux apnéistes · lagon · eau calme", [
    [0, 5, "En descente", "Sacha descend sur la ligne, Camille le suit des yeux depuis la surface, sans se laisser distraire."],
    [3, 0, "Retour en surface", "Sacha retire son masque, fait le signe OK et dit « ça va ». Camille se tient à portée de main.", "ok"],
    [4, 0, "Encore 30 secondes", "Camille continue de surveiller Sacha pendant une trentaine de secondes : c’est la période à risque de syncope.", "warn"]
  ], ["Binôme : avant, pendant et après.", "Protocole : masque retiré, OK, « ça va ».", "Surveiller encore environ 30 secondes."]);

  C.addCards([
    { id: "ap-c3", m: "ap-reflexe", f: "Effets du réflexe d’immersion ?", b: "Cœur plus lent, vaisseaux des membres resserrés." },
    { id: "ap-c4", m: "ap-pression", f: "Volume des poumons à 10 m ?", b: "Divisé par deux (2 bar)." },
    { id: "ap-c5", m: "ap-oreilles", f: "Douleur à l’oreille en descente ?", b: "On arrête de descendre, on ne force pas." },
    { id: "ap-c6", m: "ap-binome", f: "Protocole de surface ?", b: "Masque retiré, signe OK, « ça va », surveillance d’environ 30 s." }
  ]);
  C.addGlossary([
    { id: "ap-reflexe", t: "Réflexe d’immersion", d: "Réaction du corps quand le visage touche l’eau : le cœur ralentit et les vaisseaux des membres se resserrent.", m: "ap-reflexe", art: "heart" },
    { id: "ap-frenzel", t: "Frenzel", d: "Technique d’équilibrage des oreilles : nez pincé, on pousse l’air avec la langue et la gorge. Adaptée à l’apnée.", m: "ap-oreilles", art: "sound" },
    { id: "ap-protocole", t: "Protocole de surface", d: "Gestes à la remontée : retirer le masque, faire le signe OK, dire « ça va ». Le binôme surveille encore environ 30 secondes.", m: "ap-binome", art: "users" }
  ]);

  C.procs = (C.procs || []).concat([
    { id: "proc-ap-oreille", m: "ap-oreilles", title: "Douleur à l’oreille en descente",
      q: "À 4 m de profondeur, ton oreille te fait très mal pendant la descente. Remets les bons gestes dans l’ordre.",
      steps: ["Arrêter de descendre", "Remonter de quelques mètres", "Tenter d’équilibrer doucement", "Renoncer si la douleur persiste", "Prévenir ton binôme à la surface"],
      extra: ["Souffler plus fort pour que ça passe", "Continuer la descente sans rien dire", "Retirer le masque pour respirer", "Refaire une descente tout de suite"],
      e: "On arrête de descendre dès que la douleur apparaît, puis on remonte pour soulager et on essaie doucement. Forcer peut percer le tympan : si ça ne passe pas, on renonce et on le dit." },
    { id: "proc-ap-protocole", m: "ap-binome", title: "Le binôme remonte d’une apnée",
      q: "Ton binôme termine une apnée et fait surface près de toi. Remets le protocole de surveillance dans l’ordre.",
      steps: ["Le suivre des yeux pendant la remontée", "Te placer à portée de main à sa surface", "Attendre son signe OK et son « ça va »", "Le surveiller encore une trentaine de secondes", "Noter le temps avant l’apnée suivante"],
      extra: ["Regarder ailleurs dès qu’il a la tête hors de l’eau", "Lui demander de replonger aussitôt", "Partir chercher le bateau dès son retour", "Le laisser seul puisqu’il a répondu"],
      e: "On garde l’œil sur lui jusqu’au bout : la syncope survient souvent à la surface. Le signe OK clair, puis une trentaine de secondes de surveillance, ferment le protocole." }
  ]);
})();
