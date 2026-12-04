/* =====================================================================
   Abysse Academy 2.50 · exercices spéciaux dans le parcours
   Briefing, plongées successives, que faire en cas de problème, scénarios
   d'accident, simulateur de plongée, mode ordinateur : ces exercices ne
   vivent plus seulement dans Jeux. Ils sont des étapes FACULTATIVES du
   parcours de chaque niveau concerné, juste avant l'examen blanc, en Liste
   comme en Carte (AA.etapes.of les ajoute). Jamais bloquantes : elles ne
   comptent ni pour le « niveau bouclé » ni pour l'aventure et le boss.
   Mode Simple : seules les étapes « essentielles » (core) sont montrées.
   Accès depuis Jeux inchangé (mêmes écrans).
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, C = AA.content, Q = AA.quiz;
  if (!C || !Q) return;
  const S = () => AA.S, simple = () => !!(S().profile && S().profile.uiMode === "simple");
  const procsOf = wid => (C.procs || []).filter(p => p.world === wid);
  const lvlWorld = { N1: "n1", N2: "n2", N3: "n3" };
  const v19 = k => (AA.v19 ? AA.v19.state()[k] : 0) || 0;

  /* Catalogue : k, w = niveaux concernés → cours lié, core = montré aussi en Simple, ic = icône. */
  const CAT = [
    { k: "procs", ic: "buoy", core: true, w: { decouverte: "d-materiel", n1: "n1-secu", n2: "accidents", rifap: null, n3: "n3-accidents", n4: "n4-accidents", e2: "e2-incidents" }, on: w => procsOf(w).length > 0,
      href: w => "#/procsw/" + w, st: w => { const l = procsOf(w), d = l.filter(p => (S().procs || {})[p.id]).length; return { done: d === l.length, doing: d > 0, vars: { n: d, tot: l.length } }; } },
    { k: "briefAuto", ic: "chat", core: true, w: { n2: "pa20", n3: "n3-autonomie" }, href: () => "#/brief/auto", st: () => { const n = v19("brief"); return { done: n > 0, vars: { n } }; } },
    { k: "briefGp", ic: "users", core: true, w: { n4: "n4-guide", e2: "e2-securite" }, href: () => "#/brief/gp", st: () => { const n = v19("brief"); return { done: n > 0, vars: { n } }; } },
    { k: "succ", ic: "table", core: false, w: { n2: "deco", n3: "n3-tables", n4: "n4-deco" }, href: () => "#/succ", st: () => { const n = v19("succ"); return { done: n > 0, vars: { n } }; } },
    { k: "scen", ic: "cross", core: true, w: { rifap: null, n2: "accidents", n4: "n4-accidents" }, href: () => "#/scen", st: () => { const l = C.scenarios || [], d = l.filter(s => (S().scen || {})[s.id] === 1).length; return { done: l.length > 0 && d === l.length, doing: d > 0, vars: { n: d, tot: l.length } }; } },
    { k: "sim", ic: "dive", core: false, w: { n1: "n1-secu", n2: "deco", n3: "n3-deco" }, href: () => "#/palier", st: w => { const ms = ((C.dive || {}).missions || []).filter(m => lvlWorld[m.lvl] === w), g = (S().games || {}).palier || {}, d = ms.filter(m => g.m && g.m[m.id]).length; return { done: ms.length > 0 && d === ms.length, doing: d > 0, vars: { n: d, tot: ms.length } }; } },
    { k: "pc", ic: "watch", core: false, w: { n2: "n2-ordi", n3: "n3-deco" }, href: () => "#/pc", st: () => { const n = S().pcRuns || 0; return { done: n > 0, vars: { n } }; } }
  ];

  const of = wid => {
    const out = [];
    CAT.forEach(c => {
      if (!(wid in c.w) || (c.on && !c.on(wid))) return;
      if (simple() && !c.core) return;
      const mid = c.w[wid], mod = mid && C.byId[mid], sv = c.st(wid);
      const read = !mod || !AA.tutor || AA.tutor.isRead(mid);
      const st = sv.done ? "done" : !read ? "lock" : sv.doing ? "doing" : "todo";
      const sub = st === "lock" ? t("ex.after", { c: u.esc(mod.title) }) : st === "done" ? t("ex.done." + c.k, sv.vars) : t("ex.sub." + c.k, sv.vars) + (mod ? " · " + t("ex.with", { c: u.esc(mod.title) }) : "");
      out.push({ k: "exo", id: c.k, opt: true, st, icon: c.ic, href: c.href(wid), eyebrow: t("ex.eyebrow"), title: t("ex.t." + c.k), short: t("ex.s." + c.k), sub });
    });
    return out;
  };
  AA.exos = { of };

  /* « Que faire en cas de problème » d'un niveau : lance directement la série de ce niveau. */
  AA.view("procsw", {
    tab: "train", depth: 2,
    render(el, [wid]) {
      const l = procsOf(wid), w = C.worldById[wid];
      if (!w || !l.length) { AA.router.go("procs"); return; }
      Q.procs(l, t("pr.title") + " · " + w.short);
    }
  });
})();
