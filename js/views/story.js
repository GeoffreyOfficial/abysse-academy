/* =====================================================================
   Abysse Academy · mode aventure (moteur 2.14 « wahou »)
   Liste des aventures (#/story), groupées par niveau, et lecture d'une
   aventure (#/story/<id>).

   Déroulé d'une aventure :
   1. Briefing (ordre de plongée) : profil prévu, palanquée, phases, choix
      du mode : Exploration (sans chrono) ou Expert (chrono, 3 vies, rang
      Légendaire possible).
   2. Scènes : la mer en coupe (plongeur à sa profondeur, profil réel qui
      se dessine, limite du jour, alarme en cas d'incident), ordinateur,
      manomètre (si l'aventure donne l'air), jauge de sécurité, phases
      (préparation, mise à l'eau, descente, fond, remontée, surface).
      Les réponses sont mélangées : leur place ne trahit rien.
   3. Débrief : profil prévu contre profil réel, erreurs numérotées et
      expliquées (ton choix, le bon choix, pourquoi), rang de couleur 2.13.

   Règles de jeu :
   - Bon choix du premier coup = 1 point ; étoiles = points / décisions.
   - Mauvais choix sans « go » : explication puis on réessaie.
   - Mauvais choix avec « go » : on voit la conséquence (scène suivante),
     qui peut se rattraper… ou finir mal (end:true, bad:true, why, retry).
   - Scène de calcul (calc: { a, tol, unit, e, m, go, hint }) : on tape le
     résultat ; juste ou faux, l'explication s'affiche puis on continue.
   - Sécurité : 100 au départ, −15 par première erreur sur une scène (−25
     si l'erreur a une conséquence), −10 pour un calcul faux.
   - Expert : 30 s par décision (75 s pour un calcul), 3 vies ; une
     première erreur ou un temps écoulé coûte une vie ; à 0, le DP
     interrompt la plongée.
   - Chaque première décision nourrit le tuteur (maîtrise par notion).
   Champs d'une aventure : id, world, role, icon, title, sub, unlock, start,
   cast, nodes, lim (profondeur limite du jour, facultatif).
   Champs d'une scène : depth, scene, who, text, q, choices | calc, alt,
   air (bar au manomètre, facultatif), ph (phase forcée, facultatif),
   inc (incident sur le chemin principal : alarme, phase « Incident »).
   Une fin : end, title, text, learn (liste), bad, why, retry.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, G = AA.game, C = AA.content, fx = AA.fx, ui = AA.ui, esc = u.esc;
  const open = s => !s.unlock || AA.S.unlockAll || G.met(s.unlock);
  const reduced = () => (AA.a11y && AA.a11y.reduced ? AA.a11y.reduced() : false);
  const okGo = n => n.calc ? n.calc.go : ((n.choices || []).find(c => c.ok) || {}).go;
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
  const phaseOf = (s, id) => { const n = s.nodes[id] || {}; return n.ph || (n.alt || n.inc ? "inc" : phases(s).map[id] || ((n.depth || 0) > 0 ? "fond" : "surf")); };

  /* ---------- Hasard reproductible (ordre des réponses) ---------- */
  const hash = str => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rnd = seed => () => { seed = (seed + 0x6D2B79F5) >>> 0; let x = seed; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  const order = (n, key) => { const r = rnd(hash(key)), a = n.choices.map((_, i) => i); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- La mer en coupe (SVG) ---------- */
  const W = 360, H = 176, SY = 32, BOT = 150;
  const fmt = x => (Math.round(x * 10) / 10).toString();
  function stage(s, c, n, mode) {
    const Dmax = Math.max(10, maxDepth(s), s.lim || 0) * 1.1, Y = d => SY + Math.min(1.04, d / Dmax) * (BOT - SY);
    const P = mainPath(s), trail = (c && c.trail) || [], N = Math.max(P.length, trail.length + (mode === "deb" ? 0 : 1), 2);
    const step = Math.min(40, 286 / N), X = i => 52 + i * step;
    const r = rnd(hash(s.id)), sea = [];
    /* fond : côte à gauche, puis fond irrégulier sous la profondeur maxi */
    let bed = `M0 ${SY + 14}`;
    for (let x = 0; x <= W; x += 18) { const y = x < 40 ? SY + 14 + x / 40 * (Y(Dmax) - SY - 4) : Y(Dmax) + 4 + r() * 9; bed += ` L${x} ${fmt(y)}`; }
    bed += ` L${W} ${H} L0 ${H}Z`;
    for (let i = 0; i < 7; i++) { const x = 60 + r() * 290, y = Y(Dmax) + 8, h = 10 + r() * 14; sea.push(`<path class="aw-weed" style="animation-delay:-${fmt(r() * 4)}s" d="M${fmt(x)} ${fmt(y)} q${fmt(-3 + r() * 6)} ${fmt(-h / 2)} 0 ${fmt(-h)}"/>`); }
    for (let i = 0; i < 4; i++) sea.push(`<ellipse class="aw-rock" cx="${fmt(50 + r() * 300)}" cy="${fmt(Y(Dmax) + 12)}" rx="${fmt(8 + r() * 14)}" ry="${fmt(4 + r() * 5)}"/>`);
    const fish = [0, 1, 2].map(i => `<g class="aw-fish f${i}" style="--fy:${fmt(SY + 20 + r() * (BOT - SY - 30))}px"><path d="M0 0 q6 -4 12 0 q-6 4 -12 0z M12 0 l5 -3 v6z"/></g>`).join("");
    /* profil prévu (pointillés), limite du jour */
    const plan = mode !== "play" ? `<path class="aw-plan" d="M${X(0)} ${Y(0)} ${P.map((id, i) => `L${fmt(X(i))} ${fmt(Y(s.nodes[id].depth || 0))}`).join(" ")} L${fmt(X(P.length))} ${Y(0)}"/>` : "";
    const lim = s.lim ? `<g class="aw-lim ${n && (n.depth || 0) > s.lim ? "over" : ""}"><line x1="30" x2="${W}" y1="${fmt(Y(s.lim))}" y2="${fmt(Y(s.lim))}"/><text x="${W - 4}" y="${fmt(Y(s.lim) - 3)}" text-anchor="end">${esc(t("aw.lim", { m: s.lim }))}</text></g>` : "";
    /* profil réel et repères des décisions */
    const pts = trail.map((p, i) => [X(i), Y(p.d)]);
    const headD = mode === "deb" ? 0 : (n ? n.depth || 0 : 0), head = mode === "brief" ? [X(0) - 18, Y(0)] : mode === "deb" ? [X(trail.length), Y(0)] : [X(trail.length), Y(headD)];
    const line = [[X(0) - 18, Y(0)]].concat(pts, [head]);
    const real = mode === "brief" ? "" : `<path class="aw-real" d="${line.map((p, i) => (i ? "L" : "M") + fmt(p[0]) + " " + fmt(p[1])).join(" ")}"/>`;
    let k = 0;
    const marks = mode === "brief" ? "" : trail.map((p, i) => { const bad = !p.r, num = bad ? ++k : 0; return `<g class="aw-mk ${bad ? "bad" : "ok"} ${p.a ? "alt" : ""}"><circle cx="${fmt(pts[i][0])}" cy="${fmt(pts[i][1])}" r="${mode === "deb" && bad ? 6.5 : 3.6}"/>${mode === "deb" && bad ? `<text x="${fmt(pts[i][0])}" y="${fmt(pts[i][1] + 3)}" text-anchor="middle">${num}</text>` : ""}</g>`; }).join("");
    /* repères de profondeur */
    const tk = [0, Math.round(Dmax / 2.2), Math.round(Dmax / 1.1)].map(d => `<text class="aw-tk" x="4" y="${fmt(Y(d) + 3)}">${d ? "−" + d : "0"}</text><line class="aw-tkl" x1="22" x2="28" y1="${fmt(Y(d))}" y2="${fmt(Y(d))}"/>`).join("");
    /* gardien qui rôde (quêtes des boss) */
    let boss = "";
    if (/^boss-/.test(s.id) && AA.games && AA.games.final) {
      const fd = AA.games.final(s.world), prog = mode === "deb" ? 1 : Math.min(1, trail.length / Math.max(1, P.length));
      if (fd) boss = `<g class="aw-boss" style="opacity:${fmt(.12 + prog * .55)};--glow:${fd.glow || "#5CE1E6"}">${AA.creature(fd.shape, fd.colors, "aw-cr").replace("<svg ", `<svg x="${W - 96}" y="${fmt(Y(Dmax) - 50)}" width="92" height="62" `)}</g>`;
    }
    const diver = `<g class="aw-diver ${mode === "deb" ? "end" : ""}" data-x="${fmt(head[0])}" data-y="${fmt(head[1])}" style="transform:translate(${fmt(head[0])}px,${fmt(head[1])}px)">
        <g class="aw-dv"><g transform="scale(1.3)">${(headD || mode === "play") ? `<g class="aw-bub"><circle cx="20" cy="-6" r="1.6"/><circle cx="22" cy="-12" r="2.2"/><circle cx="19" cy="-19" r="1.3"/></g>` : ""}
        <path class="aw-fin" d="M-20 -1 L-33 -6 L-34 4 Z"/><path d="M-21 0 L-9 0" stroke="#1d212b" stroke-width="4.5" stroke-linecap="round"/>
        <rect x="-12" y="-9.5" width="21" height="5" rx="2.5" fill="#F2C230"/><ellipse cx="1" cy="0" rx="13" ry="5" fill="#1d212b"/><path d="M-3 -4.5 h10 v9 h-10z" fill="#1f5f8b" opacity=".9"/>
        <circle cx="15" cy="-1.5" r="4.6" fill="#1d212b"/><rect x="16.5" y="-4.6" width="4.6" height="4" rx="1.2" fill="#9FE3FF" stroke="#2a2f38" stroke-width=".8"/><circle cx="18.5" cy="2.6" r="1.6" fill="#3d434d"/></g></g></g>`;
    const boat = `<g transform="translate(${fmt(X(0) - 30)} ${SY - 9})"><g class="aw-boat"><path d="M0 6 h46 l-6 8 h-34z" fill="#F4F7F9" stroke="#2a3a46" stroke-width="1"/><rect x="14" y="0" width="16" height="6" rx="1.5" fill="#E9EEF2" stroke="#2a3a46" stroke-width="1"/><path d="M36 6 v-12" stroke="#2a3a46" stroke-width="1"/><path d="M36 -6 l8 3 -8 3z" fill="#D9472B"/>${s.flag !== false ? `<path d="M6 6 v-10 h7 v5 h-7" fill="#E5322D" stroke="#fff" stroke-width=".8"/><path d="M6.5 -3.5 l6 4" stroke="#fff" stroke-width="1.2"/>` : ""}</g></g>`;
    return `<div class="aw-stage ${n && (n.alt || n.inc) ? "alt" : ""} m-${mode}" aria-hidden="true"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="awSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2EC1DC"/><stop offset=".45" stop-color="#127AA6"/><stop offset="1" stop-color="#031B36"/></linearGradient>
      <linearGradient id="awSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7DD3F0"/><stop offset="1" stop-color="#D8F4FB"/></linearGradient>
      <linearGradient id="awRay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
      <rect width="${W}" height="${SY}" fill="url(#awSky)"/><circle class="aw-sun" cx="${W - 40}" cy="12" r="7"/>
      <rect y="${SY}" width="${W}" height="${H - SY}" fill="url(#awSea)"/>
      <g class="aw-rays"><path d="M90 ${SY} l40 0 l-60 ${BOT - SY} l-30 0z"/><path d="M190 ${SY} l26 0 l-24 ${BOT - SY} l-34 0z"/><path d="M280 ${SY} l30 0 l10 ${BOT - SY} l-34 0z"/></g>
      ${fish}<path class="aw-bed" d="${bed}"/>${sea.join("")}${boss}
      <path class="aw-wave" d="M-40 ${SY} q10 -4 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 v4 h-440z"/>
      ${boat}${tk}${lim}${plan}${real}${marks}${diver}
      ${n && (n.alt || n.inc) ? `<rect class="aw-alarm" width="${W}" height="${H}"/>` : ""}</svg>
      ${n && (n.alt || n.inc) ? `<span class="aw-inc">${AA.icon("bolt")} ${t("aw.inc")}</span>` : ""}</div>`;
  }

  /* ---------- Ordinateur, manomètre, sécurité, vies ---------- */
  const airAt = (s, c, n) => { if (n && n.air != null) return n.air; const L = (c.trail || []).filter(p => p.air != null); return L.length ? L[L.length - 1].air : Object.values(s.nodes).some(x => x.air != null) ? (s.air0 || 200) : null; };
  function hud(s, c, n) {
    const d = n.depth || 0, mx = Math.max(d, ...(c.trail || []).map(p => p.d)), air = airAt(s, c, n), sec = c.sec, ex = c.mode === "expert";
    const secK = sec >= 70 ? "ok" : sec >= 40 ? "mid" : "low";
    return `<div class="aw-hud" role="group" aria-label="${t("aw.hud")}">
      <div class="aw-pc"><span><small>${t("aw.prof")}</small><b>${d}</b><i>m</i></span><span><small>${t("aw.max")}</small><b>${mx}</b><i>m</i></span></div>
      ${air != null ? `<div class="aw-air ${air <= 50 ? "low" : ""}"><small>${t("aw.air")}</small><b>${air}</b><i>bar</i><span class="aw-gauge"><i style="width:${Math.max(0, Math.min(100, air / 2))}%"></i></span></div>` : ""}
      <div class="aw-sec ${secK}"><small>${t("aw.sec")}</small><b>${sec}</b><span class="aw-gauge"><i style="width:${sec}%"></i></span></div>
      ${ex ? `<div class="aw-lives" aria-label="${t("aw.livesA", { n: c.lives })}"><small>${t("aw.lives")}</small><span>${[0, 1, 2].map(i => `<i class="${i < c.lives ? "on" : ""}">${AA.icon("heart")}</i>`).join("")}</span></div>` : ""}
    </div>`;
  }
  const phaseBar = (s, c) => {
    const L = phases(s).list; if (L.length < 2) return "";
    const cur = phaseOf(s, c.node), idx = L.indexOf(cur), done = new Set((c.trail || []).map(p => p.ph));
    return `<ol class="aw-ph" aria-label="${t("aw.phases")}">${L.map((p, i) => `<li class="${p === cur ? "cur" : (idx >= 0 ? i < idx : done.has(p)) ? "done" : ""}">${t("aw.ph." + p)}</li>`).join("")}${cur === "inc" ? `<li class="cur inc">${t("aw.ph.inc")}</li>` : ""}</ol>`;
  };

  /* ---------- Liste ---------- */
  AA.view("story", {
    tab: "train",
    depth: args => { const c = AA.ctx.story; if (args[0] && c && c.id === args[0]) { const s = C.storyById[c.id]; return (s.nodes[c.node] || {}).depth || 0; } return 6; },
    immersive: false,
    render(el, [id]) {
      stopClock();
      if (id && C.storyById[id] && open(C.storyById[id])) return play(el, C.storyById[id]);
      const S = AA.S, done = C.stories.filter(s => (S.story[s.id] || {}).done).length;
      const card = s => {
        const ok = open(s), r = S.story[s.id] || {}, w = C.worldById[s.world] || {}, n = mainLen(s);
        return `<button class="card story-card ${ok ? "" : "off"} ${r.done ? "done" : ""}" data-s="${s.id}" ${ok ? `data-tq="story:${s.id}"` : ""} style="--wc:var(${w.color || "--primary"})" ${ok ? "" : "aria-disabled=\"true\""}>
            <span class="medal">${AA.icon(ok ? s.icon : "lock")}</span>
            <span class="grow"><span class="eyebrow">${esc(s.role || w.short || "")}${s.boss ? ` · ${t("story.bossChip")}` : ""}</span><b>${esc(s.title)}</b><span class="small muted">${ok ? esc(s.sub) : t("story.locked")}</span>
            ${r.done ? `<span class="row" style="margin-top:6px">${AA.stars(r.stars || 0)}<span class="xs muted">${t("story.best", { n: Math.min(r.best || 0, n), tot: n })}</span></span>` : r.node && r.node !== s.start ? `<span class="chip pri" style="margin-top:6px">${t("story.resume")}</span>` : `<span class="xs muted st-len">${t("story.len", { n })}${maxDepth(s) ? ` · −${maxDepth(s)} m` : ""}</span>`}</span>
            ${AA.icon("next")}</button>`;
      };
      const groups = C.worlds.map(w => ({ w, list: C.stories.filter(s => s.world === w.id) })).filter(g => g.list.length);
      el.innerHTML = `${ui.head(t("story.title"), "train")}<p class="muted">${t("story.intro")}</p>
        <div class="row st-sum"><span class="chip">${AA.icon("scroll")} ${t("story.count", { n: done, tot: C.stories.length })}</span></div>
        ${AA.tier ? `<div class="aw-key">${AA.tier.legend(["story"])}</div>` : ""}
        ${groups.map(g => `<h3 class="st-group" style="--wc:var(${g.w.color || "--primary"})"><span>${esc(g.w.title || g.w.short || g.w.id)}</span><span class="xs muted">${g.list.filter(s => (S.story[s.id] || {}).done).length}/${g.list.length}</span></h3>
          <div class="stack">${g.list.map(card).join("")}</div>`).join("")}`;
      if (AA.tier) AA.tier.deco(el);
      u.on(el, "click", "[data-s]", (e, b) => { const s = C.storyById[b.dataset.s]; if (!open(s)) { fx.sfx.bad(); fx.toast(t("story.lockedT"), t("story.locked"), "lock"); return; } fx.sfx.tap(); AA.router.go("story/" + s.id); });
    },
    leave() { stopClock(); }
  });

  /* Le tuteur apprend aussi des aventures : on lui passe la scène comme une question. */
  function feedTutor(s, id, n, ok) {
    try {
      if (!AA.tutor || !AA.tutor.note) return;
      if (n.calc) { if (!n.calc.m) return; AA.tutor.note({ id: "story:" + s.id + ":" + id, m: n.calc.m, q: (n.text || "") + " " + n.q, c: [String(n.calc.a).replace(".", ",") + " " + (n.calc.unit || "")], a: 0, e: n.calc.e }, ok); return; }
      const good = n.choices.find(c => c.ok) || {}, m = good.m || (n.choices.find(c => c.m) || {}).m;
      if (!m) return;
      AA.tutor.note({ id: "story:" + s.id + ":" + id, m, q: (n.text || "") + " " + n.q, c: [good.t], a: 0, e: good.e }, ok);
    } catch (e) { /* le tuteur est facultatif */ }
  }

  /* ---------- Chrono (mode Expert) ---------- */
  let clock = null;
  function stopClock() { if (clock) { clearInterval(clock); clock = null; } }

  /* État d'une partie : contexte de session (AA.ctx.story) + sauvegarde (S.story[id]). */
  const fresh = (s, mode) => ({ id: s.id, node: s.start, score: 0, made: 0, missed: {}, decided: {}, fb: null, steps: 0, trail: [], log: [], mode: mode || "explo", lives: LIVES, sec: 100, dl: {}, go: false });
  const persist = (rec, c) => { Object.assign(rec, { node: c.node, score: c.score, made: c.made, steps: c.steps, trail: c.trail, log: c.log, mode: c.mode, lives: c.lives, sec: c.sec, missed: c.missed, decided: c.decided }); AA.store.save(); };
  const wipe = rec => { ["score", "made", "steps", "trail", "log", "mode", "lives", "sec", "missed", "decided"].forEach(k => delete rec[k]); };
  const backTo = (trail, id) => { const i = trail.map(p => p.id).lastIndexOf(id); return i >= 0 ? trail.slice(0, i) : trail.filter(p => !p.end); };
  let head = null, lastKey = "";

  function play(el, s) {
    const S = AA.S, rec = S.story[s.id] || (S.story[s.id] = { node: s.start, tries: 0 });
    let c = AA.ctx.story;
    if (!c || c.id !== s.id) {
      c = AA.ctx.story = fresh(s, S.profile.awMode);
      if (!rec.done && s.nodes[rec.node] && rec.node !== s.start) Object.assign(c, { node: rec.node, score: rec.score || 0, made: rec.made || 0, steps: rec.steps || 0, trail: rec.trail || [], log: rec.log || [], mode: rec.mode || c.mode, lives: rec.lives != null ? rec.lives : LIVES, sec: rec.sec != null ? rec.sec : 100, missed: rec.missed || {}, decided: rec.decided || {}, go: true });
    }
    const n = s.nodes[c.node], w = C.worldById[s.world] || {}, total = mainLen(s);
    AA.scene.set(n.depth || 0);
    if (!c.go && c.node === s.start && !c.steps) return brief(el, s, c, rec);
    if (c.koPending && Date.now() - (c.koAt || 0) > 1300) { c.koPending = false; c.ko = true; }
    if (c.mode === "expert" && c.go && !c.lives && !c.koPending) c.ko = true;
    if (c.ko) return ko(el, s, c, rec);
    const learn = n.learn && n.learn.length ? `<div class="st-learn"><p class="eyebrow">${t("story.learn")}</p><ul>${n.learn.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>` : "";

    if (n.end && n.bad) {
      if (!c.savedBad) {
        c.savedBad = true; c.trail.push({ d: n.depth || 0, r: 1, end: 1, ph: "surf" });
        persist(rec, c); rec.node = n.retry && s.nodes[n.retry] ? n.retry : s.start; rec.trail = backTo(c.trail, n.retry); rec.steps = Math.min(rec.steps || 0, rec.trail.length); rec.bad = (rec.bad || 0) + 1; AA.store.save();
        if (AA.tier) AA.tier.note("story", s.id, Math.min(45, pctOf(c)));
        fx.sfx.bad(); fx.buzz([60, 40, 60]);
      }
      el.innerHTML = `${ui.head(esc(s.title), "story")}<section class="card result stack-lg story-end bad aw-end" style="--wc:var(${w.color || "--primary"})">
        <p class="eyebrow">${t("story.badEnd")}</p><h2>${esc(n.title)}</h2><div class="rstars">${[1, 2, 3].map(() => AA.star(false)).join("")}</div>
        <p>${esc(n.text)}</p>
        ${n.why ? `<div class="callout trap"><span class="eyebrow">${t("story.why")}</span><p>${esc(n.why)}</p></div>` : ""}${learn}
        ${debrief(s, c, false)}
        <div class="stack">${n.retry && s.nodes[n.retry] ? `<button class="btn block" id="stretry">${AA.icon("back")} ${t("story.retryFrom")}</button>` : ""}
        <button class="btn ${n.retry ? "ghost" : ""} block" id="replay">${AA.icon("refresh")} ${t("story.replay")}</button><a class="btn ghost block" href="#/story">${t("story.others")}</a></div></section>`;
      const rb = u.$("#stretry");
      if (rb) rb.onclick = () => {
        c.trail = backTo(c.trail, n.retry);
        c.node = n.retry; c.fb = null; c.savedBad = false; c.steps = Math.min(c.steps, c.trail.length); persist(rec, c); AA.router.go("story/" + s.id, undefined, true); window.scrollTo(0, 0);
      };
      u.$("#replay").onclick = () => { AA.ctx.story = null; rec.node = s.start; wipe(rec); AA.store.save(); AA.router.refresh(); };
      return;
    }
    if (n.end) {
      const stars = starsOf(c.score, c.made), p = pctOf(c);
      if (!c.saved) {
        c.saved = true; const first = !rec.done;
        if (!c.trail.length || !c.trail[c.trail.length - 1].end) c.trail.push({ d: n.depth || 0, r: 1, end: 1, ph: "surf" });
        c.tier = AA.tier ? AA.tier.note("story", s.id, p, { ex: c.mode === "expert" }) : null;
        Object.assign(rec, { done: u.today(), node: s.start, best: Math.max(rec.best || 0, c.score), stars: Math.max(rec.stars || 0, stars), tries: (rec.tries || 0) + 1 });
        if (c.mode === "expert") rec.expert = Math.max(rec.expert || 0, p);
        wipe(rec); AA.store.save(); if (first) G.addXp(s.xp || 60); fx.sfx.up(); fx.burst(innerWidth / 2, innerHeight * .4, 50, "rgba(255,200,87,.9)"); G.checkBadges();
        if (c.tier && c.tier.r === 5 && AA.epicSnd) AA.epicSnd.fanfare();
      }
      const T = AA.tier ? AA.tier.of("story", s.id) : null, now = c.tier || T;
      el.innerHTML = `${ui.head(esc(s.title), "story")}<section class="card result stack-lg story-end aw-end" style="--wc:var(${w.color || "--primary"})">
        <p class="eyebrow">${t("story.end")}</p><h2>${esc(n.title)}</h2>
        ${now ? `<div class="aw-medal tq tq-${now.k}"><span class="aw-medal-ic">${AA.icon(now.icon)}</span><b>${esc(now.label)}</b><span class="xs">${t("aw.pct", { p })}${c.mode === "expert" ? " · " + t("aw.mode.expert") : ""}</span>${now.r === 5 ? `<span class="tq-fx" aria-hidden="true"><i></i><i></i><i></i><i></i></span>` : ""}</div>` : ""}
        <div class="rstars">${[1, 2, 3].map(k => AA.star(k <= stars)).join("")}</div>
        <p>${esc(n.text)}</p>${debrief(s, c, true)}${learn}<p class="small muted">${t("story.score", { n: c.score, tot: c.made })}</p>
        ${p === 100 && c.mode !== "expert" ? `<p class="callout ok small aw-tryex">${AA.icon("trophy")} ${t("aw.tryEx")}</p>` : ""}
        <div class="stack">${n.boss && C.worldById[n.boss] && C.worldById[n.boss].boss ? `<a class="btn gold block st-boss" href="#/boss/${n.boss}">${AA.icon("swords")} ${t("story.toBoss", { name: esc(C.worldById[n.boss].boss.name) })}</a>` : ""}
        <button class="btn block" id="replay">${AA.icon("refresh")} ${t("story.replay")}</button>${c.mode !== "expert" ? `<button class="btn ghost block" id="awEx">${AA.icon("timer")} ${t("aw.replayEx")}</button>` : ""}<a class="btn ghost block" href="#/story">${t("story.others")}</a></div></section>`;
      u.$("#replay").onclick = () => { AA.ctx.story = null; rec.node = s.start; AA.router.refresh(); };
      const ex = u.$("#awEx"); if (ex) ex.onclick = () => { S.profile.awMode = "expert"; AA.ctx.story = Object.assign(fresh(s, "expert"), { go: true }); AA.store.save(); AA.router.refresh(); window.scrollTo(0, 0); };
      return;
    }

    /* ---------- Une scène ---------- */
    const fb = c.fb, stepN = c.steps + 1, ex = c.mode === "expert", key = s.id + ":" + c.node;
    c.phL = t("aw.ph." + phaseOf(s, c.node));
    const isCalc = !!n.calc, fch = fb && !fb.to && !isCalc ? n.choices[fb.i] : null, conseq = fch && !fb.ok && fch.go;
    const answered = fb && !fb.to && (fb.ok || conseq || isCalc);
    const who = n.who && s.cast ? s.cast[n.who] : "";
    if (ex && !answered && c.dl[c.node] == null) c.dl[c.node] = Date.now() + (isCalc ? CLOCK.calc : CLOCK.choice) * 1000;
    const timed = ex && !answered && c.dl[c.node] > 0;
    const ord = isCalc ? [] : order(n, key + ":" + (rec.tries || 0) + ":" + (rec.bad || 0));
    const choiceHtml = isCalc ? calcHtml(n, c, fb) : `<div class="stack story-choices">${ord.map((i, pos) => {
        const ch = n.choices[i], st = fb && !fb.to && fb.i === i ? (ch.ok ? "good" : "wrong") : fb && !fb.to && fb.ok && ch.ok ? "good" : "";
        const lock = fb && !fb.to && (fb.ok || conseq);
        return `<button class="choice st-choice ${st}" data-i="${i}" ${lock ? "disabled" : ""}><span class="k">${"ABCD"[pos]}</span><span>${esc(ch.t)}</span><span class="mk">${st ? AA.icon(st === "good" ? "check" : "x") : ""}</span></button>`;
      }).join("")}</div>`;
    let fbHtml = "";
    if (fb && fb.to) fbHtml = `<div class="feedback bad aw-to" role="status"><h4>${AA.icon("timer")} ${t("aw.toT")}</h4><p>${t("aw.toS")}</p></div>`;
    else if (fb && isCalc) {
      const k = n.calc;
      fbHtml = `<div class="feedback ${fb.ok ? "ok" : "bad"}" role="status"><h4>${fb.ok ? t("story.good") : t("aw.calcBad", { a: String(k.a).replace(".", ","), u: k.unit || "" })}</h4><p>${esc(k.e)}</p>
        ${k.m && C.byId[k.m] ? `<a class="small" href="#/lesson/${k.m}">${t("result.toLesson", { title: esc(C.moduleTitle(k.m)) })}</a>` : ""}</div>
        <button class="btn block" id="stnext" style="margin-top:var(--sp-3)">${t("story.continue")} ${AA.icon("next")}</button>`;
    } else if (fb) {
      fbHtml = `<div class="feedback ${fb.ok ? "ok" : "bad"}" role="status"><h4>${fb.ok ? t("story.good") : t("story.bad")}</h4><p>${esc(fch.e)}</p>
        ${fch.m && C.byId[fch.m] ? `<a class="small" href="#/lesson/${fch.m}">${t("result.toLesson", { title: esc(C.moduleTitle(fch.m)) })}</a>` : ""}</div>
        ${fb.ok ? `<button class="btn block" id="stnext" style="margin-top:var(--sp-3)">${t("story.continue")} ${AA.icon("next")}</button>`
          : conseq ? `<button class="btn warn block" id="stnext" style="margin-top:var(--sp-3)">${t("story.conseq")} ${AA.icon("next")}</button>` : `<p class="small muted center">${t("story.retry")}</p>`}`;
    }
    el.innerHTML = `<div class="pagehead"><a class="closebtn" href="#/story" aria-label="${t("nav.back")}">${AA.icon("back")}</a><span class="eyebrow grow">${esc(s.title)} · ${n.alt ? t("story.alt") : t("story.step", { n: Math.min(stepN, total), tot: total })}</span>
        <span class="chip">${AA.icon("gauge")} ${n.depth ? "−" + n.depth + " m" : t("story.surface")}</span>${AA.a11y.button("#stx", t("a11y.listen"))}</div>
      <div class="st-prog" aria-hidden="true"><i style="width:${Math.round(Math.min(1, c.steps / total) * 100)}%"></i></div>
      ${phaseBar(s, c)}
      <section class="story-scene aw ${n.alt || n.inc ? "alt" : ""}" style="--wc:var(${w.color || "--primary"})" id="stx">
        ${stage(s, c, n, "play")}
        ${hud(s, c, n)}
        ${timed ? `<div class="aw-clock" role="timer" aria-label="${t("aw.clockA")}"><i id="awClock"></i><b id="awSec"></b></div>` : ""}
        <p class="story-set">${esc(n.scene || "")}</p>
        ${n.text ? `<div class="story-say ${who ? "" : "narr"}">${who ? `<span class="eyebrow">${esc(who)}</span>` : ""}<p>${esc(n.text)}</p></div>` : ""}
        <h2 class="story-q">${isCalc ? `<span class="aw-calctag">${AA.icon("calc")} ${t("aw.calc")}</span> ` : ""}${esc(n.q)}</h2>
      </section>
      ${choiceHtml}${fbHtml}`;

    /* Le plongeur glisse de sa position précédente à la nouvelle. */
    const dv = u.$(".aw-diver", el);
    if (dv) {
      const x = +dv.dataset.x, y = +dv.dataset.y;
      if (head && head.sid === s.id && (head.x !== x || head.y !== y) && !reduced()) {
        dv.style.transition = "none"; dv.style.transform = `translate(${head.x}px,${head.y}px)`;
        dv.getBoundingClientRect(); requestAnimationFrame(() => { dv.style.transition = ""; dv.style.transform = `translate(${x}px,${y}px)`; });
      }
      head = { sid: s.id, x, y };
    }
    if (key !== lastKey) { lastKey = key; if ((n.alt || n.inc) && !fb) { fx.sfx.alarm(); fx.buzz([30, 60, 30]); } }

    /* Première décision sur cette scène : points, sécurité, vies, tuteur. */
    const decide = (ok, extra) => {
      const firstTry = !c.missed[c.node];
      if (!c.decided[c.node]) {
        c.decided[c.node] = true; c.made++; feedTutor(s, c.node, n, ok);
        const good = isCalc ? null : n.choices.find(x => x.ok);
        c.log.push(Object.assign({ id: c.node, q: n.q, sc: n.scene || "", ok, m: isCalc ? n.calc.m : (extra.m || (good || {}).m), good: isCalc ? String(n.calc.a).replace(".", ",") + " " + (n.calc.unit || "") : good.t, ge: isCalc ? n.calc.e : good.e }, extra));
      }
      if (ok) { if (firstTry) c.score++; return firstTry; }
      if (firstTry) {
        c.missed[c.node] = true;
        c.sec = Math.max(0, c.sec - (extra.to ? SEC.to : isCalc ? SEC.calc : SEC.miss + (extra.go ? SEC.conseq : 0)));
        if (ex) { c.lives = Math.max(0, c.lives - 1); if (!c.lives) { c.koPending = true; c.koAt = Date.now(); } }
        const st = u.$(".aw-stage", el); if (st && !reduced()) { st.classList.remove("hit"); st.getBoundingClientRect(); st.classList.add("hit"); }
      }
      return false;
    };
    const after = btn => {
      G.markDay(); persist(rec, c); AA.router.refresh();
      const f = u.$(".feedback"); if (f) f.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "nearest" });
      if (c.koPending) setTimeout(() => { if (AA.ctx.story === c && c.koPending) { c.koPending = false; c.ko = true; AA.router.refresh(); window.scrollTo(0, 0); } }, 1400);
    };

    u.$$(".st-choice", el).forEach(b => b.onclick = () => {
      const i = +b.dataset.i, ch = n.choices[i];
      if (c.fb && !c.fb.to && (c.fb.ok || n.choices[c.fb.i].go)) return;
      if (c.koPending) return;
      c.dl[c.node] = -1; stopClock();
      c.fb = { i, ok: !!ch.ok };
      const pts = decide(!!ch.ok, { pick: ch.t, e: ch.e, m: ch.m, go: !ch.ok && !!ch.go });
      if (ch.ok) { if (pts) G.addXp(10, b); fx.sfx.ok(); fx.burstAt(b, 16, "rgba(61,220,151,.85)"); }
      else { fx.sfx.bad(); fx.buzz([40, 40, 40]); }
      after(b);
    });
    const cf = u.$("#awCalc", el);
    if (cf && !(fb && !fb.to)) {
      const inp = u.$("#awNum", cf);
      if (!matchMedia("(pointer:coarse)").matches) setTimeout(() => { try { inp.focus({ preventScroll: true }); } catch (e) {} }, 60);
      cf.onsubmit = e => {
        e.preventDefault(); if (c.koPending) return;
        const v = AA.quiz && AA.quiz.numOf ? AA.quiz.numOf(inp.value) : parseFloat(String(inp.value).replace(",", "."));
        if (v == null || !isFinite(v)) { inp.classList.add("shake"); setTimeout(() => inp.classList.remove("shake"), 500); fx.toast(t("num.badT"), t("num.badS"), "calc"); return; }
        const k = n.calc, ok = Math.abs(v - k.a) <= (k.tol != null ? k.tol : Math.max(0.05, Math.abs(k.a) * 0.02));
        c.dl[c.node] = -1; stopClock();
        const typed = inp.value.trim();
        c.fb = { ok, typed };
        const pts = decide(ok, { pick: typed + " " + (k.unit || ""), e: "" });
        if (ok) { if (pts) G.addXp(15, u.$("#awCalcGo", cf)); fx.sfx.ok(); fx.burstAt(u.$("#awCalcGo", cf), 16, "rgba(61,220,151,.85)"); }
        else { fx.sfx.bad(); fx.buzz([40, 40, 40]); }
        after();
      };
    }
    const nx = u.$("#stnext");
    if (nx) {
      nx.focus({ preventScroll: true });
      nx.onclick = () => {
        if (c.koPending) return;
        const go = isCalc ? n.calc.go : n.choices[c.fb.i].go;
        c.trail.push({ id: c.node, d: n.depth || 0, r: c.missed[c.node] ? 0 : 1, a: n.alt ? 1 : 0, air: airAt(s, c, n), ph: phaseOf(s, c.node) });
        c.node = go || c.node; c.fb = null; c.steps++; persist(rec, c); AA.router.go("story/" + s.id, undefined, true); window.scrollTo(0, 0);
      };
    }
    /* Chrono : temps écoulé = erreur (et une vie), puis on choisit sans chrono. */
    if (timed) {
      const bar = u.$("#awClock", el), sec = u.$("#awSec", el), span = (isCalc ? CLOCK.calc : CLOCK.choice) * 1000;
      const tick = () => {
        if (AA.router.name !== "story" || AA.ctx.story !== c || !document.body.contains(bar)) return stopClock();
        const left = c.dl[c.node] - Date.now();
        bar.style.width = Math.max(0, left / span * 100) + "%"; bar.parentNode.classList.toggle("low", left < 8000); sec.textContent = Math.max(0, Math.ceil(left / 1000)) + " s";
        if (left <= 0) {
          stopClock(); c.dl[c.node] = -1; c.fb = { to: true };
          decide(false, { pick: t("aw.toPick"), e: t("aw.toS"), to: 1 });
          fx.sfx.alarm(); after();
        }
      };
      tick(); clock = setInterval(tick, 250);
    }
  }

  function calcHtml(n, c, fb) {
    const k = n.calc; fb = fb && !fb.to ? fb : null;
    return `<form class="numin aw-calc" id="awCalc" autocomplete="off"><label for="awNum" class="small">${t("aw.calcL")}</label>
      <div class="numrow"><input id="awNum" type="text" inputmode="decimal" enterkeyhint="done" spellcheck="false" placeholder="${t("num.ph")}" ${fb ? `disabled value="${esc(fb.typed || "")}"` : ""}>${k.unit ? `<span class="unit">${esc(k.unit)}</span>` : ""}</div>
      ${fb ? `<div class="numres ${fb.ok ? "good" : "wrong"}">${AA.icon(fb.ok ? "check" : "x")}<span>${t("num.yours")} <b>${esc(fb.typed || "")} ${esc(k.unit || "")}</b></span></div>` : `<button class="btn block" type="submit" id="awCalcGo">${AA.icon("check")} ${t("num.go")}</button>`}
      ${k.hint && !fb && c.mode !== "expert" ? `<details class="aw-hint"><summary>${AA.icon("bulb")} ${t("aw.hint")}</summary><p class="small">${esc(k.hint)}</p></details>` : ""}</form>`;
  }

  /* ---------- Briefing : l'ordre de plongée ---------- */
  function brief(el, s, c, rec) {
    const S = AA.S, w = C.worldById[s.world] || {}, P = mainPath(s), max = Math.max(0, ...P.map(id => s.nodes[id].depth || 0));
    const calcs = P.filter(id => s.nodes[id].calc).length, conseq = Object.values(s.nodes).filter(n => n.alt || (n.end && n.bad)).length;
    const cast = Object.values(s.cast || {}), T = AA.tier ? AA.tier.of("story", s.id) : null, mode = c.mode;
    const fact = (ic, k, v) => `<div class="aw-fact">${AA.icon(ic)}<span><small>${k}</small><b>${v}</b></span></div>`;
    el.innerHTML = `${ui.head(esc(s.title), "story")}
      <section class="card aw-brief" style="--wc:var(${w.color || "--primary"})">
        <p class="eyebrow">${AA.icon("plan")} ${t("aw.order")} · ${esc(s.role || w.short || "")}</p>
        <p class="small">${esc(s.sub || "")}</p>
        ${stage(s, c, s.nodes[s.start], "brief")}
        <div class="aw-facts">${fact("gauge", t("aw.fMax"), max ? "−" + max + " m" : t("story.surface"))}${s.lim ? fact("flag", t("aw.fLim"), s.lim + " m") : ""}${fact("target", t("aw.fDec"), P.length)}${calcs ? fact("calc", t("aw.fCalc"), calcs) : ""}${conseq ? fact("bolt", t("aw.fConseq"), conseq) : ""}</div>
        ${cast.length ? `<div class="aw-cast"><p class="eyebrow">${t("aw.cast")}</p><ul>${cast.map(x => `<li>${AA.icon("user")} ${esc(x)}</li>`).join("")}</ul></div>` : ""}
        ${phases(s).list.length > 1 ? `<ol class="aw-ph brief">${phases(s).list.map(p => `<li>${t("aw.ph." + p)}</li>`).join("")}</ol>` : ""}
        <p class="small muted">${t("aw.briefS")}</p>
        ${T && T.r ? `<p class="aw-best small">${t("aw.best")} <span class="tq-dot tq-${T.k}">${AA.icon(T.icon)}<span>${esc(T.label)}</span></span></p>` : ""}
      </section>
      <div class="aw-modes" role="radiogroup" aria-label="${t("aw.modeA")}">
        ${["explo", "expert"].map(m => `<button class="card aw-mode ${m === mode ? "on" : ""}" role="radio" aria-checked="${m === mode}" data-mode="${m}"><span class="medal">${AA.icon(m === "expert" ? "timer" : "compass")}</span><span class="grow"><b>${t("aw.mode." + m)}</b><span class="small muted">${t("aw.modeS." + m)}</span></span></button>`).join("")}
      </div>
      <button class="btn block gold" id="awGo">${AA.icon("dive")} ${t("aw.go")}</button>`;
    u.$$(".aw-mode", el).forEach(b => b.onclick = () => { c.mode = b.dataset.mode; S.profile.awMode = c.mode; AA.store.save(); fx.sfx.tap(); u.$$(".aw-mode", el).forEach(x => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-checked", on); }); });
    u.$("#awGo", el).onclick = () => { c.go = true; c.lives = LIVES; c.sec = 100; head = null; fx.sfx.flip(); persist(rec, c); rec.node = s.start; AA.store.save(); AA.router.refresh(); window.scrollTo(0, 0); };
  }

  /* ---------- Expert : plus de vies ---------- */
  function ko(el, s, c, rec) {
    const w = C.worldById[s.world] || {};
    if (!c.savedKo) { c.savedKo = true; if (AA.tier) AA.tier.note("story", s.id, Math.min(45, pctOf(c))); rec.node = s.start; rec.bad = (rec.bad || 0) + 1; wipe(rec); AA.store.save(); fx.sfx.bad(); if (AA.epicSnd) AA.epicSnd.defeat(); }
    el.innerHTML = `${ui.head(esc(s.title), "story")}<section class="card result stack-lg story-end bad aw-end aw-ko" style="--wc:var(${w.color || "--primary"})">
      <p class="eyebrow">${AA.icon("heart")} ${t("aw.koE")}</p><h2>${t("aw.koT")}</h2><p>${t("aw.koS")}</p>
      ${debrief(s, c, false)}
      <div class="stack"><button class="btn block" id="awAgain">${AA.icon("timer")} ${t("aw.koAgain")}</button><button class="btn ghost block" id="awExplo">${AA.icon("compass")} ${t("aw.koExplo")}</button><a class="btn ghost block" href="#/story">${t("story.others")}</a></div></section>`;
    const restart = m => { AA.S.profile.awMode = m; AA.ctx.story = Object.assign(fresh(s, m), { go: true }); head = null; AA.store.save(); AA.router.refresh(); window.scrollTo(0, 0); };
    u.$("#awAgain").onclick = () => restart("expert"); u.$("#awExplo").onclick = () => restart("explo");
  }

  /* ---------- Débrief : profil, chiffres, erreurs expliquées ---------- */
  function debrief(s, c, win) {
    const errs = (c.log || []).filter(x => !x.ok), mx = Math.max(0, ...(c.trail || []).map(p => p.d)), over = s.lim && mx > s.lim;
    const stat = (k, v, cls) => `<div class="aw-stat ${cls || ""}"><small>${k}</small><b>${v}</b></div>`;
    const air = (c.trail || []).filter(p => p.air != null).map(p => p.air).pop();
    return `<div class="aw-deb">
      <p class="eyebrow">${AA.icon("chart")} ${t("aw.debT")}</p>
      ${stage(s, c, null, "deb")}
      <p class="xs muted aw-legend"><span class="aw-lg-plan"></span>${t("aw.lgPlan")} <span class="aw-lg-real"></span>${t("aw.lgReal")} <span class="aw-lg-bad">1</span>${t("aw.lgBad")}</p>
      <div class="aw-stats">${stat(t("aw.sFirst"), `${c.score}/${c.made}`)}${stat(t("aw.max"), mx + " m", over ? "bad" : "")}${stat(t("aw.sec"), c.sec, c.sec < 40 ? "bad" : c.sec >= 70 ? "ok" : "")}${air != null ? stat(t("aw.air"), air + " bar", air < 50 ? "bad" : "") : ""}${c.mode === "expert" ? stat(t("aw.lives"), c.lives + "/" + LIVES) : ""}</div>
      ${over ? `<p class="callout warn small">${t("aw.over", { m: mx, l: s.lim })}</p>` : ""}
      ${errs.length ? `<div class="aw-errs"><p class="eyebrow">${t("aw.errT", { n: errs.length })}</p><ol>${errs.map(x => `<li>${x.sc ? `<span class="xs muted aw-esc">${esc(x.sc)}</span>` : ""}<b class="aw-eq">${esc(x.q)}</b>
          <span class="aw-ey">${AA.icon("x")} ${t("aw.yours")} ${esc(x.pick || "")}</span>${x.e ? `<span class="small aw-ee">${esc(x.e)}</span>` : ""}
          <span class="aw-eg">${AA.icon("check")} ${t("aw.right")} ${esc(x.good || "")}</span>${x.ge ? `<span class="small aw-ee">${esc(x.ge)}</span>` : ""}
          ${x.m && C.byId[x.m] ? `<a class="small" href="#/lesson/${x.m}">${t("result.toLesson", { title: esc(C.moduleTitle(x.m)) })}</a>` : ""}</li>`).join("")}</ol></div>`
        : win ? `<p class="callout ok small aw-perfect">${AA.icon("star")} ${t("aw.perfect")}</p>` : ""}
    </div>`;
  }

  AA.story = { mainPath, phases, phaseOf, stage };
})();
