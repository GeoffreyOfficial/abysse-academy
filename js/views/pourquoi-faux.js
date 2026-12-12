/* =====================================================================
   Abysse Academy 2.56 · « Pourquoi cette réponse est fausse »
   Les questions ont un texte court par mauvaise réponse dans
   AA.content.why[id] = {indice du choix dans q.c : texte}.
   Après une erreur : on explique d'abord CE QUE tu as choisi, puis (replié)
   pourquoi chacune des autres est fausse. Après une bonne réponse : le
   même détail replié, pour comprendre les pièges. Sans texte : rien
   ne change. FR dans AA.content.why, EN dans AA.content.whyEn.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, esc = u.esc;
  const W = AA.whyWrong = {};
  W.of = q => {
    if (!q || q.type || !q.id || !q.c) return null;
    const en = AA.i18n.lang === "en";
    const o = ((en ? AA.content.whyEn : AA.content.why) || {})[q.id]; if (!o) return null;
    const w = q.c.map((_, i) => (i === q.a ? "" : o[i] || ""));
    return w.some(Boolean) ? w : null;
  };
  /* Consigne « laquelle est fausse ? » : les autres propositions sont VRAIES. Leurs textes
     le disent (« Vraie : … », « donc pas l'erreur ») : on adapte alors les titres. */
  const VRAI = /^[^:.]{0,45}\b(vrai|vraie|vrais|vraies|true)\b|pas l[’']erreur|pas l[’']affirmation fausse|pas la fausse|not the (false|incorrect|wrong)/i;
  W.negatif = w => { const t = w.filter(Boolean); return t.length > 0 && t.every(x => VRAI.test(x)); };
  /* picked : index dans q.c du choix fait (-1 = « je ne sais pas », null/undefined = inconnu) */
  W.html = (q, picked, okNow) => {
    const w = W.of(q); if (!w) return ""; const neg = W.negatif(w) ? ".neg" : "";
    const li = i => `<li><b>${esc(q.c[i])}</b><span>${esc(w[i])}</span></li>`;
    const others = q.c.map((_, i) => i).filter(i => i !== q.a && i !== picked && w[i]);
    const yours = !okNow && picked >= 0 && picked !== q.a && w[picked]
      ? `<div class="why-you" role="note"><div class="why-h">${AA.icon("x")}<b>${t("why.you" + neg, { a: esc(q.c[picked]) })}</b></div><p>${esc(w[picked])}</p></div>` : "";
    const list = others.length
      ? `<details class="why-others" ${!okNow && !yours ? "open" : ""}><summary>${AA.icon("info")} ${t((yours ? "why.others" : "why.all") + neg)}</summary><ul>${others.map(li).join("")}</ul></details>` : "";
    return yours + list;
  };
})();
