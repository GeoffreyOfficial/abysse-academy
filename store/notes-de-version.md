# Notes de version Google Play (« Nouveautés de cette version »)

Limite : 500 caractères par langue. Le workflow `android.yml` envoie automatiquement les deux fichiers du dossier `store/whatsnew/` avec chaque bundle :
- `whatsnew-fr-FR` (français)
- `whatsnew-en-GB` (anglais, doit correspondre à la langue ajoutée dans la fiche Play)

À réécrire à chaque version qui change quelque chose de visible (reprendre le tableau `NEWS` de `js/views/raccourcis-nouveautes.js`). Si un seul des deux fichiers existe pour une langue de la fiche, la console refuse la release : toujours garder les deux.
