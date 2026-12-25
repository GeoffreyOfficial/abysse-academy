/* =====================================================================
   Abysse Academy 2.24 · corrections lisibles
   AA.fix fabrique les corrections visuelles communes, pour ne plus
   comparer à la main :
   - order(steps, seq) : « Ta réponse / Bonne réponse » côte à côte, ligne
     par ligne. Une ligne juste se fond en une seule case verte ; une ligne
     fausse dit pourquoi (inversé avec le n°…, à mettre en n°…, geste à ne
     pas faire, oublié, rien). Un tableau dans steps = gestes à ordre libre.
   - live(steps, trace) : pour les jeux où l'on enchaîne les gestes en
     direct (boss, Sauvetage chrono, secours des aventures) : les gestes
     faits, ceux touchés trop tôt, où l'on s'est arrêté, les pièges.
   - multiTag / multiSum / multiList : questions à plusieurs réponses
     (bien cochée, oubliée, cochée à tort, bien laissée).
   - qcm(you, right) : « Ta réponse ✗ / Bonne réponse ✓ » en deux lignes.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, esc = u.esc;


  const groupsOf = steps => (steps || []).map(g => [].concat(g));
  const sum = parts => `<div class="cx-sum" role="status">${parts.filter(p => p[1] > 0).map(([k, n, ic, key]) => `<span class="cx-chip ${k}">${AA.icon(ic)}${t(key, { n })}</span>`).join("")}</div>`;

  /* ---------- Ordre : diagnostic ligne par ligne ---------- */
  function orderDiag(steps, seq) {
    const G = groupsOf(steps), range = new Map(), right = [], free = [];
    let s0 = 0;
    G.forEach(g => { g.forEach(x => range.set(x, [s0, s0 + g.length - 1])); s0 += g.length; });
    const n = s0; seq = (seq || []).slice();
    /* Colonne « bonne réponse » : dans un groupe à ordre libre, on garde l'ordre choisi
       quand il est juste, et on complète avec les gestes du groupe qui manquent. */
    s0 = 0;
    G.forEach(g => {
      const e = s0 + g.length - 1, mine = new Set();
      for (let k = s0; k <= e; k++) if (g.includes(seq[k]) && !mine.has(seq[k])) { right[k] = seq[k]; mine.add(seq[k]); }
      const rest = g.filter(x => !mine.has(x));
      for (let k = s0; k <= e; k++) { if (right[k] == null) right[k] = rest.shift(); free[k] = g.length > 1; }
      s0 = e + 1;
    });
    const L = Math.max(n, seq.length), rows = [];
    const inR = (x, k) => { const r = range.get(x); return r && k >= r[0] && k <= r[1]; };
    const lab = x => { const r = range.get(x); return r[0] === r[1] ? String(r[0] + 1) : (r[0] + 1) + "–" + (r[1] + 1); };
    let good = 0, swaps = 0, moved = 0, traps = 0, missing = 0;
    for (let k = 0; k < L; k++) {
      const you = seq[k] != null ? seq[k] : null, ans = k < n ? right[k] : null, ok = you != null && you === ans;
      const row = { k, you, ans, ok, free: !!free[k], yt: null, at: null };
      if (ok) good++;
      else {
        if (you == null) row.yt = ["empty", t("cx.empty")];
        else if (!range.has(you)) { row.yt = ["trap", t("cx.trap")]; traps++; }
        else {
          const j = seq.findIndex((x, i) => i !== k && inR(x, k) && inR(you, i) && x !== right[i]);
          if (j >= 0) { row.yt = ["swap", t("cx.swap", { n: j + 1 })]; row.j = j; if (j > k) swaps++; }
          else { row.yt = ["move", t("cx.move", { n: lab(you) })]; moved++; }
        }
        if (ans != null) { const i = seq.indexOf(ans); if (i < 0) { row.at = ["miss", t("cx.miss")]; missing++; } else row.at = ["at", t("cx.at", { n: i + 1 })]; }
      }
      rows.push(row);
    }
    return { rows, n, good, swaps, moved, traps, missing, lab, range, ok: good === n && seq.length === n };
  }

  const tag = x => x ? `<em class="cx-tag ${x[0]}">${x[0] === "swap" ? AA.icon("transfer") : x[0] === "trap" ? AA.icon("x") : x[0] === "miss" ? AA.icon("doubt") : ""}${esc(x[1])}</em>` : "";
  const sr = k => `<span class="sr-only">${t(k)} : </span>`;
  function order(steps, seq, opts) {
    opts = opts || {}; const D = orderDiag(steps, seq);
    const head = D.ok ? `<div class="cx-sum ok" role="status"><span class="cx-chip ok">${AA.icon("check")}${t("cx.allOk")}</span></div>`
      : sum([["ok", D.good, "check", "cx.sOk"], ["move", D.rows.filter(r => r.yt && (r.yt[0] === "swap" || r.yt[0] === "move")).length, "transfer", "cx.sMove"], ["trap", D.traps, "x", "cx.sTrap"], ["miss", D.missing, "doubt", "cx.sMiss"]]);
    /* 2.48.7 : une seule liste verticale = le BON ordre ; à droite, la place où tu avais mis chaque étape. */
    const good = D.rows.filter(r => r.ans != null), extra = D.rows.filter(r => r.yt && r.yt[0] === "trap");
    const rows = good.map(r => {
      const fr = r.free ? `<em class="cx-tag free">${t("cx.free")}</em>` : "";
      if (r.ok) return `<li class="cx-r ok ${r.free ? "free" : ""}"><b class="cx-n">${AA.icon("check")}</b><div class="cx-c"><span class="cx-t">${esc(r.ans)}${fr}</span></div></li>`;
      const w = r.at && r.at[0] === "miss" ? `<em class="cx-tag miss">${AA.icon("doubt")}${t("cx.miss")}</em>` : `<em class="cx-tag swap">${AA.icon("transfer")}${t("cx.mine", { n: (D.rows.findIndex(x => x.you === r.ans) + 1) })}</em>`;
      return `<li class="cx-r bad ${r.free ? "free" : ""}"><b class="cx-n">${r.k + 1}</b><div class="cx-c ans ${r.at ? r.at[0] : ""}"><span class="cx-t">${esc(r.ans)}${fr}</span>${w}</div></li>`;
    }).join("");
    const pairs = D.rows.filter(r => r.j != null && r.j > r.k).map(r => `n°${r.k + 1} ↔ n°${r.j + 1}`);
    const why = !D.ok && pairs.length && !D.traps && !D.missing && pairs.length <= 2 ? `<p class="cx-why">${AA.icon("transfer")}${t("cx.why", { p: pairs.join(", ") })}</p>` : "";
    /* 2.7x : « Ton ordre » (ce que tu as fait, geste par geste) puis « Bon ordre ». */
    const mine = D.ok ? "" : `<p class="cx-hd2 you"><span>${AA.icon("user")} ${t("cx.yourOrder")}</span></p>
      <ol class="cx-you">${D.rows.filter(r => r.you != null).map(r => {
        const st = r.ok ? "ok" : !D.range.has(r.you) ? "trap" : "move";
        const msg = r.ok ? t("cx.youOk") : st === "trap" ? t("cx.youTrap") : t("cx.youMove", { n: D.lab(r.you) });
        return `<li class="cx-y ${st}"><b class="cx-n">${r.k + 1}</b><div class="cx-c"><span class="cx-t">${esc(r.you)}</span><em class="cx-tag ${st === "ok" ? "okt" : st}">${st === "ok" ? AA.icon("check") : st === "trap" ? AA.icon("x") : AA.icon("transfer")}${esc(msg)}</em></div></li>`;
      }).join("")}</ol>`;
    const ex = extra.length ? `<div class="cx-traps"><b>${AA.icon("x")} ${t("cx.extra", { n: extra.length })}</b>${extra.map(r => `<span class="cx-trapit">${esc(r.you)}</span>`).join("")}</div>` : "";
    return `<div class="cx-ord ${opts.compact ? "compact" : ""}">${head}${why}${mine}
      ${D.ok ? "" : `<p class="cx-hd2"><span>${AA.icon("check")} ${t("cx.goodOrder")}</span></p>`}
      <ol class="cx-rows ${D.ok ? "allok" : ""}">${rows}</ol>${ex}</div>`;
  }

  /* ---------- Enchaînement en direct ----------
     trace = { done: [textes faits], early: { texte: nb de touches trop tôt }, traps: [pièges touchés], stop: bool } */
  function live(steps, tr, opts) {
    opts = opts || {}; tr = tr || {};
    const done = new Set(tr.done || []), early = tr.early || {}, G = groupsOf(steps);
    let stopAt = G.findIndex(g => !g.every(x => done.has(x)));
    const lis = G.map((g, i) => {
      const isDone = g.every(x => done.has(x)), nE = g.reduce((a, x) => a + (early[x] || 0), 0);
      const st = isDone ? "done" : i === stopAt && tr.stop !== false ? "stop" : "todo";
      const tags = [];
      if (nE) tags.push(["early", t("cx.lEarly", { n: nE })]);
      if (st === "stop") tags.push(["stop", t("cx.lStop")]); else if (st === "todo") tags.push(["todo", t("cx.lTodo")]);
      return `<li class="cx-l ${st} ${nE ? "early" : ""}"><b class="cx-n">${isDone ? AA.icon("check") : i + 1}</b><span class="cx-t">${g.map(x => `<span class="${done.has(x) || isDone ? "" : "nd"}">${esc(x)}</span>`).join(` <i>+</i> `)}${g.length > 1 ? `<em class="cx-tag free">${t("cx.free")}</em>` : ""}${tags.map(x => `<em class="cx-tag ${x[0]}">${x[0] === "early" ? AA.icon("timer") : ""}${esc(x[1])}</em>`).join("")}</span></li>`;
    }).join("");
    const traps = (tr.traps || []).filter(Boolean);
    return `<div class="cx-live-w ${opts.compact ? "compact" : ""}">${opts.title === false ? "" : `<p class="eyebrow">${t("cx.liveT")}</p>`}
      <ol class="cx-live">${lis}</ol>
      ${traps.length ? `<div class="cx-traps"><b>${AA.icon("x")} ${t("cx.lTraps", { n: traps.length })}</b>${traps.map(x => `<span class="cx-trapit">${esc(x)}</span>`).join("")}</div>` : ""}</div>`;
  }

  /* ---------- Plusieurs réponses ---------- */
  const mState = (isGood, on) => isGood ? (on ? "good" : "miss") : on ? "wrong" : "skip";
  const MT = { good: "cx.mGood", miss: "cx.mMiss", wrong: "cx.mWrong", skip: "cx.mSkip" };
  const multiTag = st => `<em class="cx-tag m-${st}">${t(MT[st])}</em>`;
  const multiSum = (okIdx, sel) => {
    const good = new Set(okIdx), s = new Set(sel || []);
    const g = okIdx.filter(i => s.has(i)).length, m = okIdx.length - g, w = [...s].filter(i => !good.has(i)).length;
    return sum([["ok", g, "check", "cx.smGood"], ["miss", m, "doubt", "cx.smMiss"], ["trap", w, "x", "cx.smWrong"]]);
  };
  /* Liste compacte (revue de fin de série). */
  const multiList = (opts, okIdx, sel) => {
    const good = new Set(okIdx), s = new Set(sel || []);
    return `<ul class="cx-mlist">${opts.map((o, i) => { const st = mState(good.has(i), s.has(i)); return `<li class="m-${st}">${AA.icon(st === "good" || st === "miss" ? "check" : "x")}<span>${esc(o)}</span>${st === "skip" ? "" : multiTag(st)}</li>`; }).join("")}</ul>`;
  };

  /* ---------- QCM : deux lignes nettes ---------- */
  const qcm = (you, right, dk) => `<span class="cx-qcm">${dk ? `<span class="cx-qy dk">${AA.icon("doubt")}<span>${t("quiz.dkYours")}</span></span>`
    : you != null && you !== right ? `<span class="cx-qy">${AA.icon("x")}<span><small>${t("cx.qYou")}</small>${you}</span></span>` : ""}<span class="cx-qr">${AA.icon("check")}<span><small>${t("cx.qRight")}</small>${right}</span></span></span>`;
  const qTag = k => `<em class="cx-tag q-${k}">${t(k === "you" ? "cx.tagYou" : "cx.tagRight")}</em>`;

  AA.fix = { orderDiag, order, live, mState, multiTag, multiSum, multiList, qcm, qTag };

  /* ---------- Revue de fin de série (quiz, brevet blanc, procédures) ---------- */
  const Q = AA.quiz;
  if (Q) Q.rvBody = a => {
    const q = a.q;
    if (q.steps && Array.isArray(a.seq)) return a.ok ? `<span class="small cx-rvok">${AA.icon("check")} ${t("cx.allOk")}</span>` : order(q.steps, a.seq, { compact: true });
    if (q.type === "multi" && Array.isArray(q.opts)) return a.ok ? `<span class="small cx-rvok">${AA.icon("check")} ${esc(q.ok.map(i => q.opts[i]).join(" · "))}</span>` : `${multiSum(q.ok, a.sel)}${multiList(q.opts, q.ok, a.sel)}`;
    if (a.ok) return `<span class="small cx-rvok">${AA.icon("check")} ${Q.yours(a)}</span>`;
    return `<span class="small">${qcm(a.picked < 0 ? null : Q.yours(a), esc(q.c[q.a]), a.picked < 0)}</span>`;
  };
})();
