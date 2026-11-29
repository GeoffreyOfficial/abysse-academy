/* Abysse Academy · service worker (généré par build.py à partir de sw.template.js)
   - Pages : réseau d'abord (pour recevoir les mises à jour), cache si hors ligne.
   - Fichiers : cache d'abord. Le nom du cache change à chaque version. */
const VERSION = "abysse-academy-2.13.0";
const ASSETS = [
 "./",
 "index.html",
 "manifest.webmanifest",
 "assets/fonts/fonts.css?v=2.13.0",
 "css/tokens.css?v=2.13.0",
 "css/app.css?v=2.13.0",
 "css/app-11.css?v=2.13.0",
 "css/app-20.css?v=2.13.0",
 "css/app-22.css?v=2.13.0",
 "css/app-24.css?v=2.13.0",
 "css/app-212.css?v=2.13.0",
 "css/app-213.css?v=2.13.0",
 "js/core/ns.js?v=2.13.0",
 "js/core/i18n.js?v=2.13.0",
 "js/core/store.js?v=2.13.0",
 "js/core/content.js?v=2.13.0",
 "js/ui/icons.js?v=2.13.0",
 "js/ui/creatures.js?v=2.13.0",
 "js/ui/avatar.js?v=2.13.0",
 "js/ui/reset.js?v=2.13.0",
 "js/core/a11y.js?v=2.13.0",
 "js/core/fx.js?v=2.13.0",
 "js/ui/scene.js?v=2.13.0",
 "js/ui/gestures.js?v=2.13.0",
 "js/core/game.js?v=2.13.0",
 "js/core/path.js?v=2.13.0",
 "js/core/router.js?v=2.13.0",
 "js/ui/ui.js?v=2.13.0",
 "js/core/pwa.js?v=2.13.0",
 "js/core/sync.js?v=2.13.0",
 "js/views/home.js?v=2.13.0",
 "js/views/learn.js?v=2.13.0",
 "js/views/quiz.js?v=2.13.0",
 "js/views/train.js?v=2.13.0",
 "js/views/lab.js?v=2.13.0",
 "js/views/profile.js?v=2.13.0",
 "js/views/aquarium.js?v=2.13.0",
 "js/views/story.js?v=2.13.0",
 "js/views/search.js?v=2.13.0",
 "js/views/mistakes.js?v=2.13.0",
 "js/views/backup.js?v=2.13.0",
 "js/views/path.js?v=2.13.0",
 "js/views/help.js?v=2.13.0",
 "js/views/cursus.js?v=2.13.0",
 "js/views/v17.js?v=2.13.0",
 "js/views/v18.js?v=2.13.0",
 "js/views/v19.js?v=2.13.0",
 "js/views/v20.js?v=2.13.0",
 "js/views/search2.js?v=2.13.0",
 "js/views/v22.js?v=2.13.0",
 "js/views/v22b.js?v=2.13.0",
 "js/views/v22c.js?v=2.13.0",
 "js/views/v22d.js?v=2.13.0",
 "js/views/v23.js?v=2.13.0",
 "js/views/v24.js?v=2.13.0",
 "js/views/v25.js?v=2.13.0",
 "js/views/v26.js?v=2.13.0",
 "js/views/v27.js?v=2.13.0",
 "js/views/aquarium2.js?v=2.13.0",
 "js/views/v28.js?v=2.13.0",
 "js/views/v29.js?v=2.13.0",
 "js/views/games29.js?v=2.13.0",
 "js/views/v291.js?v=2.13.0",
 "js/views/epic.js?v=2.13.0",
 "js/views/v211.js?v=2.13.0",
 "js/views/v212.js?v=2.13.0",
 "js/views/v213.js?v=2.13.0",
 "locales/fr.js?v=2.13.0",
 "content/fr/worlds.js?v=2.13.0",
 "content/fr/decouverte.js?v=2.13.0",
 "content/fr/n1.js?v=2.13.0",
 "content/fr/n2.js?v=2.13.0",
 "content/fr/rifap.js?v=2.13.0",
 "content/fr/e1.js?v=2.13.0",
 "content/fr/n3.js?v=2.13.0",
 "content/fr/n4.js?v=2.13.0",
 "content/fr/cards.js?v=2.13.0",
 "content/fr/computer.js?v=2.13.0",
 "content/fr/scenarios.js?v=2.13.0",
 "content/fr/generators.js?v=2.13.0",
 "content/fr/generators-plus.js?v=2.13.0",
 "content/fr/diagrams.js?v=2.13.0",
 "content/fr/progress.js?v=2.13.0",
 "content/fr/aquarium.js?v=2.13.0",
 "content/fr/companions.js?v=2.13.0",
 "content/fr/methods.js?v=2.13.0",
 "content/fr/glossary.js?v=2.13.0",
 "content/fr/story.js?v=2.13.0",
 "content/fr/pitfalls.js?v=2.13.0",
 "content/fr/help.js?v=2.13.0",
 "content/fr/lessons-plus.js?v=2.13.0",
 "content/fr/cursus.js?v=2.13.0",
 "content/fr/deep-n3.js?v=2.13.0",
 "content/fr/deep-n4.js?v=2.13.0",
 "content/fr/deep-rifap-e1.js?v=2.13.0",
 "content/fr/diagrams-plus.js?v=2.13.0",
 "content/fr/deep-audit.js?v=2.13.0",
 "content/fr/v19.js?v=2.13.0",
 "content/fr/v20.js?v=2.13.0",
 "content/fr/v20-art.js?v=2.13.0",
 "content/fr/search2.js?v=2.13.0",
 "content/fr/v22.js?v=2.13.0",
 "content/fr/v22b.js?v=2.13.0",
 "content/fr/n3-plus.js?v=2.13.0",
 "content/fr/n4-plus.js?v=2.13.0",
 "content/fr/e1-plus.js?v=2.13.0",
 "content/fr/e2-plus.js?v=2.13.0",
 "content/fr/rifap-nx-plus.js?v=2.13.0",
 "content/fr/n2-ordi.js?v=2.13.0",
 "content/fr/enrich-24.js?v=2.13.0",
 "content/fr/q25.js?v=2.13.0",
 "content/fr/qcm-audit.js?v=2.13.0",
 "content/fr/story-audit.js?v=2.13.0",
 "content/fr/stories-24.js?v=2.13.0",
 "content/fr/boss-quests.js?v=2.13.0",
 "content/fr/procs.js?v=2.13.0",
 "content/fr/sigles.js?v=2.13.0",
 "content/fr/games29.js?v=2.13.0",
 "content/fr/games211.js?v=2.13.0",
 "content/fr/stories-29.js?v=2.13.0",
 "content/fr/qcm-audit29.js?v=2.13.0",
 "content/fr/sim212.js?v=2.13.0",
 "content/fr/tier213.js?v=2.13.0",
 "js/app.js?v=2.13.0",
 "assets/fonts/Figtree-c15953e5.woff2",
 "assets/fonts/Figtree-dab710cf.woff2",
 "assets/fonts/JetBrainsMono-480c0625.woff2",
 "assets/fonts/JetBrainsMono-ba16536d.woff2",
 "assets/fonts/Unbounded-06f2e4ae.woff2",
 "assets/fonts/Unbounded-80da0c63.woff2",
 "assets/icons/apple-touch-icon.png",
 "assets/icons/favicon-32.png",
 "assets/icons/icon-192.png",
 "assets/icons/icon-512.png",
 "assets/icons/icon-maskable-512.png",
 "assets/icons/logo.svg"
];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS))); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("message", e => { if (e.data === "skipWaiting") self.skipWaiting(); });
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url); if (url.origin !== location.origin) return;
  if (req.mode === "navigate") {
    /* 2.8 : réseau d'abord, mais 3 s maximum (avion, wifi sans internet) ; sinon la copie en cache.
       On ne garde que des pages valides (jamais une erreur 404 ou un portail captif). */
    const cached = () => caches.match("index.html", { ignoreSearch: true }).then(h => h || caches.match("./", { ignoreSearch: true }));
    const net = fetch(req).then(r => { if (r.ok && r.type === "basic") { const cp = r.clone(); caches.open(VERSION).then(c => c.put("index.html", cp)); } return r.ok ? r : cached().then(h => h || r); });
    const slow = new Promise(res => setTimeout(res, 3000)).then(cached);
    e.respondWith(new Promise(res => {
      let done = false; const fin = r => { if (!done && r) { done = true; res(r); } };
      net.then(fin, () => cached().then(h => fin(h || Response.error())));
      slow.then(h => { if (h) fin(h); });
    }));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: /\.(woff2?|png|svg|webmanifest)$/.test(url.pathname) }).then(hit => hit || fetch(req).then(r => {
    if (r.ok) { const cp = r.clone(); caches.open(VERSION).then(c => c.put(req, cp)); }
    return r;
  })));
});
