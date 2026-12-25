/* =====================================================================
   Abysse Academy 2.15 · rendu « jeu vidéo »
   - AA.x3 : parallaxe (souris, gyroscope), cartes qui s'inclinent,
     bandeaux cinématiques, écran de victoire (médaille 3D, rayons,
     confettis, étoiles), battement de cœur pendant un secours.
   - Combats de boss et de gardien : arène en profondeur (abysses au
     loin, sol en perspective qui défile, neige marine sur deux plans,
     rayons), impacts (onde de choc, éclats), victoire cinématique.
   - #/collection : boussole des sites, carte des aventures, médailles
     et meilleurs profils, rôles joués, événements rares.
   Tout respecte « Réduire les animations » (préférence système ou
   réglage) : plus de parallaxe ni de particules, des fondus simples.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, C = AA.content, fx = AA.fx, ui = AA.ui, esc = u.esc, V = AA.views || {};
  const reduced = () => (AA.a11y && AA.a11y.reduced ? AA.a11y.reduced() : false);
  const X3 = (AA.x3 = {});
  const clamp = v => Math.max(-1, Math.min(1, v));

  /* ---------- Parallaxe ---------- */
  let tx = 0, ty = 0, raf = 0, base = null;
  const apply = () => { raf = 0; document.querySelectorAll("#view .x3").forEach(e => { e.style.setProperty("--tx", tx.toFixed(3)); e.style.setProperty("--ty", ty.toFixed(3)); }); };
  const ask = () => { if (!raf) raf = requestAnimationFrame(apply); };
  addEventListener("pointermove", e => { if (e.pointerType === "touch" || reduced()) return; tx = clamp(e.clientX / innerWidth * 2 - 1); ty = clamp(e.clientY / innerHeight * 2 - 1); ask(); }, { passive: true });
  addEventListener("deviceorientation", e => {
    if (e.gamma == null || reduced()) return;
    if (!base || Math.abs(e.beta - base.b) > 50) base = { b: e.beta, g: e.gamma };
    tx = clamp((e.gamma - base.g) / 22); ty = clamp((e.beta - base.b) / 22); ask();
  }, { passive: true });
  X3.refresh = ask;

  /* ---------- Cartes qui s'inclinent (souris seulement) ---------- */
  let tilted = null;
  const untilt = () => { if (tilted) { tilted.style.removeProperty("--rx"); tilted.style.removeProperty("--ry"); tilted.classList.remove("x3-on"); tilted = null; } };
  document.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse" || reduced()) return;
    const el = e.target.closest && e.target.closest(".x3-tilt");
    if (el !== tilted) untilt();
    if (!el) return;
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    tilted = el; el.classList.add("x3-on"); el.style.setProperty("--rx", (-y * 7).toFixed(2) + "deg"); el.style.setProperty("--ry", (x * 9).toFixed(2) + "deg");
    el.style.setProperty("--gx", ((x + .5) * 100).toFixed(1) + "%"); el.style.setProperty("--gy", ((y + .5) * 100).toFixed(1) + "%");
  }, { passive: true });
  document.addEventListener("pointerleave", untilt);

  /* ---------- Sons : battement de cœur, impact ---------- */
  const thump = (f, at, d, vol) => { const ac = fx.audio && fx.audio(); if (!ac) return; try { const o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime + at; o.type = "sine"; o.frequency.setValueAtTime(f, t0); o.frequency.exponentialRampToValueAtTime(f * .55, t0 + d); g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + .015); g.gain.exponentialRampToValueAtTime(.0001, t0 + d); o.connect(g).connect(ac.destination); o.start(t0); o.stop(t0 + d + .05); } catch (e) {} };
  X3.heart = () => { thump(70, 0, .14, .22); thump(60, .16, .16, .16); };
  X3.boom = () => { thump(110, 0, .35, .28); };

  /* ---------- Bandeau cinématique (dans une scène) ---------- */
  X3.banner = (scope, kick, title, kind) => {
    if (!scope) return;
    const d = document.createElement("div"); d.className = "x3-ban k-" + (kind || "info") + (reduced() ? " rm" : ""); d.setAttribute("aria-hidden", "true");
    d.innerHTML = `<i class="x3-ban-l"></i><span>${esc(kick || "")}</span><b>${esc(title || "")}</b>`;
    scope.appendChild(d); setTimeout(() => d.remove(), reduced() ? 1200 : 2400);
  };

  /* ---------- Écran de victoire ---------- */
  X3.victory = o => {
    const rm = reduced(), R = o.rank || {}, d = document.createElement("div");
    d.className = "x3-vic" + (rm ? " rm" : "") + (R.k === "legend" ? " legend" : ""); d.setAttribute("aria-hidden", "true");
    const conf = rm ? "" : Array.from({ length: 26 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(1.4 + (i % 5) * .25).toFixed(2)}s;--l:${((i * 7) % 10) / 20}s;--h:${(i * 47) % 360}"></i>`).join("");
    d.innerHTML = `<i class="x3-bar t"></i><i class="x3-bar b"></i><i class="x3-vrays"></i><i class="x3-vglow"></i>
      <div class="x3-vin"><p class="x3-vk">${esc(o.kick || "")}</p>
        <div class="x3-coin tq-${R.k || "ok"}"><div class="x3-coin-f">${AA.icon(R.icon || "trophy")}</div><i class="x3-shine"></i></div>
        <b class="x3-vt">${esc(o.title || "")}</b>${R.label ? `<span class="x3-vr">${esc(R.label)}${o.pct != null ? " · " + o.pct + " %" : ""}${o.expert ? " · " + esc(t("aw.mode.expert")) : ""}</span>` : ""}
        ${o.stars != null ? `<div class="x3-vs">${[1, 2, 3].map(k => `<i class="${k <= o.stars ? "on" : ""}" style="--k:${k}">${AA.icon("star")}</i>`).join("")}</div>` : ""}
        ${o.stats ? `<div class="x3-vst">${o.stats.map(([k, v]) => `<span><small>${esc(k)}</small><b>${esc(String(v))}</b></span>`).join("")}</div>` : ""}</div>
      <div class="x3-conf">${conf}</div>`;
    document.body.appendChild(d);
    if (!rm && o.stars) for (let k = 1; k <= o.stars; k++) setTimeout(() => fx.sfx.tick(), 900 + k * 230);
    if (!rm) { X3.boom(); fx.buzz([30, 50, 80]); }
    setTimeout(() => d.classList.add("out"), rm ? 1100 : 2700);
    setTimeout(() => d.remove(), rm ? 1500 : 3400);
  };

  /* ---------- Collection : calculs ---------- */
  const tierOf = id => (AA.tier ? AA.tier.of("story", id) : null) || { k: "none", r: 0, icon: "wave", label: "" };
  const doneOf = id => !!((AA.S.story || {})[id] || {}).done;
  const SITES = () => Object.keys(C.awSites || {});
  function stats() {
    const S = AA.S, X = S.awx || {}, sites = {}, roles = {};
    C.stories.forEach(s => { if (!doneOf(s.id)) return; sites[s.site] = (sites[s.site] || 0) + 1; roles[s.roleK] = (roles[s.roleK] || 0) + 1; });
    return { sites, roles, medals: C.stories.filter(s => doneOf(s.id)).length, ev: Object.keys(X.ev || {}).filter(k => (C.awEvents || []).some(e => e.id === k)).length, resc: X.resc || 0 };
  }
  /* Boussole : un secteur par site, allumé dès qu'une aventure y est finie. */
  function compass(big) {
    const K = SITES(), st = stats(), n = K.length, R = 46, cx = 50, cy = 50;
    const arc = i => { const a0 = (i / n) * 2 * Math.PI - Math.PI / 2 + .04, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2 - .04, r0 = 20;
      const p = (a, r) => `${(cx + Math.cos(a) * r).toFixed(2)} ${(cy + Math.sin(a) * r).toFixed(2)}`;
      return `M${p(a0, r0)} L${p(a0, R)} A${R} ${R} 0 0 1 ${p(a1, R)} L${p(a1, r0)} A${r0} ${r0} 0 0 0 ${p(a0, r0)}Z`; };
    const lab = i => { const a = ((i + .5) / n) * 2 * Math.PI - Math.PI / 2; return [cx + Math.cos(a) * 33, cy + Math.sin(a) * 33]; };
    const lit = K.filter(k => st.sites[k]).length;
    return `<div class="x3-comp ${big ? "big" : ""}" role="img" aria-label="${esc(t("aw2.compass"))} : ${lit}/${n}"><svg viewBox="0 0 100 100" aria-hidden="true">
      <defs><radialGradient id="x3cg"><stop offset="0" stop-color="#FFE7A3"/><stop offset="1" stop-color="#F2B035"/></radialGradient></defs>
      <circle cx="50" cy="50" r="49" class="x3-comp-ring"/>${K.map((k, i) => `<path class="x3-sec ${st.sites[k] ? "on" : ""}" style="--i:${i}" d="${arc(i)}"/>`).join("")}
      ${big ? K.map((k, i) => { const [x, y] = lab(i); return `<text x="${x.toFixed(1)}" y="${(y + 1.6).toFixed(1)}" text-anchor="middle" class="x3-sec-t ${st.sites[k] ? "on" : ""}">${esc(C.awSites[k].short || C.awSites[k].label)}</text>`; }).join("") : ""}
      <g class="x3-needle"><path d="M50 26 L54 50 L50 74 L46 50Z" fill="url(#x3cg)"/><circle cx="50" cy="50" r="3.2" fill="#1b2433"/></g>
      <text x="50" y="${big ? 96 : 97}" text-anchor="middle" class="x3-comp-n">${lit}/${n}</text></svg></div>`;
  }
  X3.hero = () => {
    const st = stats();
    return `<a class="card x3-hero x3-tilt" href="#/collection">${compass(false)}<span class="grow"><b>${t("aw2.colHero")}</b><span class="small muted">${t("aw2.colHeroS", { n: st.medals, s: SITES().filter(k => st.sites[k]).length, S: SITES().length, e: st.ev })}</span></span>${AA.icon("next")}</a>`;
  };
  const spark = d => {
    if (!d || d.length < 2) return "";
    const mx = Math.max(10, ...d), W = 100, H = 30, X = i => (i / (d.length - 1)) * W, Y = v => 3 + v / mx * (H - 6);
    return `<svg class="x3-spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="M0 3 ${d.map((v, i) => `L${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join(" ")} L${W} 3" /></svg>`;
  };

  AA.view("collection", {
    tab: "train",
    render(el) {
      const st = stats(), S = AA.S, open = s => !s.unlock || S.unlockAll || AA.game.met(s.unlock);
      const L = C.stories, cols = 4, rows = Math.ceil(L.length / cols), rowH = 92;
      const pos = L.map((s, i) => { const r = Math.floor(i / cols), k = i % cols, col = r % 2 ? cols - 1 - k : k; return [12.5 + col * 25, r * rowH + rowH / 2]; });
      const route = pos.map((p, i) => (i ? "L" : "M") + (p[0] * 4).toFixed(0) + " " + p[1].toFixed(0)).join(" ");
      const pins = L.map((s, i) => { const T = tierOf(s.id), ok = open(s), [x, y] = pos[i], site = C.awSites[s.site] || {};
        return `<a class="x3-pin tq-${T.k} ${doneOf(s.id) ? "done" : ""} ${ok ? "" : "off"}" href="#/story/${s.id}" style="left:${x}%;top:${y}px" aria-label="${esc(s.title)}${T.label ? " · " + esc(T.label) : ""}">
          <span class="x3-pin-b">${AA.icon(ok ? (doneOf(s.id) ? T.icon : site.icon || s.icon) : "lock")}</span><span class="x3-pin-l" aria-hidden="true">${esc(s.title)}</span></a>`; }).join("");
      const medals = L.map(s => { const T = tierOf(s.id), r = (S.story || {})[s.id] || {}, bp = r.bp, site = C.awSites[s.site] || {}, role = (C.awRoles || {})[s.roleK] || {};
        return `<a class="card x3-med x3-tilt tq-${T.k}" href="#/story/${s.id}"><span class="x3-medc"><span>${AA.icon(T.r ? T.icon : "wave")}</span></span>
          <span class="x3-medt"><b>${esc(s.title)}</b><span class="xs muted">${esc(site.label || "")} · ${esc(role.short || "")}</span>
          <span class="xs">${T.r ? esc(T.label) + (bp ? " · " + t("aw2.best", { p: bp.p }) : "") + (r.expert ? " · " + esc(t("aw.mode.expert")) : "") : t("aw2.none")}</span></span>${spark(bp && bp.d)}</a>`; }).join("");
      const roles = Object.entries(C.awRoles || {}).filter(([k]) => L.some(s => s.roleK === k)).map(([k, r]) => `<div class="x3-role ${st.roles[k] ? "on" : ""}"><span class="medal">${AA.icon(r.icon)}</span><span><b>${esc(r.label)}</b><span class="xs muted">${t("aw2.rolesN", { n: st.roles[k] || 0 })}</span></span></div>`).join("");
      const seen = (S.awx || {}).ev || {}, E = C.awEvents || [];
      const evs = E.map(e => seen[e.id] ? `<div class="x3-ev on"><span class="medal">${AA.icon(e.icon)}</span><span><small>${esc(e.kind)}</small><b>${esc(e.title)}</b></span></div>` : `<div class="x3-ev"><span class="medal">${AA.icon("lock")}</span><span><small>${esc(e.kind)}</small><b>${t("aw2.unknown")}</b></span></div>`).join("");
      el.innerHTML = `${ui.head(t("aw2.colT"), "story")}<p class="muted">${t("aw2.colS")}</p>
        <section class="card x3-colcomp">${compass(true)}<div><h3>${t("aw2.compass")}</h3><p class="small muted">${t("aw2.compassS")}</p>
          <p class="chip gold">${AA.icon("trophy")} ${st.medals}/${L.length}</p> <p class="chip">${AA.icon("buoy")} ${t("aw2.resc", { n: st.resc })}</p></div></section>
        <div class="section-title"><h3>${t("aw2.map")}</h3></div>
        <div class="x3-map x3" style="height:${rows * rowH}px"><svg class="x3-map-bg" viewBox="0 0 400 ${rows * rowH}" preserveAspectRatio="none" aria-hidden="true"><path class="x3-route" d="${route}"/></svg>${pins}</div>
        <div class="section-title"><h3>${t("aw2.medals")}</h3></div><div class="x3-meds">${medals}</div>
        <div class="section-title"><h3>${t("aw2.roles")}</h3></div><div class="x3-roles">${roles}</div>
        <div class="section-title"><h3>${t("aw2.events")}</h3></div><p class="small muted">${t("aw2.eventsS", { n: E.filter(e => seen[e.id]).length, t: E.length })}</p><div class="x3-evs">${evs}</div>`;
      ask();
    }
  });

  /* ---------- Combats de boss et de gardien en 3D ---------- */
  const layers = `<div class="x3-cb" aria-hidden="true"><i class="x3-god"></i><i class="x3-far"></i><div class="x3-grid"><i></i></div><i class="x3-snow a"></i><i class="x3-snow b"></i></div>`;
  const fly = (A, cls, html, ms) => { const d = document.createElement("div"); d.className = cls; d.setAttribute("aria-hidden", "true"); d.innerHTML = html || ""; A.appendChild(d); setTimeout(() => d.remove(), ms); };
  const vicSeen = new Set();
  function deco3(el, name, args) {
    [u.$("#btA", el), u.$(".bt-stage", el)].forEach(A => {
      if (!A || A.dataset.x3) return; A.dataset.x3 = "1"; A.classList.add("x3", "x3-arena");
      const bg = u.$(".bt-bg", A); if (bg) bg.insertAdjacentHTML("afterbegin", layers); else A.insertAdjacentHTML("afterbegin", layers);
      if (A.id !== "btA") return;
      new MutationObserver(muts => muts.forEach(mu => mu.addedNodes.forEach(n => {
        if (!n.classList || reduced()) return;
        if (n.classList.contains("bt-dmg")) {
          const crit = n.classList.contains("crit"), boss = u.$("#btBoss", A);
          fly(A, "x3-shock" + (crit ? " crit" : ""), "<i></i><i></i>", 900);
          if (boss) { boss.classList.remove("x3-hit"); boss.getBoundingClientRect(); boss.classList.add("x3-hit"); }
          A.classList.remove("x3-punch"); A.getBoundingClientRect(); A.classList.add("x3-punch");
          if (crit) X3.boom();
        } else if (n.classList.contains("bt-wave")) {
          fly(A, "x3-shards", Array.from({ length: 10 }, (_, i) => `<i style="--a:${i * 36}deg;--d:${(i % 3) * .06}s"></i>`).join(""), 1100);
          A.classList.remove("x3-hurt"); A.getBoundingClientRect(); A.classList.add("x3-hurt");
        }
      }))).observe(A, { childList: true });
    });
    const r = u.$(".bt-res", el);
    if (r && !r.dataset.x3) {
      r.dataset.x3 = "1";
      let def = null; try { def = name === "boss" ? AA.games.final((args && args[0]) || AA.game.goalWorld()) : AA.games.mini((args && args[0]) || ""); } catch (e) {}
      const rec = def ? ((name === "boss" ? AA.S.boss : AA.S.minis) || {})[def.id] : null, key = name + ":" + (def ? def.id : "") + ":" + (rec ? rec.tries : 0);
      if (r.classList.contains("won") && !vicSeen.has(key)) {
        vicSeen.add(key);
        const pct = +((u.$(".bt-stats .chip", r) || {}).textContent || "").replace(/\D+/g, "") || null;
        X3.victory({ kick: t(name === "boss" ? "ep.win" : "gm.wonT"), title: def ? def.name : "", rank: { k: name === "boss" ? "legend" : "top", icon: "trophy", label: def ? def.title || "" : "" }, pct });
      }
    }
    ask();
  }
  ["boss", "gardien"].forEach(name => {
    const v = V[name]; if (!v) return; const r0 = v.render;
    v.render = function (el, args) { const out = r0.call(this, el, args); try { deco3(el, name, args); } catch (e) { console.error(e); } return out; };
  });
  /* Les aventures aussi profitent de la parallaxe dès leur affichage. */
  if (V.story) { const r0 = V.story.render; V.story.render = function (el, args) { const out = r0.call(this, el, args); ask(); return out; }; }
})();
