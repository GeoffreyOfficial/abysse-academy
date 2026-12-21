# Worker des signalements

Reçoit le JSON allégé envoyé par l'appli et range chaque signalement dans une issue GitHub **par question / cours / écran ET par motif** (« c'est faux » et « idée » sur le même cours = 2 issues, suivies séparément) : un nouveau signalement sur le même élément s'ajoute en commentaire, le titre porte le compteur « (N) », et l'issue est rouverte si elle avait été fermée. Étiquettes `signalement`, `motif:*`, `type:*` (créées toutes seules). Anti-spam : **10 signalements/heure par adresse ET par appareil** (`LIMIT_PER_HOUR`, identifiant d'appareil aléatoire `aa.dev` dans localStorage), renvois ignorés, champ piège `hp` (rempli = ignoré en silence), corps limité à 20 Ko (10 signalements, remarque 1500 caractères), et **Cloudflare Turnstile** : si le secret `TURNSTILE_SECRET` est posé, chaque envoi doit porter un jeton valide `ts` (vérifié par siteverify) ; la clé publique est servie par `GET /config` (variable `TURNSTILE_SITEKEY`), l'appli charge le widget (managed, `interaction-only`) au moment d'envoyer. Sans secret, Turnstile est inactif. Le workflow « Déployer le Worker » crée le widget `abysse-signalements` (domaines geoffreyofficial.github.io et localhost) et pose le secret tout seul si le jeton Cloudflare a la permission **Account › Turnstile › Edit** ; sinon il avertit et la limite 10/h reste active.

## Déploiement automatique (recommandé)
Le workflow « Déployer le Worker » (Actions) crée le KV, déploie et pose le secret. Il lit 3 secrets du dépôt : voir [GUIDE-SECRETS.md](GUIDE-SECRETS.md). L'adresse workers.dev s'affiche dans le résumé du run.

## Mise en route manuelle (une fois, ~10 min, gratuit)
1. Créer le jeton GitHub : Settings › Developer settings › Fine-grained tokens, dépôt `abysse-academy` seul, permission **Issues : Read and write**.
2. Créer l'étiquette `signalement` dans le dépôt (Issues › Labels).
3. `cd worker && npx wrangler login && npx wrangler kv namespace create REPORTS` (copier l'id dans wrangler.toml) puis `npx wrangler secret put GITHUB_TOKEN && npx wrangler deploy`
4. Copier l'adresse `https://abysse-signalements.<compte>.workers.dev` dans `AA.REPORT.endpoint` (js/views/help.js), puis publier.

Sans `endpoint`, l'appli garde l'ancien partage (feuille de partage / copie). Les issues sont publiques si le dépôt l'est : l'appli n'envoie que la remarque saisie et le prénom/pseudo facultatif du champ « Ton prénom ou pseudo » (affiché dans l'issue, « Anonyme » si vide). Titre de l'issue : `Question · <id> — <texte> (N)`.
Vue de synthèse : `node scripts/signalement.js --issues` liste les issues ouvertes, les plus signalées d'abord. Corriger : `node scripts/signalement.js --id <qid>`, puis ajouter l'id dans `AA.REPORT.handled` et fermer l'issue.
