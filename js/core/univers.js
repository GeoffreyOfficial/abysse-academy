/* =====================================================================
   Abysse Academy · disciplines (2.55 : plongée bouteille et apnée)
   Une appli, deux disciplines qui ne se mélangent jamais :
   - S.univers = { actifs: ["bouteille", "apnee"], courant: "apnee" }
   - chaque monde porte univers:"apnee" (sinon « bouteille ») ; modules,
     questions, cartes, glossaire, aventures… en héritent par leur monde ;
   - C.worlds, C.modules, C.questions… ne contiennent que la discipline
     en cours (tableaux remplis EN PLACE par U.apply) : tout l'existant
     lit donc, sans le savoir, la bonne discipline. C.full garde tout ;
   - niveau, objectif, expérience, date d'examen : un jeu de valeurs par
     discipline (profile.lvs), les champs profile.level… sont ceux de la
     discipline en cours. Le reste (certs, path, boss, qsrs…) est déjà
     par monde, module ou question : aucune collision possible.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, C = AA.content;
  const U = (AA.univers = {});
  U.IDS = ["bouteille", "apnee"];
  U.ICON = { bouteille: "tank", apnee: "wave" };
  const SLOT = ["level", "goal", "dives", "examDate", "placeAsk"];
  const SLOT_DEF = { bouteille: {}, apnee: { level: "", goal: "ap-a1", dives: 0, examDate: "", placeAsk: false } };
  const S = () => AA.S;

  /* ---------- état ---------- */
  U.state = () => {
    const s = S(); let x = s.univers;
    if (!x || typeof x !== "object" || !Array.isArray(x.actifs)) x = s.univers = { actifs: ["bouteille"], courant: "bouteille" };
    x.actifs = U.IDS.filter(i => x.actifs.includes(i)); if (!x.actifs.length) x.actifs = ["bouteille"];
    if (!x.actifs.includes(x.courant)) x.courant = x.actifs[0];
    return x;
  };
  U.current = () => U.state().courant;
  U.actifs = () => U.state().actifs.slice();
  U.has = id => U.state().actifs.includes(id);
  U.multi = () => U.state().actifs.length > 1;
  U.name = id => AA.t("un." + id);
  U.ofWorld = id => ((C.worldById || {})[id] || {}).univers || "bouteille";
  U.ofModule = id => { const m = C.byId[id]; return m ? U.ofWorld(m.world) : "bouteille"; };

  /* ---------- valeurs par discipline ---------- */
  U.saveSlot = () => {
    const p = S().profile, cur = U.current(); p.lvs = p.lvs && typeof p.lvs === "object" ? p.lvs : {};
    const o = {}; SLOT.forEach(k => (o[k] = p[k])); p.lvs[cur] = o;
  };
  const loadSlot = id => {
    const p = S().profile, o = (p.lvs || {})[id] || SLOT_DEF[id] || {};
    SLOT.forEach(k => { if (o[k] !== undefined) p[k] = o[k]; else if (SLOT_DEF[id] && SLOT_DEF[id][k] !== undefined) p[k] = SLOT_DEF[id][k]; });
  };
  /* La sauvegarde peut être remplacée en entier (Drive, import, restauration) : on le voit à l'objet. */
  AA.store.onSave(() => {
    try { if (U._s && U._s !== AA.S && C.full) U.resync(); U._s = AA.S; U.saveSlot(); } catch (e) { /* ignoré */ }
  });

  /* ---------- filtrage du contenu (en place) ---------- */
  const LISTS = ["worlds", "modules", "cards", "glossary", "stories", "pitfalls", "scenarios", "computer", "procs", "badges", "chapters", "dailyQuests", "situs"];
  const uOf = {
    worlds: w => w.univers || "bouteille",
    modules: m => U.ofWorld(m.world),
    cards: c => (c.univers || U.ofModule(c.m)),
    glossary: g => g.univers || (g.m ? U.ofModule(g.m) : "bouteille"),
    stories: s => s.univers || U.ofWorld(s.world),
    pitfalls: p => p.univers || U.ofModule(Array.isArray(p.m) ? p.m[0] : p.m),
    scenarios: s => s.univers || (s.m ? U.ofModule(s.m) : s.world ? U.ofWorld(s.world) : "bouteille"),
    computer: c => c.univers || "bouteille",
    procs: p => p.univers || (p.world ? U.ofWorld(p.world) : p.m ? U.ofModule(p.m) : "bouteille"),
    badges: b => b.univers || "bouteille",
    chapters: c => c.univers || "bouteille",
    dailyQuests: q => q.univers || "bouteille",
    situs: s => s.univers || U.ofModule(s.m)
  };
  /* Photographie complète, une fois le contenu construit (après C.build). */
  U.snapshot = () => {
    const f = (C.full = C.full || {});
    LISTS.forEach(k => { if (Array.isArray(C[k])) f[k] = (f[k] && f[k].built === C[k]) ? f[k] : Object.assign(C[k].slice(), { built: C[k] }); });
    f.questions = C.questions.slice(); f.qBuilt = C.questions;
    return f;
  };
  U.of = (kind, item) => (uOf[kind] ? uOf[kind](item) : "bouteille");
  U.apply = () => {
    const cur = U.current();
    if (!C.full) { U.snapshot(); }
    /* C.build a pu recréer C.questions : on repart alors de la liste complète construite. */
    const fq = C.full.questions;
    LISTS.forEach(k => { const full = C.full[k]; if (!full) return; const live = C[k]; const keep = full.filter(x => uOf[k](x) === cur); live.splice(0, live.length, ...keep); });
    const qs = fq.filter(q => U.ofModule(q.m) === cur || (q.world && U.ofWorld(q.world) === cur));
    if (C.questions === C.full.qBuilt || !Array.isArray(C.questions)) C.questions = qs; else C.questions.splice(0, C.questions.length, ...qs);
    C.full.qBuilt = C.questions;
    if (AA.path && AA.path.use) AA.path.use(cur);
    document.documentElement.dataset.aaUnivers = cur;
  };
  /* Début : à appeler une fois après C.build et C.retrans. */
  U.start = () => { U.snapshot(); loadSlotIfNeeded(); U.apply(); };
  const loadSlotIfNeeded = () => { const p = S().profile; p.lvs = p.lvs || {}; if (U.current() !== "bouteille" && p.lvs[U.current()] && p.level !== p.lvs[U.current()].level) loadSlot(U.current()); };
  /* La sauvegarde a été remplacée (IndexedDB plus récent, Drive, import, restauration) : on se remet d'aplomb. */
  U.resync = () => { loadSlotIfNeeded(); U.apply(); };

  /* ---------- changer de discipline ---------- */
  U.add = id => { if (!U.IDS.includes(id)) return; const st = U.state(); if (!st.actifs.includes(id)) { st.actifs = U.IDS.filter(i => st.actifs.includes(i) || i === id); AA.store.save(); } };
  U.use = id => {
    if (!U.IDS.includes(id)) return false;
    U.add(id); const st = U.state(); if (st.courant === id) { U.apply(); return true; }
    U.saveSlot(); st.courant = id; loadSlot(id); U.apply(); AA.store.save(true);
    return true;
  };
  U.remove = id => {
    const st = U.state(); if (st.actifs.length < 2 || !st.actifs.includes(id)) return false;
    if (st.courant === id) U.use(st.actifs.find(i => i !== id));
    st.actifs = st.actifs.filter(i => i !== id); AA.store.save(); return true;
  };
  /* Bascule animée (petit plongeon) puis retour à l'accueil de la discipline. */
  U.switchTo = (id, to) => {
    if (id === U.current()) { AA.router.go(to || "home", {}, true); return; }
    const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const run = () => { U.use(id); AA.ui.applyTheme(); AA.router.go(to || "home", {}, true); AA.ui.hud && AA.ui.hud(); };
    if (reduce) return run();
    const w = document.createElement("div"); w.className = "uni-wipe"; w.dataset.u = id; w.setAttribute("aria-hidden", "true");
    w.innerHTML = '<i></i><i></i><i></i><i></i><i></i>'; document.body.appendChild(w);
    setTimeout(run, 280); setTimeout(() => w.classList.add("out"), 330); setTimeout(() => w.remove(), 800);
  };
  /* Déclare le niveau d'une discipline (la en cours ou une autre) sans la changer : mondes couverts en révision, objectif conseillé. */
  U.setLevel = (id, levelId, opts) => {
    opts = opts || {};
    const set = AA.path.SETS[id]; if (!set) return;
    const lv = set.levels.find(l => l.id === levelId) || set.levels[0], s = S(); s.certs = s.certs || {}; s.path = s.path || {};
    const cov = lv.worlds.concat(opts.rifaa && id === "apnee" ? ["ap-rifaa"] : []);
    cov.forEach(w => { if (!s.certs[w]) s.certs[w] = u.today(); if (!s.path[w] || s.path[w] === "learn") s.path[w] = opts.skipKnown ? "skip" : "review"; });
    const goal = set.main.find(w => !s.certs[w] && s.path[w] !== "skip") || set.main[set.main.length - 1];
    if (id === U.current()) { s.profile.level = lv.id; s.profile.goal = goal; }
    else { s.profile.lvs = s.profile.lvs || {}; const sl = s.profile.lvs[id] = Object.assign({}, SLOT_DEF[id], s.profile.lvs[id] || {}); sl.level = lv.id; sl.goal = goal; }
    AA.store.save();
  };
  /* Niveau d'une discipline, sans la changer : libellé court. */
  U.levelLabel = id => {
    const p = S().profile, cur = U.current() === id, v = cur ? p.level : ((p.lvs || {})[id] || {}).level;
    const set = AA.path.SETS[id].levels, lv = set.find(l => l.id === v) || set[0];
    return AA.t("lv." + lv.id);
  };
})();
