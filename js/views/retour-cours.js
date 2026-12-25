/* =====================================================================
   Abysse Academy · « Ce cours était clair ? » 👍/👎 en un appui
   Sous chaque cours (onglets Essentiel et Approfondir), deux boutons. Le vote est gardé dans AA.S.thumbs[cours]
   ({ v: 1 | -1, d }) et envoyé tel quel au Worker (type « lesson », motif « clair » ou « flou »). Le Worker les compte
   et ouvre une issue « retour:flou » dès que 1 personne juge un cours flou (puis commente à chaque nouveau « Pas clair »). Hors ligne ou sans Worker : le vote reste
   local et repart au prochain appui. Un vote se change en rappuyant sur l'autre bouton.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t;
  AA.thumbsHtml = mid => {
    const v = ((AA.S.thumbs || {})[mid] || {}).v || 0;
    const b = (k, ic, val) => `<button class="chip ${v === val ? "on" : ""}" data-thumb="${k}" data-mid="${mid}" aria-pressed="${v === val}">${ic} ${t("thumb." + k)}</button>`;
    return `<div class="thumbs" role="group" aria-label="${t("thumb.q")}"><span class="small muted">${t("thumb.q")}</span><div class="chips-wrap">${b("up", "👍", 1)}${b("down", "👎", -1)}</div><span class="xs muted" role="status" data-thumbmsg></span></div>`;
  };
  document.addEventListener("click", async e => {
    const b = e.target.closest && e.target.closest("[data-thumb]"); if (!b) return;
    const mid = b.dataset.mid, val = b.dataset.thumb === "up" ? 1 : -1, S = AA.S;
    S.thumbs = S.thumbs || {};
    if ((S.thumbs[mid] || {}).v === val && S.thumbs[mid].sent) return;   /* même vote déjà envoyé : pas de doublon dans l'issue */
    S.thumbs[mid] = { v: val, d: u.today(), sent: false };
    AA.store.save();
    const box = b.closest(".thumbs");
    box.querySelectorAll("[data-thumb]").forEach(x => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); });
    const msg = box.querySelector("[data-thumbmsg]");
    try {
      await AA.reportRaw({ id: "t" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), d: u.today(), v: AA.VERSION, kind: val > 0 ? "clair" : "flou", type: "lesson", ref: mid, lang: (AA.i18n && AA.i18n.lang) || "fr" });
      S.thumbs[mid].sent = true; AA.store.save(); if (msg) msg.textContent = t("thumb.thanks");
    } catch (err) { if (msg) msg.textContent = t("thumb.local"); }
  });
})();
