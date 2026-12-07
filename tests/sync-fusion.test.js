/* Fusion téléphone -> PC : la progression la plus avancée n'est jamais perdue (2.68). */
const fs = require("fs"), vm = require("vm"), assert = require("assert");
const mf = fs.readFileSync(__dirname + "/../js/manifest.js", "utf8");
global.window = global; global.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
global.document = { addEventListener() {}, hidden: false, createElement: () => ({}), head: { appendChild() {} } };
global.navigator = { onLine: true };
global.AA = { u: { today: () => "2026-12-07", clone: o => JSON.parse(JSON.stringify(o)) } };
vm.runInThisContext(fs.readFileSync(__dirname + "/../js/core/store.js", "utf8"));
const st = AA.store, mk = (o) => st.parse(Object.assign({ app: "abysse-academy", schema: 1, profile: {} }, o));
const phone = mk({ xp: 6000, savedAt: 2000, read: { a: 1, b: 1, c: 1 }, stats: { q1: { n: 5, ok: 4 } } });
const pc = mk({ xp: 788, savedAt: 3000, read: { d: 1 }, stats: { q2: { n: 1, ok: 1 } } });
const m = st.merge(pc, phone);
assert.strictEqual(m.xp, 6000, "XP du téléphone récupérée");
["a", "b", "c", "d"].forEach(k => assert.ok(m.read[k], "cours lu " + k));
assert.ok(m.stats.q1 && m.stats.q2, "réponses réunies");
const m2 = st.merge(phone, pc); assert.strictEqual(m2.xp, 6000);
console.log("sync-fusion OK");
