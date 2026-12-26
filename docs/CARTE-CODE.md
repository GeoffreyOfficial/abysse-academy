# CARTE-CODE.md · carte du code (généré, ne pas modifier à la main)

> Généré par `node scripts/carte-code.js` à partir des en-têtes de fichiers, des `AA.view(...)`, des `AA.S.xxx` et des références dans `tests/`. `tests/carte-code.test.js` échoue si ce fichier est périmé : relance la commande puis commite. Un fichier sans en-tête apparaît « sans en-tête : à ajouter ».
> **N°** = rang de chargement dans `js/manifest.js` (un fichier chargé plus tard peut redéfinir un écran ou un export des précédents). Pour savoir où modifier quoi, commence par l'index de `docs/EQUIPE.md`.

## Écrans (`AA.view`) : qui les définit

Le **dernier** fichier de la liste est celui qui est affiché ; les précédents sont des versions anciennes encore chargées. Modifie le dernier.

| Écran | Fichiers (ordre de chargement) |
|---|---|
| `#/about` | **`about.js`** |
| `#/apnee-outils` | **`apnee-outils.js`** |
| `#/apx` | **`exercices-parcours.js`** |
| `#/aquarium` | **`aquarium.js`** |
| `#/backup` | **`backup.js`** |
| `#/boss` | `aquarium.js` → **`carte-gardiens-boss.js`** |
| `#/brief` | **`briefing-defis-duels.js`** |
| `#/calc` | **`lab.js`** |
| `#/carnet` | **`revisions-carnet.js`** |
| `#/chasse` | **`mises-en-situation.js`** |
| `#/club` | `profile.js` → `briefing-defis-duels.js` → **`serie-club.js`** |
| `#/collection` | **`rendu-jeu-video.js`** |
| `#/cours` | **`tuteur.js`** |
| `#/cursus` | **`cursus.js`** |
| `#/diagnostic` | `themes-cours-premium.js` → **`maitrise.js`** |
| `#/examen` | **`examens-fiches-oral.js`** |
| `#/faune` | **`faune.js`** |
| `#/fiches` | **`examens-fiches-oral.js`** |
| `#/flash` | **`train.js`** |
| `#/gardien` | **`carte-gardiens-boss.js`** |
| `#/glossary` | **`recherche-base.js`** |
| `#/home` | `home.js` → **`tuteur.js`** |
| `#/import` | **`backup.js`** |
| `#/incident` | **`mises-en-situation.js`** |
| `#/jeux` | **`carte-gardiens-boss.js`** |
| `#/lab` | `lab.js` → **`tuteur.js`** |
| `#/lesson` | **`learn.js`** |
| `#/map` | **`learn.js`** |
| `#/mistakes` | **`mistakes.js`** |
| `#/moniteur` | **`tuteur.js`** |
| `#/news` | **`raccourcis-nouveautes.js`** |
| `#/niveaux` | **`niveaux-debutant.js`** |
| `#/nom` | **`core/router.js`** |
| `#/notes` | **`formules-sigles-notes.js`** |
| `#/paires` | **`carte-gardiens-boss.js`** |
| `#/palier` | `mises-en-situation.js` → **`simulateur-plongee.js`** |
| `#/parcours` | **`path.js`** |
| `#/pc` | **`lab.js`** |
| `#/procs` | **`examen-blanc-complet.js`** |
| `#/procsw` | **`exercices-parcours.js`** |
| `#/profile` | **`profile.js`** |
| `#/progres` | **`tuteur.js`** |
| `#/quests` | **`profile.js`** |
| `#/quiz` | **`quiz.js`** |
| `#/reports` | **`help.js`** |
| `#/sauvetage` | **`mises-en-situation.js`** |
| `#/scen` | **`lab.js`** |
| `#/search` | `recherche-base.js` → **`recherche.js`** |
| `#/settings` | **`profile.js`** |
| `#/signes` | **`mises-en-situation.js`** |
| `#/sim` | **`lab.js`** |
| `#/sources` | **`help.js`** |
| `#/story` | **`aventures.js`** |
| `#/succ` | **`briefing-defis-duels.js`** |
| `#/tables` | **`lab.js`** |
| `#/tour` | **`espace-jeux-visite.js`** |
| `#/train` | `train.js` → **`tuteur.js`** |
| `#/valider` | **`help.js`** |
| `#/vraifaux` | **`carte-gardiens-boss.js`** |
| `#/welcome` | **`home.js`** |

## Moteur (`js/core/`)

| N° | Fichier | Rôle | Exports | Clés de sauvegarde (`AA.S.…`) | Tests |
|---|---|---|---|---|---|
| 1 | `ns.js` | espace de noms et outils : Tout le code vit sous window.AA. | `AA.VERSION` `AA.native` `AA.NAME` `AA.CONFIG` `AA.THEMES` `AA.LANGS` |  | i18n-content.test.js, i18n.test.js, quiz-metrics.js |
| 2 | `reseau.js` | état du réseau (une seule source pour toute l'appli) |  |  | sweep/overlap (balayage général) |
| 3 | `journal-erreurs.js` | journal des erreurs JavaScript (signalements) | `AA.errLog` |  | sweep/overlap (balayage général) |
| 4 | `i18n.js` | traduction de l'interface : AA.t("clé", {var}) renvoie le texte de la langue active, sinon le | `AA.L` `AA.t` | `profile` | i18n-content.test.js, quiz-metrics.js |
| 5 | `store.js` | sauvegarde : État unique AA.S, sauvé dans localStorage (lecture immédiate) et | `AA.S` | `profile` `resetAt` `savedAt` `pAt` `resetBy` `xp` | sync-fusion.test.js |
| 6 | `plus-tard.js` | « Plus tard » mémorisé (2.70.x) : Quand on répond « Plus tard » à une carte de l'accueil (sauvegarde Drive, export,… |  | `later` `profile` | sweep/overlap (balayage général) |
| 7 | `content.js` | registre des contenus : Les fichiers de content/<langue>/ déclarent des mondes, des modules |  |  | i18n-content.test.js, quiz-metrics.js |
| 8 | `vrai-faux.js` | Vrai ou faux : transformer un QCM en affirmation |  |  | sweep/overlap (balayage général) |
| 14 | `a11y.js` | confort et accessibilité : Taille du texte (tout est en rem : on change la taille de base). |  | `profile` | sweep/overlap (balayage général) |
| 15 | `fx.js` | effets : son, vibrations, bulles, toasts |  | `profile` | sweep/overlap (balayage général) |
| 18 | `game.js` | règles du jeu : XP et niveaux, étoiles, déverrouillages, révisions espacées, trophées, |  |  | quiz-metrics.js, xp-sim.js |
| 19 | `path.js` | parcours personnel (pour tous les niveaux) |  | `profile` `certs` `path` `placed` | sweep/overlap (balayage général) |
| 20 | `univers.js` | disciplines (2.55 : plongée bouteille et apnée) |  | `univers` | sweep/overlap (balayage général) |
| 22 | `router.js` | navigation : Routes en hash (#/carte/n2) : le bouton retour du téléphone marche, | `AA.ctx` | `profile` | sweep/overlap (balayage général) |
| 25 | `pwa.js` | version installable (PWA) et fichiers : Service worker : hors ligne, mise à jour proposée par un toast. |  |  | sweep/overlap (balayage général) |
| 26 | `sync.js` | synchronisation Google Drive (sans serveur) |  | `savedAt` `univers` `resetAt` `xp` `profile` | sync-fusion.test.js |
| 27 | `maj-android.js` | appli Android : signale une version plus récente sur le Play Store |  |  | sweep/overlap (balayage général) |

## Éléments d'interface (`js/ui/`)

| N° | Fichier | Rôle | Exports | Clés de sauvegarde (`AA.S.…`) | Tests |
|---|---|---|---|---|---|
| 9 | `icons.js` | icônes (SVG en ligne, couleur = currentColor) | `AA.icon` `AA.star` `AA.stars` `AA.logo` |  | sweep/overlap (balayage général) |
| 10 | `legendaires-dessins.js` | dessins des créatures légendaires (kraken, grand requin | `AA.legendArt` `AA.legendShapes` |  | sweep/overlap (balayage général) |
| 11 | `creatures.js` | créatures dessinées (aquarium, boss, glossaire) | `AA.creature` `AA.creatureShapes` |  | sweep/overlap (balayage général) |
| 12 | `avatar.js` | avatar qui évolue avec le niveau : AA.avatar.svg(avatar, niveau, cls) renvoie le dessin (SVG, viewBox 100). |  | `evoSeen` `profile` `xp` | sweep/overlap (balayage général) |
| 13 | `reset.js` | réinitialiser son profil (en 3 étapes, exprès lentes) | `AA.resetFlow` | `xp` `aqua` `badges` `cards` `exams` `profile` | sweep/overlap (balayage général) |
| 16 | `scene.js` | fond marin vivant : Le fond change avec la profondeur de l'écran en cours : |  | `profile` | sweep/overlap (balayage général) |
| 17 | `gestures.js` | gestes tactiles : AA.gest.swipe(el, { left, right, up, follow }) : balayage horizontal ; |  | `profile` | sweep/overlap (balayage général) |
| 21 | `univers-transition.js` | transition entre disciplines (2.7x) : Bouteille → Apnée : « Un seul souffle » (on lâche le bloc, le silence, un… |  |  | sweep/overlap (balayage général) |
| 23 | `offscreen.js` | animations en pause hors de l'écran (2.45.1) |  |  | sweep/overlap (balayage général) |
| 24 | `ui.js` | coquille et composants d'interface |  | `xp` `profile` | sweep/overlap (balayage général) |

## Écrans (`js/views/`) et démarrage

| N° | Fichier | Rôle | Écrans · exports | Clés de sauvegarde (`AA.S.…`) | Tests |
|---|---|---|---|---|---|
| 28 | `home.js` | premier lancement et accueil du jour | `#/welcome` `#/home` | `profile` `exams` `qod` `qodAns` `xp` `aqua` | champs-safe-area.test.js, fluidite-safari.test.js, legendaires.test.js +12 |
| 29 | `learn.js` | carte des mondes et cours en couches | `#/map` `#/lesson` | `notes` `read` `boss` `certs` | approfondir.test.js, faune-cartes.test.js, fluidite-safari.test.js +14 |
| 30 | `quiz.js` | moteur de quiz (tous les modes) et résultats | `#/quiz` | `errors` `modDay` `apnee` `gestHint` `bestCombo` `boss` | retour-telephone.test.js, scenarios.test.js, survol-tactile.test.js +2 |
| 31 | `train.js` | entraînement et flashcards | `#/train` `#/flash` | `exams` `apnee` `boss` `doubt` `five` `cards` | scenarios.test.js, e2e/boss-aventures.js, e2e/demarrage-parcours.js |
| 32 | `lab.js` | labo : simulateur, ordinateur, scénarios, tables, calculette | `#/lab` `#/pc` `#/scen` `#/tables` `#/sim` `#/calc` | `table` `scen` `pcBest` `pcRuns` `simOk` `simDay` | mode-simple.test.js, perf.test.js, scenarios.test.js +1 |
| 33 | `profile.js` | profil, quêtes, club (duel, partage), réglages | `#/profile` `#/quests` `#/club` `#/settings` | `exams` `profile` `reports` `xp` `badges` `real` | mode-simple.test.js, onboarding-langue.test.js, scenarios.test.js +3 |
| 34 | `aquarium.js` | aquarium personnel et antre des boss : L'aquarium grandit avec le niveau (bocal → océan), se décore à la main | `#/aquarium` `#/boss` | `aqua` `aquaCfg` `fedOn` `xp` `boss` | fluidite-safari.test.js, sync-fusion.test.js, e2e/boss-aventures.js +2 |
| 35 | `aventures-outils.js` | aventures : outils communs (règles de chemin, phases, hasard reproductible) | `AA.storyKit` | `unlockAll` | sweep/overlap (balayage général) |
| 36 | `aventures-mer-en-coupe.js` | aventures : la mer en coupe (SVG : plongeur, profil, décor des sites) |  |  | sweep/overlap (balayage général) |
| 37 | `aventures.js` | mode aventure (moteur 2.14 « wahou ») : Liste des aventures (#/story), groupées par niveau, et lecture d'une | `#/story` · `AA.story` | `awx` `story` `profile` | secours-intervenir.test.js, stage.test.js, e2e/boss-aventures.js +2 |
| 38 | `recherche-base.js` | recherche globale et glossaire illustré : AA.search.run(texte) cherche dans les cours, le glossaire, les cartes | `#/search` `#/glossary` | `glossSeen` `searches` `snippet` `build` `run` `mark` | raccourcis-nouveautes.test.js, scenarios.test.js, e2e/boss-aventures.js +1 |
| 39 | `mistakes.js` | Mes erreurs fréquentes : Analyse toutes les réponses passées (AA.S.stats, AA.S.wrong) pour | `#/mistakes` · `AA.mistakes` | `wrong` `stats` `doubt` `errors` | sweep/overlap (balayage général) |
| 40 | `backup.js` | sauvegarde, synchronisation et transfert | `#/backup` `#/import` · `AA.backupStatus` `AA.backup` | `profile` `xp` `savedAt` | mode-simple.test.js, scenarios.test.js, synchro-appareils.test.js +2 |
| 41 | `path.js` | « Mon parcours » : Niveau, expérience, objectif, et pour chaque monde : j'apprends, | `#/parcours` | `profile` `certs` `placeDone` `placed` | mode-simple.test.js, retour-telephone.test.js, e2e/demarrage-parcours.js |
| 42 | `help.js` | aide, orientation, sources et signalements | `#/reports` `#/sources` `#/valider` · `AA.goTo` `AA.help` `AA.helpBtn` `AA.hudSheet` `AA.REPORT` `AA.report` | `reports` `validOk` `repXp` `introSeen` `profile` `xp` | signalements-file.test.js, signalements-retour.test.js, signalements-suivi.test.js +1 |
| 43 | `signaler-partout.js` | « Signaler » partout : Les écrans qui posent une question ou attendent une réponse (aventures, boss, gardiens,… | `AA.REPORT_SCREENS` `AA.reportScreen` `AA.afterRender` |  | signalement.test.js |
| 44 | `retour-cours.js` | « Ce cours était clair ? | `AA.thumbsHtml` | `thumbs` | sweep/overlap (balayage général) |
| 45 | `cursus.js` | « Le cursus » : le chemin des brevets FFESSM, | `#/cursus` · `AA.levelBadge` | `certs` `profile` | e2e/demarrage-parcours.js, e2e/sauvegarde-revision.js |
| 46 | `revisions-carnet.js` | Révisions espacées sur toutes les questions (S.qsrs) | `#/carnet` · `AA.srsCard` `AA.explainMe` `AA.net` `AA.netSheet` `AA.instr` `AA.instrChip` | `qsrs` | e2e/sauvegarde-revision.js |
| 47 | `examens-fiches-oral.js` | Examens blancs par niveau : choix du niveau et du format, barème, | `#/examen` `#/fiches` · `AA.examReport` |  | e2e/sauvegarde-revision.js |
| 48 | `briefing-defis-duels.js` | Briefing de palanquée simulé (choisir, ordonner, répondre, modèle). | `#/brief` `#/succ` `#/club` · `AA.weekCard` `AA.weekSection` | `claimed` `profile` | mode-simple.test.js, scenarios.test.js, e2e/boss-aventures.js |
| 49 | `tuteur.js` | le tuteur : « Cours lu » obligatoire : un quiz ne porte que sur des cours lus. | `#/home` `#/cours` `#/progres` `#/train` `#/lab` `#/moniteur` · `AA.stars` `AA.listify` |  | champs-safe-area.test.js, fluidite-safari.test.js, legendaires.test.js +13 |
| 50 | `recherche.js` | recherche repensée : Index : cours, passages (chaque intertitre), notions du tuteur, | `#/search` | `snippet2` `searches` `query` `build` `goTo` `parse` | raccourcis-nouveautes.test.js, scenarios.test.js, e2e/boss-aventures.js +1 |
| 51 | `carte-gardiens-boss.js` | onglet Carte, jeux, gardiens et boss final | `#/gardien` `#/boss` `#/paires` `#/vraifaux` `#/jeux` |  | mode-simple.test.js, sync-fusion.test.js, e2e/boss-aventures.js +3 |
| 52 | `bossfight.js` | combats de boss « jeu vidéo » : Le boss final de chaque niveau devient un vrai combat : | `AA.bossFx` | `boss` | sweep/overlap (balayage général) |
| 53 | `serie-club.js` | la flamme (série) et le Club : Série : calendrier lu de gauche à droite (semaines du lundi au | `#/club` · `AA.hudSheet` |  | mode-simple.test.js, scenarios.test.js, e2e/boss-aventures.js |
| 54 | `espace-jeux-visite.js` | espace Jeux et visite guidée : Aquarium, aventures, quêtes du jour, défis de la semaine et événements | `#/tour` |  | sweep/overlap (balayage général) |
| 55 | `reprise-session.js` | (2.2.5) · reprendre là où on s'était arrêté |  |  | sweep/overlap (balayage général) |
| 56 | `explique-moi.js` | « Explique-moi » refait : Plus aucun défilement automatique : l'élève avance avec Suite / Retour | `AA.explainMe` |  | sweep/overlap (balayage général) |
| 57 | `themes-cours-premium.js` | Thèmes : Nacre (clair premium), Minuit (sombre premium), Automatique | `#/diagnostic` · `AA.lessonPolish` `AA.explainMe` | `profile` | e2e/demarrage-parcours.js, e2e/quiz-maitrise.js |
| 58 | `schemas-lisibles.js` | Schémas lisibles : le texte des schémas des cours ne déborde jamais. | `AA.schemas` |  | sweep/overlap (balayage général) |
| 59 | `examen-blanc-complet.js` | examen blanc complet : Chaque thème du niveau est interrogé, lu ou pas (comme le jour J). | `#/procs` | `procs` `unlockAll` `story` | e2e/quiz-maitrise.js |
| 60 | `ambiance-sons.js` | ambiance plongée : Verdict visuel toujours affiché en même temps que le son (fx.verdict). |  | `nstat` `profile` `story` | sweep/overlap (balayage général) |
| 61 | `maitrise.js` | Maîtrise exigeante et expliquée. | `#/diagnostic` |  | e2e/demarrage-parcours.js, e2e/quiz-maitrise.js |
| 62 | `aquarium-vivant.js` | Aquarium vivant. | `AA.aquaLive` | `aquaCfg` `fedOn` | sweep/overlap (balayage général) |
| 63 | `legendaires.js` | créatures légendaires (événement TRÈS rare) | `AA.legend` `AA.legendBoot` | `aqua` `badges` `legend` `legendLog` | sweep/overlap (balayage général) |
| 64 | `hors-ligne-parcours.js` | Retours après un vol (hors ligne) et parcours guidé. | `AA.netbar` `AA.calc` | `story` | sweep/overlap (balayage général) |
| 65 | `confort-brevet-blanc.js` | confort et ambiance : Sauvegarde : copie locale aussi en quittant l'appli, rappel d'export | `AA.recover` `AA.exportDue` `AA.exportNow` `AA.hallFish` `AA.cert` | `profile` `xp` `exams` `createdAt` | sweep/overlap (balayage général) |
| 66 | `mises-en-situation.js` | cinq mises en situation dans l'espace Jeux | `#/palier` `#/chasse` `#/signes` `#/sauvetage` `#/incident` · `AA.g29` |  | mode-simple.test.js, e2e/boss-aventures.js, e2e/cours-outils.js +1 |
| 67 | `questions-variees.js` | questions moins répétitives, formats variés |  | `recentQ` | sweep/overlap (balayage général) |
| 68 | `combats-epiques.js` | combats et aventures épiques : Combats (boss et gardiens) : | `AA.epicSnd` `AA.epic` | `unlockAll` `profile` `story` | sweep/overlap (balayage général) |
| 69 | `maitrise-lisible-boss.js` | Maîtrise lisible, niveau bouclé avant le boss. |  |  | sweep/overlap (balayage général) |
| 70 | `aventure-du-jour.js` | Encourager les aventures. | `AA.advFor` | `story` `themes` `unlockAll` | sweep/overlap (balayage général) |
| 71 | `simulateur-plongee.js` | . | `#/palier` · `AA.dive` | `bubbles` `time` `ppm` `cam` `H` `vig` | mode-simple.test.js, e2e/boss-aventures.js, e2e/cours-outils.js +1 |
| 72 | `rangs-situations.js` | couleur des mises en situation selon le résultat | `AA.tier` | `scen` `games` `story` | sweep/overlap (balayage général) |
| 73 | `rendu-jeu-video.js` | rendu « jeu vidéo » : AA.x3 : parallaxe (souris, gyroscope), cartes qui s'inclinent, | `#/collection` | `awx` `story` `boss` `minis` `unlockAll` | e2e/boss-aventures.js |
| 74 | `formules-sigles-notes.js` | Formules lisibles : blocs .formula (ligne par ligne, membre de gauche | `#/notes` | `nb` `notes` `profile` | e2e/cours-outils.js |
| 75 | `quiz-varies.js` | quiz plus variés et plus complets : Questions à plusieurs bonnes réponses (type "multi") : on coche tout |  | `seen` | sweep/overlap (balayage général) |
| 76 | `plongee-par-cours.js` | mises en situation animées dans les cours | `AA.situHtml` `AA.situGo` |  | sweep/overlap (balayage général) |
| 77 | `mise-en-scene.js` | mise en scène des aventures (AA.dir) : La scène animée raconte ce que dit le texte : chaque scène montre les |  |  | sweep/overlap (balayage général) |
| 78 | `corrections-lisibles.js` | corrections lisibles : AA.fix fabrique les corrections visuelles communes, pour ne plus | `AA.fix` |  | sweep/overlap (balayage général) |
| 79 | `table-mn90.js` | la table MN90 sous les yeux : Affiche la table (données : content/fr/table-mn90.js) dans les questions de méthode… |  |  | table-mn90.test.js |
| 80 | `faune.js` | faune et flore en photo : Dans les cours (et les corrections, les fiches du glossaire, les | `#/faune` |  | e2e/cours-outils.js |
| 81 | `about.js` | écran « À propos et crédits » (2.30) : Version, éditeur et contact, droits, mentions, crédits des photos | `#/about` |  | sweep/overlap (balayage général) |
| 82 | `raccourcis-nouveautes.js` | raccourcis clavier (PC) et écran « Nouveautés » | `#/news` · `AA.NEWS` `AA.shortcutsHelp` | `profile` `createdAt` `xp` | raccourcis-nouveautes.test.js |
| 83 | `parcours.js` | Parcours : la liste des cours et la carte réunies | `AA.parcours` |  | sweep/overlap (balayage général) |
| 84 | `etat-cours.js` | État de chaque cours (liste, carte, page du cours) |  | `read` | sweep/overlap (balayage général) |
| 85 | `niveaux-debutant.js` | « Les niveaux expliqués » pour les grands débutants | `#/niveaux` |  | sweep/overlap (balayage général) |
| 86 | `xp-directe.js` | l'XP tout de suite, plus rien à « récupérer » |  | `profile` `claimed` | sweep/overlap (balayage général) |
| 87 | `exercices-parcours.js` | exercices spéciaux dans le parcours : Briefing, plongées successives, que faire en cas de problème, scénarios | `#/apx` `#/procsw` · `AA.exos` |  | e2e/boss-aventures.js |
| 88 | `etapes-parcours.js` | mêmes étapes en Liste et en Carte : Dans chaque niveau, le parcours se termine par trois étapes : | `AA.etapes` | `boss` `exams` `story` | sweep/overlap (balayage général) |
| 89 | `mode-simple.js` | mode Simple / Complet : Trop de choses à l'écran pour un débutant : en mode Simple, les écrans | `AA.uiSimple` `AA.setUiMode` | `profile` | sweep/overlap (balayage général) |
| 90 | `entrainer-regroupe.js` | Entraîner regroupé (variante Y) : Entraîner passait de 21 tuiles à 6 entrées : Séance du tuteur, Réviser, | `AA.msProcsLink` | `errors` `apnee` `doubt` `five` | sweep/overlap (balayage général) |
| 91 | `retour-origine.js` | Retour à l'écran d'origine (2.49.0). |  |  | sweep/overlap (balayage général) |
| 92 | `disciplines.js` | disciplines : icône de l'en-tête + menu, XP court, | `AA.xpShort` `AA.askLevel` `AA.disciplinesDecorate` |  | sweep/overlap (balayage général) |
| 93 | `apnee-outils.js` | Outils d'apnée (#/apnee-outils) : Tables CO₂ et O₂ interactives : on saisit sa meilleure statique, l'appli | `#/apnee-outils` |  | sweep/overlap (balayage général) |
| 94 | `pourquoi-faux.js` | « Pourquoi cette réponse est fausse » : Les questions ont un texte court par mauvaise réponse dans |  |  | sweep/overlap (balayage général) |
| 236 | `js/app.js` | démarrage : . |  | `profile` | sweep/overlap (balayage général) |

## Styles (`css/`), dans l'ordre de la cascade

| N° | Fichier | Rôle | Ko |
|---|---|---|---|
| 237 | `assets/fonts/fonts.css` | Polices auto-hébergées (latin, latin-ext). | 2 |
| 238 | `tokens.css` | jetons de design : Pour créer un thème : copie un bloc [data-aa-theme="..."], change les | 5 |
| 239 | `base.css` | styles (base, composants, vues) : Toutes les couleurs viennent de tokens.css. | 44 |
| 240 | `mise-en-page-adaptative.css` | nouveaux composants et mise en page adaptative | 29 |
| 241 | `ecrans-profil-aide-cursus.css` | Suite de mise-en-page-adaptative.css (même cascade, chargé juste après) : avatar, simulateur, mode ordinateur,… | 32 |
| 242 | `appli-ordinateur-cursus.css` | Suite (chargé après ecrans-profil-aide-cursus.css) : appli ordinateur plusieurs colonnes, cursus refait, schémas… | 16 |
| 243 | `revisions-examens-briefing.css` | Suite (chargé après appli-ordinateur-cursus.css) : révisions, examens, fiches, briefing, plongées successives,… | 22 |
| 244 | `tuteur.css` | tuteur, cours lus, parcours, progrès | 21 |
| 245 | `carte-jeux.css` | carte, gardiens, boss final, mini-jeux | 46 |
| 246 | `themes-cours.css` | thèmes premium, cours, diagnostic, finitions | 65 |
| 247 | `themes-ambiances.css` | six ambiances de plus (3 claires, 3 sombres) | 8 |
| 248 | `simulateur.css` | simulateur de plongée, compteurs « x / y » | 11 |
| 249 | `rangs-situations.css` | couleur des mises en situation selon le résultat | 10 |
| 250 | `aventures.css` | aventures « wahou » : Mer en coupe animée, ordinateur + manomètre + sécurité, phases de la | 16 |
| 251 | `rendu-jeu-video.css` | rendu « jeu vidéo » : Profondeur (plans en parallaxe, neige marine, caustiques, absorption | 36 |
| 252 | `bossfight.css` | combats de boss « jeu vidéo » (js/views/bossfight.js) | 18 |
| 253 | `formules.css` | formules lisibles, sigles cliquables, carnet de | 16 |
| 254 | `quiz-varies.css` | questions à plusieurs réponses et questions croisées | 1 |
| 255 | `plongee-par-cours.css` | mises en situation animées (js/views/plongee-par-cours.js) | 10 |
| 256 | `mise-en-scene.css` | mise en scène des aventures (js/views/mise-en-scene.js) | 12 |
| 257 | `corrections.css` | corrections lisibles (js/views/corrections-lisibles.js) | 13 |
| 258 | `table-mn90.css` | La table MN90 affichée sous la question | 1 |
| 259 | `faune.css` | faune et flore en photo (js/views/faune.js) | 5 |
| 260 | `legendaires.css` | créatures légendaires (js/views/legendaires.js, dessins js/ui/legendaires-dessins.js) | 2 |
| 261 | `parcours.css` | Parcours : bouton bascule « Liste / Carte » et suggestions repliées | 3 |
| 262 | `etat-cours.css` | État de chaque cours : repères sur la carte, la liste et la page du cours | 3 |
| 263 | `niveaux-debutant.css` | « Les niveaux expliqués » (js/views/niveaux-debutant.js) | 5 |
| 264 | `mode-simple.css` | Mode Simple / Complet : éléments masqués et carte de bascule (voir js/views/mode-simple.js) | 1 |
| 265 | `contrastes.css` | contrastes lisibles (WCAG AA) dans tous les thèmes | 5 |
| 266 | `univers.css` | disciplines (2.55) : L'apnée garde la structure et les jetons de chaque thème ; elle change | 6 |
| 267 | `univers-transition.css` | Transition entre disciplines (js/ui/univers-transition.js) : ~2,7 s, fond fixe sombre, texte clair (contraste > 7:1). | 5 |
| 268 | `pourquoi-faux.css` | Pourquoi c'est faux : encadré « ta réponse » et explication de chaque mauvaise réponse (js/views/pourquoi-faux.js) | 1 |
| 269 | `ecran-question-quiz.css` | Écran de question du quiz (2.69.2) : énoncé plus petit et fluide, Calculatrice à côté de « Je doute », astuce discrète. | 1 |
| 270 | `safari.css` | ajustements Safari / iPhone (2.45.1) : Chargé en dernier : ne fait que compléter les règles existantes. | 3 |
| 271 | `ordinateur-visuels.css` | Cours « L’ordinateur de plongée » (content/fr/ordinateur-visuels.js) : écran numéroté, cas, menus. | 2 |
| 272 | `correction.css` | Écran de correction du quiz : verdict, explication, pourquoi, repères (dépliants), puis actions sur une grille. | 3 |
| 273 | `circulation-animee.css` | Schéma animé O₂ / CO₂ (content/fr/circulation-animee.js). | 3 |

## Contenu français (`content/fr/`, référence)

Chaque fichier est chargé par `js/manifest.js` (liste `js`). L'anglais a les **mêmes noms** dans `content/en/` (ou `content/en/apnee-*.js` pour l'apnée) et est chargé à la demande (`AA_LANG_FILES`).

| Fichier | Rôle | Appels de l'API contenu |
|---|---|---|
| `apnee/apnee-a1.js` | APNÉE · A1 (ap-a1) : Contenu rédigé à partir de sources publiques : À FAIRE VALIDER par un moniteur d'apnée. | `module` |
| `apnee/apnee-a2.js` | APNÉE · A2 (ap-a2) : Contenu rédigé à partir de sources publiques : À FAIRE VALIDER par un moniteur d'apnée. | `module` |
| `apnee/apnee-a3.js` | APNÉE · A3 (ap-a3), environ 20 m : Contenu rédigé à partir de sources publiques : À FAIRE VALIDER par un moniteur… | `module` |
| `apnee/apnee-a4.js` | APNÉE · A4 (ap-a4), environ 40 m : Contenu rédigé à partir de sources publiques : À FAIRE VALIDER par un moniteur… | `module` |
| `apnee/apnee-audit.js` | APNÉE · équilibre de longueur des choix (anti-indice) : prolonge un mauvais choix trop court. |  |
| `apnee/apnee-aventures.js` | APNÉE · aventures (une par niveau + un mauvais binôme) |  |
| `apnee/apnee-complements.js` | APNÉE · compléments des cours existants : Approfondir plus long, | `extend` |
| `apnee/apnee-croises-2.js` | APNÉE · questions à plusieurs réponses et croisées (nouveaux thèmes). |  |
| `apnee/apnee-croises-3.js` | APNÉE · questions à plusieurs réponses et croisées pour les 6 thèmes ajoutés par l'audit. |  |
| `apnee/apnee-croises.js` | APNÉE · questions à plusieurs réponses et croisées. |  |
| `apnee/apnee-formation.js` | APNÉE · partie « formateur » de chaque cours : erreurs fréquentes, exercice, check-list. | `extend` |
| `apnee/apnee-init.js` | APNÉE · Initiation (ap-init) : Contenu rédigé à partir de sources publiques : À FAIRE VALIDER par un moniteur d'apnée. | `module` |
| `apnee/apnee-mondes.js` | APNÉE · mondes, boss, sigles : Discipline séparée de la plongée bouteille : chaque monde porte | `world` `situ` |
| `apnee/apnee-plus-1.js` | APNÉE · nouveaux thèmes : Initiation et A1. | `module` |
| `apnee/apnee-plus-2.js` | APNÉE · nouveaux thèmes : A2 et RIFAA. | `module` |
| `apnee/apnee-plus-3.js` | APNÉE · nouveaux thèmes : A3 et A4. | `module` |
| `apnee/apnee-plus-4.js` | APNÉE · audit de couverture : 6 thèmes manquants (réglementation, vivant, disciplines, | `module` |
| `apnee/apnee-quetes-boss.js` | APNÉE · quêtes des boss : Une quête par monde d'apnée, qui mène au boss : il faut la vivre pour |  |
| `apnee/apnee-renfort.js` | APNÉE · renfort des cours les plus courts : mécanismes, exemples chiffrés, erreurs fréquentes, | `extend` |
| `apnee/apnee-revision.js` | APNÉE · relecture : les questions qui en doublonnaient une autre (même idée, même savoir) sont remplacées |  |
| `apnee/apnee-rifaa.js` | APNÉE · RIFAA (ap-rifaa) : Réactions et intervention face à un accident d'apnée : équivalent apnée du RIFAP. | `module` |
| `apnee/apnee-schemas.js` | APNÉE · schémas des cours (volume, flottabilité, BTT, tables, secours…). |  |
| `apnee/apnee-situs-2.js` | APNÉE · deuxième mise en situation de chaque cours (placée dans l'Approfondir). | `situ` |
| `apnee/apnee-trophees.js` | APNÉE · trophées et quête dédiés (affichés seulement en apnée : champ univers). |  |
| `approfondir-complements.js` | Approfondir des cours qui n'en avaient pas (2.43.4) | `extend` |
| `aquarium.js` | Aquarium personnel : Chaque espèce arrive dans l'aquarium quand sa condition est remplie |  |
| `audit-bouteille-a.js` | audit cours et quiz bouteille (lot a) : compléments de cours, schémas, questions ajoutées EN FIN de quiz. | `enrich` `extend` |
| `audit-bouteille-b.js` | audit cours et quiz bouteille (lot b) : compléments de cours, schémas, questions ajoutées EN FIN de quiz. | `extend` `enrich` |
| `audit-bouteille-c.js` | audit cours et quiz bouteille (lot c) : compléments de cours, schémas, questions ajoutées EN FIN de quiz. | `enrich` `extend` |
| `audit-cours.js` | Audit des cours (1.6) : Après l'audit de tous les thèmes : chaque cours reçoit une partie | `extend` |
| `audit-doublons-256.js` | audit des doublons de questions : Questions qui répétaient presque mot pour mot une autre (même réponse, |  |
| `audit-e1.js` | audit cours et quiz e1 : compléments de cours (C.enrich), schémas (C.addDiagrams), questions ajoutées EN FIN de quiz. | `enrich` |
| `audit-e2.js` | audit cours et quiz e2 : compléments de cours (C.enrich), schémas (C.addDiagrams), questions ajoutées EN FIN de quiz. | `enrich` |
| `audit-n3.js` | audit cours et quiz n3 : compléments de cours (C.enrich), schémas (C.addDiagrams), questions ajoutées EN FIN de quiz. | `enrich` |
| `audit-n4.js` | audit cours et quiz n4 : compléments de cours (C.enrich), schémas (C.addDiagrams), questions ajoutées EN FIN de quiz. | `enrich` |
| `audit-qcm-indices.js` | audit des questions, tous modes : . |  |
| `audit-qcm.js` | audit des QCM : Les mauvaises réponses deviennent de vraies erreurs d'élève : valeurs |  |
| `audit-quiz-varies.js` | audit des quiz : réponses moins devinables, moins de |  |
| `aventure-plongee-guidee.js` | Aventure 2.9 : la plongée guidée : Une plongée complète, du briefing à la sortie, encadrée par une guide |  |
| `aventures-audit.js` | aventures plus exigeantes : Avant : la bonne réaction était toujours la première et la plus longue, |  |
| `aventures-n2-wahou.js` | aventures « wahou » : Textes de l'interface (briefing, ordinateur, mode Expert, débrief). |  |
| `aventures-par-role.js` | Aventures 2.4 : Une aventure complète par niveau et par rôle : baptisé, encadré, autonome, |  |
| `aventures-sites-roles.js` | aventures « jeu vidéo » : Sites de plongée (mer, tombant, épave, grotte, dérive, lac, fosse) : |  |
| `aventures.js` | Mode histoire : Une aventure = des scènes (nodes). |  |
| `boss-epic.js` | les quêtes des boss, version épique : Chaque quête mène au gardien du niveau : plus de scènes, des |  |
| `boss-fights.js` | combats de boss « jeu vidéo » : Chaque boss incarne les risques de son niveau. |  |
| `boss-quests.js` | Quêtes des gardiens : Une aventure par niveau qui mène jusqu'au boss final : il faut la vivre |  |
| `briefing-defis-saison.js` | Briefing de palanquée simulé, atelier plongées successives, nouveaux cas |  |
| `cards.js` | Flashcards : Format : voir CONTRIBUTING.md. |  |
| `chasse-erreurs.js` | Chasse aux erreurs, version exigeante. |  |
| `circulation-animee.js` | schéma animé « trajet de l'O₂ et du CO₂ » (cours N2 |  |
| `companions.js` | Compagnons (avatar créature) : Chaque compagnon évolue avec ton niveau, en 5 formes (niveaux 1, 3, 5, 7, 9). |  |
| `complements-cours-n2.js` | compléments de cours : Ce que l'audit des cours a trouvé manquant ou trop rapide : | `extend` |
| `complements-cours.js` | compléments des cours (1.4) : Schémas animés réutilisés par les nouveaux mondes (même physique). |  |
| `computer.js` | Mode ordinateur : Format : voir CONTRIBUTING.md. |  |
| `cours-enrichis.js` | Cours enrichis : Un exemple concret (situation réelle, chiffres, décision) pour chaque | `extend` |
| `cursus.js` | le cursus des brevets (FFESSM) et ses équivalences |  |
| `decouverte.js` | Monde « Découverte » (avant le N1) : Pour ceux qui n'ont jamais plongé ou qui sortent de leur baptême. | `module` |
| `deep-n3.js` | Niveau 3 approfondi (1.5) : Complète les cours de content/fr/n3.js (C.extend ajoute à la fin, sans réordonner) | `extend` `module` |
| `deep-n4.js` | N4 (guide de palanquée), E2 et Nitrox approfondis (1.5) | `extend` `module` |
| `deep-rifap-e1.js` | RIFAP, Initiateur, N1 et Découverte approfondis (1.5) | `extend` `module` |
| `diagrams-plus.js` | Schémas animés (1.6) : Constructeurs génériques : étapes (flow), cycle, zones de profondeur, |  |
| `diagrams.js` | Schémas : Un schéma = une fonction qui renvoie une <figure class="diagram">. |  |
| `e1-plus.js` | E1 (initiateur) complet : Six thèmes ajoutés : le cursus N1 à enseigner, comment on apprend un | `module` `extend` |
| `e1.js` | Monde Initiateur (E1) : Format : voir CONTRIBUTING.md. | `module` |
| `e2-plus.js` | E2 (enseigner jusqu’à 20 m) complet : Quatre thèmes ajoutés : le N1 en milieu naturel, organiser une séance | `module` |
| `faune.js` | Faune et flore en photo (moteur : js/views/faune.js). |  |
| `generators-niveaux.js` | Calculs dynamiques des nouveaux niveaux : Chaque générateur fabrique une question différente à chaque fois. |  |
| `generators.js` | Calculs générés : Chaque générateur fabrique une question aux chiffres toujours nouveaux. |  |
| `glossary.js` | Glossaire illustré : {id, t: terme, alt: [autres écritures], d: définition, m: module lié, |  |
| `help.js` | aide intégrée (boutons « ? |  |
| `illustrations-animees.js` | illustrations animées : Signes de plongée animés (cours N1 « Signes et communication »). | `extend` |
| `legendaires.js` | Créatures légendaires (événement très rare) |  |
| `methods.js` | Méthodes pas à pas : Affichées sous la correction (« Comprendre pas à pas ») pour expliquer le |  |
| `mise-en-scene.js` | mise en scène des aventures (réglages scène par scène). |  |
| `mises-en-situation.js` | contenus des mises en situation (mini-jeux) |  |
| `n1.js` | Monde N1 (plongeur encadré jusqu'à 20 m) | `module` |
| `n2-ordi.js` | N2 · L’ordinateur de plongée : Nouveau thème : lire l’écran, régler, plonger en palanquée, gérer une | `module` |
| `n2.js` | Monde N2 et PA20 : Format : voir CONTRIBUTING.md. | `module` |
| `n3-plus.js` | N3 complet : Six thèmes ajoutés (physique appliquée, barotraumatismes, tables et | `module` `extend` |
| `n3.js` | Monde N3 (autonome jusqu'à 60 m) : Contenu écrit pour l'appli : les points réglementaires sont à faire | `module` |
| `n4-plus.js` | N4 (guide de palanquée) complet : Six thèmes ajoutés : physique N4, accidents (mécanismes), modèles de | `module` `extend` |
| `n4.js` | Monde N4 (guide de palanquée) et E2 : Contenu écrit pour l'appli, à faire valider par un moniteur. | `module` |
| `ordinateur-visuels.js` | cours « L’ordinateur de plongée » : dessins de |  |
| `pitfalls.js` | Pièges fréquents : Utilisés par la page « Mes erreurs fréquentes » pour expliquer POURQUOI |  |
| `plongee-cours-n2.js` | Mises en situation N2 : Une plongée réaliste par cours, racontée étape par étape (js/views/plongee-par-cours.js). | `situ` |
| `plongee-cours-niveaux.js` | Mises en situation des autres niveaux : Découverte, N1, RIFAP, Nitrox, N3, N4, initiateur (E1) et E2. | `situ` |
| `plongee-cours-plus-a.js` | Mises en situation (suite) : Découverte, N1, RIFAP, Nitrox : une plongée animée pour chaque cours. | `situ` |
| `plongee-cours-plus-b.js` | Mises en situation (suite) : N3 et N4 : une plongée animée pour chaque cours. | `situ` |
| `plongee-cours-plus-c.js` | Mises en situation (fin) : E1 (initiateur) et E2 : une séance animée pour chaque cours. | `situ` |
| `plongee-cours-plus-d.js` | Mises en situation complémentaires : Un cours qui traite plusieurs sujets distincts reçoit une 2e situation | `situ` |
| `pourquoi-faux-apnee.js` | « Pourquoi c'est faux » FR+EN des QCM d'apnée (AA.content.whyAdd, clé = id de question puis index de la mauvaise… |  |
| `pourquoi-faux-decouverte.js` | pourquoi chaque mauvaise réponse est fausse : découverte (baptême, matériel, oreilles) |  |
| `pourquoi-faux-e1.js` | « Pourquoi c'est faux » FR+EN des QCM E1 (AA.content.whyAdd). |  |
| `pourquoi-faux-e2.js` | « Pourquoi c'est faux » FR+EN des QCM E2 (AA.content.whyAdd). |  |
| `pourquoi-faux-lib.js` | aide pour « Pourquoi cette réponse est fausse » | `why` |
| `pourquoi-faux-n1.js` | pourquoi chaque mauvaise réponse est fausse : N1 |  |
| `pourquoi-faux-n2-en.js` | EN des explications « pourquoi c'est faux » du N2 (FR dans pourquoi-faux-n2.js). |  |
| `pourquoi-faux-n2-wow.js` | « Pourquoi c'est faux » FR+EN des questions wahou du N2 (AA.content.whyAdd). |  |
| `pourquoi-faux-n2.js` | pourquoi chaque mauvaise réponse est fausse (N2) |  |
| `pourquoi-faux-n3.js` | pourquoi chaque mauvaise réponse est fausse : N3 |  |
| `pourquoi-faux-n4.js` | pourquoi chaque mauvaise réponse est fausse : N4 |  |
| `pourquoi-faux-nitrox.js` | « Pourquoi c'est faux » FR+EN des QCM nitrox (AA.content.whyAdd). |  |
| `pourquoi-faux-rifap.js` | pourquoi chaque mauvaise réponse est fausse : RIFAP |  |
| `pourquoi-faux-wahou-2-n3-e1.js` | « Pourquoi c'est faux » FR+EN des questions wahou 2 (N3 à E1) (AA.content.whyAdd). |  |
| `pourquoi-faux-wahou-2.js` | pourquoi chaque mauvaise réponse est fausse : questions « wahou » (2e vague) |  |
| `pourquoi-faux-wahou-3.js` | pourquoi chaque mauvaise réponse est fausse : questions « wahou » 3 |  |
| `procs.js` | procédures d'urgence « remets les gestes dans |  |
| `progress.js` | Trophées et quêtes : Les conditions (test) sont déclaratives, évaluées par js/core/game.js (G.cond). |  |
| `questions-complementaires.js` | questions complémentaires : Découverte et N1 passent à 12 questions par thème, les thèmes N2 les | `extend` |
| `questions-wahou-2.js` | 2e vague de questions « wahou » : mises en situation atypiques, avec schémas, pour la plongée bouteille (tous… |  |
| `questions-wahou-3.js` | questions « wahou » 3 : 22 mises en situation atypiques, 5 nouveaux schémas, bouteille (tous niveaux) et apnée. |  |
| `questions-wahou.js` | questions « wahou » : mises en situation atypiques, avec schémas, pour la plongée bouteille (tous niveaux) et l'apnée. |  |
| `quiz-multi.js` | questions à plusieurs bonnes réponses (une par thème) |  |
| `quiz-varies.js` | questions croisées (plusieurs cours à la fois) |  |
| `rangs-situations.js` | couleur des mises en situation selon le résultat |  |
| `recherche-synonymes.js` | recherche : synonymes de plongée et textes |  |
| `rifap-nx-plus.js` | RIFAP et Nitrox complets : RIFAP : bilan, réanimation et défibrillateur, sortie de l’eau, | `module` `extend` |
| `rifap.js` | Monde RIFAP : Format : voir CONTRIBUTING.md. | `module` |
| `scenarios.js` | Scénarios d’accident : Format : voir CONTRIBUTING.md. |  |
| `sigles.js` | sigles et abréviations : Chaque sigle employé dans une question, une réponse ou une explication |  |
| `simulateur-missions.js` | Simulateur de plongée (remplace « Palier en |  |
| `structure-pedagogique.js` | structure pédagogique : Prérequis entre cours (ordre logique vers l'examen blanc). |  |
| `table-mn90.js` | table MN90 (air), Marine nationale, version utilisée par la FFESSM. |  |
| `textes-carte-jeux-boss.js` | textes : onglet Carte, jeux, gardiens et boss |  |
| `textes-serie-club.js` | textes : la flamme (série) et le Club |  |
| `worlds.js` | Mondes de la carte : Pour ajouter un monde : un AA.content.world({...}), puis un fichier de | `world` |

## Contenu anglais (`content/en/`)

91 fichiers : `apnee-a1.js` `apnee-a2.js` `apnee-a3.js` `apnee-a4.js` `apnee-aventures.js` `apnee-diagrams.js` `apnee-init.js` `apnee-lib.js` `apnee-mix-1.js` `apnee-mix-2.js` `apnee-mix-3.js` `apnee-quetes-boss.js` `apnee-rifaa.js` `apnee-titres.js` `approfondir-complements.js` `audit-e1.js` `audit-e2.js` `audit-n1.js` `audit-n2.js` `audit-n3.js` `audit-n4.js` `audit-nitrox.js` `audit-rifap.js` `badges.js` `boss-aw.js` `brief-computer.js` `cards.js` `chasse-erreurs.js` `cursus.js` `decouverte.js` `diagrams-add-ap.js` `diagrams-add.js` `diagrams.js` `e1-1.js` `e1-2.js` `e2-1.js` `e2-2.js` `faune.js` `generators.js` `glossaire.js` `help.js` `incidents.js` `legendaires.js` `misc.js` `mix-1.js` `mix-2.js` `mix-3.js` `mix-4.js` `n1.js` `n2-1.js` `n2-2.js` `n2-3.js` `n2-4.js` `n2-5.js` `n3-1.js` `n3-2.js` `n3-3.js` `n4-1.js` `n4-2.js` `n4-3.js` `nitrox-1.js` `nitrox-2.js` `notions.js` `procs.js` `questions-wahou-2.js` `questions-wahou-3.js` `questions-wahou.js` `rifap-1.js` `rifap-2.js` `rifap-3.js` `scenarios.js` `sigles.js` `situs-1.js` `situs-2.js` `situs-3.js` `situs-4.js` `situs-5.js` `situs-6.js` `situs-7.js` `situs-8.js` `situs-9.js` `situs-lib.js` `stories-1.js` `stories-2.js` `stories-3.js` `stories-4.js` `stories-5.js` `stories-6.js` `stories-7.js` `stories-lib.js` `titres.js`

## Textes d'interface (`locales/`)

Une clé va dans le fichier de son préfixe, en FR **et** EN, avec le même nom de fichier.

| Fichier | Rôle | Préfixes de clés les plus fréquents |
|---|---|---|
| `disciplines.js` | textes des disciplines (plongée bouteille et apnée) | `un` `lesson` `lv` `tr` |
| `en-aquarium.js` | textes de l'interface (en) · domaine « aquarium ». | `aq2` `aqua` `lg` `thumb` `aq3` |
| `en-cours.js` | textes de l'interface (en) · domaine « cours ». | `ex` `cx` `an` `lesson` `mq` `dg` `calc` `st3` |
| `en-ecrans-jeux.js` | textes de l'interface (en) · domaine « ecrans-jeux ». | `g29` `br` `su` `cl` `sim` `mist` `story` `ava` |
| `en-jeux.js` | English texts that French keeps in the content files | `tu` `sx` `gm` `dir` `aw2` `aw` `cl2` `sr` |
| `en-parcours.js` | textes de l'interface (en) · domaine « parcours ». | `path` `cur` `exm` `instr` `place` `cert` `map` `tables` |
| `en-sauvegarde.js` | textes de l'interface (en) · domaine « sauvegarde ». | `bk` `nb` `rs` `net` `dr` `rec` `sy` `lt` |
| `en.js` | interface texts in English : Same keys as locales/fr.js. | `set` `rep` `lg` `onb` `home` `train` `dv` `about` |
| `fr-aquarium.js` | textes de l'interface (fr) · domaine « aquarium ». | `aq2` `aqua` `lg` `thumb` `aq3` |
| `fr-cours.js` | textes de l'interface (fr) · domaine « cours ». | `ex` `cx` `an` `lesson` `mq` `dg` `calc` `st3` |
| `fr-ecrans-jeux.js` | textes de l'interface (fr) · domaine « ecrans-jeux ». | `g29` `br` `su` `cl` `sim` `mist` `story` `ava` |
| `fr-parcours.js` | textes de l'interface (fr) · domaine « parcours ». | `path` `cur` `exm` `instr` `place` `cert` `map` `tables` |
| `fr-sauvegarde.js` | textes de l'interface (fr) · domaine « sauvegarde ». | `bk` `nb` `rs` `net` `dr` `rec` `sy` `lt` |
| `fr.js` | textes de l'interface en français : Pour traduire : copie ce fichier en locales/<code>.js, change | `set` `rep` `lg` `onb` `home` `train` `dv` `about` |

## Tests (`tests/`)

Lancer par zone : `npm run test:zone -- <zone>` (voir `docs/EQUIPE.md`). Suite complète : `npm test`.

| Fichier | Ce qu'il vérifie |
|---|---|
| `approfondir.test.js` | partie « Approfondir » (2.43.4) : aucun cours n'a une partie Approfondir vide (sinon : ne pas afficher l'onglet) ; |
| `aventure-du-jour.test.js` | Aventure du jour + « Mets ça en pratique » (2.50.0) |
| `build-fresh.test.js` | Le build doit réussir et produire index.html, sw.js et dist/ (ces fichiers sont générés, plus commités). |
| `calendrier-flamme.test.js` | Calendrier de la flamme : la grille tient dans la fiche (320 px → PC), chaque case est centrée sous son initiale,… |
| `carte-code.test.js` | La carte du code (docs/CARTE-CODE.md) doit être à jour et complète : généré par scripts/carte-code.js (lancé par… |
| `champs-safe-area.test.js` | Champs de saisie : aucun (date, texte, nombre, liste, recherche, zone de texte) ne dépasse son conteneur ni l'écran, |
| `content.test.js` | tests du contenu (sans navigateur, sans dépendance) |
| `contrast.test.js` | contrastes des textes (WCAG 2.1 AA) : . |
| `croix-retour-origine.test.js` | La croix (et le retour du téléphone) de chaque écran ramène à l'écran d'origine, jamais en boucle sur l'écran quitté. |
| `e2e.test.js` | tests de bout en bout (navigateur Chromium) |
| `e2e/boss-aventures.js` | e2e · boss, combats, aventures, mise en scène, jeux, aquarium |
| `e2e/cours-outils.js` | e2e · formules, sigles, calculatrice, faune, simulateur |
| `e2e/demarrage-parcours.js` | e2e · premier lancement, parcours, cursus, réglages, hors ligne, aide |
| `e2e/lib.js` | Outils communs des tests e2e (serveur, ok, sections en parallèle, newPage, seed). |
| `e2e/quiz-maitrise.js` | e2e · quiz, maîtrise, procédures, calculs, vrai/faux |
| `e2e/sauvegarde-revision.js` | e2e · sauvegardes, brevet blanc, révisions, examens |
| `exam.test.js` | couverture des examens blancs (2.5) : Pour chaque niveau et chaque format, sur 12 tirages : |
| `explique-debordement.test.js` | « Explique-moi » : aucun défilement horizontal (05/12/2026) |
| `faune-cartes.test.js` | Section « Faune et flore » : une seule section, toutes les espèces en cartes photo alignées, sans débordement (FR et… |
| `fermer-quiz.test.js` | La croix (et Échap) ferment toujours un quiz : gestes dans l'ordre, QCM, avec ou sans réponse donnée, même avec une… |
| `fluidite-safari.test.js` | fluidité et Safari (2.45.1) : les décors animés hors de l'écran sont mis en pause (classe .aa-off) et repartent… |
| `i18n-content.test.js` | Contenu traduit : la structure doit rester celle du français (mêmes balises, mêmes nombres, mêmes réponses, mêmes… |
| `i18n.test.js` | tests de la version anglaise : node tests/i18n.test.js            clés + écrans livrés (échoue s'il reste du français) |
| `iphone.test.js` | aucun défilement horizontal sur téléphone (2.35.1) |
| `largeur-cours.test.js` | Largeur des cours : TOUS les blocs d'un cours (texte, listes, tables, schémas, callouts, exemples, mises en situation…) |
| `legendaires.test.js` | créatures légendaires (2.70) : rareté : jamais sur écran de quiz, jamais si délai/plafond/min jours non respectés,… |
| `maj-android.test.js` | bannière de mise à jour Android (2.43.0) |
| `mode-simple.test.js` | mode Simple / Complet : node tests/mode-simple.test.js |
| `onboarding-langue.test.js` | changer de langue pendant le premier lancement |
| `onglet-cours-defilement.test.js` | Changer d'onglet d'un cours (À retenir, À approfondir…) garde la position de défilement ; la croix de la pastille de… |
| `ordre-glisser.test.js` | Questions « gestes dans l'ordre » : glisser-déposer (souris, doigt via poignée), clavier, tap pour retirer. |
| `overlap.test.js` | chevauchements (2.5) : Sur chaque écran, en petit mobile avec gros texte, en mobile clair et |
| `perf.test.js` | fluidité : Images par seconde pendant les transitions, la carte, le simulateur |
| `raccourcis-nouveautes.test.js` | raccourcis clavier et « Nouveautés ». |
| `recommencer-quiz.test.js` | « Recommencer » en fin de quiz relance vraiment le quiz (défi éclair de 3 questions). |
| `retour-cours.test.js` | 👍/👎 « Ce cours était clair ? |
| `retour-telephone.test.js` | Retour du téléphone (2.71.0) : Retour QUITTE une série (jamais « question précédente »), |
| `scenarios.test.js` | scénarios difficiles : Situations réelles qui cassent souvent une appli : quitter un quiz au |
| `schemas-lisibles.test.js` | Tous les schémas des cours : aucun texte coupé, hors cadre, hors de sa case ou superposé ; |
| `secours-intervenir.test.js` | Aventures : étape « Intervenir » (secours en direct) lisible (25/12/2026) |
| `signalement-nav.test.js` | Signalement : chaque écran de jeu affiche « Signaler », et le bouton ouvre la feuille et enregistre une référence. |
| `signalement.test.js` | Signalement : (1) le script retrouve questions, aventures, scénarios et écrans par identifiant ; |
| `signalements-file.test.js` | Envoi différé des signalements : file locale hors réseau, renvoi automatique au retour du réseau, sans doublon. |
| `signalements-retour.test.js` | Boucle de retour des signalements : « Corrigé » automatique et XP de remerciement plafonné. |
| `signalements-suivi.test.js` | Signalements : relecture, modification, détection de mise à jour, sélection d'un passage de cours. |
| `signalements-worker.test.mjs` | Worker des signalements : une issue par élément, commentaires pour les suivants, renvois ignorés, limite de débit. |
| `stage.test.js` | mer en coupe des aventures (2.15.3) : Pour chaque aventure, sur PC large, PC bas, tablette, téléphone |
| `stress.test.js` | tests de robustesse (« testeur fou ») : node tests/stress.test.js [nbParcours] [pasParParcours] |
| `survol-tactile.test.js` | contour collant des réponses sur Safari tactile (2.43.3) |
| `sweep.test.js` | balayage visuel : Chaque écran et chaque cours (tous les onglets), à toutes les largeurs |
| `sync-fusion.test.js` | Fusion téléphone -> PC : la progression la plus avancée n'est jamais perdue (2.68). |
| `synchro-appareils.test.js` | synchro entre l'appli Android et l'ordinateur (faux Google Drive) |
| `table-mn90.test.js` | Table MN90 : contrôle de cohérence de la recopie (node tests/table-mn90.test.js). |
| `visual.test.js` | contrôle visuel : Pour chaque écran, à chaque taille d'appareil : |
| `webkit.test.js` | test de fumée dans WebKit (le moteur de Safari / iPhone) |
| `e2e/boss-aventures.js` | e2e · boss, combats, aventures, mise en scène, jeux, aquarium |
| `e2e/cours-outils.js` | e2e · formules, sigles, calculatrice, faune, simulateur |
| `e2e/demarrage-parcours.js` | e2e · premier lancement, parcours, cursus, réglages, hors ligne, aide |
| `e2e/lib.js` | Outils communs des tests e2e (serveur, ok, sections en parallèle, newPage, seed). |
| `e2e/quiz-maitrise.js` | e2e · quiz, maîtrise, procédures, calculs, vrai/faux |
| `e2e/sauvegarde-revision.js` | e2e · sauvegardes, brevet blanc, révisions, examens |

## Scripts et workflows

| Fichier | Rôle |
|---|---|
| `app-icons.js` | Icônes de l'appli (masque de plongée + toque de diplômé), toutes tirées d'un seul dessin. |
| `capture-validation.js` | Captures de validation pour Geoffrey : 1 à 3 écrans, en mobile 390 px et en PC 1280 px. |
| `carte-code.js` | Génère docs/CARTE-CODE.md : la carte du code (rôle de chaque fichier, écrans, clés de sauvegarde, tests associés). |
| `prepare-www.js` | Prépare le dossier www/ embarqué dans l'appli Android (Capacitor). |
| `signalement.js` | Retrouve les questions (ou cours) d'un export de signalements. |
| `store-graphic.js` | Image de présentation Google Play 1024×500, en français et en anglais |
| `store-screenshots.js` | Fabrique les captures d'écran de la fiche Google Play, en français et en anglais. |
| `test-zone.js` | Lance les tests utiles pour une zone de travail (au lieu de la suite complète). |
| `verifier-docs.js` | Contrôle « la doc suit le code » : tout commit qui touche js/, css/, content/, locales/, worker/ ou un workflow doit… |
| `android-compile.yml` | Vérifie que le code Java de l'appli Android compile et que le manifeste final a les bonnes permissions, |
| `android.yml` | Appli Android (Google Play) : construit le bundle .aab signé et, si la clé de service |
| `deploy-worker.yml` | Déploie le Worker des signalements (worker/) sur Cloudflare. |
| `docs.yml` | La documentation suit le code : chaque commit qui touche js/css/content/locales met à jour docs/EQUIPE.md (Journal) |
| `pages.yml` | Site GitHub Pages : construit l'appli (python3 build.py) et publie le résultat sur la branche |
| `store-visuels.yml` | Refait les visuels de la fiche Google Play (captures FR/EN, téléphone et tablettes, image de présentation) |
| `tests.yml` | Tests automatiques à chaque envoi sur GitHub : contenu + navigateur. |
