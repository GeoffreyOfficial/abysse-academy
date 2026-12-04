/* =====================================================================
   Abysse Academy · mode Simple / Complet
   Trop de choses à l'écran pour un débutant : en mode Simple, les écrans
   Entraîner, Jeux, Profil et Réglages ne montrent que l'essentiel. Rien
   n'est supprimé : tout revient en mode Complet (Profil ou Réglages) et
   reste atteignable par la recherche.
   - profile.uiMode : "simple" | "full". Absent = Complet (les utilisateurs
     existants ne voient aucun changement) ; l'accueil de départ choisit Simple.
   - Le masquage se fait sur le DOM déjà dessiné (classe ms-hide), donc les
     écrans eux-mêmes ne changent pas. Idempotent : un MutationObserver le
     réapplique quand un écran se redessine tout seul.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, ui = AA.ui;
  const simple = () => !!(AA.S && AA.S.profile && AA.S.profile.uiMode === "simple");
  AA.uiSimple = simple;

  /* Ce que le mode Simple cache, par écran (sélecteurs dans #view). */
  const HIDE = [
    /* Entraîner : reste tuteur, Réviser, Examen blanc, Calculs et outils (sans tables, briefing ni plongées successives) ; Quiz express caché */
    ...["express", "tables", "brief", "succ", "diagnostic", "mistakes"].map(k => `.tile[data-t="${k}"]`),
    /* Jeux : reste Mini-jeux (4 phares) et Combats */
    '[data-gxj="gxDay"]', '[data-gxj="gxMore"]', '.gm-tile[href="#/chasse"]', '.gm-tile[href="#/sauvetage"]', '.gm-tile[href="#/incident"]', '.gm-tile[href="#/sim"]', '.gm-tile[href="#/pc"]', '.gm-tile[href="#/scen"]', '.gm-tile[href="#/club"]',
    /* Profil : reste parcours, niveaux expliqués, sauvegarde, visite guidée */
    ...["notes", "reports", "fiches", "sources", "moniteur"].map(k => `.tile[data-t="${k}"]`),
    /* Réglages : reste apparence, langue, profil, taille du texte, son, sauvegarde, à propos */
    "#cvd", "#mot", "#scn", "#gst", "#autord", "#hap", "#unl",
    /* Accueil : la carte « Jeux du jour » (quêtes, défis, événement) */
    ".gx-home"
  ];
  /* Un réglage est une ligne entière, pas seulement sa case. */
  const WHOLE = ["#cvd", "#mot", "#scn", "#gst", "#autord", "#hap", "#unl"];

  const groupFrom = (head, stop) => { const out = [head]; for (let n = head.nextElementSibling; n && !stop(n); n = n.nextElementSibling) out.push(n); return out; };
  const targets = v => {
    const out = new Set();
    HIDE.forEach(s => v.querySelectorAll(s).forEach(e => out.add(WHOLE.includes(s) ? (e.closest("label.setting") || e) : e)));
    /* Jeux : les blocs « Chaque jour » et « Aventures » en entier (titre, phrase, contenu). */
    ["gxDay", "gxMore"].forEach(id => { const h = v.querySelector("#" + id); if (h) groupFrom(h, n => n.classList.contains("section-title") && n.id !== id).forEach(e => out.add(e)); });
    /* Profil : statistiques d'examens, flashcards et mémoire (elles restent dans Progrès). */
    const pc = v.querySelector('.section-title a[href="#/parcours"]'), head = pc && pc.closest(".section-title"), aq = v.querySelector(".aq3");
    if (head && aq) { for (let n = head.previousElementSibling; n && n !== aq; n = n.previousElementSibling) out.add(n); }
    /* Réglages : le détail avancé. */
    v.querySelectorAll(".cvd-demo, .danger-zone, #valider, #vtest").forEach(e => out.add(e.id === "vtest" ? (e.closest(".row") || e) : e));
    const vr = v.querySelector("[data-vr]"); if (vr) out.add(vr.closest(".field") || vr);
    return out;
  };

  /* Doublons de navigation : un seul chemin vers chaque endroit (masqués dans les deux modes, jamais supprimés du DOM). */
  const DUPS = [
    '.section-title a[href="#/parcours"]', 'a.btn.block[href="#/parcours"]',  /* Profil : « Mon parcours » a déjà sa tuile */
    '.tile[data-t="club"]',                                                  /* Profil : le duel est dans Jeux */
    '.tu-mod > a.btn.ghost.sm[href^="#/lesson/"]',                           /* Progrès : le titre du cours est déjà le lien */
    '.gx-jump [data-gxj="gxMore"]',                                          /* Jeux : « Aventures » et l'aquarium ont déjà leur place */
    '#valider',                                                              /* Réglages : sources et signalements sont dans Profil › Support */
    'a.linkcard[href="#/backup"]'                                            /* Réglages : Profil et l'accueil proposent la sauvegarde */
  ];
  const dups = v => {
    const out = new Set(); DUPS.forEach(s => v.querySelectorAll(s).forEach(e => out.add(e)));
    const h = v.querySelector("#gxMore"); if (h) groupFrom(h, n => n.classList.contains("section-title") && n.id !== "gxMore").forEach(e => out.add(e));
    return out;
  };
  const modeCard = () => {
    const s = simple();
    return `<section class="card ms-card" id="uiModeCard"><h3>${t("ms.title")}</h3>
      <div class="seg" role="group" aria-label="${t("ms.title")}"><button data-uimode="simple" aria-pressed="${s}">${t("ms.simple")}</button><button data-uimode="full" aria-pressed="${!s}">${t("ms.full")}</button></div>
      <p class="small muted" style="margin:var(--sp-3) 0 0">${t(s ? "ms.simpleS" : "ms.fullS")}</p></section>`;
  };
  /* ---------- Repli (Complet) : Profil et Réglages ---------- */
  /* Profil : statistiques détaillées et pages d'aide dans des blocs repliés. */
  const foldProfile = v => {
    if (v.querySelector(".ms-stats")) return;
    const pc = v.querySelector('.section-title a[href="#/parcours"]'), head = pc && pc.closest(".section-title"), aq = v.querySelector(".aq3");
    if (head && aq) {
      const mid = []; for (let n = head.previousElementSibling; n && n !== aq; n = n.previousElementSibling) mid.unshift(n);
      if (mid.length) { const d = document.createElement("details"); d.className = "card ms-stats ms-adv"; d.innerHTML = `<summary><b>${t("ms.stats")}</b></summary>`; head.before(d); mid.forEach(n => d.appendChild(n)); }
    }
    const tiles = v.querySelector(".tiles"), sup = ["reports", "sources", "moniteur"].map(k => tiles && tiles.querySelector(`.tile[data-t="${k}"]`)).filter(Boolean);
    if (tiles && sup.length) { const d = document.createElement("details"); d.className = "card ms-support ms-adv"; d.innerHTML = `<summary><b>${t("ms.support")}</b></summary><div class="tiles"></div>`; tiles.after(d); sup.forEach(x => d.lastChild.appendChild(x)); }
  };
  /* Réglages : « Avancé » replié (confort visuel détaillé, vibrations, sources, zone sensible). */
  const foldSettings = v => {
    if (v.querySelector(".ms-adv")) return;
    const mk = () => { const d = document.createElement("details"); d.className = "ms-adv"; d.innerHTML = `<summary><b>${t("ms.adv")}</b></summary>`; return d; };
    const a11y = v.querySelector("#a11y"), tsf = a11y && a11y.querySelector("[data-ts]") && a11y.querySelector("[data-ts]").closest(".field");
    if (tsf) { const rest = []; for (let n = tsf.nextElementSibling; n; n = n.nextElementSibling) rest.push(n); if (rest.length) { const d = mk(); a11y.appendChild(d); rest.forEach(n => d.appendChild(n)); } }
    const hap = v.querySelector("#hap"), unl = v.querySelector("#unl");
    if (hap && unl) { const d = mk(), card = hap.closest("section"); card.appendChild(d); [hap, unl].forEach(x => d.appendChild(x.closest("label.setting"))); }
    const tail = [v.querySelector("#valider"), v.querySelector(".danger-zone")].filter(Boolean);
    if (tail.length) { const d = mk(); d.className = "ms-adv card"; d.querySelector("b").textContent = t("ms.advMore"); tail[0].before(d); tail.forEach(x => d.appendChild(x)); }
    const a = AA.router.parse().args[0], e = a && v.querySelector("#" + a), d = e && e.closest("details"); if (d) d.open = true;
  };
  const MORE_ON = ["train", "jeux", "profile", "settings"];

  let busy = false;
  const filter = () => {
    if (busy) return; const v = document.getElementById("view"); if (!v) return; busy = true;
    try {
      const on = simple(), name = AA.router.name, want = on ? targets(v) : new Set(); dups(v).forEach(e => want.add(e));
      v.querySelectorAll(".ms-hide").forEach(e => { if (!want.has(e)) e.classList.remove("ms-hide"); });
      want.forEach(e => { if (!e.classList.contains("ms-hide")) e.classList.add("ms-hide"); });
      document.body.classList.toggle("ui-simple", on);
      if (!on && name === "profile") foldProfile(v);
      if (!on && name === "settings") foldSettings(v);
      /* Carte de bascule : en haut de Profil et de Réglages. */
      if ((name === "profile" || name === "settings") && !v.querySelector("#uiModeCard")) {
        const anchor = name === "profile" ? v.querySelector("section.profile") : v.querySelector(".pagehead");
        if (anchor) { anchor.insertAdjacentHTML("afterend", modeCard()); wire(v); }
      }
      if (name === "sauvetage" && AA.msProcsLink) AA.msProcsLink(v);
      /* Bandeau « Il y a plus » en bas des écrans réduits. */
      const more = v.querySelector(".ms-more");
      if (on && MORE_ON.includes(name) && !more) {
        v.insertAdjacentHTML("beforeend", `<button class="card linkcard ms-more" type="button" data-uimode="full"><span class="grow"><b>${t("ms.moreT")}</b><span class="small muted">${t("ms.moreS")}</span></span>${AA.icon("next")}</button>`); wire(v);
      } else if ((!on || !MORE_ON.includes(name)) && more) more.remove();
    } finally { busy = false; }
  };
  const wire = v => v.querySelectorAll("[data-uimode]:not([data-ms])").forEach(b => { b.dataset.ms = 1; b.addEventListener("click", () => { AA.fx.sfx.tap(); AA.setUiMode(b.dataset.uimode); }); });
  AA.setUiMode = m => {
    AA.S.profile.uiMode = m === "simple" ? "simple" : "full"; AA.store.save();
    const y = window.scrollY; AA.router.refresh();
    AA.fx.toast(t(m === "simple" ? "ms.toastSimple" : "ms.toastFull"), t("ms.toastS"), "compass");
  };

  /* Après chaque écran dessiné (ui.hud est appelé à la fin), puis à chaque redessin partiel. */
  let mo = null, queued = false;
  const sched = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; filter(); }); };
  const hud0 = ui.hud;
  ui.hud = function () {
    const r = hud0.apply(this, arguments);
    const v = document.getElementById("view");
    if (v) { if (mo) mo.disconnect(); mo = new MutationObserver(sched); mo.observe(v, { childList: true, subtree: true }); }
    filter(); return r;
  };
})();
