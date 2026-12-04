# Worker des signalements

Reçoit le JSON allégé envoyé par l'appli et crée une issue GitHub (étiquette `signalement`) par signalement.

## Mise en route (une fois, ~10 min, gratuit)
1. Créer le jeton GitHub : Settings › Developer settings › Fine-grained tokens, dépôt `abysse-academy` seul, permission **Issues : Read and write**.
2. Créer l'étiquette `signalement` dans le dépôt (Issues › Labels).
3. `cd worker && npx wrangler login && npx wrangler secret put GITHUB_TOKEN && npx wrangler deploy`
4. Copier l'adresse `https://abysse-signalements.<compte>.workers.dev` dans `AA.REPORT.endpoint` (js/views/help.js), puis publier.

Sans `endpoint`, l'appli garde l'ancien partage (feuille de partage / copie). Les issues sont publiques si le dépôt l'est : l'appli n'envoie ni nom ni identifiant, seulement la remarque saisie.
Traiter : `node scripts/signalement.js --id <qid>` retrouve la question à corriger.
