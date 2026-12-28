/* =====================================================================
   Abysse Academy · Parcours : la liste des cours et la carte réunies
   Un seul onglet « Parcours », deux affichages du même chemin :
   « Liste » (écran #/cours/<niveau>) et « Carte » (écran #/map/<niveau>).
   Un bouton « Liste | Carte » en haut permet de passer de l'un à l'autre.
   L'affichage choisi et le niveau regardé sont gardés sur cet appareil
   (clé à part « abysse-parcours-vue » : ni sauvegarde, ni progression).
   Les adresses #/cours/… et #/map/… restent valables (anciens liens).
   Les suggestions du tuteur qui n'ont plus leur place sur l'accueil
   (révisions du jour, prochain cours, renforcement) sont ici, repliées.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, V = AA.views, G = AA.game, C = AA.content, fx = AA.fx, T = AA.tutor;
  const KEY = "abysse-parcours-vue";

  const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || "{}"); return { mode: v.mode === "map" ? "map" : "list", wid: typeof v.wid === "string" ? v.wid : "" }; } catch (e) { return { mode: "list", wid: "" }; } };
  const save = (mode, wid) => { try { localStorage.setItem(KEY, JSON.stringify({ mode, wid })); } catch (e) { /* stockage indisponible : l'affichage se rouvre en liste */ } };
  const usable = wid => { const w = C.worldById[wid]; return !!w && !w.soon && C.inWorld(wid).length > 0; };
  const worldOf = arg => (usable(arg) ? arg : usable(read().wid) ? read().wid : G.goalWorld());
  const route = (mode, wid) => (mode === "map" ? "map/" : "cours/") + wid;
  AA.parcours = { read, save, route };

  /* L'onglet « Parcours » rouvre l'affichage et le niveau gardés. */
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest('#tabbar [data-tab="cours"]'); if (!b) return;
    e.stopImmediatePropagation(); e.preventDefault();
    fx.sfx.tap(); AA.router.go(route(read().mode, worldOf("")));
  }, true);

  const head = (mode, wid) => `<div class="pagehead pc-head"><h1 class="pagetitle">${t("pc.title")}</h1>
    <div class="seg pc-seg" role="group" aria-label="${t("pc.view")}">
      <button type="button" data-pcv="list" aria-pressed="${mode === "list"}">${AA.icon("book")} ${t("pc.list")}</button>
      <button type="button" data-pcv="map" aria-pressed="${mode === "map"}">${AA.icon("map")} ${t("pc.map")}</button></div></div>`;

  const more = () => {
    if (!T || !T.actions) return "";
    let acts = []; try { acts = T._acts = T.actions(); } catch (e) { return ""; }
    const rest = acts.slice(1, 4); if (!rest.length) return "";
    return `<details class="pc-more"><summary>${t("pc.more")} <span class="muted">${rest.length}</span></summary><div class="stack tu-then">${rest.map((a, i) => `<button class="card tu-act" data-tuact="${i + 1}"><span class="medal">${AA.icon(a.ic)}</span><span class="grow"><b>${u.esc(a.t)}</b><span class="small muted">${u.esc(a.s)}</span></span>${AA.icon("next")}</button>`).join("")}</div></details>`;
  };

  const wrap = (name, mode) => {
    const v = V[name]; if (!v) return; const r = v.render;
    v.render = function (el, args) {
      r.call(this, el, args);
      try {
        const wid = worldOf((args || [])[0]); save(mode, wid);
        /* L'ancien titre (et l'ancien bouton « Vue carte » / « Liste des cours ») laisse la place au bouton bascule. */
        u.$$(".gm-maphead, h1.sr", el).forEach(x => x.remove());
        const old = u.$(".pagehead", el); if (old && !old.classList.contains("pc-head") && u.$(".pagetitle", old)) old.remove();
        el.insertAdjacentHTML("afterbegin", head(mode, wid) + more());
        u.$$("[data-pcv]", el).forEach(b => b.onclick = () => { const m = b.dataset.pcv; if (m === mode) return; fx.sfx.tap(); save(m, wid); AA.router.go(route(m, wid)); });
      } catch (e) { console.error(e); }
    };
    v.tab = "cours";
  };
  wrap("cours", "list");
  wrap("map", "map");
  ["boss", "gardien"].forEach(n => { if (V[n]) V[n].tab = "cours"; });
})();
