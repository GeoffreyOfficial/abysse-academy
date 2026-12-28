/* =====================================================================
   Abysse Academy · Entraîner regroupé (variante Y)
   Entraîner passait de 21 tuiles à 6 entrées : Séance du tuteur, Réviser,
   Examen blanc, Quiz express, Calculs et outils, Jeux et boss.
   - Chaque entrée ouvre un petit écran (#/reviser, #/examens, #/express,
     #/calculs) qui réunit les anciennes tuiles : rien n'est supprimé.
   - « Questions à rattraper » réunit les questions ratées et celles où l'on a douté.
   - Simulateur d'air et d'azote, mode ordinateur, scénarios d'accident et duel vont dans Jeux
     (Mises en situation), à côté du simulateur « gilet + ordinateur » (Palier en direct) ; Procédures d'urgence et Gestes d'urgence chrono
     n'ont plus qu'une entrée (Jeux), avec un lien « Sans chrono » vers les procédures.
   - Diagnostic et Pièges à éviter passent dans Progrès, sous les chiffres.
   Le dessin des écrans d'origine (tuteur.js) n'est pas modifié : on remplace
   seulement ses tuiles une fois l'écran dessiné.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, C = AA.content, G = AA.game, Q = AA.quiz, ui = AA.ui, fx = AA.fx, V = AA.views;
  const wrap = (name, fn) => { const v = V[name]; if (!v) return; const r = v.render; v.render = (el, args) => { r(el, args); try { fn(el, args || []); } catch (e) { console.error(e); } }; };
  const worldShort = () => { try { return u.esc(C.worldById[Q.examWorld()].short); } catch (e) { return ""; } };

  /* ---------- Questions à rattraper : ratées + doutes ---------- */
  Q.rattrap = () => {
    const S = AA.S, seen = new Set(), qs = [];
    const push = q => { if (q && !seen.has(q.id)) { seen.add(q.id); qs.push(q); } };
    Object.keys(S.errors).sort((a, b) => S.errors[b] - S.errors[a]).forEach(id => push(id.startsWith("gen:") ? G.gen(id.slice(4)) : C.qById[id]));
    Object.keys(S.doubt).forEach(id => { const q = C.qById[id]; if (q && G.inPlay(q.m)) push(q); });
    const list = qs.filter(Boolean).slice(0, 10);
    if (!list.length) { fx.toast(t("errors.noneT"), t("errors.noneS"), "buoy"); return; }
    Q.start("errors", list, { title: t("mode.errors"), back: "train" });
  };
  const rattrapN = () => { const S = AA.S, ids = new Set(Object.keys(S.errors).filter(id => id.startsWith("gen:") || !C.qById[id] || G.inPlay(C.qById[id].m))); Object.keys(S.doubt).filter(id => C.qById[id] && G.inPlay(C.qById[id].m)).forEach(id => ids.add(id)); return ids.size; };

  /* ---------- Les écrans de regroupement ---------- */
  const tiles = {
    tutor: () => ui.tile("tutor", "compass", "var(--primary)", t("tu.session"), t("tu.a.sessionS")),
    reviser: () => { const n = (G.qDue ? G.qDue().length : 0) + G.cardsDue().length; return ui.tile("reviser", "brain", "var(--world-n3)", t("ent.reviser"), t("ent.reviserS"), n ? [t("home.due", { n }), "pri"] : null); },
    examens: () => { const s = AA.S, best = s.exams.length ? Math.max(...s.exams.map(e => e.score)) : null; return ui.tile("examens", "exam", "var(--accent)", t("ent.exam"), t("ent.examS"), best != null ? [t("home.best", { s: u.num(best, 1) }), "gold"] : null); },
    express: () => ui.tile("express", "timer", "var(--gold)", t("ent.express"), t("ent.expressS")),
    calculs: () => ui.tile("calculs", "calc", "var(--world-e2)", t("ent.calculs"), t("ent.calculsS")),
    srs: () => { const dq = G.qDue ? G.qDue().length : 0; return ui.tile("srs", "brain", "var(--world-n3)", t("mode.srs"), t("train.srsS"), dq ? [t("srs.dueN", { n: dq }), "pri"] : null); },
    flash: () => { const due = G.cardsDue().length; return ui.tile("flash", "cards", "var(--primary)", t("mode.flash"), t("train.flashS"), due ? [t("home.due", { n: due }), "pri"] : null); },
    rattrap: () => { const n = rattrapN(); return ui.tile("rattrap", "buoy", "var(--accent)", t("mode.errors"), t("ent.rattrapS"), n ? [String(n), "warn"] : null); },
    examfull: () => ui.tile("examfull", "exam", "var(--accent)", t("mode.examFull"), t("train.examFullS") + " · " + worldShort()),
    examquick: () => ui.tile("examquick", "exam", "var(--accent)", t("mode.examQuick"), t("train.examQuickS") + " · " + worldShort()),
    five: () => ui.tile("five", "timer", "var(--primary)", t("mode.five"), t("train.fiveS"), AA.S.five ? [t("train.fiveN", { n: AA.S.five }), "pri"] : null),
    apnee: () => ui.tile("apnee", "timer", "var(--gold)", t("mode.apnee"), t("train.apneeS"), AA.S.apnee ? [t("train.record", { n: AA.S.apnee }), "gold"] : null),
    calcs: () => ui.tile("calcs", "calc", "var(--gold)", t("mode.calcs"), t("train.calcsS")),
    calc: () => ui.tile("calc", "calc", "var(--world-e2)", t("lab.calc"), t("lab.calcS")),
    tables: () => ui.tile("tables", "table", "var(--gold)", t("lab.tables"), t("lab.tablesS")),
    brief: () => ui.tile("brief", "chat", "var(--accent)", t("br.title"), t("br.tileS")),
    succ: () => ui.tile("succ", "table", "var(--gold)", t("su.title"), t("su.tileS"))
  };
  const ACT = {
    tutor: () => AA.tutor.session(), srs: () => Q.srs(), flash: () => AA.router.go("flash"), rattrap: () => Q.rattrap(),
    examfull: () => AA.router.go("examen/" + Q.examWorld() + "/full"), examquick: () => AA.router.go("examen/" + Q.examWorld() + "/quick"),
    five: () => Q.five(), apnee: () => Q.apnee(), calcs: () => Q.calcs(null, 10, t("mode.calcs"))
  };
  const act = k => (ACT[k] || (() => AA.router.go(k)))();
  const HUBS = {
    reviser: ["ent.reviser", "ent.reviserI", ["srs", "flash", "rattrap"]],
    examens: ["ent.exam", "ent.examI", ["examfull", "examquick"]],
    express: ["ent.express", "ent.expressI", ["five", "apnee"]],
    calculs: ["ent.calculs", "ent.calculsI", ["calcs", "calc", "tables", "brief", "succ"]]
  };
  Object.keys(HUBS).forEach(name => {
    const [title, intro, list] = HUBS[name];
    AA.view(name, {
      tab: "train", depth: 2,
      render(el) {
        el.innerHTML = `${ui.head(t(title), "train")}<p class="muted">${t(intro)}</p><div class="tiles" style="margin-top:var(--sp-4)">${list.map(k => tiles[k]()).join("")}</div>
          ${name === "examens" ? `<p class="small muted" style="margin-top:var(--sp-5)">${t("train.examNote")} <a href="#/valider">${t("train.examNoteLink")}</a></p>` : ""}`;
        u.on(el, "click", ".tile", (e, b) => { fx.sfx.tap(); act(b.dataset.t); });
      }
    });
  });

  /* ---------- Entraîner : 6 entrées ---------- */
  wrap("train", el => {
    el.querySelectorAll(".tiles").forEach(g => { const p = g.previousElementSibling; if (p && p.classList.contains("section-title")) p.remove(); g.remove(); });
    const html = `<div class="tiles ent-tiles">${["tutor", "reviser", "examens", "express", "calculs"].map(k => tiles[k]()).join("")}</div>`;
    const quiz = el.querySelector(".tu-quizlist"), qt = quiz && quiz.previousElementSibling && quiz.previousElementSibling.previousElementSibling;
    if (qt && qt.classList.contains("section-title")) qt.insertAdjacentHTML("beforebegin", html); else el.insertAdjacentHTML("beforeend", html);
  });

  /* ---------- Jeux : mode ordinateur, scénarios et duel rejoignent les mises en situation ---------- */
  wrap("jeux", el => {
    const sec = el.querySelector(".g29-tiles"); if (!sec || sec.querySelector(".ms-extra")) return;
    const tile = (href, ic, title, sub) => `<a class="gm-tile ms-extra" href="#/${href}"><span class="medal">${AA.icon(ic)}</span><span class="grow"><b>${title}</b><span class="small muted">${sub}</span></span></a>`;
    sec.insertAdjacentHTML("beforeend", tile("sim", "dive", t("ent.sim"), t("lab.simS")) + tile("pc", "watch", t("mode.pc"), t("lab.pcS", { n: C.computer.length })) + tile("scen", "cross", t("lab.scen"), t("lab.scenS")) + tile("club", "users", t("mode.duel"), t("train.duelS")));
  });
  /* Procédures d'urgence : un seul chemin depuis Jeux, le retour y revient. */
  wrap("procs", el => { const b = el.querySelector(".pagehead a.closebtn"); if (b) b.setAttribute("href", "#/jeux"); });
  AA.msProcsLink = v => {
    const row = v.querySelector("#svOther") && v.querySelector("#svOther").closest(".row");
    if (row && !row.querySelector(".ms-procs")) row.insertAdjacentHTML("beforeend", `<a class="btn ghost sm ms-procs" href="#/procs">${AA.icon("buoy")} ${t("ent.procs")}</a>`);
  };

  /* ---------- Progrès : diagnostic et pièges à éviter ---------- */
  wrap("progres", el => {
    const st = el.querySelector(".pg-weak"); if (!st || el.querySelector(".ent-prog")) return;
    st.insertAdjacentHTML("afterend", `<div class="tiles ent-prog" style="margin-top:var(--sp-4)">${ui.tile("diagnostic", "chart", "var(--world-n3)", t("dg.actT"), t("dg.actS"))}${ui.tile("mistakes", "brain", "var(--accent)", t("mist.short"), t("train.mistS"))}</div>`);
    u.on(el, "click", ".ent-prog .tile", (e, b) => { fx.sfx.tap(); AA.router.go(b.dataset.t); });
  });
})();
