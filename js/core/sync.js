/* =====================================================================
   Abysse Academy · synchronisation Google Drive (sans serveur)
   - Un seul fichier « abysse-academy-sauvegarde.json » dans le Drive
     (droit drive.file : l'appli ne voit QUE les fichiers qu'elle a créés).
   - Connexion avec Google Identity Services (jeton d'une heure).
   - À chaque synchro : on lit la copie du Drive, on FUSIONNE avec la copie
     locale (AA.store.merge : le plus avancé gagne), puis on renvoie le tout.
   - Plusieurs fichiers (deux appareils reliés en même temps) : réunis en un
     seul, les autres vont à la corbeille du Drive.
   - Remplacer au lieu de réunir : seulement sur demande, sy.remplace("envoyer" | "recevoir").
     Premier lien ou changement de compte entre deux progressions qui ne vont
     pas ensemble : rien n'est écrit, st.choix demande à la personne (sy.lu).
   - Sauvegarde Android (Auto Backup) : elle remet aussi « abysse-sync » ; une
     vieille copie restaurée est réunie comme celle d'un appareil en retard.
   - Jeton expiré : redemandé en silence sur Android ; sinon la pastille
     « Synchro en pause · Reprendre » (jamais de fenêtre Google surprise).
   - Tests : tests/synchro-appareils.test.js (téléphone + PC + faux Drive).
   - Identifiant client : AA.CONFIG.googleClientId (js/core/ns.js), ou saisi
     dans l'écran Sauvegarde (gardé sur l'appareil).
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u;
  const sy = (AA.sync = {});
  const KEY = "abysse-sync", CPT = "abysse-compte", FILE = "abysse-academy-sauvegarde.json", BAK = "abysse-academy-sauvegarde-avant-ecrasement.json";
  const SITE = "https://geoffreyofficial.github.io/abysse-academy/";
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
  sy.possible = () => AA.native ? !!(nativeDA() || nativeSL()) : /^https?:$/.test(location.protocol) && !(window.claude && window.claude.use) && !AA.BUNDLED;
  /* Synchro automatique permise sans toucher l'écran : jeton valable, ou appli Android qui peut encore en redemander un en silence (st.besoin = Google veut un geste). */
  sy.canAuto = () => !st.choix && (sy.tokenOk() || (!!AA.native && sy.linked() && !st.besoin));
  sy.linked = () => !!st.linked;
  sy.tokenOk = () => !!(st.token && st.exp > Date.now() + 60e3);
  /* 2.68 : sur le web, le jeton Google dure 1 h et ne se renouvelle pas sans geste : la synchro automatique s'arrêtait donc en silence. */
  /* Des changements d'ici ne sont pas encore sur le Drive. */
  sy.dirty = () => (AA.S.savedAt || 0) > (st.pushed || (st.last || 0) + 1000);
  /* En pause : il faut un geste, et il y a quelque chose à envoyer (ou peut-être à recevoir : plus de 30 min sans synchro). */
  sy.stale = () => sy.linked() && !sy.canAuto() && (sy.dirty() || Date.now() - (st.last || 0) > 30 * 60e3);
  sy.status = () => ({ choix: !!st.choix, stale: sy.stale(), dirty: sy.linked() && sy.dirty(), native: !!AA.native, possible: sy.possible(), hasId: !!sy.clientId(), linked: sy.linked(), tokenOk: sy.tokenOk(), last: st.last || 0, err: st.err || "", busy: !!busy, email: st.email || "" });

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
  const garde = (tk, ms, via) => { st.token = tk; st.exp = Date.now() + ms; st.linked = true; st.via = via; delete st.vu; delete st.besoin; ls.set(st); return tk; };
  const nativeTokenRaw = async interactive => {
    const DA = nativeDA();
    if (!DA) return nativeTokenSL(interactive);
    const demande = async silent => { const r = await DA.authorize({ scopes: [SCOPE], silent }); if (!r || !r.accessToken) throw new Error("vide"); return garde(r.accessToken, 55 * 60e3, "native"); };
    if (!interactive) { try { return await within(demande(true), 15e3); } catch (e) { if (/network|\[7\]/i.test(nativeMsg(e))) throw new Error("network"); st.besoin = 1; ls.set(st); throw new Error("auth"); } }
    /* La fenêtre Google de l'appli a déjà échoué sur ce téléphone : un essai muet, puis directement le navigateur. */
    let m = "";
    if (st.via === "web") { try { return await within(demande(true), 6e3); } catch (e) { m = nativeMsg(e); } }
    else try { return await demande(false); } catch (e) { m = nativeMsg(e); if (/network|\[7\]/i.test(m)) throw new Error("network: " + m); }
    /* Fenêtre Google annulée (même après le choix du compte : Google peut refuser la configuration sans le dire) : voie de secours par le navigateur. */
    try { return await nativeTokenWeb(); } catch (e2) { throw new Error("drive: " + m + " | web: " + nativeMsg(e2)); }
  };
  /* Voie de secours : page d'autorisation Google dans le navigateur (même ID client web que le site), retour par lien profond.
     Revenu dans l'appli sans avoir autorisé : on arrête d'attendre au bout de 8 s au lieu de rester sur « Synchronisation… ». */
  const nativeTokenWeb = async () => {
    const DA = nativeDA(); let vis = null, tmr = 0;
    st.webAt = Date.now(); st.webState = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, "0")).join(""); ls.set(st);
    const abandon = new Promise((_, rej) => { vis = () => { clearTimeout(tmr); if (!document.hidden) tmr = setTimeout(() => rej(new Error("popup_closed")), 8000); }; document.addEventListener("visibilitychange", vis); });
    try {
      const r = await within(Promise.race([DA.authorizeWeb({ url: SITE + "drive-android.html?cid=" + encodeURIComponent(sy.clientId()) + "&state=" + st.webState }), abandon]), 180e3);
      if (!r || !r.accessToken) throw new Error("vide");
      return garde(r.accessToken, Math.max(300, (+r.expiresIn || 3600) - 120) * 1000, "web");
    } finally { clearTimeout(tmr); document.removeEventListener("visibilitychange", vis); delete st.webAt; ls.set(st); }
  };
  /* Android a fermé l'appli pendant que le navigateur était ouvert : le jeton attend dans le plugin.
     Accepté seulement si l'utilisateur a lancé la connexion il y a moins de 15 min : sinon n'importe quel lien web pourrait brancher l'appli sur le Drive d'un autre. */
  const reprendWeb = async () => { try { const DA = nativeDA(), r = DA && DA.takeWeb && await DA.takeWeb(), dt = Date.now() - (st.webAt || 0); delete st.webAt; const attendu = st.webState; delete st.webState; ls.set(st); if (r && r.accessToken && (!attendu || r.state === attendu) && dt >= 0 && dt < 15 * 60e3) garde(r.accessToken, Math.max(300, (+r.expiresIn || 3600) - 120) * 1000, "web"); } catch (e) { /* ancien plugin */ } };
  /* Identité de l'appli vue par Google (nom de paquet + empreinte SHA-1) : à recopier dans Google Cloud si Google refuse l'appli. */
  sy.appInfo = async () => { try { const DA = nativeDA(); return DA && DA.info ? await DA.info() : null; } catch (e) { return null; } };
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
    return garde(tk, 55 * 60e3, "native");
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
      /* Google laisse décocher la case « Drive » : sans ce droit rien ne marche, on le dit et on redemandera l'accord. */
      if (r.scope && r.scope.indexOf(SCOPE) < 0) { st.accord = 1; ls.set(st); return rej(new Error("scope")); }
      delete st.accord; res(garde(r.access_token, (r.expires_in || 3600) * 1000, "gis"));
    };
    client.error_callback = e => rej(new Error(e && e.type || "popup"));
    client.requestAccessToken(Object.assign({ prompt: st.accord || (interactive && !st.linked) ? "consent" : "" }, st.email ? { hint: st.email } : {}));
  });
  const api = async (url, opt = {}) => {
    const ac = typeof AbortController === "function" ? new AbortController() : null, tm = ac ? setTimeout(() => ac.abort(), 30e3) : 0;
    let r;
    try { r = await fetch(url, Object.assign({}, opt, ac ? { signal: ac.signal } : {}, { headers: Object.assign({ Authorization: "Bearer " + st.token }, opt.headers || {}) })); }
    catch (e) { throw new Error(ac && ac.signal.aborted ? "timeout" : "network"); }
    finally { clearTimeout(tm); }
    if (r.status === 401) {
      const vieux = st.token, DA = nativeDA(); st.token = ""; ls.set(st);
      if (DA && DA.clearToken && vieux) { try { await within(DA.clearToken({ token: vieux }), 5000); } catch (e) {} }
      throw new Error("auth");
    }
    if (r.status === 403) {
      let why = ""; try { why = JSON.stringify(await r.json()); } catch (e) {}
      if (/insufficient/i.test(why)) { st.accord = 1; st.token = ""; ls.set(st); throw new Error("scope"); }
      if (/accessNotConfigured|SERVICE_DISABLED/i.test(why)) throw new Error("config: Drive API");
      if (/storageQuota/i.test(why)) throw new Error("quota");
    }
    if (!r.ok) throw new Error("http " + r.status);
    return r;
  };
  const liste = async name => {
    const r = await api(`${API}?q=${encodeURIComponent(`name='${name}' and trashed=false`)}&fields=files(id,createdTime,modifiedTime)&orderBy=createdTime`), j = await r.json();
    /* Le plus ancien d'abord : tous les appareils choisissent donc le même fichier. */
    return (j.files || []).slice().sort((a, b) => (String(a.createdTime || "") < String(b.createdTime || "") ? -1 : 1)).map(f => f.id);
  };
  const findFile = async name => (await liste(name))[0] || "";
  /* 2.68 : avant d'écraser un Drive plus avancé que le résultat de la fusion (réinitialisation, copie abîmée…), on le garde dans un second fichier. */
  const keepRemote = async remote => {
    const body = JSON.stringify(Object.assign({ app: "abysse-academy", version: AA.VERSION, keptAt: Date.now() }, remote)), id = await findFile(BAK);
    if (id) { await api(`${UP}/${id}?uploadType=media`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body }); return; }
    const b = "ab" + Date.now(), meta = JSON.stringify({ name: BAK, mimeType: "application/json" });
    await api(`${UP}?uploadType=multipart&fields=id`, { method: "POST", headers: { "Content-Type": "multipart/related; boundary=" + b }, body: `--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n--${b}\r\nContent-Type: application/json\r\n\r\n${body}\r\n--${b}--` });
  };
  sy.mergeSafe = (local, remote) => AA.store.merge(local, remote);
  /* Lit toutes les copies du Drive et les réunit. Une copie illisible (abîmée, format inconnu) arrête tout : on n'écrase JAMAIS. */
  const pull = async souple => {
    const ids = await liste(FILE), illisibles = []; let o = null;
    for (const id of ids) {
      let txt = ""; try { txt = await (await api(`${API}/${id}?alt=media`)).text(); } catch (e) { if (/404/.test(e.message)) continue; throw e; }
      if (!txt.trim()) continue;
      const c = AA.store.parse(txt); if (!c) { if (souple) { illisibles.push(id); continue; } throw new Error("format"); }
      o = o ? AA.store.merge(o, c) : c;
    }
    return { ids, copie: o, illisibles };
  };
  const push = async id => {
    const body = AA.store.exportText(), at = AA.S.savedAt || 0, fin = () => { st.pushed = at; ls.set(st); };
    if (id) { try { await api(`${UP}/${id}?uploadType=media`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body }); return fin(); } catch (e) { if (!/404/.test(e.message)) throw e; } }
    const b = "aa" + Date.now(), meta = JSON.stringify({ name: FILE, mimeType: "application/json" });
    const multi = `--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n--${b}\r\nContent-Type: application/json\r\n\r\n${body}\r\n--${b}--`;
    await api(`${UP}?uploadType=multipart&fields=id`, { method: "POST", headers: { "Content-Type": "multipart/related; boundary=" + b }, body: multi }); fin();
  };
  /* Doublons, une fois leur contenu réuni ET renvoyé : à la corbeille (récupérables 30 jours), jamais effacés. */
  const range = async ids => { for (const id of ids) { try { await api(`${API}/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ trashed: true }) }); } catch (e) { /* à la prochaine synchro */ } } };

  /* Compte Google vu la dernière fois sur cet appareil : gardé même après « Déconnecter », pour repérer un changement de compte. */
  const compte = { get: () => { try { return localStorage.getItem(CPT) || ""; } catch (e) { return ""; } }, set: m => { try { if (m) localStorage.setItem(CPT, m); } catch (e) {} } };
  const vecu = o => !!(o && o.profile && o.profile.onboarded && ((o.xp || 0) > 0 || Object.keys(o.stats || {}).length));
  const nom = o => String(o.profile.name || "").trim().toLowerCase();
  /* Deux vraies progressions qui ne vont peut-être pas ensemble : autre compte, autre prénom, ou une réinitialisation que l'autre copie n'a pas vue. */
  const doute = (remote, autre) => vecu(AA.S) && vecu(remote) && (autre || (nom(remote) && nom(AA.S) && nom(remote) !== nom(AA.S)) || (remote.resetAt || 0) !== (AA.S.resetAt || 0));
  /* Ce que la dernière lecture a trouvé sur le Drive (pour comparer avant de remplacer). */
  sy.lu = null;
  const lecture = (remote, ill) => { sy.lu = { drive: remote ? AA.store.summary(remote) : null, ici: AA.store.summary(AA.S), illisible: !!(ill && ill.length), email: st.email || "" }; };
  const recu = univ => {
    if (AA.univers && univ !== JSON.stringify(AA.S.univers)) AA.univers._s = null;
    try { AA.v19 && AA.v19.resetTotals && AA.v19.resetTotals(); } catch (e) {}
    AA.store.write();
  };
  const fini = () => { st.last = Date.now(); st.err = ""; delete st.choix; ls.set(st); compte.set(st.email); };

  /* Remplacement voulu, dans un sens ou dans l'autre. La copie remplacée est toujours gardée d'abord : sans copie, on ne remplace pas. */
  const force = async mode => {
    const { ids, copie: remote, illisibles } = await pull(mode === "envoyer");
    if (mode === "envoyer") {
      if (remote) { try { await AA.store.snapshot("drive", remote); } catch (e) {} await keepRemote(remote); }
      AA.store.impose(remote && remote.resetAt); AA.store.save(true);
      const bons = ids.filter(i => illisibles.indexOf(i) < 0);
      await push(bons[0]); await range(bons.slice(1).concat(illisibles)); /* fichier abîmé : à la corbeille du Drive, jamais effacé */
    } else {
      if (!remote) throw new Error("vide");
      await AA.store.snapshot("force");
      const univ = JSON.stringify(AA.S.univers), m = AA.store.migrate(u.clone(remote)), at = AA.S.savedAt || 0;
      delete m.app; delete m.version; if (AA.i18n && AA.i18n.lang) m.profile.lang = AA.i18n.lang;
      m.savedAt = Math.max(at, remote.savedAt || 0); AA.store.adopt(m); recu(univ);
      st.pushed = AA.S.savedAt;
      if (ids.length > 1) { await push(ids[0]); await range(ids.slice(1)); }
    }
    fini();
  };

  /* Une passe : lire, réunir, écrire. Aucun « await » entre la fusion et l'adoption : une réponse donnée pendant la lecture n'est jamais perdue. */
  const passe = async mode => {
    if (!st.vu) { try { const r = await api("https://www.googleapis.com/drive/v3/about?fields=user(emailAddress)"), j = await r.json(); if (j.user && j.user.emailAddress) { st.email = j.user.emailAddress; st.vu = 1; ls.set(st); } } catch (e) { if (/auth|scope|network|timeout/.test(e.message)) throw e; /* sinon facultatif */ } }
    if (mode === "envoyer" || mode === "recevoir") return force(mode);
    const { ids, copie: remote, illisibles } = await pull(mode === "lire"), autre = !!(st.email && compte.get() && compte.get() !== st.email), premiere = !st.last || autre;
    if (mode === "lire") return lecture(remote, illisibles);
    if (premiere && mode !== "fusion" && remote && doute(remote, autre)) { lecture(remote); st.choix = 1; st.err = ""; ls.set(st); return "choix"; }
    let changed = false, pareil = false;
    if (remote) {
      const adopt = mode !== "fusion" && (remote.resetAt || 0) > (AA.S.resetAt || 0), forcee = remote.resetBy === "force", wasOnb = !!AA.S.profile.onboarded;
      if (adopt) { try { await AA.store.snapshot(forcee ? "force" : "reset"); } catch (e) {} if (AA.fx) AA.fx.toast(AA.t(forcee ? "rs.forceT" : "rs.remoteT"), AA.t(forcee ? "rs.forceS" : "rs.remoteS"), "refresh"); }
      try { await AA.store.snapshot("sync"); } catch (e) {}
      const avant = AA.store.empreinte(AA.S), univ = JSON.stringify(AA.S.univers);
      /* Appareil relié pour la première fois et moins avancé que le Drive : ses réglages tout neufs ne remplacent pas les vrais. */
      const local = premiere && (remote.xp || 0) >= (AA.S.xp || 0) ? Object.assign({}, AA.S, { savedAt: 0, pAt: 0 }) : AA.S;
      const m = (mode === "fusion" ? AA.store.reunit : AA.store.merge)(local, remote); m.profile.onboarded = sy.onbAfter(wasOnb, remote, adopt); if (AA.i18n && AA.i18n.lang) m.profile.lang = AA.i18n.lang;
      const apres = AA.store.empreinte(m); changed = avant !== apres; pareil = apres === AA.store.empreinte(remote);
      m.savedAt = Math.max(AA.S.savedAt || 0, remote.savedAt || 0); AA.store.adopt(m); recu(univ);
      if ((remote.xp || 0) > (AA.S.xp || 0)) { try { await keepRemote(remote); } catch (e) {} }
    }
    if (pareil && ids.length === 1) { st.pushed = AA.S.savedAt || 0; } else { await push(ids[0]); await range(ids.slice(1)); }
    fini();
    if (changed && AA.router) { AA.ui.applyTheme(); AA.a11y.apply(); redessine(); }
  };
  /* Nouvelles données reçues : on redessine seulement un écran calme. En plein quiz, combat ou saisie, l'écran suivant les montrera. */
  const calme = () => CALM.indexOf(String(location.hash || "").replace(/^#\/?/, "").split("/")[0]) >= 0;
  const redessine = () => { const a = document.activeElement; if (calme() && !(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) AA.router.refresh(); else if (AA.ui.hud) AA.ui.hud(); };

  /* Synchronisation complète. interactive : l'utilisateur a touché un bouton (fenêtre Google permise). */
  /* mode : rien = réunir ; "fusion" = réunir même en cas de doute ; "envoyer" / "recevoir" = remplacer ; "lire" = seulement comparer (sy.lu). */
  sy.now = (interactive, mode) => {
    if (busy) return mode ? busy.then(() => sy.now(interactive, mode)) : busy;
    if (!sy.possible() || !sy.clientId()) return Promise.resolve(false);
    busy = (async () => {
      emit(); let r;
      try {
        if (!sy.tokenOk()) { if (!interactive && !sy.canAuto()) return false; await token(interactive); }
        try { r = await passe(mode); }
        catch (e) {
          /* Jeton refusé avant l'heure : on l'oublie (Android en garde une copie), on en redemande un et on recommence une seule fois. */
          if (e.message !== "auth" || (!AA.native && !interactive)) throw e;
          await token(AA.native ? false : interactive); r = await passe(mode);
        }
        sy.arme();
        if (r === "choix") { if (interactive && AA.backup && AA.backup.choisir) setTimeout(AA.backup.choisir, 0); return false; }
        return true;
      } catch (e) {
        /* Synchro automatique qui a besoin d'un geste : pas d'erreur, la pastille « Reprendre » s'en charge. */
        if (!interactive && e.message === "auth") return false;
        st.err = nativeMsg(e); st.errAt = Date.now(); ls.set(st);
        return false;
      } finally { busy = null; emit(); }
    })();
    return busy;
  };
  sy.remplace = mode => sy.now(true, mode);
  sy.connect = () => sy.now(true);
  /* Après une synchro : l'accueil (prénom, niveau, plongées, objectif) n'est sauté que si l'une
     des deux copies l'a déjà fait. Une réinitialisation venue du Drive le redemande. (2.2.1) */
  sy.onbAfter = (wasOnb, remote, adopt) => { const r = !!(remote && remote.profile && remote.profile.onboarded); return adopt ? r : !!wasOnb || r; };
  /* Réinitialisation complète : jeton d'abord (fenêtre Google si besoin, pendant le geste
     de l'utilisateur), puis remise à zéro locale (reset), puis la copie du Drive est
     remplacée par le profil neuf et les doublons supprimés. Renvoie true si tout a réussi. */
  sy.wipe = async reset => {
    if (!sy.possible() || !sy.clientId()) { await reset(); return false; }
    if (!AA.reseau.on()) { await reset(); st.err = "network"; ls.set(st); emit(); return false; }
    try { if (!sy.tokenOk()) await token(true); } catch (e) { await reset(); st.err = e.message || "?"; ls.set(st); emit(); return false; }
    await reset();
    try {
      const ids = await liste(FILE);
      /* Rien sur le Drive (jamais de sauvegarde, ou déjà supprimée) : il n'y a rien à effacer, c'est une réussite. */
      if (ids.length) { for (const id of ids.slice(1)) { try { await api(`${API}/${id}`, { method: "DELETE" }); } catch (e) {} } await push(ids[0]); }
      fini(); emit(); return true;
    } catch (e) { st.err = e.message || "?"; ls.set(st); emit(); return false; }
  };
  /* Raison lisible d'un échec : "network", "blocked" (script Google bloqué), "cancel", "scope" (case Drive décochée), "config" (réglage Google Cloud), "timeout", "quota", "format" ou "other".
     L'ordre compte : « not reGIStered » a longtemps été pris pour une panne de réseau (« gis »), donc affiché « pas de connexion ». */
  sy.errKind = () => {
    const e = st.err || "";
    if (e === "format" || e === "quota" || e === "scope" || e === "vide") return e;
    if (/web: .*\bscope\b/.test(e)) return "scope";
    if (/not registered|28444|\[(10|16)\]|developer|reauth|no.?credential|not configured|invalid.*client|origin_mismatch|unauthorized|not set up|sha-?1|webclientid|noaccess|^config|^plugin|^init:/i.test(e)) return "config";
    if (/^(gis|.*web: .*\bgis)\b/i.test(e)) return AA.reseau.on() ? "blocked" : "network";
    if (/network|failed to fetch|unable to resolve|unreachable|\[7\]/i.test(e)) return "network";
    if (/timeout|timed out/i.test(e)) return "timeout";
    if (/\(cancel\)|fermée ou refusée|cancel|\[?12501\]?|popup|access_denied|consent|interaction|closed/i.test(e)) return "cancel";
    if (/oauth|unknown|config|plugin/i.test(e)) return "config";
    return "other";
  };
  sy.errClear = () => { st.err = ""; ls.set(st); emit(); };
  sy.disconnect = () => {
    /* On oublie le jeton de CET appareil. Pas de « revoke » : Google retirerait l'accès à tous les autres appareils aussi (jusqu'à la 2.74, déconnecter le PC coupait le téléphone). */
    try { const SL = nativeSL(); if (SL) SL.logout({ provider: "google" }).catch(() => {}); } catch (e) {}
    st = { clientId: st.clientId }; ls.set(st); client = null; emit();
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
  /* Synchro automatique : au démarrage, 10 s après une modification, en quittant l'appli, au retour dessus, et toutes les 5 min écran ouvert. */
  let tm = null, arme = false;
  sy.arme = () => {
    if (arme) return; arme = true;
    addEventListener("hashchange", () => setTimeout(checkBanner, 400)); sy.on(checkBanner); setTimeout(checkBanner, 3000);
    setInterval(() => { checkBanner(); if (sy.linked() && !document.hidden && sy.canAuto() && calme() && Date.now() - (st.last || 0) > 5 * 60e3) sy.now(false); }, 60e3);
    AA.store.onSave(fromSync => { if (fromSync === true || !sy.linked() || !sy.canAuto()) return; clearTimeout(tm); tm = setTimeout(() => sy.now(false), 10000); });
    document.addEventListener("visibilitychange", () => {
      if (!sy.linked()) return;
      if (document.hidden) { if (sy.canAuto() && sy.dirty()) { clearTimeout(tm); sy.now(false); } }
      else if (sy.canAuto() && Date.now() - (st.last || 0) > 60e3) sy.now(false);
      else checkBanner();
    });
  };
  sy.init = async () => {
    if (!sy.possible() || !sy.clientId()) return;
    if (AA.native) await reprendWeb();
    if (!sy.linked()) return;
    delete st.besoin; ls.set(st); /* un nouvel essai muet à chaque lancement */
    sy.arme(); if (sy.canAuto()) sy.now(false);
  };
})();
