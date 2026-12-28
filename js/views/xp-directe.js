/* =====================================================================
   Abysse Academy 2.38.0 · l'XP tout de suite, plus rien à « récupérer »
   Avant, une quête du jour, une étape de chapitre, un défi de la semaine
   ou un événement fini attendait un bouton « +20 XP » / « Récupérer ».
   Maintenant l'XP est créditée dès que l'objectif est atteint :
   - AA.game.autoClaim() : crédite tout ce qui est fini et pas encore
     crédité (marques S.claimed pour les quêtes et chapitres, v19.week.got
     et v19.ev[…].got pour les défis et événements), une seule fois.
     Renvoie l'XP créditée. Un petit message dit ce qui a rapporté.
   - Lancé après chaque sauvegarde (réponse, fin de série, lecture…) et au
     démarrage : les récompenses restées en attente dans une ancienne
     sauvegarde sont créditées une fois, sans doublon (mêmes marques).
   - AA.game.claimable() vaut toujours 0 : plus de pastille ni de compteur.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, C = AA.content, G = AA.game, fx = AA.fx;
  const S = () => AA.S;

  /* Quêtes du jour (+20, bonus +30 pour les trois) et étapes des chapitres. */
  const quests = () => {
    const s = S(), out = [], day = u.today();
    if (!s.claimed || typeof s.claimed !== "object") s.claimed = {};
    const give = (key, xp, label) => { s.claimed[key] = 1; G.addXp(xp); out.push({ t: label, xp }); };
    const dq = G.todayQuests();
    dq.forEach(q => { if (!s.claimed[day + q.id] && G.met(q.test)) give(day + q.id, 20, q.t); });
    if (dq.length && !s.claimed[day + "bonus"] && dq.every(q => G.met(q.test))) give(day + "bonus", 30, t("xpd.bonus"));
    C.chapters.forEach(c => { if (!c.real) c.steps.forEach((st, k) => { if (!s.claimed[c.id + k] && G.met(st.test)) give(c.id + k, st.xp, st.t); }); });
    return out;
  };

  let busy = false;
  G.autoClaim = () => {
    if (busy || !AA.S || !AA.S.profile || !AA.S.profile.onboarded) return 0;
    busy = true;
    const got = [];
    try {
      /* Une XP créditée peut finir un autre objectif (« gagner 300 XP ») : on refait un tour, 4 au plus. */
      for (let i = 0; i < 4; i++) {
        const n = got.length;
        try { got.push(...quests()); } catch (e) { console.error(e); }
        try { if (AA.v19 && AA.v19.autoClaim) got.push(...AA.v19.autoClaim()); } catch (e) { console.error(e); }
        if (got.length === n) break;
      }
    } finally { busy = false; }
    if (!got.length) return 0;
    const xp = got.reduce((a, g) => a + g.xp, 0);
    AA.store.save();
    try { G.checkBadges(); } catch (e) {}
    const names = got.slice(0, 2).map(g => g.t).join(" · ") + (got.length > 2 ? " · " + t("xpd.more", { n: got.length - 2 }) : "");
    try { fx.sfx.badge(); fx.toast(t("xpd.toast", { n: xp }), names, "trophy"); } catch (e) {}
    try { AA.ui.hud(); } catch (e) {}
    return xp;
  };
  G.claimable = G.claimable0 = () => 0;

  /* Après chaque sauvegarde (hors de celle qu'on fait nous-mêmes) et au démarrage. */
  let timer = 0;
  const later = () => { if (busy) return; clearTimeout(timer); timer = setTimeout(G.autoClaim, 60); };
  if (AA.store.onSave) AA.store.onSave(later);
  setTimeout(later, 0);
})();
