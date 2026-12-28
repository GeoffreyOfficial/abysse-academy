/* =====================================================================
   Abysse Academy · quiz plus variés et plus complets
   - Questions à plusieurs bonnes réponses (type "multi") : on coche tout
     ce qui est juste, la réponse n'est bonne que si rien ne manque et
     rien n'est en trop. Elles vérifient toute l'étendue d'un cours.
   - Questions croisées (q.mods = plusieurs cours) : elles mêlent des
     cours différents (ex. Dalton + narcose + ordinateur). Elles ne sortent
     que quand TOUS leurs cours sont lus, sauf au brevet blanc (comme le
     jour J, tout le niveau est au programme).
   Où elles sortent (2.41 : une série de cours ou un gardien portent sur CE
   cours ; une croisée n'y entre que si elle relie ce cours à un cours déjà lu) :
   - série d'un thème : jusqu'à 2 questions croisées reliant CE thème à un
     thème déjà lu et 1 question à plusieurs réponses du thème ;
   - brevet blanc : 2 à 4 croisées et 1 à 2 à plusieurs réponses ;
   - gardiens et boss : questions croisées dans le tirage (QCM).
   Sous window.AA_PLAIN (anciens tests en QCM), rien n'est injecté.
   Contenu : content/fr/quiz-varies.js (C.mix).
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, C = AA.content, Q = AA.quiz, T = AA.tutor;
  if (!Q || !C) return;
  const L = () => C.mix || [];
  const read = mid => { try { return !T || !T.isRead || T.isRead(mid); } catch (e) { return true; } };
  const cross = q => Array.isArray(q.mods) && q.mods.length > 1;
  /* Une croisée se joue quand tous ses cours sont lus. */
  Q.mixPlayable = q => !cross(q) || q.mods.every(read);
  if (T && T.qOk) { const qo = T.qOk; T.qOk = q => (q && cross(q) ? Q.mixPlayable(q) : qo(q)); }
  /* Jamais vues d'abord, puis pas sorties récemment. */
  const fresh = list => list.map(q => [q, (AA.S.seen && AA.S.seen[q.id] === undefined ? 0 : 1) + (Q.recentPen ? Q.recentPen(q) * 2 : 0) + Math.random() * .8]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
  const worldOf = q => (C.byId[q.m] || {}).world;

  /* Pour les combats (QCM seulement) : croisées qui touchent ces cours, tous lus. */
  Q.mixPool = (mids, mini) => {
    if (window.AA_PLAIN) return [];
    const set = new Set(mids);
    return L().filter(q => cross(q) && q.type !== "multi" && Q.mixPlayable(q) && (mini ? q.mods.some(m => set.has(m)) : q.mods.every(m => set.has(m))));
  };
  Q.mixFor = (mid, { multi = 1, x = 2 } = {}) => {
    const out = [];
    if (x) out.push(...fresh(L().filter(q => cross(q) && q.mods.includes(mid) && Q.mixPlayable(q))).slice(0, x));
    if (multi) out.push(...fresh(L().filter(q => q.type === "multi" && !cross(q) && q.m === mid)).slice(0, multi));
    return out;
  };
  /* Remplace des questions « simples » (ni procédure, ni calcul tiré, ni vrai/faux), jamais la dernière. */
  const inject = (qs, add, keep) => {
    if (!add.length) return qs;
    qs = qs.slice(); const ids = new Set(qs.map(q => q && q.id));
    add = add.filter(q => !ids.has(q.id));
    const slots = qs.map((q, i) => i).filter(i => i < qs.length - 1 && qs[i] && !qs[i].proc && !qs[i].gen && !qs[i].calc && !qs[i].vf && !qs[i].card && !cross(qs[i]) && qs[i].type !== "multi" && (!keep || keep(qs[i], qs)));
    u.shuffle(slots).slice(0, add.length).forEach((i, k) => { qs[i] = add[k]; });
    return qs;
  };
  const st0 = Q.start;
  Q.start = function (mode, qs, opts) {
    try {
      if (!window.AA_PLAIN && Array.isArray(qs) && qs.length > 4 && L().length) {
        if (mode === "module" && opts && opts.module && !opts.deepOnly) qs = inject(qs, Q.mixFor(opts.module));
        else if (mode === "boss" && opts && opts.world) qs = inject(qs, fresh(Q.mixPool(C.inWorld(opts.world).map(m => m.id), false)).slice(0, 2));
      }
    } catch (e) { console.error(e); }
    return st0.call(this, mode, qs, opts);
  };
  /* Brevet blanc : tout le niveau est au programme, lu ou pas. On remplace des
     questions d'un thème déjà interrogé plus que le minimum. */
  if (Q.examPlan) {
    const ep0 = Q.examPlan;
    Q.examPlan = (wid, full) => {
      const qs = ep0(wid, full);
      try {
        if (window.AA_PLAIN) return qs;
        const all = L().filter(q => worldOf(q) === wid), min = full ? 2 : 1;
        const add = fresh(all.filter(cross)).slice(0, full ? 4 : 2).concat(fresh(all.filter(q => q.type === "multi" && !cross(q))).slice(0, full ? 2 : 1));
        const count = {}; qs.forEach(q => { if (q && q.m && !q.calc && !q.gen) count[q.m] = (count[q.m] || 0) + 1; });
        let out = qs.slice();
        add.forEach(a => {
          /* On retire une question d'un thème interrogé plus que le minimum, sans lui faire perdre la variété de ses notions. */
          const nOf = q => { try { return T && T.notionOf ? T.notionOf(q) : q.id; } catch (e) { return q.id; } };
          const keepsVariety = k => { const rest = out.filter((q, j) => j !== k && q && q.m === out[k].m && !q.calc && !q.gen); return rest.length < 2 || new Set(rest.map(nOf)).size >= 2; };
          const i = u.shuffle(out.map((q, k) => k)).find(k => { const q = out[k]; return q && q.m && !q.calc && !q.gen && !q.proc && !cross(q) && q.type !== "multi" && count[q.m] > min && q.m !== a.m && keepsVariety(k); });
          if (i != null) { count[out[i].m]--; count[a.m] = (count[a.m] || 0) + 1; out[i] = a; }
        });
        return out;
      } catch (e) { console.error(e); return qs; }
    };
  }
  /* Une croisée reste une croisée : elle ne devient pas un « Vrai ou faux ? ». */
  if (Q.vfOk) { const vf0 = Q.vfOk; Q.vfOk = q => !(q && (cross(q) || q.type === "multi")) && vf0(q); }
  /* Une croisée ou une question à plusieurs réponses est exigeante. */
  if (Q.examHard) { const eh0 = Q.examHard; Q.examHard = q => eh0(q) + (q && (cross(q) || q.type === "multi") ? 2 : 0); }
})();
