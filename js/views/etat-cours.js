/* =====================================================================
   Abysse Academy · État de chaque cours (liste, carte, page du cours)
   Un cours a un seul état lisible, du moins avancé au plus avancé :
   non commencé · en cours · essentiel lu · approfondi (ou « cours lu »
   quand il n'a pas de partie Approfondir) · quiz fait · maîtrisé.
   Tant que la partie « Approfondir » n'est pas lue, le cours n'est ni
   « bouclé » ni « maîtrisé » : le repère « À approfondir » reste affiché.
   Aucune clé de sauvegarde nouvelle : on lit S.read[cours].e (essentiel)
   et .a (approfondir), déjà enregistrés. Rien ne se verrouille à cause de
   l'Approfondir : la suite (quiz, gardien, boss) reste ouverte comme avant.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, V = AA.views, G = AA.game, C = AA.content, T = AA.tutor, esc = u.esc;
  if (!T || !C) return;
  const S = () => AA.S;

  const hasDeep = mid => { const m = C.byId[mid]; return !!(m && m.approfondir && String(m.approfondir).trim()); };
  /* Essentiel lu mais Approfondir pas encore lu. */
  const deepTodo = T.deepTodo = mid => hasDeep(mid) && T.explicitRead(mid) && !((S().read[mid] || {}).a);
  const worldCert = mid => { const m = C.byId[mid]; return !!(m && AA.path && AA.path.certified(m.world)); };
  const started = mid => G.stars(mid) >= 1 || !!(S().themes || {})[mid] || (T.modInfo(mid).seen > 0);

  T.stage = mid => {
    if (!C.byId[mid]) return "new";
    if (!T.explicitRead(mid)) {
      if ((S().placed || {})[mid]) return "placed";
      if (worldCert(mid)) return "cert";
      return started(mid) ? "doing" : "new";
    }
    if (deepTodo(mid)) return G.stars(mid) >= 1 ? "quiz" : "essential";
    if (T.state(mid) === "master") return "master";
    if (G.stars(mid) >= 1) return "quiz";
    return "deep";
  };
  const IC = { new: "flag", doing: "play", essential: "book", deep: "layers", quiz: "check", master: "trophy", placed: "check", cert: "check", todo: "layers" };
  const CL = { new: "", doing: "pri", essential: "warn", deep: "ok", quiz: "ok", master: "gold", placed: "", cert: "ok", todo: "warn" };
  const label = (st, mid) => st === "deep" && !hasDeep(mid) ? t("cs.lu") : st === "placed" ? t("tu.st.placed") : st === "cert" ? t("tu.st.cert") : t("cs." + st);
  const chip = (st, mid, cls) => `<span class="chip xs cs-chip cs-${st} ${CL[st]}${cls ? " " + cls : ""}">${AA.icon(IC[st])} ${label(st, mid)}</span>`;
  /* Les repères d'un cours : son état, et « À approfondir » quand le quiz est fait sans l'Approfondir. */
  T.stageChips = mid => { const st = T.stage(mid); return chip(st, mid) + (deepTodo(mid) && st !== "essential" ? chip("todo", mid) : ""); };

  /* Ces repères sont aussi dans les chiffres du niveau. */
  const wi0 = T.worldInfo;
  T.worldInfo = wid => { const I = wi0(wid); I.deepLeft = I.l.filter(m => deepTodo(m.id)).length; return I; };
  const deepLine = I => I.deepLeft ? `<p class="xs cs-deepleft">${AA.icon("layers")} ${t("cs.deepLeft", { n: I.deepLeft })}</p>` : "";

  /* Liste : la pastille d'état du tuteur reste, « Maîtrisé » attend l'Approfondir, et « À approfondir » s'ajoute. */
  const chip0 = T.chip;
  T.chip = mid => {
    const dt = deepTodo(mid), st = T.state(mid);
    const out = dt && st === "master" ? `<span class="chip tu-st st-ok ok">${AA.icon("check")} ${t("tu.st.ok")}</span>` : chip0(mid);
    return out + (dt ? chip("todo", mid) : "");
  };

  const legend = open => {
    const row = st => `<li>${chip(st, "", "")}<span class="xs muted">${t("cs.d." + st)}</span></li>`;
    return `<details class="card cs-legend" ${open ? "open" : ""}><summary><b>${t("cs.legend")}</b></summary><ul>${["new", "doing", "essential", "deep", "quiz", "master"].map(row).join("")}</ul></details>`;
  };
  const wrap = (name, fn) => { const v = V[name]; if (!v) return; const r = v.render; v.render = function (el, args) { const out = r.call(this, el, args); try { fn(el, args || []); } catch (e) { console.error(e); } return out; }; };

  /* Carte : chaque nœud dit où on en est ; or = bouclé (Approfondir compris), cyan = à approfondir. */
  wrap("map", el => {
    u.$$(".spot", el).forEach(sp => {
      const b = u.$(".node[data-id]", sp), info = u.$(".info", sp); if (!b || !info) return;
      const id = b.dataset.id, st = T.stage(id), dt = deepTodo(id), real = T.explicitRead(id) || st === "cert" || !!S().unlockAll;
      b.classList.toggle("done", real && !dt); b.classList.toggle("half", dt);
      b.dataset.stage = st; u.$$(".cs-badge", b).forEach(x => x.remove());
      b.insertAdjacentHTML("beforeend", `<span class="cs-badge cs-${st}${dt ? " cs-todo" : ""}" aria-hidden="true">${AA.icon(dt ? "layers" : IC[st])}</span>`);
      b.setAttribute("aria-label", (C.byId[id] ? C.byId[id].title : "") + " · " + label(st, id) + (dt && st !== "essential" ? " · " + t("cs.todo") : ""));
      u.$$(".cs-row, .tu-st, .cs-chip", info).forEach(x => x.remove());
      info.insertAdjacentHTML("beforeend", `<span class="cs-row">${T.stageChips(id)}</span>`);
    });
    /* Liste latérale (PC) : mêmes repères que les nœuds. */
    u.$$(".ml-row[href^='#/lesson/']", el).forEach(a => { const g = u.$(".grow", a); if (!g) return; u.$$(".tu-st, .cs-chip, .cs-row", g).forEach(x => x.remove()); g.insertAdjacentHTML("beforeend", `<span class="cs-row">${T.stageChips(a.getAttribute("href").split("/")[2])}</span>`); });
    const wid = ((u.$(".map[data-world]", el) || {}).dataset || {}).world; if (!wid) return;
    const wh = u.$(".worldhead", el), I = T.worldInfo(wid);
    if (wh && !u.$(".cs-deepleft", wh)) { const row = u.$(".row.between.small", wh); if (row && I.deepLeft) row.insertAdjacentHTML("afterend", deepLine(I)); }
    const side = u.$(".map-side", el); if (side && wh && !u.$(".cs-legend", side)) wh.insertAdjacentHTML("afterend", legend(true));
  });

  /* Liste : « n cours à approfondir » sous la barre des cours lus, et la légende. */
  wrap("cours", el => {
    const w = u.$(".tu-where", el), I = T.worldInfo(((u.$(".tu-wstrip [aria-pressed=true]", el) || {}).dataset || {}).cw || "");
    if (w && !u.$(".cs-deepleft", w)) { const b = u.$(".tu-bars > div", w); if (b && I.deepLeft) b.insertAdjacentHTML("beforeend", deepLine(I)); }
    if (w && !u.$(".cs-legend", el)) w.insertAdjacentHTML("afterend", legend(false));
  });

  /* Le gardien attend aussi l'Approfondir (sauf gardien déjà vaincu ou thème validé autrement). */
  const st0 = T.steps;
  T.steps = mid => {
    const s = st0(mid), dt = deepTodo(mid) && !s.guard && !s.free;
    s.deepTodo = dt;
    if (dt) { s.ready = false; if (s.next === "guard") s.next = "deep"; }
    return s;
  };
  if (V.gardien) {
    const g0 = V.gardien.render;
    V.gardien.render = function (el, args) {
      const mid = (args || [])[0], m = C.byId[mid], live = AA.games.battle && AA.games.battle();
      if (!m || !T.steps(mid).deepTodo || (live && live.def && live.def.mid === mid)) return g0.call(this, el, args);
      el.innerHTML = `${AA.ui.head(t("gm.guardOf", { t: esc(m.title) }), "cours/" + m.world)}
        <section class="card st3-lock"><span class="medal">${AA.icon("lock")}</span><h2 class="h3">${t("cs.lockT")}</h2><p class="small muted">${t("cs.lockS")}</p>
        <a class="btn block" href="#/lesson/${mid}/approfondir">${AA.icon("layers")} ${t("cs.hintGo")}</a></section>${T.stepsHtml(mid)}`;
    };
  }

  /* Page du cours : l'étape « Lire » dit qu'il reste l'Approfondir, et l'onglet Approfondir porte un point. */
  const sh0 = T.stepsHtml;
  if (sh0) T.stepsHtml = (mid, compact) => {
    let h = sh0(mid, compact); if (!h || !deepTodo(mid)) return h;
    h = h.replace("tu3 done", "tu3 done half");
    if (compact) return h;
    const hint = `${t("cs.hint")} <a href="#/lesson/${mid}/approfondir">${t("cs.hintGo")}</a>`;
    const dh = t("st3.h.deep");
    if (h.indexOf(dh) >= 0) return h.replace(dh, `${dh} <a href="#/lesson/${mid}/approfondir">${t("cs.hintGo")}</a>`);
    return h.indexOf(t("st3.h.done")) >= 0 ? h.replace(t("st3.h.done"), hint) : h.replace("</section>", `<p class="small cs-hint">${hint}</p></section>`);
  };
  wrap("lesson", (el, [id]) => {
    if (!deepTodo(id)) return;
    const tab = u.$('[data-tab="approfondir"]', el); if (tab && !u.$(".cs-dot", tab)) tab.insertAdjacentHTML("beforeend", `<i class="cs-dot" aria-hidden="true"></i><span class="sr">${t("cs.todo")}</span>`);
  });
})();
