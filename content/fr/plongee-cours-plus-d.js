/* =====================================================================
   Abysse Academy 2.45 · contenu FR · Mises en situation complémentaires
   Un cours qui traite plusieurs sujets distincts reçoit une 2e situation
   pour le sujet que la première ne montre pas (voir tests/content.test.js).
   ===================================================================== */
(function () {
  "use strict";
  const C = AA.content;
  const air = (v, l) => ({ g: "bar", l: l || "Ton manomètre", v, max: 200, u: "bar", mark: 50 });

  /* ---------- N2 · Accidents : poumons (le cours liste les barotraumatismes cavité par cavité) ---------- */
  C.situ({
    id: "n2-accidents-poumons", m: "accidents", title: "Il a bloqué sa respiration à la remontée",
    ctx: "Plongée encadrée · fond à 12 m · Hugo, N2, et toi · mer calme",
    team: 2, noP: true,
    marks: [{ d: 3, l: "palier de sécurité : 3 m" }],
    steps: [
      { t: 0, d: 12, h: "Un masque qui se remplit", p: "Hugo a pris une vague de panique : son masque s’est rempli d’eau. Il le lâche, il serre les dents et <b>il ne respire plus par la bouche</b>. Tu le vois devenir tout raide.", mood: "warn", hud: [["Hugo", "souffle bloqué", "warn"], air(120)] },
      { t: 1, d: 12, h: "Il file vers la surface", p: "Il donne un coup de palmes et monte, <b>poumons pleins, glotte fermée</b>. Pendant la remontée, l’air de ses poumons se détend : il n’a nulle part où aller.", why: "Mariotte à l’envers : de 12 m à la surface, le volume de l’air est multiplié par 2,2. Si l’air ne peut pas sortir, il déchire le tissu pulmonaire : c’est la <b>surpression pulmonaire</b>.", mood: "bad", hud: [["Volume des poumons", "× 2,2", "bad"]] },
      { t: 1.5, d: 5, h: "Tu le rattrapes", p: "Tu l’attrapes par le gilet, tu lui montres de <b>souffler longuement</b> en laissant des bulles s’échapper. Il expire, le mouvement ralentit, et tu le gardes contre toi.", mood: "warn", hud: [["Hugo", "souffle", "warn"]] },
      { t: 3, d: 3, h: "Remontée lente et palier", p: "Vous finissez de remonter <b>lentement</b>, en soufflant, jusqu’au palier de sécurité. Il ne se plaint de rien, mais tu surveilles son souffle et son regard.", mood: "ok" },
      { t: 9, d: 0, h: "En surface : tu observes", p: "Hugo tousse un peu et dit « j’ai mal quand je respire ». <b>Douleur thoracique, toux, crachat sanglant, troubles neurologiques</b> : ce sont les signes d’une surpression. Tu préviens le DP, oxygène et alerte, sans attendre que « ça passe ».", mood: "bad", hud: [["Signes", "douleur thoracique", "bad"]] }
    ],
    retenir: ["Les <b>poumons</b> sont le barotraumatisme le plus grave : il se produit à la <b>remontée</b>, quand on bloque sa respiration.", "Jamais d’apnée à la remontée : on <b>souffle en continu</b> et on remonte lentement.", "Douleur thoracique, toux, crachat sanglant ou signe neurologique après une plongée : <b>alerte et oxygène</b>, même si « ça va mieux »."],
    defi: ["Pourquoi un plongeur qui panique sans masque risque-t-il surtout sa remontée ?", "Parce qu’il peut <b>bloquer sa respiration</b> et monter vite : l’air de ses poumons se détend, ne peut pas sortir, et abîme le tissu pulmonaire."]
  });

  /* ---------- N2 · Matériel : le gilet (le cours décrit l’inflateur et les purges) ---------- */
  C.situ({
    id: "n2-materiel-gilet", m: "materiel", title: "Le gilet qui gonfle tout seul",
    ctx: "Plongée en mer · 15 m · inflateur du gilet qui reste ouvert",
    team: 2, noP: true,
    steps: [
      { t: 0, d: 15, h: "Un gilet qui prend du volume", p: "Tu es bien stabilisé à 15 m quand ton gilet se met à gonfler <b>sans que tu touches à l’inflateur</b>. Tu sens que tu montes.", mood: "warn", hud: [["Gilet", "gonfle seul", "warn"]] },
      { t: 0.3, d: 12, h: "Tu purges tout de suite", p: "Tu <b>purges</b> par la purge haute, bras levé. Ça ne suffit pas : le gilet se regonfle aussitôt. Tu montes toujours, et l’air qu’il contient se dilate en plus.", why: "Plus tu montes, plus l’air du gilet se dilate : le gilet monte encore plus vite. Il faut couper la source d’air.", mood: "bad", hud: [["Vitesse de remontée", "trop vite", "bad"]] },
      { t: 0.6, d: 9, h: "Tu débranches l’inflateur", p: "Tu <b>débranches le flexible</b> de l’inflateur : l’arrivée d’air s’arrête. Tu purges, tu te rétablis, tu palmes un peu pour te stabiliser. Tu signales à ton binôme.", mood: "ok", hud: [["Arrivée d’air", "coupée", "ok"]] },
      { t: 3, d: 3, h: "Palier et fin de plongée", p: "Vous remontez calmement à la bouche, en régulant votre flottabilité aux <b>purges</b>, jusqu’au palier de sécurité. La plongée est terminée : on ne reprend pas avec un gilet suspect.", mood: "ok" },
      { t: 12, d: 0, h: "Après", p: "À bord, tu rinces ton gilet à l’eau douce et tu le montres au responsable du matériel. <b>On ne replonge pas avec avant révision.</b>", mood: "ok" }
    ],
    retenir: ["Le gilet se gonfle au direct system (inflateur) et se vide aux <b>purges haute et basse</b>.", "Inflateur bloqué : purger, puis <b>débrancher le flexible</b> pour couper l’air.", "Un gilet qui fuit ou qui gonfle seul : on signale, on remonte sous contrôle, et on fait réviser."],
    defi: ["Ton gilet gonfle seul et tes purges ne suffisent pas. Quel geste coupe la source du problème ?", "Débrancher le flexible de l’inflateur : sans arrivée d’air, tu retrouves le contrôle de ta flottabilité avec les purges."]
  });

  /* ---------- N2 · Loi de Mariotte (approfondir) : la consommation ---------- */
  C.situ({
    id: "n2-mariotte-autonomie", m: "mariotte", tab: "approfondir", title: "Combien de temps à 30 m ?",
    ctx: "Préparation d’une plongée à 30 m · bloc de 15 L gonflé à 200 bar · réserve de 50 bar",
    team: 2, shore: true, noP: true,
    steps: [
      { t: 0, d: 0, h: "L’air utilisable", p: "Bloc de 15 L à 200 bar. On <b>déduit la réserve avant de diviser</b> : 200 − 50 = 150 bar utilisables. Volume : 15 × 150 = <b>2 250 L</b>.", hud: [["Bloc", "15 L · 200 bar"], ["Utilisable", "2 250 L"]] },
      { t: 1, d: 0, h: "Ta consommation au fond", p: "À 30 m, la pression absolue est de 4 bar. Avec 20 L/min en surface, tu consommes <b>20 × 4 = 80 L/min</b> au fond.", why: "Mariotte : à 4 bar, chaque inspiration contient 4 fois plus de matière. La consommation est multipliée par la pression absolue.", hud: [["P abs", "4 bar"], ["Conso", "80 L/min"]] },
      { t: 2, d: 0, h: "Le temps théorique", p: "2 250 ÷ 80 = 28,1 : on arrondit <b>vers le bas</b>, soit <b>28 min</b> au fond, au maximum, sans compter la descente ni la remontée.", hud: [["Autonomie", "28 min"]] },
      { t: 3, d: 0, h: "Et si la plongée est fatigante ?", p: "Courant, froid, stress : ta consommation de surface passe à 30 L/min. Au fond : 30 × 4 = 120 L/min, et 2 250 ÷ 120 = 18,7, soit <b>18 min</b>. L’autonomie calculée est un <b>maximum théorique</b>.", mood: "warn", hud: [["Conso", "120 L/min", "warn"], ["Autonomie", "18 min", "warn"]] }
    ],
    retenir: ["Conso à la profondeur = conso de surface × pression absolue.", "On déduit la <b>réserve</b> avant de diviser, et on arrondit vers le <b>bas</b>.", "L’effort, le froid et le stress augmentent la consommation : on garde toujours une marge."],
    defi: ["Même bloc, même réserve, mais à 20 m avec 20 L/min : combien de minutes ?", "À 20 m, P abs = 3 bar, conso = 60 L/min : 2 250 ÷ 60 = 37,5, soit <b>37 min</b>."]
  });

  /* ---------- N2 · Environnement (approfondir) : ce qui pique ---------- */
  C.situ({
    id: "n2-environnement-pique", m: "environnement", tab: "approfondir", title: "Une vive sous la main",
    ctx: "Plongée sur fond de sable en Méditerranée · 10 m · visibilité correcte",
    team: 2, noP: true,
    steps: [
      { t: 0, d: 10, h: "Un poisson posé sur le sable", p: "Presque invisible, <b>une vive</b> est à moitié enfouie, seule sa tête sort. Elle ressemble à un petit galet.", hud: [["Fond", "sable · 10 m"]] },
      { t: 1, d: 10, h: "Ne pas la toucher", p: "Ton binôme veut la montrer du doigt, tout près. Tu le retiens par le bras : les <b>épines de la nageoire</b> sont venimeuses. « On regarde, on ne touche pas. »", why: "La vive, comme la rascasse, a des épines venimeuses. Un coup de doigt suffit pour une douleur très vive.", mood: "warn" },
      { t: 6, d: 8, h: "Où poser les mains", p: "Pour te stabiliser, tu ne poses <b>rien</b> sur le fond : ni main sur un rocher couvert d’oursins, ni genou sur le sable où se cache un poisson. Tu corriges avec ton gilet, pas avec les mains.", mood: "ok" },
      { t: 12, d: 5, h: "Le bon réflexe", p: "Si quelqu’un est piqué quand même : il le <b>signale</b>, on remonte calmement, on prévient le DP. On ne plonge pas plus loin avec une douleur qui monte.", mood: "ok" }
    ],
    retenir: ["Rascasse et vive : épines venimeuses. Oursins, méduses, anémones : on ne touche pas.", "Murène : elle ne mord que si on la dérange.", "Règle simple : <b>on regarde, on ne touche pas</b>. Piqûre : on le dit et on remonte, le DP décide."],
    defi: ["Pourquoi vaut-il mieux se stabiliser avec le gilet qu’avec les mains ?", "Parce qu’on pose alors ses mains sur un fond où se cachent <b>vives, oursins, rascasses</b> : le gilet évite la piqûre et protège le milieu."]
  });

  /* ---------- N2 · Ordinateur (approfondir) : panne et palier omis ---------- */
  C.situ({
    id: "n2-ordi-panne", m: "n2-ordi", tab: "approfondir", title: "Ton ordinateur s’éteint à 20 m",
    ctx: "Plongée sur tombant · 20 m · tu plonges avec Zoé, avec un ordinateur chacun",
    team: 2, noP: true,
    marks: [{ d: 3, l: "palier de sécurité : 3 m" }],
    steps: [
      { t: 0, d: 20, h: "L’écran est noir", p: "Tu regardes ton ordinateur : plus rien. Aucune profondeur, aucun temps. Tu n’as <b>plus aucune information fiable</b> sur ta décompression.", mood: "bad", hud: [["Ordinateur", "éteint", "bad"]] },
      { t: 0.5, d: 20, h: "Tu le signales", p: "Tu fais signe à Zoé : « problème » et tu montres ton poignet. Vous aviez le <b>même profil</b> depuis le début de la plongée. Son ordinateur sert désormais pour deux.", mood: "warn", hud: [["Ordinateur de Zoé", "OK", "ok"]] },
      { t: 2, d: 12, h: "Tu remontes lentement", p: "Tu suis les indications de son ordinateur, à son rythme, <b>tout près d’elle</b>. Tu remontes lentement : le but n’est plus de profiter, c’est de rentrer proprement.", mood: "ok" },
      { t: 6, d: 3, h: "Un palier plus long", p: "Au palier de sécurité, vous restez <b>plus longtemps</b> que prévu, par prudence. Tu ne cherches pas à gagner du temps sur ta décompression.", mood: "ok" },
      { t: 14, d: 0, h: "Après la plongée", p: "Tu préviens le DP. Tu ne replonges pas ce jour-là avec un ordinateur douteux. Pour reprendre, suis la procédure du club : le délai avant de replonger avec un autre ordinateur se <b>fait valider</b>.", mood: "ok" }
    ],
    retenir: ["Écran éteint ou incohérent : signaler, suivre l’ordinateur d’un équipier ayant eu le <b>même profil</b>, remonter lentement.", "Palier de sécurité <b>allongé</b>, puis rendre compte au DP.", "À valider avec le club : délai avant de replonger avec un nouvel ordinateur."],
    defi: ["Pourquoi suivre l’ordinateur de ton binôme n’est-il valable que si vous avez fait la même plongée ?", "Parce que sa décompression est calculée avec <b>son</b> profil : s’il est resté moins profond que toi, il te laisserait remonter trop tôt."]
  });

  /* ---------- N2 · Décompression (approfondir) : altitude et avion ---------- */
  C.situ({
    id: "n2-deco-altitude", m: "deco", tab: "approfondir", title: "La route du col après la plongée",
    ctx: "Week-end au bord d’un lac de montagne · deux plongées le samedi · retour par un col",
    team: 2, shore: true, noP: true,
    steps: [
      { t: 0, d: 0, h: "Samedi : deux belles plongées", p: "Deux plongées au lac. Les tissus sont encore chargés en azote en fin de journée : <b>ton corps décompresse encore</b> pendant des heures.", hud: [["Plongées du jour", "2"]] },
      { t: 3, d: 0, h: "Dimanche matin : le col", p: "Pour rentrer, la route passe un col haut. Plus tu montes, plus la <b>pression baisse</b> : c’est comme remonter encore après la plongée.", why: "Monter en altitude après une plongée, c’est remonter encore : les micro-bulles résiduelles peuvent grossir.", mood: "warn", hud: [["Pression", "plus basse", "warn"]] },
      { t: 4, d: 0, h: "Tu consultes ton ordinateur", p: "Il affiche un <b>délai avant altitude ou avion</b>. Tu lis la valeur, tu notes l’heure de fin de plongée, tu attends que le délai soit écoulé avant de passer le col.", mood: "ok", hud: [["Délai avion/altitude", "affiché", "ok"]] },
      { t: 6, d: 0, h: "Le même raisonnement pour l’avion", p: "Même logique pour un vol : tu respectes le délai de l’ordinateur, <b>au minimum</b> les recommandations de ta fédération. Tu fais valider le délai précis avec ton moniteur.", mood: "ok" }
    ],
    retenir: ["Altitude et avion = remonter encore après la plongée : la pression baisse.", "On respecte le <b>délai affiché par l’ordinateur</b>, au minimum les recommandations de la fédération.", "À faire valider : délais exacts FFESSM et fabricant."],
    defi: ["Pourquoi attendre avant de monter à un col, alors qu’on est sorti de l’eau ?", "Parce que ton corps <b>décompresse encore</b> : monter en altitude, c’est baisser la pression, comme une remontée supplémentaire."]
  });

  /* ---------- N3 · Plongées particulières : la dérivante ---------- */
  C.situ({
    id: "n3-situ-derivante", m: "n3-speciales", title: "Dérivante : le bateau suit tes bulles",
    ctx: "Passe à fort courant (1 nœud) · palanquée de 3 · guide avec bouée de surface · bateau suiveur",
    team: 3,
    marks: [{ d: 3, l: "palier de sécurité : 3 m" }],
    steps: [
      { t: 0, d: 0, h: "Largage en amont", p: "Le bateau vous dépose <b>en amont</b> du site. Briefing : descente rapide, groupée, palanquée serrée. Le guide tient une <b>bouée de surface</b> qui marquera votre position.", hud: [["Courant", "1 nœud", "warn"]] },
      { t: 2, d: 18, h: "Descente groupée", p: "Vous descendez ensemble, sans traîner : le courant vous emporte déjà. Vous restez au contact, tu surveilles ton binôme et le guide.", mood: "ok", hud: [["Palanquée", "groupée", "ok"]] },
      { t: 15, d: 22, h: "Se laisser porter", p: "Pas besoin de palmer contre le courant : vous <b>vous laissez porter</b>, à profondeur constante, en regardant le fond défiler.", mood: "ok" },
      { t: 30, d: 3, h: "Palier en pleine eau", p: "Le courant continue de vous déplacer. Tu fais ton palier <b>en dérivant</b>, sans repère. Le guide lâche son parachute, <b>le bateau suiveur</b> vient vous chercher.", why: "En pleine eau, sans le fond comme repère, le parachute montre au bateau où vous êtes et protège la remontée.", mood: "ok", hud: [["Parachute", "déployé", "ok"]] },
      { t: 35, d: 0, h: "À bord", p: "Le bateau vous récupère. Chacun annonce profondeur et durée au DP. Pas besoin de remonter à la palme : le bateau est là.", mood: "ok" }
    ],
    retenir: ["Dérivante : on se laisse porter, le bateau suit les bulles ou la bouée du guide.", "Descente rapide et groupée, palanquée serrée, parachute <b>obligatoire</b> pour la remontée en pleine eau.", "Palier en dérivant, sans repère : on reste près du guide."],
    defi: ["Pourquoi le guide garde-t-il une bouée de surface en dérivante ?", "Pour <b>marquer la position</b> de la palanquée : le bateau suit la bouée et vous récupère à la sortie."]
  });
})();
