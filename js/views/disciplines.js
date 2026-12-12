/* =====================================================================
   Abysse Academy · disciplines : icône de l'en-tête + menu, XP court,
   carte « Mes disciplines » (Profil), carte « Nouveau : l'apnée » (Accueil).
   Voir js/core/univers.js.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, ui = AA.ui, U = AA.univers;
  const S = () => AA.S;

  /* XP court pour l'en-tête : 980, 1,2k, 33,5k, 123k, 1,2M. */
  AA.xpShort = n => {
    n = Math.max(0, Math.round(n || 0));
    const f = (v, suf) => { let s = (Math.round(v * 10) / 10).toFixed(1).replace(/\.0$/, ""); if (AA.i18n.lang === "fr") s = s.replace(".", ","); return s + suf; };
    if (n < 1000) return String(n);
    if (n < 100000) return f(n / 1000, "k");
    if (n < 1000000) return Math.round(n / 1000) + "k";
    return f(n / 1000000, "M");
  };

  /* ---------- Résumé d'une discipline ---------- */
  const summary = id => {
    const cur = U.current() === id, p = S().profile, goalId = cur ? p.goal : ((p.lvs || {})[id] || {}).goal;
    const w = (AA.content.full.worlds || []).find(x => x.id === goalId);
    return U.levelLabel(id) + (w ? " · " + t("un.goal", { g: w.short }) : "");
  };

  /* ---------- Menu contextuel de l'en-tête ---------- */
  let openMenu = null;
  const closeMenu = () => {
    if (!openMenu) return; openMenu.el.remove(); const b = u.$("#uniBtn"); if (b) b.setAttribute("aria-expanded", "false");
    document.removeEventListener("click", openMenu.out, true); document.removeEventListener("keydown", openMenu.key); removeEventListener("hashchange", closeMenu); openMenu = null;
  };
  const showMenu = () => {
    if (openMenu) return closeMenu();
    const b = u.$("#uniBtn"); if (!b) return;
    const d = document.createElement("div"); d.className = "uni-menu"; d.setAttribute("role", "menu"); d.setAttribute("aria-label", t("un.menuT"));
    d.innerHTML = U.actifs().map(id => `<button class="uni-item" role="menuitemradio" data-u="${id}" aria-checked="${id === U.current()}" aria-current="${id === U.current()}"><span class="ic">${AA.icon(U.ICON[id])}</span><span class="grow"><b>${t("un." + id)}</b><span class="sub">${u.esc(summary(id))}</span></span>${id === U.current() ? `<span class="tick">${AA.icon("check")}</span>` : ""}</button>`).join("")
      + `<a class="uni-more" role="menuitem" href="#/profile/disciplines">${AA.icon("gear")} ${t("un.manage")}</a>`;
    document.body.appendChild(d); b.setAttribute("aria-expanded", "true");
    const out = e => { if (!d.contains(e.target) && !b.contains(e.target)) closeMenu(); }, key = e => { if (e.key === "Escape") { closeMenu(); b.focus(); } };
    document.addEventListener("click", out, true); document.addEventListener("keydown", key); addEventListener("hashchange", closeMenu);
    openMenu = { el: d, out, key };
    u.$$(".uni-item", d).forEach(i => i.onclick = () => { AA.fx.sfx.tap(); const id = i.dataset.u; closeMenu(); if (id !== U.current()) U.switchTo(id); });
    const first = u.$(".uni-item[aria-current=true]", d) || u.$(".uni-item", d); if (first) first.focus();
  };

  const hud0 = ui.hud;
  ui.hud = function () {
    const r = hud0.apply(this, arguments);
    const top = document.getElementById("topbar"); if (!top || top.hidden) return r;
    const xp = top.querySelector('[data-hud="xp"]');
    if (xp) { const short = AA.xpShort(S().xp); xp.innerHTML = AA.icon("bolt") + short; xp.title = xp.title || ""; }
    closeMenu();
    if (U.multi()) {
      const cur = U.current(), anchor = top.querySelector(".grow");
      if (anchor && !top.querySelector("#uniBtn")) {
        anchor.insertAdjacentHTML("afterend", `<button class="pill uni" id="uniBtn" aria-haspopup="menu" aria-expanded="false" title="${u.esc(t("un.cur", { d: t("un." + cur) }))}" aria-label="${u.esc(t("un.cur", { d: t("un." + cur) }))}">${AA.icon(U.ICON[cur])}</button>`);
        u.$("#uniBtn", top).onclick = () => { AA.fx.sfx.tap(); showMenu(); };
      }
    }
    decorate();
    return r;
  };

  /* ---------- Profil : Mes disciplines ---------- */
  const profileCard = () => {
    const act = U.actifs(), cur = U.current();
    const row = id => {
      const on = act.includes(id), only = on && act.length === 1;
      return `<div class="uni-row ${on ? "" : "off"} ${on && id === cur ? "cur" : ""}" data-u="${id}">
        <div class="top"><span class="ic">${AA.icon(U.ICON[id])}</span>
          <span class="grow"><b>${t("un." + id)}</b><span class="small muted" style="display:block">${on ? u.esc(summary(id)) : t("un.s." + id)}</span></span>
          <label class="switch" title="${only ? t("un.keepOne") : ""}"><input type="checkbox" data-uni-on="${id}" ${on ? "checked" : ""} ${only ? "disabled" : ""} aria-label="${t("un.study", { d: t("un." + id) })}"><i></i></label></div>
        ${on ? `<div class="acts">${id === cur ? `<span class="chip pri">${t("un.here")}</span>` : `<button class="btn ghost sm" data-uni-open="${id}">${t("un.open")}</button>`}<button class="btn ghost sm" data-uni-lv="${id}">${AA.icon("edit")} ${t("un.level")}</button></div>` : ""}</div>`;
    };
    return `<section class="card uni-card" id="uniCard"><h3>${t("un.title")}</h3><p class="small muted" style="margin:0">${t("un.intro")}</p>${U.IDS.map(row).join("")}${AA.later.cardHtml()}</section>`;
  };
  const wireProfile = v => {
    AA.later.wire(v);
    u.$$("[data-uni-on]", v).forEach(i => i.onchange = () => {
      const id = i.dataset.uniOn; AA.fx.sfx.tap();
      if (i.checked) { const had = ((S().profile.lvs || {})[id] || {}).level; U.add(id); if (!had) return askLevel(id, true); AA.router.refresh(); }
      else { U.remove(id); AA.ui.applyTheme(); AA.router.refresh(); }
      AA.ui.hud();
    });
    u.$$("[data-uni-open]", v).forEach(b => b.onclick = () => U.switchTo(b.dataset.uniOpen, "profile"));
    u.$$("[data-uni-lv]", v).forEach(b => b.onclick = () => askLevel(b.dataset.uniLv));
  };
  /* Niveau d'une discipline. Bouteille : le choix complet de « Mon parcours » (RIFAP, Nitrox, plongées). Apnée : une feuille simple, sans quitter l'écran. */
  const LVIC = { "a-none": "sparkle", "a-init": "wave", a1: "lungs", a2: "dive", a3: "compass", a4: "trophy" };
  const askLevel = (id, thenOpen) => {
    if (id === "bouteille") {
      U.use(id); AA.ui.applyTheme(); AA.router.refresh(); AA.ui.hud();
      setTimeout(() => { if (AA.pathView) AA.pathView.levelSheet(); }, 60); return;
    }
    const L = AA.path.SETS[id].levels, p = S().profile, now = id === U.current() ? p.level : ((p.lvs || {})[id] || {}).level;
    let sel = L.some(l => l.id === now) ? now : L[0].id, rf = !!(S().certs || {})["ap-rifaa"];
    const body = () => `<p class="eyebrow">${t("un." + id)}</p><h3>${t("un.lv2Q")}</h3><p class="muted small">${t("un.lv2S")}</p>
      <div class="choicecards lvcards">${L.map(l => `<button data-ul="${l.id}" aria-pressed="${sel === l.id}"><span class="ic">${AA.icon(LVIC[l.id] || "dive")}</span><span><b>${t("lv." + l.id)}</b><span>${t("lv.s." + l.id)}</span></span></button>`).join("")}</div>
      <label class="setting"><span class="grow"><b>RIFAA</b><span>${t("un.rifaaS")}</span></span><span class="switch"><input type="checkbox" id="ulrf" ${rf ? "checked" : ""}><i></i></span></label>
      <button class="btn block" id="ulok" style="margin-top:var(--sp-4)">${t("path.apply")}</button>`;
    const close = ui.sheet(`<div id="ulbody" class="stack">${body()}</div>`, t("un.lv2Q"));
    const wire = () => {
      u.$$("#ulbody [data-ul]").forEach(b => b.onclick = () => { sel = b.dataset.ul; u.$("#ulbody").innerHTML = body(); wire(); });
      u.$("#ulrf").onchange = e => { rf = e.target.checked; };
      u.$("#ulok").onclick = () => { U.setLevel(id, sel, { rifaa: rf }); close(); AA.fx.sfx.up(); if (thenOpen) U.switchTo(id); else { AA.router.refresh(); AA.ui.hud(); } };
    };
    wire();
  };
  AA.askLevel = askLevel;

  /* ---------- Accueil : « Nouveau : l'apnée » (fermable) ---------- */
  const newCard = () => `<section class="card uni-new" id="uniNew"><p class="eyebrow" style="margin:0">${t("un.newE")}</p><b class="h4">${t("un.newT")}</b><p class="small muted" style="margin:0">${t("un.newS")}</p>
    <div class="row"><button class="btn sm" id="uniNewGo">${AA.icon("wave")} ${t("un.newGo")}</button><button class="btn ghost sm" id="uniNewNo">${t("un.later")}</button></div></section>`;

  const decorate = () => {
    const v = document.getElementById("view"); if (!v) return; const name = AA.router.name;
    if (name === "profile" && !v.querySelector("#uniCard")) {
      const anchor = v.querySelector("#uiModeCard") || v.querySelector("section.profile");
      if (anchor) { anchor.insertAdjacentHTML("afterend", profileCard()); wireProfile(v); }
      if (AA.router.parse().args[0] === "disciplines") { const c = v.querySelector("#uniCard"); if (c) c.scrollIntoView({ block: "start" }); }
    }
    if (name === "home" && S().profile.onboarded && !U.has("apnee") && !S().profile.uniNewNo && !AA.later.is("apnee") && !v.querySelector("#uniNew")) {
      const dest = v.querySelector(".tu-hero, .hero, section.card"); if (dest) {
        dest.insertAdjacentHTML("afterend", newCard());
        u.$("#uniNewGo", v).onclick = () => { AA.fx.sfx.tap(); S().profile.uniNewNo = 1; U.add("apnee"); askLevel("apnee", true); };
        u.$("#uniNewNo", v).onclick = () => { AA.fx.sfx.tap(); S().profile.uniNewNo = 1; AA.later.set("apnee"); const c = u.$("#uniNew", v); if (c) c.remove(); };
      }
    }
  };
  AA.disciplinesDecorate = decorate;
})();
