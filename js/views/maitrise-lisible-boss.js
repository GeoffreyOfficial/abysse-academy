/* =====================================================================
   2.11.0 · Maîtrise lisible, niveau bouclé avant le boss.
   - Les 3 étapes d'un thème (lire, s'entraîner, gardien) ouvrent la
     suite ; la maîtrise (règle stricte 2.7) se gagne ensuite, dans le
     temps. On l'affiche comme un 4e repère « Ancrer » (notions solides /
     notions du thème) avec le prochain cap, au lieu d'un « Lu · en cours »
     qui contredisait les 3 coches.
   - L'aventure qui mène au boss (boss-<monde>) ne s'ouvre que quand TOUS
     les thèmes du niveau sont bouclés (lu, entraîné, gardien vaincu). Le
     boss aussi. Écran « Ce qu'il te reste » partout où on la propose.
     Exceptions inchangées : tout débloqué, niveau déjà obtenu ou en
     révision, boss déjà battu.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, C = AA.content, G = AA.game, T = AA.tutor, GM = AA.games, V = AA.views, fx = AA.fx, ui = AA.ui, esc = u.esc;
  if (!T || !T.steps || !G || !GM) return;
  const S = () => AA.S;
  const wrap = (name, fn) => { const v = V[name]; if (!v) return; const r = v.render; v.render = function (el, args) { const out = r.call(this, el, args); try { fn(el, args || []); } catch (e) { console.error(e); } return out; }; };

  /* ================= 1. Maîtrise : un 4e repère qui explique ================= */
  const KEYS = ["untested", "read", "n", "acc", "last", "run", "days", "fmt", "fresh"];
  /* Notions solides du thème et ce qui bloque le plus souvent. */
  T.anchor = mid => {
    const I = T.modInfo(mid), cnt = {};
    I.ns.forEach(n => {
      if (T.solid(n.id)) return;
      const r = T.stat(n.id);
      const k = !r || !r.n ? (T.mastery(n.id) != null ? "run" : "untested") : ((T.proof(n.id).todo[0] || {}).k || "n");
      cnt[k] = (cnt[k] || 0) + 1;
    });
    const key = KEYS.filter(k => cnt[k]).sort((a, b) => cnt[b] - cnt[a] || KEYS.indexOf(a) - KEYS.indexOf(b))[0] || null;
    return { solid: I.solid, tot: I.tot, pct: Math.round(I.mastery * 100), key, n: key ? cnt[key] : 0, all: !!I.tot && I.solid === I.tot };
  };
  const stepsDone = mid => { const s = T.steps(mid); return s.guard && (s.read || s.free) && (s.train || s.free); };
  T.themeDone = mid => !!S().unlockAll || stepsDone(mid) || (AA.path && C.byId[mid] && AA.path.certified(C.byId[mid].world));
  const hint = (mid, A) => A.all ? t("an.h.all") : t("an.h2." + A.key, { n: A.n, s: A.solid, tot: A.tot });
  const ancHtml = (mid, big) => {
    const A = T.anchor(mid); if (!A.tot) return "";
    const lab = `<span class="tu3-n">${AA.icon(A.all ? "check" : "target")}</span><span class="tu3-l">${t("an.step", { s: A.solid, n: A.tot })}</span>`;
    return `<i class="tu3-j"></i>${big ? (A.all ? `<a class="tu3a done" href="#/diagnostic" title="${esc(t("an.titleAll"))}">${lab}</a>` : `<button type="button" class="tu3a" data-tuanchor="${mid}" title="${esc(t("an.title"))}">${lab}</button>`) : `<span class="tu3a ${A.all ? "done" : ""}">${lab}</span>`}`;
  };
  /* Ancrer (2.66) : une séance courte sur TOUTES les notions pas encore solides du thème, la plus faible d'abord,
     questions jamais vues ou ratées en premier, en tournant d'une notion à l'autre (10 questions au plus). */
  const Q = AA.quiz;
  T.anchorDrill = mid => {
    const m = C.byId[mid]; if (!m) return;
    if (!T.isRead(mid)) return T.needRead(mid);
    const ns = T.modInfo(mid).ns.filter(n => !T.solid(n.id) && T.qsOf(n.id).length).sort((a, b) => (T.mastery(a.id) ?? 0) - (T.mastery(b.id) ?? 0));
    if (!ns.length) return AA.router.go("diagnostic");
    const s = S(), rank = q => (s.errors[q.id] || s.seen[q.id] === 0 ? 0 : s.seen[q.id] === undefined ? 1 : 2) + Math.random() * .9;
    const lists = ns.map(n => T.qsOf(n.id).sort((a, b) => rank(a) - rank(b))), qs = [];
    for (let d = 0; qs.length < 10 && d < 5; d++) lists.forEach(l => { if (qs.length < 10 && l[d] && !qs.includes(l[d])) qs.push(l[d]); });
    const A = T.anchor(mid);
    Q.start("drill", u.shuffle(qs), { anchor: mid, an0: { solid: A.solid, tot: A.tot }, title: t("an.run.title", { t: m.title }), back: "home" });
  };
  const restart0 = Q.restart;
  Q.restart = c => c && c.anchor ? T.anchorDrill(c.anchor) : restart0(c);
  const re0 = T.resultExtra;
  T.resultExtra = function (c) {
    let out = re0.apply(this, arguments);
    if (c && c.anchor && C.byId[c.anchor]) {
      const A = T.anchor(c.anchor), a0 = c.an0 || { solid: A.solid, tot: A.tot }, up = A.solid - a0.solid;
      out += `<section class="card soft tu-res tu-anc an-run"><p class="eyebrow">${AA.icon("target")} ${t("an.run.t")}</p>
        <p class="small"><b>${t("an.run.cnt", { a: a0.solid, b: A.solid, n: A.tot })}</b>${up > 0 ? " " + AA.icon("check") + " " + t("an.run.up", { d: up }) : ""}</p>
        ${A.tot ? ui.bar(A.solid / A.tot, "var(--gold)") : ""}
        <p class="small muted" style="margin:var(--sp-2) 0 0">${A.all ? t("an.d.all") : t("an.run.more") + " " + hint(c.anchor, A)}</p></section>`;
    }
    return out;
  };
  /* Étape indisponible : bouton visiblement inactif mais focusable ; il dit pourquoi (bulle + ligne sous la rangée). */
  document.addEventListener("click", e => { const b = e.target.closest("[data-st3why]"); if (b) { e.preventDefault(); fx.toast(t("st3.why.t"), t("st3.why." + b.dataset.st3why), "info"); } });
  /* 2.66 · Rangée d'étapes cliquable sur la carte de chaque cours (hors du lien de la carte : pas de lien dans un lien). */
  T.stepsRow = mid => {
    const s = T.steps(mid), A = T.anchor(mid), half = T.deepTodo && T.deepTodo(mid), why = [], rd = s.read || s.free || T.isRead(mid);
    const item = (k, n, done, href, act, reason) => {
      const cls = `tu3 ${done ? "done" : s.next === k ? "next" : "todo"}${k === "read" && half ? " half" : ""}${reason ? " lock off" : ""}`;
      const lab = `<span class="tu3-n">${done ? AA.icon("check") : reason ? AA.icon("lock") : n}</span><span class="tu3-l">${t("st3." + k)}</span>`;
      if (reason) { why.push(t("st3.why." + reason)); return `<button type="button" class="${cls}" aria-disabled="true" data-st3why="${reason}" title="${esc(t("st3.why." + reason))}">${lab}</button>`; }
      return href ? `<a class="${cls}" href="${href}">${lab}</a>` : `<button type="button" class="${cls}" ${act}>${lab}</button>`;
    };
    const parts = [
      item("read", 1, s.read, `#/lesson/${mid}`),
      item("train", 2, s.train, "", `data-st3quiz="${mid}"`, rd ? "" : "train"),
      item("guard", 3, s.guard, `#/gardien/${mid}`, "", s.ready ? (s.deepTodo ? "guardDeep" : "") : "guard")
    ];
    if (A.tot) {
      const lab = `<span class="tu3-n">${AA.icon(A.all ? "check" : "target")}</span><span class="tu3-l">${t("an.step", { s: A.solid, n: A.tot })}</span>`;
      if (A.all) parts.push(`<a class="tu3a done" href="#/diagnostic" title="${esc(t("an.titleAll"))}">${lab}</a>`);
      else if (!rd) { why.push(t("st3.why.anchor")); parts.push(`<button type="button" class="tu3a off" aria-disabled="true" data-st3why="anchor" title="${esc(t("st3.why.anchor"))}">${lab}</button>`); }
      else parts.push(`<button type="button" class="tu3a" data-tuanchor="${mid}" title="${esc(t("an.title"))}">${lab}</button>`);
    }
    return `<div class="tu-step-act" role="group" aria-label="${esc(t("st3.aria"))}"><span class="tu3s act">${parts.join('<i class="tu3-j"></i>')}</span>${why.length ? `<span class="xs muted tu3-why">${esc(why[0])}</span>` : ""}</div>`;
  };
  document.addEventListener("click", e => { const b = e.target.closest("[data-tuanchor]"); if (b) { e.preventDefault(); AA.fx.sfx.tap(); T.anchorDrill(b.dataset.tuanchor); } });
  const sh0 = T.stepsHtml;
  T.stepsHtml = (mid, compact) => {
    let out = sh0(mid, compact); if (!out || !C.byId[mid]) return out;
    const anc = ancHtml(mid, !compact);
    if (compact) return out.replace(/<\/span>$/, anc + "</span>");
    out = out.replace('</div><p class="small muted"', anc + '</div><p class="small muted"');
    if (stepsDone(mid)) {
      /* 2.57 : une phrase simple, une jauge, les critères repliés (plus de « notion(s) »). */
      const A = T.anchor(mid), sum = A.all ? t("an.d.all") : t("an.d.todo", { s: A.solid, n: A.tot, p: A.pct });
      const gauge = A.tot ? `<div class="an-gauge" role="img" aria-label="${esc(t("an.d.gauge", { s: A.solid, n: A.tot }))}">${ui.bar(A.solid / A.tot, "var(--gold)")}<span class="xs muted">${t("an.d.gauge", { s: A.solid, n: A.tot })}</span></div>` : "";
      const more = `<details class="an-why"><summary>${t("an.d.how")}</summary><p class="small muted">${t("an.why")}</p></details>`;
      const re = new RegExp('<p class="small muted"[^>]*>' + t("st3.h.done").replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "</p>");
      out = out.replace(re, `<p class="small" style="margin:var(--sp-2) 0 0"><b>${t("an.done")}</b> ${sum}</p>${gauge}<p class="small muted an-next" style="margin:var(--sp-2) 0 0">${hint(mid, A)}</p>${more}`);
    }
    return out;
  };
  /* Statut : « 3 étapes faites · à ancrer » plutôt que « Lu · en cours ». */
  const chip0 = T.chip;
  T.chip = mid => {
    const st = T.state(mid);
    if ((st === "learning" || st === "ok") && stepsDone(mid)) return `<span class="chip tu-st st-anchor pri">${AA.icon("target")} ${t("an.chip")}</span>`;
    return chip0(mid);
  };
  /* Liste des cours : maîtrise = « 45 % · 2/6 notions solides » + prochain cap. */
  wrap("cours", el => {
    u.$$(".tu-step:not(.exam) .tu-step-a", el).forEach(a => {
      const mid = (a.getAttribute("href") || "").split("/")[2], b = u.$(".tu-step-b", a); if (!mid || !b || !C.byId[mid]) return;
      const A = T.anchor(mid), m = u.$(".tu-step-c .xs.muted", b);
      const li = a.parentElement; u.$$(".tu3s", b).forEach(x => x.remove());
      if (li && !u.$(".tu-step-act", li)) { a.insertAdjacentHTML("afterend", T.stepsRow(mid)); li.classList.add("has-act"); }
      if (m) m.textContent = t("an.pct", { p: A.pct, s: A.solid, n: A.tot });
      if (stepsDone(mid) && !A.all && !u.$(".an-hint", b)) b.insertAdjacentHTML("beforeend", `<span class="xs an-hint">${AA.icon("target")}<span>${hint(mid, A)}</span></span>`);
    });
  });

  /* Aide « Statuts et maîtrise » : décrit la règle réelle (2.7) et les 3 étapes. */
  const fixHelp = () => {
    const H = C.help && C.help.maitrise; if (!H || H._211) return;
    const R = T.RULE || { n: 5, acc: .8, last: 3, days: 3, fmt: 2, fresh: 30 };
    H.html = t("an.help", { n: R.n, a: Math.round(R.acc * 100), l: R.last, d: R.days, f: R.fmt, r: R.fresh }); H._211 = 1;
  };

  /* ================= 2. Boss : tout le niveau avant l'aventure ================= */
  const quest = wid => C.storyById && C.storyById["boss-" + wid];
  const held = wid => { try { return !!AA.path && (AA.path.mode(wid) !== "learn" || AA.path.certified(wid)); } catch (e) { return false; } };
  G.prepLeft = wid => C.inWorld(wid).filter(m => !T.themeDone(m.id));
  G.prepOk = wid => !!S().unlockAll || held(wid) || G.prepLeft(wid).length === 0;
  const prepLock = wid => !G.prepOk(wid) && !GM.bossWon(wid);
  const bo = G.bossOpen;
  G.bossOpen = wid => bo(wid) && !prepLock(wid);
  const qn = G.questNeeded;
  if (qn) G.questNeeded = wid => qn(wid) && !prepLock(wid);
  const cond0 = G.cond;
  G.cond = function (c) { if (c && c.k === "prep") return [prepLock(c.w) ? 0 : 1, 1]; return cond0.apply(this, arguments); };
  /* Chaque aventure de boss reçoit la condition (le contenu est chargé après les vues). */
  const tagQuests = () => (C.stories || []).forEach(s => { if (/^boss-/.test(s.id) && s.world) s.unlock = { k: "prep", w: s.world }; });

  const nextOf = mid => { const s = T.steps(mid); return s.next || "guard"; };
  const hrefOf = mid => nextOf(mid) === "guard" && T.steps(mid).ready ? `#/gardien/${mid}` : `#/lesson/${mid}`;
  const leftList = wid => G.prepLeft(wid).map(m => `<a class="card pq-it" href="${hrefOf(m.id)}"><span class="grow"><b>${esc(m.title)}</b>${T.stepsHtml(m.id, true)}<span class="xs muted">${t("pq.next." + nextOf(m.id))}</span></span>${AA.icon("next")}</a>`).join("");
  const progHtml = wid => { const l = C.inWorld(wid), d = l.length - G.prepLeft(wid).length; return `<div class="pq-prog"><b>${t("pq.prog", { d, n: l.length })}</b>${ui.bar(d / Math.max(1, l.length), "var(--gold)")}</div>`; };
  const bossName = wid => { const f = GM.final(wid); return f ? f.name : ((C.worldById[wid] || {}).boss || {}).name || ""; };

  /* Page de l'aventure verrouillée : ce qu'il reste à faire. */
  if (V.story) {
    const r0 = V.story.render;
    V.story.render = function (el, args) {
      const s = args && args[0] && C.storyById[args[0]];
      if (s && /^boss-/.test(s.id) && prepLock(s.world)) {
        const W = C.worldById[s.world] || {}, n = G.prepLeft(s.world).length;
        el.innerHTML = `${ui.head(esc(s.title), "story")}
          <section class="card pq-lock" style="--wc:var(${W.color || "--primary"})"><span class="medal">${AA.icon("lock")}</span>
            <div class="stack" style="gap:6px"><p class="eyebrow">${t("ep.questOf")}</p><h2 class="h3">${t("pq.t")}</h2>
            <p class="small">${t("pq.s", { b: esc(bossName(s.world)), w: esc(W.short || "") })}</p>${progHtml(s.world)}</div></section>
          <div class="section-title"><h3>${t("pq.left", { n })}</h3></div><div class="stack pq-list">${leftList(s.world)}</div>
          <p class="small muted">${t("pq.why")}</p>`;
        return;
      }
      const out = r0.call(this, el, args);
      try {
        /* Liste des aventures : une quête de boss fermée dit ce qu'il manque et mène à la page ci-dessus. */
        u.$$("[data-s^='boss-']", el).forEach(b => {
          const q = C.storyById[b.dataset.s]; if (!q || !prepLock(q.world)) return;
          const sm = u.$(".small.muted", b); if (sm) sm.textContent = t("pq.short", { n: G.prepLeft(q.world).length });
        });
        if (!el._pq) {
          el._pq = 1;
          el.addEventListener("click", e => {
            const b = e.target.closest && e.target.closest("[data-s^='boss-']"); if (!b || AA.router.name !== "story") return;
            const q = C.storyById[b.dataset.s]; if (!q || !prepLock(q.world)) return;
            e.stopImmediatePropagation(); e.preventDefault(); fx.sfx.tap(); AA.router.go("story/" + q.id);
          }, true);
        }
      } catch (e) { console.error(e); }
      return out;
    };
  }
  /* Écran du boss : même verrou, même liste. */
  wrap("boss", (el, args) => {
    const wid = args[0] || G.goalWorld(); if (!prepLock(wid)) return;
    const card = u.$(".bt-card", el); if (!card || u.$(".pq-bosslock", card)) return;
    ["#btGo", ".ep-lock", ".bt-quest", ".callout.warn"].forEach(sel => u.$$(sel, card).forEach(x => x.remove()));
    u.$$("a.btn:not(.ghost)", card).forEach(x => x.remove());
    const n = G.prepLeft(wid).length, q = quest(wid), first = G.prepLeft(wid)[0];
    const html = `<div class="pq-bosslock callout warn"><b>${AA.icon("lock")} ${t("pq.bossT")}</b><span>${t("pq.bossS", { n })}</span>${progHtml(wid)}</div>
      ${q ? `<a class="btn block pq-see" href="#/story/${q.id}">${AA.icon("scroll")} ${t("pq.see", { n })}</a>` : ""}
      ${first ? `<a class="btn ghost block" href="${hrefOf(first.id)}">${AA.icon("next")} ${t("pq.first", { t: esc(first.title) })}</a>` : ""}`;
    const h = u.$(".bt-h", card); if (h) h.insertAdjacentHTML("afterend", html); else card.insertAdjacentHTML("afterbegin", html);
  });
  /* Accueil : la carte « Quête du boss » montre le chemin restant. */
  wrap("home", () => {
    const c = document.getElementById("epadv"); if (!c || !c.classList.contains("boss")) return;
    const a = u.$("a.btn", c), sid = a && (a.getAttribute("href") || "").split("/")[2], q = sid && C.storyById[sid]; if (!q || !prepLock(q.world)) return;
    c.remove(); /* 2.33 : une quête qu'on ne peut pas encore faire n'encombre pas l'accueil */
  });
  /* Jeux : tuile de la quête verrouillée. */
  wrap("jeux", () => {
    u.$$(".ep-qtile", document).forEach(a => {
      const sid = (a.getAttribute("href") || "").split("/")[2], q = C.storyById[sid]; if (!q || !prepLock(q.world)) return;
      a.classList.add("lock"); const md = u.$(".medal", a); if (md) md.innerHTML = AA.icon("lock");
      const st = u.$(".xs", a); if (st) st.textContent = t("pq.short", { n: G.prepLeft(q.world).length });
    });
  });
  /* Carte : le nœud de l'aventure est verrouillé tant que le niveau n'est pas bouclé. */
  wrap("map", (el, args) => {
    const wid = args[0] || G.goalWorld(), qs = u.$(".questspot", el); if (!qs || !prepLock(wid)) return;
    const nd = u.$(".node.quest", qs); if (nd) { nd.classList.remove("cur"); nd.classList.add("lock"); nd.innerHTML = AA.icon("lock"); }
    const sp = u.$(".info span", qs); if (sp) sp.textContent = t("pq.short", { n: G.prepLeft(wid).length });
  });

  const st0 = AA.router.start;
  AA.router.start = function () { try { tagQuests(); fixHelp(); } catch (e) { console.error(e); } return st0.apply(this, arguments); };
})();
