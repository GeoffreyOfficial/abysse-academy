# Publier Abysse Academy sur Google Play · guide pas à pas

L'appli Android est la **même appli que la version web**, emballée avec [Capacitor](https://capacitorjs.com) : les fichiers sont embarqués dans l'appli (fonctionne sans Internet, sans domaine). Le site GitHub Pages continue de marcher comme avant.

- Identifiant de l’appli (définitif) : `com.geoffreyofficial.abysseacademy`
- Version Android ciblée : API 37 (Android 17), minimum Android 8 (API 26). Google exige un niveau récent pour les nouvelles applis : Capacitor le gère, il suffit de rester à jour (`npm install @capacitor/android@latest` de temps en temps).
- Tout se construit sur GitHub, **tu n'as pas besoin d'installer Android Studio**.

## Ce que fait le code
| Fichier | Rôle |
|---|---|
| `capacitor.config.json` | nom, identifiant, dossier embarqué (`www`) |
| `scripts/prepare-www.js` | copie uniquement l'appli (pas les tests) dans `www/` |
| `android/` | le projet Android (icônes, signature, version) |
| `.github/workflows/android.yml` | construit le fichier `.aab` signé et l'envoie sur Google Play |
| `confidentialite.html` | politique de confidentialité (publiée sur GitHub Pages) |
| `store/` | icône, image de présentation, captures, textes de la fiche |

Particularités dans l'appli Android (`AA.native`) : pas de service worker (inutile), synchro Google Drive par la connexion Google native (plugin `@capgo/capacitor-social-login`, depuis 2.42.0 ; voir « Sauvegarde Google Drive » plus bas) ; la sauvegarde par fichier marche aussi via la feuille de partage d'Android.

## Étape 1 · Créer ta clé d'envoi (une seule fois, sur ton PC)
Google signe l'appli finale lui-même (« Play App Signing »). Toi, tu as besoin d'une **clé d'envoi** pour prouver que les fichiers viennent de toi. Sauvegarde-la dès sa création : guide dans `store/sauvegarde-cle-signature.md`.

1. Installe Java (Windows, dans PowerShell) : `winget install EclipseAdoptium.Temurin.21.JDK` puis ferme et rouvre PowerShell.
2. Crée la clé (remplace rien, réponds aux questions ; **choisis un mot de passe solide et note-le**) :
   ```
   keytool -genkeypair -v -keystore abysse-upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000
   ```
   Pour « prénom et nom », mets ton nom ; le reste peut rester vide. Réponds `oui` à la fin.
3. **Sauvegarde `abysse-upload.jks` et le mot de passe** dans un endroit sûr (gestionnaire de mots de passe, clé USB). Ne les mets jamais dans le dépôt GitHub (le `.gitignore` bloque `*.jks` par sécurité). Si tu perds la clé, Google peut en enregistrer une nouvelle, mais c'est long.
4. Transforme-la en texte pour GitHub (PowerShell) :
   ```
   [Convert]::ToBase64String([IO.File]::ReadAllBytes("abysse-upload.jks")) | Set-Clipboard
   ```
   (Mac/Linux : `base64 -w0 abysse-upload.jks | pbcopy`.) Le texte est dans le presse-papiers.

## Étape 2 · Ajouter les 4 secrets dans GitHub
Dépôt GitHub > **Settings > Secrets and variables > Actions > New repository secret**. Crée :

| Nom | Valeur |
|---|---|
| `ANDROID_KEYSTORE_BASE64` | le texte copié à l'étape 1.4 (coller) |
| `ANDROID_KEYSTORE_PASSWORD` | le mot de passe choisi |
| `ANDROID_KEY_ALIAS` | `upload` |
| `ANDROID_KEY_PASSWORD` | le même mot de passe (keytool utilise le même pour le fichier et la clé) |

## Étape 3 · Construire un premier fichier de test
1. GitHub > onglet **Actions** > **Android** > **Run workflow** (branche `main`).
2. Après ~8 minutes, ouvre l'exécution : en bas, dans **Artifacts**, télécharge `abysse-2.30.0-aab` (un zip contenant `app-release.aab`). C'est le fichier à envoyer à Google.

Sans les secrets, le fichier est quand même construit mais non signé (utile pour vérifier que tout compile).

## Étape 4 · Créer l'appli dans la Play Console
Pendant la vérification de ton compte, tu peux déjà tout préparer : [play.google.com/console](https://play.google.com/console).
1. **Créer une application** : nom `Abysse Academy`, langue par défaut français (France), **Application** (pas jeu), **Gratuite**, coche les déclarations.
2. Tableau de bord > **Configurer votre application** : remplis chaque tâche avec `store/fiche-play.md` (classification du contenu, public cible, sécurité des données (`store/data-safety.md`), annonces, accès à l'appli, politique de confidentialité).
3. **Présence sur le Store > Fiche principale** : titre, descriptions et visuels (fichiers du dossier `store/`).

## Étape 5 · Première version : test interne (à la main)
1. Menu **Tests > Test interne > Créer une release**.
2. Accepte **Play App Signing** (recommandé), envoie `app-release.aab`.
3. Nom de la release : `2.30.0`, notes : « Première version ».
4. Onglet **Testeurs** : crée une liste avec ton adresse Gmail, enregistre, copie le lien d'invitation, ouvre-le sur ton téléphone, installe et teste (l'appli doit marcher en mode avion).

## Étape 6 · Test fermé obligatoire (comptes personnels)
Pour un compte **personnel** créé récemment, Google exige un **test fermé avec au moins 12 testeurs pendant 14 jours consécutifs** avant de demander l'accès à la production (la console l'affiche dans « Tableau de bord » : suis ses exigences à jour). Concrètement :
1. **Tests > Test fermé > Créer une release** : envoie le même .aab, ajoute au moins 12 adresses Gmail de testeurs (amis, club, famille), partage-leur le lien.
2. Demande-leur d'installer et de **garder** l'appli 14 jours (ils peuvent la tester de temps en temps).
3. Après 14 jours : **Tableau de bord > Demander l'accès à la production**, réponds au questionnaire, puis crée la release de production.
Un compte « organisation » n'a pas cette obligation.

## Étape 7 · Envoi automatique depuis GitHub (facultatif, après la première release à la main)
Cela évite de télécharger/envoyer le .aab à la main à chaque version.

1. [Google Cloud Console](https://console.cloud.google.com) : crée un projet (ex. `abysse-play`), puis **API et services > Bibliothèque** : active **Google Play Android Developer API**.
2. **IAM et administration > Comptes de service > Créer un compte de service** (nom `github-play`). Sans rôle. Ouvre-le > onglet **Clés > Ajouter une clé > JSON** : un fichier est téléchargé. Note l'adresse e-mail du compte de service (`github-play@….iam.gserviceaccount.com`).
3. Play Console > **Utilisateurs et autorisations > Inviter de nouveaux utilisateurs** : colle l'e-mail du compte de service, droits sur l'application Abysse Academy : **Publier les applis sur les pistes de test** (et « Publier en production » plus tard). Envoie l'invitation (l'activation peut prendre quelques heures).
4. GitHub > Settings > Secrets > nouveau secret `PLAY_SERVICE_ACCOUNT_JSON` : colle **tout le contenu** du fichier JSON. Puis supprime ce fichier de ton PC (ou range-le en lieu sûr).
5. (Facultatif) **Settings > Secrets and variables > Actions > Variables** : `PLAY_TRACK` = `internal` (test interne, par défaut), `alpha` (test fermé), `beta` (test ouvert) ou `production` ; `PLAY_STATUS` = `draft` (par défaut : l'envoi crée un brouillon que tu publies d'un clic dans la console) ou `completed` (publié directement).

Ensuite, à chaque nouvelle version de l'appli (changement de `AA.VERSION` dans `js/core/ns.js` poussé sur `main`), le workflow construit et envoie le bundle. Tu peux aussi lancer à la main : Actions > Android > Run workflow en choisissant la piste.

Le numéro de version Android (`versionCode`) est le numéro d'exécution du workflow : il augmente tout seul, Google le demande strictement croissant.

## Notes de version et visuels du Play Store (automatisés)
- **Notes de version** : `store/whatsnew/whatsnew-fr-FR` et `whatsnew-en-GB` (500 caractères max chacune, voir `store/notes-de-version.md`). Le workflow Android les envoie avec le bundle (`whatsNewDirectory`). À réécrire quand une version change quelque chose de visible ; garder toujours les deux langues.
- **Visuels de la fiche** : Actions > **Visuels Play** > Run workflow refait les captures (téléphone, tablettes 7 et 10 pouces, FR et EN) et l'image de présentation avec l'appli actuelle ; on télécharge le zip dans « Artifacts » (rien n'est commité). En local : `node scripts/store-screenshots.js` et `node scripts/store-graphic.js`.

## Mises à jour
1. On pousse la nouvelle version sur `main` (le site web se met à jour comme avant).
2. Le workflow Android envoie le bundle (si l'étape 7 est faite), sinon télécharge-le et envoie-le à la main : **Tests/Production > Créer une release**.
3. Google examine la mise à jour (quelques heures à quelques jours pour la première, plus vite ensuite).

## Tester en local (facultatif, pour développeurs)
Node 24, Java 21 et le SDK Android (Android Studio) :
```
npm install
npm run android:sync     # copie l'appli dans android/
npx cap open android     # ouvre Android Studio
```

## Dépannage
- **Le workflow échoue à « Envoyer sur Google Play » avec « Package not found »** : l'appli n'existe pas encore dans la console, ou la première release n'a pas été créée à la main (étape 5). Mets `PLAY_STATUS` à `draft`.
- **« APK specifies a version code that has already been used »** : relance simplement le workflow (le numéro augmente).
- **« You need to use a different package name »** : l'identifiant `com.geoffreyofficial.abysseacademy` est pris dans ton compte ; il ne se change pas après la première release.
- **Sauvegarde/partage de fichiers** : dans l'appli Android, le bouton ouvre la feuille de partage d'Android (Drive, mail…).


## Sauvegarde automatique Android (2.47.1)
Dans l'appli du Play Store, la sauvegarde principale est l'**Auto Backup** d'Android (`allowBackup`, `res/xml/data_extraction_rules.xml` pour Android 12+, `backup_rules.xml` pour Android 6 à 11) : il copie vers le Drive du compte Google le dossier `app_webview/` (localStorage + IndexedDB, donc la progression), caches exclus. Limites : 25 Mo max, environ une fois par jour (téléphone branché, inactif, Wi-Fi), restauration seulement à l'installation, et l'utilisateur doit avoir la sauvegarde Google activée. Non testable sans appareil : pour vérifier, `adb shell bmgr backupnow com.geoffreyofficial.abysseacademy`, puis désinstaller/réinstaller. La synchro Google Drive est la première carte de l'écran (partage avec le site/PC) ; le site et la PWA ne montrent que Drive. L'export en fichier reste le filet de sécurité.

## Sauvegarde Google Drive dans l'appli Android (2.42.0)
L'appli du Play Store et le site (PWA) partagent **le même fichier Drive** `abysse-academy-sauvegarde.json` (droit `drive.file`, même format, fusion « le plus avancé gagne »). Dans l'appli Android, `DriveAuthPlugin` demande l'autorisation à Google Play Services ; si Google refuse l'appli (identifiant Android absent ou mauvais SHA-1, souvent vu comme « fermée ou refusée (code 0) »), elle passe par la page `drive-android.html` dans le navigateur. Cette voie marche, mais redemande un appui sur « Reprendre » toutes les heures : seul l'identifiant ci-dessous donne une synchro vraiment automatique. Il faut une fois, dans **le même projet Google Cloud** que l'identifiant web (`846329946315-…`, voir `js/core/ns.js`) :

1. [console.cloud.google.com](https://console.cloud.google.com) > **API et services > Identifiants > Créer des identifiants > ID client OAuth > Android**, nom libre, **nom du package** `com.geoffreyofficial.abysseacademy`, **empreinte SHA-1** du certificat de signature.
   - Appli installée depuis le Play Store : SHA-1 de la **clé de signature d'appli** Google (Play Console > Test et publication > Intégrité de l'appli > Signature d'appli).
   - APK/AAB signé avec ta clé d'envoi (test interne, installation directe) : SHA-1 de `abysse-upload.jks` (`keytool -list -v -keystore abysse-upload.jks`).
   - Le plus simple : en cas de refus, l'écran Sauvegarde affiche le nom de paquet et le SHA-1 réels de l'appli installée (« Pour le développeur »).
   - Crée **un ID client Android par SHA-1** (les deux si tu veux que les deux marchent).
2. Ne change pas l'ID client web : c'est lui qui est donné au plugin (`webClientId`).
3. **API Google Drive** activée dans le projet ; **écran de consentement OAuth** : droit `…/auth/drive.file` ajouté ; s'il est en mode « Test », ajoute ton compte Google (et ceux des testeurs) aux utilisateurs de test, ou passe-le en production.
4. Dans l'appli : Profil > Sauvegarde > Google Drive > Connecter. En cas d'échec, `adb logcat | grep -i GoogleProvider` affiche le package et le SHA-1 vus par Google.
