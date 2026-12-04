/* =====================================================================
   Abysse Academy 2.18 · contenu FR · Mises en situation des autres niveaux
   Découverte, N1, RIFAP, Nitrox, N3, N4, initiateur (E1) et E2.
   ===================================================================== */
(function () {
  "use strict";
  const C = AA.content;
  const air = (v, l) => ({ g: "bar", l: l || "Ton manomètre", v, max: 200, u: "bar", mark: 50 });
  const pp = (l, v, mark) => ({ g: "bar", l, v, max: 2, u: "bar", mark, dir: "hi" });

  /* ---------- Découverte ---------- */
  C.situ({
    id: "dec-bapteme", m: "d-bapteme", title: "Ton baptême, de la plage à 5 m",
    ctx: "Petite crique · eau à 23 °C · un moniteur te tient tout au long de la plongée", shore: true, team: 2,
    steps: [
      { t: 0, d: 0, h: "Respirer dans le détendeur, la tête sous l’eau", p: "Debout là où tu as pied, tu mets la tête sous l’eau et tu respires <b>calmement par la bouche</b>. Le bruit des bulles est normal." },
      { t: 2, d: 2, h: "Les oreilles poussent", p: "Dès 1 ou 2 m, une petite gêne dans les oreilles. Tu pinces le nez et souffles <b>doucement</b> : « pop ». Si ça ne passe pas, signe au moniteur : on remonte un peu.", mood: "warn" },
      { t: 6, d: 5, h: "À 5 m, la vie autour de toi", p: "Le moniteur gère ta flottabilité. Toi, tu respires lentement et tu regardes : girelles, saupes, oursins. On ne touche pas.", mood: "ok" },
      { t: 15, d: 0, h: "Retour en surface", p: "Remontée lente, en respirant normalement. Tu as découvert ce que tout plongeur fait à chaque plongée : respirer calmement et équilibrer.", mood: "ok" }
    ],
    retenir: ["On respire <b>normalement</b>, sans jamais bloquer son souffle.", "On équilibre ses oreilles <b>dès les premiers mètres</b>.", "Le signe « ça ne va pas » + montrer où : le moniteur s’occupe du reste."]
  });

  /* ---------- N1 ---------- */
  C.situ({
    id: "n1-oreilles", m: "n1-physique", title: "Les oreilles à la descente",
    ctx: "Première plongée N1 en mer · guide et deux élèves · 12 m", team: 3,
    steps: [
      { t: 0, d: 0, h: "En surface, gilet dégonflé", p: "Tu commences la descente le long du bout, les pieds en bas : tu contrôles mieux ta vitesse." },
      { t: 1, d: 2, h: "Équilibrer tôt", p: "À 2 m, la pression est déjà de 1,2 bar. Tu équilibres <b>avant</b> d’avoir mal, puis tous les mètres.", hud: [{ g: "bal", l: "Air de l’oreille moyenne", v: 0.83, txt: "÷ 1,2" }] },
      { t: 2, d: 4, h: "Une oreille ne passe pas", p: "Ça fait mal à droite. Tu fais signe « ça ne va pas » en montrant ton oreille. Le guide te fait <b>remonter d’un mètre</b>, tu réessaies doucement : ça passe.", mood: "warn", why: "Forcer un Valsalva peut abîmer l’oreille. Remonter un peu diminue la différence de pression.", hud: [{ g: "bal", l: "Air de l’oreille moyenne", v: 0.71, txt: "÷ 1,4", cls: "bad" }] },
      { t: 6, d: 12, h: "À 12 m", p: "P abs = 2,2 bar. Tu respires calmement, tu restes à côté du guide.", mood: "ok" },
      { t: 30, d: 0, h: "À la remontée", p: "L’air sort tout seul des oreilles. Tu ne fais pas de Valsalva en remontant, tu expires normalement." }
    ],
    retenir: ["Équilibrer <b>tôt et souvent</b>, sans forcer.", "Douleur = on remonte un peu et on réessaie, jamais en force.", "À la remontée, on respire normalement : jamais de Valsalva."]
  });
  C.situ({
    id: "n1-panne", m: "n1-secu", title: "« Je suis sur la réserve »",
    ctx: "Plongée encadrée N1 · 18 m · ton guide surveille l’air de chacun", team: 3,
    steps: [
      { t: 15, d: 18, h: "Le guide demande ton air", p: "Il te montre le signe « combien ? ». Tu lis <b>100 bar</b> et tu le montres avec les doigts.", hud: [air(100)] },
      { t: 24, d: 16, h: "50 bar : tu préviens", p: "L’aiguille arrive au repère rouge. Tu fais le signe <b>« réserve »</b> (poing fermé devant la poitrine). Le guide fait « on remonte ».", mood: "warn", hud: [air(50)] },
      { t: 28, d: 5, h: "Palier de sécurité", p: "3 minutes à 5 m, tous ensemble.", hud: [air(40)] },
      { t: 31, d: 0, h: "Surface avec de l’air", p: "Tu arrives en surface avec 35 bar. La réserve a servi à ce qu’elle doit servir : remonter sereinement.", mood: "ok", hud: [air(35)] }
    ],
    retenir: ["On regarde son manomètre <b>souvent</b> et on répond au guide.", "Réserve atteinte : on prévient le guide tout de suite.", "Plus d’air : signe <b>main à plat qui passe en travers de la gorge</b>, le guide te donne son détendeur de secours."]
  });

  /* ---------- RIFAP ---------- */
  C.situ({
    id: "r-o2-situ", m: "r-o2", title: "Un plongeur pas bien sur le bateau",
    ctx: "Retour d’une plongée à 32 m · tu es RIFAP · le DP est sur le pont", noP: true, team: 1,
    steps: [
      { t: 0, d: 0, h: "Le signe qui inquiète", p: "Clara dit qu’elle a « des fourmis » dans la jambe gauche et la tête qui tourne.", mood: "bad" },
      { t: 1, d: 0, h: "Allonger et mettre sous O₂", p: "Tu l’allonges à l’abri, tu ouvres la bouteille et tu mets le <b>masque à haute concentration</b> à <b>15 L/min</b>. Le ballon doit rester gonflé.", mood: "warn", hud: [["Oxygène", "15 L/min", "ok"]] },
      { t: 3, d: 0, h: "Alerter", p: "Le DP appelle le <b>CROSS</b> (VHF canal 16, ou 196 par téléphone) : nombre de victimes, signes, paramètres de plongée, position.", hud: [["Alerte", "CROSS · 196"]] },
      { t: 5, d: 0, h: "Bilan et surveillance", p: "Tu poses les questions du bilan, tu notes l’heure des signes, tu la couvres, tu lui fais boire de l’eau plate par petites gorgées si elle est consciente et sans nausée. Tu surveilles la conscience et la respiration.", hud: [["Surveillance", "toutes les 5 min"]] },
      { t: 40, d: 0, h: "Évacuation", p: "Les secours prennent le relais avec la fiche d’évacuation. L’O₂ ne s’arrête pas pendant le transport.", mood: "ok" }
    ],
    retenir: ["O₂ <b>le plus tôt possible</b>, à fort débit (≈ 15 L/min).", "Alerte : CROSS (VHF 16 / 196) en mer, 15 ou 112 à terre.", "Bilan, eau plate si consciente, surveillance, fiche d’évacuation."]
  });
  C.situ({
    id: "r-rcp-situ", m: "r-rcp", title: "Arrêt cardiaque sur le pont",
    ctx: "Victime sortie de l’eau · ne répond pas · ne respire pas normalement", noP: true, team: 1,
    steps: [
      { t: 0, d: 0, h: "Il ne répond pas, il ne respire pas", p: "Tu le secoues doucement par les épaules : aucune réponse. Tête basculée en arrière, menton relevé, tu regardes, écoutes, sens pendant <b>10 secondes</b> : pas de respiration normale.", mood: "bad" },
      { t: 0.5, d: 0, h: "Alerte et défibrillateur", p: "Tu fais alerter et apporter le <b>défibrillateur</b> (DAE) et l’oxygène.", mood: "warn" },
      { t: 1, d: 0, h: "30 compressions, 2 insufflations", p: "Au milieu de la poitrine, bras tendus, <b>100 à 120 par minute</b>, 5 à 6 cm d’enfoncement. Puis 2 insufflations, idéalement au ballon relié à l’oxygène.", hud: [["Rythme", "100 à 120 / min"], ["Cycle", "30 : 2"]] },
      { t: 3, d: 0, h: "Le DAE parle", p: "Torse séché, électrodes collées. « Choc recommandé, écartez-vous. » Choc, puis tu <b>reprends tout de suite</b> les compressions.", mood: "warn" },
      { t: 15, d: 0, h: "Relais", p: "Vous vous relayez toutes les 2 minutes sans interrompre, jusqu’à l’arrivée des secours.", mood: "ok" }
    ],
    retenir: ["Ne répond pas + ne respire pas normalement = <b>RCP</b> immédiate.", "<b>30 : 2</b>, 100 à 120 compressions par minute, 5 à 6 cm.", "Défibrillateur dès qu’il arrive, on ne s’arrête que pour le choc."]
  });

  /* ---------- Nitrox ---------- */
  C.situ({
    id: "nx-situ", m: "nx-base", title: "Nitrox 32 sur le sec à 30 m",
    ctx: "Mélange analysé : 32 % d’O₂ · Pp O₂ maxi retenue 1,4 bar · ordinateur réglé sur 32 %", team: 2,
    marks: [{ d: 33.75, l: "MOD 1,4 bar : 33,7 m", cls: "bad" }],
    steps: [
      { t: 0, d: 0, h: "Analyse et marquage", p: "Tu analyses ton bloc : <b>32 %</b>. Tu écris le pourcentage, la MOD et ton nom sur l’étiquette, et tu règles ton ordinateur sur 32 %.", hud: [["Mélange", "Nx 32"]] },
      { t: 6, d: 30, h: "À 30 m", p: "Pp O₂ = 4 × 0,32 = <b>1,28 bar</b>. Pp N₂ = 4 × 0,68 = 2,72 bar : autant d’azote qu’à l’air vers 24 m. Ton NDL est plus long qu’à l’air.", hud: [pp("Pp O₂", 1.28, 1.4), ["Prof. équivalente air", "≈ 24 m"]] },
      { t: 10, d: 33, h: "Tout près de la MOD", p: "Un poisson-lune plus bas… À 33,7 m, ta Pp O₂ atteindrait <b>1,4 bar</b>. Au-delà, le risque de crise convulsive augmente. Tu restes au-dessus.", mood: "warn", hud: [pp("Pp O₂", 1.38, 1.4)] },
      { t: 35, d: 5, h: "Palier", p: "Moins d’azote absorbé : moins de paliers. Le nitrox sert à la <b>sécurité</b> ou à allonger le temps sans palier, pas à descendre plus profond.", mood: "ok" }
    ],
    retenir: ["<b>MOD = (Pp O₂ maxi / %O₂ − 1) × 10</b> : 33,7 m pour Nx32 à 1,4 bar.", "Analyser soi-même, marquer le bloc, régler l’ordinateur.", "Plus d’O₂ = moins d’azote, mais une profondeur maximale plus faible."],
    defi: ["Quelle est la MOD d’un Nx36 à 1,6 bar ?", "1,6 / 0,36 ≈ 4,44 bar → (4,44 − 1) × 10 ≈ <b>34,4 m</b>, arrondie à 34 m."]
  });

  /* ---------- N3 ---------- */
  C.situ({
    id: "n3-situ-auto", m: "n3-autonomie", title: "Autonomes à 45 m, à trois",
    ctx: "Trois N3 en autonomie · tombant · le DP a fixé 45 m et 25 min · eau à 16 °C", team: 3,
    marks: [{ d: 45, l: "limite du DP : 45 m", cls: "bad" }, { d: 3, l: "3 m", cls: "ok" }],
    steps: [
      { t: 0, d: 0, h: "Briefing de palanquée", p: "Qui mène, qui ferme, pression de demi-tour, procédure de perte, gestion de la narcose : vous la préparez <b>ensemble</b>, sans guide.", hud: [air(200)] },
      { t: 5, d: 44, h: "Au fond, on se regarde", p: "Pp N₂ = 5,4 × 0,79 ≈ <b>4,3 bar</b>. Chacun surveille les deux autres : une réponse lente à un signe, et on remonte de quelques mètres.", mood: "warn", hud: [{ g: "bar", l: "Pp N₂", v: 4.27, max: 5, u: "bar", mark: 3.2, dir: "hi" }, air(170)] },
      { t: 15, d: 38, h: "Air : le plus gourmand décide", p: "Thomas est à 120 bar quand vous êtes à 140 : c’est sur lui que se fait le demi-tour. À 45 m, on consomme 5,5 fois plus qu’en surface.", hud: [air(120, "Manomètre de Thomas")] },
      { t: 25, d: 12, h: "Remontée et paliers", p: "Vitesse lente, paliers selon l’ordinateur le plus pénalisant. Parachute envoyé depuis le palier pour se signaler.", mood: "ok" },
      { t: 40, d: 0, h: "Compte rendu au DP", p: "Profondeur maxi, durée, paliers effectués, incident éventuel." }
    ],
    retenir: ["N3 : autonome jusqu’à <b>60 m</b> dans les limites fixées par le DP.", "En profondeur, chacun surveille la narcose des autres.", "L’air se gère sur le plongeur qui consomme le plus."]
  });
  C.situ({
    id: "n3-situ-orient", m: "n3-orientation", title: "Retrouver le mouillage à la boussole",
    ctx: "Visibilité 6 m · mouillage sur sable · aller au cap 060°", team: 3,
    steps: [
      { t: 0, d: 18, h: "Prendre le cap au départ", p: "Au pied du mouillage, boussole bien à plat, alignée avec l’axe du corps : tu pars au <b>060°</b>. Tu comptes tes cycles de palmage." },
      { t: 12, d: 20, h: "Demi-tour à mi-air", p: "Retour au cap opposé : 060 + 180 = <b>240°</b>. Même nombre de cycles de palmage pour revenir.", hud: [["Cap retour", "240°"]] },
      { t: 20, d: 19, h: "Repères naturels", p: "La rupture entre la roche et le sable, les rides du sable perpendiculaires à la houle : tu croises tes repères avec la boussole.", mood: "ok" },
      { t: 26, d: 18, h: "Le mouillage est là", p: "Vous remontez le long du bout, sans gêner le bateau.", mood: "ok" }
    ],
    retenir: ["Cap retour = cap aller <b>± 180°</b>.", "Boussole à plat, alignée avec le corps ; on compte les cycles de palmage.", "On combine boussole et repères naturels."]
  });

  /* ---------- N4 ---------- */
  C.situ({
    id: "n4-situ-guide", m: "n4-guide", title: "Guider trois N1 à 20 m",
    ctx: "Tu es guide de palanquée · trois N1 · fond de 20 m · courant léger", team: 4,
    marks: [{ d: 20, l: "limite N1 : 20 m", cls: "bad" }],
    steps: [
      { t: 0, d: 0, h: "Briefing", p: "Signes, déroulé, air à annoncer à 100 et 50 bar, « on reste groupés, je suis devant ». Tu vérifies chaque équipement." },
      { t: 3, d: 10, h: "Descente groupée", p: "Tu descends <b>en dessous</b> d’eux en les regardant, pour freiner celui qui coule trop vite et voir qui a du mal avec ses oreilles.", mood: "ok" },
      { t: 15, d: 18, h: "Surveiller, toujours", p: "Toutes les quelques minutes : « ça va ? », « combien d’air ? ». Paul est déjà à 90 bar : la plongée sera pilotée sur lui.", mood: "warn", hud: [air(90, "Manomètre de Paul")] },
      { t: 30, d: 5, h: "Palier groupé", p: "Tu les places face à toi, à 5 m, stabilisés.", mood: "ok" },
      { t: 34, d: 0, h: "Surface et compte rendu", p: "Signe au bateau, retour à bord, compte rendu au DP." }
    ],
    retenir: ["Le guide voit toute sa palanquée <b>en permanence</b>.", "La plongée se pilote sur le plongeur qui consomme le plus.", "Briefing, surveillance, compte rendu : le guide répond de sa palanquée."]
  });
  C.situ({
    id: "n4-situ-assist", m: "n4-assistance", title: "Remonter un plongeur essoufflé de 35 m",
    ctx: "Tu guides deux N2 en PE40 · Émilie s’essouffle à 35 m", team: 2,
    steps: [
      { t: 18, d: 35, h: "Les signes", p: "Respiration rapide, regard inquiet, Émilie palme sans avancer.", mood: "bad", hud: [["Respiration", "rapide", "bad"]] },
      { t: 18.5, d: 35, h: "Prendre en charge", p: "Tu la saisis par la sangle, face à toi, tu arrêtes son effort et tu lui fais signe « souffle ». Tu gères <b>toi-même</b> la flottabilité des deux.", mood: "warn" },
      { t: 20, d: 25, h: "Remonter de quelques mètres", p: "Moins profond, l’air est moins dense et la narcose baisse : sa respiration se calme. Ton autre plongeur suit, à portée de main.", mood: "warn" },
      { t: 30, d: 3, h: "Paliers", p: "Vitesse contrôlée et paliers selon l’ordinateur le plus pénalisant. Tu la gardes face à toi jusqu’à la surface.", mood: "ok" },
      { t: 38, d: 0, h: "Surface", p: "Tu gonfles son gilet, tu fais signe au bateau, et tu signales l’incident au DP." }
    ],
    retenir: ["Arrêter l’effort, faire souffler, prendre en charge la flottabilité.", "Remonter de quelques mètres soulage l’essoufflement.", "Ne jamais oublier les autres membres de la palanquée."]
  });

  /* ---------- Initiateur (E1) ---------- */
  C.situ({
    id: "e1-situ-masque", m: "e1-piscine", title: "Enseigner le vidage de masque",
    ctx: "Piscine · fosse à 4 m · tu es initiateur avec deux élèves débutants", noP: true, noT: true, team: 3,
    steps: [
      { d: 0, h: "Expliquer, montrer", p: "Au bord : pourquoi on vide son masque, comment (souffler par le nez en tenant le haut du masque). Tu le fais devant eux." },
      { d: 1.5, h: "Petit fond, petits pas", p: "Debout là où ils ont pied : d’abord un masque à moitié rempli, puis plein. <b>Une difficulté à la fois.</b>", mood: "ok" },
      { d: 1.5, h: "Lina panique", p: "Elle se relève d’un coup, tousse. Tu la rassures, tu reviens à l’étape d’avant. Pas d’échec : une étape plus petite.", mood: "warn" },
      { d: 3, h: "Au fond de la fosse", p: "Une fois acquis en petit fond, ils le refont à 3 m, toi face à eux, à portée de main.", mood: "ok" }
    ],
    retenir: ["Expliquer, démontrer, faire faire, corriger.", "Progresser par petites étapes, du plus facile au plus difficile.", "L’initiateur reste à portée de main de ses élèves."]
  });

  /* ---------- E2 ---------- */
  C.situ({
    id: "e2-situ-n1", m: "e2-n1mer", title: "Le premier exercice en mer de deux N1",
    ctx: "Tu es E2 · deux élèves N1 · fond de sable à 6 m · eau calme", team: 3,
    steps: [
      { t: 0, d: 0, h: "Briefing précis", p: "Un seul objectif : le <b>lâcher et reprise d’embout</b>. Signes, ordre de passage, « si ça ne va pas, tu me tiens le bras »." },
      { t: 3, d: 6, h: "Placer les élèves", p: "À genoux sur le sable, face à toi, à distance de bras. Tu les vois tous les deux en permanence.", mood: "ok" },
      { t: 6, d: 6, h: "L’exercice", p: "Tu démontres, puis chacun le fait pendant que tu tiens ton octopus prêt. Marc reprend son embout à l’envers et inspire de l’eau : tu lui donnes ton octopus.", mood: "warn" },
      { t: 12, d: 6, h: "Corriger et refaire", p: "Calmé, il recommence : bulles en continu pendant le lâcher, embout repris par le bas, purge avant d’inspirer.", mood: "ok" },
      { t: 25, d: 0, h: "Débriefing", p: "Ce qui a marché, ce qui reste à travailler, et ce qu’on fera la prochaine fois." }
    ],
    retenir: ["Un objectif par séance, un briefing précis.", "Élèves placés <b>face à toi, à portée de main</b>.", "Démontrer, faire faire, corriger, puis débriefer."]
  });
})();
