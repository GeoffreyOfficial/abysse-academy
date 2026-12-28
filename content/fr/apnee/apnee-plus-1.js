/* Abysse Academy 2.55.1 · APNÉE · nouveaux thèmes : Initiation et A1.
   Contenu rédigé à partir de sources publiques : À FAIRE VALIDER par un moniteur d'apnée. */
(function () {
  "use strict";
  const C = AA.content, V = C.apnee.valid, S = C.apnee.safe, G = C.apnee.schema;
  const ex = (t, h) => `<div class="callout ex"><span class="eyebrow">${t}</span>${h}</div>`;

  /* ================= Initiation ================= */
  C.module({
    id: "ap-materiel", world: "ap-init", depth: "Surface", icon: "gear",
    title: "Le matériel de l’apnéiste", sub: "Masque, tuba, palmes, combinaison, lest, bouée",
    essentiel: V + `
<p>En apnée, le matériel est <b>léger et simple</b>. Il n’y a <b>ni bouteille ni détendeur</b> : tout sert à voir, à se déplacer, à rester au chaud et à être vu.</p>
<div class="tbl"><table><tr><th>Élément</th><th>Rôle</th><th>À vérifier</th></tr>
<tr><td>Masque à faible volume</td><td>Voir sous l’eau, nez accessible pour équilibrer</td><td>Étanchéité, pas de buée</td></tr>
<tr><td>Tuba</td><td>Respirer en surface, visage dans l’eau</td><td>Embout propre, tube non fissuré</td></tr>
<tr><td>Palmes longues</td><td>Se propulser avec peu d’effort</td><td>Chausson adapté, sans frottement</td></tr>
<tr><td>Combinaison</td><td>Garder la chaleur</td><td>Épaisseur adaptée à l’eau</td></tr>
<tr><td>Ceinture de lest</td><td>Régler la flottabilité</td><td>Boucle larguable d’un geste</td></tr>
<tr><td>Bouée et ligne</td><td>Se signaler, guider la descente</td><td>Ligne lestée, bouée visible</td></tr></table></div>
${S}`,
    approfondir: `
${G("ap-protocole")}
<h3>Pourquoi un masque à faible volume ?</h3>
<p>Moins d’air dans le masque, c’est moins d’air à compenser en descendant : l’équilibrage est plus simple et la vision reste large. Un masque sans protection du nez empêche de se pincer : on choisit un modèle qui laisse le nez accessible.</p>
${ex("Exemple", "Léo achète un masque à grand volume pour « mieux voir ». En descendant à 10 m, le masque se plaque et lui fait mal ; il doit souffler plus d’air. Avec un masque à faible volume, la compensation est quasi automatique.")}
<h3>La ligne et la bouée</h3>
<p>La <b>bouée</b> signale les apnéistes aux bateaux et marque le lieu de la séance. La <b>ligne</b> descend de la bouée jusqu’à un lest : elle guide la descente et la remontée, et sert de repère à l’apnéiste de sécurité.</p>
<h3>La combinaison</h3>
<p>Elle protège du froid. Sans elle, on grelotte, on consomme plus d’oxygène et on raccourcit ses apnées. L’épaisseur change le lestage : on le règle avec la combinaison utilisée.</p>`,
    memo: [["Pas de bouteille", "L’apnéiste n’a ni bouteille ni détendeur."], ["Faible volume", "Masque qui demande peu d’air à compenser."], ["Bouée + ligne", "Signaler et guider la descente."]],
    moniteur: ["Quel masque et quelles palmes me conseilles-tu ?", "Comment vérifier ma ligne et ma bouée avant la séance ?"],
    quiz: [
      { q: "Pourquoi choisit-on un masque à faible volume ?", c: ["Il demande peu d’air à compenser en descente", "Il se remplit plus lentement d’eau", "Il rend les yeux plus protégés", "Il permet d’y respirer sous l’eau"], a: 0, e: "Moins d’air dans le masque, moins de compensation." },
      { q: "À quoi sert la ligne de descente ?", c: ["À guider la descente et la remontée", "À remorquer le bateau", "À accrocher la combinaison", "À mesurer la température"], a: 0, e: "Elle guide l’apnéiste et sert de repère à la sécurité." },
      { q: "Quel matériel ne fait pas partie de l’équipement d’un apnéiste ?", c: ["Un détendeur", "Un masque", "Une ceinture de lest", "Un tuba"], a: 0, e: "En apnée, on n’utilise pas de bouteille ni de détendeur." },
      { q: "À quoi sert la bouée en surface ?", c: ["À se signaler aux bateaux et marquer la séance", "À gonfler la combinaison", "À tenir le lest", "À réchauffer l’apnéiste"], a: 0, e: "La bouée rend les apnéistes visibles et marque le lieu." },
      { q: "Pourquoi la combinaison compte-t-elle pour l’oxygène ?", c: ["Sans elle, le froid fait trembler et consomme de l’oxygène", "Elle augmente le volume des poumons", "Elle remplace le lest", "Elle protège des syncopes"], a: 0, e: "Le froid brûle de l’énergie : l’apnée est plus courte.", lvl: 2 },
      { q: "Les palmes longues permettent surtout…", c: ["de se propulser avec peu d’effort", "de rester immobile au fond", "de respirer sous l’eau", "de remplacer le lest"], a: 0, e: "Une grande pale transmet beaucoup de poussée avec peu d’énergie.", lvl: 2 },
      { q: "Pourquoi la boucle de ceinture doit-elle être libre devant ?", c: ["Pour la larguer d’un geste en cas de besoin", "Pour la rendre plus jolie", "Pour la fixer au gilet", "Pour y accrocher la bouée"], a: 0, e: "Larguer le lest d’un geste peut sauver la remontée.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-materiel", "ap-materiel", "Préparer son matériel avant la séance", "Deux apnéistes · quai · bouée et ligne prêtes", [
    [0, 0, "Au bord", "Camille et Sacha vérifient leur masque, leur tuba et leurs palmes : pas de fissure, pas de buée, chaussons bien adaptés."],
    [3, 0, "Le lest", "Chacun passe sa ceinture de lest, boucle libre devant, et vérifie qu’il peut la larguer d’un seul geste."],
    [6, 2, "La bouée et la ligne", "La bouée est mise à l’eau, la ligne lestée descend : elle guidera la descente et signalera les apnéistes aux bateaux.", "ok"]
  ], ["Ni bouteille ni détendeur : masque, tuba, palmes, combinaison, lest.", "Ceinture larguable d’un geste.", "Bouée et ligne : signaler et guider."]);

  C.module({
    id: "ap-milieu", world: "ap-init", depth: "Surface", icon: "globe",
    title: "Le milieu et les conditions", sub: "Eau, température, courant, visibilité, respect du vivant",
    essentiel: V + `
<p>Avant de se mettre à l’eau, on <b>regarde les conditions</b> : une même apnée peut être facile un jour et dangereuse le lendemain.</p>
<ul><li><b>Température</b> : un froid fort fatigue et raccourcit l’apnée.</li><li><b>Courant</b> : il fait dériver, use et éloigne de la bouée.</li><li><b>Houle et clapot</b> : ils compliquent la surveillance et l’inspiration en surface.</li><li><b>Visibilité</b> : si l’on ne voit pas le binôme, on ne peut pas le surveiller.</li></ul>
<h3>Respecter le vivant</h3>
<p>On regarde sans toucher, on ne nourrit pas les animaux, on n’arrache rien, on évite de palmer sur le fond.</p>
${S}`,
    approfondir: `
<h3>Lire les conditions en cinq questions</h3>
<ol><li>Quelle est la température de l’eau ?</li><li>Y a-t-il du courant ? Dans quel sens ?</li><li>La mer est-elle formée ? Quelle est la houle ?</li><li>Voit-on le fond et son binôme ?</li><li>Où est l’accès au bord, au bateau, aux secours ?</li></ol>
${ex("Exemple", "Au moment d’y aller, le courant tire plus que prévu. Camille propose de rester près de la côte et de faire des apnées sur place. Sacha accepte : pas de descente en profondeur ce jour-là.")}
<h3>Eau douce, eau salée</h3>
<p>L’eau douce porte moins que l’eau de mer : on se lest un peu moins. Les lacs sont souvent plus froids en profondeur et la visibilité y change vite.</p>`,
    memo: [["Conditions", "Température, courant, houle, visibilité."], ["Pas de toucher", "On regarde sans toucher ni nourrir."]],
    moniteur: ["Quelles conditions nous font annuler la séance ?", "Où se trouvent les accès et les secours sur ce site ?"],
    quiz: [
      { q: "Un courant fort sur le site de la séance : on…", c: ["réduit le programme ou on renonce", "descend plus profond pour l’éviter", "plonge sans la bouée", "retire la ligne"], a: 0, e: "Le courant use et éloigne : on adapte ou on annule." },
      { q: "Quel est le problème d’une mauvaise visibilité ?", c: ["On ne voit plus son binôme pour le surveiller", "On a plus froid", "On devient plus lourd", "On respire plus vite"], a: 0, e: "La surveillance est la règle d’or : il faut voir le binôme." },
      { q: "Respecter le vivant, c’est…", c: ["regarder sans toucher ni nourrir", "ramasser un coquillage souvenir", "poursuivre un poisson pour le photographier", "s’appuyer sur le corail"], a: 0, e: "On observe sans perturber ni abîmer." },
      { q: "En eau douce, comparé à la mer, le lest est…", c: ["un peu plus léger", "un peu plus lourd", "exactement identique", "inutile"], a: 0, e: "L’eau douce porte moins : il faut moins de lest." },
      { q: "Pourquoi la houle complique-t-elle la surveillance ?", c: ["On perd le binôme de vue entre les vagues", "L’eau devient plus dense", "Le lest s’alourdit", "Le masque se remplit"], a: 0, e: "Les vagues masquent l’apnéiste : on reste proche.", lvl: 2 },
      { q: "Quelle question te pose-t-on pour juger les conditions ?", c: ["Y a-t-il du courant, de la houle, de la visibilité ?", "Combien de poissons verra-t-on ?", "Le soleil est-il bien chaud ?", "Quelle musique écoutera-t-on ?"], a: 0, e: "Courant, houle et visibilité conditionnent la sécurité.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-milieu", "ap-milieu", "Courant plus fort que prévu", "Deux apnéistes · mer · courant en augmentation", [
    [0, 0, "Au bord de l’eau", "Camille et Sacha lisent les conditions : eau fraîche, visibilité correcte, mais un courant qui tire vers le large."],
    [3, 0, "Le doute", "Le courant tire plus que prévu : la bouée dérive et la ligne n’est plus verticale. Ils renoncent à la descente.", "warn"],
    [6, 0, "Plan B", "Ils restent près de la côte et font des apnées statiques en surface, en se surveillant : pas de profondeur ce jour-là.", "ok"]
  ], ["Température, courant, houle, visibilité.", "Respecter le vivant : regarder sans toucher.", "En cas de doute, on réduit le programme."]);

  C.module({
    id: "ap-signes", world: "ap-init", depth: "Surface", icon: "hand",
    title: "Communiquer en surface", sub: "Signes, voix, alerte entre apnéistes",
    essentiel: V + `
<p>En apnée, on communique <b>en surface</b> : sous l’eau, on retient son souffle. Les signes doivent être <b>clairs, volontaires et connus de tous</b>.</p>
<div class="tbl"><table><tr><th>Signe</th><th>Sens</th></tr>
<tr><td>Pouce et index en cercle (OK)</td><td>Tout va bien</td></tr>
<tr><td>Main ouverte qui bat l’eau, appel à voix haute</td><td>J’ai un problème</td></tr>
<tr><td>Bras levé, main tendue</td><td>Viens m’aider</td></tr>
<tr><td>Main à plat, paume vers le sol</td><td>Stop, on arrête</td></tr></table></div>
<p>Le <b>signe OK</b> à la remontée est suivi de la phrase <b>« ça va »</b> : un geste seul ne suffit pas.</p>`,
    approfondir: `
<h3>Un briefing avant chaque séance</h3>
<p>On rappelle les signes, le protocole de surface, le plan d’urgence et le signal d’arrêt. Ces rappels évitent les malentendus pendant l’action.</p>
${ex("Exemple", "Sacha lève le bras et crie « Aide ! » : Camille arrive aussitôt. Avant la séance, ils avaient convenu que ce geste signifiait « j’ai besoin d’aide », même si la situation paraissait mineure.")}
<h3>Ne pas faire un faux OK</h3>
<p>Un « OK » donné par politesse alors qu’on se sent mal est dangereux. Mieux vaut dire « pas bien » : le binôme préfère une fausse alerte à un accident.</p>`,
    memo: [["OK + « ça va »", "Les deux ensemble à la remontée."], ["Stop", "Main à plat paume vers le bas."]],
    moniteur: ["Quels signes utilise-t-on dans ce club ?", "Quel est notre signal d’arrêt de séance ?"],
    quiz: [
      { q: "Où communique-t-on en apnée ?", c: ["En surface, avant et après l’apnée", "Au fond, en parlant", "Pendant la descente", "Uniquement par écrit"], a: 0, e: "Sous l’eau on retient son souffle : on se parle en surface." },
      { q: "Après le signe OK, l’apnéiste doit…", c: ["dire « ça va » à voix haute", "retourner sous l’eau", "se taire", "lever les jambes"], a: 0, e: "Le geste est suivi de la phrase pour confirmer." },
      { q: "Que signifie une main à plat, paume vers le bas ?", c: ["On s’arrête", "On descend", "Tout va très bien", "Viens vers moi"], a: 0, e: "C’est un signal d’arrêt." },
      { q: "Pourquoi éviter un faux OK ?", c: ["Le binôme risque de ne pas intervenir à temps", "Cela fatigue les bras", "Cela raccourcit l’apnée", "Cela fait perdre le lest"], a: 0, e: "Un faux OK retarde l’aide : dire « pas bien » vaut mieux." },
      { q: "Pourquoi un briefing de signes avant la séance ?", c: ["Pour que chacun comprenne la même chose", "Pour allonger la séance", "Pour choisir le meilleur apnéiste", "Pour gagner du temps"], a: 0, e: "Des signes communs évitent les malentendus.", lvl: 2 },
      { q: "Un « OK » donné alors qu’on se sent mal est…", c: ["dangereux : mieux vaut dire « pas bien »", "poli et recommandé", "obligatoire", "neutre"], a: 0, e: "Le binôme préfère une fausse alerte à un accident.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-signes", "ap-signes", "Un signe de détresse à la surface", "Deux apnéistes · bassin · eau calme", [
    [0, 0, "Avant de plonger", "Au briefing, Camille et Sacha rappellent les signes : OK, besoin d’aide, stop. Chacun connaît le sens de chaque geste."],
    [3, 0, "Un malaise", "Sacha fait surface, ne se sent pas bien et lève la main : il le dit clairement, sans faux OK."],
    [4, 0, "Réaction", "Camille arrive aussitôt, le soutient et l’aide à respirer : la séance s’arrête.", "ok"]
  ], ["Se parler en surface : OK, besoin d’aide, stop.", "OK + « ça va » à la remontée.", "Pas de faux OK."]);

  /* ================= A1 ================= */
  C.module({
    id: "ap-sante", world: "ap-a1", depth: "−6 m", icon: "heart",
    title: "Santé, forme et hygiène de vie", sub: "Certificat, fatigue, repas, alcool, hydratation",
    essentiel: V + `
<p>L’apnée demande un corps <b>en forme et reposé</b>. Avant de débuter, un <b>certificat médical</b> de non contre-indication est exigé (un médecin du sport ou un médecin formé).</p>
<ul><li><b>Sommeil</b> : un apnéiste fatigué se crispe et consomme plus d’oxygène.</li><li><b>Repas</b> : léger, 2 à 3 h avant. Pas de repas lourd ni à jeun total.</li><li><b>Hydratation</b> : boire régulièrement, avant et après.</li><li><b>Alcool et médicaments</b> : on ne plonge pas sous l’effet d’alcool, de drogues ou de médicaments qui altèrent la vigilance.</li><li><b>Rhume, fièvre</b> : on ne plonge pas.</li></ul>
${S}`,
    approfondir: `
<h3>Le certificat médical</h3>
<p>Il vérifie le cœur, les poumons, les oreilles et la tension. Il se renouvelle selon les règles du club ou de la fédération. Le médecin peut demander des examens complémentaires (électrocardiogramme, épreuve d’effort).</p>
${ex("Exemple", "Léo a une soirée tardive et dort 4 heures. Le lendemain, il ressent des tensions dans la nuque et se fatigue vite. Il choisit de ne faire que des apnées faciles, avec son binôme à ses côtés : et pas de profondeur.")}
<h3>L’hygiène de vie sur la durée</h3>
<p>Sommeil régulier, activité physique douce (marche, natation), souplesse du thorax, repos entre les séances. La performance vient de la régularité plus que de l’effort exceptionnel.</p>`,
    memo: [["Certificat", "Un médecin atteste l’absence de contre-indication."], ["Rhume", "Pas de plongée avec un nez bouché ou de la fièvre."]],
    moniteur: ["Quel type de certificat exige-t-on dans le club ?", "Comment organiser mes repas avant la séance ?"],
    quiz: [
      { q: "Avant de débuter l’apnée, que faut-il obtenir ?", c: ["Un certificat médical de non contre-indication", "Un abonnement annuel", "Un lest personnel", "Une autorisation du bateau"], a: 0, e: "Le certificat médical est une condition de départ." },
      { q: "Quel repas avant la séance est conseillé ?", c: ["Un repas léger 2 à 3 h avant", "Un gros repas juste avant", "Aucun repas ni boisson", "Un repas sucré juste avant de plonger"], a: 0, e: "Un repas léger évite le malaise sans alourdir." },
      { q: "Un apnéiste enrhumé doit…", c: ["éviter de plonger", "plonger quand même doucement", "plonger plus profond", "plonger sans masque"], a: 0, e: "Nez bouché, oreilles bloquées : barotraumatismes assurés." },
      { q: "Pourquoi la fatigue est-elle un problème en apnée ?", c: ["On se crispe et on consomme plus d’oxygène", "Le lest devient trop léger", "Le masque se remplit", "Les palmes glissent"], a: 0, e: "Fatigue : crispation, oxygène consommé plus vite." },
      { q: "Pourquoi éviter l’alcool avant de plonger ?", c: ["Il altère la vigilance et le jugement", "Il fait flotter plus haut", "Il refroidit les poumons", "Il rallonge l’apnée"], a: 0, e: "La vigilance est essentielle : alcool exclu.", lvl: 2 },
      { q: "Quelle habitude favorise la progression ?", c: ["Des séances régulières avec repos", "Une séance très longue chaque mois", "S’entraîner seul en cachette", "Doubler les efforts après un rhume"], a: 0, e: "La régularité et le repos font progresser sans danger.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-sante", "ap-sante", "Une soirée trop courte", "Deux apnéistes · piscine · séance du matin", [
    [0, 0, "Au bord du bassin", "Léo a dormi 4 heures et se sent fatigué ; il le dit franchement à Camille avant l’échauffement."],
    [3, 1, "Un programme allégé", "Ils décident de faire quelques apnées faciles, loin de la limite, avec une surveillance continue."],
    [6, 0, "Fin de séance", "Léo n’a pas cherché la performance ; il boit, se repose et note de mieux dormir la veille des séances.", "ok"]
  ], ["Certificat médical avant de commencer.", "Repas léger, hydratation, sommeil.", "Fatigué ? on allège la séance."]);

  C.module({
    id: "ap-eau-libre", world: "ap-a1", depth: "−6 m", icon: "compass",
    title: "Premiers pas en eau libre", sub: "Mise à l’eau, orientation, sécurité à la bouée",
    essentiel: V + `
<p>L’eau libre (mer, lac) demande <b>plus de vigilance</b> qu’une piscine : on n’a ni bord ni lignes d’eau. Une séance d’A1 reste <b>peu profonde</b>, près du bord ou d’une bouée.</p>
<ol><li><b>Briefing</b> : conditions, zone, signes, plan d’urgence.</li><li><b>Mise à l’eau</b> : calme, par un point d’accès sûr, sans sauter.</li><li><b>Bouée</b> : un point de rassemblement et un repère visuel.</li><li><b>Surveillance</b> : toujours un binôme à portée de main.</li><li><b>Sortie</b> : décompte de tout le monde.</li></ol>
${S}`,
    approfondir: `
<h3>Où se placer ?</h3>
<p>On reste à proximité de la bouée et de la ligne, jamais seul au large. Le bateau ou le bord doivent être en vue. Dans le courant, on remonte vers le point de départ avant de plonger.</p>
${ex("Exemple", "Sacha et Camille s’éloignent de la bouée à cause d’un léger courant. En surface, Camille remarque la dérive et propose de revenir ; ils nagent ensemble vers la bouée avant de poursuivre.")}
<h3>S’orienter</h3>
<p>On repère un point fixe à terre, on vérifie régulièrement sa position. On ne suit pas un banc de poissons trop loin.</p>
<h3>Le décompte</h3>
<p>À la fin, le responsable compte tous les apnéistes. Personne ne repart sans prévenir.</p>`,
    memo: [["Bouée", "Repère et point de rassemblement."], ["Décompte", "Tout le monde est compté à la sortie."]],
    moniteur: ["Quels points d’accès utilise-t-on sur ce site ?", "Comment faisons-nous le décompte ?"],
    quiz: [
      { q: "À quoi sert la bouée en eau libre ?", c: ["De repère et de point de rassemblement", "De lest supplémentaire", "D’outil de mesure", "De moyen de se réchauffer"], a: 0, e: "Elle guide et rassemble l’équipe." },
      { q: "Pourquoi un décompte à la fin ?", c: ["Pour s’assurer que tout le monde est sorti", "Pour donner des notes", "Pour ranger la bouée", "Pour calculer le lestage"], a: 0, e: "On vérifie que personne n’est resté dans l’eau." },
      { q: "Comment se met-on à l’eau ?", c: ["Calmement, par un point d’accès sûr", "En sautant d’une hauteur", "À plat ventre le plus vite possible", "En plongeant en tête"], a: 0, e: "Une mise à l’eau calme évite blessure et essoufflement." },
      { q: "Dérive dans le courant : on…", c: ["revient près de la bouée ensemble", "s’éloigne pour mieux voir", "plonge pour éviter le courant", "continue seul"], a: 0, e: "On revient avant de poursuivre, toujours en binôme." },
      { q: "Pourquoi garder le bord ou le bateau en vue ?", c: ["Pour savoir où aller en cas de problème", "Pour économiser de l’air", "Pour mieux regarder le fond", "Pour être plus léger"], a: 0, e: "Un repère de sortie fait gagner un temps précieux.", lvl: 2 },
      { q: "Pourquoi une séance d’A1 reste-t-elle peu profonde ?", c: ["On apprend d’abord les réflexes de sécurité", "L’eau profonde est interdite", "On manque de lest", "La ligne est trop courte"], a: 0, e: "À l’A1, on consolide les bases avant d’aller plus loin.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-eau-libre", "ap-eau-libre", "Dérive vers le large", "Deux apnéistes · lagon · bouée de repère", [
    [0, 0, "Mise à l’eau", "Camille et Sacha entrent calmement par la plage et rejoignent la bouée."],
    [3, 2, "Dérive", "Après quelques apnées, ils remarquent qu’ils ont dérivé du repère : le courant les éloigne de la bouée.", "warn"],
    [5, 0, "Retour", "Ils reviennent ensemble vers la bouée, puis le responsable compte tout le monde à la sortie.", "ok"]
  ], ["Bouée : repère et rassemblement.", "Revenir ensemble en cas de dérive.", "Décompte à la sortie."]);

  C.module({
    id: "ap-secours-a1", world: "ap-a1", depth: "−6 m", icon: "shield",
    title: "Premiers secours à la surface", sub: "Aider un binôme en difficulté sans se mettre en danger",
    essentiel: V + `
<p>À l’A1, on apprend à <b>repérer un binôme en difficulté</b> et à <b>l’aider en surface</b>. Les gestes de secours complets sont enseignés au RIFAA.</p>
<ul><li><b>Reconnaître</b> : OK absent, gestes saccadés, respiration bruyante, appel.</li><li><b>Approcher</b> : calmement, sans se faire entraîner.</li><li><b>Soutenir</b> : visage hors de l’eau, tenir la tête.</li><li><b>Appeler</b> : voix, bouée, bras levé.</li><li><b>Alerter</b> : le responsable, les secours.</li></ul>
${S}`,
    approfondir: `
${G("ap-secours")}
<h3>Ne pas se mettre en danger</h3>
<p>Une victime paniquée peut entraîner son sauveteur. On approche par derrière ou on tend un objet (bouée, planche) pour garder une distance.</p>
${ex("Exemple", "Sacha est essoufflé et panique. Camille lui tend sa bouée, lui parle calmement et le laisse s’y accrocher ; puis elle appelle le responsable pour l’aider à sortir de l’eau.")}
<h3>Ce que l’A1 ne remplace pas</h3>
<p>Seul le RIFAA apprend ventilation, oxygène et gestes d’urgence complets : il se passe après l’A2, avant l’A3.</p>`,
    memo: [["Reconnaître", "OK absent, gestes saccadés, appel."], ["Distance", "Tendre un objet pour ne pas être entraîné."]],
    moniteur: ["Comment s’approcher d’une victime paniquée ?", "Quand passe-t-on le RIFAA ?"],
    quiz: [
      { q: "Face à un binôme paniqué, on…", c: ["lui tend une bouée et lui parle calmement", "le prend dans ses bras", "plonge pour fuir", "attend qu’il se calme seul"], a: 0, e: "On garde une distance sûre et on rassure." },
      { q: "Que signifie un « OK » absent à la remontée ?", c: ["Un problème possible : on intervient", "Un oubli sans importance", "Un temps de repos", "Un signe de réussite"], a: 0, e: "Pas de OK : on agit tout de suite." },
      { q: "On aide un binôme en difficulté en lui maintenant…", c: ["le visage hors de l’eau", "la tête sous l’eau", "les jambes en l’air", "les yeux fermés"], a: 0, e: "Voies aériennes libres : visage hors de l’eau." },
      { q: "Pourquoi ne pas se jeter sur la victime ?", c: ["Elle peut vous entraîner sous l’eau", "Elle devient plus lourde", "Cela réveille le réflexe d’immersion", "Cela dérègle le lest"], a: 0, e: "Une victime paniquée s’agrippe : approche prudente." },
      { q: "Les gestes complets de ventilation et d’oxygène s’apprennent…", c: ["au RIFAA", "dès l’A1", "à l’Initiation", "au brevet de bateau"], a: 0, e: "Le RIFAA est la formation de secours en apnée.", lvl: 2 },
      { q: "Pourquoi alerter le responsable même pour un malaise léger ?", c: ["Il peut être le début d’un accident plus grave", "Pour faire plaisir à l’équipe", "Pour clore la séance plus vite", "Pour éviter le décompte"], a: 0, e: "Un petit malaise en apnée mérite toujours un regard expert.", lvl: 2 }
    ]
  });
  C.apnee.situ("ap-situ-secours-a1", "ap-secours-a1", "Un binôme essoufflé", "Deux apnéistes · lagon · bouée à proximité", [
    [0, 0, "Un signe", "Sacha revient d’une apnée, respire bruyamment et ne fait pas son OK : Camille s’en rend compte aussitôt."],
    [2, 0, "Approche prudente", "Elle lui tend la bouée à distance, lui parle calmement et lui demande de s’y accrocher.", "warn"],
    [4, 0, "Aide", "Sacha se calme, Camille le soutient, le visage hors de l’eau, et prévient le responsable de séance.", "ok"]
  ], ["Reconnaître : OK absent, respiration bruyante.", "Approcher sans se faire entraîner.", "Alerter le responsable."]);

  C.addCards([
    { id: "ap-c17", m: "ap-materiel", f: "Équipement de l’apnéiste ?", b: "Masque faible volume, tuba, palmes, combinaison, lest larguable, bouée et ligne. Pas de bouteille." },
    { id: "ap-c18", m: "ap-milieu", f: "Quatre conditions à lire ?", b: "Température, courant, houle, visibilité." },
    { id: "ap-c19", m: "ap-signes", f: "À la remontée ?", b: "Signe OK et « ça va », puis surveillance." },
    { id: "ap-c20", m: "ap-sante", f: "Avant de débuter ?", b: "Certificat médical de non contre-indication." },
    { id: "ap-c21", m: "ap-eau-libre", f: "Rôle de la bouée ?", b: "Repère et point de rassemblement." },
    { id: "ap-c22", m: "ap-secours-a1", f: "Face à un binôme paniqué ?", b: "Tendre un objet, parler calmement, garder le visage hors de l’eau." }
  ]);
  C.addGlossary([
    { id: "ap-ligne", t: "Ligne de descente", d: "Cordage lesté qui part de la bouée et guide la descente et la remontée. Sert aussi de repère à l’apnéiste de sécurité.", m: "ap-materiel", art: "flag" },
    { id: "ap-bouee", t: "Bouée de surface", d: "Flotteur qui signale les apnéistes aux bateaux et marque le point de rassemblement.", m: "ap-materiel", art: "buoy" },
    { id: "ap-okapn", t: "Signe OK", d: "Pouce et index en cercle, suivi de « ça va » : le binôme attend les deux avant de relâcher la surveillance.", m: "ap-signes", art: "hand" }
  ]);
})();
