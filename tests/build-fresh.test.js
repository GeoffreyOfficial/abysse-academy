// Le build doit réussir et produire index.html, sw.js et dist/ (ces fichiers sont générés, plus commités).
const { execSync } = require("child_process");
const fs = require("fs");
execSync("python3 build.py", { stdio: "pipe" });
const files = ["index.html", "sw.js", "dist/abysse-academy.html", "dist/artifact.html"];
const manquants = files.filter(f => !fs.existsSync(f) || fs.statSync(f).size < 1000);
if (manquants.length) { console.error("Build incomplet : " + manquants.join(", ")); process.exit(1); }
const suivis = execSync("git ls-files " + files.join(" ")).toString().trim();
if (suivis) { console.error("Fichiers générés commités (à retirer avec git rm --cached) : " + suivis.replace(/\n/g, ", ")); process.exit(1); }
console.log("Build réussi (" + files.length + " fichiers générés, non suivis par Git)");
