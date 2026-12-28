/* Abysse Academy 2.55.1 · APNÉE · schémas des cours (volume, flottabilité, BTT, tables, secours…).
   Réutilise les constructeurs de content/fr/diagrams-plus.js (C.dgb) et le même style. */
(function () {
  "use strict";
  const C = AA.content, D = C.dgb || {};
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const fig = (vb, body, cap) => `<figure class="diagram anim"><svg viewBox="${vb}" role="img" aria-label="${esc(cap)}">${body}</svg><figcaption>${cap}</figcaption></figure>`;
  const T = {};

  /* Volume des poumons selon la profondeur (loi de Mariotte). */
  T["ap-volume"] = () => {
    const rows = [[0, 100], [10, 50], [20, 33], [30, 25], [40, 20]];
    return fig("0 0 520 230", `<text x="10" y="18" class="d-strong">Volume des poumons selon la profondeur</text>` + rows.map(([d, v], i) => {
      const y = 34 + i * 36; return `<g class="an-step" style="--i:${i}"><text x="6" y="${y + 18}" class="d-text">${d} m</text><text x="62" y="${y + 18}" class="d-text">${d + 10 > 10 ? (d / 10 + 1) + " bar" : "1 bar"}</text>
        <rect x="120" y="${y}" width="${v * 3.4}" height="24" rx="12" class="${i ? "d-pri" : "d-gold"} grow-bar"/><text x="${130 + v * 3.4}" y="${y + 17}" class="d-strong">${v} %</text></g>`; }).join(""),
      "Plus on descend, plus l’air des poumons est comprimé : la moitié à 10 m, le quart à 30 m. Les plus fortes variations sont près de la surface.");
  };

  /* Flottabilité : positive en surface, neutre vers 10 m, négative en dessous (chute libre). */
  T["ap-flotte"] = () => fig("0 0 520 230", `<line x1="60" y1="20" x2="60" y2="210" class="s-line" stroke-width="2"/><text x="66" y="16" class="d-text">profondeur</text>
      <rect x="62" y="30" width="440" height="44" class="d-ok" opacity=".18"/><rect x="62" y="74" width="440" height="30" class="d-gold" opacity=".2"/><rect x="62" y="104" width="440" height="100" class="d-bad" opacity=".14"/>
      <text x="76" y="56" class="t-ok">0 à 8 m · flottabilité positive : on remonte tout seul</text>
      <text x="76" y="94" class="t-gold">≈ 10 m · neutre</text>
      <text x="76" y="140" class="t-bad">au-delà · négative : chute libre, on se laisse tomber</text>
      <text x="76" y="176" class="d-text">La combinaison s’écrase et les poumons se compriment :</text><text x="76" y="196" class="d-text">on devient plus lourd à mesure qu’on descend.</text>
      <circle r="8" class="d-gold an-move"><animateMotion dur="7s" repeatCount="indefinite" path="M30 36 L30 170 L30 36"/></circle>`,
      "Le lestage vise une flottabilité légèrement positive en surface et neutre vers 10 m.");

  /* Tables CO₂ et O₂ : ce qui change d’une série à l’autre. */
  T["ap-tables"] = () => {
    const co2 = [[120, 60], [105, 60], [90, 60], [75, 60], [60, 60], [45, 60]], o2 = [[120, 60], [120, 75], [120, 90], [120, 105], [120, 120], [120, 135]];
    const col = (x0, arr, name, note) => `<text x="${x0}" y="20" class="d-strong">${name}</text>` + arr.map(([r, a], i) => { const y = 32 + i * 26; return `<g class="an-step" style="--i:${i}"><rect x="${x0}" y="${y}" width="${r * 0.9}" height="9" rx="4" class="d-soft"/><rect x="${x0}" y="${y + 11}" width="${a * 0.9}" height="9" rx="4" class="d-pri"/></g>`; }).join("") + `<text x="${x0}" y="206" class="d-text">${note}</text>`;
    return fig("0 0 520 220", col(10, co2, "Table CO₂", "repos qui raccourcit") + col(270, o2, "Table O₂", "apnée qui s’allonge") + `<text x="10" y="222" class="d-text"></text>`,
      "Barre claire : repos. Barre bleue : apnée. Table CO₂ : repos de plus en plus court. Table O₂ : apnées de plus en plus longues. Toujours à sec, avec un binôme.");
  };

  /* Deux signaux : le CO₂ prévient, le manque d’oxygène presque pas. */
  T["ap-alarmes"] = () => fig("0 0 520 200", `<text x="10" y="20" class="d-strong">Pendant l’apnée…</text>
      <rect x="10" y="36" width="240" height="120" rx="16" class="d-soft"/><text x="130" y="62" class="t-ok" text-anchor="middle">CO₂ qui monte</text>
      <text x="130" y="88" class="d-text" text-anchor="middle">contractions, gêne dans la gorge</text><text x="130" y="110" class="d-text" text-anchor="middle">= une alarme qui prévient</text><text x="130" y="140" class="d-strong" text-anchor="middle">on remonte calmement</text>
      <rect x="270" y="36" width="240" height="120" rx="16" class="d-soft"/><text x="390" y="62" class="t-bad" text-anchor="middle">Oxygène qui baisse</text>
      <text x="390" y="88" class="d-text" text-anchor="middle">presque aucun signe</text><text x="390" y="110" class="d-text" text-anchor="middle">= syncope sans prévenir</text><text x="390" y="140" class="d-strong" text-anchor="middle">le binôme surveille</text>
      <text x="260" y="186" class="d-text" text-anchor="middle">L’hyperventilation fait taire la 1ʳᵉ alarme, pas la 2ᵉ.</text>`,
      "Deux signaux différents : le CO₂ avertit, le manque d’oxygène presque pas.");

  /* Profil d’une apnée en mer : descente, fond, remontée, protocole. */
  T["ap-profil"] = () => D.profile ? D.profile({ depth: 30, down: "descente", bottom: "fond", up: "remontée calme" }, "Une apnée en mer : descente détendue (canard puis chute libre), demi-tour, remontée calme, puis protocole de surface.") : "";

  const flows = {
    "ap-btt": () => D.flow([["Blow : souffler", "Souffler sur le visage : le réflexe fait souvent reprendre une inspiration."], ["Tap : tapoter", "Tapoter les joues avec la main, sans brusquerie."], ["Talk : parler", "Parler fort, appeler par son prénom, demander le signe OK."], ["Pas de reprise ?", "Alerter, ventiler, sortir de l’eau, oxygène."]], "BTT : les trois gestes qui rappellent un apnéiste, puis la suite."),
    "ap-protocole": () => D.flow([["Visage hors de l’eau", "Dès la surface : inspirer, retirer le masque."], ["Signe OK", "Un signe clair, volontaire."], ["« Ça va »", "Dit à voix haute. Un faux OK, ou rien : le binôme agit."], ["Surveillance ≈ 30 s", "Le binôme reste à portée de main, regarde la respiration."]], "Le protocole de surface après chaque apnée."),
    "ap-secours": () => D.flow([["Visage hors de l’eau", "Voies aériennes libres, masque retiré."], ["BTT", "Souffler, tapoter, parler."], ["Alerter", "VHF 16, 196 ou 112 : qui, où, quoi, état, gestes faits."], ["Ventiler", "Si pas de respiration : insufflations, jusqu’à la reprise."], ["Oxygène et surveillance", "Au chaud, noter l’heure, pas de remise à l’eau."]], "La chaîne de secours RIFAA, de la surface à la prise en charge."),
    "ap-oreilles": () => D.flow([["Dès 1 à 2 m", "On équilibre avant que ça fasse mal."], ["Souvent", "Tous les 1 à 2 m au début, puis selon les sensations."], ["Douleur ?", "On arrête de descendre, on remonte un peu."], ["Ça ne passe pas ?", "On renonce : on ne force jamais."]], "Équilibrer ses oreilles : tôt, souvent, sans forcer."),
    "ap-plan": () => D.flow([["Météo et site", "Courant, houle, visibilité, accès."], ["Équipe et rôles", "Responsable de séance, binômes, sécurité."], ["Matériel", "Bouée, ligne, lest, oxygène, VHF."], ["Plan d’urgence", "Qui alerte, où est l’oxygène, où est l’hôpital."], ["Débriefing", "Notes de profondeur, temps, sensations."]], "Préparer une séance : de la météo au débriefing."),
    "ap-chaine": () => D.flow([["Respirer et se détendre", "Respiration calme, corps relâché, aucune hyperventilation."], ["Descendre", "Canard, oreilles équilibrées, palmage ample."], ["Remonter", "Face à la surface, sans sprint."], ["Protocole de surface", "OK, « ça va », surveillance."]], "Une apnée complète, de la préparation au protocole."),
    "ap-hypo-ch": () => D.flow([["Séance trop intense", "Apnées trop longues ou trop rapprochées."], ["Manque d’oxygène", "Le cerveau « se coupe » : LMC puis syncope."], ["En fin de remontée", "La pression baisse, l’oxygène aussi."], ["Binôme présent", "Il réagit tout de suite : BTT, alerte, oxygène."]], "Comment une syncope arrive, et pourquoi le binôme est indispensable.")
  };
  const out = {};
  Object.keys(T).forEach(k => out[k] = T[k]);
  Object.keys(flows).forEach(k => { if (D.flow) out[k] = flows[k]; });
  C.addDiagrams(out);
  C.apnee.schema = id => `<figure data-diagram="${id}"></figure>`;
})();
