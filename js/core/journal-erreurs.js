/* =====================================================================
   Abysse Academy · journal des erreurs JavaScript (signalements)
   Garde en mémoire (jamais sur disque, jamais envoyé seul) les 20 dernières erreurs de la session. Un signalement
   en joint les 5 dernières (message coupé, sans adresse ni donnée perso) pour que le diagnostic d'un bug soit simple.
   AA.errLog(n) renvoie [{ m, w, t }] : message, lieu (fichier:ligne), heure.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, buf = [];
  const clean = s => String(s == null ? "" : s).replace(/https?:\/\/[^\s/]+\//g, "").replace(/\s+/g, " ").slice(0, 160);
  const push = (m, w) => { buf.push({ m: clean(m), w: clean(w), t: new Date().toISOString().slice(11, 19) }); if (buf.length > 20) buf.shift(); };
  window.addEventListener("error", e => { if (e && e.message) push(e.message, (e.filename ? String(e.filename).split("/").pop() : "") + (e.lineno ? ":" + e.lineno : "")); });
  window.addEventListener("unhandledrejection", e => { const r = e && e.reason; push(r && r.message ? r.message : r, "promesse"); });
  AA.errLog = n => buf.slice(-(n || 20));
})();
