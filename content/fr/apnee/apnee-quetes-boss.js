/* =====================================================================
   Abysse Academy 2.58 · APNÉE · quêtes des boss
   Une quête par monde d'apnée, qui mène au boss : il faut la vivre pour
   l'affronter (même principe que content/fr/boss-quests.js, id « boss-<monde> »).
   Aucune bouteille, aucun détendeur, aucun ordinateur : des apnéistes
   libres, un binôme, une ligne, un bateau-support. Chaque quête a une
   mésaventure (fin ratée avec explication et reprise). Le boss apparaît
   de loin (st.boss far) puis de près (near) comme dans les autres quêtes.
   Personnages et lieux inventés. À FAIRE VALIDER par un moniteur d'apnée.
   ===================================================================== */
(function () {
  "use strict";
  const C = AA.content;
  const O = (t, e, m, go, x) => Object.assign({ t, ok: 1, e, m, go }, x || {});
  const X = (t, e, m, go, x) => Object.assign(go ? { t, ok: 0, e, m, go } : { t, ok: 0, e, m }, x || {});
  const Q = s => C.addStory(Object.assign({ role: "Quête du boss d’apnée", icon: "swords", xp: 60, unlock: null, start: "q1" }, s));

  /* ---------- Initiation : la méduse paisible ---------- */
  Q({ id: "boss-ap-init", world: "ap-init", boss: "ap-init", roleK: "apinit", site: "fosse", lim: 3,
    title: "La méduse paisible", sub: "Un soir au bassin, une méduse géante flotte entre deux eaux : montre-lui que tu sais te détendre et te surveiller.",
    cast: { manon: "Manon, monitrice d’apnée", yanis: "Yanis, ton binôme" },
    bossIntro: "Au fond du bassin imaginaire, une méduse flotte entre deux eaux. Détente, respiration, sécurité : elle veut voir si tu as compris les bases avant ton premier niveau.",
    epilogue: "La méduse s’écarte doucement et te laisse le passage. Manon sourit : « Le niveau A1 t’attend. »",
    nodes: {
      q1: { depth: 0, scene: "Bord du bassin, 19 h. Eau à 28 °C.", who: "manon", text: "On commence par la préparation : comment respires-tu avant une apnée ?", q: "Que fais-tu ?",
        choices: [
          X("Dix respirations rapides et profondes pour remplir mes poumons.", "L’hyperventilation masque le besoin de respirer et favorise la syncope. On respire lentement et amplement.", "ap-respirer"),
          O("Quelques respirations lentes et amples, détendu, sans forcer.", "Lent, ample, détendu : c’est la préparation juste. Aucune hyperventilation.", "ap-respirer", "q2"),
          X("Je retiens mon souffle une minute pour m’échauffer.", "Se tester en retenant sa respiration use de l’oxygène pour rien. On se prépare calmement.", "ap-respirer") ] },
      q2: { depth: 1, scene: "À l’eau, Yanis surveille, la méduse flotte au loin.", st: { boss: "far", cap: "La méduse paisible" }, who: "yanis", text: "Je te regarde, vas-y.", q: "Pendant que tu fais ton apnée, Yanis…",
        choices: [
          X("regarde son téléphone : il saura me voir.", "Le binôme ne quitte jamais l’apnéiste des yeux.", "ap-decouverte"),
          O("reste à côté de moi, les yeux sur mon visage.", "Un surveillant attentif, à portée de bras : c’est la base de la sécurité.", "ap-decouverte", "q3"),
          X("s’entraîne de son côté, il me rejoindra à la fin.", "On ne s’entraîne pas en même temps que l’on surveille. Chacun son tour.", "ap-decouverte") ] },
      q3: { depth: 2, scene: "Le diaphragme se contracte : une première fois, puis une autre.", st: { boss: "near", ev: { k: "breath", who: "me" } }, q: "Que fais-tu ?",
        choices: [
          O("Je termine l’apnée prévue, détendu, puis je sors en douceur.", "Les contractions arrivent bien avant la limite : on garde la détente et on s’arrête sur le plan fixé.", "ap-respirer", "q4"),
          X("Je me crispe pour tenir encore : je veux un record.", "Un record, ce n’est pas le but le premier soir. On sort avant la limite.", "ap-respirer", "q3x"),
          X("Je lâche tout l’air d’un coup pour me soulager.", "On garde l’air des poumons : lâcher tout abaisse la flottabilité et n’aide pas.", "ap-respirer") ] },
      q3x: { depth: 0, end: true, bad: true, retry: "q3", title: "Le piège de la méduse", text: "Tu t’accroches, ton corps tremble, tes gestes se saccadent. Yanis te sort le visage hors de l’eau et appelle Manon. La séance s’arrête là.",
        why: "Tenir à tout prix est le chemin de la syncope. Il fallait sortir sur le plan fixé, avec de la marge.", learn: ["On s’arrête avant sa limite.", "Contractions = signal, pas un défi."] },
      q4: { depth: 0, scene: "En surface, la méduse flotte devant toi.", st: { boss: "near" }, q: "À ta sortie, quel est le geste de fin ?",
        choices: [
          X("Replonger tout de suite pour enchaîner.", "On récupère entre deux apnées, au moins le double du temps de plongée.", "ap-decouverte"),
          O("Respirer calmement, faire le signe OK et dire « ça va ».", "Protocole de surface : respirations calmes, signe OK, parole claire.", "ap-decouverte", "end"),
          X("Partir sans rien dire pour ne pas gêner les autres.", "Le binôme et la monitrice attendent ton signe : c’est ce qui montre que tu es lucide.", "ap-decouverte") ] },
      end: { depth: 0, end: true, boss: "ap-init", title: "La méduse te défie", text: "La méduse déploie ses voiles. Manon lève le pouce : « Montre-lui ce que tu sais. » Prêt ?",
        learn: ["Respiration lente, jamais d’hyperventilation.", "Surveillance continue par le binôme.", "On sort avant la limite.", "Protocole de surface."] }
    } });

  /* ---------- A1 : la tortue de la baie ---------- */
  Q({ id: "boss-ap-a1", world: "ap-a1", boss: "ap-a1", roleK: "apa1", site: "mer", lim: 6,
    title: "La tortue de la baie", sub: "Le lagon à 6 m, une tortue qui patrouille et un masque qui se plaque : pression, oreilles et protocole de surface.",
    cast: { lea: "Léa, monitrice A1", sami: "Sami, ton binôme" },
    bossIntro: "Une vieille tortue patrouille dans le lagon. Elle te laisse passer si tu connais ton corps, la pression et le protocole de surface.",
    epilogue: "La tortue t’accompagne quelques mètres puis s’éloigne. Léa te serre la main : « A2, quand tu veux. »",
    nodes: {
      q1: { depth: 0, scene: "Sur la plage, 9 h. Lagon calme.", who: "lea", text: "Tu t’es bien reposé ? Tu as le nez dégagé ?", q: "Ton nez est encore un peu pris. Que dis-tu ?",
        choices: [
          X("Rien : ça passera à l’eau.", "Un nez pris gêne l’équilibrage des oreilles : risque de barotraumatisme. Léa doit le savoir.", "ap-sante"),
          O("Que mon nez est pris : on décide ensemble, quitte à renoncer.", "On dit tout : la décision se prend avec la monitrice, en sécurité.", "ap-sante", "q2"),
          X("Que j’ai un peu de fatigue seulement.", "Cacher le vrai souci revient à ne rien dire. Le nez pris est l’information utile.", "ap-sante") ] },
      q2: { depth: 3, scene: "3 m le long de la ligne. Le masque se plaque, tes oreilles tirent. La tortue approche.", st: { boss: "far", cap: "La tortue de la baie" }, q: "Que fais-tu ?",
        choices: [
          O("Je souffle un peu d’air par le nez dans le masque et j’équilibre mes oreilles.", "On compense le masque et on équilibre tôt, en douceur, dès les premiers mètres.", "ap-pression", "q3"),
          X("Je descends plus vite pour passer la gêne.", "Plus vite, c’est un plus grand écart de pression d’un coup. On équilibre sans se presser.", "ap-pression"),
          X("Je serre le masque plus fort contre mon visage.", "Serrer ne résout rien : il faut ajouter de l’air dans le masque.", "ap-pression") ] },
      q3: { depth: 5, scene: "5 m. L’oreille gauche bloque, la tortue passe tout près.", st: { boss: "near", ev: { k: "ear", who: "me" } }, q: "Que fais-tu ?",
        choices: [
          X("Je souffle de toutes mes forces, nez pincé.", "Forcer risque de léser le tympan. On ne force jamais.", "ap-oreilles", "q3x"),
          O("Je remonte d’un mètre et je réessaie doucement, sinon je renonce.", "En remontant un peu, l’écart diminue : l’oreille passe plus facilement.", "ap-oreilles", "q4"),
          X("Je continue de descendre : en bas, ça passera.", "Plus bas, l’écart augmente : la douleur aussi. On ne descend pas avec une oreille bloquée.", "ap-oreilles") ] },
      q3x: { depth: 0, end: true, bad: true, retry: "q3", title: "Un coup de carapace", text: "Une douleur vive, un vertige : tu remontes, la tortue s’éloigne. Léa te met au repos : l’oreille a pris un coup.",
        why: "Forcer un Valsalva sur une oreille bloquée expose au barotraumatisme. Il fallait remonter, réessayer doucement ou renoncer.", learn: ["Oreille bloquée : on remonte, on réessaie, on renonce.", "Jamais de manœuvre forcée."] },
      q4: { depth: 0, scene: "Surface. La tortue lève la tête à quelques mètres.", st: { boss: "near", z: "surf" }, who: "sami", text: "Alors, tout va bien ?", q: "Quel est ton protocole de surface ?",
        choices: [
          X("Je fais un signe de la main et je replonge.", "On ne replonge pas sans récupérer : on enchaîne jamais directement.", "ap-secours-a1"),
          O("Je retire mon masque, je fais OK et je dis « ça va ».", "Masque retiré, signe OK, parole claire : Sami voit que tu es lucide.", "ap-secours-a1", "end"),
          X("Je nage vers la plage sans rien dire.", "Le binôme attend ton signe : c’est lui qui montre que tu es bien.", "ap-secours-a1") ] },
      end: { depth: 6, end: true, boss: "ap-a1", title: "La tortue te défie", text: "La tortue plonge devant toi, lente et sûre. Sami te sourit : c’est le moment. Prêt ?",
        learn: ["Nez pris : on le dit, on peut renoncer.", "On compense le masque et on équilibre tôt.", "Oreille bloquée : on remonte, on renonce.", "Protocole de surface."] }
    } });

  /* ---------- A2 : la raie du tombant ---------- */
  Q({ id: "boss-ap-a2", world: "ap-a2", boss: "ap-a2", roleK: "apa2", site: "tombant", lim: 10,
    title: "La raie du tombant", sub: "10 m au pied du tombant, un lest un peu lourd, un courant qui tire et une raie qui t’observe.",
    cast: { eve: "Ève, ta binôme A2", marc: "Marc, moniteur" },
    bossIntro: "Une raie glisse le long du tombant. Lestage, physiologie, technique : elle observe si tu peux plonger en autonomie.",
    epilogue: "La raie s’éloigne en ondulant. Marc hoche la tête : « Autonome. Garde cette rigueur. »",
    nodes: {
      q1: { depth: 0, scene: "Sur le bateau, 9 h 30. Eau à 17 °C.", who: "marc", text: "Réglez vos lestes avant de plonger.", q: "Comment règles-tu ton lestage ?",
        choices: [
          X("Plus lourd que nécessaire, pour descendre sans effort.", "Un lest trop lourd rend la remontée coûteuse en oxygène. On vise la flottabilité neutre autour de 10 m.", "ap-flotte"),
          X("Au plus léger : je me débrouillerai à la descente.", "Trop léger, on lutte pour descendre et on dépense de l’oxygène. Neutre vers 10 m.", "ap-flotte"),
          O("Neutre autour de 10 m, légèrement positif en surface.", "Tu descends sans lutter et tu remontes sans effort quand le souffle diminue.", "ap-flotte", "q2") ] },
      q2: { depth: 4, scene: "4 m. Le courant tire sur la ligne. La raie ondule au loin.", st: { boss: "far", cap: "La raie du tombant", fx: ["current"] }, q: "Que fais-tu ?",
        choices: [
          X("Je lutte contre le courant en palmant fort.", "Lutter use ton oxygène. On avance en économie, on renonce si le courant est trop fort.", "ap-technique"),
          O("Je me tiens à la ligne, je descends en économie et je renonce si besoin.", "On s’appuie sur la ligne et on économise l’énergie. Le renoncement fait partie du plan.", "ap-technique", "q3"),
          X("Je lâche la ligne pour aller plus vite.", "La ligne est ton repère et ta sécurité. On ne la lâche pas.", "ap-technique") ] },
      q3: { depth: 10, scene: "10 m. Le besoin de respirer monte, la raie passe au ras de ton masque.", st: { boss: "near", ev: { k: "breath", who: "me" } }, q: "Que fais-tu ?",
        choices: [
          X("Je reste encore un peu pour la regarder.", "Le besoin de respirer est un signal : on remonte, c’est là que la marge se joue.", "ap-hypo", "q3x"),
          O("Je remonte tout de suite, calmement, sans forcer.", "Premier signal : on remonte, avec de la marge pour la fin.", "ap-hypo", "q4"),
          X("Je remonte à toute vitesse en palmant fort.", "Une remontée en force coûte de l’oxygène. Un rythme régulier est plus sûr.", "ap-hypo") ] },
      q3x: { depth: 0, end: true, bad: true, retry: "q3", title: "Le samba du tombant", text: "À 3 m de la surface, tes gestes se saccadent et ton équilibre se perd. Ève te rattrape et te soutient hors de l’eau. La raie file.",
        why: "Rester trop longtemps entame la marge qui protège la fin de la remontée. Il fallait remonter au premier signal.", learn: ["Premier signal : on remonte.", "Gestes saccadés : le binôme soutient, on récupère.", "La fin de remontée est le moment critique."] },
      q4: { depth: 0, scene: "Surface. Ève est à côté de toi.", st: { boss: "near", z: "surf" }, who: "eve", text: "Fais-moi le signe OK, et dis quelque chose.", q: "Que fais-tu ?",
        choices: [
          O("Masque retiré, signe OK, « ça va » avec des respirations calmes.", "Le protocole de surface montre à ta binôme que tu es lucide.", "ap-secours-a1", "end"),
          X("Un signe de la main, puis je replonge directement.", "On ne replonge pas sans récupérer : on enchaîne jamais directement.", "ap-secours-a1"),
          X("Je ne dis rien pour ne pas l’inquiéter.", "Tu dois dire ce que tu as ressenti : c’est ce qui permet de mieux te surveiller.", "ap-secours-a1") ] },
      end: { depth: 10, end: true, boss: "ap-a2", title: "La raie te défie", text: "La raie glisse devant toi, silhouette plate sur le tombant. Ève lève le pouce : « À toi. »",
        learn: ["Lestage neutre vers 10 m.", "Courant : économie, ligne, renoncer si besoin.", "Premier signal : on remonte.", "Protocole de surface à chaque sortie."] }
    } });

  /* ---------- RIFAA : la murène des récifs ---------- */
  Q({ id: "boss-ap-rifaa", world: "ap-rifaa", boss: "ap-rifaa", roleK: "aprifaa", site: "mer", lim: 3,
    title: "La murène des récifs", sub: "Un apnéiste remonte inerte près d’un récif : tout se joue dans les premières secondes.",
    cast: { ines: "Inès, ta coéquipière secouriste", leo: "Léo, apnéiste en difficulté" },
    bossIntro: "La murène guette ceux qui hésitent. Syncope, alerte, oxygène, bilan : montre que tu sais réagir sans perdre une seconde.",
    epilogue: "La murène retourne dans son trou. Inès te tape l’épaule : « Tu as eu les bons gestes. »",
    nodes: {
      q1: { depth: 0, scene: "Zone de récif, bouée en surface. La murène passe sous le bateau.", st: { boss: "far", cap: "La murène des récifs" }, who: "ines", text: "Léo remonte de 15 m. Il arrive en surface… et il s’affaisse, le visage dans l’eau.", q: "Ta première action ?",
        choices: [
          X("Je pars chercher la trousse sur le bateau.", "Chaque seconde compte : le visage hors de l’eau d’abord, le matériel ensuite.", "ap-rifaa-syncope", "q1x"),
          O("Je lui sors le visage de l’eau et je maintiens sa tête.", "Voies aériennes d’abord : le visage hors de l’eau, sans se mettre en danger.", "ap-rifaa-syncope", "q2"),
          X("Je plonge lui retirer sa ceinture de lest.", "Le lest peut attendre. L’air et le visage hors de l’eau, tout de suite.", "ap-rifaa-syncope") ] },
      q1x: { depth: 0, end: true, bad: true, retry: "q1", title: "Trop long", text: "Tu reviens avec la trousse : Léo est toujours le visage dans l’eau, inerte. La murène t’observe sans bouger.",
        why: "Sans voies aériennes dégagées, rien ne sert. Le geste d’abord, le matériel ensuite.", learn: ["Premier geste : visage hors de l’eau.", "Le matériel vient après."] },
      q2: { depth: 0, scene: "Tu as le visage de Léo hors de l’eau. La murène sort de son trou, à quelques mètres.", st: { boss: "near", ev: { k: "limp", who: "leo" } }, q: "Que fais-tu pour le réveiller ?",
        choices: [
          X("Je le secoue vivement par les épaules.", "Le geste adapté est le BTT : souffler, tapoter, parler.", "ap-rifaa-syncope"),
          O("BTT : je souffle sur son visage, je tapote ses joues et je lui parle fort.", "Blow, Tap, Talk : le réflexe de réveil d’un apnéiste en syncope.", "ap-rifaa-syncope", "q3"),
          X("J’attends un peu que ça passe tout seul.", "On n’attend pas : chaque seconde sans respirer compte.", "ap-rifaa-syncope") ] },
      q3: { depth: 0, scene: "Léo ouvre les yeux, tousse, respire.", st: { boss: "near" }, who: "leo", text: "Quoi ? J’ai… j’ai dû m’évanouir.", q: "Que fais-tu ensuite ?",
        choices: [
          X("Je lui dis de replonger pour reprendre confiance.", "Après une syncope, on ne remet pas à l’eau. On alerte et on surveille.", "ap-rifaa-bilan"),
          O("J’alerte, je prépare l’oxygène et je le garde au chaud et en observation.", "Alerte, oxygène dès que possible, surveillance : même s’il se sent bien.", "ap-rifaa-bilan", "end"),
          X("Je le laisse flotter pendant que je range le matériel.", "On ne laisse pas Léo seul : il peut reperdre connaissance. On reste avec lui.", "ap-rifaa-bilan") ] },
      end: { depth: 0, end: true, boss: "ap-rifaa", title: "La murène te défie", text: "La murène sort de son trou, gueule ouverte, comme pour jauger tes réflexes. Inès murmure : « Montre-lui. » Prêt ?",
        learn: ["Visage hors de l’eau, voies aériennes dégagées.", "BTT : souffler, tapoter, parler.", "Alerte et oxygène, même si ça va mieux.", "On ne remet jamais à l’eau après une syncope."] }
    } });

  /* ---------- A3 : le thon rouge ---------- */
  Q({ id: "boss-ap-a3", world: "ap-a3", boss: "ap-a3", roleK: "apa3", site: "derive", lim: 20,
    title: "Le thon rouge", sub: "Vingt mètres dans le bleu, des plongées enchaînées, une oreille qui ne passe plus et un thon qui ne ralentit pas.",
    cast: { sacha: "Sacha, ton binôme de sécurité", alma: "Alma, monitrice" },
    bossIntro: "Un thon rouge fuse dans le bleu. Barotraumatismes, entraînement, secours : il ne ralentit pas pour toi.",
    epilogue: "Le thon repart d’un coup de queue. Alma te regarde : « On t’attend à l’A4. »",
    nodes: {
      q1: { depth: 0, scene: "Sur le bateau, 8 h 30. Ligne tendue, petit courant.", who: "alma", text: "Séance à 20 m maximum. Quel est ton plan ?", q: "Que décides-tu ?",
        choices: [
          X("Dix passages dans la matinée, sans trop m’arrêter.", "Enchaîner trop vite fatigue le corps. On prévoit des intervalles de surface longs.", "ap-entrainement"),
          O("Progression, intervalles de surface longs, plan de renoncement.", "C’est le socle d’une séance sûre : progressivité, récupération, renoncement.", "ap-entrainement", "q2"),
          X("Descendre à 20 m dès la première plongée pour gagner du temps.", "On monte progressivement en profondeur. Aller au maximum dès le départ expose à des accidents.", "ap-entrainement") ] },
      q2: { depth: 12, scene: "12 m. Tu équilibres tes oreilles : la gauche reste bloquée. Le thon passe en trombe.", st: { boss: "far", cap: "Le thon rouge", ev: { k: "ear", who: "me" } }, q: "Que fais-tu ?",
        choices: [
          X("Je force avec un Valsalva puissant.", "Forcer sur une oreille bloquée peut léser le tympan. On ne force jamais.", "ap-barotraumas", "q2x"),
          O("Je remonte de quelques mètres, je réessaie doucement et sinon je renonce.", "On équilibre tôt et en douceur ; si l’oreille ne passe pas, on renonce.", "ap-frenzel", "q3"),
          X("Je continue à descendre : plus bas, ça passera.", "Plus profond, l’écart de pression augmente : on ne continue pas avec une oreille bloquée.", "ap-barotraumas") ] },
      q2x: { depth: 0, end: true, bad: true, retry: "q2", title: "Le coup de queue", text: "Un claquement, une douleur aiguë, un vertige : Sacha te ramène. Le thon file dans le bleu.",
        why: "Forcer sur une oreille bloquée expose au barotraumatisme. Il fallait remonter, réessayer en douceur ou renoncer.", learn: ["Oreille bloquée : on remonte, on réessaie, on renonce.", "Jamais de manœuvre forcée."] },
      q3: { depth: 15, scene: "15 m. Tu fais demi-tour à ta profondeur prévue. Le thon tourne autour de toi.", st: { boss: "near" }, q: "Que fais-tu au fond ?",
        choices: [
          X("Je descends 3 m de plus : je me sens bien.", "Se sentir bien au fond est trompeur. On respecte la profondeur prévue.", "ap-profondeur"),
          O("Je fais demi-tour à ma profondeur prévue, même si je me sens bien.", "On s’arrête à la profondeur fixée, avec de la marge : le risque est à la remontée.", "ap-profondeur", "q4"),
          X("Je m’attarde un peu pour admirer le thon.", "Le fond n’est pas un endroit où traîner : l’oxygène baisse.", "ap-profondeur") ] },
      q4: { depth: 5, scene: "5 m. Sacha te rejoint pour accompagner la fin de la remontée.", st: { boss: "near" }, who: "sacha", text: "Je suis là. Remonte tranquillement.", q: "Que fais-tu ?",
        choices: [
          O("Je continue seul, calmement, en gardant le contact visuel avec lui.", "Fin de remontée : le moment critique. Binôme à portée de vue, remontée calme.", "ap-entrainement", "end"),
          X("Je m’accroche à lui pour qu’il me tire plus vite.", "Le binôme de sécurité surveille ; il ne tracte pas un apnéiste conscient.", "ap-entrainement"),
          X("Je lui fais signe de s’éloigner : je gère.", "La fin de remontée est le moment le plus risqué : le binôme reste proche.", "ap-entrainement") ] },
      end: { depth: 20, end: true, boss: "ap-a3", title: "Le thon te défie", text: "Le thon fend l’eau, puis fait demi-tour, droit vers toi. Alma lève le pouce : « C’est maintenant. » Prêt ?",
        learn: ["Progressivité et intervalles de surface longs.", "Oreille bloquée : on renonce.", "On respecte la profondeur prévue.", "Binôme de sécurité proche pour la fin de remontée."] }
    } });

  /* ---------- A4 : le géant du grand bleu ---------- */
  Q({ id: "boss-ap-a4", world: "ap-a4", boss: "ap-a4", roleK: "apa4", site: "tombant", lim: 40,
    title: "Le géant du grand bleu", sub: "Quarante mètres, un plan à tenir, une météo qui change : le plus grand défi se joue avant même de plonger.",
    cast: { iris: "Iris, directrice de séance", paul: "Paul, plongeur de sécurité" },
    bossIntro: "Une silhouette immense monte du bleu profond. Profondeur, planification, sang-froid : montre que tu sais préparer et sécuriser une séance.",
    epilogue: "Le géant replonge dans l’abîme. Iris range la ligne : « Le plus important, c’est ce que tu as décidé avant. »",
    nodes: {
      q1: { depth: 0, scene: "Sur le bateau, 8 h. Vent annoncé en fin de matinée.", who: "iris", text: "Quarante mètres aujourd’hui ? Qu’est-ce qui décide ?", q: "Que décides-tu ?",
        choices: [
          X("On plonge : le vent attendra.", "La météo fait partie du plan : on la prend en compte avant, pas pendant.", "ap-planif"),
          O("On avance la séance et on fixe une heure butoir non négociable.", "Plan et plan B : on profite de la fenêtre météo et on se donne une limite ferme.", "ap-planif", "q2"),
          X("On annule tout : le moindre vent rend la séance impossible.", "Annuler sans analyser n’est pas une planification. On adapte : fenêtre, horaires, sécurité.", "ap-planif") ] },
      q2: { depth: 0, scene: "Le briefing de sécurité avec Paul.", st: { boss: "far", cap: "Le géant du grand bleu" }, who: "paul", text: "À 20 m je t’accompagne. Mais si le courant tire, je ne suis plus à l’aise.", q: "Que fais-tu ?",
        choices: [
          X("Je lui dis de se débrouiller : j’ai l’habitude.", "Un plongeur de sécurité mal à l’aise est un maillon faible. Le plan se règle sur lui aussi.", "ap-secu-profonde"),
          O("On revoit le plan : rendez-vous moins profond, deuxième sécurité, ou on renonce.", "Le plan s’adapte aux limites de la sécurité, pas l’inverse.", "ap-secu-profonde", "q3"),
          X("Je lui demande de ne pas descendre : je gère seul.", "Sans sécurité à bonne profondeur, une syncope n’a aucun filet. On ne plonge pas sans.", "ap-secu-profonde") ] },
      q3: { depth: 25, scene: "25 m. Un goût métallique, une sensation étrange. Le géant monte du bleu.", st: { boss: "near", ev: { k: "unwell", who: "me" } }, q: "Que fais-tu ?",
        choices: [
          X("Je continue : ça passe en général.", "Un symptôme inhabituel à 25 m est un signe pour s’arrêter.", "ap-physio3", "q3x"),
          O("Je remonte calmement : un signal inhabituel est une raison de renoncer.", "On stoppe, on remonte, on analyse ensuite. On ne cherche pas à finir à tout prix.", "ap-physio3", "q4"),
          X("Je descends vite pour finir plus tôt.", "Accélérer aggrave le risque. On remonte en maîtrisant.", "ap-physio3") ] },
      q3x: { depth: 0, end: true, bad: true, retry: "q3", title: "Syncope à la remontée", text: "À 12 m, tes gestes se saccadent puis plus rien. Paul te rattrape et te ramène visage hors de l’eau. Tu reprends connaissance après le BTT.",
        why: "Un signal inhabituel en profondeur est une raison de remonter tout de suite. Continuer entame ta marge.", learn: ["Signal inhabituel : on remonte.", "Le plongeur de sécurité est un filet vital."] },
      q4: { depth: 0, scene: "Surface. Le vent se lève : la bouée claque.", st: { boss: "near", z: "surf" }, who: "iris", text: "Il est 10 h 20. L’heure butoir est 10 h 30.", q: "Que décides-tu ?",
        choices: [
          X("Une dernière plongée : il reste dix minutes.", "L’heure butoir est une limite de sécurité. Avec la houle qui monte, on s’arrête.", "ap-planif"),
          O("On range la ligne et on rentre : c’est le plan prévu.", "Un plan B n’est utile que s’il est respecté.", "ap-planif", "end"),
          X("Je demande de repousser l’heure butoir d’une heure.", "On ne rouvre pas la négociation quand la météo se dégrade.", "ap-planif") ] },
      end: { depth: 40, end: true, boss: "ap-a4", title: "Le géant te défie", text: "Une masse énorme monte lentement du bleu. Iris murmure : « C’est le moment. Tout ce que tu as décidé, tu le défends maintenant. »",
        learn: ["Météo, ligne, sécurité, heure butoir : tout se décide avant.", "Signal inhabituel : on remonte.", "Plan B respecté sans négocier."] }
    } });
  C.apnee.padStories(["boss-ap-init", "boss-ap-a1", "boss-ap-a2", "boss-ap-rifaa", "boss-ap-a3", "boss-ap-a4"]);
})();
