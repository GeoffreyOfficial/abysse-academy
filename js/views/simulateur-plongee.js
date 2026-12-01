/* =====================================================================
   Abysse Academy 2.12
   1. Simulateur de plongée (remplace « Palier en direct », route #/palier)
      La mer en coupe, un plongeur animé. On ne contrôle que le gilet
      (gonfler / purger) et les poumons. Flottabilité réaliste : le gilet
      et la combinaison changent de volume avec la profondeur (Mariotte),
      le bloc s'allège en se vidant, inertie et frottement de l'eau.
      L'ordinateur est SILENCIEUX : pas d'alarme ni de couleur, le joueur
      lit les chiffres. Le débrief explique tout après coup.
      Modèle de désaturation FICTIF (3 compartiments) : ni MN90, ni un
      algorithme d'ordinateur réel.
   2. L'aquarium quitte l'espace Jeux : il rejoint le Profil (collection).
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, C = AA.content, G = AA.game, ui = AA.ui, fx = AA.fx, V = AA.views, esc = u.esc;
  const games = () => { const s = AA.S; s.games = s.games || {}; return s.games; };
  const here = () => (location.hash.replace(/^#\/?/, "").split("/")[0] || "home") === "palier";
  const reduced = () => !!(AA.a11y && AA.a11y.reduced && AA.a11y.reduced());
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const f1 = x => (Math.round(x * 10) / 10).toFixed(1).replace(".", ",");
  const mmss = s => u.mmss(Math.max(0, Math.round(s)));
  const missions = () => (C.dive && C.dive.missions) || [];

  /* =================================================================
     Modèle physique et ordinateur
     ================================================================= */
  const M = {
    COMPS: [{ h: 5, R: 2.7 }, { h: 15, R: 2.0 }, { h: 40, R: 1.6 }], N2: 0.79,
    CAP: 15, SUIT: 6, INF: 4, PUR: 2, LUNG: 1.6, LUNG_EX: 1.3, LUNG_T: 0.9, OSC: 0.45, MASS: 200, DRAG: 300, FAST: 12, SAFE: 180,
    /* 2.12.2 : gonflage et purge progressifs (une petite touche = un petit réglage),
       amortissement de l'eau (LIN) et aide à la stabilisation propre à chaque mission (HELP × m.help). */
    RAMP: 1.2, RAMP0: 0.2, LIN: 30, HELP: 150,
    ramp: x => Math.min(1, M.RAMP0 + (1 - M.RAMP0) * x / M.RAMP),
    P: d => 1 + d / 10,
    /* Lest net hors gilet et combinaison (kg) : le bloc s'allège en se vidant (≈ 2,9 kg d'air pour 200 bar). */
    base: air => -5 - 0.0145 * Math.max(0, air),
    ceil(L) { let c = 0; L.forEach((x, i) => { const k = (x / M.COMPS[i].R - 1) * 10; if (k > c) c = k; }); return c; },
    ndl(L, d) {
      const pn = M.N2 * M.P(d); let m = Infinity;
      L.forEach((x, i) => { const { h, R } = M.COMPS[i]; if (pn <= R) return; const v = x >= R ? 0 : h * Math.log2((pn - x) / (pn - R)); if (v < m) m = v; });
      return m;
    },
    /* Paliers restants si l'on remontait maintenant : [{d, m}] + durée totale de remontée (min). */
    plan(L0, d) {
      const c = M.ceil(L0), out = []; let L = L0.slice(), tot = 0;
      if (c > 0.05) {
        for (let sd = Math.max(3, Math.ceil(c / 3 - 1e-9) * 3); sd >= 3; sd -= 3) {
          const next = sd - 3, pn = M.N2 * M.P(sd); let m = 0;
          L.forEach((x, i) => { const { h, R } = M.COMPS[i], T = R * (1 + next / 10); if (x > T) m = Math.max(m, pn >= T ? 999 : h * Math.log2((x - pn) / (T - pn))); });
          if (m > 0) { out.push({ d: sd, m }); tot += m; L = L.map((x, i) => pn + (x - pn) * Math.pow(2, -m / M.COMPS[i].h)); }
        }
      }
      return { stops: out, tts: tot + d / 10 };
    },
    make(id) {
      const m = missions().find(x => x.id === id) || missions()[0];
      let L = M.COMPS.map(() => M.N2);
      if (m.bt) { const pn = M.N2 * M.P(m.d0); L = L.map((x, i) => pn + (x - pn) * Math.pow(2, -m.bt / M.COMPS[i].h)); }
      const P = M.P(m.d0), vb = m.d0 > 0 ? -(M.base(m.air) + M.SUIT / P) : 2 - (M.base(m.air) + M.SUIT);
      return { m, id: m.id, d: m.d0, v: 0, vs: 0, t: m.bt * 60, t0: m.bt * 60, L, c: M.ceil(L), air: m.air, bcd: Math.max(0, vb * P), maxD: m.d0, floor: m.floor,
        started: m.d0 > 0, ph: 0, hold: false, holdD0: 0, apnea: [], fast: [], fastAcc: 0, fastD0: 0, fastOpen: null, ceilAcc: 0, ceilOpen: null, ceilEv: [],
        yoyo: 0, lo: Infinity, asc: false, floorHit: null, onFloor: false, safeT: 0, stab: 0, goalOk: false, goalJust: false, hadDeco: M.ceil(L) > 0.05,
        prof: [[m.bt * 60, m.d0, M.ceil(L)]], lastS: m.bt * 60, exh: 0, done: false, why: null,
        help: m.help == null ? 0.5 : m.help, lung: 0, ex: false, infT: 0, purT: 0 };
    },
    /* Poumon ballast : s.lung est l'écart volontaire (inspiration profonde +, expiration forcée −),
       la respiration normale (petite oscillation) s'efface quand on force l'une ou l'autre. */
    lift(s) {
      const P = M.P(s.d), lg = s.lung || 0, norm = s.calm ? 0 : M.OSC * Math.sin(s.ph) * (1 - Math.min(1, Math.abs(lg) / M.LUNG));
      return M.base(s.air) + M.SUIT / P + s.bcd / P + lg + norm;
    },
    damp: s => M.LIN + M.HELP * (s.help || 0),
    /* Avance de h secondes. inp = { inf, pur, hold (inspirer), ex (expirer), calm } */
    step(s, h, inp) {
      if (s.done) return s;
      inp = inp || {};
      const P = M.P(s.d);
      s.infT = inp.inf ? (s.infT || 0) + h : 0; s.purT = inp.pur ? (s.purT || 0) + h : 0;
      if (inp.inf && s.air > 0) { const q = M.INF * M.ramp(s.infT) * h; s.bcd += q; s.air -= q / 12; }
      if (inp.pur) s.bcd = Math.max(0, s.bcd - M.PUR * P * M.ramp(s.purT) * h);
      if (s.bcd / P > M.CAP) s.bcd = M.CAP * P; /* soupape de surpression */
      /* Poumons : respiration normale (petite oscillation) ou inspiration bloquée. */
      if (inp.hold && !s.hold) { s.hold = true; s.holdD0 = s.d; s.holdEv = null; }
      if (!inp.hold) s.hold = false;
      s.ex = !!inp.ex && !s.hold;
      const lt = s.hold ? M.LUNG : s.ex ? -M.LUNG_EX : 0;
      s.lung = (s.lung || 0) + (lt - (s.lung || 0)) * Math.min(1, h / M.LUNG_T);
      if (s.hold && s.holdD0 - s.d >= 1) {
        if (!s.holdEv) { s.holdEv = { t: s.t, d: s.holdD0, m: 0 }; s.apnea.push(s.holdEv); }
        s.holdEv.m = Math.max(s.holdEv.m, s.holdD0 - s.d);
      }
      s.calm = !!inp.calm;
      const ph0 = s.ph; s.ph += h * 2 * Math.PI / 4.5;
      if (!s.hold && !s.ex && Math.sin(ph0) > 0 && Math.sin(s.ph) <= 0) s.exh++;
      /* Archimède, inertie, frottement */
      const lift = M.lift(s), a = (-lift * 9.81 - M.DRAG * s.v * Math.abs(s.v) - M.damp(s) * s.v) / M.MASS;
      s.v += a * h; s.d += s.v * h;
      if (s.d <= 0) { s.d = 0; if (s.v < 0) s.v = 0; }
      if (s.d >= s.floor) { s.d = s.floor; if (s.v > 0) s.v = 0; if (!s.floorHit && s.started) s.floorHit = { t: s.t, d: s.floor }; s.onFloor = true; } else s.onFloor = false;
      /* Tissus (modèle fictif) et air */
      const hm = h / 60, pn = M.N2 * M.P(s.d);
      s.L = s.L.map((x, i) => pn + (x - pn) * Math.pow(2, -hm / M.COMPS[i].h));
      s.air -= 20 * M.P(s.d) / 12 * hm; s.t += h;
      s.c = M.ceil(s.L); if (s.c > 0.05) s.hadDeco = true;
      s.maxD = Math.max(s.maxD, s.d); if (s.d >= 3) s.started = true;
      /* Vitesse lissée (comme un ordinateur) */
      const up = -s.v * 60; s.vs += (up - s.vs) * Math.min(1, h / 0.7);
      if (s.vs > M.FAST) {
        if (!s.fastAcc) s.fastD0 = s.d; s.fastAcc += h;
        if (s.fastAcc >= 2 && !s.fastOpen) { s.fastOpen = { t0: s.t - s.fastAcc, t1: s.t, a: s.fastD0, b: s.d, v: s.vs }; s.fast.push(s.fastOpen); }
        if (s.fastOpen) { s.fastOpen.v = Math.max(s.fastOpen.v, s.vs); s.fastOpen.b = s.d; s.fastOpen.t1 = s.t; }
      } else if (s.vs < M.FAST - 2 || !s.fastOpen) { s.fastOpen = null; s.fastAcc = 0; }
      /* Plafond franchi (au-delà d'une petite tolérance, plus de 3 s) */
      if (s.d < s.c - 0.5) {
        s.ceilAcc += h;
        if (s.ceilAcc > 3 && !s.ceilOpen) { s.ceilOpen = { t: s.t, d: s.d, c: s.c }; s.ceilEv.push(s.ceilOpen); }
        if (s.ceilOpen) { s.ceilOpen.d = Math.min(s.ceilOpen.d, s.d); s.ceilOpen.c = Math.max(s.ceilOpen.c, s.c); }
      } else { s.ceilAcc = 0; s.ceilOpen = null; }
      /* Yo-yo : redescendre de 2,5 m pendant la remontée finale */
      if (!s.asc && s.started && s.d < Math.min(s.maxD - 3, 15)) { s.asc = true; s.lo = s.d; }
      if (s.asc) { if (s.d < s.lo) s.lo = s.d; else if (s.d - s.lo >= 2.5) { s.yoyo++; s.lo = s.d; } }
      /* Palier de sécurité */
      if (s.maxD > 10 && s.d >= 2.5 && s.d <= 6.5 && Math.abs(s.vs) < 5) s.safeT += h;
      /* Objectif de stabilisation */
      const g = s.m.goal;
      if (g && g.k === "stab" && !s.goalOk && Math.abs(s.d - g.d) <= 1 && Math.abs(s.vs) < 4) { s.stab += h; if (s.stab >= g.s) { s.goalOk = true; s.goalJust = true; } }
      if (s.t - s.lastS >= 1.5) { s.lastS = s.t; s.prof.push([s.t, s.d, s.c]); }
      if (s.air <= 0) { s.air = 0; M.end(s, "out"); }
      else if (s.started && s.d <= 0.15) M.end(s, "surface");
      else if (s.t - s.t0 > 150 * 60) M.end(s, "abort");
      return s;
    },
    end(s, why) { if (s.done) return s; s.done = true; s.why = why; s.fastOpen = null; s.cEnd = s.c; s.prof.push([s.t, s.d, s.c]); return s; },
    /* Débrief : erreurs (avec pénalité), points positifs, score, étoiles. */
    debrief(s) {
      const F = [], Gd = [], m = s.m, surf = s.why === "surface";
      const add = (k, pen, vars, at) => F.push({ k, pen, vars: vars || {}, t: at });
      if (s.why === "abort") add("abort", 100);
      if (s.why === "out") add("out", 100, { d: f1(s.d) }, s.t);
      if (s.fast.length) { const w = s.fast.reduce((a, b) => (b.v > a.v ? b : a)); add("fast", Math.min(36, 12 * s.fast.length), { n: s.fast.length, v: Math.round(w.v), a: f1(w.a), b: f1(w.b) }, w.t0); }
      const skip = surf && s.cEnd > 0.3;
      /* Un plafond franchi seulement dans la dernière montée vers la surface, c'est le palier sauté : compté une fois. */
      const ceils = skip ? s.ceilEv.filter(e => s.t - e.t > 60) : s.ceilEv;
      if (ceils.length) { const e = ceils[0]; add("ceil", 30, { d: f1(e.d), c: f1(e.c) }, e.t); }
      if (skip) add("skip", 45, { c: Math.max(3, Math.ceil(s.cEnd / 3 - 1e-9) * 3) }, s.t);
      if (surf && !skip && s.maxD > 10 && s.safeT < M.SAFE) add("safe", s.safeT < 60 ? 15 : 8, { s: mmss(s.safeT) });
      if (s.yoyo) add("yoyo", Math.min(16, 8 * s.yoyo), { n: s.yoyo });
      if (s.apnea.length) { const w = s.apnea.reduce((a, b) => (b.m > a.m ? b : a)); add("apnea", 25, { m: f1(w.m) }, w.t); }
      if (s.floorHit) add("floor", 5, { d: f1(s.floorHit.d) }, s.floorHit.t);
      if (m.max && s.maxD > m.max) add("deep", 10, { d: f1(s.maxD), p: m.goal ? m.goal.d : m.max });
      if (surf && s.air < 50) add("air", 15, { b: Math.round(s.air) });
      if (m.goal && m.goal.k === "stab" && !s.goalOk && s.why !== "abort") add("goal", 20, { s: m.goal.s, d: m.goal.d });
      F.sort((a, b) => b.pen - a.pen);
      if (s.why !== "abort" && s.why !== "out") {
        if (!s.fast.length) Gd.push(t("sx.g.speed"));
        if (s.hadDeco && !s.ceilEv.length && !skip) Gd.push(t("sx.g.stops"));
        if (s.maxD > 10 && s.safeT >= M.SAFE) Gd.push(t("sx.g.safe"));
        if (s.air >= 50) Gd.push(t("sx.g.air", { b: Math.round(s.air) }));
        if (s.goalOk) Gd.push(t("sx.g.goal", { d: m.goal.d }));
        if (!s.floorHit) Gd.push(t("sx.g.trim"));
      }
      const pen = F.reduce((a, f) => a + f.pen, 0), score = Math.max(0, 100 - pen);
      return { score, stars: score >= 90 ? 3 : score >= 70 ? 2 : score >= 45 ? 1 : 0, faults: F, goods: Gd };
    }
  };

  /* =================================================================
     Rendu de la mer en coupe (canvas)
     ================================================================= */
  const WATER = [[0, [64, 186, 222]], [5, [38, 146, 196]], [12, [26, 108, 164]], [20, [18, 80, 132]], [30, [12, 55, 100]], [45, [6, 32, 66]]];
  const waterAt = d => {
    d = clamp(d, 0, 45); let i = 0; while (i < WATER.length - 2 && WATER[i + 1][0] < d) i++;
    const [d0, a] = WATER[i], [d1, b] = WATER[i + 1], k = (d - d0) / (d1 - d0);
    return a.map((x, j) => Math.round(x + (b[j] - x) * k));
  };
  const rgb = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a == null ? 1 : a})`;
  const hash = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

  function Scene(cv, s) {
    const ctx = cv.getContext("2d"), S = { W: 300, H: 400, dpr: 1, ppm: 30, cam: null, bubbles: [], parts: [], fish: [], puffs: [], hiss: [], time: 0, fishT: 4, exh: s.exh };
    const N = reduced() ? 30 : 70;
    for (let i = 0; i < N; i++) S.parts.push({ x: Math.random(), z: s.d + (Math.random() - 0.5) * 20, r: 0.6 + Math.random() * 1.6, a: 0.25 + Math.random() * 0.45 });
    S.resize = () => {
      const r = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
      S.W = Math.max(100, r.width); S.H = Math.max(100, r.height); S.dpr = dpr;
      cv.width = Math.round(S.W * dpr); cv.height = Math.round(S.H * dpr);
      S.ppm = clamp(S.H / 13, 18, 46); S.vig = null;
    };
    const Y = z => (z - S.cam) * S.ppm;
    const DX = () => S.W * 0.36;
    /* Point du plongeur (repère local) vers l'écran */
    const toWorld = (lx, ly, k, ang, y0) => { const c = Math.cos(ang), sn = Math.sin(ang); return [DX() + (lx * c - ly * sn) * k, y0 + (lx * sn + ly * c) * k]; };
    S.draw = (dt, inp) => {
      const { W, H } = S, ppm = S.ppm, rm = reduced(); S.time += dt;
      const tgt = clamp(s.d - (H * 0.46) / ppm, -2.4, Math.max(-2.4, s.floor + 1.4 - H / ppm));
      S.cam = S.cam == null ? tgt : S.cam + (tgt - S.cam) * Math.min(1, dt * 3.5);
      ctx.setTransform(S.dpr, 0, 0, S.dpr, 0, 0);
      const zTop = S.cam, zBot = S.cam + H / ppm, ySurf = Y(0);
      /* Eau */
      const g = ctx.createLinearGradient(0, 0, 0, H);
      [0, 0.33, 0.66, 1].forEach(k => g.addColorStop(k, rgb(waterAt(zTop + (zBot - zTop) * k))));
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      /* Rayons de lumière */
      if (zTop < 26) {
        const a0 = 0.09 * (1 - Math.max(0, zTop) / 26);
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        for (let i = 0; i < 5; i++) {
          const sw = rm ? 0 : Math.sin(S.time * 0.25 + i * 1.7) * 18, x = W * (0.1 + i * 0.21) + sw, len = 24 * ppm;
          const rg = ctx.createLinearGradient(0, Math.max(0, ySurf), 0, ySurf + len); rg.addColorStop(0, `rgba(210,245,255,${a0})`); rg.addColorStop(1, "rgba(210,245,255,0)");
          ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(x - 10, ySurf); ctx.lineTo(x + 14, ySurf); ctx.lineTo(x + 70, ySurf + len); ctx.lineTo(x + 10, ySurf + len); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      }
      /* Décor du fond (tombant, épave, rochers) */
      drawFloor(zTop, zBot);
      /* Ciel, vagues, bateau, bout */
      if (ySurf > -60) {
        const wave = x => ySurf + (rm ? 0 : Math.sin(x * 0.035 + S.time * 1.6) * 3 + Math.sin(x * 0.011 - S.time * 0.9) * 2.5);
        const bx = W * 0.68, bob = rm ? 0 : Math.sin(S.time * 1.2) * 2;
        /* bout de palier et lest */
        ctx.strokeStyle = "rgba(240,230,200,.55)"; ctx.lineWidth = 1.5; ctx.beginPath();
        const ropeEnd = Y(9);
        for (let y = ySurf; y <= ropeEnd; y += 8) { const sx = bx + 20 + (rm ? 0 : Math.sin(y * 0.02 + S.time * 0.7) * 3); if (y === ySurf) ctx.moveTo(sx, y); else ctx.lineTo(sx, y); }
        ctx.stroke(); ctx.fillStyle = "#3b3f46"; ctx.fillRect(bx + 14, ropeEnd, 12, 9);
        if (ySurf > 0) {
          const sky = ctx.createLinearGradient(0, 0, 0, ySurf); sky.addColorStop(0, "#9fd3ee"); sky.addColorStop(1, "#dff3fb");
          ctx.fillStyle = sky; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); for (let x = W; x >= 0; x -= 8) ctx.lineTo(x, wave(x)); ctx.closePath(); ctx.fill();
          ctx.fillStyle = "rgba(255,244,200,.9)"; ctx.beginPath(); ctx.arc(W * 0.86, Math.min(ySurf * 0.45, 40), 12, 0, 7); ctx.fill();
        }
        /* coque du bateau */
        ctx.save(); ctx.translate(bx, ySurf + bob);
        ctx.fillStyle = "#f4f1ea"; ctx.beginPath(); ctx.moveTo(-60, -14); ctx.lineTo(60, -14); ctx.lineTo(48, 10); ctx.quadraticCurveTo(0, 16, -52, 8); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#c0392b"; ctx.fillRect(-58, -6, 114, 3);
        ctx.fillStyle = "#dfe7ec"; ctx.fillRect(-22, -30, 34, 16); ctx.fillStyle = "#5c7a8c"; ctx.fillRect(-18, -26, 10, 7); ctx.fillRect(-4, -26, 10, 7);
        ctx.strokeStyle = "#555"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(30, -14); ctx.lineTo(30, -40); ctx.stroke();
        ctx.fillStyle = "#e63946"; ctx.fillRect(30, -40, 14, 9); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(30, -40); ctx.lineTo(44, -31); ctx.lineTo(41, -31); ctx.lineTo(30, -38); ctx.fill();
        ctx.restore();
        ctx.strokeStyle = "rgba(255,255,255,.65)"; ctx.lineWidth = 1.5; ctx.beginPath(); for (let x = 0; x <= W; x += 8) { if (!x) ctx.moveTo(x, wave(x)); else ctx.lineTo(x, wave(x)); } ctx.stroke();
      }
      /* Plancton : il défile quand on monte ou descend (sensation de vitesse) */
      const span = zBot - zTop + 2;
      S.parts.forEach(p => {
        if (!rm) p.x -= dt * 0.006;
        if (p.x < 0) p.x += 1;
        while (p.z < zTop - 1) p.z += span; while (p.z > zBot + 1) p.z -= span;
        if (p.z < 0.3) return;
        ctx.fillStyle = `rgba(220,240,255,${p.a})`; ctx.beginPath(); ctx.arc(p.x * W, Y(p.z), p.r, 0, 7); ctx.fill();
      });
      /* Poissons de passage */
      S.fishT -= dt;
      if (S.fishT <= 0 && !rm) {
        S.fishT = 7 + Math.random() * 9; const dir = Math.random() < 0.5 ? 1 : -1, z = clamp(zTop + (zBot - zTop) * (0.2 + Math.random() * 0.6), 2, s.floor - 1), n = 1 + Math.floor(Math.random() * 5);
        for (let i = 0; i < n; i++) S.fish.push({ x: dir > 0 ? -30 - i * 18 : W + 30 + i * 18, z: z + (Math.random() - 0.5) * 1.2, dir, sp: 28 + Math.random() * 16, sz: 0.7 + Math.random() * 0.5, ph: Math.random() * 6, hue: Math.random() < 0.5 ? [255, 190, 90] : [190, 220, 240] });
      }
      S.fish = S.fish.filter(f => f.x > -80 && f.x < W + 80);
      S.fish.forEach(f => {
        f.x += f.dir * f.sp * dt; f.ph += dt * 8; const y = Y(f.z), k = f.sz * ppm / 30, col = waterAt(f.z);
        const mix = f.hue.map((c, i) => Math.round(c * 0.55 + col[i] * 0.45));
        ctx.save(); ctx.translate(f.x, y); ctx.scale(f.dir * k, k); ctx.fillStyle = rgb(mix, 0.9);
        ctx.beginPath(); ctx.ellipse(0, 0, 9, 4, 0, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(-15, -4 + Math.sin(f.ph) * 2); ctx.lineTo(-15, 4 + Math.sin(f.ph) * 2); ctx.fill(); ctx.restore();
      });
      /* Repère de l'objectif (mission de stabilisation) : un simple trait, pas de zone colorée */
      const gl = s.m.goal && !s.goalOk ? s.m.goal.d : null;
      if (gl != null && Y(gl) > -10 && Y(gl) < H + 10) {
        ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1; ctx.setLineDash([6, 6]);
        ctx.beginPath(); ctx.moveTo(DX() + 70, Y(gl)); ctx.lineTo(W, Y(gl)); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.font = "11px system-ui, sans-serif"; ctx.textAlign = "right"; ctx.fillText(gl + " m", W - 8, Y(gl) - 5); ctx.restore();
      }
      /* Plongeur */
      const yD = Y(s.d), k = (ppm * 1.8) / 120, ang = clamp(s.v * 0.9, -0.45, 0.45) + (rm ? 0 : Math.sin(S.time * 0.8) * 0.03);
      const fill = clamp(s.bcd / M.P(s.d) / M.CAP, 0, 1);
      drawDiver(yD, k, ang, fill, inp);
      /* Bulles : expiration (sauf poumons bloqués), purge, gonflage */
      if (s.exh !== S.exh) { S.exh = s.exh; const [x, y] = toWorld(50, 6, k, ang, yD); for (let i = 0; i < (rm ? 3 : 7); i++) S.bubbles.push({ x: x + (Math.random() - 0.5) * 6, z: s.d + (y - yD) / ppm - Math.random() * 0.3, r: 1.5 + Math.random() * 2.2, w: Math.random() * 6 }); }
      if (s.ex && Math.random() < dt * 16) { const [x, y] = toWorld(50, 6, k, ang, yD); S.bubbles.push({ x: x + (Math.random() - 0.5) * 5, z: s.d + (y - yD) / ppm, r: 1.2 + Math.random() * 2, w: Math.random() * 6 }); }
      if (s.calm && !s.hold && Math.random() < dt * 1.2) { const [x] = toWorld(50, 6, k, ang, yD); S.bubbles.push({ x, z: s.d, r: 2, w: 0 }); }
      if (inp.pur && s.bcd > 0.05 && Math.random() < dt * 22) { const [x, y] = toWorld(22, -20, k, ang, yD); S.bubbles.push({ x: x + (Math.random() - 0.5) * 8, z: s.d + (y - yD) / ppm, r: 3 + Math.random() * 4, w: Math.random() * 6 }); }
      if (inp.inf && Math.random() < dt * 30) { const [x, y] = toWorld(26, -14, k, ang, yD); S.hiss.push({ x, y, l: 0.35, vx: (Math.random() - 0.5) * 40, vy: -20 - Math.random() * 30 }); }
      S.hiss = S.hiss.filter(h => (h.l -= dt) > 0);
      S.hiss.forEach(h => { h.x += h.vx * dt; h.y += h.vy * dt; ctx.fillStyle = `rgba(255,255,255,${h.l * 2})`; ctx.fillRect(h.x, h.y, 2, 2); });
      S.bubbles = S.bubbles.filter(b => b.z > 0.05 && b.z > zTop - 2);
      S.bubbles.forEach(b => {
        const P = M.P(Math.max(0, b.z)); b.z -= dt * (0.55 + b.r * 0.06); b.w += dt * 5;
        const r = b.r * Math.cbrt(M.P(s.d) / P) * (ppm / 30), x = b.x + (rm ? 0 : Math.sin(b.w) * 2);
        ctx.strokeStyle = "rgba(235,250,255,.75)"; ctx.lineWidth = 1; ctx.fillStyle = "rgba(235,250,255,.18)";
        ctx.beginPath(); ctx.arc(x, Y(b.z), r, 0, 7); ctx.fill(); ctx.stroke();
      });
      if (S.bubbles.length > 220) S.bubbles.splice(0, S.bubbles.length - 220);
      /* Nuage de sable si on touche le fond */
      if (s.onFloor && Math.random() < dt * 20) S.puffs.push({ x: DX() + (Math.random() - 0.5) * 60, z: s.floor - Math.random() * 0.3, r: 4, l: 2.5 });
      S.puffs = S.puffs.filter(p => (p.l -= dt) > 0);
      S.puffs.forEach(p => { p.r += dt * 10; p.z -= dt * 0.1; ctx.fillStyle = `rgba(200,180,140,${0.18 * p.l / 2.5})`; ctx.beginPath(); ctx.arc(p.x, Y(p.z), p.r, 0, 7); ctx.fill(); });
      /* Vignettage : plus sombre en profondeur */
      if (!S.vig) { S.vig = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.75); S.vig.addColorStop(0, "rgba(0,8,20,0)"); S.vig.addColorStop(1, "rgba(0,8,20,.55)"); }
      ctx.fillStyle = S.vig; ctx.globalAlpha = clamp(0.35 + s.d / 50, 0.35, 1); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
    };
    function drawFloor(zTop, zBot) {
      const { W } = S, kind = s.id;
      /* Tombant à droite pour la plongée profonde */
      if (kind === "deep" || kind === "free") {
        const x0 = W * (kind === "deep" ? 0.8 : 0.9), top = kind === "deep" ? 6 : 14;
        if (zBot > top) {
          ctx.fillStyle = rgb(waterAt(Math.max(top, zTop)).map(c => Math.round(c * 0.45))); ctx.beginPath(); ctx.moveTo(W, Y(top));
          for (let z = top; z <= Math.min(s.floor + 2, zBot + 2); z += 0.8) ctx.lineTo(x0 + Math.sin(z * 0.9) * 10 + hash(Math.floor(z)) * 14, Y(z));
          ctx.lineTo(W, Y(Math.min(s.floor + 2, zBot + 2))); ctx.closePath(); ctx.fill();
          /* gorgones et éponges accrochées */
          for (let z = Math.ceil(top + 2); z < Math.min(s.floor, zBot + 1); z += 4) {
            if (z < zTop - 1) continue;
            const x = x0 + hash(z) * 14 - 2, y = Y(z), sw = reduced() ? 0 : Math.sin(S.time + z) * 2;
            ctx.strokeStyle = z % 8 ? "rgba(230,90,110,.75)" : "rgba(250,170,60,.75)"; ctx.lineWidth = 2; ctx.beginPath();
            ctx.moveTo(x, y); ctx.quadraticCurveTo(x - 10, y - 8 + sw, x - 16 + sw, y - 18); ctx.moveTo(x - 6, y - 6); ctx.lineTo(x - 16, y - 6 + sw); ctx.stroke();
          }
        }
      }
      const fy = Y(s.floor);
      if (fy > S.H + 20) return;
      const bump = x => s.floor + 0.35 * Math.sin(x * 0.021 + 1.3) + 0.22 * Math.sin(x * 0.057);
      /* Épave pour le retour de 30 m */
      if (kind === "n2") {
        const ex = W * 0.6;
        ctx.fillStyle = rgb(waterAt(s.floor).map(c => Math.round(c * 0.4)));
        ctx.beginPath(); ctx.moveTo(ex - 120, Y(s.floor + 0.4)); ctx.lineTo(ex - 100, Y(s.floor - 2.6)); ctx.lineTo(ex + 110, Y(s.floor - 3.4)); ctx.lineTo(ex + 140, Y(s.floor - 1.5)); ctx.lineTo(ex + 120, Y(s.floor + 0.4)); ctx.closePath(); ctx.fill();
        ctx.fillRect(ex - 10, Y(s.floor - 6), 26, 3 * S.ppm); ctx.fillRect(ex + 50, Y(s.floor - 8.5), 5, 5.5 * S.ppm);
        ctx.fillStyle = "rgba(0,0,0,.35)"; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(ex - 70 + i * 36, Y(s.floor - 1.6), 4, 0, 7); ctx.fill(); }
      }
      const sand = waterAt(s.floor), sc = [Math.round(196 * 0.55 + sand[0] * 0.45), Math.round(176 * 0.55 + sand[1] * 0.45), Math.round(130 * 0.55 + sand[2] * 0.45)];
      const sg = ctx.createLinearGradient(0, fy - 10, 0, fy + 3 * S.ppm); sg.addColorStop(0, rgb(sc)); sg.addColorStop(1, rgb(sc.map(c => Math.round(c * 0.55))));
      ctx.fillStyle = sg; ctx.beginPath(); ctx.moveTo(0, S.H + 10); for (let x = 0; x <= W; x += 10) ctx.lineTo(x, Y(bump(x))); ctx.lineTo(W, S.H + 10); ctx.closePath(); ctx.fill();
      /* rochers et herbiers */
      for (let i = 0; i < 6; i++) {
        const x = (hash(i + 3) * 1.1 - 0.05) * W, y = Y(bump(x)), r = (0.4 + hash(i + 9) * 0.7) * S.ppm;
        ctx.fillStyle = rgb(sand.map(c => Math.round(c * 0.5))); ctx.beginPath(); ctx.ellipse(x, y, r * 1.4, r * 0.8, 0, Math.PI, 0); ctx.fill();
      }
      ctx.strokeStyle = "rgba(90,170,110,.7)"; ctx.lineWidth = 2;
      for (let i = 0; i < 14; i++) {
        const x = hash(i + 40) * W, y = Y(bump(x)), h = (0.5 + hash(i + 60)) * S.ppm, sw = reduced() ? 0 : Math.sin(S.time * 1.1 + i) * 5;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + sw * 0.5, y - h * 0.5, x + sw, y - h); ctx.stroke();
      }
    }
    function drawDiver(y0, k, ang, fill, inp) {
      const rm = reduced(), kick = rm ? 0 : Math.sin(S.time * 2.2) * 0.22;
      ctx.save(); ctx.translate(DX(), y0); ctx.rotate(ang); ctx.scale(k, k);
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      /* jambes et palmes */
      [[1, kick], [-1, -kick]].forEach(([side, a], i) => {
        ctx.save(); ctx.translate(-26, 3 + i * 3); ctx.rotate(a);
        ctx.strokeStyle = i ? "#151820" : "#1d212b"; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-26, 2); ctx.lineTo(-46, 1); ctx.stroke();
        ctx.fillStyle = i ? "#1a9e8f" : "#2ec4b6"; ctx.beginPath(); ctx.moveTo(-44, -4); ctx.lineTo(-78, -9 + a * 20); ctx.lineTo(-80, 6 + a * 20); ctx.lineTo(-44, 6); ctx.closePath(); ctx.fill();
        ctx.restore();
      });
      /* bloc */
      ctx.fillStyle = "#f2c230"; ctx.strokeStyle = "rgba(0,0,0,.35)"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-30, -24, 58, 13, 6) : ctx.rect(-30, -24, 58, 13); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#9aa3ad"; ctx.fillRect(28, -22, 6, 8);
      /* corps */
      ctx.fillStyle = "#1d212b"; ctx.beginPath(); ctx.ellipse(2, 0, 32, 11, 0, 0, 7); ctx.fill();
      /* gilet : il gonfle avec l'air qu'il contient */
      const b = 3 + fill * 9;
      ctx.fillStyle = "#1f5f8b"; ctx.beginPath(); ctx.ellipse(4, -6, 22, 7 + b * 0.5, 0, Math.PI, 0); ctx.ellipse(4, 4, 22, 5 + b * 0.6, 0, 0, Math.PI); ctx.fill();
      ctx.fillStyle = "#e9b949"; ctx.fillRect(-16, -2, 5, 6); /* boucle */
      ctx.fillStyle = "#3a3f4a"; ctx.fillRect(-24, -1, 8, 9); /* ceinture de lest */
      /* bras : la main va chercher l'inflateur quand on gonfle ou purge */
      const act = inp.inf || inp.pur;
      ctx.strokeStyle = "#1d212b"; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(20, 2);
      if (act) { ctx.lineTo(28, -6); ctx.lineTo(24, -16); } else { ctx.lineTo(32, 10); ctx.lineTo(42, 12); }
      ctx.stroke();
      ctx.strokeStyle = "#555c66"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(18, -14); ctx.quadraticCurveTo(act ? 26 : 30, act ? -22 : -4, act ? 24 : 30, act ? -17 : 4); ctx.stroke();
      /* tête, cagoule, masque, détendeur */
      ctx.fillStyle = "#1d212b"; ctx.beginPath(); ctx.arc(40, -3, 10, 0, 7); ctx.fill();
      ctx.fillStyle = "#9fe3ff"; ctx.strokeStyle = "#2a2f38"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(44, -9, 8, 9, 2) : ctx.rect(44, -9, 8, 9); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fillRect(46, -8, 2, 3);
      ctx.fillStyle = "#3d434d"; ctx.beginPath(); ctx.arc(49, 5, 3.5, 0, 7); ctx.fill();
      ctx.strokeStyle = "#3d434d"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(48, 6); ctx.quadraticCurveTo(38, 14, 28, -14); ctx.stroke();
      /* poumons pleins : petit halo sur la poitrine */
      if (s.lung > 0.3) { ctx.strokeStyle = `rgba(255,255,255,${0.5 * s.lung / M.LUNG})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(14, 2, 12, 8, 0, 0, 7); ctx.stroke(); }
      ctx.restore();
    }
    return S;
  }

  /* =================================================================
     Écran
     ================================================================= */
  let R = null; /* partie en cours : { s, scene, k, ff, paused, begun, raf, ... } */
  const KEYS = { ArrowUp: "inf", i: "inf", I: "inf", "+": "inf", ArrowDown: "pur", p: "pur", P: "pur", "-": "pur", " ": "hold", e: "ex", E: "ex", x: "ex", X: "ex" };
  const PC = {
    html: () => `<div class="sx-pc" role="group" aria-label="${t("sx.pc")}"><div class="sx-lcd">
      <div class="sx-l1"><small>PROF</small><b id="sxD">0,0</b><i>m</i></div>
      <div class="sx-l2"><span><small>TEMPS</small><b id="sxT">0:00</b></span><span><small>MAX</small><b id="sxM">0,0</b></span></div>
      <div class="sx-l3"><span id="sxArw" class="sx-arw"></span><b id="sxV">0</b><small>m/min</small></div>
      <div class="sx-l4" id="sxS"><small>NDL</small><b>99'</b></div>
      <div class="sx-l2 sx-l5"><span><small>BAR</small><b id="sxA">200</b></span><span><b id="sxTp">20</b><small>°C</small></span></div>
    </div></div>`,
    /* Ce qu'affiche l'ordinateur (sans alarme, sans couleur) */
    read(s) {
      const v = Math.round(s.vs), p = M.plan(s.L, s.d), st = p.stops[0], ndl = M.ndl(s.L, s.d);
      let main;
      if (st) main = { k: "deco", l: "PALIER", v: `${st.d} m ${Math.ceil(st.m - 1e-6)}'`, x: `DTR ${Math.ceil(p.tts)}'` };
      else if (s.maxD > 10 && s.safeT < M.SAFE && s.d <= 6.5 && s.d >= 2.5) main = { k: "safe", l: "SÉCU", v: mmss(M.SAFE - s.safeT) };
      else main = { k: "ndl", l: "NDL", v: (ndl > 99 ? 99 : Math.max(0, Math.floor(ndl))) + "'" };
      return { d: f1(s.d), t: mmss(s.t), max: f1(s.maxD), v: Math.abs(v), dir: v > 0 ? "up" : v < 0 ? "down" : "", main, air: Math.max(0, Math.round(s.air)), temp: Math.round(s.d < 8 ? 21 - s.d * 0.25 : Math.max(14, 19 - (s.d - 8) * 0.3)) };
    },
    update(el, s) {
      const r = PC.read(s), q = id => el.querySelector(id);
      if (!q("#sxD")) return;
      q("#sxD").textContent = r.d; q("#sxT").textContent = r.t; q("#sxM").textContent = r.max; q("#sxV").textContent = r.v; q("#sxA").textContent = r.air; q("#sxTp").textContent = r.temp;
      q("#sxArw").textContent = r.dir === "up" ? "▲" : r.dir === "down" ? "▼" : "–";
      const box = q("#sxS"), html = `<small>${r.main.l}</small><b>${r.main.v}</b>${r.main.x ? `<small class="sx-tts">${r.main.x}</small>` : ""}`;
      if (box.dataset.h !== html) { box.dataset.h = html; box.innerHTML = html; }
    }
  };
  const SIDE = "(orientation: landscape) and (max-height: 540px) and (min-width: 560px)"; /* téléphone couché : commandes à droite */
  const stop = () => { if (R && R.raf) { cancelAnimationFrame(R.raf); R.raf = null; } };
  const release = () => { if (R) R.k = { inf: false, pur: false, hold: false, ex: false }; document.querySelectorAll(".sx-btn.on").forEach(b => b.classList.remove("on")); };
  /* Son discret du gilet (souffle filtré), seulement avec le son activé. */
  const hiss = { n: null, kind: null,
    on(kind) {
      if (hiss.kind === kind) return; hiss.off(); const ac = fx.audio && fx.audio(); if (!ac) return;
      try {
        const len = ac.sampleRate, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
        const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
        src.buffer = buf; src.loop = true; f.type = "bandpass"; f.frequency.value = kind === "inf" ? 2600 : 700; f.Q.value = kind === "inf" ? 0.8 : 2.5; g.gain.value = 0.035;
        src.connect(f); f.connect(g); g.connect(ac.destination); src.start(); hiss.n = { src, g }; hiss.kind = kind;
      } catch (e) { hiss.n = null; }
    },
    off() { if (hiss.n) { try { hiss.n.src.stop(); } catch (e) {} } hiss.n = null; hiss.kind = null; }
  };
  const record = (score, xp, mid) => {
    if (AA.tier) AA.tier.heal();
    const gs = games(), g = gs.palier = gs.palier || { n: 0 }, today = u.today(), dn = g.d === today ? (g.dn || 0) : 0;
    const rec = g.best == null || score > g.best; g.n = (g.n || 0) + 1; if (rec) g.best = score; g.d = today; g.dn = dn + 1;
    g.m = g.m || {}; const mrec = g.m[mid] == null || score > g.m[mid]; if (mrec) g.m[mid] = score;
    const gain = dn < 3 ? xp : 0; if (gain) G.addXp(gain);
    AA.store.save(true); G.checkBadges && G.checkBadges();
    return { rec: mrec, gain };
  };

  AA.view("palier", {
    tab: "train", depth: 12,
    render(el) {
      const intro = () => {
        stop(); R = null;
        const g = games().palier || {}, bm = g.m || {};
        const demo = { d: "18,4", t: "21:07", max: "24,9", v: 8, dir: "up", main: { l: "PALIER", v: "3 m 4'", x: "DTR 6'" }, air: 96, temp: 16 };
        el.innerHTML = `${ui.head(t("sx.title"), "jeux")}
          <section class="card sx-hero"><p>${t("sx.intro")}</p><p class="small sx-silent">${AA.icon("watch")} <span>${t("sx.silent")}</span></p></section>
          <div class="section-title"><h3>${t("sx.missions")}</h3></div>
          <div class="sx-mlist">${missions().map(m => `<button class="card sx-mis" data-m="${m.id}" data-tq="palier:${m.id}"><span class="sx-mtop"><span class="chip">${esc(m.lvl)}</span><span class="xs ${bm[m.id] != null ? "" : "muted"}">${bm[m.id] != null ? t("sx.best", { n: bm[m.id] }) : t("sx.new")}</span></span><b>${esc(m.t)}</b><span class="small muted">${esc(m.s)}</span><span class="sx-mgo">${AA.icon("play")} ${t("sx.go")}</span></button>`).join("")}</div>
          <details class="card sx-how"><summary><b>${t("sx.how")}</b></summary><div class="sx-howin"><div class="sx-demo">${PC.html()}</div><dl class="sx-leg">${AA.i18n.raw("sx.leg").map(([a, b]) => `<div><dt class="mono">${a}</dt><dd>${b}</dd></div>`).join("")}</dl></div></details>
          <details class="card sx-how"><summary><b>${t("sx.ctlT")}</b></summary><dl class="sx-leg">${AA.i18n.raw("sx.ctl").map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl><p class="xs muted sx-keys">${t("sx.keys")}</p></details>
          <p class="xs g29-fict sx-fict">${AA.icon("info")} ${t("sx.fict")}</p>`;
        /* écran de démonstration figé */
        const dm = u.$(".sx-demo", el); if (dm) { const q = id => dm.querySelector(id); q("#sxD").textContent = demo.d; q("#sxT").textContent = demo.t; q("#sxM").textContent = demo.max; q("#sxV").textContent = demo.v; q("#sxArw").textContent = "▲"; q("#sxA").textContent = demo.air; q("#sxTp").textContent = demo.temp; q("#sxS").innerHTML = `<small>${demo.main.l}</small><b>${demo.main.v}</b><small class="sx-tts">${demo.main.x}</small>`; dm.querySelectorAll("[id]").forEach(x => x.removeAttribute("id")); }
        if (AA.tier) { AA.tier.deco(el); const ml = u.$(".sx-mlist", el); if (ml) ml.insertAdjacentHTML("afterend", AA.tier.legend(["palier"])); }
        u.$$(".sx-mis", el).forEach(b => b.onclick = () => { fx.sfx.tap(); start(b.dataset.m); });
      };
      const start = id => { stop(); const s = M.make(id); R = { s, k: { inf: false, pur: false, hold: false, ex: false }, ff: false, paused: true, begun: false, raf: null, holdReal: 0, acc: 0 }; play(); };
      const ov = (html) => { const o = u.$(".sx-ov", el); if (!o) return; o.innerHTML = html; o.hidden = !html; };
      const brief = () => ov(`<div class="sx-ovc"><p class="eyebrow">${esc(R.s.m.lvl)} · ${esc(R.s.m.t)}</p><p class="small">${esc(R.s.m.brief)}</p>${R.s.m.goal ? `<p class="small"><b>${t("sx.goal")} :</b> ${esc(R.s.m.s)}</p>` : ""}<p class="small sx-tip">${AA.icon("lungs")} <span>${t("sx.tipBrief")}</span></p><p class="xs muted sx-help">${R.s.help >= 0.8 ? t("sx.help3") : R.s.help >= 0.4 ? t("sx.help2") : t("sx.help1")}</p><button class="btn block" id="sxGo">${AA.icon("play")} ${t("sx.go")}</button></div>`);
      const pauseOv = () => ov(`<div class="sx-ovc"><h3>${t("sx.paused")}</h3><button class="btn block" id="sxRes">${AA.icon("play")} ${t("sx.resume")}</button><button class="btn ghost block" id="sxAb">${AA.icon("close")} ${t("sx.abort")}</button></div>`);
      const setPause = p => {
        if (!R || R.s.done) return; R.paused = p; release(); hiss.off();
        const b = u.$("#sxPause", el); if (b) b.setAttribute("aria-pressed", String(p));
        if (p) { pauseOv(); stop(); if (R.scene) R.scene.draw(0, R.k); } else { ov(""); loop(); }
      };
      const setFF = on => { if (!R) return; R.ff = on; const b = u.$("#sxFF", el); if (b) { b.setAttribute("aria-pressed", String(on)); b.classList.toggle("on", on); } };
      const press = (k, on) => {
        if (!R || R.paused || R.s.done) return;
        if (R.k[k] === on) return; R.k[k] = on;
        const b = u.$(`.sx-btn[data-k="${k}"]`, el); if (b) b.classList.toggle("on", on);
        if (on) {
          setFF(false);
          if (k === "hold" || k === "ex") {
            R.holdReal = 0; if (k === "hold" && R.k.ex) press("ex", false); if (k === "ex" && R.k.hold) press("hold", false);
            /* Info-bulle la première fois : à quoi sert le poumon ballast */
            R.tips = R.tips || {}; if (!R.tips[k]) { R.tips[k] = true; fx.toast(t(k === "hold" ? "sx.tipIn" : "sx.tipEx"), t("sx.tipS"), "lungs"); }
          }
        }
        if (k === "inf" || k === "pur") { if (R.k.inf) hiss.on("inf"); else if (R.k.pur) hiss.on("pur"); else hiss.off(); }
      };
      const play = () => {
        const s = R.s;
        el.innerHTML = `<div class="pagehead sx-head"><a class="closebtn" href="#/palier" id="sxBack" aria-label="${t("nav.back")}">${AA.icon("back")}</a><h1 class="pagetitle sx-ttl">${esc(s.m.t)}</h1><button class="iconbtn sx-pbtn" id="sxPause" aria-pressed="false" aria-label="${t("sx.pause")}">${AA.icon("pause")}</button></div>
          <div class="sx-play"><div class="sx-stage" id="sxStage">
            <canvas class="sx-cv" role="img" aria-label="${t("sx.stage")}"></canvas>
            ${PC.html()}
            ${s.m.goal ? `<p class="sx-goal xs"><b>${t("sx.goal")}</b> ${t("sx.goalShort", { s: s.m.goal.s, d: s.m.goal.d })}<span class="sx-gs" id="sxGs"></span></p>` : ""}
            <button class="sx-ff" id="sxFF" aria-pressed="false">${AA.icon("timer")} <span>${t("sx.ff")}</span></button>
            <div class="sx-ov" hidden></div>
          </div>
          <div class="sx-ctl">
            <button class="sx-btn pur" data-k="pur"><span class="sx-ico" aria-hidden="true">▼</span><b>${t("sx.pur")}</b></button>
            <div class="sx-lungs" role="group" aria-label="${t("sx.lungG")}"><button class="sx-btn lung" data-k="hold">${AA.icon("lungs")}<b>${t("sx.lung")}</b></button><button class="sx-btn lung ex" data-k="ex"><span class="sx-ico" aria-hidden="true">○</span><b>${t("sx.exh")}</b></button></div>
            <button class="sx-btn inf" data-k="inf"><span class="sx-ico" aria-hidden="true">▲</span><b>${t("sx.inf")}</b><span class="sx-vg" aria-hidden="true"><i id="sxVg"></i></span></button>
          </div></div>
          <p class="xs muted sx-keys">${t("sx.keys")}</p>`;
        fit();
        const cv = u.$(".sx-cv", el); R.scene = Scene(cv, s); R.scene.resize();
        if (window.ResizeObserver) { R.ro = new ResizeObserver(() => { if (R && R.scene) { R.scene.resize(); if (R.paused) R.scene.draw(0, R.k); } }); R.ro.observe(cv); }
        R.scene.draw(0, R.k); PC.update(el, s); vest(); goalTxt();
        u.$("#sxBack", el).onclick = e => { e.preventDefault(); if (!R.begun) { R = null; intro(); } else if (AA.router.leave && !window.AA_NOGUARD) AA.router.leave("jeux"); else { R = null; intro(); } };
        u.$("#sxPause", el).onclick = () => { if (!R.begun) return; fx.sfx.tap(); setPause(!R.paused); };
        u.$("#sxFF", el).onclick = () => { if (!R.begun || R.paused) return; fx.sfx.tap(); setFF(!R.ff); };
        u.$$(".sx-btn", el).forEach(b => {
          const k = b.dataset.k, up = () => press(k, false);
          b.addEventListener("pointerdown", e => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (x) {} press(k, true); });
          ["pointerup", "pointercancel", "lostpointercapture"].forEach(ev => b.addEventListener(ev, up));
          b.addEventListener("contextmenu", e => e.preventDefault());
          b.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); press(k, true); } });
          b.addEventListener("keyup", e => { if (e.key === "Enter") up(); });
        });
        u.on(el, "click", "#sxGo", () => { fx.sfx.up(); R.begun = true; document.documentElement.classList.add("in-session"); fit(); setPause(false); });
        u.on(el, "click", "#sxRes", () => { fx.sfx.tap(); setPause(false); });
        u.on(el, "click", "#sxAb", () => { M.end(R.s, "abort"); finish(); });
        if (!R.begun) brief(); else if (R.paused) pauseOv(); else loop();
      };
      /* 2.15.2 : la mer en coupe prend exactement la hauteur visible, pour que les
         boutons du bas restent toujours à l'écran (PC bas, téléphone, barre du bas,
         encoche). Mesuré en JS : la place prise au-dessus (barre du haut, titre)
         varie selon l'écran ; le CSS (dvh) n'est que la valeur de secours. */
      const fit = () => {
        const st = u.$(".sx-stage", el), ctl = u.$(".sx-ctl", el); if (!st || !ctl) return;
        const vv = window.visualViewport, vh = Math.round(vv ? vv.height : innerHeight) || innerHeight;
        let lim = vh; const tb = document.getElementById("tabbar");
        if (tb && getComputedStyle(tb).display !== "none") { const n = tb.querySelector("nav") || tb, r = n.getBoundingClientRect(); if (r.height && r.top > vh / 2 && r.left < innerWidth / 2 && r.width > innerWidth / 2) lim = Math.min(lim, r.top); }
        const side = matchMedia(SIDE).matches, cs = getComputedStyle(ctl);
        const below = side ? 0 : ctl.offsetHeight + (parseFloat(cs.marginTop) || 0);
        const top = st.getBoundingClientRect().top + scrollY;
        const h = Math.round(Math.max(side ? 160 : 200, Math.min(720, lim - top - below - 12)));
        if (st.style.height !== h + "px") st.style.height = h + "px";
      };
      /* Progression de l'objectif : combien de secondes tenues (rien de rouge, juste un compteur) */
      const goalTxt = () => {
        const b = u.$("#sxGs", el), s = R && R.s, g = s && s.m.goal; if (!b || !g) return;
        const x = s.goalOk ? t("sx.gsOk") : t("sx.gs", { n: Math.floor(s.stab), s: g.s });
        if (b.textContent !== x) b.textContent = x;
      };
      const vest = () => { const v = u.$("#sxVg", el); if (v && R) v.style.height = Math.round(clamp(R.s.bcd / M.P(R.s.d) / M.CAP, 0, 1) * 100) + "%"; };
      const loop = () => {
        stop(); let last = 0;
        const f = ts => {
          if (!R || !here() || !u.$(".sx-cv", el)) return stop();
          const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts;
          const s = R.s;
          if (!R.paused && !s.done) {
            if (R.k.hold || R.k.ex) { R.holdReal += dt; if (R.holdReal > 8) { const k = R.k.hold ? "hold" : "ex"; press(k, false); fx.toast(t(k === "hold" ? "sx.breathe" : "sx.breatheEx"), "", "lungs"); } }
            let sim = dt * (R.ff ? 6 : 1); const inp = { inf: R.k.inf, pur: R.k.pur, hold: R.k.hold, ex: R.k.ex, calm: R.ff };
            while (sim > 1e-6 && !s.done) { const h = Math.min(0.04, sim); M.step(s, h, inp); sim -= h; }
            if (s.goalJust) { s.goalJust = false; fx.sfx.ok(); fx.toast(t("sx.goalOk"), t("sx.goalOkS"), "target"); }
          }
          R.scene.draw(dt, R.k);
          R.acc += dt; if (R.acc > 0.25) { R.acc = 0; PC.update(el, s); vest(); goalTxt(); }
          if (s.done) return finish();
          R.raf = requestAnimationFrame(f);
        };
        R.raf = requestAnimationFrame(f);
      };
      const finish = () => {
        stop(); hiss.off(); release(); if (!R) return intro();
        const s = R.s; if (!R.deb) {
          R.deb = M.debrief(s);
          R.res = s.why === "abort" ? { rec: false, gain: 0 } : record(R.deb.score, R.deb.score >= 70 ? 30 : R.deb.score ? 15 : 5, s.id);
          /* 2.13 : couleur de la mission = meilleur score ; légendaire = 100/100 deux fois de suite. */
          if (s.why !== "abort" && AA.tier) AA.tier.note("palier", s.id, R.deb.score, { run: 2 });
          (s.why === "out" || R.deb.score < 45 ? fx.sfx.bad : fx.sfx.up)();
        }
        end();
      };
      const end = () => {
        const s = R.s, d = R.deb, res = R.res;
        const title = t(s.why === "out" ? "sx.outT" : s.why === "abort" ? "sx.abortT" : "sx.doneT");
        const stars = [0, 1, 2].map(i => `<span class="${i < d.stars ? "on" : ""}">★</span>`).join("");
        el.innerHTML = `${ui.head(t("sx.debrief"), "palier")}
          <section class="card center sx-end"><p class="eyebrow">${esc(s.m.lvl)} · ${esc(s.m.t)}</p><h2>${title}</h2>
            <div class="sx-stars" role="img" aria-label="${t("sx.stars", { n: d.stars })}">${stars}</div><div class="big gm-big">${d.score}</div>
            ${res.rec ? `<p class="chip gold">${AA.icon("trophy")} ${t("g29.record")}</p>` : ""}<p>${res.gain ? `<span class="chip gold">+${res.gain} XP</span>` : s.why === "abort" ? "" : `<span class="xs muted">${t("g29.noXp")}</span>`}</p></section>
          <section class="card sx-prof"><h3>${t("sx.profile")}</h3>${chart(s, d)}
            <p class="xs sx-cleg"><span><i class="l-d"></i>${t("sx.legDepth")}</span><span><i class="l-c"></i>${t("sx.legCeil")}</span><span><i class="l-f"></i>${t("sx.legFast")}</span></p></section>
          <section class="card sx-deb"><h3>${t("sx.faults")}</h3>${d.faults.length ? `<ol class="sx-faults">${d.faults.map((f, i) => `<li class="sx-fault"><span class="sx-fn">${i + 1}</span><div><b>${t("sx.f." + f.k, f.vars)}</b><p class="small">${t("sx.f." + f.k + "S", f.vars)}</p><p class="small sx-fix"><b>${t("sx.fix")}</b> ${t("sx.f." + f.k + "X", f.vars)}</p>${f.t != null ? `<span class="xs muted mono">${t("sx.at", { t: mmss(f.t) })}</span>` : ""}</div></li>`).join("")}</ol>` : `<p class="small">${t("sx.noFault")}</p>`}
            ${d.goods.length ? `<h3>${t("sx.goods")}</h3><ul class="sx-goods">${d.goods.map(x => `<li>${AA.icon("check")} <span>${x}</span></li>`).join("")}</ul>` : ""}</section>
          <div class="stack sx-endb"><button class="btn block" id="sxAgain">${AA.icon("refresh")} ${t("sx.again")}</button><button class="btn ghost block" id="sxOther">${t("sx.other")}</button><a class="btn ghost block" href="#/jeux">${t("gm.backHub")}</a></div>
          <section class="card g29-learn"><p class="eyebrow">${t("sx.learn")}</p><ul class="small"><li><a href="#/lesson/archimede">${t("sx.l.archi")}</a></li><li><a href="#/lesson/mariotte">${t("sx.l.mariotte")}</a></li><li><a href="#/lesson/deco">${t("sx.l.deco")}</a></li>${C.byId && C.byId["n2-ordi"] ? `<li><a href="#/lesson/n2-ordi">${t("sx.l.ordi")}</a></li>` : ""}</ul></section>
          <p class="xs g29-fict sx-fict">${AA.icon("info")} ${t("sx.fict")}</p>`;
        u.$("#sxAgain", el).onclick = () => { fx.sfx.tap(); start(s.id); };
        u.$("#sxOther", el).onclick = () => { fx.sfx.tap(); R = null; intro(); };
        /* 2.15.2 : le retour du débrief menait à #/palier, l'adresse déjà affichée :
           rien ne se passait. Il ramène maintenant à la liste des missions. */
        const bk = u.$(".pagehead .closebtn", el); if (bk) bk.onclick = e => { e.preventDefault(); fx.sfx.tap(); R = null; intro(); window.scrollTo(0, 0); };
      };
      /* Clavier (posé une fois, actif seulement sur cet écran) */
      if (!AA.dive._keys) {
        AA.dive._keys = true;
        const isField = e => /input|textarea|select/i.test((e.target && e.target.tagName) || "");
        document.addEventListener("keydown", e => {
          if (!here() || !R || R.s.done || isField(e) || !AA.dive._api) return;
          const k = KEYS[e.key];
          if (k) { e.preventDefault(); if (!e.repeat) AA.dive._api.press(k, true); }
          else if ((e.key === "f" || e.key === "F") && !e.repeat) AA.dive._api.ff();
          else if (e.key === "Escape" && R.begun) { e.preventDefault(); AA.dive._api.pause(!R.paused); }
        });
        document.addEventListener("keyup", e => { const k = KEYS[e.key]; if (k && here() && R && AA.dive._api) AA.dive._api.press(k, false); });
        const away = () => { if (R && R.begun && !R.paused && !R.s.done && AA.dive._api) AA.dive._api.pause(true); };
        document.addEventListener("visibilitychange", () => { if (document.hidden) away(); });
        window.addEventListener("blur", () => { if (R) release(); hiss.off(); });
        let fr = 0; const refit = () => { cancelAnimationFrame(fr); fr = requestAnimationFrame(() => { if (here() && R && !R.s.done && AA.dive._api && AA.dive._api.fit) AA.dive._api.fit(); }); };
        window.addEventListener("resize", refit); window.addEventListener("orientationchange", refit);
        if (window.visualViewport) window.visualViewport.addEventListener("resize", refit);
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);
      }
      AA.dive._api = { press, pause: setPause, fit, ff: () => { if (R && R.begun && !R.paused) setFF(!R.ff); } };
      if (R && !R.s.done) play(); else if (R && R.s.done) { if (!R.deb) finish(); else end(); } else intro();
    },
    leave() { stop(); hiss.off(); if (R) { release(); if (R.ro) { R.ro.disconnect(); R.ro = null; } if (R.begun && !R.s.done) R.paused = true; } }
  });

  /* Profil de la plongée pour le débrief (SVG) */
  function chart(s, d) {
    const P = s.prof, W = 320, H = 160, L = 30, B = 18, T = 8, Rr = 8;
    const t0 = P[0][0], t1 = Math.max(t0 + 60, P[P.length - 1][0]), maxD = Math.max(10, s.maxD * 1.12);
    const X = tt => (L + (tt - t0) / (t1 - t0) * (W - L - Rr)).toFixed(1), Yy = dd => (T + dd / maxD * (H - T - B)).toFixed(1);
    const step = Math.max(1, Math.floor(P.length / 360)), pts = P.filter((_, i) => i % step === 0 || i === P.length - 1);
    const path = pts.map(([tt, dd], i) => (i ? "L" : "M") + X(tt) + " " + Yy(dd)).join("");
    const cpts = pts.filter(p => p[2] > 0.05);
    const ceilA = cpts.length ? `<path class="sx-c-area" d="M${X(cpts[0][0])} ${Yy(0)}${cpts.map(([tt, , c]) => "L" + X(tt) + " " + Yy(c)).join("")}L${X(cpts[cpts.length - 1][0])} ${Yy(0)}Z"/>` : "";
    const fast = s.fast.map(e => { const seg = P.filter(p => p[0] >= e.t0 - 0.8 && p[0] <= e.t1 + 0.8); return seg.length > 1 ? `<path class="sx-c-fast" d="${seg.map(([tt, dd], i) => (i ? "L" : "M") + X(tt) + " " + Yy(dd)).join("")}"/>` : ""; }).join("");
    const ticksD = [], st = maxD > 30 ? 10 : maxD > 15 ? 5 : 3;
    for (let dd = 0; dd <= maxD; dd += st) ticksD.push(`<line class="sx-c-grid" x1="${L}" x2="${W - Rr}" y1="${Yy(dd)}" y2="${Yy(dd)}"/><text x="${L - 4}" y="${+Yy(dd) + 3}" text-anchor="end">${dd} m</text>`);
    const span = (t1 - t0) / 60, ts = span > 40 ? 10 : span > 15 ? 5 : span > 6 ? 2 : 1, ticksT = [];
    for (let m = Math.ceil(t0 / 60 / ts) * ts; m <= t1 / 60; m += ts) ticksT.push(`<text x="${X(m * 60)}" y="${H - 4}" text-anchor="middle">${m}'</text>`);
    const marks = d.faults.map((f, i) => { if (f.t == null) return ""; const p = P.reduce((a, b) => (Math.abs(b[0] - f.t) < Math.abs(a[0] - f.t) ? b : a)); return `<g class="sx-c-mk"><circle cx="${X(p[0])}" cy="${Yy(p[1])}" r="7"/><text x="${X(p[0])}" y="${+Yy(p[1]) + 3}" text-anchor="middle">${i + 1}</text></g>`; }).join("");
    return `<svg class="sx-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${t("sx.profile")}">${ticksD.join("")}${ticksT.join("")}${ceilA}<path class="sx-c-d" d="${path}"/>${fast}${marks}</svg>`;
  }

  /* API pour les tests et la garde de session */
  AA.dive = Object.assign(AA.dive || {}, {
    model: M, state: () => R && R.s, run: () => R,
    live: () => !!(R && R.begun && !R.s.done),
    pause: () => { if (R && R.begun && !R.s.done) { R.paused = true; stop(); release(); hiss.off(); } },
    drop: () => { stop(); hiss.off(); R = null; }
  });
  /* L'ancien moteur garde son nom pour les sauvegardes et la recherche. */
  if (AA.g29) AA.g29.state.palier = () => R && R.s;

  /* =================================================================
     2. L'aquarium n'est pas un jeu : il rejoint le Profil
     ================================================================= */
  const wrap = (name, fn) => { const v = V[name]; if (!v) return; const r = v.render; v.render = function (el, args) { const out = r.call(this, el, args); try { fn(el, args || []); } catch (e) { console.error(e); } return out; }; };
  if (V.aquarium) V.aquarium.tab = "profile";
  wrap("aquarium", el => { const b = u.$(".pagehead a.closebtn", el); if (b) b.setAttribute("href", "#/profile"); });
  wrap("jeux", el => {
    u.$$('a[href="#/aquarium"]', el).forEach(a => a.remove());
    const nav = u.$('[data-gxj="gxMore"]', el); if (nav) nav.innerHTML = `${AA.icon("compass")} ${t("gx.moreT")}`;
  });
  wrap("profile", el => {
    if (u.$(".aq3", el)) return;
    const S = AA.S, n = Object.keys(S.aqua || {}).filter(id => C.creatures.some(c => c.id === id)).length;
    const html = `<div class="section-title aq3-h"><h3>${t("aq3.secT")}</h3></div><a class="card gm-tile aq3" href="#/aquarium"><span class="medal">${AA.icon("fish")}</span><span class="grow"><b>${t("aq3.t")}</b><span class="small muted">${t("aq3.s", { n, t: C.creatures.length })}</span></span>${AA.icon("next")}</a>`;
    const tiles = u.$(".tiles", el);
    if (tiles) tiles.insertAdjacentHTML("afterend", html); else (u.$(".col-main", el) || el).insertAdjacentHTML("beforeend", html);
  });
})();
