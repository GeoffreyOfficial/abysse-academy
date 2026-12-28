/* =====================================================================
   Abysse Academy 2.52.3 · « Signaler » partout
   Les écrans qui posent une question ou attendent une réponse (aventures, boss, gardiens, scénarios, mises en
   situation, procédures, simulateur, calcul, flashcards, briefing…) ont tous un bouton « Signaler cet écran »,
   placé en bas de l'écran tant qu'aucun bouton « Signaler » n'y figure déjà (le quiz classique a le sien sous la
   correction). Le signalement garde un identifiant :
     - question de la base reconnue à l'écran → son identifiant (même format que le quiz) ;
     - aventure → « story:<id>:<scène> » ; scénario du labo → « scen:<id>:<étape> » ;
     - sinon → « screen:<écran>/<args> » + texte de l'écran (scripts/signalement.js le retrouve par le texte).
   Pour qu'un nouvel écran soit couvert : ajouter son nom dans SCREENS (tests/signalement.test.js le vérifie).
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, C = AA.content;
  /* Écrans qui posent une question ou attendent une réponse. */
  const SCREENS = ["quiz", "story", "boss", "gardien", "brief", "succ", "scen", "sim", "pc", "calc", "palier", "chasse", "signes", "sauvetage", "incident", "paires", "vraifaux", "flash", "examen", "procs", "diagnostic"];
  AA.REPORT_SCREENS = SCREENS;
  const norm = s => String(s || "").replace(/\s+/g, " ").trim();
  let byText = null;
  const qByText = txt => { if (!byText) { byText = {}; (C.questions || []).forEach(q => { byText[norm(q.q)] = q; }); } return byText[norm(txt)]; };
  const txtOf = n => n ? norm(n.innerText || n.textContent).replace(/\s*(check|x)$/i, "") : "";
  /* Ce que le joueur a choisi / la bonne réponse, lus dans l'écran. */
  const domGiven = el => Array.from(el.querySelectorAll(".choice.wrong,.opt.wrong,.choice.picked,.st-choice.wrong,.choice.sel")).map(txtOf).join(" + ");
  const domGood = el => Array.from(el.querySelectorAll(".choice.good,.opt.good,.st-choice.good")).map(txtOf).join(" + ");

  /* Fournisseurs précis : renvoient une cible AA.report ou null. */
  const prov = AA.repCtx = {
    story() {
      const c = AA.ctx.story, s = c && C.storyById[c.id]; if (!s) return null;
      const n = s.nodes[c.node] || {}, fb = c.fb, ref = "story:" + s.id + ":" + c.node;
      let text = n.q || n.text || n.scene || "", given = "", correct = "";
      if (n.calc) { text = n.calc.q || text; correct = n.calc.a + " " + (n.calc.unit || ""); given = fb && fb.v != null ? String(fb.v) : ""; }
      else if (n.rescue) { text = n.rescue.q || text; correct = (n.rescue.steps || []).map(x => x.t).join(" → "); }
      else if (n.choices) {
        correct = n.choices.filter(x => x.ok).map(x => x.t).join(" + ");
        given = fb && fb.i != null && n.choices[fb.i] ? n.choices[fb.i].t : "";
        text = text + "\n" + n.choices.map(x => (x.ok ? "✓ " : "· ") + x.t).join("\n") + (fb && fb.i != null && n.choices[fb.i] ? "\n→ " + n.choices[fb.i].e : "");
      }
      return { type: "step", ref, label: t("rep.onS", { s: s.title }), text: String(text), qtext: String(n.q || n.text || ""), given, correct, world: s.world, mode: "aventure", file: "content/fr/aventure*.js (aventure « " + s.id + " », scène « " + c.node + " »)" };
    },
    scen() {
      const c = AA.ctx.scen, s = c && C.scenById[c.id], st = s && s.steps[c.i]; if (!st) return null;
      const good = st.c.filter(o => o[1]).map(o => o[0]).join(" + "), given = c.pick != null && st.c[c.pick] ? st.c[c.pick][0] : "";
      return { type: "step", ref: "scen:" + s.id + ":" + c.i, label: t("rep.onS", { s: s.title }), text: st.q + "\n" + st.c.map(o => (o[1] ? "✓ " : "· ") + o[0]).join("\n"), qtext: st.q, given, correct: good, m: s.m, mode: "scenario", file: "content/fr/ (scénario « " + s.id + " », étape " + (c.i + 1) + ")" };
    }
  };

  /* Cible générique : question reconnue dans l'écran, sinon instantané du texte de l'écran. */
  const generic = (name, args, el) => {
    const hs = Array.from(el.querySelectorAll(".qtext,.bt-qt,.sg-q,h2")).map(txtOf);
    for (const h of hs) { const q = qByText(h); if (q) { const g = domGiven(el); return { type: "question", q, mode: name, given: g || undefined }; } }
    const head = el.querySelector(".qtext,.bt-qt,h2,h1"), title = head ? txtOf(head) : name;
    const snap = txtOf(el.querySelector("#qc,.qcard,.bt-arena,.aw-stage") ? el : el).slice(0, 1500);
    return { type: "step", ref: "screen:" + name + (args && args.length ? "/" + args.join("/") : ""), label: t("rep.onS", { s: title.slice(0, 60) }), text: snap, qtext: title, given: domGiven(el), correct: domGood(el), mode: name, file: "(écran « " + name + " » : chercher le texte ci-dessus dans content/fr/ et js/views/)" };
  };
  AA.reportScreen = (name, args, el) => { const p = prov[name] && prov[name](); return p || generic(name, args, el); };

  AA.afterRender = (name, args, el) => {
    if (!SCREENS.includes(name)) return;
    const row = () => `<div class="row lesson-tools rep-screen">${AA.reportBtn('data-repscreen="1"', "rep-screen-btn")}</div>`;
    let raf = 0;
    const ensure = () => {
      raf = 0;
      const own = el.querySelector(".rep-screen"), other = Array.from(el.querySelectorAll(".rep-btn")).some(b => !b.closest(".rep-screen"));
      if (other) { if (own) own.remove(); return; }
      if (own && own === el.lastElementChild) return;
      if (own) own.remove();
      el.insertAdjacentHTML("beforeend", row());
    };
    ensure();
    el.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-repscreen]"); if (b) AA.report(AA.reportScreen(name, args, el)); });
    new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(ensure); }).observe(el, { childList: true, subtree: true });
  };
})();
