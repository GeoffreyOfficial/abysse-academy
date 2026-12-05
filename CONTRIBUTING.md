# Faire évoluer Abysse Academy

Pas de framework, pas d’installation : du HTML, du CSS et du JavaScript simple. Après chaque modification, lance `python3 build.py`.

**Avant chaque envoi sur `main`**, lance `python3 build.py` puis `npm test` (contenu, navigateur, et les contrôles rapides de débordement à 280 px avec texte ×1,4). La CI lance exactement les mêmes étapes : si `npm test` est vert en local, le run GitHub l’est aussi. La plupart des e-mails « Run failed » venaient d’un envoi sans `tests/sweep.test.js rapide` (un texte trop large à 280 px).

## Où est quoi

Règle de nommage : **un fichier porte le nom de ce qu'il fait** (jamais un numéro de version). L'en-tête de chaque fichier dit en quelques lignes son rôle. Les noms de fichiers sont en minuscules, mots séparés par des tirets.

| Dossier ou fichier | Contenu |
|---|---|
| `index.html`, `sw.js` | **générés** par `python3 build.py` : ne pas les modifier à la main (`sw.js` vient de `sw.template.js`) |
| `js/manifest.js` | la liste des fichiers chargés, **dans l'ordre** (source unique : build, Android, tests) |
| `js/core/` | le moteur : espace de noms (`ns.js`, version), énoncés vrai/faux (`vrai-faux.js` : transforme un QCM en affirmation ; `vfModele` dans une question pour l’écrire à la main), sauvegarde (`store.js`), règles du jeu (`game.js`), navigation (`router.js`), hors ligne (`pwa.js`), synchro (`sync.js`) |
| `js/ui/` | les petits éléments d'interface : icônes, créatures, avatar, scène animée, gestes |
| `js/views/` | les écrans, un fichier par écran ou par fonction (`quiz.js`, `tuteur.js`, `simulateur-plongee.js`, `aventures.js`, `combats-epiques.js`…). Les fichiers chargés plus tard **complètent ou remplacent** les premiers : lis l'en-tête avant de modifier |
| `js/app.js` | le démarrage |
| `locales/fr*.js` | **tous les textes de l'interface**, rangés par domaine (voir `docs/EQUIPE.md`) |
| `content/fr/` | **tous les contenus** : mondes, cours (`n1.js`, `n2.js`…, compléments `*-plus.js`, `deep-*.js`), quiz, cartes, scénarios, calculs, schémas, aventures, trophées, quêtes |
| `css/tokens.css` | couleurs, polices, tailles : les **thèmes visuels**. Chaque couleur de texte doit tenir 4,5:1 sur les fonds du thème : `node tests/contrast.test.js jetons` le vérifie ; les cas particuliers vont dans `css/contrastes.css` |
| `css/base.css` | les composants et les écrans de base ; les autres fichiers CSS portent le nom de leur fonction (`tuteur.css`, `aventures.css`, `corrections.css`…) |
| `tests/` | `content.test.js` (sans navigateur), `e2e.test.js` et les autres tests dans Chromium |
| `scripts/` | outils : préparation du dossier Android, visuels de la fiche Play |
| `android/`, `capacitor.config.json` | l'appli Android (Capacitor), voir `ANDROID.md` |

Le moteur ne connaît aucun contenu en dur : tout passe par `AA.content`. Un écran (`js/views/x.js`) et ses contenus (`content/fr/x.js`) et ses styles (`css/x.css`) portent le même nom quand ils vont ensemble.

### Lire le code : abréviations et écrans redéfinis

Abréviations utilisées partout dans les fichiers (toujours déclarées en haut du fichier) : `AA` l'espace de noms de l'appli, `u` les petits outils (`js/core/ns.js`), `t` la traduction d'un texte, `C` le contenu (`AA.content`), `S` la sauvegarde du joueur (`AA.S`), `G` les règles du jeu (`AA.game`), `Q` le quiz, `fx` les effets (sons, confettis), `ui` les éléments d'interface.

Un écran peut être **redéfini par un fichier chargé plus tard** : c'est le dernier qui compte. Pour modifier l'écran, modifie la dernière version :

| Écran | Versions successives | Version utilisée |
|---|---|---|
| `home`, `train`, `lab` | `home.js` / `train.js` / `lab.js` | `tuteur.js` |
| `club` | `profile.js` → `briefing-defis-duels.js` | `serie-club.js` |
| `boss` | `aquarium.js` | `carte-gardiens-boss.js` |
| `search` | `recherche-base.js` | `recherche.js` |
| `diagnostic` | `themes-cours-premium.js` | `maitrise.js` |
| `palier` | `mises-en-situation.js` | `simulateur-plongee.js` |

### Anciens noms de fichiers (avant 2.30.2)

Les fichiers portaient le numéro de la version qui les avait créés. Si tu retrouves un ancien nom dans un message ou un vieux commentaire :

| Ancien nom | Nouveau nom |
|---|---|
| `content/fr/deep-audit.js` | `content/fr/audit-cours.js` |
| `content/fr/qcm-audit29.js` | `content/fr/audit-qcm-indices.js` |
| `content/fr/qcm-audit.js` | `content/fr/audit-qcm.js` |
| `content/fr/qcm-audit-mix.js` | `content/fr/audit-quiz-varies.js` |
| `content/fr/stories-29.js` | `content/fr/aventure-plongee-guidee.js` |
| `content/fr/story-audit.js` | `content/fr/aventures-audit.js` |
| `content/fr/stories-214.js` | `content/fr/aventures-n2-wahou.js` |
| `content/fr/stories-24.js` | `content/fr/aventures-par-role.js` |
| `content/fr/stories-215.js` | `content/fr/aventures-sites-roles.js` |
| `content/fr/story.js` | `content/fr/aventures.js` |
| `content/fr/v19.js` | `content/fr/briefing-defis-saison.js` |
| `content/fr/games211.js` | `content/fr/chasse-erreurs.js` |
| `content/fr/cours-218.js` | `content/fr/complements-cours-n2.js` |
| `content/fr/lessons-plus.js` | `content/fr/complements-cours.js` |
| `content/fr/enrich-24.js` | `content/fr/cours-enrichis.js` |
| `content/fr/generators-plus.js` | `content/fr/generators-niveaux.js` |
| `content/fr/v20-art.js` | `content/fr/illustrations-animees.js` |
| `content/fr/stage-dir.js` | `content/fr/mise-en-scene.js` |
| `content/fr/games29.js` | `content/fr/mises-en-situation.js` |
| `content/fr/situ-n2.js` | `content/fr/plongee-cours-n2.js` |
| `content/fr/situ-niveaux.js` | `content/fr/plongee-cours-niveaux.js` |
| `content/fr/situ-plus-a.js` | `content/fr/plongee-cours-plus-a.js` |
| `content/fr/situ-plus-b.js` | `content/fr/plongee-cours-plus-b.js` |
| `content/fr/situ-plus-c.js` | `content/fr/plongee-cours-plus-c.js` |
| `content/fr/q25.js` | `content/fr/questions-complementaires.js` |
| `content/fr/quiz-mix.js` | `content/fr/quiz-varies.js` |
| `content/fr/tier213.js` | `content/fr/rangs-situations.js` |
| `content/fr/search2.js` | `content/fr/recherche-synonymes.js` |
| `content/fr/sim212.js` | `content/fr/simulateur-missions.js` |
| `content/fr/v20.js` | `content/fr/structure-pedagogique.js` |
| `content/fr/v22.js` | `content/fr/textes-carte-jeux-boss.js` |
| `content/fr/v22b.js` | `content/fr/textes-serie-club.js` |
| `css/app-214.css` | `css/aventures.css` |
| `css/base.css` | `css/base.css` |
| `css/app-22.css` | `css/carte-jeux.css` |
| `css/app-224.css` | `css/corrections.css` |
| `css/app-faune.css` | `css/faune.css` |
| `css/app-216.css` | `css/formules.css` |
| `css/app-11.css` | `css/mise-en-page-adaptative.css` |
| `css/app-dir.css` | `css/mise-en-scene.css` |
| `css/app-situ.css` | `css/plongee-par-cours.css` |
| `css/app-mix.css` | `css/quiz-varies.css` |
| `css/app-213.css` | `css/rangs-situations.css` |
| `css/app-215.css` | `css/rendu-jeu-video.css` |
| `css/app-212.css` | `css/simulateur.css` |
| `css/app-24.css` | `css/themes-cours.css` |
| `css/app-20.css` | `css/tuteur.css` |
| `js/views/v26.js` | `js/views/ambiance-sons.js` |
| `js/views/aquarium2.js` | `js/views/aquarium-vivant.js` |
| `js/views/story.js` | `js/views/aventures.js` |
| `js/views/v19.js` | `js/views/briefing-defis-duels.js` |
| `js/views/v22.js` | `js/views/carte-gardiens-boss.js` |
| `js/views/epic.js` | `js/views/combats-epiques.js` |
| `js/views/v29.js` | `js/views/confort-brevet-blanc.js` |
| `js/views/v224.js` | `js/views/corrections-lisibles.js` |
| `js/views/v22c.js` | `js/views/espace-jeux-visite.js` |
| `js/views/v25.js` | `js/views/examen-blanc-complet.js` |
| `js/views/v18.js` | `js/views/examens-fiches-oral.js` |
| `js/views/v23.js` | `js/views/explique-moi.js` |
| `js/views/v216.js` | `js/views/formules-sigles-notes.js` |
| `js/views/v28.js` | `js/views/hors-ligne-parcours.js` |
| `js/views/v211.js` | `js/views/maitrise-lisible-boss.js` |
| `js/views/v27.js` | `js/views/maitrise.js` |
| `js/views/scene-dir.js` | `js/views/mise-en-scene.js` |
| `js/views/games29.js` | `js/views/mises-en-situation.js` |
| `js/views/situ.js` | `js/views/plongee-par-cours.js` |
| `js/views/v291.js` | `js/views/questions-variees.js` |
| `js/views/quizmix.js` | `js/views/quiz-varies.js` |
| `js/views/v213.js` | `js/views/rangs-situations.js` |
| `js/views/search.js` | `js/views/recherche-base.js` |
| `js/views/search2.js` | `js/views/recherche.js` |
| `js/views/v215.js` | `js/views/rendu-jeu-video.js` |
| `js/views/v22d.js` | `js/views/reprise-session.js` |
| `js/views/v17.js` | `js/views/revisions-carnet.js` |
| `js/views/v22b.js` | `js/views/serie-club.js` |
| `js/views/v212.js` | `js/views/simulateur-plongee.js` |
| `js/views/v24.js` | `js/views/themes-cours-premium.js` |
| `js/views/v20.js` | `js/views/tuteur.js` |

## Ajouter une question

Dans `content/fr/n2.js` (ou `rifap.js`, `e1.js`), dans le `quiz` du module, **à la fin de la liste** :

```js
{"q":"La question ?","c":["choix A","choix B","choix C","choix D"],"a":1,"e":"L’explication.","lvl":2}
```

- `a` = position de la bonne réponse (0 = premier choix). L’ordre est mélangé à l’affichage.
- `lvl: 2` = question du niveau « Approfondir » (facultatif).
- **Ne réordonne et ne supprime jamais** les questions existantes : la progression est attachée à leur position. Pour retirer une question, remplace-la plutôt par une autre sur le même thème.

## Enrichir un cours

Chaque module a :

- `essentiel` : le cours pour l’examen (HTML) ;
- `approfondir` : pour aller plus loin ;
- `memo` : les points à retenir, `[["Titre", "Texte"]]` ;
- `moniteur` : des questions à poser à son moniteur.

Blocs utiles dans le HTML :

```html
<div class="callout ex"><span class="eyebrow">Exemple chiffré</span>… <pre>calcul</pre></div>
<div class="callout trap"><span class="eyebrow">Piège d’examen</span>…</div>
<div class="callout check"><span class="eyebrow">À valider avec ton moniteur</span>…</div>
<div class="formula">P abs = 1 + profondeur / 10<br>Autonomie (min) = air disponible / conso au fond</div>
<div class="tbl"><table>…</table></div>
<figure data-diagram="periode"></figure>   <!-- insère un schéma de content/fr/diagrams.js -->
```

Depuis 2.16, la mise en forme est automatique (`js/views/formules-sigles-notes.js`) : dans `.formula`, une ligne par `<br>`, le membre de gauche avant `=` en couleur, `a/b` en fraction, `(L)`, `(bar)`, `(min)` en pastille d’unité, `(une condition en mots)` en petit ; dans `<pre>` d’un exemple, une étape par ligne, le dernier résultat mis en avant, une ligne qui commence par `→` = conclusion. Un sigle employé dans un texte doit être dans `content/fr/sigles.js` pour devenir cliquable.

## Ajouter une espèce en photo

Dans `content/fr/faune.js`, ajoute une entrée `{ id, n, sci, re, d, g, w, h, by, lic, url }` et sa photo `assets/faune/<id>.webp` (760 px de large, WebP qualité 60). La photo doit être sous licence libre (CC0, CC BY, CC BY-NC) avec son auteur et son lien. `re` liste les noms reconnus dans les textes, en minuscules (`"poulpes?|pieuvres?"`). Puis `python3 build.py`.

## Ajouter un module (un nouveau point sur la carte)

```js
AA.content.module({
  id: "narcose-plus", world: "n2", depth: "−42 m", icon: "mol",
  title: "Titre", sub: "Sous-titre",
  essentiel: `<p>…</p>`, approfondir: `<p>…</p>`,
  memo: [["…", "…"]], moniteur: ["…"],
  quiz: [ /* au moins 6 questions */ ]
});
```

Les modules s’affichent dans l’ordre où ils sont déclarés. Un module s’ouvre quand le précédent a 1 étoile. Les icônes disponibles sont dans `js/ui/icons.js`.

## Ajouter un monde (N3, N4, E2…)

1. Dans `content/fr/worlds.js`, retire `soon: true` du monde « abysses » ou déclare un nouveau monde avec `AA.content.world({...})`. `unlock: { world: "e1", count: 3 }` l’ouvre après 3 thèmes étoilés du monde E1. `unlock: { world: "e1", all: true }` l’ouvre quand tout le monde E1 est étoilé.
2. Crée `content/fr/n3.js` avec ses modules (`world: "n3"`).
3. Ajoute le fichier dans `js/manifest.js`, puis `python3 build.py`.
4. Ajoute une couleur `--world-n3` dans chaque thème de `css/tokens.css` si tu veux une couleur à lui (elle s’écrit en texte : 4,5:1 sur `--bg`, `--surface` et `--surface-3`, vérifié par `tests/contrast.test.js`).

## Flashcards, scénarios, ordinateur, calculs

- `cards.js` : `{id, m, f, b}`. Donne un nouvel `id` unique (par exemple `c58`, `c59`…).
- `scenarios.js` : chaque étape a `q` et `c: [[texte, 1 si bon sinon 0, explication]]`.
- `computer.js` : l’écran (`scr`) puis une question.
- `generators.js` : une fonction `make` qui fabrique un calcul avec `M(question, réponse, [leurres], unité, explication, décimales)`.

Calculatrice (2.26) : n’importe quel bouton `data-calc data-calc-q="énoncé"` ouvre `AA.calc` avec l’énoncé rappelé ; « Mettre ce résultat dans la réponse » remplit `#numv` (quiz) ou `#awNum` (aventure).

## Trophées et quêtes

Dans `content/fr/progress.js`. Les conditions sont déclaratives, par exemple `{ k: "stars", m: "pa20", n: 2 }` ou `{ k: "worldStars", w: "n2", n: "all" }`. La liste complète est dans `js/core/game.js`, fonction `G.cond`.

## Ajouter un thème visuel

1. Dans `css/tokens.css`, copie un bloc `[data-aa-theme="..."]`, renomme-le et change les couleurs.
2. Dans `js/core/ns.js`, ajoute une entrée à `AA.THEMES` (id, trois couleurs d’aperçu, couleur de la barre du navigateur).
3. Dans `locales/fr.js`, ajoute `"theme.<id>": "Nom affiché"`.

## Traduire l’appli

Le français est la langue de référence ; l’anglais est déjà en place. Tout ce qui est traduit vit **dans des fichiers par langue**, jamais mêlé aux écrans.

| Quoi | Où | Principe |
|---|---|---|
| Interface (boutons, titres d’écran, messages) | `locales/<langue>.js`, `locales/<langue>-<domaine>.js` et `locales/<langue>-jeux.js` | mêmes clés que `locales/fr.js` et que les blocs `AA.i18n.add("fr", …)` de `content/fr/*.js`, mêmes `{variables}` |
| Contenu (cours, quiz, aventures, boss, faune…) | `content/<langue>/<même nom de fichier que content/fr/>.js` | mêmes `id` que le français : un module redéclaré remplace la version française |
| Titres des mondes et des cours | `content/<langue>/titres.js` | `AA.content.rename({ worlds, modules })` |
| Langues disponibles | `AA.LANGS` dans `js/core/ns.js` | le sélecteur (premier lancement et Réglages) se construit tout seul à partir de cette liste |

Ce qui n’est pas encore traduit reste en français, avec la pastille « pas encore traduit » sur les cours. Un texte écrit dans le code s’écrit `AA.L("français", "English")` (pour les autres langues, il retombe sur l’anglais) ou, mieux, avec une clé `AA.t("…")`.

### Ajouter une langue (exemple : l’italien, `it`)

1. `js/core/ns.js` : ajoute dans `AA.LANGS` `{ id: "it", name: "Italiano", locale: "it-IT", short: "IT", title: "…", desc: "…" }`.
2. Copie `locales/en.js` en `locales/it.js` et `locales/en-jeux.js` en `locales/it-jeux.js`, remplace `AA.i18n.add("en"` par `AA.i18n.add("it"` et traduis les valeurs (pas les clés).
3. `js/manifest.js` : ajoute les deux fichiers à la liste `js` (après `locales/en-jeux.js`) et une entrée `"it": [ … ]` dans `AA_LANG_FILES`.
4. Crée `content/it/` en copiant les noms de `content/fr/` au fur et à mesure : commence par `titres.js`, puis les cours, quiz, etc. Rien n’est obligatoire : le reste retombe sur le français.
5. `python3 build.py`, puis `node tests/i18n.test.js` : il lit les langues déclarées dans `AA.LANGS` et échoue si une clé manque ou est en trop, si une `{variable}` diffère ou si un texte contient du français.
6. Écrans dont le contenu n’est pas encore traduit : `tests/i18n-pending.js`.

## Faire évoluer la sauvegarde

L’état est dans `js/core/store.js`. Si tu changes sa forme, augmente `SCHEMA` et ajoute une fonction dans `MIGRATIONS` qui transforme l’ancienne version en la nouvelle : personne ne perd sa progression.

## Tester

Lance un petit serveur dans le dossier (`python3 -m http.server`) puis ouvre `http://localhost:8000`. Le service worker ne fonctionne qu’en `http(s)`, pas en `file://`.

## Mise en scène des aventures (2.20)

Chaque scène d’aventure est dessinée par `js/views/mise-en-scene.js` à partir de son texte : décor, personnages du `cast`, situation et victime, réplique en bulle. Quand le dessin automatique se trompe, ajoute un champ `st` à la scène (ou `stage: { z }` à l’aventure pour le décor par défaut des scènes en surface), de préférence dans `content/fr/mise-en-scene.js` :

- `z` : `deck`, `quay`, `beach`, `poolside`, `shore`, `club`, `surf`, `shallow`, `palier`, `deep`, `pool` ;
- `who` : clés des personnages présents (`me` = toi) ; `add` : figurants `{ clé: { name, place } }` ;
- `ev: { k, who }` : situation (`air`, `flow`, `panic`, `breath`, `narco`, `limp`, `unwell`, `cold`, `ear`, `mask`, `rise`, `sink`, `lost`, `comp`, `calc`…), `ev: 0` pour aucune ;
- `lie` : personnage allongé ; `far: { k, p }` : personnage au loin ; `share` : receveur de ton octopus ; `a: { clé: pose }` à terre (`sit`, `kneel`, `phone`…) ;
- `props` (`o2`, `phone`, `slate`, `para`, `heli`, `rescue`), `fx`, `cap` (légende), `say: [[clé, texte]]` ; dans une quête de boss, `boss: far | near | face`.

`node tests/content.test.js` vérifie que ces champs désignent des personnages et des décors connus.
