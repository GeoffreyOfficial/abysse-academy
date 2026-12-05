# Abysse Academy

Appli d’apprentissage de la plongée, ludique et hors ligne : N2 et PA20, RIFAP, initiateur, puis la suite vers E2.

- **Cours en couches** : l’essentiel pour l’examen, « Approfondir » pour comprendre, « À retenir », et un onglet « Mon moniteur » pour noter ses questions et cocher ce qui est validé.
- **Jeu** : carte des mondes, étoiles, XP et rangs, combos, jauge d’air, quêtes, trophées, défi 60 s, duel.
- **Mémoire** : révisions espacées (flashcards en 5 boîtes), « Sauvetage » des erreurs, rappel des thèmes non revus depuis 10 jours, bouton « Je doute ».
- **Labo** : simulateur de plongée, mode ordinateur, scénarios d’accident, atelier tables (ta propre table du club), calculette.
  - **Plongeur en difficulté en direct** (`rescue`) : chrono, gestes à enchaîner dans l’ordre, pièges (−4 s), puis **remontée contrôlée jouée à la main** (purger / gonfler, l’air des gilets se dilate selon Mariotte, zone verte sous 15 m/min).
  - **Chaîne de conséquences** : une petite erreur (`slip` + `flag`) ne se voit pas tout de suite ; plus tard, la scène change (`when`) et l’incident arrive (`cause`), expliqué au débrief.
  - **Dialogues** (`talk`, réponses `say`) et **embranchements** (deux bons choix, l’un marqué `br`).
  - **Rôles** (autonome, encadré, guide, DP…) et **sites** (mer, tombant, épave, grotte, dérive, lac, fosse) avec décor, couleurs, risques et responsabilités au briefing.
  - **Événements rares** tirés au hasard (dauphins, orage, panne d’ordinateur, fil de pêche, moteur au-dessus, méduses, mérou, courant, lampe).
  - **Collection** (`#/collection`) : boussole des sites, carte des aventures, médailles et meilleurs profils, rôles joués, événements rares.
  - **Rendu 3D** : plans en parallaxe (souris, gyroscope), neige marine, caustiques, couleurs absorbées avec la profondeur, HUD façon console, caméra qui plonge à chaque scène, écran de victoire cinématique ; arènes de boss et de gardien en profondeur (sol en perspective, abysses, impacts, éclats). Tout se coupe avec « Réduire les animations ».
  - 5 aventures N2 : La fosse de 20 m, La dérive du Cap Corbeau, La grotte des Échos, Le lac de Brumeval, Dans la peau de la DP.
  - **Briefing** (ordre de plongée) : profil prévu en pointillés, limite du jour, palanquée, phases, nombre de décisions, de calculs et de conséquences ; choix du mode **Exploration** (sans chrono, coup de pouce pour les calculs) ou **Expert** (30 s par décision, 75 s par calcul, 3 vies, sans coup de pouce).
  - **Mer en coupe animée** : bateau, vagues, rayons, poissons, fond ; le plongeur glisse à sa profondeur et le profil réel se dessine (point vert = juste du premier coup, rouge = erreur) ; ligne de limite qui clignote si on la dépasse ; alarme rouge en cas d’incident (`inc`) ou de conséquence (`alt`) ; gardien qui rôde dans les quêtes des boss.
  - **Instruments** : ordinateur (prof, max), manomètre (champ `air` des scènes), jauge de sécurité (100 ; −15 par première erreur, −25 si elle a une conséquence, −10 pour un calcul faux, −15 pour un temps écoulé), vies en Expert. Phases : préparation, mise à l’eau, descente, fond, remontée, surface (déduites des profondeurs, ou champ `ph`).
  - **Scènes de calcul** (`calc: { a, tol, unit, e, m, go, hint }`) : on tape le résultat ; juste ou faux, l’explication donne le calcul. Réponses des scènes à choix **mélangées** à chaque partie.
  - **Débrief** : profil prévu contre réel, erreurs numérotées sur le profil et expliquées (ton choix, le bon, pourquoi, lien vers le cours), chiffres de la plongée, rang de couleur 2.13 (Légendaire = sans faute en Expert ; fin ratée ou plus de vies : au plus 45 %). Liste des aventures colorée selon le meilleur résultat.
  - **Nouvelles aventures N2** : « Le tombant des Moines » (autonomie 20 m, panne d’air du binôme, 3 calculs) et « L’épave du Saint-Lys » (encadré 35 m, narcose, perte de palanquée, 3 calculs). Quête du boss N2 : 2 calculs et une conséquence (dépasser 40 m).

  | État | Condition |
  |---|---|
  | Jamais fait | aucune partie |
  | Raté | moins de 50 %, ou partie perdue (plus d’air, stress au maximum, plus de vies) |
  | Pas terrible | 50 à 74 % |
  | Réussi | 75 à 99 % |
  | Totalement réussi | 100 % (sans faute) |
  | Légendaire (nacre et or, reflets et étincelles) | sans faute + l’exploit du jeu : simulateur 100/100 deux fois de suite sur la même mission ; chasse sans erreur en 60 s max ; signes 10/10 en 5 s max par réponse ; sauvetage sans erreur en 4 s max par geste en moyenne ; incident 5/5 en 6 s max par décision ; scénario sans faute du premier coup ou 3 fois de suite |

  Calcul du % : simulateur = score du débrief ; chasse = 100 / 85 / 70 % selon les vies perdues, < 50 % si erreurs non trouvées ; signes = 10 % par bonne réponse ; sauvetage = 100 % − 15 % par erreur ; incident = 20 % par bonne décision ; scénario = part des bons réflexes. Code : `js/views/rangs-situations.js`, `css/rangs-situations.css`, `content/fr/rangs-situations.js`.
- **Partout** : du petit téléphone (Z Fold fermé) à l’écran 4K. Sur ordinateur, menu latéral, colonnes, raccourcis clavier (`/` ou Ctrl+K pour chercher, A à D pour répondre, Entrée pour continuer).
- **Hors ligne** : appli installable (PWA). Progression stockée sur l’appareil (IndexedDB + localStorage), copies de secours quotidiennes.
- **Synchro** : Google Drive entre téléphone et ordinateur (un seul fichier, droit `drive.file`), ou transfert sans compte par lien ou fichier.

> Historique des versions : [docs/HISTORIQUE.md](docs/HISTORIQUE.md) (archive) puis le Journal des ajouts de [docs/EQUIPE.md](docs/EQUIPE.md). **Ne pas ajouter de ligne de version dans ce README** (fichier modifié par tous les fils : conflits).

## Apnée (2.55)

L’appli propose deux disciplines séparées : plongée bouteille et apnée (A1 à A4 + RIFAA). On choisit au premier lancement ou dans Profil › Mes disciplines ; l’icône de l’en-tête bascule à tout moment. Chaque discipline a son niveau, ses mondes et ses quiz, jamais mélangés (`js/core/univers.js`). Le contenu d’apnée est dans `content/fr/apnee/` (identifiants préfixés `ap-`) : **à faire valider par un moniteur d’apnée**. Les signalements portent le champ `univers`.

## Synchronisation Google Drive

L’identifiant client Google est dans `js/core/ns.js` (`AA.CONFIG.googleClientId`). C’est celui de l’appli Budget : l’origine `https://geoffreyofficial.github.io` y est déjà autorisée, rien à faire. Pour utiliser un autre projet Google : Console Google Cloud → API Google Drive activée → écran de consentement (scope `drive.file`) → identifiant client « Application Web » avec cette origine, puis colle-le dans `ns.js` ou dans l’écran Sauvegarde (Réglage avancé).

## Structure du code

- `js/core/` le moteur, `js/ui/` les éléments d’interface, `js/views/` les écrans, `content/fr/` les contenus, `css/` les styles, `locales/fr.js` les textes.
- Chaque fichier porte le **nom de sa fonction** et son en-tête dit à quoi il sert. `js/manifest.js` liste les fichiers dans l’ordre de chargement (commenté par groupes).
- `index.html` et `sw.js` sont générés : après toute modification, `python3 build.py`.
- Le détail (où ajouter une question, un cours, une aventure…) et la table des anciens noms de fichiers sont dans `CONTRIBUTING.md`.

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
