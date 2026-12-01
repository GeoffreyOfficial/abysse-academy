// Échoue si index.html, sw.js ou dist/ ne correspondent pas à `python3 build.py`.
const { execSync } = require("child_process");
const fs = require("fs");
const crypto = require("crypto");
const files = ["index.html", "sw.js", "dist/abysse-academy.html", "dist/artifact.html"].filter(f => fs.existsSync(f));
const h = f => crypto.createHash("sha1").update(fs.readFileSync(f)).digest("hex");
const avant = Object.fromEntries(files.map(f => [f, h(f)]));
execSync("python3 build.py", { stdio: "pipe" });
const perimes = files.filter(f => h(f) !== avant[f]);
if (perimes.length) {
  console.error("Build périmé : " + perimes.join(", ") + "\nLance `python3 build.py` et commite le résultat.");
  process.exit(1);
}
console.log("Build à jour (" + files.length + " fichiers)");
