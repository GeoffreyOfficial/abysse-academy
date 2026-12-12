/* =====================================================================
   Abysse Academy 2.55.3 · Outils d'apnée (#/apnee-outils)
   - Tables CO₂ et O₂ interactives : on saisit sa meilleure statique, l'appli
     propose une table prudente puis la fait suivre au chronomètre (repos / apnée).
   - Lestage : point de départ à tester en piscine avec le moniteur.
   Visible seulement en apnée (tuile « Outils d'apnée » à la place de « Calculs et outils »).
   Textes avec AA.L(français, anglais). Contenu à FAIRE VALIDER par un moniteur d'apnée.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, ui = AA.ui, fx = AA.fx, L = AA.L;
  const mmss = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };

  /* ---------- Tables : 8 séries à partir de 60 % (CO₂) ou 50 → 80 % (O₂) de la meilleure statique ---------- */
  const table = (kind, best) => {
    const rows = [];
    if (kind === "co2") { const ap = Math.round(best * 0.5 / 5) * 5; for (let i = 0; i < 8; i++) rows.push({ rest: Math.max(15, 120 - i * 15), ap }); }
    else { const rest = 120; for (let i = 0; i < 8; i++) rows.push({ rest, ap: Math.round(best * (0.5 + i * 0.04) / 5) * 5 }); }
    return rows;
  };

  /* ---------- Lestage : estimation prudente (à tester) ---------- */
  const lestage = (kg, mm, sea) => { const raw = 0.5 * mm * (kg / 70) * (sea ? 1 : 0.85); return Math.round(raw * 2) / 2; };

  AA.view("apnee-outils", {
    tab: "train", depth: 2,
    render(el) {
      if (AA.exos && AA.exos.mark) ["ap-a2", "ap-a3", "ap-a4"].forEach(w => AA.exos.mark("apxOutils", w));
      const st = { best: 120, mm: 5, kg: 70, sea: true, kind: "co2", run: null };
      el.innerHTML = `${ui.head(L("Outils d’apnée", "Freediving tools"), "train")}
        <div class="callout trap"><span class="eyebrow">${L("Sécurité", "Safety")}</span>${L("Les tables se font <b>à sec</b>, assis ou allongé, <b>avec quelqu’un</b> qui surveille. Jamais dans l’eau seul, jamais en conduisant. Contenu à faire valider par ton moniteur d’apnée.", "Tables are done <b>on dry land</b>, sitting or lying, <b>with someone watching</b>. Never alone in the water, never while driving. To be validated by your freediving instructor.")}</div>
        <section class="card stack" id="apT"><h2 class="h3">${L("Tables CO₂ et O₂", "CO₂ and O₂ tables")}</h2>
          <label class="field"><span>${L("Ma meilleure apnée statique (secondes)", "My best static hold (seconds)")}</span><input id="apBest" type="number" inputmode="numeric" min="30" max="480" step="5" value="${st.best}"></label>
          <div class="seg" role="group"><button class="on" data-k="co2" aria-pressed="true">${L("Table CO₂", "CO₂ table")}</button><button data-k="o2" aria-pressed="false">${L("Table O₂", "O₂ table")}</button></div>
          <p class="small muted" id="apNote"></p><div id="apRows"></div>
          <div id="apRun" class="stack"></div>
        </section>
        <section class="card stack" id="apL"><h2 class="h3">${L("Lestage : point de départ", "Weighting: a starting point")}</h2>
          <label class="field"><span>${L("Poids (kg)", "Weight (kg)")}</span><input id="apKg" type="number" inputmode="numeric" min="40" max="150" value="${st.kg}"></label>
          <label class="field"><span>${L("Combinaison", "Wetsuit")}</span><select id="apMm"><option value="0">${L("Sans combinaison", "No wetsuit")}</option><option value="3">3 mm</option><option value="5" selected>5 mm</option><option value="7">7 mm</option></select></label>
          <label class="field"><span>${L("Eau", "Water")}</span><select id="apSea"><option value="1">${L("Mer", "Sea")}</option><option value="0">${L("Eau douce", "Fresh water")}</option></select></label>
          <div class="card" id="apLR" style="text-align:center"></div>
          <p class="small muted">${L("Estimation prudente, à tester en piscine avec ton moniteur : poumons pleins, tu dois flotter au niveau des yeux ; neutre vers 10 m. On ajuste de 500 g en 500 g. La ceinture se largue toujours d’un geste.", "A cautious estimate to test in a pool with your instructor: lungs full, you should float at eye level; neutral around 10 m. Adjust in 500 g steps. The belt must always release with one move.")}</p>
        </section>`;
      const $ = id => el.querySelector(id);
      const drawL = () => { const v = lestage(+$("#apKg").value || 70, +$("#apMm").value, $("#apSea").value === "1"); $("#apLR").innerHTML = `<b style="font-size:var(--fs-xl,1.8rem)">${String(v).replace(".", ",")} kg</b><div class="small muted">${L("à tester, pas à imposer", "to test, not to impose")}</div>`; };
      const drawT = () => {
        const best = Math.max(30, +$("#apBest").value || 120), rows = table(st.kind, best);
        $("#apNote").textContent = st.kind === "co2" ? L("Apnée fixe, repos de plus en plus court : on s’habitue au CO₂.", "Fixed hold, shorter and shorter rests: you get used to CO₂.") : L("Repos fixe, apnées de plus en plus longues : plus exigeant, à faire encadré.", "Fixed rest, longer and longer holds: more demanding, do it supervised.");
        $("#apRows").innerHTML = `<div class="tbl"><table><tr><th>#</th><th>${L("Repos", "Rest")}</th><th>${L("Apnée", "Hold")}</th></tr>${rows.map((r, i) => `<tr data-i="${i}"><td>${i + 1}</td><td>${mmss(r.rest)}</td><td>${mmss(r.ap)}</td></tr>`).join("")}</table></div>`;
        $("#apRun").innerHTML = `<div id="apClock" class="card" style="text-align:center" aria-live="polite"><div class="small muted">${L("Prêt ?", "Ready?")}</div></div><button class="btn block" id="apGo">${AA.icon("play")} ${L("Lancer la séance", "Start the session")}</button>`;
        $("#apGo").onclick = () => start(rows);
      };
      let timer = null;
      const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
      const start = rows => {
        stop(); let i = 0, ph = "rest", left = rows[0].rest;
        const show = () => { const r = rows[i]; el.querySelectorAll("#apRows tr[data-i]").forEach(tr => tr.style.background = +tr.dataset.i === i ? "var(--surface-2, rgba(120,160,255,.15))" : ""); $("#apClock").innerHTML = `<div class="small muted">${L("Série", "Set")} ${i + 1} / ${rows.length}</div><div style="font-size:2.4rem;font-weight:800">${mmss(left)}</div><b>${ph === "rest" ? L("Repos : respire calmement", "Rest: breathe calmly") : L("Apnée : détends-toi", "Hold: relax")}</b>`; };
        $("#apGo").textContent = L("Arrêter", "Stop"); $("#apGo").onclick = () => { stop(); drawT(); };
        show();
        timer = setInterval(() => {
          if (!document.body.contains(el)) return stop();
          left--; if (left <= 0) { fx.sfx.tap(); fx.buzz && fx.buzz(30); if (ph === "rest") { ph = "hold"; left = rows[i].ap; } else { i++; if (i >= rows.length) { stop(); $("#apClock").innerHTML = `<b>${L("Séance terminée. Respire, bois, repose-toi.", "Session finished. Breathe, drink, rest.")}</b>`; fx.sfx.ok(); return; } ph = "rest"; left = rows[i].rest; } }
          show();
        }, 1000);
      };
      el.querySelectorAll("#apT [data-k]").forEach(b => b.onclick = () => { st.kind = b.dataset.k; el.querySelectorAll("#apT [data-k]").forEach(x => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); }); stop(); drawT(); });
      $("#apBest").onchange = () => { stop(); drawT(); };
      ["#apKg", "#apMm", "#apSea"].forEach(s => $(s).oninput = drawL);
      drawT(); drawL();
      return () => stop();
    }
  });

  /* Entraîner : en apnée, « Calculs et outils » devient « Outils d'apnée ». */
  const V = AA.views;
  const wrap = (name, fn) => { const v = V[name]; if (!v) return; const r = v.render; v.render = (el, args) => { const out = r(el, args); try { fn(el); } catch (e) { console.error(e); } return out; }; };
  wrap("train", el => {
    if (!(AA.univers && AA.univers.current() === "apnee")) return;
    const tile = el.querySelector('.tile[data-t="calculs"]'); if (!tile) return;
    tile.insertAdjacentHTML("afterend", ui.tile("apnee-outils", "timer", "var(--world-n1)", L("Outils d’apnée", "Freediving tools"), L("Tables CO₂ et O₂, lestage", "CO₂ and O₂ tables, weighting")));
  });
})();
