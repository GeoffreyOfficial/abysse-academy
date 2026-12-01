#!/usr/bin/env node
/* Abysse Academy · mesures de qualité des quiz (sans navigateur)
   node tests/quiz-metrics.js [--json]
   Doublons, quasi-doublons par niveau, longueur des bonnes réponses,
   positions, types de questions, questions croisées. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, ".."), FILES = require(path.join(ROOT, "js/manifest.js"));
const sb = { window: {}, console, Intl, Math, Date, JSON, navigator: {}, matchMedia: () => ({ matches: false }) };
sb.window = sb; vm.createContext(sb);
const load = f => vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), sb, { filename: f });
["js/core/ns.js", "js/core/i18n.js", "js/core/content.js"].forEach(load);
vm.runInContext("AA.game = { mkCalc: null }; AA.S = { profile: {} };", sb);
const gameSrc = fs.readFileSync(path.join(ROOT, "js/core/game.js"), "utf8");
const mk = gameSrc.slice(gameSrc.indexOf("G.mkCalc ="), gameSrc.indexOf("\n  };", gameSrc.indexOf("G.mkCalc =")) + 5);
vm.runInContext(`(function(){ const AA = window.AA, u = AA.u, G = AA.game; ${mk} })();`, sb);
FILES.js.filter(f => f.startsWith("content/") || f.startsWith("locales/")).forEach(load);
vm.runInContext("AA.content.build()", sb);
const C = sb.AA.content, BASE = C.questions, MIX = C.mix || [], Q = BASE.concat(MIX);
const nrm = s => String(s || "").replace(/<[^>]+>/g, " ").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const key = s => nrm(s).replace(/[^a-z0-9]+/g, " ").trim().replace(/\d+/g, "#");
const STOP = new Set("dans pour avec plus moins elle elles ils sont cette cela quand quel quelle quels quelles comment pourquoi entre leur leurs tout tous toute toutes votre vous nous etre avoir fait faire peut doit mais donc alors ainsi aussi tres bien encore apres avant sous chez sans selon dont plongee plongeur plongeurs quoi quelle".split(" "));
const W = s => nrm(s).split(/[^a-z0-9]+/).filter(w => w.length >= 5 && !STOP.has(w)).map(w => w.slice(0, 7));
const len = s => String(s).length;
/* Type d'une question, d'après sa forme */
const type = q => {
  if (q.type === "order") return "ordre";
  if (q.type === "multi") return Array.isArray(q.mods) ? "croisée · plusieurs réponses" : "plusieurs réponses";
  if (Array.isArray(q.mods)) return "croisée";
  const t = nrm(q.q);
  if (q.c.length === 2) return "2 choix";
  if (/\b(fausse|faux|incorrect|erreur|n.est pas|ne .* pas)\b/.test(t) && /\?|…|:/.test(t)) return "trouver l'erreur";
  if (/\d/.test(q.q) && q.c.every(c => /\d/.test(c))) return "calcul";
  if (/pourquoi|explique|parce/.test(t)) return "pourquoi";
  if (/\b(tu|ton|ta|tes)\b|palanquee|pendant|a la sortie|en surface,|au fond/.test(t)) return "situation";
  if (/(dans l.ordre|d.abord|en premier|ordre)/.test(t)) return "ordre (QCM)";
  return "connaissance";
};
const byW = {};
Q.forEach(q => { (byW[q.world] = byW[q.world] || []).push(q); });
const res = { total: Q.length, worlds: {} };
let exact = {}; Q.forEach(q => { const k = key(q.q); (exact[k] = exact[k] || []).push(q.id); });
res.exactDupGroups = Object.values(exact).filter(l => l.length > 1).length;
res.exactDupQs = Object.values(exact).filter(l => l.length > 1).reduce((a, l) => a + l.length - 1, 0);
/* quasi-doublons : même niveau, énoncé+bonne réponse proches (Jaccard ≥ .5) */
let near = [];
Object.values(byW).forEach(L => { const S = L.map(q => new Set(W(q.q + " " + q.c[q.a])));
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const A = S[i], B = S[j]; if (A.size < 3 || B.size < 3) continue;
    let n = 0; A.forEach(w => B.has(w) && n++); const u = A.size + B.size - n; if (n / u >= .5) near.push([L[i].id, L[j].id, (n / u).toFixed(2)]); } });
res.nearDup = near.length;
let longest = 0, crush = 0, shortest = 0, pos = [0, 0, 0, 0], types = {}, nch = {}, lens = [];
Q.filter(q => q.type === "multi").forEach(q => { const t = type(q); types[t] = (types[t] || 0) + 1; });
Q.filter(q => q.type !== "multi").forEach(q => { const a = len(q.c[q.a]), o = q.c.filter((_, i) => i !== q.a).map(len), mx = Math.max(...o), mn = Math.min(...o);
  if (a > mx) longest++; if (a > mx * 1.3 && a - mx > 8) crush++; if (a < mn) shortest++;
  pos[q.a]++; const t = type(q); types[t] = (types[t] || 0) + 1; nch[q.c.length] = (nch[q.c.length] || 0) + 1;
  lens.push(a / (o.reduce((x, y) => x + y, 0) / o.length)); });
const NQ = Q.filter(q => q.type !== "multi").length;
res.longestPct = +(100 * longest / NQ).toFixed(1); res.crushing = crush; res.shortestPct = +(100 * shortest / NQ).toFixed(1);
res.lenRatio = +(lens.reduce((a, b) => a + b, 0) / lens.length).toFixed(2);
res.positions = pos; res.types = types; res.choices = nch;
res.cross = Q.filter(q => Array.isArray(q.mods)).length; res.multi = Q.filter(q => q.type === "multi").length;
/* Indice « réponse prudente » : seule la bonne réponse parle de DP, surveiller, calmement, alerte, O₂… */
const PRU = /\b(calme|calmement|controle|surveill|previen|prevenir|alerte|dp\b|directeur|securite|progressiv|lentement|doucement|en douceur|stoppe|arrete|remonte ensemble|o2|oxygene|signal|toute la palanquee|ensemble)/;
const pru = q => { const g = q.type === "multi" ? q.ok.map(i => q.opts[i]) : [q.c[q.a]], w = q.type === "multi" ? q.opts.filter((_, i) => !q.ok.includes(i)) : q.c.filter((_, i) => i !== q.a); return g.some(x => PRU.test(nrm(x))) && !w.some(x => PRU.test(nrm(x))); };
res.prudentTell = BASE.filter(pru).length;
Object.entries(byW).forEach(([w, L]) => { const t = {}; L.forEach(q => { const k = type(q); t[k] = (t[k] || 0) + 1; });
  const g = {}; L.forEach(q => { const k = key(q.q); g[k] = (g[k] || 0) + 1; });
  res.worlds[w] = { n: L.length, modules: new Set(L.map(q => q.m)).size, dupStatements: Object.values(g).filter(v => v > 1).length, near: near.filter(p => C.qById[p[0]].world === w).length, cross: L.filter(q => q.x).length, types: t }; });
/* aventures, boss, jeux */
let nodes = 0, first = 0, sLong = 0, nst = 0, sPru = 0; const gpos = {};
C.stories.forEach(s => { nst++; Object.values(s.nodes).forEach(n => { if (!n.choices || n.choices.length < 2) return; nodes++; const gi = n.choices.findIndex(c => c.ok); gpos[gi] = (gpos[gi] || 0) + 1; if (gi === 0) first++;
  const L = n.choices.map(c => len(c.t)), o = Math.max(...L.filter((_, i) => i !== gi)); if (L[gi] > o * 1.15) sLong++;
  if (n.choices.some(c => c.ok && PRU.test(nrm(c.t))) && !n.choices.some(c => !c.ok && PRU.test(nrm(c.t)))) sPru++; }); });
res.stories = { n: nst, scenes: nodes, goodFirstPct: +(100 * first / nodes).toFixed(1), goodLongPct: +(100 * sLong / nodes).toFixed(1), goodPos: gpos, prudentTell: sPru };
res.near_examples = near.slice(0, 400);
if (process.argv.includes("--json")) console.log(JSON.stringify(res, null, 1));
else { const r = Object.assign({}, res); delete r.near_examples; console.log(JSON.stringify(r, null, 1)); }
