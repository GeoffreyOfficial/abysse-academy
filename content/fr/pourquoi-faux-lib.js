/* =====================================================================
   Abysse Academy 2.60 · aide pour « Pourquoi cette réponse est fausse »
   AA.content.whyAdd(id, { indiceDuChoix: [texte FR, texte EN] }).
   Remplit AA.content.why (FR) et AA.content.whyEn (EN). Pas de texte pour
   la bonne réponse. Les indices suivent l'ordre de q.c.
   ===================================================================== */
(function () {
  "use strict";
  const C = AA.content; C.why = C.why || {}; C.whyEn = C.whyEn || {};
  C.whyAdd = (id, o) => {
    const f = {}, e = {};
    Object.keys(o).forEach(k => { f[k] = o[k][0]; e[k] = o[k][1]; });
    C.why[id] = f; C.whyEn[id] = e;
  };
})();
