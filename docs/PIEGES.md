# PIEGES.md · pièges et conventions (à lire avant de modifier)

Regroupe ce qui a déjà fait échouer la CI ou casser l'appli. La carte fichier par fichier est dans `CARTE-CODE.md` (générée), l'organisation et les règles de push dans `EQUIPE.md`. Un nouveau piège découvert se **range ici** (une ligne), pas dans un message.

## Chargement et structure
- **Ordre du manifeste** : `js/manifest.js` est la source unique (build, Android, tests). L'ordre compte : un fichier chargé plus tard **redéfinit** écrans (`AA.view`) et exports des précédents. Modifie le *dernier* ; le tableau « Écrans » de `CARTE-CODE.md` le dit. Un fichier ajouté doit y être déclaré, sinon il n'existe pas (le test de contenu le détecte).
- **Fichiers morts** : un fichier non listé dans le manifeste est mort (ancien exemple : `v22c.js`, renommé `espace-jeux-visite.js` en 2.30.2). Ne le ressuscite pas, supprime-le ou renomme-le. Les noms décrivent la fonction, jamais un numéro de version.
- **Générés, jamais commités** : `index.html`, `sw.js`, `dist/`. `docs/CARTE-CODE.md` est généré **et commité**.
- **Version** : `AA.VERSION` (`js/core/ns.js`) est bumpée une seule fois par lot par le Chef technique. Modifier cette ligne sur `main` déclenche un build Android. `package.json` est figé à `0.0.0`.
- **Cache web** : adresses `?v=` et cache du service worker = `AA.VERSION` + empreinte des fichiers (`build.py`). Ne jamais revenir à `?v={VERSION}` seul : sans cela les changements n'arrivent pas chez les utilisateurs.

## Contenu et ids
- **Questions** : ne jamais réordonner ni supprimer (la progression est attachée à la position et à l'`id`, `tests/question-ids.json`). Remplacer sur le même thème.
- **Ids de contenu** : uniques et stables (cartes `cNN`, modules, aventures, schémas `data-diagram`). Un id renommé = progression perdue.
- **FR + EN** : toute chaîne FR a son EN (mêmes ids, mêmes `{variables}`, mêmes nombres) ; « pourquoi c'est faux » FR+EN sur chaque QCM ; `tests/i18n-pending.js` reste vide.
- **Sigles** cités dans un cours : à déclarer dans `content/fr/sigles.js`. **Photos** : licence et auteur dans `faune.js`, crédits dans `THIRD-PARTY.md`.
- **Clés de texte** : une clé va dans le fichier `locales/<langue>-<domaine>.js` de son préfixe (FR et EN) ; un nouveau fichier doit être déclaré dans le manifeste.
- **Synchro Drive** (`js/core/sync.js`) : le jeton Google dure 1 h, sans refresh token ; ne JAMAIS rouvrir la fenêtre Google sans geste volontaire (pastille `sy.pause*`, web ET Android) ni en plein quiz ; `sy.now(false)` n'ouvre jamais de fenêtre. Jamais de `revoke` à la déconnexion (il coupe TOUS les appareils). Après une fusion, `AA.store.adopt` (même objet `AA.S`), jamais `AA.S = …`, et pas de `router.refresh()` hors écran calme. `errKind` : « not re**gis**tered » contient « gis », garder les `\b`.
- **`savedAt`** : seul `AA.store.save` (vrai changement) le fait avancer ; pour écrire sans changement (démarrage, fin de synchro, sortie) c'est `AA.store.write`. Sinon un appareil en retard, juste ouvert, passe pour le plus récent.
- **Nouvelle clé dans `AA.S`** : dire dans `store.merge` comment la réunir, sinon la copie la plus récente écrase l'autre (gardiens et notions perdus jusqu'à la 2.74).
- **Appli Android** : ni service worker ni `caches` (fichiers embarqués). Un état « prêt sans réseau » doit dire prêt quand `AA.native` ; et ne jamais écrire « hors ligne » pour autre chose qu'une vraie coupure (lu comme « je ne suis pas connecté »).
- **Remplacer au lieu de réunir** : `resetAt` = marqueur qui gagne sur toute copie qui ne l'a pas vu (réinitialisation, ou `resetBy: "force"` posé par `AA.store.impose`). Toujours dépasser celui du Drive (horloges décalées) et garder d'abord la copie écartée. Toute écriture volontaire d'un état plus ancien (restauration, import « remplacer ») sur un appareil relié doit passer par `impose`, sinon la synchro la défait.
- **Sauvegarde Android (Auto Backup)** : ne restaure qu'à l'installation, et remet AUSSI `abysse-sync` (lien, jeton, dates) : une copie restaurée se présente comme un appareil relié en retard. Ne jamais déduire de `savedAt` qu'elle est à jour ; un choix de la personne doit suivre `S.pAt`. Premier lien ou autre compte (`abysse-compte`) avec deux progressions douteuses : `st.choix`, rien n'est écrit.
- **Réseau** : `AA.reseau.on()` partout, jamais `navigator.onLine` (faux dans la WebView Android sans `ACCESS_NETWORK_STATE`).
- **Sauvegarde** : changer la forme de `AA.S` = augmenter `SCHEMA` et ajouter une migration (`js/core/store.js`) ; la fusion Drive/téléphone ne doit jamais perdre la progression la plus avancée (`tests/sync-fusion.test.js`).

## Sécurité
- **Tout ce qui vient de l'extérieur** (fichier, lien `#/import`, code de duel, Drive) passe par `AA.store.parse` / `AA.store.propre`, et l'adresse par `router.parse`. Un nouvel import doit faire pareil ; `u.esc` reste obligatoire sur les textes saisis.
- **CSP** (`build.py`) : pas de `onclick="…"` dans le HTML ni de script ajouté dans la page ; un nouveau site de scripts doit être ajouté à la règle. Retirée de l'appli Android par `prepare-www.js`.
- **Dépôt public** : tout signalement (et le prénom saisi) est lisible par tous.

## CSS fragile
- **Débordements à 280 px et texte ×1,4** : cause n°1 des échecs CI. Mots longs : `overflow-wrap:anywhere`. Teste aussi en anglais (plus long) : `sweep.test.js rapide`.
- **Contrastes** : chaque texte 4,5:1 sur les fonds de **tous** les thèmes (`css/tokens.css`, exceptions dans `contrastes.css`). `contrast.test.js` échoue sinon.
- **Cascade** : `mise-en-page-adaptative.css` est découpé en 4 fichiers consécutifs ; l'ordre du manifeste est l'ordre de la cascade. Nouveau style = fichier de sa fonction ou nouveau fichier dédié, pas la fin d'un fichier existant au hasard.
- **iPhone / Safari** : pas de défilement horizontal, icônes à taille fixe (sinon chevrons géants), zones sûres des champs, `:hover` collant sur tactile (`iphone`, `survol-tactile`, `champs-safe-area`, `webkit`).
- **Largeur des cours** : ne JAMAIS poser de `max-width` (ch ou px) sur un bloc de cours (texte, table, callout, schéma, exemple, mise en situation) : les blocs s'arrêtent avant le bord droit alors que les titres vont au bout. La colonne du cours est celle de la grille ; la règle unique est dans `appli-ordinateur-cursus.css` (« Largeur des cours »), contrôlée par `tests/largeur-cours.test.js` (zone `cours`).
- **Tuiles** (`.tile`) : le « ? » (`.tile-help`) est en `position:absolute` ; une règle `.helpbtn{position:relative}` plus tardive l'avait écrasé (règle spécifique `.tile .tile-help` dans `revisions-examens-briefing.css`). Vérifier à 320 px et en EN.
- **Boss en paysage** (844×390) : pas de padding paysage supplémentaire.
- **Animations SVG SMIL** (`<animate>`) : le CSS « réduire les animations » et `.aa-off` ne les arrêtent pas ; il faut `svg.pauseAnimations()` en JS (voir `circulation-animee.js`).
- **Décors animés** : en pause hors écran (`offscreen.js`), sinon fluidité Safari.

## Tests
- **Jamais deux suites navigateur en parallèle** (4 cœurs). Pas de délai fixe : `waitForSelector` / `waitForFunction` ; `.view-enter` n'est jamais retiré, ne pas l'attendre.
- **Un test instable se rend fiable**, on ne le relance pas ni ne le désactive. Un nouveau test e2e va dans le fichier de son thème (`tests/e2e/<thème>.js`).
- **Ciblé d'abord** : `npm run test:zone -- <zone>` ; `npm test` seulement pour le Chef technique, en fin de lot. Après un échec, ne relancer que ce qui a échoué.
- **Playwright** local : si la version installée ne trouve pas le chromium préinstallé, `PLAYWRIGHT_BROWSERS_PATH` vers un dossier de liens. Le réseau bloque parfois Commons/Wikimedia (Geoffrey télécharge lui-même les images).

## Git, CI, déploiement
- Push direct sur `main`, **jamais de PR, de force-push ni de branche**. `git pull --rebase` avant le push, `python3 build.py`, run « Tests » vert avant de dire « fini ».
- **Documentation** : une ligne au Journal des ajouts (`EQUIPE.md`) par commit qui touche le code ; sinon `Docs: aucune (raison)` dans le message (`scripts/verifier-docs.js`).
- **Site** : publié par le workflow « Site (Pages) » sur la branche `gh-pages` à chaque push sur `main`. **Android** : workflow `android.yml` (déclenché par `AA.VERSION` ou à la main). Le proxy des fils refuse les réglages GitHub (Pages, branches, secrets) : Geoffrey les fait lui-même.
- **Contenu de plongée/apnée** : pas de relecture moniteur à demander à Geoffrey (décision du 05/12) ; exactitude d'abord, corrections via les signalements.
- **Retour Android (Play)** : Capacitor seul ne gère PAS le retour dans la WebView (rôle du plugin `@capacitor/app`, non installé) : sans le `OnBackPressedCallback` de `MainActivity.java` le geste retour ferme l'appli. Ne pas le retirer ; la PWA, elle, utilise l'historique du navigateur.
- **Écran qui lance une série** (`procsw`, `apx`, `succ/go`…) : jamais une origine de croix (sinon boucle) ; l'ajouter à `LAUNCH`/`plainRoute` dans `retour-origine.js`. Une règle de `mode-simple.js` (DUPS/HIDE) ne doit jamais masquer la seule sortie d'un écran (cas des boss). Test : `tests/croix-retour-origine.test.js`.
- **Glisser-déposer (questions d'ordre)** : la poignée `.ord-grip` porte `touch-action:none`, le reste de la ligne reste défilable (appui long 300 ms pour glisser, `touchmove` bloqué seulement pendant le glisser) ; un clic qui suit un glisser est ignoré (`skipClick`). Test : `tests/ordre-glisser.test.js` (faire défiler la liste au centre avant de glisser, sinon le défilement auto fausse le test).
