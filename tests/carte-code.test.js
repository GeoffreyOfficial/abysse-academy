#!/usr/bin/env node
/* La carte du code (docs/CARTE-CODE.md) doit être à jour et complète : généré par scripts/carte-code.js (lancé par build.py).
   Échoue si un fichier a été ajouté/supprimé/renommé/modifié dans son en-tête sans régénérer la carte, ou s'il n'a pas d'en-tête.
   Correctif : python3 build.py (ou node scripts/carte-code.js), puis commiter docs/CARTE-CODE.md. */
"use strict";
const { spawnSync } = require("child_process"), fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
let fails = 0; const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { fails++; console.error("  ✗ " + m); } };
const r = spawnSync("node", ["scripts/carte-code.js", "--check"], { cwd: ROOT, encoding: "utf8" });
ok(r.status === 0, "docs/CARTE-CODE.md à jour" + (r.status ? " → " + (r.stderr || r.stdout).trim() : ""));
const md = fs.readFileSync(path.join(ROOT, "docs/CARTE-CODE.md"), "utf8");
const sans = md.split("\n").filter(l => l.startsWith("| ") && l.includes("(sans en-tête : à ajouter)")).map(l => (l.match(/`([^`]+)`/) || [])[1]);
ok(!sans.length, "chaque fichier a un en-tête qui dit son rôle" + (sans.length ? " → à compléter : " + sans.join(", ") : ""));
/* Tout fichier de l'appli listé dans le manifeste apparaît dans la carte. */
const manifest = require(path.join(ROOT, "js/manifest.js"));
const manquants = [...manifest.js, ...manifest.css].filter(f => !/^(assets|content|locales)\//.test(f) && !md.includes("`" + f.replace(/^(js\/(core|ui|views)|css)\//, "") + "`"));
ok(!manquants.length, "tous les fichiers js/ et css/ du manifeste sont dans la carte" + (manquants.length ? " → " + manquants.join(", ") : ""));
console.log(fails ? `\n${fails} échec(s).` : "\nTout est vert.");
process.exit(fails ? 1 : 0);
