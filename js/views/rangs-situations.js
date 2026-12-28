/* =====================================================================
   Abysse Academy 2.13 · couleur des mises en situation selon le résultat
   Chaque bouton de mise en situation (tuiles « Mises en situation » de
   l'espace Jeux, missions du simulateur, incidents, scénarios d'accident)
   prend la couleur de son MEILLEUR résultat enregistré :

     rang  clé     libellé              condition (p = meilleur score en %)
     0     none    Jamais fait          aucune partie
     1     fail    Raté                 p < 50 (ou échec : air, stress, vies)
     2     meh     Pas terrible         50 ≤ p < 75
     3     ok      Réussi               75 ≤ p < 100
     4     top     Totalement réussi    p = 100 (sans faute)
     5     legend  Légendaire           sans faute + un exploit propre au jeu

   Exploits (rang 5) et calcul de p : voir TIER_RULES plus bas, repris
   mot pour mot dans la légende de l'appli (content/fr/rangs-situations.js).
   Stockage : AA.S.games[jeu].tq = { p, lg, n, run, by: { [sous-id]: {…} } }.
   Les parties jouées avant 2.13 (aucun tq) sont relues depuis les records.
   La couleur n'est jamais seule : icône + libellé écrits sur le bouton.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, C = AA.content, V = AA.views, esc = u.esc;
  const games = () => { const s = AA.S; s.games = s.games || {}; return s.games; };
  const KEYS = ["none", "fail", "meh", "ok", "top", "legend"];
  const ICON = { none: "wave", fail: "x", meh: "doubt", ok: "check", top: "star", legend: "trophy" };
  /* Seuils (en %) : p ≥ OK → Réussi, p ≥ MEH → Pas terrible, sinon Raté. */
  const TH = { MEH: 50, OK: 75, TOP: 100 };
  const rank = (p, lg) => p == null ? 0 : lg && p >= TH.TOP ? 5 : p >= TH.TOP ? 4 : p >= TH.OK ? 3 : p >= TH.MEH ? 2 : 1;

  /* Score en % pour les parties jouées avant 2.13 (seul le record existait).
     2.15.1 : le simulateur (2.12) a remplacé l'ancien jeu « Palier en direct » ;
     l'ancien record (games.palier.best sans mission) n'est PAS un résultat du
     simulateur : seul compte le record d'une mission (games.palier.m). */
  const legacy = (id, sub) => {
    const g = games()[id] || {};
    switch (id) {
      case "palier": { const m = g.m || {}; if (sub) return m[sub] != null ? m[sub] : null; const v = Object.keys(m).map(k => m[k]).filter(x => typeof x === "number"); return v.length ? Math.max.apply(null, v) : null; }
      case "chasse": return sub ? null : g.best != null ? 70 : (games()["chasse-x"] || {}).n ? 25 : null;
      case "signes": return sub ? null : g.best != null ? Math.round(g.best * 10) : null;
      case "sauvetage": return sub ? ((g.by || {})[sub] != null ? 75 : null) : g.n ? 75 : null;
      case "incident": return sub ? null : g.best != null ? Math.round(g.best / 5 * 100) : null;
      case "story": { const r = sub && (AA.S.story || {})[sub]; if (!r) return null; return r.done ? (r.stars >= 3 ? 100 : r.stars === 2 ? 75 : 50) : r.bad ? 25 : null; }
      case "scen": { const v = sub && (AA.S.scen || {})[sub]; return v === 1 ? 100 : v === 0 ? 50 : null; }
    }
    return null;
  };
  /* Valeurs anciennes qu'on peut convertir EXACTEMENT dans le barème actuel :
     elles comptent comme de vraies parties. Les autres (estimations) ne sont
     affichées qu'en attendant la première vraie partie, jamais mélangées. */
  const EXACT = { palier: 1, signes: 1, incident: 1, story: 1 };
  const real = (id, sub) => { const L = legacy(id, sub); return EXACT[id] || (id === "scen" && L === 100) ? L : null; };

  /* 2.15.1 · réparation (idempotente, marquée dans la sauvegarde) :
     l'ancien record de « Palier en direct » (ex. 80) avait été repris comme
     résultat du simulateur. On le met de côté (palier.old) et on recalcule le
     record et la couleur générale à partir des seules plongées du simulateur. */
  const heal = () => {
    const g = games().palier;
    if (!g || g.v2151) return false;
    const mx = legacy("palier", null);
    if (g.best != null && (mx == null || g.best > mx)) { g.old = g.best; if (mx == null) delete g.best; else g.best = mx; }
    const q = g.tq;
    if (q) {
      const by = q.by || {}, ks = Object.keys(by).filter(k => by[k] && by[k].n), ps = ks.map(k => by[k].p).filter(v => v != null);
      if (mx != null) ps.push(mx); q.p = ps.length ? Math.max.apply(null, ps) : null; q.n = ks.reduce((a, k) => a + by[k].n, 0) || null;
      q.lg = ks.some(k => by[k].lg); q.run = 0;
      if (q.p == null) { delete q.p; delete q.n; }
    }
    g.v2151 = 1; AA.store.save(true); return true;
  };
  const slot = (id, sub) => { const g = games()[id] = games()[id] || {}, q = g.tq = g.tq || { by: {} }; q.by = q.by || {}; return sub ? (q.by[sub] = q.by[sub] || {}) : q; };
  const peek = (id, sub) => { const q = (games()[id] || {}).tq; return q ? (sub ? (q.by || {})[sub] : q) : null; };

  /* Résultat d'un bouton : meilleur score enregistré (ou ancien record). */
  const of = (id, sub) => {
    heal();
    const q = peek(id, sub), L = legacy(id, sub);
    const p = q && q.p != null ? q.p : L;
    const lg = !!(q && q.lg), r = rank(p, lg), k = KEYS[r];
    return { r, k, p, lg, label: t("tq." + k), icon: ICON[k] };
  };

  /* Enregistre une partie. p en %, ex = exploit réalisé, run = nombre de
     sans-faute de suite qui vaut aussi un exploit (ex. 2 ou 3). */
  const note = (id, sub, p, opt) => {
    opt = opt || {}; p = Math.max(0, Math.min(100, Math.round(p))); heal();
    const before = of(id, sub).r, perfect = p >= TH.TOP;
    /* première partie depuis 2.13 : on part de l'ancien record seulement s'il se convertit
       exactement (vraie partie) ; une estimation est remplacée par le vrai résultat. */
    const put = (q, s_) => { if (q.n == null) { const L = real(id, s_); delete q.p; if (L != null) q.p = L; } q.n = (q.n || 0) + 1; q.run = perfect ? (q.run || 0) + 1 : 0; if (q.p == null || p > q.p) q.p = p;
      if (perfect && (opt.ex || (opt.run && q.run >= opt.run))) q.lg = true; };
    if (sub) put(slot(id, sub), sub);
    const top = slot(id); put(top, null);
    if (sub) { const L = (games()[id].tq || {}).by || {}; top.lg = top.lg || Object.keys(L).some(k => L[k].lg); }
    AA.store.save(true);
    const now = of(id, sub);
    if (now.r > before && now.r >= 3 && AA.fx && AA.fx.toast) AA.fx.toast(t("tq.up", { l: now.label }), t("tq.upS." + now.k), now.icon);
    return now;
  };

  /* Accident : bonnes étapes / total. Légendaire : sans faute du premier
     coup, ou 3 sans-faute de suite. */
  const scen = (sid, good, total) => {
    const prev = peek("scen", sid), first = !(prev && prev.n) && (AA.S.scen || {})[sid] == null;
    return note("scen", sid, total ? good / total * 100 : 0, { ex: first, run: 3 });
  };

  /* Décore tout élément [data-tq="jeu"] ou [data-tq="jeu:sous-id"] dans el. */
  const deco = el => {
    if (!el) return;
    u.$$("[data-tq]", el).forEach(b => {
      const [id, sub] = b.dataset.tq.split(":"), T = of(id, sub || null), chip = b.classList.contains("chip");
      KEYS.forEach(k => b.classList.remove("tq-" + k)); b.classList.add("tq", "tq-" + T.k); b.dataset.tqRank = T.r;
      let bd = b.querySelector(":scope > .tq-badge, :scope > .grow > .tq-badge");
      const html = chip ? `${AA.icon(T.icon)}<span class="tq-sr">${esc(T.label)}</span>` : `${AA.icon(T.icon)}<span>${esc(T.label)}</span>${T.p != null && T.r && T.r < 4 ? `<i class="tq-p">${T.p} %</i>` : ""}`;
      if (!bd) { bd = document.createElement("span"); bd.className = "tq-badge"; const host = u.$(":scope > .grow", b) || b, go = u.$(":scope > .sx-mgo", b); chip ? b.insertBefore(bd, b.firstChild) : go ? b.insertBefore(bd, go) : host.appendChild(bd); }
      bd.innerHTML = html; bd.title = T.label;
      if (T.r === 5 && !b.querySelector(":scope > .tq-fx")) b.insertAdjacentHTML("beforeend", `<span class="tq-fx" aria-hidden="true"><i></i><i></i><i></i><i></i></span>`);
      if (T.r !== 5) { const f = b.querySelector(":scope > .tq-fx"); if (f) f.remove(); }
    });
  };

  /* Légende : 6 pastilles, détail des seuils et des exploits au clic. */
  const legend = (games_) => `<details class="tq-key"><summary><span class="tq-sw">${KEYS.map(k => `<span class="tq-dot tq-${k}">${AA.icon(ICON[k])}<span>${t("tq." + k)}</span></span>`).join("")}</span><span class="xs tq-how">${t("tq.how")}</span></summary>
    <div class="tq-body small"><p>${t("tq.rule")}</p><ul>${KEYS.slice(1).map(k => `<li><b class="tq-c-${k}">${t("tq." + k)}</b> · ${t("tq.r." + k)}</li>`).join("")}</ul>
    <p class="eyebrow">${t("tq.exT")}</p><ul>${(games_ || []).map(g => `<li><b>${t("tq.g." + g)}</b> · ${t("tq.ex." + g)}</li>`).join("")}</ul><p class="xs muted">${t("tq.best")}</p></div></details>`;

  AA.tier = { KEYS, TH, rank, of, note, scen, deco, legend, legacy, heal };

  /* ---------- Espace Jeux : les tuiles « Mises en situation » ---------- */
  if (V.jeux) {
    const j0 = V.jeux.render;
    V.jeux.render = function (el, args) {
      heal();
      const out = j0.call(this, el, args);
      u.$$(".g29-tile", el).forEach(a => { const id = (a.getAttribute("href") || "").replace("#/", ""); if (id && !a.dataset.tq) a.dataset.tq = id; });
      deco(el);
      const sec = u.$(".g29-sec", el); if (sec && !u.$(".g29-tq", el)) sec.insertAdjacentHTML("afterend", `<div class="g29-tq">${legend(["palier", "chasse", "signes", "sauvetage", "incident"])}</div>`);
      return out;
    };
  }
  /* ---------- Scénarios d'accident : la liste ---------- */
  if (V.scen) {
    const s0 = V.scen.render;
    V.scen.render = function (el, args) {
      const out = s0.call(this, el, args), sid = args && args[0];
      if (!sid || !C.scenById[sid]) {
        u.$$(".tile[data-t]", el).forEach(b => { if (!C.scenById[b.dataset.t]) return; b.dataset.tq = "scen:" + b.dataset.t; const bd = u.$(":scope > .badge", b); if (bd) bd.remove(); });
        deco(el);
        const intro = u.$(".tiles", el); if (intro && !u.$(".tq-key", el)) intro.insertAdjacentHTML("beforebegin", legend(["scen"]));
      }
      return out;
    };
  }
})();
