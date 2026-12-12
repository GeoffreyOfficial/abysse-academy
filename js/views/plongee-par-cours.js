/* =====================================================================
   Abysse Academy 2.18 · mises en situation animées dans les cours
   Une plongée réaliste racontée étape par étape : la mer en coupe, la
   palanquée qui suit son profil, les instruments (manomètre, ordinateur,
   ballon, pressions partielles) et, à chaque étape, ce qui se passe,
   pourquoi, puis ce qu'il faut retenir.
   Les contenus sont dans content/fr/situ-*.js (AA.content.situ).
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u;
  const esc = s => u.esc(s), fr = n => AA.i18n.lang === "fr" ? String(Math.round(n * 10) / 10).replace(".", ",") : String(Math.round(n * 10) / 10);
  const W = 360, H = 200, SURF = 36, X0 = 72, X1 = 338, YB = 186;

  /* Apnée : pas de bouteille, un tuba, une bouée et sa ligne (le module appartient à un monde « ap- »). */
  const isApn = def => { const m = AA.content.byId[def.m]; return !!(m && /^ap-/.test(m.world)); };
  function geom(def) {
    const steps = def.steps, maxD = Math.max(...steps.map(s => s.d || 0), ...(def.marks || []).map(k => k.d || 0));
    const dmax = Math.max(10, Math.ceil((maxD + (maxD > 20 ? 6 : 3)) / (maxD > 20 ? 10 : 5)) * (maxD > 20 ? 10 : 5));
    const timed = steps.every(s => typeof s.t === "number"), tmax = Math.max(1, ...steps.map(s => s.t || 0));
    /* Abscisse : moitié temps réel, moitié rang de l'étape, pour que les étapes rapprochées restent lisibles. */
    const idx = i => (steps.length > 1 ? i / (steps.length - 1) : 0);
    const X = (s, i) => X0 + (X1 - X0) * (timed ? (s.t / tmax + idx(i)) / 2 : idx(i));
    const Y = d => SURF + (YB - SURF - 8) * d / dmax;
    const flat = steps.every(s => !s.d);
    const pts = steps.map((s, i) => [Math.round(X(s, i)), flat ? 64 : Math.round(Y(s.d || 0))]);
    return { dmax, tmax, timed, X, Y, pts, flat };
  }
  /* Petit plongeur vu de profil, tête à droite. */
  const diver = (dx, dy, k, cls, apn) => `<g transform="translate(${dx} ${dy}) scale(${k})" class="${cls || ""}">
      ${apn ? "" : `<rect x="-13" y="-10" width="19" height="6" rx="3" class="d-gold"/>`}
      <ellipse cx="0" cy="0" rx="14" ry="5.5" class="situ-suit"/>
      <circle cx="15" cy="-1.5" r="4.6" class="situ-suit"/><rect x="16" y="-4" width="5" height="3.6" rx="1.2" class="d-pri"/>
      <path d="M-13 -1 L-27 -7 L-25 4 Z" class="situ-fin"/>${apn ? `<path d="M17 -5 q3 -7 6 -11" class="situ-snork"/>` : ""}</g>`;

  /* Situation entièrement en surface (secourisme, briefing) : une frise du temps à la place de la mer. */
  function timeline(def, g) {
    const y = 64, [x0] = g.pts[0];
    const dots = def.steps.map((s, i) => { const x = g.pts[i][0], c = s.mood === "bad" ? "d-bad" : s.mood === "warn" ? "d-gold" : s.mood === "ok" ? "d-ok" : "d-pri";
      return `<circle cx="${x}" cy="${y}" r="7" class="${c}"/><text x="${x}" y="${y + 28}" class="situ-tick" text-anchor="middle">${typeof s.t === "number" ? (s.t < 1 && s.t > 0 ? Math.round(s.t * 60) + " s" : fr(s.t) + " min") : i + 1}</text>`; }).join("");
    return `<svg class="situ-svg situ-tlsvg" viewBox="0 0 ${W} 110" role="img" aria-label="${esc(def.title)} : ${AA.L("déroulé dans le temps", "timeline")}">
      <line x1="${X0 - 20}" x2="${X1 + 10}" y1="${y}" y2="${y}" class="situ-tlline"/>${dots}
      <polyline points="${x0},${y}" class="situ-trace"/>
      <g class="situ-move" style="transform:translate(${x0}px,${y}px)"><g class="situ-tilt"><circle r="13" class="situ-you"/><circle r="4.5" class="d-acc"/></g></g>
      <text x="${X0 - 20}" y="22" class="situ-tick">⏱ déroulé de l’intervention</text></svg>`;
  }
  function scene(def, g) {
    if (g.flat) return timeline(def, g);
    const { dmax, Y, pts } = g, id = "sg" + def.id.replace(/[^a-z0-9]/gi, "");
    const step = dmax > 30 ? 10 : 5, ticks = [];
    for (let d = 0; d <= dmax; d += step) ticks.push(`<line x1="${X0 - 6}" x2="${X1 + 8}" y1="${Y(d)}" y2="${Y(d)}" class="situ-grid"/><text x="4" y="${Y(d) + 3.5}" class="situ-tick">${d ? d + " m" : "0"}</text>`);
    const marks = (def.marks || []).map(k => `<line x1="${X0 - 6}" x2="${X1 + 8}" y1="${Y(k.d)}" y2="${Y(k.d)}" class="situ-mark ${k.cls || ""}"/><text x="${X1 + 6}" y="${Y(k.d) - 4}" class="situ-mlab ${k.cls || ""}" text-anchor="end">${esc(k.l)}</text>`).join("");
    const apn = isApn(def);
    const boat = apn ? `<g class="situ-buoy"><ellipse cx="46" cy="${SURF - 2}" rx="9" ry="5" class="situ-hull"/><path d="M46 ${SURF - 7} v-12 h8 l-2 3 l2 3 h-8" class="situ-alpha"/></g>
        <line x1="46" y1="${SURF + 3}" x2="46" y2="${YB - 14}" class="situ-line"/><rect x="42" y="${YB - 16}" width="8" height="6" rx="2" class="situ-rock"/>`
      : def.shore ? `<path d="M0 ${SURF + 2} L0 14 Q14 6 26 16 Q36 10 42 ${SURF + 2} Z" class="situ-rock"/>`
      : `<g class="situ-boat"><path d="M8 ${SURF - 2} L52 ${SURF - 2} L46 ${SURF + 5} L14 ${SURF + 5} Z" class="situ-hull"/><rect x="20" y="${SURF - 9}" width="14" height="7" rx="2" class="situ-cab"/>
        <line x1="40" y1="${SURF - 2}" x2="40" y2="${SURF - 22}" class="situ-mast"/><path d="M40 ${SURF - 22} h9 l-3 4 l3 4 h-9 z" class="situ-alpha"/><path d="M40 ${SURF - 22} h4 v8 h-4 z" class="situ-alpha-w"/></g>`;
    const team = Math.max(1, Math.min(4, def.team || 2)), offs = [[0, 0], [-24, 9], [-20, -11], [-42, 2]];
    const divers = offs.slice(0, team).map(([x, y], i) => diver(x * 1.25, y * 1.25, i ? 1.05 : 1.3, i ? "situ-buddy" : "situ-me", apn)).join("");
    const [x0, y0] = pts[0];
    return `<svg class="situ-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(def.title)} : ${AA.L("profil de la plongée", "dive profile")}">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="situ-s1"/><stop offset="1" class="situ-s2"/></linearGradient></defs>
      <rect x="0" y="0" width="${W}" height="${SURF}" class="situ-sky"/>
      <rect x="0" y="${SURF}" width="${W}" height="${H - SURF}" fill="url(#${id})"/>
      <path d="M0 ${YB} Q60 ${YB - 8} 120 ${YB - 2} T240 ${YB - 4} T360 ${YB - 6} V${H} H0 Z" class="situ-floor"/>
      <path d="M-40 ${SURF} q10 -4 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" class="situ-wave"/>
      ${ticks.join("")}${marks}${boat}
      <polyline points="${x0},${y0}" class="situ-trace"/>
      <g class="situ-move" style="transform:translate(${x0}px,${y0}px)"><g class="situ-tilt">${divers}
        <g class="situ-bubs">${(apn ? [0] : [0, 1, 2, 3]).map(i => `<circle cx="${17 + i % 2 * 3}" cy="-8" r="${1.4 + i % 3}" class="situ-bub" style="--i:${i}"/>`).join("")}</g></g></g>
    </svg>`;
  }

  /* Instruments d'une étape. */
  function hud(def, s) {
    const flat = def.steps.every(x => !x.d), items = flat ? [] : [`<span class="situ-chip"><i>${AA.L("Profondeur", "Depth")}</i><b>${s.d ? fr(s.d) + " m" : AA.L("surface", "surface")}</b></span>`];
    if (!def.noP && !flat) items.push(`<span class="situ-chip"><i>${AA.L("P absolue", "Abs. pressure")}</i><b>${fr((def.patm || 1) + (s.d || 0) / 10)} bar</b></span>`);
    if (typeof s.t === "number" && !def.noT) items.push(`<span class="situ-chip"><i>${AA.L("Temps", "Time")}</i><b>${fr(s.t)} min</b></span>`);
    (s.hud || []).forEach(h => {
      if (Array.isArray(h)) items.push(`<span class="situ-chip ${h[2] || ""}"><i>${esc(h[0])}</i><b>${esc(h[1])}</b></span>`);
      else if (h.g === "bar") {
        const p = Math.max(0, Math.min(1, h.v / h.max)), m = h.mark != null ? h.mark / h.max : null;
        const st = h.dir === "hi" ? (h.v >= h.mark ? "bad" : h.v >= h.mark * .85 ? "warn" : "ok") : h.mark != null ? (h.v <= h.mark ? "bad" : h.v <= h.mark * 2 ? "warn" : "ok") : "ok";
        items.push(`<span class="situ-gauge ${st}"><i>${esc(h.l)}</i><span class="situ-track"><span class="situ-fill" style="--p:${p}"></span>${m != null ? `<span class="situ-lim" style="--p:${m}"></span>` : ""}</span><b>${esc(h.txt || fr(h.v) + " " + (h.u || ""))}</b></span>`);
      } else if (h.g === "bal") {
        const r = Math.max(5, Math.min(26, 12 * Math.sqrt(h.v)));
        items.push(`<span class="situ-bal ${h.cls || ""}"><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="${r}" class="situ-balc"/></svg><span><i>${esc(h.l)}</i><b>${esc(h.txt || "× " + fr(h.v))}</b></span></span>`);
      } else if (h.g === "ordi") {
        items.push(`<span class="situ-ordi ${h.cls || ""}"><i>${AA.L("Ordinateur", "Computer")}</i><span class="situ-lcd"><b>${esc(h.a)}</b><span>${esc(h.b || "")}</span>${h.c ? `<em>${esc(h.c)}</em>` : ""}</span></span>`);
      }
    });
    return `<div class="situ-hud">${items.join("")}</div>`;
  }

  AA.situHtml = def => {
    const g = geom(def), n = def.steps.length;
    const steps = def.steps.map((s, i) => `<section class="situ-step ${s.mood || ""}" data-i="${i}" ${i ? "hidden" : ""}>
        <p class="situ-when">${AA.icon ? AA.icon(s.mood === "bad" ? "stop" : s.mood === "warn" ? "eye" : s.mood === "ok" ? "check" : "dive") : ""}<span>${AA.L("Étape", "Step")} ${i + 1}/${n}${typeof s.t === "number" ? " · " + fr(s.t) + " min" : ""}${s.d != null && !g.flat ? " · " + (s.d ? fr(s.d) + " m" : "surface") : ""}</span></p>
        <h4>${esc(s.h)}</h4><p>${s.p}</p>${s.why ? `<p class="situ-why"><b>${AA.L("Pourquoi ?", "Why?")}</b> ${s.why}</p>` : ""}${hud(def, s)}</section>`).join("");
    const end = `<div class="situ-end" hidden><p class="eyebrow">${AA.icon ? AA.icon("bulb") : ""} ${AA.L("Ce qu’il faut retenir", "Key takeaways")}</p><ul>${(def.retenir || []).map(r => `<li>${r}</li>`).join("")}</ul>
        ${def.defi ? `<div class="situ-defi"><p><b>${AA.L("À toi :", "Your turn:")}</b> ${def.defi[0]}</p><button class="btn ghost sm" data-situ-defi>${AA.L("Voir la réponse", "Show the answer")}</button><p class="situ-ans" hidden>${def.defi[1]}</p></div>` : ""}</div>`;
    return `<figure class="situ" data-situ="${esc(def.id)}" data-pts="${g.pts.map(p => p.join(",")).join(";")}" data-i="0">
      <figcaption class="situ-head"><span class="eyebrow">${AA.icon ? AA.icon("play") : ""} ${AA.L("Mise en situation", "Scenario")}</span><b>${esc(def.title)}</b>${def.ctx ? `<span class="situ-ctx">${def.ctx}</span>` : ""}</figcaption>
      <div class="situ-grid2"><div class="situ-stage">${scene(def, g)}</div><div class="situ-text">${steps}</div></div>
      <div class="situ-nav"><button class="btn ghost sm" data-situ-go="-1" disabled aria-label="${AA.L("Étape précédente", "Previous step")}">${AA.icon ? AA.icon("back") : "‹"}</button>
        <div class="situ-dots">${def.steps.map((s, i) => `<button data-situ-to="${i}" class="${s.mood || ""}" aria-label="${AA.L("Étape", "Step")} ${i + 1}" ${i ? "" : 'aria-current="step"'}></button>`).join("")}</div>
        <button class="btn sm" data-situ-go="1">${AA.L("Étape suivante", "Next step")} ${AA.icon ? AA.icon("next") : "›"}</button></div>${end}</figure>`;
  };

  function go(fig, i) {
    const steps = u.$$(".situ-step", fig), n = steps.length; i = Math.max(0, Math.min(n, i));
    const last = i >= n, cur = Math.min(i, n - 1);
    fig.dataset.i = i;
    steps.forEach((s, k) => (s.hidden = k !== cur));
    const pts = fig.dataset.pts.split(";").map(p => p.split(",").map(Number));
    const [x, y] = pts[cur], prev = pts[Math.max(0, cur - 1)];
    const ang = cur ? Math.max(-38, Math.min(38, Math.atan2(y - prev[1], Math.max(8, x - prev[0])) * 180 / Math.PI)) : 0;
    const mv = u.$(".situ-move", fig), tl = u.$(".situ-tilt", fig);
    if (mv) mv.style.transform = `translate(${x}px,${y}px)`;
    if (tl) tl.style.transform = `rotate(${y <= pts[0][1] + 1 && cur ? 0 : ang}deg)`;
    const tr = u.$(".situ-trace", fig); if (tr) tr.setAttribute("points", pts.slice(0, cur + 1).map(p => p.join(",")).join(" "));
    const mood = steps[cur] && steps[cur].classList;
    fig.classList.toggle("is-warn", !!mood && mood.contains("warn")); fig.classList.toggle("is-bad", !!mood && mood.contains("bad"));
    fig.classList.toggle("at-surf", y <= pts[0][1] + 1);
    u.$$(".situ-dots button", fig).forEach((b, k) => { if (k === cur && !last) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); b.classList.toggle("seen", k < i); });
    const end = u.$(".situ-end", fig); if (end) end.hidden = !last;
    u.$(".situ-text", fig).hidden = last && fig.classList.contains("compact");
    const prevB = u.$('[data-situ-go="-1"]', fig), next = u.$('[data-situ-go="1"]', fig);
    if (prevB) prevB.disabled = i === 0;
    if (next) next.innerHTML = last ? `${AA.icon ? AA.icon("refresh") : ""} ${AA.L("Revoir depuis le début", "Watch again from the start")}` : i === n - 1 ? `${AA.L("Ce qu’il faut retenir", "Key takeaways")} ${AA.icon ? AA.icon("next") : ""}` : `${AA.L("Étape suivante", "Next step")} ${AA.icon ? AA.icon("next") : ""}`;
    if (last && end && !AA.a11y.reduced()) end.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  AA.situGo = go;

  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-situ-go],[data-situ-to],[data-situ-defi]"); if (!b) return;
    const fig = b.closest(".situ"); if (!fig) return;
    if (b.hasAttribute("data-situ-defi")) { const a = u.$(".situ-ans", fig); if (a) a.hidden = false; b.remove(); return; }
    const n = u.$$(".situ-step", fig).length, i = +fig.dataset.i;
    let to = b.hasAttribute("data-situ-to") ? +b.dataset.situTo : i + +b.dataset.situGo;
    if (i >= n && +b.dataset.situGo === 1) to = 0;
    if (AA.fx && AA.fx.sfx && AA.fx.sfx.tap) try { AA.fx.sfx.tap(); } catch (x) {}
    go(fig, to);
  });
})();
