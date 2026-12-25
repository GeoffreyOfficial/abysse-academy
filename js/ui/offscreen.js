/* =====================================================================
   Abysse Academy · animations en pause hors de l'écran (2.45.1)
   Les décors animés (faune de la carte, créatures de l'aquarium, schémas
   et mises en situation d'un cours) tournent en boucle même quand ils sont
   très loin sous l'écran. Sur un téléphone, 60 animations infinies sur une
   longue carte coûtaient plus que tout le reste de l'écran. Un observateur
   d'intersection pose la classe .aa-off sur ces blocs quand ils sont hors de
   vue ; le CSS (base.css) met alors leurs animations en pause. Rien ne change
   à l'écran : une animation hors cadre n'est pas visible.
   AA.offscreen.watch(racine) est appelé après chaque dessin d'écran.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA;
  const SEL = ".aq-card,.fz,.node,.dir,.diagram,.aw-stage";
  const O = (AA.offscreen = {});
  let io = null;
  if (!("IntersectionObserver" in window)) { O.watch = () => {}; return; }
  const get = () => io || (io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("aa-off", !e.isIntersecting)), { rootMargin: "80px 0px" }));
  O.watch = root => { try { (root || document).querySelectorAll(SEL).forEach(el => { if (!el.__aaOff) { el.__aaOff = 1; get().observe(el); } }); } catch (e) { /* facultatif */ } };
  /* Les éléments retirés de la page sont relâchés par l'observateur (références faibles côté navigateur). */
  const R = AA.router, r0 = R && R.render;
  if (r0) R.render = function () { const out = r0.apply(this, arguments); requestAnimationFrame(() => O.watch(document.getElementById("view"))); return out; };
})();
