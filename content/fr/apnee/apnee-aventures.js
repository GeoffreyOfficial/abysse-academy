/* =====================================================================
   Abysse Academy 2.58 · APNÉE · aventures (une par niveau + un mauvais binôme)
   Des scénarios mis en scène comme les aventures de plongée bouteille,
   mais pour des apnéistes : pas de bouteille, pas de détendeur, pas
   d'ordinateur ni de palier. Les ressorts sont propres à l'apnée :
   hyperventilation, besoin de respirer, samba (LMC) et syncope, placage de
   masque, barotraumatisme, froid, courant, lestage, binôme distrait.
   Chaque aventure comporte des mésaventures (fin ratée avec explication
   et reprise) et une petite erreur qui revient plus tard (flag + when).
   Personnages et sites inventés. Valeurs et gestes de secours suivent les
   cours d'apnée de l'appli : À FAIRE VALIDER par un moniteur d'apnée.
   ===================================================================== */
(function () {
  "use strict";
  const C = AA.content;
  const O = (t, e, m, go, x) => Object.assign({ t, ok: 1, e, m, go }, x || {});
  const X = (t, e, m, go, x) => Object.assign(go ? { t, ok: 0, e, m, go } : { t, ok: 0, e, m }, x || {});
  const SL = (t, e, m, go, flag, x) => Object.assign({ t, ok: 0, e, m, go, slip: 1, flag }, x || {});

  /* Équilibre de longueur (anti-indice) : la bonne réaction ne doit pas être celle qui se repère à sa longueur.
     On prolonge le mauvais choix le plus long d'une justification que se donnerait vraiment quelqu'un qui se trompe. */
  const RATION = [" : tout le monde fait comme ça, ça ira très bien", " parce que c’est le plus simple et que ça ne coûte rien", " sans me poser trop de questions, ça se passe toujours bien", " : je l’ai déjà fait plusieurs fois sans aucun souci"];
  C.apnee.padStories = ids => ids.forEach(id => { const st = C.storyById[id]; if (!st) return; let k = 0;
    Object.values(st.nodes).forEach(n => { if (!n.choices || n.choices.length < 2) return;
      const gi = n.choices.findIndex(c => c.ok && !c.br); if (gi < 0) return;
      const wrong = n.choices.map((c, i) => i).filter(i => i !== gi).sort((a, b) => n.choices[b].t.length - n.choices[a].t.length), w = n.choices[wrong[0]];
      const need = Math.ceil(n.choices[gi].t.length / 1.08);
      let tries = 0; while (w.t.length < need && tries++ < 2) w.t = w.t.replace(/[.?!]$/, "") + RATION[(k++) % RATION.length] + "."; }); });

  /* Rôles et sites propres à l'apnée (les aventures de plongée gardent les leurs). */
  Object.assign(C.awRoles, {
    apinit: { label: "Apnéiste débutant (Initiation)", short: "Initiation", icon: "wave", duty: ["Tu découvres l’apnée en bassin, jamais sans binôme.", "Tu respires lentement et tu t’arrêtes avant ta limite."] },
    apa1: { label: "Apnéiste A1", short: "A1", icon: "lungs", duty: ["Tu plonges peu profond, encadré, avec un binôme attentif.", "Tu appliques le protocole de surface à chaque sortie."] },
    apa2: { label: "Apnéiste A2", short: "A2", icon: "dive", duty: ["Tu plonges avec un binôme, en autonomie dans ta zone.", "Tu règles ton lestage et tu respectes le besoin de respirer."] },
    aprifaa: { label: "Secouriste d’apnée (RIFAA)", short: "RIFAA", icon: "buoy", duty: ["Tu reconnais une syncope et tu réagis sans te mettre en danger.", "Tu alertes, tu ventiles et tu donnes l’oxygène."] },
    apa3: { label: "Apnéiste A3", short: "A3", icon: "compass", duty: ["Tu plonges le long d’une ligne, avec un binôme de sécurité.", "Tu équilibres tôt et tu respectes les temps de récupération."] },
    apa4: { label: "Apnéiste A4", short: "A4", icon: "trophy", duty: ["Tu prépares la séance : météo, ligne, sécurité, plan B.", "Tu renonces dès que le plan se dégrade."] }
  });

  /* ---------- Initiation : première séance en bassin ---------- */
  C.addStory({
    id: "ap-bassin", world: "ap-init", role: "Apnéiste débutant (Initiation)", roleK: "apinit", site: "fosse", icon: "wave", xp: 80,
    title: "Première séance en bassin", sub: "Apnée statique à deux : une respiration trop vive, une apnée trop longue, un binôme qui ne bouge plus.",
    unlock: null, start: "b1", cast: { manon: "Manon, monitrice d’apnée", yanis: "Yanis, ton binôme" },
    nodes: {
      b1: { depth: 0, scene: "Bord du bassin, 19 h. L’eau est à 28 °C. Manon réunit le groupe.", who: "manon", text: "Ce soir, apnée statique par deux : l’un le visage dans l’eau, l’autre à côté, qui ne le quitte pas des yeux.", q: "Avec Yanis, que décidez-vous avant de commencer ?",
        choices: [
          X("Chacun s’entraîne de son côté : la monitrice surveille toute la salle.", "Manon ne peut pas regarder chaque visage en continu. Le vrai filet de sécurité, c’est ton binôme, à côté de toi.", "ap-decouverte"),
          X("On cherche qui tient le plus longtemps, ça motive.", "Un concours de durée pousse à dépasser sa limite : c’est comme ça qu’arrivent les syncopes. On s’arrête avant, toujours.", "ap-decouverte"),
          O("On se répartit : un fait l’apnée, l’autre surveille sans quitter l’autre des yeux.", "Un apnéiste, un surveillant attentif : c’est la règle de base. On ne s’entraîne jamais seul.", "ap-decouverte", "b2") ] },
      b2: { depth: 0, scene: "Avant de s’allonger sur l’eau, Yanis s’agite.", who: "yanis", text: "Moi, je fais dix grandes respirations très rapides juste avant. Ça fait tenir bien plus longtemps !", q: "Que lui réponds-tu ?",
        choices: [
          SL("Fais comme tu veux, chacun sa méthode.", "Respirer vite et fort avant une apnée est dangereux : on tient plus longtemps sans sentir le besoin de respirer, mais l’oxygène, lui, baisse quand même.", "ap-respirer", "b3", "hyper", { say: ["yanis", "Parfait, je me lance."] }),
          O("Non : respirer vite masque le signal d’alerte. On respire lentement et amplement.", "L’hyperventilation retarde l’envie de respirer sans ajouter d’oxygène : elle favorise la syncope. Respiration calme, ample, détendue.", "ap-respirer", "b3"),
          X("Bonne idée, on le fait ensemble : on sera plus performants.", "C’est le piège classique. L’hyperventilation est la porte ouverte à la syncope : on ne la fait jamais.", "ap-respirer") ] },
      b3: { depth: 0, scene: "À l’eau, visage dans l’eau, détendu. Au bout de trente secondes, ton diaphragme se contracte une première fois.", when: { hyper: "b3x" }, q: "Que fais-tu ?",
        choices: [
          X("Je serre les dents et je tiens encore une minute pour battre mon record.", "Les contractions sont un avertissement, pas un défi. On ne cherche pas le record le premier soir, et surtout pas seul face à l’eau.", "ap-respirer"),
          O("Je m’en tiens à ce que j’avais prévu : je sors le visage et je respire calmement.", "On s’arrête sur le plan fixé, avec de la marge. Les contractions viennent bien avant la vraie limite : elles se gèrent en restant détendu.", "ap-respirer", "b4"),
          X("Je me crispe pour résister : ça fera passer les contractions.", "Se crisper consomme de l’oxygène et rend l’apnée plus pénible. On se détend, on respire calmement et on sort.", "ap-respirer") ] },
      b3x: { depth: 0, alt: true, cause: "hyper", scene: "Tu t’allonges sur l’eau. Les fourmis dans tes doigts et la tête qui tourne sont déjà là : Yanis t’a poussé à imiter ses respirations rapides.", q: "Que fais-tu ?",
        choices: [
          X("Je plonge quand même le visage : ça va passer sous l’eau.", "Fourmis et tête qui tourne montrent que l’hyperventilation agit déjà. Commencer une apnée dans cet état est dangereux.", "ap-respirer"),
          O("Je ne fais pas l’apnée : je respire normalement jusqu’à ce que ça passe et j’en parle à Manon.", "On renonce quand on se sent mal avant de démarrer, et on prévient la monitrice. L’hyperventilation, on ne la refait pas.", "ap-respirer", "b4") ] },
      b4: { depth: 0, scene: "À toi de surveiller. Yanis est allongé sur l’eau, le visage immergé. Ton téléphone vibre sur le bord.", q: "Que fais-tu pendant son apnée ?",
        choices: [
          X("Je jette un œil à mon message : il m’a dit qu’il gérait.", "Une syncope arrive sans prévenir et sans bruit. Le surveillant ne quitte pas l’apnéiste des yeux une seconde.", "ap-decouverte"),
          O("Je reste à côté de lui, je le regarde et je suis prêt à lui sortir le visage de l’eau.", "Surveiller, c’est regarder, être près, être prêt à agir. Rien d’autre ne compte pendant que l’autre est en apnée.", "ap-decouverte", "b5"),
          X("Je m’éloigne un peu pour faire mes propres exercices en même temps.", "Chacun son tour : on ne fait pas sa séance en surveillant. Le surveillant est dédié à l’autre.", "ap-decouverte") ] },
      b5: { depth: 0, scene: "Une minute dix. Yanis arrête de bouger. Tu lui touches l’épaule : pas de réponse, son visage reste dans l’eau.", who: "manon", text: "(Manon est à l’autre bout du bassin.)", q: "Que fais-tu, tout de suite ?",
        st: { ev: { k: "limp", who: "yanis" } },
        choices: [
          X("J’attends encore dix secondes : il va peut-être se réveiller de lui-même.", "Chaque seconde compte quand le cerveau manque d’oxygène. On sort le visage tout de suite.", "ap-rifaa-syncope", "b5bad"),
          O("Je lui sors le visage de l’eau, je lui souffle dessus, tapote ses joues, lui parle fort, et j’appelle Manon.", "Visage hors de l’eau d’abord, puis BTT (souffler, tapoter, parler) et appel à l’aide. Souvent, la personne reprend vite connaissance.", "ap-rifaa-syncope", "b6"),
          X("Je cours chercher Manon et je le laisse flotter.", "Le visage dans l’eau, il ne respire pas : on ne le quitte pas. On crie pour appeler, on reste avec lui.", "ap-rifaa-syncope") ] },
      b5bad: { depth: 0, end: true, bad: true, retry: "b5", title: "Trop tard sur l’eau", text: "Dix secondes de plus. Yanis est inconscient, le visage toujours dans l’eau. Manon arrive en courant et le sort, mais l’alerte est déjà grave. Le bassin est évacué.",
        why: "Une syncope en apnée est une urgence immédiate : on sort le visage de l’eau sans attendre, on fait le BTT et on appelle à l’aide.", learn: ["Pas de réponse : visage hors de l’eau tout de suite.", "BTT : souffler, tapoter, parler fort.", "On appelle à l’aide sans quitter la victime."] },
      b6: { depth: 0, scene: "Yanis ouvre les yeux et tousse. Il respire.", who: "yanis", text: "Ouh… j’ai rien senti venir. J’ai fait mes grandes respirations tout à l’heure, aussi.", q: "Que fais-tu maintenant ?",
        choices: [
          O("Je le garde au sec, je préviens Manon et on ne le laisse pas replonger ce soir.", "Même après une reprise rapide, on alerte et on surveille : une complication est possible. On ne rentre pas dans l’eau le jour même.", "ap-rifaa-syncope", "end"),
          X("On refait une apnée, plus courte : il faut reprendre confiance.", "Une personne qui vient d’avoir une syncope ne retourne pas dans l’eau le jour même, même après avoir bien repris.", "ap-rifaa-syncope"),
          X("On ne dit rien à Manon, pour ne pas gâcher la soirée.", "Taire un incident empêche la monitrice de surveiller Yanis et d’éviter qu’il se reproduise. Elle doit tout savoir.", "ap-rifaa-syncope") ] },
      end: { depth: 0, end: true, title: "Une première séance qui t’apprend tout", text: "Manon te félicite : « Tu as surveillé, tu as réagi vite, tu as prévenu. C’est ça, un binôme d’apnée. »",
        learn: ["On ne fait jamais d’apnée seul.", "Pas d’hyperventilation : respiration lente et ample.", "Le surveillant ne quitte pas l’apnéiste des yeux.", "Syncope : visage hors de l’eau, BTT, on appelle.", "Après une syncope, on ne replonge pas le jour même."] }
    }
  });

  /* ---------- A1 : le lagon, un rhume et des oreilles ---------- */
  C.addStory({
    id: "ap-lagon", world: "ap-a1", role: "Apnéiste A1", roleK: "apa1", site: "mer", icon: "lungs", xp: 100, lim: 6,
    title: "Le lagon et l’oreille qui coince", sub: "Un nez pris, une descente de 6 m, un placage de masque et un binôme qui remonte en tremblant.",
    unlock: null, start: "l1", cast: { lea: "Léa, monitrice A1", sami: "Sami, ton binôme" },
    nodes: {
      l1: { depth: 0, scene: "Sur la plage, 9 h. Le lagon est calme, 6 m maximum aujourd’hui.", who: "lea", text: "Avant d’entrer, dites-moi si vous avez le moindre souci de santé : nez bouché, toux, fatigue…", q: "Tu es encore enrhumé depuis trois jours, le nez un peu pris. Que dis-tu ?",
        choices: [
          SL("Rien de grave, je ne préfère pas en parler : je tiens à plonger.", "Un nez pris gêne l’équilibrage des oreilles : c’est un risque réel de barotraumatisme. Léa doit pouvoir décider en connaissance.", "ap-sante", "l2", "rhume", { say: ["lea", "Parfait, alors c’est parti pour tout le monde."] }),
          O("Je lui dis que mon nez est encore pris : elle décidera avec moi.", "Un rhume qui traîne rend l’équilibrage difficile. En parler permet de décider avec la monitrice : descente très douce ou renoncer.", "ap-sante", "l2"),
          X("Je dis que j’ai juste un peu mal dormi : c’est pareil.", "Cacher le nez pris, c’est priver la monitrice de l’information importante. Le sommeil n’est pas le sujet.", "ap-sante") ] },
      l2: { depth: 0, scene: "Tu règles ton masque.", q: "Quel masque te convient pour descendre en apnée ?",
        choices: [
          X("Un grand masque, pour voir large.", "Plus le volume est grand, plus l’air à compenser est important et plus le masque se plaque. On choisit un petit volume.", "ap-materiel"),
          X("Un masque sans prise pour le nez : plus confortable.", "On doit pouvoir se pincer le nez pour équilibrer les oreilles. Un masque qui empêche ça n’est pas adapté.", "ap-materiel"),
          O("Un masque à petit volume, où je peux pincer le nez.", "Petit volume, nez accessible : tu peux équilibrer facilement et compenser le masque avec peu d’air.", "ap-materiel", "l3") ] },
      l3: { depth: 3, scene: "3 m, le long de la ligne. Ton masque se plaque sur ton visage : ça tire autour des yeux.", q: "Que fais-tu ?",
        choices: [
          X("Je serre le masque plus fort contre mon visage.", "Serrer ne résout rien : l’air du masque se comprime. Il faut y rajouter un peu d’air.", "ap-pression"),
          O("Je souffle un peu d’air par le nez dans mon masque.", "En descendant, l’air du masque se comprime : on le compense en y soufflant doucement par le nez.", "ap-pression", "l4"),
          X("Je retire mon masque pour que ça cesse.", "Sans masque, tu ne vois plus rien. On compense plutôt le masque avec un peu d’air du nez.", "ap-pression") ] },
      l4: { depth: 4, scene: "4 m. Ton oreille droite passe, la gauche reste bloquée et commence à faire mal.", when: { rhume: "l4x" }, q: "Que fais-tu ?",
        choices: [
          X("Je pince le nez et je souffle fort jusqu’à ce que ça passe.", "Forcer sur une oreille qui ne passe pas peut léser le tympan. On ne force jamais.", "ap-oreilles", "l4bad"),
          X("Je continue de descendre : plus bas, ça finira bien par passer.", "Plus bas, l’écart de pression augmente : la douleur aussi. On ne descend pas avec une oreille qui ne passe pas.", "ap-oreilles"),
          O("Je remonte d’un mètre et je réessaie doucement, sinon je renonce.", "En remontant un peu, l’écart diminue et la trompe s’ouvre plus facilement. Si ça ne passe pas, on renonce à la descente.", "ap-oreilles", "l5") ] },
      l4x: { depth: 4, alt: true, cause: "rhume", scene: "4 m. Ton nez était pris au départ : aucune des deux oreilles ne passe, et la douleur monte.", q: "Que fais-tu ?",
        choices: [
          X("Je pince le nez et je souffle de toutes mes forces pour passer.", "Sur un nez pris, forcer est dangereux : tympan, oreille interne. Il fallait ne pas descendre.", "ap-oreilles", "l4bad"),
          O("Je remonte tout de suite en douceur et je renonce à plonger aujourd’hui.", "Bien décidé : avec un nez pris, on renonce plutôt que de forcer. Une prochaine fois, on parle du rhume avant.", "ap-oreilles", "l6") ] },
      l4bad: { depth: 0, end: true, bad: true, retry: "l4", title: "Oreille blessée", text: "Une douleur vive, un vertige : tu remontes en tenant l’oreille. Le médecin parlera d’un barotraumatisme. Quelques jours loin de l’eau.",
        why: "Forcer une manœuvre sur une oreille qui ne passe pas crée une surpression brutale. Il fallait remonter un peu, réessayer doucement ou renoncer.", learn: ["On équilibre tôt, souvent et doucement.", "Oreille bloquée : on remonte un peu.", "Jamais de force, jamais avec un nez pris."] },
      l5: { depth: 6, scene: "6 m. Tu touches le bas de la ligne, les oreilles passent. Ton corps te rappelle qu’il a besoin de respirer.", q: "Que fais-tu ?",
        choices: [
          O("Je remonte tout de suite, calmement, en gardant du souffle.", "À 6 m, tu as de la marge. Remonter dès le premier signal, sans forcer, garde une réserve pour la fin de la remontée.", "ap-reflexe", "l6"),
          X("Je reste encore un peu pour admirer le fond : j’ai le temps.", "Le besoin de respirer est un avertissement. On remonte dès qu’il apparaît, c’est là que la marge se joue.", "ap-reflexe"),
          X("Je lâche tout l’air d’un coup pour remonter plus vite.", "Garder l’air dans les poumons aide à remonter et protège. Les plongeurs ne vident pas leurs poumons.", "ap-reflexe") ] },
      l6: { depth: 0, scene: "Surface. Sami te regarde, la main prête.", who: "sami", text: "Alors, ça va ? Tu m’as l’air un peu pâle.", q: "Quel est ton protocole de surface ?",
        choices: [
          X("Je replonge tout de suite pour profiter de mon souffle.", "À la surface, on récupère d’abord : on enchaîne jamais une deuxième plongée sans pause.", "ap-secours-a1"),
          O("Je retire mon masque, je fais le signe OK et je dis « ça va » : je respire calmement.", "C’est le protocole de surface : masque retiré, signe OK, parole claire, respirations calmes. Sami voit que tu es bien.", "ap-secours-a1", "l7"),
          X("Je fais juste un signe de la main et je nage vers la plage.", "Un signe seul ne montre pas que tu vas bien. On fait le signe OK et on parle : c’est ce que le binôme attend.", "ap-secours-a1") ] },
      l7: { depth: 0, scene: "C’est au tour de Sami. À la fin de sa remontée, il émerge avec des gestes saccadés, perd l’équilibre et ne répond pas à ta question.", st: { ev: { k: "limp", who: "sami" } }, q: "Que fais-tu ?",
        choices: [
          X("Je lui crie « ça va ? » et j’attends une réponse.", "Un apnéiste qui perd le contrôle de ses gestes à la sortie est en train de faire une syncope partielle : il faut le soutenir tout de suite.", "ap-hypo"),
          O("Je lui tiens la tête, visage hors de l’eau, je lui parle fort et j’appelle Léa.", "Soutien, visage hors de l’eau, parole et appel : on assure la respiration et on prévient. Sami reprend vite ses esprits.", "ap-secours-a1", "end"),
          X("Je le laisse se débrouiller : il va se reprendre.", "Une perte de contrôle moteur doit déclencher le secours tout de suite. On ne laisse jamais son binôme seul dans cet état.", "ap-secours-a1") ] },
      end: { depth: 0, end: true, title: "Un binôme sur qui compter", text: "Léa vérifie Sami, puis te regarde en souriant : « Tu as dit la vérité sur ton nez, tu as géré tes oreilles, tu as soutenu ton binôme. Voilà un vrai apnéiste A1. »",
        learn: ["Nez pris : on en parle, on peut renoncer.", "On compense le masque, on équilibre tôt et doucement.", "Besoin de respirer : on remonte, sans forcer.", "Protocole de surface : masque retiré, OK, parole.", "Gestes saccadés à la sortie : on soutient et on appelle."] }
    }
  });

  /* ---------- A1 : un mauvais binôme ---------- */
  C.addStory({
    id: "ap-mauvais-binome", world: "ap-a1", role: "Apnéiste A1", roleK: "apa1", site: "mer", icon: "lungs", xp: 100, lim: 6,
    title: "Le mauvais binôme", sub: "Un binôme pressé, un smartphone, un « ça va aller » : ce qui arrive quand on ne se surveille pas.",
    unlock: null, start: "m1", cast: { noa: "Noa, ton binôme du jour", jo: "Jo, moniteur de la sortie" },
    nodes: {
      m1: { depth: 0, scene: "Sur le ponton, 10 h. Beau temps, mer plate. Jo vous donne les consignes.", who: "jo", text: "Binômes pour toute la sortie. 6 m maximum, un seul dans l’eau en apnée, l’autre surveille en surface.", q: "Noa te dit qu’il préfère plonger seul à son rythme. Que fais-tu ?",
        choices: [
          X("Pas de souci, chacun fait sa plongée sans se surveiller.", "Le binôme est le seul filet de sécurité d’une apnée. Chacun de son côté, c’est exposer chacun à une syncope sans témoin.", "ap-binome"),
          O("Je lui rappelle la consigne : on se surveille à tour de rôle, sinon je préviens Jo.", "On ne négocie pas le binôme. Si l’autre refuse, on en parle au moniteur : on ne plonge pas sans surveillance.", "ap-binome", "m2"),
          X("Je plonge de mon côté et je ne dis rien à Jo.", "Plonger seul, c’est prendre un risque que personne ne peut couvrir. Si ton binôme refuse, le moniteur doit être au courant.", "ap-binome") ] },
      m2: { depth: 0, scene: "Ton tour d’être surveillé. Noa est à côté de toi, son téléphone à la main.", who: "noa", text: "Vas-y, je regarde ! Je réponds juste à un message.", q: "Que fais-tu ?",
        choices: [
          O("Je ne plonge pas tant qu’il ne range pas son téléphone et ne me regarde pas.", "La surveillance, c’est le regard continu. Si le binôme est distrait, on attend : mieux vaut perdre une minute.", "ap-binome", "m3"),
          SL("Je plonge : il m’a dit qu’il regardait, ça ira.", "Un « je regarde » en tapant sur son téléphone ne remplace pas une vraie surveillance. Le risque est invisible jusqu’à ce que ça arrive.", "ap-binome", "m3", "tel", { say: ["noa", "Tranquille, je suis là !"] }),
          X("Je lui demande de surveiller de loin, depuis le bateau.", "Un binôme surveille de près, à portée de bras. De loin, il ne peut ni voir ni agir à temps.", "ap-binome") ] },
      m3: { depth: 5, scene: "À 5 m, tu remontes. Tu sens que tu manques de souffle plus vite que prévu : hier soir, tu as peu dormi.", when: { tel: "m3x" }, q: "Que fais-tu ?",
        choices: [
          O("Je remonte tranquillement, sans attendre : la fatigue réduit ma marge.", "Fatigué, on a moins de réserve. On remonte tôt, calmement, et on garde de la marge pour la fin de la remontée.", "ap-hypo", "m4"),
          X("Je tiens quelques secondes de plus pour finir la plongée prévue.", "Quand le souffle manque tôt, la fin de remontée est le moment critique. On cède, on ne s’accroche pas au plan.", "ap-hypo"),
          X("Je remonte vite en battant fort des palmes pour gagner du temps.", "Remonter vite en forçant consomme plus d’oxygène. Une remontée calme et efficace est plus sûre.", "ap-hypo") ] },
      m3x: { depth: 1, alt: true, cause: "tel", scene: "À 1 m de la surface, ton corps se raidit. Tes gestes deviennent saccadés, tu perds l’équilibre. Noa, la tête baissée, n’a rien vu.", st: { ev: { k: "limp", who: "me" } }, q: "Que se passe-t-il ?",
        choices: [
          X("Rien : tu arrives seul à la surface et tu respires un coup.", "Un apnéiste qui « samba » (gestes saccadés) est à un cheveu de la syncope. Sans surveillance, il peut tomber dans l’eau.", "ap-hypo"),
          O("Tu te retiens à la ligne, tu respires, et Noa, qui lève les yeux, te rattrape.", "Tu as eu de la chance : une perte de contrôle moteur sans témoin peut finir en syncope. Le binôme attentif est ton seul filet.", "ap-hypo", "m4") ] },
      m4: { depth: 0, scene: "À la surface, Jo vient vous voir : il a remarqué le téléphone de Noa.", who: "jo", text: "J’ai vu que tu plongeais pendant que Noa regardait ailleurs. Qu’as-tu à me dire ?", q: "Comment réagis-tu ?",
        choices: [
          X("Rien : je ne veux pas avoir d’ennuis ni lui en créer.", "Se taire laisse le risque intact pour la suite de la journée. Un moniteur doit pouvoir corriger tout de suite.", "ap-binome"),
          O("Je reconnais que j’ai plongé alors que Noa n’était pas attentif et je propose de changer de binôme.", "Reconnaître sa part, c’est ce qui permet à Jo de réorganiser les binômes et d’éviter qu’un autre prenne le même risque.", "ap-binome", "m5"),
          X("Je dis que Noa a tout fait faux et que je n’y suis pour rien.", "Se défausser n’aide personne. La surveillance est une responsabilité partagée : tu aurais pu refuser de plonger.", "ap-binome") ] },
      m5: { depth: 0, scene: "Jo te met avec Lola, qui range son téléphone dès l’arrivée.", q: "Qu’est-ce qui fait un bon binôme d’apnée ?",
        choices: [
          X("Quelqu’un qui plonge plus profond que moi.", "La profondeur ne fait pas un bon binôme. L’attention, la disponibilité et le respect des consignes, oui.", "ap-binome"),
          X("Quelqu’un de rapide, qui ne perd pas de temps entre deux plongées.", "La vitesse n’est pas une qualité de binôme. On prend le temps de récupérer et de surveiller correctement.", "ap-binome"),
          O("Quelqu’un d’attentif, à portée de bras, qui connaît la procédure de secours.", "Présent, disponible, formé : voilà ce qu’on attend d’un binôme. C’est ce qui fait la sécurité d’une sortie.", "ap-binome", "end") ] },
      end: { depth: 0, end: true, title: "Une leçon avant l’accident", text: "Jo conclut : « Vous avez eu de la chance, cette fois. Un binôme, ce n’est pas quelqu’un qui est là : c’est quelqu’un qui regarde. »",
        learn: ["On ne plonge pas sans binôme attentif.", "Binôme distrait : on attend, ou on prévient le moniteur.", "Gestes saccadés = signe d’alerte, secours immédiat.", "On dit tout au moniteur, même quand ça s’est bien terminé."] }
    }
  });

  /* ---------- A2 : un lest de trop ---------- */
  C.addStory({
    id: "ap-lest", world: "ap-a2", role: "Apnéiste A2", roleK: "apa2", site: "tombant", icon: "dive", xp: 120, lim: 10,
    title: "Le lest de trop", sub: "Un lestage excessif, de l’eau froide, un tombant à 10 m et un samba en fin de remontée.",
    unlock: null, start: "t1", cast: { eve: "Ève, ta binôme A2", marc: "Marc, moniteur" },
    nodes: {
      t1: { depth: 0, scene: "Sur le bateau, 9 h 30. Le tombant est à 10 minutes. Eau à 16 °C.", who: "marc", text: "Aujourd’hui, vous plongez en binôme à 10 m maximum, une plongée sur deux en surveillance. Réglez vos lestes.", q: "Pour régler ton lestage, tu cherches…",
        choices: [
          SL("À couler facilement : je prends deux kilos de plus pour descendre sans effort.", "Trop lesté, tu consommes beaucoup plus d’oxygène à remonter et tu risques de ne pas pouvoir remonter en fin de plongée.", "ap-flotte", "t2", "lest", { say: ["eve", "Moi je reste comme avant, ça me va."] }),
          O("Une flottabilité neutre autour de 10 m, légèrement positive en surface.", "Le lestage se règle pour être neutre vers 10 m : tu descends sans lutter et tu remontes sans effort quand le souffle diminue.", "ap-flotte", "t2"),
          X("À être lesté au plus lourd pour rester au fond le plus longtemps.", "Plus de lest ne fait pas durer plus longtemps : tu lutteras pour remonter. Le lestage sert à équilibrer, pas à rester au fond.", "ap-flotte") ] },
      t2: { depth: 0, scene: "Tu enfiles ta ceinture.", q: "Comment doit-elle se porter ?",
        choices: [
          X("Fixée sous le gilet de survie, bien coincée.", "Le lest doit pouvoir se larguer d’un seul geste, boucle libre. Rien ne doit la bloquer.", "ap-flotte"),
          O("Par-dessus tout, avec une boucle qui se largue d’un geste.", "La ceinture se porte au-dessus de tout, avec une boucle facile à larguer d’une main : c’est ce qui sauve en cas de problème.", "ap-flotte", "t3"),
          X("Fermée avec un nœud pour qu’elle ne tombe jamais.", "Un nœud difficile à défaire interdit le largage. La boucle à ouverture rapide est obligatoire.", "ap-flotte") ] },
      t3: { depth: 0, scene: "Dans l’eau, les premières minutes sont froides. Ève frissonne.", who: "eve", text: "Brr… Mes doigts commencent à ne plus répondre. Mais ça va aller.", q: "Que fais-tu ?",
        choices: [
          X("Je lui dis que le froid, ça passe en bougeant : elle plonge.", "Le froid réduit la vigilance et la coordination, et augmente la consommation d’oxygène. On ne plonge pas transi.", "ap-froid"),
          O("Je lui propose de sortir se réchauffer et de renoncer à cette plongée si ça ne passe pas.", "Froid, doigts engourdis, claquements de dents : on se réchauffe d’abord. Mieux vaut renoncer qu’enchaîner dans cet état.", "ap-froid", "t4"),
          X("On accélère pour finir avant qu’elle ait trop froid.", "Accélérer, c’est plonger plus fatigué et plus tendu. On ralentit, on se réchauffe, on décide ensuite.", "ap-froid") ] },
      t4: { depth: 10, scene: "10 m. Tu touches le bas de la ligne, au pied du tombant. Ton besoin de respirer monte.", when: { lest: "t4x" }, q: "Que fais-tu ?",
        choices: [
          O("Je démarre la remontée dès le premier signal, sans forcer.", "Le premier signal de respirer, c’est le moment de remonter. Tu gardes ainsi de la marge pour la fin, là où le risque est le plus grand.", "ap-hypo", "t5"),
          X("Je resserre et je tiens encore : la sensation passera.", "Le besoin de respirer est un signal, pas un défi. Continuer, c’est entamer la marge qui te protège en remontée.", "ap-hypo"),
          X("Je remonte à pleine vitesse pour sortir plus tôt.", "Une remontée en force consomme beaucoup d’oxygène. Un rythme régulier est plus économe et plus sûr.", "ap-hypo") ] },
      t4x: { depth: 10, alt: true, cause: "lest", scene: "10 m. Ton lest de trop te cloue au fond : au premier coup de palme pour remonter, tu sens la lourdeur dans les jambes.", q: "Que fais-tu ?",
        choices: [
          X("Je palme à fond pour me dégager et je garde le lest.", "Palmer à fond épuise ton oxygène en quelques secondes. Si tu ne peux pas remonter avec un effort raisonnable, tu es trop lourd.", "ap-flotte", "t4bad"),
          O("Je largue immédiatement ma ceinture et je remonte avec le lest à la main.", "En cas de difficulté, on largue le lest : c’est exactement pour ça que la boucle est libre. Il fallait le régler plus léger dès le départ.", "ap-flotte", "t5") ] },
      t4bad: { depth: 0, end: true, bad: true, retry: "t4", title: "Pris par le lest", text: "Tu t’épuises à palmer, ton souffle disparaît, tu remontes trop lentement. À 3 m, tout se brouille. Ève te voit mollir et te ramène à la surface en urgence.",
        why: "Un lestage excessif vide l’oxygène à la remontée. Il fallait larguer le lest dès la première difficulté, et surtout le régler plus léger au départ.", learn: ["Lestage neutre vers 10 m, jamais en excès.", "Boucle libre : on largue au premier problème.", "Lest trop lourd = remontée coûteuse en oxygène."] },
      t5: { depth: 3, scene: "À 3 m de la surface, ton cerveau s’embrouille : tes mouvements deviennent saccadés, tu ne sens plus bien tes bras.", st: { ev: { k: "limp", who: "me" } }, q: "Que fais-tu ?",
        choices: [
          X("Je continue à monter en force : plus que 3 m.", "Les gestes saccadés annoncent la syncope. En forçant, on risque de perdre connaissance avant la surface. Il faut compter sur la binôme.", "ap-hypo"),
          O("Je continue de monter doucement, je regarde vers Ève et je lui fais signe de venir.", "À la moindre perte de contrôle, on signale. Ève, attentive, vient près de toi : elle te soutient à la sortie.", "ap-hypo", "t6"),
          X("Je me laisse couler quelques secondes pour retrouver mes esprits.", "Redescendre alors que ton cerveau manque d’oxygène est dangereux : c’est la fin de remontée, on ne perd pas de marge.", "ap-hypo") ] },
      t6: { depth: 0, scene: "À la surface, Ève t’a rejointe. Tu respires fort, la vue floue.", who: "eve", text: "Ça va ? Regarde-moi. Fais le signe OK et dis quelque chose.", q: "Que fais-tu ?",
        choices: [
          O("Je retire mon masque, je fais le signe OK et je dis « ça va », avec des respirations calmes.", "Protocole de surface : masque retiré, signe OK, parole. Ève voit que tu es revenue complètement.", "ap-secours-a1", "t7"),
          X("Je fais juste signe que tout va bien et je plonge pour la plongée suivante.", "Enchaîner après un samba est dangereux. On sort de l’eau, on récupère, on en parle au moniteur.", "ap-secours-a1"),
          X("Je ne dis rien : je ne veux pas inquiéter Ève.", "Se taire prive ta binôme de l’information. On doit dire ce qu’on a ressenti pour qu’elle te surveille mieux.", "ap-secours-a1") ] },
      t7: { depth: 0, scene: "Sur le bateau, Marc t’écoute.", who: "marc", text: "Alors, cette plongée ?", q: "Que lui racontes-tu ?",
        choices: [
          X("Que tout s’est bien passé, c’était juste un petit coup de froid.", "Minimiser, c’est le meilleur moyen de refaire la même erreur. Marc doit connaître le samba et le lestage.", "ap-hypo"),
          O("Tout : le froid d’Ève, mon lest de trop, le samba à 3 m, et ce que j’ai fait.", "Un compte rendu complet permet d’ajuster ton lestage, de revoir tes marges et d’éviter qu’un autre prenne le même risque.", "ap-hypo", "end"),
          X("Seulement que mon lest était un peu lourd.", "Le lest, c’est une partie. Le samba, le froid et la remontée doivent aussi être dits : c’est l’ensemble qui compte.", "ap-hypo") ] },
      end: { depth: 0, end: true, title: "Un samba qui ne finit pas mal", text: "Marc te regarde : « Un samba qui sort bien, c’est une binôme qui a vu et un apnéiste qui a dit. Tu le sais maintenant : on règle le lest, on écoute le froid, on remonte dès le premier signal. »",
        learn: ["Lestage neutre vers 10 m : jamais plus lourd.", "Boucle libre, on largue au premier problème.", "Froid = marge réduite : on se réchauffe, on renonce.", "Premier signal de respirer : on remonte.", "Samba : on signale, on récupère, on dit tout au moniteur."] }
    }
  });

  /* ---------- RIFAA : une syncope au bord du bassin ---------- */
  C.addStory({
    id: "ap-syncope-bord", world: "ap-rifaa", role: "Secouriste d’apnée (RIFAA)", roleK: "aprifaa", site: "mer", icon: "buoy", xp: 130,
    title: "Syncope au pied de la ligne", sub: "Un apnéiste remonte inerte : sortir, dégager, BTT, ventiler, alerter. Chaque geste compte.",
    unlock: null, start: "r1", stage: { z: "surf" }, cast: { leo: "Léo, apnéiste qui plonge", ines: "Inès, ta coéquipière secouriste" },
    nodes: {
      r1: { depth: 0, scene: "Zone de ligne, 11 h. Un bateau-support, une bouée, mer calme. Tu surveilles Léo depuis la bouée.", who: "ines", text: "Léo remonte de 15 m. Il arrive en surface… et il s’affaisse, le visage dans l’eau.", q: "Quelle est ta première action ?",
        st: { ev: { k: "limp", who: "leo" } },
        choices: [
          X("Je cours chercher le matériel de secours sur le bateau.", "Léo respire mal ou plus du tout : chaque seconde compte. Le geste d’abord, le matériel ensuite.", "ap-rifaa-syncope", "r1bad"),
          O("Je lui sors tout de suite le visage de l’eau et je maintiens sa tête.", "Voies aériennes d’abord : le visage hors de l’eau. Sans cela, rien d’autre ne sert.", "ap-rifaa-syncope", "r2"),
          X("Je plonge pour récupérer sa ceinture de lest.", "Le lest peut attendre. Si Léo ne respire pas, c’est l’air, pas le lest, qui sauve.", "ap-rifaa-syncope") ] },
      r1bad: { depth: 0, end: true, bad: true, retry: "r1", title: "Trop long", text: "Tu reviens avec la trousse : Léo est toujours le visage dans l’eau, inerte. Une minute entière a passé. L’alerte est déjà grave.",
        why: "On sort d’abord le visage de l’eau : sans voies aériennes, aucune chance de reprise.", learn: ["Premier geste : visage hors de l’eau.", "Matériel et alerte viennent après.", "Chaque seconde compte, sans se mettre en danger."] },
      r2: { depth: 0, scene: "Tu as le visage de Léo hors de l’eau. Son masque est encore posé sur ses yeux et sur son nez.", q: "Que fais-tu ?",
        choices: [
          X("Je laisse le masque : il le protège de l’eau.", "Le masque gêne la vérification de la respiration et la ventilation. On dégage le visage.", "ap-rifaa-syncope"),
          O("Je retire le masque et je dégage la bouche et le nez.", "On dégage le visage : bouche et nez libres pour vérifier la respiration et ventiler si besoin.", "ap-rifaa-syncope", "r3"),
          X("Je lui ôte aussi sa combinaison pour qu’il respire mieux.", "Ça fait perdre un temps précieux et n’aide pas la respiration. Le masque suffit.", "ap-rifaa-syncope") ] },
      r3: { depth: 0, scene: "Léo ne réagit pas, mais tu le tiens bien.", q: "Que fais-tu pour essayer de le réveiller ?",
        choices: [
          X("Je le secoue vivement par les épaules.", "Secouer ne sert pas à grand-chose et peut gêner. Le geste adapté est le BTT.", "ap-rifaa-syncope"),
          X("Je lui mets de l’eau douce sur le visage.", "Ça ne règle pas le manque d’oxygène. On souffle sur son visage et on parle fort.", "ap-rifaa-syncope"),
          O("BTT : je souffle sur son visage, je tapote ses joues et je lui parle fort.", "Blow, Tap, Talk : souffler, tapoter, parler. C’est le réflexe de réveil d’un apnéiste en syncope.", "ap-rifaa-syncope", "r4") ] },
      r4: { depth: 0, scene: "Après quelques secondes, Léo ouvre les yeux, tousse et respire.", who: "leo", text: "Quoi ? J’ai… j’ai dû m’évanouir.", q: "Que fais-tu maintenant ?",
        choices: [
          X("Je lui dis de se remettre à l’eau : le plus dur est passé.", "Après une syncope, même avec reprise rapide, on ne remet pas l’apnéiste à l’eau. On alerte et on surveille.", "ap-rifaa-bilan"),
          O("Je le garde dans mes bras, je fais alerter par Inès et on prépare l’oxygène.", "On alerte et on met l’oxygène dès que possible, même s’il se sent bien : le manque d’oxygène a duré.", "ap-rifaa-bilan", "r5"),
          X("Je le laisse flotter seul en surface le temps de rejoindre le bateau.", "On ne laisse pas Léo seul : il peut reperdre connaissance. Tu restes avec lui jusqu’au bateau.", "ap-rifaa-bilan") ] },
      r5: { depth: 0, scene: "Inès, au bateau, tient la VHF.", who: "ines", text: "Je donne l’alerte : qu’est-ce que je dis ?", q: "Que contient le message d’alerte ?",
        choices: [
          X("« Aidez-nous ! » et c’est tout.", "Un message trop court n’aide pas les secours. Qui, où, quoi, état, gestes déjà faits.", "ap-rifaa-bilan"),
          X("La couleur du bateau et le nom du moniteur.", "Ces détails ne sont pas essentiels. Position, nature de l’accident, état de la victime : voilà l’essentiel.", "ap-rifaa-bilan"),
          O("Qui appelle, où nous sommes, ce qui s’est passé, l’état de Léo, les gestes faits.", "Qui, où, quoi, état, gestes faits : c’est un message complet. En mer, VHF canal 16 ou 196.", "ap-rifaa-bilan", "r6") ] },
      r6: { depth: 0, st: { z: "deck" }, scene: "À bord, Léo est sous oxygène, couvert. Il respire normalement.", who: "leo", text: "Je suis bien, je pourrais replonger.", q: "Que lui réponds-tu ?",
        choices: [
          O("Non : on te garde au chaud, sous oxygène, en observation et on suit les consignes des secours.", "Après une syncope en apnée, des complications peuvent apparaître plus tard. On ne reprend pas l’eau le même jour sans avis médical.", "ap-rifaa-bilan", "end"),
          X("D’accord, mais seulement pour une petite plongée à 5 m.", "Même courte, une nouvelle apnée est exclue. Une syncope exige repos et avis médical.", "ap-rifaa-bilan"),
          X("Oui, mais je te surveille de près cette fois.", "Surveiller ne suffit pas : une syncope récente rend toute nouvelle apnée dangereuse. On le garde au sec.", "ap-rifaa-bilan") ] },
      end: { depth: 0, end: true, title: "Une syncope bien gérée", text: "Les secours prennent le relais. Inès te regarde : « Visage hors de l’eau, BTT, alerte, oxygène. Tu n’as pas hésité. »",
        learn: ["Premier geste : visage hors de l’eau.", "Masque retiré, voies aériennes dégagées.", "BTT : souffler, tapoter, parler.", "Alerte complète : qui, où, quoi, état, gestes.", "On ne remet jamais à l’eau après une syncope."] }
    }
  });

  /* ---------- A3 : 20 m, le courant et la séance trop chargée ---------- */
  C.addStory({
    id: "ap-vingt-metres", world: "ap-a3", role: "Apnéiste A3", roleK: "apa3", site: "derive", icon: "compass", xp: 140, lim: 20,
    title: "Vingt mètres dans le courant", sub: "Une ligne qui dérive, des plongées enchaînées trop vite et une oreille qui ne passe plus.",
    unlock: null, start: "v1", cast: { sacha: "Sacha, ton binôme de sécurité", alma: "Alma, monitrice" },
    nodes: {
      v1: { depth: 0, scene: "Sur le bateau, 8 h 30. La ligne est tendue au mouillage, un petit courant de surface.", who: "alma", text: "Séance en poids constant, 20 m maximum. Plongée de sécurité obligatoire à chaque passage.", q: "Que contient ton plan de séance ?",
        choices: [
          X("Une plongée après l’autre, le plus de passages possible dans la matinée.", "Enchaîner trop vite sans temps de récupération fatigue le corps. On prévoit un intervalle de surface long.", "ap-entrainement"),
          O("Une progression, des intervalles de surface longs et un plan de renoncement.", "Progressivité, récupération, plan de renoncement : c’est la base d’une séance sûre.", "ap-entrainement", "v2"),
          X("Directement 20 m dès le premier passage, pour gagner du temps.", "On monte progressivement en profondeur. Aller au maximum dès le départ expose à des accidents.", "ap-entrainement") ] },
      v2: { depth: 0, scene: "Alma te regarde installer la ligne.", who: "alma", text: "La bouée dérive un peu. Qu’en penses-tu ?", q: "Que fais-tu ?",
        choices: [
          X("Rien : le courant est faible, la ligne tiendra.", "Un courant, même faible, peut faire dériver la ligne et fausser le repère. Il faut la rendre stable ou changer de site.", "ap-ligne"),
          O("Je la renforce avec un lest et je prévois un cap de retour au bateau.", "On stabilise la ligne et on prévoit la remontée dans le courant : sécurité et repère de retour.", "ap-ligne", "v3"),
          X("On plonge sans ligne, on se repérera à vue.", "La ligne est le repère et l’appui. Sans elle, on peut perdre le repère et rendre la sécurité inefficace.", "ap-ligne") ] },
      v3: { depth: 0, scene: "Deux plongées déjà enchaînées en vingt minutes. Sacha attend.", who: "sacha", text: "Allez, on enchaîne la troisième : on a le temps avant le déjeuner !", q: "Que décides-tu ?",
        choices: [
          SL("D’accord, on en refait une pour profiter de la matinée.", "Des intervalles trop courts accumulent la fatigue et le CO₂. Le risque de samba ou de syncope augmente à chaque plongée.", "ap-entrainement", "v4", "pressé", { say: ["sacha", "Génial, on y va tout de suite."] }),
          O("Non : on respecte l’intervalle de surface, au moins le double du temps de plongée, et on reprend ensuite.", "Récupérer entre deux plongées est vital : le corps évacue le CO₂ et reconstitue ses réserves. On ne gagne pas de temps sur ça.", "ap-entrainement", "v4"),
          X("On rejoint directement 20 m, puisqu’on est échauffés.", "Échauffés ne veut pas dire récupérés. Les intervalles protègent ; on ne les écourte pas.", "ap-entrainement") ] },
      v4: { depth: 12, scene: "12 m. Tu équilibres tes oreilles en descendant. La gauche reste bloquée.", when: { pressé: "v4x" }, q: "Que fais-tu ?",
        choices: [
          X("Je continue : à 20 m, la pression finira par la débloquer.", "Plus profond, l’écart de pression augmente. On ne continue pas avec une oreille qui ne passe pas.", "ap-barotraumas"),
          O("Je m’arrête, je remonte de quelques mètres, je recommence doucement et sinon je renonce.", "On équilibre tôt et en douceur. Si une oreille ne passe pas, on remonte un peu, on retente, et on renonce si besoin.", "ap-frenzel", "v5"),
          X("Je force avec un Valsalva puissant pour passer d’un coup.", "Forcer sur une oreille bloquée risque de léser le tympan ou l’oreille interne. On ne force jamais.", "ap-barotraumas", "v4bad") ] },
      v4x: { depth: 12, alt: true, cause: "pressé", scene: "12 m. Après trois plongées d’affilée, tes oreilles sont déjà irritées : ni l’une ni l’autre ne passe plus.", q: "Que fais-tu ?",
        choices: [
          X("Je descends quand même : c’est la dernière plongée de la matinée.", "Oreilles irritées : le moindre écart de pression les blesse. On remonte et on renonce.", "ap-barotraumas", "v4bad"),
          O("Je remonte tout de suite et j’arrête la séance : mes oreilles sont fatiguées.", "Quand les oreilles sont irritées, on arrête : c’est justement l’effet des plongées enchaînées. Plus de pression, plus de risque.", "ap-barotraumas", "v5") ] },
      v4bad: { depth: 0, end: true, bad: true, retry: "v4", title: "Tympan percé", text: "Un claquement, une douleur aiguë, puis un vertige qui t’oblige à t’accrocher à la ligne. Sacha te ramène : consultation ORL, plusieurs semaines sans plonger.",
        why: "Forcer ou descendre avec une oreille bloquée peut déchirer le tympan. Il fallait remonter, réessayer en douceur, ou arrêter.", learn: ["Oreille bloquée : on remonte, on réessaie, on renonce.", "Jamais de manœuvre forcée.", "Des plongées enchaînées irritent les oreilles."] },
      v5: { depth: 15, scene: "Tu as équilibré, tu passes 15 m. Le courant plaque la ligne contre le fond ; ton binôme Sacha est en haut, prêt à descendre à ta rencontre.", q: "Que fais-tu à la fin de la descente ?",
        choices: [
          O("Je fais demi-tour à ma profondeur prévue, même si je me sens bien.", "On s’arrête à la profondeur fixée, avec de la marge. Se sentir bien au fond peut tromper : le risque est à la remontée.", "ap-profondeur", "v6"),
          X("Je descends 3 m de plus : je me sens facile.", "Se sentir bien au fond est trompeur. On respecte la profondeur prévue, sans la dépasser.", "ap-profondeur"),
          X("Je m’attarde au fond pour profiter de la vue.", "Le fond n’est pas un endroit où traîner : l’oxygène baisse. On remonte à l’heure prévue.", "ap-profondeur") ] },
      v6: { depth: 5, scene: "À 5 m, Sacha te rejoint, comme convenu, pour accompagner la fin de ta remontée.", who: "sacha", text: "Je suis là. Remonte tranquillement.", q: "Que fais-tu ?",
        choices: [
          X("Je m’accroche à lui : il m’aidera à remonter plus vite.", "Le binôme de sécurité surveille, il ne tracte pas un apnéiste conscient. On remonte par soi-même, calmement.", "ap-entrainement"),
          O("Je continue de remonter seul, calmement, en gardant le contact visuel avec lui.", "Fin de remontée : le moment critique. Binôme à portée de vue, remontée calme.", "ap-entrainement", "v7"),
          X("Je lui fais signe de s’éloigner : je gère.", "La fin de la remontée est le moment le plus risqué : le binôme de sécurité reste proche.", "ap-entrainement") ] },
      v7: { depth: 0, scene: "En surface, le courant te pousse un peu loin de la ligne.", q: "Que fais-tu ?",
        choices: [
          O("Je fais le protocole de surface, puis je me laisse remorquer vers la ligne avec Sacha.", "Protocole d’abord (masque, OK, parole), puis on rejoint le repère avec le binôme, sans se fatiguer.", "ap-secours-a1", "end"),
          X("Je nage seul à fond pour regagner la ligne.", "Nager à fond après l’apnée use le peu qu’il reste d’oxygène. On se laisse accompagner.", "ap-secours-a1"),
          X("Je replonge aussitôt pour me mettre à l’abri du courant.", "On ne replonge pas sans récupération. Le courant se gère en surface, avec le binôme.", "ap-secours-a1") ] },
      end: { depth: 0, end: true, title: "Une séance menée comme il faut", text: "Alma sourit : « Une séance, ce n’est pas le nombre de plongées. C’est la qualité de chacune, et la tienne était propre. »",
        learn: ["Progressivité et intervalles de surface longs.", "Ligne stabilisée, repère de retour.", "Oreille bloquée : on remonte, on renonce.", "On respecte la profondeur prévue.", "Binôme de sécurité proche pour la fin de remontée."] }
    }
  });

  /* ---------- A4 : le grand large ---------- */
  C.addStory({
    id: "ap-grand-large", world: "ap-a4", role: "Apnéiste A4", roleK: "apa4", site: "tombant", icon: "trophy", xp: 160, lim: 40,
    title: "Le grand large", sub: "Une profondeur de 40 m, un briefing qui se dégrade, un plan B à tenir et un lacet de ligne qui part.",
    unlock: null, start: "g1", cast: { iris: "Iris, directrice de séance", paul: "Paul, plongeur de sécurité" },
    nodes: {
      g1: { depth: 0, scene: "Sur le bateau, 8 h. Vent qui se lève, houle, ligne installée jusqu’à 45 m.", who: "iris", text: "Prévision : le vent monte en fin de matinée. Tu veux faire 40 m aujourd’hui ?", q: "Que décides-tu ?",
        choices: [
          X("On plonge, je suis prêt : le vent attendra.", "La météo fait partie du plan. Une mer qui se creuse complique la sécurité en surface : on décide en amont.", "ap-planif"),
          O("On avance la séance et on fixe un horaire limite : plus de plongée au-delà, quoi qu’il arrive.", "Plan et plan B : on tire parti de la fenêtre météo et on se donne une heure butoir non négociable.", "ap-planif", "g2"),
          X("On annule tout : le moindre vent rend la séance impossible.", "Annuler sans analyser n’est pas non plus une planification. On adapte : fenêtre, horaires, sécurité.", "ap-planif") ] },
      g2: { depth: 0, scene: "Le briefing de sécurité avec Paul, plongeur de sécurité.", who: "paul", text: "On prévoit mon plongeon à 20 m, pour t’accompagner à la remontée. Mais si le courant tire, je ne suis plus à l’aise.", q: "Que fais-tu ?",
        choices: [
          X("Je dis qu’il se débrouillera : j’ai l’habitude du courant.", "Un plongeur de sécurité mal à l’aise est un maillon faible. Le plan se règle sur lui aussi.", "ap-secu-profonde"),
          O("On revoit le plan : profondeur de rendez-vous plus faible, deuxième plongeur de sécurité, ou on renonce.", "Le plan s’adapte aux limites de la sécurité, pas l’inverse. Deux plongeurs ou profondeur réduite : on décide ensemble.", "ap-secu-profonde", "g3"),
          X("Je lui demande de ne pas descendre, je gère seul la remontée.", "Sans sécurité à bonne profondeur, une syncope à 20 m n’a aucun filet. On ne plonge pas sans.", "ap-secu-profonde") ] },
      g3: { depth: 0, scene: "Avant de plonger, tu prépares ta respiration, assis sur le bord.", q: "Comment te prépares-tu ?",
        choices: [
          SL("Je fais plusieurs grandes respirations vives pour m’oxygéner à fond.", "L’hyperventilation baisse le signal de respirer sans ajouter d’oxygène : elle augmente le risque de syncope, surtout à cette profondeur.", "ap-mental", "g4", "hyper"),
          O("Respiration calme et lente, détente totale, puis une dernière inspiration ample.", "Calme, lent, détendu : c’est la préparation qui économise l’oxygène. Aucune hyperventilation.", "ap-mental", "g4"),
          X("Je retiens ma respiration 2 minutes pour tester ma forme.", "Se tester sur une apnée avant de plonger, c’est dépenser de l’oxygène. On se prépare, on ne se teste pas.", "ap-mental") ] },
      g4: { depth: 25, scene: "25 m. Tu tires sur la ligne, tu ressens la compression. Un goût métallique dans la bouche.", when: { hyper: "g4x" }, q: "Que fais-tu ?",
        choices: [
          X("Je continue : ce goût passe en général.", "Un symptôme inhabituel à 25 m est un signe pour s’arrêter. On ne l’ignore pas à cette profondeur.", "ap-physio3"),
          O("Je m’arrête, je remonte calmement : un signal inhabituel est une raison de renoncer.", "Un signe anormal à cette profondeur : on stoppe, on remonte, on analyse ensuite. On ne cherche pas à finir à tout prix.", "ap-physio3", "g5"),
          X("Je descends vite pour finir plus tôt.", "Accélérer ne règle rien et aggrave le risque. On remonte en maîtrisant.", "ap-physio3") ] },
      g4x: { depth: 25, alt: true, cause: "hyper", scene: "25 m. Ton besoin de respirer n’est jamais venu, alors que tu es déjà bien longtemps sous l’eau : l’hyperventilation l’a masqué. Tes mains picotent.", q: "Que fais-tu ?",
        choices: [
          X("Je continue : si je ne ressens rien, c’est que ça va.", "L’absence de signal est justement le piège de l’hyperventilation. Il faut remonter immédiatement.", "ap-physio3", "g4bad"),
          O("Je remonte immédiatement, calmement, sans attendre ni forcer.", "Tu as raison : l’alerte absente est un danger. Remonter tout de suite sans forcer est la seule bonne réponse.", "ap-physio3", "g5") ] },
      g4bad: { depth: 0, end: true, bad: true, retry: "g4", title: "Syncope à la remontée", text: "Tes gestes deviennent saccadés à 15 m, puis plus rien. Paul te rattrape et te ramène en surface, visage hors de l’eau. Tu reprends connaissance après le BTT, mais la séance s’arrête là.",
        why: "L’hyperventilation masque le besoin de respirer et mène à la syncope, surtout en profondeur. Il fallait ne pas la faire, et remonter à l’instant où quelque chose cloche.", learn: ["Aucune hyperventilation avant une apnée profonde.", "Pas de signal de respirer = méfiance.", "Plongeur de sécurité à 20 m = filet vital."] },
      g5: { depth: 20, scene: "Tu croises Paul à 20 m, comme convenu. Il te fait le signe « ça va ? ».", who: "paul", text: "(Il lève le pouce et l’index en cercle.)", q: "Que réponds-tu ?",
        choices: [
          X("Je ne fais aucun signe : je veux économiser mon oxygène.", "Le binôme de sécurité attend ta réponse. Économiser l’oxygène ne justifie pas de ne pas répondre.", "ap-secu-profonde"),
          O("Je fais le signe OK en continuant de remonter calmement.", "Un signe OK clair, sans arrêter la remontée : Paul sait que tu es lucide et il peut te suivre.", "ap-secu-profonde", "g6"),
          X("Je lui fais signe de s’en aller : je n’ai pas besoin d’aide.", "À cette profondeur, la sécurité est indispensable. Tu le sais : on ne renvoie jamais son binôme.", "ap-secu-profonde") ] },
      g6: { depth: 0, scene: "Surface. Le vent se lève : la bouée commence à claquer.", who: "iris", text: "Il est 10 h 20. On avait fixé 10 h 30 comme heure butoir.", q: "Que décides-tu ?",
        choices: [
          X("Je refais une dernière plongée, il reste dix minutes.", "L’heure butoir est une limite de sécurité. Avec la houle qui monte, on s’arrête : c’est le plan B.", "ap-planif"),
          O("On range la ligne et on rentre : c’est le plan prévu.", "Un plan B n’est utile que s’il est respecté. On arrête, on range, on rentre.", "ap-planif", "end"),
          X("Je demande à Iris de repousser l’heure butoir d’une heure.", "On ne rouvre pas la négociation quand la météo se dégrade. L’heure butoir est décidée à froid.", "ap-planif") ] },
      end: { depth: 0, end: true, title: "Le grand bleu, avec de la marge", text: "Iris range la ligne : « 40 m, ce n’est pas la profondeur. C’est tout ce que tu as décidé avant d’y aller. »",
        learn: ["Météo, ligne, sécurité, heure butoir : tout se décide avant.", "Plongeur de sécurité à l’aise : sinon, on adapte.", "Aucune hyperventilation, jamais.", "Signal inhabituel : on remonte.", "Plan B respecté sans négocier."] }
    }
  });
  C.apnee.padStories(["ap-bassin", "ap-lagon", "ap-mauvais-binome", "ap-lest", "ap-syncope-bord", "ap-vingt-metres", "ap-grand-large"]);
})();
