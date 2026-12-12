/* Abysse Academy · transition entre disciplines (2.7x)
   Bouteille → Apnée : « Un seul souffle » (on lâche le bloc, le silence, un plongeur libre remonte).
   Apnée → Bouteille : « Un monde d'air à emporter » (inspiration, bloc et détendeur, jauge, bulles).
   ~2,7 s, SVG + CSS, toucher ou Échap pour passer, mouvement réduit = fondu court. L'état n'est touché
   que par `run` (U.use + retour à l'écran voulu) : exécuté une seule fois, même si on passe. */
(function () {
  "use strict";
  const AA = window.AA, U = AA.univers;
  const bubbles = n => Array.from({ length: n }, (_, i) => '<i style="--x:' + (8 + (i * 83) % 84) + '%;--d:' + ((i * 0.17) % 1.1).toFixed(2) + 's;--s:' + (6 + (i * 5) % 12) + 'px"></i>').join("");
  const DIVER = '<g class="tr-body"><circle cx="0" cy="-34" r="7"/><rect x="-6" y="-26" width="12" height="26" rx="6"/><path d="M-6 -22 L-22 -44 M6 -22 L22 -44" class="tr-limb"/><path d="M-4 0 L-5 24 L-12 40 M4 0 L5 24 L12 40" class="tr-limb"/></g>';
  const SCENES = {
    apnee: '<svg class="tr-svg" viewBox="0 0 200 300" aria-hidden="true">' +
      '<g class="tr-sink"><rect x="-9" y="-30" width="18" height="52" rx="9" class="tr-tank"/><path d="M-4 -30 v-8 h8 v8" class="tr-tank"/><path d="M4 -36 q22 4 20 24 t-6 22" class="tr-hose"/><circle cx="18" cy="12" r="5" class="tr-tank"/></g>' +
      '<g class="tr-rise">' + DIVER + '</g><circle class="tr-breath" cx="100" cy="150" r="24"/></svg><div class="tr-bubbles tr-fade">' + bubbles(9) + "</div>",
    bouteille: '<svg class="tr-svg" viewBox="0 0 200 300" aria-hidden="true">' +
      '<circle class="tr-breath tr-in" cx="100" cy="130" r="20"/>' +
      '<g class="tr-rise-b" transform="translate(100 130)">' + DIVER + '<g class="tr-bloc"><rect x="-8" y="-24" width="16" height="44" rx="8" class="tr-tank"/><path d="M-3 -24 v-6 h6 v6" class="tr-tank"/></g></g>' +
      '<g class="tr-gauge" transform="translate(100 232)"><circle r="26" class="tr-dial"/><path d="M-18 12 A22 22 0 1 1 18 12" class="tr-arc"/><path d="M0 0 L-12 10" class="tr-needle"/></g></svg><div class="tr-bubbles tr-burst">' + bubbles(12) + "</div>"
  };
  U.transition = (id, run) => {
    const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const w = document.createElement("div");
    w.className = "tr-wrap" + (reduce ? " tr-calm" : ""); w.dataset.to = id; w.setAttribute("role", "status");
    w.innerHTML = (reduce ? "" : SCENES[id] || "") + '<div class="tr-txt"><b>' + AA.t("tr." + id + ".t") + "</b><span>" + AA.t("tr." + id + ".s") + '</span></div><em class="tr-skip">' + AA.t("tr.skip") + "</em>";
    document.body.appendChild(w);
    let done = false, ran = false; const T = [];
    const doRun = () => { if (ran) return; ran = true; try { run(); } catch (e) { console.error(e); } };
    const end = () => { if (done) return; done = true; T.forEach(clearTimeout); w.classList.add("out"); setTimeout(() => w.remove(), 450); };
    const skip = () => { doRun(); end(); document.removeEventListener("keydown", key); };
    const key = e => { if (e.key === "Escape") skip(); };
    w.addEventListener("click", skip); document.addEventListener("keydown", key);
    const dur = reduce ? 700 : 2700;
    T.push(setTimeout(doRun, reduce ? 250 : 1100), setTimeout(() => { end(); document.removeEventListener("keydown", key); }, dur));
  };
})();
