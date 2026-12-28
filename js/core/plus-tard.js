/* =====================================================================
   Abysse Academy · « Plus tard » mémorisé (2.70.x)
   Quand on répond « Plus tard » à une carte de l'accueil (sauvegarde Drive, export, test de
   positionnement, apnée), le choix est retenu : la carte ne revient plus. Registre S.later
   {clé: date}, dans la sauvegarde et la synchro (fusion par union, voir store.merge).
   On les retrouve dans Profil › Mes disciplines › « Propositions masquées ».
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t;
  /* clé -> [icône, clé de texte, action de rétablissement] */
  const KEYS = {
    drive: ["save", "lt.drive", P => { P.driveNag = ""; P.driveNagN = 0; }],
    export: ["download", "lt.export", P => { P.exportNag = ""; }],
    place: ["target", "lt.place", P => { P.placeAsk = true; }],
    apnee: ["wave", "lt.apnee", P => { P.uniNewNo = 0; }]
  };
  const reg = () => { const S = AA.S; if (!S.later || typeof S.later !== "object") S.later = {}; return S.later; };
  const L = AA.later = {
    KEYS: Object.keys(KEYS),
    is: k => !!reg()[k],
    set(k) { reg()[k] = u.today(); AA.store.save(); },
    clear(k) { delete reg()[k]; const f = KEYS[k] && KEYS[k][2]; if (f) f(AA.S.profile); AA.store.save(); },
    hidden: () => Object.keys(reg()).filter(k => KEYS[k]),
    cardHtml() {
      const h = L.hidden(); if (!h.length) return "";
      return `<details class="later-box" id="laterBox"><summary><b>${t("lt.title")}</b> <span class="xs muted">${h.length}</span></summary><p class="small muted" style="margin:6px 0">${t("lt.intro")}</p>
        ${h.map(k => `<div class="row between" style="gap:var(--sp-3);align-items:center;padding:6px 0"><span>${AA.icon(KEYS[k][0])} ${t(KEYS[k][1])}</span><button class="btn ghost sm" data-later-restore="${k}">${t("lt.restore")}</button></div>`).join("")}</details>`;
    },
    wire(v) {
      u.$$("[data-later-restore]", v).forEach(b => b.onclick = () => { L.clear(b.dataset.laterRestore); AA.fx.toast(t("lt.doneT"), t("lt.doneS"), "check"); AA.router.refresh(); });
    }
  };
})();
