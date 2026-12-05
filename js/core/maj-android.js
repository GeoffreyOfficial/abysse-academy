/* =====================================================================
   Abysse Academy · appli Android : signale une version plus récente sur le Play Store
   (API Google Play « In-App Updates », plugin Capacitor AppUpdate).
   - Uniquement dans l'appli Android (AA.native) : jamais sur le site ni la PWA.
   - Bannière discrète et non bloquante, jamais pendant un quiz, un combat ou une aventure.
   - « Mettre à jour » : mise à jour flexible (téléchargée en arrière-plan), puis « Redémarrer ».
   - Si l'API n'est pas disponible pour cette mise à jour : ouverture de la fiche Play Store.
   - « Plus tard » : la bannière revient au plus tôt 3 jours après, ou pour une version encore plus récente.
   - Aucun identifiant publicitaire, aucune donnée envoyée : tout passe par Google Play.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t;
  const maj = (AA.maj = {});
  const KEY = "aa.majAndroid", PAUSE = 3 * 864e5, RECHECK = 6 * 36e5;
  let info = null, banner = null, started = false, last = 0;

  const plugin = () => AA.native && window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.AppUpdate;
  const mem = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } };
  const keep = o => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} };
  const verOf = i => String((i && i.availableVersionCode) || "");

  maj.hide = () => { if (banner) { banner.remove(); banner = null; } };
  const show = (state, onGo) => {
    maj.hide();
    const ready = state === "ready", busyDl = state === "loading";
    const d = (banner = document.createElement("div"));
    d.className = "maj-bandeau"; d.setAttribute("role", "status");
    d.className = "maj-bandeau" + (ready ? " is-ready" : busyDl ? " is-load" : "");
    d.innerHTML = `<div class="maj-top"><span class="medal">${AA.icon(ready ? "check" : "sparkle")}</span>
      <div class="maj-txt"><b>${u.esc(t(ready ? "maj.readyT" : busyDl ? "maj.loadT" : "maj.newT"))}</b><span>${u.esc(t(ready ? "maj.readyS" : busyDl ? "maj.loadS" : "maj.newS"))}</span></div></div>
      ${busyDl ? `<div class="maj-bar" aria-hidden="true"><i></i></div>` : `<div class="maj-act">${ready ? "" : `<button class="btn ghost sm" id="majLater">${u.esc(t("maj.later"))}</button>`}<button class="btn gold sm" id="majGo">${u.esc(t(ready ? "maj.restart" : "maj.update"))}</button></div>`}`;
    document.body.appendChild(d);
    const go = d.querySelector("#majGo"), later = d.querySelector("#majLater");
    if (go) go.onclick = onGo;
    if (later) later.onclick = () => { keep({ v: verOf(info), at: Date.now() }); maj.hide(); };
  };

  const restart = () => { try { plugin().completeFlexibleUpdate(); } catch (e) {} };
  const store = () => { const P = plugin(); P && P.openAppStore().catch(() => {}); maj.hide(); };
  const start = async () => {
    const P = plugin(); if (!P) return;
    if (!info || !info.flexibleUpdateAllowed) { store(); return; }
    show("loading");
    try {
      const r = await P.startFlexibleUpdate();
      /* 1 = refusé dans la fenêtre de Google ; 2 = échec : on garde la bannière pour réessayer. */
      if (r && r.code === 1) { keep({ v: verOf(info), at: Date.now() }); maj.hide(); }
      else if (r && r.code === 2) show("new", store);
    } catch (e) { show("new", store); }
  };

  const check = async () => {
    const P = plugin(); if (!P) return;
    last = Date.now();
    /* Ne jamais couper une activité : on attend un moment calme. */
    if (AA.fx && AA.fx.busy && AA.fx.busy()) { setTimeout(check, 25e3); return; }
    try {
      info = await P.getAppUpdateInfo();
      if (info.installStatus === 11) { show("ready", restart); return; }              // déjà téléchargée
      if (info.updateAvailability !== 2 && info.updateAvailability !== 3) { maj.hide(); return; }
      const m = mem();
      if (m.v === verOf(info) && Date.now() - (m.at || 0) < PAUSE) return;
      show("new", start);
    } catch (e) { /* appli installée hors Play Store, Play indisponible ou hors ligne : silence */ }
  };

  maj.init = () => {
    if (started || !plugin()) return; started = true;
    try {
      plugin().addListener("onFlexibleUpdateStateChange", s => {
        if (!s) return;
        if (s.installStatus === 11) show("ready", restart);
        else if (s.installStatus === 5 || s.installStatus === 6) check();
      });
    } catch (e) {}
    setTimeout(check, 6e3);
    document.addEventListener("visibilitychange", () => { if (!document.hidden && Date.now() - last > RECHECK) check(); });
  };
})();
