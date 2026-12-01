/* Extrait tous les blocs AA.i18n.add("fr", {...}) des fichiers content/fr et js/ (les textes d'interface que le
   français garde à côté des contenus). Utilisé par tests/i18n.test.js : chacun doit avoir son équivalent anglais. */
const fs = require("fs"), path = require("path");
const R = path.resolve(__dirname, "..");
const files = [];
const walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => { const p = path.join(d, e.name); e.isDirectory() ? walk(p) : p.endsWith(".js") && files.push(p); });
walk(R + "/content/fr"); walk(R + "/js");
const res = {};
/* Blocs AA.i18n.add("fr"|"en", {...}) d'un texte source. */
function fromSource(src, lang) {
  const out = []; let m; const re = new RegExp('i18n\\.add\\(\\s*"' + (lang || "(?:fr|en)") + '"\\s*,\\s*\\{', "g");
  while ((m = re.exec(src))) {
    let i = m.index + m[0].length - 1, depth = 0, q = null, j = i;
    for (; j < src.length; j++) {
      const c = src[j];
      if (q) { if (c === "\\") j++; else if (c === q) q = null; continue; }
      if (c === '"' || c === "'" || c === "`") { q = c; continue; }
      if (c === "/" && src[j + 1] === "/") { while (src[j] !== "\n") j++; continue; }
      if (c === "/" && src[j + 1] === "*") { j = src.indexOf("*/", j) + 1; continue; }
      if (c === "{") depth++; else if (c === "}") { depth--; if (!depth) break; }
    }
    try { out.push({ dict: new Function("AA", "return (" + src.slice(i, j + 1) + ")")({ content: {}, t: k => k }) }); } catch (e) { /* bloc non littéral : ignoré */ }
  }
  return out;
}
for (const f of files) {
  const src = fs.readFileSync(f, "utf8"); let m; const re = /i18n\.add\(\s*"fr"\s*,\s*\{/g; const blocks = [];
  while ((m = re.exec(src))) {
    let i = m.index + m[0].length - 1, depth = 0, q = null, j = i;
    for (; j < src.length; j++) {
      const c = src[j];
      if (q) { if (c === "\\") j++; else if (c === q) q = null; else if (q === "`" && c === "$" && src[j + 1] === "{") { /* template expr: ignore nesting */ } continue; }
      if (c === '"' || c === "'" || c === "`") { q = c; continue; }
      if (c === "/" && src[j + 1] === "/") { while (src[j] !== "\n") j++; continue; }
      if (c === "/" && src[j + 1] === "*") { j = src.indexOf("*/", j) + 1; continue; }
      if (c === "{") depth++; else if (c === "}") { depth--; if (!depth) break; }
    }
    blocks.push([m.index, j + 1, src.slice(i, j + 1)]);
  }
  for (const [a, b, code] of blocks) {
    let d; try { d = new Function("AA", "return (" + code + ")")({ content: {}, t: k => k }); } catch (e) { console.error("ERR", f, e.message.slice(0, 80)); continue; }
    (res[path.relative(R, f)] = res[path.relative(R, f)] || []).push({ start: a, end: b, dict: d });
  }
}
res.fromSource = fromSource;
module.exports = res;
if (require.main === module) { delete res.fromSource; let n = 0, bytes = 0; for (const f in res) { const k = res[f].reduce((s, b) => s + Object.keys(b.dict).length, 0); n += k; bytes += res[f].reduce((s, b) => s + JSON.stringify(b.dict, (k, v) => typeof v === "function" ? v.toString() : v).length, 0); console.log(f, k); } console.log("total", n, bytes); }
