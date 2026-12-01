#!/usr/bin/env node
/* Prépare le dossier www/ embarqué dans l'appli Android (Capacitor).
   On y copie uniquement l'appli (pas les tests, ni dist/, ni le service worker :
   les fichiers sont déjà dans l'appli, donc disponibles hors ligne).
   Usage : node scripts/prepare-www.js   (lancé aussi par `npm run android:sync`) */
const fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, "..");
const out = path.join(root, "www");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const item of ["index.html", "manifest.webmanifest", "assets", "css", "js", "content", "locales"]) {
  fs.cpSync(path.join(root, item), path.join(out, item), { recursive: true });
}
console.log("www/ prêt :", fs.readdirSync(out).join(", "));
