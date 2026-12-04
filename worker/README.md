# Worker des signalements

Reçoit le JSON allégé envoyé par l'appli et range chaque signalement dans une issue GitHub **par question / cours / écran** : un nouveau signalement sur le même élément s'ajoute en commentaire, le titre porte le compteur « (N) », et l'issue est rouverte si elle avait été fermée. Étiquettes `signalement`, `motif:*`, `type:*` (créées toutes seules). Anti-spam : 40 signalements/heure/adresse, renvois ignorés.

## Mise en route (une fois, ~10 min, gratuit)
1. Créer le jeton GitHub : Settings › Developer settings › Fine-grained tokens, dépôt `abysse-academy` seul, permission **Issues : Read and write**.
2. Créer l'étiquette `signalement` dans le dépôt (Issues › Labels).
3. `cd worker && npx wrangler login && npx wrangler kv namespace create REPORTS` (copier l'id dans wrangler.toml) puis `npx wrangler secret put GITHUB_TOKEN && npx wrangler deploy`
4. Copier l'adresse `https://abysse-signalements.<compte>.workers.dev` dans `AA.REPORT.endpoint` (js/views/help.js), puis publier.

Sans `endpoint`, l'appli garde l'ancien partage (feuille de partage / copie). Les issues sont publiques si le dépôt l'est : l'appli n'envoie ni nom ni identifiant, seulement la remarque saisie.
Vue de synthèse : `node scripts/signalement.js --issues` liste les issues ouvertes, les plus signalées d'abord. Corriger : `node scripts/signalement.js --id <qid>`, puis ajouter l'id dans `AA.REPORT.handled` et fermer l'issue.
