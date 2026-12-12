/* =====================================================================
   Abysse Academy · « Les niveaux expliqués » pour les grands débutants
   Ce que veulent dire N1, N2, N3, N4, E1, E2, RIFAP, Nitrox, sans jargon :
   une échelle qui descend (profondeur, avec ou sans guide), les chemins
   à côté (secourir, autre gaz, enseigner), par où commencer, les mots.
   - AA.levelGuide.html(mode) : le bloc ("onb" premier lancement, "page", "sheet")
   - AA.levelGuide.sheet()    : le même bloc dans une feuille (bouton « C'est quoi ? »)
   - écran #/niveaux          : la page complète (Profil, cursus, aide)
   Textes : clés « lg.* » de locales/fr.js et locales/en.js.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, C = AA.content, ui = AA.ui;

  /* Le chemin du plongeur : de haut (surface) en bas (profond). */
  const RUNGS = [
    { id: "bapteme", code: "B", world: "decouverte", ic: "wave", depth: "6 m", who: "inst" },
    { id: "n1", code: "N1", world: "n1", ic: "hand", depth: "20 m", who: "guide" },
    { id: "n2", code: "N2", world: "n2", ic: "dive", depth: "20 · 40 m", who: "mix" },
    { id: "n3", code: "N3", world: "n3", ic: "compass", depth: "60 m", who: "free" },
    { id: "n4", code: "N4", world: "n4", ic: "users", depth: "40 m", who: "lead" }
  ];
  /* À côté du chemin : ce ne sont pas des marches de plus. */
  const SIDE = [
    { id: "rifap", code: "RIFAP", world: "rifap", ic: "buoy" },
    { id: "nitrox", code: "Nx", world: "nitrox", ic: "mol" },
    { id: "teach", code: "E1 · E2", world: "e1", ic: "teach" }
  ];
  /* Par où commencer : situation → niveau déclaré + monde où démarrer. */
  const START = [
    { id: "never", lv: "none", world: "decouverte" },
    { id: "bapt", lv: "bapteme", world: "n1" },
    { id: "n1", lv: "n1", world: "n2" },
    { id: "more", lv: "", world: "" }
  ];
  const WORDS = ["n", "e", "guide", "free", "pal", "fed"];
  const col = w => (C.worldById[w] || {}).color || "--primary";

  const rung = (r, i, link) => `<li class="lg-rung" style="--wc:var(${col(r.world)})">
      <span class="lg-orb" aria-hidden="true">${r.code}</span>
      <span class="lg-txt"><b>${t("lg.r." + r.id + ".t")}</b><span class="small">${t("lg.r." + r.id + ".s")}</span>
        <span class="lg-tags"><span class="lg-tag depth"><span aria-hidden="true">↓</span> ${r.depth}</span><span class="lg-tag">${t("lg.who." + r.who)}</span></span>
        ${link && C.cursusById[r.id === "bapteme" ? "decouverte" : r.id] ? `<a class="xs lg-more" href="#/cursus/${r.id === "bapteme" ? "decouverte" : r.id}">${t("lg.more")} ${AA.icon("next")}</a>` : ""}</span>
      ${i < RUNGS.length - 1 ? `<i class="lg-link" aria-hidden="true"></i>` : ""}</li>`;
  const side = (s, link) => `<li class="lg-side" style="--wc:var(${col(s.world)})"><span class="lg-orb sm" aria-hidden="true">${AA.icon(s.ic)}</span>
      <span class="lg-txt"><b>${s.code} · ${t("lg.s." + s.id + ".t")}</b><span class="small">${t("lg.s." + s.id + ".s")}</span>
      ${link ? `<a class="xs lg-more" href="#/cursus/${s.id === "teach" ? "e1" : s.id}">${t("lg.more")} ${AA.icon("next")}</a>` : ""}</span></li>`;
  const start = (s, mode) => {
    const inner = `<span class="grow"><b>${t("lg.st." + s.id + ".t")}</b><span class="small">${t("lg.st." + s.id + ".s")}</span></span>${AA.icon("next")}`;
    if (mode === "onb") return `<button class="lg-start" data-lgstart="${s.lv}">${inner}</button>`;
    if (s.world && C.worldById[s.world]) return `<a class="lg-start" href="#/map/${s.world}">${inner}</a>`;
    return `<a class="lg-start" href="#/parcours">${inner}</a>`;
  };

  const LG = (AA.levelGuide = {});
  LG.html = mode => {
    const link = mode === "page";
    return `<div class="lg lg-${mode}">
      <p class="lg-intro">${t("lg.intro")}</p>
      <div class="lg-letters"><span><b class="lg-L">N</b><span>${t("lg.letterN")}</span></span><span><b class="lg-L">E</b><span>${t("lg.letterE")}</span></span></div>
      <section class="lg-block"><h3>${t("lg.pathT")}</h3><p class="xs muted">${t("lg.pathS")}</p>
        <ol class="lg-ladder">${RUNGS.map((r, i) => rung(r, i, link)).join("")}</ol></section>
      <section class="lg-block"><h3>${t("lg.sideT")}</h3><p class="xs muted">${t("lg.sideS")}</p>
        <ul class="lg-sides">${SIDE.map(s => side(s, link)).join("")}</ul></section>
      <section class="lg-block"><h3>${t("lg.startT")}</h3>${mode === "onb" || (mode === "sheet" && AA.router.name === "welcome") ? `<p class="xs muted">${t("lg.startOnb")}</p>` : ""}
        <div class="lg-starts">${START.map(s => start(s, mode === "sheet" && AA.router.name === "welcome" ? "onb" : mode)).join("")}</div></section>
      <details class="lg-words"><summary>${t("lg.wordsT")}</summary>
        <dl>${WORDS.map(w => `<div><dt>${t("lg.w." + w + ".t")}</dt><dd>${t("lg.w." + w + ".s")}</dd></div>`).join("")}</dl></details>
      <p class="xs muted lg-foot">${t("lg.foot")}</p>
    </div>`;
  };
  LG.sheet = after => {
    const close = ui.sheet(`<div class="stack"><p class="eyebrow">${t("lg.eyebrow")}</p><h3>${t("lg.title")}</h3>${LG.html("sheet")}
      <button class="btn block" data-lgok>${t("help.ok")}</button></div>`, t("lg.title"));
    const b = u.$("[data-lgok]"); if (b) b.onclick = () => { close(); if (after) setTimeout(after, 250); };
    /* Premier lancement : « Par où commencer » choisit le niveau, ferme la fenêtre et revient à l'écran du niveau. */
    u.$$("[data-lgstart]").forEach(x => x.onclick = () => { const o = AA.ctx && AA.ctx.onb; if (o && x.dataset.lgstart) o.lv = x.dataset.lgstart; close(); setTimeout(() => AA.router.refresh(), 250); });
    return close;
  };
  /* Bouton « C'est quoi N1, N2, E1 ? » (premier lancement, choix du niveau).
     back = "lv" : rouvre le choix du niveau (Mon parcours) après « J'ai compris ». */
  LG.button = back => `<button class="linkbtn lg-what" type="button" data-lgwhat="${back || ""}">${AA.icon("info")} ${t("lg.what")}</button>`;
  document.addEventListener("click", e => { const b = e.target.closest("[data-lgwhat]"); if (!b) return; e.preventDefault(); AA.fx && AA.fx.sfx && AA.fx.sfx.tap(); LG.sheet(b.dataset.lgwhat === "lv" && AA.pathView ? () => AA.pathView.levelSheet() : null); });

  AA.view("niveaux", {
    tab: "profile", depth: 2,
    render(el) {
      el.innerHTML = `${ui.head(t("lg.title"), "profile")}<div class="lg-page">${LG.html("page")}
        <a class="btn ghost block" href="#/cursus">${AA.icon("layers")} ${t("lg.toCursus")}</a></div>`;
    }
  });
})();
