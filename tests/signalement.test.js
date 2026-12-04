/* Signalement : (1) le script retrouve questions, aventures, scénarios et écrans par identifiant ;
   (2) chaque écran de jeu (AA.REPORT_SCREENS) et chaque vue qui pose une question a le bouton « Signaler » ;
   (3) test navigateur : le bouton existe et ouvre la feuille dans chaque écran de jeu atteignable. */
const { execFileSync } = require("child_process"), fs = require("fs"), os = require("os"), path = require("path");
const ROOT = path.resolve(__dirname, ".."); let fails = 0;
const ok = (c, m) => { if (!c) { fails++; console.error("  ✗ " + m); } else console.log("  ✓ " + m); };
/* (1) script */
const ids = Object.keys(JSON.parse(fs.readFileSync(path.join(__dirname, "question-ids.json"), "utf8")));
const f = path.join(os.tmpdir(), "sig-test.json");
fs.writeFileSync(f, JSON.stringify({ reports: [
  { type: "question", qid: ids[0], ref: ids[0], kind: "wrong", note: "n", given: "x", file: "f.js" },
  { type: "step", ref: "story:anse:s2", kind: "unclear", label: "Aventure" },
  { type: "step", ref: "scen:" + "x", kind: "hard", label: "Scénario", qtext: "Avant de vous équiper, qu’est-ce que vous préparez ensemble ?", text: "Avant de vous équiper, qu’est-ce que vous préparez ensemble ?" }
] }));
const out = execFileSync("node", [path.join(ROOT, "scripts/signalement.js"), f]).toString();
ok(/Question /.test(out) && /Explication/.test(out), "script : question retrouvée par identifiant");
ok(/Aventure anse/.test(out), "script : aventure retrouvée (story:<id>:<scène>)");
ok(/Trouvé dans/.test(out), "script : écran retrouvé par son texte");
/* (2) statique : toute vue qui rend une question est dans la liste */
const src = fs.readFileSync(path.join(ROOT, "js/views/signaler-partout.js"), "utf8");
const list = JSON.parse("[" + src.match(/const SCREENS = \[([^\]]*)\]/)[1] + "]");
const views = {}; fs.readdirSync(path.join(ROOT, "js/views")).forEach(fn => { const s = fs.readFileSync(path.join(ROOT, "js/views", fn), "utf8"); s.replace(/AA\.view\("([a-z0-9_-]+)",\s*\{([\s\S]{0,40000}?)(?=\n  AA\.view\(|\n\}\)\(\);|$)/g, (m, n, body) => { views[n] = (views[n] || "") + body; }); });
/* écrans qui affichent des choix/corrections : doivent figurer dans SCREENS (ou être exemptés ici, avec la raison) */
const EXEMPT = { home: "question du jour : bouton intégré (#qodrep)", lesson: "cours : bouton intégré", cours: "cours", train: "menu", lab: "menu", jeux: "menu", map: "menu", tour: "visite", welcome: "accueil", parcours: "choix de niveau", niveaux: "choix de niveau", mistakes: "liste", quests: "liste", search: "recherche", settings: "réglages", profile: "profil", progres: "progrès", club: "social", moniteur: "moniteur", valider: "liste", import: "import", backup: "sauvegarde", about: "à propos", sources: "sources", notes: "notes", carnet: "carnet", glossary: "glossaire", faune: "faune", fiches: "fiches", tables: "tables", collection: "collection", aquarium: "aquarium", cursus: "cursus", reports: "signalements" };
Object.keys(views).forEach(n => { if (!list.includes(n) && !EXEMPT[n]) { const b = views[n]; if (/feedback|class="choice|"opt |data-ci|qtext/.test(b)) ok(false, "vue « " + n + " » pose une question mais n'a pas le bouton Signaler (l'ajouter à SCREENS ou à EXEMPT)"); } });
ok(true, "toutes les vues à questions sont couvertes ou exemptées");
if (process.argv.includes("--nav")) require("./signalement-nav.test.js");
process.exitCode = fails ? 1 : 0;
