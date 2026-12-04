/* =====================================================================
   Abysse Academy 2.55 · APNÉE · mondes, boss, sigles
   Discipline séparée de la plongée bouteille : chaque monde porte
   univers:"apnee" (voir js/core/univers.js). Les identifiants commencent
   par « ap- » : aucune collision possible avec la plongée bouteille.
   Parcours inspiré du cursus FFESSM (niveaux A1 à A4). Profondeurs,
   conditions d'accès et programme : À FAIRE VALIDER par un moniteur
   d'apnée (sources publiques, manuels fédéraux non consultés).
   ===================================================================== */
(function () {
  "use strict";
  const C = AA.content;
  C.apnee = {
    /* Bandeau affiché en tête de chaque cours d'apnée. */
    valid: `<div class="callout check apn-valid"><span class="eyebrow">À faire valider</span>Cours d’apnée rédigé pour l’appli à partir de sources publiques. <b>Fais-le relire par ton moniteur d’apnée</b> avant de t’y fier : les règles et les profondeurs peuvent varier selon la fédération et le club.</div>`,
    safe: `<div class="callout trap"><span class="eyebrow">Sécurité</span>On ne s’entraîne <b>jamais à retenir son souffle seul dans l’eau</b>, ni en voiture, ni dans un bain. À sec, assis, avec quelqu’un à côté, c’est le seul cadre pour les exercices de ce cours.</div>`
  };

  C.world({ id: "ap-init", univers: "apnee", order: 0, short: "Initiation", title: "Initiation · La surface", sub: "Première apnée : détente, souffle, sécurité de base.", icon: "wave", color: "--world-dec", unlock: null, surface: "Surface · 0 m",
    boss: { name: "La Méduse paisible", depth: "−3 m", creature: "jelly", intro: "Une méduse flotte entre deux eaux. Détente, respiration, sécurité : montre que tu as compris les bases avant ton premier niveau.", win: "La méduse s’écarte doucement. Le monde A1 est ouvert.", n: 10, hp: 7 } });
  C.world({ id: "ap-a1", univers: "apnee", order: 1, short: "A1", title: "A1 · Le lagon calme", sub: "Premier niveau : réflexe d’immersion, pression, oreilles, binôme.", icon: "lungs", color: "--world-n1", unlock: { world: "ap-init", all: true }, surface: "Lagon · 0 m",
    boss: { name: "La Tortue de la baie", depth: "−6 m", creature: "turtle", intro: "Une vieille tortue patrouille dans le lagon. Elle te laisse passer si tu connais ton corps, la pression et le protocole de surface.", win: "La tortue te laisse le passage. Le monde A2 est ouvert.", n: 12, hp: 9 } });
  C.world({ id: "ap-a2", univers: "apnee", order: 2, short: "A2", title: "A2 · Le tombant bleu", sub: "Premier niveau d’autonomie : flottabilité, besoin de respirer, technique.", icon: "dive", color: "--world-n2", unlock: { world: "ap-a1", all: true }, surface: "Tombant · 0 m",
    boss: { name: "La Raie du tombant", depth: "−10 m", creature: "ray", intro: "Une raie glisse le long du tombant. Lestage, physiologie, technique : elle observe si tu peux plonger en autonomie.", win: "La raie s’éloigne en ondulant. Le monde A3 est ouvert.", n: 16, hp: 12 } });
  C.world({ id: "ap-rifaa", univers: "apnee", order: 2.5, short: "RIFAA", title: "RIFAA · Les récifs", sub: "Réagir face à un accident d’apnée : syncope, alerte, oxygène.", icon: "buoy", color: "--world-rifap", unlock: { world: "ap-a2", boss: true }, surface: "Récif · 0 m",
    boss: { name: "La Murène des récifs", depth: "Récif 3", creature: "moray", intro: "La murène guette ceux qui hésitent. Syncope, alerte, oxygène, bilan : montre que tu sais réagir sans perdre une seconde.", win: "La murène retourne dans son trou. Tu sais secourir un apnéiste.", n: 14, hp: 10 } });
  C.world({ id: "ap-a3", univers: "apnee", order: 3, short: "A3", title: "A3 · Le grand bleu proche", sub: "Jusqu’à environ 20 m : barotraumatismes, entraînement, secours.", icon: "compass", color: "--world-n3", unlock: { world: "ap-a2", boss: true }, surface: "Grand bleu · 0 m",
    boss: { name: "Le Thon rouge", depth: "−20 m", creature: "fish", intro: "Un thon rouge fuse dans le bleu. Barotraumatismes, entraînement, secours : il ne ralentit pas pour toi.", win: "Le thon repart d’un coup de queue. Le monde A4 est ouvert.", n: 18, hp: 13 } });
  C.world({ id: "ap-a4", univers: "apnee", order: 4, short: "A4", title: "A4 · Le grand large", sub: "Jusqu’à environ 40 m : physiologie de la profondeur, organisation d’une séance.", icon: "trophy", color: "--world-e2", unlock: { world: "ap-a3", all: true }, surface: "Grand large · 0 m",
    boss: { name: "Le Géant du grand bleu", depth: "−40 m", creature: "sunfish", intro: "Une silhouette immense monte du bleu profond. Profondeur, planification, sang-froid : montre que tu sais préparer et sécuriser une séance.", win: "Le géant s’enfonce dans le bleu. Tu as terminé le parcours d’apnée.", n: 20, hp: 14 } });

  /* Sigles utilisés dans les questions d'apnée : [sigle, motif, forme développée, la notion en une phrase]. */
  C.sigles = (C.sigles || []).concat([
    ["FFESSM", "\\bFFESSM\\b", "Fédération française d’études et de sports sous-marins", "La fédération française qui délivre les brevets de plongée et d’apnée (niveaux A1 à A4 en apnée)."],
    ["A1 à A4", "\\bA[1-4]\\b", "Niveaux d’apnée 1 à 4 (cursus FFESSM)", "Les quatre niveaux d’apnéiste : A1 (premier niveau, encadré), A2 (premier niveau d’autonomie), A3 (environ 20 m), A4 (environ 40 m)."],
    ["RIFAA", "\\bRIFAA\\b", "Réactions et intervention face à un accident d’apnée", "La qualification de secours propre à l’apnée : reconnaître une syncope, alerter, ventiler, donner l’oxygène."],
    ["IE", "\\bIE[12]?\\b", "Initiateur Entraîneur", "Le premier niveau de cadre d’apnée : il encadre et fait progresser les premiers niveaux."],
    ["LMC", "\\bLMC\\b", "Perte de contrôle moteur (Loss of Motor Control)", "Avant la syncope, les gestes deviennent saccadés : c’est un signal d’alerte, l’apnéiste doit être secouru sans attendre."],
    ["STA", "\\bSTA\\b", "Apnée statique (Static Apnea)", "L’apnée immobile, le visage dans l’eau, en piscine ou au bord : c’est l’exercice de base du souffle."],
    ["DYN", "\\bDYN\\b", "Apnée dynamique (Dynamic Apnea)", "Une distance parcourue sous l’eau en apnée, en piscine, avec ou sans palmes."],
    ["CWT", "\\bCWT\\b", "Poids constant (Constant Weight)", "Une descente le long d’une ligne avec palmes, sans changer de lest en route : la discipline de profondeur la plus courante."],
    ["BTT", "\\bBTT\\b", "Blow, Tap, Talk (souffler, tapoter, parler)", "Les trois gestes pour réveiller un apnéiste qui a perdu connaissance : souffler sur son visage, tapoter ses joues, lui parler fort."],
    ["DNF", "\\bDNF\\b", "Dynamique sans palmes (Dynamic No Fins)", "Une distance parcourue sous l’eau en piscine, sans palmes : l’effort est plus intense qu’avec palmes."],
    ["CNF", "\\bCNF\\b", "Poids constant sans palmes (Constant No Fins)", "Une descente et une remontée en profondeur sans palmes, uniquement à la force des bras et des jambes."],
    ["FIM", "\\bFIM\\b", "Immersion libre (Free Immersion)", "Une descente et une remontée en se tirant sur la ligne, sans palmes."]
  ]);
  C.siglesOk = (C.siglesOk || []).concat(["MEF", "MEF1", "MEF2", "VRAI", "ET"]);

  /* Combat de boss : trois phases, effets d'attaque communs (voir boss-fights.js). */
  const B = (C.bossFight = C.bossFight || {});
  B["ap-init"] = { diff: 1,
    phases: [{ n: "La mise à l'eau", d: "0 m", say: "Doucement… la précipitation, c'est mon terrain de jeu." }, { n: "La détente", d: "−1 m", say: "Respire. Plus lentement. Encore plus lentement." }, { n: "Le retour", d: "−3 m → surface", say: "Un binôme, un signe, une sortie propre : tu sais ça, toi ?" }],
    names: { bite: "Frôlement de tentacule", trouble: "Eau laiteuse", courant: "Petit courant", souffle: "Envie de respirer", proc: "Petit souci en surface", last: "Dérive tranquille" },
    last: "La méduse dérive au large pour reprendre des forces !", lose: "Tu as manqué de souffle : ton binôme te ramène à la surface. La méduse flotte, imperturbable." };
  B["ap-a1"] = { diff: 2,
    phases: [{ n: "La descente", d: "0 → −3 m", say: "Tes oreilles, ton masque, ton lest : tout est prêt ?" }, { n: "Le fond du lagon", d: "−6 m", say: "La pression grimpe vite près de la surface. Tu le savais ?" }, { n: "La remontée", d: "−6 m → surface", say: "Un signe, un souffle, une sortie propre : le protocole de surface, c'est maintenant !" }],
    names: { bite: "Coup de carapace", trouble: "Sable soulevé", courant: "Courant de la baie", souffle: "Envie de respirer", proc: "Incident en surface", last: "Plongée sous le sable" },
    last: "La tortue s'enfonce dans le sable pour reprendre des forces !", lose: "Ton souffle est épuisé : ton binôme te récupère en surface. La tortue garde la baie." };
  B["ap-a2"] = { diff: 3,
    phases: [{ n: "La descente", d: "0 → −6 m", say: "Tu flottes encore. Où bascule ta flottabilité, plongeur ?" }, { n: "Le fond", d: "−10 m", say: "Ton corps réclame de l'air. Ce n'est pas le manque d'oxygène qui parle, tu sais ?" }, { n: "La remontée", d: "−10 m → surface", say: "C'est ici que les apnéistes perdent connaissance. Garde la tête froide." }],
    names: { bite: "Coup d'aile", trouble: "Nuage de plancton", narcose: "Vertige du bleu", courant: "Courant du tombant", souffle: "Envie de respirer", proc: "Syncope en surface", calc: "Calcul de lestage", charge: "Plongeon de la raie", last: "Glissade au large" },
    last: "La raie glisse le long du tombant pour reprendre des forces !", lose: "Tu as tenu trop longtemps : ton binôme te ramène et te surveille. La raie reprend sa ronde." };
  B["ap-rifaa"] = { diff: 3,
    phases: [{ n: "L'alerte", d: "En surface", say: "Un apnéiste remonte… et ne répond plus. Le vois-tu seulement ?" }, { n: "Les gestes", d: "Au bord", say: "Voies aériennes, ventilation, oxygène : chaque seconde compte !" }, { n: "L'évacuation", d: "Vers les secours", say: "Qui appelles-tu ? Que dis-tu ? Le temps file…" }],
    names: { bite: "Morsure du récif", trouble: "Cohue au bord", narcose: "Panique", courant: "Clapot qui gêne", souffle: "Stress du sauveteur", proc: "Syncope en surface", calc: "Calcul de débit", charge: "Morsure fatale", last: "Repli dans le corail" },
    last: "La murène se replie dans le corail pour reprendre des forces !", lose: "Tu as trop hésité : un autre secouriste prend le relais. La murène retourne dans son trou." };
  B["ap-a3"] = { diff: 3,
    phases: [{ n: "La descente", d: "0 → −10 m", say: "À chaque mètre, tes poumons se compressent. Tes oreilles suivent ?" }, { n: "Le fond", d: "−20 m", say: "Les poumons ne font plus que le quart de leur volume. Tiens bon." }, { n: "La remontée", d: "−20 m → surface", say: "Le plus dangereux, c'est la fin : les derniers mètres, la surface." }],
    names: { bite: "Coup de queue", trouble: "Banc de sardines", narcose: "Ivresse du bleu", courant: "Courant du large", souffle: "Envie de respirer", proc: "Syncope à la surface", calc: "Calcul de volume", charge: "Charge du thon", last: "Fuite dans le bleu" },
    last: "Le thon fuse dans le bleu pour reprendre des forces !", lose: "Ton souffle est à bout : ton binôme te sécurise en surface. Le thon file dans le bleu." };
  B["ap-a4"] = { diff: 4,
    phases: [{ n: "Le briefing", d: "Sur le bateau", say: "Météo, courant, ligne, binôme : as-tu tout prévu ?" }, { n: "La descente", d: "−40 m", say: "À 40 mètres, ton corps n'est plus le même. Ton sang afflue vers le cœur…" }, { n: "La remontée", d: "−40 m → surface", say: "Les derniers mètres décident de tout. Un binôme, un signe, une sortie propre." }],
    names: { bite: "Remous du géant", trouble: "Eau profonde", narcose: "Ivresse des profondeurs", courant: "Courant de la ligne", souffle: "Envie de respirer", proc: "Syncope en surface", calc: "Calcul de volume", charge: "Montée du géant", last: "Retour dans l'abîme" },
    last: "Le géant replonge dans l'abîme pour reprendre des forces !", lose: "Tu as dépassé ta limite : l'équipe de sécurité te ramène. Le géant garde le grand bleu." };

  /* Outils d'écriture : mise en situation courte [temps, profondeur, titre, texte, humeur]. */
  C.apnee.situ = (id, m, title, ctx, steps, retenir) => C.situ({ id, m, title, ctx, team: 2,
    steps: steps.map(([t, d, h, p, mood]) => (mood ? { t, d, h, p, mood } : { t, d, h, p })), retenir });
})();
