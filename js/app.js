/* =====================================================================
   Abysse Academy · démarrage
   1. lit la sauvegarde, 2. choisit la langue et charge les contenus traduits,
   3. indexe le contenu, 4. affiche, 5. complète avec IndexedDB.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA;
  /* Copie de la page pour la version hors ligne téléchargeable (artefact). */
  if (AA.BUNDLED) AA.OFFLINE_HTML = document.documentElement.outerHTML;

  const loadScript = src => new Promise(res => { const s = document.createElement("script"); s.src = src; s.onload = s.onerror = res; document.head.appendChild(s); });

  /* Contenus traduits : fichiers à part (hors ligne : dans le service worker), ou fonctions embarquées dans la version un seul fichier. */
  async function loadLangFiles(id) {
    if (id === "fr") return;
    if (AA.BUNDLED) { AA.content.translating = true; (AA.LANG_FILES && AA.LANG_FILES[id] || []).forEach(fn => { try { fn(); } catch (e) { console.error(e); } }); AA.content.translating = false; return; }
    const files = (window.AA_LANG_FILES && window.AA_LANG_FILES[id]) || [];
    AA.content.translating = true;
    for (const f of files) await loadScript(f);
    AA.content.translating = false;
  }

  async function boot() {
    AA.store.loadSync();
    const lang = AA.LANGS.find(l => l.id === AA.i18n.pick(AA.S.profile)) || AA.LANGS[0];
    AA.i18n.set(lang.id);
    await loadLangFiles(lang.id);
    if (AA.S.profile.lang !== lang.id) { AA.S.profile.lang = lang.id; }
    AA.content.build();
    AA.content.retrans();
    AA.univers.start();
    AA.ui.applyTheme();
    AA.a11y.apply();
    AA.fx.initBubbles();
    AA.router.start();
    AA.game.checkBadges();
    AA.store.loadAsync().then(changed => { AA.S.profile.lang = AA.i18n.lang; if (changed) { AA.univers.resync(); AA.ui.applyTheme(); AA.a11y.apply(); AA.router.refresh(); } AA.sync.init(); });
    AA.pwa.init();
    AA.maj && AA.maj.init();
    /* Indicateur hors ligne discret. */
    const net = () => document.documentElement.classList.toggle("offline", !navigator.onLine);
    addEventListener("online", net); addEventListener("offline", net); net();
    document.documentElement.classList.add("ready");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
