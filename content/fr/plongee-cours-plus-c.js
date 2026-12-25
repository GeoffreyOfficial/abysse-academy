/* =====================================================================
   Abysse Academy 2.21 · contenu FR · Mises en situation (fin)
   E1 (initiateur) et E2 : une séance animée pour chaque cours.
   ===================================================================== */
(function () {
  "use strict";
  const C = AA.content;
  const air = (v, l) => ({ g: "bar", l: l || "Manomètre de l’élève", v, max: 200, u: "bar", mark: 50 });

  /* ---------- E1 · initiateur ---------- */
  C.situ({
    id: "e1-situ-role", m: "e2-role", title: "Première séance comme initiateur",
    ctx: "Piscine du club · 2 élèves débutants · fosse de 4 m · un moniteur responsable sur le bord", team: 3, shore: true, noP: true,
    marks: [{ d: 4, l: "fond de la fosse : 4 m" }],
    steps: [
      { t: 0, d: 0, h: "Avant d’entrer dans l’eau", p: "Le moniteur responsable t’a confié deux élèves. Tu vérifies leur matériel et tu leur expliques l’objectif : <b>respirer sur le détendeur, puis descendre à 2 m</b>." },
      { t: 8, d: 1, h: "Tu montres d’abord", p: "Tu fais le geste lentement, face à eux, puis tu les fais essayer. Tu restes à portée de bras : c’est toi qui assures leur sécurité.", mood: "ok" },
      { t: 15, d: 2, h: "Un élève veut aller au fond", p: "Il te montre la fosse à 4 m. Ce n’est pas l’objectif du jour : tu refuses par signe. Ton rôle n’est pas de faire plaisir, c’est de <b>faire progresser sans risque</b>.", mood: "warn" },
      { t: 30, d: 0, h: "Retour au bord", p: "Tu fais un court bilan avec chaque élève et tu rends compte au moniteur responsable.", mood: "ok" }
    ],
    retenir: ["L’initiateur enseigne en milieu protégé, dans un cadre fixé par le club.", "Il assure la sécurité de ses élèves avant tout.", "Il suit l’objectif de la séance et rend compte."]
  });
  C.situ({
    id: "e1-situ-peda", m: "e2-peda", title: "Apprendre le lâcher-reprise d’embout",
    ctx: "Piscine · 1 élève · objectif : lâcher puis reprendre l’embout calmement", team: 2, shore: true, noP: true,
    steps: [
      { t: 0, d: 0, h: "Expliquer", p: "Au bord, en une minute : « Tu souffles doucement en continu, tu reprends l’embout, tu souffles pour le vider. » <b>Une seule consigne à la fois</b>." },
      { t: 3, d: 1, h: "Montrer", p: "Tu fais le geste face à l’élève, lentement, en exagérant le petit filet de bulles.", mood: "ok" },
      { t: 6, d: 1, h: "Faire faire", p: "Il essaie… et bloque sa respiration. Tu ne cries pas « non » : tu lui montres à nouveau le filet de bulles.", mood: "warn" },
      { t: 10, d: 1.5, h: "Corriger et répéter", p: "Deuxième, troisième essai : c’est bon. Tu le félicites tout de suite par le signe OK appuyé.", mood: "ok" },
      { t: 15, d: 0, h: "Vérifier", p: "En surface, tu lui demandes : « Pourquoi on souffle ? » Il répond : « Pour ne jamais bloquer ma respiration. » C’est acquis.", mood: "ok" }
    ],
    retenir: ["Expliquer → Montrer → Faire faire → Corriger → Vérifier.", "Une consigne à la fois, un geste à la fois.", "Féliciter vite ce qui est réussi."]
  });
  C.situ({
    id: "e1-situ-seance", m: "e2-seance", title: "Une séance de 45 minutes",
    ctx: "Piscine · 3 élèves N1 en formation · objectif : le vidage de masque", team: 3, shore: true, noP: true,
    steps: [
      { t: 0, d: 0, h: "Briefing", p: "Objectif, déroulé, signes utilisés, consignes de sécurité. Tu demandes : « Qui a un souci d’oreilles aujourd’hui ? »" },
      { t: 5, d: 1, h: "Échauffement", p: "Respiration sur le détendeur et petits déplacements : les élèves se mettent en confiance.", mood: "ok" },
      { t: 12, d: 2, h: "Cœur de séance", p: "Masque à moitié rempli, puis plein, puis retiré. Tu ne passes à l’étape suivante que si la précédente est réussie.", mood: "ok" },
      { t: 30, d: 2, h: "Une élève a froid", p: "Elle frissonne. Tu raccourcis la séance : l’objectif s’adapte à l’élève, pas l’inverse.", mood: "warn" },
      { t: 38, d: 0, h: "Débriefing", p: "Ce qui est acquis, ce qui reste à travailler, et l’objectif de la prochaine fois. Tu notes tout dans le livret.", mood: "ok" }
    ],
    retenir: ["Avant : objectif, matériel, briefing.", "Pendant : progression par étapes, sécurité, adaptation.", "Après : débriefing et suivi écrit."]
  });
  C.situ({
    id: "e1-situ-secu", m: "e2-secu", title: "Baptême d’une adulte inquiète",
    ctx: "Piscine · baptême · une adulte un peu stressée · fosse jusqu’à 4 m", team: 2, shore: true, noP: true,
    steps: [
      { t: 0, d: 0, h: "Accueil", p: "Tu poses quelques questions simples sur sa santé : rhume ? opération récente ? Rien de gênant. Tu expliques <b>trois choses seulement</b> : respirer, équilibrer, les signes OK et « ça ne va pas »." },
      { t: 5, d: 1, h: "Tu la tiens", p: "Tu la tiens par le gilet, face à elle, à hauteur des yeux. Elle respire vite : tu lui montres de souffler longtemps.", mood: "warn" },
      { t: 9, d: 2, h: "Oreilles", p: "Elle montre ses oreilles. Tu remontes d’un mètre, elle équilibre, puis vous redescendez doucement.", mood: "warn" },
      { t: 14, d: 3, h: "Elle sourit", p: "Elle regarde autour d’elle, respire calmement. Tu restes au même endroit : un baptême réussi, c’est <b>un plaisir sans contrainte</b>.", mood: "ok" },
      { t: 20, d: 0, h: "Sortie", p: "Remontée lente, toujours tenue. En surface, tu gonfles son gilet avant de la lâcher.", mood: "ok" }
    ],
    retenir: ["Peu de consignes, beaucoup de présence.", "Toujours tenir le baptisé, à portée de main.", "Oreilles : remonter un peu, jamais forcer."]
  });
  C.situ({
    id: "e1-situ-com", m: "e2-com", title: "Un signe mal compris",
    ctx: "Fosse · 2 élèves · lumière de face · exercice de stabilisation", team: 3, shore: true, noP: true,
    steps: [
      { t: 0, d: 0, h: "Briefing des signes", p: "Tu revois OK, « ça ne va pas », « monte », « stop ». Chaque signe appelle une réponse : OK → OK." },
      { t: 6, d: 3, h: "Pas de réponse", p: "Tu fais « OK ? » à Léa : elle ne répond pas. Tu te places <b>face à elle, à sa hauteur</b>, dans la lumière, et tu refais le signe.", mood: "warn" },
      { t: 7, d: 3, h: "Elle répond « ça ne va pas »", p: "Elle montre son masque qui prend l’eau. Tu lui montres le geste de vidage, elle le fait, puis te répond OK.", mood: "ok" },
      { t: 20, d: 0, h: "En surface, encourager", p: "« Tu as bien réagi en me prévenant. » Un encouragement précis motive plus qu’un « c’est bien » général.", mood: "ok" }
    ],
    retenir: ["Un signe demande toujours une réponse.", "Face à l’élève, à sa hauteur, dans la lumière.", "Encourager avec des mots précis."]
  });
  C.situ({
    id: "e1-situ-cursus", m: "e1-cursus", title: "Où en est Tom dans son N1 ?",
    ctx: "Salle du club · fin de saison · livret de formation N1 de Tom", noT: true,
    steps: [
      { t: 0, d: 0, h: "Lire le livret", p: "Tom a validé : respiration, vidage de masque, palmage, signes. Il lui manque <b>le lâcher-reprise d’embout</b> et la remontée sur l’octopus d’un camarade." },
      { t: 1, d: 0, h: "Choisir l’ordre", p: "On ne travaille pas l’octopus avant que le lâcher-reprise soit sûr : chaque compétence s’appuie sur la précédente.", mood: "ok" },
      { t: 2, d: 0, h: "Tom veut aller en mer", p: "Il pousse pour partir. Tu lui expliques que les compétences doivent être <b>acquises en piscine</b> avant de les refaire en mer.", mood: "warn" },
      { t: 3, d: 0, h: "Plan des deux séances", p: "Séance 1 : lâcher-reprise. Séance 2 : octopus puis révision. Tu le notes dans le livret.", mood: "ok" }
    ],
    retenir: ["Connaître la liste des compétences du N1 et leur ordre.", "Une compétence s’appuie sur la précédente.", "Le livret suit les progrès de l’élève."]
  });
  C.situ({
    id: "e1-situ-apprendre", m: "e1-apprendre", title: "De la découverte à l’automatisme",
    ctx: "Trois séances de piscine · un élève · le vidage de masque", team: 2, shore: true, noP: true, noT: true,
    steps: [
      { t: 1, d: 1, h: "Séance 1 : découverte", p: "L’élève découvre le geste. Il réfléchit à chaque étape, il est lent, parfois il se trompe. C’est normal : <b>il a besoin de toi</b>." },
      { t: 2, d: 2, h: "Séance 2 : apprentissage", p: "Il refait le geste plusieurs fois. Tu corriges un seul point : souffler par le nez en regardant vers le haut.", mood: "ok" },
      { t: 3, d: 3, h: "Séance 3 : automatisme", p: "Tu lui retires le masque pendant qu’il palme. Il le remet et le vide <b>sans réfléchir</b>. Le geste est acquis.", mood: "ok" },
      { t: 4, d: 3, h: "Un contre-exemple", p: "Un autre élève stresse : il oublie un geste qu’il savait faire. Sous stress, seul ce qui est automatisé ressort.", mood: "warn" }
    ],
    retenir: ["Trois phases : découverte, apprentissage, automatisme.", "On corrige un point à la fois.", "Sous stress, seuls les automatismes restent."]
  });
  C.situ({
    id: "e1-situ-exos", m: "e1-exercices", title: "Remontée sur l’octopus en fosse",
    ctx: "Fosse de 5 m · un élève · exercice de remontée assistée", team: 2, shore: true, noP: true,
    marks: [{ d: 5, l: "fond : 5 m" }],
    steps: [
      { t: 0, d: 0, h: "Avant", p: "Tu expliques le déroulé et les risques : bloquer sa respiration à la remontée. Consigne : <b>souffler pendant toute la montée</b>." },
      { t: 3, d: 5, h: "Le signe « je n’ai plus d’air »", p: "L’élève fait le signe. Tu lui donnes ton octopus et tu le tiens par le gilet.", mood: "warn" },
      { t: 4, d: 3, h: "Remontée contrôlée", p: "Vous montez lentement, face à face. Tu vérifies qu’il souffle : petites bulles régulières.", mood: "ok" },
      { t: 5, d: 0, h: "Surface", p: "Tu gonfles son gilet, puis tu lui demandes comment il s’est senti.", mood: "ok" }
    ],
    retenir: ["Connaître le déroulé et les risques de chaque exercice.", "Toujours à portée de main de l’élève.", "À la remontée : souffler, jamais bloquer."]
  });
  C.situ({
    id: "e1-situ-cours", m: "e1-cours", title: "Un cours de 20 minutes sur les oreilles",
    ctx: "Salle du club · 6 élèves N1 · un tableau blanc", noT: true,
    steps: [
      { t: 0, d: 0, h: "Partir d’une question", p: "« Qui a déjà eu mal aux oreilles en descendant ? » Trois mains se lèvent : tu pars de leur expérience." },
      { t: 1, d: 0, h: "Un schéma simple", p: "Tu dessines l’oreille et la trompe d’Eustache. Pas de détails inutiles : <b>une idée par schéma</b>.", mood: "ok" },
      { t: 2, d: 0, h: "La règle", p: "« On équilibre avant d’avoir mal, souvent, et si ça ne passe pas on remonte d’un mètre. »", mood: "ok" },
      { t: 3, d: 0, h: "Vérifier", p: "Tu poses une question piège : « Et si ça ne passe pas, on force ? » Un élève dit oui : tu réexpliques.", mood: "warn" },
      { t: 4, d: 0, h: "Conclure", p: "Trois points à retenir au tableau. Le cours est fini en 20 minutes.", mood: "ok" }
    ],
    retenir: ["Court, concret, avec un schéma simple.", "Partir de l’expérience des élèves.", "Toujours vérifier ce qui a été compris."]
  });
  C.situ({
    id: "e1-situ-public", m: "e1-public", title: "Un enfant de 10 ans en piscine",
    ctx: "Piscine · plongée enfant · matériel adapté (petit bloc, combinaison à sa taille)", team: 2, shore: true, noP: true,
    steps: [
      { t: 0, d: 0, h: "Des consignes en jeu", p: "Tu lui parles avec des mots simples et tu transformes l’exercice en jeu : « On va chercher les anneaux au fond. »" },
      { t: 5, d: 1.5, h: "Petite profondeur", p: "Vous restez peu profond. Il équilibre bien. Tu restes très près, une main sur lui.", mood: "ok" },
      { t: 12, d: 2, h: "Il a froid", p: "Ses lèvres bleuissent : un enfant se refroidit très vite. Tu écourtes, même s’il veut continuer.", mood: "warn" },
      { t: 15, d: 0, h: "Sortie au chaud", p: "Serviette, vêtements secs. Tu félicites l’enfant et tu racontes la séance à ses parents.", mood: "ok" }
    ],
    retenir: ["On adapte le rythme, le matériel et les mots.", "Jamais le niveau de sécurité.", "Enfants : froid rapide et attention courte."]
  });
  C.situ({
    id: "e1-situ-cadre", m: "e1-cadre", title: "Le club te demande d’aller en mer",
    ctx: "Sortie club · tu es initiateur · un moniteur directeur de plongée sur le bateau", noT: true,
    steps: [
      { t: 0, d: 0, h: "La demande", p: "On te propose d’emmener seul deux élèves en mer à 12 m. Tu sais que tes prérogatives d’initiateur ne le permettent pas." },
      { t: 1, d: 0, h: "Tu refuses poliment", p: "« Je peux enseigner en milieu protégé, et en mer seulement dans le cadre prévu par la FFESSM, <b>sous l’autorité d’un moniteur</b>. » Les détails sont à vérifier dans le règlement en vigueur.", mood: "warn" },
      { t: 2, d: 0, h: "Ce qui te protège", p: "Ta licence avec son assurance, le respect de tes prérogatives et des consignes du directeur de plongée.", mood: "ok" },
      { t: 3, d: 0, h: "Solution", p: "Le directeur de plongée confie les élèves à un moniteur, tu les accompagnes en surface pour apprendre.", mood: "ok" }
    ],
    retenir: ["Connaître ses prérogatives exactes, et les vérifier.", "Sortir de son cadre, c’est perdre sa protection.", "Le directeur de plongée organise, l’initiateur suit."]
  });

  /* ---------- E2 ---------- */
  C.situ({
    id: "e2-situ-seance20", m: "e2-enseigner20", title: "Séance à 15 m avec deux N1",
    ctx: "Mer calme · 2 élèves en fin de N1 · objectif : stabilisation au gilet à 15 m", team: 3,
    marks: [{ d: 20, l: "limite d’enseignement : 20 m", cls: "bad" }],
    steps: [
      { t: 0, d: 0, h: "Briefing sur le bateau", p: "Objectif, profondeur prévue (15 m), signes, consignes : <b>vous restez au même niveau que moi</b>." },
      { t: 4, d: 15, h: "Arrivée au fond", p: "Descente le long du mouillage. Tu te places face aux deux élèves, un peu au-dessus d’eux.", mood: "ok", hud: [air(180)] },
      { t: 10, d: 15, h: "Exercice", p: "Ils se stabilisent au gilet. Un élève descend vers 18 m sans s’en rendre compte : tu le rattrapes par le gilet.", mood: "warn", hud: [air(150)] },
      { t: 30, d: 5, h: "Retour", p: "À 100 bar, retour vers le mouillage. Palier de sécurité à 5 m, tu regardes leurs manomètres.", mood: "ok", hud: [air(90)] },
      { t: 37, d: 0, h: "Débriefing", p: "« Qu’est-ce qui t’a fait descendre ? » L’élève comprend qu’il n’a pas regardé son ordinateur.", mood: "ok" }
    ],
    retenir: ["Objectif clair, adapté et mesurable.", "Se placer pour tout voir et pouvoir intervenir.", "Respecter la profondeur prévue et les prérogatives."]
  });
  C.situ({
    id: "e2-situ-securite", m: "e2-securite", title: "Un élève qui consomme trop",
    ctx: "Mer · 18 m · deux élèves · bloc de 12 L à 200 bar", team: 3,
    steps: [
      { t: 0, d: 0, h: "Avant", p: "Tu vérifies le matériel et le lest de chacun. Consigne : <b>montrer son manomètre quand je le demande</b>." },
      { t: 8, d: 18, h: "Contrôle", p: "Tu demandes les manomètres. Paul a 120 bar, Ana 160 : Paul respire vite.", mood: "warn", hud: [air(120, "Manomètre de Paul")] },
      { t: 14, d: 18, h: "Tu anticipes", p: "Il est à 95 bar. Tu ne l’attends pas à 50 : tu décides le retour <b>tout de suite</b>.", mood: "warn", hud: [air(95, "Manomètre de Paul")] },
      { t: 22, d: 5, h: "Palier", p: "Palier de sécurité. Paul a 60 bar : la remontée est faite sans stress.", mood: "ok", hud: [air(60, "Manomètre de Paul")] },
      { t: 26, d: 0, h: "Surface", p: "Gilets gonflés, signe OK au bateau. Au débriefing, tu parles avec Paul de sa respiration.", mood: "ok" }
    ],
    retenir: ["L’enseignant anticipe pour l’élève.", "Contrôler l’air souvent, décider tôt.", "Avant, pendant, après : la sécurité à chaque étape."]
  });
  C.situ({
    id: "e2-situ-evaluer", m: "e2-evaluer", title: "Valider la remontée d’un élève",
    ctx: "Mer · 20 m · évaluation de la remontée contrôlée pour le N1", team: 2,
    steps: [
      { t: 6, d: 20, h: "Observer un point", p: "Tu regardes <b>seulement</b> la vitesse de remontée. Le reste (palmage, position) attendra." },
      { t: 8, d: 12, h: "Trop vite", p: "L’élève monte vite et ne purge pas son gilet. Tu le freines par le gilet.", mood: "bad" },
      { t: 12, d: 5, h: "Deuxième essai, plus tard", p: "Sur une autre remontée, il purge, regarde son ordinateur, monte lentement : c’est réussi.", mood: "ok" },
      { t: 16, d: 0, h: "Le retour", p: "« Ta 2e remontée était bonne : tu as purgé au bon moment. » Tu valides dans le livret <b>une compétence réussie plusieurs fois</b>, pas une fois par chance.", mood: "ok" }
    ],
    retenir: ["Observer un point à la fois.", "Un retour précis : ce qui va, ce qui ne va pas.", "Valider sur une réussite régulière."]
  });
  C.situ({
    id: "e2-situ-orga", m: "e2-orga", title: "La veille d’une séance en mer",
    ctx: "Préparation · 2 élèves N1 · sortie club du lendemain", noT: true,
    steps: [
      { t: 0, d: 0, h: "Météo et site", p: "Vent annoncé force 4 : tu choisis la crique abritée, avec un fond de sable à 10 m." },
      { t: 1, d: 0, h: "Le directeur de plongée", p: "Tu lui expliques ton objectif. C’est lui qui <b>valide le site, la profondeur et les palanquées</b>.", mood: "ok" },
      { t: 2, d: 0, h: "Matériel", p: "Bloc, gilet, ordinateur et lest prévus pour chaque élève. Un élève n’a pas d’ordinateur : tu en prêtes un du club.", mood: "warn" },
      { t: 3, d: 0, h: "Briefing prêt", p: "Objectif, déroulé, signes, consignes et heure de rendez-vous. Ton plan est simple et tient sur une carte.", mood: "ok" }
    ],
    retenir: ["Préparer la veille : météo, site, matériel.", "S’insérer dans l’organisation du directeur de plongée.", "Un plan simple et partagé."]
  });
  C.situ({
    id: "e2-situ-exmer", m: "e2-exmer", title: "Où placer le vidage de masque",
    ctx: "Mer · 12 m · fond de sable · 1 élève N1", team: 2,
    steps: [
      { t: 3, d: 12, h: "Au début, sur le fond", p: "L’élève a de l’air, il n’a pas froid, il est stable à genoux sur le sable. C’est <b>le bon moment</b> pour l’exercice." },
      { t: 6, d: 12, h: "L’exercice", p: "Il vide son masque, un peu stressé par l’eau froide sur le visage. Tu restes face à lui, la main sur son gilet.", mood: "ok", hud: [air(170)] },
      { t: 20, d: 12, h: "Pas en fin de plongée", p: "À 80 bar et avec le froid, tu ne refais pas l’exercice : fatigue et air bas augmentent le risque.", mood: "warn", hud: [air(80)] },
      { t: 28, d: 5, h: "Palier", p: "Le palier sert à revoir la stabilisation, sans exercice difficile.", mood: "ok" },
      { t: 32, d: 0, h: "Surface", p: "Débriefing : le geste appris en piscine fonctionne aussi en mer.", mood: "ok" }
    ],
    retenir: ["Exercices au début, sur le fond, au calme.", "Jamais en fin de plongée ou avec peu d’air.", "En mer, le froid et le stress compliquent les gestes."]
  });
  C.situ({
    id: "e2-situ-incident", m: "e2-incidents", title: "Un élève qui panique à 10 m",
    ctx: "Mer · 10 m · 1 élève N1 en formation", team: 2,
    steps: [
      { t: 5, d: 10, h: "Voir tôt", p: "Respiration rapide, yeux grands ouverts, gestes désordonnés : l’élève commence à paniquer." },
      { t: 6, d: 10, h: "Stabiliser", p: "Tu le prends par le gilet, face à lui. Tu lui montres de souffler longuement. Tu l’empêches de <b>remonter d’un coup</b>.", mood: "bad" },
      { t: 7, d: 10, h: "Décider", p: "Il se calme un peu mais garde un regard affolé. Tu décides la fin de la plongée.", mood: "warn" },
      { t: 9, d: 3, h: "Remontée contrôlée", p: "Tu le tiens pendant toute la remontée, lentement. Tu fais un court palier, il souffle bien.", mood: "ok" },
      { t: 12, d: 0, h: "Rendre compte", p: "Gilet gonflé, signe au bateau. Tu informes le directeur de plongée, puis tu parles avec l’élève.", mood: "ok" }
    ],
    retenir: ["Voir tôt, stabiliser, décider, rendre compte.", "Empêcher la remontée panique.", "Après l’incident, en parler avec l’élève."]
  });
})();
