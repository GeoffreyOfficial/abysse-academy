/* =====================================================================
   Abysse Academy · premier lancement et accueil du jour
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, G = AA.game, C = AA.content, fx = AA.fx;

  /* ---------- Premier lancement (2.40.0 : 5 écrans de réglages, rien d'obligatoire à comprendre) ---------- */
  const Welcome = AA.view("welcome", {
    immersive: true, depth: 0,
    guard: () => !AA.S.profile.onboarded, fallback: "home",
    render(el) {
      const S = AA.S, P = S.profile;
      /* Changer de langue recharge l'appli : l'état saisi est gardé le temps du rechargement (sessionStorage). */
      if (!AA.ctx.onb) { try { const sv = sessionStorage.getItem("aa.onb"); if (sv) { sessionStorage.setItem("aa.onb", ""); AA.ctx.onb = JSON.parse(sv); } } catch (e) { /* ignoré */ } }
      const o = AA.ctx.onb || (AA.ctx.onb = { step: 0, name: P.name, goal: "", daily: P.dailyGoal, theme: P.theme, exam: P.examDate, lv: P.level || "none", rifap: false, nitrox: false, dives: P.dives || 0, place: true, modes: null, key: "", unis: [], lv2: "a-none" });
      /* Écrans : la langue n'est demandée qu'une fois (sinon elle est déjà choisie), puis présentation, prénom, niveau, parcours, rythme. */
      if (o.askLang == null) o.askLang = AA.LANGS.length > 1 && !AA.i18n.stored() && !P.langSet;
      const askLang = o.askLang;
      const ids = [...(askLang ? ["lang"] : []), "intro", "name", "disc", "level", "path", ...(o.unis.length > 1 ? ["level2"] : []), "daily"], id = ids[Math.min(o.step, ids.length - 1)], last = ids.length - 1;
      const q = ids.indexOf("name"), qn = ids.length - q, qi = ids.indexOf(id) - q + 1;
      const dots = `<div class="dots" aria-hidden="true">${ids.map((_, i) => `<i class="${i === o.step ? "on" : ""}"></i>`).join("")}</div>`;
      const nav = (label, extra, off) => `<div class="stack">${dots}<button class="btn block" id="onext" ${off ? "disabled aria-disabled=\"true\"" : ""}>${label} ${AA.icon("next")}</button>${extra || ""}</div>`;
      const eyebrow = `<p class="eyebrow">${qi} / ${qn}</p>`;
      const PV = AA.pathView, PA = AA.path;
      /* Modes conseillés recalculés seulement si le niveau déclaré change. */
      const key = [o.lv, o.rifap, o.nitrox].join("|");
      if (o.key !== key) { const d = PA.defaults(o.lv, o); o.modes = d.modes; o.cov = d.cov; o.goal = d.goal; o.key = key; }
      let h = "";
      if (id === "lang") {
        h = `<div class="logo-big">${AA.logo()}</div>
          <div><h1 class="onb-h1s">Langue · Language</h1><p class="muted">Choisis la langue de l’appli · Choose the app language</p></div>
          <div class="choicecards onb-langs" role="group" aria-label="Langue · Language">${AA.LANGS.map(l => `<button data-lang="${l.id}" lang="${l.id}" aria-pressed="${l.id === AA.i18n.lang}"><span class="ic">${l.short}</span><b>${l.name}</b><span class="sub">${l.id === "fr" ? "Appli et cours en français" : "App and lessons in English"}</span></button>`).join("")}</div>
          ${nav(AA.L("Continuer", "Continue"))}`;
      } else if (id === "intro") {
        const mods = Object.keys(S.themes).length;
        h = `<div class="logo-big">${AA.logo()}</div><div><p class="eyebrow">${t("onb.eyebrow")}</p><h1>${t("app.name")}</h1><p class="muted">${t("onb.tagline")}</p></div>
          ${P.imported ? `<div class="card soft"><b>${t("onb.importedT")}</b><p class="muted small" style="margin:4px 0 0">${t("onb.importedS", { xp: S.xp, n: mods })}</p></div>` : ""}
          <ul class="onb-points">${["onb.p1", "onb.p2", "onb.p3"].map((k, i) => `<li>${AA.icon(["book", "sparkle", "refresh"][i])}<span>${t(k)}</span></li>`).join("")}</ul>
          ${nav(t("onb.start"), `<a class="linkbtn" href="#/backup">${AA.icon("transfer")} ${t("onb.have")}</a>`)}`;
      } else if (id === "name") {
        h = `<div>${eyebrow}<h1>${t("onb.nameQ")}</h1><p class="muted">${t("onb.nameS")}</p></div>
          <div class="field"><label for="oname" class="sr">${t("onb.nameQ")}</label><input class="input center" id="oname" maxlength="24" autocomplete="given-name" placeholder="${t("onb.namePh")}" value="${u.esc(o.name)}"></div>${nav(t("common.next"))}`;
      } else if (id === "disc") {
        const none = !o.unis.length;
        h = `<div>${eyebrow}<h1>${t("un.onbQ")}</h1><p class="muted">${t("un.onbS")}</p></div>
          <div class="choicecards unicards" role="group" aria-label="${t("un.onbQ")}">${AA.univers.IDS.map(i => `<button data-uni="${i}" aria-pressed="${o.unis.includes(i)}"><span class="ic">${AA.icon(AA.univers.ICON[i])}</span><span><b>${t("un." + i)}</b><span>${t("un.s." + i)}</span></span><span class="ck" aria-hidden="true">${AA.icon("check")}</span></button>`).join("")}</div>
          <p class="small center ${none ? "un-need" : "muted"}" role="status">${none ? t("un.onbNeed") : t("un.onbSep")}</p>${nav(t("common.next"), "", none)}`;
      } else if (id === "level2") {
        const L2 = PA.SETS.apnee.levels;
        h = `<div>${eyebrow}<h1>${t("un.lv2Q")}</h1><p class="muted">${t("un.lv2S")}</p></div>
          <div class="choicecards lvcards">${L2.map(l => `<button data-lv2="${l.id}" aria-pressed="${o.lv2 === l.id}"><span class="ic">${AA.icon(({ "a-none": "sparkle", "a-init": "wave", a1: "lungs", a2: "dive", a3: "compass", a4: "trophy" })[l.id])}</span><span><b>${t("lv." + l.id)}</b><span>${t("lv.s." + l.id)}</span></span></button>`).join("")}</div>
          <label class="setting"><span class="grow"><b>RIFAA</b><span>${t("un.rifaaS")}</span></span><span class="switch"><input type="checkbox" id="orf2" ${o.rf2 ? "checked" : ""}><i></i></span></label>${nav(t("common.next"))}`;
      } else if (id === "level") {
        h = `<div>${eyebrow}<h1>${t("onb.levelQ")}</h1><p class="muted">${t("onb.levelS")}</p>${AA.levelGuide.button()}</div>
          ${PV.levelCards(o.lv)}<div class="card soft stack" style="gap:0;text-align:left">${PV.extras(o)}</div>
          <div><h2 class="h3" style="margin:0 0 4px">${t(PA.univers === "apnee" ? "un.divesQ" : "onb.divesQ")}</h2><p class="muted small" style="margin:0 0 8px">${t(PA.univers === "apnee" ? "un.divesS" : "onb.divesS")}</p>${PV.divesSeg(o.dives)}</div>${nav(t("common.next"))}`;
      } else if (id === "path") {
        const ws = C.worlds.filter(w => !w.soon && C.inWorld(w.id).length);
        h = `<div>${eyebrow}<h1>${t("onb.pathQ")}</h1><p class="muted">${t("onb.path2S")}</p></div>
          <div class="field"><label>${t("onb.goalQ")}</label><div class="seg">${ws.map(w => `<button data-goal="${w.id}" aria-pressed="${o.goal === w.id}">${u.esc(w.short)}</button>`).join("")}</div></div>
          <label class="setting"><span class="grow"><b>${t("onb.placeQ")}</b><span>${t("onb.placeS")}</span></span><span class="switch"><input type="checkbox" id="oplace" ${o.place ? "checked" : ""}><i></i></span></label>
          <div class="field"><label for="oexam">${t("onb.examQ")}</label><input class="input" type="date" id="oexam" value="${u.esc(o.exam)}"></div>${nav(t("common.next"))}`;
      } else {
        h = `<div>${eyebrow}<h1>${t("onb.dailyQ")}</h1><p class="muted">${t("onb.dailyS")}</p></div>
          <div class="choicecards">${[[10, "relax", "wave"], [20, "regular", "target"], [40, "intense", "flame"]].map(([n, k, ic]) => `<button data-daily="${n}" aria-pressed="${o.daily === n}"><span class="ic">${AA.icon(ic)}</span><span><b>${t("onb.d." + k)}</b><span>${t("onb.dailyN", { n })}</span></span></button>`).join("")}</div>
          <div><h2 class="h3" style="margin:0 0 8px">${t("onb.themeQ")}</h2>${swatches(o.theme)}</div>${nav(t("onb.go"))}`;
      }
      /* Drapeau toujours visible : on peut changer de langue à n'importe quelle étape. */
      const nextLang = AA.LANGS[(AA.LANGS.findIndex(l => l.id === AA.i18n.lang) + 1) % AA.LANGS.length];
      const flag = AA.LANGS.length > 1 && id !== "lang" ? `<button class="onb-flag" id="oflag" lang="${nextLang.id}" aria-label="${u.esc(nextLang.name)}" title="${u.esc(nextLang.name)}"><span class="fl" aria-hidden="true">${nextLang.short}</span></button>` : "";
      el.innerHTML = `<section class="onb">${flag}${h}${o.step ? `<button class="linkbtn" id="oback">${t("nav.back")}</button>` : ""}</section>`;
      /* Un choix (niveau, objectif, rythme, thème) ne change que cet écran : on le redessine sur place, sans nouvel écran ni animation d'entrée (pas de flash). */
      const again = () => { const y = window.scrollY; Welcome.render(el); window.scrollTo(0, y); };
      const save = () => { const r2 = u.$("#orf2"); if (r2) o.rf2 = r2.checked; const n = u.$("#oname"); if (n) o.name = n.value.trim(); const e = u.$("#oexam"); if (e) o.exam = e.value; const pl = u.$("#oplace"); if (pl) o.place = pl.checked; };
      /* Langue : changer recharge l'appli (les contenus se chargent à part) ; garder la langue affichée suffit à continuer. */
      const switchLang = l => { save(); try { sessionStorage.setItem("aa.onb", JSON.stringify(o)); } catch (e) { /* ignoré */ } AA.i18n.choose(l); };
      u.$$("[data-lang]", el).forEach(b => b.onclick = () => { fx.sfx.tap(); if (b.dataset.lang !== AA.i18n.lang) switchLang(b.dataset.lang); });
      const of = u.$("#oflag"); if (of) of.onclick = () => { fx.sfx.tap(); switchLang(nextLang.id); };
      u.$$("[data-lv]", el).forEach(b => b.onclick = () => { o.lv = b.dataset.lv; fx.sfx.tap(); again(); });
      u.$$("[data-lv2]", el).forEach(b => b.onclick = () => { o.lv2 = b.dataset.lv2; fx.sfx.tap(); again(); });
      u.$$("[data-uni]", el).forEach(b => b.onclick = () => { const i = b.dataset.uni, has = o.unis.includes(i); o.unis = AA.univers.IDS.filter(x => (x === i ? !has : o.unis.includes(x))); fx.sfx.tap(); again(); });
      AA.pathView.wireExtras(o, again);
      u.$$("[data-dives]", el).forEach(b => b.onclick = () => { o.dives = +b.dataset.dives; fx.sfx.tap(); again(); });
      u.$$("[data-goal]", el).forEach(b => b.onclick = () => { save(); o.goal = b.dataset.goal; fx.sfx.tap(); again(); });
      u.$$("[data-daily]", el).forEach(b => b.onclick = () => { o.daily = +b.dataset.daily; fx.sfx.tap(); again(); });
      u.$$("[data-theme]", el).forEach(b => b.onclick = () => { o.theme = b.dataset.theme; AA.S.profile.theme = o.theme; AA.ui.applyTheme(); fx.sfx.tap(); again(); });
      const ob = u.$("#oback"); if (ob) ob.onclick = () => { save(); o.step--; AA.router.refresh(); };
      const n = u.$("#oname"); if (n) { n.focus(); n.onkeydown = e => { if (e.key === "Enter") u.$("#onext").click(); }; }
      u.$("#onext").onclick = () => {
        if (id === "disc" && !o.unis.length) return;
        save(); fx.sfx.tap();
        if (id === "lang") AA.i18n.choose(AA.i18n.lang, false);
        if (id === "disc") {
          /* La première discipline choisie est celle de l'accueil : ses niveaux et ses mondes servent aux écrans suivants. */
          const st = AA.univers.state(), first = o.unis[0], changed = st.courant !== first;
          st.actifs = o.unis.slice(); st.courant = first; AA.univers.apply(); AA.ui.applyTheme();
          if (changed) { o.lv = AA.path.LEVELS[0].id; o.key = ""; o.dives = 0; }
        }
        if (o.step < last) { o.step++; AA.router.refresh(); return; }
        finish();
      };
      const finish = () => {
        const S2 = AA.S; S2.certs = S2.certs || {}; S2.path = Object.assign({}, o.modes);
        (o.cov || []).forEach(w => { if (!S2.certs[w]) S2.certs[w] = u.today(); });
        Object.assign(S2.profile, { name: o.name, goal: o.goal, dailyGoal: o.daily, theme: o.theme, examDate: o.exam, level: o.lv, dives: o.dives, placeAsk: !!o.place, onboarded: true, uiMode: "simple" });
        /* La sauvegarde (Google Drive ou fichier) n'est plus demandée au départ : la carte de l'accueil la propose dans 2 jours. */
        S2.profile.driveNag = u.addDays(2); S2.profile.driveNagN = 1;
        if (o.unis.length > 1) AA.univers.setLevel(o.unis[1], o.lv2, { rifaa: !!o.rf2 });
        AA.store.save(true); fx.sfx.up(); fx.burst(innerWidth / 2, innerHeight / 2, 50, "rgba(62,230,216,.8)");
        AA.router.go("home", {}, true);
      };
    }
  });
  const swatches = cur => `<div class="swatches" role="group" aria-label="${t("set.theme")}">${AA.THEMES.map(th => `<button class="swatch" data-theme="${th.id}" aria-pressed="${cur === th.id}"><i style="background:linear-gradient(135deg,${th.preview[0]} 0 50%,${th.preview[1]} 50% 75%,${th.preview[2]} 75%)"></i>${t("theme." + th.id)}</button>`).join("")}</div>`;
  AA.ui.swatches = swatches;

  /* Ordre des choix stable dans la journée, mais mélangé. */
  const qodOrder = q => { const r = u.seeded(u.seedOf(u.today() + q.id)); return q.c.map((_, i) => i).map(i => [r(), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]); };
  /* ---------- Conseil : lier Google Drive (jamais obligatoire) ---------- */
  const driveCard = () => {
    const P = AA.S.profile, sy = AA.sync, today = u.today();
    if (sy.linked() || (P.driveNag && P.driveNag > today)) return "";
    const can = sy.possible() && !!sy.clientId();
    return `<section class="card drive-card" id="drivecard"><div class="drive-ic">${AA.icon("save")}</div><div class="stack" style="gap:6px">
      <b class="h4">${t("dr.cardT")}</b><p class="small" style="margin:0">${can ? t("dr.cardS", { xp: AA.S.xp }) : t("dr.cardArt")}</p>
      <div class="row">${can ? `<button class="btn sm" id="drlink">${AA.icon("transfer")} ${t("dr.link")}</button>` : `<a class="btn sm" href="#/backup">${AA.icon("save")} ${t("dr.save")}</a>`}<button class="btn ghost sm" id="drlater">${t("dr.later")}</button></div></div></section>`;
  };
  const wireDrive = () => {
    const l = u.$("#drlink"), z = u.$("#drlater");
    if (l) l.onclick = () => { l.disabled = true; AA.sync.connect().then(ok => { fx.toast(ok ? t("dr.okT") : t("dr.failT"), ok ? t("dr.okS") : t("dr.failS"), ok ? "check" : "info", null, ok ? "success" : "error"); AA.router.refresh(); }); };
    if (z) z.onclick = () => {
      const P = AA.S.profile, n = (P.driveNagN || 0) + 1, days = n <= 1 ? 3 : 7;
      P.driveNag = u.addDays(days); P.driveNagN = n; AA.store.save();
      fx.toast(t("dr.snoozeT"), t("dr.snoozeS", { n: days }), "calendar");
      const c = u.$("#drivecard"); if (c) c.remove();
    };
  };

  /* ---------- Accueil ---------- */
  AA.view("home", {
    tab: "home", depth: 0,
    render(el) {
      const S = AA.S, P = S.profile, dc = G.dayc(), goal = P.dailyGoal || 20;
      const done = dc.ans + dc.flash, dailyDone = S.daily[u.today()] != null;
      const hr = new Date().getHours(), hello = t(hr < 5 ? "home.night" : hr < 18 ? "home.hello" : "home.evening", { name: u.esc(P.name || t("home.diver")) });
      const dx = G.daysToExam(), st = G.streak();
      const line = dx != null && dx >= 0 ? t("home.examIn", { n: dx }) : st ? t("home.streak", { n: st }) : t("home.first");
      const next = G.nextModule(), w = next && C.worldById[next.world];
      const due = G.cardsDue().length, errs = Object.keys(S.errors).length, best = S.exams.length ? Math.max(...S.exams.map(e => e.score)) : null;
      const stale = G.staleList();
      const ns = G.nextStep();
      const qod = G.qod();
      el.innerHTML = `
        <header class="hello has-ava"><a class="ava-link" href="#/profile" aria-label="${t("tab.profile")}">${AA.avatar.mine("md")}</a><div><h1>${hello}</h1><p>${line}</p></div></header>
        ${driveCard()}${AA.pathView.homeCard()}${AA.ui.intro("daily")}
        <div class="home-grid"><div class="col-main">
        <section class="card today" style="margin-top:var(--sp-5)">
          ${AA.ui.ring(done / goal, Math.min(done, 999), "/ " + goal, done >= goal)}
          <div class="stack"><div><p class="eyebrow">${t("home.goal")}</p><b class="h4">${done >= goal ? t("home.goalDone") : t("home.goalLeft", { n: goal - done })}</b></div>
            <button class="btn ${dailyDone ? "ghost" : ""} block" id="daily">${AA.icon(dailyDone ? "refresh" : "play")} ${dailyDone ? t("home.dailyAgain") : t("home.daily")}</button>
            <span class="small muted">${t("home.dailyHint")} ${AA.helpBtn("daily")}</span></div>
        </section>
        <button class="five-cta" id="five"><span class="five-ic">${AA.icon("timer")}<b>5</b></span><span class="grow"><b>${t("home.fiveT")}</b><span class="small">${t("home.fiveS")}</span></span>${AA.icon("play")}</button>
        ${next ? `<div class="section-title"><h3>${t("home.continue")}</h3><a class="small" href="#/map/${next.world}">${t("home.seeMap")}</a></div>
        <a class="continue" href="#/lesson/${next.id}" style="--wc:var(${w.color})"><span class="orb">${AA.icon(next.icon)}</span><span><span class="eyebrow">${u.esc(w.short)} · ${u.esc(next.depth)}</span><b>${u.esc(next.title)}</b><span class="small muted">${u.esc(next.sub)}</span></span><span class="go">${AA.icon("next")}</span></a>` : ""}
        ${stale.length ? `<button class="card stalebox" id="stale"><span class="medal">${AA.icon("refresh")}</span><span><b>${t("home.staleT", { n: stale.length })}</b><span class="small muted">${stale.slice(0, 3).map(m => u.esc(m.title)).join(" · ")}</span></span><span class="chip warn">+XP</span></button>` : ""}
        <div class="section-title"><h3>${t("home.quick")}</h3><button class="linkbtn small" data-help="flash">${t("home.whatFlash")}</button></div>
        <div class="quicks">
          <a class="quick" href="#/flash" style="--c:var(--primary)">${AA.icon("cards")}<b>${t("mode.flash")}</b><span>${t("home.due", { n: due })}</span></a>
          <button class="quick" id="rescue" style="--c:var(--accent)">${AA.icon("buoy")}<b>${t("mode.errors")}</b><span>${t("home.errs", { n: errs })}</span></button>
          <a class="quick" href="#/train" style="--c:var(--gold)">${AA.icon("exam")}<b>${t("home.exam")}</b><span>${best != null ? t("home.best", { s: u.num(best, 1) }) : t("home.noExam")}</span></a>
        </div>
        <div class="section-title"><h3>${t("home.explore")}</h3></div>
        <div class="explore">
          <a class="xcard" href="#/story" style="--c:var(--world-e2)">${AA.icon("scroll")}<b>${t("story.title")}</b><span>${t("home.storyS")}</span></a>
          <a class="xcard" href="#/aquarium" style="--c:var(--primary)">${AA.icon("fish")}<b>${t("aqua.title")}</b><span>${t("home.aquaS", { n: Object.keys(S.aqua).length, tot: C.creatures.length })}</span></a>
          <a class="xcard" href="#/mistakes" style="--c:var(--accent)">${AA.icon("brain")}<b>${t("mist.short")}</b><span>${t("home.mistS")}</span></a>
          <a class="xcard" href="#/glossary" style="--c:var(--gold)">${AA.icon("book")}<b>${t("gloss.title")}</b><span>${t("home.glossS", { n: C.glossary.length })}</span></a>
        </div>
        </div><aside class="col-side">
        <div class="section-title"><h3>${t("home.quests")} ${AA.helpBtn("quests")}</h3><a class="small" href="#/quests">${t("home.allQuests")}</a></div>
        <section class="card">${G.todayQuests().map(q => { const [v, n] = G.cond(q.test), ok = v >= n, go = G.questGo(q.test);
          return ok ? `<a class="dq done dq-go" href="#/quests"><span class="ck">${AA.icon("check")}</span><span><b class="small">${u.esc(q.t)}</b>${AA.ui.bar(1)}</span><span class="chip ok">✓ +20 XP</span></a>`
            : `<button class="dq dq-go" data-go="${u.esc(go || "")}"><span class="ck"></span><span><b class="small">${u.esc(q.t)}</b>${AA.ui.bar(v / n)}</span><span class="dq-do">${t("home.doIt")} ${AA.icon("next")}</span></button>`; }).join("")}
          ${ns ? `<a class="questline" href="#/quests"><span class="eyebrow">${t("home.questNow")}</span><b>${u.esc(ns.st.t)}</b><span class="small muted">${u.esc(ns.c.title)}</span></a>` : ""}</section>
        ${AA.weekCard ? AA.weekCard() : ""}
        ${qod ? `<div class="section-title"><h3>${t("home.qod")} ${AA.helpBtn("qod")}</h3><span class="chip">${u.esc(C.moduleTitle(qod.m))}</span></div>
        <section class="card" id="qod"><p class="qtext" style="margin-bottom:var(--sp-4)">${u.esc(qod.q)}</p><div class="choices">${qodOrder(qod).map((i, k) => `<button class="choice" data-qi="${i}"><span class="k">${"ABCD"[k]}</span><span>${u.esc(qod.c[i])}</span><span class="mk"></span></button>`).join("")}</div><div id="qodx"></div></section>` : ""}
        </aside></div>
      `;
      wireDrive(); AA.pathView.wireHome(); AA.avatar.checkEvolution();
      u.$("#daily").onclick = () => AA.quiz.daily();
      u.$$("[data-go]", el).forEach(b => b.onclick = () => { fx.sfx.tap(); AA.goTo(b.dataset.go || "daily"); });
      u.$("#five").onclick = () => { fx.sfx.tap(); AA.quiz.five(); };
      u.$("#rescue").onclick = () => AA.quiz.errors();
      const sb = u.$("#stale"); if (sb) sb.onclick = () => AA.quiz.stale();
      const showQod = (i, b, fresh) => {
        const ok = i === qod.a;
        u.$$("#qod .choice").forEach(x => { x.disabled = true; const k = +x.dataset.qi; if (k === qod.a) { x.classList.add("good"); u.$(".mk", x).innerHTML = AA.icon("check"); } else if (k === i) { x.classList.add("wrong"); u.$(".mk", x).innerHTML = AA.icon("x"); } });
        u.$("#qodx").innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}"><h4>${ok ? t("home.qodOk") : t("quiz.bad")}</h4><p>${u.esc(qod.e)}</p><a class="small" href="#/lesson/${qod.m}">${t("result.toLesson", { title: u.esc(C.moduleTitle(qod.m)) })}</a><div class="row" style="justify-content:flex-end">${AA.reportBtn('id="qodrep"')}</div></div>`;
        { const rb = u.$("#qodrep"); if (rb) rb.onclick = () => AA.report({ type: "question", q: qod, mode: "qod", given: qod.c[i] }); }
        if (!fresh) { u.$("#qod").classList.add("answered"); return; }
        S.qodAns = { d: u.today(), id: qod.id, pick: i, ok };
        G.record(qod, ok);
        if (ok) { fx.sfx.ok(); fx.burstAt(b, 18, "rgba(61,220,151,.85)"); if (S.qod !== u.today()) { S.qod = u.today(); G.addXp(15, b); } } else { fx.sfx.bad(); fx.buzz([40, 40, 40]); }
        AA.store.save(true); G.checkBadges();
      };
      u.$$("#qod .choice").forEach(b => b.onclick = () => showQod(+b.dataset.qi, b, true));
      const QA = S.qodAns; if (qod && QA && QA.d === u.today() && QA.id === qod.id) showQod(QA.pick, null, false);
    }
  });
})();
