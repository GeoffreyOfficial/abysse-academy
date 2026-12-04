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

  /* ---------- Signes de plongée : plongeur de face, geste exact (2.50) ----------
     Chaque carte : un plongeur (masque, détendeur, gilet) dont le bras et la main
     font le geste ; la main est dessinée à part (origine = poignet, doigts vers le haut). */
  const NB = " ";
  const HK = "#0f1d29", MASK = "#0a1117", GLASS = "#c4ecf8", SUIT2 = "#26475f", BCD = "#1d8db1", BCD2 = "#0e607e", REG = "#27323b", OCT = "#f2c230";
  const hs = `fill="${SK}" stroke="${SL}" stroke-width="1.5" stroke-linejoin="round"`;
  /* Mains */
  const fingersUp = (n, spread) => [0, 1, 2, 3].map(i => {
    const h = [24, 29, 26, 19][i], x = -14 + i * 7, a = spread ? (i - 1.5) * 15 : 0;
    return `<rect x="${x}" y="${-h - 34}" width="7" height="${h + 8}" rx="3.5" ${hs} transform="rotate(${a} ${x + 3.5} -30)"/>`;
  }).join("");
  const palmR = `<rect x="-14.5" y="-34" width="29" height="36" rx="10" ${hs}/>`;
  const hFlat = spread => `${fingersUp(4, spread)}${palmR}<rect x="-31" y="-26" width="21" height="9.5" rx="4.7" ${hs} transform="rotate(-32 -13 -14)"/>
    <path d="M-7 -34v-4M0 -34v-4M7 -34v-4" stroke="${SL}" stroke-width="1" opacity=".6"/>`;
  const fistBody = `<rect x="-15" y="-32" width="30" height="34" rx="10" ${hs}/>${[0, 1, 2, 3].map(i => `<rect x="${-13 + i * 6.8}" y="-30" width="6.8" height="22" rx="3.4" ${hs}/>`).join("")}`;
  const hFist = `${fistBody}<rect x="-17" y="-17" width="26" height="9" rx="4.5" ${hs} transform="rotate(-8 -4 -12)"/>`;
  const hThumbUp = `<rect x="-14" y="-62" width="11" height="40" rx="5.5" ${hs}/>${fistBody.replace(/y="-30" width="6.8" height="22"/g, 'y="-24" width="6.8" height="20"')}`;
  const hOk = `${[1, 2, 3].map(i => `<rect x="${-14 + i * 7.5 - 2}" y="${-[0, 60, 57, 49][i] - 2}" width="7" height="${[0, 60, 57, 49][i] - 24}" rx="3.5" ${hs}/>`).join("")}${palmR}
    <circle cx="-8" cy="-43" r="11.5" fill="none" stroke="${SL}" stroke-width="9.5"/><circle cx="-8" cy="-43" r="11.5" fill="none" stroke="${SK}" stroke-width="6.5"/>`;
  const handAt = (x, y, rot, scl, inner, cls, st) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${scl * 1.3})"><g class="${cls || ""}" style="${st || ""}">${inner}</g></g>`;
  /* Plongeur de face */
  let SGN = 0;
  const arm = d => `<path d="${d}" fill="none" stroke="${HK}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${SUIT2}" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/>`;
  const diver = (arms, o) => {
    o = o || {};
    return `<rect x="116" y="76" width="24" height="64" rx="11" fill="#98a7b2"/><rect x="123" y="66" width="10" height="14" rx="3" fill="#c9a24a"/>
    <path d="M36 232V146q0-34 30-40h68q30 6 30 40v86z" fill="${SUIT2}"/>
    <rect x="86" y="84" width="28" height="30" rx="8" fill="${HK}"/>
    <path d="M60 110q8-6 26-4l4 8-2 118H48l-2-84q0-28 14-38z" fill="${BCD}" stroke="${BCD2}" stroke-width="2.5"/><path d="M140 110q-8-6-26-4l-4 8 2 118h42l2-84q0-28-14-38z" fill="${BCD}" stroke="${BCD2}" stroke-width="2.5"/>
    <path d="M62 116q6-4 18-3M138 116q-6-4-18-3" stroke="#7fe0f4" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7"/>
    <rect x="52" y="168" width="34" height="34" rx="7" fill="${BCD2}" opacity=".85"/><rect x="114" y="168" width="34" height="34" rx="7" fill="${BCD2}" opacity=".85"/>
    <path d="M88 150h24" stroke="#0a2230" stroke-width="5" stroke-linecap="round"/><rect x="95" y="145" width="10" height="10" rx="2" fill="#e8eef2"/>
    <path d="M92 90C66 98 58 108 60 132" fill="none" stroke="${REG}" stroke-width="5" stroke-linecap="round"/><rect x="52" y="126" width="16" height="22" rx="5" fill="#16232e"/><circle cx="57" cy="134" r="3" fill="#4cc3ff"/><circle cx="63" cy="141" r="3" fill="#ff6b5b"/>
    <path d="M108 90C130 96 138 116 134 150" fill="none" stroke="${OCT}" stroke-width="5" stroke-linecap="round"/><circle cx="134" cy="156" r="9" fill="${OCT}" stroke="#8a6a00" stroke-width="2"/>
    <circle cx="100" cy="58" r="29" fill="${HK}"/>
    <ellipse cx="100" cy="64" rx="19.5" ry="21.5" fill="${SK}" stroke="${SL}" stroke-width="1.2"/>
    <path d="M78 53q22-6 44 0l1 3q-23-5-46 0z" fill="${HK}" opacity=".35"/>
    <rect x="77" y="49" width="46" height="26" rx="11" fill="${GLASS}" stroke="${MASK}" stroke-width="4.5"/>
    <path d="M97 60q3 4 6 0" stroke="${MASK}" stroke-width="2" fill="none"/><ellipse cx="90" cy="61" rx="2.6" ry="3" fill="#2b2118"/><ellipse cx="110" cy="61" rx="2.6" ry="3" fill="#2b2118"/>
    <path d="M82 54q6-3 12-2" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none" opacity=".75"/>
    <rect x="91" y="76" width="18" height="10" rx="5" fill="${REG}"/><circle cx="100" cy="81" r="3" fill="#0b1218"/>${o.bubbles === false ? "" : `<g class="sg-bub"><circle cx="112" cy="70" r="3" fill="#fff" opacity=".6"/><circle cx="120" cy="52" r="2" fill="#fff" opacity=".5"/><circle cx="126" cy="34" r="3.5" fill="#fff" opacity=".4"/></g>`}
    ${arms}`;
  };
  const scene = (inner, o) => {
    const id = "sgw" + (SGN++); o = o || {};
    return `<svg viewBox="0 8 200 204" role="img" aria-label="${esc(o.label)}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.surface ? "#7fc4e8" : "#2a7ea5"}"/><stop offset="1" stop-color="#0b2740"/></linearGradient>
      <clipPath id="${id}c"><rect width="200" height="232" rx="18"/></clipPath></defs>
      <g clip-path="url(#${id}c)"><rect width="200" height="232" fill="url(#${id})"/>
      <path d="M30 0L70 232M90 0L120 232M150 0l16 232" stroke="#fff" stroke-width="14" opacity=".05"/>
      ${inner}${o.surface ? `<path class="sg-wave" d="M-20 172q15-8 30 0t30 0 30 0 30 0 30 0 30 0 30 0V232H-20z" fill="#2a7ea5" opacity=".55"/>` : ""}</g></svg>`;
  };
  const arrow = (d, cls) => `<path class="${cls || ""}" d="${d}" fill="none" stroke="#ffd166" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 7" opacity=".95"/>`;
  const head3 = (d) => `<path d="${d}" fill="none" stroke="#ffd166" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`;
  const card = (id, label, meaning, how, ans, svg) => `<div class="sg-card" id="sgc-${id}" role="button" tabindex="0" aria-expanded="false">${scene(svg, { label: label + " : " + meaning, surface: id === "surface" })}
    <span class="sg-t">${esc(meaning).replace(/«\s/, "«" + NB).replace(/\s»/, NB + "»")}</span><span class="sg-more"><span class="sg-how">${esc(how)}</span><span class="sg-ans">→ ${esc(ans)}</span></span></div>`;
  const aOk = "M60 122L28 164L40 120", aL = "M60 122L30 166L66 154", aR = "M140 122L172 166L130 108";

  C.addDiagrams({
    "signes-anim": () => `<figure class="diagram tu-art sg-grid-fig"><div class="sg-grid">
      ${card("ok", "Pouce et index en rond", "« Ça va »", "Pouce et index forment un rond, les trois autres doigts sont dressés.", "Même signe", diver(arm(aOk) + handAt(40, 120, 0, .95, hOk, "sg-pulse", "transform-origin:0px -30px")))}
      ${card("pasok", "Main à plat qui bascule", "« Ça ne va pas »", "Main à plat, à l’horizontale devant la poitrine, qui bascule d’un côté puis de l’autre.", "On montre où (oreille, masque…)", diver(arm(aL) + handAt(66, 154, 90, .95, hFlat(), "sg-wob", "transform-origin:0px -16px") + head3("M90 122q10-9 22 0M104 118l8 4-9 4")))}
      ${card("monte", "Pouce vers le haut", "« On remonte »", "Poing fermé, pouce dressé vers le haut. Pas un « ça va » : sous l’eau, c’est « on remonte ».", "Même signe, puis on remonte ensemble", diver(`<g class="sg-up">${arm(aOk) + handAt(40, 120, 0, .95, hThumbUp)}</g>` + head3("M16 70l9-12 9 12M25 58v22")))}
      ${card("descend", "Pouce vers le bas", "« On descend »", "Poing fermé devant la poitrine, pouce tendu vers le bas.", "Signe « ça va »", diver(`<g class="sg-down">${arm("M60 122L30 164L52 146") + handAt(52, 150, 180, .9, hThumbUp, "", "")}</g>` + head3("M16 128l9 12 9-12M25 140v-22")))}
      ${card("air", "Main à plat qui passe devant la gorge", "« Je n’ai plus d’air »", "Main à plat, paume vers le bas, qui passe d’un côté à l’autre en travers de la gorge.", "Donner son détendeur de secours", diver(`${arm("M142 122L174 168L134 112")}<g class="sg-slide">${handAt(132, 108, -90, .95, hFlat(), "", "")}</g>` + arrow("M142 128H66", "sg-dash") + head3("M70 122l-8 6 8 6")))}
      ${card("reserve", "Poing fermé sur la poitrine", "« Je suis sur la réserve »", "Poing fermé (pas ouvert), posé devant la poitrine, au centre. Les doigts restent serrés.", "On remonte, en gardant cette marge", diver(`${arm("M142 122L172 172L124 168")}<g class="sg-press">${handAt(112, 166, -80, .95, hFist, "", "")}</g>`))}
      ${card("stop", "Main ouverte, paume en avant", "« Stop »", "Main ouverte, doigts serrés et paume en avant, bras levé : on s’arrête tout de suite.", "On s’arrête et on regarde le guide", diver(`${arm("M140 122L174 160L160 110")}<g class="sg-push" style="transform-origin:160px 90px">${handAt(160, 112, 0, .95, hFlat())}</g>`))}
      ${card("niveau", "Main à plat, paume vers le bas", "« On reste ici »", "Main à plat, paume vers le bas, qui reste à l’horizontale et ne bouge presque pas : on garde cette profondeur.", "Signe « ça va »", diver(`<path d="M12 152H188" stroke="#ffd166" stroke-width="2" stroke-dasharray="5 6" opacity=".7"/>${arm("M140 122L174 168L152 152")}<g class="sg-level">${handAt(150, 152, -90, .95, hFlat(), "", "")}</g>`))}
      ${card("essouffle", "Main ouverte qui s’agite devant la poitrine", "« Je suis essoufflé »", "Main ouverte, doigts écartés, qui monte et descend vite devant la poitrine.", "On s’arrête, on aide", diver(`${arm("M60 122L30 168L62 152")}<g class="sg-pant">${handAt(64, 154, 40, .9, hFlat(true), "", "")}</g>` + head3("M96 122v26M90 128l6-7 6 7M90 142l6 7 6-7")))}
      ${card("surface", "Bras arqué au-dessus de la tête", "« Ça va » (en surface)", "En surface : un bras arqué au-dessus de la tête, la main posée dessus. Un bras qui s’agite, lui, signale une détresse.", "Le bateau te voit", diver(`${arm("M140 120L178 88L134 30")}${handAt(132, 31, -100, .8, hFlat(), "", "")}`, { bubbles: false }))}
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
  add("n1-signes", "Les signes, en mouvement", "signes-anim");
  add("d-materiel", "Le détendeur et ses flexibles", "eq-detendeur");
  add("materiel", "Le détendeur et ses flexibles", "eq-detendeur");
  add("materiel", "Le gilet stabilisateur", "eq-gilet");
  add("materiel", "Lire son manomètre", "eq-manometre");
  add("pa20", "Surveiller son air", "eq-manometre");
  add("n1-milieu", "Qui vas-tu croiser ?", "faune-med");
  add("environnement", "Faune et flore en images", "faune-med");
})();
