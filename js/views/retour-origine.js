/* =====================================================================
   Retour à l'écran d'origine (2.49.0).
   « Continuer », la croix et le retour d'une série, d'un boss, d'un gardien
   ou d'une aventure ramènent à l'écran d'où l'on venait (Progrès, Entraîner,
   cours, carte, quêtes…), et à l'accueil seulement si l'origine est inconnue.
   Un seul mécanisme :
   - AA.router.origin(secours) : l'écran précédent de l'historique de l'appli ;
   - Q.start le mémorise au lancement (c.back) et le garde pour « Rejouer ».
   Les adresses qui lancent elles-mêmes une série (examen/…/full, club/d/…,
   succ/go…) ne servent jamais d'origine : on y reviendrait en boucle.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, R = AA.router, Q = AA.quiz;
  if (!R || !Q) return;
  const clean = h => String(h || "").replace(/^#?\/?/, "");
  /* Une adresse peut-elle servir d'origine ? */
  R.plainRoute = h => {
    const p = clean(h).split("/").filter(Boolean), name = p[0];
    if (!name || ["quiz", "welcome", "import"].includes(name)) return false;
    if (p.some(x => ["full", "quick", "go", "d", "c"].includes(x)) && ["examen", "club", "succ", "brief"].includes(name)) return false;
    return true;
  };
  R.origin = fallback => {
    const cur = clean(location.hash).split("/")[0], prev = R.prevHash && R.prevHash();
    const h = clean(prev);
    return R.plainRoute(h) && h.split("/")[0] !== cur ? h : fallback;
  };
  /* Aventure ouverte (story/<id>) : la flèche retour ramène à l'écran d'origine, à la liste des aventures sinon. */
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest('#view .pagehead a.closebtn[href="#/story"]'); if (!a) return;
    const p = clean(location.hash).split("/"); if (p[0] !== "story" || !p[1]) return;
    const o = R.origin("story"); if (o === "story") return;
    e.preventDefault(); R.go(o);
  });
  const start0 = Q.start;
  Q.start = function (mode, qs, opts) {
    try {
      const here = clean(location.hash);
      if (here.split("/")[0] === "quiz") { if (AA._qOrigin && opts) opts.back = AA._qOrigin; }
      else if (R.plainRoute(here)) { AA._qOrigin = here; opts = Object.assign({}, opts, { back: here }); }
      else AA._qOrigin = null;
    } catch (e) { /* origine facultative */ }
    return start0.call(this, mode, qs, opts);
  };
})();
