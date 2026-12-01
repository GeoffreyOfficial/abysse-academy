# Abysse Academy

Appli d’apprentissage de la plongée, ludique et hors ligne : N2 et PA20, RIFAP, initiateur, puis la suite vers E2.

- **Cours en couches** : l’essentiel pour l’examen, « Approfondir » pour comprendre, « À retenir », et un onglet « Mon moniteur » pour noter ses questions et cocher ce qui est validé.
- **Jeu** : carte des mondes, étoiles, XP et rangs, combos, jauge d’air, quêtes, trophées, défi apnée, duel.
- **Mémoire** : révisions espacées (flashcards en 5 boîtes), « Sauvetage » des erreurs, rappel des thèmes non revus depuis 10 jours, bouton « Je doute ».
- **Labo** : simulateur de plongée, mode ordinateur, scénarios d’accident, atelier tables (ta propre table du club), calculette.
- **Nouveautés 1.1** : fond marin qui change avec la profondeur, carte en parallaxe avec un plongeur qui descend, boss de fin de monde, aventures à choix, aquarium personnel, mode « 5 minutes », recherche globale, glossaire illustré, page « Mes erreurs fréquentes », gestes tactiles, taille du texte, mode daltonien, lecture vocale.
- **1.1.1** : avatar au choix (plongeur, créature de ton aquarium ou initiale) qui s’équipe en 5 évolutions avec ton niveau ; simulateur avec pause (touche Espace), grandes commandes et pause automatique à la première alarme ; écran d’accueil du mode ordinateur ; question du jour gardée après fermeture ; correction des clics qui ouvraient le mauvais écran et du parcours vers E2 écrasé.
- **1.2** : réinitialisation du profil en 3 étapes (copie de secours gardée) ; Google Drive conseillé à l’accueil et rappelé ; 19 compagnons qui évoluent en 5 formes avec scène d’évolution ; aquarium qui grandit (bocal → océan), fonds, sols, mode nuit, 20 décors à placer soi-même, surnoms, nourrir ; corrections pas à pas avec piège classique et « Revoir le cours » sans quitter la série.
- **2.19.1 · mer en coupe plein cadre, plongeur avec des bras** : la mer en coupe des aventures (briefing, scènes, débrief) remplit toute la largeur de sa carte à toutes les tailles ; sa hauteur reste fixe (176 unités) et sa largeur `W` suit la forme réelle du cadre (`fit()` dans `js/views/story.js`, rejoué au redimensionnement), le décor s’étend en largeur (rayons, algues, vagues, poissons) ; profondeurs, « Limite 20 m », thermocline et repères de fosse restent dans la zone visible malgré le zoom de parallaxe (`PAD()`), sous le HUD. Le plongeur a deux bras animés et une posture selon la plongée (`diverBody(pose)` : nage, descente main au nez, remontée main sur l’inflateur, palier, surface main levée ; binôme paniqué bras en l’air) ; le plongeur de la carte des cours a aussi ses bras. Test `tests/stage.test.js` (toutes les aventures, 10 tailles d’écran, `rapide` sur 3).
- **2.19 · combats de boss « jeu vidéo »** (moteur : `js/views/bossfight.js`, styles : `css/bossfight.css`, contenu : `content/fr/boss-fights.js`) : chaque boss final se joue comme un vrai combat de jeu vidéo calqué sur une plongée (descente, fond, remontée) ou une séance (RIFAP, initiateur, E2). **Air** au manomètre (200 bar) qui baisse pendant la réflexion (plus vite au fond) et à chaque attaque encaissée ; manomètre à zéro = défaite (fin réaliste : le binôme te remonte). **Attaques annoncées** avant chaque question : mirage (une réponse brille, souvent fausse : dégâts doublés), narcose (réponses floues qui changent de place), courant (chrono presque divisé par deux), essoufflement (air qui file 2,5 fois plus vite), procédure d’urgence à remettre dans l’ordre (gestes pièges = air perdu, réussite = contre-attaque de 2 PV), calcul sous pression, charge ultime (dégâts doublés ou contre-attaque), dernier souffle (le boss se soigne si tu te trompes). **Carapace** en phase 2 (2 coups pour la briser, se reforme à chaque erreur), coups critiques (combo, réflexe éclair en phase 3). **Équipement** : lampe ×2 (élimine une mauvaise réponse, dissipe le mirage), octopus du binôme ×1 (+50 bar). Difficulté par niveau (1 à 4 étoiles : air, chrono, dégâts). Briefing avant le combat, cinématique de phase avec profondimètre, effets par attaque (spirale de narcose, courant, masque fissuré, sirène d’urgence, éclats de carapace, K.O. au ralenti, panne d’air), rang S/A/B/C et statistiques (air restant, pièges déjoués, urgences gérées). Enregistrements inchangés (`S.boss[wid]`, + `rank`, `air`) ; gardiens inchangés. Test e2e « Boss jeu vidéo (2.19) ».
- **2.18 · cours enrichis et mises en situation animées** : chaque cours N2 raconte une plongée réaliste étape par étape (mer en coupe animée, palanquée qui suit son profil, manomètre, ordinateur, ballon, pressions partielles, « Pourquoi ? », puis « Ce qu’il faut retenir » et un défi) ; 26 mises en situation au total (N2, découverte, N1, RIFAP avec frise du temps, Nitrox, N3, N4, E1, E2) dans `content/fr/situ-*.js`, moteur `js/views/situ.js` + `css/app-situ.css`, déclarées par `AA.content.situ`. Audit des cours et grille de couverture des programmes : compléments dans `content/fr/cours-218.js` (lire la table pas à pas, remontée rapide MN90, carte des barotraumatismes, froid, matériel exigé en autonomie, fiche de sécurité, panne d’air geste par geste, météo et échelle de Beaufort, procédures de table N3) et 10 questions ajoutées en fin de quiz.
- **2.17 · quiz plus variés et plus exigeants** (moteur : `js/views/quizmix.js`, rendu dans `js/views/quiz.js`, styles : `css/app-mix.css`, contenu : `content/fr/quiz-mix.js`, `content/fr/quiz-multi.js`, `content/fr/qcm-audit-mix.js`, mesures : `node tests/quiz-metrics.js`) : **questions à plusieurs bonnes réponses** (« coche tout ce qui est juste », juste seulement si rien ne manque et rien n’est en trop ; au moins une par thème, 2, 3 ou 4 bonnes réponses) et **questions croisées** qui mêlent plusieurs cours d’un niveau (`mods`), proposées quand tous leurs cours sont lus : 1 croisée + 1 à plusieurs réponses par série de thème, 2 à 4 croisées et 1 à 2 à plusieurs réponses au brevet blanc (tout le niveau au programme), croisées en QCM dans les gardiens et les boss. Audit : 39 jeux de mauvaises réponses trop faciles réécrits en erreurs plausibles (la bonne réponse et sa place ne bougent pas), 36 questions qui en répétaient une autre réécrites sous un autre angle (même identifiant), 20 scènes d’aventures et de quêtes de boss et le jeu Incident durcis. Sous `AA_PLAIN`, rien n’est injecté. Tests : section content « Questions croisées et à plusieurs réponses », section e2e du même nom, doublons d’énoncé connus 11 → 6.
- **2.16 · formules lisibles, sigles cliquables, carnet de notes** (`js/views/v216.js`, `css/app-216.css`) : les blocs `.formula` sont mis en forme ligne par ligne (membre de gauche en couleur, opérateurs espacés, vraies fractions lues « a / b » par la synthèse vocale, unités en pastille, conditions en petit) ; les calculs des exemples chiffrés (`<pre>`) deviennent des étapes avec le résultat final mis en avant ; les formules en gras dans le texte et dans « À retenir » ont leur pastille. Les sigles de `content/fr/sigles.js` sont cliquables dans les textes (bulle : forme développée, explication, glossaire, cours ; doigt, souris, Entrée/Échap). « À retenir » : marges intérieures sur ordinateur, encadré latéral en haut de la colonne, grille numérotée. Notes : carnet `#/notes` (S.nb) avec note du cours, « Noter ce passage » (sélection), note d’intertitre, de question (sous la correction), de terme du glossaire, notes libres ; recherche tolérante, filtres, tri par cours, épingles, export Markdown, notes dans la recherche générale, touche N ; écrites au fil de la frappe et fusionnées note par note entre appareils (la plus récente gagne, suppressions comprises).
- **2.15.2 · bouton retour et simulateur à la hauteur de l’écran** : le « < » du débrief du simulateur ramène à la liste des missions (il pointait vers l’adresse déjà affichée et ne faisait rien) ; filet général dans le routeur pour tout lien vers l’écran affiché ; le retour du téléphone annulé pendant une session (« Rester ») ne saute plus un écran ensuite. Simulateur : la mer en coupe prend la hauteur visible mesurée (barre du haut, titre, barre du bas, encoche) pour que Purger / Inspirer / Expirer / Gonfler restent toujours à l’écran, titre sur une ligne avec la pause à droite, commandes en colonne à droite sur téléphone couché ou PC très bas (`fit()` dans `js/views/v212.js`, `css/app-212.css`).
- **2.15.1 · état de réussite des jeux fiable** : le simulateur de plongée ne reprend plus le record de l’ancien jeu « Palier en direct » (avant 2.12) ; ce record est mis de côté (`games.palier.old`) et l’état, le % et le « Record » de la tuile sont recalculés sur les seules plongées du simulateur (réparation unique `AA.tier.heal`, marquée `games.palier.v2151`). Pour tous les jeux, une ancienne valeur ne compte comme vraie partie que si elle se convertit exactement dans le barème (signes, incidents, aventures, scénario réussi) ; sinon (chasse gagnée = 70 % au moins, sauvetage) elle n’est affichée qu’en attendant la première vraie partie, puis remplacée. Test e2e « État de réussite des jeux (2.15.1) ».
- **2.15 · aventures « jeu vidéo » et rendu 3D** (moteur : `js/views/story.js`, rendu et collection : `js/views/v215.js`, styles : `css/app-215.css`, contenu : `content/fr/stories-215.js`) :
  - **Plongeur en difficulté en direct** (`rescue`) : chrono, gestes à enchaîner dans l’ordre, pièges (−4 s), puis **remontée contrôlée jouée à la main** (purger / gonfler, l’air des gilets se dilate selon Mariotte, zone verte sous 15 m/min).
  - **Chaîne de conséquences** : une petite erreur (`slip` + `flag`) ne se voit pas tout de suite ; plus tard, la scène change (`when`) et l’incident arrive (`cause`), expliqué au débrief.
  - **Dialogues** (`talk`, réponses `say`) et **embranchements** (deux bons choix, l’un marqué `br`).
  - **Rôles** (autonome, encadré, guide, DP…) et **sites** (mer, tombant, épave, grotte, dérive, lac, fosse) avec décor, couleurs, risques et responsabilités au briefing.
  - **Événements rares** tirés au hasard (dauphins, orage, panne d’ordinateur, fil de pêche, moteur au-dessus, méduses, mérou, courant, lampe).
  - **Collection** (`#/collection`) : boussole des sites, carte des aventures, médailles et meilleurs profils, rôles joués, événements rares.
  - **Rendu 3D** : plans en parallaxe (souris, gyroscope), neige marine, caustiques, couleurs absorbées avec la profondeur, HUD façon console, caméra qui plonge à chaque scène, écran de victoire cinématique ; arènes de boss et de gardien en profondeur (sol en perspective, abysses, impacts, éclats). Tout se coupe avec « Réduire les animations ».
  - 5 aventures N2 : La fosse de 20 m, La dérive du Cap Corbeau, La grotte des Échos, Le lac de Brumeval, Dans la peau de la DP.
- **2.14 · aventures « wahou »** (moteur : `js/views/story.js`, styles : `css/app-214.css`, contenu : `content/fr/stories-214.js`) :
  - **Briefing** (ordre de plongée) : profil prévu en pointillés, limite du jour, palanquée, phases, nombre de décisions, de calculs et de conséquences ; choix du mode **Exploration** (sans chrono, coup de pouce pour les calculs) ou **Expert** (30 s par décision, 75 s par calcul, 3 vies, sans coup de pouce).
  - **Mer en coupe animée** : bateau, vagues, rayons, poissons, fond ; le plongeur glisse à sa profondeur et le profil réel se dessine (point vert = juste du premier coup, rouge = erreur) ; ligne de limite qui clignote si on la dépasse ; alarme rouge en cas d’incident (`inc`) ou de conséquence (`alt`) ; gardien qui rôde dans les quêtes des boss.
  - **Instruments** : ordinateur (prof, max), manomètre (champ `air` des scènes), jauge de sécurité (100 ; −15 par première erreur, −25 si elle a une conséquence, −10 pour un calcul faux, −15 pour un temps écoulé), vies en Expert. Phases : préparation, mise à l’eau, descente, fond, remontée, surface (déduites des profondeurs, ou champ `ph`).
  - **Scènes de calcul** (`calc: { a, tol, unit, e, m, go, hint }`) : on tape le résultat ; juste ou faux, l’explication donne le calcul. Réponses des scènes à choix **mélangées** à chaque partie.
  - **Débrief** : profil prévu contre réel, erreurs numérotées sur le profil et expliquées (ton choix, le bon, pourquoi, lien vers le cours), chiffres de la plongée, rang de couleur 2.13 (Légendaire = sans faute en Expert ; fin ratée ou plus de vies : au plus 45 %). Liste des aventures colorée selon le meilleur résultat.
  - **Nouvelles aventures N2** : « Le tombant des Moines » (autonomie 20 m, panne d’air du binôme, 3 calculs) et « L’épave du Saint-Lys » (encadré 35 m, narcose, perte de palanquée, 3 calculs). Quête du boss N2 : 2 calculs et une conséquence (dépasser 40 m).
- **2.13 · couleur des mises en situation** : chaque bouton (tuiles « Mises en situation » de l’espace Jeux, missions du simulateur, incidents, scénarios d’accident) prend la couleur de son **meilleur** résultat, avec une icône et un libellé écrits (jamais la couleur seule) et une légende « Comment c’est calculé ? ». Seuils sur le meilleur score ramené en % :

  | État | Condition |
  |---|---|
  | Jamais fait | aucune partie |
  | Raté | moins de 50 %, ou partie perdue (plus d’air, stress au maximum, plus de vies) |
  | Pas terrible | 50 à 74 % |
  | Réussi | 75 à 99 % |
  | Totalement réussi | 100 % (sans faute) |
  | Légendaire (nacre et or, reflets et étincelles) | sans faute + l’exploit du jeu : simulateur 100/100 deux fois de suite sur la même mission ; chasse sans erreur en 60 s max ; signes 10/10 en 5 s max par réponse ; sauvetage sans erreur en 4 s max par geste en moyenne ; incident 5/5 en 6 s max par décision ; scénario sans faute du premier coup ou 3 fois de suite |

  Calcul du % : simulateur = score du débrief ; chasse = 100 / 85 / 70 % selon les vies perdues, < 50 % si erreurs non trouvées ; signes = 10 % par bonne réponse ; sauvetage = 100 % − 15 % par erreur ; incident = 20 % par bonne décision ; scénario = part des bons réflexes. Code : `js/views/v213.js`, `css/app-213.css`, `content/fr/tier213.js`.
- **Partout** : du petit téléphone (Z Fold fermé) à l’écran 4K. Sur ordinateur, menu latéral, colonnes, raccourcis clavier (`/` ou Ctrl+K pour chercher, A à D pour répondre, Entrée pour continuer).
- **Hors ligne** : appli installable (PWA). Progression stockée sur l’appareil (IndexedDB + localStorage), copies de secours quotidiennes.
- **Synchro** : Google Drive entre téléphone et ordinateur (un seul fichier, droit `drive.file`), ou transfert sans compte par lien ou fichier.

## Synchronisation Google Drive

L’identifiant client Google est dans `js/core/ns.js` (`AA.CONFIG.googleClientId`). C’est celui de l’appli Budget : l’origine `https://geoffreyofficial.github.io` y est déjà autorisée, rien à faire. Pour utiliser un autre projet Google : Console Google Cloud → API Google Drive activée → écran de consentement (scope `drive.file`) → identifiant client « Application Web » avec cette origine, puis colle-le dans `ns.js` ou dans l’écran Sauvegarde (Réglage avancé).

## Tests

- `node tests/content.test.js` : vérifie le contenu (questions, calculs, glossaire, aventures…) et que **l’ordre des questions n’a pas changé** (la progression y est attachée). Après avoir ajouté des questions à la fin d’un module : `node tests/content.test.js --update`.
- `npm install && npm test` : ajoute les tests dans un vrai navigateur (tous les écrans à 5 largeurs, parties de jeu, reprise des sauvegardes, hors ligne).
- Sur GitHub, ces tests tournent tout seuls à chaque envoi (onglet **Actions**).

## Mettre en ligne sur GitHub Pages

1. Crée un dépôt GitHub (par exemple `abysse-academy`).
2. Envoie tout le contenu de ce dossier à la racine du dépôt (sauf `dist/` si tu veux).
3. Dans **Settings → Pages**, choisis la branche `main` et le dossier `/ (root)`.
4. Ouvre l’adresse donnée par GitHub sur ton téléphone, puis **Réglages → Installer l’appli**.

Le fichier `.nojekyll` évite que GitHub transforme les fichiers.

## Version un seul fichier

`dist/abysse-academy.html` contient toute l’appli (polices comprises). Il s’ouvre directement dans un navigateur, même sans connexion, mais ne s’installe pas comme une appli.

## Mettre à jour

1. Modifie les fichiers (voir `CONTRIBUTING.md`).
2. Change le numéro `AA.VERSION` dans `js/core/ns.js`.
3. Lance `python3 build.py`, puis les tests : il régénère `index.html`, `sw.js` et `dist/abysse-academy.html`.
4. Publie. Les téléphones affichent « Nouvelle version », un toucher suffit.

## Reprise de l’ancienne appli

Au premier lancement, Abysse Academy récupère automatiquement la progression d’« Ardoise N2 » si elle est sur le même navigateur et la même adresse. Sinon : exporte la sauvegarde depuis l’ancienne appli et importe-la dans **Réglages → Sauvegarde et synchro → Recevoir une progression**.

## Avertissement

Les contenus sont écrits pour aider à apprendre. Ils ne remplacent ni le moniteur ni les textes officiels. Les points à faire valider sont listés dans **Réglages → À faire valider par ton moniteur**. L’appli ne reproduit pas les valeurs des tables MN90.
