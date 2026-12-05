# EQUIPE.md · lis ça avant de toucher au dépôt

Ce fichier évite à chaque fil de redécouvrir le dépôt. Il est tenu à jour par le fil **Chef technique**. Les détails d'écriture (ajouter une question, un cours, une langue…) sont dans `CONTRIBUTING.md` : ne les redemande pas, lis-le. Le dépôt est à la racine (il n'y a pas de sous-dossier `abysse/` dans le repo GitHub).

## Organisation

| Rôle | Mission |
|---|---|
| **Chef technique** (fil permanent) | Garde la connaissance du dépôt, tient ce fichier, surveille les commits sur `main` et les collisions de version, puis, quand plus aucun fil enfant ne pousse : rebase, `npm test` complet, run « Tests » vert, version Android. |
| **Fils enfants** (par thème : traduction, quiz, cours, design, apnée…) | Font uniquement leur travail, mettent à jour les tests de ce qu'ils changent, poussent sur `main`. Ils ne lancent pas la suite complète ni la version Android. |

Chaque fil poste au démarrage un plan avec temps estimé, puis une liste faite / en cours / à faire. Français partout.

## Règles de push (obligatoires)

1. **Jamais de PR, jamais de force-push**, push direct sur `main`.
2. Plusieurs fils poussent en parallèle : `git pull --rebase` juste avant le push, puis `python3 build.py`, puis tests ciblés + `node tests/content.test.js` **après** le rebase. Ne défais jamais le travail d'un autre.
3. `index.html` et `sw.js` sont générés : si le rebase les a conflictés, prends ceux d'en face puis relance `python3 build.py`. La CI échoue si `git diff` montre qu'ils ne sont pas à jour.
4. Après le push, vérifie que le run GitHub **« Tests »** passe au vert avant de dire « fini » (Geoffrey reçoit un e-mail à chaque échec). Un échec CI se traite tout de suite. Un test instable se rend fiable (`waitForFunction`), on ne le relance pas.
5. Vitesse d'abord : regroupe les demandes proches, tests ciblés, ne relis pas tout le dépôt.

## Versions

- La version vit à un seul endroit : `AA.VERSION` dans `js/core/ns.js` (`package.json` est en retard, ignore-le). `build.py` la propage à `index.html`, `sw.js`, `dist/`.
- **Collision** : avant de choisir un numéro, `git pull` et lis `AA.VERSION`. Si le tien est pris après rebase, renumérote (patch ou mineur suivant). Message de commit : `X.Y.Z Résumé`.
- **Attention : modifier la ligne `AA.VERSION` sur `main` déclenche le workflow Android** (`.github/workflows/android.yml`, build du bundle signé, envoi sur Play si les secrets existent). Un fil enfant qui touche au contenu sans nouvelle version ne déclenche rien ; ne bumpe pas pour rien.
- **Nouveautés** : l'entrée de la version va en tête du tableau `NEWS` de `js/views/raccourcis-nouveautes.js`, `{ v, fr: [...], en: [...] }`, en français et en anglais. Seulement pour ce que Geoffrey voit.

## Architecture en bref

Pas de framework : HTML, CSS, JS simple, chargés dans l'ordre de `js/manifest.js` (source unique du build, d'Android et des tests). Un fichier ajouté doit y être déclaré.

- `js/core/` moteur (ns, store, game, router, sync…), `js/ui/` éléments, `js/views/` écrans (le dernier fichier chargé qui redéfinit un écran gagne : voir le tableau de `CONTRIBUTING.md`), `js/app.js` démarrage.
- `locales/` textes d'interface (`fr.js` référence, `en.js`, `en-jeux.js`).
- `content/fr/` contenu de référence ; `content/en/` mêmes noms de fichiers et mêmes `id`, un module redéclaré remplace le français. Apnée : `content/fr/apnee/` et `content/en/apnee-*.js`.
- `css/` : `tokens.css` (thèmes), `contrastes.css` (exceptions), un fichier par fonction.
- `tests/`, `scripts/` (préparation Android, visuels), `android/`, `store/` (fiche Play), `worker/` (signalements, déployé par `deploy-worker.yml`), `assets/`.

## Ajouter du contenu : le minimum à savoir

- Ne réordonne et ne supprime jamais une question : la progression est attachée à sa position.
- **Toute nouvelle chaîne FR doit avoir son EN** (même `id`, mêmes `{variables}`), y compris « pourquoi c'est faux » sur chaque QCM. `node tests/i18n.test.js` et `i18n-content.test.js` échouent sinon ; `tests/i18n-pending.js` liste les écrans volontairement non traduits (à garder vide).
- Un sigle cité doit exister dans `content/fr/sigles.js`. Une photo de faune se déclare dans `faune.js` avec licence et auteur. Crédits d'images : `THIRD-PARTY.md` et écran À propos.
- Contenu médical ou technique de plongée/apnée : à faire valider par un moniteur (voir mémoire projet).

## Tests : qui lance quoi

| Commande | Quand |
|---|---|
| `python3 build.py` | toujours après une modif |
| `node tests/content.test.js` | tout changement de contenu (rapide, sans navigateur) |
| `node tests/i18n.test.js` | tout changement de texte |
| `node tests/sweep.test.js rapide` + `node tests/overlap.test.js rapide` | tout changement visuel ou de texte long |
| `node tests/e2e.test.js <section>` | filtre par nom de section (parallèle sinon) |
| `node tests/contrast.test.js` | couleurs, thèmes |
| `npm test` | **chef technique seulement**, en fin de lot (≈ 3 min ; `test:all` = grosse version) |

Ne lance jamais deux suites navigateur en même temps (4 cœurs). La CI (`tests.yml`) fait : build à jour, content, e2e, sweep rapide, iphone, overlap rapide, stage rapide, contrastes ; WebKit en parallèle, non bloquant.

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
