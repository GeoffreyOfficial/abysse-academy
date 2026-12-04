# Guide : créer les 3 secrets du Worker (≈ 10 min, sur ton PC)

Tu ne colles jamais un jeton dans le chat : uniquement dans GitHub (étape 4).

## 1. Jeton API Cloudflare
1. Va sur https://dash.cloudflare.com/profile/api-tokens (compte gratuit suffisant).
2. **Create Token** › modèle **Edit Cloudflare Workers** › **Use template**.
3. Laisse les réglages par défaut (ressources : ton compte, toutes les zones) › **Continue to summary** › **Create Token**.
4. Copie le jeton affiché (il ne s'affiche qu'une fois). → ce sera `CLOUDFLARE_API_TOKEN`.

## 2. ID de compte Cloudflare
1. Sur https://dash.cloudflare.com, clique sur **Workers & Pages** (menu de gauche).
2. À droite, **Account ID** : clique pour copier. → ce sera `CLOUDFLARE_ACCOUNT_ID`.
   (Si besoin, active d'abord un sous-domaine workers.dev quand Cloudflare le propose.)

## 3. Jeton GitHub limité au dépôt
1. https://github.com/settings/personal-access-tokens/new
2. Nom : `abysse-signalements` · Expiration : 1 an.
3. **Repository access** › **Only select repositories** › `abysse-academy`.
4. **Permissions** › **Repository permissions** › **Issues : Read and write**.
5. **Generate token**, copie-le. → ce sera `GITHUB_TOKEN_REPORTS`.

## 4. Les coller dans GitHub
1. https://github.com/geoffreyofficial/abysse-academy/settings/secrets/actions
2. **New repository secret**, 3 fois : nom exact + valeur copiée, puis **Add secret** :
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`
   - `GITHUB_TOKEN_REPORTS`
3. Aussi : crée l'étiquette `signalement` (Issues › Labels › New label).

Ensuite, dis-moi simplement « c'est fait » : je lance le déploiement.
(Tu peux aussi le lancer toi-même : onglet Actions › « Déployer le Worker » › Run workflow.)
