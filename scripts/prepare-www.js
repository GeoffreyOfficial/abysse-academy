#!/usr/bin/env node
/* Prépare le dossier www/ embarqué dans l'appli Android (Capacitor).
   On y copie uniquement l'appli (pas les tests, ni dist/, ni le service worker :
   les fichiers sont déjà dans l'appli, donc disponibles hors ligne).
   Usage : node scripts/prepare-www.js   (lancé aussi par `npm run android:sync`) */
const fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, "..");
/* index.html est généré (plus commité) : on le reconstruit toujours avant de copier. */
const b = require("child_process").spawnSync("python3", ["build.py"], { cwd: root, stdio: "inherit" });
if (b.status !== 0) { console.error("python3 build.py a échoué"); process.exit(1); }
const out = path.join(root, "www");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const item of ["index.html", "manifest.webmanifest", "assets", "css", "js", "content", "locales"]) {
  fs.cpSync(path.join(root, item), path.join(out, item), { recursive: true });
}
/* La règle de sécurité du site (CSP) bloquerait le script que Capacitor injecte dans la page : retirée ici. */
const idx = path.join(out, "index.html");
fs.writeFileSync(idx, fs.readFileSync(idx, "utf8").replace(/<meta http-equiv="Content-Security-Policy"[^>]*>\n/, ""));
console.log("www/ prêt :", fs.readdirSync(out).join(", "));
