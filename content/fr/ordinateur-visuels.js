/* =====================================================================
   Abysse Academy · cours « L’ordinateur de plongée » : dessins de
   l’écran (zones numérotées, quatre situations) et menus regroupés.
   Dessins originaux, valeurs fictives. FR et EN ici (AA.L au rendu).
   Signalement #19.
   ===================================================================== */
(function () {
  "use strict";
  const C = AA.content;
  const L = (fr, en) => AA.L(fr, en);
  const n = k => `<i class="od-n">${k}</i>`;
  const asc = on => `<span class="dc-asc">${[1, 2, 3, 4, 5].map(k => `<i class="${k <= on ? "on" : ""}${k >= 4 && k <= on ? " hot" : ""}"></i>`).join("")}</span>`;
  /* Un écran : haut (message, air), deux grandes valeurs, bas (max, durée, vitesse). */
  const screen = s => `<div class="dc-scr"><div class="dc-top"><span>${s.al ? `<b class="dc-al">${s.al}</b>` : L("AIR", "AIR")}</span><span>${s.bar || ""}</span></div>
    <div class="dc-main">${s.main.map(([lbl, val, unit, deco]) => `<div><small>${lbl}</small><b class="${deco ? "dc-deco" : ""}">${val}${unit ? `<i>${unit}</i>` : ""}</b></div>`).join("")}</div>
    <div class="dc-bot"><span>${s.l || ""}</span><span>${s.m || ""}</span>${asc(s.v || 0)}</div></div>`;
  const depth = () => L("PROF", "DEPTH");

  C.addDiagrams({
    "n2-ordi-ecran": () => `<figure class="diagram od">
      <div class="od-watch" role="img" aria-label="${L("Écran d’ordinateur de plongée : profondeur, durée, temps sans palier, vitesse de remontée, paliers", "Dive computer screen: depth, time, no-stop time, ascent rate, stops")}"><div class="dc-scr">
        <div class="od-row">${n(1)}<div><small>${depth()}</small><b>18.2<i>m</i></b></div><span class="od-side">MAX 21.4</span></div>
        <div class="od-row">${n(2)}<div><small>${L("DURÉE", "DIVE TIME")}</small><b>24<i>min</i></b></div></div>
        <div class="od-row">${n(3)}<div><small>NDL</small><b>14<i>min</i></b></div></div>
        <div class="od-row">${n(4)}<div><small>${L("VITESSE", "ASCENT")}</small>${asc(2)}</div></div>
        <div class="od-row">${n(5)}<div><small>${L("PALIER", "STOP")}</small><b class="od-txt">${L("SÉCU 3 m · 3’", "SAFETY 3 m · 3’")}</b></div></div>
      </div></div>
      <ol class="od-key">
        <li>${n(1)}<span><b>${L("Profondeur", "Depth")}</b> ${L("actuelle, et maximale atteinte.", "now, and the deepest reached.")}</span></li>
        <li>${n(2)}<span><b>${L("Durée", "Time")}</b> ${L("depuis le début de la descente.", "since the start of the descent.")}</span></li>
        <li>${n(3)}<span><b>NDL</b> ${L("minutes restantes sans palier obligatoire.", "minutes left with no mandatory stop.")}</span></li>
        <li>${n(4)}<span><b>${L("Vitesse de remontée", "Ascent rate")}</b> ${L("trop de barres = alarme.", "too many bars = alarm.")}</span></li>
        <li>${n(5)}<span><b>${L("Palier", "Stop")}</b> ${L("de sécurité conseillé ou obligatoire : profondeur et durée.", "advised safety stop or mandatory stop: depth and duration.")}</span></li>
      </ol>
      <figcaption>${L("Dessin d’un écran type, valeurs fictives : la disposition change selon les modèles. Lis le manuel du tien.", "Drawing of a typical screen, made-up values: the layout changes from model to model. Read your own manual.")}</figcaption></figure>`,

    "n2-ordi-cas": () => {
      const cases = [
        [{ main: [[depth(), "18.0", "m"], ["NDL", "6", "min"]], l: "MAX 19", m: "31 min", v: 1, bar: "110 bar" },
          L("NDL qui fond", "NDL running out"), L("Tu préviens et vous remontez un peu.", "You tell your buddy and you both go up a bit.")],
        [{ al: "SLOW", main: [[depth(), "12.4", "m"], ["NDL", "22", "min"]], l: "MAX 22", m: "34 min", v: 5, bar: "90 bar" },
          L("Remontée trop rapide", "Ascending too fast"), L("Tu ralentis, tu purges, tu te stabilises.", "You slow down, vent your BCD and stabilise.")],
        [{ al: "DECO", main: [[depth(), "9.0", "m"], [L("PALIER", "STOP"), "3 m · 4’", "", true]], l: "MAX 32", m: "41 min", v: 1, bar: "80 bar" },
          L("Palier obligatoire", "Mandatory stop"), L("Tu le fais, à cette profondeur, en entier.", "You do it, at that depth, in full.")],
        [{ al: "NO FLY", main: [[L("SURFACE", "SURFACE"), "1:12", "h"], [L("AVION", "FLIGHT"), "18 h", "", true]], l: "MAX 28", m: "", v: 0 },
          L("Après la plongée", "After the dive"), L("Pas d’avion avant la fin du délai.", "No flying until the time is up.")]
      ];
      return `<figure class="diagram od"><div class="od-grid">${cases.map(([s, t, d]) => `<div class="od-case">${screen(s)}<b>${t}</b><span>${d}</span></div>`).join("")}</div>
        <figcaption>${L("Quatre écrans à reconnaître (dessins, valeurs fictives).", "Four screens to recognise (drawings, made-up values).")}</figcaption></figure>`;
    },

    "n2-ordi-menus": () => {
      const groups = [
        ["gear", L("Avant : réglages", "Before: settings"), [L("Mélange (air ou Nitrox)", "Gas (air or Nitrox)"), L("Facteur de prudence", "Conservatism"), L("Altitude", "Altitude"), L("Heure et batterie", "Clock and battery")]],
        ["watch", L("Pendant : plongée", "During: dive"), [L("Profondeur et durée", "Depth and time"), L("NDL ou paliers", "NDL or stops"), L("Vitesse de remontée", "Ascent rate"), L("Alarmes", "Alarms")]],
        ["layers", L("Après : surface", "After: surface"), [L("Désaturation", "Desaturation"), L("Intervalle de surface", "Surface interval"), L("Plongée successive", "Repetitive dive"), L("Avion (NO FLY)", "Flying (NO FLY)")]],
        ["scroll", L("Carnet", "Logbook"), [L("Plongées passées", "Past dives"), L("Profil de chaque plongée", "Profile of each dive")]]
      ];
      return `<figure class="diagram od"><div class="od-grid">${groups.map(([ic, t, items]) => `<div class="od-menu"><b>${AA.icon(ic)}<span>${t}</span></b><ul>${items.map(i => `<li>${i}</li>`).join("")}</ul></div>`).join("")}</div>
        <figcaption>${L("Les menus rangés en quatre familles. Les noms exacts changent selon la marque.", "The menus sorted into four families. Exact names vary by brand.")}</figcaption></figure>`;
    }
  });
})();
