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

  /* ---------- Signes de plongée : dessins libres (2.53) ----------
     Dessins de Pbsouthwood et Thomei08 (Wikimedia Commons, CC BY-SA 3.0 ; « Ascend to stop » en 4.0), stockés dans
     assets/signes/ pour le hors ligne : voir THIRD-PARTY.md. Ni mouvement ni dessin maison. */
  const NB = " ";
  const OFF = { ok: "OK_1", pasok: "Not_Right", monte: "Ascend", descend: "Descend", air: "Emergency_Out_of_air", reserve: "Reserve", stop: "Stop", niveau: "Level_out", surface: "OK_surface_1",
    slow: "Slow_down", dontknow: "Dont_know_1", pressure: "Pressure", bubbles: "Bubbles", cramps: "Cramps", entangled: "Entangled", cut: "Cut", danger: "Danger_there",
    way: "Which_Way", turn: "Turn_Around", buddy: "Buddy_up", hold: "Hold_on_to_each_other", aps: "Ascend_to_stop", safety: "Safety_stop",
    fetch: "Fetch_surface_1", help: "Help_surface_1", giveair: "Give_me_air", ok2: "OK_surface_2",
    dangerx: "-danger.plain.svg", look: "-look.plain.svg", ear: "-ear.plain.svg", think: "-tink.plain.svg", cold: "-cold.plain.svg" };
  const THOMEI = { dangerx: 1, look: 1, ear: 1, think: 1, cold: 1 };
  const cfile = id => "Dive_hand_signal" + (OFF[id][0] === "-" ? OFF[id] : "_" + OFF[id] + ".png");
  const LIC4 = { aps: 1 };
  const sgImg = id => (AA.SIGNES_IMG && AA.SIGNES_IMG[id]) || "assets/signes/" + id + ".webp";
  const card = (id, label, meaning, how, ans) => `<div class="sg-card" id="sgc-${id}" role="button" tabindex="0" aria-expanded="false"><img class="sg-photo" src="${sgImg(id)}" width="560" height="560" alt="${esc(label + " : " + meaning)}" loading="lazy" decoding="async">
    <span class="sg-t">${esc(meaning).replace(/«\s/, "«" + NB).replace(/\s»/, NB + "»")}</span><span class="sg-more"><span class="sg-how">${esc(how)}</span><span class="sg-ans">→ ${esc(ans)}</span><span class="sg-cred">Dessin : <a href="https://commons.wikimedia.org/wiki/File:${cfile(id)}" target="_blank" rel="noopener">${THOMEI[id] ? "Thomei08" : "Pbsouthwood"}</a>, <a href="https://creativecommons.org/licenses/by-sa/${LIC4[id] ? "4.0" : "3.0"}/deed.fr" target="_blank" rel="noopener">CC BY-SA ${LIC4[id] ? "4.0" : "3.0"}</a>, Wikimedia Commons</span></span></div>`;
  const grp = t => `<h4 class="sg-grp">${esc(t)}</h4>`;

  C.addDiagrams({
    "signes-anim": () => `<figure class="diagram tu-art sg-grid-fig"><div class="sg-grid">
      ${grp("Les bases")}
      ${card("ok", "Pouce et index en rond", "« Ça va »", "Pouce et index forment un rond, les trois autres doigts sont dressés.", "Même signe")}
      ${card("pasok", "Main à plat qui bascule", "« Ça ne va pas »", "Main à plat, à l’horizontale devant la poitrine, qui bascule d’un côté puis de l’autre.", "On montre où (oreille, masque…)")}
      ${card("monte", "Pouce vers le haut", "« On remonte »", "Poing fermé, pouce dressé vers le haut. Pas un « ça va » : sous l’eau, c’est « on remonte ».", "Même signe, puis on remonte ensemble")}
      ${card("descend", "Pouce vers le bas", "« On descend »", "Poing fermé devant la poitrine, pouce tendu vers le bas.", "Signe « ça va »")}
      ${card("stop", "Main ouverte, paume en avant", "« Stop »", "Main ouverte, doigts serrés et paume en avant, bras levé : on s’arrête tout de suite.", "On s’arrête et on regarde le guide")}
      ${card("niveau", "Main à plat, paume vers le bas", "« On reste ici »", "Main à plat, paume vers le bas, qui reste à l’horizontale et ne bouge presque pas : on garde cette profondeur.", "Signe « ça va »")}
      ${card("slow", "Main à plat qui monte et descend", "« Ralentis, détends-toi »", "Main à plat, paume vers le bas, qui monte et descend doucement.", "On ralentit et on respire calmement")}
      ${card("dontknow", "Haussement d’épaules", "« Je ne sais pas »", "Les deux mains ouvertes, paumes vers le haut, avec un haussement d’épaules.", "On se rapproche et on recommence autrement")}
      ${grp("En surface")}
      ${card("surface", "Bras arqués au-dessus de la tête", "« Ça va » (en surface)", "En surface : les deux bras arqués au-dessus de la tête, mains qui se touchent (un seul bras arqué, la main sur la tête, si l’autre est occupé). Un bras qui s’agite, lui, signale une détresse.", "Le bateau te voit")}
      ${card("ok2", "Main sur la tête", "« Ça va » (en surface, un bras)", "En surface : une main posée sur le sommet de la tête, le coude en arc. C’est la version à un seul bras du grand « ça va ».", "Le bateau te voit")}
      ${card("fetch", "Bras levé, main ouverte", "« Viens me chercher »", "En surface : bras levé, main ouverte, qui reste immobile. Pas d’urgence : viens me chercher dès que possible.", "Le bateau vient te prendre")}
      ${card("help", "Bras levé qui s’agite", "« À l’aide ! » (en surface)", "En surface : bras levé, main ouverte, qui s’agite largement de droite à gauche. C’est une détresse.", "Le bateau vient tout de suite")}
      ${grp("Air et problèmes")}
      ${card("air", "Main à plat qui passe devant la gorge", "« Je n’ai plus d’air »", "Main à plat, paume vers le bas, qui passe d’un côté à l’autre en travers de la gorge.", "Donner son détendeur de secours")}
      ${card("reserve", "Poing fermé sur la tête", "« Je suis sur la réserve »", "Poing fermé posé sur le sommet de la tête (pas sur la poitrine).", "On remonte, en gardant cette marge")}
      ${card("pressure", "Doigts sur la paume", "« Quelle pression d’air ? »", "Un ou deux doigts d’une main se posent sur la paume de l’autre.", "On répond avec les doigts (100, 50 bar…)")}
      ${card("bubbles", "Pouce et index qui se rapprochent", "« Fuite d’air »", "Le pouce et l’index s’écartent puis se rapprochent, comme pour pincer une petite bulle.", "On cherche d’où vient la fuite, on remonte si besoin")}
      ${card("cramps", "Main qui se ferme en poing", "« Crampe »", "La main s’ouvre, doigts écartés, puis se referme en poing, plusieurs fois.", "On s’arrête, on aide à étirer doucement")}
      ${card("entangled", "Main à plat, doigts serrés", "« Je suis emmêlé »", "Main à plat, doigts serrés et légèrement incurvés, dos de la main visible (d’après l’image officielle).", "On s’approche, on garde son calme, on dégage sans tirer")}
      ${card("cut", "Deux doigts en ciseaux", "« Il faut couper »", "L’index et le majeur s’ouvrent et se ferment comme des ciseaux.", "On sort son coupe-fil ou son couteau")}
      ${card("danger", "Bras tendu, poing fermé", "« Danger là-bas »", "Bras tendu dans la direction du danger, poing fermé.", "On s’écarte et on prévient le guide")}
      ${card("giveair", "Main près de la bouche", "« Donne-moi de l’air »", "Une main tient le détendeur et le fait aller et venir devant la bouche, l’autre main est levée devant la poitrine : je veux respirer sur ton détendeur de secours.", "On donne son détendeur de secours")}
      ${card("ear", "Index vers l’oreille", "« Je n’arrive pas à équilibrer l’oreille »", "Index pointé vers l’oreille, l’autre main reste le long du corps.", "On s’arrête, on remonte un peu, on réessaie doucement")}
      ${card("cold", "Bras croisés sur la poitrine", "« J’ai froid »", "Les bras croisés sur la poitrine, les mains qui frottent le haut des bras.", "On écourte la plongée si besoin")}
      ${card("dangerx", "Poings croisés en X", "« Danger ! »", "Les deux poings serrés, croisés devant la poitrine en X.", "On s’arrête et on cherche d’où vient le danger")}
      ${grp("Direction et binôme")}
      ${card("way", "Pouce sur le côté qui balance", "« Quelle direction ? »", "Pouce tendu sur le côté, la main se balance de gauche à droite.", "On montre la direction à suivre")}
      ${card("turn", "Index levé qui tourne", "« Demi-tour »", "Index levé qui dessine un cercle horizontal.", "On fait demi-tour ensemble")}
      ${card("buddy", "Deux index côte à côte", "« Reste avec ton binôme »", "Les deux index tendus, l’un contre l’autre, parallèles.", "On se rapproche de son binôme")}
      ${card("hold", "Mains serrées l’une dans l’autre", "« Restons en contact »", "Les deux mains se serrent l’une dans l’autre, doigts croisés.", "On reste en contact (courant, eau trouble)")}
      ${card("aps", "Main à plat au-dessus d’un pouce levé", "« Remonte jusqu’au palier »", "Une main à plat à l’horizontale (le palier), l’autre en poing pouce levé en dessous (on remonte).", "On remonte jusqu’au palier, puis on s’arrête")}
      ${card("safety", "Poing, un doigt tendu", "« Palier de sécurité »", "Poing fermé dont un doigt reste tendu à l’horizontale (d’après l’image officielle).", "On s’arrête au palier (profondeur et durée données au briefing)")}
      ${card("look", "Deux doigts vers les yeux", "« Regarde là »", "Deux doigts en V pointés vers ses yeux, puis vers ce qu’on veut montrer.", "On regarde dans cette direction")}
      ${card("think", "Index sur la tempe", "« Réfléchis, souviens-toi »", "Un doigt tapote la tempe : on demande de réfléchir ou de se rappeler.", "On prend un moment avant d’agir")}
      </div><figcaption>Les signes officiels, par thème. Touche un signe pour le voir en grand. Un signe se fait lentement, devant le masque de l’autre, et appelle toujours une réponse. Attention : sous l’eau, le pouce levé veut dire « on remonte », pas « ça va ». Les signes peuvent varier d’un club à l’autre : fais valider les tiens par ton moniteur.</figcaption></figure>`,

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

    /* 2.73 : le bloc annoté (signalement #17) */
    "eq-bloc": () => `<figure class="diagram tu-art"><svg viewBox="0 0 620 300" role="img" aria-label="Le bloc de plongée et ses repères">
      <rect x="60" y="86" width="96" height="190" rx="40" class="d-soft" stroke="var(--line)" stroke-width="2"/>
      <path d="M60 130h96" stroke="var(--line)" stroke-width="2"/><rect x="70" y="146" width="76" height="46" rx="6" class="d-surf" stroke="var(--line)" stroke-width="1.5"/><text x="108" y="164" class="d-strong" text-anchor="middle">12 L</text><text x="108" y="182" class="d-strong" text-anchor="middle">200 bar</text>
      <rect x="94" y="52" width="28" height="36" rx="5" fill="#b8c2ca" stroke="#5d6b75" stroke-width="2"/><circle cx="108" cy="42" r="14" fill="none" stroke="#c4302b" stroke-width="5"/>
      <path d="M156 110h110M122 66h144M156 170h110M156 262h110" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="3 4"/>
      <text x="280" y="70" class="d-strong">Robinet</text><text x="280" y="88" class="d-text">Étrier ou DIN (vissé)</text>
      <text x="280" y="114" class="d-strong">Ogive</text><text x="280" y="132" class="d-text">Poinçons, date d’épreuve</text>
      <text x="280" y="174" class="d-strong">Marquages</text><text x="280" y="192" class="d-text">Volume, pression de service</text>
      <text x="280" y="244" class="d-strong">Fût</text><text x="280" y="262" class="d-text">Acier ou aluminium</text>
      <text x="280" y="290" class="d-text">Jamais vidé complètement</text>
    </svg><figcaption>Le bloc : repère le robinet, l’ogive et ses marquages. Les pressions de service et d’épreuve sont gravées.</figcaption></figure>`,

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

    /* 2026-12-07 : de vraies photos (celles de la 2.25, assets/faune, crédits dans À propos et THIRD-PARTY.md) à la place des dessins ;
       cartes alignées : photo de même taille, nom, texte, pastille en bas. Textes FR / EN. */
    "faune-med": () => {
      const L = (f, e) => AA.L ? AA.L(f, e) : f;
      const sp = [
        ["posidonie", "Posidonie", "Posidonia", "Plante à fleurs (pas une algue) : herbier qui abrite la vie et protège les plages.", "A flowering plant (not an alga): a meadow that shelters marine life and protects beaches.", "Protégée : on n’ancre pas dessus", "Protected: never anchor on it", "warn"],
        ["merou", "Mérou brun", "Dusky grouper", "Protégé. Curieux, il vit plus de 50 ans.", "Protected. Curious, and lives over 50 years.", "Protégé", "Protected", "ok"],
        ["rascasse", "Rascasse", "Scorpionfish", "Camouflée sur la roche : épines venimeuses.", "Camouflaged on the rock: venomous spines.", "Ne pas toucher", "Do not touch", "warn"],
        ["poulpe", "Poulpe", "Octopus", "Change de couleur en un instant, trois cœurs.", "Changes colour in an instant, has three hearts.", "", "", ""],
        ["murene", "Murène", "Moray eel", "Ouvre la bouche pour respirer. Doigts loin de son trou.", "Opens its mouth to breathe. Keep fingers away from its hole.", "Peut mordre", "Can bite", "warn"],
        ["pelagie", "Pélagie", "Mauve stinger", "Méduse fréquente certains étés.", "A jellyfish common some summers.", "Urticante", "Stings", "warn"],
        ["torpille", "Raie torpille", "Marbled electric ray", "Posée sur le sable, elle peut envoyer une décharge.", "Resting on the sand, it can give an electric shock.", "Électrique", "Electric", "warn"],
        ["hippocampe", "Hippocampe", "Seahorse", "Le mâle porte les œufs. Accroché aux herbiers.", "The male carries the eggs. Clings to seagrass.", "Fragile", "Fragile", "ok"],
        ["girelle", "Girelle paon", "Peacock wrasse", "Très colorée, elle dort enfouie dans le sable.", "Very colourful, it sleeps buried in the sand.", "", "", ""],
        ["gorgone", "Gorgone", "Gorgonian", "Animal fragile qui pousse très lentement : un coup de palme la casse.", "A fragile animal that grows very slowly: one fin stroke breaks it.", "Fragile", "Fragile", "warn"],
        ["nacre", "Grande nacre", "Noble pen shell", "Grand coquillage planté dans le sable ou l’herbier.", "A large shell standing in the sand or seagrass.", "Protégée", "Protected", "ok"],
        ["vive", "Vive", "Weever", "Enfouie dans le sable : épines venimeuses sur le dos. On la trempe dans l’eau très chaude, puis on consulte.", "Buried in the sand: venomous dorsal spines. Soak in very hot water, then see a doctor.", "Venimeuse", "Venomous", "warn"]
      ];
      const more = [
        ["gorgone-jaune", "Gorgone jaune", "Yellow gorgonian", "Plus petite et plus souple que la pourpre, aussi fragile.", "Smaller and more flexible than the purple one, just as fragile.", "Fragile", "Fragile", "warn"],
        ["corail", "Corail rouge", "Red coral", "Petites branches rouges dans l’ombre des grottes. Croissance très lente.", "Small red branches in the shade of caves. Very slow growth.", "Récolte réglementée", "Harvest regulated", "ok"],
        ["parazoanthus", "Anémone encroûtante jaune", "Yellow encrusting anemone", "Tapis de petits polypes jaunes sur les parois à l’ombre.", "A carpet of small yellow polyps on shaded walls.", "Fragile", "Fragile", "warn"],
        ["datte", "Datte de mer", "Date mussel", "Coquillage qui creuse la roche. Sa récolte détruit les fonds.", "A shellfish that bores into rock. Harvesting it destroys the seabed.", "Interdite à la pêche", "Fishing banned", "ok"],
        ["corb", "Corb", "Brown meagre", "Poisson brun doré qui se cache dans les failles.", "A golden-brown fish that hides in crevices.", "Protégé en France", "Protected in France", "ok"],
        ["tortue", "Tortue caouanne", "Loggerhead turtle", "La tortue marine la plus fréquente en Méditerranée.", "The most common sea turtle in the Mediterranean.", "Protégée", "Protected", "ok"],
        ["dauphin", "Grand dauphin", "Bottlenose dolphin", "Mammifère marin : on ne cherche ni à le toucher ni à le suivre.", "A marine mammal: do not try to touch or follow it.", "Protégé", "Protected", "ok"],
        ["chapon", "Chapon", "Large red scorpionfish", "La plus grande des rascasses, rouge, souvent plus profond.", "The largest scorpionfish, red, often deeper.", "Épines venimeuses", "Venomous spines", "warn"],
        ["pastenague", "Pastenague", "Common stingray", "Raie posée sur le sable, aiguillon venimeux sur la queue.", "A ray resting on the sand, with a venomous barb on its tail.", "Ne pas la coincer", "Do not corner it", "warn"],
        ["oursin", "Oursin violet", "Purple sea urchin", "Sur les rochers peu profonds. Ses piquants cassent dans la peau.", "On shallow rocks. Its spines break off in the skin.", "Piquants", "Spines", "warn"],
        ["oursin-noir", "Oursin noir", "Black sea urchin", "Noir et brillant, sur les roches battues près de la surface.", "Black and shiny, on wave-beaten rocks near the surface.", "Piquants", "Spines", "warn"],
        ["anemone", "Anémone verte", "Snakelocks anemone", "Tentacules verts aux pointes violettes, urticants.", "Green tentacles with purple tips, which sting.", "Urticante", "Stings", "warn"],
        ["congre", "Congre", "Conger eel", "Grand poisson gris sans écailles des épaves et des failles. Sort la nuit.", "A large grey scaleless fish of wrecks and crevices. Comes out at night.", "", "", ""],
        ["seiche", "Seiche", "Common cuttlefish", "Change de couleur. Pond ses œufs noirs dans les herbiers au printemps.", "Changes colour. Lays black eggs in seagrass in spring.", "", "", ""],
        ["langouste", "Langouste", "European spiny lobster", "Longues antennes, cachée dans les failles le jour.", "Long antennae, hidden in crevices by day.", "", "", ""],
        ["araignee", "Araignée de mer", "Spiny spider crab", "Gros crabe aux longues pattes, camouflé sous les algues.", "A large long-legged crab, camouflaged with algae.", "", "", ""],
        ["etoile", "Étoile de mer rouge", "Red sea star", "Rouge vif sur les fonds rocheux et les herbiers. On la laisse sur place.", "Bright red on rocky bottoms and seagrass. Leave it where it is.", "", "", ""],
        ["flabelline", "Flabelline", "Flabellina", "Petite limace de mer violette qui se nourrit d’hydraires.", "A small purple sea slug that feeds on hydroids.", "", "", ""],
        ["castagnole", "Castagnole", "Mediterranean chromis", "Petit poisson brun-noir en bancs devant les tombants.", "A small dark-brown fish in schools in front of drop-offs.", "", "", ""],
        ["sar", "Sar commun", "White seabream", "Poisson argenté à bandes sombres, en bancs autour des roches.", "A silvery fish with dark bands, in schools around rocks.", "", "", ""],
        ["saupe", "Saupe", "Salema porgy", "Bancs de poissons rayés de jaune qui broutent les herbiers.", "Schools of yellow-striped fish grazing on seagrass.", "", "", ""],
        ["denti", "Denti", "Common dentex", "Prédateur argenté du large, en pleine eau le long des tombants.", "A silvery open-water predator along drop-offs.", "", "", ""],
        ["barracuda", "Barracuda", "Yellowmouth barracuda", "En bancs immobiles en pleine eau. Impressionnant, sans danger.", "In still schools in open water. Impressive but harmless.", "", "", ""],
        ["laminaire", "Laminaire", "Oarweed", "Grande algue brune de Manche et d’Atlantique, abri des poissons.", "A large brown alga of the Channel and Atlantic, shelter for fish.", "", "", ""]
      ];
      const GRP = { prot: ["Protégées ou fragiles : on n’y touche pas", "Protected or fragile: do not touch"], pique: ["Piquent, mordent ou brûlent : on ne touche pas", "Sting, bite or burn: do not touch"], obs: ["À observer", "To observe"] };
      const grpOf = { posidonie: "prot", gorgone: "prot", nacre: "prot", merou: "prot", hippocampe: "prot", "gorgone-jaune": "prot", corail: "prot", parazoanthus: "prot", datte: "prot", corb: "prot", tortue: "prot", dauphin: "prot", rascasse: "pique", vive: "pique", pelagie: "pique", murene: "pique", torpille: "pique", chapon: "pique", pastenague: "pique", oursin: "pique", "oursin-noir": "pique", anemone: "pique" };
      const all = sp.concat(more);
      const img = id => { const s = AA.faune && AA.faune.byId && AA.faune.byId(id); const src = s ? AA.faune.src(s) : "assets/faune/" + id + ".webp"; return `<img class="fa-ph" src="${src}" alt="" width="4" height="3" loading="lazy" decoding="async">`; };
      const sci = id => { const x = AA.faune && AA.faune.byId && AA.faune.byId(id); return x && x.sci ? `<i class="fa-s">${esc(x.sci)}</i>` : ""; };
      const cardH = ([id, nf, ne, tf, te, gf, ge, k]) => `<div class="fa-card" data-fauc="${id}" data-ctx="" role="button" tabindex="0">${img(id)}<h4 class="fa-n">${esc(L(nf, ne))}</h4>${sci(id)}<span>${esc(L(tf, te))}</span>${gf ? `<em class="chip xs ${k}">${esc(L(gf, ge))}</em>` : ""}</div>`;
      return `<figure class="diagram tu-art">${["prot", "pique", "obs"].map(g => { const r = all.filter(x => (grpOf[x[0]] || "obs") === g); return `<h4 class="fa-grp">${esc(L(GRP[g][0], GRP[g][1]))} <span>${r.length}</span></h4><div class="fa-grid">${r.map(cardH).join("")}`; }).join("</div>")}
      </div><figcaption>${L("Les rencontres les plus courantes en Méditerranée. On regarde, on ne touche pas, on ne nourrit pas : on reste stable au-dessus du fond.", "The most common encounters in the Mediterranean. Look, do not touch, do not feed: stay stable above the bottom.")} <span class="fa-cr">${L("Photos iNaturalist (licences Creative Commons), auteurs dans À propos.", "Photos from iNaturalist (Creative Commons licences), authors listed in About.")}</span></figcaption></figure>`;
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
})();
