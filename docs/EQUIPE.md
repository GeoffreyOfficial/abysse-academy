# EQUIPE.md · lis ça avant de toucher au dépôt

> **RÈGLE N°1 (Geoffrey) : la documentation suit le code, à chaque fonctionnalité ou modification, sans exception.** Tout commit qui touche `js/`, `css/`, `content/` ou `locales/` ajoute une ligne au **Journal des ajouts** (fin de ce fichier) et lance `python3 build.py` (régénère `docs/CARTE-CODE.md`, à commiter). Correctif trivial : ligne `Docs: aucune (raison)` dans le message du commit. Contrôles automatiques : `tests/carte-code.test.js` et `git diff` sur la carte dans « Tests », workflow « Documentation » (`scripts/verifier-docs.js`) ; en local : `npm run docs:check`. Modèle de message : `git config commit.template .gitmessage`.

## Carte du dépôt (lis ça d'abord)

Pas de framework. **Où quoi** : `js/core/` moteur · `js/ui/` éléments · `js/views/` écrans (un fichier par écran ou fonction) · `locales/` textes d'interface (FR+EN par domaine) · `content/fr/` contenu (EN : `content/en/`, mêmes noms) · `css/` styles (ordre = cascade) · `tests/` · `scripts/` outils · `worker/` signalements · `android/` appli Play · `.github/workflows/` CI. `index.html`, `sw.js`, `dist/` sont **générés** (`python3 build.py`), jamais commités. Ordre de chargement = `js/manifest.js` (un fichier ajouté doit y être déclaré).
**Index complet fichier par fichier (rôle, écrans, clés de sauvegarde, tests) : [`docs/CARTE-CODE.md`](CARTE-CODE.md)** (généré, cherche avec `grep`). **Pièges et conventions : [`docs/PIEGES.md`](PIEGES.md).** Détails d'écriture (ajouter une question, un cours, une langue) : `CONTRIBUTING.md`.

## Je veux changer X, je vais dans Y

| Je veux changer… | Je vais dans… | Tests |
|---|---|---|
| un **écran** (accueil, parcours, entraîner, progrès, profil) | `js/views/tuteur.js` (home, cours, lab), `parcours.js` + `etapes-parcours.js` (liste/carte), `path.js` + `js/core/path.js` (niveaux, étapes) ; **le dernier fichier qui redéfinit un écran gagne** : tableau « Écrans » de `CARTE-CODE.md` | `parcours` |
| le **tuteur** (suggestions, lacunes, maîtrise) | `js/views/tuteur.js`, `maitrise.js`, `etat-cours.js` | `parcours`, `quiz` |
| un **quiz** (moteur, formats, vrai/faux) | `js/views/quiz.js`, `quiz-varies.js`, `questions-variees.js`, `js/core/vrai-faux.js`, `corrections-lisibles.js`, `pourquoi-faux.js` | `quiz` |
| une **question** ou un **cours** | `content/fr/n1..n4.js`, `e1*.js`, `rifap*.js`, `deep-*.js`, `*-plus.js` (+ EN `content/en/` même nom, + `pourquoi-faux-*.js`) | `contenu`, `cours` |
| la **largeur** d'un cours (blocs plus étroits que les titres) | UNE règle dans `css/appli-ordinateur-cursus.css` (« Largeur des cours ») : la colonne = la grille, jamais de `max-width` sur un bloc | `cours` (`tests/largeur-cours.test.js`) |
| un **schéma** de cours | `content/fr/diagrams*.js` (+ EN), rendu `js/views/schemas-lisibles.js` | `cours` |
| une **aventure**, un **boss** | `content/fr/aventures*.js`, `boss-*.js` ; moteur `js/views/aventures.js` (+ `aventures-outils.js`, `aventures-mer-en-coupe.js`), `combats-epiques.js`, `bossfight.js` | `aventures` |
| le **simulateur**, la calculatrice | `js/views/simulateur-plongee.js`, `lab.js`, `hors-ligne-parcours.js` (AA.calc) | `outils` |
| la **faune et flore** | `content/fr/faune.js` + `assets/faune/`, écran `js/views/faune.js`, `css/faune.css` | `cours` |
| l'**apnée** | `content/fr/apnee/`, `content/en/apnee-*.js`, `js/views/disciplines.js`, `apnee-outils.js`, `js/core/univers.js` | `apnee` |
| un **texte d'interface** | `locales/fr*.js` ET `en*.js` (fichier du préfixe de la clé) | `traduction` |
| un **toast / bannière / son / vibration** | `js/core/fx.js` (`AA.fx.toast`), bannière de mise à jour `js/core/pwa.js` + `maj-android.js`, sons `js/views/ambiance-sons.js` | `design` |
| la **voix de lecture** | `js/core/a11y.js` (speechSynthesis), réglages dans `js/views/profile.js` | `design` |
| le **signalement** (envoi, états, 👍/👎) | `js/views/help.js` (`AA.REPORT`), `signaler-partout.js`, `retour-cours.js`, `js/core/journal-erreurs.js`, `worker/index.mjs`, `scripts/signalement.js` | `signalements` |
| la **sauvegarde / synchro Drive** | `js/core/store.js` (schéma, migrations), `sync.js` (Drive), `js/views/backup.js` | `sauvegarde` |
| les **couleurs, thèmes, mise en page** | `css/tokens.css` (jetons), `contrastes.css`, `mise-en-page-adaptative.css` + suites, un fichier CSS par fonction | `design` |
| le **build, la version, le cache web** | `build.py`, `sw.template.js`, `AA.VERSION` dans `js/core/ns.js` (ne pas bumper : Chef technique) | `android` |
| l'**appli Android / Play** | `android/`, `scripts/prepare-www.js`, `.github/workflows/android.yml`, `store/`, `ANDROID.md` | `android` |
| un **test** | `tests/` ; e2e par thème dans `tests/e2e/<thème>.js` | – |

## Tests ciblés par zone (jamais la suite complète)

`npm run test:zone` liste les zones ; `npm run test:zone -- <zone> [<zone>…]` lance `python3 build.py` + carte + contenu + les tests de la zone, en séquence. Zones : `contenu` `quiz` `cours` `traduction` `design` `parcours` `aventures` `apnee` `signalements` `sauvegarde` `android` `outils` (définies dans `scripts/test-zone.js`, une seule source). `npm test` (≈ 4 min) est réservé au Chef technique, en fin de lot.

## Organisation

| Rôle | Qui | Mission |
|---|---|---|
| **Producteur** | Geoffrey | Valide les livraisons (sur captures), fixe les priorités. |
| **Architecte + « Jenkins »** | fil **Chef technique** (permanent) | Garde la connaissance (ce fichier), surveille `main`, gère rebases et collisions de version, lance `npm test` complet en fin de lot (il doit **toujours** être vert), vérifie le run « Tests », prépare la version Android. Sur demande « thème X », renvoie fichiers clés, pièges et tests du thème. |
| **Développeurs** | fils enfants, un par thème (traduction, quiz, cours, design/responsive, apnée, aventures/boss, signalements/Worker, Android/Play, tests/CI) | Lisent la section de leur thème ci-dessous, font leur travail, mettent à jour les tests de ce qu'ils changent, poussent sur `main`, livrent captures et passation. Pas de suite complète, pas de version Android. |

Chaque fil poste au démarrage un plan avec temps estimé, puis une liste faite / en cours / à faire. Français partout.

## Fin de travail d'un fil enfant (3 obligations)

1. **Push** selon les règles ci-dessous, run « Tests » vert.
2. **Journal des ajouts** : ajouter 3 à 6 lignes **en tête** de la section « Journal des ajouts » de ce fichier (dans le même commit que le travail, pas de commit à part), au format :
   `- AAAA-MM-JJ · X.Y.Z · thème · fichiers clés · mécanisme en une phrase · pièges/tests à connaître`
   C'est le moyen le moins coûteux : un seul fichier, pas de message à écrire en plus. Si le travail ne change aucune connaissance (simple correction de texte), rien à ajouter.
3. **Captures de validation** (toute nouveauté visible : **1 à 3 captures jointes au message final**, sinon la story n'est pas terminée). Commande :
   `node scripts/capture-validation.js <vue> [<vue>…] [--lang fr|en] [--click "sélecteur"] [--wait ms] [--full] [--out dossier]`
   - `<vue>` = route de l'appli : `"#/faune"`, `map/n2`, `story/rifap-port`, `lesson/mariotte`… (3 vues max). `--click` ouvre une étape qui demande un clic (démarrer un quiz, un combat).
   - Produit pour chaque vue `<vue>-mobile-390.png` et `<vue>-pc-1280.png` (≈ 5 s par vue, profil de démonstration N1 comme les visuels Play, hasard figé). Sortie par défaut : `/mnt/project-files/captures/<version>-validation/` (dossier partagé, pas Git).
   - Joindre les fichiers avec `attached_outputs` de `post_message`. Regarde-les toi-même avant de les envoyer (Read sur l'image) : si un texte déborde, corrige d'abord.
   - Playwright : `npm install --no-save playwright` si absent. Pour les visuels du Play Store, c'est `scripts/store-screenshots.js`.

## Appli web toujours à jour (règle ferme de Geoffrey)

Chaque push sur `main` republie le site (workflow « Site (Pages) » → `gh-pages`). Pour que les navigateurs et la PWA installée **prennent vraiment** la nouvelle version, `build.py` calcule un **identifiant de build** = `AA.VERSION` + empreinte de tous les fichiers de l'appli. Il sert dans les adresses (`?v=2.65.0-ab12cd34`) et dans le nom du cache de `sw.js` : un changement de contenu, même sans bump de version, invalide le cache. L'appli cherche une nouvelle version au retour au premier plan, puis la bannière « mise à jour » recharge. (Avant le 05/12, sans bump, les adresses et le cache restaient identiques : les changements du jour n'arrivaient pas chez Geoffrey.) Ne jamais remettre `?v={VERSION}` seul dans `build.py`.

## Version : une par lot

Les fils enfants **ne choisissent pas** de numéro de version et ne modifient pas `AA.VERSION`. Ils poussent leur travail sans bump et notent dans le Journal « version : à numéroter ». Le Chef technique, quand un lot est prêt (plus aucun fil ne pousse), bumpe une seule fois `AA.VERSION`, ajoute l'entrée `NEWS`, relance `python3 build.py`, `npm test`, pousse : ce seul push déclenche le build Android. Exception : un fil explicitement chargé d'une version (demande de Geoffrey) la numérote après `git pull`.

## Règles de push (obligatoires)

1. **Jamais de PR, jamais de force-push**, push direct sur `main`.
2. Plusieurs fils poussent en parallèle : `git pull --rebase` juste avant le push, puis `python3 build.py`, puis tests ciblés + `node tests/content.test.js` **après** le rebase. Ne défais jamais le travail d'un autre.
3. **`index.html`, `sw.js` et `dist/` ne sont plus dans Git** (générés par `python3 build.py`, ignorés par `.gitignore`) : ne les commite jamais, plus de commit « Reconstruction du build », plus de conflit dessus. Il faut lancer `python3 build.py` en local avant les tests navigateur. La CI, le site Pages (workflow « Site (Pages) » → branche `gh-pages`) et le build Android les reconstruisent.
4. Après le push, vérifie que le run GitHub **« Tests »** passe au vert avant de dire « fini » (Geoffrey reçoit un e-mail à chaque échec). Un échec CI se traite tout de suite. Un test instable se rend fiable (`waitForFunction`), on ne le relance pas.
5. **Documentation à jour dans le même commit** (voir règle n°1 en tête) : Journal + `python3 build.py` (carte). Le workflow « Documentation » échoue sinon.
6. **Pas de branche** : les fils ne créent aucune branche (`claude/…` ou autre), ils travaillent sur `main` et poussent avec `git push origin HEAD:main`. Une branche oubliée est du travail perdu et du bruit.
7. Vitesse d'abord : regroupe les demandes proches, tests ciblés, ne relis pas tout le dépôt.

## Versions

- La version vit à un seul endroit : `AA.VERSION` dans `js/core/ns.js` (`package.json` et `package-lock.json` sont figés à `0.0.0` exprès : ne pas y toucher). `build.py` la propage à `index.html`, `sw.js`, `dist/`.
- **Règle de lot** : voir « Version : une par lot ». En cas d'exception, **collision** : avant de choisir un numéro, `git pull` et lis `AA.VERSION`. Si le tien est pris après rebase, renumérote (patch ou mineur suivant). Message de commit : `X.Y.Z Résumé`.
- **Attention : modifier la ligne `AA.VERSION` sur `main` déclenche le workflow Android** (`.github/workflows/android.yml`, build du bundle signé, envoi sur Play si les secrets existent). Un fil enfant qui touche au contenu sans nouvelle version ne déclenche rien ; ne bumpe pas pour rien.
- **Nouveautés** : l'entrée de la version va en tête du tableau `NEWS` de `js/views/raccourcis-nouveautes.js`, `{ v, fr: [...], en: [...] }`, en français et en anglais. Seulement pour ce que Geoffrey voit.

**README.md** : description stable de l'appli, **pas de ligne par version** (archive dans `docs/HISTORIQUE.md`). L'historique courant = Journal des ajouts ci-dessous.

## Architecture en bref

Pas de framework : HTML, CSS, JS simple, chargés dans l'ordre de `js/manifest.js` (source unique du build, d'Android et des tests). Un fichier ajouté doit y être déclaré.

- `js/core/` moteur (ns, store, game, router, sync…), `js/ui/` éléments, `js/views/` écrans (le dernier fichier chargé qui redéfinit un écran gagne : voir le tableau de `CONTRIBUTING.md`), `js/app.js` démarrage.
- `locales/` textes d'interface, **par domaine, mêmes noms en FR et EN** : `fr.js`/`en.js` (noyau : navigation, accueil, réglages, onboarding…), `fr-sauvegarde.js`/`en-sauvegarde.js` (sauvegarde, hors ligne, réinitialisation), `fr-cours.js`/`en-cours.js` (cours, calculatrice, diagnostic, maîtrise), `fr-ecrans-jeux.js`/`en-ecrans-jeux.js` (jeux, aventures, boss, simulateur, club, quêtes), `fr-parcours.js`/`en-parcours.js` (parcours, carte, examens, fiches), `fr-aquarium.js`/`en-aquarium.js` ; `en-jeux.js` (anglais des blocs que le français garde dans `content/fr/*.js`) et `disciplines.js`. **Une clé va dans le fichier de son préfixe** (`lesson.*` → cours, `su.*`/`br.*` → écrans-jeux…) ; préfixe inconnu → noyau. Les tests (`i18n.test.js`) chargent automatiquement tout fichier `locales/fr-*.js` / `en-*.js` déclaré dans `js/manifest.js` : un nouveau fichier de domaine doit y être ajouté, en FR **et** EN.
- `content/fr/` contenu de référence ; `content/en/` mêmes noms de fichiers et mêmes `id`, un module redéclaré remplace le français. Apnée : `content/fr/apnee/` et `content/en/apnee-*.js`.
- `css/` : `tokens.css` (thèmes), `contrastes.css` (exceptions), un fichier par fonction. L'ancien gros `mise-en-page-adaptative.css` est découpé **sans changer la cascade** en 4 fichiers consécutifs (ordre du manifest = ordre de la cascade) : `mise-en-page-adaptative.css` (socle, accueil, paliers d'écran), `ecrans-profil-aide-cursus.css` (avatar, simulateur, compagnons, parcours libre, aide, carte, cursus), `appli-ordinateur-cursus.css` (appli PC, cursus refait, schémas animés), `revisions-examens-briefing.css` (révisions, examens, briefing, robustesse petits écrans, signalements). Nouveau style : dans le fichier de ta fonction, ou un nouveau fichier dédié déclaré dans le manifest, pas à la fin d'un de ces quatre.
- Aventures : `js/views/aventures.js` (écran, jeu, débrief) s'appuie sur `aventures-outils.js` (règles de chemin, phases, hasard, exposés dans `AA.storyKit`) et `aventures-mer-en-coupe.js` (SVG : plongeur, profil, décor des sites). Ordre du manifest : outils, mer en coupe, puis aventures.
- `tests/`, `scripts/` (préparation Android, visuels), `android/`, `store/` (fiche Play), `worker/` (signalements, déployé par `deploy-worker.yml`), `assets/`.

## Ajouter du contenu : le minimum à savoir

- Ne réordonne et ne supprime jamais une question : la progression est attachée à sa position.
- **Toute nouvelle chaîne FR doit avoir son EN** (même `id`, mêmes `{variables}`), y compris « pourquoi c'est faux » sur chaque QCM. `node tests/i18n.test.js` et `i18n-content.test.js` échouent sinon ; `tests/i18n-pending.js` liste les écrans volontairement non traduits (à garder vide).
- Un sigle cité doit exister dans `content/fr/sigles.js`. Une photo de faune se déclare dans `faune.js` avec licence et auteur. Crédits d'images : `THIRD-PARTY.md` et écran À propos.
- Contenu de plongée/apnée : ne demande plus de relecture moniteur à Geoffrey (décision du 05/12) ; reste prudent et exact, les erreurs seront corrigées via les signalements.

## Tests : qui lance quoi

| Commande | Quand |
|---|---|
| `python3 build.py` | toujours après une modif (génère index.html, sw.js, dist/ : non commités) |
| `node tests/content.test.js` | tout changement de contenu (rapide, sans navigateur) |
| `node tests/i18n.test.js` | tout changement de texte |
| `node tests/sweep.test.js rapide` + `node tests/overlap.test.js rapide` | tout changement visuel ou de texte long |
| `node tests/e2e.test.js <mot>` | filtre par mot du nom de section (parallèle sinon) |
| `node tests/contrast.test.js` | couleurs, thèmes |
| `npm test` | **chef technique seulement**, en fin de lot (≈ 3 min ; `test:all` = grosse version) |

Ne lance jamais deux suites navigateur en même temps (4 cœurs). La CI (`tests.yml`) fait : build à jour, content, e2e, sweep rapide, iphone, overlap rapide, stage rapide, contrastes ; WebKit en parallèle, non bloquant.

### Organisation des tests e2e (depuis le chantier 2)

`tests/e2e.test.js` n'est plus qu'un lanceur. Les 36 sections vivent dans `tests/e2e/<thème>.js` (chaque fichier exporte `E => [ [nom, async () => {…}], … ]`, outils communs dans `tests/e2e/lib.js` : `b`, `URL`, `ok`, `errs`, `newPage`, `ready`, `unfold`, `seed`) :

| Fichier | Thème |
|---|---|
| `demarrage-parcours.js` | premier lancement, parcours, cursus, réglages et thèmes, hors ligne, aide/quêtes/signalements |
| `sauvegarde-revision.js` | sauvegardes, brevet blanc, révisions, examens, fiches |
| `quiz-maitrise.js` | procédures, calculs, maîtrise, séries sans jumelles, vrai/faux, questions croisées |
| `boss-aventures.js` | boss, combats, aventures, mise en scène, jeux, aquarium, son et image |
| `cours-outils.js` | formules, sigles, calculatrice, faune, simulateur |

**Un nouveau test e2e va dans le fichier de son thème** (ajoute une entrée à la fin du tableau), jamais dans `e2e.test.js` : ça évite les conflits entre fils.

### Pièges connus

- **Débordements à 280 px et texte ×1,4** : cause n°1 des échecs CI. Mots longs : `overflow-wrap:anywhere`. Les flashcards les plus longues sont testées de façon déterministe.
- **Anglais plus long que le français** : les pastilles et boutons anglais débordent à 280 px (cas déjà vus : écran maîtrise, note « fictif » du simulateur). Teste aussi en `en`.
- **Contrastes** : chaque texte 4,5:1 sur les fonds du thème (WCAG AA), tous les thèmes. Cas particuliers dans `css/contrastes.css`.
- **iPhone/Safari** : pas de défilement horizontal, chevrons d'icônes à taille fixée ; `iphone.test.js` et `webkit.test.js`.
- **Boss sur mobile** : le test 844×390 paysage casse si on ajoute du padding paysage.
- **Tests e2e** : préférer `waitForSelector`/`waitForFunction` aux délais fixes ; `.view-enter` n'est jamais retiré, ne pas l'attendre.
- **Playwright local** : si la version installée ne trouve pas le chromium préinstallé, utiliser `PLAYWRIGHT_BROWSERS_PATH` vers un dossier de liens.
- **Réseau** : Commons/Wikimedia est parfois bloqué ; Geoffrey peut télécharger lui-même une image.

## Android (chef technique)

Guide : `ANDROID.md`. Cible API 37, min 26, appId `com.geoffreyofficial.abysseacademy` (ne jamais changer, déjà en test fermé Play). Workflow `android.yml` : se lance au push d'un `AA.VERSION` modifié, ou à la main (Actions > Android > Run workflow, piste `internal`/`alpha`/…). Sans secrets : AAB non signé seulement. Geoffrey gère clé, secrets et Play Console. Avant de préparer une version : tout est rebasé, `npm test` complet vert, run « Tests » vert, version bumpée une seule fois pour le lot.

## Où trouver l'historique

Le contexte de chaque version est dans la mémoire projet (`abysse-2-XX…`). Le dépôt garde le code ; ce fichier garde les règles.

## Connaissance par thème

Dire « thème X » au Chef technique donne cette section à jour. Les chemins sont ceux du dépôt ; le détail historique des versions est dans la mémoire projet (`abysse-2-XX…`).

### Traduction (FR/EN)
- Fichiers : `locales/fr.js`, `en.js`, `en-jeux.js` ; `content/en/<même nom que content/fr>` ; `content/en/titres.js` ; langues dans `AA.LANGS` (`js/core/ns.js`).
- Tests : `tests/i18n.test.js`, `i18n-content.test.js`, `i18n-keys.js`, `i18n-leaks.js`, `i18n-pending.js` (doit rester vide).
- Pièges : mêmes `id`, mêmes `{variables}`, aucun français dans un fichier EN ; l'anglais est plus long (débordements à 280 px) ; nombres alignés sur le français ; « pourquoi c'est faux » existe en EN pour tous les QCM.

### Quiz et questions
- Fichiers : `content/fr/n1..n4.js`, `e1*.js`, `e2-plus.js`, `rifap*.js`, `quiz-varies.js`, `quiz-multi.js`, `questions-*.js` (dont `questions-wahou*.js`), `audit-*.js`, `pourquoi-faux-*.js` (+ `-lib.js`), `generators*.js`, `cards.js`, `scenarios.js` ; moteur `js/views/quiz.js`, `quiz-varies.js`, `js/core/vrai-faux.js`.
- Tests : `content.test.js`, `i18n-content.test.js`, `tests/question-ids.json` (positions stables), `quiz-metrics.js`.
- Pièges : ne jamais réordonner/supprimer ; jamais deux questions jumelles dans une série ; chaque QCM a son « pourquoi c'est faux » FR+EN ; questions « wahou » avec schéma = un `data-diagram` existant.

### Cours
- Fichiers : modules dans `content/fr/n*.js`, `e1.js`, `rifap.js`, compléments `*-plus.js`, `deep-*.js`, `complements-cours*.js`, `cours-enrichis.js`, `approfondir-complements.js`, `plongee-cours-*.js` ; schémas `diagrams*.js` ; sigles `sigles.js` ; écrans `learn.js`, `etat-cours.js`, `formules-sigles-notes.js`.
- Tests : `content.test.js`, `approfondir.test.js`, `sweep.test.js`.
- Pièges : formules sur une ligne (`.formula`), sigle déclaré dans `sigles.js`, blocs `callout`, EN dans `content/en/` même nom.

### Design et responsive
- Fichiers : `css/tokens.css` (thèmes), `contrastes.css`, `mise-en-page-adaptative.css`, `safari.css`, `mode-simple.css` ; `js/ui/`.
- Tests : `contrast.test.js`, `sweep.test.js rapide`, `overlap.test.js rapide`, `iphone.test.js`, `stage.test.js rapide`, `webkit.test.js`, `visual.test.js` (complet, rare).
- Pièges : 280 px et texte ×1,4, contrastes 4,5:1 tous thèmes, iPhone sans défilement horizontal, chevrons à taille fixe, EN plus long, boss en paysage 844×390.

### Apnée
- Fichiers : `content/fr/apnee/*` (A1 à A4, RIFAA, aventures, quêtes de boss, schémas), `content/en/apnee-*.js`, `js/views/disciplines.js`, `apnee-outils.js`.
- Tests : `content.test.js`, i18n.
- Pièges : discipline séparée de la plongée bouteille   ; anglais d'apnée : nombres identiques au français.

### Aventures et boss
- Fichiers : `content/fr/aventures*.js`, `boss-*.js`, `boss-quests.js`, `mise-en-scene.js`, `stories` côté EN ; `js/views/aventures.js`, `combats-epiques.js`, `bossfight.js`, `carte-gardiens-boss.js`, `mise-en-scene.js`, `aventure-du-jour.js`, `simulateur-plongee.js`.
- Tests : `e2e.test.js` (sections boss/chasse), `stage.test.js`, `scenarios.test.js`, `aventure-du-jour.test.js`.
- Pièges : champs `st` de mise en scène vérifiés par `content.test.js` ; boss visible sur téléphone (scène collée), pas de padding paysage ; calculatrice `data-calc`.

### Signalements et Worker
- Fichiers : `worker/` (index.mjs, wrangler.toml, `deploy-worker.yml`), `js/views/signaler-partout.js`, `scripts/signalement.js`.
- Tests : `signalement.test.js`, `signalement-nav.test.js`, `signalements-suivi.test.js`, `signalements-worker.test.mjs`.
- Pièges : secrets du Worker côté Geoffrey (`worker/GUIDE-SECRETS.md`), endpoint déjà renseigné.
- **Boucle de retour** : le Worker expose `GET /status?refs=…` (issue fermée, étiquette `fondé`, étiquette `corrigé:X.Y.Z`) ; l'appli (`AA.reportsStatus`, help.js) affiche « Corrigé en X.Y.Z » ou « Examiné » et donne 15 XP par signalement fondé corrigé (3/jour). Plus besoin de remplir `AA.REPORT.handled` à la main.
- **Une issue par élément ET par motif** : clé KV `el:<id>~<motif>` ; `GET /status?refs=id~motif` (repli sur l'ancienne clé `el:<id>` pour les issues regroupées d'avant) ; l'appli envoie `qid~kind`. Titre : `… · <Motif> (N)`.
- **Routine du gardien** : `node scripts/signalement.js --issues` (liste + étiquette `fondé`/`à discuter`/`à trier`) ; vérifier dans le contenu ; faute simple ou traduction → corriger sur main puis `--close <n> <version>` ; cas de fond (chiffre, sécurité, médical) → `--tag <n> discuter` et remonter à Geoffrey ; non fondé → `--close <n> --rejet "raison"`.

### Android et Play
- Fichiers : `android/`, `capacitor.config.json`, `scripts/prepare-www.js`, `js/core/maj-android.js`, `ANDROID.md`, `store/`, `.github/workflows/android.yml`.
- Tests : `maj-android.test.js`, `build-fresh.test.js`.
- Pièges : `AA.native` désactive service worker et synchro Drive ; appId immuable ; bump de `AA.VERSION` = build Android ; sauvegarde Auto Backup + Drive en repli ; secrets/Play Console côté Geoffrey.

### Tests et CI
- Fichiers : `tests/`, `.github/workflows/tests.yml`.
- Règles : `npm test` ≈ 3 min, jamais deux suites navigateur en parallèle, pas de délai fixe, un test instable se rend fiable. WebKit est non bloquant (`continue-on-error`).

## Fils permanents et fils thème (liste tenue par le Chef technique)

- **Permanents** : *Chef technique* (architecte + « Jenkins » : carte, rebases, `npm test` complet, version par lot, Android), *Gardien des signalements* (Worker, issues GitHub, corrections venues des signalements), *Release Android et Play* (`android.yml`, notes de version, fiche Play).
- **Thèmes** (un fil chacun, relancé par message, pas de nouveau fil) : *cours et quiz bouteille*, *cours et quiz apnée*, *traduction anglaise*, *design responsive PC et mobile*, *aventures et boss*, *outils et simulateur*. Chacun lit l'index « Je veux changer X » et ses tests de zone (`npm run test:zone -- <zone>`).
- Chaque fil : plan + temps estimé, liste faite / en cours / à faire, journal + carte à jour, captures de validation, pas de branche.

## État et points ouverts (au 05/12/2026, tenu par le Chef technique)

- **Dépôt** : `main` à 2.64.0, runs « Tests », « Site (Pages) » et Android verts. Il ne reste que `main` et `gh-pages` (le site). Aucun fil ne crée de branche.
- **Site** : branche `gh-pages`, construite par `.github/workflows/pages.yml` à chaque push sur `main`. **Android** : `android.yml` au push d'un `AA.VERSION` modifié ou à la main ; AAB signé (secrets présents), envoi automatique sur Play seulement quand `PLAY_SERVICE_ACCOUNT_JSON` sera ajouté par Geoffrey. **Worker** des signalements : `deploy-worker.yml`.
- **Décidé le 05/12** : le 👍/👎 « Ce cours était clair ? » est gardé ; **plus de relecture moniteur à demander à Geoffrey** (signes, apnée, gestes : les erreurs seront corrigées via les signalements).
- **Ouvert, côté Geoffrey** : clé de service Google (envoi Play automatique), ID client OAuth Android pour Drive.
- **Changements d'organisation du 05/12 que chaque fil doit connaître** : (1) `index.html`, `sw.js`, `dist/` ne sont plus commités, il faut lancer `python3 build.py` en local avant les tests navigateur ; (2) les tests e2e vivent dans `tests/e2e/<thème>.js` ; (3) les textes d'interface sont dans `locales/fr-<domaine>.js` et `en-<domaine>.js` (ajoute le fichier au manifest si tu en crées un) ; (4) `mise-en-page-adaptative.css` est découpé en 4 fichiers, `aventures.js` en 3 ; (5) pas de ligne de version dans le README, version bumpée par le Chef technique (une par lot) ; (6) pas de branche ; (7) captures de validation avec `scripts/capture-validation.js`.

## Journal des ajouts

Les plus récents en tête. Format : voir « Fin de travail d'un fil enfant ».

- 2026-12-25 · version : à numéroter · parcours · `js/views/etapes-parcours.js` (`exam()`, `.et-lk`), `locales/fr.js`/`en.js` (`et.examAdv1`, `et.examAdv`), `css/parcours.css` · carte « Examen blanc » : « Conseillé quand le cours restant (X) est lu » / « les N cours restants (X, Y) » (3 noms max puis …), accord FR/EN · noms en `<span role=link>` (pas de `<a>` imbriqué dans la ligne), clic géré par un écouteur capture qui ouvre `#/lesson/<id>`
- 2026-12-25 · sans bump · design/paysage · `css/mise-en-page-adaptative.css` (`--rail-enc`, `--rail`), `css/corrections.css`, `css/carte-jeux.css` · en paysage téléphone avec encoche à gauche, `padding-left:max(12px,safe-area-left)` écrasait la barre latérale (libellés tronqués « Accuei ») et la règle de corrections.css supprimait la marge haute sûre (icône Accueil coupée) : le rail s'élargit de l'encoche et le haut respecte `safe-area-inset-top`.
- 2026-12-25 · boss · `js/views/combats-epiques.js`, `css/themes-cours.css`, `tests/e2e/boss-aventures.js` (zone `aventures`) · retrait de la 2e barre `.ep-hp` (dégradé rouge-jaune) ajoutée par `decorate` : c'était un doublon des vies `.bt-hp` (pas le temps) ; le chrono reste `.bx-timer` · le test e2e vérifie `.bt-hp` présent et `.ep-hp` absent
- 2026-12-25 · version : à numéroter · boss/gardiens · `js/views/carte-gardiens-boss.js` (`#btDoubt`, `B.doubt`), `js/views/bossfight.js` (`X.doubt`, dans `tools()`), `css/carte-jeux.css` (`.bt-dkrow`) · pastille « Je doute » (clé `quiz.doubt`) comme dans le quiz : bonne réponse + doute = `G.record(q, ok, true)` donc question dans « Je doute » et boîte 0 des révisions ; ne change ni chrono ni attaques ni dégâts ; absente des procédures ordonnées · test e2e `tests/e2e/boss-aventures.js` (zone `aventures`)
- 2026-12-25 · quiz · `js/views/quiz.js` (`Q.restart`, `REPLAY`), `tests/recommencer-quiz.test.js` (zone `quiz`) · « Recommencer » à la fin du défi éclair (3 questions après un cours) ne relançait rien (retour au cours) : le mode `eclair` rejoue maintenant les mêmes questions · piège : tout nouveau mode de `Q.start` doit avoir sa branche dans `Q.restart` (sinon retour à l'écran d'origine) ; options rejouées = liste blanche (title, back, notion…), pas `c` entier (contient `done`).
- 2026-12-25 · version : à numéroter · quiz/EN · `content/fr/quiz-varies.js`, `locales/en-jeux.js` (`mx.chip`) · pastille « Plusieurs réponses possibles » / « Several answers possible » (issue #15)
- 2026-12-25 · version : à numéroter · cours matériel · `content/fr/diagrams.js` (`materiel` refait : pictogrammes + colonnes de pression), `content/fr/illustrations-animees.js` (`eq-bloc` nouveau, inséré dans `n2.js` et `en/n2-4.js`), `content/en/diagrams.js` (paires EN) · schémas du cours Matériel plus visuels (issues #16 et #17) ; `schemas-lisibles.test.js rapide` vérifie les débordements
- 2026-12-21 · 2.72.0 · Android/Play · `js/core/ns.js`, `store/whatsnew/`, `confidentialite.html`, `store/data-safety.md` · version avant demande de production Play ; politique de confidentialité et Data Safety mentionnent Turnstile + limite par IP · push de `AA.VERSION` = build Android + brouillon alpha.
- 2026-12-21 · signalements · `worker/index.mjs`, `js/views/help.js` (`getToken`, `devId`, `payload`), `.github/workflows/deploy-worker.yml`, `worker/README.md` · anti-spam : Cloudflare Turnstile (siteverify côté Worker si `TURNSTILE_SECRET` posé ; clé publique servie par `GET /config` ; widget managed `interaction-only` chargé à l'envoi, un jeton par envoi), limite 10 signalements/heure par adresse ET par appareil (`aa.dev`), champ piège `hp`, corps 20 Ko. Le workflow crée le widget et pose le secret si le jeton Cloudflare a « Account › Turnstile › Edit ». Tests : `signalements-worker.test.mjs`, `retour-cours.test.js`.
- 2026-12-21 · version : à numéroter · quiz · `content/fr/complements-cours-n2.js` + `content/en/n2-3.js` (`deco-21`) · énoncé précisé : « sans aucun symptôme d’accident de décompression » au lieu de « sans aucun signe » (issue #13, ambiguïté signe/symptôme) ; empreinte `tests/question-ids.json` mise à jour. Docs: carte inchangée.
- 2026-12-15 · version : à numéroter · cours · `content/fr/n2.js` + `content/en/n2-2.js` (module `physio`, `essentiel`) · cours « Anatomie et physiologie » (issue #12) réécrit plus précis et visuel : tableaux respiration/oreille/organe→accident, trajet du sang, espace mort, volume résiduel, filtre pulmonaire, diurèse, Frenzel, sinus : tout ce que le quiz (`audit-bouteille-b.js`, `questions-complementaires.js`) demande est désormais vu dans l'essentiel · garder les h3 Respiration/Circulation/Oreille (chips « Dans ce cours »), FR et EN modifiés ensemble
- 2026-12-15 · signalements · `worker/index.mjs`, `js/views/help.js` (`compact`, champ `repby`), `locales/fr.js`/`en.js` (`rep.by*`) · issues GitHub lisibles : titre « Question · id — texte (N) », corps en tableau + sections (Remarque, Passage, Réponse), `<details>` pour les erreurs ; champ « Ton prénom ou pseudo » (prérempli depuis le profil, « Anonyme » si vide) · **le Worker est déployé hors dépôt : redéployer** (workflow « Déployer le Worker ») ; le « (N) » final du titre est lu par `scripts/signalement.js`
- 2026-12-15 · cours/quiz · `content/fr/diagrams-plus.js` (`circ8`), `e1-plus.js`, `boss-epic.js` (+ EN) · schéma de circulation en 8 (cœur droit à gauche de l'image), question sable/posidonie, boss E2 : le DP fixe les paramètres (issues #9 #10 #11)

- 2026-12-12 · sans bump (à numéroter) · cours/UI · `js/core/router.js` (`R.keepY`), `js/views/learn.js` (clic d'onglet), `css/base.css` (`.sp-x`), `tests/onglet-cours-defilement.test.js` · changer d'onglet d'un cours (À retenir, À approfondir…) garde la position de défilement au lieu de remonter en haut ; (croix de la pastille déjà agrandie par un autre fil) · piège : `R.keepY` est consommé par le prochain rendu, ne le poser que si l'adresse change
- 2026-12-12 · version : à numéroter · design · `css/base.css` · croix « × » de la pastille de synchro (`.sync-pastille .sp-x`) agrandie : glyphe 26 px, zone tactile 44×44 px (marges négatives, la pastille garde sa hauteur), couleur `--ink`.
- 2026-12-12 · 2.71.1 · signalements · `content/*/aventures-n2-wahou.js` / `stories-6.js` (e7 : durée totale depuis 32 m précisée), `help.js` (fenêtre de signalement fermée pendant l'envoi : plus d'erreur, toast à la place) · issues #7 et #8 fermées · aucune étiquette « todo » dans le dépôt : « todo » = issues ouvertes.
- 2026-12-10 · 2.71.0 · Android/Play · `js/core/ns.js`, `js/views/raccourcis-nouveautes.js`, `store/whatsnew/` · version du lot (retour téléphone, « Plus tard » mémorisé, calculatrice lisible en thème clair) ; push de `AA.VERSION` = build Android + brouillon alpha · pas de workflow_dispatch en plus.
- 2026-12-10 · version : à numéroter · navigation/retour téléphone · `js/views/ambiance-sons.js` (`R.hold`, `R.leave(target, fix)`, `exit`), `locales/*-cours.js` (`sg.auto.*`), `tests/retour-telephone.test.js` · Retour du téléphone/navigateur QUITTE une série (jamais la question précédente) et revient à l'écran d'origine. Quiz, combat, aventure et jeux reprenables : mis en pause tout seuls avec un toast, sans fenêtre ; séries qui seraient perdues : fenêtre Continuer/Quitter conservée. Avant, quitter laissait un doublon dans l'historique et Retour retombait sur la série en boucle (pushState + location.hash) : maintenant history.back() / replaceState. Test : `npm run test:zone -- quiz`.
- 2026-12-10 · version : à numéroter · accueil/sauvegarde · `js/core/plus-tard.js` (`AA.later`), `store.js` (`S.later`, fusion par union), `home.js`, `confort-brevet-blanc.js`, `path.js`, `disciplines.js` · « Plus tard » sur une carte de l'accueil (Drive, rappel d'export, test de positionnement, nouveau : apnée) est mémorisé pour toujours, dans la sauvegarde/synchro ; retrouvable dans Profil › Mes disciplines › « Propositions masquées » (Réafficher) · nouvelle carte à « Plus tard » : utiliser `AA.later.is/set` + une entrée dans `KEYS` ; test dans `sync-fusion.test.js`.
- 2026-12-08 · 2.70.0 · Android/Play · `js/core/ns.js`, `js/views/raccourcis-nouveautes.js`, `store/whatsnew/` · version du lot (Prochaine étape cours/quiz, écran de question avec calculatrice, pastille de synchro) ; push de `AA.VERSION` = build Android + brouillon alpha · pas de workflow_dispatch en plus.
- 2026-12-08 · sans bump (à numéroter) · design · `js/core/sync.js`, `css/base.css`, `locales/*-sauvegarde.js`, `tests/sync-fusion.test.js` · bandeau « Synchro en pause » remplacé par une petite pastille calme au-dessus de la barre d'onglets (texte + Reprendre + ×). Après « Reprendre » : « Synchronisation… » (icône qui tourne) puis « Synchronisé » ~2 s puis disparition, ou « Synchro impossible pour l'instant » ; plus de carte ni de toast figé. Règles gardées : jamais de fenêtre Google automatique, jamais pendant un quiz (`bannerWanted`). Captures : captures/2.69.1-synchro/.
- 2026-12-08 · sans bump (version : à numéroter) · design/quiz · `css/ecran-question-quiz.css` (nouveau, déclaré après `pourquoi-faux.css`), `js/views/hors-ligne-parcours.js` (bouton Calculatrice inséré juste après `#doubt`, même ligne), `js/views/quiz.js` (astuce d'appui long 2 fois au lieu de 4) · énoncé en `clamp(1rem,3.9vw+.15rem,1.28rem)` au lieu de 1,45 rem, pastilles et boutons plus compacts, `.qactions` en `flex-wrap` (l'anglais « I’m not sure » ne doit pas déborder à 280/320 px) · tests : `overlap rapide`, `sweep rapide`, `contrast`, `iphone` ; ne remets pas `nowrap` sur `.qactions .chip`.
- 2026-12-08 · Prochaine étape · `js/views/tuteur.js` (`T.actions`), test `Prochaine étape` dans `tests/e2e/demarrage-parcours.js` · les cours n'étaient pas exclus mais « quiz d'un cours lu non testé » passait toujours avant « lire le prochain cours » : le quiz n'est plus en tête que pour le cours lu en dernier, sinon le prochain cours passe d'abord et le quiz reste juste derrière · surcouches de `T.actions` ailleurs (ambiance-sons, maitrise, carte-gardiens-boss) inchangées.
- 2026-12-08 · 2.69.0 · Android/Play · `js/core/ns.js`, `js/views/raccourcis-nouveautes.js`, `store/whatsnew/` · version du lot (thèmes, voix, synchro en pause, transition plongée/apnée, créatures légendaires, correctif XP) ; le push de `AA.VERSION` a lancé le build Android et envoyé le brouillon alpha · notes de version FR/EN à réécrire à chaque lot ; ne pas lancer de workflow_dispatch en plus.
- 2026-12-07 · 2.69.1 (n° à confirmer par le chef technique) · correctif XP · `js/views/briefing-defis-duels.js`, `js/core/sync.js`, `tests/e2e/quiz-maitrise.js` · bug « +50 XP à chaque refresh » : la fusion `v19` écrasait `week`/`ev` par la copie Drive (marque « réclamé » perdue), puis `autoClaim` recréditait. Maintenant fusion fine (compteurs max, `got` jamais perdu) + clé unique `wk:<semaine>:<id>` / `ev:<id-année>` dans `S.claimed` (réunie par la fusion) + `resetTotals()` après fusion · test « Refresh x3 » · toute nouvelle récompense auto doit avoir sa clé dans `S.claimed`.
- 2026-12-07 · version : à numéroter · design/animations · `js/views/aquarium-vivant.js` (inclinaison `rotate(tilt)` sans `* dir` : le museau plongeait à l'envers en nageant vers la gauche), `css/ecrans-profil-aide-cursus.css` (`.fz.fish` : le dessin du parcours regarde à gauche, il est retourné pour avancer dans son sens) · règle : un poisson regarde dans le sens où il avance, jamais tête en bas · test visuel à la main (pas de test auto d'orientation).
- 2026-12-07 · idem · créatures légendaires TRÈS rares (kraken, grand requin blanc, baleine à bosse, calmar géant) · `js/views/legendaires.js` (tirage, `AA.LEGEND_CFG`, `AA.legend.force`), `js/ui/legendaires-dessins.js` (`AA.legendArt`), `css/legendaires.css`, `content/fr|en/legendaires.js`, `tests/legendaires.test.js` · écrans calmes seulement (liste `CALM`, jamais si `R.session()`), ~1 par 3 jours d'usage, ≥30 h entre deux, 1/jour, jamais la même deux fois, pas avant 3 jours d'usage · TEST : `?legende=kraken|requin|baleine|calmar|1` dans l'adresse ou `AA.legend.force("kraken")` dans la console.
- 2026-12-07 · idem · légendaires : sauvegarde et accessibilité · `js/core/store.js` (`legend` {id:{d,n}} et `legendLog` {t,d,n,last}, fusion par id, sans bump de SCHEMA), `js/core/game.js` (`G.cond` « legend »), `js/views/aquarium.js` (`big` = taille dans le bac) · toucher = badge `lg-<id>` + espèce `S.aqua` via `G.checkBadges` (donc fusion Drive sans perte) ; bouton caché au clavier/lecteur d'écran ; mouvement réduit = créature immobile 14 s ; conteneur `pointer-events:none`, seule la créature reçoit le toucher, opacité 0,5 (sombre) / 0,38 (clair).
- 2026-12-07 · version : à numéroter · thèmes · `css/themes-ambiances.css`, `js/core/ns.js` (AA.THEMES), `locales/fr|en.js` (`theme.<id>`), `css/univers.css` (apnée) · six ambiances ajoutées : Récif, Aube, Kelp (clairs), Biolum, Épave, Crépuscule (sombres) ; un thème = bloc `[data-aa-theme="id"]` + entrée AA.THEMES + noms FR/EN, id en lettres minuscules seulement · `tests/contrast.test.js` lit le nouveau CSS, vérifie jetons et écrans des 12 thèmes + daltonien, et échoue si un thème déclaré n'a pas de jetons ou de nom FR/EN ; un thème clair doit aussi être ajouté à la ligne `[data-aa-cvd]` de `mise-en-page-adaptative.css`.
- 2026-12-07 · idem · outils · `scripts/capture-validation.js --theme <id>` capture un écran dans un thème donné.
- 2026-12-07 · sans bump · documentation · `scripts/carte-code.js` → `docs/CARTE-CODE.md` (généré par `build.py`), `docs/PIEGES.md`, `scripts/test-zone.js` (`npm run test:zone`), `scripts/verifier-docs.js` + `.github/workflows/docs.yml`, `.gitmessage` · la carte est régénérée à chaque build, un test et la CI échouent si elle est périmée, et chaque commit de code doit toucher EQUIPE/CARTE ou porter `Docs: aucune (raison)` · ajoute un en-tête de rôle à tout nouveau fichier (sinon `carte-code.test.js` échoue).
- 2026-12-07 · version : à numéroter · voix de lecture · `js/core/a11y.js` (`A.voices`, `A.scoreVoice`, `A.speakable`, `A.setVoice`), `js/views/profile.js` (`voiceHtml`, `#vsel`), `locales/*.js` (`set.voice*`) · classe les voix de la langue (neurale/Google/Microsoft/Siri avant basiques, compactes écartées), voix choisie mémorisée par langue dans `profile.voices`, texte nettoyé (m³, °C, =, ×… dits en toutes lettres), phrases coupées sans casser « 1.5 » avec courte pause, débit ×0,96 · test e2e « Lecture vocale » dans `cours-outils.js` (voix simulées via `defineProperty`, `speechSynthesis` est en lecture seule) ; tout dépend des voix installées sur l'appareil
- 2026-12-07 · version : à numéroter · parcours · `js/views/exercices-parcours.js`, `js/views/etapes-parcours.js` (`data-need`, `fixDepth`), `locales/*-parcours.js` (`map.step`) · une étape facultative verrouillée (Binôme, Signes…) n'ouvre plus son écran (clic = modale « lis le cours », adresse directe = retour au parcours) et ne marque plus « Fait » à l'ouverture ; `AA.exos.fixApx()` retire une fois les marques `S.apxo` sans aucune trace d'activité sur les cours liés · test « Parties de jeu » (réparation, clic verrouillé).
- 2026-12-07 · version : à numéroter · carte · `js/views/etapes-parcours.js` (`fixDepth`) · le petit texte au-dessus des bulles est toujours « Étape k/N » (rang du cours dans le niveau, FR/EN, apnée comprise) ; les profondeurs ne s'affichent plus (elles restent dans `data-depth` pour le décor) · test « carte : chaque bulle de cours porte Étape k/N ».
- 2026-12-07 · sans bump · tuteur/apnée · `js/views/tuteur.js` (`T.inUni`, `T.notion`, `activeMod`, `G.inPlay`) · le tuteur ne voit que la discipline en cours : plus de « Renforcer » ni de lacune venue de la bouteille en apnée (les stats `nstat` sont partagées, c'est le filtre qui sépare) · test e2e « Tuteur : en apnée… » (toutes les suggestions exécutables, aucune vers la bouteille) ; toute nouvelle suggestion du tuteur doit passer par `T.notion`/`G.inPlay`.
- 2026-12-07 · sans bump · apnée · `js/views/learn.js`, `js/ui/avatar.js`, `js/views/aventures-mer-en-coupe.js`, `locales/*-ecrans-jeux.js` (`ava.stages.apnee`) · en apnée, plus de bouteille/détendeur/gilet/phare : plongeur de la carte du Parcours, avatar de profil (ceinture de lests, bouée, montre à la place) et plongeur des aventures en coupe ; noms d'évolution propres à l'apnée · test e2e « Apnée : aucun équipement de bouteille » ; `capture-validation.js --apnee` bascule sur la discipline apnée.
- 2026-12-07 · version : à numéroter · tests/CI · tests/e2e/cours-outils.js (section « Faune et flore en photo ») · le run « Tests » rouge de 3cc98bb venait de là : le cours Environnement n'a plus de bandes de photos cliquables (liste remplacée par le schéma `faune-med`, cartes statiques), le test attendait `.fau-strip` ; il vise maintenant le cours `n1-milieu`, où la fonction (liens, vignettes, grande photo) existe toujours · piège : les cours `environnement`, `n3-speciales` et `d-bapteme` citent des espèces sans vignettes ; le message d'erreur d'une section s'affiche parfois décalé dans le log CI (stderr/stdout), se fier à la liste des ✓ manquants et à `E2E_DEBUG=1 node tests/e2e.test.js "nom"`.
- 2026-12-07 · version : à numéroter · parcours, étapes cliquables · js/views/maitrise-lisible-boss.js (T.stepsRow, T.anchorDrill), css/etat-cours.css, locales/*-cours.js (st3.why.*, an.run.*) · sur la carte de cours de la liste, la rangée Lire / S'entraîner / Gardien / Ancrer est sortie du lien de la carte (li.has-act > .tu-step-act) avec de vrais liens/boutons ≥ 44 px ; une étape indisponible est un bouton aria-disabled qui dit pourquoi
- 2026-12-07 · idem · « Ancrer » lance une séance « drill » de 10 questions au plus sur toutes les notions pas solides du thème (ctx.anchor, Q.restart surchargé) et le bilan affiche solides avant/après · pièges : la page du cours garde ses puces d'origine ; test e2e « Hors ligne, thèmes en 3 étapes… » mis à jour
- 2026-12-07 · version : à numéroter · synchro Drive web · js/core/sync.js, js/views/backup.js, tests/sync-fusion.test.js · cause : le jeton Google web dure 1 h et la synchro auto ne repartait pas sans geste, donc le téléphone n'écrivait plus sur Drive ; maintenant le prochain toucher renouvelle le jeton et synchronise, pastille « Synchro en attente », et un Drive plus avancé que le résultat est gardé dans abysse-academy-sauvegarde-avant-ecrasement.json · merge : resetAt différent = la réinitialisation Drive l'emporte en entier.
- 2026-12-07 · sans bump · design/bugs · `js/core/fx.js` (toasts), `js/views/quiz.js` (`finish`), `js/views/hors-ligne-parcours.js` (`#netbar`), `content/fr/illustrations-animees.js` (`faune-med`), `css/base.css`/`tuteur.css`/`appli-ordinateur-cursus.css`/`themes-cours.css` (fins de fichiers) · toasts : toujours en haut sous la barre, couleur par type (`reward` or, `success`, `warn`, `error`, `info`) déduit de l'icône ou 5e argument de `fx.toast` ; quiz : plus de marge basse de 32 px en immersif (scroll parasite) et retour en haut à la fin ; carte du parcours : cadre élargi de 12 px, ronds et pastilles plus coupés ; pastille hors ligne repliée après 6 s ; pied de page centré sur PC ; faune : vraies photos (assets/faune) en grille alignée FR/EN ; cours PC : mise en situation et exemple pleine largeur · pour un toast d'échec, passer `"error"` en 5e argument.
- 2026-12-07 · 2.67.0 · signalements · `js/views/help.js` (`flush`, `inflight`, `post` avec délai 10 s), `tests/signalements-file.test.js` · envoi hors réseau : statut `queued`, renvoi un par un au retour du réseau, à la visibilité, au démarrage et toutes les 45 s (délai qui double après échec) ; jamais deux envois simultanés d'un même id, le Worker ignore aussi un id déjà vu · `AA.reportsFlush(true)` force le renvoi ; le test coupe le réseau avec `ctx.setOffline` + route qui abort.
- 2026-12-07 · 2.66.0 · signalements · `worker/index.mjs` (GET /status), `help.js` (`AA.reportsStatus`), `scripts/signalement.js` (`--close`, `--tag`) · « Corrigé »/« Examiné » automatique dans « Mes signalements » + 15 XP de remerciement par signalement fondé corrigé (3/jour) ; pré-tri par étiquettes `fondé`/`à discuter` · le Worker se redéploie au push sous `worker/**` ; l'issue doit porter `fondé` et `corrigé:X.Y.Z` (posés par `--close`) · test : `signalements-retour.test.js`, `signalements-worker.test.mjs`.
- 2026-12-06 · sans bump · design/onboarding · `js/views/home.js` (`#oflag`), `css/base.css` (fin) · sélecteur de langue du démarrage : petite pastille « EN »/« FR » dans le coin, 36 px, sans le nom ; place réservée en haut (`.onb:has(.onb-flag)`) donc plus de chevauchement avec « 2 / 5 » et le titre · vérifié 320, 390, 412 px et PC sur tous les écrans.
- 2026-12-06 · sans bump · design/onboarding · `js/views/home.js` (langue, disciplines), `js/views/espace-jeux-visite.js` (étape XP), `locales/fr.js`/`en.js`/`disciplines.js`, `css/base.css` (fin), `css/mode-simple.css` · écran de langue refait (2 cartes, plus de « cours en cours de traduction », clé `lang.partial` supprimée), « Bienvenue à bord » réécrit (plongée + apnée, jeu, XP, révisions), disciplines : rien coché, les deux possibles, Continuer désactivé (`o.unis` démarre vide), tuto : l'étape XP surligne le compteur d'XP, marge sous le titre « Affichage de l'appli » · tests `onboarding-langue`, `mode-simple`, `e2e/demarrage-parcours` mis à jour (cochent une discipline) · titre de langue en `nowrap` : garder la taille en `vw` sinon débordement à 320 px.
- 2026-12-05 · sans bump · design · `css/carte-jeux.css` (fin, `.exp2`), `tests/explique-debordement.test.js`, `package.json` · « Explique-moi » / « Le point de cours » : plus de défilement horizontal (colonne de la grille bornée à la largeur, tableau compact et défilant en interne, graphique à la largeur, titre qui passe à la ligne) · test : une feuille par module (3 questions), toutes les étapes, 320 à 412 px, FR + EN · tout nouveau contenu large d'une feuille passe par ce test.
- 2026-12-05 · sans bump · design/performance · `js/views/learn.js` (onScroll), `js/ui/scene.js`, `css/base.css` (fin, `.is-scrolling`) · lag au défilement du Parcours : positions des points mises en cache (plus de lecture de mise en page à chaque image), fond animé ralenti, décors animés et flou en pause pendant le scroll · images ≈ 55 → ≈ 38 ms à CPU ×6 · classe `is-scrolling` posée sur `<html>` par scene.js.
- 2026-12-05 · sans bump · design · `js/views/about.js`, `locales/*.js` (`about.third`) · À propos : la phrase « fichier THIRD-PARTY.md du projet » est remplacée par le lien « Voir tous les crédits » vers THIRD-PARTY.md sur GitHub · les crédits CC BY-SA restent affichés.
- 2026-12-05 · sans bump · design/signalements · `css/base.css` (.maj-bandeau), `js/core/maj-android.js`, `js/views/help.js`, `locales/*.js`, `css/revisions-examens-briefing.css` · bannière « Nouvelle version » redessinée (carte, boutons égaux, barre de téléchargement) ; signalement : plus d'icône de partage, « Envoyer à l'équipe Abysse » avec états envoi / envoyé / échec + Réessayer, résumé et chip « En attente de réseau » dans Mes signalements · `sendReports` renvoie `{k,text}` ; ids `#repnow`/`#repmsg2` gardés pour les tests · captures dans `/mnt/project-files/captures/design-maj-signalement/`.
- 2026-12-05 · sans bump · refactor · `tests/e2e/`, `locales/*-<domaine>.js`, `css/` (4 fichiers), `js/views/aventures-outils.js` + `aventures-mer-en-coupe.js`, `.github/workflows/pages.yml`, `docs/` · e2e/locales/CSS/aventures découpés sans changer le comportement ; fichiers générés plus commités, site publié sur gh-pages · voir « Connaissance par thème » ; `AA.storyKit` partage les outils d'aventures.
- 2026-12-05 · sans bump · outillage · `scripts/capture-validation.js`, `docs/EQUIPE.md` · captures mobile 390 px + PC pour valider une nouveauté · `--click` pour les écrans à démarrer.
- 2026-12-05 · 2.61 à 2.63 · design/quiz · `css/`, `content/*/questions-wahou-2.js`, `-3.js` · finition premium tous écrans, 32 + 22 questions « wahou » avec schémas et explications FR/EN · texte ×1,4 et 280 px.
- 2026-12-05 · 2.60 · quiz/traduction · `content/fr|en/pourquoi-faux-*.js` · « Pourquoi c'est faux » FR+EN sur tous les QCM · chaque nouveau QCM doit avoir le sien.
- 2026-12-05 · 2.58–2.59 · apnée · `content/fr/apnee/apnee-aventures.js`, `apnee-quetes-boss.js` · aventures, quêtes de boss et exercices d'apnée, premières questions wahou · contenu à valider par un moniteur d'apnée.
- 2026-12-05 · 2.64.0 · signalements · `js/core/journal-erreurs.js`, `js/views/retour-cours.js`, `worker/index.mjs`, `help.js` (compact, `AA.reportRaw`) · journal des 5 dernières erreurs JS joint aux signalements ; 👍/👎 « Ce cours était clair ? » sous chaque cours, compté par le Worker (issue `retour:flou` dès le 1er « pas clair », commentaire à chaque suivant) ; Worker durci (id, motif et type validés) · pousser sous `worker/**` redéploie le Worker ; les 👍/👎 ne passent pas par `S.reports` (`S.thumbs`) · test : `signalements-worker.test.mjs`.
- 2026-12-05 · sans bump · Android/Play · `store/whatsnew/`, `store/notes-de-version.md`, `.github/workflows/android.yml` · notes de version FR/EN envoyées avec l'AAB (`whatsNewDirectory`), 500 caractères max, toujours les deux langues · la console refuse une release si une langue de la fiche n'a pas ses notes.
- 2026-12-05 · sans bump · Android/Play · `.github/workflows/store-visuels.yml`, `scripts/store-screenshots.js` · workflow manuel « Visuels Play » : captures FR/EN + image de présentation, zip en Artifacts, rien de commité · les captures du dépôt datent de 2.39 ; dernières versions rangées dans `/mnt/project-files/abysse-store-visuels-2.63/`.
- 2026-12-05 · sans bump · Android/Play · `store/fiche-play.md` · description FR/EN : apnée, questions « wahou », mauvaises réponses expliquées · à coller dans la console.
- 2026-12-05 · 2.63.0 · design/quiz · `content/*/questions-wahou-3.js`, `css/` · 22 questions wahou + 5 schémas, explications FR/EN, correctif débordement texte ×1,4 · retirer le padding paysage (casse le test boss 844×390).
- 2026-12-07 · sans bump · design/bugs · `js/views/schemas-lisibles.js`, `tests/schemas-lisibles.test.js` · le texte de tous les schémas des cours s'ajuste (retour à la ligne dans la case, taille proche du cours, plafonnée sur PC) ; test sur ~90 schémas à 390 px et PC · tout nouveau schéma doit passer ce test.
- 2026-12-07 · sans bump · design/bugs · `js/views/ambiance-sons.js`, `tests/fermer-quiz.test.js` · la croix du quiz ne peut plus être bloquée par une fenêtre oubliée, Échap ferme le quiz.
- 2026-12-07 · sans bump · cours · `content/fr|en/n2*.js`, `illustrations-animees.js` · « Faune et flore » : une seule section à 12 cartes photos, FR et EN.
- 2026-12-07 · sans bump (à numéroter) · design/cours · `css/appli-ordinateur-cursus.css`, `tests/largeur-cours.test.js`, `scripts/test-zone.js` · cause du « bloc qui s'arrête avant le bord droit » : `max-width` 72ch/78ch posés sur chaque bloc du cours (tables, callouts, schémas) en plusieurs fichiers, titres exclus · UNE règle (`max-width:none` sur tout bloc de cours, la colonne est celle de la grille) + test qui parcourt tous les cours FR/EN à 390/768/1280/1600 px · ne jamais remettre de `max-width` sur un bloc de cours
- 2026-12-07 · sans bump · design/iPhone · `css/safari.css`, `tests/champs-safe-area.test.js` · champs date/texte jamais plus larges que leur conteneur (input date iOS), bande pleine sous la barre d'état (plus de flou, rien ne défile sous l'heure) · ne pas remettre de padding haut plus grand sur `.shell` (casse le boss 844×390).
- 2026-12-07 · sans bump · design · `js/views/serie-club.js`, `css/carte-jeux.css`, `tests/calendrier-flamme.test.js` · calendrier de la flamme refait (grille 7 colonnes alignée, flammes sur les jours actifs, séries reliées, semaine en cours) · la classe `today` est déjà prise par l'accueil : le calendrier utilise `tod`.
- 2026-12-07 · sans bump · cours · `content/fr/illustrations-animees.js`, `tests/faune-cartes.test.js` · section Faune et flore : 36 cartes photo en 3 groupes (protégées, piquent, à observer), nom latin, FR/EN, 2 colonnes sur téléphone · photos et crédits déjà dans THIRD-PARTY.md (iNaturalist, CC).
- 2026-12-07 · version : à numéroter · synchro Drive web, moins de demandes Google · js/core/sync.js, locales/*-sauvegarde.js, tests/sync-fusion.test.js · cause : après le correctif du jour, chaque toucher (toutes les 2 min) rouvrait la fenêtre Google quand le jeton d'1 h avait expiré ; maintenant plus aucune fenêtre au hasard : bandeau « Synchro en pause, touche pour reprendre » (écrans calmes seulement, jamais en quiz/combat/aventure/leçon, après 10 min, « Plus tard » = 4 h), renouvellement avec `hint` = e-mail du compte (mémorisé), la progression reste sauvegardée localement · flux serveur avec refresh token : possible via le Worker mais lourd, non fait.
- 2026-12-07 · sans bump (à numéroter) · design · `js/ui/univers-transition.js`, `css/univers-transition.css`, `js/core/univers.js` (U.switchTo), `locales/disciplines.js` (`tr.*`) · transition de discipline refaite (~2,7 s, SVG+CSS) et différente selon le sens : bouteille→apnée « Un seul souffle » (bloc qui coule, plongeur libre qui remonte), apnée→bouteille « Un monde d’air à emporter » (bloc, jauge, bulles) ; toucher/Échap pour passer, mouvement réduit = fondu court ; `run` (U.use + retour écran) exécuté une seule fois · captures dans /mnt/project-files/captures/transition-disciplines/
- 2026-12-10 · sans bump · design/contrastes · `css/themes-cours.css` (fin de fichier : jetons `--dc-ink/--dc-btn-bg/--dc-btn-line` du panneau, touche « = »), `tests/contrast.test.js` (`measureCalc`) · en thème clair, les boutons replier/fermer de la calculatrice avaient une icône claire sur le fond blanc de `.iconbtn` ; la touche « = » dépendait de `--primary` (foncé en clair) · le test ne mesurait que `#app` et le texte, pas le panneau flottant `#divecalc` ni les icônes : il ouvre maintenant la calculatrice (dépliée et réduite) dans chaque thème et mesure icônes (3:1) et texte (4,5:1) · le panneau reste marine dans tous les thèmes, ne lui donne pas de jetons de thème.
- 2026-12-14 · sans bump · design · `js/ui/univers-transition.js`, `css/univers-transition.css` · transition de discipline plus lisible : plongeur blanc, bloc + détendeur orange en groupe séparé qui se détache et coule (bouteille→apnée) ou vient se fixer dans le dos (apnée→bouteille) ; plus de chevauchement bloc/plongeur · captures /mnt/project-files/captures/transition-disciplines/
- 2026-12-14 · version 2.71.2 · tests/release · `tests/e2e/quiz-maitrise.js` (Refresh x3), `js/core/ns.js`, `store/whatsnew/*` · le test « fusion avec une copie Drive sans réclamé » supposait que le défi « w-pc » était tiré chaque semaine ; le tirage change avec la semaine ISO (rouge depuis le lundi 14/12). Il prend maintenant le premier défi réellement tiré. Pas de bug de code · version Android 2.71.2 (transition de discipline, défilement des cours, croix de synchro).
- 2026-12-14 · version 2.71.3 · android · `android/app/src/main/java/com/geoffreyofficial/abysseacademy/MainActivity.java`, `store/whatsnew/*` · le geste retour fermait l'appli Play : Capacitor ne gère pas l'historique de la WebView sans le plugin @capacitor/app (absent). `OnBackPressedCallback` ajouté : `WebView.goBack()` si possible (les routes en #/ sont dans l'historique, la garde de session R.hold s'applique), sinon sortie normale. Non testable sans appareil Android (la PWA était déjà correcte). Docs: piège ajouté dans PIEGES.md.
- 2026-12-15 · sans bump · signalements · `worker/index.mjs`, `js/views/help.js` (`reportsStatus`), `tests/signalements-worker.test.mjs`, `worker/README.md` · deux remarques de nature différente sur un même cours (visuel + contenu) étaient regroupées dans une seule issue, donc impossible de les suivre séparément : une issue par élément ET par motif, motif dans le titre, `/status` par `id~motif` avec repli sur l'ancienne clé · issue #11 scindée (#11 schéma, #12 contenu du cours) · le Worker doit être redéployé pour que le changement soit actif.
- 2026-12-25 · sans bump · signalements · `worker/index.mjs` (THUMB_ALERT 3→1), `js/views/retour-cours.js`, `tests/signalements-worker.test.mjs` · le 1er « Pas clair » sur un cours ouvre l'issue `retour:flou` (une par cours), les suivants la commentent ; même vote déjà envoyé : pas renvoyé · pousser sous `worker/**` redéploie le Worker.
- 2026-12-25 · sans bump · design/contrastes · `css/revisions-examens-briefing.css` (`.ev-soon`) · la carte « Prochain événement » (écran quêtes) avait `opacity:.85` : texte à 4,39:1 (kelp) et 4,43:1 (aube), CI « Tests » rouge · l'opacité est retirée, la carte « à venir » se distingue par sa bordure en pointillés ; ne jamais atténuer un bloc de texte avec `opacity`, utiliser un jeton de couleur · captures /mnt/project-files/captures/contraste-prochain-evenement/
