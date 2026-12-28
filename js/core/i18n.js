/* =====================================================================
   Abysse Academy · traduction de l'interface
   AA.t("clé", {var}) renvoie le texte de la langue active, sinon le
   français. Un texte peut être :
   - une chaîne avec {var} : "Bonjour {name}"
   - un pluriel : {one:"{n} carte", other:"{n} cartes"} (choisi avec vars.n)
   - une fonction (vars) => chaîne
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA;
  const dicts = {};
  const i18n = (AA.i18n = {
    lang: "fr",
    locale: "fr-FR",
    fallback: "fr",
    add(lang, dict) { dicts[lang] = Object.assign(dicts[lang] || {}, dict); },
    has(lang) { return !!dicts[lang]; },
    set(lang) {
      const l = AA.LANGS.find(x => x.id === lang) || AA.LANGS[0];
      i18n.lang = l.id; i18n.locale = l.locale;
      try {
        document.documentElement.lang = l.id;
        document.title = l.title || document.title;
        const m = document.querySelector('meta[name="description"]'); if (m && l.desc) m.setAttribute("content", l.desc);
      } catch (e) { /* page sans <head> classique (artefact) */ }
    },
    /* Langue enregistrée sur CET appareil (clé à part : elle ne voyage ni dans les sauvegardes ni dans la synchro). */
    stored() { try { const v = localStorage.getItem(AA.LANG_KEY); return AA.LANGS.some(x => x.id === v) ? v : null; } catch (e) { return null; } },
    /* Langue du navigateur ou du téléphone, si on la propose. */
    detect() {
      try {
        const list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "fr"]).map(x => String(x).slice(0, 2).toLowerCase());
        return list.find(c => AA.LANGS.some(x => x.id === c)) || "fr";
      } catch (e) { return "fr"; }
    },
    /* Langue à utiliser : choix fait sur cet appareil, sinon celui du profil ; au tout premier lancement, la langue du navigateur. */
    pick(P) {
      const st = i18n.stored(); if (st) return st;
      if (!P || (!P.onboarded && !P.langSet)) return i18n.detect();
      return AA.LANGS.some(l => l.id === P.lang) ? P.lang : "fr";
    },
    /* Choix de l'utilisateur : mémorisé sur l'appareil et dans le profil, puis rechargement (les contenus se chargent à part). */
    choose(lang, reload) {
      const l = AA.LANGS.find(x => x.id === lang); if (!l) return;
      try { localStorage.setItem(AA.LANG_KEY, l.id); } catch (e) { /* mode privé */ }
      if (AA.S && AA.S.profile) { AA.S.profile.lang = l.id; AA.S.profile.langSet = true; AA.store.save(true); }
      if (reload !== false) location.reload();
    },
    raw(key) {
      const d = dicts[i18n.lang] || {}, f = dicts[i18n.fallback] || {};
      return key in d ? d[key] : f[key];
    }
  });
  /* Texte écrit dans le code, une version par langue : AA.L("Étape suivante", "Next step"). Sans version anglaise, le français s'affiche. */
  AA.L = (fr, en) => (i18n.lang !== "fr" && en != null ? en : fr);
  const fill = (s, v) => String(s).replace(/\{(\w+)\}/g, (m, k) => (v && k in v ? v[k] : m));
  AA.t = function (key, vars) {
    let s = i18n.raw(key);
    if (s == null) return key;
    if (typeof s === "function") return s(vars || {});
    if (typeof s === "object") {
      const n = vars && vars.n != null ? Number(vars.n) : 1;
      const rule = new Intl.PluralRules(i18n.locale).select(n);
      s = s[rule] != null ? s[rule] : s.other;
    }
    return fill(s, vars);
  };
  /* Dès le chargement (avant les contenus) : la langue est connue pour tout ce qui se construit au démarrage. */
  try { const raw = JSON.parse(localStorage.getItem("abysse-academy") || "null"); i18n.set(i18n.pick(raw && raw.profile)); } catch (e) { i18n.set(i18n.pick(null)); }
})();
