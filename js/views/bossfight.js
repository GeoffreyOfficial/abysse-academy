/* =====================================================================
   Abysse Academy 2.19 · combats de boss « jeu vidéo »
   Le boss final de chaque niveau devient un vrai combat :
   - ressource réaliste : ton AIR (manomètre 200 bar). Il baisse pendant
     que tu réfléchis (plus vite au fond, comme en vraie plongée), et à
     chaque attaque que tu encaisses. Manomètre à zéro = défaite ;
   - 3 phases calquées sur une plongée (descente, fond, remontée) ou une
     séance (RIFAP, initiateur, E2), avec cinématique et réplique ;
   - attaques annoncées (on voit venir l'attaque, comme un vrai boss) :
     eau trouble (réponses cachées qui se découvrent une à une dans un
     ordre imprévisible : répondre à l'aveugle coûte double), narcose (réponses floues qui changent
     de place), courant (chrono très court), essoufflement (air qui file),
     procédure d'urgence à remettre dans l'ordre, calcul sous pression,
     charge ultime, régénération quand il lui reste peu de PV ;
   - carapace en phase 2 (il faut la briser, elle se reforme si tu te
     trompes), combos et coups critiques ;
   - équipement limité : lampe (élimine une mauvaise réponse, perce l'eau
     trouble) et octopus du binôme (+50 bar, une fois) ;
   - rang S / A / B / C selon la précision et l'air restant.
   Gardiens (mini-boss) : moteur 2.2 inchangé (js/views/carte-gardiens-boss.js).
   Données : content/fr/boss-fights.js. Mêmes enregistrements que
   avant (S.boss[wid] : best, tries, won, day ; + rank, air).
   Les sons ne jouent qu'avec l'ambiance « Complète » ; les effets
   suivent « Réduire les animations » ; tous les calques ignorent les
   clics.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, C = AA.content, G = AA.game, ui = AA.ui, fx = AA.fx, T = AA.tutor, V = AA.views, GM = AA.games;
  if (!GM || !V.boss) return;
  const esc = u.esc, S = () => AA.S;
  const reduced = () => !!(AA.a11y && AA.a11y.reduced && AA.a11y.reduced());
  const full = () => ((S().profile || {}).amb || "full") === "full";
  const plain = () => !!window.AA_PLAIN;
  const store = () => { const s = S(); s.boss = s.boss || {}; return s; };
  /* 2.58 : combat d'apnée : pas de bouteille ni d'octopus. La jauge devient le souffle (en %), la lampe un conseil du moniteur,
     l'octopus des respirations de récupération guidées par le binôme. Les points internes restent sur 200 (2 par %). */
  let introDef = null;
  const apn = def => { def = def || (X && X.def) || introDef; return !!def && /^ap-/.test(def.wid || ""); };
  const D = v => (apn() ? Math.round(v / 2) : Math.round(v));
  const UN = () => (apn() ? "%" : "bar");

  /* ---------- Réglages ---------- */
  const DIFF = {
    1: { air: 200, drain: [.2, .28, .24], time: 32, hurt: .7, shield: 0, narc: false, charge: false, heal: 1, extra: 2 },
    2: { air: 200, drain: [.26, .4, .32], time: 28, hurt: .85, shield: 1, narc: false, charge: true, heal: 1, extra: 2 },
    3: { air: 200, drain: [.3, .5, .38], time: 25, hurt: 1, shield: 2, narc: true, charge: true, heal: 2, extra: 3 },
    4: { air: 200, drain: [.34, .58, .44], time: 22, hurt: 1.15, shield: 2, narc: true, charge: true, heal: 2, extra: 3 }
  };
  const ATK = {
    bite: { ic: "swords", hurt: 25, tm: 1, col: "#FF4D6D", get n() { return AA.L("Attaque", "Attack"); }, get d() { return AA.L("Réponds juste avant la fin du chrono.", "Answer correctly before the timer runs out."); } },
    /* 2.23 : remplace le « mirage » (une réponse qui brillait, presque toujours fausse : on l'éliminait, c'était une aide).
       L'eau trouble ne dit rien : l'ordre où les réponses se découvrent est tiré au hasard, la bonne peut arriver la première ou la dernière. */
    trouble: { ic: "eye", hurt: 30, tm: 1.15, col: "#C9A26B", get n() { return AA.L("Eau trouble", "Murky water"); }, get d() { return AA.L("Il soulève le fond : les réponses se découvrent une à une, dans le désordre. Répondre à l'aveugle et se tromper double les dégâts.", "It stirs up the bottom: the answers are revealed one by one, in random order. Answering blind and getting it wrong doubles the damage."); } },
    narcose: { ic: "brain", hurt: 35, tm: 1, col: "#B57BFF", get n() { return AA.L("Narcose", "Narcosis"); }, get d() { return AA.L("Les réponses se brouillent puis changent de place. Garde la tête froide.", "The answers blur then change places. Keep a cool head."); } },
    courant: { ic: "wave", hurt: 30, tm: .55, col: "#4DD2FF", get n() { return AA.L("Courant", "Current"); }, get d() { return AA.L("Chrono presque divisé par deux : décide vite.", "Timer almost cut in half: decide fast."); } },
    souffle: { ic: "lungs", hurt: 25, tm: 1, drain: 2.5, col: "#7CF0B0", get n() { return AA.L("Essoufflement", "Out of breath"); }, get d() { return apn() ? AA.L("Ton souffle file 2,5 fois plus vite. Calme-toi, relâche tout, réfléchis.", "Your breath runs out 2.5 times faster. Calm down, relax, think.") : AA.L("Ton air file 2,5 fois plus vite. Stop, souffle, réfléchis.", "Your air runs out 2.5 times faster. Stop, breathe, think."); } },
    proc: { ic: "cross", hurt: 40, tm: 0, col: "#FF7A3D", get n() { return AA.L("Urgence", "Emergency"); }, get d() { return apn() ? AA.L("Vraie situation d'urgence : les bons gestes, dans l'ordre. Les gestes pièges coûtent du souffle.", "A real emergency: the right actions, in order. Trap actions cost breath.") : AA.L("Vraie situation d'urgence : les bons gestes, dans l'ordre. Les gestes pièges coûtent de l'air.", "A real emergency: the right actions, in order. Trap actions cost air."); } },
    calc: { ic: "calc", hurt: 30, tm: 1.7, col: "#5CE1E6", get n() { return AA.L("Calcul", "Calculation"); }, get d() { return AA.L("Un calcul sous pression. La calculatrice est permise.", "A calculation under pressure. The calculator is allowed."); } },
    charge: { ic: "bolt", hurt: 55, tm: .75, col: "#FF1F4B", get n() { return AA.L("Charge ultime", "Ultimate charge"); }, get d() { return AA.L("Échec : dégâts doublés. Réussite : contre-attaque de 2 PV.", "Failure: double damage. Success: 2 HP counter-attack."); } },
    last: { ic: "heart", hurt: 30, tm: .8, col: "#4DFF9A", get n() { return AA.L("Dernier souffle", "Last breath"); }, get d() { return AA.L("Il lui reste peu de PV : si tu te trompes, il se soigne.", "It has few HP left: if you get it wrong, it heals."); } }
  };
  /* 2.73 : bandeau d'état unique : [effet, quoi faire]. */
  const TIP = {
    bite: () => [AA.L("Attaque simple", "Simple attack"), AA.L("Réponds juste avant la fin du chrono.", "Answer correctly before time runs out.")],
    trouble: () => [AA.L("Réponses cachées", "Hidden answers"), AA.L("Attends d'y voir clair : à l'aveugle, une erreur compte double.", "Wait until you can see: a blind mistake counts double.")],
    narcose: () => [AA.L("Réponses floues qui changent de place", "Blurry answers that swap places"), AA.L("Relis avant de toucher.", "Read again before you tap.")],
    courant: () => [AA.L("Chrono court", "Short timer"), AA.L("Décide vite.", "Decide fast.")],
    souffle: () => [apn() ? AA.L("Ton souffle file 2,5 fois plus vite", "Your breath runs out 2.5 times faster") : AA.L("Ton air file 2,5 fois plus vite", "Your air runs out 2.5 times faster"), AA.L("Ne traîne pas.", "Don't linger.")],
    proc: () => [AA.L("Gestes à remettre dans l'ordre", "Actions to put in order"), apn() ? AA.L("Un geste piège coûte du souffle.", "A trap action costs breath.") : AA.L("Un geste piège coûte de l'air.", "A trap action costs air.")],
    calc: () => [AA.L("Calcul sous pression", "Calculation under pressure"), AA.L("La calculatrice est permise.", "The calculator is allowed.")],
    charge: () => [AA.L("Coup puissant : erreur très chère", "Heavy blow: a mistake costs a lot"), AA.L("Réponse juste : contre-attaque de 2 PV.", "Correct answer: 2 HP counter-attack.")],
    last: () => [AA.L("Il se soigne si tu te trompes", "It heals if you get it wrong"), AA.L("Prends le temps de bien lire.", "Take the time to read well.")]
  };
  const PAT = [
    ["bite", "trouble", "bite", "courant", "souffle", "bite"],
    ["narcose", "bite", "proc", "trouble", "narcose", "calc", "souffle"],
    ["charge", "courant", "narcose", "proc", "trouble", "calc", "bite"]
  ];
  const fightOf = wid => (C.bossFight || {})[wid] || {};
  const cfgOf = wid => DIFF[fightOf(wid).diff || 3];
  const atkName = (X, k) => ((X.fight.names || {})[k]) || ATK[k].n;
  const phaseOf = (X, p) => ((X.fight.phases || [])[p - 1]) || { n: AA.L("Phase ", "Phase ") + p, d: "", say: "" };
  const SCEN = /\b(tu|ton|ta|tes|votre|binôme|élève|élèves|palanquée|moniteur|guide|victime)\b|à\s?\d+\s?m\b/i;

  /* ---------- Sons (ambiance « Complète » seulement) ---------- */
  const play = seq => {
    if (!full()) return; const ac = fx.audio && fx.audio(); if (!ac) return;
    try { const t0 = ac.currentTime + .01;
      seq.forEach(([f0, f1, d, st, type, vol]) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type || "sine";
        o.frequency.setValueAtTime(f0, t0 + st); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + st + d);
        g.gain.setValueAtTime(.0001, t0 + st); g.gain.exponentialRampToValueAtTime(vol || .1, t0 + st + .03); g.gain.exponentialRampToValueAtTime(.0001, t0 + st + d);
        o.connect(g).connect(ac.destination); o.start(t0 + st); o.stop(t0 + st + d + .05); }); } catch (e) {}
  };
  const SND = {
    warn: () => play([[520, 520, .12, 0, "square", .06], [390, 390, .16, .15, "square", .06], [70, 40, .6, 0, "sawtooth", .08]]),
    shield: () => play([[2400, 900, .12, 0, "triangle", .08], [1600, 300, .3, .04, "square", .05]]),
    shatter: () => play([[3000, 400, .4, 0, "triangle", .1], [1200, 90, .6, .05, "sawtooth", .07], [60, 30, .7, .08, "sine", .2]]),
    heal: () => play([[300, 900, .5, 0, "sine", .09], [450, 1300, .5, .12, "sine", .06]]),
    heart: () => play([[70, 45, .14, 0, "sine", .22], [70, 45, .16, .22, "sine", .16]]),
    phase: () => play([[60, 30, 1.6, 0, "sawtooth", .14], [120, 50, 1.2, .1, "square", .06], [880, 220, .9, .3, "triangle", .05]]),
    octo: () => play([[200, 600, .35, 0, "sine", .08], [300, 800, .3, .2, "sine", .06]]),
    lamp: () => play([[1200, 2400, .2, 0, "triangle", .07]]),
    final: () => play([[90, 25, 1.8, 0, "sawtooth", .16], [2200, 200, 1, .05, "triangle", .08], [45, 25, 2, .1, "sine", .25]]),
    empty: () => play([[300, 80, 1.4, 0, "sawtooth", .1], [150, 50, 1.6, .2, "square", .05]])
  };

  /* ---------- Questions ---------- */
  const qsOf = mods => mods.flatMap(m => m.quiz.filter(q => q.lvl !== 2 && q.c && q.c.length > 1));
  const sortPool = pool => {
    const s = S(), gapN = new Set(T.gaps().map(g => g.id));
    const pr = q => (gapN.has(T.notionOf(q)) ? 0 : s.errors[q.id] ? 1 : s.seen[q.id] === undefined ? 2 : 3) + Math.random() * 1.5 + (AA.quiz.recentPen ? AA.quiz.recentPen(q) * 3 : 0);
    const seen = new Set(), out = [];
    pool.slice().sort((a, b) => pr(a) - pr(b)).forEach(q => { const k = AA.quiz.key(q); if (!seen.has(k)) { seen.add(k); out.push(q); } });
    return out;
  };
  const nextQ = (X, atk) => {
    if (!X.pool.length) X.pool = sortPool(X.all);
    let k = 0;
    if (/narcose|charge|courant|last|trouble/.test(atk)) { const j = X.pool.slice(0, 14).findIndex(q => SCEN.test(q.q)); if (j > 0) k = j; }
    return X.pool.splice(k, 1)[0];
  };
  const genCalc = X => { if (!X.gens.length || !G.gen) return null; try { const q = G.gen(u.pick(X.gens)); return q && q.c && q.c.length > 1 ? q : null; } catch (e) { return null; } };
  const chooseAtk = X => {
    if (!X.turns.length) return "bite";
    const last = X.turns[X.turns.length - 1].atk;
    if (X.phase === 3 && X.hp <= 2 && X.heals < X.cfg.heal && last !== "last") return "last";
    const pat = PAT[X.phase - 1];
    for (let n = 0; n < pat.length; n++) {
      let a = pat[X.pat[X.phase - 1]++ % pat.length];
      if (a === "narcose" && !X.cfg.narc) a = X.phase === 2 ? "souffle" : "bite";
      if (a === "charge" && (!X.cfg.charge || X.charged)) continue;
      if (a === "proc" && (plain() || !X.procs.length)) continue;
      if (a === "calc" && (plain() || !X.gens.length)) continue;
      if (a === last && a !== "bite") continue;
      if (a === "charge") X.charged = true;
      return a;
    }
    return "bite";
  };
  const makeTurn = X => {
    let atk = chooseAtk(X), item = null;
    if (atk === "proc") item = X.procs.shift();
    else if (atk === "calc") item = genCalc(X);
    if (!item) { if (atk === "proc" || atk === "calc") atk = "bite"; item = nextQ(X, atk); }
    const turn = { atk, first: !X.seen[atk], note: X.note };
    X.seen[atk] = 1; X.note = "";
    if (item.proc) {
      const steps = item.steps.map(g => (Array.isArray(g) ? g : [g])), flat = [];
      steps.forEach((g, gi) => g.forEach(s => flat.push({ s, g: gi })));
      const ex = u.shuffle((item.extra || []).slice()).slice(0, X.cfg.extra).map(s => ({ s, x: 1 }));
      turn.cards = u.shuffle(flat.map((f, k) => ({ s: f.s, g: f.g, k })).concat(ex.map((e, k) => ({ s: e.s, x: 1, k: "x" + k }))));
      turn.ng = steps.length; turn.gs = steps.map(g => g.length); turn.done = []; turn.gi = 0; turn.got = 0; turn.bad = 0;
      turn.time = Math.round((flat.length * 5.5 + 12) * (X.cfg.time / 25)) * 1000;
    } else {
      turn.ord = u.shuffle(item.c.map((_, k) => k));
      /* Eau trouble : ordre de découverte au hasard, de 14 % à 50 % du chrono. */
      if (atk === "trouble") { const n = turn.ord.length; turn.mud = u.shuffle(turn.ord.slice()); turn.at = turn.mud.map((_, k) => .14 + (n > 1 ? k * .36 / (n - 1) : 0)); turn.clear = []; }
      turn.time = Math.round(X.cfg.time * (ATK[atk].tm || 1) * (item.calc ? 1.7 : 1) * (String(item.q).length > 150 ? 1.2 : 1)) * 1000;
    }
    X.qs.push(item); X.turns.push(turn);
  };

  /* ---------- État du combat ---------- */
  let X = null, clock = null;
  const timers = [];
  const clearT = () => { timers.splice(0).forEach(clearTimeout); };
  const later = (fn, ms) => { const id = setTimeout(fn, reduced() ? Math.min(ms, 220) : ms); timers.push(id); return id; };
  const stopClock = () => { if (clock) clearInterval(clock); clock = null; };
  const cur = () => X.qs[X.i], turn = () => X.turns[X.i];

  const begin = def => {
    const mods = C.inWorld(def.wid).filter(m => T.isRead(m.id));
    let all = qsOf(mods); if (!all.length) return T.needAny(def.wid);
    /* 2.17 : questions croisées (plusieurs thèmes) en QCM, comme les autres combats. */
    try { if (AA.quiz.mixPool) all = all.concat(AA.quiz.mixPool(mods.map(m => m.id), false).filter(q => q.c && q.c.length > 1 && q.a != null)); } catch (e) {}
    clearT(); stopClock();
    const cfg = cfgOf(def.wid), gens = G.genKeys ? G.genKeys().filter(k => { const m = C.byId[C.generators[k].m]; return m && m.world === def.wid && T.isRead(m.id); }) : [];
    X = { def, cfg, fight: fightOf(def.wid), all, pool: sortPool(all), qs: [], turns: [], i: 0, hp: def.hp, air: cfg.air, shield: 0, shieldOn: false,
      combo: 0, maxCombo: 0, phase: 1, answers: [], picked: null, done: false, won: false, xp: 0, fresh: true, pat: [0, 0, 0], heals: 0, charged: false,
      items: { lamp: 2, octo: 1 }, st: { traps: 0, murk: 0, dodged: 0, procs: 0, procOk: 0, crits: 0, slow: 0, heals: 0, shields: 0 },
      procs: plain() ? [] : u.shuffle((C.procs || []).filter(p => p.world === def.wid && p.steps && p.steps.flat().length >= 4)), gens: plain() ? [] : gens,
      left: 0, grace: 2600, seen: {}, note: "", log: {}, think: 0 };
    makeTurn(X); X.left = turn().time;
    AA.router.refresh();
  };

  /* ---------- Rendu ---------- */
  const center = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  const spawn = (A, cls, html, x, y, extra, ms) => { const ar = A.getBoundingClientRect(), d = document.createElement("div"); d.className = cls; d.setAttribute("aria-hidden", "true"); d.innerHTML = html || ""; d.style.left = (x - ar.left) + "px"; d.style.top = (y - ar.top) + "px"; Object.entries(extra || {}).forEach(([k, v]) => { if (k.startsWith("data-")) d.setAttribute(k, v); else d.style.setProperty(k, v); }); A.appendChild(d); setTimeout(() => d.remove(), ms || 1600); return d; };
  const fly = (A, cls, html, ms, style) => { const d = document.createElement("div"); d.className = cls; d.setAttribute("aria-hidden", "true"); if (style) d.setAttribute("style", style); d.innerHTML = html || ""; A.appendChild(d); setTimeout(() => d.remove(), reduced() ? Math.min(ms, 1200) : ms); return d; };
  const shake = (el, cls = "shake") => { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(() => el.classList.remove(cls), 650); };
  const DEPTH = [.25, .85, .5];
  const mano = () => {
    const a = -120 + 240 * Math.max(0, Math.min(1, X.air / X.cfg.air));
    return `<div class="bx-mano" id="bxMano" role="img" aria-label="${apn() ? AA.L("Souffle", "Breath") : AA.L("Air", "Air")} : ${D(X.air)} ${UN()}"><svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="46" class="bx-m-bg"/><path d="M14.7 70.4A40 40 0 0 1 21.7 21.7" class="bx-m-red"/><path d="M21.7 21.7A40 40 0 0 1 85.3 70.4" class="bx-m-ok"/>
      ${Array.from({ length: 9 }, (_, k) => { const r = (-120 + k * 30) * Math.PI / 180; return `<line x1="${50 + 34 * Math.sin(r)}" y1="${50 - 34 * Math.cos(r)}" x2="${50 + 40 * Math.sin(r)}" y2="${50 - 40 * Math.cos(r)}" class="bx-m-tk"/>`; }).join("")}
      <g class="bx-m-needle" style="transform:rotate(${a}deg)"><path d="M50 14 L53 52 L47 52 Z"/></g><circle cx="50" cy="50" r="6" class="bx-m-hub"/></svg>
      <b class="mono" id="bxAirN">${D(X.air)}</b><span class="xs">${UN()}</span></div>`;
  };
  const arena = def => {
    const cr = AA.creature(def.shape, def.colors, "bt-cr");
    const bub = Array.from({ length: 16 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${4 + (i * 7) % 6}s;--s:${4 + (i * 5) % 9}px;--l:${(i * 13) % 5}s"></i>`).join("");
    const ph = phaseOf(X, X.phase);
    return `<div class="bt-arena k-boss bx-arena ph${X.phase}" id="btA" style="--glow:${def.glow || "#FF4D6D"};--bx-depth:${DEPTH[X.phase - 1]}">
      <div class="bt-bg" aria-hidden="true"><div class="bt-rays"></div><div class="bt-bub">${bub}</div><div class="bt-floor"></div><i class="bx-murk"></i></div>
      <div class="bt-hud"><div class="grow"><div class="row between"><b class="bt-name">${esc(def.name)}</b><span class="bt-pv mono" id="btPv"></span></div><div class="bt-hp" id="btHp">${Array.from({ length: def.hp }, () => "<i></i>").join("")}</div></div><span class="chip xs bt-ph" id="btPh">Phase ${X.phase}</span></div>
      <div class="bx-depth" id="bxDepth" aria-hidden="true"><i class="bx-d-line"></i><span class="bx-d-mark" id="bxDMark" style="--y:${DEPTH[X.phase - 1]}"><b>${esc(ph.d)}</b><small>${esc(ph.n)}</small></span></div>
      <div class="bt-boss" id="btBoss"><div class="bt-aura"></div><div class="bx-shield" id="bxShield" hidden><i></i><i></i><i></i></div><div class="bt-flip">${cr}</div><div class="bt-embers">${"<i></i>".repeat(8)}</div></div>
      <div class="bt-me bx-me" id="btMe">${AA.avatar.mine("bt-ava")}${mano()}</div>
      <div class="bt-combo" id="btCombo" hidden></div>
      <div class="bx-vig" aria-hidden="true"></div>
      <div class="bt-flash" id="btFlash"></div></div>`;
  };
  const tools = (proc) => `<div class="bx-tools">
      ${proc ? "" : `<button class="btn ghost sm bx-tool" id="bxLamp" ${X.items.lamp ? "" : "disabled"} title="${AA.L("Élimine une mauvaise réponse", "Removes a wrong answer")}">${AA.icon("bulb")} ${apn() ? AA.L("Conseil", "Tip") : AA.L("Lampe", "Torch")} <b class="mono">×${X.items.lamp}</b></button>`}
      <button class="btn ghost sm bx-tool" id="bxOcto" ${X.items.octo ? "" : "disabled"} title="${apn() ? AA.L("Ton binôme te guide pour des respirations de récupération : +25 % de souffle", "Your buddy guides your recovery breaths: +25% breath") : AA.L("Ton binôme te donne de l'air : +50 bar", "Your buddy gives you air: +50 bar")}">${AA.icon("users")} ${apn() ? AA.L("Récupération", "Recovery") : "Octopus"} <b class="mono">×${X.items.octo}</b></button>
      ${proc ? "" : `<button class="chip bt-doubt ${X.doubt ? "warn" : ""}" id="btDoubt" aria-pressed="${!!X.doubt}">${AA.icon("doubt")}${t("quiz.doubt")}</button>`}
      <button class="btn ghost sm bt-dk" id="btDk">${AA.icon("doubt")} ${proc ? AA.L("Abandonner", "Give up") : t("quiz.dk")}</button></div>`;
  const head = (tr) => {
    const a = ATK[tr.atk], tip = TIP[tr.atk]();
    return `${tr.note || ""}<div class="bx-qhead" style="--ac:${a.col}"><span class="bx-atk">${AA.icon(a.ic)} <b>${esc(atkName(X, tr.atk))}</b></span><span class="bx-tm mono" id="bxTm">${Math.ceil(X.left / 1000)} s</span></div>
      <div class="bx-timer" id="bxTimer" style="--ac:${a.col}"><i style="width:${Math.max(0, X.left / tr.time) * 100}%"></i></div>
      <p class="bx-state" id="bxState" style="--ac:${a.col}" role="status"><b>${esc(tip[0])}.</b> <span>${esc(tr.first ? a.d : tip[1])}${tr.first && tr.atk === "last" && X.fight.last ? ` « ${esc(X.fight.last)} »` : ""}</span></p>`;
  };
  const hidden = (tr, ci) => tr.atk === "trouble" && !!tr.clear && !tr.clear.includes(ci);
  const murky = tr => tr.atk === "trouble" && !!tr.clear && tr.clear.length < tr.ord.length;
  /* Découvre la réponse ci sans reconstruire la liste (garde le focus et les clics). */
  const unveil = (tr, ci, quiet) => {
    if (!hidden(tr, ci)) return; tr.clear.push(ci);
    const b = u.$(`.bt-c[data-ci="${ci}"]`); if (!b) return;
    b.classList.remove("bx-mud"); b.removeAttribute("aria-label");
    if (!quiet) { b.classList.add("bx-clear"); setTimeout(() => b.classList.remove("bx-clear"), 900); fx.sfx.tap && full() && fx.sfx.tap(); }
    const ch = u.$("#bxCh"); if (ch) ch.classList.toggle("bx-murky", murky(tr));
  };
  const choicesHtml = () => {
    const q = cur(), tr = turn();
    return tr.ord.map((ci, k) => { const mud = hidden(tr, ci);
      return `<button class="choice bt-c ${mud ? "bx-mud" : ""} ${tr.off === ci ? "bx-off" : ""}" data-ci="${ci}" ${tr.off === ci ? "disabled" : ""}${mud ? ` aria-label="${AA.L("Réponse " + (k + 1) + " encore cachée par l'eau trouble", "Answer " + (k + 1) + " still hidden by the murky water")}"` : ""}><span class="kbd">${k + 1}</span><span class="grow">${esc(q.c[ci])}</span></button>`; }).join("");
  };
  const qPanel = () => {
    const q = cur(), tr = turn();
    if (q.proc) {
      return `<div class="bt-q bx-q bx-proc bx-a-proc" id="btQ">${head(tr)}
        <p class="eyebrow bx-urg">${AA.icon("cross")} Urgence · ${esc(q.title)}</p><h2 class="bt-qt">${esc(q.q)}</h2>
        <ol class="bx-seq" id="bxSeq">${tr.done.map(k => `<li>${esc(tr.cards.find(c => c.k === k).s)}</li>`).join("")}</ol>
        <div class="bx-cards" id="bxCards">${tr.cards.map(c => `<button class="choice bx-st ${tr.done.includes(c.k) ? "bx-ok" : ""} ${(tr.trap || []).includes(c.k) ? "bx-trap" : ""}" data-k="${c.k}" ${tr.done.includes(c.k) || (tr.trap || []).includes(c.k) ? "disabled" : ""}><span class="grow">${esc(c.s)}</span></button>`).join("")}</div>
        ${tools(true)}<div id="btFb" aria-live="polite"></div></div>`;
    }
    return `<div class="bt-q bx-q bx-a-${tr.atk}" id="btQ">${head(tr)}<p class="xs muted bt-qn">${C.byId[q.m] ? esc(C.byId[q.m].title) : ""} · ${X.i + 1}</p><h2 class="bt-qt">${esc(q.q)}</h2>${AA.mn90 ? AA.mn90.forQuestion(q) : ""}
      <div class="bt-ch ${tr.atk === "narcose" ? "bx-narc" : tr.atk === "courant" ? "bx-cur" : tr.atk === "trouble" ? "bx-trb" + (murky(tr) ? " bx-murky" : "") : ""}" id="bxCh">${choicesHtml()}</div>
      ${tools(false)}<div id="btFb" aria-live="polite"></div></div>`;
  };
  const hud = () => {
    const A = u.$("#btA"); if (!A || !X) return;
    u.$$("#btHp i", A).forEach((x, k) => x.classList.toggle("off", k >= X.hp));
    u.$("#btPv", A).textContent = `${X.hp} / ${X.def.hp} ${t("gm.pv")}`;
    const cb = u.$("#btCombo", A); cb.hidden = X.combo < 2; cb.textContent = t("gm.combo", { n: X.combo });
    A.classList.toggle("ph2", X.phase === 2); A.classList.toggle("ph3", X.phase === 3); A.style.setProperty("--bx-depth", DEPTH[X.phase - 1]);
    const ph = u.$("#btPh", A); if (ph) ph.textContent = AA.L("Phase ", "Phase ") + X.phase + (X.shieldOn && X.shield > 0 ? AA.L(" · Carapace ", " · Shell ") + X.shield : "");
    const sh = u.$("#bxShield", A); if (sh) { sh.hidden = !X.shieldOn || X.shield <= 0; sh.dataset.n = X.shield; }
    air();
  };
  let beat = 0;
  const air = () => {
    const A = u.$("#btA"); if (!A || !X) return;
    const n = u.$("#bxAirN", A), nd = u.$(".bx-m-needle", A), m = u.$("#bxMano", A), k = Math.max(0, Math.min(1, X.air / X.cfg.air));
    if (n) n.textContent = D(Math.max(0, X.air)); if (nd) nd.style.transform = `rotate(${-120 + 240 * k}deg)`;
    if (m) m.setAttribute("aria-label", `${apn() ? AA.L("Souffle", "Breath") : AA.L("Air", "Air")} : ${D(Math.max(0, X.air))} ${UN()}`);
    const low = X.air <= 50; A.classList.toggle("bx-low", low); A.classList.toggle("ep-danger", low);
  };
  const markDepth = () => {
    const ph = phaseOf(X, X.phase), mk = u.$("#bxDMark"); if (!mk) return;
    mk.innerHTML = `<b>${esc(ph.d)}</b><small>${esc(ph.n)}</small>`; mk.style.setProperty("--y", DEPTH[X.phase - 1]);
  };

  /* Annonce de l'attaque : un son ; le reste est dit par le bandeau, rien ne bouge pendant la lecture. */
  const telegraph = () => {
    const A = u.$("#btA"), tr = turn(); if (!A || !tr) return;
    A.dataset.atk = tr.atk;
    SND.warn(); fx.buzz && fx.buzz([30, 40, 30]);
  };

  /* ---------- Chrono et air ---------- */
  const ticking = () => {
    if (clock) return;
    let lastS = -1;
    clock = setInterval(() => {
      if (!X || X.done || X.paused || document.hidden || !u.$("#btA") || X.picked != null) return;
      if (X.grace > 0) { X.grace -= 100; return; }
      const tr = turn(), a = ATK[tr.atk];
      const used = X.cfg.drain[X.phase - 1] * (a.drain || 1) * .1;
      X.left -= 100; X.air -= used; X.think += used;
      const bar = u.$("#bxTimer i"), tm = u.$("#bxTm"), s = Math.ceil(Math.max(0, X.left) / 1000);
      if (bar) bar.style.width = Math.max(0, X.left / tr.time) * 100 + "%";
      if (tm && s !== lastS) { tm.textContent = s + " s"; lastS = s; const hot = s <= 5; tm.classList.toggle("hot", hot); const q = u.$("#btQ"); if (q) q.classList.toggle("bx-hot", hot); if (hot && s > 0) fx.sfx.tick && full() && fx.sfx.tick(); }
      air();
      if (X.air <= 50 && ++beat % 11 === 0) SND.heart();
      if (tr.atk === "narcose" && !tr.swapped && X.left < tr.time * .6) swap();
      if (tr.atk === "trouble" && murky(tr)) { const el = 1 - X.left / tr.time; tr.mud.forEach((ci, k) => { if (el >= tr.at[k]) unveil(tr, ci); }); }
      if (X.air <= 0) { X.air = 0; air(); return resolve(-3); }
      if (X.left <= 0) resolve(-2);
    }, 100);
  };
  /* Narcose : les réponses changent de place. */
  const swap = () => {
    const tr = turn(); tr.swapped = true; const ch = u.$("#bxCh"); if (!ch) return;
    let o = tr.ord.slice(); for (let n = 0; n < 6 && o.join() === tr.ord.join(); n++) o = u.shuffle(tr.ord.slice()); tr.ord = o;
    ch.classList.add("bx-swap"); setTimeout(() => ch.classList.remove("bx-swap"), 600);
    ch.innerHTML = choicesHtml(); bindQ();
    const st = u.$("#bxState b"); if (st) st.textContent = AA.L("Les réponses ont changé de place.", "The answers have changed places.");
  };
  const resolve = code => { const tr = turn(); if (cur().proc) return procEnd(false, code); answer(code, null); };

  /* ---------- Réponses ---------- */
  const fbAtk = (tr, loss, extra) => `<b>${esc(atkName(X, tr.atk))} : −${D(loss)} ${UN()}</b>${extra ? ` <span>${extra}</span>` : ""}`;
  function answer(ci, btn) {
    if (!X || X.picked != null || X.done) return;
    const q = cur(), tr = turn(), ok = ci === q.a; X.picked = ci;
    const fast = ok && tr.time && X.left > tr.time * .66;
    const prev = G.qPrev(q); G.record(q, ok, !!X.doubt && ci >= 0, ci < 0 ? null : ci);
    if (!String(q.id).startsWith("tab-")) { if (ok) delete S().errors[q.id]; else S().errors[q.id] = (S().errors[q.id] || 0) + 1; }
    X.answers.push({ q, ok, picked: ci, atk: tr.atk });
    u.$$(".bx-tools").forEach(x => x.remove());
    u.$$(".bt-c").forEach(b => { b.disabled = true; const c = +b.dataset.ci; if (c === q.a) b.classList.add("good"); else if (c === ci) b.classList.add("bad");
      /* 2.24 : « ta réponse » / « bonne réponse » écrit sur les boutons. */
      const g = u.$(".grow", b); if (g && !ok && AA.fix && (c === q.a || c === ci)) g.insertAdjacentHTML("beforeend", AA.fix.qTag(c === q.a ? "right" : "you")); });
    const fb = u.$("#btFb"); let msg = "";
    /* À l'aveugle : choisir alors qu'une réponse au moins est encore cachée. */
    const blind = ci >= 0 && murky(tr);
    if (tr.atk === "trouble") { X.st.murk++; if (ok) X.st.dodged++; else if (blind) X.st.traps++; tr.mud.forEach(c => unveil(tr, c, true)); }
    if (ok) {
      const r = hitBoss(tr, btn, fast);
      const xp = G.answerXp(q, prev, { mode: "boss", combo: X.combo }); X.xp += xp; G.addXp(xp, btn);
      X.capt = [r.dmg ? AA.L("Touché : −", "Hit: −") + r.dmg + AA.L(" PV", " HP") : r.label, r.dmg ? "" : AA.L("Aucun dégât", "No damage")];
      msg = `<p class="callout ok bt-fb"><b>${r.label}</b>${X.doubt ? `<span class="small">${t("quiz.doubtNote")}</span>` : ""}${q.e ? `<span class="small">${esc(q.e)}</span>` : ""}</p>`;
    } else {
      const bait = blind;
      const loss = hurtMe(tr, bait ? 2 : 1, ci);
      const why = ci === -3 ? AA.L("Panne d'air !", "Out of air!") : ci === -2 ? AA.L("Trop lent !", "Too slow!") : bait ? AA.L("Réponse à l'aveugle dans l'eau trouble : dégâts doublés. Attends d'y voir clair.", "Blind answer in murky water: double damage. Wait until you can see.") : ci === -1 ? t("gm.dk") : "";
      X.capt = [`${atkName(X, tr.atk)} : −${D(loss)} ${UN()}`, ci === -3 || ci === -2 ? why : bait ? AA.L("Réponse à l'aveugle : dégâts doublés", "Blind answer: double damage") : AA.L("Mauvaise réponse", "Wrong answer")];
      msg = `<p class="callout warn bt-fb">${fbAtk(tr, loss, esc(why))}${tr.atk === "last" && X.healed ? `<span class="small"><b>Il se soigne : +${X.healed} PV.</b></span>` : ""}<span>${t("gm.answerWas", { a: esc(q.c[q.a]) })}</span>${q.e ? `<span class="small">${esc(q.e)}</span>` : ""}</p>`;
    }
    fb.innerHTML = msg; after(ok);
  }
  function hitBoss(tr, btn, fast) {
    X.combo++; X.maxCombo = Math.max(X.maxCombo, X.combo);
    let crit = X.combo >= 3 && X.combo % 3 === 0, dmg = crit ? 2 : 1, label = crit ? t("gm.crit") : t("gm.hit");
    if (tr.atk === "charge") { dmg = 2; crit = true; label = AA.L("Contre-attaque ! Tu as brisé sa charge.", "Counter-attack! You broke its charge."); }
    else if (tr.atk === "trouble") label = AA.L("Sang-froid dans l'eau trouble ! ", "Cool head in murky water! ") + label;
    else if (fast && X.phase === 3 && !crit) { dmg = 2; crit = true; label = AA.L("Réflexe éclair : coup critique !", "Lightning reflex: critical hit!"); }
    if (crit) X.st.crits++;
    let shieldHit = false, broke = false;
    if (X.shieldOn && X.shield > 0) {
      shieldHit = true;
      if (crit) { X.shield = 0; dmg -= 1; broke = true; } else { X.shield--; dmg = 0; broke = X.shield === 0; }
      label = broke ? AA.L("Carapace brisée !", "Shell broken!") + (dmg ? AA.L(" Le coup passe.", " The hit lands.") : "") : AA.L("La carapace se fissure.", "The shell is cracking.");
      if (broke) X.st.shields++;
    }
    dmg = Math.min(X.hp, dmg); X.hp -= dmg;
    fx.sfx.ok(); fx.buzz && fx.buzz(crit ? [20, 30, 60] : 15);
    const A = u.$("#btA"), boss = u.$("#btBoss"), me = u.$("#btMe");
    if (A && boss && me) {
      const [x0, y0] = center(me), [x1, y1] = center(boss);
      spawn(A, "bt-shot" + (crit ? " crit" : ""), "<i></i><i></i><i></i>", x0, y0, { "--dx": (x1 - x0) + "px", "--dy": (y1 - y0) + "px" });
      later(() => {
        shake(boss, "hit");
        spawn(A, "bt-dmg" + (crit ? " crit" : ""), shieldHit && !dmg ? (broke ? AA.L("Carapace !", "Shell!") : AA.L("Bloqué", "Blocked")) : crit ? `−${dmg} · ${t("gm.crit")}` : `−${dmg}`, x1, y1 - 30);
        if (shieldHit) (broke ? SND.shatter : SND.shield)();
        hud(); checkPhase(); if (X.hp <= 0) win();
      }, 420);
    } else { checkPhase(); if (X.hp <= 0) win(); }
    return { label, crit, dmg };
  }
  const logLoss = (k, air) => { const l = X.log[k] || (X.log[k] = { n: 0, air: 0 }); l.n++; l.air += air; };
  function hurtMe(tr, mult, ci) {
    X.combo = 0; if (ci === -2) X.st.slow++;
    const loss = Math.round(ATK[tr.atk].hurt * X.cfg.hurt * mult);
    logLoss(tr.atk, Math.min(loss, X.air)); X.air = Math.max(0, X.air - loss); X.healed = 0;
    if (tr.atk === "last" && X.hp > 0) { const h = Math.min(2, X.def.hp - X.hp); X.hp += h; X.healed = h; X.heals++; X.st.heals++; }
    else if (X.shieldOn && X.phase === 2 && X.shield < X.cfg.shield) X.shield++;
    fx.sfx.bad(); fx.buzz && fx.buzz([40, 40, 80]);
    const A = u.$("#btA"), boss = u.$("#btBoss"), me = u.$("#btMe");
    if (A && boss && me) {
      boss.classList.add("lunge"); setTimeout(() => boss.classList.remove("lunge"), 700);
      later(() => {
        shake(me, "hurt"); if (AA.epicSnd) AA.epicSnd.attack();
        const [mx, my] = center(u.$("#bxMano") || me); spawn(A, "bx-loss", `−${D(loss)} ${UN()}`, mx, my - 30);
        if (X.healed) { const [bx, by] = center(boss); spawn(A, "bx-heal", `+${X.healed} PV`, bx, by - 40); SND.heal(); }
        hud(); if (X.air <= 0) lose();
      }, 420);
    } else if (X.air <= 0) lose();
    return loss;
  }
  /* Cinématique (2.54) : après chaque réponse, la scène passe en plein écran
     environ 1,5 s (touche pour fermer), puis la question revient. Sautée si
     l'écran est trop petit, en « réduire les animations », hors ambiance
     Complète, sur ordinateur (scène déjà grande) et dans les tests auto. */
  const cineOK = () => innerWidth < 1100 && innerHeight >= 560 && innerHeight > innerWidth * 0.9 && !reduced() && full() && (!navigator.webdriver || window.AA_CINE);
  function cine(ok) {
    const A = u.$("#btA"); if (!A || A.classList.contains("bx-cine") || !cineOK()) return;
    const tr = turn(), a = ATK[tr.atk], capt = X.capt || [ok ? t("gm.hit") : atkName(X, tr.atk), ""];
    const ph = document.createElement("div"); ph.className = "bx-cine-ph"; ph.style.height = A.offsetHeight + "px"; A.before(ph);
    const c = document.createElement("div"); c.className = "bx-cine-cap"; c.style.setProperty("--ac", ok ? "#46e6a0" : a.col); c.setAttribute("aria-hidden", "true");
    c.innerHTML = `<b>${esc(capt[0])}</b>${capt[1] ? `<span>${esc(capt[1])}</span>` : ""}<small>${AA.L("Touche pour continuer", "Tap to continue")}</small>`;
    A.append(c); A.classList.add("bx-cine");
    let tm;
    const end = () => { clearTimeout(tm); A.removeEventListener("click", end); document.removeEventListener("keydown", key, true); c.remove(); A.classList.remove("bx-cine"); ph.remove(); };
    const key = e => { if (e.key === "Escape") end(); };
    A.addEventListener("click", end); document.addEventListener("keydown", key, true);
    tm = setTimeout(end, 1500);
    X.cineEnd = end;
  }
  function after(ok) {
    if (!X.done && X.hp > 0 && X.air > 0) {
      const fb = u.$("#btFb"); if (!fb) return;
      fb.insertAdjacentHTML("beforeend", `<button class="btn block" id="btNext">${t("gm.next")} ${AA.icon("next")}</button>`);
      const nb = u.$("#btNext"); nb.onclick = next; nb.focus({ preventScroll: true });
      cine(ok);
      if (innerWidth < 1100) later(() => { if (nb.isConnected) nb.scrollIntoView({ block: "nearest", behavior: reduced() ? "auto" : "smooth" }); }, 750);
    }
    AA.store.save();
  }

  /* Procédure d'urgence : toucher les gestes dans l'ordre. */
  function procTap(k, btn) {
    if (!X || X.picked != null || X.done) return;
    const tr = turn(), c = tr.cards.find(x => String(x.k) === String(k)); if (!c) return;
    const A = u.$("#btA");
    if (c.x) {
      tr.bad++; tr.trap = (tr.trap || []).concat(c.k); btn.classList.add("bx-trap"); btn.disabled = true;
      const loss = Math.round(12 * X.cfg.hurt); logLoss("trap", Math.min(loss, X.air)); X.air = Math.max(0, X.air - loss); fx.sfx.bad(); shake(btn, "shake");
      if (A) { const [mx, my] = center(u.$("#bxMano") || A); spawn(A, "bx-loss", `−${D(loss)} ${UN()} · ${AA.L("geste piège", "trap action")}`, mx, my - 30); }
      air(); if (X.air <= 0) return procEnd(false, -3);
      return;
    }
    if (c.g !== tr.gi) {
      tr.bad++; tr.early = tr.early || {}; tr.early[c.s] = (tr.early[c.s] || 0) + 1; const loss = Math.round(6 * X.cfg.hurt); logLoss("early", Math.min(loss, X.air)); X.air = Math.max(0, X.air - loss); fx.sfx.bad(); shake(btn, "shake");
      btn.classList.add("bx-early"); setTimeout(() => btn.classList.remove("bx-early"), 700);
      if (A) { const [mx, my] = center(u.$("#bxMano") || A); spawn(A, "bx-loss", `−${D(loss)} ${UN()} · ${AA.L("pas encore", "not yet")}`, mx, my - 30); }
      air(); if (X.air <= 0) return procEnd(false, -3);
      return;
    }
    tr.done.push(c.k); tr.got++; btn.classList.add("bx-ok"); btn.disabled = true; fx.sfx.tap && fx.sfx.tap();
    const seq = u.$("#bxSeq"); if (seq) seq.insertAdjacentHTML("beforeend", `<li>${esc(c.s)}</li>`);
    const inG = tr.cards.filter(x => !x.x && x.g === tr.gi).every(x => tr.done.includes(x.k)); if (inG) tr.gi++;
    if (tr.gi >= tr.ng) procEnd(true, 0);
  }
  function procEnd(okAll, code) {
    if (!X || X.picked != null || X.done) return;
    const p = cur(), tr = turn(); X.picked = okAll ? 0 : code; X.st.procs++;
    const ok = okAll && tr.bad === 0; if (okAll) X.st.procOk++;
    const prev = G.qPrev(p); G.record(p, ok, false, null);
    const card = k => (tr.cards.find(x => x.k === k) || {}).s;
    const trace = { done: tr.done.map(card), early: tr.early || {}, traps: (tr.trap || []).map(card) };
    X.answers.push({ q: p, ok: okAll, picked: X.picked, atk: "proc", live: trace });
    u.$$(".bx-tools").forEach(x => x.remove()); u.$$(".bx-st").forEach(b => { b.disabled = true; });
    const fb = u.$("#btFb"), order = AA.fix ? AA.fix.live(p.steps, trace, { title: false }) : `<ol class="bx-right">${p.steps.map(g => `<li>${Array.isArray(g) ? g.map(esc).join(" <i>+</i> ") : esc(g)}</li>`).join("")}</ol>`;
    if (okAll) {
      const r = hitBoss({ atk: "charge" }, null, false);
      const xp = G.answerXp(p, prev, { mode: "boss", combo: X.combo }); X.xp += xp; G.addXp(xp);
      fb.innerHTML = `<p class="callout ok bt-fb"><b>${AA.L("Procédure réussie : contre-attaque !", "Procedure completed: counter-attack!")}</b>${tr.bad ? `<span class="small">${AA.L(tr.bad + " faux geste" + (tr.bad > 1 ? "s" : "") + " en route : à retravailler.", tr.bad + " wrong action" + (tr.bad > 1 ? "s" : "") + " on the way: to work on.")}</span>${AA.fix ? AA.fix.live(p.steps, Object.assign({ stop: false }, trace), { title: false, compact: true }) : ""}` : ""}<span class="small">${esc(p.e)}</span></p>`;
      X.capt = [AA.L("Procédure réussie", "Procedure completed"), r.dmg ? "−" + r.dmg + AA.L(" PV", " HP") : r.label];
    } else {
      const loss = hurtMe(tr, 1, code);
      X.capt = [`${atkName(X, tr.atk)} : −${D(loss)} ${UN()}`, AA.L("Procédure non terminée", "Procedure not completed")];
      fb.innerHTML = `<p class="callout warn bt-fb">${fbAtk(tr, loss, code === -3 ? (apn() ? AA.L("Plus de souffle !", "Out of breath!") : AA.L("Panne d'air !", "Out of air!")) : code === -2 ? AA.L("Trop lent !", "Too slow!") : AA.L("Procédure abandonnée.", "Procedure abandoned."))}<span><b>${AA.L("Les bons gestes :", "The right actions:")}</b></span>${order}<span class="small">${esc(p.e)}</span></p>`;
    }
    after(okAll);
  }

  function next() {
    if (!X || X.done) return; clearT(); if (X.cineEnd) { X.cineEnd(); X.cineEnd = null; }
    hud(); checkPhase(true);
    if (X.hp <= 0) return win();
    if (X.air <= 0) return lose();
    X.i++; X.picked = null; X.doubt = false; makeTurn(X); X.left = turn().time; X.grace = (X.grace > 0 ? X.grace : 0) + 1100;
    const box = u.$("#btQbox"); if (!box) return AA.router.refresh();
    box.innerHTML = qPanel(); bindQ(); telegraph();
    if (innerWidth < 1100 && u.$("#btA")) window.scrollTo({ top: Math.max(0, (u.$("#btQbox") || u.$("#btA")).getBoundingClientRect().top + scrollY - u.$("#btA").offsetHeight - 12), behavior: reduced() ? "auto" : "smooth" });
  }
  function checkPhase(leaving) {
    const k = X.hp / X.def.hp, ph = k <= 1 / 3 ? 3 : k <= 2 / 3 ? 2 : 1;
    if (ph <= X.phase || X.hp <= 0) return;
    X.phase = ph;
    if (ph === 2 && X.cfg.shield) { X.shieldOn = true; X.shield = X.cfg.shield; }
    if (ph === 3) { X.shieldOn = false; X.shield = 0; }
    X.grace = 2400; hud(); markDepth();
    const P = phaseOf(X, ph), sh = X.shieldOn ? AA.L("Carapace : " + X.shield + " coup" + (X.shield > 1 ? "s" : "") + " pour la briser.", "Shell: " + X.shield + " hit" + (X.shield > 1 ? "s" : "") + " to break it.") : "";
    const note = `<p class="callout bx-phasenote"><b>${AA.icon("wave")} ${AA.L("Phase ", "Phase ")}${ph} : ${esc(P.n)} (${esc(P.d)})</b>${sh ? `<span class="small">${AA.icon("shield")} ${esc(sh)}</span>` : ""}${P.say ? `<span class="small">« ${esc(P.say)} »</span>` : ""}</p>`;
    const fb = leaving ? null : u.$("#btFb"), nb = u.$("#btNext");
    if (fb) { if (nb) nb.insertAdjacentHTML("beforebegin", note); else fb.insertAdjacentHTML("beforeend", note); } else X.note = note;
    SND.phase(); fx.buzz && fx.buzz([60, 40, 60, 40, 120]);
  }
  function win() {
    if (!X || X.done) return;
    const A = u.$("#btA"), boss = u.$("#btBoss");
    if (A && !reduced()) { fly(A, "bx-final", `<b>K.O.</b><span>${esc(X.def.name)}</span>`, 1900); SND.final(); }
    if (boss) boss.classList.add("ko");
    end(true);
  }
  function lose() {
    if (!X || X.done) return;
    const A = u.$("#btA"), me = u.$("#btMe"), boss = u.$("#btBoss");
    if (me) me.classList.add("ko"); if (boss) boss.classList.add("laugh");
    if (A) { fly(A, "bx-empty", apn() ? `<b>${AA.L("Plus de souffle", "Out of breath")}</b><span>${AA.L("Jauge à 0 %", "Gauge at 0%")}</span>` : `<b>${AA.L("Panne d'air", "Out of air")}</b><span>${AA.L("Manomètre à 0 bar", "Gauge at 0 bar")}</span>`, 2000); SND.empty(); }
    end(false);
  }
  const RANKS = ["C", "B", "A", "S"];
  const rankOf = (won, pct, airK) => (!won ? "" : pct >= 90 && airK >= .45 ? "S" : pct >= 78 && airK >= .25 ? "A" : pct >= 65 ? "B" : "C");
  function end(won) {
    if (!X || X.done) return; X.done = true; X.won = won; clearT(); stopClock();
    const s = store(), d = X.def, good = X.answers.filter(a => a.ok).length, pct = Math.round(good / Math.max(1, X.answers.length) * 100);
    const rec = s.boss[d.id] || { best: 0, tries: 0, won: "" };
    rec.tries = (rec.tries || 0) + 1; rec.best = Math.max(rec.best || 0, won ? pct : 0);
    X.rank = rankOf(won, pct, X.air / X.cfg.air);
    let bonus = 0;
    if (won) {
      const first = !rec.won; if (first) rec.won = u.today(); bonus = first ? 200 : rec.day !== u.today() ? 40 : 0; rec.day = u.today();
      if (RANKS.indexOf(X.rank) > RANKS.indexOf(rec.rank || "")) rec.rank = X.rank;
      rec.air = Math.max(rec.air || 0, Math.round(X.air));
    }
    s.boss[d.id] = rec; X.bonus = bonus; X.newRec = won && rec.rank === X.rank;
    if (bonus) { X.xp += bonus; G.addXp(bonus); }
    AA.store.save(true); G.checkBadges();
    const A = u.$("#btA");
    if (won && A && !reduced()) {
      fx.sfx.up(); setTimeout(() => fx.sfx.badge(), 600);
      setTimeout(() => { if (u.$("#btA")) AA.router.refresh(); }, 1900);
    } else { if (!won) fx.sfx.bad(); setTimeout(() => { if (u.$("#btA")) AA.router.refresh(); }, A && !reduced() ? 1900 : 0); }
  }
  function bindQ() {
    u.$$(".bt-c").forEach(b => b.onclick = () => answer(+b.dataset.ci, b));
    u.$$(".bx-st").forEach(b => b.onclick = () => procTap(b.dataset.k, b));
    const db = u.$("#btDoubt"); if (db) db.onclick = () => { if (X.picked != null) return; X.doubt = !X.doubt; db.classList.toggle("warn", X.doubt); db.setAttribute("aria-pressed", X.doubt); fx.sfx.tap(); };
    const dk = u.$("#btDk"); if (dk) dk.onclick = () => (cur().proc ? procEnd(false, -1) : answer(-1, dk));
    const lamp = u.$("#bxLamp"); if (lamp) lamp.onclick = () => {
      const tr = turn(), q = cur(); if (!X.items.lamp || X.picked != null || tr.off != null) return;
      const wr = tr.ord.filter(ci => ci !== q.a); const off = u.pick(wr);
      tr.off = off; if (tr.atk === "trouble") tr.clear = tr.ord.slice(); X.items.lamp--; SND.lamp();
      const ch = u.$("#bxCh"); if (ch) { ch.innerHTML = choicesHtml(); }
      const st = u.$("#bxState"); if (st) st.innerHTML = `<b>${apn() ? AA.L("Conseil", "Tip") : AA.L("Lampe", "Torch")} :</b> <span>${AA.L("une mauvaise réponse est barrée.", "one wrong answer is crossed out.")}</span>`;
      lamp.innerHTML = `${AA.icon("bulb")} ${apn() ? AA.L("Conseil", "Tip") : AA.L("Lampe", "Torch")} <b class="mono">×${X.items.lamp}</b>`; lamp.disabled = true; bindQ();
    };
    const octo = u.$("#bxOcto"); if (octo) octo.onclick = () => {
      if (!X.items.octo || X.picked != null) return; X.items.octo--; const g = Math.min(50, X.cfg.air - X.air); X.air += g; SND.octo();
      octo.innerHTML = `${AA.icon("users")} ${apn() ? AA.L("Récupération", "Recovery") : "Octopus"} <b class="mono">×0</b>`; octo.disabled = true; air();
      const A = u.$("#btA"), m = u.$("#bxMano"); if (A && m) { const [x, y] = center(m); spawn(A, "bx-gain", `+${D(g)} ${UN()}`, x, y - 30); }
    };
  }
  document.addEventListener("keydown", e => {
    if (!X || X.done || !u.$("#btA.bx-arena") || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || u.$(".sheet-wrap")) return;
    if (/^[1-4]$/.test(e.key) && X.picked == null && !cur().proc) { const b = u.$$(".bt-c")[+e.key - 1]; if (b && !b.disabled) { e.preventDefault(); answer(+b.dataset.ci, b); } }
    else if (e.key === "Enter" && X.picked != null && u.$("#btNext") && document.activeElement !== u.$("#btNext")) { e.preventDefault(); next(); }
  });

  /* ---------- Écrans ---------- */
  const stars = n => `<span class="bx-stars" aria-label="${AA.L("Difficulté " + n + " sur 4", "Difficulty " + n + " out of 4")}">${[1, 2, 3, 4].map(k => `<i class="${k <= n ? "on" : ""}">${AA.icon("star")}</i>`).join("")}</span>`;
  const briefing = def => {
    const f = fightOf(def.wid), cfg = cfgOf(def.wid), diff = f.diff || 3;
    const kinds = ["trouble", cfg.narc ? "narcose" : "", "courant", "souffle", (C.procs || []).some(p => p.world === def.wid) ? "proc" : "", cfg.charge ? "charge" : "", "last"].filter(Boolean);
    return `<div class="bx-brief"><div class="row between"><p class="eyebrow">${AA.L("Briefing du combat", "Fight briefing")}</p>${stars(diff)}</div>
      <ol class="bx-phases">${[1, 2, 3].map(p => { const P = (f.phases || [])[p - 1] || { n: AA.L("Phase ", "Phase ") + p, d: "" }; return `<li><span class="mono">${p}</span><b>${esc(P.n)}</b><small>${esc(P.d)}</small></li>`; }).join("")}</ol>
      <div class="bx-res-row"><span class="chip">${AA.icon(apn(def) ? "lungs" : "tank")} ${apn(def) ? AA.L("Souffle", "Breath") + " 100 %" : AA.L("Air", "Air") + " " + cfg.air + " bar"}</span><span class="chip">${AA.icon("timer")} ${AA.L("Chrono", "Timer")} ${cfg.time} s</span><span class="chip">${AA.icon("bulb")} ${apn(def) ? AA.L("Conseil", "Tip") : AA.L("Lampe", "Torch")} ×2</span><span class="chip">${AA.icon("users")} ${apn(def) ? AA.L("Récupération", "Recovery") : "Octopus"} ×1</span>${cfg.shield ? `<span class="chip">${AA.icon("shield")} ${AA.L("Carapace", "Shell")}</span>` : ""}</div>
      <p class="small">${apn(def) ? AA.L("Ton souffle baisse pendant que tu réfléchis (plus vite au fond) et à chaque attaque encaissée. Jauge à zéro : défaite, ton binôme te ramène en surface. Le boss annonce ses attaques : apprends à les lire.", "Your breath goes down while you think (faster at depth) and with every attack you take. Gauge at zero: defeat, your buddy brings you up. The boss announces its attacks: learn to read them.") : AA.L("Ton air baisse pendant que tu réfléchis (plus vite au fond) et à chaque attaque encaissée. Manomètre à zéro : défaite. Le boss annonce ses attaques : apprends à les lire.", "Your air goes down while you think (faster at depth) and with every attack you take. Gauge at zero: defeat. The boss announces its attacks: learn to read them.")}</p>
      <div class="bx-atks">${kinds.map(k => `<span class="bx-atkc" style="--ac:${ATK[k].col}">${AA.icon(ATK[k].ic)}<b>${esc((f.names || {})[k] || ATK[k].n)}</b><small>${esc(ATK[k].d)}</small></span>`).join("")}</div></div>`;
  };
  const introHtml = def => {
    introDef = def;
    const s = store(), rec = s.boss[def.id], mods = C.inWorld(def.wid);
    const locked = !G.bossOpen(def.wid), left = GM.toRead(def.wid);
    return `<div class="bt-intro k-boss bx-intro" style="--glow:${def.glow || "#FF4D6D"}">
      <div class="bt-stage"><div class="bt-bg" aria-hidden="true"><div class="bt-rays"></div><div class="bt-floor"></div></div>
        <div class="bt-rise"><div class="bt-aura"></div><div class="bt-flip">${AA.creature(def.shape, def.colors, "bt-cr")}</div><div class="bt-embers">${"<i></i>".repeat(8)}</div></div>
        <p class="bt-slam">${t("gm.introBoss")}</p></div>
      <div class="bt-card card"><p class="eyebrow">${esc(def.title)}${def.depth ? " · " + esc(def.depth) : ""}</p><h1 class="bt-h">${esc(def.name)}</h1>
        <p class="muted">${esc(def.intro)}</p>
        ${briefing(def)}
        ${rec && rec.won ? `<p class="chip gold">${AA.icon("trophy")} ${t("gm.guardWon")} · ${t("gm.best", { p: rec.best })}${rec.rank ? ` · ${AA.L("Rang", "Rank")} ${rec.rank}` : ""}</p>` : ""}
        ${locked ? `<p class="callout warn">${t("gm.lockFinal", { n: left.length })}</p><a class="btn block" href="#/lesson/${(left[0] || mods[0]).id}">${AA.icon("book")} ${t("tu.needBtn", { t: esc((left[0] || mods[0]).title) })}</a>`
          : `<button class="btn block bt-go" id="btGo">${AA.icon("swords")} ${rec && rec.won ? t("gm.refight") : t("gm.go")}</button>`}
        <a class="btn ghost block" href="#/${def.back}">${t("gm.flee")}</a></div></div>`;
  };
  const lossHtml = () => {
    const rows = [];
    if (D(X.think) > 0) rows.push(["timer", AA.L("Temps de réflexion", "Thinking time"), apn() ? AA.L("ton souffle baisse pendant que tu cherches", "your breath goes down while you think") : AA.L("ton air baisse pendant que tu cherches", "your air goes down while you think"), X.think]);
    Object.entries(X.log).forEach(([k, l]) => {
      if (k === "trap") rows.push(["cross", AA.L("Gestes pièges", "Trap actions"), "× " + l.n, l.air]);
      else if (k === "early") rows.push(["cross", AA.L("Gestes trop tôt", "Actions too early"), "× " + l.n, l.air]);
      else rows.push([ATK[k].ic, atkName(X, k), "× " + l.n + " · " + TIP[k]()[0], l.air]);
    });
    if (!rows.length) return "";
    rows.sort((a, b) => b[3] - a[3]);
    return `<div class="bx-losses"><p class="eyebrow">${apn() ? AA.L("Où est passé ton souffle", "Where your breath went") : AA.L("Où est passé ton air", "Where your air went")}</p><ul>${rows.map(r => `<li>${AA.icon(r[0])}<span><b>${esc(r[1])}</b><small>${esc(r[2])}</small></span><em class="mono">−${D(r[3])} ${UN()}</em></li>`).join("")}</ul></div>`;
  };
  const resultHtml = () => {
    const d = X.def, good = X.answers.filter(a => a.ok).length, pct = Math.round(good / Math.max(1, X.answers.length) * 100);
    const wrong = X.answers.filter(a => !a.ok), gaps = [...new Set(wrong.map(a => T.notionOf(a.q)).filter(n => n && T.isGap(n)))];
    const murk = X.st.murk;
    return `<section class="card bt-res bx-result ${X.won ? "won" : "lost"}" style="--glow:${d.glow || "#FF4D6D"}">
      <div class="bt-res-art ${X.won ? "calm" : ""}">${X.won ? `<div class="bt-crown">${AA.icon("trophy")}</div>` : ""}<div class="bt-flip">${AA.creature(d.shape, d.colors, "bt-cr")}</div>${X.rank ? `<b class="bx-rank r-${X.rank}" title="${AA.L("Rang", "Rank")}">${X.rank}</b>` : ""}</div>
      <p class="eyebrow">${esc(d.name)}</p><h1>${X.won ? t("gm.wonT") : t("gm.lostT")}</h1>
      <p class="muted">${X.won ? esc(d.win || "") : esc(X.fight.lose || t("gm.lostS"))}</p>
      <div class="row center bt-stats"><span class="chip">${t("gm.accuracy", { p: pct })}</span><span class="chip gold">+${X.xp} XP</span>${X.bonus ? `<span class="chip ok">${t("gm.xpWon", { n: X.bonus })}</span>` : ""}</div>
      <div class="bx-stat-grid">
        <span><b class="mono">${D(X.air)}</b><small>${apn() ? AA.L("% de souffle restant", "% breath left") : AA.L("bar restants", "bar left")}</small></span>
        <span><b class="mono">${X.maxCombo}</b><small>${AA.L("combo max", "max combo")}</small></span>
        <span><b class="mono">${X.st.crits}</b><small>${AA.L("coups critiques", "critical hits")}</small></span>
        ${murk ? `<span><b class="mono">${X.st.dodged}/${murk}</b><small>${AA.L("eaux troubles traversées", "murky waters crossed")}</small></span>` : ""}
        ${X.st.procs ? `<span><b class="mono">${X.st.procOk}/${X.st.procs}</b><small>${AA.L("urgences gérées", "emergencies handled")}</small></span>` : ""}
        ${X.st.slow ? `<span><b class="mono">${X.st.slow}</b><small>${AA.L("trop lent", "too slow")}</small></span>` : ""}
      </div>
      ${lossHtml()}
      ${X.won ? `<p class="small muted">${X.rank === "S" ? apn() ? AA.L("Rang S : précision et gestion du souffle dignes d'un moniteur d'apnée.", "Rank S: accuracy and breath management worthy of a freediving instructor.") : AA.L("Rang S : précision et gestion de l'air dignes d'un moniteur.", "Rank S: accuracy and air management worthy of an instructor.") : apn() ? AA.L("Rang S : 90 % de bonnes réponses et au moins 45 % de souffle à l'arrivée.", "Rank S: 90% correct answers and at least 45% breath at the end.") : AA.L("Rang S : 90 % de bonnes réponses et au moins 45 % d'air à l'arrivée.", "Rank S: 90% correct answers and at least 45% air at the end.")}</p>` : `<p class="small muted">${apn() ? AA.L("Conseil : lis l'attaque annoncée, ne réponds pas à l'aveugle dans l'eau trouble, garde le conseil pour les questions qui te bloquent et la récupération pour la phase 3.", "Tip: read the announced attack, don't answer blind in murky water, keep the tip for the questions that stump you and the recovery for phase 3.") : AA.L("Conseil : lis l'attaque annoncée, ne réponds pas à l'aveugle dans l'eau trouble, garde la lampe pour les questions qui te bloquent et l'octopus pour la phase 3.", "Tip: read the announced attack, don't answer blind in murky water, keep the torch for the questions that stump you and the octopus for phase 3.")}</p>`}
      <div class="stack"><button class="btn block" id="btAgain">${AA.icon("refresh")} ${t("gm.again")}</button>
      ${gaps[0] ? `<button class="btn ghost block" data-tufix="${gaps[0]}">${AA.icon("buoy")} ${t("gm.fixGap")}</button>` : ""}
      <a class="btn ghost block" href="#/${d.back}">${AA.icon("map")} ${t("gm.backMap")}</a><a class="btn ghost block" href="#/jeux/${d.wid}">${AA.icon("swords")} ${t("gm.backHub")}</a></div></section>
      ${wrong.length ? `<div class="section-title"><h3>${t("gm.review")}</h3></div><div class="review gm-rv">${wrong.map(a => a.q.proc
        ? `<div class="rv"><b>${esc(a.q.title)}</b>${AA.fix && a.live ? AA.fix.live(a.q.steps, a.live, { title: false, compact: true }) : `<span class="small">${AA.icon("check")} ${esc(a.q.steps.map(g => (Array.isArray(g) ? g.join(" + ") : g)).join(" → "))}</span>`}<span class="xs muted">${esc(a.q.e)}</span>${C.byId[a.q.m] ? `<a class="small" href="#/lesson/${a.q.m}">${esc(C.byId[a.q.m].title)}</a>` : ""}</div>`
        : `<div class="rv"><b>${esc(a.q.q)}</b><span class="small">${AA.fix ? AA.fix.qcm(a.picked >= 0 ? esc(a.q.c[a.picked]) : null, esc(a.q.c[a.q.a]), a.picked === -1) : AA.icon("check") + " " + esc(a.q.c[a.q.a])}</span>${a.q.e ? `<span class="xs muted">${esc(a.q.e)}</span>` : ""}${C.byId[a.q.m] ? `<a class="small" href="#/lesson/${a.q.m}">${esc(C.byId[a.q.m].title)}</a>` : ""}</div>`).join("")}</div>` : ""}`;
  };
  function render(el, def) {
    if (!def) { el.innerHTML = ui.empty("swords", t("search.none"), ""); return; }
    if (X && X.def.id === def.id) {
      X.paused = false;
      if (X.done) { el.innerHTML = `<div class="bt-wrap">${resultHtml()}</div>`; u.$("#btAgain", el).onclick = () => { fx.sfx.tap(); GM.begin(def); }; return; }
      if (X.hp <= 0 || X.air <= 0) { end(X.hp <= 0); return render(el, def); }
      if (X.picked != null) { X.i++; X.picked = null; X.doubt = false; makeTurn(X); X.left = turn().time; X.grace = 900; }
      el.innerHTML = `<div class="bt-wrap fight bx-wrap">${arena(def)}<div class="bt-qbox" id="btQbox">${qPanel()}</div></div>`;
      if (innerWidth < 1100 && !X.shown) { X.shown = 1; const top = () => window.scrollTo(0, 0); top(); requestAnimationFrame(top); setTimeout(top, 160); }
      hud(); markDepth(); bindQ(); ticking();
      if (X.fresh) { X.fresh = false; const A = u.$("#btA", el); if (A && !reduced()) { A.classList.add("enter"); setTimeout(() => A.classList.remove("enter"), 1400); } fx.sfx.alarm(); fx.buzz && fx.buzz([80, 60, 80]); setTimeout(() => { if (X && !X.done && X.i === 0) telegraph(); }, reduced() ? 300 : 2300); }
      else { X.grace = Math.max(X.grace, 700); telegraph(); }
      return;
    }
    el.innerHTML = `<div class="bt-wrap">${introHtml(def)}</div>`;
    if (!reduced()) fx.buzz && fx.buzz([40, 30, 40]);
    const go = u.$("#btGo", el); if (go) { go.onclick = () => { fx.sfx.up(); GM.begin(def); }; if (matchMedia("(pointer:fine)").matches) go.focus({ preventScroll: true }); }
  }

  /* ---------- Branchement ---------- */
  V.boss.render = function (el, args) { render(el, GM.final((args && args[0]) || G.goalWorld())); };
  const O = { begin: GM.begin, battle: GM.battle, qs: GM.qs, pause: GM.pause, drop: GM.drop };
  GM.begin = def => (def && def.kind === "boss" ? begin(def) : O.begin(def));
  GM.battle = () => (X && !X.done && (/^#\/boss\//.test(location.hash) || !O.battle()) ? { def: X.def, i: X.i, n: X.qs.length, hp: X.hp, lives: Math.max(0, Math.ceil(X.air / 40)), air: Math.round(X.air), paused: !!X.paused, started: X.answers.length > 0 || !X.fresh } : O.battle());
  GM.qs = () => (X && /^#\/boss\//.test(location.hash) ? X.qs.slice() : O.qs());
  GM.pause = () => { if (X && !X.done) X.paused = true; else O.pause(); };
  GM.drop = () => { if (X) { clearT(); stopClock(); X = null; } else O.drop(); };
  GM.bossFight = () => X;
  addEventListener("hashchange", () => { if (X && !/^#\/boss\//.test(location.hash)) { clearT(); if (!X.done && !X.paused) { stopClock(); X = null; } } });
  AA.bossFx = { ATK, DIFF, PAT, SND };
})();
