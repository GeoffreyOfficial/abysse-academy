/* =====================================================================
   Abysse Academy · aide, orientation, sources et signalements
   - AA.help(clé) : fiche d'explication (contenu dans content/fr/help.js).
   - AA.helpBtn(clé) : petit bouton « ? » à placer à côté d'un titre.
   - AA.goTo(cible) : ouvre un écran ou lance une action (quiz du jour…).
   - AA.game.questGo(test) : où aller pour faire une quête.
   - AA.ui.intro(clé) : bandeau « Comment ça marche » au premier passage.
   - AA.report(cible) : signaler un problème sur un cours ou une question.
     Les signalements (S.reports) s'exportent en JSON depuis « Mes signalements ».
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, G = AA.game, C = AA.content, ui = AA.ui;
  const fx = () => AA.fx;

  /* ---------- Aller quelque part ---------- */
  AA.goTo = go => {
    if (!go) return;
    const Q = AA.quiz;
    const acts = {
      daily: () => Q.daily(), five: () => Q.five(), errors: () => Q.errors(), apnee: () => Q.apnee(),
      stale: () => { if (G.staleList().length) Q.stale(); else { const m = oldest(); AA.router.go(m ? "lesson/" + m.id : "map"); } },
      next: () => { const m = G.nextModule(); AA.router.go(m ? "lesson/" + m.id : "map"); },
      examquick: () => Q.exam(false), examfull: () => Q.exam(true), srs: () => Q.srs()
    };
    if (typeof go === "function") return go();
    if (acts[go]) return acts[go]();
    AA.router.go(go);
  };
  const oldest = () => C.modules.filter(m => G.stars(m.id) >= 1 && G.inPlay(m)).sort((a, b) => (G.lastSeen(a.id) || "").localeCompare(G.lastSeen(b.id) || ""))[0];

  /* Quête → action. Renvoie [cible, libellé] ou null. */
  G.questGo = c => {
    if (!c) return null;
    const next = () => { const m = G.nextModule(); return m ? "lesson/" + m.id : "map"; };
    const DAY = { ans: "daily", ok: "daily", flash: "flash", scen: "scen", apnee: "apnee", read: "next", five: "five", sim: "sim", calc: "calc" };
    switch (c.k) {
      case "day": return DAY[c.f] || "daily";
      case "dailyDone": case "combo": case "streak": case "level": case "xp": case "answers": case "accuracy": case "daily": return "daily";
      case "keepToday": case "keep": return "stale";
      case "stars": return c.m ? "lesson/" + c.m : next();
      case "modulesDone": case "perfect": case "read": return "next";
      case "deep": { const m = G.nextModule(); return m ? "lesson/" + m.id + "/approfondir" : "map"; }
      case "validated": { const m = G.nextModule(); return m ? "lesson/" + m.id + "/moniteur" : "map"; }
      case "worldStars": case "noStale": return "map/" + c.w;
      case "scen": case "scenAll": return "scen";
      case "table": return "tables";
      case "exam": return c.full ? "examfull" : "examquick";
      case "apnee": return "apnee";
      case "rescued": return "errors";
      case "flash": case "boxes": return "flash";
      case "sim": return "sim";
      case "duel": return "club";
      case "boss": return "boss/" + c.w;
      case "bossAny": return "train";
      case "story": return c.id ? "story/" + c.id : "story";
      case "five": return "five";
      case "gloss": return "glossary";
      case "aqua": return "aquarium";
      case "chapter": return "quests";
      default: return null;
    }
  };

  /* ---------- Fiches d'aide ---------- */
  AA.help = key => {
    const h = (C.help || {})[key]; if (!h) return;
    const close = ui.sheet(`<div class="help-sheet stack"><div class="help-ic">${AA.icon(h.ic || "info")}</div><h3>${u.esc(h.t)}</h3><div class="prose">${h.html}</div>
      ${h.go ? `<button class="btn block" data-hgo>${AA.icon("next")} ${u.esc(h.goL || t("help.go"))}</button>` : ""}
      <button class="btn ghost block" data-no>${t("help.ok")}</button></div>`, h.t);
    const b = u.$("[data-hgo]"); if (b) b.onclick = () => { close(); AA.goTo(h.go); };
    if (AA.gloss && AA.gloss.link) { const p = u.$(".help-sheet .prose"); if (p) try { AA.gloss.link(p); } catch (e) {} }
  };
  AA.helpBtn = (key, extra) => `<button class="helpbtn ${extra || ""}" data-help="${key}" aria-label="${t("help.what")} ${u.esc(((C.help || {})[key] || {}).t || "")}">?</button>`;
  document.addEventListener("click", e => { const b = e.target.closest("[data-help]"); if (!b) return; e.preventDefault(); e.stopPropagation(); fx() && fx().sfx.tap(); AA.help(b.dataset.help); }, true);

  /* Bandeau d'explication au premier passage sur un écran (fermable, « ? » pour le revoir). */
  ui.intro = key => {
    const h = (C.help || {})[key], seen = AA.S.introSeen || {}; if (!h || seen[key]) return "";
    return `<div class="intro-card" data-intro="${key}"><span class="help-ic sm">${AA.icon(h.ic || "info")}</span><div class="grow"><b>${t("help.first")} ${u.esc(h.t)}</b><span class="small">${firstPara(h.html)}</span>
      <div class="row"><button class="btn sm" data-help="${key}">${t("help.more")}</button><button class="btn ghost sm" data-introok="${key}">${t("help.gotIt")}</button></div></div></div>`;
  };
  const firstPara = html => { const m = /<p>([\s\S]*?)<\/p>/.exec(html); return m ? m[1] : ""; };
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-introok]"); if (!b) return;
    const S = AA.S; S.introSeen = S.introSeen || {}; S.introSeen[b.dataset.introok] = 1; AA.store.save();
    const c = b.closest(".intro-card"); if (c) { c.classList.add("bye"); setTimeout(() => c.remove(), 250); }
  });

  /* ---------- Compteurs du haut : flamme, éclair, compte à rebours ---------- */
  AA.hudSheet = kind => {
    const S = AA.S, lv = G.levelOf(S.xp), st = G.streak();
    if (kind === "xp") {
      const close = ui.sheet(`<div class="help-sheet stack"><div class="help-ic gold">${AA.icon("bolt")}</div><h3>${t("hud.xpT", { xp: S.xp })}</h3>
        <p>${t("hud.xpLvl", { l: lv.l, rank: u.esc(lv.rank) })}</p>${ui.bar(lv.into / lv.need, "var(--gold)")}<p class="small muted">${t("prof.toNext", { n: lv.need - lv.into })}${lv.nextRank ? " · " + t("hud.nextRank", { l: lv.nextRank }) : ""}</p>
        <div class="prose">${C.help.xp.html}</div><button class="btn block" data-hx="daily">${AA.icon("play")} ${t("hud.earn")}</button><a class="btn ghost block" href="#/profile">${t("hud.seeProfile")}</a></div>`, t("help.what"));
      u.$("[data-hx]").onclick = () => { close(); AA.tutor ? AA.tutor.session() : AA.goTo("daily"); };
    } else if (kind === "streak") {
      const days = new Set(S.days || []), cells = Array.from({ length: 14 }, (_, i) => u.addDays(i - 13));
      const doneToday = days.has(u.today());
      const close = ui.sheet(`<div class="help-sheet stack"><div class="help-ic fire">${AA.icon("flame")}</div><h3>${t("hud.streakT", { n: st })}</h3>
        <p>${doneToday ? t("hud.streakOk") : t("hud.streakTodo")}</p>
        <div class="streak-cal" aria-label="${t("hud.last14")}">${cells.map(d => `<i class="${days.has(d) ? "on" : ""} ${d === u.today() ? "today" : ""}" title="${d}"></i>`).join("")}</div><p class="xs muted center">${t("hud.last14")}</p>
        <div class="prose">${C.help.streak.html}</div>${doneToday ? "" : `<button class="btn block" data-hx>${AA.icon("play")} ${t("hud.keep")}</button>`}</div>`, t("help.what"));
      const b = u.$("[data-hx]"); if (b) b.onclick = () => { close(); AA.tutor ? AA.tutor.session() : AA.goTo("five"); };
    } else AA.help(kind);
  };

  /* ---------- Signaler un problème ---------- */
  /* Réglages d'envoi, à un seul endroit. Pas de serveur : le signalement est gardé sur l'appareil puis envoyé par
     partage (Web Share), e-mail (si email est renseigné) ou copie. handled = questions déjà corrigées
     { "n2-12": "2.49.0" } : la liste « Mes signalements » affiche alors « Corrigé ». */
  AA.REPORT = AA.REPORT || { email: "", endpoint: "https://abysse-signalements.abysse-academy.workers.dev", repo: "geoffreyofficial/abysse-academy", handled: {} };
  const KINDS_Q = ["wrong", "unclear", "hard", "disputed", "typo", "other"];
  const KINDS_L = ["wrong", "unclear", "source", "typo", "idea", "other"];
  /* Fichier(s) à corriger : le cours de base, et son complément « deep-* » (1.5) s'il existe. */
  const DEEP = { n3: "deep-n3", n4: "deep-n4", e2: "deep-n4", nitrox: "deep-n4", rifap: "deep-rifap-e1", e1: "deep-rifap-e1", n1: "deep-rifap-e1", decouverte: "deep-rifap-e1" };
  const APN = { "ap-init": "apnee-init", "ap-a1": "apnee-a1", "ap-a2": "apnee-a2", "ap-rifaa": "apnee-rifaa", "ap-a3": "apnee-a3", "ap-a4": "apnee-a4" };
  const fileOf = (world, gen) => APN[world] ? "content/fr/apnee/" + APN[world] + ".js" + (gen ? " (générateur " + gen + ")" : "") : gen ? "content/fr/generators*.js ou deep-*.js (générateur " + gen + ")" : "content/fr/" + ({ nitrox: "n4", e2: "n4" }[world] || world) + ".js" + (DEEP[world] ? " + content/fr/" + DEEP[world] + ".js" : "");
  const lang = () => (AA.i18n && AA.i18n.lang) || "fr";
  /* Bonne réponse en texte, quel que soit le type de question. */
  const correctOf = q => q.type === "order" && Array.isArray(q.steps) ? q.steps.map(g => Array.isArray(g) ? g.join(" + ") : g).join(" → ")
    : q.type === "multi" && Array.isArray(q.opts) ? (q.ok || []).map(i => q.opts[i]).join(" + ") : (q.c || [])[q.a];
  /* cible : { type: "lesson", m, tab } ou { type: "question", q, given, mode } (given = réponse donnée, en texte brut) */
  AA.report = (target, opt) => {
    opt = opt || {};
    const isQ = target.type === "question" || target.type === "step", KINDS = isQ ? KINDS_Q : KINDS_L;
    const o = { kind: opt.kind || "wrong", note: opt.note || "", by: opt.by != null ? opt.by : ((AA.S.profile && AA.S.profile.name) || "") };
    let label = "", ref = "", text = "", world = "", gen = "", extra = {};
    if (target.type === "step") {
      const m = C.byId[target.m] || null; world = m ? m.world : target.world || ""; ref = target.ref; label = target.label || t("rep.onS", { s: "" });
      text = target.text || "";
      extra = { qid: "", q: target.qtext || "", given: target.given || "", correct: target.correct || "", course: m ? m.title : "", mod: target.m || "", mode: target.mode || "", lang: lang() };
      if (target.file) extra.fileHint = target.file;
    } else if (isQ) {
      const q = target.q, m = C.byId[q.m]; world = m ? m.world : ""; gen = q.gen || "";
      ref = q.gen ? "gen:" + q.gen : q.id; label = t("rep.onQ", { m: m ? m.title : "" });
      const good = correctOf(q);
      text = q.q + "\n" + (q.type === "order" || q.type === "multi" ? "✓ " + good : q.c.map((c, i) => (i === q.a ? "✓ " : "· ") + c).join("\n")) + "\n→ " + q.e;
      extra = { qid: q.gen ? "" : q.id || "", q: q.q, given: target.given == null ? "" : String(target.given), correct: String(good == null ? "" : good), course: m ? m.title : "", mod: q.m || "", mode: target.mode || "", lang: lang() };
    } else {
      const m = C.byId[target.m]; world = m.world; ref = m.id + (target.tab ? "/" + target.tab : ""); label = t("rep.onL", { m: m.title, tab: t("lesson.tab." + (target.tab || "essentiel")) });
      text = m.title; extra = { course: m.title, mod: m.id, lang: lang(), quote: target.quote || "", sec: target.sec || "" };
    }
    const body = () => `<p class="eyebrow">${t("rep.title")}</p><h3>${u.esc(label)}</h3>${target.quote ? `<blockquote class="rep-quote"><span class="xs muted">${t("rep.quote")}${target.sec ? " · " + u.esc(target.sec) : ""}</span><br>${u.esc(target.quote.slice(0, 300))}</blockquote>` : ""}
      <p class="small muted" style="margin:0">${t("rep.why")}</p>
      <div class="chips-wrap rep-kinds">${KINDS.map(k => `<button class="chip ${o.kind === k ? "on" : ""}" data-rk="${k}" aria-pressed="${o.kind === k}">${t("rep.k." + k)}</button>`).join("")}</div>
      <div class="field"><label for="repn">${t("rep.noteQ")}</label><textarea class="input" id="repn" rows="3" maxlength="1500" placeholder="${t("rep.notePh")}">${u.esc(o.note || "")}</textarea></div>
      <div class="field"><label for="repby">${t("rep.byQ")}</label><input class="input" id="repby" maxlength="40" autocomplete="nickname" value="${u.esc(o.by)}" placeholder="${t("rep.byPh")}"><p class="xs muted" style="margin:.25rem 0 0">${t("rep.byHint")}</p></div>
      <button class="btn block" id="repok">${AA.icon("flag")} ${t("rep.send")}</button><p class="xs muted center">${t("rep.where")}</p>`;
    const close = ui.sheet(`<div class="stack rep-sheet" id="repbody">${body()}</div>`, t("rep.title"));
    const wire = () => {
      u.$$("#repbody [data-rk]").forEach(b => b.onclick = () => { o.note = u.$("#repn").value; o.by = u.$("#repby").value; o.kind = b.dataset.rk; u.$("#repbody").innerHTML = body(); wire(); });
      u.$("#repok").onclick = () => {
        const S = AA.S; S.reports = S.reports || [];
        const r = Object.assign({ id: Date.now().toString(36), d: u.today(), v: AA.VERSION, kind: o.kind, type: target.type, ref, world, file: extra.fileHint || fileOf(world, gen), label, text, note: u.$("#repn").value.trim(), by: u.$("#repby").value.trim().slice(0, 40), status: "new", univers: (world && AA.univers) ? AA.univers.ofWorld(world) : (AA.univers ? AA.univers.current() : "bouteille") }, extra);
        r.h = hashOf(r); if (opt.replace) S.reports = S.reports.filter(x => x.id !== opt.replace);
        S.reports.push(r); AA.store.save(); fx().sfx.up(); if (opt.replace) AA.router.refresh();
        const sendView = () => {
          u.$("#repbody").innerHTML = `<div class="rep-done center" role="status"><div class="rep-done-ic">${AA.icon("check")}</div><h3>${t("rep.okT")}</h3><p class="muted">${t("rep.okQ")}</p>
            <button class="btn block" id="repnow">${AA.icon("upload")} ${t("rep.sendTeam")}</button>
            <button class="btn ghost block" id="replater">${t("rep.later")}</button><p class="small" id="repmsg2" role="status"></p></div>`;
          u.$("#replater").onclick = () => { close(); fx().toast(t("rep.okT"), t("rep.okS", { n: pending().length }), "flag", () => AA.router.go("reports")); };
          u.$("#repnow").onclick = async () => {
            if (!u.$("#repbody")) return;
            u.$("#repbody").innerHTML = `<div class="rep-done center" role="status"><div class="rep-spin" aria-hidden="true"></div><h3>${t("rep.sending")}</h3><p class="small muted" id="repmsg2">${t("rep.sendingS")}</p></div>`;
            const res = await sendReports([r]);
            if (!u.$("#repbody")) { if (res.text) fx().toast(res.k === "ok" ? t("rep.sentT") : t("rep.failT"), res.text, "flag", () => AA.router.go("reports")); return; }   /* fenêtre fermée pendant l'envoi */
            if (!res.text) { sendView(); return; }
            if (res.k === "ok") {
              u.$("#repbody").innerHTML = `<div class="rep-done center" role="status"><div class="rep-done-ic">${AA.icon("check")}</div><h3>${t("rep.sentT")}</h3><p class="muted" id="repmsg2">${res.text}</p>
                <button class="btn block" id="repsee">${t("rep.follow")}</button><button class="btn ghost block" id="repclose">${t("rep.close")}</button></div>`;
              u.$("#repsee").onclick = () => { close(); AA.router.go("reports"); }; u.$("#repclose").onclick = close;
            } else {
              u.$("#repbody").innerHTML = `<div class="rep-done center" role="alert"><div class="rep-done-ic warn">${AA.icon("refresh")}</div><h3>${t("rep.failT")}</h3><p class="muted" id="repmsg2">${res.text}</p>
                <button class="btn block" id="repretry">${AA.icon("refresh")} ${t("rep.retry")}</button><button class="btn ghost block" id="replater">${t("rep.later")}</button></div>`;
              u.$("#repretry").onclick = () => { r.status = "new"; sendView(); u.$("#repnow").click(); };
              u.$("#replater").onclick = () => { close(); AA.router.go("reports"); };
            }
          };
        };
        sendView();
      };
    };
    wire();
  };
  AA.reportBtn = (attrs, cls) => `<button class="linkbtn rep-btn ${cls || ""}" ${attrs}>${AA.icon("flag")} ${t("rep.btn")}</button>`;

  const pending = () => (AA.S.reports || []).filter(r => r.status !== "sent");
  const handledIn = r => (r.fix && r.fix.s === "closed" && r.fix.q && r.fix.f) || (r.qid && AA.REPORT.handled && AA.REPORT.handled[r.qid]);
  /* Boucle de retour : le Worker dit si l'issue d'un signalement envoyé est fermée (GET /status). Fermée + « fondé » = « Corrigé »,
     fermée sans « fondé » = « Examiné ». Un signalement fondé corrigé rapporte 15 XP de remerciement (3 par jour au plus, une seule fois chacun). */
  const XP_THANKS = 15, XP_DAY_MAX = 3;
  AA.reportsStatus = async () => {
    const R = AA.REPORT, S = AA.S; if (!R.endpoint || navigator.onLine === false) return 0;
    const sent = (S.reports || []).filter(r => r.status === "sent" && (r.qid || r.ref) && !(r.fix && r.fix.s === "closed" && r.xpd));
    if (!sent.length) return 0;
    const refOf = r => (r.qid || r.ref) + "~" + r.kind;   /* une issue par élément ET par motif (Worker) */
    const refs = Array.from(new Set(sent.map(refOf))).slice(0, 20);
    let j; try { const res = await fetch(R.endpoint.replace(/\/$/, "") + "/status?refs=" + encodeURIComponent(refs.join(",")), { cache: "no-store" }); if (!res.ok) return 0; j = await res.json(); } catch (e) { return 0; }
    let thanks = 0, chg = 0; S.repXp = S.repXp && S.repXp.d === u.today() ? S.repXp : { d: u.today(), n: 0 };
    sent.forEach(r => {
      const x = j[refOf(r)]; if (!x) return;
      if (JSON.stringify(r.fix) !== JSON.stringify(x)) chg++;
      r.fix = x;
      if (x.s === "closed" && x.q && x.f && !r.xpd && S.repXp.n < XP_DAY_MAX) { r.xpd = 1; S.repXp.n++; thanks++; }
    });
    AA.store.save();
    if (thanks) { G.addXp(thanks * XP_THANKS); fx().toast(t("rep.thxT"), t("rep.thxS", { n: thanks * XP_THANKS }), "flag", () => AA.router.go("reports")); }
    return chg + thanks;
  };
  setTimeout(() => AA.reportsStatus(), 8000);
  /* Contenu actuel de la partie signalée (pour détecter qu'elle a changé depuis le signalement). */
  const hs = x => { let h = 5381; for (let i = 0; i < x.length; i++) h = ((h << 5) + h + x.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const currentOf = r => {
    const ref = String(r.ref || ""), sm = ref.match(/^story:([^:]+):(.+)$/), cm = ref.match(/^scen:([^:]+):(\d+)$/);
    if (r.qid) return C.qById[r.qid];
    if (sm) { const st = C.storyById[sm[1]]; return st && st.nodes[sm[2]]; }
    if (cm) { const sc = C.scenById[cm[1]]; return sc && sc.steps[+cm[2]]; }
    if (r.type === "lesson") { const m = C.byId[r.mod || ref.split("/")[0]]; if (!m) return null; const c = Object.assign({}, m); delete c.quiz; return c; }
    return null;
  };
  const hashOf = r => { try { const c = currentOf(r); return c ? hs(JSON.stringify(c)) : ""; } catch (e) { return ""; } };
  const changed = r => !!r.h && !!hashOf(r) && hashOf(r) !== r.h;
  AA.reportsChanged = () => (AA.S.reports || []).filter(changed);
  const targetOf = r => {
    if (r.qid && C.qById[r.qid]) return { type: "question", q: C.qById[r.qid], mode: r.mode, given: r.given };
    if (r.type === "lesson") { const p = String(r.ref).split("/"); if (C.byId[p[0]]) return { type: "lesson", m: p[0], tab: p[1], quote: r.quote, sec: r.sec }; }
    return null;
  };
  const curHtml = r => { const q = r.qid && C.qById[r.qid]; return q ? `<details class="small"><summary>${t("rep.cur")}</summary><p style="margin:4px 0">${u.esc(q.q)}</p>${(q.c || []).map((c, i) => `<div>${i === q.a ? "✓" : "·"} ${u.esc(c)}</div>`).join("")}<p class="muted" style="margin:4px 0">${u.esc(q.e || "")}</p></details>` : ""; };
  /* Cours : sélectionner un passage (sélection native, même sur plusieurs écrans) → bouton « Signaler ce passage ». */
  AA.reportSelection = (body, mid, tab) => {
    let btn = null, last = null;
    const hide = () => { if (btn) { btn.remove(); btn = null; } };
    const nrm = x => String(x || "").replace(/\s+/g, " ").trim();
    const secOf = n => { const e = n && (n.nodeType === 1 ? n : n.parentElement); let best = ""; if (!e) return best; Array.from(body.querySelectorAll("h2,h3")).forEach(h => { if (h.contains(e) || (h.compareDocumentPosition(e) & 4)) best = nrm(h.textContent); }); return best.slice(0, 80); };
    const onSel = () => {
      if (!body.isConnected) { document.removeEventListener("selectionchange", onSel); hide(); return; }
      const g = window.getSelection(), q = g && !g.isCollapsed ? nrm(g.toString()) : "";
      if (q.length < 8 || !body.contains(g.anchorNode)) { hide(); return; }
      last = { quote: q.slice(0, 300), sec: secOf(g.anchorNode) };
      if (!btn) {
        btn = document.createElement("button"); btn.className = "btn rep-sel"; btn.innerHTML = AA.icon("flag") + " " + t("rep.selBtn");
        btn.addEventListener("pointerdown", e => e.preventDefault());
        btn.onclick = () => { const l = last; hide(); try { window.getSelection().removeAllRanges(); } catch (e) {} AA.report({ type: "lesson", m: mid, tab, quote: l.quote, sec: l.sec }); };
        document.body.appendChild(btn);
      }
    };
    document.addEventListener("selectionchange", onSel);
  };
  const checkChanged = () => { const l = (AA.S.reports || []).filter(r => !r.upd && changed(r)); if (!l.length) return; l.forEach(r => { r.upd = true; }); AA.store.save(); fx().toast(t("rep.updT"), t("rep.updS", { n: l.length }), "flag", () => AA.router.go("reports")); };
  setTimeout(checkChanged, 5000);
  /* Version allégée d'un signalement : juste de quoi retrouver la question (scripts/signalement.js lit « ref » / « qid »).
     Le texte de l'écran (200 car. max) n'est joint que si la référence seule ne suffit pas (écran, question générée). */
  const compact = r => {
    const c = { id: r.id, d: r.d, v: r.v, kind: r.kind, type: r.type, ref: r.ref };
    if (r.qid) c.qid = r.qid;
    if (r.univers && r.univers !== "bouteille") c.univers = r.univers;
    if (r.note) c.note = r.note;
    if (r.by) c.by = String(r.by).slice(0, 40);
    const lab = r.q || r.course; if (lab) c.lab = String(lab).replace(/\s+/g, " ").slice(0, 80);   /* titre lisible de l'issue GitHub */
    if (r.given) c.given = String(r.given).slice(0, 200);
    if (r.lang) c.lang = r.lang;
    if (r.mode) c.mode = r.mode;
    if (r.quote) { c.quote = String(r.quote).slice(0, 300); if (r.sec) c.sec = String(r.sec).slice(0, 80); }
    if (!r.qid && r.type !== "lesson" && r.text) c.text = String(r.text).slice(0, 200);
    const er = AA.errLog ? AA.errLog(5) : []; if (er.length) c.errs = er;   /* 5 dernières erreurs JS de la session, pour le diagnostic */
    return c;
  };
  const exportText = list => list.map((r, i) => `${i + 1}. ${t("rep.k." + r.kind)} · ${r.qid || r.ref} (v${r.v}${r.lang ? ", " + r.lang : ""})${r.given ? "\n   Réponse donnée : " + r.given : ""}${r.note ? "\n   Remarque : " + r.note : ""}`).join("\n");
  /* Appareil : identifiant aléatoire (limite de 10 signalements/heure par appareil côté Worker), hors sauvegarde. « hp » = champ piège, toujours vide. */
  const devId = () => { try { let d = localStorage.getItem("aa.dev"); if (!d) { d = Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(16).padStart(2, "0")).join(""); localStorage.setItem("aa.dev", d); } return d; } catch (e) { return ""; } };
  const payload = (list, ts) => ({ app: "abysse-academy", version: AA.VERSION, dev: devId(), hp: "", ts: ts || "", reports: list.map(compact) });
  /* Cloudflare Turnstile (anti-robot invisible). La clé publique vient du Worker (GET /config) : vide = Turnstile désactivé. Un jeton sert une seule fois,
     donc un jeton par envoi ; les envois passent l'un après l'autre. Échec ou délai dépassé : envoi sans jeton, le Worker décide (puis renvoi automatique). */
  let tsKey = null, tsLoad = null, tsWid = null, tsDone = null, tsChain = Promise.resolve();
  const tsSiteKey = async () => {
    if (tsKey !== null) return tsKey;
    try { const r = await fetch(AA.REPORT.endpoint.replace(/\/+$/, "") + "/config"); if (r.ok) tsKey = String((await r.json()).sitekey || ""); } catch (e) {}
    return tsKey || "";
  };
  const tsScript = () => tsLoad || (tsLoad = new Promise((ok, ko) => {
    if (window.turnstile) return ok();
    const s = document.createElement("script"); s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"; s.async = true; s.onload = () => ok(); s.onerror = () => { tsLoad = null; ko(new Error("ts")); }; document.head.appendChild(s);
  }));
  const tsOnce = async () => {
    const key = await tsSiteKey(); if (!key) return "";
    await tsScript();
    return new Promise(res => {
      const tm = setTimeout(() => finish(""), 15000), finish = v => { clearTimeout(tm); tsDone = null; res(v); };
      tsDone = finish;
      try {
        if (tsWid === null) {
          const host = document.createElement("div"); host.id = "aa-ts"; host.style.cssText = "position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:99999"; document.body.appendChild(host);
          tsWid = window.turnstile.render(host, { sitekey: key, appearance: "interaction-only", execution: "execute", callback: v => tsDone && tsDone(v), "error-callback": () => tsDone && tsDone(""), "expired-callback": () => {} });
        } else window.turnstile.reset(tsWid);
        window.turnstile.execute(tsWid);
      } catch (e) { finish(""); }
    });
  };
  const getToken = () => { const p = tsChain.then(() => tsOnce()).catch(() => ""); tsChain = p.then(() => {}, () => {}); return p; };
  const mark = list => { list.forEach(r => { r.status = "sent"; r.sent = u.today(); }); AA.store.save(); };
  /* Envoi automatique (AA.REPORT.endpoint = adresse du Worker, voir worker/README.md). « text/plain » évite la requête préliminaire CORS. */
  const post = async list => {
    const ts = await getToken();
    /* Délai maximal de 10 s : sans réseau, un envoi qui ne répond pas ne doit pas bloquer l'écran ni le renvoi automatique. */
    const ctl = typeof AbortController === "function" ? new AbortController() : null, to = setTimeout(() => { if (ctl) ctl.abort(); }, 10000);
    try {
      const res = await fetch(AA.REPORT.endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=UTF-8" }, body: JSON.stringify(payload(list, ts)), signal: ctl ? ctl.signal : undefined });
      if (!res.ok) throw new Error("HTTP " + res.status);
    } finally { clearTimeout(to); }
  };
  AA.reportRaw = async r => { if (!AA.REPORT.endpoint) throw new Error("no endpoint"); await post([r]); };
  /* Envoi : serveur si configuré (sinon mis en attente, renvoyé au retour du réseau), sinon partage du système, e-mail, copie. */
  /* Envois en cours (par id) : un signalement ne part jamais deux fois en même temps (appui répété, renvoi automatique en parallèle).
     Le Worker ignore en plus un identifiant déjà reçu : un renvoi après coupure ne crée pas de doublon. */
  const inflight = new Set();
  const sendReports = async list => {
    const R = AA.REPORT;
    if (R.endpoint) {
      list = list.filter(r => !inflight.has(r.id)); if (!list.length) return { k: "ok", text: t("rep.sentAuto") };
      list.forEach(r => inflight.add(r.id));
      try { await post(list); mark(list); return { k: "ok", text: t("rep.sentAuto") }; }
      catch (e) { list.forEach(r => { r.status = "queued"; r.nt = Date.now() + 15000; }); AA.store.save(); return { k: "fail", text: t("rep.queued") }; }
      finally { list.forEach(r => inflight.delete(r.id)); }
    }
    const txt = "Signalements Abysse Academy\n\n" + exportText(list) + "\n```json\n" + JSON.stringify(payload(list)) + "\n```\n";
    if (navigator.share) { try { await navigator.share({ title: "Signalements Abysse Academy", text: txt }); mark(list); return { k: "ok", text: t("rep.sentOk") }; } catch (e) { if (e && e.name === "AbortError") return { k: "" , text: "" }; } }
    let copied = false; try { await navigator.clipboard.writeText(txt); copied = true; } catch (e) {}
    if (R.email) { mark(list); const url = "mailto:" + R.email + "?subject=" + encodeURIComponent("Signalement Abysse Academy") + "&body=" + encodeURIComponent(txt.slice(0, 1800)); try { window.open(url, "_self"); } catch (e) {} return { k: "ok", text: copied ? t("rep.mailCopied") : t("rep.mailOpened") }; }
    if (copied) { mark(list); return { k: "ok", text: t("rep.copiedOk") }; }
    return { k: "fail", text: t("club.copyFail") };
  };
  /* Renvoi automatique des signalements « en attente » (envoi échoué faute de réseau) : au retour du réseau, quand l'appli redevient visible,
     au démarrage, et toutes les 45 s tant qu'il en reste. Un par un, avec un délai qui double (15 s, 30 s… 30 min) après chaque échec,
     pour qu'un signalement refusé ne bloque pas les autres. */
  let flushing = false;
  const flush = async force => {
    if (flushing || !AA.REPORT.endpoint || (navigator.onLine === false && !force)) return;
    const q = (AA.S.reports || []).filter(r => r.status === "queued" && (force || !r.nt || r.nt <= Date.now())); if (!q.length) return;
    flushing = true; let sent = 0;
    try {
      for (const r of q) {
        if (inflight.has(r.id)) continue;
        inflight.add(r.id);
        try { await post([r]); mark([r]); sent++; delete r.nt; delete r.tries; }
        catch (e) { r.tries = (r.tries || 0) + 1; r.nt = Date.now() + Math.min(15000 * Math.pow(2, r.tries), 1800000); AA.store.save(); }
        finally { inflight.delete(r.id); }
      }
    } finally { flushing = false; }
    if (sent) { fx().toast(t("rep.autoT"), t("rep.autoS", { n: sent }), "flag", () => AA.router.go("reports")); if (AA.router.name === "reports") AA.router.refresh(); }
  };
  AA.reportsFlush = flush;
  window.addEventListener("online", () => flush(true)); setTimeout(flush, 4000);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") flush(); });
  setInterval(flush, 45000);
  AA.reportsSend = sendReports;
  AA.view("reports", {
    tab: "profile", depth: 3,
    render(el) {
      const S = AA.S, list = S.reports || [], todo = pending();
      const stat = r => changed(r) ? `<span class="chip warn">${t("rep.upd")}</span>` : handledIn(r) ? `<span class="chip good">${t("rep.st.fixed", { v: handledIn(r) })}</span>${r.xpd ? `<span class="chip">+${XP_THANKS} XP</span>` : ""}` : r.fix && r.fix.s === "closed" ? `<span class="chip good">${t("rep.st.seen")}</span>` : r.status === "sent" ? `<span class="chip good">${AA.icon("check")} ${t("rep.st.sent")}</span>` : r.status === "queued" ? `<span class="chip warn">${t("rep.st.queued")}</span>` : `<span class="chip warn">${t("rep.st.new")}</span>`;
      el.innerHTML = `${ui.head(t("rep.list"), "profile", AA.helpBtn("reports"))}
        <p class="muted">${t("rep.listS")}</p>${list.length ? `<p class="rep-sum" role="status"><b>${list.length - todo.length}</b> ${t("rep.sumSent")} · <b>${todo.length}</b> ${t("rep.sumTodo")}</p>` : ""}
        ${list.length ? `<div class="row" style="margin:var(--sp-3) 0">${todo.length ? `<button class="btn" id="repsend">${AA.icon("upload")} ${t("rep.sendN", { n: todo.length })}</button>` : ""}<button class="btn ghost" id="repx">${AA.icon("download")} ${t("rep.export")}</button><button class="btn ghost" id="repc">${AA.icon("note")} ${t("rep.copy")}</button></div><p class="small" id="repmsg" role="status"></p>
        <div class="stack">${list.slice().reverse().map(r => `<section class="card rep-item"><div class="row between"><span class="chip">${t("rep.k." + r.kind)}</span><span class="xs muted">${u.fmtDate ? u.fmtDate(r.d) : r.d}</span></div>
          <b>${u.esc(r.label)}</b>${r.note ? `<p class="small" style="margin:0">${u.esc(r.note)}</p>` : ""}${r.quote ? `<blockquote class="rep-quote">${u.esc(r.quote)}</blockquote>` : ""}<p class="xs muted mono" style="margin:0">${u.esc(r.ref)}</p>${curHtml(r)}
          <div class="row between">${stat(r)}<span class="row">${r.type === "lesson" ? `<a class="btn ghost sm" href="#/lesson/${u.esc(r.ref)}">${t("rep.open")}</a>` : ""}${targetOf(r) ? `<button class="btn ghost sm" data-rupd="${r.id}">${t("rep.edit")}</button>` : ""}<button class="btn ghost sm danger" data-rdel="${r.id}">${t("rep.del")}</button></span></div></section>`).join("")}</div>
        <button class="btn ghost block" id="repall" style="margin-top:var(--sp-4)">${t("rep.clear")}</button>`
        : ui.empty("flag", t("rep.noneT"), t("rep.noneS"))}`;
      const msg = s => { const m = u.$("#repmsg"); if (m) m.textContent = s; };
      if (!AA.__repStat) { AA.__repStat = 1; AA.reportsStatus().then(n => { AA.__repStat = 0; if (n && AA.router.name === "reports") AA.router.refresh(); }); }
      const sd = u.$("#repsend"); if (sd) sd.onclick = async () => { sd.disabled = true; sd.textContent = t("rep.sending"); const res = await sendReports(todo); if (res.text) { msg(res.text); setTimeout(() => AA.router.refresh(), 1200); } else AA.router.refresh(); };
      const x = u.$("#repx"); if (x) x.onclick = () => AA.pwa.saveFile("abysse-signalements-" + u.today() + ".json", JSON.stringify(Object.assign(payload(list), { exported: u.today() })), msg);
      const c = u.$("#repc"); if (c) c.onclick = async () => {
        const txt = "Signalements Abysse Academy\n\n" + exportText(list);
        try { await navigator.clipboard.writeText(txt); msg(t("rep.copiedOk")); } catch (e) { msg(t("club.copyFail")); }
      };
      u.$$("[data-rupd]", el).forEach(b => b.onclick = () => { const r = list.find(x => x.id === b.dataset.rupd), tg = r && targetOf(r); if (tg) AA.report(tg, { kind: r.kind, note: r.note, by: r.by, replace: r.id }); });
      u.$$("[data-rdel]", el).forEach(b => b.onclick = () => { S.reports = list.filter(r => r.id !== b.dataset.rdel); AA.store.save(); AA.router.refresh(); });
      const all = u.$("#repall"); if (all) all.onclick = () => ui.confirm(t("rep.clearQ"), t("rep.clear"), () => { S.reports = []; AA.store.save(); AA.router.refresh(); });
    }
  });

  /* ---------- Sources ---------- */
  AA.sourcesHtml = m => `<details class="sources"><summary>${AA.icon("book")} ${t("src.title")}</summary>
    ${C.sourcesFor(m).map(k => { const s = C.sources[k]; return `<p class="eyebrow">${u.esc(s.t)}</p><ul>${s.list.map(([a, url, why]) => `<li>${url ? `<a href="${url}" target="_blank" rel="noopener">${u.esc(a)}</a>` : u.esc(a)}<br><span class="xs muted">${u.esc(why)}</span></li>`).join("")}</ul>`; }).join("")}
    <p class="xs muted">${t("src.note")}</p></details>`;
  AA.view("sources", {
    tab: "profile", depth: 3,
    render(el) {
      el.innerHTML = `${ui.head(t("src.page"), "profile")}<div class="prose">${C.help.sources.html}</div>
        ${Object.values(C.sources).map(s => `<section class="card" style="margin-top:var(--sp-3)"><h3>${u.esc(s.t)}</h3><ul class="src-list">${s.list.map(([a, url, why]) => `<li>${url ? `<a href="${url}" target="_blank" rel="noopener">${u.esc(a)}</a>` : `<b>${u.esc(a)}</b>`}<br><span class="small muted">${u.esc(why)}</span></li>`).join("")}</ul></section>`).join("")}
        <a class="btn ghost block" style="margin-top:var(--sp-4)" href="#/valider">${AA.icon("check")} ${t("set.validate")}</a>`;
    }
  });

  /* ---------- À faire valider par ton moniteur ---------- */
  AA.view("valider", {
    tab: "profile", depth: 3,
    render(el) {
      const S = AA.S; S.validOk = S.validOk || {};
      const n = C.validate.filter(([a]) => S.validOk[a]).length;
      el.innerHTML = `${ui.head(t("set.validate"), "profile", AA.helpBtn("validate"))}
        <div class="callout"><span class="eyebrow">${t("val.whatT")}</span>${t("val.whatS")}</div>
        <div class="row between" style="margin:var(--sp-3) 0"><b>${t("val.count", { n, tot: C.validate.length })}</b><button class="btn ghost sm" id="valshare">${AA.icon("share")} ${t("val.share")}</button></div>
        ${ui.bar(n / Math.max(1, C.validate.length), "var(--ok)")}
        <div class="stack" style="margin-top:var(--sp-3)">${C.validate.map(([a, b]) => `<label class="setting val-item ${S.validOk[a] ? "ok" : ""}"><span class="grow"><b>${u.esc(a)}</b><span>${u.esc(b)}</span>${S.validOk[a] ? `<span class="xs" style="color:var(--ok)">${t("val.okOn", { d: u.fmtDate(S.validOk[a]) })}</span>` : ""}</span><span class="switch"><input type="checkbox" data-val="${u.esc(a)}" ${S.validOk[a] ? "checked" : ""}><i></i></span></label>`).join("")}</div>
        <p class="small muted" style="margin-top:var(--sp-4)">${t("val.diff")}</p>
        <div class="row"><a class="btn ghost" href="#/reports">${AA.icon("flag")} ${t("rep.list")}</a><a class="btn ghost" href="#/sources">${AA.icon("book")} ${t("src.page")}</a></div>
        <p class="small" id="valmsg" role="status"></p>`;
      u.$$("[data-val]", el).forEach(i => i.onchange = () => { if (i.checked) S.validOk[i.dataset.val] = u.today(); else delete S.validOk[i.dataset.val]; AA.store.save(); if (i.checked) fx().sfx.ok(); AA.router.refresh(); });
      u.$("#valshare").onclick = async () => {
        const txt = t("val.shareHead") + "\n\n" + C.validate.map(([a, b]) => `${S.validOk[a] ? "✓" : "☐"} ${a} : ${b}`).join("\n");
        if (navigator.share) { try { await navigator.share({ title: t("set.validate"), text: txt }); return; } catch (e) {} }
        try { await navigator.clipboard.writeText(txt); u.$("#valmsg").textContent = t("club.copied"); } catch (e) { u.$("#valmsg").textContent = t("club.copyFail"); }
      };
    }
  });
})();
