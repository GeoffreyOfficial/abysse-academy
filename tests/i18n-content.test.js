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
const before = new Set(C.modules.filter(m => m.tr).map(m => m.id));
AA.i18n.lang = LANG; C.translating = true;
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
    if (q.q === o.q && !/^[\d\W]+$/.test(q.q)) bad(m.id, `Q${i} : énoncé non traduit`);
    if (nums(q.q + " ¦ " + q.c.join(" ¦ ")) !== nums(o.q + " ¦ " + o.c.join(" ¦ "))) bad(m.id, `Q${i} : nombres différents dans l'énoncé ou les choix`);
  });
}
const left = C.modules.filter(m => !m.tr).length;
console.log(`${n} cours traduits (${LANG}), ${left} restent en français, ${fails} écart(s)`);
process.exit(fails ? 1 : 0);
