/* Contenu traduit : la structure doit rester celle du français (mêmes balises, mêmes nombres, mêmes réponses, mêmes mises en situation).
   node tests/i18n-content.test.js [langue]      (défaut : en)  */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, ".."), LANG = process.argv[2] || "en";
const man = fs.readFileSync(path.join(ROOT, "js/manifest.js"), "utf8"); const sb = {}; vm.createContext(sb); vm.runInContext(man + ";this.F=AA_FILES;", sb);
global.window = global; global.document = undefined; global.localStorage = { getItem() { return null; }, setItem() {} }; global.navigator = { language: "fr" };
const run = f => (0, eval)(fs.readFileSync(path.join(ROOT, f), "utf8"));
for (const f of ["js/core/ns.js", "js/core/i18n.js", "js/core/content.js"]) run(f);
for (const f of sb.F.js.filter(f => /^content\/fr\//.test(f))) { try { run(f); } catch (e) { } }
const C = AA.content;
const norm = h => String(h || "").replace(/\{\{situ:([\w-]+)\}\}/g, "").replace(/<h3>[^<]*<\/h3><figure data-diagram="situ-[^"]+"><\/figure>/g, "");
const tags = h => (norm(h).match(/<\/?[a-z0-9]+[^>]*>/gi) || []).map(t => t.replace(/>.*/, ">").replace(/\s+/g, " ")).sort().join("");
const nums = h => (norm(h).replace(/<[^>]*>/g, " ").replace(/(\d)[\s  ,.](?=\d{3}\b)/g, "$1").replace(/(\d),(\d)/g, "$1.$2").match(/\d+(?:\.\d+)?/g) || []).sort().join(" ");
const situs = h => ((String(h || "").match(/situ-[\w-]+|\{\{situ:[\w-]+\}\}/g) || []).map(s => s.replace(/\{\{situ:|\}\}/g, "situ-"))).sort().join();
const fr = {}; for (const m of C.modules) fr[m.id] = JSON.parse(JSON.stringify({ essentiel: m.essentiel, approfondir: m.approfondir, memo: m.memo, moniteur: m.moniteur, quiz: m.quiz }));
const KINDS = { cards: C.cards, glossary: C.glossary, scenarios: C.scenarios, pitfalls: C.pitfalls, badges: C.badges, chapters: C.chapters, dailyQuests: C.dailyQuests, stories: C.stories, creatures: C.creatures, faune: C.faune || [], situs: C.situs, mix: C.mix || [], chasse: (C.games29 || {}).scenes || [], incidents: (C.games29 || {}).incidents || [], procs: C.procs || [], sigles: () => (C.sigles || []).map((s, i) => ({ id: "s" + i, s })), validate: () => (C.validate || []).map((s, i) => ({ id: "v" + i, s })), methods: C.methods || [], events: C.events || [], weekly: C.weekly || [], decor: C.decor || [], cursus: C.cursus || [], computer: () => (C.computer || []).map((x, i) => Object.assign({ id: "c" + i }, x)), brief: () => [Object.assign({ id: "brief" }, C.brief || {})], companions: C.companions || [], notions: () => Object.keys(C.notions || {}).reduce((a, m) => a.concat(C.notions[m].map(n => ({ id: m + ":" + n[0], t: n[1], hl: n[3] }))), []), bossFight: () => Object.keys(C.bossFight || {}).map(id => Object.assign({ id }, C.bossFight[id])), awRoles: () => Object.keys(C.awRoles || {}).map(id => Object.assign({ id }, C.awRoles[id])), awSites: () => Object.keys(C.awSites || {}).map(id => Object.assign({ id }, C.awSites[id])), awEvents: C.awEvents || [], help: () => Object.keys(C.help || {}).map(id => Object.assign({ id }, C.help[id])) };
const KL = k => (typeof KINDS[k] === "function" ? KINDS[k]() : KINDS[k]);
const strs = (o, out = []) => { if (typeof o === "string") out.push(o); else if (Array.isArray(o)) o.forEach(x => strs(x, out)); else if (o && typeof o === "object") for (const k in o) strs(o[k], out); return out; };
const shape = o => JSON.stringify(o, (k, v) => (typeof v === "string" ? 0 : Array.isArray(v) && v.every(e => typeof e === "string") ? undefined : v));
const frK = {}; for (const k in KINDS) frK[k] = KL(k).map(x => ({ id: x.id, shape: shape(x), s: strs(x).join(" ¦ ") }));
const before = new Set(C.modules.filter(m => m.tr).map(m => m.id));
AA.i18n.lang = LANG; C.translating = true;
/* Questions ajoutées en fin de quiz après la traduction : elles restent en français jusqu'à leur traduction (pas un écart). */
const nQ = {}; const trans0 = C.trans; C.trans = (id, x) => { if (x && x.quiz) nQ[id] = Math.max(nQ[id] || 0, x.quiz.length); return trans0(id, x); };
const add0 = C.transAdd; C.transAdd = (id, x) => { const m = C.byId[id]; if (x && x.quiz && m) nQ[id] = Math.max(nQ[id] || 0, (m.nTr || 0) + x.quiz.length); return add0(id, x); };
for (const f of (sb.F.lang[LANG] || [])) run(f);
let fails = 0, n = 0; const bad = (id, w) => { fails++; console.error(`  ✗ ${id} : ${w}`); };
for (const m of C.modules) if (m.tr && !before.has(m.id)) {
  n++; const f = fr[m.id];
  for (const k of ["essentiel", "approfondir"]) {
    if (tags(f[k]) !== tags(m[k])) bad(m.id, `${k} : balises différentes du français`);
    if (situs(f[k]) !== situs(m[k])) bad(m.id, `${k} : mises en situation / schémas différents`);
    if (nums(f[k]) !== nums(m[k])) bad(m.id, `${k} : nombres différents (${nums(f[k]).split(" ").filter(x => !nums(m[k]).split(" ").includes(x)).join(",")} / ${nums(m[k]).split(" ").filter(x => !nums(f[k]).split(" ").includes(x)).join(",")})`);
  }
  if (f.memo.length !== m.memo.length) bad(m.id, "mémo : nombre de fiches différent");
  if (f.moniteur.length !== m.moniteur.length) bad(m.id, "questions au moniteur : nombre différent");
  if (f.quiz.length !== m.quiz.length) bad(m.id, "quiz : nombre de questions différent");
  m.quiz.forEach((q, i) => { const o = f.quiz[i]; if (!o) return;
    if (q.a !== o.a) bad(m.id, `Q${i} : bonne réponse modifiée`);
    if (q.c.length !== o.c.length) bad(m.id, `Q${i} : nombre de choix différent`);
    if (q.q === o.q && i < (nQ[m.id] || 0) && !/^[\d\W]+$/.test(q.q)) bad(m.id, `Q${i} : énoncé non traduit`);
    if (nums(q.q + " ¦ " + q.c.join(" ¦ ")) !== nums(o.q + " ¦ " + o.c.join(" ¦ "))) bad(m.id, `Q${i} : nombres différents dans l'énoncé ou les choix`);
  });
}
for (const k in KINDS) { let t = 0; const L = KL(k); L.forEach(x => { const o = frK[k].find(y => y.id === x.id); if (!o) return; const s = strs(x).join(" ¦ "); if (s === o.s) return; t++;
  if (shape(x) !== o.shape) bad(k + ":" + o.id, "structure modifiée (nombre d'éléments, drapeaux, nombres)");
  if (nums(s) !== nums(o.s)) bad(k + ":" + o.id, `nombres différents (${nums(o.s).split(" ").filter(y => !nums(s).split(" ").includes(y)).join(",")} / ${nums(s).split(" ").filter(y => !nums(o.s).split(" ").includes(y)).join(",")})`); });
  console.log(`  ${k} : ${t}/${L.length} traduits`); }
const left = C.modules.filter(m => !m.tr).length;
console.log(`${n} cours traduits (${LANG}), ${left} restent en français, ${fails} écart(s)`);
process.exit(fails ? 1 : 0);
