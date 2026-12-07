/* =====================================================================
   Abysse Academy · dessins des créatures légendaires (kraken, grand requin
   blanc, baleine à bosse, calmar géant).
   AA.legendArt(id, colors) renvoie le contenu d'un SVG de viewBox 0 0 600 400,
   vue de profil, TÊTE À DROITE (comme js/ui/creatures.js). Dégradés (dos
   sombre, ventre clair), reflets, ombres, détails réalistes ; queue, nageoires
   et tentacules ondulent par CSS (classes lg-*, css/legendaires.css, coupées si
   « réduire les animations »). Utilisé par l'événement rare (legendaires.js)
   et par l'aquarium (formes kraken, requin, baleine, calmar de creatures.js).
   Si colors[0] vaut var(--surface-3) : silhouette grise (espèce pas encore vue).
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA;
  let uid = 0;
  const f1 = n => Math.round(n * 10) / 10;

  /* Ruban effilé le long d'une ligne médiane : points [[x,y]...], largeur w0 → w1. */
  function ribbon(pts, w0, w1) {
    const L = [], R = [], n = pts.length;
    pts.forEach((p, i) => {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
      let dx = b[0] - a[0], dy = b[1] - a[1]; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
      const w = (w0 + (w1 - w0) * i / (n - 1)) / 2;
      L.push([p[0] - dy * w, p[1] + dx * w]); R.push([p[0] + dy * w, p[1] - dx * w]);
    });
    const all = L.concat(R.reverse());
    return "M" + all.map(p => f1(p[0]) + " " + f1(p[1])).join("L") + "Z";
  }
  /* Ligne médiane courbe : départ, direction initiale (rad), longueur, courbure par pas. */
  function curve(x, y, a, len, bend, steps) {
    const pts = [[x, y]], st = len / steps;
    for (let i = 0; i < steps; i++) { a += bend * (1 + i / steps * .6); x += Math.cos(a) * st; y += Math.sin(a) * st; pts.push([x, y]); }
    return pts;
  }
  const grad = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(s => `<stop offset="${s[0]}" stop-color="${s[1]}"${s[2] != null ? ` stop-opacity="${s[2]}"` : ""}/>`).join("")}</linearGradient>`;
  const rad = (id, cx, cy, r, stops) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(s => `<stop offset="${s[0]}" stop-color="${s[1]}" stop-opacity="${s[2]}"/>`).join("")}</radialGradient>`;
  const eye = (x, y, r, iris) => `<circle cx="${x}" cy="${y}" r="${r * 1.35}" fill="#06101a" opacity=".5"/><circle cx="${x}" cy="${y}" r="${r}" fill="${iris}"/><circle cx="${x + r * .12}" cy="${y}" r="${r * .62}" fill="#04080e"/><circle cx="${x + r * .42}" cy="${y - r * .4}" r="${r * .24}" fill="#fff" opacity=".92"/>`;

  /* ---------- Grand requin blanc ---------- */
  function shark(k) {
    return `<defs>${grad(k + "b", [[0, "#2f4256"], [.46, "#5e7388"], [.53, "#9fb0be"], [.6, "#e9eff3"], [1, "#fbfdfe"]])}
      ${grad(k + "f", [[0, "#3a4e63"], [1, "#22313f"]])}${rad(k + "h", .62, .28, .5, [[0, "#fff", .5], [1, "#fff", 0]])}
      ${grad(k + "s", [[0, "#000", 0], [.7, "#000", 0], [1, "#04101c", .38]])}</defs>
      <ellipse cx="318" cy="352" rx="210" ry="14" fill="#000" opacity=".14"/>
      <g class="lg-tail" style="transform-origin:160px 192px">
        <path d="M176 182C146 174 112 128 38 30c32 66 50 118 62 158-12 36-30 82-56 132 68-46 104-82 134-118z" fill="url(#${k}f)"/>
        <path d="M120 150c-6 22-6 44 0 62" stroke="#0b1620" stroke-width="2" fill="none" opacity=".35"/></g>
      <path class="lg-fin2" d="M236 238c-10 22-24 38-44 50 22-6 40-12 56-24z" fill="url(#${k}f)"/>
      <path class="lg-fin2" d="M206 224c-6 14-16 24-30 32 14-2 26-6 36-14z" fill="url(#${k}f)" opacity=".8"/>
      <path d="M582 202C528 138 420 98 300 106C220 110 150 140 124 192c36 22 106 58 180 64 116 8 218-18 278-54z" fill="url(#${k}b)"/>
      <path d="M582 202C528 138 420 98 300 106C220 110 150 140 124 192c36 22 106 58 180 64 116 8 218-18 278-54z" fill="url(#${k}s)"/>
      <path d="M582 202C528 138 420 98 300 106C220 110 150 140 124 192c36 22 106 58 180 64 116 8 218-18 278-54z" fill="url(#${k}h)"/>
      <path d="M318 108c14-52 52-90 88-100-14 38-16 74-8 104z" fill="url(#${k}f)"/>
      <path d="M346 96c18-30 38-52 58-70" stroke="#fff" stroke-width="2" opacity=".18" fill="none"/>
      <g class="lg-fin"><path d="M440 224c-24 40-70 74-122 94 40-8 74-24 104-50 14-12 22-24 30-34z" fill="url(#${k}f)"/><path d="M430 232c-24 28-56 52-92 68" stroke="#fff" stroke-width="2" opacity=".15" fill="none"/></g>
      <path d="M296 250c8 14 24 30 44 38-14-14-22-26-26-40z" fill="url(#${k}f)" opacity=".9"/>
      <g stroke="#10212e" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"><path d="M476 168c6 10 6 20 2 30"/><path d="M488 166c6 10 6 20 2 32"/><path d="M500 166c5 10 6 20 2 30"/><path d="M512 168c5 8 5 16 1 26"/></g>
      <path d="M582 202c-22 14-46 26-74 32" stroke="#0b1620" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".6"/>
      <path d="M570 206l-6 12 11-5zM552 214l-4 13 10-7zM534 222l-2 12 10-8zM516 227l0 11 9-8z" fill="#fff" opacity=".92"/>
      <circle cx="548" cy="178" r="13" fill="#0a1a28" opacity=".25"/>${eye(548, 178, 6.2, "#0a121a")}
      <circle cx="590" cy="190" r="2" fill="#0a1a28" opacity=".55"/>
      <path d="M130 196c60 18 124 40 176 46" stroke="#cdd9e1" stroke-width="2" opacity=".4" fill="none"/>`;
  }

  /* ---------- Baleine à bosse ---------- */
  function whale(k) {
    return `<defs>${grad(k + "b", [[0, "#1b2b3c"], [.5, "#34495e"], [.58, "#6f8396"], [.66, "#c9d4dc"], [1, "#e9eff3"]])}
      ${grad(k + "f", [[0, "#26384a"], [1, "#16222f"]])}${rad(k + "h", .6, .22, .55, [[0, "#cfe6f5", .45], [1, "#fff", 0]])}
      ${grad(k + "s", [[0, "#000", 0], [.7, "#000", 0], [1, "#020a14", .4]])}</defs>
      <ellipse cx="310" cy="360" rx="230" ry="12" fill="#000" opacity=".12"/>
      <g class="lg-tail" style="transform-origin:130px 188px">
        <path d="M150 186C112 180 86 170 62 150c-14-10-30-30-42-60 20 12 42 22 62 28 6-14 6-30 0-44 18 12 28 28 34 46 8-20 22-34 40-42-6 18-8 34-4 48 24 4 40 4 56 2-20 20-40 36-58 52z" fill="url(#${k}f)"/>
        <path d="M150 186c-26-8-48-20-66-40" stroke="#6f8396" stroke-width="2" opacity=".3" fill="none"/></g>
      <path d="M580 214c-20-70-100-116-210-122-100-4-172 26-232 84 18 20 44 34 80 44 100 26 232 14 322-4 20-4 32-6 40-16z" fill="url(#${k}b)"/>
      <path d="M580 214c-20-70-100-116-210-122-100-4-172 26-232 84 18 20 44 34 80 44 100 26 232 14 322-4 20-4 32-6 40-16z" fill="url(#${k}s)"/>
      <path d="M580 214c-20-70-100-116-210-122-100-4-172 26-232 84 18 20 44 34 80 44 100 26 232 14 322-4 20-4 32-6 40-16z" fill="url(#${k}h)"/>
      <path d="M308 96c10-14 24-18 32-6 4 8-2 14-8 16z" fill="#1d2e40"/>
      <g stroke="#9fb3c2" stroke-width="2" fill="none" opacity=".4" stroke-linecap="round">${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${470 - i * 26} ${236 + i * 3}c-30 14-70 18-110 16"/>`).join("")}</g>
      <g fill="#c4d1da" opacity=".7">${[[560, 190], [540, 182], [524, 174], [566, 204], [552, 196], [572, 212]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.4"/>`).join("")}</g>
      <g class="lg-fin" style="transform-origin:402px 232px"><path d="M412 236C370 262 318 304 262 352c-6 6 2 12 10 8 60-30 118-62 160-90 14-10 22-18 24-30z" fill="url(#${k}f)"/><path d="M402 250c-40 24-84 56-124 90" stroke="#e9eff3" stroke-width="3" opacity=".5" fill="none"/>
        ${[0, 1, 2, 3, 4].map(i => `<circle cx="${366 - i * 24}" cy="${280 + i * 16}" r="2.6" fill="#e9eff3" opacity=".55"/>`).join("")}</g>
      <path d="M552 232c-30 16-66 20-100 16" stroke="#0e1a26" stroke-width="3" fill="none" opacity=".55" stroke-linecap="round"/>
      ${eye(494, 214, 5.2, "#2a1c10")}
      <path d="M582 226c-8 6-18 8-26 6" stroke="#0e1a26" stroke-width="2" fill="none" opacity=".4"/>`;
  }

  /* ---------- Calmar géant ---------- */
  function squid(k) {
    const arms = [[-.5, 180], [-.22, 210], [.04, 224], [.28, 200], [.56, 170]].map((a, i) => {
      const pts = curve(236, 200 + (i - 2) * 11, Math.PI + a[0] * .6, a[1], .02 * (i % 2 ? 1 : -1), 12);
      return `<g class="lg-arm" style="animation-delay:-${i * .5}s;transform-origin:236px 200px"><path d="${ribbon(pts, 16, 2)}" fill="url(#${k}a)"/>${pts.filter((p, j) => j > 2 && j % 2 === 0).map(p => `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="2.2" fill="#f6d9d0" opacity=".7"/>`).join("")}</g>`;
    }).join("");
    const tent = [-1, 1].map((s, i) => {
      const pts = curve(240, 200 + s * 8, Math.PI - s * .1, 300, s * .028, 16);
      return `<g class="lg-arm" style="animation-delay:-${1.2 + i * .9}s;transform-origin:240px 200px"><path d="${ribbon(pts, 8, 4)}" fill="url(#${k}a)"/><path d="${ribbon(pts.slice(-5), 12, 22)}" fill="#b9573f"/>${pts.slice(-5).map(p => `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="2.5" fill="#f6d9d0" opacity=".8"/>`).join("")}</g>`;
    }).join("");
    return `<defs>${grad(k + "m", [[0, "#8a2f2a"], [.5, "#c25a47"], [1, "#e9a98f"]])}${grad(k + "a", [[0, "#b24838"], [1, "#d9826a"]])}
      ${rad(k + "h", .55, .2, .55, [[0, "#fff", .45], [1, "#fff", 0]])}${grad(k + "s", [[0, "#000", 0], [.65, "#000", 0], [1, "#2a0808", .4]])}</defs>
      ${tent}${arms}
      <g class="lg-mantle" style="transform-origin:240px 200px">
        <path d="M240 160C300 126 420 124 540 190c-120 66-240 64-300 20-6-18-6-34 0-50z" fill="url(#${k}m)"/>
        <path d="M240 160C300 126 420 124 540 190c-120 66-240 64-300 20-6-18-6-34 0-50z" fill="url(#${k}s)"/>
        <path d="M240 160C300 126 420 124 540 190c-120 66-240 64-300 20-6-18-6-34 0-50z" fill="url(#${k}h)"/>
        <path d="M498 170c28 6 54 14 70 22-16 12-46 16-76 12 8-10 10-22 6-34z" fill="#a8362b"/>
        <g fill="#7a1f1a" opacity=".22">${Array.from({ length: 36 }, (_, i) => `<circle cx="${290 + (i * 37) % 200}" cy="${160 + (i * 53) % 52}" r="${2 + i % 3}"/>`).join("")}</g></g>
      <ellipse cx="270" cy="196" rx="34" ry="30" fill="#b5493a"/>
      <circle cx="274" cy="190" r="23" fill="#e9d9a2"/><circle cx="274" cy="190" r="23" fill="none" stroke="#7a1f1a" stroke-width="3" opacity=".5"/>
      <ellipse cx="276" cy="190" rx="15" ry="11" fill="#05080c"/><circle cx="270" cy="184" r="4.5" fill="#fff" opacity=".9"/>
      <path d="M244 206c-6 12-4 22 6 28" stroke="#7a1f1a" stroke-width="3" fill="none" opacity=".5"/>`;
  }

  /* ---------- Kraken ---------- */
  function kraken(k) {
    const T = [[-1.18, 250, .14], [-.84, 300, -.11], [-.5, 330, .12], [-.2, 350, -.1], [.14, 340, .1], [.5, 320, -.12], [.86, 290, .11], [1.2, 240, -.14]];
    const tents = T.map((t, i) => {
      const pts = curve(190, 214 + (i - 3.5) * 6, Math.PI + t[0] * .5, t[1], t[2] * .55, 18), s = `${k}t`;
      const tip = pts.slice(-6);
      return `<g class="lg-arm" style="animation-delay:-${i * .6}s;animation-duration:${4 + (i % 3) * .8}s;transform-origin:190px 214px"><path d="${ribbon(pts, 46, 4)}" fill="url(#${s})"/>
        <path d="${ribbon(pts.map(p => [p[0], p[1] - 1]), 8, 1)}" fill="#7be0d0" opacity=".22"/>
        ${pts.filter((p, j) => j > 1 && j % 2 === 1).map((p, j) => `<circle cx="${f1(p[0])}" cy="${f1(p[1] + 5)}" r="${Math.max(1.6, 5.5 - j * .6)}" fill="#d9c7ea" opacity=".55"/>`).join("")}
        <path d="${ribbon(tip, 8, 2)}" fill="#4a2f6a"/></g>`;
    }).join("");
    return `<defs>${grad(k + "t", [[0, "#4b3377"], [1, "#2a5d78"]], 1, 0)}${grad(k + "m", [[0, "#2b1e4d"], [.5, "#4a3a86"], [1, "#2c6a86"]])}
      ${rad(k + "h", .6, .22, .55, [[0, "#cfeaff", .5], [1, "#fff", 0]])}${grad(k + "s", [[0, "#000", 0], [.6, "#000", 0], [1, "#0a0618", .45]])}${rad(k + "e", .5, .5, .5, [[0, "#fff6b0", 1], [.5, "#ffb13a", 1], [1, "#d6431f", 1]])}
      ${rad(k + "g", .5, .5, .5, [[0, "#ff9a3c", .55], [1, "#ff9a3c", 0]])}</defs>
      ${tents}
      <g class="lg-mantle" style="transform-origin:300px 200px">
        <path d="M170 214c-4-60 40-120 130-134 90-12 190 30 258 124-24 44-92 84-190 86-86 2-186-12-198-76z" fill="url(#${k}m)"/>
        <path d="M170 214c-4-60 40-120 130-134 90-12 190 30 258 124-24 44-92 84-190 86-86 2-186-12-198-76z" fill="url(#${k}s)"/>
        <path d="M170 214c-4-60 40-120 130-134 90-12 190 30 258 124-24 44-92 84-190 86-86 2-186-12-198-76z" fill="url(#${k}h)"/>
        <g stroke="#7be0d0" stroke-width="2" fill="none" opacity=".28" stroke-linecap="round"><path d="M230 120c40-16 100-10 150 30"/><path d="M250 150c40-10 90 0 130 36"/><path d="M214 180c50-6 100 8 130 40"/></g>
        <g fill="#7be0d0" opacity=".3">${Array.from({ length: 22 }, (_, i) => `<circle cx="${230 + (i * 47) % 280}" cy="${100 + (i * 29) % 110}" r="${1.6 + i % 3}"/>`).join("")}</g></g>
      <circle cx="486" cy="190" r="56" fill="url(#${k}g)"/>
      <circle cx="486" cy="190" r="34" fill="#150c28"/><circle cx="486" cy="190" r="29" fill="url(#${k}e)"/>
      <ellipse cx="490" cy="190" rx="5.5" ry="22" fill="#0a0410"/><circle cx="478" cy="178" r="6" fill="#fff" opacity=".85"/>
      <path d="M440 156c28-18 64-20 90-4" stroke="#1a0f32" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>
      <path d="M548 236c-20 10-44 12-66 8" stroke="#1a0f32" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>`;
  }

  const ART = { kraken, requin: shark, baleine: whale, calmar: squid };
  AA.legendArt = (id, colors) => {
    const k = "lg" + (++uid), f = ART[id] || shark, mystery = colors && /surface-3/.test(String(colors[0]));
    const inner = f(k);
    return mystery ? `<g style="filter:grayscale(1) brightness(.45) contrast(.8)" opacity=".75">${inner}</g>` : inner;
  };
  AA.legendShapes = Object.keys(ART);
})();
