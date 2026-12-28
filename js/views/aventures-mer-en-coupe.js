/* =====================================================================
   Abysse Academy · aventures : la mer en coupe (SVG : plongeur, profil, décor des sites)
   Chargé après aventures-outils.js et avant aventures.js ; expose H, SY, BOT, fit, stage, PAL, diverBody dans AA.storyKit.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, G = AA.game, C = AA.content, fx = AA.fx, ui = AA.ui, esc = u.esc;
  const { open, reduced, goodOf, okGo, siteOf, X3, mainPath, mainLen, starsOf, pctOf, SEC, CLOCK, LIVES, PH, maxDepth, phases, phaseOf, hash, rnd, order } = AA.storyKit;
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
    const P = POSE[pose] || POSE.swim, suit = "#1d212b", apn = !!(AA.univers && AA.univers.current() === "apnee");
    return `<g class="aw-pose p-${pose}" transform="rotate(${P.rot})">
        ${arm(P.far, "#12151c", anim, P.fast, P.fast ? P.sw : null)}
        <path class="aw-fin" d="M-20 -1 L-33 -6 L-34 4 Z"${tank !== "#F2C230" ? ` style="fill:#FFB020"` : ""}/><path d="M-21 0 L-9 0" stroke="${suit}" stroke-width="4.5" stroke-linecap="round"/>
        ${apn ? "" : `<rect x="-12" y="-9.5" width="21" height="5" rx="2.5" fill="${tank}"/>`}<ellipse cx="1" cy="0" rx="13" ry="5" fill="${suit}"/><path d="M-3 -4.5 h10 v9 h-10z" fill="#1f5f8b" opacity=".9"/>
        ${P.hose && !apn ? `<path d="M5 -5 Q4 -11 ${P.near[4]} ${P.near[5]}" fill="none" stroke="#5a616c" stroke-width="1.1"/>` : ""}
        <circle cx="15" cy="-1.5" r="4.6" fill="${suit}"/><rect x="16.5" y="-4.6" width="4.6" height="4" rx="1.2" fill="#9FE3FF" stroke="#2a2f38" stroke-width=".8"/>${apn ? "" : `<circle cx="18.5" cy="2.6" r="1.6" fill="#3d434d"/>`}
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
  Object.assign(AA.storyKit, { H, SY, BOT, fit, stage, PAL, diverBody });
})();
