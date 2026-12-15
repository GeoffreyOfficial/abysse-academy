/* =====================================================================
   Abysse Academy 2.17 · les quêtes des boss, version épique
   Chaque quête mène au gardien du niveau : plus de scènes, des
   dialogues, un secours en direct ou un calcul, une erreur qui revient
   plus tard, et le gardien qui se rapproche scène après scène jusqu'au
   face-à-face. Chaque scène porte sa mise en scène (champ « st », voir
   js/views/mise-en-scene.js) : lieu, personnages, situation, résolution.
   Personnages et lieux inventés. Règles : Code du sport et cursus FFESSM.
   Les identifiants de départ (q1) et de fin (end) sont gardés.
   ===================================================================== */
(function () {
  "use strict";
  const C = AA.content;
  /* Textes de la mise en scène (js/views/mise-en-scene.js) */
  AA.i18n.add("fr", {
    "dir.me": "Toi", "dir.boat": "hors champ", "dir.skip": "Réplique suivante",
    "dir.ev.air": "Panne d’air", "dir.ev.flow": "Débit continu", "dir.ev.panic": "Panique", "dir.ev.breath": "Essoufflement", "dir.ev.narco": "Narcose",
    "dir.ev.limp": "Malaise", "dir.ev.unwell": "Symptômes", "dir.ev.cold": "Froid", "dir.ev.ear": "Oreilles", "dir.ev.mask": "Masque, embout", "dir.ev.rise": "Remontée incontrôlée",
    "dir.ev.sink": "Ça coule !", "dir.ev.lost": "Palanquée séparée", "dir.ev.comp": "Alarme de l’ordinateur", "dir.ev.gauge": "Manomètre", "dir.ev.dark": "Panne de lampe", "dir.ev.murk": "Plus de visibilité",
    "dir.ev.current": "Courant", "dir.ev.animal": "Rencontre", "dir.ev.calc": "Calcul", "dir.ev.brief": "Briefing", "dir.ev.storm": "Orage", "dir.ev.boat": "Moteur au-dessus", "dir.ev.net": "Pris dans un fil",
    "dir.ok.share": "Partage d’air", "dir.ok.hold": "Tu le tiens", "dir.ok.ascend": "Remontée contrôlée", "dir.ok.descend": "Descente contrôlée", "dir.ok.calm": "Tout va bien", "dir.ok.sign": "Message passé",
    "dir.ok.o2": "Oxygène", "dir.ok.pls": "Position latérale", "dir.ok.phone": "Alerte donnée", "dir.ok.para": "Parachute lancé", "dir.ok.purge": "Gilet purgé", "dir.ok.ear": "Oreilles équilibrées",
    "dir.ok.regroup": "Palanquée regroupée", "dir.ok.shelter": "À l’abri du courant", "dir.ok.light": "Lampe de secours", "dir.ok.done": "Bonne décision", "dir.ok.palier": "Palier tenu", "dir.ok.watch": "À distance",
    "dir.bad": "Mauvais réflexe", "dir.conseq": "Ça tourne mal…", "dir.slip": "Ça passe… pour l’instant", "dir.to": "Trop tard !",
    "dir.e.air": "Plus d’air !", "dir.e.flow": "Ça fuse !", "dir.e.panic": "Panique", "dir.e.breath": "Essoufflement", "dir.e.narco": "Narcose ?", "dir.e.limp": "Inconscient", "dir.e.unwell": "Ça ne va pas",
    "dir.e.cold": "Froid", "dir.e.ear": "Oreille", "dir.e.mask": "Masque", "dir.e.rise": "Remontée rapide !", "dir.e.sink": "Il coule", "dir.e.lost": "Introuvable", "dir.e.comp": "Bip bip", "dir.e.dark": "Noir",
    "dir.e.ok": "OK", "dir.e.up": "On remonte", "dir.e.down": "On descend", "dir.e.q": "Ça va ?", "dir.e.stop": "Stop", "dir.e.calc": "Calcul", "dir.e.res": "Réserve"
  });
  const O = (t, e, m, go, x) => Object.assign({ t, ok: 1, e, m, go }, x || {});
  const X = (t, e, m, go, x) => Object.assign(go ? { t, ok: 0, e, m, go } : { t, ok: 0, e, m }, x || {});
  const SL = (t, e, m, go, flag, x) => Object.assign({ t, ok: 0, e, m, go, slip: 1, flag }, x || {});
  const K = (a, unit, e, m, go, hint, tol) => ({ a, unit, e, m, go, hint, tol });
  const Q = (id, o) => {
    const s = C.storyById[id]; if (!s) return;
    ["_path", "_ph", "_max", "_dir"].forEach(k => delete s[k]);
    Object.assign(s, o);
  };

  /* ---------- Découverte : le défi du poulpe ---------- */
  Q("boss-decouverte", {
    title: "Le défi du poulpe", sub: "Ta deuxième plongée. Au fond de la crique, un poulpe malicieux t’attend… et il ne laisse passer que ceux qui ont retenu les bases.",
    site: "mer", roleK: "bapt", role: "Plongée découverte", lim: 6, xp: 70,
    cast: { karim: "Karim, moniteur", zoe: "Zoé, ta copine qui plonge aussi" },
    bossIntro: "Au fond de la crique, entre deux pierres, le poulpe t’a suivi du regard toute la plongée. Il vire au rouge : il veut voir si tu as retenu les bases.",
    epilogue: "Le poulpe file se cacher dans sa jarre en lâchant un petit nuage d’encre. Karim rit : « Il t’a adopté. Le Niveau 1 t’attend. »",
    nodes: {
      q1: { depth: 0, scene: "La crique, 10 h. Le soleil tape sur la plage.", st: { z: "beach" },
        talk: [["karim", "Aujourd’hui, on va jusqu’à la jarre du poulpe, 6 mètres."], ["zoe", "Le poulpe ? Il paraît qu’il défie tous les plongeurs !"], ["karim", "Alors montrez-moi d’abord comment vous me dites que tout va bien."]],
        q: "Quel signe fais-tu à Karim ?",
        choices: [
          X("Le pouce levé, bien visible devant le masque.", "Sous l’eau, le pouce levé veut dire « on remonte ». Pour « ça va », c’est le rond pouce-index.", "n1-signes"),
          O("Le rond avec le pouce et l’index, les autres doigts tendus.", "Le rond pouce-index, c’est « ça va ». On le révise au briefing pour être sûrs de se comprendre.", "n1-signes", "q2", { say: ["karim", "Parfait. Et si ça ne va pas, la main à plat qui bascule."] }),
          X("La main à plat qui oscille doucement de gauche à droite.", "La main qui oscille veut dire « ça ne va pas ». Pour « ça va », c’est le rond.", "n1-signes") ] },
      q2: { depth: 0, scene: "Dans l’eau jusqu’à la taille. Karim t’aide à mettre ton gilet.", st: { z: "surf", ev: { k: "breath", who: "me" } },
        text: "Tu mets la tête sous l’eau pour la première fois aujourd’hui. Ta respiration résonne, fort, et ton cœur s’emballe un peu.", q: "Que fais-tu ?",
        choices: [
          X("Je respire vite pour avoir assez d’air dans les poumons.", "Respirer vite et court, c’est le début de l’essoufflement. On souffle longuement, puis on inspire calmement.", "d-bapteme"),
          X("Je retiens ma respiration le temps de m’habituer au bruit.", "Sous l’eau, on ne bloque jamais sa respiration. On respire calmement, en insistant sur l’expiration.", "d-bapteme"),
          O("Je souffle longuement dans le détendeur, puis j’inspire calmement.", "Une longue expiration calme le rythme. Le bruit des bulles, c’est normal : c’est ta respiration.", "d-bapteme", "q3") ] },
      q3: { depth: 2, scene: "2 m, le long d’un rocher couvert d’algues. Ça appuie sur tes oreilles.", st: { ev: { k: "ear", who: "me" }, boss: "far" }, q: "Que fais-tu ?",
        choices: [
          X("J’attends d’avoir vraiment mal pour être sûr d’en avoir besoin.", "On équilibre avant d’avoir mal, souvent, dès les premiers mètres.", "d-oreilles"),
          X("Je descends plus vite pour passer cette zone désagréable.", "Plus vite, c’est plus d’écart de pression d’un coup : la douleur augmente.", "d-oreilles", "q3x"),
          O("Je pince le nez et je souffle doucement, souvent.", "Nez pincé, souffle léger : l’air passe derrière le tympan. On le refait tous les mètres.", "d-oreilles", "q4") ] },
      q3x: { depth: 4, alt: true, scene: "4 m. Une douleur vive dans l’oreille droite.", st: { ev: { k: "ear", who: "me" } }, text: "Karim voit ta grimace et te fait signe : « ça ne va pas ? »", q: "Que fais-tu ?",
        choices: [
          X("Je force en soufflant très fort, nez pincé, pour que ça passe.", "Souffler fort peut abîmer l’oreille interne. On remonte un peu et on souffle doucement.", "d-oreilles"),
          O("Je montre mon oreille, je remonte d’un mètre et je souffle doucement.", "En remontant un peu, l’écart de pression diminue : l’oreille passe plus facilement. Si ça ne passe pas, on arrête.", "d-oreilles", "q4"),
          X("Je continue : la douleur finira bien par passer toute seule.", "Une douleur d’oreille ne se force pas. On le dit au moniteur et on remonte un peu.", "d-oreilles") ] },
      q4: { depth: 4, scene: "4 m. Un filet d’eau entre dans ton masque.", st: { ev: { k: "mask", who: "me" }, boss: "far" }, q: "Comment le vides-tu ?",
        choices: [
          X("Je retire le masque pour le remettre bien en place.", "Retirer le masque n’est pas nécessaire : on le vide en soufflant par le nez.", "d-materiel"),
          O("Je souffle par le nez en tenant le haut du masque.", "L’air chasse l’eau par le bas. Tête légèrement relevée, et c’est fait.", "d-materiel", "q5"),
          X("Je fais signe à Karim que je veux remonter le vider en surface.", "On peut le vider sous l’eau sans remonter : souffle par le nez, haut du masque tenu.", "d-materiel") ] },
      q5: { depth: 5, scene: "5 m. Devant toi, une jarre ancienne. Deux yeux dorés te fixent.", st: { boss: "near", props: ["jar"], ev: { k: "animal" }, cap: "Le poulpe malicieux" },
        talk: [["zoe", "Il est trop beau ! Je vais le caresser…"]], q: "Que fais-tu ?",
        choices: [
          X("Je tends doucement la main avec Zoé pour qu’il vienne la toucher.", "On ne touche pas : on le stresse, on abîme sa peau et on peut se faire mordre. On observe.", "n1-milieu"),
          O("Je retiens Zoé, on reste à distance, immobiles, et on l’observe.", "Rester calme et à distance : il sort souvent de lui-même par curiosité.", "n1-milieu", "q6", { say: ["zoe", "Regarde, il change de couleur !"] }),
          X("Je fais tourner la jarre pour le voir en entier.", "On ne déplace rien : la jarre est sa maison.", "n1-milieu") ] },
      q6: { depth: 5, scene: "Pfff ! Le poulpe lâche un nuage d’encre juste devant ton masque.", st: { boss: "near", fx: ["murk"], ev: { k: "breath", who: "me" }, cap: "Nuage d’encre !" },
        text: "Surpris, tu respires vite et tu as envie de filer vers la surface.", q: "Que fais-tu ?",
        choices: [
          O("Je m’arrête, je souffle longuement et je cherche Karim du regard.", "On s’arrête, on reprend une respiration lente, on retrouve son moniteur. L’encre se dissipe en quelques secondes.", "d-bapteme", "q7"),
          X("Je palme vite vers la surface pour sortir du nuage.", "Monter vite sous le coup de la surprise, c’est dangereux : on s’arrête et on souffle.", "d-bapteme", "q6x"),
          X("Je ferme les yeux et je retiens mon souffle en attendant.", "On ne retient jamais son souffle sous l’eau. On s’arrête et on respire calmement.", "d-bapteme") ] },
      q6x: { depth: 2, alt: true, scene: "2 m. Karim t’a rattrapé par la sangle du gilet.", st: { ev: { k: "rise", who: "me" } }, who: "karim", text: "Il te regarde dans les yeux et te montre sa main qui monte doucement.", q: "Que fais-tu ?",
        choices: [
          O("Je respire calmement et je le laisse régler notre vitesse.", "Le moniteur règle la vitesse : lentement, en respirant normalement.", "d-bapteme", "q7"),
          X("Je me dégage pour finir de remonter tout seul.", "On ne remonte jamais seul et vite : c’est le moniteur qui guide.", "d-bapteme"),
          X("Je bloque mon souffle jusqu’à la surface pour aller plus vite.", "Jamais d’apnée en remontant : l’air se dilate dans les poumons.", "d-bapteme") ] },
      q7: { depth: 3, scene: "Karim lève le pouce : on remonte.", st: { ph: "rem", boss: "near" }, q: "Comment remontes-tu ?",
        choices: [
          X("En gardant mon souffle pour arriver avec de l’air en réserve.", "Jamais d’apnée en remontant : l’air se dilate dans les poumons.", "d-bapteme", "q7bad"),
          O("Doucement, avec Karim, en respirant normalement.", "On respire normalement et on suit le rythme du moniteur.", "d-bapteme", "q8"),
          X("En palmant vite vers la lumière pour sortir avant Karim.", "Le moniteur règle la vitesse : on remonte doucement avec lui.", "d-bapteme") ] },
      q7bad: { end: true, bad: true, depth: 0, title: "Karim t’arrête net", text: "Karim t’a vu gonfler les joues et t’a stoppé. En surface, il t’explique : en remontant, l’air des poumons se dilate.", why: "Bloquer sa respiration en remontant expose à la surpression pulmonaire. On respire toujours normalement.", retry: "q7",
        learn: ["Jamais d’apnée en remontant.", "Le moniteur règle la vitesse."] },
      q8: { depth: 0, scene: "Surface. Le bateau de l’école est à 20 m.", st: { z: "surf" }, who: "karim", text: "Dis au bateau que tout va bien !", q: "Quel signe fais-tu vers le bateau ?",
        choices: [
          X("Je fais de grands signes avec les deux bras au-dessus de la tête.", "Agiter les bras, c’est un appel à l’aide : le bateau viendrait te secourir.", "n1-signes"),
          X("Le rond pouce-index, bien tendu devant mon masque.", "De loin, un petit rond ne se voit pas. En surface, le « ça va » se fait avec le bras.", "n1-signes"),
          O("Le bras en rond au-dessus de la tête, la main posée dessus.", "En surface, le bras en arc au-dessus de la tête veut dire « tout va bien » : on le voit de loin.", "n1-signes", "end") ] },
      end: { depth: 5, end: true, boss: "decouverte", title: "Le poulpe te défie", text: "Le lendemain, tu retournes à la jarre. Le poulpe déroule ses bras, rouge vif : c’est son défi. Karim sourit derrière son masque. Prêt ?",
        learn: ["Rond pouce-index = ça va ; pouce levé = on remonte.", "On équilibre tôt et doucement.", "On observe sans toucher.", "En surface : le bras en rond au-dessus de la tête."] }
    }
  });

  /* ---------- N1 : le passage du crabe ---------- */
  Q("boss-n1", {
    title: "Le passage du crabe", sub: "Avec Maëlle et Paul, jusqu’à la faille du crabe géant, 20 m. Une petite négligence au fond peut te rattraper au palier…",
    site: "mer", roleK: "enc1", role: "Plongeur encadré (N1)", lim: 20, xp: 90,
    cast: { maelle: "Maëlle, guide de palanquée", paul: "Paul, N1 comme toi", odile: "Odile, directrice de plongée" },
    bossIntro: "Au fond de la faille, à 20 m, un crabe immense ferme le passage vers le large. Il agite ses pinces : signes, pression, sécurité, il veut tout vérifier.",
    epilogue: "Le crabe recule de côté et libère le passage. Maëlle te serre la main en surface : « Tu es prêt pour le Niveau 2. »",
    nodes: {
      q1: { depth: 0, air: 200, scene: "Sur le bateau, 8 h 45. Mer calme, eau à 18 °C.", talk: [["odile", "Maëlle, tu prends Paul et le petit nouveau. Faille du crabe, 20 m maxi, 40 minutes."], ["maelle", "Ton bloc est prêt ?"]], q: "Que vérifies-tu ?",
        choices: [
          X("Qu’il est bien sanglé ; il a été gonflé et contrôlé ce matin.", "On ouvre, on lit la pression et on respire sur les deux détendeurs : on ne se fie pas à ce qu’on suppose.", "n1-secu"),
          O("Je l’ouvre, je lis la pression, je respire sur les deux détendeurs.", "C’est le contrôle de base avant chaque plongée : bloc ouvert, 200 bar, deux détendeurs qui fonctionnent.", "n1-secu", "q2"),
          X("Je le garde fermé jusqu’à la mise à l’eau pour économiser l’air.", "Un bloc fermé, c’est la panne d’air à la première inspiration.", "n1-secu") ] },
      q2: { depth: 0, air: 200, scene: "Briefing, la carte du site sur les genoux.", st: { props: ["slate"] }, who: "maelle", text: "On revient avec au moins 50 bar. Quand ton manomètre arrive à 100 bar, tu me le montres.", q: "Quel est ton rôle dans la palanquée ?",
        choices: [
          X("Suivre Maëlle : c’est elle qui surveille l’air de tout le monde.", "Le guide surveille, mais chacun regarde son manomètre et prévient sans attendre.", "n1-secu"),
          O("Rester près d’elle, surveiller mon air et Paul, prévenir au moindre souci.", "Un N1 plonge encadré, mais il reste acteur de sa sécurité : air, binôme, signes.", "n1-secu", "q3"),
          X("Prendre des photos : Maëlle s’occupe de la sécurité.", "Les photos attendront : tu restes attentif à ton air et à ta palanquée.", "n1-secu") ] },
      q3: { depth: 0, air: 200, scene: "Assis sur le bord du bateau, dos à la mer. Maëlle compte : « trois, deux… »", q: "Juste avant la bascule arrière ?",
        choices: [
          O("Une main sur le masque et le détendeur, l’autre sur la sangle, je regarde derrière.", "Masque et détendeur tenus, et on vérifie qu’il n’y a personne dans l’eau derrière soi.", "n1-secu", "q4"),
          X("Je gonfle mon gilet à fond pour remonter vite après l’entrée.", "Un gilet un peu gonflé suffit pour flotter. La priorité : masque, détendeur, et personne derrière.", "n1-secu"),
          X("J’enlève mon masque pour qu’il ne parte pas dans l’eau.", "Le masque se tient d’une main : sans lui, tu ne vois rien en arrivant dans l’eau.", "n1-secu") ] },
      q4: { depth: 6, air: 195, scene: "6 m, le long du bout. Paul s’arrête et se tient l’oreille.", st: { props: ["line"], ph: "desc" }, q: "Que fais-tu ?",
        choices: [
          X("Je continue : Maëlle va s’en occuper, elle est juste à côté.", "Ton binôme est ta responsabilité aussi : tu t’arrêtes et tu préviens.", "n1-secu"),
          O("Je m’arrête avec lui et je fais signe à Maëlle.", "On reste ensemble. Paul remonte d’un mètre et équilibre doucement, Maëlle attend.", "d-oreilles", "q5", { say: ["maelle", "On attend Paul. Doucement."] }),
          X("Je lui fais signe de pincer son nez et de souffler très fort.", "Souffler fort peut blesser l’oreille. On remonte d’un mètre et on souffle doucement.", "d-oreilles") ] },
      q5: { depth: 12, air: 180, scene: "12 m. Maëlle te montre son ardoise.", st: { props: ["slate"], ev: { k: "calc", who: "maelle" } }, who: "maelle", text: "À 20 m, la pression absolue sera de… ?", q: "Pression absolue à 20 m, en bar ?",
        calc: K(3, "bar", "1 bar d’air au-dessus de la mer + 2 bar d’eau (1 bar tous les 10 m) = 3 bar absolus.", "n1-physique", "q6", "Pression absolue = 1 + profondeur / 10.") },
      q6: { depth: 18, air: 160, scene: "18 m. Ton gilet te fait couler un peu.", st: { ev: { k: "sink", who: "me" }, boss: "far", bot: 1 }, q: "Que fais-tu ?",
        choices: [
          X("Je palme vers le haut pour rester au même niveau.", "Palmer fatigue et consomme : c’est le gilet qui corrige.", "n1-physique"),
          O("Une petite injection dans le gilet, puis je règle avec la respiration.", "L’air du gilet s’écrase en descendant (Mariotte) : on en ajoute un peu, puis le poumon ballast affine.", "n1-physique", "q7"),
          X("Je vide le gilet pour me poser au fond près de la faille.", "Vider le gilet te ferait couler encore plus, sur la vie fixée.", "n1-milieu") ] },
      q7: { depth: 20, air: 100, scene: "20 m, devant la faille. Ton manomètre affiche 100 bar.", st: { boss: "near", bot: 1, ev: { k: "gauge", who: "me", bar: 100 } }, text: "Au fond, deux pinces énormes dépassent d’une roche.", q: "Que fais-tu ?",
        choices: [
          SL("Je profite du crabe : je montrerai ma pression à Maëlle un peu plus tard.", "Maëlle avait demandé de lui montrer à 100 bar. En attendant, tu consommes sans qu’elle le sache.", "n1-secu", "q8", "late"),
          O("Je montre mon manomètre à Maëlle : 100 bar, comme convenu.", "On applique ce qu’on a convenu au briefing : le guide peut prévoir le demi-tour à temps.", "n1-secu", "q8", { say: ["maelle", "Ok. On regarde le crabe et on fait demi-tour."] }),
          X("Je respire moins pour faire durer l’air jusqu’au crabe.", "Retenir sa respiration provoque l’essoufflement. On respire normalement et on prévient.", "n1-accidents") ] },
      q8: { depth: 20, air: 80, scene: "20 m. Le crabe sort de la faille et lève ses pinces.", st: { boss: "near", bot: 1, ev: { k: "animal" }, cap: "Le crabe des rochers" }, q: "Paul veut aller lui chatouiller la pince. Que fais-tu ?",
        choices: [
          X("Je le laisse faire, ça fera une belle photo.", "On ne touche pas la faune : on la dérange et on peut se blesser.", "n1-milieu"),
          X("Je vais chercher un bâton pour le faire sortir davantage.", "On ne provoque pas un animal : on l’observe sans le déranger.", "n1-milieu"),
          O("Je fais non de la main à Paul et on reste à distance.", "On observe sans toucher : le crabe reste chez lui, et vous restez en sécurité.", "n1-milieu", "q9") ] },
      q9: { depth: 8, air: 70, scene: "Remontée. Ton gilet te tire vers le haut.", st: { ph: "rem", ev: { k: "rise", who: "me" } }, q: "Que fais-tu ?",
        choices: [
          X("Je palme vers le bas pour garder la même vitesse que Maëlle.", "L’air du gilet se dilate en remontant : il faut le purger, pas lutter.", "n1-physique"),
          O("Je purge un peu le gilet et je remonte au rythme de Maëlle.", "En remontant, l’air du gilet se dilate (Mariotte) : on purge régulièrement pour garder une vitesse lente.", "n1-physique", "q10"),
          X("Je gonfle un peu plus pour remonter sans effort.", "C’est la remontée en ballon assurée : trop rapide, dangereuse.", "n1-physique", "q9bad") ] },
      q9bad: { end: true, bad: true, depth: 0, title: "Remontée en ballon", text: "Ton gilet t’emporte jusqu’à la surface en quelques secondes. Maëlle remonte en catastrophe derrière toi.", why: "En gonflant en remontée, l’air se dilate encore plus : la vitesse s’emballe. On purge.", retry: "q9",
        learn: ["En remontée, on purge le gilet.", "Vitesse lente, au rythme du guide."] },
      q10: { depth: 3, air: 60, scene: "Palier de sécurité de 3 minutes à 3 m.", when: { late: "q10x" }, st: { z: "palier" }, q: "Comment tiens-tu ton palier ?",
        choices: [
          X("Accroché au bout, je me laisse monter et descendre avec la houle.", "La houle te fait faire du yo-yo : on se stabilise au gilet, près du bout sans s’y pendre.", "n1-physique"),
          O("Stable au gilet, près de Maëlle, en regardant mon ordinateur.", "Stabilisé, sans palmer, à la profondeur demandée, près du guide.", "deco", "q11"),
          X("Je le raccourcis : 3 m, c’est presque la surface.", "Le palier de sécurité se fait en entier : c’est lui qui aide à éliminer l’azote.", "deco") ] },
      q10x: { depth: 3, air: 35, cause: "late", inc: 1, scene: "Palier à 3 m. Ton manomètre : 35 bar.", st: { z: "palier", ev: { k: "gauge", who: "me", bar: 35 } }, who: "maelle", text: "Elle découvre ta pression et écarquille les yeux : tu es sous la réserve.", q: "Que fais-tu ?",
        choices: [
          O("Je fais le palier en entier à côté d’elle, prêt à prendre son octopus.", "On termine le palier : il reste assez d’air pour 3 minutes à 3 m. Le guide reste collé à toi, octopus prêt.", "n1-secu", "q11"),
          X("Je sors tout de suite pour garder de l’air.", "Sauter le palier pour garder de l’air n’a pas de sens : tu as de quoi le faire, avec le guide à côté.", "deco"),
          X("Je respire le moins possible jusqu’à la fin du palier.", "Retenir sa respiration essouffle. Respire normalement, Maëlle est là.", "n1-accidents") ] },
      q11: { depth: 0, air: 55, scene: "Surface. Le bateau est à 30 m.", st: { z: "surf" }, q: "Que fais-tu en arrivant en surface ?",
        choices: [
          X("J’enlève mon détendeur et je respire l’air frais.", "On garde le détendeur (ou le tuba) tant qu’on n’est pas à bord : une vague arrive vite.", "n1-secu"),
          O("Je gonfle mon gilet, je garde le détendeur et je fais « tout va bien » au bateau.", "Flottabilité d’abord, détendeur en bouche, puis le signe « ça va » au bateau, bras en rond au-dessus de la tête.", "n1-secu", "end"),
          X("Je nage vers le bateau sans attendre Paul.", "La palanquée reste groupée jusqu’au bateau.", "n1-secu") ] },
      end: { depth: 20, end: true, boss: "n1", title: "Le crabe bloque la faille", text: "La plongée suivante, tu retournes à la faille. Le crabe est là, pinces levées. Maëlle sourit derrière son masque : c’est ton examen.",
        learn: ["3 bar à 20 m.", "Le manomètre se montre aux repères convenus.", "On purge le gilet en remontant.", "Palier stable, sans yo-yo."] }
    }
  });

  /* ---------- N2 : vers le grand bleu ---------- */
  const flowRescue = {
    time: 36, m: "accidents",
    e: "Débit continu : le détendeur de Sam fuse et vide son bloc. Il continue à respirer dessus, bouche entrouverte, pendant que tu lui présentes ton octopus. Une fois l’échange fait, on se tient, on prévient le guide, et on remonte ensemble à vitesse contrôlée en gérant les gilets. Au palier, on reste tenus.",
    steps: [
      { t: "Lui présenter mon octopus, embout vers lui", ok: "Il le prend et respire. Ses yeux se calment." },
      { t: "Le tenir par la sangle du gilet", ok: "Vous êtes liés : il ne partira pas en flèche." },
      { t: "Faire signe au guide : panne d’air, on remonte", ok: "Yanis arrive et ferme le robinet de Sam." },
      { t: "Remonter ensemble en purgeant nos gilets", asc: 1 } ],
    traps: [
      { t: "Remonter seul chercher de l’aide au bateau", e: "On ne laisse jamais un plongeur en panne d’air : tu es sa seule source d’air." },
      { t: "Lui arracher son détendeur qui fuse", e: "Tant qu’il fuse, il donne encore de l’air. Il le garde jusqu’à ce qu’il ait ton octopus en bouche." },
      { t: "Gonfler son gilet pour le faire remonter vite", e: "Remontée incontrôlée : surpression pulmonaire et accident de désaturation." } ]
  };
  Q("boss-n2", {
    title: "Vers le grand bleu", sub: "Encadré à 40 m, au pied du tombant du Gardien. Narcose, calculs, un débit continu en direct… Le Gardien ne laisse passer que ceux qui savent.",
    site: "tombant", roleK: "enc", role: "Plongeur encadré à 40 m (N2)", lim: 40, xp: 140,
    cast: { lou: "Lou, directrice de plongée", yanis: "Yanis, guide de palanquée (N4)", sam: "Sam, ton binôme N2" },
    bossIntro: "Au pied du tombant, à 40 m, une ombre immense se détache du bleu. Le Gardien, un mérou centenaire, te fixe. Physique, physiologie, calculs, règles : il ne laisse passer que ceux qui savent.",
    epilogue: "Le Gardien s’écarte lentement et retourne dans sa faille. Lou t’attend en surface : « Le grand bleu t’est ouvert. RIFAP et N3, à toi de choisir. »",
    nodes: {
      q1: { depth: 0, air: 200, scene: "Le bateau. Lou déplie la carte du tombant.", st: { props: ["slate"] },
        talk: [["lou", "Le Gardien vit à 40 m. Vous y allez encadrés par Yanis : c’est la limite de votre niveau."], ["yanis", "Avant de sauter, une question : la pression, là-bas ?"]], q: "Pression absolue à 40 m en mer ?",
        choices: [
          X("4 bar", "C’est la pression relative (l’eau seule). Avec l’atmosphère : 5 bar.", "pression"),
          O("5 bar", "1 bar d’air + 4 bar d’eau = 5 bar absolus.", "pression", "q2"),
          X("40 bar", "On ajoute 1 bar tous les 10 m, pas par mètre.", "pression") ] },
      q2: { depth: 0, air: 200, scene: "Sam fait ses calculs, l’ardoise sur les genoux.", st: { props: ["slate"] }, who: "sam", text: "Je consomme 20 L/min en surface. Et à 40 m ?", q: "Sa consommation au fond ?",
        choices: [
          X("80 L/min", "Tu as multiplié par la pression relative (4). Il faut l’absolue : 5.", "mariotte"),
          O("100 L/min", "20 × 5 bar = 100 L/min. Le bloc se vide cinq fois plus vite qu’en surface.", "mariotte", "q2c"),
          X("60 L/min", "Ce serait vrai à 20 m (3 bar). À 40 m : 5 bar.", "mariotte") ] },
      q2c: { depth: 0, air: 200, scene: "Sam sort son ardoise.", st: { props: ["slate"] }, who: "sam", text: "Mon bloc fait 15 L, gonflé à 200 bar. Je garde 50 bar de réserve. Et au fond, je consomme 100 L/min.", q: "Combien de minutes au fond, au maximum, avant d’entamer sa réserve ?",
        calc: K(22.5, "min", "Air utilisable : (200 − 50) × 15 = 2 250 L. À 100 L/min au fond : 2 250 / 100 = 22,5 minutes, descente comprise. En réalité on garde de la marge pour la remontée.", "mariotte", "q3", "Litres utilisables = (pression − réserve) × volume du bloc, puis divisé par la consommation au fond.", .5) },
      q3: { depth: 38, air: 170, scene: "38 m. Le tombant plonge dans le bleu.", st: { boss: "far", ev: { k: "narco", who: "sam" } }, text: "Sam rit, te montre un poisson… puis le vide, l’air absent.", q: "Ton analyse ?",
        choices: [
          X("Il s’amuse : je le laisse profiter de la vue.", "Un équipier qui ne répond plus normalement, c’est une alerte.", "accidents"),
          O("Narcose possible : je le prends par le bras, on remonte de quelques mètres.", "La narcose dépend de la pression partielle d’azote : elle s’atténue en remontant de quelques mètres.", "dalton", "q35", { say: ["yanis", "Bien vu. On remonte à 35 m."] }),
          X("On descend encore pour voir si ça passe en s’habituant.", "Plus profond = narcose plus forte, et au-delà de 40 m tu sors des prérogatives du N2. Voyons…", "dalton", "q3b") ] },
      q3b: { depth: 42, alt: true, air: 160, scene: "42 m. Ton ordinateur bipe : vous avez dépassé les 40 m.", st: { boss: "near", ev: { k: "narco", who: "sam" }, fx: ["narco"] }, text: "Sam plane, le regard vide. Tu as du mal à lire tes propres instruments.", q: "Que fais-tu ?",
        choices: [
          X("Je fixe mon ordinateur jusqu’à ce que ça passe.", "La narcose ne passe pas en restant à la même profondeur.", "dalton"),
          O("Je prends Sam par le bras et je fais signe à Yanis : on remonte de quelques mètres.", "Remonter de quelques mètres fait baisser la pression partielle d’azote : la narcose se dissipe.", "dalton", "q35"),
          X("Je descends chercher Yanis, qui est un peu plus bas.", "Descendre aggrave la narcose. On remonte et on se signale.", "dalton") ] },
      q35: { depth: 36, air: 150, scene: "36 m. Une ombre énorme sort d’une faille. Le Gardien.", st: { boss: "near", cap: "Le Gardien des 40 mètres", ev: { k: "animal" } },
        talk: [["sam", "Il est immense ! Je vais lui caresser la tête…"]], q: "Que fais-tu ?",
        choices: [
          X("Je lui tends un morceau de poisson pour qu’il s’approche.", "On ne nourrit pas la faune : ça change son comportement. On observe.", "environnement"),
          O("Je retiens Sam d’un geste : on reste à distance, on l’observe.", "Le mérou est protégé : ni contact, ni nourriture. C’est lui qui décide de s’approcher.", "environnement", "q4", { say: ["yanis", "Parfait. Il nous regarde partir."] }),
          X("Je descends sous lui pour le photographier par en dessous.", "Descendre sous la palanquée, c’est sortir du cadre fixé et prendre le risque de dépasser 40 m.", "environnement") ] },
      q4: { depth: 30, air: 120, scene: "30 m. Ton ordinateur et celui de Sam ne disent pas la même chose.", st: { ev: { k: "comp", who: "me" }, boss: "far" }, q: "Lequel suivez-vous ?",
        choices: [
          X("Celui qui donne le plus de temps : c’est le plus récent.", "La palanquée suit le plus pénalisant, pas le plus arrangeant.", "n2-ordi"),
          X("On fait la moyenne pour ne pas trop rallonger.", "Une moyenne n’a pas de sens pour la décompression.", "deco"),
          O("Celui qui demande le plus de paliers : le plus pénalisant.", "C’est la règle de la palanquée : on suit l’ordinateur le plus prudent.", "n2-ordi", "q4r") ] },
      q4r: { depth: 25, air: 100, scene: "25 m. Pschhhh ! Le détendeur de Sam se met à fuser.", st: { ev: { k: "flow", who: "sam" } }, q: "Débit continu ! Interviens !", inc: 1,
        rescue: Object.assign({}, flowRescue, { go: "q4c" }) },
      q4c: { depth: 20, air: 90, scene: "Sam respire sur ton octopus. Ton gilet se met à gonfler tout seul.", st: { ev: { k: "rise", who: "me" }, share: "sam", ok: { k: "purge" } }, text: "À 30 m, il contenait 3 litres d’air.", q: "Sans purger, combien de litres contiendra-t-il à 5 m ?",
        calc: K(8, "L", "P × V reste constant (loi de Mariotte). À 30 m, 4 bar × 3 L = 12. À 5 m, la pression absolue est de 1,5 bar : 12 / 1,5 = 8 L. Le gilet a presque triplé : on purge en remontant.", "mariotte", "q5", "P1 × V1 = P2 × V2, avec les pressions absolues (1 + profondeur / 10).", .2) },
      q5: { depth: 3, air: 60, scene: "Palier à 3 m. Le Gardien vous a suivis du regard, tout en bas.", st: { z: "palier", boss: "near" }, q: "Sam a encore respiré sur ton octopus. Comment faites-vous le palier ?",
        choices: [
          X("Chacun de son côté : Sam a récupéré son propre détendeur.", "Son bloc est presque vide après le débit continu : il reste sur ton octopus, et vous restez tenus.", "accidents"),
          O("Ensemble, tenus par la sangle, Sam sur mon octopus, Yanis à côté.", "Le palier se fait en entier, ensemble. Après une panne d’air, on reste liés jusqu’à la surface.", "accidents", "q6"),
          X("On le saute : après un incident, mieux vaut sortir vite.", "Sauter le palier ajoute un risque d’accident de désaturation. Il y a assez d’air pour le faire.", "deco") ] },
      q6: { depth: 0, air: 55, scene: "À bord. Lou vous écoute raconter.", st: { z: "deck" }, who: "lou", text: "Une dernière question avant que je vous laisse affronter le Gardien.", q: "Qui fixe les paramètres d’une palanquée autonome de N2 ?",
        choices: [
          X("Les plongeurs eux-mêmes, puisqu’ils sont autonomes.", "Ils préparent la plongée, mais dans le cadre fixé par le DP.", "regles"),
          O("Le directeur de plongée.", "Le DP fixe profondeur et durée ; la palanquée s’organise dedans.", "regles", "end"),
          X("Le plus expérimenté de la palanquée, selon son carnet.", "C’est le directeur de plongée qui fixe le cadre.", "regles") ] },
      end: { depth: 40, end: true, boss: "n2", title: "Le Gardien vous attend", text: "Le lendemain, Lou te confie : « Le Gardien ne laisse passer que ceux qui maîtrisent tout le N2. Aujourd’hui, c’est ton tour. »",
        learn: ["5 bar à 40 m, consommation × 5.", "Narcose : on remonte de quelques mètres.", "Débit continu : octopus, on se tient, remontée contrôlée.", "On suit l’ordinateur le plus pénalisant."] }
    }
  });
  /* ---------- RIFAP : la trousse du récif ---------- */
  const towRescue = {
    time: 40, m: "r-sortie",
    e: "Plongeur inanimé sous la surface : on le saisit fermement, on le remonte en contrôlant la vitesse avec les gilets, puis en surface on lui donne de la flottabilité, on dégage ses voies aériennes (détendeur retiré, tête en arrière), on alerte le bateau et on le remorque visage hors de l’eau jusqu’à l’échelle.",
    steps: [
      { t: "Le saisir fermement par la sangle du gilet", ok: "Tu le tiens. Il ne coulera pas plus." },
      { t: "Le remonter en gérant nos gilets", asc: 1 },
      { t: "Gonfler son gilet, retirer son détendeur, basculer sa tête en arrière", ok: "Il flotte, ses voies aériennes sont dégagées. Il respire, faiblement." },
      { t: "Faire le signe de détresse au bateau", ok: "Nadia a vu : le bateau s’approche." },
      { t: "Le remorquer, visage hors de l’eau, vers l’échelle", ok: "Vous arrivez à l’échelle. Lisa t’aide à le hisser." } ],
    traps: [
      { t: "Lui laisser son masque et son détendeur pour qu’il respire", e: "Inconscient, il ne tient plus son détendeur : il risque d’avaler de l’eau. En surface, on le retire et on bascule la tête en arrière." },
      { t: "Le laisser flotter pour aller chercher de l’aide", e: "On ne laisse jamais une victime seule dans l’eau. On alerte par signe et on la ramène." },
      { t: "Gonfler son gilet à fond pour qu’il remonte seul", e: "Une remontée incontrôlée aggrave tout : surpression pulmonaire, accident de désaturation. On remonte avec lui." } ]
  };

  Q("boss-rifap", {
    title: "La trousse du récif", sub: "Un plongeur remonte en détresse au large du récif. Sortie de l’eau en direct, oxygène, alerte : la murène garde la trousse et observe chaque geste.",
    site: "mer", roleK: "secu", role: "Secouriste (RIFAP)", xp: 140,
    cast: { nadia: "Nadia, directrice de plongée", lisa: "Lisa, secouriste comme toi", bruno: "Bruno, plongeur de la palanquée 3" },
    bossIntro: "La trousse de secours a glissé au fond du récif. La murène s’est enroulée autour. Alerte, oxygène, bilan : prouve que tu sais réagir sans hésiter, et elle te la rendra.",
    epilogue: "La murène déroule ses anneaux et pousse la trousse vers toi. Nadia hoche la tête : « Initiateur, maintenant. Tu sais protéger les autres. »",
    nodes: {
      q1: { depth: 0, scene: "Sur le bateau, 11 h. Bruno fait surface à 20 m, seul.", st: { z: "deck", far: { k: "bruno", p: "wave" }, ev: { k: "limp", who: "bruno" }, cap: "Plongeur en détresse" },
        text: "Il agite le bras… puis sa tête bascule en arrière.", q: "Ta première action ?",
        choices: [
          X("J’appelle les secours tout de suite avec la VHF.", "L’alerte viendra vite, mais d’abord : le DP doit savoir, et quelqu’un doit aller chercher Bruno.", "r-alerte"),
          O("Je crie à Nadia et je me mets à l’eau, équipé, pour aller le chercher.", "On prévient le DP et on intervient vite : chaque seconde compte pour un plongeur inconscient en surface.", "r-sortie", "q2", { say: ["nadia", "Vas-y ! Lisa, prépare l’oxygène."] }),
          X("J’attends de voir s’il reprend ses esprits tout seul.", "Une tête qui bascule en surface, c’est une perte de connaissance : on intervient tout de suite.", "r-vict") ] },
      q2: { depth: 4, scene: "Le temps d’arriver, Bruno a coulé : il est inerte à 4 m, détendeur hors de la bouche.", st: { z: "shallow", boss: "far", ev: { k: "limp", who: "bruno" } }, q: "Ramène-le au bateau !", inc: 1,
        rescue: Object.assign({}, towRescue, { go: "q3" }) },
      q3: { depth: 0, scene: "Bruno est allongé sur le pont. Il ne répond pas quand on lui parle, mais il respire.", st: { z: "deck", ev: { k: "limp", who: "bruno" } }, q: "Que fais-tu de lui ?",
        choices: [
          X("Je le laisse sur le dos et je surélève ses jambes.", "Inconscient qui respire : on protège ses voies aériennes en le mettant sur le côté.", "r-vict"),
          O("Je le mets en position latérale de sécurité et Lisa prépare l’oxygène.", "La PLS garde les voies aériennes libres. Oxygène tout de suite, au masque à haute concentration.", "r-o2", "q4"),
          X("Je l’assois contre la cabine pour qu’il respire mieux.", "Assis, un inconscient risque de basculer et d’étouffer. On le met sur le côté.", "r-vict") ] },
      q4: { depth: 0, scene: "Lisa ouvre la bouteille d’oxygène.", st: { z: "deck", props: ["o2"], ev: { k: "limp", who: "bruno" } }, who: "lisa", text: "Quel débit je règle ?", q: "Que lui réponds-tu ?",
        choices: [
          X("2 L/min, pour faire durer la bouteille le plus longtemps possible.", "Trop faible : avec le masque à haute concentration, il faut 15 L/min pour respirer de l’oxygène presque pur.", "r-o2"),
          O("15 L/min, au masque à haute concentration, ballon gonflé.", "15 L/min avec le ballon réserve gonflé : la victime respire une concentration d’oxygène maximale.", "r-o2", "q5", { say: ["lisa", "Quinze litres. Le ballon se gonfle."] }),
          X("Au maximum de la bouteille, à fond, pour aller plus vite.", "Le débit recommandé est de 15 L/min. Au-delà, on vide la bouteille sans bénéfice.", "r-o2") ] },
      q5: { depth: 0, scene: "Nadia te tend la VHF.", st: { z: "deck", props: ["phone", "o2"], lie: "bruno" }, who: "nadia", text: "Passe l’alerte. On est en mer, à deux milles du port.", q: "Qui appelles-tu ?",
        choices: [
          X("Le 15 sur mon téléphone portable, comme à terre.", "En mer, c’est le CROSS qui coordonne : VHF canal 16 (ou le 196 depuis un portable).", "r-alerte"),
          X("Le club, pour qu’il prévienne la famille et les secours.", "On appelle directement les secours en mer : le CROSS, par VHF canal 16 ou le 196.", "r-alerte"),
          O("Le CROSS, sur la VHF canal 16.", "En mer, le CROSS coordonne les secours (VHF 16, ou le 196 au téléphone). Il fait le lien avec le médecin.", "r-alerte", "q6") ] },
      q6: { depth: 0, scene: "La bouteille d’oxygène : 5 litres, à 200 bar. Débit : 15 L/min.", st: { z: "deck", props: ["o2", "slate"], lie: "bruno", ev: { k: "calc", who: "me" } }, q: "Combien de minutes d’oxygène, environ ?",
        calc: K(66, "min", "5 L × 200 bar = 1 000 L d’oxygène. À 15 L/min : 1 000 / 15 ≈ 66 minutes. On prévoit donc un relais si l’hélicoptère est loin.", "r-o2", "q7", "Litres disponibles = volume × pression, divisé par le débit.", 2) },
      q7: { depth: 0, scene: "Dix minutes plus tard. Bruno ouvre les yeux.", st: { z: "deck", props: ["o2"], lie: "bruno", ev: { k: "unwell", who: "bruno" } }, who: "bruno", text: "C’est bon, je vais bien… enlevez-moi ce masque.", q: "Et l’oxygène ?",
        choices: [
          O("On le garde jusqu’à l’avis du médecin, et je reste à côté de lui.", "Même s’il va mieux, l’oxygène continue jusqu’à la prise en charge médicale. On le rassure et on surveille.", "r-o2", "q8", { say: ["bruno", "D’accord… Merci."] }),
          X("Je l’enlève puisqu’il est réveillé et qu’il va mieux.", "L’amélioration ne veut pas dire guérison : l’oxygène continue jusqu’à l’avis médical.", "r-o2", "q7x"),
          X("Je baisse à 5 L/min pour économiser la bouteille.", "Sous 15 L/min, le masque à haute concentration perd son efficacité. On garde le débit.", "r-o2") ] },
      q7x: { depth: 0, alt: true, scene: "Cinq minutes sans oxygène. Bruno pâlit, il se plaint de fourmis dans les jambes.", st: { z: "deck", ev: { k: "unwell", who: "bruno" } }, q: "Que fais-tu ?",
        choices: [
          X("Je lui donne un café sucré pour le requinquer.", "Pas de boisson excitante. On remet l’oxygène et on signale l’aggravation.", "r-acc"),
          O("Je remets l’oxygène à 15 L/min et je signale l’aggravation au CROSS.", "Les signes reviennent : oxygène immédiatement, et l’évolution est transmise aux secours.", "r-o2", "q8"),
          X("Je le fais marcher sur le pont pour relancer la circulation.", "L’effort aggrave un accident de désaturation. Repos, oxygène, alerte.", "r-acc") ] },
      q8: { depth: 0, scene: "L’hélicoptère arrive au-dessus du bateau.", st: { z: "deck", props: ["heli", "o2"], lie: "bruno" }, q: "Que transmets-tu au secouriste ?",
        choices: [
          X("Juste son nom : ils feront le bilan eux-mêmes.", "Les secours ont besoin de tout ce que vous savez : plongée, symptômes, heure, soins donnés.", "r-bilan"),
          X("Son carnet de plongée : tout y est écrit.", "Le carnet ne dit pas ce qui s’est passé aujourd’hui. On transmet la fiche d’évacuation complète.", "r-bilan"),
          O("La fiche d’évacuation : profil de plongée, symptômes, heures, oxygène donné.", "Profondeur, durée, paliers, heure des symptômes, évolution, oxygène depuis quelle heure : tout aide le caisson.", "r-bilan", "end") ] },
      end: { depth: 6, end: true, boss: "rifap", title: "La murène et la trousse", text: "Le soir, tu plonges sur le récif. Au fond, la trousse rouge… et la murène enroulée autour, gueule ouverte. Elle attend de voir si tu sais vraiment.",
        learn: ["Inconscient en surface : flottabilité, voies aériennes, signe de détresse, remorquage.", "Inconscient qui respire : PLS et oxygène.", "Oxygène : 15 L/min au masque à haute concentration.", "En mer : le CROSS, VHF 16 ou 196."] }
    }
  });

  /* ---------- N3 : l'épave du Congre ---------- */
  Q("boss-n3", {
    title: "L’épave du Congre", sub: "Autonomes à 55 m, vers l’épave du Congre. Narcose, débit continu, froid au palier, et un symptôme à bord : la tête froide jusqu’au bout.",
    site: "epave", roleK: "n3", role: "Plongeur autonome (N3)", lim: 60, xp: 150,
    cast: { lina: "Lina, N3", remi: "Rémi, N3", odile: "Odile, directrice de plongée" },
    bossIntro: "Au pied du tombant, un congre gris sort de l’épave, aussi long qu’un plongeur. Narcose, oxygène, décompression : garde la tête froide.",
    epilogue: "Le congre rentre dans l’épave. Odile t’attend sur le pont : « Le N4 t’ouvre ses portes. Guide, maintenant. »",
    nodes: {
      q1: { depth: 0, air: 230, scene: "Préparation. Blocs de 15 L à 230 bar, deux premiers étages chacun.", st: { z: "deck", props: ["slate"] },
        talk: [["odile", "Autonomes jusqu’à 55 m. Je veux une règle d’air claire."], ["lina", "On fait le tiers ? Ou la moitié plus la réserve ?"]], q: "Quelle règle choisissez-vous ?",
        choices: [
          X("On remonte quand le premier arrive à 50 bar.", "À 55 m, 50 bar part en quelques minutes. Il faut une règle qui garde de l’air pour la remontée, les paliers et un partage.", "n3-gaz"),
          O("Demi-tour au tiers, remontée avant la moitié, réserve gardée pour un partage.", "La règle des tiers garde de quoi revenir et assister un équipier. À cette profondeur, c’est indispensable.", "n3-gaz", "q2"),
          X("Chacun suit son ordinateur, il calcule l’autonomie tout seul.", "L’ordinateur ne connaît pas la consommation de ton équipier : la palanquée se fixe une règle commune.", "n3-gaz") ] },
      q2: { depth: 0, air: 230, scene: "Rémi fait ses calculs.", st: { z: "deck", props: ["slate"] }, who: "remi", text: "Je consomme 20 L/min en surface. À 55 m ?", q: "Sa consommation au fond, en L/min ?",
        calc: K(130, "L/min", "À 55 m, la pression absolue est de 6,5 bar : 20 × 6,5 = 130 L/min. Son bloc de 15 L se vide d’environ 9 bar par minute.", "n3-gaz", "q3", "Consommation au fond = consommation en surface × (1 + profondeur / 10).", 1) },
      q3: { depth: 45, air: 200, scene: "45 m, descente le long du tombant. Tout semble lent, tes pensées aussi.", st: { ev: { k: "narco", who: "me" }, fx: ["narco"], boss: "far" }, q: "Que fais-tu ?",
        choices: [
          O("Je le signale à mes équipiers et on remonte de quelques mètres.", "La narcose s’atténue en remontant : on se signale, on adapte la profondeur.", "n3-physio", "q4"),
          X("Je continue : c’est normal à cette profondeur, ça passera.", "La narcose ne passe pas en restant : elle peut te faire rater un manomètre ou un équipier.", "n3-physio"),
          X("J’accélère la descente pour arriver vite à l’épave.", "Descendre vite aggrave la narcose et l’essoufflement.", "n3-physio") ] },
      q4: { depth: 55, air: 160, scene: "55 m, l’épave. Une porte ouverte vers les cales.", st: { boss: "near", bot: 1, ev: { k: "animal" }, cap: "Le Congre de l’épave" }, who: "lina", text: "On jette un œil dedans ? Juste deux mètres…", q: "On y entre ?",
        choices: [
          X("Juste à l’entrée, avec une lampe : on ne va pas loin.", "Sans fil d’Ariane ni formation, la pénétration est interdite : la vase se lève et on perd la sortie.", "n3-speciales", "q4x"),
          X("Oui, mais seulement Lina et moi, Rémi nous attend dehors.", "On ne sépare pas la palanquée, et on n’entre pas sans formation et matériel.", "n3-speciales"),
          O("Non : on reste à l’extérieur, ce n’était pas prévu ni préparé.", "Pénétrer une épave demande une formation, un fil et une planification. On l’admire du dehors.", "n3-speciales", "q5") ] },
      q4x: { depth: 56, alt: true, air: 150, scene: "Dans la cale. Ta palme soulève la vase : plus rien ne se voit.", st: { fx: ["murk", "dark"], ev: { k: "murk" } }, text: "Tu as encore la main sur la tôle de la porte.", q: "Que fais-tu ?",
        choices: [
          O("Je ne lâche pas la tôle et je ressors à reculons, doucement.", "Le contact avec la sortie est ta seule référence : on ressort calmement, sans palmer vers le fond.", "n3-speciales", "q5"),
          X("Je palme fort pour sortir plus vite du nuage.", "Palmer fort soulève encore plus de vase et tu peux t’enfoncer dans la cale.", "n3-speciales"),
          X("J’attends que la vase retombe, sans bouger.", "Dans une cale, ça peut prendre de longues minutes à 56 m. On garde le contact et on ressort.", "n3-speciales") ] },
      q5: { depth: 50, air: 130, scene: "50 m. Le premier étage de Rémi se met en débit continu.", st: { ev: { k: "flow", who: "remi" } }, text: "Un torrent de bulles. Il te regarde.", q: "Que fait la palanquée ?", inc: 1,
        choices: [
          X("On remonte vite pour économiser son air.", "Remonter vite à 50 m est dangereux. Il passe sur son autre premier étage et ferme celui qui fuse.", "n3-materiel"),
          O("Il passe sur son 2e premier étage, on ferme le robinet qui fuse, on remonte.", "Deux premiers étages, c’est fait pour ça : on bascule, on ferme le robinet en débit continu et on termine la plongée.", "n3-materiel", "q6"),
          X("Je lui donne mon octopus et on reste finir la visite.", "Après un débit continu à 50 m, la plongée s’arrête : son bloc s’est vidé vite.", "n3-materiel") ] },
      q6: { depth: 30, air: 110, scene: "Remontée vers les paliers.", st: { ph: "rem", ev: { k: "comp", who: "me" } }, q: "Ton ordinateur annonce plus de paliers que celui de Lina. Que faites-vous ?",
        choices: [
          O("On suit le plus pénalisant : le mien.", "La palanquée suit l’ordinateur le plus prudent.", "n3-deco", "q7"),
          X("On suit celui de Lina, il a un algorithme plus moderne.", "Moderne ou pas, on suit celui qui protège le plus.", "n3-deco"),
          X("Chacun suit le sien, et on se retrouve en surface.", "On ne sépare pas la palanquée : on suit le plus pénalisant, ensemble.", "n3-deco") ] },
      q7: { depth: 6, air: 60, scene: "Palier à 6 m. Il reste 8 minutes. L’eau est à 14 °C.", st: { z: "palier", ev: { k: "cold", who: "lina" }, fx: ["cold"], boss: "near" }, who: "lina", text: "Elle te montre son manomètre : 40 bar. Elle grelotte.", q: "Que faites-vous ?",
        choices: [
          X("On abrège le palier : le froid, c’est dangereux aussi.", "Sauter des paliers obligatoires, c’est l’accident de désaturation assuré. On gère le froid autrement.", "n3-deco"),
          O("On reste collés, je lui donne mon octopus si besoin, et on lance le parachute.", "Le palier se fait en entier. On partage l’air si besoin, on se signale au bateau et on se serre contre le froid.", "n3-deco", "q8"),
          X("Elle remonte seule pour se réchauffer, je finis le palier.", "On ne laisse jamais un équipier remonter seul, surtout avec des paliers à faire.", "n3-autonomie") ] },
      q8: { depth: 0, air: 45, scene: "Sur le bateau, vingt minutes plus tard.", st: { z: "deck", ev: { k: "unwell", who: "lina" } }, who: "lina", text: "J’ai des démangeaisons sur le ventre, et des marbrures violettes.", q: "Que fais-tu ?",
        choices: [
          X("Je lui passe de la crème : c’est sûrement une allergie.", "Après une plongée profonde, des marbrures, c’est un accident de désaturation cutané : on le traite comme tel.", "n3-accidents"),
          O("Oxygène tout de suite, je préviens Odile qui alerte le CROSS.", "Marbrures = accident de désaturation possible : oxygène à 15 L/min, alerte, eau plate à boire si elle est consciente.", "n3-accidents", "end"),
          X("On attend de voir si ça passe d’ici le retour au port.", "Plus on attend, plus les séquelles sont possibles. Oxygène et alerte, sans attendre.", "n3-accidents") ] },
      end: { depth: 55, end: true, boss: "n3", title: "Le congre sort de l’épave", text: "Lina va bien, l’oxygène a fait son effet. La semaine suivante, tu retournes à l’épave. Le congre sort sa tête grise : il veut voir si tu as gardé la tête froide.",
        learn: ["Règle des tiers à grande profondeur.", "Narcose : on remonte de quelques mètres.", "Débit continu : 2e premier étage, on ferme, on remonte.", "Marbrures : oxygène et alerte."] }
    }
  });

  /* ---------- Initiateur : la séance de l'île ---------- */
  Q("boss-e1", {
    title: "La séance de l’île", sub: "Ta séance d’initiateur dans le lagon : trois élèves, un embout perdu, un élève qui file… et une raie qui observe chaque geste.",
    site: "mer", roleK: "init", role: "Initiateur (E1)", lim: 6, xp: 120,
    cast: { helene: "Hélène, monitrice responsable", lea: "Léa, élève", tom: "Tom, élève", noe: "Noé, élève, 14 ans" },
    bossIntro: "Une raie manta tourne autour de l’île. Prouve que tu sais préparer, conduire et sécuriser une séance.",
    epilogue: "La raie t’effleure d’un battement d’aile et repart vers le large. Hélène te serre la main : « Tu enseignes, maintenant. »",
    nodes: {
      q1: { depth: 0, scene: "Bord du lagon, 9 h. L’eau est turquoise.", st: { z: "beach" }, talk: [["helene", "Trois élèves, un objectif : lâcher et reprendre l’embout. Je te regarde faire."], ["noe", "On va voir la raie ?"]], q: "Comment prépares-tu ta séance ?",
        choices: [
          X("Je montre directement l’exercice à 6 m, ils comprendront en voyant.", "Une séance se prépare : objectif, démonstration en surface, consignes de sécurité, lieu adapté.", "e1-cours"),
          O("Objectif clair, démo en surface, consignes et signes révisés, lieu à 2-3 m.", "On annonce l’objectif, on montre d’abord à la surface, on revoit les signes et on choisit une profondeur faible.", "e1-cours", "q2"),
          X("Je laisse Noé, le plus à l’aise, montrer aux autres.", "La démonstration, c’est toi : un élève peut montrer une erreur.", "e1-cours") ] },
      q2: { depth: 2, scene: "2 m, à genoux sur le sable, en arc de cercle face à toi.", st: { a: { me: { p: "kneel" } } }, q: "Comment présentes-tu le geste ?",
        choices: [
          X("Vite, une fois, puis chacun essaie en même temps.", "Lentement, en décomposant, puis un par un : tu ne peux surveiller qu’un élève à la fois de près.", "e1-apprendre"),
          O("Lentement, en décomposant, puis chacun à son tour, face à moi.", "Démonstration lente et décomposée, puis l’essai de chacun sous ton regard.", "e1-apprendre", "q3"),
          X("Je l’explique avec mon ardoise, sans le montrer.", "Le geste se montre : les élèves imitent ce qu’ils voient.", "e1-apprendre") ] },
      q3: { depth: 2, scene: "Léa lâche l’embout… et ne le retrouve plus. Elle tâtonne derrière son épaule.", st: { ev: { k: "mask", who: "lea" } }, q: "Que fais-tu ?",
        choices: [
          O("Je lui présente l’embout devant la bouche, en la regardant dans les yeux.", "On reste calme, on lui redonne l’embout, puis on lui remontre le balayage du bras.", "e1-exercices", "q4", { say: ["lea", "Ouf… Merci."] }),
          X("Je la remonte tout de suite en surface.", "À 2 m, le plus simple et le plus sûr : lui présenter l’embout. Remonter une élève sans air est un risque inutile.", "e1-exercices", "q3x"),
          X("Je lui fais signe de chercher encore, elle doit apprendre.", "Une élève sans air n’apprend rien : on lui redonne l’embout d’abord.", "e1-exercices") ] },
      q3x: { depth: 0, alt: true, scene: "En surface. Léa tousse. Tom et Noé sont seuls au fond.", st: { z: "surf", ev: { k: "lost", who: "noe" } }, q: "Que fais-tu ?",
        choices: [
          X("Je reste avec Léa et j’attends qu’ils remontent.", "Deux élèves seuls au fond, c’est inacceptable. Léa reste avec quelqu’un en surface et tu redescends.", "e1-cadre"),
          O("Je confie Léa à Hélène et je redescends tout de suite vers Tom et Noé.", "Ton groupe ne reste jamais seul. On confie l’élève en surface et on rejoint les autres.", "e1-cadre", "q4"),
          X("Je leur fais signe de remonter depuis la surface.", "Ils ne te voient pas depuis le fond. On redescend les chercher.", "e1-cadre") ] },
      q4: { depth: 2, scene: "Tom monte doucement, sans s’en rendre compte : déjà 1 m au-dessus de vous.", st: { ev: { k: "rise", who: "tom" } }, q: "Que fais-tu ?",
        choices: [
          X("Je le laisse : à 2 m, ce n’est pas grave.", "Une montée incontrôlée, même faible, c’est une habitude dangereuse. On le stabilise.", "e1-exercices"),
          X("Je lui fais signe de descendre depuis ma place.", "Il ne te regarde pas. On va le chercher et on l’aide à purger.", "e1-exercices"),
          O("Je le rattrape par la sangle et je l’aide à purger son gilet.", "On reste proche de ses élèves pour les rattraper. On corrige, puis on reprend l’exercice.", "e1-exercices", "q5") ] },
      q5: { depth: 3, scene: "Au loin, une ombre noire glisse : la raie. Noé la montre du doigt.", st: { boss: "near", ev: { k: "animal" }, cap: "La raie des îles" }, who: "noe", text: "On va la voir ? Elle est vers le tombant, à 15 m !", q: "Que réponds-tu ?",
        choices: [
          O("Non : on reste à 3 m, on la regarde d’ici, c’est la séance.", "Tu enseignes jusqu’à 6 m, avec un objectif précis. On profite du spectacle sans quitter le cadre.", "e1-cadre", "q6", { say: ["noe", "D’accord… elle est quand même magnifique."] }),
          X("Oui, rapidement, juste pour une photo.", "Un initiateur intervient jusqu’à 6 m. Et un élève de 14 ans a ses propres limites de profondeur.", "e1-cadre"),
          X("Oui, mais seulement Noé, il est le plus à l’aise.", "On ne sépare pas le groupe et on ne sort pas du cadre de la séance.", "e1-cadre") ] },
      q6: { depth: 3, scene: "Vingt minutes. Léa a les lèvres bleues et grelotte.", st: { ev: { k: "cold", who: "lea" }, fx: ["cold"] }, q: "Que fais-tu ?",
        choices: [
          X("Encore cinq minutes : l’exercice est presque réussi.", "Le froid fatigue et peut faire paniquer. La séance s’arrête.", "e1-public"),
          O("On arrête la séance et on remonte tous ensemble.", "Un élève qui a froid, c’est la fin de la séance pour tout le groupe.", "e1-public", "q7"),
          X("Léa remonte seule, on continue sans elle.", "Un élève ne remonte jamais seul : on remonte ensemble.", "e1-cadre") ] },
      q7: { depth: 0, scene: "Sur la plage, au chaud dans les serviettes.", st: { z: "beach" }, who: "helene", text: "Comment tu termines ta séance ?", q: "Ton débriefing ?",
        choices: [
          X("Je dis qui a réussi et qui a raté, en public.", "On parle à chacun avec bienveillance, sans humilier. Ce qui va, ce qu’on améliore.", "e1-cours"),
          O("Ce qui a réussi, ce qu’on reverra, et je fais parler chacun.", "Débriefing positif, concret, où chaque élève s’exprime : c’est là qu’on apprend.", "e1-cours", "end"),
          X("Je n’en fais pas : ils étaient fatigués.", "Le débriefing fait partie de la séance, même court.", "e1-cours") ] },
      end: { depth: 6, end: true, boss: "e1", title: "La raie s’approche", text: "Le lendemain, la raie revient tourner autour de l’île. Hélène te fait signe : à toi de prouver que tu sais enseigner.",
        learn: ["Objectif, démo en surface, consignes, faible profondeur.", "Démonstration lente, puis chacun son tour.", "On reste proche pour rattraper.", "Un élève a froid : fin de séance."] }
    }
  });

  /* ---------- N4 : les barracudas du large ---------- */
  const airRescue = {
    time: 34, m: "n4-assistance",
    e: "Panne d’air : le guide donne son octopus tout de suite, tient le plongeur par la sangle, prévient le reste de la palanquée et remonte à vitesse contrôlée en gérant les deux gilets. Il garde un œil sur les autres plongeurs pendant toute la remontée.",
    steps: [
      { t: "Lui présenter mon octopus", ok: "Max respire. Il s’accroche à ton bras." },
      { t: "Le tenir par la sangle de son gilet", ok: "Vous êtes liés." },
      { t: "Faire signe à Ana et Léo : on remonte, collés à moi", ok: "Ana et Léo se placent à ta hauteur." },
      { t: "Remonter en gérant nos deux gilets", asc: 1 } ],
    traps: [
      { t: "Le confier à Léo et finir la plongée avec Ana", e: "Le guide garde le plongeur en difficulté : c’est sa responsabilité, et la plongée s’arrête pour tous." },
      { t: "Lui donner mon détendeur principal et prendre l’octopus", e: "Ça marche aussi en théorie, mais ici ton octopus est prêt : on le donne, c’est plus rapide." },
      { t: "Lâcher mon lest pour remonter plus vite", e: "Une remontée incontrôlée à deux : accident de désaturation et surpression pulmonaire assurés." } ]
  };
  Q("boss-n4", {
    title: "Les barracudas du large", sub: "Tu guides trois N2 vers le banc de barracudas, 35 m. Air, narcose, panne d’air en direct : garde toute ta palanquée en sécurité.",
    site: "mer", roleK: "gp", role: "Guide de palanquée (N4)", lim: 40, xp: 150,
    cast: { claire: "Claire, directrice de plongée", ana: "Ana, N2", leo: "Léo, N2", max: "Max, N2" },
    bossIntro: "Un banc de barracudas tourne autour de ta palanquée. Rôle du guide, gestion de l’air, assistance : garde tout le monde en sécurité.",
    epilogue: "Le banc s’écarte et file vers le large. Claire te tape dans le dos : « Tes plongeurs sont rentrés souriants. C’est ça, un guide. »",
    nodes: {
      q1: { depth: 0, scene: "Sur le bateau. Claire te confie trois N2.", st: { z: "deck", props: ["slate"] }, talk: [["claire", "Le banc de barracudas, 35 m maxi, 40 minutes."], ["max", "Moi, je consomme beaucoup, je préviens…"]], q: "Ton briefing contient…",
        choices: [
          X("Le site et les poissons à voir, le reste ils le connaissent.", "Un briefing de guide : paramètres, air, signes, conduite en cas de perte, ordre dans la palanquée.", "n4-guide"),
          O("Paramètres, repères d’air, signes, conduite si on se perd, place de chacun.", "Tout ce qui permet à la palanquée de réagir sans hésiter. Et Max sera près de toi.", "n4-guide", "q2"),
          X("Juste l’heure de sortie : ce sont des N2 autonomes.", "Encadrés à 35 m, ils dépendent de ton briefing.", "n4-guide") ] },
      q2: { depth: 35, scene: "35 m. Le banc arrive, des centaines de barracudas en spirale.", st: { boss: "near", ev: { k: "animal" }, cap: "Le banc de barracudas" }, q: "Où places-tu ta palanquée ?",
        choices: [
          X("Devant toi, pour qu’ils voient mieux le banc.", "Tu dois voir tes plongeurs, et eux te voir : on se place côte à côte, groupés.", "n4-guide"),
          O("Groupés à côté de moi, face au banc, Max à ma droite.", "Une palanquée groupée, visible d’un coup d’œil, le plus consommateur près du guide.", "n4-guide", "q3"),
          X("Chacun se place où il veut, on se retrouve au mouillage.", "Le guide garde sa palanquée groupée en permanence.", "n4-guide") ] },
      q3: { depth: 35, scene: "Vous comparez les manomètres. Ana et Léo : 140 bar. Max : 90 bar.", st: { ev: { k: "gauge", who: "max", bar: 90 } }, q: "Que décides-tu ?",
        choices: [
          SL("On reste encore 5 minutes : le banc est là, Max a encore de la marge.", "Le demi-tour se décide sur le plus consommateur. Max va manquer de marge pour la remontée.", "n4-air", "q4", "late"),
          O("Demi-tour pour toute la palanquée, réglé sur l’air de Max.", "La palanquée se règle sur le plus consommateur : on fait demi-tour pour lui.", "n4-air", "q4", { say: ["max", "Merci… je commençais à stresser."] }),
          X("Max remonte seul, on finit la plongée sans lui.", "On ne laisse jamais un plongeur remonter seul. Toute la palanquée fait demi-tour.", "n4-air") ] },
      q4: { depth: 38, scene: "38 m. Léo a suivi le banc vers le bas. Il rit dans son détendeur.", st: { ev: { k: "narco", who: "leo" }, boss: "near" }, q: "Que fais-tu ?",
        choices: [
          X("Je le laisse, il revient toujours.", "Un plongeur qui descend en riant : narcose probable. On va le chercher.", "n4-physio"),
          O("Je le rejoins, je le prends par le bras et je le remonte de quelques mètres.", "Narcose : on remonte de quelques mètres et elle s’atténue. On reste au contact.", "n4-physio", "q5"),
          X("Je lui fais signe d’arrêter depuis la palanquée.", "Sous narcose, il peut ne pas réagir. On va au contact.", "n4-physio") ] },
      q5: { depth: 25, scene: "25 m, sur le chemin du retour. Max fait le signe : plus d’air.", when: { late: "q5x" }, st: { ev: { k: "air", who: "max" } }, q: "Max n’a plus d’air. Interviens !", inc: 1,
        rescue: Object.assign({}, airRescue, { go: "q6" }) },
      q5x: { depth: 28, cause: "late", inc: 1, scene: "28 m. Max a vidé son bloc plus tôt que prévu : il arrache presque ton octopus.", st: { ev: { k: "air", who: "max" } }, q: "Max n’a plus d’air, et vous êtes plus profond. Interviens !",
        rescue: Object.assign({}, airRescue, { time: 28, go: "q6" }) },
      q6: { depth: 5, scene: "5 m. Max respire sur ton octopus. Le banc vous a suivis.", st: { z: "palier", boss: "near", ok: { k: "palier" } }, q: "Pendant le palier ?",
        choices: [
          X("Je tiens Max, Ana et Léo se débrouillent à côté.", "Le guide reste responsable de tous : il garde Ana et Léo dans son champ de vision.", "n4-guide"),
          O("Je tiens Max, je garde Ana et Léo collés à moi, je lance le parachute.", "Palier groupé, plongeur assisté tenu, parachute pour signaler votre position au bateau.", "n4-guide", "q7"),
          X("On saute le palier, Max a besoin d’air frais en surface.", "Il respire sur ton octopus : il y a de quoi faire le palier. On ne le saute pas.", "n4-deco") ] },
      q7: { depth: 0, scene: "À bord. Claire t’attend.", st: { z: "deck" }, who: "claire", text: "Raconte-moi.", q: "Que dis-tu à Claire ?",
        choices: [
          X("Rien de spécial : tout s’est bien fini.", "Un incident se raconte toujours au DP : il surveille Max et adapte les plongées suivantes.", "n4-resp"),
          O("La panne d’air de Max à 25 m, la remontée assistée, la narcose de Léo.", "Le DP doit tout savoir : il surveille les plongeurs, donne l’oxygène si besoin, remplit la fiche.", "n4-resp", "end"),
          X("Que Max consomme trop et ne devrait plus plonger profond.", "Le DP a besoin des faits, pas d’un jugement. Raconte ce qui s’est passé.", "n4-resp") ] },
      end: { depth: 35, end: true, boss: "n4", title: "Le banc t’encercle", text: "Le lendemain, le banc revient. Des centaines de barracudas tournent autour de toi : prouve que tu sais guider.",
        learn: ["Briefing complet du guide.", "On se règle sur le plus consommateur.", "Narcose : on remonte de quelques mètres, au contact.", "Panne d’air : octopus, on tient, on remonte, on surveille les autres."] }
    }
  });

  /* ---------- Moniteur : le poisson-lune du large ---------- */
  Q("boss-e2", {
    title: "Le poisson-lune du large", sub: "Ta séance de moniteur en mer avec deux élèves N1 : exercice, validation, courant qui se lève, sinus en surface… sous l’œil d’un géant.",
    site: "mer", roleK: "mon", role: "Moniteur (E2)", lim: 20, xp: 150,
    cast: { bastien: "Bastien, directeur de plongée", clara: "Clara, élève N1", yanis: "Yanis, élève N1" },
    bossIntro: "Un poisson-lune immense observe ta séance. Objectif, démonstration, sécurité : enseigne comme un pro.",
    epilogue: "Le poisson-lune repart vers le large. Bastien sourit : « Tu as parcouru toute l’appli. Bravo, moniteur. »",
    nodes: {
      q1: { depth: 0, scene: "Préparation de la séance, sur le pont.", st: { z: "deck", props: ["slate"] }, talk: [["clara", "Aujourd’hui on fait quoi ?"], ["yanis", "J’ai un peu peur de lâcher l’embout…"]], q: "Comment construis-tu la séance ?",
        choices: [
          X("Je fais tout l’exercice à 12 m, ils iront plus vite.", "On commence là où l’élève est en sécurité : faible profondeur, puis on progresse.", "e2-seance"),
          O("Objectif, démo en surface, exercice à 6 m, puis petite exploration.", "Une séance progressive, avec un objectif clair et le plaisir à la fin.", "e2-seance", "q2", { say: ["yanis", "Ok, si on commence doucement…"] }),
          X("On improvise selon la météo en arrivant au fond.", "Une séance se prépare : objectif, déroulé, sécurité.", "e2-seance") ] },
      q2: { depth: 0, scene: "Avant de partir.", st: { z: "deck" }, who: "bastien", text: "Bastien attend ta demande avant le départ.", q: "Que lui dis-tu ?",
        choices: [
          O("Clara et Yanis, exercices de 6 m, 40 minutes : tu valides le site, les paramètres et l’heure de retour ?", "C’est le DP qui fixe les paramètres de la plongée : le moniteur lui donne son besoin (palanquée, séance) et applique ce que le DP décide.", "e2-orga", "q3"),
          X("On va juste à côté, je te fais signe en remontant.", "Le DP a besoin de ton besoin précis pour fixer les paramètres et la fiche de sécurité.", "e2-orga"),
          X("Rien : je suis moniteur, je gère.", "Même moniteur, on travaille dans le cadre fixé par le DP.", "e2-orga") ] },
      q3: { depth: 6, scene: "6 m, à genoux sur le sable. Clara lâche l’embout et ne le retrouve plus.", st: { ev: { k: "mask", who: "clara" }, boss: "far", a: { me: { p: "kneel" } } }, q: "Que fais-tu ?",
        choices: [
          X("Je la laisse chercher : c’est l’exercice.", "Une élève sans air ne doit pas chercher longtemps. On lui redonne l’embout.", "e2-n1mer"),
          O("Je lui présente l’embout, puis je refais la démo du balayage du bras.", "On sécurise d’abord, puis on corrige le geste.", "e2-n1mer", "q4"),
          X("Je la remonte en surface pour lui expliquer.", "À 6 m, on peut lui redonner l’embout sur place, sans remontée inutile.", "e2-n1mer") ] },
      q4: { depth: 6, scene: "Du coin de l’œil, tu vois Yanis qui monte doucement, à 4 m déjà.", st: { ev: { k: "rise", who: "yanis" } }, q: "Que fais-tu ?",
        choices: [
          X("Je finis avec Clara, puis je m’occupe de Yanis.", "Une montée incontrôlée se rattrape tout de suite. Et on ne laisse pas Clara seule : on y va ensemble.", "e2-securite", "q4bad"),
          O("Je prends Clara avec moi et je rattrape Yanis.", "On ne laisse aucun élève seul, ni celui qui monte, ni celle qui reste.", "e2-securite", "q5"),
          X("Je lui fais de grands signes pour qu’il redescende.", "Il ne te regarde pas : on va le chercher, avec Clara.", "e2-securite") ] },
      q4bad: { end: true, bad: true, depth: 0, title: "Yanis en surface", text: "Yanis est arrivé seul en surface, essoufflé. Bastien l’a récupéré, inquiet.", why: "Un élève qui monte se rattrape immédiatement, en gardant l’autre avec soi.", retry: "q4",
        learn: ["On surveille tous ses élèves.", "On ne laisse personne seul."] },
      q5: { depth: 6, scene: "Fin des exercices. Clara a réussi deux fois sur trois.", st: { ev: { k: "calc", who: "me" }, props: ["slate"] }, q: "Tu valides la compétence ?",
        choices: [
          X("Oui : deux sur trois, c’est la majorité.", "Valider, c’est constater que la compétence est acquise et reproductible.", "e2-evaluer"),
          O("Pas encore : on la refera à la prochaine séance, et je la note en progrès.", "Une compétence se valide quand elle est maîtrisée de façon fiable. On encourage et on reprogramme.", "e2-evaluer", "q6"),
          X("Non, et je lui dis qu’elle n’est pas prête pour le N1.", "On reste positif : ce qu’elle a réussi, ce qu’on va retravailler.", "e2-evaluer") ] },
      q6: { depth: 12, scene: "Petite exploration à 12 m. Le courant monte. Clara respire vite et fort.", st: { fx: ["current"], ev: { k: "breath", who: "clara" }, boss: "near" }, q: "Que fais-tu ?",
        choices: [
          O("Je la prends au contact, on s’abrite derrière le relief et on fait demi-tour.", "Contact, abri du courant, expiration calme, et on écourte : l’essoufflement passe.", "e2-incidents", "q7"),
          X("On palme fort tous les trois pour sortir du courant.", "Palmer fort aggrave l’essoufflement. On s’abrite et on repart avec le courant.", "e2-incidents"),
          X("On remonte vite en surface pour qu’elle respire.", "Remonter vite un plongeur essoufflé, c’est risquer la surpression pulmonaire.", "e2-incidents") ] },
      q7: { depth: 3, scene: "Palier de sécurité. Le poisson-lune passe juste sous vous, immense.", st: { z: "palier", boss: "near", ev: { k: "animal" }, cap: "Le poisson-lune" }, who: "yanis", text: "Il est énorme ! On descend le voir ?", q: "Que réponds-tu ?",
        choices: [
          X("Oui, vite, il va partir.", "On ne redescend pas pendant le palier : profil en yo-yo, mauvais pour la décompression.", "deco"),
          O("Non : on termine le palier et on le regarde d’ici.", "On profite du spectacle sans casser le palier.", "deco", "q8", { say: ["yanis", "Ok… il nous regarde, en plus !"] }),
          X("Toi oui, Clara et moi on t’attend ici.", "On ne sépare pas la palanquée, et pas de yo-yo au palier.", "e2-securite") ] },
      q8: { depth: 0, scene: "À bord.", st: { z: "deck", ev: { k: "unwell", who: "yanis" } }, who: "yanis", text: "J’ai mal au front, au-dessus des yeux.", q: "Que fais-tu ?",
        choices: [
          X("Je lui donne un antidouleur de ma trousse personnelle.", "On ne donne pas de médicament. On évalue et on prévient le DP.", "e2-incidents"),
          O("Barotraumatisme du sinus probable : il ne replonge pas et je préviens Bastien.", "Douleur au front après la plongée : sinus. Pas de nouvelle plongée, avis médical si ça persiste.", "e2-incidents", "end"),
          X("Rien : ça passera avant la plongée de cet après-midi.", "Un sinus douloureux interdit de replonger. On prévient le DP.", "e2-incidents") ] },
      end: { depth: 20, end: true, boss: "e2", title: "Le géant observe", text: "La semaine suivante, le poisson-lune revient, immense et calme. Il tourne autour de toi : montre-lui le moniteur que tu es devenu.",
        learn: ["Séance progressive, objectif clair.", "On annonce sa palanquée au DP.", "On valide une compétence acquise de façon fiable.", "Sinus douloureux : pas de nouvelle plongée."] }
    }
  });
})();
