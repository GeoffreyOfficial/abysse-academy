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

  /* ---------- La mer en coupe (SVG) ---------- */
  /* 2.15.3 : la hauteur reste fixe (176), la largeur W suit la forme réelle du
     cadre (fit) : la scène remplit toujours tout le cadre, sans bande vide ni
     texte rogné, du téléphone au grand écran. */
  const H = 176, SY = 32, BOT = 150;
  let W = 360;
  const LASTW = {};
  const fmt = x => (Math.round(x * 10) / 10).toString();
  /* Marge des textes : le décor est zoomé de 7 % (parallaxe), rien ne doit tomber dans la partie rognée. */
  const PAD = () => Math.ceil(W * .035) + 6;
  const STG = new Map(); let stgN = 0;
  /* Recalcule la largeur de chaque scène selon la forme réelle de son cadre. */
  function fit(root, quiet) {
    if (!root) return;
    root.querySelectorAll(".aw-stage[data-k]").forEach(st => {
      const bw = st.offsetWidth, bh = st.offsetHeight; if (bw < 40 || bh < 20) return;
      const w = Math.max(220, Math.min(1600, Math.round(bw / bh * H))), a = STG.get(st.dataset.k);
      if (!a) return; LASTW[a[3]] = w;
      if (Math.abs(w - +st.dataset.w) < 3) return;
      const tmp = document.createElement("div"); tmp.innerHTML = stage(a[0], a[1], a[2], a[3], w);
      const ns = tmp.firstElementChild, ob = st.querySelector("svg.x3-back"), nb = ns && ns.querySelector("svg.x3-back");
      if (!ob || !nb) return;
      if (quiet) nb.style.animation = "none";
      ob.replaceWith(nb); st.dataset.k = ns.dataset.k; st.dataset.w = ns.dataset.w;
    });
  }
  addEventListener("resize", u.debounce(() => { if (AA.router && AA.router.name === "story") { const v = document.getElementById("view"); if (v && !v.querySelector(".aw-stage.live")) fit(v, true); } }, 160));
  /* 2.15.3 : le plongeur a des bras, et sa posture suit la plongée.
     Points épaule → coude → main (repère du plongeur, tête vers la droite). */
  const POSE = {
    swim: { rot: 0, far: [7, 1, 11, 6, 16, 6], near: [9, 2, 13, 7, 18, 6], sw: [0, -9] },
    down: { rot: 14, far: [7, 0, 10, -4, 7, -9], near: [9, 2, 14, 6, 18.6, 1.2] },
    up: { rot: -22, far: [7, 1, 12, 5, 17, 5], near: [8, 0, 11, -7, 9, -13], hose: 1 },
    stop: { rot: 0, far: [7, 1, 12, 7, 17, 8], near: [9, 2, 14, 8, 20, 8.5], sw: [-6, 8] },
    surf: { rot: -12, far: [7, 1, 12, 6, 17, 5], near: [9, 0, 13, -8, 16, -14], sw: [0, 22] },
    panic: { rot: -30, far: [7, 0, 6, -8, 10, -14], near: [9, 0, 14, -7, 13, -14], sw: [-14, 14], fast: 1 }
  };
  const arm = (P, col, anim, fast, sw) => {
    const [sx, sy, ex, ey, hx, hy] = P;
    const a = anim && sw ? `<animateTransform attributeName="transform" type="rotate" values="${sw[0]} ${sx} ${sy};${sw[1]} ${sx} ${sy};${sw[0]} ${sx} ${sy}" dur="${fast ? ".55" : "1.8"}s" repeatCount="indefinite"/>` : "";
    return `<g class="aw-arm">${a}<path d="M${sx} ${sy} L${ex} ${ey} L${hx} ${hy}" fill="none" stroke="${col}" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${hx}" cy="${hy}" r="1.35" fill="${col === "#12151c" ? col : "#333a46"}"/></g>`;
  };
  function diverBody(pose, tank, anim) {
    const P = POSE[pose] || POSE.swim, suit = "#1d212b";
    return `<g class="aw-pose p-${pose}" transform="rotate(${P.rot})">
        ${arm(P.far, "#12151c", anim, P.fast, P.fast ? P.sw : null)}
        <path class="aw-fin" d="M-20 -1 L-33 -6 L-34 4 Z"${tank !== "#F2C230" ? ` style="fill:#FFB020"` : ""}/><path d="M-21 0 L-9 0" stroke="${suit}" stroke-width="4.5" stroke-linecap="round"/>
        <rect x="-12" y="-9.5" width="21" height="5" rx="2.5" fill="${tank}"/><ellipse cx="1" cy="0" rx="13" ry="5" fill="${suit}"/><path d="M-3 -4.5 h10 v9 h-10z" fill="#1f5f8b" opacity=".9"/>
        ${P.hose ? `<path d="M5 -5 Q4 -11 ${P.near[4]} ${P.near[5]}" fill="none" stroke="#5a616c" stroke-width="1.1"/>` : ""}
        <circle cx="15" cy="-1.5" r="4.6" fill="${suit}"/><rect x="16.5" y="-4.6" width="4.6" height="4" rx="1.2" fill="#9FE3FF" stroke="#2a2f38" stroke-width=".8"/><circle cx="18.5" cy="2.6" r="1.6" fill="#3d434d"/>
        ${arm(P.near, "#252a35", anim, P.fast, P.sw)}</g>`;
  }
  /* 2.15 : chaque site a sa lumière, ses couleurs et son décor. */
  const PAL = {
    mer: { sky: ["#7DD3F0", "#D8F4FB"], sea: ["#2EC1DC", "#127AA6", "#031B36"], bed: "#0E2B3F" },
    tombant: { sky: ["#74CDEE", "#D3F1FA"], sea: ["#27B3D6", "#0E6C99", "#021631"], bed: "#0C2638" },
    epave: { sky: ["#86CBE0", "#D6EEF4"], sea: ["#2BAFC9", "#0F5F86", "#021428"], bed: "#13293A" },
    grotte: { sky: ["#7DD3F0", "#D8F4FB"], sea: ["#2AB0CF", "#0B4E73", "#010B18"], bed: "#0A1D2B" },
    derive: { sky: ["#8FDAF2", "#E0F6FC"], sea: ["#3CC8E0", "#1385AE", "#04203D"], bed: "#10304A" },
    lac: { sky: ["#AFC0C9", "#E3E9EC"], sea: ["#5E9C8C", "#2C5F57", "#0A1F1C"], bed: "#1C2A22" },
    fosse: { sky: ["#18212D", "#2E3E52"], sea: ["#5BD6F0", "#1E9CD0", "#0A4F86"], bed: "#1A6E9C" }
  };
  function siteArt(site, Y, Dmax, r, bottom) {
    const yb = Y(Dmax);
    if (site === "tombant") {
      let d = `M${W} ${SY}`; for (let y = SY; y <= H; y += 12) d += ` L${fmt(W - 58 - r() * 18 - (y - SY) * .12)} ${y}`;
      const fans = [0, 1, 2, 3].map(i => { const y = SY + 30 + i * 26 + r() * 8, x = W - 66 - (y - SY) * .12 - r() * 6; return `<path class="aw-gorg" style="animation-delay:-${fmt(r() * 4)}s" d="M${fmt(x)} ${fmt(y)} q-12 -10 -8 -22 M${fmt(x)} ${fmt(y)} q-4 -14 2 -20 M${fmt(x)} ${fmt(y)} q-14 -2 -18 -12"/>`; }).join("");
      return { back: `<path class="aw-wall" d="${d} L${W} ${H}Z"/>${fans}` };
    }
    if (site === "epave") {
      const x = Math.round(170 * W / 360), y = yb - 4;
      return { back: `<g class="aw-wreck"><path d="M${x} ${y + 8} l14 -26 h112 l18 22 v10 h-144z"/><path d="M${x + 40} ${y - 18} v-12 h40 v12" /><path class="aw-mast" d="M${x + 100} ${y - 18} l22 -58"/><circle cx="${x + 30}" cy="${y - 6}" r="3"/><circle cx="${x + 52}" cy="${y - 6}" r="3"/><circle cx="${x + 74}" cy="${y - 6}" r="3"/><circle cx="${x + 96}" cy="${y - 6}" r="3"/></g>` };
    }
    if (site === "grotte") {
      return { back: `<path class="aw-cave" transform="translate(${W - 360} 0)" d="M150 ${SY + 4} q60 -2 210 0 V${H} H300 q-6 -40 -40 -54 q-36 -12 -64 10 q-22 18 -30 44 H150 q-8 -60 -2 -108 z"/>`, dark: 1 };
    }
    if (site === "derive") {
      return { front: `<g class="aw-cur">${[0, 1, 2, 3, 4, 5].map(i => `<path style="animation-delay:-${fmt(r() * 2)}s" d="M0 ${fmt(SY + 18 + i * 19 + r() * 8)} h${fmt(40 + r() * 40)}"/>`).join("")}</g>` };
    }
    if (site === "lac") {
      const pines = [6, 18, 30, 44].map((x, i) => `<path d="M${x} ${SY + 2} l7 -${16 + (i % 2) * 6} l7 ${16 + (i % 2) * 6}z"/>`).join("");
      const th = Y(10);
      return { sky: `<g class="aw-pines">${pines}</g>`, front: `<g class="aw-thermo"><line x1="${PAD() + 26}" x2="${W}" y1="${fmt(th)}" y2="${fmt(th)}"/><text x="${PAD() + 30}" y="${fmt(th - 3)}">${esc(t("aw2.thermo"))}</text></g>`, noBoat: 1 };
    }
    if (site === "fosse") {
      const marks = [5, 10, 15, 20].filter(d => d <= bottom + .1).map(d => `<text class="aw-fmk" x="${W - Math.max(PAD(), 42)}" y="${fmt(Y(d) + 3)}" text-anchor="end">${d} m</text>`).join("");
      const tiles = Array.from({ length: 12 }, (_, i) => `<line x1="${W - 40}" x2="${W}" y1="${fmt(SY + i * 11)}" y2="${fmt(SY + i * 11)}"/>`).join("");
      return { back: `<g class="aw-tiles"><rect x="${W - 40}" y="${SY}" width="40" height="${H - SY}"/>${tiles}</g><g class="aw-ladder"><line x1="${W - 50}" x2="${W - 50}" y1="${SY - 10}" y2="${fmt(Y(6))}"/><line x1="${W - 44}" x2="${W - 44}" y1="${SY - 10}" y2="${fmt(Y(6))}"/>${[0, 1, 2, 3, 4].map(i => `<line x1="${W - 50}" x2="${W - 44}" y1="${fmt(SY - 6 + i * 8)}" y2="${fmt(SY - 6 + i * 8)}"/>`).join("")}</g>${marks}`,
        sky: `<g class="aw-lamps">${[60, 150, 240].map(x => `<circle cx="${fmt(x * W / 360)}" cy="8" r="3.5"/>`).join("")}</g>`, noBoat: 1, flat: 1 };
    }
    return {};
  }
  function stage(s, c, n, mode, w) {
    W = Math.round(w || LASTW[mode] || 360);
    const kx = W / 360, key = "k" + (++stgN);
    STG.set(key, [s, c, n, mode]); if (STG.size > 24) STG.delete(STG.keys().next().value);
    const site = siteOf(s), pal = PAL[site] || PAL.mer;
    const Dmax = Math.max(10, maxDepth(s), s.lim || 0) * 1.1, Y = d => SY + Math.min(1.04, d / Dmax) * (BOT - SY);
    const P = mainPath(s), trail = (c && c.trail) || [], N = Math.max(P.length, trail.length + (mode === "deb" ? 0 : 1), 2);
    const X0 = PAD() + 44, step = Math.min(40 * Math.max(1, kx * .85), (W - X0 - PAD() - 30) / N), X = i => X0 + i * step;
    const r = rnd(hash(s.id)), sea = [], art = siteArt(site, Y, Dmax, r, maxDepth(s));
    /* fond : côte à gauche, puis fond irrégulier sous la profondeur maxi (plat dans une fosse) */
    let bed = `M0 ${SY + 14}`;
    if (art.flat) bed = `M0 ${fmt(Y(maxDepth(s)) + 3)} L${W} ${fmt(Y(maxDepth(s)) + 3)}`;
    else for (let x = 0; x <= W; x += 18) { const y = x < 40 ? SY + 14 + x / 40 * (Y(Dmax) - SY - 4) : Y(Dmax) + 4 + r() * 9; bed += ` L${x} ${fmt(y)}`; }
    bed += ` L${W} ${H} L0 ${H}Z`;
    if (!art.flat) {
      for (let i = 0; i < 7; i++) { const x = (60 + r() * 290) * kx, y = Y(Dmax) + 8, h = 10 + r() * 14; sea.push(`<path class="aw-weed" style="animation-delay:-${fmt(r() * 4)}s" d="M${fmt(x)} ${fmt(y)} q${fmt(-3 + r() * 6)} ${fmt(-h / 2)} 0 ${fmt(-h)}"/>`); }
      for (let i = 0; i < 4; i++) sea.push(`<ellipse class="aw-rock" cx="${fmt((50 + r() * 300) * kx)}" cy="${fmt(Y(Dmax) + 12)}" rx="${fmt(8 + r() * 14)}" ry="${fmt(4 + r() * 5)}"/>`);
    }
    const fish = site === "fosse" ? "" : [0, 1, 2].map(i => `<g class="aw-fish f${i}" style="--fy:${fmt(SY + 20 + r() * (BOT - SY - 30))}px;--fx:${W + 40}px"><path d="M0 0 q6 -4 12 0 q-6 4 -12 0z M12 0 l5 -3 v6z"/></g>`).join("");
    /* profil prévu (pointillés), limite du jour */
    const plan = mode !== "play" ? `<path class="aw-plan" d="M${X(0)} ${Y(0)} ${P.map((id, i) => `L${fmt(X(i))} ${fmt(Y(s.nodes[id].depth || 0))}`).join(" ")} L${fmt(X(P.length))} ${Y(0)}"/>` : "";
    const lim = s.lim ? `<g class="aw-lim ${n && (n.depth || 0) > s.lim ? "over" : ""}"><line x1="${PAD() + 26}" x2="${W}" y1="${fmt(Y(s.lim))}" y2="${fmt(Y(s.lim))}"/><text x="${W - PAD()}" y="${fmt(Y(s.lim) - 3)}" text-anchor="end">${esc(t("aw.lim", { m: s.lim }))}</text></g>` : "";
    /* profil réel et repères des décisions (une petite erreur reste cachée jusqu'au débrief) */
    const pts = trail.map((p, i) => [X(i), Y(p.d)]);
    const headD = mode === "deb" ? 0 : (n ? n.depth || 0 : 0), head = mode === "brief" ? [X(0) - 4, Y(0)] : mode === "deb" ? [X(trail.length), Y(0)] : [X(trail.length), Y(headD)];
    const line = [[X(0) - 18, Y(0)]].concat(pts, [head]);
    const real = mode === "brief" ? "" : `<path class="aw-real" d="${line.map((p, i) => (i ? "L" : "M") + fmt(p[0]) + " " + fmt(p[1])).join(" ")}"/>`;
    let k = 0;
    const marks = mode === "brief" ? "" : trail.map((p, i) => { const bad = !p.r && !(p.sl && mode !== "deb"), num = bad ? ++k : 0; return `<g class="aw-mk ${bad ? "bad" : "ok"} ${p.a ? "alt" : ""} ${p.ev ? "ev" : ""}"><circle cx="${fmt(pts[i][0])}" cy="${fmt(pts[i][1])}" r="${mode === "deb" && bad ? 6.5 : 3.6}"/>${mode === "deb" && bad ? `<text x="${fmt(pts[i][0])}" y="${fmt(pts[i][1] + 3)}" text-anchor="middle">${num}</text>` : ""}</g>`; }).join("");
    /* repères de profondeur */
    const tk = (art.noBoat ? [0] : []).concat([Math.round(Dmax / 2.2), Math.round(Dmax / 1.1)]).map(d => `<text class="aw-tk" x="${PAD()}" y="${fmt(Y(d) + 3)}">${d ? "−" + d : "0"}</text><line class="aw-tkl" x1="${PAD() + 18}" x2="${PAD() + 24}" y1="${fmt(Y(d))}" y2="${fmt(Y(d))}"/>`).join("");
    /* gardien qui rôde (quêtes des boss) */
    let boss = "";
    if (/^boss-/.test(s.id) && AA.games && AA.games.final) {
      const fd = AA.games.final(s.world), prog = mode === "deb" ? 1 : Math.min(1, trail.length / Math.max(1, P.length));
      if (fd) boss = `<g class="aw-boss" style="opacity:${fmt(.12 + prog * .55)};--glow:${fd.glow || "#5CE1E6"}">${AA.creature(fd.shape, fd.colors, "aw-cr").replace("<svg ", `<svg x="${W - 96}" y="${fmt(Y(Dmax) - 50)}" width="92" height="62" `)}</g>`;
    }
    const torch = (site === "grotte" || site === "epave") && headD > 0 ? `<path class="aw-torch" d="M24 -2 L96 -30 L96 26 Z" fill="url(#awTorch)"/>` : "";
    const live = n && n.rescue && mode === "play";
    const anim = !reduced();
    /* Posture : descente, remontée, palier, nage ou surface, d'après la profondeur précédente. */
    const prevD = trail.length ? trail[trail.length - 1].d || 0 : 0, ph = mode === "play" && c ? phaseOf(s, c.node) : "";
    const pose = mode !== "play" || !headD ? "surf" : headD > prevD + .5 ? "down" : headD < prevD - .5 ? (headD <= 6 ? "stop" : "up") : ph === "rem" ? (headD <= 6 ? "stop" : "up") : ph === "desc" ? "down" : "swim";
    const buddy = live ? `<g class="aw-buddy" transform="translate(16 -14)"><g class="aw-bdv"><g transform="scale(.92)">${diverBody("panic", "#FF8A3D", anim)}</g><g class="aw-pbub"><circle cx="18" cy="-8" r="2"/><circle cx="21" cy="-15" r="2.6"/><circle cx="16" cy="-21" r="1.8"/><circle cx="20" cy="-27" r="2.2"/></g></g></g>` : "";
    const diver = `<g class="aw-diver ${mode === "deb" ? "end" : ""}" data-pose="${pose}" data-x="${fmt(head[0])}" data-y="${fmt(head[1])}" style="transform:translate(${fmt(head[0])}px,${fmt(head[1])}px)">
        ${buddy}<g class="aw-dv"><g transform="scale(1.3)">${torch}${(headD || mode === "play") ? `<g class="aw-bub"><circle cx="20" cy="-6" r="1.6"/><circle cx="22" cy="-12" r="2.2"/><circle cx="19" cy="-19" r="1.3"/></g>` : ""}
        ${diverBody(pose, "#F2C230", anim)}</g></g></g>`;
    const boat = art.noBoat ? "" : `<g transform="translate(${fmt(X(0) - 30)} ${SY - 9})"><g class="aw-boat"><path d="M0 6 h46 l-6 8 h-34z" fill="#F4F7F9" stroke="#2a3a46" stroke-width="1"/><rect x="14" y="0" width="16" height="6" rx="1.5" fill="#E9EEF2" stroke="#2a3a46" stroke-width="1"/><path d="M36 6 v-12" stroke="#2a3a46" stroke-width="1"/><path d="M36 -6 l8 3 -8 3z" fill="#D9472B"/>${s.flag !== false ? `<path d="M6 6 v-10 h7 v5 h-7" fill="#E5322D" stroke="#fff" stroke-width=".8"/><path d="M6.5 -3.5 l6 4" stroke="#fff" stroke-width="1.2"/>` : ""}</g></g>`;
    const alarm = n && (n.alt || n.inc || n.cause || n.ev);
    const deep = Math.min(.72, headD / 45);
    return `<div class="aw-stage x3 site-${site} ${alarm ? "alt" : ""} ${n && n.ev ? "rare" : ""} ${live ? "live" : ""} m-${mode}" aria-hidden="true" data-k="${key}" data-w="${W}" data-dmax="${fmt(Dmax)}" style="--deep:${fmt(deep)}"><svg class="x3-back" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="awSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${pal.sea[0]}"/><stop offset=".45" stop-color="${pal.sea[1]}"/><stop offset="1" stop-color="${pal.sea[2]}"/></linearGradient>
      <linearGradient id="awSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${pal.sky[0]}"/><stop offset="1" stop-color="${pal.sky[1]}"/></linearGradient>
      <linearGradient id="awRay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <linearGradient id="awTorch" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFF6D0" stop-opacity=".75"/><stop offset="1" stop-color="#FFF6D0" stop-opacity="0"/></linearGradient>
      <radialGradient id="awDark" cx="${fmt(head[0] / W)}" cy="${fmt(head[1] / H)}" r=".42"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".55" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity=".78"/></radialGradient></defs>
      <rect width="${W}" height="${SY}" fill="url(#awSky)"/>${site === "fosse" ? "" : `<circle class="aw-sun" cx="${W - 40}" cy="12" r="7"/>`}${art.sky || ""}
      <rect y="${SY}" width="${W}" height="${H - SY}" fill="url(#awSea)"/>
      <g class="aw-rays">${[[90, 40, -60, -30], [190, 26, -24, -34], [280, 30, 10, -34]].concat(kx > 1.5 ? [[380, 34, -30, -30], [470, 26, 14, -32], [560, 36, -40, -30]] : []).filter(a => a[0] * kx < W - 20).map(a => `<path d="M${fmt(a[0] * kx)} ${SY} l${a[1]} 0 l${a[2]} ${BOT - SY} l${a[3]} 0z"/>`).join("")}</g>
      ${art.back || ""}${fish}<path class="aw-bed" fill="${pal.bed}" d="${bed}"/>${sea.join("")}${boss}
      <path class="aw-wave" d="M-40 ${SY} q10 -4 20 0${" t20 0".repeat(Math.ceil((W + 40) / 20) + 1)} v4 h-${(Math.ceil((W + 40) / 20) + 2) * 20}z"/>
      ${art.dark && headD > 0 ? `<rect class="aw-dark" y="${SY}" width="${W}" height="${H - SY}" fill="url(#awDark)"/>` : ""}
      ${art.front || ""}${boat}${tk}${lim}${plan}${real}${marks}${diver}
      ${alarm ? `<rect class="aw-alarm" width="${W}" height="${H}"/>` : ""}</svg>
      <div class="x3-par" aria-hidden="true"><i class="x3-snow a"></i><i class="x3-snow b"></i><i class="x3-caus"></i><i class="x3-fg"></i></div><i class="x3-grade"></i><i class="x3-vig"></i>
      ${n && n.ev ? `<span class="aw-inc aw-rare-tag">${AA.icon("sparkle")} ${t("aw2.rare")}</span>` : alarm ? `<span class="aw-inc">${AA.icon("bolt")} ${t("aw.inc")}</span>` : ""}${live ? `<span class="aw-rec"><i></i>${t("aw2.live")}</span>` : ""}</div>`;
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
    return `<ol class="aw-ph" aria-label="${t("aw.phases")}">${L.map((p, i) => `<li class="${p === cur ? "cur" : (idx >= 0 ? i < idx : done.has(p)) ? "done" : ""}">${t("aw.ph." + p)}</li>`).join("")}${cur === "inc" || cur === "ev" ? `<li class="cur ${cur}">${t("aw.ph." + cur)}</li>` : ""}</ol>`;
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
        return `<button class="card story-card x3-tilt ${ok ? "" : "off"} ${r.done ? "done" : ""}" data-s="${s.id}" ${ok ? `data-tq="story:${s.id}"` : ""} style="--wc:var(${w.color || "--primary"})" ${ok ? "" : "aria-disabled=\"true\""}>
            <span class="medal">${AA.icon(ok ? s.icon : "lock")}</span>
            <span class="grow"><span class="eyebrow">${esc(s.role || w.short || "")}${s.boss ? ` · ${t("story.bossChip")}` : ""}${(C.awSites || {})[s.site] && s.site !== "mer" ? ` · ${esc(C.awSites[s.site].label)}` : ""}</span><b>${esc(s.title)}</b><span class="small muted">${ok ? esc(s.sub) : t("story.locked")}</span>
            ${r.done ? `<span class="row" style="margin-top:6px">${AA.stars(r.stars || 0)}<span class="xs muted">${t("story.best", { n: Math.min(r.best || 0, n), tot: n })}</span></span>` : r.node && r.node !== s.start ? `<span class="chip pri" style="margin-top:6px">${t("story.resume")}</span>` : `<span class="xs muted st-len">${t("story.len", { n })}${maxDepth(s) ? ` · −${maxDepth(s)} m` : ""}</span>`}</span>
            ${AA.icon("next")}</button>`;
      };
      const groups = C.worlds.map(w => ({ w, list: C.stories.filter(s => s.world === w.id) })).filter(g => g.list.length);
      el.innerHTML = `${ui.head(t("story.title"), "train")}<p class="muted">${t("story.intro")}</p>
        <div class="row st-sum"><span class="chip">${AA.icon("scroll")} ${t("story.count", { n: done, tot: C.stories.length })}</span></div>
        ${AA.x3 && AA.x3.hero ? AA.x3.hero() : ""}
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
      if (n.rescue) { if (!n.rescue.m) return; AA.tutor.note({ id: "story:" + s.id + ":" + id, m: n.rescue.m, q: (n.text || "") + " " + n.q, c: [n.rescue.steps.map(x => x.t).join(" → ")], a: 0, e: n.rescue.e }, ok); return; }
      if (n.calc) { if (!n.calc.m) return; AA.tutor.note({ id: "story:" + s.id + ":" + id, m: n.calc.m, q: (n.text || "") + " " + n.q, c: [String(n.calc.a).replace(".", ",") + " " + (n.calc.unit || "")], a: 0, e: n.calc.e }, ok); return; }
      const good = goodOf(n) || {}, m = good.m || (n.choices.find(c => c.m) || {}).m;
      if (!m) return;
      AA.tutor.note({ id: "story:" + s.id + ":" + id, m, q: (n.text || "") + " " + n.q, c: [good.t], a: 0, e: good.e }, ok);
    } catch (e) { /* le tuteur est facultatif */ }
  }

  /* ---------- Chrono (mode Expert) ---------- */
  let clock = null;
  function stopClock() { if (clock) { clearInterval(clock); clock = null; } }

  /* État d'une partie : contexte de session (AA.ctx.story) + sauvegarde (S.story[id]). */
  const fresh = (s, mode) => ({ id: s.id, node: s.start, score: 0, made: 0, missed: {}, decided: {}, fb: null, steps: 0, trail: [], log: [], mode: mode || "explo", lives: LIVES, sec: 100, dl: {}, go: false, flags: {}, chain: [], ev: null, cz: {} });
  const KEEP = ["score", "made", "steps", "trail", "log", "mode", "lives", "sec", "missed", "decided", "flags", "chain", "ev", "cz"];
  const persist = (rec, c) => { rec.node = c.node; KEEP.forEach(k => (rec[k] = c[k])); AA.store.save(); };
  const wipe = rec => { KEEP.forEach(k => delete rec[k]); };
  /* 2.15 : collection (événements rares vus, secours réussis). */
  const awx = () => { const S = AA.S; S.awx = S.awx || {}; S.awx.ev = S.awx.ev || {}; S.awx.resc = S.awx.resc || 0; return S.awx; };
  /* Événement rare : une scène tirée au hasard, insérée avant une scène du chemin principal. */
  function matEv(s, ev) {
    const e = (C.awEvents || []).find(x => x.id === ev.id); if (!e) return false;
    s.nodes.__ev = Object.assign({}, e.node, { depth: ev.d, ev: e.id, evT: e.title, evK: e.kind, evI: e.icon, ph: "ev", choices: e.node.choices.map(x => x.ok ? Object.assign({}, x, { go: ev.at }) : x) });
    return true;
  }
  function pickEv(s, c) {
    const pool = C.awEvents || [], chance = AA.awEvChance != null ? AA.awEvChance : (navigator.webdriver ? 0 : c.mode === "expert" ? .45 : .35);
    if (!pool.length || Math.random() >= chance) return null;
    const site = siteOf(s), P = mainPath(s), D = P.map(id => s.nodes[id].depth || 0), max = Math.max(0, ...D), mi = D.indexOf(max), slots = [];
    P.forEach((id, i) => { const n = s.nodes[id], d = D[i]; if (i < 2 || n.calc || n.rescue || n.inc || n.alt || n.talk) return; const z = i <= mi || d >= max * .6 ? "fond" : "rem"; if (d >= (z === "rem" ? 3 : 5)) slots.push({ id, z, d }); });
    const cand = [], seen = awx().ev;
    pool.filter(e => !e.sites || e.sites.includes(site)).forEach(e => slots.forEach(sl => { if ((e.zone || "fond") === sl.z) cand.push([e, sl]); }));
    if (!cand.length) return null;
    const unseen = cand.filter(([e]) => !seen[e.id]), L = unseen.length && Math.random() < .7 ? unseen : cand, [e, sl] = L[Math.floor(Math.random() * L.length)];
    return { id: e.id, at: sl.id, d: sl.d };
  }
  const backTo = (trail, id) => { const i = trail.map(p => p.id).lastIndexOf(id); return i >= 0 ? trail.slice(0, i) : trail.filter(p => !p.end); };
  let head = null, lastKey = "";

  function play(el, s) {
    const S = AA.S, rec = S.story[s.id] || (S.story[s.id] = { node: s.start, tries: 0 });
    let c = AA.ctx.story;
    if (!c || c.id !== s.id) {
      c = AA.ctx.story = fresh(s, S.profile.awMode);
      if (rec.node === "__ev" && !(rec.ev && matEv(s, rec.ev))) rec.node = (rec.ev && rec.ev.at) || s.start;
      if (!rec.done && s.nodes[rec.node] && rec.node !== s.start) Object.assign(c, { node: rec.node, score: rec.score || 0, made: rec.made || 0, steps: rec.steps || 0, trail: rec.trail || [], log: rec.log || [], mode: rec.mode || c.mode, lives: rec.lives != null ? rec.lives : LIVES, sec: rec.sec != null ? rec.sec : 100, missed: rec.missed || {}, decided: rec.decided || {}, flags: rec.flags || {}, chain: rec.chain || [], ev: rec.ev || null, cz: rec.cz || {}, go: true });
    }
    c.flags = c.flags || {}; c.chain = c.chain || []; c.cz = c.cz || {};
    if (c.node === "__ev" && c.ev) matEv(s, c.ev);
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
        <button class="btn ${n.retry ? "ghost" : ""} block" id="replay">${AA.icon("refresh")} ${t("story.replay")}</button><a class="btn ghost block" href="#/story">${t("story.others")}</a></div></section>`; fit(el);
      const rb = u.$("#stretry");
      if (rb) rb.onclick = () => {
        c.trail = backTo(c.trail, n.retry);
        c.node = n.retry; c.fb = null; c.savedBad = false; c.steps = Math.min(c.steps, c.trail.length); persist(rec, c); AA.router.go("story/" + s.id, undefined, true); window.scrollTo(0, 0);
      };
      u.$("#replay").onclick = () => { AA.ctx.story = null; rec.node = s.start; wipe(rec); AA.store.save(); AA.router.refresh(); };
      return;
    }
    if (n.end) {
      const stars = starsOf(c.score, c.made), p = pctOf(c); let just = false;
      if (!c.saved) {
        c.saved = true; just = true; const first = !rec.done;
        /* 2.15 : meilleur profil gardé pour la collection */
        if (p >= ((rec.bp || {}).p != null ? rec.bp.p : -1)) rec.bp = { p, d: c.trail.map(x => x.d), ex: c.mode === "expert" ? 1 : 0, at: u.today() };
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
        <button class="btn block" id="replay">${AA.icon("refresh")} ${t("story.replay")}</button>${c.mode !== "expert" ? `<button class="btn ghost block" id="awEx">${AA.icon("timer")} ${t("aw.replayEx")}</button>` : ""}<a class="btn ghost block" href="#/story">${t("story.others")}</a></div></section>`; fit(el);
      u.$("#replay").onclick = () => { AA.ctx.story = null; rec.node = s.start; AA.router.refresh(); };
      if (just && X3()) X3().victory({ kick: t("aw2.vicK"), title: n.title, rank: now, stars, pct: p, expert: c.mode === "expert", stats: [[t("aw.sFirst"), c.score + "/" + c.made], [t("aw.sec"), c.sec], [t("aw.max"), Math.max(0, ...c.trail.map(x => x.d)) + " m"]] });
      const ex = u.$("#awEx"); if (ex) ex.onclick = () => { S.profile.awMode = "expert"; AA.ctx.story = Object.assign(fresh(s, "expert"), { go: true }); AA.store.save(); AA.router.refresh(); window.scrollTo(0, 0); };
      return;
    }

    /* ---------- Une scène ---------- */
    const fb = c.fb, stepN = c.steps + 1, ex = c.mode === "expert", key = s.id + ":" + c.node, isNew = key !== lastKey;
    c.phL = t("aw.ph." + phaseOf(s, c.node));
    const isCalc = !!n.calc, isRes = !!n.rescue, fch = fb && !fb.to && !isCalc && !isRes ? n.choices[fb.i] : null, conseq = fch && !fb.ok && fch.go;
    const answered = fb && !fb.to && (fb.ok || conseq || isCalc || isRes);
    const who = n.who && s.cast ? s.cast[n.who] : "";
    if (ex && !answered && !isRes && c.dl[c.node] == null) c.dl[c.node] = Date.now() + (isCalc ? CLOCK.calc : CLOCK.choice) * 1000;
    const timed = ex && !answered && !isRes && c.dl[c.node] > 0;
    /* 2.15 : chaîne de conséquences — une petite erreur d'avant revient ici. */
    const cz = n.cause && c.flags[n.cause];
    let koSoon = false;
    if (cz && !c.cz[c.node]) {
      c.cz[c.node] = 1; c.sec = Math.max(0, c.sec - SEC.miss - SEC.conseq);
      c.chain.push({ f: n.cause, from: cz.at, t: cz.t, sc: cz.sc, e: cz.e, to: c.node, toSc: n.scene || "" });
      if (ex) { c.lives = Math.max(0, c.lives - 1); if (!c.lives) { c.koPending = true; c.koAt = Date.now(); koSoon = true; } }
      persist(rec, c);
    }
    const ord = isCalc || isRes ? [] : order(n, key + ":" + (rec.tries || 0) + ":" + (rec.bad || 0));
    const lock = fb && !fb.to && (fb.ok || conseq);
    const choiceHtml = isCalc ? calcHtml(n, c, fb) : isRes ? (answered ? "" : rescueHtml(n, c)) : `<div class="stack story-choices">${ord.map((i, pos) => {
        const ch = n.choices[i], st = fb && !fb.to && fb.i === i ? (fb.slip ? "picked" : ch.ok ? "good" : "wrong") : "";
        return `<button class="choice st-choice ${st}" data-i="${i}" ${lock ? "disabled" : ""}><span class="k">${"ABCD"[pos]}</span><span>${esc(ch.t)}</span><span class="mk">${st && st !== "picked" ? AA.icon(st === "good" ? "check" : "x") : ""}</span></button>`;
      }).join("")}</div>`;
    const reply = fch ? `<div class="aw-talk reply">${bubble(s, "me", fch.t, 0, true)}${fch.say ? bubble(s, fch.say[0], fch.say[1], 1) : ""}</div>` : "";
    let fbHtml = "";
    if (fb && fb.to) fbHtml = `<div class="feedback bad aw-to" role="status"><h4>${AA.icon("timer")} ${t("aw.toT")}</h4><p>${t("aw.toS")}</p></div>`;
    else if (fb && isRes) {
      const R = n.rescue;
      fbHtml = `<div class="feedback ${fb.ok ? "ok" : "bad"} aw-resfb" role="status"><h4>${fb.ok ? t("aw2.resOk") : fb.tout ? t("aw2.resTo") : t("aw2.resBad")}</h4>
        <ul class="aw-resum"><li>${t("aw2.resTime", { s: fb.secs })}</li><li>${t("aw2.resErr", { n: fb.wrong })}</li>${fb.asc ? `<li>${t("aw2.resAsc", { v: fb.vmax, f: String(fb.fast).replace(".", ",") })}</li>` : ""}</ul>
        <p>${esc(R.e)}</p><p class="eyebrow">${t("aw2.resOrder")}</p>${AA.fix && fb.live ? AA.fix.live(R.steps.map(x => x.t), fb.live, { title: false }) : `<ol class="aw-resteps">${R.steps.map(x => `<li>${esc(x.t)}</li>`).join("")}</ol>`}
        ${R.m && C.byId[R.m] ? `<a class="small" href="#/lesson/${R.m}">${t("result.toLesson", { title: esc(C.moduleTitle(R.m)) })}</a>` : ""}</div>
        <button class="btn block" id="stnext" style="margin-top:var(--sp-3)">${t("story.continue")} ${AA.icon("next")}</button>`;
    } else if (fb && isCalc) {
      const k = n.calc;
      fbHtml = `<div class="feedback ${fb.ok ? "ok" : "bad"}" role="status"><h4>${fb.ok ? t("story.good") : t("aw.calcBad", { a: String(k.a).replace(".", ","), u: k.unit || "" })}</h4><p>${esc(k.e)}</p>
        ${k.m && C.byId[k.m] ? `<a class="small" href="#/lesson/${k.m}">${t("result.toLesson", { title: esc(C.moduleTitle(k.m)) })}</a>` : ""}</div>
        <button class="btn block" id="stnext" style="margin-top:var(--sp-3)">${t("story.continue")} ${AA.icon("next")}</button>`;
    } else if (fb && fb.slip) {
      fbHtml = `${reply}<div class="feedback aw-slip" role="status"><h4>${AA.icon("note")} ${t("aw2.slipT")}</h4><p>${t("aw2.slipS")}</p></div>
        <button class="btn block" id="stnext" style="margin-top:var(--sp-3)">${t("story.continue")} ${AA.icon("next")}</button>`;
    } else if (fb) {
      fbHtml = `${reply}<div class="feedback ${fb.ok ? "ok" : "bad"}" role="status"><h4>${fb.ok ? t("story.good") : t("story.bad")}</h4><p>${esc(fch.e)}</p>
        ${fch.m && C.byId[fch.m] ? `<a class="small" href="#/lesson/${fch.m}">${t("result.toLesson", { title: esc(C.moduleTitle(fch.m)) })}</a>` : ""}</div>
        ${fb.ok ? `<button class="btn block" id="stnext" style="margin-top:var(--sp-3)">${t("story.continue")} ${AA.icon("next")}</button>`
          : conseq ? `<button class="btn warn block" id="stnext" style="margin-top:var(--sp-3)">${t("story.conseq")} ${AA.icon("next")}</button>` : `<p class="small muted center">${t("story.retry")}</p>`}`;
    }
    const role = (C.awRoles || {})[s.roleK];
    el.innerHTML = `<div class="pagehead"><a class="closebtn" href="#/${AA.router.origin("story")}" aria-label="${t("nav.back")}">${AA.icon("back")}</a><span class="eyebrow grow">${esc(s.title)} · ${n.ev ? t("aw2.rare") : n.alt ? t("story.alt") : t("story.step", { n: Math.min(stepN, total), tot: total })}</span>
        <span class="chip">${AA.icon("gauge")} ${n.depth ? "−" + n.depth + " m" : t("story.surface")}</span>${AA.a11y.button("#stx", t("a11y.listen"))}</div>
      <div class="st-prog" aria-hidden="true"><i style="width:${Math.round(Math.min(1, c.steps / total) * 100)}%"></i></div>
      ${phaseBar(s, c)}
      <section class="story-scene aw ${n.alt || n.inc || n.cause ? "alt" : ""} ${n.ev ? "rare" : ""} ${isNew && !reduced() ? "x3-enter" : ""}" style="--wc:var(${w.color || "--primary"})" id="stx">
        ${stage(s, c, n, "play")}
        ${hud(s, c, n)}
        ${timed ? `<div class="aw-clock" role="timer" aria-label="${t("aw.clockA")}"><i id="awClock"></i><b id="awSec"></b></div>` : ""}
        ${role ? `<p class="aw-rolechip xs">${AA.icon(role.icon)} ${esc(role.short)}</p>` : ""}
        ${cz ? `<div class="aw-cause" role="note"><b>${AA.icon("bolt")} ${t("aw2.causeT")}</b><span>${t("aw2.causeS", { t: esc(cz.t) })}</span></div>` : ""}
        ${n.ev ? `<div class="aw-evhead"><span class="medal">${AA.icon(n.evI || "sparkle")}</span><span><small>${esc(n.evK || "")}</small><b>${esc(n.evT || "")}</b></span></div>` : ""}
        <p class="story-set">${esc(n.scene || "")}</p>
        ${n.text ? `<div class="story-say ${who ? "" : "narr"}">${who ? `<span class="eyebrow">${esc(who)}</span>` : ""}<p>${esc(n.text)}</p></div>` : ""}
        ${n.talk ? `<div class="aw-talk">${n.talk.map((x, i) => bubble(s, x[0], x[1], i)).join("")}</div>` : ""}
        <h2 class="story-q">${isCalc ? `<span class="aw-calctag">${AA.icon("calc")} ${t("aw.calc")}</span> ` : isRes ? `<span class="aw-calctag live">${AA.icon("buoy")} ${t("aw2.resTag")}</span> ` : ""}${esc(n.q)}</h2>
      </section>
      ${choiceHtml}${fbHtml}`; fit(el);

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
    if (isNew) {
      lastKey = key;
      if (!fb && n.ev) { fx.sfx.badge(); fx.buzz([20, 40, 20]); if (X3()) X3().banner(u.$(".story-scene", el), t("aw2.rare"), n.evT || "", "rare"); }
      else if (!fb && cz) { fx.sfx.alarm(); fx.buzz([60, 40, 60]); if (X3()) X3().banner(u.$(".story-scene", el), t("aw2.causeT"), n.scene || "", "cause"); }
      else if ((n.alt || n.inc) && !fb) { fx.sfx.alarm(); fx.buzz([30, 60, 30]); }
    }
    if (koSoon) setTimeout(() => { if (AA.ctx.story === c && c.koPending) { c.koPending = false; c.ko = true; AA.router.refresh(); window.scrollTo(0, 0); } }, 1600);

    /* Première décision sur cette scène : points, sécurité, vies, tuteur. */
    const decide = (ok, extra) => {
      const firstTry = !c.missed[c.node];
      if (!c.decided[c.node]) {
        c.decided[c.node] = true; c.made++; feedTutor(s, c.node, n, ok);
        const good = isCalc || isRes ? null : goodOf(n);
        c.log.push(Object.assign({ id: c.node, q: n.q, sc: n.scene || "", ok, m: isCalc ? n.calc.m : isRes ? n.rescue.m : (extra.m || (good || {}).m),
          good: isCalc ? String(n.calc.a).replace(".", ",") + " " + (n.calc.unit || "") : isRes ? n.rescue.steps.map(x => x.t).join(" → ") : good.t,
          ge: isCalc ? n.calc.e : isRes ? n.rescue.e : good.e }, extra));
      }
      if (ok) { if (firstTry) c.score++; return firstTry; }
      if (firstTry) {
        c.missed[c.node] = true;
        if (extra.slip) return false; /* la petite erreur se paiera plus tard */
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
      if (c.fb && !c.fb.to && (c.fb.ok || c.fb.slip || n.choices[c.fb.i].go)) return;
      if (c.koPending) return;
      c.dl[c.node] = -1; stopClock();
      const slip = !ch.ok && !!ch.slip;
      c.fb = { i, ok: !!ch.ok, slip };
      if (ch.flag && !c.flags[ch.flag]) c.flags[ch.flag] = { at: c.node, t: ch.t, sc: n.scene || "", e: ch.e };
      const pts = decide(!!ch.ok, { pick: ch.t, e: ch.e, m: ch.m, go: !ch.ok && !!ch.go && !slip, slip: slip ? 1 : 0 });
      if (ch.ok) { if (pts) G.addXp(10, b); fx.sfx.ok(); fx.burstAt(b, 16, "rgba(61,220,151,.85)"); }
      else if (slip) fx.sfx.tap();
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
    if (isRes && !answered) liveRescue(el, s, c, n, ex, decide, after);
    const nx = u.$("#stnext");
    if (nx) {
      nx.focus({ preventScroll: true });
      nx.onclick = () => {
        if (c.koPending) return;
        const ch = !isCalc && !isRes ? n.choices[c.fb.i] : null;
        let go = isCalc ? n.calc.go : isRes ? (c.fb.ok || !n.rescue.fail ? n.rescue.go : n.rescue.fail) : ch.go;
        c.trail.push({ id: c.node, d: n.depth || 0, r: c.missed[c.node] ? 0 : 1, a: n.alt || n.cause ? 1 : 0, air: airAt(s, c, n), ph: phaseOf(s, c.node), sl: c.fb && c.fb.slip ? 1 : 0, ev: n.ev ? 1 : 0 });
        go = go || c.node;
        /* Événement rare : il s'intercale avant la scène tirée au départ. */
        if (c.ev && !c.ev.shown && go === c.ev.at && matEv(s, c.ev)) { c.ev.shown = 1; go = "__ev"; const X = awx(); X.ev[c.ev.id] = X.ev[c.ev.id] || u.today(); }
        /* Chaîne de conséquences : une scène peut changer selon un choix d'avant. */
        const tn = s.nodes[go]; if (tn && tn.when) { const f = Object.keys(tn.when).find(k => c.flags[k]); if (f && s.nodes[tn.when[f]]) go = tn.when[f]; }
        c.node = go; c.fb = null; c.steps++; persist(rec, c); AA.router.go("story/" + s.id, undefined, true); window.scrollTo(0, 0);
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

  /* ---------- Dialogues : bulles des personnages ---------- */
  function bubble(s, w, x, i, me) {
    const name = me ? t("aw2.me") : ((s.cast || {})[w] || w), short = String(name).split(",")[0];
    return `<div class="aw-bub2 ${me ? "me" : ""}" style="--d:${(i * .35).toFixed(2)}s;--hue:${me ? 190 : hash(String(w)) % 360}"><span class="aw-ava" aria-hidden="true">${esc(short.charAt(0))}</span><div><b>${esc(short)}</b><p>${esc(x)}</p></div></div>`;
  }

  /* ---------- Plongeur en difficulté, en direct ----------
     Un chrono tourne (plus court en Expert) : on enchaîne les gestes dans le
     bon ordre. Un piège ou un geste trop tôt coûte 4 s. La remontée
     contrôlée se joue à la main : l'air du gilet se dilate en montant
     (Mariotte), il faut purger pour rester sous 15 m/min. */
  function rescueHtml(n, c) {
    const R = n.rescue, r = rnd(hash(n.q + (c.steps || 0))), acts = R.steps.map((x, i) => ({ k: "s" + i, t: x.t })).concat((R.traps || []).map((x, i) => ({ k: "t" + i, t: x.t })));
    for (let i = acts.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [acts[i], acts[j]] = [acts[j], acts[i]]; }
    const span = Math.round(c.mode === "expert" ? R.time * .65 : R.time);
    return `<div class="aw-live card" id="awLive" data-span="${span}">
      <div class="aw-live-h"><span class="aw-rec2"><i></i>${t("aw2.live")}</span><b class="mono" id="awLT">${span} s</b></div>
      <div class="aw-live-bar" aria-hidden="true"><i id="awLB"></i></div>
      <p class="small" id="awLMsg" role="status">${t("aw2.resIntro", { n: R.steps.length })}</p>
      <ol class="aw-lsteps" id="awLS">${R.steps.map((x, i) => `<li><span>${i + 1}</span><em>${t("aw2.stepQ")}</em></li>`).join("")}</ol>
      <button class="btn block warn" id="awLGo">${AA.icon("bolt")} ${t("aw2.resGo")}</button>
      <div class="aw-acts" id="awActs" hidden>${acts.map(a => `<button class="choice aw-act" data-k="${a.k}"><span>${esc(a.t)}</span></button>`).join("")}</div>
      <div class="aw-asc" id="awAsc" hidden>
        <div class="aw-asc-meter" aria-hidden="true"><i class="z ok"></i><i class="z fast"></i><i class="z bad"></i><b id="awAN"></b></div>
        <div class="aw-asc-num"><span><small>${t("aw.prof")}</small><b id="awAD">0</b><i>m</i></span><span><small>${t("aw2.speed")}</small><b id="awAV">0</b><i>m/min</i></span><span><small>${t("aw2.gilet")}</small><b id="awAG">0</b><i>L</i></span></div>
        <div class="aw-asc-btns"><button class="btn" id="awPurge" type="button">${t("aw2.purge")}</button><button class="btn ghost" id="awInfl" type="button">${t("aw2.infl")}</button></div>
        <p class="xs muted">${t("aw2.ascHelp")}</p>
      </div></div>`;
  }
  function liveRescue(el, s, c, n, ex, decide, after) {
    const L = u.$("#awLive", el); if (!L) return;
    const R = n.rescue, span = +L.dataset.span * 1000, A = u.$("#awActs", L), M = u.$("#awLMsg", L), LS = u.$("#awLS", L), T = u.$("#awLT", L), B = u.$("#awLB", L);
    const stg = u.$(".aw-stage", el), dv = u.$(".aw-diver", el), Dmax = stg ? +stg.dataset.dmax : 30, dx = dv ? +dv.dataset.x : 60;
    const st = { i: 0, wrong: 0, left: span, used: 0, run: false, asc: null, done: false, vmax: 0, fast: 0, ascOk: null, beat: 0, early: {}, traps: [] };
    const keys = new AbortController();
    let raf = 0, last = 0;
    const msg = (x, k) => { M.textContent = x; M.className = "small " + (k || ""); };
    const hit = () => { if (stg && !reduced()) { stg.classList.remove("hit"); stg.getBoundingClientRect(); stg.classList.add("hit"); } };
    const finish = tout => {
      if (st.done) return; st.done = true; cancelAnimationFrame(raf); keys.abort();
      const ok = !tout && !st.wrong && st.ascOk !== false;
      const live = { done: R.steps.slice(0, st.i).map(x => x.t), early: st.early, traps: st.traps, stop: !!tout };
      c.fb = { ok, tout: !!tout, wrong: st.wrong, secs: Math.round(st.used / 1000), asc: st.ascOk != null ? 1 : 0, vmax: Math.round(st.vmax), fast: Math.round(st.fast * 10) / 10, live };
      const pts = decide(ok, { pick: t("aw2.resPick", { n: st.wrong, s: c.fb.secs }) + (st.ascOk === false ? " · " + t("aw2.ascBad") : ""), e: tout ? t("aw2.resTo") : st.ascOk === false ? t("aw2.ascBadE") : "", m: R.m, live, steps: R.steps.map(x => x.t) });
      if (ok) { const X = awx(); X.resc++; if (pts) G.addXp(20); fx.sfx.up(); fx.burst(innerWidth / 2, innerHeight * .35, 36, "rgba(61,220,151,.9)"); }
      else { fx.sfx.bad(); fx.buzz([60, 40, 60]); }
      after();
    };
    const place = d => { if (dv) { dv.style.transition = "none"; dv.style.transform = `translate(${dx}px,${(SY + Math.min(1.04, Math.max(0, d) / Dmax) * (BOT - SY)).toFixed(1)}px)`; } };
    const endAsc = () => {
      const a = st.asc; st.asc = null; st.fast = a.fast;
      st.ascOk = a.fast < 2.5 && st.vmax < 25 && a.t <= 70;
      u.$("#awAsc", L).hidden = true; A.hidden = false;
      msg(st.ascOk ? t("aw2.ascOk") : t("aw2.ascBadE"), st.ascOk ? "ok" : "bad");
      if (!st.ascOk) hit();
      head = null; st.i++; if (st.i >= R.steps.length) finish(false);
    };
    const ascStep = dt => {
      const a = st.asc, P = 1 + Math.max(0, a.d) / 10;
      if (a.hold === "p") a.Vs = Math.max(0, a.Vs - 1.3 * P * dt); else if (a.hold === "g") a.Vs += .9 * P * dt;
      const V = a.Vs / P, vt = 12 * (V - a.Vn);
      a.v += (vt - a.v) * Math.min(1, 1.8 * dt); a.d = Math.max(0, a.d - a.v * dt * .12); a.t += dt;
      if (a.d > a.d0 + 4) { a.d = a.d0 + 4; a.v = Math.max(0, a.v); }
      if (a.v > st.vmax) st.vmax = a.v;
      if (a.v > 15) { a.fast += dt; a.tick += dt; if (a.tick > .45) { a.tick = 0; fx.sfx.tick(); } } else a.tick = .45;
      const v = Math.max(0, a.v), z = a.v > 25 ? "bad" : a.v > 15 ? "fast" : a.v < 0 ? "sink" : "ok";
      u.$("#awAN", L).style.left = Math.min(100, v / 30 * 100) + "%"; u.$("#awAsc", L).dataset.z = z;
      u.$("#awAD", L).textContent = a.d.toFixed(1).replace(".", ","); u.$("#awAV", L).textContent = Math.round(a.v); u.$("#awAG", L).textContent = V.toFixed(1).replace(".", ",");
      place(a.d);
      if (a.d <= .05 || a.t > 70) endAsc();
    };
    const startAsc = () => {
      const d0 = n.depth || 10, Vn = 4;
      st.asc = { d: d0, d0, v: 0, Vs: (1 + d0 / 10) * (Vn + .5), Vn, hold: null, t: 0, fast: 0, tick: 0 };
      A.hidden = true; u.$("#awAsc", L).hidden = false; msg(t("aw2.ascGo"), "");
      const hold = (id, k) => { const b = u.$(id, L); const on = e => { e.preventDefault(); if (st.asc) st.asc.hold = k; b.classList.add("on"); }, off = () => { if (st.asc && st.asc.hold === k) st.asc.hold = null; b.classList.remove("on"); };
        b.addEventListener("pointerdown", on); ["pointerup", "pointerleave", "pointercancel"].forEach(ev => b.addEventListener(ev, off)); };
      hold("#awPurge", "p"); hold("#awInfl", "g");
      document.addEventListener("keydown", e => { if (!st.asc || e.repeat) return; const k = e.key.toLowerCase(); if (k === "p" || k === " ") { e.preventDefault(); st.asc.hold = "p"; } else if (k === "g") st.asc.hold = "g"; }, { signal: keys.signal });
      document.addEventListener("keyup", e => { if (st.asc) st.asc.hold = null; }, { signal: keys.signal });
    };
    const loop = now => {
      if (st.done) return;
      if (!document.body.contains(L)) { keys.abort(); return; }
      const dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now;
      if (st.asc) ascStep(dt);
      else {
        st.left -= dt * 1000; st.used += dt * 1000; st.beat += dt;
        if (st.beat > (st.left < 8000 ? .5 : .85)) { st.beat = 0; if (X3()) X3().heart(); }
        T.textContent = Math.max(0, Math.ceil(st.left / 1000)) + " s"; B.style.width = Math.max(0, st.left / span * 100) + "%"; L.classList.toggle("low", st.left < 8000);
        if (st.left <= 0) return finish(true);
      }
      raf = requestAnimationFrame(loop);
    };
    u.$("#awLGo", L).onclick = e => {
      e.currentTarget.remove(); A.hidden = false; st.run = true; L.classList.add("run");
      fx.sfx.alarm(); fx.buzz([40, 30, 40]); last = performance.now(); raf = requestAnimationFrame(loop);
      const b0 = u.$(".aw-act", A); if (b0 && !matchMedia("(pointer:coarse)").matches) b0.focus({ preventScroll: true });
    };
    A.onclick = e => {
      const b = e.target.closest(".aw-act"); if (!b || !st.run || st.asc || st.done || b.disabled) return;
      const k = b.dataset.k, j = +k.slice(1);
      if (k[0] === "s") {
        if (j === st.i) {
          b.disabled = true; b.classList.add("good"); const li = LS.children[j]; li.classList.add("done"); u.$("em", li).textContent = R.steps[j].t;
          fx.sfx.tick(); fx.buzz(15);
          if (R.steps[j].asc) return startAsc();
          st.i++; msg(R.steps[j].ok || t("aw2.stepOk"), "ok");
          if (st.i >= R.steps.length) finish(false);
        } else { st.wrong++; st.left -= 4000; st.early[R.steps[j].t] = (st.early[R.steps[j].t] || 0) + 1; msg(t("aw2.tooSoon"), "bad"); fx.sfx.bad(); b.classList.remove("shake"); b.getBoundingClientRect(); b.classList.add("shake"); }
      } else {
        const tr = (R.traps || [])[j] || {}; st.wrong++; st.left -= 4000; b.disabled = true; b.classList.add("wrong"); if (tr.t) st.traps.push(tr.t);
        msg(tr.e || t("aw2.tooSoon"), "bad"); fx.sfx.bad(); fx.buzz([30, 30, 30]); hit();
      }
    };
    /* Pour les tests : réussir la remontée d'un coup. */
    AA.story._rs = { st, win: () => { if (st.asc) { st.asc.d = 0; st.asc.fast = 0; st.vmax = 10; } } };
  }

  function calcHtml(n, c, fb) {
    const k = n.calc; fb = fb && !fb.to ? fb : null;
    return `<form class="numin aw-calc" id="awCalc" autocomplete="off"><div class="aw-calcrow"><label for="awNum" class="small">${t("aw.calcL")}</label>${fb ? "" : `<button class="chip dc-open" type="button" data-calc data-calc-q="${esc([n.q, n.text].filter(Boolean).join(" — "))}">${AA.icon("calc")} ${t("cx.open")}</button>`}</div>
      <div class="numrow"><input id="awNum" type="text" inputmode="decimal" enterkeyhint="done" spellcheck="false" placeholder="${t("num.ph")}" ${fb ? `disabled value="${esc(fb.typed || "")}"` : ""}>${k.unit ? `<span class="unit">${esc(k.unit)}</span>` : ""}</div>
      ${fb ? `<div class="numres ${fb.ok ? "good" : "wrong"}">${AA.icon(fb.ok ? "check" : "x")}<span>${t("num.yours")} <b>${esc(fb.typed || "")} ${esc(k.unit || "")}</b></span></div>` : `<button class="btn block" type="submit" id="awCalcGo">${AA.icon("check")} ${t("num.go")}</button>`}
      ${k.hint && !fb && c.mode !== "expert" ? `<details class="aw-hint"><summary>${AA.icon("bulb")} ${t("aw.hint")}</summary><p class="small">${esc(k.hint)}</p></details>` : ""}</form>`;
  }

  /* ---------- Briefing : l'ordre de plongée ---------- */
  function brief(el, s, c, rec) {
    const S = AA.S, w = C.worldById[s.world] || {}, P = mainPath(s), max = Math.max(0, ...P.map(id => s.nodes[id].depth || 0));
    const calcs = P.filter(id => s.nodes[id].calc).length, conseq = Object.values(s.nodes).filter(n => n.alt || (n.end && n.bad)).length;
    const cast = Object.values(s.cast || {}), T = AA.tier ? AA.tier.of("story", s.id) : null, mode = c.mode;
    const site = (C.awSites || {})[siteOf(s)], role = (C.awRoles || {})[s.roleK], nRes = P.filter(id => s.nodes[id].rescue).length, nTalk = Object.values(s.nodes).filter(x => x.talk).length;
    const nChain = Object.values(s.nodes).filter(x => x.cause).length;
    const fact = (ic, k, v) => `<div class="aw-fact">${AA.icon(ic)}<span><small>${k}</small><b>${v}</b></span></div>`;
    el.innerHTML = `${ui.head(esc(s.title), "story")}
      <section class="card aw-brief" style="--wc:var(${w.color || "--primary"})">
        <p class="eyebrow">${AA.icon("plan")} ${t("aw.order")} · ${esc(s.role || w.short || "")}</p>
        <p class="small">${esc(s.sub || "")}</p>
        ${stage(s, c, s.nodes[s.start], "brief")}
        <div class="aw-facts">${fact("gauge", t("aw.fMax"), max ? "−" + max + " m" : t("story.surface"))}${s.lim ? fact("flag", t("aw.fLim"), s.lim + " m") : ""}${fact("target", t("aw.fDec"), P.length)}${calcs ? fact("calc", t("aw.fCalc"), calcs) : ""}${conseq ? fact("bolt", t("aw.fConseq"), conseq) : ""}${nRes ? fact("buoy", t("aw2.fLive"), nRes) : ""}${nTalk ? fact("chat", t("aw2.fTalk"), nTalk) : ""}${nChain ? fact("layers", t("aw2.fChain"), t("aw2.fChainV")) : ""}</div>
        ${site || role ? `<div class="aw-sr">${site ? `<div class="aw-site x3-tilt"><span class="medal">${AA.icon(site.icon)}</span><span><small>${t("aw2.site")}</small><b>${esc(site.label)}</b><span class="aw-risks">${site.risks.map(x => `<i>${esc(x)}</i>`).join("")}</span></span></div>` : ""}
          ${role ? `<div class="aw-role x3-tilt"><span class="medal">${AA.icon(role.icon)}</span><span><small>${t("aw2.role")}</small><b>${esc(role.label)}</b><ul>${role.duty.map(x => `<li>${esc(x)}</li>`).join("")}</ul></span></div>` : ""}</div>` : ""}
        ${cast.length ? `<div class="aw-cast"><p class="eyebrow">${t("aw.cast")}</p><ul>${cast.map(x => `<li>${AA.icon("user")} ${esc(x)}</li>`).join("")}</ul></div>` : ""}
        ${phases(s).list.length > 1 ? `<ol class="aw-ph brief">${phases(s).list.map(p => `<li>${t("aw.ph." + p)}</li>`).join("")}</ol>` : ""}
        <p class="small muted">${t("aw.briefS")} ${t("aw2.briefEv")}</p>
        ${T && T.r ? `<p class="aw-best small">${t("aw.best")} <span class="tq-dot tq-${T.k}">${AA.icon(T.icon)}<span>${esc(T.label)}</span></span></p>` : ""}
      </section>
      <div class="aw-modes" role="radiogroup" aria-label="${t("aw.modeA")}">
        ${["explo", "expert"].map(m => `<button class="card aw-mode ${m === mode ? "on" : ""}" role="radio" aria-checked="${m === mode}" data-mode="${m}"><span class="medal">${AA.icon(m === "expert" ? "timer" : "compass")}</span><span class="grow"><b>${t("aw.mode." + m)}</b><span class="small muted">${t("aw.modeS." + m)}</span></span></button>`).join("")}
      </div>
      <button class="btn block gold" id="awGo">${AA.icon("dive")} ${t("aw.go")}</button>`; fit(el);
    u.$$(".aw-mode", el).forEach(b => b.onclick = () => { c.mode = b.dataset.mode; S.profile.awMode = c.mode; AA.store.save(); fx.sfx.tap(); u.$$(".aw-mode", el).forEach(x => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-checked", on); }); });
    u.$("#awGo", el).onclick = () => { c.go = true; c.lives = LIVES; c.sec = 100; head = null; c.flags = {}; c.chain = []; c.cz = {}; c.ev = pickEv(s, c); fx.sfx.flip(); persist(rec, c); rec.node = s.start; AA.store.save(); AA.router.refresh(); window.scrollTo(0, 0); };
  }

  /* ---------- Expert : plus de vies ---------- */
  function ko(el, s, c, rec) {
    const w = C.worldById[s.world] || {};
    if (!c.savedKo) { c.savedKo = true; if (AA.tier) AA.tier.note("story", s.id, Math.min(45, pctOf(c))); rec.node = s.start; rec.bad = (rec.bad || 0) + 1; wipe(rec); AA.store.save(); fx.sfx.bad(); if (AA.epicSnd) AA.epicSnd.defeat(); }
    el.innerHTML = `${ui.head(esc(s.title), "story")}<section class="card result stack-lg story-end bad aw-end aw-ko" style="--wc:var(${w.color || "--primary"})">
      <p class="eyebrow">${AA.icon("heart")} ${t("aw.koE")}</p><h2>${t("aw.koT")}</h2><p>${t("aw.koS")}</p>
      ${debrief(s, c, false)}
      <div class="stack"><button class="btn block" id="awAgain">${AA.icon("timer")} ${t("aw.koAgain")}</button><button class="btn ghost block" id="awExplo">${AA.icon("compass")} ${t("aw.koExplo")}</button><a class="btn ghost block" href="#/story">${t("story.others")}</a></div></section>`; fit(el);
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
      ${(c.chain || []).length ? `<div class="aw-chain"><p class="eyebrow">${AA.icon("layers")} ${t("aw2.chainT")}</p>${c.chain.map(x => `<div class="aw-chl"><span class="aw-ch1"><small>${esc(x.sc || "")}</small><b>« ${esc(x.t)} »</b></span><span class="aw-charr" aria-hidden="true">${AA.icon("next")}</span><span class="aw-ch2"><small>${t("aw2.chainLater")}</small><b>${esc(x.toSc || "")}</b></span>${x.e ? `<p class="small">${esc(x.e)}</p>` : ""}</div>`).join("")}</div>` : ""}
      ${c.ev && c.ev.shown ? `<p class="callout small aw-evdeb">${AA.icon("sparkle")} ${t("aw2.evDeb", { t: esc(((C.awEvents || []).find(e => e.id === c.ev.id) || {}).title || "") })}</p>` : ""}
      ${errs.length ? `<div class="aw-errs"><p class="eyebrow">${t("aw.errT", { n: errs.length })}</p><ol>${errs.map(x => `<li>${x.sc ? `<span class="xs muted aw-esc">${esc(x.sc)}</span>` : ""}<b class="aw-eq">${esc(x.q)}</b>
          <span class="aw-ey">${AA.icon("x")} ${t("aw.yours")} ${esc(x.pick || "")}${x.slip ? ` <em class="aw-slipchip">${t("aw2.slipChip")}</em>` : ""}</span>${x.e ? `<span class="small aw-ee">${esc(x.e)}</span>` : ""}
          ${AA.fix && x.live && x.steps ? AA.fix.live(x.steps, x.live, { title: false, compact: true }) : `<span class="aw-eg">${AA.icon("check")} ${t("aw.right")} ${esc(x.good || "")}</span>`}${x.ge ? `<span class="small aw-ee">${esc(x.ge)}</span>` : ""}
          ${x.m && C.byId[x.m] ? `<a class="small" href="#/lesson/${x.m}">${t("result.toLesson", { title: esc(C.moduleTitle(x.m)) })}</a>` : ""}</li>`).join("")}</ol></div>`
        : win ? `<p class="callout ok small aw-perfect">${AA.icon("star")} ${t("aw.perfect")}</p>` : ""}
    </div>`;
  }

  AA.story = { mainPath, phases, phaseOf, stage, siteOf, PAL, diverBody, fit };
})();
