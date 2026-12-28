/* =====================================================================
   Abysse Academy · état du réseau (une seule source pour toute l'appli)
   Sur le site, navigator.onLine suffit. Dans l'appli Android, la WebView peut
   répondre « hors ligne » alors qu'Internet marche (permission ACCESS_NETWORK_STATE
   absente jusqu'à la 2.74, VPN…) : on ne la croit qu'après avoir vraiment essayé
   de joindre le site. Tant qu'on ne sait pas, on se considère en ligne.
   - AA.reseau.on()      : vrai si le réseau marche (ou n'est pas encore vérifié)
   - AA.reseau.verifie() : essaie pour de bon, renvoie une promesse booléenne
   - AA.reseau.ecoute(f) : f(enLigne) à chaque changement
   Ne plus lire navigator.onLine ailleurs dans l'appli.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, R = (AA.reseau = {}), SITE = "https://geoffreyofficial.github.io/abysse-academy/manifest.webmanifest", ESPACE = 15000;
  const dit = () => navigator.onLine !== false, suivi = [];
  let etat = AA.native ? true : dit(), encours = null, timer = 0;
  const pose = v => {
    clearTimeout(timer); if (!v) timer = setTimeout(R.verifie, ESPACE);
    if (v === etat) return; etat = v; suivi.forEach(f => { try { f(v); } catch (e) { /* un écran ne bloque pas les autres */ } });
  };
  R.on = () => AA.native ? etat : dit(); /* site : toujours la valeur du moment */
  R.ecoute = f => suivi.push(f);
  R.verifie = () => {
    if (!AA.native || dit()) { pose(dit()); return Promise.resolve(etat); }
    if (encours) return encours;
    const ac = new AbortController(), fin = setTimeout(() => ac.abort(), 6000);
    encours = fetch(SITE + "?reseau=" + Date.now(), { mode: "no-cors", cache: "no-store", signal: ac.signal }).then(() => true, () => false)
      .then(v => { clearTimeout(fin); encours = null; pose(v); return v; });
    return encours;
  };
  addEventListener("online", () => pose(true));
  addEventListener("offline", R.verifie);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) R.verifie(); });
  R.verifie();
})();
