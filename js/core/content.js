/* =====================================================================
   Abysse Academy · registre des contenus
   Les fichiers de content/<langue>/ déclarent des mondes, des modules
   (cours + quiz), des flashcards, des écrans d'ordinateur, des scénarios,
   des générateurs de calculs, des trophées et des quêtes.
   Ils n'appellent que les fonctions ci-dessous : le moteur ne connaît
   aucun contenu en dur.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA;
  const C = (AA.content = {
    worlds: [], modules: [], cards: [], computer: [], scenarios: [], badges: [], chapters: [], dailyQuests: [],
    generators: {}, diagrams: {}, icons: {}, roadmap: [], validate: [],
    byId: {}, worldById: {}, qById: {}, questions: [], scenById: {}
  });

  /* Un monde = une zone de la carte (N2, RIFAP, E1…).
     unlock : null (ouvert), {world, stars, count} (count modules étoilés dans world)
              ou {world, all:true} (tous les modules de world étoilés). */
  C.world = def => {
    if (C.worldById[def.id]) return Object.assign(C.worldById[def.id], def);
    const w = Object.assign({ order: C.worlds.length, unlock: null, color: "--world-n2", soon: false }, def);
    C.worlds.push(w); C.worlds.sort((a, b) => a.order - b.order); C.worldById[w.id] = w;
    return w;
  };

  /* Un module = un cours en couches + son quiz.
     Champs : id, world, depth, title, sub, icon, essentiel (HTML), approfondir (HTML),
     memo [[titre, texte]], moniteur [questions], quiz [{q,c,a,e,id?,lvl?}],
     gen [clés de générateurs liés], after (id du module précédent, sinon ordre d'ajout). */
  C.module = def => {
    const m = Object.assign({ memo: [], moniteur: [], quiz: [], gen: [], approfondir: "" }, def);
    if (C.translating) m.tr = true; /* texte du cours fourni par un fichier de langue (content/<langue>/) */
    if (C.byId[m.id]) Object.assign(C.byId[m.id], m); else { C.modules.push(m); C.byId[m.id] = m; }
    return m;
  };
  /* Traduction des titres sans toucher au reste : worlds {id: {short,title,sub,surface,boss:{…}}}, modules {id: [title, sub]}. */
  C.rename = ({ worlds = {}, modules = {} }) => {
    for (const id in worlds) { const w = C.worldById[id], t = worlds[id]; if (!w) continue; const { boss, ...r } = t; Object.assign(w, r); if (boss && w.boss) Object.assign(w.boss, boss); }
    for (const id in modules) { const m = C.byId[id]; if (m) { m.title = modules[id][0]; if (modules[id][1] != null) m.sub = modules[id][1]; } }
  };
  /* Traduction du texte d'un cours par-dessus le français, sans toucher à la structure (ids, bonnes réponses, ordre) :
     trans(id, { title, sub, essentiel, approfondir, memo, moniteur, quiz: [ {q, c, e}, … ] }) ; quiz est aligné sur les questions françaises
     (une case vide = question non traduite). essentiel doit contenir le texte COMPLET du cours (base + extensions). */
  const situBlock = id => `<h3>${AA.L("En plongée", "Underwater")} · ${(C.situById[id] || {}).title}</h3><figure data-diagram="situ-${id}"></figure>`;
  C.trans = (id, x) => {
    const m = C.byId[id]; if (!m) return;
    for (const k of ["title", "sub", "essentiel", "approfondir", "memo", "moniteur"]) if (x[k] != null) m[k] = x[k];
    if (x.essentiel != null) m.tr = true;
    if (m.frAdd) for (const k of ["essentiel", "approfondir"]) if (x[k] != null && m.frAdd[k]) m[k] += m.frAdd[k];
    if (m.frAdd) for (const k of ["memo", "moniteur"]) if (x[k] != null && m.frAdd[k].length) m[k] = m[k].concat(m.frAdd[k]);
    /* {{situ:ID}} : emplacement de la mise en situation animée (intertitre et schéma), comme dans le cours français */
    for (const k of ["essentiel", "approfondir"]) if (m[k] && m[k].includes("{{situ:")) m[k] = m[k].replace(/\{\{situ:([\w-]+)\}\}/g, (_, sid) => situBlock(sid));
    const applyQ = () => (x.quiz || []).forEach((t, i) => { if (t && m.quiz[i]) Object.assign(m.quiz[i], Array.isArray(t) ? { q: t[0], c: t[1], e: t[2] } : t); });
    applyQ(); if (C.translating) (C.retransQ = C.retransQ || []).push(applyQ);
    m.nTr = Math.max(m.nTr || 0, (x.quiz || []).length);
  };
  /* Traduction des ajouts C.enrich (texte, mémo, questions au moniteur) et des questions ajoutées en fin de quiz (C.addQuestions) :
     transAdd(id, { essentiel, approfondir, memo, moniteur, quiz: [[q, choix, explication], …] }).
     Le quiz s'aligne sur les questions qui suivent celles déjà traduites par trans() (m.nTr), puis nTr avance. */
  C.transAdd = (id, x) => {
    const m = C.byId[id]; if (!m) return;
    const a = m.frAdd;
    if (a) {
      /* le texte français ajouté se trouve dans le cours après le texte traduit (un schéma « En plongée » peut suivre) : on le remplace sur place */
      for (const k of ["essentiel", "approfondir"]) if (x[k] != null && a[k]) {
        const at = (m[k] || "").lastIndexOf(a[k]);
        if (at >= 0) { m[k] = m[k].slice(0, at) + x[k].replace(/\{\{situ:([\w-]+)\}\}/g, (_, sid) => situBlock(sid)) + m[k].slice(at + a[k].length); a[k] = x[k]; }
      }
      for (const k of ["memo", "moniteur"]) if (x[k] != null && a[k].length) { m[k] = m[k].slice(0, m[k].length - a[k].length).concat(x[k]); a[k] = x[k]; }
    }
    if (x.quiz) {
      const n0 = m.nTr || 0;
      const applyQ = () => x.quiz.forEach((t, i) => { if (t && m.quiz[n0 + i]) Object.assign(m.quiz[n0 + i], Array.isArray(t) ? { q: t[0], c: t[1], e: t[2] } : t); });
      applyQ(); if (C.translating) (C.retransQ = C.retransQ || []).push(applyQ);
      m.nTr = n0 + x.quiz.length;
    }
  };
  /* Les audits du français (C.build) réécrivent choix et explications après la traduction : on réapplique donc la langue une fois la base construite. */
  C.retrans = () => { (C.retransQ || []).forEach(f => f()); (C.retransO || []).forEach(f => f()); };
  /* Traduction d'une mise en situation : fusionne les champs et met à jour l'intertitre dans le cours. */
  C.transSitu = (id, x) => {
    const d = C.situById[id]; if (!d) return;
    C.merge(d, x);
    const m = C.byId[d.m], re = new RegExp(`<h3>[^<]*</h3><figure data-diagram="situ-${id}">`);
    if (m) for (const k of ["essentiel", "approfondir"]) if (m[k]) m[k] = m[k].replace(re, situBlock(id).replace("</figure>", "") );
  };
  /* Traduction par id des autres contenus : over("cards", { c0: {f, b}, … }). Les champs fournis remplacent ceux du français ;
     tableaux et objets sont fusionnés position par position (null = garder le français : les drapeaux « bon / faux » restent donc ceux du français). */
  const merge = (a, b) => {
    if (b == null) return a;
    if (Array.isArray(a) && Array.isArray(b) && b.every(e => typeof e === "string")) return b; /* liste de textes (synonymes…) : remplacée */
    if (Array.isArray(a) && Array.isArray(b)) return a.map((x, i) => (i < b.length ? merge(x, b[i]) : x)).concat(b.slice(a.length));
    if (a && b && typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) { for (const k in b) a[k] = merge(a[k], b[k]); return a; }
    return b;
  };
  C.merge = merge;
  C.over = (kind, map) => {
    const find = {
      cards: id => C.cards.find(x => x.id === id), glossary: id => C.glossById[id], scenarios: id => C.scenById[id],
      pitfalls: id => C.pitfalls.find(x => x.id === id), computer: id => C.computer.find(x => x.id === id),
      badges: id => C.badges.find(x => x.id === id), chapters: id => C.chapters.find(x => x.id === id),
      dailyQuests: id => C.dailyQuests.find(x => x.id === id), stories: id => C.storyById[id], creatures: id => C.creatures.find(x => x.id === id),
      faune: id => (C.faune || []).find(x => x.id === id), help: id => (C.help || {})[id], situs: id => C.situById[id]
    }[kind] || (id => { const s = kind.split(".").reduce((o, k) => (o ? o[k] : o), C); return Array.isArray(s) ? (s.find(x => x && x.id === id) || s[+id]) : s && s[id]; });
    for (const id in map) { const t = find(id); if (t) merge(t, map[id]); }
    if (C.translating && /^(mix|procs|computer)$/.test(kind)) (C.retransO = C.retransO || []).push(() => { for (const id in map) { const t = find(id); if (t) merge(t, map[id]); } });
    if (kind === "glossary") C.glossary.sort((a, b) => a.t.localeCompare(b.t, AA.i18n.locale));
  };
  /* Ajoute des questions à un module existant (pratique pour un pack d'extension). */
  C.addQuestions = (id, qs) => { const m = C.byId[id]; if (m) m.quiz.push(...qs); };
  /* 1.5 : approfondit un cours existant sans le réécrire (fichiers content/fr/deep-*.js).
     Ajoute à la fin : essentiel, approfondir (HTML), memo, moniteur, quiz (jamais réordonné). */
  C.extend = (id, x) => {
    const m = C.byId[id]; if (!m) return;
    if (x.essentiel) m.essentiel += x.essentiel;
    if (x.approfondir) m.approfondir = (m.approfondir || "") + x.approfondir;
    if (x.memo) m.memo.push(...x.memo);
    if (x.moniteur) m.moniteur.push(...x.moniteur);
    if (x.quiz) m.quiz.push(...x.quiz);
    if (x.gen) m.gen = (m.gen || []).concat(x.gen);
  };
  /* 2.58 : comme extend, mais le texte ajouté (essentiel, approfondir, memo, moniteur) survit à une traduction du cours :
     en anglais il reste en français à la suite du texte traduit, jusqu'à sa traduction (évite de casser tests/i18n-content). */
  C.enrich = (id, x) => {
    const m = C.byId[id]; if (!m) return;
    const a = m.frAdd = m.frAdd || { essentiel: "", approfondir: "", memo: [], moniteur: [] };
    if (x.essentiel) a.essentiel += x.essentiel;
    if (x.approfondir) a.approfondir += x.approfondir;
    if (x.memo) a.memo.push(...x.memo);
    if (x.moniteur) a.moniteur.push(...x.moniteur);
    C.extend(id, x);
  };
  /* Flashcards : [{id, m (module), f (recto), b (verso)}] */
  C.addCards = list => C.cards.push(...list);
  C.addComputer = list => C.computer.push(...list);
  C.addScenarios = list => { C.scenarios.push(...list); list.forEach(s => (C.scenById[s.id] = s)); };
  C.addGenerators = obj => Object.assign(C.generators, obj);
  C.addDiagrams = obj => Object.assign(C.diagrams, obj);
  C.addBadges = list => C.badges.push(...list);
  C.addChapters = list => C.chapters.push(...list);
  C.addDailyQuests = list => C.dailyQuests.push(...list);
  C.setValidate = list => (C.validate = list);
  /* 1.1 : aquarium, glossaire, mode histoire, pièges fréquents, décors. */
  C.creatures = []; C.glossary = []; C.glossById = {}; C.stories = []; C.storyById = {}; C.pitfalls = []; C.decor = [];
  C.addCreatures = list => C.creatures.push(...list);
  C.addDecor = list => C.decor.push(...list);
  /* Terme : {id, t (terme), alt [synonymes], d (définition), m (module), art (illustration), see [ids]} */
  C.addGlossary = list => { list.forEach(g => { if (C.glossById[g.id]) Object.assign(C.glossById[g.id], g); else { C.glossary.push(g); C.glossById[g.id] = g; } }); C.glossary.sort((a, b) => a.t.localeCompare(b.t, AA.i18n.locale)); };
  /* Histoire : {id, title, sub, world, unlock (condition), start, nodes:{id:{depth, text, choices:[{t, go, ok, e, m}] | end}}} */
  C.addStory = s => { C.stories.push(s); C.storyById[s.id] = s; };
  /* Piège : {id, title, why, fix, m [modules], gen [générateurs], re (expression sur la question)} */
  C.addPitfalls = list => C.pitfalls.push(...list);

  /* 2.18 : mises en situation animées dans les cours.
     {id, m (module), title, ctx, team, shore, marks, noP, noT, patm, steps:[{t, d, h, p, why, hud, mood}], retenir, defi, before}
     Le cours reçoit un intertitre « En plongée » et le schéma interactif (js/views/plongee-par-cours.js).
     before : texte d'un passage du cours avant lequel insérer (sinon à la fin de l'essentiel). */
  C.situs = []; C.situById = {};
  C.situ = def => {
    if (C.situById[def.id]) return;
    C.situs.push(def); C.situById[def.id] = def;
    C.diagrams["situ-" + def.id] = () => (AA.situHtml ? AA.situHtml(def) : "");
    const m = C.byId[def.m]; if (!m) return;
    const block = `<h3>${AA.L("En plongée", "Underwater")} · ${def.title}</h3><figure data-diagram="situ-${def.id}"></figure>`;
    const k = def.tab === "approfondir" ? "approfondir" : "essentiel", at = def.before ? (m[k] || "").indexOf(def.before) : -1;
    m[k] = at >= 0 ? m[k].slice(0, at) + block + m[k].slice(at) : (m[k] || "") + block;
  };

  C.inWorld = wid => C.modules.filter(m => m.world === wid);

  /* Construit l'index des questions. Identifiant stable : q.id si fourni,
     sinon "<module>-<position>". Ne jamais réordonner les questions
     existantes : la progression y est attachée. */
  C.build = () => {
    C.questions = []; C.qById = {};
    C.modules.forEach(m => m.quiz.forEach((q, i) => {
      q.id = q.id || m.id + "-" + i; q.m = m.id; q.world = m.world;
      C.questions.push(q); C.qById[q.id] = q;
    }));
    C.computer.forEach((s, i) => { const id = "pc-" + i; Object.assign(s, { id, m: "computer", world: "lab" }); C.qById[id] = s; });
  };
  C.moduleTitle = id => (C.byId[id] ? C.byId[id].title : id);
})();
