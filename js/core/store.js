/* =====================================================================
   Abysse Academy · sauvegarde
   - État unique AA.S, sauvé dans localStorage (lecture immédiate) et
     IndexedDB (copie durable). La copie la plus récente (savedAt) gagne.
   - Le schéma est versionné : chaque évolution ajoute une migration.
   - Reprise automatique de l'ancienne appli « Ardoise N2 ».
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u;
  const KEY = "abysse-academy";
  const LEGACY_KEY = "ardoise-n2-v1";
  const SCHEMA = 4;

  const FRESH = () => ({
    schema: SCHEMA, savedAt: 0, createdAt: u.today(),
    profile: { name: "", goal: "n2", dailyGoal: 20, theme: "abysse", lang: "fr", sound: true, haptics: true, onboarded: false, examDate: "", imported: false,
      textSize: 1, cvd: false, voiceRate: 1, gestures: true, motion: true, scene: true, backupAt: "", avatar: null, driveNag: "", driveNagN: 0,
      level: "", dives: 0, placeAsk: false },
    later: {}, /* 2.70.x : propositions de l'accueil mises de côté (« Plus tard »), voir js/core/plus-tard.js */
    xp: 0, days: [], themes: {}, stats: {}, seen: {}, last: {}, errors: {}, doubt: {}, exams: [],
    cards: {}, table: [], daily: {}, scen: {}, simOk: 0, flashCount: 0, duels: 0, apnee: 0, bestCombo: 0, rescued: 0,
    badges: {}, claimed: {}, real: {}, dayc: {}, keepDone: false, keepDay: "", qod: "",
    read: {}, notes: {}, unlockAll: false,
    /* 1.7 : révisions espacées des questions, carnet de validation moniteur */
    qsrs: {}, instr: {}, explained: 0,
    /* v3 (Abysse Academy 1.1) */
    wrong: {}, aqua: {}, boss: {}, story: {}, five: 0, glossSeen: {}, searches: [],
    /* 1.1.1 */
    qodAns: null, pcBest: 0, pcRuns: 0,
    /* 1.2 */
    aquaCfg: {}, fedOn: "", evoSeen: null,
    /* 1.3 : parcours libre (niveaux obtenus, révision, passés, positionnement) */
    certs: {}, path: {}, placed: {}, placeDone: {},
    /* 1.4 : aide, signalements, validations du moniteur, exemples */
    reports: [], introSeen: {}, validOk: {},
    /* 2.15 : collection des aventures (événements rares vus, secours réussis) */
    awx: { ev: {}, resc: 0 },
    /* 2.16 : carnet de notes {id: {id, txt, ref, quote, pin, c, t, del}} */
    nb: {}, nbMig: 0,
    /* 2.70 : créatures légendaires touchées {id: {d, n}} et rythme des apparitions {t, d, n, last} */
    legend: {}, legendLog: {}
  });

  /* Migrations : de la version N vers N+1. Ajoute la suivante ici. */
  const MIGRATIONS = {
    /* 1 = Ardoise N2 (pas de champ schema) → 2 = Abysse Academy */
    1: o => {
      const n = Object.assign(FRESH(), o);
      n.profile = Object.assign(FRESH().profile, {
        name: o.pseudo || "", sound: o.sound !== false, examDate: o.examDate || "", imported: true, onboarded: false
      });
      ["pseudo", "sound", "examDate"].forEach(k => delete n[k]);
      n.schema = 2;
      return n;
    },
    /* 2 → 3 : nouveaux champs (aquarium, boss, histoire, erreurs détaillées, accessibilité).
       Les valeurs par défaut viennent de FRESH ; rien n'est perdu. */
    2: o => Object.assign(o, { schema: 3 }),
    /* 3 → 4 : parcours pour tous les niveaux. Un profil existant venait d'une appli
       pensée pour un N1 qui prépare le N2 : on le garde tel quel (N1 obtenu, N2 visé). */
    3: o => {
      o.profile = o.profile || {};
      if (o.profile.onboarded && !o.profile.level) {
        o.profile.level = "n1"; o.certs = Object.assign({ decouverte: o.createdAt || u.today(), n1: o.createdAt || u.today() }, o.certs || {});
        o.path = Object.assign({ decouverte: "review", n1: "review" }, o.path || {});
        if (!o.profile.goal) o.profile.goal = "n2";
      }
      o.schema = 4; return o;
    }
  };
  function migrate(o) {
    if (!o || typeof o !== "object") return null;
    let v = o.schema || 1;
    while (v < SCHEMA) { o = MIGRATIONS[v](o); v = o.schema; }
    const base = FRESH();
    const out = Object.assign(base, o);
    out.profile = Object.assign(FRESH().profile, o.profile || {});
    return out;
  }
  const valid = o => o && typeof o === "object" && typeof o.xp === "number";

  /* ---------- IndexedDB minimaliste ---------- */
  function idb(name) {
    let db = null;
    const open = () => new Promise(res => {
      try {
        const r = indexedDB.open(name, 1);
        r.onupgradeneeded = () => r.result.createObjectStore("kv");
        r.onsuccess = () => { db = r.result; res(db); };
        r.onerror = r.onblocked = () => res(null);
      } catch (e) { res(null); }
    });
    return {
      open,
      get: k => new Promise(res => { if (!db) return res(null); try { const q = db.transaction("kv").objectStore("kv").get(k); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); } catch (e) { res(null); } }),
      put: (k, v) => { if (!db) return; try { db.transaction("kv", "readwrite").objectStore("kv").put(v, k); } catch (e) {} },
      del: k => { if (!db) return; try { db.transaction("kv", "readwrite").objectStore("kv").delete(k); } catch (e) {} }
    };
  }
  const DB = idb(KEY);
  const lsGet = k => { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : null; } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };

  const store = (AA.store = { KEY, SCHEMA, FRESH, migrate, listeners: [] });
  AA.S = FRESH();

  /* Lecture synchrone au démarrage (localStorage), puis IndexedDB en tâche de fond. */
  store.loadSync = () => {
    const cur = lsGet(KEY);
    if (valid(cur)) { AA.S = migrate(cur); return "local"; }
    const old = lsGet(LEGACY_KEY);
    if (valid(old)) { AA.S = migrate(old); store.save(true); return "legacy"; }
    return "fresh";
  };
  store.loadAsync = async () => {
    await DB.open();
    let changed = false;
    const st = await DB.get("state");
    if (valid(st) && (st.savedAt || 0) > (AA.S.savedAt || 0)) { AA.S = migrate(st); changed = true; }
    else if (!valid(st) && AA.S.xp === 0 && !AA.S.profile.onboarded) {
      /* Ancienne appli installée : sa copie IndexedDB peut être plus récente que localStorage. */
      const L = idb("ardoise-n2"); await L.open();
      const old = await L.get("state");
      if (valid(old) && old.xp > 0) { AA.S = migrate(old); changed = true; }
    }
    /* Ouvrir l'appli n'est pas un changement : savedAt ne bouge pas (sinon un appareil en retard, juste ouvert, passait pour le plus récent). */
    store.write();
    store.snapshot().catch(() => {});
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    return changed;
  };

  /* Copies de secours automatiques : une par jour, les 5 dernières, dans IndexedDB. */
  /* etat : autre chose que l'état de l'appareil (ex. la copie du Drive avant de l'écraser). */
  store.snapshot = async (name, etat) => {
    const src = etat || AA.S; if (!src.xp) return;
    /* « force » / « drive » (remplacement voulu) : l'heure est dans la clé, deux remplacements le même jour gardent deux copies. */
    const h = /^(force|drive)$/.test(name || "") ? new Date().toTimeString().slice(0, 8).replace(/:/g, "") + "-" : "";
    const key = "snap-" + (name ? name + "-" : "") + h + u.today(), list = (await DB.get("snaps")) || [];
    /* « sync » : copie faite juste avant de fusionner avec le Drive ; une seule par jour, la toute première (l'état d'avant). */
    if (name === "sync" && list.includes(key)) return;
    DB.put(key, u.clone(src));
    if (!list.includes(key)) {
      list.push(key);
      /* 5 copies quotidiennes + 6 copies nommées (avant réinitialisation / avant synchro) : les unes n'effacent pas les autres. */
      const date = k => k.slice(-10) + ((k.match(/-(\d{6})-/) || [])[1] || ""), named = k => !/^snap-\d/.test(k);
      const trim = (isNamed, max) => { const g = list.filter(k => named(k) === isNamed).sort((a, b) => (date(a) < date(b) ? -1 : date(a) > date(b) ? 1 : 0)); while (g.length > max) { const k = g.shift(); DB.del(k); list.splice(list.indexOf(k), 1); } };
      trim(false, 5); trim(true, 6);
      list.sort(); DB.put("snaps", list);
    }
  };
  store.snapshots = async () => {
    await DB.open(); const list = (await DB.get("snaps")) || [], out = [];
    for (const k of list.slice().sort((a, b) => (a.slice(-10) < b.slice(-10) ? -1 : a.slice(-10) > b.slice(-10) ? 1 : 0)).reverse()) { const v = await DB.get(k); if (valid(v)) out.push({ key: k, date: k.slice(-10), reset: /^snap-reset-/.test(k), kind: (k.match(/^snap-([a-z]+)-/) || [])[1] || "", xp: v.xp, savedAt: v.savedAt }); }
    return out;
  };
  /* Remplacement voulu : cette copie l'emporte sur toutes les autres (Drive, autres appareils, ancienne sauvegarde Android restaurée),
     par le même marqueur que la réinitialisation. min : marqueur à dépasser (copie du Drive, horloge en avance). */
  store.impose = min => { AA.S.resetAt = Math.max(Date.now(), (AA.S.resetAt || 0) + 1, (min || 0) + 1); AA.S.resetBy = "force"; };
  /* Une copie remise à la main n'est pas battue par le marqueur d'une réinitialisation déjà vue ici. */
  const garde = (o, avant) => { if ((avant.resetAt || 0) > (o.resetAt || 0)) { o.resetAt = avant.resetAt; if (avant.resetBy) o.resetBy = avant.resetBy; else delete o.resetBy; } return o; };
  /* impose : revenir VRAIMENT à cette copie, Drive compris ; sinon elle sera réunie avec le Drive à la prochaine synchro. */
  store.restoreSnapshot = async (key, impose) => { const v = await DB.get(key); if (!valid(v)) return false; try { await store.snapshot("restore"); } catch (e) {} AA.S = garde(migrate(v), AA.S); AA.S.profile.onboarded = true; if (impose) store.impose(); store.save(true); return true; };

  let t = null;
  /* Réglages choisis par la personne : S.pAt = date du dernier changement, pour que la fusion garde les derniers choisis. */
  const PREFS = ["name", "goal", "dailyGoal", "theme", "examDate", "level", "dives", "sound", "haptics", "textSize", "cvd", "voiceRate", "gestures", "motion", "scene", "uiMode", "avatar", "autoRead"];
  const prefs = o => JSON.stringify([PREFS.map(k => o.profile[k]), o.path || {}]);
  let vuS = null, vuP = "";
  const suitPrefs = () => { const p = prefs(AA.S); if (vuS === AA.S && vuP !== p) AA.S.pAt = Date.now(); vuS = AA.S; vuP = p; };
  /* Écrit l'état tel quel, sans le dater (démarrage, fin de synchro). */
  store.write = () => { vuS = AA.S; vuP = prefs(AA.S); lsSet(KEY, AA.S); clearTimeout(t); DB.put("state", u.clone(AA.S)); store.listeners.forEach(f => { try { f(true); } catch (e) {} }); };
  /* Remplace l'état EN GARDANT le même objet : un écran ouvert (quiz, combat) qui tient AA.S continue d'écrire au bon endroit. */
  store.adopt = o => {
    const p = AA.S.profile, np = o.profile;
    Object.keys(AA.S).forEach(k => { if (!(k in o)) delete AA.S[k]; }); Object.assign(AA.S, o);
    Object.keys(p).forEach(k => { if (!(k in np)) delete p[k]; }); AA.S.profile = Object.assign(p, np);
  };
  /* Empreinte du contenu (ordre des clés, dates et langue de l'appareil ignorés) : dit si deux copies sont vraiment différentes. */
  const trie = v => Array.isArray(v) ? v.map(trie) : v && typeof v === "object" ? Object.keys(v).sort().reduce((r, k) => { if (v[k] !== undefined) r[k] = trie(v[k]); return r; }, {}) : v;
  store.empreinte = o => { const c = Object.assign({}, o, { savedAt: 0, pAt: 0, app: 0, version: 0, legendLog: 0, v19: Object.assign({}, o.v19, { cid: 0 }), profile: Object.assign({}, o.profile, { lang: "" }) }); return JSON.stringify(trie(c)); };
  store.save = (now, quiet) => {
    AA.S.savedAt = Math.max(Date.now(), (AA.S.savedAt || 0) + 1); /* toujours croissant, même si l'autre appareil a une horloge en avance */
    suitPrefs();
    lsSet(KEY, AA.S);
    clearTimeout(t);
    const put = () => DB.put("state", u.clone(AA.S));
    if (now === true) put(); else t = setTimeout(put, 200);
    store.listeners.forEach(f => { try { f(quiet); } catch (e) {} });
  };
  store.onSave = f => store.listeners.push(f);

  /* Réinitialisation complète : une copie de secours « avant réinitialisation »
     est gardée dans IndexedDB (récupérable dans Sauvegarde), puis on repart
     de zéro, accueil compris. Seuls le thème et la langue sont gardés. */
  store.reset = async (mark) => {
    const keep = AA.S.profile;
    try { await store.snapshot("reset"); } catch (e) {}
    const vieux = AA.S.resetAt || 0; AA.S = FRESH();
    AA.S.profile = Object.assign(FRESH().profile, { theme: keep.theme, lang: keep.lang, textSize: keep.textSize, cvd: keep.cvd });
    /* 2.2 : « tout recommencer, Drive compris » : ce marqueur gagne sur toute copie plus ancienne. */
    if (mark) AA.S.resetAt = Math.max(Date.now(), vieux + 1);
    store.save(true);
  };
  store.exportText = () => JSON.stringify(Object.assign({ app: "abysse-academy", version: AA.VERSION }, AA.S));
  /* Sécurité : tout ce qui vient de l'extérieur (fichier, lien, code, Drive) est rendu inoffensif avant d'entrer dans AA.S.
     Beaucoup d'écrans écrivent ces valeurs dans du HTML : une sauvegarde piégée pouvait exécuter du code. Les signes < > "
     sont remplacés par leurs sosies ＜ ＞ ” (textes et noms de clés), et la clé « __proto__ » est écartée. */
  store.propre = v => {
    if (typeof v === "string") return v.replace(/</g, "＜").replace(/>/g, "＞").replace(/"/g, "”");
    if (Array.isArray(v)) return v.map(store.propre);
    if (!v || typeof v !== "object") return v;
    const o = {}; Object.keys(v).forEach(k => { if (k !== "__proto__") o[store.propre(k)] = store.propre(v[k]); }); return o;
  };
  store.parse = txt => { let o; try { o = typeof txt === "string" ? JSON.parse(txt) : txt; } catch (e) { return null; } return valid(o) ? migrate(store.propre(o)) : null; };
  /* mode : "replace" (remplace tout) ou "merge" (garde le meilleur des deux). */
  store.importText = (txt, mode, impose) => {
    const o = store.parse(txt); if (!o) return false;
    AA.S = mode === "merge" ? store.reunit(AA.S, o) : garde(o, AA.S); AA.S.profile.onboarded = true; if (impose) store.impose(); store.save(true);
    return true;
  };

  /* Fusion de deux sauvegardes (deux téléphones utilisés tour à tour).
     Règle : pour chaque élément, on garde le plus avancé ; à égalité, le plus récent. */
  store.merge = (a, b) => {
    /* Une réinitialisation « Drive compris » l'emporte sur les copies qui ne l'ont pas vue. */
    const ra = a.resetAt || 0, rb = b.resetAt || 0;
    if (ra !== rb) return migrate(u.clone(ra > rb ? a : b));
    /* n = la plus récente ; un profil encore vide (appareil neuf, accueil pas fait) ne passe jamais devant un vrai profil. */
    const onb = x => !!(x.profile && x.profile.onboarded), aNew = onb(a) !== onb(b) ? onb(a) : (a.savedAt || 0) >= (b.savedAt || 0);
    const [o, n] = aNew ? [b, a] : [a, b];
    const r = Object.assign(u.clone(o), u.clone(n)), max = (x, y) => Math.max(x || 0, y || 0); /* une clé présente d'un seul côté est gardée */
    ["simOk", "flashCount", "duels", "apnee", "bestCombo", "rescued", "five", "pcBest", "pcRuns"].forEach(k => (r[k] = max(o[k], n[k])));
    r.days = Array.from(new Set((o.days || []).concat(n.days || []))).sort().slice(-400);
    r.xp = max(o.xp, n.xp);
    const byKey = (k, pick) => { r[k] = Object.assign({}, o[k] || {}); Object.entries(n[k] || {}).forEach(([id, v]) => { r[k][id] = r[k][id] == null ? v : pick(r[k][id], v); }); };
    byKey("themes", (x, y) => ({ best: max(x.best, y.best), tries: max(x.tries, y.tries) }));
    byKey("stats", (x, y) => (y.n >= x.n ? y : x));
    byKey("cards", (x, y) => (y.box >= x.box ? y : x));
    byKey("last", (x, y) => (y > x ? y : x));
    byKey("boss", (x, y) => ({ best: max(x.best, y.best), won: x.won || y.won, tries: max(x.tries, y.tries), day: (x.day || "") > (y.day || "") ? x.day : y.day }));
    /* Gardiens vaincus, notions maîtrisées, jeux, compteurs du jour… : oubliés par la fusion jusqu'à la 2.74 (la copie la plus récente écrasait l'autre). */
    const obj = v => v && typeof v === "object" && !Array.isArray(v);
    const rec = (x, y) => { if (!obj(x) || !obj(y)) return typeof x === "string" && typeof y === "string" && x > y ? x : y; if (x.n != null && y.n != null) return y.n >= x.n ? y : x;
      const z = Object.assign({}, x, y); Object.keys(z).forEach(k => { if (typeof x[k] === "number" && typeof y[k] === "number") z[k] = max(x[k], y[k]); else if (!y[k]) z[k] = x[k]; }); return z; };
    ["minis", "nstat", "games", "introSeen", "validOk", "procs", "modDay", "dayc"].forEach(k => { if (o[k] || n[k]) byKey(k, rec); });
    ["explained", "eclairOk", "tuSess"].forEach(k => { if (o[k] || n[k]) r[k] = max(o[k], n[k]); });
    r.reports = (n.reports || []).concat((o.reports || []).filter(x => !(n.reports || []).some(y => y.id === x.id)));
    byKey("certs", (x, y) => (x < y ? x : y));
    byKey("placed", (x, y) => (x > y ? x : y));
    byKey("placeDone", (x, y) => ((y.pct || 0) >= (x.pct || 0) ? y : x));
    byKey("qsrs", (x, y) => ((y.t || 0) >= (x.t || 0) ? y : x));
    byKey("instr", (x, y) => ((y.t || 0) >= (x.t || 0) ? y : x));
    byKey("legend", (x, y) => ({ d: (x.d || "9") < (y.d || "9") ? x.d : y.d, n: max(x.n, y.n) }));
    r.later = Object.assign({}, o.later || {}, n.later || {}); /* « Plus tard » : union des deux copies */
    r.legendLog = (((o.legendLog || {}).t || 0) > ((n.legendLog || {}).t || 0) ? o.legendLog : n.legendLog) || {};
    byKey("story", (x, y) => ((y.done || 0) >= (x.done || 0) ? y : x));
    byKey("wrong", (x, y) => { const z = Object.assign({}, x); Object.entries(y).forEach(([c, v]) => (z[c] = max(z[c], v))); return z; });
    ["daily", "scen", "badges", "claimed", "real", "read", "notes", "aqua", "glossSeen"].forEach(k => byKey(k, (x, y) => y));
    /* « À revoir », « Je doute » et dernière réponse : la copie qui a le plus répondu à la question décide (sinon une erreur corrigée revenait à chaque synchro). */
    const nb = (c, id) => ((c.stats || {})[id] || {}).n || 0;
    ["seen", "errors", "doubt"].forEach(k => { r[k] = {}; new Set(Object.keys(o[k] || {}).concat(Object.keys(n[k] || {}))).forEach(id => { const src = nb(o, id) > nb(n, id) ? o : n, v = (src[k] || {})[id]; if (v != null) r[k][id] = v; }); });
    r.exams = (o.exams || []).concat(n.exams || []).filter((e, i, A) => A.findIndex(f => f.date === e.date && f.score === e.score && f.full === e.full) === i).slice(-100);
    r.table = (n.table && n.table.length ? n.table : o.table) || [];
    r.unlockAll = !!(o.unlockAll || n.unlockAll);
    r.awx = { ev: Object.assign({}, (o.awx || {}).ev, (n.awx || {}).ev), resc: max((o.awx || {}).resc, (n.awx || {}).resc) };
    /* 2.16 : notes fusionnées une par une ; la plus récente (t) gagne, suppressions comprises. */
    r.nb = Object.assign({}, o.nb || {}); Object.entries(n.nb || {}).forEach(([id, v]) => { const x = r.nb[id]; if (!x || (v && (v.t || 0) >= (x.t || 0))) r.nb[id] = v; });
    r.nbMig = max(o.nbMig, n.nbMig);
    /* 2.55 : disciplines étudiées (réunion des deux copies) et niveau de chacune. */
    const ua = (o.univers || {}).actifs || ["bouteille"], ub = (n.univers || {}).actifs || ["bouteille"];
    /* Réglages : ceux qui ont été choisis en dernier (pAt), pas ceux de l'appareil ouvert en dernier. */
    const [q, p] = onb(o) === onb(n) && (o.pAt || 0) > (n.pAt || 0) ? [n, o] : [o, n], pq = q.profile || {}, pp = p.profile || {};
    r.path = Object.assign({}, q.path || {}, p.path || {}); /* à apprendre / réviser / passé : un choix, comme les réglages */
    r.univers = { actifs: Array.from(new Set(ua.concat(ub))), courant: (p.univers || {}).courant || "bouteille" };
    r.profile = Object.assign({}, pq, pp, { onboarded: onb(o) || onb(n), backupAt: (pq.backupAt || "") > (pp.backupAt || "") ? pq.backupAt : pp.backupAt || "", lvs: Object.assign({}, pq.lvs || {}, pp.lvs || {}) });
    r.pAt = max(o.pAt, n.pAt); r.savedAt = max(o.savedAt, n.savedAt);
    return migrate(r);
  };

  /* Réunion demandée par la personne : même si une seule des deux copies a connu une réinitialisation, on réunit. */
  store.reunit = (a, b) => { const x = (a.resetAt || 0) >= (b.resetAt || 0) ? a : b, m = { resetAt: x.resetAt || 0, resetBy: x.resetBy }; return store.merge(Object.assign({}, a, m), Object.assign({}, b, m)); };

  /* Code de transfert : JSON compressé (deflate) puis base64 URL. Préfixe AA3.
     Les anciens codes (base64 simple) restent acceptés. */
  const b64u = bytes => { let s = ""; bytes.forEach(b => (s += String.fromCharCode(b))); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
  const unb64u = str => { const s = atob(str.replace(/-/g, "+").replace(/_/g, "/")); return Uint8Array.from(s, c => c.charCodeAt(0)); };
  const pipe = async (data, stream) => new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(stream)).arrayBuffer());
  store.canCompress = typeof CompressionStream === "function";
  store.toCodeAsync = async () => {
    const txt = store.exportText();
    if (store.canCompress) try { return "AA3." + b64u(await pipe(new TextEncoder().encode(txt), new CompressionStream("deflate-raw"))); } catch (e) {}
    return store.toCode();
  };
  store.fromCodeAsync = async code => {
    code = String(code || "").trim().replace(/^.*#\/import\//, "").replace(/\s+/g, "");
    if (code.startsWith("AA3.")) {
      try { const bytes = await pipe(unb64u(code.slice(4)), new DecompressionStream("deflate-raw")); return store.parse(new TextDecoder().decode(bytes)); } catch (e) { return null; }
    }
    try { return store.parse(decodeURIComponent(escape(atob(code)))); } catch (e) { return null; }
  };
  store.toCode = () => btoa(unescape(encodeURIComponent(store.exportText())));
  store.fromCode = code => { try { return store.importText(decodeURIComponent(escape(atob(code.trim())))); } catch (e) { return false; } };
  /* Résumé lisible d'une sauvegarde, pour comparer avant d'importer. */
  store.summary = o => ({ xp: o.xp || 0, themes: Object.keys(o.themes || {}).length, answers: Object.values(o.stats || {}).reduce((a, v) => a + v.n, 0), saved: o.savedAt ? new Date(o.savedAt) : null, name: (o.profile && o.profile.name) || "" });
})();
