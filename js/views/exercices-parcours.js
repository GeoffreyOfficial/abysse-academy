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
    { k: "procs", ic: "buoy", core: true, w: { decouverte: "d-materiel", n1: "n1-secu", n2: "accidents", rifap: null, n3: "n3-accidents", n4: "n4-accidents", e2: "e2-incidents", "ap-init": "ap-respirer", "ap-a1": "ap-secours-a1", "ap-a2": "ap-hypo", "ap-rifaa": "ap-rifaa-syncope", "ap-a3": "ap-barotraumas", "ap-a4": "ap-secu-profonde" }, on: w => procsOf(w).length > 0,
      href: w => "#/procsw/" + w, st: w => { const l = procsOf(w), d = l.filter(p => (S().procs || {})[p.id]).length; return { done: d === l.length, doing: d > 0, vars: { n: d, tot: l.length } }; } },
    { k: "briefAuto", ic: "chat", core: true, w: { n2: "pa20", n3: "n3-autonomie" }, href: () => "#/brief/auto", st: () => { const n = v19("brief"); return { done: n > 0, vars: { n } }; } },
    { k: "briefGp", ic: "users", core: true, w: { n4: "n4-guide", e2: "e2-securite" }, href: () => "#/brief/gp", st: () => { const n = v19("brief"); return { done: n > 0, vars: { n } }; } },
    { k: "succ", ic: "table", core: false, w: { n2: "deco", n3: "n3-tables", n4: "n4-deco" }, href: () => "#/succ", st: () => { const n = v19("succ"); return { done: n > 0, vars: { n } }; } },
    { k: "scen", ic: "cross", core: true, w: { rifap: null, n2: "accidents", n4: "n4-accidents" }, href: () => "#/scen", st: () => { const l = C.scenarios || [], d = l.filter(s => (S().scen || {})[s.id] === 1).length; return { done: l.length > 0 && d === l.length, doing: d > 0, vars: { n: d, tot: l.length } }; } },
    { k: "sim", ic: "dive", core: false, w: { n1: "n1-secu", n2: "deco", n3: "n3-deco" }, href: () => "#/palier", st: w => { const ms = ((C.dive || {}).missions || []).filter(m => lvlWorld[m.lvl] === w), g = (S().games || {}).palier || {}, d = ms.filter(m => g.m && g.m[m.id]).length; return { done: ms.length > 0 && d === ms.length, doing: d > 0, vars: { n: d, tot: ms.length } }; } },
    { k: "pc", ic: "watch", core: false, w: { n2: "n2-ordi", n3: "n3-deco" }, href: () => "#/pc", st: () => { const n = S().pcRuns || 0; return { done: n > 0, vars: { n } }; } }
  ];

  /* 2.58 : exercices spéciaux d'APNÉE, facultatifs, propres à chaque niveau et liés à des cours d'apnée précis (jamais de bouteille,
     détendeur, palier, ordinateur ni gaz). Chacun lance une série de questions tirées des cours indiqués (mods), sauf « apxOutils »
     (tables CO₂/O₂ et lestage). État : fait dès qu'une série a été lancée. */
  const apRun = () => { const x = S(); x.apxo = x.apxo && typeof x.apxo === "object" ? x.apxo : {}; return x.apxo; };
  const AP = {
    apxSigne: { ic: "hand", core: true, w: { "ap-init": "ap-signes" }, mods: ["ap-signes"] },
    apxBinome: { ic: "users", core: true, w: { "ap-a1": "ap-binome" }, mods: ["ap-binome", "ap-secours-a1", "ap-eau-libre"] },
    apxHypo: { ic: "lungs", core: true, w: { "ap-a2": "ap-hypo" }, mods: ["ap-hypo", "ap-froid"] },
    apxRifaa: { ic: "buoy", core: true, w: { "ap-rifaa": "ap-rifaa-syncope" }, mods: ["ap-rifaa-syncope", "ap-rifaa-bilan", "ap-rifaa-noyade", "ap-rifaa-remorquage", "ap-rifaa-accidents", "ap-rifaa-materiel"] },
    apxSeance: { ic: "plan", core: true, w: { "ap-a3": "ap-entrainement" }, mods: ["ap-entrainement", "ap-ligne"] },
    apxOreilles: { ic: "sound", core: false, w: { "ap-a3": "ap-barotraumas" }, mods: ["ap-barotraumas", "ap-frenzel"] },
    apxBriefing: { ic: "chat", core: true, w: { "ap-a4": "ap-secu-profonde" }, mods: ["ap-planif", "ap-secu-profonde", "ap-mental"] },
    apxOutils: { ic: "table", core: false, w: { "ap-a2": "ap-flotte", "ap-a3": "ap-entrainement", "ap-a4": "ap-planif" }, tools: true }
  };
  const apQs = (k, wid) => {
    const mids = AP[k].mods.filter(m => C.byId[m]), qs = (C.questions || []).filter(q => mids.includes(q.m));
    return qs.filter(q => q && q.c && q.c.length > 1 && q.a != null && q.type !== "multi");
  };
  Object.keys(AP).forEach(k => { const d = AP[k];
    CAT.push({ k, ic: d.ic, core: d.core, w: d.w, on: w => d.tools || apQs(k, w).length >= 4, href: w => d.tools ? "#/apnee-outils" : "#/apx/" + k + "/" + w,
      st: w => { const n = apRun()[k + ":" + w] || 0; return { done: n > 0, vars: { n } }; } }); });
  AA.exos = AA.exos || {};
  AA.exos.mark = (k, w) => { const r = apRun(), key = k + ":" + w; r[key] = (r[key] || 0) + 1; AA.store && AA.store.save && AA.store.save(); };

  /* Réparation unique (2.66.1) : des étapes d'apnée verrouillées ont été marquées « Fait » par un simple clic. On retire la marque
     uniquement s'il n'y a aucune trace d'activité sur les cours liés (aucune question vue, ratée ni étoile). Rien d'autre n'est touché. */
  const fixApx = () => {
    const x = S(); if (!x || x.apxFix1) return 0; let n = 0; const r = apRun();
    Object.keys(r).forEach(key => {
      const [k, wid] = key.split(":"), d = AP[k]; if (!d) return;
      const mids = d.mods.filter(m => C.byId[m]);
      const trace = mids.some(m => (AA.game && AA.game.stars ? AA.game.stars(m) >= 1 : false) || (x.read[m] && (x.read[m].e || x.read[m].a)) || (C.questions || []).some(q => q.m === m && ((x.seen || {})[q.id] !== undefined || (x.errors || {})[q.id])));
      if (!trace) { delete r[key]; n++; }
    });
    x.apxFix1 = 1; if (n && AA.store && AA.store.save) AA.store.save(); return n;
  };
  AA.exos = AA.exos || {}; AA.exos.fixApx = fixApx;
  const of = wid => {
    try { fixApx(); } catch (e) { console.error(e); }
    const out = [];
    CAT.forEach(c => {
      if (!(wid in c.w) || (c.on && !c.on(wid))) return;
      if (simple() && !c.core) return;
      const mid = c.w[wid], mod = mid && C.byId[mid], sv = c.st(wid);
      const read = !mod || !AA.tutor || AA.tutor.isRead(mid);
      const st = sv.done ? "done" : !read ? "lock" : sv.doing ? "doing" : "todo";
      const sub = st === "lock" ? t("ex.after", { c: u.esc(mod.title) }) : st === "done" ? t("ex.done." + c.k, sv.vars) : t("ex.sub." + c.k, sv.vars) + (mod ? " · " + t("ex.with", { c: u.esc(mod.title) }) : "");
      out.push({ k: "exo", id: c.k, opt: true, st, need: st === "lock" ? mid : "", icon: c.ic, href: c.href(wid), eyebrow: t("ex.eyebrow"), title: t("ex.t." + c.k), short: t("ex.s." + c.k), sub });
    });
    return out;
  };
  AA.exos = Object.assign(AA.exos || {}, { of });
  /* Une étape verrouillée n'ouvre JAMAIS son écran : elle dit seulement quel cours lire d'abord (aucune écriture dans la sauvegarde). */
  const lockedBy = k => { const c = CAT.find(x => x.k === k); return c ? Object.values(c.w).find(m => m && C.byId[m] && AA.tutor && !AA.tutor.isRead(m)) || null : null; };
  AA.exos.locked = lockedBy;
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a[data-need]"); if (!a || !a.dataset.need) return;
    e.preventDefault(); e.stopPropagation(); if (AA.tutor && AA.tutor.needRead) AA.tutor.needRead(a.dataset.need);
  }, true);

  /* Exercice spécial d'apnée : série tirée des cours du niveau. */
  AA.view("apx", {
    tab: "train", depth: 2,
    render(el, [k, wid]) {
      const d = AP[k], w = C.worldById[wid], qs = d && w ? apQs(k, wid) : [];
      if (!d || !w || qs.length < 4) { AA.router.go("parcours"); return; }
      const need = d.w[wid]; if (need && C.byId[need] && AA.tutor && !AA.tutor.isRead(need)) { AA.router.go("parcours", undefined, true); setTimeout(() => AA.tutor.needRead(need), 60); return; }
      AA.exos.mark(k, wid);
      Q.start("drill", u.shuffle(qs.slice()).slice(0, 10), { title: t("ex.t." + k) + " · " + w.short, back: "parcours" });
    }
  });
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
