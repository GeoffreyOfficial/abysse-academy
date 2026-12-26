/* =====================================================================
   Abysse Academy · sauvegarde, synchronisation et transfert
   1. Sauvegarde automatique sur l'appareil (localStorage + IndexedDB).
   2. Synchronisation Google Drive (js/core/sync.js) entre téléphone et PC : carte en
      tête d'écran, un seul état à la fois (à relier, à jour, en attente, en pause, hors
      ligne, erreur), les étapes pour l'autre appareil et le compte Google utilisé.
   3. Transfert sans compte : fichier ou lien/code à ouvrir sur l'autre appareil.
   4. Copies de secours quotidiennes (5 derniers jours).
   À l'import, on propose FUSIONNER (le meilleur des deux) ou REMPLACER.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, fx = AA.fx, ui = AA.ui, st = AA.store;
  const ago = ms => { if (!ms) return t("bk.never"); const s = Math.round((Date.now() - ms) / 1000); return s < 60 ? t("bk.now") : s < 3600 ? t("bk.min", { n: Math.round(s / 60) }) : s < 86400 ? t("bk.hour", { n: Math.round(s / 3600) }) : new Date(ms).toLocaleDateString(AA.i18n.locale); };
  /* Dernière sauvegarde « sûre » : fichier exporté (profile.backupAt) ou synchro Drive. Âge en jours, niveau ok/warn/bad. */
  const dayDiff = d => { const a = new Date(d + "T00:00:00"), b = new Date(u.today() + "T00:00:00"); return isNaN(a) ? null : Math.max(0, Math.round((b - a) / 864e5)); };
  AA.backupStatus = (S = AA.S, driveLast = 0) => {
    const f = S.profile && S.profile.backupAt ? dayDiff(S.profile.backupAt) : null, d = driveLast ? Math.max(0, Math.floor((Date.now() - driveLast) / 864e5)) : null;
    const days = f === null ? d : d === null ? f : Math.min(f, d);
    return { days, file: f, drive: d, level: days === null ? "bad" : days <= 7 ? "ok" : days <= 30 ? "warn" : "bad" };
  };
  const whenTxt = n => n === null ? t("bk.lastNever") : n === 0 ? t("bk.lastToday") : t("bk.lastDays", { n });
  const lastCard = () => { const i = AA.backupStatus(AA.S, AA.sync.status().last), ic = i.level === "ok" ? "ok" : "warn";
    return `<section class="card" id="lastbk" data-level="${i.level}"><div class="row" style="gap:var(--sp-3);flex-wrap:nowrap"><span class="medal ${ic}">${AA.icon(i.level === "ok" ? "shield" : "save")}</span><div class="grow"><h3>${t("bk.lastT")} : ${whenTxt(i.days)}</h3><p class="small muted" style="margin:2px 0 0">${t(i.level === "ok" ? "bk.lastOk" : "bk.lastOld")}</p></div></div></section>`; };
  const appUrl = () => !AA.native && /^https?:/.test(location.href) && !(window.claude && window.claude.use) ? location.href.split("#")[0] : "https://geoffreyofficial.github.io/abysse-academy/";

  /* Fenêtre de choix avant d'importer : comparaison des deux sauvegardes. */
  function askImport(o, msg) {
    const a = st.summary(AA.S), b = st.summary(o), row = (k, x, y) => `<tr><td>${k}</td><td class="mono">${x}</td><td class="mono">${y}</td></tr>`;
    const close = ui.sheet(`<div class="stack"><h3>${t("bk.importT")}</h3>
      <div class="tbl"><table><tr><th></th><th>${t("bk.here")}</th><th>${t("bk.there")}</th></tr>
        ${row("XP", a.xp, b.xp)}${row(t("bk.themes"), a.themes, b.themes)}${row(t("bk.answers"), a.answers, b.answers)}${row(t("bk.saved"), a.saved ? a.saved.toLocaleString(AA.i18n.locale) : "—", b.saved ? b.saved.toLocaleString(AA.i18n.locale) : "—")}</table></div>
      <button class="btn block" id="imerge">${AA.icon("transfer")} ${t("bk.merge")}</button><p class="xs muted" style="margin:-6px 0 0">${t("bk.mergeS")}</p>
      <button class="btn ghost block" id="ireplace">${t("bk.replace")}</button></div>`, t("bk.importT"));
    const done = async mode => { try { await st.snapshot("import"); } catch (e) {} AA.S = mode === "merge" ? st.merge(AA.S, o) : o; AA.S.profile.onboarded = true; st.save(true); AA.ui.applyTheme(); AA.a11y.apply(); AA.game.checkBadges(); close(); fx.sfx.up(); msg && msg(t("set.restored", { xp: AA.S.xp })); AA.router.refresh(); };
    u.$("#imerge").onclick = () => done("merge"); u.$("#ireplace").onclick = () => done("replace");
  }
  AA.backup = { askImport };

  AA.view("backup", {
    tab: "profile", depth: 4,
    render(el) {
      const S = AA.S, sy = AA.sync.status();
      el.innerHTML = `${ui.head(t("bk.title"), "settings")}
        <section class="card" id="drive"><div class="row" style="gap:var(--sp-3);flex-wrap:nowrap"><span class="medal">${AA.icon("transfer")}</span><div class="grow"><h3>${t("bk.driveT")}</h3><p class="small muted" style="margin:2px 0 0">${t("bk.driveS")}</p></div></div>
          <div id="drivebox" style="margin-top:var(--sp-3)"></div></section>
        <div style="margin-top:var(--sp-4)">${lastCard()}</div>
        <section class="card" style="margin-top:var(--sp-4)"><div class="row" style="gap:var(--sp-3);flex-wrap:nowrap"><span class="medal ok">${AA.icon("save")}</span><div class="grow"><h3>${t("bk.autoT")}</h3><p class="small muted" style="margin:2px 0 0">${t("bk.autoS", { when: ago(S.savedAt) })}</p></div></div>
          <p class="xs muted" id="persist"></p>
          ${AA.native ? `<details id="androidbk"><summary class="small"><b>${t("bk.andT")}</b></summary><p class="small muted">${t("bk.andS")}</p>
          <ul class="small" style="margin:var(--sp-3) 0 0;padding-left:1.2em"><li>${t("bk.and1")}</li><li>${t("bk.and2")}</li><li>${t("bk.and3")}</li></ul>
          <p class="xs muted" style="margin-bottom:0">${t("bk.andLimit")}</p></details>` : ""}</section>

        <section class="card" style="margin-top:var(--sp-4)"><h3>${t("bk.sendT")}</h3><p class="small muted">${t("bk.sendS")}</p>
          <div class="stack"><button class="btn block" id="sendfile">${AA.icon("share")} ${t("bk.sendFile")}</button>
          <button class="btn ghost block" id="sendlink">${AA.icon("transfer")} ${t("bk.sendLink")}</button>
          <textarea class="input mono xs" id="linkbox" rows="3" readonly hidden></textarea></div></section>

        <section class="card" style="margin-top:var(--sp-4)"><h3>${t("bk.recvT")}</h3><p class="small muted">${t("bk.recvS")}</p>
          <div class="stack"><label class="btn ghost block" for="imp">${AA.icon("upload")} ${t("set.import")}</label><input type="file" id="imp" accept=".json,application/json,text/plain" hidden>
          <textarea class="input mono xs" id="pastebox" rows="3" placeholder="${t("bk.pastePh")}"></textarea><button class="btn ghost block" id="paste">${t("set.restore")}</button></div></section>

        <section class="card" style="margin-top:var(--sp-4)"><h3>${t("bk.snapT")}</h3><p class="small muted">${t("bk.snapS")}</p><div id="snaps" class="stack"></div></section>
        <p class="small center" id="bkmsg" role="status" style="margin-top:var(--sp-4)"></p>`;
      const msg = s => { const m = u.$("#bkmsg"); if (m) m.textContent = s; };

      /* Stockage durable */
      if (navigator.storage && navigator.storage.persisted) navigator.storage.persisted().then(p => { const e = u.$("#persist"); if (e) e.textContent = p ? t("bk.persistOk") : AA.native || (AA.pwa && AA.pwa.installedKind()) ? "" : t("bk.persistNo"); }).catch(() => {});

      /* Google Drive */
      /* Erreur Drive visible juste sous le bouton, avec son code (2.43.1) : liée ou non, plus jamais silencieuse. */
      const errBlock = s => { if (!s.err) return ""; const k = AA.sync.errKind();
        return `<div class="callout trap" id="driveerr" role="alert"><span class="eyebrow">${t(k === "network" ? "bk.errNetT" : "bk.errT")}</span>${t({ cancel: "bk.err_cancel", timeout: "bk.err_timeout", network: "bk.err_network", config: "bk.err_config", format: "bk.err_format", scope: "bk.err_scope", blocked: "bk.err_blocked", quota: "bk.err_quota" }[k] || "bk.err_other")}
          ${s.native && (k === "config" || k === "cancel") ? `<div id="appinfo"></div>` : ""}<details class="xs"><summary class="muted">${t("bk.errCode")}</summary><code style="overflow-wrap:anywhere">${u.esc(s.err)}</code></details></div>`; };
      /* Un seul état affiché, du plus gênant au plus normal. */
      const state = s => s.busy ? ["", "refresh", "bk.syncing"] : !AA.reseau.on() ? ["warn", "offline", "bk.stOff"] : s.err ? ["warn", "info", "bk.driveErr"] : s.stale ? ["warn", "info", "bk.driveStale"] : s.dirty ? ["", "refresh", "bk.stWait"] : ["ok", "check", "bk.driveOn"];
      /* L'autre appareil : trois étapes, avec l'adresse à s'envoyer et le compte à choisir. */
      const site = "https://geoffreyofficial.github.io/abysse-academy/";
      const other = s => `<details class="syn-other" id="other" ${s.last && Date.now() - s.last < 6e5 ? "open" : ""}><summary><b>${t(s.native ? "bk.otherPcT" : "bk.otherT")}</b></summary>
        <ol class="small"><li>${t(s.native ? "bk.otherPc1" : "bk.other1")} <a href="${site}" target="_blank" rel="noopener" style="overflow-wrap:anywhere">${site.replace("https://", "")}</a></li><li>${t("bk.other2")}</li><li>${s.email ? t("bk.other3m", { m: `<b style="overflow-wrap:anywhere">${u.esc(s.email)}</b>` }) : t("bk.other3")}</li></ol>
        <button class="btn ghost sm" id="sendsite">${AA.icon("share")} ${t("bk.sendSite")}</button></details>`;
      const run = async first => {
        AA.sync.errClear(); msg(t("bk.syncing")); const ok = await (first ? AA.sync.connect() : AA.sync.now(true));
        msg(ok ? t("bk.syncOk", { xp: AA.S.xp }) : ""); if (ok) fx.sfx.up(); drive();
        const e = u.$("#driveerr"); if (e && e.scrollIntoView) e.scrollIntoView({ block: "center" });
      };
      const drive = () => {
        const s = AA.sync.status(), box = u.$("#drivebox"); if (!box) return;
        if (!s.possible) { box.innerHTML = `<p class="callout"><span class="eyebrow">${t("bk.driveHere")}</span>${t("bk.driveOnly")} <a href="${appUrl()}" target="_blank" rel="noopener">${u.esc(appUrl().replace(/^https:\/\//, ""))}</a></p>`; return; }
        const [cls, ic, key] = state(s), wasOpen = u.$("#other") && u.$("#other").open;
        box.innerHTML = s.linked
          ? `<div class="stack" style="gap:6px"><span class="chip ${cls}" id="dstate" role="status" style="align-self:flex-start">${AA.icon(ic)} ${t(key)}</span>
             <p class="small" style="margin:0">${t("bk.driveLast", { when: ago(s.last) })}${s.email ? `<br><span class="muted" style="overflow-wrap:anywhere">${t("bk.account", { m: u.esc(s.email) })}</span>` : ""}</p>
             ${s.stale && !s.err ? `<p class="small muted" style="margin:0">${t("bk.staleS")}</p>` : ""}</div>
             ${errBlock(s)}
             <button class="btn block" id="dsync" style="margin-top:var(--sp-3)" ${s.busy ? "disabled" : ""}>${AA.icon("refresh")} ${t(s.busy ? "bk.syncing" : s.stale ? "bk.resume" : "bk.syncNow")}</button>
             ${other(s)}<button class="linkbtn small" id="doff">${t("bk.driveOff")}</button>`
          : `<button class="btn block" id="don" ${s.hasId && !s.busy ? "" : "disabled"}>${AA.icon("transfer")} ${s.busy ? t("bk.syncing") : t("bk.driveConnect")}</button>
             ${s.busy && s.native ? `<p class="small muted center">${t("bk.browserS")}</p>` : ""}${errBlock(s)}
             <p class="xs muted">${t("bk.drivePriv")}</p>`;
        box.innerHTML += `<details class="xs" style="margin-top:var(--sp-3)"><summary class="muted">${t("bk.advanced")}</summary><label class="xs muted" for="cid">${t("bk.clientId")}</label><input class="input mono xs" id="cid" value="${u.esc(AA.sync.clientId())}" spellcheck="false"><p class="xs muted">${t("bk.clientIdS")}</p></details>`;
        if (wasOpen) u.$("#other").open = true;
        const on = u.$("#don"); if (on) on.onclick = () => run(true);
        const sn = u.$("#dsync"); if (sn) sn.onclick = () => run(false);
        const of = u.$("#doff"); if (of) of.onclick = () => ui.confirm(t("bk.driveOffQ"), t("bk.driveOff"), () => { AA.sync.disconnect(); drive(); });
        const ss = u.$("#sendsite"); if (ss) ss.onclick = async () => {
          const link = site + "#/backup";
          if (navigator.share && matchMedia("(pointer:coarse)").matches) { try { await navigator.share({ title: t("app.name"), text: t("bk.siteText"), url: link }); return; } catch (e) { if (e && e.name === "AbortError") return; } }
          try { await navigator.clipboard.writeText(link); fx.toast(t("bk.siteCopied"), link, "check"); } catch (e) { fx.toast(t("bk.siteText"), link, "info"); }
        };
        const ai = u.$("#appinfo"); if (ai) AA.sync.appInfo().then(i => { if (i && i.sha1 && ai.isConnected) ai.innerHTML = `<details class="xs"><summary class="muted">${t("bk.infoT")}</summary><p>${t("bk.infoS")}</p><code style="overflow-wrap:anywhere">${u.esc(i.package)}<br>${u.esc(i.sha1)}</code></details>`; });
        u.$("#cid").onchange = e => { AA.sync.setClientId(e.target.value); drive(); };
      };
      drive();
      if (!AA.backup.wired) { AA.backup.wired = true; const maj = () => { if (AA.router.name === "backup" && AA.backup.redraw) AA.backup.redraw(); }; AA.sync.on(maj); AA.reseau.ecoute(maj); }
      AA.backup.redraw = drive;

      const refreshLast = () => { const c = u.$("#lastbk"); if (c) c.outerHTML = lastCard(); };
      /* Envoyer */
      const fname = "abysse-academy-" + (S.profile.name ? S.profile.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" : "") + u.today() + ".json";
      u.$("#sendfile").onclick = async () => {
        const txt = st.exportText(); S.profile.backupAt = u.today(); st.save(); refreshLast();
        try {
          const f = new File([txt], fname, { type: "application/json" });
          if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: t("app.name") }); msg(t("bk.shared")); return; }
        } catch (e) { if (e && e.name === "AbortError") return; }
        AA.pwa.saveFile(fname, txt, msg);
      };
      u.$("#sendlink").onclick = async () => {
        const code = await st.toCodeAsync(), link = appUrl() + "#/import/" + code, box = u.$("#linkbox");
        box.hidden = false; box.value = link; box.select();
        if (navigator.share && matchMedia("(pointer:coarse)").matches) { try { await navigator.share({ title: t("app.name"), text: t("bk.linkText"), url: link }); msg(t("bk.shared")); return; } catch (e) { if (e && e.name === "AbortError") return; } }
        if (navigator.clipboard) navigator.clipboard.writeText(link).then(() => msg(t("bk.linkCopied", { n: Math.round(link.length / 100) / 10 })), () => msg(t("set.selectCopy"))); else msg(t("set.selectCopy"));
      };
      /* Recevoir */
      u.$("#imp").onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = async () => { const o = st.parse(r.result) || await st.fromCodeAsync(r.result); o ? askImport(o, msg) : msg(t("set.invalid")); }; r.readAsText(f); e.target.value = ""; };
      u.$("#paste").onclick = async () => { const v = u.$("#pastebox").value.trim(); if (!v) return; const o = st.parse(v) || await st.fromCodeAsync(v); o ? askImport(o, msg) : msg(t("set.invalid")); };
      /* Copies de secours */
      st.snapshots().then(list => {
        const box = u.$("#snaps"); if (!box) return;
        box.innerHTML = list.length ? list.map(s => `<div class="dq"><span class="ck">${AA.icon("calendar")}</span><span><b class="small">${s.kind ? ({ reset: t("bk.snap_reset"), sync: t("bk.snap_sync"), restore: t("bk.snap_restore"), import: t("bk.snap_import") }[s.kind] || "") + " · " : ""}${s.date}</b><span class="xs muted"> · ${s.xp} XP</span></span><button class="btn ghost sm" data-snap="${s.key}">${t("bk.restore")}</button></div>`).join("") : `<p class="xs muted">${t("bk.noSnap")}</p>`;
        u.on(box, "click", "[data-snap]", (e, b) => ui.confirm(t("bk.restoreQ"), t("bk.restore"), async () => { if (await st.restoreSnapshot(b.dataset.snap)) { msg(t("set.restored", { xp: AA.S.xp })); AA.ui.applyTheme(); AA.router.refresh(); } }));
      }).catch(() => {});
    }
  });

  /* Lien de transfert : #/import/<code> → on demande quoi faire. */
  AA.view("import", {
    tab: "profile",
    render(el, args) {
      const code = args.join("/");
      el.innerHTML = ui.head(t("bk.importT"), "home") + `<section class="card center"><p>${t("bk.reading")}</p></section>`;
      st.fromCodeAsync(code).then(o => {
        history.replaceState(null, "", "#/backup");
        if (!o) { el.innerHTML = ui.head(t("bk.importT"), "home") + ui.empty("info", t("set.invalid"), t("bk.badLink")); return; }
        AA.router.go("backup", undefined, true);
        setTimeout(() => askImport(o, s => fx.toast(s, "", "check")), 200);
      });
    }
  });
})();
