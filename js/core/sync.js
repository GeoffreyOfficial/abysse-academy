/* =====================================================================
   Abysse Academy · synchronisation Google Drive (sans serveur)
   - Un seul fichier « abysse-academy-sauvegarde.json » dans le Drive
     (droit drive.file : l'appli ne voit QUE les fichiers qu'elle a créés).
   - Connexion avec Google Identity Services (jeton d'une heure).
   - À chaque synchro : on lit la copie du Drive, on FUSIONNE avec la copie
     locale (AA.store.merge : le plus avancé gagne), puis on renvoie le tout.
   - Identifiant client : AA.CONFIG.googleClientId (js/core/ns.js), ou saisi
     dans l'écran Sauvegarde (gardé sur l'appareil).
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u;
  const sy = (AA.sync = {});
  const KEY = "abysse-sync", FILE = "abysse-academy-sauvegarde.json", BAK = "abysse-academy-sauvegarde-avant-ecrasement.json";
  const SCOPE = "https://www.googleapis.com/auth/drive.file";
  const API = "https://www.googleapis.com/drive/v3/files", UP = "https://www.googleapis.com/upload/drive/v3/files";
  const ls = { get: () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } }, set: o => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} } };
  let st = ls.get(), client = null, busy = null;
  const listeners = [];
  sy.on = f => listeners.push(f);
  const emit = () => listeners.forEach(f => { try { f(sy.status()); } catch (e) {} });

  sy.clientId = () => (st.clientId || (AA.CONFIG && AA.CONFIG.googleClientId) || "").trim();
  sy.setClientId = id => { st.clientId = String(id || "").trim(); ls.set(st); client = null; emit(); };
  /* Pas de synchro dans l'artefact claude.ai ni en fichier local : l'adresse n'est pas autorisée chez Google. */
  /* Appli Android (2.42) : la fenêtre Google web est refusée dans la WebView ; on passe par la connexion Google
     native (plugin SocialLogin, Credential Manager). Même fichier Drive, même format que la version web. */
  const nativeSL = () => AA.native && window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.SocialLogin;
  sy.possible = () => AA.native ? !!nativeSL() : /^https?:$/.test(location.protocol) && !(window.claude && window.claude.use) && !AA.BUNDLED;
  /* Synchro automatique permise sans toucher l'écran : jeton valable, ou appli Android déjà reliée (jeton redemandé en silence). */
  sy.canAuto = () => sy.tokenOk() || (!!nativeSL() && sy.linked());
  sy.linked = () => !!st.linked;
  sy.tokenOk = () => !!(st.token && st.exp > Date.now() + 60e3);
  /* 2.68 : sur le web, le jeton Google dure 1 h et ne se renouvelle pas sans geste : la synchro automatique s'arrêtait donc en silence. */
  sy.stale = () => sy.linked() && !sy.canAuto() && !AA.native && (AA.S.savedAt || 0) > (st.last || 0) + 1000;
  sy.status = () => ({ stale: sy.stale(), native: !!AA.native, possible: sy.possible(), hasId: !!sy.clientId(), linked: sy.linked(), tokenOk: sy.tokenOk(), last: st.last || 0, err: st.err || "", busy: !!busy, email: st.email || "" });

  const loadGis = () => new Promise((res, rej) => {
    if (window.google && google.accounts && google.accounts.oauth2) return res();
    const s = document.createElement("script"); s.src = "https://accounts.google.com/gsi/client"; s.async = true;
    s.onload = () => res(); s.onerror = () => rej(new Error("gis")); document.head.appendChild(s);
  });
  /* Android : connexion Google native. interactive=false : jeton redemandé en silence (échoue sans bruit si Google veut l'avis de l'utilisateur). */
  /* Texte d'erreur du plugin (objet Capacitor {message, code} ou texte) : court, avec son code. */
  const nativeMsg = e => { if (!e) return "?"; const m = String(e.message || e.errorMessage || e).replace(/\s+/g, " ").trim(); return (e.code ? "[" + e.code + "] " : "") + m.slice(0, 260); };
  const within = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);
  const nativeToken = interactive => within(nativeTokenRaw(interactive), interactive ? 200e3 : 20e3);
  /* 2.46.1 : autorisation Drive directe (plugin DriveAuth, Google Play Services) en premier : pas de connexion « Credential Manager »,
     donc plus de « [16] Account reauth failed ». Si elle échoue (sauf fenêtre fermée), on retente l'ancienne voie, et les deux erreurs s'affichent. */
  const nativeDA = () => AA.native && window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.DriveAuth;
  const nativeTokenRaw = async interactive => {
    const DA = nativeDA();
    if (!DA) return nativeTokenSL(interactive);
    try {
      const r = await DA.authorize({ scopes: [SCOPE], silent: !interactive });
      if (!r || !r.accessToken) throw new Error("vide");
      st.token = r.accessToken; st.exp = Date.now() + 55 * 60e3; st.linked = true; ls.set(st); return st.token;
    } catch (e) {
      const m = nativeMsg(e), c = String(e && e.code) + m;
      if (/NEEDS_CONSENT/.test(c)) throw new Error("auth");
      /* Fenêtre Google annulée (même après le choix du compte : Google peut refuser la configuration sans le dire) : voie de secours par le navigateur. */
      if (!interactive) throw new Error("auth");
      try { return await nativeTokenWeb(); } catch (e2) { throw new Error("drive: " + m + " | web: " + nativeMsg(e2)); }
    }
  };
  /* Voie de secours : page d'autorisation Google dans le navigateur (même ID client web que le site), retour par lien profond. */
  const nativeTokenWeb = async () => {
    const DA = nativeDA();
    const r = await within(DA.authorizeWeb({ url: "https://geoffreyofficial.github.io/abysse-academy/drive-android.html?cid=" + encodeURIComponent(sy.clientId()) }), 180e3);
    if (!r || !r.accessToken) throw new Error("vide");
    st.token = r.accessToken; st.exp = Date.now() + Math.max(300, (+r.expiresIn || 3600) - 120) * 1000; st.linked = true; ls.set(st); return st.token;
  };
  const nativeTokenSL = async interactive => {
    const SL = nativeSL(); if (!SL) throw new Error("plugin");
    /* Chaque étape nomme son échec (init / login) et garde le code du plugin : ils s'affichent à l'écran (2.43.1). */
    const step = (name, p) => Promise.resolve(p).catch(e => { throw new Error(name + ": " + nativeMsg(e)); });
    await step("init", SL.initialize({ google: { webClientId: sy.clientId(), mode: "online" } }));
    let tk = "";
    if (interactive) {
      const r = await step("login", SL.login({ provider: "google", options: { scopes: [SCOPE] } })), res = r && r.result;
      tk = res && res.accessToken && res.accessToken.token || "";
      if (res && res.profile && res.profile.email) st.email = res.profile.email;
      if (!tk) throw new Error("noaccess: " + (res ? Object.keys(res).join(",") : "vide"));
    } else {
      try { await SL.refresh({ provider: "google", options: { scopes: [SCOPE] } }); const a = await SL.getAuthorizationCode({ provider: "google" }); tk = a && a.accessToken || ""; } catch (e) {}
      if (!tk) throw new Error("auth");
    }
    st.token = tk; st.exp = Date.now() + 55 * 60e3; st.linked = true; ls.set(st); return tk;
  };
  /* Demande un jeton. interactive=false : silencieux si possible (déjà autorisé). */
  const token = interactive => AA.native ? nativeToken(interactive) : new Promise(async (res, rej) => {
    /* Garde-fou (2.39.1) : si Google n'ouvre jamais sa fenêtre (appli installée, bloqueur), on abandonne au bout de 90 s au lieu de rester bloqué. */
    const guard = setTimeout(() => rej(new Error("timeout")), 90e3), done = f => v => { clearTimeout(guard); f(v); };
    res = done(res); rej = done(rej);
    try { await loadGis(); } catch (e) { return rej(e); }
    if (!client) client = google.accounts.oauth2.initTokenClient({ client_id: sy.clientId(), scope: SCOPE, callback: () => {} });
    /* 2.69 : renouvellement le plus discret possible : compte déjà connu (hint) + prompt vide = la fenêtre Google, déjà autorisée, se referme seule. */
    client.callback = r => {
      if (r.error) return rej(new Error(r.error));
      st.token = r.access_token; st.exp = Date.now() + (r.expires_in || 3600) * 1000; st.linked = true; ls.set(st); res(st.token);
    };
    client.error_callback = e => rej(new Error(e && e.type || "popup"));
    client.requestAccessToken(Object.assign({ prompt: interactive && !st.linked ? "consent" : "" }, st.email ? { hint: st.email } : {}));
  });
  const api = async (url, opt = {}) => {
    const ac = typeof AbortController === "function" ? new AbortController() : null, tm = ac ? setTimeout(() => ac.abort(), 30e3) : 0;
    let r;
    try { r = await fetch(url, Object.assign({}, opt, ac ? { signal: ac.signal } : {}, { headers: Object.assign({ Authorization: "Bearer " + st.token }, opt.headers || {}) })); }
    catch (e) { throw new Error(ac && ac.signal.aborted ? "timeout" : "network"); }
    finally { clearTimeout(tm); }
    if (r.status === 401) { st.token = ""; ls.set(st); throw new Error("auth"); }
    if (!r.ok) throw new Error("http " + r.status);
    return r;
  };
  const findFile = async (name) => {
    if (!name && st.fileId) return st.fileId;
    const r = await api(`${API}?q=${encodeURIComponent(`name='${name || FILE}' and trashed=false`)}&fields=files(id,modifiedTime)&orderBy=modifiedTime desc`);
    const j = await r.json(), id = j.files && j.files[0] ? j.files[0].id : "";
    if (!name) { st.fileId = id; ls.set(st); }
    return id;
  };
  /* 2.68 : avant d'écraser un Drive plus avancé que le résultat de la fusion (réinitialisation, copie abîmée…), on le garde dans un second fichier. */
  const keepRemote = async remote => {
    const body = JSON.stringify(Object.assign({ app: "abysse-academy", version: AA.VERSION, keptAt: Date.now() }, remote)), id = await findFile(BAK);
    if (id) { await api(`${UP}/${id}?uploadType=media`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body }); return; }
    const b = "ab" + Date.now(), meta = JSON.stringify({ name: BAK, mimeType: "application/json" });
    await api(`${UP}?uploadType=multipart&fields=id`, { method: "POST", headers: { "Content-Type": "multipart/related; boundary=" + b }, body: `--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n--${b}\r\nContent-Type: application/json\r\n\r\n${body}\r\n--${b}--` });
  };
  sy.mergeSafe = (local, remote) => AA.store.merge(local, remote);
  const pull = async () => {
    const id = await findFile(); if (!id) return null;
    try {
      const r = await api(`${API}/${id}?alt=media`), txt = await r.text();
      if (!txt.trim()) return null;
      /* Fichier du Drive illisible (abîmé, format inconnu) : on ne l'écrase JAMAIS, on s'arrête avec un message. */
      const o = AA.store.parse(txt); if (!o) throw new Error("format");
      return o;
    }
    catch (e) { if (/404/.test(e.message)) { st.fileId = ""; ls.set(st); return null; } throw e; }
  };
  const push = async () => {
    const body = AA.store.exportText(), id = await findFile();
    if (id) { await api(`${UP}/${id}?uploadType=media`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body }); return; }
    const b = "aa" + Date.now(), meta = JSON.stringify({ name: FILE, mimeType: "application/json" });
    const multi = `--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n--${b}\r\nContent-Type: application/json\r\n\r\n${body}\r\n--${b}--`;
    const r = await api(`${UP}?uploadType=multipart&fields=id`, { method: "POST", headers: { "Content-Type": "multipart/related; boundary=" + b }, body: multi });
    st.fileId = (await r.json()).id; ls.set(st);
  };

  /* Synchronisation complète. interactive : l'utilisateur a touché un bouton (fenêtre Google permise). */
  sy.now = (interactive) => {
    if (busy) return busy;
    if (!sy.possible() || !sy.clientId()) return Promise.resolve(false);
    busy = (async () => {
      emit();
      try {
        if (!sy.tokenOk()) { if (!interactive && (!st.linked || !AA.native)) return false; await token(interactive); }
        if (!AA.native && !st.email) { try { const r = await api("https://www.googleapis.com/drive/v3/about?fields=user(emailAddress)"), j = await r.json(); if (j.user && j.user.emailAddress) { st.email = j.user.emailAddress; ls.set(st); } } catch (e) { /* facultatif */ } }
        const remote = await pull(), before = JSON.stringify([AA.S.xp, Object.keys(AA.S.stats).length, AA.S.savedAt, AA.S.profile.onboarded]);
        const wasOnb = !!AA.S.profile.onboarded, adopt = !!remote && (remote.resetAt || 0) > (AA.S.resetAt || 0);
        if (adopt) {
          try { await AA.store.snapshot("reset"); } catch (e) {}
          if (AA.fx) AA.fx.toast(AA.t("rs.remoteT"), AA.t("rs.remoteS"), "refresh");
        }
        if (remote) { try { await AA.store.snapshot("sync"); } catch (e) {} AA.S = AA.store.merge(AA.S, remote); try { AA.v19 && AA.v19.resetTotals && AA.v19.resetTotals(); } catch (e) {} AA.S.profile.onboarded = sy.onbAfter(wasOnb, remote, adopt); AA.store.save(true, true);
          if ((remote.xp || 0) > (AA.S.xp || 0)) { try { await keepRemote(remote); } catch (e) {} } }
        try { await push(); } catch (e) { if (!/404/.test(e.message)) throw e; st.fileId = ""; ls.set(st); await push(); }
        st.last = Date.now(); st.err = ""; ls.set(st);
        const changed = remote && before !== JSON.stringify([AA.S.xp, Object.keys(AA.S.stats).length, AA.S.savedAt, AA.S.profile.onboarded]);
        if (changed && AA.router) { AA.ui.applyTheme(); AA.a11y.apply(); AA.router.refresh(); }
        return true;
      } catch (e) {
        /* Appli Android, synchro automatique : si Google veut l'avis de l'utilisateur, on ne montre pas d'erreur, le bouton « Synchroniser » reste là. */
        if (!interactive && AA.native && e.message === "auth") return false;
        st.err = nativeMsg(e); st.errAt = Date.now(); ls.set(st);
        return false;
      } finally { busy = null; emit(); }
    })();
    return busy;
  };
  sy.connect = () => sy.now(true);
  /* Après une synchro : l'accueil (prénom, niveau, plongées, objectif) n'est sauté que si l'une
     des deux copies l'a déjà fait. Une réinitialisation venue du Drive le redemande. (2.2.1) */
  sy.onbAfter = (wasOnb, remote, adopt) => { const r = !!(remote && remote.profile && remote.profile.onboarded); return adopt ? r : !!wasOnb || r; };
  /* Réinitialisation complète : jeton d'abord (fenêtre Google si besoin, pendant le geste
     de l'utilisateur), puis remise à zéro locale (reset), puis la copie du Drive est
     remplacée par le profil neuf et les doublons supprimés. Renvoie true si tout a réussi. */
  sy.wipe = async reset => {
    if (!sy.possible() || !sy.clientId()) { await reset(); return false; }
    if (navigator.onLine === false) { await reset(); st.err = "network"; ls.set(st); emit(); return false; }
    try { if (!sy.tokenOk()) await token(true); } catch (e) { await reset(); st.err = e.message || "?"; ls.set(st); emit(); return false; }
    await reset();
    try {
      const r = await api(`${API}?q=${encodeURIComponent(`name='${FILE}' and trashed=false`)}&fields=files(id)`), j = await r.json(), ids = (j.files || []).map(f => f.id);
      st.fileId = ids[0] || ""; ls.set(st);
      /* Rien sur le Drive (jamais de sauvegarde, ou déjà supprimée) : il n'y a rien à effacer, c'est une réussite. */
      if (!ids.length) { st.last = Date.now(); st.err = ""; ls.set(st); emit(); return true; }
      for (const id of ids.slice(1)) { try { await api(`${API}/${id}`, { method: "DELETE" }); } catch (e) {} }
      try { await push(); }
      catch (e) { if (!/404/.test(e.message)) throw e; st.fileId = ""; ls.set(st); await push(); }
      st.last = Date.now(); st.err = ""; ls.set(st); emit(); return true;
    } catch (e) { st.err = e.message || "?"; ls.set(st); emit(); return false; }
  };
  /* Raison lisible d'un échec du Drive : "cancel" (fenêtre Google fermée ou refusée), "network" (hors ligne) ou "other". */
  sy.errKind = () => {
    const e = st.err || "";
    if (/network|gis|abort|failed to fetch|unable to resolve|timed out|unreachable/i.test(e) && !/^(init|login): .*(credential|developer|oauth)/i.test(e)) return "network";
    if (/reauth|\[16\]|no credential|not configured|developer|28444|\[10\]/i.test(e)) return "config";
    if (/\(cancel\)|fermée ou refusée|user cancel|cancell?ed|\[?12501\]?|popup|access_denied|consent|interaction|activity|closed/i.test(e)) return "cancel";
    if (/timeout/i.test(e)) return "timeout";
    if (/no credential|not configured|developer|28444|\[10\]|reauth|\[16\]|oauth|noaccess|invalid.*client|unauthorized|not set up|sha-?1|webclientid|unknown|config|plugin|^init:/i.test(e)) return "config";
    return "other";
  };
  sy.errClear = () => { st.err = ""; ls.set(st); emit(); };
  sy.disconnect = () => {
    try { if (st.token && window.google && google.accounts) google.accounts.oauth2.revoke(st.token, () => {}); } catch (e) {}
    try { const SL = nativeSL(); if (SL) SL.logout({ provider: "google" }).catch(() => {}); } catch (e) {}
    st = { clientId: st.clientId }; ls.set(st); emit();
  };

  /* 2.69 : plus de fenêtre Google au hasard d'un toucher. Sur le web, quand le jeton (1 h) a expiré et que des changements attendent,
     la progression reste en sûreté sur l'appareil et un bandeau discret « Synchro en pause, touche pour reprendre » apparaît, seulement
     sur un écran calme (jamais pendant un quiz, un combat, une aventure, une leçon) et après 10 min sans synchro. Un seul geste
     volontaire (le bandeau) ouvre la fenêtre Google, qui se referme seule puisque le compte est déjà autorisé. « Plus tard » le masque 4 h. */
  const CALM = ["", "home", "profile", "backup", "settings", "progres", "map", "parcours", "train", "jeux", "news", "succ", "collection"], WAIT = 10 * 60e3, LATER = 4 * 36e5;
  let banner = null;
  const hideBanner = () => { if (banner) { banner.remove(); banner = null; } };
  sy.bannerWanted = (now, hash, busyNow) => !!(sy.stale() && !busyNow && CALM.indexOf(String(hash || "").replace(/^#\/?/, "").split("/")[0]) >= 0 && now - (st.last || 0) > WAIT && now > (st.hideUntil || 0));
  /* 2.69.1 : petite pastille calme en bas de l'écran (pas une carte). « Reprendre » la transforme en « Synchronisation… » puis « Synchronisé » (≈2 s), sans toast. */
  const showBanner = () => {
    if (banner) return;
    const t = AA.t, d = (banner = document.createElement("div"));
    d.className = "sync-pastille"; d.setAttribute("role", "status"); d.setAttribute("aria-live", "polite");
    d.innerHTML = `<span class="sp-ic">${AA.icon("refresh")}</span><span class="sp-txt">${u.esc(t("sy.pauseT"))}</span><button type="button" class="sp-go" id="syGo">${u.esc(t("sy.pauseGo"))}</button><button type="button" class="sp-x" id="syLater" aria-label="${u.esc(t("maj.later"))}">×</button>`;
    document.body.appendChild(d);
    const say = (cls, txt) => { d.className = "sync-pastille " + cls; d.innerHTML = `<span class="sp-ic">${AA.icon("refresh")}</span><span class="sp-txt">${u.esc(txt)}</span>`; };
    d.querySelector("#syLater").onclick = () => { st.hideUntil = Date.now() + LATER; ls.set(st); hideBanner(); };
    d.querySelector("#syGo").onclick = async () => {
      say("is-busy", t("sy.syncing"));
      const ok = await sy.now(true);
      if (!ok) { st.hideUntil = Date.now() + 36e5; ls.set(st); }
      if (banner !== d) return;
      say(ok ? "is-ok" : "is-ko", t(ok ? "sy.synced" : "sy.failed"));
      setTimeout(() => { if (banner === d) { d.classList.add("is-out"); setTimeout(() => { if (banner === d) hideBanner(); }, 350); } }, 2000);
    };
  };
  const checkBanner = () => { try { if (sy.bannerWanted(Date.now(), location.hash, AA.fx && AA.fx.busy && AA.fx.busy())) showBanner(); else hideBanner(); } catch (e) {} };
  sy.arm = checkBanner;
  /* Synchro automatique : au démarrage, 20 s après une modification, et quand on quitte l'appli. */
  let tm = null;
  sy.init = () => {
    if (!sy.possible() || !sy.linked() || !sy.clientId()) return;
    if (sy.canAuto()) sy.now(false);
    addEventListener("hashchange", () => setTimeout(checkBanner, 400)); setInterval(checkBanner, 60e3); sy.on(checkBanner); setTimeout(checkBanner, 3000);
    AA.store.onSave(fromSync => { if (fromSync === true) return; if (!sy.canAuto()) return; clearTimeout(tm); tm = setTimeout(() => sy.now(false), 20000); });
    document.addEventListener("visibilitychange", () => { if (document.hidden && sy.canAuto()) { clearTimeout(tm); sy.now(false); } else if (!document.hidden && sy.canAuto() && Date.now() - (st.last || 0) > 60e3) sy.now(false); else if (!document.hidden) checkBanner(); });
  };
})();
