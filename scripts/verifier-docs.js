#!/usr/bin/env node
/* Contrôle « la doc suit le code » : tout commit qui touche js/, css/, content/, locales/, worker/ ou un workflow doit aussi
   toucher docs/EQUIPE.md (ligne du Journal des ajouts) ou docs/CARTE-CODE.md, sinon son message doit contenir une ligne
   « Docs: aucune (raison) » (correctif trivial : faute, couleur, chiffre…).
   Usage : node scripts/verifier-docs.js [base] [head]     (défaut : origin/main..HEAD ; la CI passe avant..après du push)
   Lancé par .github/workflows/docs.yml à chaque push sur main, et à la main avant de pousser : npm run docs:check */
"use strict";
const { execFileSync } = require("child_process");
const git = (...a) => execFileSync("git", a, { encoding: "utf8" }).trim();
let base = process.argv[2] || "origin/main", head = process.argv[3] || "HEAD";
if (/^0+$/.test(base)) base = head + "~1";
let shas; try { shas = git("rev-list", "--no-merges", base + ".." + head).split("\n").filter(Boolean); } catch (e) { console.log("Plage introuvable (" + base + ".." + head + ") : rien à vérifier."); process.exit(0); }
const CODE = /^(js|css|content|locales|worker)\/|^\.github\/workflows\/|^scripts\/|^build\.py$|^sw\.template\.js$/;
const DOCS = /^docs\/(EQUIPE|CARTE-CODE)\.md$/;
const bad = [];
for (const sha of shas) {
  const files = git("show", "--name-only", "--format=", sha).split("\n").filter(Boolean);
  if (!files.some(f => CODE.test(f)) || files.some(f => DOCS.test(f))) continue;
  const msg = git("show", "-s", "--format=%B", sha);
  if (/^Docs:\s*aucune\b/mi.test(msg)) continue;
  bad.push(sha.slice(0, 7) + " " + msg.split("\n")[0].slice(0, 90));
}
if (bad.length) {
  console.error("Ces commits modifient le code sans mettre à jour la documentation :\n  " + bad.join("\n  ") +
    "\nAjoute une ligne au Journal des ajouts de docs/EQUIPE.md (ou lance python3 build.py pour la carte), ou écris « Docs: aucune (raison) » dans le message du commit si c'est un correctif trivial.");
  process.exit(1);
}
console.log("Documentation suivie : " + shas.length + " commit(s) vérifié(s).");
