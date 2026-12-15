/* =====================================================================
   2.50.0 · Encourager les aventures.
   A. « Aventure du jour » sur l'accueil : une aventure OUVERTE (jamais
      verrouillée), liée au dernier cours travaillé, à la place de la
      carte « Ton aventure » (qui n'apparaissait plus tant que la quête du
      boss était fermée). La quête du boss ouverte garde sa carte.
   B. « Mets ça en pratique » : une ligne en bas d'un cours, et après un
      quiz de cours réussi (≥ 70 %), vers une aventure ouverte qui fait
      travailler ce cours (les choix des aventures portent le cours : m).
   Rien de nouveau à ouvrir : une carte remplacée, deux lignes ajoutées.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, C = AA.content, G = AA.game, V = AA.views, esc = u.esc;
  if (!G || !C || !C.stories) return;
  const sRec = id => ((AA.S.story || {})[id] || {});
  const wrap = (name, fn) => { const v = V[name]; if (!v) return; const r = v.render; v.render = function (el, args) { const out = r.call(this, el, args); try { fn(el, args || []); } catch (e) { console.error(e); } return out; }; };
  const isOpen = s => !/^boss-/.test(s.id) && !sRec(s.id).done && (!s.unlock || AA.S.unlockAll || G.met(s.unlock));
  /* Cours travaillés par une aventure (cache). */
  const MODS = {};
  const modsOf = s => {
    if (MODS[s.id]) return MODS[s.id];
    const m = {}; Object.values(s.nodes || {}).forEach(n => (n.choices || []).forEach(c => { if (c.m) m[c.m] = (m[c.m] || 0) + 1; }));
    return (MODS[s.id] = m);
  };
  /* Aventures ouvertes qui font travailler le cours mid, les plus ciblées d'abord. */
  const advFor = mid => {
    const w = C.byId[mid] && C.byId[mid].world;
    return C.stories.filter(s => isOpen(s) && modsOf(s)[mid] && (!w || s.world === w || true))
      .sort((a, b) => (b.world === w) - (a.world === w) || modsOf(b)[mid] - modsOf(a)[mid] || (sRec(b.id).steps || 0) - (sRec(a.id).steps || 0))[0] || null;
  };
  /* Dernier cours travaillé (quiz le plus récent) qui a une aventure ouverte. */
  const pick = () => {
    const goal = G.goalWorld();
    const mods = C.modules.filter(m => G.inPlay(m) && G.lastSeen(m.id)).sort((a, b) => G.lastSeen(b.id).localeCompare(G.lastSeen(a.id)));
    for (const m of mods) { const s = advFor(m.id); if (s) return { s, m }; }
    const s = C.stories.find(x => x.world === goal && isOpen(x)) || C.stories.find(isOpen);
    return s ? { s, m: null } : null;
  };
  const dur = s => Math.max(4, Math.min(10, Math.round(Object.keys(s.nodes || {}).length * .5)));
  const card = a => {
    const r = sRec(a.s.id), started = r.steps > 0 && !r.done;
    return `<section class="card ep-adv" id="advday"><div class="ep-adv-art ic" aria-hidden="true">${AA.icon(a.s.icon || "scroll")}</div>
      <div class="stack" style="gap:6px"><p class="eyebrow">${t("ad.eyebrow")} · ${t("ad.min", { n: dur(a.s) })}</p><b class="h4">${esc(a.s.title)}</b>
        <p class="small" style="margin:0">${a.m ? t("ad.from", { c: esc(a.m.title) }) : esc(a.s.sub || "")}</p>
        <a class="btn sm" href="#/story/${a.s.id}">${AA.icon("scroll")} ${t(started ? "ep.advResume" : "ep.advGo")} · +${a.s.xp || 60} XP</a></div></section>`;
  };
  const line = (s, mid, inBar) => `<a class="ad-line${inBar ? " in-bar" : ""}" title="« ${esc(s.title)} »" href="#/story/${s.id}">${AA.icon("scroll")}<span class="grow"><b class="ad-full">${t("ad.practice")}</b>${inBar ? `<b class="ad-short">${t("ad.short")}</b>` : ""}<span class="small muted">« ${esc(s.title)} » · ${t("ad.min", { n: dur(s) })}</span></span>${AA.icon("next")}</a>`;

  /* 2.57 : l'aventure du cours, facultative, dans la liste des étapes (page du cours). */
  AA.advFor = advFor;
  const T = AA.tutor;
  if (T && T.stepsHtml) {
    const sh = T.stepsHtml;
    T.stepsHtml = (mid, compact) => {
      const out = sh(mid, compact); if (compact || !out || !C.byId[mid]) return out;
      const s = advFor(mid); if (!s) return out;
      const it = `<i class="tu3-j"></i><a class="tu3 tu3-optl" href="#/story/${s.id}" title="${esc(t("st3.optT", { s: s.title }))}"><span class="tu3-n">${AA.icon("scroll")}</span><span class="tu3-l">${t("st3.opt")} <span class="muted">· ${t("st3.optTag")}</span></span></a>`;
      return out.replace('</div><p class="small', it + '</div><p class="small');
    };
  }
  wrap("home", el => {
    const old = u.$("#epadv", el); if (old && old.classList.contains("boss")) return; /* quête du boss ouverte : on garde */
    if (u.$("#advday", el)) return;
    const a = pick(); if (!a) return;
    if (old) old.remove();
    const anchor = u.$(".tu-next", el) || u.$(".five-cta", el) || u.$(".today", el);
    if (anchor) anchor.insertAdjacentHTML("afterend", card(a));
  });
  wrap("lesson", (el, args) => {
    const mid = args[0]; if (!mid || u.$(".ad-line", el)) return;
    const s = advFor(mid); if (!s) return;
    /* 2.56 : dans la même barre que « Plonger · 10 questions » et « Calcul » */
    const bar = u.$(".lesson-side .sticky-cta .card", el), nav = u.$(".lesson-nav", el);
    if (bar) bar.insertAdjacentHTML("beforeend", line(s, mid, true));
    else if (nav) nav.insertAdjacentHTML("beforebegin", line(s, mid));
  });
  wrap("quiz", el => {
    const res = u.$(".card.result", el); if (!res || u.$(".ad-line", el)) return;
    const a = u.$("a[href^='#/lesson/']", res); const mid = a && a.getAttribute("href").split("/")[2];
    const best = mid && ((AA.S.themes || {})[mid] || {}).best; if (!(best >= 70)) return;
    const s = advFor(mid); if (!s) return;
    const row = u.$(".stack", res); if (row) row.insertAdjacentHTML("beforebegin", line(s, mid));
  });
})();
