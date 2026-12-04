/* =====================================================================
   Abysse Academy · mêmes étapes en Liste et en Carte
   Dans chaque niveau, le parcours se termine par trois étapes :
   Examen blanc → Aventure du boss → Boss. La liste (#/cours/<niveau>) et la
   carte (#/map/<niveau>) les montrent toutes les deux, au même endroit,
   avec le même état (verrouillé, à faire, en cours, réussi) et un accès direct.
   Une étape verrouillée reste ouvrable : sa page dit ce qu'il reste à faire.
   Un seul calcul (AA.etapes.of) alimente les deux affichages.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, V = AA.views, G = AA.game, C = AA.content, GM = AA.games, esc = u.esc;
  if (!G || !GM) return;

  const nbr = n => String(n).replace(".", ",");
  const exam = wid => {
    const w = C.worldById[wid], ex = (AA.S.exams || []).filter(e => (e.world || "n2") === wid), best = ex.length ? Math.max(...ex.map(e => e.score)) : null;
    const left = C.inWorld(wid).filter(m => !AA.tutor.isRead(m.id)).length;
    const st = best != null && best >= 10 ? "done" : "todo";
    return { k: "exam", st, icon: "exam", href: "#/examen/" + wid, eyebrow: t("et.exam"), title: t("tu.examStep", { w: esc(w.short) }),
      sub: st === "done" ? t("et.examOk", { s: nbr(best) }) : best != null ? t("et.examRetry", { s: nbr(best) }) : left ? t("et.examAdv", { n: left }) : t("et.examNow") };
  };
  const quest = wid => {
    const s = C.storyById && C.storyById["boss-" + wid]; if (!s) return null;
    const rec = (AA.S.story || {})[s.id] || {}, done = !!rec.done, left = G.prepLeft ? G.prepLeft(wid).length : 0, lock = !done && !GM.bossWon(wid) && G.prepOk && !G.prepOk(wid);
    const doing = !done && !!rec.node && rec.node !== s.start;
    const st = done ? "done" : lock ? "lock" : doing ? "doing" : "todo";
    return { k: "quest", st, icon: "scroll", href: "#/story/" + s.id, eyebrow: t("qm.eyebrow"), title: esc(s.title),
      sub: st === "done" ? t("qm.done") : st === "lock" ? t("et.questLock", { n: left }) : st === "doing" ? t("qm.resume") : t("qm.todo") };
  };
  const boss = wid => {
    const w = C.worldById[wid]; if (!w || !w.boss || w.soon) return null;
    const rec = (AA.S.boss || {})[wid] || {}, won = !!rec.won, open = G.bossOpen(wid);
    const st = won ? "done" : open ? "todo" : "lock";
    const q = quest(wid), why = q && q.st !== "done" ? (q.st === "lock" ? t("et.bossLockPrep") : t("et.bossLockQuest")) : t("et.bossLockRead");
    return { k: "boss", st, icon: open || won ? "swords" : "lock", href: "#/boss/" + wid, eyebrow: t("boss.eyebrow"), title: esc(w.boss.name),
      sub: won ? t("boss.beaten", { n: rec.best }) : open ? t("boss.ready") : why };
  };
  const of = wid => { const w = C.worldById[wid]; if (!w || w.soon || !C.inWorld(wid).length) return []; return [...(AA.exos ? AA.exos.of(wid) : []), exam(wid), quest(wid), boss(wid)].filter(Boolean); };
  const stLabel = x => t("et.s." + x.st);
  AA.etapes = { of };

  /* ---------- Liste : les trois étapes à la suite des cours ---------- */
  const listItems = steps => steps.map(x => `<li class="tu-step et-step et-${x.k} es-${x.st}${x.opt ? " et-opt" : ""}" data-etape="${x.k}"${x.id ? ` data-exo="${x.id}"` : ""}><a class="tu-step-a" href="${x.href}"><span class="tu-num">${AA.icon(x.st === "lock" ? "lock" : x.icon)}</span>
    <span class="grow tu-step-b"><b>${x.title}</b><span class="xs muted">${x.sub}</span><span class="tu-step-c"><span class="chip et-chip es-${x.st}">${stLabel(x)}</span>${x.opt ? `<span class="chip et-chip et-opt-chip">${t("ex.opt")}</span>` : ""}</span></span>${AA.icon("next")}</a></li>`).join("");
  const wrapList = () => {
    const v = V.cours; if (!v) return; const r = v.render;
    v.render = function (el, args) {
      const out = r.call(this, el, args);
      try {
        const ol = u.$("ol.tu-path", el); if (!ol) return out;
        const wid = ((u.$(".tu-wstrip [aria-pressed=true]", el) || {}).dataset || {}).cw || (args || [])[0];
        u.$$("li.tu-step.exam, li.et-step", ol).forEach(x => x.remove());
        ol.insertAdjacentHTML("beforeend", listItems(of(wid)));
        /* « Tu es ici » : une fois tous les cours lus, la première étape pas encore faite. */
        if (!AA.tutor.nextToRead(wid)) {
          u.$$(".tu-step.here", ol).forEach(x => x.classList.remove("here"));
          const first = u.$$("li.et-step:not(.et-opt)", ol).find(x => !x.classList.contains("es-done") && !x.classList.contains("es-lock")); if (first) first.classList.add("here");
        }
      } catch (e) { console.error(e); }
      return out;
    };
  };

  /* ---------- Carte : le même ordre, sur la corde et dans la liste latérale ---------- */
  const spot = (x, depth) => `<div class="spot et-spot${x.k === "quest" ? " questspot" : ""}" data-etape="${x.k}" data-depth="${depth}"><a class="node et-node ${x.k === "quest" ? "quest" : "examn"} ${x.st === "done" ? "done" : x.st === "lock" ? "lock" : "cur"}" href="${x.href}" aria-label="${x.title} · ${stLabel(x)}">${AA.icon(x.st === "lock" ? "lock" : x.icon)}</a>
    <div class="info"><small>${x.eyebrow}</small><b>${x.title}</b><span class="et-sub">${x.sub}</span><span class="chip xs et-chip es-${x.st}">${stLabel(x)}</span></div></div>`;
  const row = x => `<a class="ml-row et-row es-${x.st}" data-etape="${x.k}" href="${x.href}"><span class="ml-ic">${AA.icon(x.st === "lock" ? "lock" : x.icon)}</span><span class="grow"><b>${x.title}</b><span class="xs muted">${x.sub}</span></span><span class="chip xs et-chip es-${x.st}">${stLabel(x)}</span></a>`;
  const wrapMap = () => {
    const v = V.map; if (!v) return; const r = v.render;
    v.render = function (el, args) {
      const out = r.call(this, el, args);
      try {
        const wid = ((u.$(".map[data-world]", el) || {}).dataset || {}).world; if (!wid) return out;
        const steps = of(wid), bs = u.$(".bossspot", el), D = bs ? +bs.dataset.depth || 0 : 0;
        const exm = steps.find(x => x.k === "exam"), q = steps.find(x => x.k === "quest"), b = steps.find(x => x.k === "boss"), exo = steps.filter(x => x.k === "exo");
        u.$$(".questspot, .et-spot", el).forEach(x => x.remove());
        const anchor = bs || u.$("#diver", el);
        if (anchor) {
          anchor.insertAdjacentHTML("beforebegin", exo.map((x, i) => spot(x, D - 2 - (exo.length - i) * .1)).join("") + spot(exm, D - 2) + (q ? spot(q, D - 1) : ""));
          if (bs && b) {
            const inf = u.$(".info", bs), bn = u.$("#bossnode", bs);
            if (inf) { const sp = u.$("span", inf); if (sp) sp.innerHTML = b.sub; u.$$(".et-chip", inf).forEach(x => x.remove()); inf.insertAdjacentHTML("beforeend", `<span class="chip xs et-chip es-${b.st}">${stLabel(b)}</span>`); }
            if (bn) bn.setAttribute("aria-label", b.title + " · " + stLabel(b));
          }
        }
        const nav = u.$(".modlist", el), bossRow = nav && u.$(".ml-row.boss", nav);
        if (nav) {
          u.$$(".et-row:not(.boss)", nav).forEach(x => x.remove());
          const html = exo.map(row).join("") + row(exm) + (q ? row(q) : "");
          if (bossRow) {
            bossRow.insertAdjacentHTML("beforebegin", html);
            const sp = u.$(".xs", bossRow); if (sp && b) sp.innerHTML = b.sub;
            if (b) { bossRow.classList.add("et-row", "es-" + b.st); bossRow.dataset.etape = "boss"; u.$$(".et-chip", bossRow).forEach(x => x.remove()); bossRow.insertAdjacentHTML("beforeend", `<span class="chip xs et-chip es-${b.st}">${stLabel(b)}</span>`); }
          } else nav.insertAdjacentHTML("beforeend", html);
        }
      } catch (e) { console.error(e); }
      return out;
    };
  };
  wrapList(); wrapMap();
})();
