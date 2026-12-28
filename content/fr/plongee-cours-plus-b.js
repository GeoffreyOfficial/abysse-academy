/* =====================================================================
   Abysse Academy 2.21 · contenu FR · Mises en situation (suite)
   N3 et N4 : une plongée animée pour chaque cours.
   ===================================================================== */
(function () {
  "use strict";
  const C = AA.content;
  const air = (v, l) => ({ g: "bar", l: l || "Ton manomètre", v, max: 200, u: "bar", mark: 50 });
  const n2 = d => ({ g: "bar", l: "Pp N₂", v: Math.round((1 + d / 10) * 0.79 * 100) / 100, max: 6, u: "bar", mark: 3.2, dir: "hi" });

  /* ---------- N3 ---------- */
  C.situ({
    id: "n3-situ-gaz", m: "n3-gaz", title: "Narcose à 52 m",
    ctx: "Trois N3 en autonomie · tombant · eau à 14 °C · limite du DP : 55 m", team: 3,
    marks: [{ d: 55, l: "limite du DP : 55 m", cls: "bad" }],
    steps: [
      { t: 3, d: 30, h: "À 30 m", p: "Pp N₂ = 3,16 bar. Premiers effets possibles : tu vérifies deux fois ton ordinateur.", hud: [n2(30)] },
      { t: 6, d: 52, h: "À 52 m, l’ivresse", p: "Pp N₂ = 6,2 × 0,79 ≈ <b>4,9 bar</b>. Pensée lente, vision en tunnel. Fred met dix secondes à répondre à « combien d’air ? ».", mood: "bad", hud: [n2(52), air(150)] },
      { t: 7, d: 45, h: "Remonter de quelques mètres", p: "Vous remontez ensemble de 7 m : Fred retrouve ses réflexes. Le froid, l’effort et le CO₂ renforcent la narcose : on les limite.", mood: "warn", hud: [n2(45)] },
      { t: 9, d: 45, h: "Pp O₂ aussi", p: "À 45 m à l’air : Pp O₂ = 5,5 × 0,21 ≈ <b>1,16 bar</b>, encore loin de 1,6 bar (≈ 66 m).", hud: [{ g: "bar", l: "Pp O₂", v: 1.16, max: 2, u: "bar", mark: 1.6, dir: "hi" }] },
      { t: 30, d: 6, h: "Paliers", p: "Remontée lente et paliers : vous parlez de la narcose au débriefing, sans la cacher.", mood: "ok" }
    ],
    retenir: ["Narcose : Pp N₂, aggravée par le froid, l’effort, le CO₂, la fatigue.", "Remède : remonter de quelques mètres, ensemble.", "En autonomie profonde, chacun surveille les autres."]
  });
  C.situ({
    id: "n3-situ-deco", m: "n3-deco", title: "Trois paliers après 40 m",
    ctx: "N3 autonomes · 40 m · paliers à 6 et 3 m selon l’ordinateur le plus pénalisant (valeurs fictives)", team: 3,
    marks: [{ d: 6, l: "6 m" }, { d: 3, l: "3 m", cls: "ok" }],
    steps: [
      { t: 20, d: 40, h: "Début de la remontée", p: "L’ordinateur le plus pénalisant annonce 4 min à 6 m et 12 min à 3 m. Vous partez avec <b>90 bar</b> : assez pour remonter et faire les paliers.", hud: [{ g: "ordi", a: "40,2 m", b: "DECO 6 m · 4 min", c: "TTS 19" }, air(90)] },
      { t: 23, d: 6, h: "Palier à 6 m", p: "Stabilisés, en ligne, chacun voit les autres. Vous envoyez le parachute pour signaler la palanquée.", mood: "ok", hud: [{ g: "ordi", a: "6,0 m", b: "DECO 6 m · 3:20", c: "" }] },
      { t: 27, d: 3, h: "Palier à 3 m", p: "Un plongeur a moins d’air : il annonce 50 bar. Vous restez ensemble, son octopus de secours est le tien si besoin.", mood: "warn", hud: [air(50, "Manomètre de Jo")] },
      { t: 39, d: 3, h: "Paliers terminés", p: "L’ordinateur affiche 0 : vous ajoutez 2 minutes de prudence.", mood: "ok" },
      { t: 42, d: 0, h: "Surface lente", p: "3 m → surface en 30 s. Pas d’effort à la sortie de l’eau.", mood: "ok" }
    ],
    retenir: ["On garde l’air pour la remontée <b>et</b> tous les paliers.", "Palanquée : ordinateur le plus pénalisant.", "Parachute envoyé du palier pour se signaler."]
  });
  C.situ({
    id: "n3-situ-acc", m: "n3-accidents", title: "Une jambe qui ne répond plus",
    ctx: "Deuxième plongée de la journée à 42 m · profil en yo-yo", team: 3,
    steps: [
      { t: 0, d: 42, h: "Un profil à risque", p: "Deuxième plongée profonde, deux remontées pour récupérer un parachute : profil en yo-yo, facteur de bulles.", mood: "warn" },
      { t: 35, d: 0, h: "15 minutes après la sortie", p: "Paul a la jambe gauche lourde et des fourmillements dans le dos : <b>ADD neurologique</b>, forme grave.", mood: "bad" },
      { t: 36, d: 0, h: "Oxygène et alerte", p: "Allongé, oxygène à 15 L/min, alerte au CROSS, bilan neurologique répété. Pas d’aspirine sans avis médical.", mood: "warn", hud: [["Oxygène", "15 L/min", "ok"]] },
      { t: 120, d: 0, h: "Caisson", p: "Recompression rapide : plus le traitement est précoce, meilleures sont les chances de récupérer sans séquelle.", mood: "ok" }
    ],
    retenir: ["Profils yo-yo, plongées successives profondes, effort : facteurs d’ADD.", "Signes neurologiques = urgence absolue.", "O₂, alerte, bilan répété, évacuation vers un caisson."]
  });
  C.situ({
    id: "n3-situ-mat", m: "n3-materiel", title: "Préparer son matériel pour 50 m",
    ctx: "N3 · plongée profonde prévue · eau à 13 °C", team: 3,
    steps: [
      { t: 0, d: 0, h: "Deux détendeurs complets", p: "Robinet à deux sorties, deux 1ers étages : en cas de givrage ou de panne, on ferme une sortie et on respire sur l’autre." },
      { t: 1, d: 0, h: "Instruments en double", p: "Ordinateur et un moyen de secours (deuxième ordinateur, ou montre + profondimètre + tables). Lampe, parachute, dévidoir, coupe-fil.", mood: "ok" },
      { t: 15, d: 50, h: "Au fond", p: "La lampe rend les couleurs ; le coupe-fil peut te sortir d’un filet de pêche. Tu sais où sont tous tes équipements, les yeux fermés.", mood: "ok", hud: [air(150)] },
      { t: 30, d: 6, h: "Signaler la palanquée", p: "Parachute gonflé depuis le palier, dévidoir libre, sans s’y accrocher.", mood: "ok" }
    ],
    retenir: ["Profond = redondance : deux détendeurs, deux instruments.", "Lampe, parachute, coupe-fil.", "Matériel rangé toujours au même endroit."]
  });
  C.situ({
    id: "n3-situ-cadre", m: "n3-cadre", title: "Ce que le DP accepte, ce qu’il refuse",
    ctx: "Club en Corse · trois N3 demandent une plongée autonome à 58 m", noP: true, team: 3,
    marks: [{ d: 60, l: "limite N3 : 60 m", cls: "bad" }],
    steps: [
      { t: 0, d: 0, h: "La demande", p: "Le N3 peut plonger en autonomie jusqu’à <b>60 m</b>, mais seulement si le DP l’accepte et dans les limites qu’il fixe." },
      { t: 1, d: 0, h: "La décision du DP", p: "Courant annoncé, eau froide, un des trois revient de 6 mois sans plonger : le DP fixe <b>40 m</b> et 25 min.", mood: "warn", hud: [["Paramètres", "40 m · 25 min"]] },
      { t: 15, d: 39, h: "En plongée", p: "Vous respectez ses paramètres, même si le tombant continue. C’est lui qui porte la responsabilité de la sortie.", mood: "ok" },
      { t: 40, d: 0, h: "Compte rendu", p: "Paramètres réels donnés au DP pour sa fiche de sécurité.", mood: "ok" }
    ],
    retenir: ["N3 : autonome jusqu’à 60 m, sur décision du DP.", "Le DP adapte aux conditions et aux plongeurs.", "Les paramètres fixés sont des limites, pas des objectifs."]
  });
  C.situ({
    id: "n3-situ-physio", m: "n3-physio", title: "Le froid et l’effort en profondeur",
    ctx: "Épave à 45 m · courant · eau à 13 °C", team: 3,
    steps: [
      { t: 5, d: 45, h: "Palmer contre le courant", p: "À 5,5 bar, l’air est 5,5 fois plus dense : chaque respiration demande plus d’effort, le CO₂ monte vite.", mood: "warn", hud: [["Densité de l’air", "× 5,5", "warn"]] },
      { t: 8, d: 45, h: "Essoufflement qui s’installe", p: "Respiration rapide, sensation d’étouffer. CO₂ élevé = narcose plus forte : le piège se referme.", mood: "bad" },
      { t: 9, d: 40, h: "Stop, s’abriter, expirer", p: "À l’abri de l’épave, tu expires à fond, tu remontes un peu avec ton binôme.", mood: "warn" },
      { t: 20, d: 6, h: "Le froid au palier", p: "Le froid resserre les vaisseaux et ralentit l’élimination de l’azote : tu allonges le palier.", mood: "ok" }
    ],
    retenir: ["Air dense en profondeur : effort = essoufflement rapide.", "CO₂ élevé aggrave la narcose.", "Froid : élimination de l’azote ralentie, palier allongé."]
  });
  C.situ({
    id: "n3-situ-relevage", m: "n3-physique", title: "Relever une ancre de 40 kg",
    ctx: "Ancre de 40 kg (volume 5 L) coincée à 30 m · parachute de relevage de 50 L", team: 2,
    steps: [
      { t: 0, d: 30, h: "Combien d’air ?", p: "Poids apparent = 40 − 5 × 1,03 ≈ <b>35 kg</b>. Il faut ≈ 35 L d’air dans le parachute, à 30 m.", hud: [["Poids apparent", "≈ 35 kg"]] },
      { t: 2, d: 30, h: "Gonfler juste assez", p: "Tu gonfles avec ton octopus jusqu’à ce que l’ancre décolle doucement, puis tu t’écartes. Ne jamais s’accrocher à la charge.", mood: "warn", hud: [{ g: "bal", l: "Air du parachute", v: 1, txt: "≈ 35 L" }] },
      { t: 3, d: 20, h: "La charge accélère", p: "À 20 m, les 35 L sont devenus 35 × 4 / 3 ≈ <b>47 L</b> : la charge monte de plus en plus vite. Le parachute purge par le bas.", mood: "bad", hud: [{ g: "bal", l: "Air du parachute", v: 1.33, txt: "≈ 47 L", cls: "bad" }] },
      { t: 4, d: 0, h: "En surface", p: "L’ancre arrive seule. Toi, tu remontes à vitesse normale, avec tes paliers.", mood: "ok" }
    ],
    retenir: ["Volume à gonfler ≈ poids apparent (en litres d’air, au fond).", "L’air se dilate à la remontée : la charge accélère.", "Ne jamais suivre ni tenir la charge."]
  });
  C.situ({
    id: "n3-situ-baro", m: "n3-baro", title: "Le sinus qui bloque à la remontée",
    ctx: "Plongée à 35 m · tu étais un peu enrhumé · ça passait à la descente", team: 2,
    steps: [
      { t: 2, d: 35, h: "La descente passe", p: "Un peu laborieuse, mais les oreilles et les sinus ont fini par s’équilibrer." },
      { t: 25, d: 15, h: "Douleur au front", p: "À la remontée, l’air enfermé dans un sinus ne sort plus : il se dilate et appuie. Douleur vive au-dessus de l’œil.", mood: "bad", hud: [{ g: "bal", l: "Air du sinus", v: 1.4, txt: "se dilate", cls: "bad" }] },
      { t: 26, d: 17, h: "Redescendre un peu", p: "Tu redescends de 2 m pour soulager, tu remontes très lentement, en déglutissant.", mood: "warn" },
      { t: 40, d: 0, h: "Après", p: "Un peu de sang dans le masque : on consulte, et pas de plongée avant guérison. Règle : on ne plonge pas enrhumé.", mood: "ok" }
    ],
    retenir: ["Barotraumatisme à la remontée : sinus, dents, oreille (vertige alterno-barique).", "Remède : redescendre un peu, remonter très lentement.", "Ne pas plonger enrhumé."]
  });
  C.situ({
    id: "n3-situ-tables", m: "n3-tables", title: "Une successive à la table",
    ctx: "Matin à 35 m, après-midi à 25 m · intervalle de 3 h 30 · table de ton club", noT: true, team: 2,
    steps: [
      { d: 35, h: "1re plongée", p: "Tu lis la ligne 35 m à la durée réelle : paliers, et <b>lettre de groupe</b> en sortant." },
      { d: 0, h: "Intervalle de 3 h 30", p: "Avec la lettre et l’intervalle, la 2e table donne l’<b>azote résiduel</b>. Plus l’intervalle est long, plus il est faible.", hud: [["Intervalle", "3 h 30"]] },
      { d: 0, h: "La majoration", p: "Azote résiduel + profondeur de la 2e plongée (25 m) → la 3e table donne une <b>majoration</b> en minutes.", hud: [["Durée fictive", "réelle + majoration"]] },
      { d: 25, h: "2e plongée", p: "Tu lis les paliers à la ligne 25 m avec la durée fictive. Ton ordinateur, lui, garde l’historique : il ne faut pas le changer entre les deux.", mood: "ok" },
      { d: 0, h: "Profondeur décroissante", p: "On fait la plus profonde en premier : une successive plus profonde que la première est déconseillée.", mood: "ok" }
    ],
    retenir: ["Successive : lettre → azote résiduel → majoration → durée fictive.", "La plus profonde en premier.", "Valeurs : celles de ta table officielle."]
  });
  C.situ({
    id: "n3-situ-nuit", m: "n3-speciales", title: "Plongée de nuit",
    ctx: "Crique abritée · 18 m · deux lampes chacun · cyalume sur le bloc", shore: true, team: 2,
    steps: [
      { t: 0, d: 0, h: "Préparer de jour", p: "Repérer le site de jour, convenir des signes à la lampe : cercle = ça va, balancement = ça ne va pas, éclairer sa main pour faire un signe." },
      { t: 10, d: 15, h: "La vie de nuit", p: "Poulpes, seiches, crustacés qui sortent. On éclaire à côté des animaux, pas en plein dans les yeux.", mood: "ok" },
      { t: 18, d: 18, h: "Lampe qui faiblit", p: "Ta lampe principale clignote : tu passes sur la lampe de secours et tu le signales. La plongée se termine.", mood: "warn" },
      { t: 28, d: 0, h: "Retour au point de sortie", p: "Le feu allumé sur le rivage sert de repère. On sort par où on est entré.", mood: "ok" }
    ],
    retenir: ["Deux lampes par plongeur, signes à la lampe convenus.", "Repérer le site de jour.", "Lampe en panne = fin de plongée."]
  });
  C.situ({
    id: "n3-situ-bloc", m: "n3-bloc", title: "Au compresseur",
    ctx: "Station de gonflage du club · blocs acier 15 L, pression de service 230 bar", noP: true, team: 1,
    steps: [
      { t: 0, d: 0, h: "Contrôler avant de gonfler", p: "Date de TIV et de requalification valides, poinçons lisibles, pas de choc ni de rouille. Sinon : pas de gonflage.", mood: "warn" },
      { t: 2, d: 0, h: "Gonfler dans l’eau", p: "Bloc dans un bac d’eau froide, robinet propre, gonflage lent : la compression chauffe le bloc.", hud: [["Gonflage", "230 bar à chaud"]] },
      { t: 30, d: 0, h: "Le bloc refroidit", p: "Gonflé à 230 bar à 45 °C, il descend à 230 × 293 / 318 ≈ <b>212 bar</b> à 20 °C. Ce n’est pas une fuite.", hud: [["Après refroidissement", "≈ 212 bar"]] },
      { t: 60, d: 0, h: "Stocker et transporter", p: "Debout et attaché, ou couché et calé ; jamais au soleil ni dans un coffre brûlant.", mood: "ok" }
    ],
    retenir: ["TIV et requalification à jour, sinon pas de gonflage.", "La température fait varier la pression : P / T constant.", "Gonflage lent, bloc au frais."]
  });

  /* ---------- N4 ---------- */
  C.situ({
    id: "n4-situ-air", m: "n4-air", title: "Gérer l’air de trois plongeurs",
    ctx: "Tu guides trois N2 à 35 m · blocs de 12 et 15 L", team: 4,
    steps: [
      { t: 0, d: 0, h: "Au briefing", p: "« Vous m’annoncez 100 bar et 70 bar. On fait demi-tour sur le premier qui atteint 100 bar. »" },
      { t: 12, d: 35, h: "Le plus gourmand", p: "Lucie, bloc de 12 L, est à 120 bar quand les autres sont à 150. Sur un 12 L, chaque bar vaut moins d’air : elle pilote la plongée.", mood: "warn", hud: [air(120, "Manomètre de Lucie"), air(150, "Les autres")] },
      { t: 16, d: 30, h: "Demi-tour", p: "100 bar pour Lucie : tu fais demi-tour. Il faut l’air de la remontée, des paliers et une réserve pour un partage d’air.", mood: "ok", hud: [air(100, "Manomètre de Lucie")] },
      { t: 32, d: 3, h: "Palier", p: "Lucie arrive à 55 bar au palier : le calcul a tenu.", mood: "ok", hud: [air(55, "Manomètre de Lucie")] }
    ],
    retenir: ["La palanquée se gère sur le plongeur qui a le moins d’air.", "Demi-tour prévu au briefing, avec des seuils clairs.", "Garder de quoi assurer un partage d’air au palier."]
  });
  C.situ({
    id: "n4-situ-orga", m: "n4-orga", title: "Le guide reçoit sa palanquée",
    ctx: "Le DP te confie deux N1 et un PE40 · site à 30 m", noP: true, team: 4,
    steps: [
      { t: 0, d: 0, h: "Les aptitudes décident", p: "Deux N1 (PE20) et un PE40 : la palanquée descend au maximum à la profondeur du moins qualifié, <b>20 m</b>.", hud: [["Profondeur maxi", "20 m", "warn"]] },
      { t: 1, d: 0, h: "Les paramètres du DP", p: "20 m, 40 min, retour au mouillage. Tu les notes, et tu demandes la conduite à tenir en cas de problème." },
      { t: 2, d: 0, h: "Ton briefing", p: "Site, déroulé, signes, air, perte de palanquée, palier. Puis contrôle du matériel de chacun.", mood: "ok" },
      { t: 45, d: 0, h: "Retour", p: "Paramètres réels au DP pour la fiche de sécurité.", mood: "ok" }
    ],
    retenir: ["La palanquée plonge dans les limites de son plongeur le moins qualifié.", "Le guide applique les paramètres du DP.", "Briefing, contrôle, compte rendu."]
  });
  C.situ({
    id: "n4-situ-deco", m: "n4-deco", title: "Ordinateurs différents dans la palanquée",
    ctx: "Tu guides trois plongeurs · 32 m · trois marques d’ordinateurs (valeurs fictives)", team: 4,
    steps: [
      { t: 15, d: 32, h: "Trois écrans", p: "Le tien : NDL 6. Celui de Max : palier de 2 min. Celui de Sara : NDL 9.", hud: [{ g: "ordi", a: "Max · 32 m", b: "DECO 3 m · 2 min", c: "" }] },
      { t: 16, d: 25, h: "Tu suis le plus pénalisant", p: "Vous remontez déjà : en restant au fond, le palier de Max s’allongerait.", mood: "warn" },
      { t: 26, d: 3, h: "Palier pour tous", p: "Toute la palanquée fait le palier de Max, puis un palier de sécurité.", mood: "ok", hud: [{ g: "ordi", a: "Max · 3 m", b: "DECO 1:10", c: "" }] },
      { t: 31, d: 0, h: "Surface", p: "Personne ne part avant les autres.", mood: "ok" }
    ],
    retenir: ["On suit l’ordinateur le plus pénalisant.", "Le guide anticipe : il remonte avant que les paliers s’allongent.", "Un ordinateur par plongeur, toute la journée."]
  });
  C.situ({
    id: "n4-situ-physio", m: "n4-physio", title: "Un plongeur qui panique au fond",
    ctx: "Tu guides deux N2 à 30 m · mauvaise visibilité", team: 3,
    steps: [
      { t: 10, d: 30, h: "Les signes avant-coureurs", p: "Yeux grands ouverts, respiration rapide, gestes désordonnés : Tom panique.", mood: "bad" },
      { t: 10.5, d: 30, h: "Le saisir avant qu’il fonce", p: "Tu le tiens face à toi par le gilet : une panique, c’est le risque d’une remontée en apnée (surpression pulmonaire).", mood: "warn" },
      { t: 12, d: 25, h: "Le faire souffler", p: "Tu lui montres « souffle », tu contrôles la flottabilité pour deux. Moins profond, il se calme.", mood: "warn" },
      { t: 25, d: 3, h: "Paliers sous contrôle", p: "Tu le gardes face à toi jusqu’à la fin, et tu surveilles ton autre plongeur.", mood: "ok" }
    ],
    retenir: ["Panique : risque de remontée en apnée.", "Saisir, faire souffler, gérer la flottabilité pour deux.", "Ne jamais oublier les autres plongeurs."]
  });
  C.situ({
    id: "n4-situ-phys", m: "n4-physique", title: "Calculer l’autonomie de la palanquée",
    ctx: "Trois plongeurs · 30 m · blocs 12 L à 200 bar · réserve 50 bar · 20 L/min en surface", team: 4,
    steps: [
      { t: 0, d: 0, h: "L’air utilisable", p: "12 × (200 − 50) = <b>1 800 L</b> par plongeur.", hud: [["Air utilisable", "1 800 L"]] },
      { t: 5, d: 30, h: "La consommation au fond", p: "20 × 4 = <b>80 L/min</b> à 30 m. Autonomie théorique : 1 800 / 80 ≈ <b>22 min</b>, remontée comprise.", hud: [["Conso à 30 m", "80 L/min"], ["Autonomie", "≈ 22 min", "warn"]] },
      { t: 15, d: 30, h: "Avec un plongeur stressé", p: "S’il consomme 30 L/min : 120 L/min au fond, 15 min. C’est lui qui décide.", mood: "warn", hud: [["Autonomie", "≈ 15 min", "bad"]] },
      { t: 30, d: 0, h: "Prévoir la marge", p: "Le guide planifie 15 min au fond et garde la réserve intacte pour l’imprévu.", mood: "ok" }
    ],
    retenir: ["Autonomie = volume × pression utilisable ÷ (conso × P abs).", "Planifier sur le plus gourmand.", "Toujours garder la réserve."]
  });
  C.situ({
    id: "n4-situ-acc", m: "n4-accidents", title: "Il est remonté en apnée",
    ctx: "Tu guides deux N1 à 15 m · un élève lâche son détendeur et part vers la surface", team: 3,
    steps: [
      { t: 8, d: 15, h: "Il lâche tout", p: "Masque plein d’eau, il panique et remonte en bloquant sa respiration.", mood: "bad" },
      { t: 8.5, d: 0, h: "En surface", p: "15 m → surface : l’air de ses poumons a voulu prendre <b>2,5 fois</b> plus de place. Tu remontes vite mais en expirant, avec l’autre élève.", mood: "bad", hud: [{ g: "bal", l: "Air des poumons (sans expirer)", v: 2.5, txt: "× 2,5", cls: "bad" }] },
      { t: 9, d: 0, h: "Signes", p: "Toux, douleur dans la poitrine : <b>surpression pulmonaire</b> possible. Signal de détresse au bateau.", mood: "bad" },
      { t: 11, d: 0, h: "Prise en charge", p: "À bord : allongé, oxygène, alerte. Pas de réimmersion.", mood: "warn" }
    ],
    retenir: ["Surpression : apnée à la remontée, même depuis peu de profondeur.", "Le guide garde le contact physique des élèves fragiles.", "O₂, alerte, jamais de réimmersion."]
  });
  C.situ({
    id: "n4-situ-modele", m: "n4-modeles", title: "Pourquoi les tissus lents décident",
    ctx: "Deux plongées très différentes · modèle à compartiments (illustration)", noT: true, team: 2,
    steps: [
      { d: 50, h: "Courte et profonde", p: "50 m pendant 10 min : les tissus <b>rapides</b> (période 5 à 10 min) se chargent beaucoup. Ce sont eux qui imposent les paliers profonds." },
      { d: 0, h: "Surface", p: "Les tissus rapides se vident vite ; les lents ont à peine commencé à se charger." },
      { d: 18, h: "Longue et peu profonde", p: "18 m pendant 60 min : les tissus <b>lents</b> (période 60 à 120 min) se chargent à leur tour. Ce sont eux qui décident du palier à 3 m et de l’intervalle avant l’avion.", mood: "warn" },
      { d: 0, h: "Le lendemain", p: "Les tissus lents gardent de l’azote plusieurs heures : d’où les intervalles de 12 h ou plus pour remettre les compteurs à zéro.", mood: "ok" }
    ],
    retenir: ["Compartiments de périodes différentes : chacun se charge à sa vitesse.", "Profond et court : tissus rapides. Long et peu profond : tissus lents.", "Un tissu sursaturé au-delà de son seuil impose un palier."]
  });
  C.situ({
    id: "n4-situ-mat", m: "n4-materiel", title: "Débit continu à 40 m",
    ctx: "Guide en eau froide · 40 m · deux 1ers étages sur deux sorties", team: 3,
    steps: [
      { t: 12, d: 40, h: "Le détendeur fuse", p: "Débit continu sur ton 2e étage principal : à 5 bar, il vide le bloc très vite.", mood: "bad", hud: [air(140)] },
      { t: 12.3, d: 40, h: "Passer sur l’autre sortie", p: "Tu prends ton détendeur de secours (autre 1er étage) et tu fermes le robinet de la sortie qui fuse.", mood: "warn", hud: [air(125)] },
      { t: 14, d: 30, h: "Fin de plongée", p: "Tu signales à ta palanquée : on remonte. Tu n’as plus de détendeur de secours à donner : un plongeur reste près de toi.", mood: "warn" },
      { t: 30, d: 0, h: "Après", p: "Détendeur en révision ; on vérifie la moyenne pression et les joints.", mood: "ok" }
    ],
    retenir: ["Profond et froid : deux détendeurs sur deux sorties.", "Débit continu : passer sur l’autre, fermer la sortie fautive.", "Matériel en panne = fin de plongée."]
  });
  C.situ({
    id: "n4-situ-resp", m: "n4-resp", title: "Le plongeur qui voulait aller plus bas",
    ctx: "Tu guides trois N2 · le DP a fixé 30 m · un plongeur insiste pour aller à 40 m", team: 4,
    marks: [{ d: 30, l: "limite du DP : 30 m", cls: "bad" }],
    steps: [
      { t: 0, d: 0, h: "Au briefing", p: "« On reste à 30 m, ce sont les consignes du DP. » Le guide est responsable de la sécurité de sa palanquée." },
      { t: 15, d: 29, h: "Il descend en douce", p: "Tu le vois partir sous la limite : tu le rattrapes et le fais remonter au signe.", mood: "warn" },
      { t: 30, d: 0, h: "Au retour", p: "Tu le dis au DP. Un accident hors des paramètres engagerait ta responsabilité et celle du club.", mood: "ok" }
    ],
    retenir: ["Le guide fait respecter les paramètres du DP.", "Il rend compte de tout incident.", "Obligation de moyens : briefing, surveillance, assistance."]
  });
  C.situ({
    id: "n4-situ-milieu", m: "n4-milieu", title: "Le courant qui se lève",
    ctx: "Pointe exposée · marée de vives-eaux (coefficient 95) · mise à l’eau à l’étale", team: 4,
    steps: [
      { t: 0, d: 0, h: "Choisir l’heure", p: "Fort coefficient : le courant sera violent aux 3e et 4e heures. Vous plongez à l’étale, pour 40 min maxi.", hud: [["Coefficient", "95", "warn"]] },
      { t: 25, d: 22, h: "Les algues se couchent", p: "Le courant reprend plus tôt que prévu. Tu fais demi-tour et tu ramènes la palanquée à l’abri de la roche.", mood: "warn" },
      { t: 32, d: 6, h: "Palier en dérive", p: "Impossible de revenir au mouillage : palier en pleine eau, parachute envoyé, palanquée groupée.", mood: "warn" },
      { t: 36, d: 0, h: "Récupération", p: "Le bateau suit les bulles et le parachute : il récupère la palanquée en aval.", mood: "ok" }
    ],
    retenir: ["Fort coefficient : courants plus forts, étale courte.", "Courant qui se lève : demi-tour, se mettre à l’abri.", "Dérive : parachute et palanquée groupée."]
  });
})();
