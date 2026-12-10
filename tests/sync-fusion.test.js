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

/* 2.70.x : les « Plus tard » de l'accueil sont réunis (jamais perdus) à la fusion de deux copies. */
const lt1 = mk({ xp: 1, savedAt: 4000, later: { drive: "2026-12-10" } }), lt2 = mk({ xp: 2, savedAt: 5000, later: { place: "2026-12-09" } });
const lm = st.merge(lt1, lt2);
assert.ok(lm.later.drive && lm.later.place, "« Plus tard » réunis à la fusion");

/* 2.69 : le bandeau « Synchro en pause » n'apparaît que sur un écran calme, après 10 min, jamais en plein quiz. */
const store = {}; global.localStorage = { getItem: k => store[k] || null, setItem: (k, v) => { store[k] = v; }, removeItem() {} };
global.location = { protocol: "https:", hash: "" }; global.addEventListener = () => {};
AA.native = false; AA.BUNDLED = false; AA.S = { savedAt: 5e6 }; AA.CONFIG = { googleClientId: "x" };
localStorage.setItem("abysse-sync", JSON.stringify({ linked: true, token: "", exp: 0, last: 1e6 }));
vm.runInThisContext(fs.readFileSync(__dirname + "/../js/core/sync.js", "utf8"));
const S0 = AA.sync, now = 1e6 + 11 * 60e3;
assert.ok(S0.stale(), "jeton expiré + changements en attente");
assert.ok(S0.bannerWanted(now, "#/home", false), "bandeau sur l'accueil");
assert.ok(!S0.bannerWanted(now, "#/quiz/x", false), "jamais pendant un quiz");
assert.ok(!S0.bannerWanted(now, "#/boss/a", false) && !S0.bannerWanted(now, "#/lesson/m1", false), "ni combat ni leçon");
assert.ok(!S0.bannerWanted(now, "#/home", true), "ni pendant une animation / fenêtre ouverte");
assert.ok(!S0.bannerWanted(1e6 + 5 * 60e3, "#/home", false), "pas avant 10 min");
console.log("sync-fusion OK");

/* 2.69.1 : textes de la pastille de synchro présents FR + EN */
const L=require("fs");for(const lg of["fr","en"]){const f=L.readFileSync(`${__dirname}/../locales/${lg}-sauvegarde.js`,"utf8");for(const k of["sy.syncing","sy.synced","sy.failed"])assert.ok(f.includes(`"${k}"`),k+" "+lg);}
