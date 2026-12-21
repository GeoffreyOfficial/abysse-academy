# Fiche « Sécurité des données » (Play Console) : réponses à copier

Mise à jour le 04/12/2026, alignée sur `confidentialite.html` (même date) et sur le code de la version 2.56.
Console : **Contenu de l'appli > Sécurité des données**. Politique : https://geoffreyofficial.github.io/abysse-academy/confidentialite.html

## Ce que l'appli fait vraiment (vérifié dans le code)
| Fonction | Où ça va | Pour Google |
|---|---|---|
| Progression, réglages, notes | Stockage local de l'appli, jamais envoyé | Non collecté |
| Sauvegarde automatique Android | Compte Google de l'utilisateur, géré par Android | Non collecté par toi (fonction système) |
| Drive facultatif (connexion Google dans l'appli) | Un fichier dans le Drive **de l'utilisateur**, que tu ne vois pas | Non collecté par toi (transfert vers son propre compte, à sa demande) |
| Export / transfert de fichier | Feuille de partage choisie par l'utilisateur | Non collecté |
| **Signalement d'erreur** (bouton, facultatif) | Serveur Cloudflare Worker → fiche publique GitHub | **Collecté** (voir ci-dessous) |
| Publicité, analytics, ID de publicité, position, contacts, photos, micro | Aucun (permission AD_ID retirée) | Non |

Attention : tant que `AA.REPORT.endpoint` (js/views/help.js) est vide, les signalements passent par la feuille de partage et ne sont pas collectés. Dès que tu y mets l'adresse du Worker, la déclaration ci-dessous est obligatoire. Déclare-la dès la 1re publication pour ne pas avoir à republier la fiche.

Note (21/12/2026) : le signalement passe par Cloudflare Turnstile et une limite par adresse IP, traitées de façon passagère par le prestataire (Cloudflare) pour la sécurité, sans être conservées dans la fiche publique. Si la console demande « Identifiants de l'appareil ou autres » ou « Adresse IP », ne les coche pas pour un traitement éphémère purement anti-abus ; en cas de doute, relis l'aide Google « traitement éphémère ».

## Réponses, écran par écran

**1. Collecte ou partage de données**
- « Votre appli collecte-t-elle ou partage-t-elle des types de données utilisateur requis ? » → **Oui**.
- « Toutes les données utilisateur collectées sont-elles chiffrées en transit ? » → **Oui** (HTTPS).
- « Proposez-vous aux utilisateurs un moyen de demander la suppression de leurs données ? » → **Oui**. URL ou e-mail : `hibou.du.95@gmail.com` (la politique l'indique).
- Création de compte : **aucune** (« Mon appli ne permet pas de créer de compte »).

**2. Types de données** : cocher une seule case.
- **Activité dans l'appli > Autre contenu généré par l'utilisateur** (la remarque libre du signalement).
- Tout le reste : décoché (pas de nom, e-mail, position, identifiants d'appareil, historique d'achats, diagnostics, plantages).

**3. Détail pour « Autre contenu généré par l'utilisateur »**
- Collectée, partagée ? → **Collectée**, **pas partagée**. (Cloudflare et GitHub sont tes prestataires de traitement, pas des tiers : Google ne les compte pas comme « partage ».)
- Traitée de façon éphémère ? → **Non** (elle reste dans la fiche GitHub).
- Collecte obligatoire ou facultative ? → **Facultative** (l'utilisateur choisit d'envoyer).
- Finalité de la collecte → **Fonctionnalités de l'appli** seulement.
- Finalité du partage → sans objet.

**4. Résultat attendu sur la fiche publique** : « Données collectées : Activité dans l'appli (autre contenu généré par l'utilisateur) · Aucune donnée partagée avec des tiers · Données chiffrées en transit · Suppression possible sur demande ».

## Autres déclarations (inchangées)
Annonces : Non · ID de publicité : Non · Public cible 13+ (pas « Familles ») · Appli gouvernementale, santé, finance, actualités : Non. Voir `fiche-play.md`.

## Variante prudente (si Google refuse ou demande plus)
Si la console te redemande pourquoi Drive ou la sauvegarde Android n'apparaissent pas : ces transferts vont vers le compte Google de l'utilisateur, à sa demande, sans passer par toi. Google les exclut de « collecte » (guide « Données non concernées » : traitement sur l'appareil, transfert initié par l'utilisateur, prestataire agissant pour son compte). Si tu veux être plus strict, ajoute **Fichiers et documents > Fichiers et documents**, *collectée : non partagée*, facultative, finalité *Fonctionnalités de l'appli*, mais ce n'est pas obligatoire.

## À vérifier à chaque nouvelle version
Si tu ajoutes un envoi vers un serveur, une bibliothèque d'analyse ou une pub, mets à jour **ce fichier, `confidentialite.html` et la console** ensemble : une fiche fausse peut faire suspendre l'appli.
