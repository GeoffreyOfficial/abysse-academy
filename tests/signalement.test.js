/* Signalement : le script retrouve une question à partir de son identifiant (sans navigateur). */
const { execFileSync } = require("child_process"), fs = require("fs"), os = require("os"), path = require("path");
const q = JSON.parse(fs.readFileSync(path.join(__dirname, "question-ids.json"), "utf8"));
const id = (Array.isArray(q) ? q : q.ids || Object.keys(q))[0];
const f = path.join(os.tmpdir(), "sig-test.json"); fs.writeFileSync(f, JSON.stringify({ reports: [{ type: "question", qid: String(id), ref: String(id), kind: "wrong", note: "test", given: "x", file: "f.js" }] }));
const out = execFileSync("node", [path.join(__dirname, "../scripts/signalement.js"), f]).toString();
if (!/Question /.test(out) || !/Explication/.test(out)) { console.error("✗ question non retrouvée\n" + out); process.exit(1); }
console.log("✓ signalement : question retrouvée par identifiant (" + id + ")");
