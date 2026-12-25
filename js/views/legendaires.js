/* =====================================================================
   Abysse Academy · créatures légendaires (événement TRÈS rare)
   Sur un écran calme (accueil, parcours, profil, lecture de cours…, jamais
   pendant un quiz, un combat, une aventure, un simulateur), un kraken, un
   grand requin blanc, une baleine à bosse ou un calmar géant traverse le fond,
   translucide, sans jamais bloquer la lecture (le conteneur laisse passer les
   touchers : seule la créature les reçoit), puis repart.
   La toucher : trophée (S.badges), espèce dans l'aquarium (S.aqua, via
   G.checkBadges), compteur S.legend {id: {d, n}} ; rythme dans S.legendLog
   {t, d, n, last}. Dessins : js/ui/legendaires-dessins.js. Contenu :
   content/fr|en/legendaires.js. Styles : css/legendaires.css.
   Réglages de rareté : AA.LEGEND_CFG (une seule constante, ci-dessous).
   TEST / DEBUG : ajouter ?legende=kraken (ou requin, baleine, calmar, 1 = au
   hasard) à l'adresse, ou AA.legend.force("kraken") dans la console.
   Mouvement réduit : la créature reste immobile et discrète quelques secondes.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, C = AA.content, fx = AA.fx;

  /* Rareté. chance : probabilité à chaque contrôle (toutes les `tick` ms passées sur un écran calme).
     1/180 par 20 s = en moyenne ~1 h cumulée sur écrans calmes, soit une apparition tous les 3 jours
     environ à raison de 15 à 25 min calmes par jour. Garde-fous : délai minimum, plafond par jour,
     jamais la même créature deux fois d'affilée, pas avant `minDays` jours d'usage. */
  const CFG = (AA.LEGEND_CFG = { tick: 20000, chance: 1 / 180, minGapH: 30, perDay: 1, minDays: 3 });
  const CALM = /^(home|map|parcours|cursus|profile|progres|lesson|aquarium|niveaux|faune|glossary|notes|fiches|about|settings)$/;
  const ALIAS = { requin: "requin-blanc", baleine: "baleine-bosse", calmar: "calmar-geant" };
  const LENGTH = { kraken: 34, "requin-blanc": 24, "baleine-bosse": 38, "calmar-geant": 30 };
  let cur = null, timer = 0;

  const S = () => AA.S, log = () => (S().legendLog = S().legendLog || {});
  const calm = () => {
    const R = AA.router; if (!AA.S) return false;
    if (!R || !CALM.test(R.name || "")) return false;
    if (R.session && R.session()) return false;
    return !(document.querySelector(".sheet-wrap") || (fx.busy && fx.busy()));
  };
  const defs = () => (C.creatures || []).filter(c => c.legend);
  const pick = () => {
    const last = log().last, list = defs().filter(c => c.id !== last), tot = list.reduce((a, c) => a + (c.w || 1), 0);
    let r = Math.random() * tot; for (const c of list) { r -= c.w || 1; if (r <= 0) return c; } return list[0];
  };

  /* Contrôle périodique : faut-il faire apparaître une créature ? */
  function roll() {
    if (cur || document.hidden || !AA.S || !S().profile.onboarded || !calm()) return;
    const L = log(), now = Date.now(), today = u.today();
    if ((S().days || []).length < CFG.minDays) return;
    if (L.t && now - L.t < CFG.minGapH * 3600e3) return;
    if (L.d === today && (L.n || 0) >= CFG.perDay) return;
    if (Math.random() >= CFG.chance) return;
    const c = pick(); if (!c) return;
    L.t = now; L.n = L.d === today ? (L.n || 0) + 1 : 1; L.d = today; L.last = c.id; AA.store.save();
    spawn(c);
  }

  function spawn(def, forced) {
    if (cur) return;
    const reduced = AA.a11y && AA.a11y.reduced(), vw = innerWidth, vh = innerHeight;
    const dark = (AA.THEMES.find(x => x.id === S().profile.theme) || {}).dark !== false, op = dark ? .5 : .38;
    const root = document.createElement("div"); root.id = "lgfx"; root.dataset.id = def.id;
    const w = Math.round(Math.max(340, Math.min(vw * 1.1, 760))), h = Math.round(w * 2 / 3), dir = Math.random() < .5 ? 1 : -1;
    const svg = `<svg class="lg-svg" viewBox="0 0 600 400" width="${w}" height="${h}" aria-hidden="true" focusable="false">${AA.legendArt(def.shape)}</svg>`;
    root.innerHTML = `<p class="lg-sr" role="status">${u.esc(t("lg.sr", { name: def.name }))}</p><button type="button" class="lg-sr lg-btn" aria-label="${u.esc(t("lg.btn", { name: def.name }))}"></button><div class="lg-mover"><div class="lg-flip" style="--d:${dir}">${svg}</div></div>`;
    document.body.appendChild(root);
    const mover = u.$(".lg-mover", root), anims = [];
    mover.style.opacity = "0";
    const kill = () => { anims.forEach(a => { try { a.cancel(); } catch (e) { /* déjà fini */ } }); root.remove(); if (cur && cur.root === root) cur = null; };
    cur = { root, def, kill, caught: false };
    if (reduced) {
      /* Mouvement réduit : immobile dans un coin, apparition et disparition instantanées. */
      const side = Math.random() < .5;
      mover.style.cssText += `opacity:${op};transform:translate3d(${side ? 0 : vw - w}px,${vh - h - 96}px,0)`;
      cur.to = setTimeout(kill, 14000);
    } else {
      const dur = (LENGTH[def.id] || 30) * 1000, x0 = dir > 0 ? -w * 1.05 : vw + w * .05, x1 = dir > 0 ? vw + w * .05 : -w * 1.05;
      const rise = def.id === "kraken" || def.id === "calmar-geant", yA = rise ? vh * .62 : vh * (.22 + Math.random() * .3), yB = rise ? vh * (.12 + Math.random() * .2) : yA + (Math.random() - .5) * vh * .12;
      anims.push(mover.animate([
        { transform: `translate3d(${x0}px,${yA}px,0)`, opacity: 0 },
        { transform: `translate3d(${x0 + (x1 - x0) * .08}px,${yA + (yB - yA) * .08}px,0)`, opacity: op, offset: .08 },
        { transform: `translate3d(${x0 + (x1 - x0) * .92}px,${yA + (yB - yA) * .92}px,0)`, opacity: op, offset: .92 },
        { transform: `translate3d(${x1}px,${yB}px,0)`, opacity: 0 }
      ], { duration: dur, easing: "linear", fill: "forwards" }));
      /* Ondulation du corps : léger roulis et tangage. */
      anims.push(u.$(".lg-flip", root).animate([
        { transform: `scaleX(${dir}) rotate(-1.4deg) translateY(-8px)` }, { transform: `scaleX(${dir}) rotate(1.6deg) translateY(10px)` }
      ], { duration: 5200, direction: "alternate", iterations: Infinity, easing: "ease-in-out" }));
      anims[0].onfinish = kill;
      cur.main = anims[0];
    }
    if (reduced) u.$(".lg-flip", root).style.transform = `scaleX(${dir})`;
    const hit = e => { e.preventDefault(); e.stopPropagation(); catchIt(e.clientX || vw / 2, e.clientY || vh / 2); };
    u.$(".lg-svg", root).addEventListener("click", hit);
    u.$(".lg-btn", root).addEventListener("click", () => catchIt(vw / 2, vh / 2));
    cur.forced = !!forced;
  }

  function catchIt(x, y) {
    if (!cur || cur.caught) return;
    const def = cur.def, first = !(S().legend || {})[def.id];
    cur.caught = true;
    const L = (S().legend = S().legend || {}), e = (L[def.id] = L[def.id] || { d: u.today(), n: 0 }); e.n++;
    AA.store.save();
    fx.sfx.badge(); fx.buzz([20, 40, 20]); if (fx.burst) fx.burst(x, y, 30, "rgba(255,200,87,.9)");
    /* La créature repart plus vite, puis disparaît. */
    const root = cur.root, k = cur.kill; if (cur.main) cur.main.playbackRate = 3.2; root.classList.add("lg-leave"); clearTimeout(cur.to); setTimeout(k, 1400);
    AA.game.checkBadges();
    if (first) sheet(def); else fx.toast(t("lg.again", { name: def.name }), t("lg.againS"), "fish", () => AA.router.go("aquarium"));
  }

  /* Fiche de la créature, avec ce qu'on gagne. */
  function sheet(def) {
    const close = AA.ui.sheet(`<div class="aq-sheet lg-sheet">${AA.creature(def.shape)}<p class="eyebrow">${t("lg.sheetS")}</p><h3>${u.esc(def.name)}</h3><p>${u.esc(def.fact)}</p>
      <div class="row" style="justify-content:center"><a class="btn accent" href="#/aquarium/${def.id}">${t("lg.see")}</a><button class="btn" data-no>${t("lg.ok")}</button></div></div>`, def.name);
    return close;
  }

  /* Un écran qui cesse d'être calme (quiz lancé…) ou un onglet masqué : la créature s'efface. */
  const leave = () => { if (cur && !cur.caught && (!calm() && !document.querySelector(".sheet-wrap"))) cur.kill(); };
  addEventListener("hashchange", leave);
  document.addEventListener("visibilitychange", () => { if (document.hidden && cur) cur.kill(); });

  /* Test / debug. */
  const byParam = v => { const id = ALIAS[v] || v; return defs().find(c => c.id === id) || (v ? defs()[Math.floor(Math.random() * defs().length)] : null); };
  AA.legend = {
    cfg: CFG, roll, active: () => !!cur, state: () => ({ log: log(), caught: S().legend || {}, active: cur && cur.def.id }),
    force: v => { if (cur) cur.kill(); const d = byParam(String(v || "1")); if (d) spawn(d, true); return !!d; },
    clear: () => cur && cur.kill()
  };
  AA.legendBoot = () => {
    if (timer) return; timer = setInterval(roll, CFG.tick);
    const p = new URLSearchParams(location.search).get("legende");
    if (p) { let n = 0; const go = setInterval(() => { if ((AA.S && calm() && S().profile.onboarded) || ++n > 30) { clearInterval(go); if (n <= 30) AA.legend.force(p); } }, 1500); }
  };
  AA.legendBoot();
})();
