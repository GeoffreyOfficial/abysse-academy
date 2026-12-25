/* =====================================================================
   Abysse Academy · aventures : outils communs (règles de chemin, phases, hasard reproductible)
   Chargé avant aventures-mer-en-coupe.js et aventures.js ; exposé dans AA.storyKit.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, G = AA.game, C = AA.content, fx = AA.fx, ui = AA.ui, esc = u.esc;
  const open = s => !s.unlock || AA.S.unlockAll || G.met(s.unlock);
  const reduced = () => (AA.a11y && AA.a11y.reduced ? AA.a11y.reduced() : false);
  /* 2.15 : un bon choix « br » ouvre un autre embranchement valable ; le chemin principal suit le bon choix sans « br ». */
  const goodOf = n => (n.choices || []).find(c => c.ok && !c.br) || (n.choices || []).find(c => c.ok);
  const okGo = n => n.calc ? n.calc.go : n.rescue ? n.rescue.go : (goodOf(n) || {}).go;
  const siteOf = s => s.site || "mer";
  const X3 = () => AA.x3 || null;
  /* Chemin principal : on suit les bons choix jusqu'à une fin. */
  const mainPath = s => {
    if (s._path) return s._path;
    let id = s.start; const P = [], seen = new Set();
    while (s.nodes[id] && !s.nodes[id].end && !seen.has(id)) { seen.add(id); P.push(id); id = okGo(s.nodes[id]); }
    return (s._path = P);
  };
  const mainLen = s => mainPath(s).length || 1;
  const starsOf = (score, made) => { const r = made ? score / made : 0; return r >= 1 ? 3 : r >= .7 ? 2 : 1; };
  const pctOf = c => c.made ? Math.round(c.score / c.made * 100) : 0;
  const SEC = { miss: 15, conseq: 10, calc: 10, to: 15 };
  const CLOCK = { choice: 30, calc: 75 };
  const LIVES = 3;

  /* ---------- Phases de la plongée ---------- */
  const PH = ["prep", "eau", "desc", "fond", "rem", "surf"];
  const maxDepth = s => s._max != null ? s._max : (s._max = Math.max(0, ...Object.values(s.nodes).filter(n => !n.end).map(n => n.depth || 0)));
  const phases = s => {
    if (s._ph) return s._ph;
    const P = mainPath(s), D = P.map(id => s.nodes[id].depth || 0), max = Math.max(0, ...D), map = {};
    const first = D.findIndex(d => d > 0), mi = D.indexOf(max);
    P.forEach((id, i) => {
      const n = s.nodes[id], d = D[i];
      map[id] = n.ph || (n.inc ? "inc" : !max ? "prep" : i < first ? "prep" : i === first ? "eau" : d === 0 ? "surf" : d >= max * .6 ? "fond" : i < mi ? "desc" : "rem");
    });
    const used = new Set(Object.values(map));
    return (s._ph = { map, list: max ? PH.filter(p => used.has(p)) : [] });
  };
  const phaseOf = (s, id) => { const n = s.nodes[id] || {}; return n.ph || (n.alt || n.inc || n.cause ? "inc" : phases(s).map[id] || ((n.depth || 0) > 0 ? "fond" : "surf")); };

  /* ---------- Hasard reproductible (ordre des réponses) ---------- */
  const hash = str => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rnd = seed => () => { seed = (seed + 0x6D2B79F5) >>> 0; let x = seed; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  const order = (n, key) => { const r = rnd(hash(key)), a = n.choices.map((_, i) => i); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  AA.storyKit = { open, reduced, goodOf, okGo, siteOf, X3, mainPath, mainLen, starsOf, pctOf, SEC, CLOCK, LIVES, PH, maxDepth, phases, phaseOf, hash, rnd, order };
})();
