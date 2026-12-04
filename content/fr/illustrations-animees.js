/* =====================================================================
   Abysse Academy 2.0 · illustrations animées
   - Signes de plongée animés (cours N1 « Signes et communication »).
   - Le détendeur et ses flexibles, octopus en jaune (cours Matériel).
   - Le gilet stabilisateur, le manomètre et la réserve.
   - Faune et flore de Méditerranée (cours Environnement).
   Les animations s'arrêtent si l'utilisateur réduit les animations.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, C = AA.content;
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const SK = "#F2C7A0", SL = "#8A5A3C", SUIT = "#1F3242";

  /* ---------- Signes de plongée : plongeur de face, geste exact (2.53) ----------
     Mains tracées en courbes (paume, quatre doigts effilés, pouce à part) : un contour
     d'ensemble sans traits intérieurs, puis plis, ongles et ombres par-dessus.
     Origine de chaque main = poignet, doigts vers le haut. */
  const NB = " ";
  const OL = "#7a4a2e", SKH = "#f9dcc0", SKD = "#d9a07a";
  const HK = "#0f1d29", MASK = "#0a1117", GLASS = "#c4ecf8", SUIT2 = "#2a4c66", BCD = "#1d8db1", BCD2 = "#0e607e", REG = "#27323b", OCT = "#f2c230";
  const rad = a => a * Math.PI / 180, f1 = n => Math.round(n * 10) / 10;
  /* Doigt effilé : base (cx, by), longueur L, largeurs base/pointe, angle (0 = vers le haut) ; renvoie aussi le bout. */
  const fing = (cx, by, L, wb, wt, ang) => {
    const r = wt / 2, bow = wb * .06;
    return { d: `<path d="M${f1(cx - wb / 2)} ${by}Q${f1(cx - wb / 2 - bow)} ${f1(by - L / 2)} ${f1(cx - r)} ${f1(by - L + r)}A${r} ${r} 0 0 1 ${f1(cx + r)} ${f1(by - L + r)}Q${f1(cx + wb / 2 + bow)} ${f1(by - L / 2)} ${f1(cx + wb / 2)} ${by}Z" transform="rotate(${ang} ${cx} ${by})"/>`,
      end: [cx + L * Math.sin(rad(ang)), by - L * Math.cos(rad(ang))], cx, by, L, ang };
  };
  const PALM = "M-16 8C-21 -4-24 -18-23 -32C-23 -37-19 -39-15 -39L15 -39C19 -39 23 -37 23 -32C24 -18 21 -4 16 8C8 12-8 12-16 8Z";
  const drawHand = (shapes, extra) => `<g fill="none" stroke="${OL}" stroke-width="5.2" stroke-linejoin="round">${shapes}</g><g fill="${SK}">${shapes}</g>${extra || ""}`;
  const crease = d => `<path d="${d}" fill="none" stroke="${SKD}" stroke-width="1.6" stroke-linecap="round"/>`;
  /* Les quatre doigts : angles d'éventail, côté dos (ongles) ou paume (plis). */
  const FD = [[-17, 46, 10.5, 8.6], [-5.7, 52, 11.2, 9], [5.7, 48, 10.6, 8.6], [17, 38, 9.4, 7.6]];
  const fourFingers = (fan, back, upTo) => {
    let sh = "", ex = "";
    FD.forEach(([cx, L, wb, wt], i) => {
      const a = fan ? (i - 1.5) * fan : [-2, 0, 2, 4][i], g = fing(cx, -34, L, wb, wt, a); sh += g.d;
      const t = (k, w) => `<g transform="rotate(${a} ${cx} -34)">`;
      if (back) ex += `${t()}<path d="M${f1(cx - wt / 2 + 1.4)} ${f1(-34 - L + wt + 5)}Q${cx} ${f1(-34 - L + 1.2)} ${f1(cx + wt / 2 - 1.4)} ${f1(-34 - L + wt + 5)}Z" fill="${SKH}" stroke="${SKD}" stroke-width="1"/></g>`;
      else ex += `${t()}${crease(`M${f1(cx - wb / 2 + 2)} ${f1(-34 - L * .42)}h${f1(wb - 4)}M${f1(cx - wt / 2 + 1.5)} ${f1(-34 - L * .72)}h${f1(wt - 3)}`)}</g>`;
    });
    return [sh, ex];
  };
  const thumbShape = (bx, by, a1, a2, side) => { const t1 = fing(bx, by, 26, 15, 12.5, a1), t2 = fing(t1.end[0], t1.end[1], 22, 12.5, 10.6, a2); return [t1.d + t2.d, t2]; };
  /* Main ouverte, doigts serrés (ou en éventail), vue côté paume ou côté dos. */
  const hOpen = (o) => {
    o = o || {}; const [fs, fe] = fourFingers(o.fan || 0, o.back), [ts] = thumbShape(-17, -6, o.back ? -36 : -52, o.back ? -22 : -34);
    const th = o.back ? "" : crease("M-14 -12Q-4 -6 8 -16M-10 -24Q-2 -20 6 -26");
    return drawHand(fs + ts + `<path d="${PALM}"/>`, fe + th + (o.back ? `<path d="M-17 -38q4 3 7 0M-6 -38q4 3 7 0M5 -38q4 3 7 0M15 -38q3 2 5 0" fill="none" stroke="${SKD}" stroke-width="1.4"/>` : ""));
  };
  /* Poing vu de face (dos de la main) : quatre phalanges, pouce replié, ou levé. */
  const FIST = "M-17 8C-22 -4-25 -20-24 -34C-24 -42-18 -48-10 -48C-5 -51 3 -51 8 -48C16 -49 24 -43 24 -34C25 -20 22 -4 17 8C8 12-8 12-17 8Z";
  const hFist = (thumb) => {
    let sh = `<path d="${FIST}"/>`, ex = "";
    [[-16, -34], [-5.5, -37], [5.5, -37], [16, -33]].forEach(([x, y]) => { ex += `<path d="M${x - 5} ${y}C${x - 5} ${y - 9} ${x + 5} ${y - 9} ${x + 5} ${y}" fill="none" stroke="${SKD}" stroke-width="1.4"/><path d="M${x} ${y + 2}V${y + 18}" stroke="${SKD}" stroke-width="1.5" stroke-linecap="round"/>`; });
    ex += crease("M-20 -10Q0 -3 20 -10");
    if (thumb === "up") { const t1 = fing(-12, -26, 44, 20, 17, -6), t2 = fing(t1.end[0], t1.end[1], 20, 17, 14.5, 4); sh = t1.d + t2.d + sh;
      ex += `<path d="M${f1(t2.end[0] - 3)} ${f1(t2.end[1] + 8)}Q${f1(t2.end[0])} ${f1(t2.end[1] + 3)} ${f1(t2.end[0] + 3)} ${f1(t2.end[1] + 8)}Z" fill="${SKH}" stroke="${SKD}" stroke-width="1" transform="translate(0 0)"/>`; }
    else { const t = fing(-24, -10, 30, 15, 12.5, 62); sh += t.d; }
    return drawHand(sh, ex);
  };
  const hOk = () => {
    const [fs, fe] = [FD.slice(1).map(([cx, L, wb, wt], i) => fing(cx + 1, -34, L + 4, wb, wt, [4, 10, 18][i])).map(g => g.d).join(""), ""];
    const ring = `<circle cx="-23" cy="-52" r="12.5" fill="none" stroke="${OL}" stroke-width="15.5"/><circle cx="-23" cy="-52" r="12.5" fill="none" stroke="${SK}" stroke-width="10.5"/>`;
    const link = fing(-15, -34, 22, 11, 9.5, -40).d + fing(-17, -8, 26, 14, 11.5, -58).d;
    return `<g fill="none" stroke="${OL}" stroke-width="5.2" stroke-linejoin="round">${fs}${link}</g><g fill="${SK}">${fs}${link}</g>${ring}<g fill="${SK}" stroke="${OL}" stroke-width="5.2" stroke-linejoin="round"><path d="${PALM}"/></g><path d="${PALM}" fill="${SK}"/>${crease("M-8 -12Q2 -6 12 -14")}<circle cx="-23" cy="-52" r="12.5" fill="none" stroke="${SK}" stroke-width="10.5"/><circle cx="-23" cy="-52" r="5.2" fill="#1d6f95"/>`;
  };
  const handAt = (x, y, rot, scl, inner, cls, st) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${scl})"><g class="${cls || ""}" style="${st || ""}">${inner}</g></g>`;
  /* Bras : épaule → coude → poignet, manche néoprène et manchette. */
  const arm = (S, E, W) => {
    const seg = (a, b, w, c) => `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
    const dx = W[0] - E[0], dy = W[1] - E[1], n = Math.hypot(dx, dy), u = [dx / n, dy / n], c0 = [W[0] - u[0] * 10, W[1] - u[1] * 10];
    return seg(S, E, 32, HK) + seg(E, W, 27, HK) + seg(S, E, 27, SUIT2) + seg(E, W, 22, SUIT2) +
      `<path d="M${f1(S[0])} ${f1(S[1])}L${E[0]} ${E[1]}" stroke="#3f6a88" stroke-width="5" stroke-linecap="round" opacity=".55" transform="translate(-5 -3)"/>` +
      ""
  };
  const diver = (arms, o) => {
    o = o || {};
    return `<rect x="118" y="78" width="24" height="64" rx="11" fill="#98a7b2"/><rect x="125" y="68" width="10" height="14" rx="3" fill="#c9a24a"/>
    <path d="M24 232C26 170 30 138 52 120C66 110 80 108 90 108L110 108C120 108 134 110 148 120C170 138 174 170 176 232Z" fill="${SUIT2}"/>
    <path d="M88 96h24v18q-12 8-24 0z" fill="${HK}"/>
    <path d="M62 116C74 108 86 108 90 110L90 232H44C42 190 44 140 62 116Z" fill="${BCD}" stroke="${BCD2}" stroke-width="2.5"/><path d="M138 116C126 108 114 108 110 110L110 232H156C158 190 156 140 138 116Z" fill="${BCD}" stroke="${BCD2}" stroke-width="2.5"/>
    <path d="M66 120C74 114 82 114 88 116M134 120C126 114 118 114 112 116" stroke="#7fe0f4" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7"/>
    <rect x="52" y="172" width="34" height="34" rx="9" fill="${BCD2}" opacity=".85"/><rect x="114" y="172" width="34" height="34" rx="9" fill="${BCD2}" opacity=".85"/>
    <path d="M88 152h24" stroke="#0a2230" stroke-width="5" stroke-linecap="round"/><rect x="95" y="147" width="10" height="10" rx="2.5" fill="#e8eef2"/>
    <path d="M92 92C66 100 58 110 60 134" fill="none" stroke="${REG}" stroke-width="5" stroke-linecap="round"/><rect x="52" y="128" width="16" height="22" rx="6" fill="#16232e"/><circle cx="57" cy="136" r="3" fill="#4cc3ff"/><circle cx="63" cy="143" r="3" fill="#ff6b5b"/>
    <path d="M108 92C130 98 138 118 134 152" fill="none" stroke="${OCT}" stroke-width="5" stroke-linecap="round"/><circle cx="134" cy="158" r="9" fill="${OCT}" stroke="#8a6a00" stroke-width="2"/>
    <ellipse cx="100" cy="60" rx="30" ry="31" fill="${HK}"/>
    <path d="M80 52C80 40 120 40 120 52L121 70C121 84 112 90 100 90C88 90 79 84 79 70Z" fill="${SK}" stroke="${SKD}" stroke-width="1.2"/>
    <path d="M76 52C76 36 124 36 124 52L123 56C112 50 88 50 77 56Z" fill="${HK}"/>
    <path d="M78 51C78 47 122 47 122 51L121 68C121 74 116 76 112 76L106 76C103 71 97 71 94 76L88 76C84 76 79 74 79 68Z" fill="${GLASS}" stroke="${MASK}" stroke-width="4.5" stroke-linejoin="round"/>
    <ellipse cx="90" cy="62" rx="2.6" ry="3" fill="#2b2118"/><ellipse cx="110" cy="62" rx="2.6" ry="3" fill="#2b2118"/>
    <path d="M83 55q6-3 12-2" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none" opacity=".8"/>
    <rect x="90" y="78" width="20" height="10" rx="5" fill="${REG}"/><circle cx="100" cy="83" r="3" fill="#0b1218"/>${o.bubbles === false ? "" : `<g class="sg-bub"><circle cx="114" cy="72" r="3" fill="#fff" opacity=".6"/><circle cx="122" cy="54" r="2" fill="#fff" opacity=".5"/><circle cx="128" cy="36" r="3.5" fill="#fff" opacity=".4"/></g>`}
    ${arms}`;
  };
  let SGN = 0;
  const scene = (inner, o) => {
    const id = "sgw" + (SGN++); o = o || {};
    return `<svg viewBox="0 8 200 204" role="img" aria-label="${esc(o.label)}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.surface ? "#7fc4e8" : "#2a7ea5"}"/><stop offset="1" stop-color="#0b2740"/></linearGradient>
      <clipPath id="${id}c"><rect y="8" width="200" height="204" rx="18"/></clipPath></defs>
      <g clip-path="url(#${id}c)"><rect y="8" width="200" height="204" fill="url(#${id})"/>
      <path d="M30 0L70 232M90 0L120 232M150 0l16 232" stroke="#fff" stroke-width="14" opacity=".05"/>
      ${inner}${o.surface ? `<path class="sg-wave" d="M-20 172q15-8 30 0t30 0 30 0 30 0 30 0 30 0 30 0V232H-20z" fill="#2a7ea5" opacity=".55"/>` : ""}</g></svg>`;
  };
  const arrow = (d, cls) => `<path class="${cls || ""}" d="${d}" fill="none" stroke="#ffd166" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 7" opacity=".95"/>`;
  const head3 = d => `<path d="${d}" fill="none" stroke="#ffd166" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`;
  /* Images officielles libres (Wikimedia Commons, Pbsouthwood, CC BY-SA 3.0) : dossier assets/signes/, voir THIRD-PARTY.md. */
  const OFF = { ok: "OK_1", pasok: "Not_Right", monte: "Ascend", descend: "Descend", air: "Emergency_Out_of_air", reserve: "Reserve", stop: "Stop", niveau: "Level_out", surface: "OK_surface_1" };
  const sgImg = id => (AA.SIGNES_IMG && AA.SIGNES_IMG[id]) || "assets/signes/" + id + ".webp";
  const card = (id, label, meaning, how, ans, svg) => `<div class="sg-card" id="sgc-${id}" role="button" tabindex="0" aria-expanded="false">${OFF[id] ? `<img class="sg-photo" src="${sgImg(id)}" width="560" height="560" alt="${esc(label + " : " + meaning)}" loading="lazy" decoding="async">` : scene(svg, { label: label + " : " + meaning, surface: id === "surface" })}
    <span class="sg-t">${esc(meaning).replace(/«\s/, "«" + NB).replace(/\s»/, NB + "»")}</span><span class="sg-more"><span class="sg-how">${esc(how)}</span><span class="sg-ans">→ ${esc(ans)}</span>${OFF[id] ? `<span class="sg-cred">Dessin : <a href="https://commons.wikimedia.org/wiki/File:Dive_hand_signal_${OFF[id]}.png" target="_blank" rel="noopener">Pbsouthwood</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.fr" target="_blank" rel="noopener">CC BY-SA 3.0</a>, Wikimedia Commons</span>` : ""}</span></div>`;
  const SHL = [56, 126], SR = [144, 126], HS = .68;

  C.addDiagrams({
    "signes-anim": () => `<figure class="diagram tu-art sg-grid-fig"><div class="sg-grid">
      ${card("ok", "Pouce et index en rond", "« Ça va »", "Pouce et index forment un rond, les trois autres doigts sont dressés.", "Même signe", diver(arm(SHL, [34, 164], [42, 122]) + handAt(42, 122, 0, HS, hOk(), "sg-pulse", "transform-origin:0px -30px")))}
      ${card("pasok", "Main à plat qui bascule", "« Ça ne va pas »", "Main à plat, à l’horizontale devant la poitrine, qui bascule d’un côté puis de l’autre.", "On montre où (oreille, masque…)", diver(arm(SHL, [30, 166], [66, 154]) + handAt(68, 154, 90, HS, hOpen({ back: 1 }), "sg-wob", "transform-origin:0px -20px") + head3("M92 128q12-10 26 0M108 124l10 4-11 5")))}
      ${card("monte", "Pouce vers le haut", "« On remonte »", "Poing fermé, pouce dressé vers le haut. Pas un « ça va » : sous l’eau, c’est « on remonte ».", "Même signe, puis on remonte ensemble", diver(`<g class="sg-up">${arm(SHL, [34, 164], [42, 122]) + handAt(42, 122, 0, HS, hFist("up"))}</g>` + head3("M12 44l10-13 10 13M22 31v28")))}
      ${card("descend", "Pouce vers le bas", "« On descend »", "Poing fermé devant la poitrine, pouce tendu vers le bas.", "Signe « ça va »", diver(`<g class="sg-down">${arm(SHL, [30, 160], [54, 138]) + handAt(56, 140, 180, HS, hFist("up"))}</g>` + head3("M14 150l10 13 10-13M24 163v-28")))}
      ${card("air", "Main à plat qui passe devant la gorge", "« Je n’ai plus d’air »", "Main à plat, paume vers le bas, qui passe d’un côté à l’autre en travers de la gorge.", "Donner son détendeur de secours", diver(`${arm(SR, [170, 166], [138, 124])}<g class="sg-slide">${handAt(134, 122, -90, HS, hOpen({ back: 1 }))}</g>` + arrow("M146 138H62", "sg-dash") + head3("M68 132l-9 6 9 6")))}
      ${card("reserve", "Poing fermé sur la tête", "« Je suis sur la réserve »", "Poing fermé posé sur le sommet de la tête (pas sur la poitrine).", "On remonte, en gardant cette marge", diver(`${arm(SR, [184, 82], [116, 50])}<g class="sg-tap">${handAt(112, 48, -8, HS, hFist())}</g>`))}
      ${card("stop", "Main ouverte, paume en avant", "« Stop »", "Main ouverte, doigts serrés et paume en avant, bras levé : on s’arrête tout de suite.", "On s’arrête et on regarde le guide", diver(`${arm(SR, [172, 160], [158, 122])}<g class="sg-push" style="transform-origin:160px 100px">${handAt(160, 124, 0, HS, hOpen())}</g>`))}
      ${card("niveau", "Main à plat, paume vers le bas", "« On reste ici »", "Main à plat, paume vers le bas, qui reste à l’horizontale et ne bouge presque pas : on garde cette profondeur.", "Signe « ça va »", diver(`<path d="M12 156H188" stroke="#ffd166" stroke-width="2" stroke-dasharray="5 6" opacity=".7"/>${arm(SR, [170, 172], [148, 156])}<g class="sg-level">${handAt(148, 156, -90, HS, hOpen({ back: 1 }))}</g>`))}
      ${card("essouffle", "Main ouverte qui s’agite devant la poitrine", "« Je suis essoufflé »", "Main ouverte, doigts écartés, qui monte et descend vite devant la poitrine.", "On s’arrête, on aide", diver(`${arm(SHL, [30, 166], [66, 158])}<g class="sg-pant">${handAt(68, 158, 25, HS, hOpen({ fan: 11 }))}</g>` + head3("M98 126v26M91 134l7-8 7 8M91 146l7 8 7-8")))}
      ${card("surface", "Bras arqués au-dessus de la tête", "« Ça va » (en surface)", "En surface : les deux bras arqués au-dessus de la tête, mains qui se touchent (un seul bras arqué, la main sur la tête, si l’autre est occupé). Un bras qui s’agite, lui, signale une détresse.", "Le bateau te voit", diver(`${arm(SR, [178, 92], [142, 44])}${handAt(136, 40, -100, HS, hOpen({ back: 1 }))}`, { bubbles: false }))}
      </div><figcaption>Les signes de base. Touche un signe pour le voir en grand. Un signe se fait lentement, devant le masque de l’autre, et appelle toujours une réponse. Attention : sous l’eau, le pouce levé veut dire « on remonte », pas « ça va ». Les signes peuvent varier d’un club à l’autre : fais valider les tiens par ton moniteur.</figcaption></figure>`,

    "eq-detendeur": () => {
      const items = [
        [44, "#16232e", "Deuxième étage", "Celui que tu respires : il donne l’air à la pression ambiante.", "reg"],
        [114, "#F2C230", "Octopus (jaune)", "Détendeur de secours : tu le donnes à ton équipier en panne d’air.", "reg"],
        [184, "#16232e", "Direct system", "Gonfle le gilet (moyenne pression).", "inf"],
        [254, "#16232e", "Manomètre", "Indique l’air qui reste dans le bloc (haute pression).", "gauge"]
      ];
      const draw = (k, y, col) => k === "reg" ? `<circle cx="292" cy="${y}" r="17" fill="${col}" stroke="#0b141b" stroke-width="2"/><rect x="270" y="${y - 6}" width="12" height="12" rx="3" fill="#33444f"/><circle cx="296" cy="${y}" r="7" fill="none" stroke="${col === "#F2C230" ? "#7a5c00" : "#4c6070"}" stroke-width="2"/>`
        : k === "inf" ? `<rect x="276" y="${y - 12}" width="30" height="24" rx="6" fill="${col}" stroke="#4c6070" stroke-width="2"/><circle cx="286" cy="${y}" r="4" class="d-pri"/><circle cx="298" cy="${y}" r="4" class="d-acc"/>`
        : `<circle cx="292" cy="${y}" r="18" fill="#f4f7f9" stroke="#16232e" stroke-width="4"/><path d="M292 ${y}l-9 -9" stroke="#c4302b" stroke-width="3" stroke-linecap="round" class="eq-needle"/><path d="M279 ${y + 9}a16 16 0 0 1 -3 -6" stroke="#c4302b" stroke-width="3" fill="none"/>`;
      const hose = (y, col, i) => `<path d="M104 46C180 46 190 ${y} 270 ${y}" fill="none" stroke="${col === "#F2C230" ? "#d9a800" : "#2b3a46"}" stroke-width="${i === 3 ? 4 : 6}" stroke-linecap="round"/>
        <path class="eq-flow" style="animation-delay:-${i * .4}s" d="M104 46C180 46 190 ${y} 270 ${y}" fill="none" stroke="var(--primary)" stroke-width="2" stroke-dasharray="3 12" stroke-linecap="round"/>`;
      return `<figure class="diagram tu-art"><svg viewBox="0 0 620 300" role="img" aria-label="Le détendeur : premier étage sur le bloc et quatre flexibles">
        <rect x="40" y="70" width="64" height="216" rx="30" class="d-soft" stroke="var(--line)" stroke-width="2"/><text x="72" y="190" class="d-strong" text-anchor="middle">Bloc</text><text x="72" y="208" class="d-text" text-anchor="middle">200 bar</text>
        <rect x="62" y="50" width="20" height="22" rx="3" fill="#8a96a0"/><circle cx="72" cy="56" r="9" fill="none" stroke="#c4302b" stroke-width="4"/>
        <rect x="56" y="28" width="48" height="30" rx="8" fill="#b8c2ca" stroke="#5d6b75" stroke-width="2"/><text x="80" y="18" class="d-strong" text-anchor="middle">1er étage</text>
        ${items.map(([y, col], i) => hose(y, col, i)).join("")}
        ${items.map(([y, col, t, s, k]) => `${draw(k, y, col)}<text x="322" y="${y - 4}" class="d-strong">${esc(t)}</text>${wrapText(322, y + 13, s, 30)}`).join("")}
      </svg><figcaption>Le premier étage, vissé sur le robinet du bloc, fait baisser la pression ; quatre flexibles en partent. L’octopus est jaune pour qu’on le trouve tout de suite : c’est celui que tu donnes à ton équipier.</figcaption></figure>`;
    },

    "eq-gilet": () => `<figure class="diagram tu-art"><svg viewBox="0 0 700 320" role="img" aria-label="Le gilet stabilisateur et ses commandes"><g transform="translate(110 0)">
      <g class="eq-vest"><path d="M190 40c20-20 70-20 90 0l14 40c10 30 12 80 6 140-2 30-20 50-60 52-40-2-58-22-60-52-6-60-4-110 6-140z" fill="#21485e" stroke="#0f2a38" stroke-width="3"/>
        <path d="M206 60c10-12 48-12 58 0l8 28c6 30 6 80 2 120-2 22-16 34-39 35-23-1-37-13-39-35-4-40-4-90 2-120z" fill="#2b5d78"/></g>
      <rect x="196" y="150" width="34" height="34" rx="6" fill="#16232e"/><rect x="240" y="150" width="34" height="34" rx="6" fill="#16232e"/>
      <rect x="200" y="196" width="70" height="10" rx="4" fill="#0f2a38"/>
      <path d="M200 52c-30 10-40 40-36 80" fill="none" stroke="#16232e" stroke-width="7" stroke-linecap="round"/><rect x="152" y="128" width="26" height="34" rx="6" fill="#16232e"/><circle cx="160" cy="140" r="4" class="d-pri"/><circle cx="170" cy="152" r="4" class="d-acc"/>
      <circle cx="274" cy="50" r="7" class="d-acc"/><circle cx="246" cy="254" r="7" class="d-acc"/></g>
      <g class="t-lab">
        <path d="M262 145H160" class="s-line" stroke-width="1.5"/><text x="8" y="128" class="d-strong">Direct system</text><text x="8" y="144" class="d-text">bleu : gonfler</text><text x="8" y="158" class="d-text">rouge : purger</text>
        <path d="M391 50H440" class="s-line" stroke-width="1.5"/><text x="446" y="46" class="d-strong">Purge rapide (haute)</text><text x="446" y="62" class="d-text">on tire : l’air sort en haut</text>
        <path d="M363 254H440" class="s-line" stroke-width="1.5"/><text x="446" y="250" class="d-strong">Purge basse</text><text x="446" y="266" class="d-text">tête en bas : vider le gilet</text>
        <path d="M384 168H440" class="s-line" stroke-width="1.5"/><text x="446" y="164" class="d-strong">Poches à lest largables</text><text x="446" y="180" class="d-text">se lâchent d’une main</text>
        <path d="M380 201H440" class="s-line" stroke-width="1.5"/><text x="446" y="212" class="d-strong">Sangle ventrale</text>
        <path d="M316 80H190" class="s-line" stroke-width="1.5"/><text x="8" y="76" class="d-strong">Sangles d’épaules</text><text x="8" y="92" class="d-text">bloc fixé dans le dos</text>
      </g></svg><figcaption>Le gilet stabilisateur : on le gonfle par petites touches avec le direct system, on le vide par une purge placée au point le plus haut. Les poches à lest se lâchent d’une main en cas de besoin.</figcaption></figure>`,

    "eq-manometre": () => {
      const P = (v, r) => { const a = (-120 + 240 * v / 300) * Math.PI / 180; return [(130 + r * Math.sin(a)).toFixed(1), (130 - r * Math.cos(a)).toFixed(1)]; };
      const arc = (v0, v1, r) => { const [x0, y0] = P(v0, r), [x1, y1] = P(v1, r); return `M${x0} ${y0}A${r} ${r} 0 ${v1 - v0 > 150 ? 1 : 0} 1 ${x1} ${y1}`; };
      const ticks = [0, 50, 100, 150, 200, 250, 300].map(v => { const [a, b] = P(v, 92), [c, d] = P(v, 80), [tx, ty] = P(v, 66); return `<path d="M${a} ${b}L${c} ${d}" stroke="#16232e" stroke-width="3"/><text x="${tx}" y="${(+ty + 5).toFixed(1)}" class="eq-gt" text-anchor="middle">${v}</text>`; }).join("");
      return `<figure class="diagram tu-art"><svg viewBox="0 0 560 270" role="img" aria-label="Manomètre : de 200 bar à la réserve">
        <circle cx="130" cy="130" r="112" fill="#16232e"/><circle cx="130" cy="130" r="100" fill="#f4f7f9"/>
        <path d="${arc(0, 50, 92)}" stroke="#d6402b" stroke-width="12" fill="none"/><path d="${arc(50, 100, 92)}" stroke="#f2b632" stroke-width="12" fill="none"/>
        ${ticks}<text x="130" y="190" class="eq-gt" text-anchor="middle">bar</text>
        <g class="eq-gneedle"><path d="M130 130L130 46" stroke="#16232e" stroke-width="5" stroke-linecap="round"/></g><circle cx="130" cy="130" r="9" fill="#16232e"/>
        <text x="270" y="60" class="d-strong">Au départ : bloc plein</text><text x="270" y="78" class="d-text">souvent 200 bar ou plus</text>
        <text x="270" y="122" class="d-strong t-gold">Zone jaune</text><text x="270" y="140" class="d-text">on prévoit le retour, on prévient</text>
        <text x="270" y="184" class="d-strong t-acc">Zone rouge : la réserve</text><text x="270" y="202" class="d-text">souvent 50 bar : signe « réserve »,</text><text x="270" y="218" class="d-text">on remonte en gardant cette marge</text>
      </svg><figcaption>Regarde ton manomètre souvent et annonce ta pression à ton guide. Les seuils exacts (retour, réserve) se fixent au briefing.</figcaption></figure>`;
    },

    "faune-med": () => {
      const sp = [
        ["grouper", ["#6B4E32", "#E8D8B0", "#4E3622"], "Mérou brun", "Protégé. Curieux, il vit plus de 50 ans.", "Protégé"],
        ["scorpion", ["#B7472A", "#6E2A1A", "#D9785C"], "Rascasse", "Camouflée sur la roche : épines venimeuses.", "Ne pas toucher"],
        ["octopus", ["#C0704E", "#8E4630", "#C0704E"], "Poulpe", "Change de couleur en un instant, trois cœurs.", ""],
        ["moray", ["#6B4A2E", "#F0D27A", "#4A3220"], "Murène", "Ouvre la bouche pour respirer. Doigts loin de son trou.", "Peut mordre"],
        ["jelly", ["#D58FD0", "#F2B8EE", "#FFE2FB"], "Pélagie", "Méduse fréquente certains étés.", "Urticante"],
        ["ray", ["#B89A6A", "#3A2A1A", "#8C7450"], "Raie torpille", "Posée sur le sable, elle peut envoyer une décharge.", "Électrique"],
        ["seahorse", ["#D9A441", "#9C6B1E", "#F2D38A"], "Hippocampe", "Le mâle porte les œufs. Accroché aux herbiers.", "Fragile"],
        ["wrasse", ["#2FA37A", "#3A6FD8", "#F07A3A"], "Girelle paon", "Très colorée, elle dort enfouie dans le sable.", ""]
      ];
      const art = (s, c) => AA.creature ? AA.creature(s, c, "fa-art") : "";
      const posi = `<svg class="creature fa-art" viewBox="0 0 120 80" aria-hidden="true">${[20, 34, 48, 62, 76, 90].map((x, i) => `<path class="fa-leaf" style="animation-delay:-${i * .4}s" d="M${x} 80c0-30 ${i % 2 ? 6 : -6}-50 ${i % 2 ? 10 : -4}-70" stroke="#3f8f4a" stroke-width="7" fill="none" stroke-linecap="round"/>`).join("")}<path d="M10 80h100" stroke="#6b5a3a" stroke-width="6"/></svg>`;
      return `<figure class="diagram tu-art"><div class="fa-grid">
        <div class="fa-card">${posi}<b>Posidonie</b><span>Plante à fleurs (pas une algue) : herbier qui abrite la vie et protège les plages.</span><em class="chip xs warn">Protégée : pas d’ancre</em></div>
        ${sp.map(([s, c, n, f, tag]) => `<div class="fa-card">${art(s, c)}<b>${esc(n)}</b><span>${esc(f)}</span>${tag ? `<em class="chip xs ${/Protégé|Fragile/.test(tag) ? "ok" : "warn"}">${esc(tag)}</em>` : ""}</div>`).join("")}
      </div><figcaption>Quelques rencontres en Méditerranée. On regarde, on ne touche pas, on ne nourrit pas : on reste stable au-dessus du fond.</figcaption></figure>`;
    }
  });
  /* Texte sur plusieurs lignes dans un SVG. */
  function wrapText(x, y, s, n) {
    const L = []; let cur = ""; String(s).split(" ").forEach(w => { if ((cur + " " + w).trim().length > n && cur) { L.push(cur.trim()); cur = w; } else cur += " " + w; }); if (cur.trim()) L.push(cur.trim());
    return `<text x="${x}" y="${y}" class="d-text">${L.map((l, i) => `<tspan x="${x}" dy="${i ? 15 : 0}">${esc(l)}</tspan>`).join("")}</text>`;
  }

  /* Un signe touché s'agrandit (un seul à la fois). */
  if (typeof document !== "undefined" && !window.__sgBound) {
    window.__sgBound = 1;
    const tog = c => { const o = c.classList.contains("open"); document.querySelectorAll(".sg-card.open").forEach(x => { x.classList.remove("open"); x.setAttribute("aria-expanded", "false"); });
      if (!o) { c.classList.add("open"); c.setAttribute("aria-expanded", "true"); setTimeout(() => c.scrollIntoView({ block: "nearest", behavior: "smooth" }), 30); } };
    document.addEventListener("click", e => { const c = e.target.closest && e.target.closest(".sg-card"); if (c) tog(c); });
    document.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("sg-card")) { e.preventDefault(); tog(e.target); } });
  }
  /* Rattachement aux cours (à la fin de l'Essentiel). */
  const add = (id, title, d) => C.extend(id, { essentiel: `<h3>${title}</h3><div data-diagram="${d}"></div>` });
  add("n1-signes", "Les signes en images", "signes-anim");
  add("d-materiel", "Le détendeur et ses flexibles", "eq-detendeur");
  add("materiel", "Le détendeur et ses flexibles", "eq-detendeur");
  add("materiel", "Le gilet stabilisateur", "eq-gilet");
  add("materiel", "Lire son manomètre", "eq-manometre");
  add("pa20", "Surveiller son air", "eq-manometre");
  add("n1-milieu", "Qui vas-tu croiser ?", "faune-med");
  add("environnement", "Faune et flore en images", "faune-med");
})();
