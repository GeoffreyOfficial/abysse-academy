# Sauvegarder ta clé d'envoi Play (guide simple)

**Règle d'or : ne colle jamais le mot de passe, le fichier ou le texte de la clé dans un chat, un e-mail, un ticket GitHub ou un document partagé.** Tout se fait sur ton ordinateur.

## Ce que tu protèges
- `abysse-upload.jks` : ta clé d'envoi (le fichier créé avec `keytool`, voir ANDROID.md).
- Son mot de passe, et l'alias (`upload`).
Google garde lui-même la vraie clé de signature (Play App Signing). Si tu perds la clé d'envoi, ce n'est pas la fin : tu peux demander un remplacement dans la Play Console (Intégrité de l'appli > Signature d'appli > Demander la réinitialisation de la clé d'envoi), mais ça prend quelques jours. La sauvegarde t'évite cette attente.

## Étapes (≈ 10 minutes)
1. **Trouve le fichier** `abysse-upload.jks` sur ton ordinateur.
2. **Copie-le à 3 endroits différents** :
   - une clé USB ou un disque externe, rangé chez toi ;
   - un gestionnaire de mots de passe qui accepte les fichiers (Bitwarden, 1Password, Proton Pass : « pièce jointe » d'une note sécurisée) ;
   - un dossier chiffré dans ton cloud personnel (Drive : mets d'abord le fichier dans un .zip protégé par mot de passe, ou un conteneur Cryptomator/VeraCrypt).
3. **Mets le mot de passe dans ton gestionnaire de mots de passe**, dans la même note que le fichier : alias `upload`, mot de passe du keystore, et celui de la clé s'il est différent. Pas dans le même dossier que le fichier non chiffré.
4. **Note l'empreinte pour vérifier plus tard** : `keytool -list -v -keystore abysse-upload.jks` puis copie la ligne `SHA-256` dans la note. (C'est une empreinte publique : sans danger.)
5. **Teste une restauration** : copie la sauvegarde dans un dossier vide, relance la commande de l'étape 4. Si la même empreinte s'affiche, c'est bon.
6. **Vérifie les secrets GitHub** : Réglages du dépôt > Secrets and variables > Actions doit contenir `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`. GitHub ne les réaffiche pas : ils ne remplacent pas ta sauvegarde.

## À ne pas faire
- Ne commite jamais le .jks dans le dépôt (il est dans `.gitignore`).
- Ne l'envoie pas à Claude ni à personne par message.
- Ne garde pas une seule copie, ni seulement sur le même ordinateur.

## Rappel annuel
Une fois par an (par ex. à la date de ta publication), refais l'étape 5. Note la date dans ton agenda.
