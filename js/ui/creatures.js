/* =====================================================================
   Abysse Academy · créatures dessinées (aquarium, boss, glossaire)
   AA.creature(forme, couleurs) renvoie un SVG (vue de profil, tête à
   droite, viewBox 0 0 120 80). couleurs = [corps, motif, nageoires].
   Formes : fish, wrasse, grouper, bream, damsel, moray, octopus,
   seahorse, jelly, ray, turtle, nudi, star, sunfish, barracuda, scorpion,
   conger, crab, sponge
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA;
  const eye = (x, y, r = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x + r * .25}" cy="${y}" r="${r * .55}" fill="#061018"/><circle cx="${x + r * .45}" cy="${y - r * .4}" r="${r * .22}" fill="#fff" opacity=".9"/>`;
  const tail = (x, y, h, c) => `<path class="cr-tail" d="M${x} ${y}l-16 ${-h}q4 ${h} 0 ${h * 2}z" fill="${c}"/>`;
  const F = {
    fish: ([a, b, c]) => `${tail(30, 40, 14, c)}<path d="M28 40c8-18 52-22 72-4 3 3 3 6 0 9-20 16-64 13-72-5z" fill="${a}"/><path d="M50 26c6-8 18-10 26-6l-6 8z" fill="${c}"/><path d="M46 30v22M60 27v27M74 28v24" stroke="${b}" stroke-width="5" opacity=".8"/>${eye(88, 37)}`,
    wrasse: ([a, b, c]) => `${tail(22, 40, 11, c)}<path d="M20 40c10-13 60-17 82-3 3 2 3 5 0 7-22 13-72 9-82-4z" fill="${a}"/><path d="M28 38c20-4 46-5 66-2" stroke="${b}" stroke-width="4" fill="none"/><path d="M30 46c20 2 40 2 58-1" stroke="${c}" stroke-width="3" fill="none"/>${eye(92, 37, 2.6)}`,
    grouper: ([a, b, c]) => `${tail(24, 42, 16, c)}<path d="M22 42c6-24 60-30 82-8 6 6 6 12 0 17-20 18-76 18-82-9z" fill="${a}"/><path d="M40 20l22-4 10 10z" fill="${c}"/><path d="M96 50c4 0 10-1 12-3l-12-1z" fill="${b}"/>${[[44, 32], [58, 46], [70, 30], [52, 55], [80, 44], [36, 46]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3.2" fill="${b}" opacity=".7"/>`).join("")}${eye(90, 36, 3.4)}`,
    bream: ([a, b, c]) => `${tail(28, 40, 15, c)}<path d="M26 40c6-22 56-26 76-6 4 4 4 8 0 12-20 18-70 16-76-6z" fill="${a}"/><circle cx="36" cy="40" r="5" fill="${b}"/><path d="M48 23v34M62 21v38" stroke="${b}" stroke-width="2" opacity=".5"/>${eye(88, 36)}`,
    damsel: ([a, b, c]) => `${tail(40, 40, 12, c)}<path d="M38 40c4-16 40-20 54-4 3 3 3 6 0 9-14 14-50 11-54-5z" fill="${a}"/><path d="M50 26c8-6 20-6 28 0" stroke="${c}" stroke-width="4" fill="none"/>${eye(82, 37, 2.8)}`,
    moray: ([a, b, c]) => `<path d="M6 58c20-10 30 8 50-6s30-24 50-18c8 3 10 10 4 14-8 5-14 2-22 6-16 8-24 26-48 18-14-4-24 0-34-14z" fill="${a}"/><path d="M12 56c18-8 30 6 46-6s28-20 44-15" stroke="${b}" stroke-width="3" fill="none" stroke-dasharray="3 6"/><path d="M100 44l8 2-8 3" fill="${c}"/>${eye(100, 38, 2.6)}`,
    octopus: ([a, b, c]) => `<ellipse cx="62" cy="28" rx="22" ry="19" fill="${a}"/>${[30, 44, 58, 72, 86].map((x, i) => `<path class="cr-arm" style="animation-delay:-${i * .3}s" d="M${50 + i * 6} 42c-4 12 ${x - 60} 16 ${x - 56} 30" stroke="${a}" stroke-width="7" fill="none" stroke-linecap="round"/>`).join("")}<circle cx="54" cy="22" r="3" fill="${b}"/><circle cx="70" cy="18" r="2.4" fill="${b}"/>${eye(56, 34, 3.2)}${eye(70, 34, 3.2)}`,
    seahorse: ([a, b, c]) => `<path d="M64 10c10 0 16 6 14 14l12 4-12 4c-2 6-8 8-8 14 0 10 10 14 6 24-3 8-14 8-16 0 6 2 10-2 8-6-2-6-12-10-12-22 0-10 8-14 6-20-4 0-8-4-6-8 2-3 4-4 8-4z" fill="${a}"/><path d="M58 30c4 4 4 10 0 14" stroke="${b}" stroke-width="3" fill="none"/><path d="M54 40l-8 4 8 4z" fill="${c}"/>${eye(68, 18, 2.4)}`,
    jelly: ([a, b, c]) => `<path d="M30 40c0-20 14-30 30-30s30 10 30 30c-6-3-12 3-15 0-5 3-10-3-15 0-5-3-10 3-15 0-3 3-9-3-15 0z" fill="${a}" opacity=".85"/>${[38, 50, 62, 74, 84].map((x, i) => `<path class="cr-arm" style="animation-delay:-${i * .4}s" d="M${x} 42c-4 10 4 18 0 30" stroke="${b}" stroke-width="2" fill="none"/>`).join("")}<path d="M44 24c6-6 26-6 32 0" stroke="${c}" stroke-width="3" fill="none" opacity=".8"/>`,
    ray: ([a, b, c]) => `<path d="M60 22c18 0 40 8 54 16-14 2-30 6-40 14-6 4-10 6-14 6s-8-2-14-6c-10-8-26-12-40-14 14-8 36-16 54-16z" fill="${a}"/><path d="M60 58c-2 8-10 14-22 18" stroke="${c}" stroke-width="2.5" fill="none"/><path d="M46 36c8-4 20-4 28 0" stroke="${b}" stroke-width="3" fill="none" opacity=".7"/>${eye(54, 30, 2)}${eye(66, 30, 2)}`,
    turtle: ([a, b, c]) => `<path class="cr-arm" d="M40 30l-14-12 6 16zM76 30l18-14-8 18z" fill="${c}"/><path d="M40 50l-16 10 18-2zM76 50l14 10-16-2z" fill="${c}"/><ellipse cx="58" cy="40" rx="26" ry="18" fill="${a}"/><path d="M58 22v36M40 32l36 16M40 48l36-16" stroke="${b}" stroke-width="2.5" opacity=".7"/><ellipse cx="92" cy="38" rx="10" ry="7" fill="${c}"/>${eye(96, 36, 2)}`,
    nudi: ([a, b, c]) => `<path d="M16 54c10-12 70-16 90-4 4 3 2 6-2 6H20c-4 0-6-1-4-2z" fill="${a}"/>${[30, 40, 50, 60, 70, 80].map((x, i) => `<path class="cr-arm" style="animation-delay:-${i * .2}s" d="M${x} 50c-2-10 2-16 0-24" stroke="${b}" stroke-width="5" stroke-linecap="round" fill="none"/>`).join("")}<path d="M98 48l8-12M102 50l10-8" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`,
    star: ([a, b]) => `<path d="M60 8l9 22 24 2-18 15 6 23-21-13-21 13 6-23-18-15 24-2z" fill="${a}"/>${[[60, 22], [74, 36], [68, 54], [52, 54], [46, 36], [60, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="${b}"/>`).join("")}`,
    sunfish: ([a, b, c]) => `<path d="M30 40c0-22 20-30 42-30 20 0 30 14 30 30s-10 30-30 30c-22 0-42-8-42-30z" fill="${a}"/><path d="M60 12l6-14 6 14zM60 68l6 14 6-14z" fill="${c}"/><path d="M30 26c-6 6-6 22 0 28" stroke="${b}" stroke-width="5" fill="none"/>${eye(90, 34, 3)}`,
    barracuda: ([a, b, c]) => `${tail(14, 40, 9, c)}<path d="M12 40c16-8 70-10 100-2 2 1 2 3 0 4-30 8-84 6-100-2z" fill="${a}"/>${[34, 46, 58, 70].map(x => `<path d="M${x} 34l-4 10" stroke="${b}" stroke-width="3" opacity=".7"/>`).join("")}<path d="M100 42h12" stroke="${b}" stroke-width="1.5"/>${eye(98, 38, 2.2)}`,
    scorpion: ([a, b, c]) => `${tail(28, 44, 12, c)}<path d="M26 44c6-20 54-24 74-6 4 4 4 10 0 13-20 14-68 13-74-7z" fill="${a}"/><path d="M40 28l6-12 6 10 6-12 6 12 6-10 4 12" stroke="${c}" stroke-width="3" fill="none"/>${[[48, 40], [62, 48], [74, 38], [56, 34]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${b}" opacity=".8"/>`).join("")}<path d="M94 30l4-6M100 34l6-4" stroke="${c}" stroke-width="2"/>${eye(90, 38, 3)}`,
    conger: ([a, b, c]) => `<path d="M4 46c30-8 60-12 100-10 6 0 10 4 6 7-4 3-10 2-16 3-30 4-60 6-90 0z" fill="${a}"/><path d="M8 44c30-6 60-8 90-8" stroke="${c}" stroke-width="3" fill="none"/><path d="M104 42h8" stroke="${b}" stroke-width="2"/>${eye(98, 40, 2.4)}`,
    crab: ([a, b, c]) => `<ellipse cx="60" cy="46" rx="24" ry="14" fill="${a}"/>${[-1, 1].map(s => `<path d="M${60 + s * 20} 40c${s * 10}-12 ${s * 18}-12 ${s * 22}-4" stroke="${c}" stroke-width="4" fill="none"/><path d="M${60 + s * 42} 36l${s * 6}-6 ${-s * 2} 10z" fill="${c}"/><path d="M${60 + s * 16} 56l${s * 8} 12M${60 + s * 22} 52l${s * 10} 10" stroke="${c}" stroke-width="3"/>`).join("")}<path d="M54 34v-8M66 34v-8" stroke="${b}" stroke-width="2"/><circle cx="54" cy="25" r="2.5" fill="#061018"/><circle cx="66" cy="25" r="2.5" fill="#061018"/>`,
    /* 2.70 · légendaires (dessins détaillés : js/ui/legendaires-dessins.js, viewBox 600x400 réduit dans 120x80) */
    kraken: c => `<svg width="120" height="80" viewBox="0 0 600 400" overflow="visible">${AA.legendArt("kraken", c)}</svg>`,
    requin: c => `<svg width="120" height="80" viewBox="0 0 600 400" overflow="visible">${AA.legendArt("requin", c)}</svg>`,
    baleine: c => `<svg width="120" height="80" viewBox="0 0 600 400" overflow="visible">${AA.legendArt("baleine", c)}</svg>`,
    calmar: c => `<svg width="120" height="80" viewBox="0 0 600 400" overflow="visible">${AA.legendArt("calmar", c)}</svg>`,
    sponge: ([a, b, c]) => `<path d="M34 76c-2-20 0-44 8-60 6 0 10 0 12 4-2 20-2 40 0 56zM56 76c0-24 4-44 12-56 6 0 10 2 10 6-6 16-8 32-6 50zM80 76c0-14 4-28 10-36 6 0 8 4 8 8-4 8-6 18-4 28z" fill="${a}"/><ellipse cx="48" cy="18" rx="5" ry="2" fill="${b}"/><ellipse cx="73" cy="22" rx="5" ry="2" fill="${b}"/><ellipse cx="94" cy="42" rx="4" ry="1.6" fill="${c}"/>`
  };
  /* 2.9 · rendu « premium » (aquarium) : dos plus clair et ventre plus sombre, reflet,
     écailles discrètes, nageoire pectorale qui bat, queue qui ondule. Le dessin de base
     sert de masque : les effets restent dans la silhouette de chaque espèce. */
  const FINNED = { fish: [80, 44, 1], wrasse: [84, 42, .8], grouper: [80, 46, 1.1], bream: [78, 42, 1], damsel: [74, 42, .8], barracuda: [88, 41, .7], scorpion: [80, 48, 1], sunfish: [84, 46, .9] };
  let uid = 0;
  const premium = (shape, colors) => {
    const k = "cp" + (++uid), base = (F[shape] || F.fish)(colors), fin = FINNED[shape];
    const sil = base.replace(/fill="[^"]*"/g, 'fill="#fff"').replace(/stroke="[^"]*"/g, 'stroke="#fff"').replace(/opacity="[^"]*"/g, "");
    return `<defs><linearGradient id="${k}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#001018" stop-opacity=".5"/></linearGradient>
      <radialGradient id="${k}h" cx=".62" cy=".3" r=".35"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <pattern id="${k}s" width="6" height="5" patternUnits="userSpaceOnUse"><path d="M0 5a3 3 0 0 1 6 0" fill="none" stroke="#fff" stroke-width=".5" opacity=".22"/></pattern>
      <mask id="${k}m" maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="80"><rect width="120" height="80" fill="#000"/>${sil}</mask></defs>
      <g class="cr-base">${base}</g>
      <g mask="url(#${k}m)" class="cr-fx" pointer-events="none"><rect width="120" height="80" fill="url(#${k}s)"/><rect width="120" height="80" fill="url(#${k}g)"/><rect width="120" height="80" fill="url(#${k}h)"/></g>
      ${fin ? `<path class="cr-fin" d="M${fin[0]} ${fin[1]}c-6 2-12 7-14 13 6-1 12-5 14-13z" fill="${colors[2]}" opacity=".75" transform="scale(${fin[2]})" style="transform-origin:${fin[0]}px ${fin[1]}px"/>` : ""}`;
  };
  AA.creature = (shape, colors, cls) => { const c = colors || ["var(--primary)", "var(--accent)", "var(--gold)"], pr = /\bpremium\b/.test(cls || "");
    return `<svg class="creature ${cls || ""}" viewBox="0 0 120 80" aria-hidden="true">${pr ? premium(shape, c) : (F[shape] || F.fish)(c)}</svg>`; };
  AA.creatureShapes = Object.keys(F);
})();
