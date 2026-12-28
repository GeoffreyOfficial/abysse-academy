/* =====================================================================
   Abysse Academy · schéma animé « trajet de l'O₂ et du CO₂ » (cours N2
   « Anatomie et physiologie »). SVG + animations SMIL : aucune image ni
   bibliothèque, fonctionne hors ligne. Cœur vu de face (cœur droit à
   gauche de l'image), petite circulation en haut, grande en bas.
   Bouton pause, animation arrêtée si « réduire les animations » et hors écran.
   FR et EN ici même (AA.L). Valeurs : physiologie standard de l'adulte au repos.
   ===================================================================== */
(function () {
  "use strict";
  const C = AA.content;
  const T = 20, N = 30, BEAT = 1.6, BREATH = 5;
  const BLUE = "#4f5fd0", RED = "#dd2f45";

  /* Circuit fermé suivi par le sang : morceaux nommés, chacun en « L x y » ou « C x1 y1 x2 y2 x y ». */
  const START = [146, 310];
  const PARTS = [
    ["od", "L146 412"],                                   /* oreillette droite → valve tricuspide → ventricule droit */
    ["ap", "C146 442 68 442 68 400 L68 215"],             /* artère pulmonaire */
    ["ap2", "C70 180 96 192 112 166"],
    ["cap", "C124 96 160 72 200 72 C240 72 276 96 288 166"], /* capillaire autour de l'alvéole */
    ["vp", "C304 192 334 180 334 215 L334 290 C334 308 322 310 296 310 L254 310"],
    ["og", "L254 412"],
    ["ao", "C254 446 366 440 366 480 L366 520 C366 556 322 540 302 566"],
    ["tis", "C278 650 240 668 200 668 C160 668 122 650 98 566"],
    ["vc", "C78 540 30 556 30 520 L30 336 C30 316 44 310 66 310 L146 310"]
  ];
  const cubic = (p, t) => { const u = 1 - t; return [0, 1].map(k => u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]); };
  function measure() {
    let cur = START, total = 0; const at = {};
    PARTS.forEach(([id, d]) => {
      const from = cur, s = total;
      d.match(/[LC][^LC]*/g).forEach(cmd => {
        const n = cmd.slice(1).trim().split(/\s+/).map(Number), end = n.slice(-2);
        const pts = cmd[0] === "C" ? [cur, [n[0], n[1]], [n[2], n[3]], end] : null;
        let prev = cur;
        for (let i = 1; i <= 24; i++) { const q = pts ? cubic(pts, i / 24) : [cur[0] + (end[0] - cur[0]) * i / 24, cur[1] + (end[1] - cur[1]) * i / 24]; total += Math.hypot(q[0] - prev[0], q[1] - prev[1]); prev = q; }
        cur = end;
      });
      at[id] = { s, e: total, d: `M${from[0]} ${from[1]} ${d}` };
    });
    Object.values(at).forEach(a => { a.s /= total; a.e /= total; });
    return at;
  }
  const LOOP = `M${START[0]} ${START[1]} ` + PARTS.map(p => p[1]).join(" ") + " Z";
  let AT = null;

  const anim = (attr, values, keyTimes, dur, extra) => `<animate attributeName="${attr}" values="${values}" keyTimes="${keyTimes}" dur="${dur}s" repeatCount="indefinite" ${extra || ""}/>`;
  const pulse = (cx, cy, values, keyTimes, body) => `<g transform="translate(${cx} ${cy})"><g><animateTransform attributeName="transform" type="scale" values="${values}" keyTimes="${keyTimes}" dur="${BEAT}s" repeatCount="indefinite"/><g transform="translate(${-cx} ${-cy})">${body}</g></g></g>`;
  /* Valve : deux feuillets, ouverts ou fermés selon la phase du battement. */
  const valve = (open, shut, during) => `<path class="o2-valve" d="${shut}">${during === "diastole"
    ? anim("d", `${open};${open};${shut};${shut};${open}`, "0;.46;.52;.84;1", BEAT)
    : anim("d", `${shut};${shut};${open};${open};${shut}`, "0;.5;.56;.8;1", BEAT)}</path>`;

  function cells() {
    const k = x => x.toFixed(4), c = AT.cap, t = AT.tis;
    let out = "";
    for (let i = 0; i < N; i++) {
      const begin = `begin="-${(i * T / N).toFixed(2)}s"`;
      out += `<g>${i === 0 ? `<circle r="10.5" class="o2-follow"/>` : ""}<circle r="6.2" class="o2-cell" fill="${BLUE}">${anim("fill", `${BLUE};${BLUE};${RED};${RED};${BLUE};${BLUE}`, `0;${k(c.s + (c.e - c.s) * .15)};${k(c.s + (c.e - c.s) * .75)};${k(t.s + (t.e - t.s) * .2)};${k(t.s + (t.e - t.s) * .8)};1`, T, begin)}</circle><circle r="2.2" class="o2-dimple"/>
        <animateMotion dur="${T}s" ${begin} repeatCount="indefinite" path="${LOOP}"/></g>`;
    }
    return out;
  }
  /* Molécules qui traversent une paroi, de [x1,y1] à [x2,y2]. */
  const gas = (kind, moves, dur) => moves.map(([x1, y1, x2, y2], i) => {
    const begin = `begin="-${(i * dur / moves.length).toFixed(2)}s"`;
    return `<g class="o2-gas o2-gas-${kind}" opacity="0">${anim("opacity", "0;1;1;0", "0;.15;.8;1", dur, begin)}<circle r="10"/><text y="3.5">${kind === "o" ? "O₂" : "CO₂"}</text><animateMotion dur="${dur}s" ${begin} repeatCount="indefinite" path="M${x1} ${y1} L${x2} ${y2}"/></g>`;
  }).join("");

  function svg(L, label) {
    AT = AT || measure();
    const TUBES = [["vc", BLUE, 16], ["ap", BLUE, 16], ["ap2", BLUE, 15], ["cap", "url(#o2g-lung)", 14], ["vp", RED, 16], ["ao", RED, 17], ["tis", "url(#o2g-tis)", 14]];
    /* Parois puis lumière, chacune en un seul groupe : pas de taches aux raccords. */
    const tubes = `<g class="o2-walls">${TUBES.map(([id, , w]) => `<path d="${AT[id].d}" stroke-width="${w + 4}"/>`).join("")}</g><g class="o2-lumen">${TUBES.map(([id, stroke, w]) => `<path d="${AT[id].d}" stroke="${stroke}" stroke-width="${w}"/>`).join("")}</g>`;
    const room = (x, y, w, h, cls, sw) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" class="o2-room ${cls}" stroke-width="${sw}"/>`;
    const txt = (x, y, t, cls, rot) => `<text x="${x}" y="${y}" class="${cls || ""}"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ""}>${t}</text>`;
    const atria = "1;1;.9;1;1", atriaK = "0;.28;.4;.52;1", vent = "1;1;.88;.88;1;1", ventK = "0;.48;.64;.76;.9;1";
    return `<svg class="o2co2" viewBox="0 0 400 708" role="img" aria-label="${label}">
    <defs>
      <linearGradient id="o2g-lung" gradientUnits="userSpaceOnUse" x1="120" y1="0" x2="280" y2="0"><stop offset="0" stop-color="${BLUE}"/><stop offset="1" stop-color="${RED}"/></linearGradient>
      <linearGradient id="o2g-tis" gradientUnits="userSpaceOnUse" x1="110" y1="0" x2="290" y2="0"><stop offset="0" stop-color="${BLUE}"/><stop offset="1" stop-color="${RED}"/></linearGradient>
    </defs>
    <path class="o2-lung" d="M184 30 C112 20 34 92 24 190 C18 250 70 262 118 244 C160 228 184 236 186 200 Z"/>
    <path class="o2-lung" d="M216 30 C288 20 366 92 376 190 C382 250 330 262 282 244 C240 228 216 236 214 200 Z"/>
    ${txt(8, 22, L("Poumons", "Lungs"), "o2-title")}
    <!-- alvéole et sa bronchiole -->
    <path class="o2-bronch" d="M200 262 L200 206"/>
    <g transform="translate(200 156)"><g><animateTransform attributeName="transform" type="scale" values="1;1.045;1" dur="${BREATH}s" repeatCount="indefinite"/>
      <path class="o2-alv" d="M-10 66 C-42 72 -70 52 -66 30 C-90 8 -80 -34 -54 -44 C-42 -72 -14 -76 0 -72 C14 -76 42 -72 54 -44 C80 -34 90 8 66 30 C70 52 42 72 10 66 Z"/></g></g>
    ${txt(200, 150, L("Alvéole", "Alveolus"), "o2-mid")}
    <!-- vaisseaux -->
    ${tubes}
    <!-- tissus -->
    ${[[128, 548], [204, 548], [128, 598], [204, 598]].map(([x, y]) => `<rect x="${x}" y="${y}" width="68" height="42" rx="20" class="o2-muscle"/><ellipse cx="${x + 50}" cy="${y + 12}" rx="7" ry="4.5" class="o2-nucleus"/>`).join("")}
    ${txt(200, 537, L("Muscle (tissus)", "Muscle (tissues)"), "o2-mid")}
    <!-- cœur -->
    <path class="o2-heart" d="M92 300 C92 262 160 258 200 282 C240 258 308 262 308 300 C318 400 284 466 214 490 C150 470 90 420 92 300 Z"/>
    ${pulse(146, 310, atria, atriaK, room(104, 278, 84, 66, "o2-venous", 3))}
    ${pulse(254, 310, atria, atriaK, room(212, 278, 84, 66, "o2-arterial", 3))}
    ${pulse(146, 412, vent, ventK, room(104, 362, 84, 100, "o2-venous", 5))}
    ${pulse(254, 412, vent, ventK, room(212, 362, 84, 100, "o2-arterial", 10))}
    ${valve("M128 345 L137 366 M164 345 L155 366", "M128 345 L146 356 M164 345 L146 356", "diastole")}
    ${valve("M236 345 L245 366 M272 345 L263 366", "M236 345 L254 356 M272 345 L254 356", "diastole")}
    ${valve("M107 424 L87 429 M107 453 L87 448", "M107 424 L99 438 M107 453 L99 438", "systole")}
    ${valve("M293 424 L313 429 M293 453 L313 448", "M293 424 L301 438 M293 453 L301 438", "systole")}
    ${cells()}
    <!-- échanges et ventilation -->
    ${gas("o", [[190, 128, 140, 100], [206, 122, 214, 76], [216, 136, 268, 118], [184, 140, 124, 130], [196, 118, 170, 78]], 3)}
    ${gas("c", [[158, 84, 188, 126], [254, 92, 220, 134], [284, 150, 228, 168], [116, 156, 172, 172]], 3.4)}
    ${gas("o", [[190, 266, 190, 196], [190, 266, 176, 188]], BREATH / 2)}
    ${gas("c", [[212, 190, 212, 268], [228, 184, 212, 268]], BREATH / 2)}
    ${gas("o", [[118, 600, 156, 588], [200, 668, 186, 622], [282, 600, 244, 588], [144, 648, 166, 620]], 2.8)}
    ${gas("c", [[170, 568, 112, 574], [232, 566, 288, 574], [224, 620, 236, 662], [166, 618, 138, 650]], 3.2)}
    <!-- repères -->
    ${txt(122, 298, L("OD", "RA"), "o2-room-t")}${txt(280, 298, L("OG", "LA"), "o2-room-t")}
    ${txt(146, 455, L("VD", "RV"), "o2-room-t")}${txt(234, 455, L("VG", "LV"), "o2-room-t")}
    ${txt(52, 258, L("Artère pulmonaire", "Pulmonary artery"), "o2-mid o2-lbl", -90)}
    ${txt(357, 258, L("Veines pulmonaires", "Pulmonary veins"), "o2-mid o2-lbl", -90)}
    ${txt(14, 430, L("Veines caves", "Venae cavae"), "o2-mid o2-lbl", -90)}
    ${txt(392, 500, L("Aorte", "Aorta"), "o2-mid o2-lbl", -90)}
    ${txt(146, 505, L("Cœur droit", "Right heart"), "o2-mid")}${txt(254, 505, L("Cœur gauche", "Left heart"), "o2-mid")}
    ${txt(200, 697, L("Capillaires", "Capillaries"), "o2-mid o2-lbl")}
    </svg>`;
  }

  function figure() {
    const L = AA.L;
    const label = L("Schéma animé. Le sang pauvre en oxygène, en bleu, va du cœur droit aux poumons par l’artère pulmonaire. Autour des alvéoles il prend l’oxygène et rend le gaz carbonique : il devient rouge, revient au cœur gauche par les veines pulmonaires, part dans l’aorte vers les tissus, y laisse l’oxygène, se charge en gaz carbonique et revient au cœur droit par les veines caves.",
      "Animated diagram. Oxygen-poor blood, in blue, goes from the right heart to the lungs through the pulmonary artery. Around the alveoli it takes up oxygen and gives off carbon dioxide: it turns red, returns to the left heart through the pulmonary veins, leaves through the aorta to the tissues, gives them oxygen, picks up carbon dioxide and returns to the right heart through the venae cavae.");
    const steps = [
      [L("Cœur droit", "Right heart"), L("Le sang revient des organes par les veines caves, pauvre en O₂. Oreillette droite, valve tricuspide, ventricule droit.", "Blood returns from the organs through the venae cavae, low in O₂. Right atrium, tricuspid valve, right ventricle.")],
      [L("Artère pulmonaire", "Pulmonary artery"), L("Le ventricule droit l’envoie aux poumons. C’est une artère, mais elle transporte du sang pauvre en O₂.", "The right ventricle sends it to the lungs. It is an artery, yet it carries oxygen-poor blood.")],
      [L("Hématose, dans l’alvéole", "Gas exchange in the alveolus"), L("Chaque gaz va de là où sa pression est forte vers là où elle est faible : l’O₂ entre dans le sang, le CO₂ sort et sera expiré.", "Each gas moves from high pressure to low pressure: O₂ enters the blood, CO₂ leaves and is breathed out.")],
      [L("Cœur gauche", "Left heart"), L("Retour par les veines pulmonaires (sang riche en O₂). Oreillette gauche, valve mitrale, ventricule gauche à la paroi épaisse, puis aorte.", "Back through the pulmonary veins (oxygen-rich blood). Left atrium, mitral valve, thick-walled left ventricle, then aorta.")],
      [L("Dans les tissus", "In the tissues"), L("Au niveau des capillaires, l’O₂ passe dans les cellules et le CO₂ qu’elles produisent passe dans le sang.", "In the capillaries, O₂ moves into the cells and the CO₂ they produce moves into the blood.")]
    ];
    const rows = [
      [L("Sang arrivant aux poumons", "Blood reaching the lungs"), "≈ 40", "≈ 46", L("≈ 75 %", "≈ 75%")],
      [L("Air dans l’alvéole", "Air in the alveolus"), "≈ 100", "≈ 40", "·"],
      [L("Sang quittant les poumons", "Blood leaving the lungs"), "≈ 95 – 100", "≈ 40", L("≈ 98 %", "≈ 98%")]
    ];
    if (typeof requestAnimationFrame === "function") requestAnimationFrame(boot);
    return `<figure class="diagram o2fig">
      <div class="o2-wrap">
        <div class="o2-scene">${svg(L, label)}<button type="button" class="o2-btn" data-o2-toggle aria-pressed="false">${L("❚❚ Pause", "❚❚ Pause")}</button></div>
        <div class="o2-side">
          <ul class="o2-legend">
            <li><i class="o2-k o2-k-red"></i>${L("sang riche en O₂", "oxygen-rich blood")}</li>
            <li><i class="o2-k o2-k-blue"></i>${L("sang pauvre en O₂", "oxygen-poor blood")}</li>
            <li><i class="o2-k o2-k-o"></i>${L("molécule d’O₂", "O₂ molecule")}</li>
            <li><i class="o2-k o2-k-c"></i>${L("molécule de CO₂", "CO₂ molecule")}</li>
            <li><i class="o2-k o2-k-f"></i>${L("un globule à suivre", "one cell to follow")}</li>
          </ul>
          <ol class="o2-steps">${steps.map(([h, p]) => `<li><b>${h}</b><span>${p}</span></li>`).join("")}</ol>
          <details class="o2-more"><summary>${L("Les chiffres et le lien avec la plongée", "Figures and the link with diving")}</summary>
            <table><tr><th>${L("Au repos (mmHg)", "At rest (mmHg)")}</th><th>PO₂</th><th>PCO₂</th><th>${L("Hémoglobine saturée", "Haemoglobin saturation")}</th></tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>
            <ul>
              <li>${L("Air inspiré : environ 21 % d’O₂ et 0,04 % de CO₂. Air expiré : environ 16 % d’O₂ et 4 à 5 % de CO₂.", "Inhaled air: about 21% O₂ and 0.04% CO₂. Exhaled air: about 16% O₂ and 4 to 5% CO₂.")}</li>
              <li>${L("L’O₂ voyage surtout fixé sur l’hémoglobine des globules rouges. Le CO₂ voyage surtout dissous sous forme de bicarbonates dans le plasma.", "O₂ travels mostly bound to the haemoglobin of red blood cells. CO₂ travels mostly as bicarbonate dissolved in the plasma.")}</li>
              <li>${L("En plongée, l’azote suit le même chemin : il se dissout dans les tissus à la descente et au fond, puis repart vers les poumons à la remontée. Les petites bulles veineuses sont normalement arrêtées dans les capillaires des poumons.", "When diving, nitrogen follows the same route: it dissolves into the tissues on descent and at depth, then goes back to the lungs on ascent. Small venous bubbles are normally stopped in the lung capillaries.")}</li>
            </ul>
          </details>
        </div>
      </div>
      <figcaption>${L("Le trajet de l’O₂ et du CO₂. Schéma simplifié et au ralenti, cœur vu de face : son côté droit est à gauche de l’image. Le bleu est une convention, le vrai sang pauvre en O₂ est rouge sombre.", "The route of O₂ and CO₂. Simplified, slowed-down diagram, heart seen from the front: its right side is on the left of the picture. Blue is a convention, real oxygen-poor blood is dark red.")}</figcaption>
    </figure>`;
  }

  /* Pause : choix de la personne, « réduire les animations » au départ, et hors écran. */
  const reduced = () => AA.a11y ? AA.a11y.reduced() : matchMedia("(prefers-reduced-motion: reduce)").matches;
  function apply(fig) {
    const s = fig.querySelector("svg.o2co2"), b = fig.querySelector("[data-o2-toggle]");
    if (!s || !s.pauseAnimations) return;
    if (fig.__paused || fig.__off) s.pauseAnimations(); else s.unpauseAnimations();
    b.textContent = fig.__paused ? AA.L("▶ Lire l’animation", "▶ Play the animation") : AA.L("❚❚ Pause", "❚❚ Pause");
    b.setAttribute("aria-pressed", String(!!fig.__paused));
  }
  let io = null;
  function boot() {
    document.querySelectorAll(".o2fig").forEach(fig => {
      if (fig.__o2) return; fig.__o2 = true;
      const s = fig.querySelector("svg.o2co2");
      fig.__paused = reduced();
      if (fig.__paused && s.setCurrentTime) s.setCurrentTime(1.4);
      fig.querySelector("[data-o2-toggle]").addEventListener("click", () => { fig.__paused = !fig.__paused; apply(fig); });
      if ("IntersectionObserver" in window) {
        io = io || new IntersectionObserver(es => es.forEach(e => { e.target.__off = !e.isIntersecting; apply(e.target); }), { rootMargin: "80px 0px" });
        io.observe(fig);
      }
      apply(fig);
    });
  }

  C.addDiagrams({ o2co2: figure });
})();
