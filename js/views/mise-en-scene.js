/* =====================================================================
   Abysse Academy 2.17 · mise en scène des aventures (AA.dir)
   La scène animée raconte ce que dit le texte : chaque scène montre les
   personnages de l'aventure (toi, ton binôme, le guide, le DP sur le
   bateau…), le lieu (bateau, quai, plage, bord de fosse, sous l'eau, au
   palier, en surface), la mise en situation (panne d'air, essoufflement,
   narcose, froid, oreilles, remontée trop rapide, plongeur perdu, malaise
   à bord…) et la façon dont elle se règle quand tu choisis le bon geste
   (partage d'air, remontée contrôlée, oxygène…). Les répliques
   apparaissent en bulles au-dessus de celui qui parle.

   Mise en scène pilotée par les données :
   - auto(s, id, n) déduit tout du texte de la scène (lieu, personnages,
     situation, victime, résolution, décor, créatures) ;
   - une scène peut tout préciser ou corriger avec un champ « st » :
       st: {
         z:  "deck" | "quay" | "beach" | "poolside" | "shore" | "club" |
             "surf" | "shallow" | "palier" | "deep" | "pool",   (lieu)
         bot: 1 | 0,                    (fond visible)
         who: ["me", "sam", …],         (personnages présents, dans l'ordre)
         add: { rem: { name: "Rémi", place: "water" } },   (figurants)
         a:  { sam: { p: "panic", x: 40, y: 120, f: -1, sc: .9, e: "air" } },
                                        (pose, position, regard, émoticône)
         ev: { k: "air", who: "sam" },  (situation avant la réponse)
         ok: { k: "share", who: "sam" },(résolution après la bonne réponse)
         fx: ["current", "murk", "dark", "cold", "storm", "night", "narco"],
         props: ["para", "line", "o2", "heli", "phone", "slate", "ladder"],
         cr: [{ sh: "grouper", x: 120, y: 190, sc: 1 }],   (créatures)
         boss: "far" | "near" | "face" | "hide",           (quêtes des boss)
         cap: "Légende de la situation", say: [["sam", "Réplique"]]
       }
   - AA.dir.spec(s, id, n, fb) renvoie la mise en scène finale (testée).

   Rendu : un SVG dont la largeur suit le cadre (jamais coupé), une
   couche HTML pour les noms, les émoticônes, les bulles et la légende.
   Les animations suivent « Réduire les animations ».
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, C = AA.content, fx = AA.fx, esc = u.esc, V = AA.views || {};
  const D = (AA.dir = {});
  const reduced = () => (AA.a11y && AA.a11y.reduced ? AA.a11y.reduced() : false);
  const H = 240;
  const f1 = x => (Math.round(x * 10) / 10).toString();
  const rad = a => a * Math.PI / 180;
  const hash = str => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rnd = seed => () => { seed = (seed + 0x6D2B79F5) >>> 0; let x = seed; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  const norm = s => String(s || "").toLowerCase().replace(/[’']/g, "'");
  const mix = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, "0")).join(""); };



  /* ---------- Personnages ---------- */
  const SKIN = ["#F1C7A5", "#E0AC84", "#C98E66", "#9A6644", "#6E4630", "#F5D0B5"];
  const HAIR = ["#2B1D14", "#5A3A22", "#C9A15E", "#1A1A1A", "#8C4A2F", "#D8D2C8"];
  const ACC = [["#FF7A45", "#F2C230"], ["#B48CFF", "#C9D3DD"], ["#4ADE80", "#E5484D"], ["#FF5FA2", "#F2C230"], ["#FFD166", "#5B8DEF"], ["#5EEAD4", "#F97316"], ["#F472B6", "#94A3B8"]];
  const BOATR = /directeur|directrice|\bDP\b|pilote|gonfleu|sœur|soeur|surveill|capitaine/i;
  /* 2.58 : discipline apnée : plongeurs libres, sans bouteille, gilet ni détendeur. */
  const isApn = s => !!s && (s.univers === "apnee" || /^ap-/.test(s.world || ""));
  function castOf(s) {
    if (s._dir) return s._dir;
    const L = [], hs = hash(s.id), apn = isApn(s);
    L.push({ k: "me", apn, name: t("dir.me"), me: 1, place: s.roleK === "dp" ? "boat" : "water", acc: "#3EE6F0", tank: "#FFD23F", skin: SKIN[hs % SKIN.length], hair: HAIR[hs % HAIR.length], role: s.role || "" });
    Object.entries(s.cast || {}).forEach(([k, lab], i) => {
      const parts = String(lab).split(","), name = parts[0].trim(), role = parts.slice(1).join(",").trim(), h = hash(k + name), P = ACC[(i + hs) % ACC.length];
      L.push({ k, apn, name, role, place: BOATR.test(role) || k === "dp" ? "boat" : "water", acc: P[0], tank: P[1], skin: SKIN[h % SKIN.length], hair: HAIR[(h >> 3) % HAIR.length],
        dp: /directeur|directrice|\bDP\b/i.test(role) || k === "dp", pilot: /pilote|capitaine/i.test(role), kid: /\b1[0-2] ans|enfant/i.test(role) });
    });
    return (s._dir = { L, by: Object.fromEntries(L.map(a => [a.k, a])) });
  }
  const actorOf = (s, k, add) => castOf(s).by[k] || (add && add[k] ? Object.assign({ k, apn: isApn(s), acc: ACC[hash(k) % ACC.length][0], tank: ACC[hash(k) % ACC.length][1], skin: SKIN[hash(k) % SKIN.length], hair: HAIR[hash(k) % HAIR.length], place: "water" }, add[k]) : null);

  /* ---------- Lecture du texte : lieu, situation, victime ---------- */
  const LAND = ["deck", "quay", "beach", "poolside", "shore", "club"];
  const isLand = z => LAND.includes(z);
  function zoneOf(s, n, T) {
    const d = n.depth || 0, site = s.site || "mer";
    if (d === 0 && s.roleK === "dp") return /port|quai/.test(T) && !/mouillage/.test(T) ? "quay" : "deck";
    if (d > 0) {
      if (site === "fosse") return "pool";
      if (d <= 6 && /palier|parachute|houle/.test(T)) return "palier";
      return d <= 4 ? "shallow" : "deep";
    }
    if (/gonflage|vestiaire|\bclub\b|salle|local/.test(T)) return "club";
    if (/bassin|fosse|petit bain/.test(T) || site === "fosse") return "poolside";
    if (/berge/.test(T) || site === "lac") return "shore";
    if (/plage|lagon/.test(T)) return "beach";
    if (/ponton|quai|\bport\b|au port/.test(T) && !/sur le bateau|à bord/.test(T)) return "quay";
    if (/surface|dans l'eau|tenue par|clapot|en attendant le bateau|fait surface|à 20 m du bateau/.test(T) && !/à bord|sur le bateau|hiss|sur le pont/.test(T)) return "surf";
    return "deck";
  }
  /* Situation : la première qui correspond, dans cet ordre. */
  const EV = [
    ["net", /fil de pêche|filet/],
    ["air", /plus d'air|tranche la gorge|panne d'air|n'a plus d'air|chute à vue|je n'ai plus d'air/],
    ["flow", /débit continu|fuse|torrent de bulles|colonne de bulles|givre/],
    ["limp", /s'effondre|ne répond (plus|pas)(?! à)|inconscient|tête bascule|ne respire/],
    ["panic", /panique|s'écarquill|veut monter|arracher son détendeur|gestes rapides|pousse sur ses palmes/],
    ["breath", /essouffl|respire (très |trop )?vite|petites bouffées|bulles sortent en continu|respire vite|crispé/],
    ["narco", /narcose|euphori|rit dans son détendeur|rit, te montre|regard vide|l'air absent|ne répond plus à (tes|ses) signes|tout te fait rire|fixe le bleu|longtemps à répondre|pensées aussi|tout semble lent|vision se rétrécit|lèvres tremblent|plane/],
    ["ear", /oreille|tympan|sinus|front, au-dessus/],
    ["unwell", /fourmis|douleur|mal (à|au|aux) |démangeaisons|marbrures|fatigué|faible|soif|nausée|pâle|serre fort|en larmes|stressée|serre ton bras/],
    ["cold", /grelott|frisson|le froid te gagne|il fait 2/],
    ["mask", /masque se remplit|eau dans son masque|filet d'eau|laisse entrer l'eau|vide son masque|ne retrouve plus (son|l')embout|lâche l'embout|tâtonne derrière|bu la tasse/],
    ["rise", /monte sans|remonte seule|monte doucement|au-dessus de vous|remontée rapide|montes trop vite|plus en plus vite|vitesse excessive|tire vers le haut|gonfle tout seul|se met à gonfler|monte, descend/],
    ["sink", /tu coules|te fait couler|descends un peu trop vite|palme fort pour descendre|vont bientôt toucher|kilos de trop/],
    ["lost", /a disparu|n'est plus derrière|ne sont pas en surface|perdus?\b|décroche/],
    ["boat", /bruit de moteur|moteur grandit/],
    ["storm", /orage|grondement/],
    ["dark", /lampe.*(clignote|éteint|faiblit)|il fait noir|noir autour|jaunit/],
    ["murk", /vase|plus rien ne se voit|ne vois plus tes mains/],
    ["comp", /bipe|alarme|ordinateur.*(clignote|noir|affiche|annonce|demande)|ne disent pas la même|annonce plus de paliers|affiche un palier|analyseur/],
    ["gauge", /manomètre|\d+ ?bar\b/],
    ["current", /courant (forcit|tire|monte|vous pousse)|dérivez|emporté par le courant|sans avancer|le bout tire/]
  ];
  const SECOND = /\b(tu|ton|ta|tes)\b|\bt'/g;
  const CREAT = [["octopus", /poulpe|pieuvre/], ["grouper", /mérou|gardien/], ["moray", /murène/], ["crab", /crabe/], ["conger", /congre/], ["ray", /\braie\b/], ["barracuda", /barracuda/], ["sunfish", /poisson-lune/], ["jelly", /méduse/], ["turtle", /tortue/], ["dolphin", /dauphin/]];

  /* Qui vit la situation ? Le nom le plus proche avant le mot-clé ; « tu, ton » = toi ; « je » d'une réplique = celui qui parle. */
  function victimOf(T, idx, present, n, text) {
    if (n.who && text && /\bj'|\bje\b|\bmoi\b|\bmon\b|\bma\b/.test(norm(text)) && present.some(a => a.k === n.who) && norm(text).indexOf(T.slice(idx, idx + 6)) >= 0) return n.who;
    let best = null, bi = -1;
    present.forEach(a => { if (a.me) return; const nm = norm(a.name); let i = T.lastIndexOf(nm, idx); if (i < 0 && T.indexOf(nm) >= 0 && T.indexOf(nm) < idx + 60) i = T.indexOf(nm) - 200; if (i > bi) { bi = i; best = a.k; } });
    let m, pi = -1; SECOND.lastIndex = 0; while ((m = SECOND.exec(T)) && m.index <= idx) pi = m.index;
    if (pi > bi || (!best && pi >= 0)) return "me";
    return best || "me";
  }

  /* Ce que donne le bon choix, d'après son texte. */
  function okKind(txt, ev) {
    const g = norm(txt);
    if (/octopus|détendeur de secours|second détendeur|lui donne|donner mon|lui tends mon|son octopus|sur ton octopus/.test(g)) return "share";
    if (/oxygène|inhalateur|haute concentration|o₂/.test(g)) return "o2";
    if (/latérale|\bpls\b/.test(g)) return "pls";
    if (/appel|cross|\b15\b|\b112\b|\b196\b|vhf|radio|alerte/.test(g)) return "phone";
    if (/parachute/.test(g)) return "para";
    if (/saisi|prends? .*bras|par le bras|le tiens|la tiens|tenir|sangle|contrôle|attrape|par son gilet|le rattrape|la rattrape|face à (lui|elle)/.test(g)) return "hold";
    if (/purge/.test(g)) return "purge";
    if (/équilibr|pince|souffle doucement|valsalva|remonte d'un mètre|remonter d'un mètre/.test(g)) return "ear";
    if (/lampe de secours/.test(g)) return "light";
    if (/rocher|à l'abri|près du fond|demi-tour/.test(g) && ev === "current") return "shelter";
    if (/regroup|on se retrouve|minute|cherche|tour d'horizon|tour sur moi/.test(g) && ev === "lost") return "regroup";
    if (/palier/.test(g)) return "palier";
    if (/remont/.test(g)) return "ascend";
    if (/descend|descente/.test(g)) return "descend";
    if (/distance|observe|regarde|sans (le|la|les) toucher/.test(g)) return "watch";
    if (/signe|ça va|rond/.test(g)) return "sign";
    return "calm";
  }
  const signOf = txt => { const g = norm(txt); return /ne va pas|problème|\?/.test(g) ? "q" : /remont|pouce lev|monte/.test(g) ? "up" : /réserve|50 bar/.test(g) ? "res" : /stop|arrête/.test(g) ? "stop" : /descend/.test(g) ? "down" : "ok"; };

  /* ---------- La mise en scène d'une scène ---------- */
  const goodOf = n => (n.choices || []).find(c => c.ok && !c.br) || (n.choices || []).find(c => c.ok);
  function auto(s, id, n, zf) {
    const T = norm([n.scene, n.text, (n.talk || []).map(x => x[1]).join(" ")].join(" ")), TQ = T + " " + norm(n.q), site = s.site || "mer";
    const cast = castOf(s), d = n.depth || 0, z = zf || zoneOf(s, n, norm(n.scene) || T);
    /* Personnages présents : sous l'eau, la palanquée ; à terre ou à bord, tout le monde. */
    let who = cast.L.filter(a => isLand(z) || z === "surf" ? true : a.place === "water").map(a => a.k);
    if (z === "surf") who = cast.L.filter(a => a.place === "water").map(a => a.k).concat(cast.L.filter(a => a.place === "boat").map(a => a.k));
    if (z === "pool") who = cast.L.filter(a => a.place === "water").map(a => a.k);
    const present = who.map(k => cast.by[k]).filter(Boolean);
    const sp = { apn: isApn(s), z, d, site, who, a: {}, fx: [], props: [], cr: [], bot: 0 };
    /* Fond visible */
    const mx = Math.max(10, ...Object.values(s.nodes).map(x => x.depth || 0));
    sp.bot = z === "pool" || (d > 0 && (d >= mx * .8 || /fond|sable|herbier|épave|pont|cale|gorgone|rocher|faille|pied du|salle|jarre|genoux|hélice|posidonie|tombant/.test(T))) ? 1 : 0;
    if (site === "grotte" && d > 0 && /grotte|salle|sortie|lampe/.test(T)) sp.fx.push("dark");
    /* Situation */
    let ev = null;
    if (n.rescue) {
      const R = norm(n.rescue.steps.map(x => x.t).join(" ") + " " + T);
      ev = { k: /plus d'air|octopus|détendeur/.test(R) ? "air" : /inconscient|ne répond/.test(R) ? "limp" : "panic" };
      const m = present.find(a => !a.me && T.indexOf(norm(a.name)) >= 0); ev.who = m ? m.k : (present.find(a => !a.me) || {}).k || "me";
    } else {
      for (const [k, re] of EV) {
        const m = re.exec(T); if (!m) continue;
        if (k === "gauge" && (ev || isLand(z) || z === "surf")) continue;
        if (isLand(z) && /current|murk|dark|storm/.test(k)) continue;
        if (k === "current") { sp.fx.push("current"); if (!ev) ev = { k, who: null }; continue; }
        if (k === "murk") { sp.fx.push("murk"); if (!ev) ev = { k, who: null }; continue; }
        if (k === "dark") { if (!sp.fx.includes("dark")) sp.fx.push("dark"); sp.fx.push("flicker"); if (!ev) ev = { k, who: victimOf(T, m.index, present, n, n.text) }; continue; }
        if (k === "storm") { sp.fx.push("storm"); if (!ev) ev = { k, who: null }; continue; }
        if (ev) continue;
        if (isLand(z) && !/unwell|limp|cold|ear|comp|net/.test(k)) continue;
        if (z === "surf" && !/unwell|limp|cold|ear|breath|panic|air|lost|boat|storm/.test(k)) continue;
        ev = { k, who: victimOf(T, m.index, present, n, n.text) };
        if (k === "gauge") { const b = /(\d+) ?bar/.exec(T); ev.bar = b ? +b[1] : null; }
      }
    }
    if (ev && ev.who && !who.includes(ev.who)) ev.who = "me";
    if (ev) sp.ev = ev;
    if (/froid|°c|grelott/.test(T) && (site === "lac" || /froid|grelott|1[0-4] °c|[0-9] °c/.test(T)) && d > 0) sp.fx.push("cold");
    if (site === "lac" && d >= 8) sp.fx.push("thermo");
    if (/nuit|soir|19 h|20 h/.test(T) && isLand(z) && site !== "fosse") sp.fx.push("dusk");
    /* Créatures */
    if (!isLand(z)) CREAT.forEach(([sh, re]) => { if (re.test(T) && !(sh === "grouper" && /^boss-/.test(s.id) && /gardien/.test(T) && !/mérou/.test(T))) sp.cr.push({ sh }); });
    if (sp.cr.length && !ev) sp.ev = { k: "animal", who: null };
    /* Accessoires */
    if (/parachute/.test(T)) sp.props.push("para");
    { const m = /(\S+) respire sur (?:ton|mon) octopus/.exec(T); const sh = m && castOf(s).L.find(x => !x.me && norm(x.name) === m[1]); if (sh) sp.share = sh.k; }
    if (/oxygène|o₂/.test(T) && isLand(z)) sp.props.push("o2");
    if (/hélicoptère/.test(T)) sp.props.push("heli");
    if (/pompiers|secours arrivent|arrivée des secours/.test(T)) sp.props.push("rescue");
    if (/radio|téléphone|alerte|médecin régulateur|alerter/.test(TQ) && isLand(z)) sp.props.push("phone");
    if (/ardoise|cahier|carte|calcul|fiche|briefing/.test(T) || n.calc) sp.props.push("slate");
    if (/bout|mouillage|ligne/.test(T) && (z === "deep" || z === "shallow" || z === "palier")) sp.props.push("line");
    if (/jarre/.test(T)) sp.props.push("jar");
    if (n.calc && !sp.ev) sp.ev = { k: "calc", who: "me" };
    if (!sp.ev && /briefing/.test(T)) sp.ev = { k: "brief", who: n.who || null };
    /* Résolution */
    const g = goodOf(n);
    if (n.rescue) sp.ok = { k: sp.ev && sp.ev.k === "air" ? "share" : "ascend", who: sp.ev ? sp.ev.who : null };
    else if (n.calc) sp.ok = { k: "done", who: "me" };
    else if (g) { const k = okKind(g.t, sp.ev && sp.ev.k); sp.ok = { k, who: sp.ev && sp.ev.who && sp.ev.who !== "me" ? sp.ev.who : (present.find(a => !a.me && a.place === "water") || {}).k || null, sign: k === "sign" ? signOf(g.t) : null }; }
    return sp;
  }

  /* Mise en scène finale : auto + champ st de la scène + état de la réponse. */
  function spec(s, id, n, fb) {
    const nst = n.st || {}, dz = s.stage && s.stage.z && !(n.depth > 0) ? s.stage.z : null;
    const st = Object.assign({}, dz ? { z: dz } : {}, nst);
    const A = auto(s, id, n, st.z);
    const sp = Object.assign({}, A, st, { a: Object.assign({}, st.a || {}), fx: (st.fx || A.fx).slice(), props: (st.props || A.props).slice(), cr: (st.cr || A.cr).slice() });
    if (st.add) sp.who = sp.who.concat(Object.keys(st.add).filter(k => !sp.who.includes(k)));
    if (st.ev === 0) delete sp.ev;
    if (st.far) sp.who = sp.who.filter(k => k !== st.far.k);
    if (st.ok === 0) delete sp.ok;
    sp.state = !fb ? "q" : fb.to ? "to" : fb.slip ? "slip" : fb.ok ? "ok" : (n.calc || n.rescue) ? "ok" : (n.choices && n.choices[fb.i] && n.choices[fb.i].go) ? "conseq" : "bad";
    if ((n.calc || n.rescue) && fb && !fb.ok) sp.state = "bad";
    if (fb && !fb.to && n.choices && n.choices[fb.i]) sp.pick = n.choices[fb.i];
    return sp;
  }
  D.spec = spec; D.auto = auto; D.castOf = castOf;

  /* ---------- Dessins : plongeur (de profil, tête à droite, à plat) ---------- */
  const SUIT = "#141A24", HOOD = "#10151E", GLOVE = "#1A1F28";
  /* Poses : angle du corps (négatif = tête en haut), bras près [épaule, coude], bras loin, battement, bulles, gilet gonflé. */
  const POSE = {
    swim: { a: -4, arm: [100, -85], arm2: [112, -92], kick: 1.7, bub: 1 },
    hover: { a: -14, arm: [92, -105], arm2: [104, -98], kick: 3.2, bub: 1 },
    down: { a: -62, arm: [35, -73], arm2: [100, -90], kick: 0, bub: 1 },
    up: { a: -70, arm: [-18, -26], arm2: [96, -94], kick: 4, bub: 1 },
    palier: { a: -58, arm: [10, -60], arm2: [98, -96], kick: 3.6, bub: 1 },
    sign: { a: -10, arm: [8, -14], arm2: [104, -98], kick: 2.6, bub: 1 },
    give: { a: -12, arm: [22, -40], arm2: [104, -98], kick: 2.6, bub: 1 },
    recv: { a: -12, arm: [35, -73], arm2: [104, -98], kick: 2.6, bub: 1 },
    hold: { a: -18, arm: [-2, -6], arm2: [14, -12], kick: 2.4, bub: 1 },
    air: { a: -30, arm: [28, -118], arm2: [96, -92], kick: 2, bub: 0 },
    flow: { a: -28, arm: [-30, -40], arm2: [96, -92], kick: 2, bub: 3 },
    panic: { a: -78, arm: [-40, -30], arm2: [-70, 30], kick: .6, bub: 3, wave: 1 },
    breath: { a: -24, arm: [92, -105], arm2: [104, -98], kick: 1, bub: 2 },
    narco: { a: -6, arm: [70, 10], arm2: [88, 6], kick: 0, bub: 1, sway: 1 },
    limp: { a: 18, arm: [80, 4], arm2: [95, 2], kick: 0, bub: 0 },
    cold: { a: -30, arm: [70, -140], arm2: [80, -140], kick: 0, bub: 1, shiver: 1 },
    ear: { a: -55, arm: [35, -73], arm2: [100, -90], kick: 3, bub: 1 },
    mask: { a: -40, arm: [20, -75], arm2: [100, -90], kick: 2.6, bub: 1 },
    look: { a: -22, arm: [60, -40], arm2: [104, -98], kick: 2, bub: 1, scan: 1 },
    surf: { a: -80, arm: [96, -60], arm2: [104, -98], kick: 3, bub: 0, bcd: 1 },
    surfok: { a: -80, arm: [-60, -70], arm2: [104, -98], kick: 3, bub: 0, bcd: 1 },
    wave: { a: -80, arm: [-80, -10], arm2: [104, -98], kick: 2, bub: 0, bcd: 1, wave: 1 },
    sink: { a: -50, arm: [92, -105], arm2: [104, -98], kick: 1, bub: 1 },
    kneel: { a: -82, arm: [60, -60], arm2: [80, -80], kick: 0, bub: 1, knee: 1 },
    slate: { a: -16, arm: [40, -70], arm2: [60, -60], kick: 3, bub: 1, slate: 1 }
  };
  const limb = (sx, sy, a1, a2, L1, L2) => { const ex = sx + L1 * Math.cos(rad(a1)), ey = sy + L1 * Math.sin(rad(a1)); return { ex, ey, hx: ex + L2 * Math.cos(rad(a1 + a2)), hy: ey + L2 * Math.sin(rad(a1 + a2)) }; };
  function armSvg(a, col, w, acc) {
    const L = limb(11, 2.5, a[0], a[1], 11, 10);
    return `<path d="M11 2.5L${f1(L.ex)} ${f1(L.ey)}L${f1(L.hx)} ${f1(L.hy)}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${f1(L.hx)}" cy="${f1(L.hy)}" r="2.6" fill="${GLOVE}" stroke="${acc}" stroke-width=".6"/>`;
  }
  function legSvg(y0, fin, acc, far) {
    const ax = -41, ay = y0 + 1;
    return `<path d="M-11 ${y0}L-27 ${y0 + 1.6}L${ax} ${ay}" stroke="${far ? "#0D1219" : SUIT}" stroke-width="${far ? 5 : 5.6}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M${ax + 1} ${ay - 2.4}L${ax - 21} ${ay - 5.5}Q${ax - 25} ${ay + .6} ${ax - 21} ${ay + 6.2}L${ax + 1} ${ay + 2.6}Z" fill="${far ? "#0B1016" : fin}"/>${far ? "" : `<path d="M${ax - 2} ${ay - 2}L${ax - 20} ${ay - 4.6}" stroke="${acc}" stroke-width=".9" opacity=".8"/>`}`;
  }
  function diverSvg(o, R) {
    const P = POSE[o.p] || POSE.swim, kick = P.kick && !R ? P.kick : 0, bcd = P.bcd;
    const kickA = (ph) => kick ? `<animateTransform attributeName="transform" type="rotate" values="-7 -11 0;8 -11 0;-7 -11 0" dur="${kick}s" begin="${ph}s" repeatCount="indefinite"/>` : "";
    const knee = P.knee ? `<path d="M-11 1L-2 14L-18 18" stroke="${SUIT}" stroke-width="5.6" fill="none" stroke-linecap="round"/><path d="M-18 18l-20 -1 -1 6 21 0z" fill="${o.fin}"/>` : "";
    const legs = P.knee ? knee : `<g>${kickA(-(o.ph || 0))}${legSvg(-1.5, o.fin, o.acc, 1)}</g><g>${kickA(-(o.ph || 0) - kick / 2)}${legSvg(2, o.fin, o.acc, 0)}</g>`;
    const armA = P.wave && !R ? `<animateTransform attributeName="transform" type="rotate" values="-14 11 2.5;16 11 2.5;-14 11 2.5" dur=".7s" repeatCount="indefinite"/>` : "";
    const scan = P.scan && !R ? `<animateTransform attributeName="transform" type="rotate" values="-6 22 -1;8 22 -1;-6 22 -1" dur="2.4s" repeatCount="indefinite"/>` : "";
    return `${legs}
      <g opacity=".95">${armSvg(o.arm2 || P.arm2, "#0D1219", 4.2, o.acc)}</g>
      ${o.apn ? "" : `<rect x="-17" y="-15.5" width="29" height="8.6" rx="4.3" fill="${o.tank}"/><rect x="-15" y="-14.3" width="25" height="1.7" rx=".85" fill="#fff" opacity=".38"/><path d="M12 -13.6h3v-2.4h2.6v4.8h-5.6z" fill="#8A96A3"/>`}
      <path d="M-14 -6.5Q0 -9 13 -7Q20 -1 15 6.5Q0 9.5 -14 6.5Q-17 0 -14 -6.5Z" fill="${SUIT}"/>
      <path d="M-12 2.8Q0 4.8 13 2.8" stroke="${o.acc}" stroke-width="1.7" fill="none" opacity=".95"/>
      ${o.apn ? `<path d="M-10 4.2Q2 6.6 13 4.2" stroke="${o.acc}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".9"/><rect x="-1" y="3" width="8" height="3.6" rx="1.4" fill="#5B6778"/>` : `<path d="${bcd ? "M-11 -10Q2 -13 14 -10L15.5 7Q2 10.5 -11 7Z" : "M-9 -8Q2 -9.6 12 -8L13 5Q2 7 -9 5Z"}" fill="#2A3342"/><rect x="-5" y="${bcd ? 1 : 0}" width="9" height="4" rx="1.5" fill="${o.acc}" opacity=".9"/>`}
      <g>${scan}<circle cx="22.5" cy="-1" r="6.3" fill="${HOOD}"/><path d="M24.4 -5.9h6a1.7 1.7 0 0 1 1.7 1.7v3.5a1.7 1.7 0 0 1 -1.7 1.7h-6z" fill="#8FE0FF" stroke="${o.acc}" stroke-width=".9"/><path d="M26 -4.7h2.8" stroke="#fff" stroke-width=".8" opacity=".85"/>
      ${o.apn ? `<path d="M19 -6.5Q17 -15 19.5 -19" stroke="#E5484D" stroke-width="1.7" fill="none" stroke-linecap="round"/>` : `<path d="M15 -13Q24 -14.5 27.6 -3L28.4 2" stroke="#1E2228" stroke-width="1.5" fill="none"/><rect x="27" y="1.4" width="4.4" height="3.5" rx="1.2" fill="#2B2F36"/>`}</g>
      ${P.slate ? `<rect x="22" y="6" width="11" height="8" rx="1.2" fill="#F2F5F7" stroke="#9AA7B4" stroke-width=".6" transform="rotate(-20 27 10)"/>` : ""}
      <g>${armA}${armSvg(o.arm || P.arm, SUIT, 4.6, o.acc)}</g>`;
  }
  /* Position monde d'un point du plongeur (pour les bulles, les noms, les bulles de dialogue). */
  const toWorld = (o, x, y) => { const a = rad(o.ang), S = o.sc, F = o.f || 1; return [o.x + F * S * (x * Math.cos(a) - y * Math.sin(a)), o.y + S * (x * Math.sin(a) + y * Math.cos(a))]; };

  /* ---------- Personne debout (bateau, quai, plage, bord du bassin) ---------- */
  const SPOSE = { stand: [96, -10], point: [-8, -6], wave: [-70, -20], clip: [62, -84], phone: [-110, -150], kneel: [40, 0], sit: [70, -30], down: [96, -10] };
  function personSvg(o, R) {
    const a = SPOSE[o.p] || SPOSE.stand, suit = o.dry ? (o.dp ? "#F3F5F7" : o.pilot ? "#2F6FB0" : "#5D6B7E") : SUIT, pants = o.dry ? (o.dp ? "#22324A" : "#2B3442") : SUIT;
    const sit = o.p === "sit", kneel = o.p === "kneel";
    const legs = sit ? `<path d="M-2 -22L10 -21L11 -4" stroke="${pants}" stroke-width="5.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M2 -22L13 -20L15 -3" stroke="${pants}" stroke-width="5.4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>`
      : kneel ? `<path d="M-2 -22L4 -10L-12 -2" stroke="${pants}" stroke-width="5.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M2 -22L12 -12L12 0" stroke="${pants}" stroke-width="5.4" fill="none" stroke-linecap="round" opacity=".85"/>`
      : `<path d="M-2.5 -26L-3.5 -1" stroke="${pants}" stroke-width="5.2" stroke-linecap="round"/><path d="M2.5 -26L3.5 -1" stroke="${pants}" stroke-width="5.2" stroke-linecap="round" opacity=".85"/><path d="M-6 0h6M1 0h6" stroke="#1B222C" stroke-width="2.6" stroke-linecap="round"/>`;
    const dy = sit ? 14 : kneel ? 10 : 0;
    const L = limb(4, -40 + dy, a[0], a[1], 10.5, 10), L2 = limb(-3, -40 + dy, 100, -8, 10.5, 10);
    const wave = o.p === "wave" && !R ? `<animateTransform attributeName="transform" type="rotate" values="-16 4 ${-40 + dy};14 4 ${-40 + dy};-16 4 ${-40 + dy}" dur=".8s" repeatCount="indefinite"/>` : "";
    const tank = o.tank && !o.dry && !o.apn ? `<rect x="-13" y="${-47 + dy}" width="7.5" height="22" rx="3.4" fill="${o.tank}"/><path d="M-11 ${-47 + dy}v-3h3v3" fill="#8A96A3"/>` : "";
    const head = `<circle cx="1" cy="${-51 + dy}" r="6.2" fill="${o.skin}"/>${o.dp || o.pilot ? `<path d="M-5.6 ${-53 + dy}Q1 ${-61 + dy} 7 ${-53 + dy}L11 ${-52 + dy}L-5.6 ${-52 + dy}Z" fill="${o.dp ? "#E5484D" : "#1E3A5F"}"/>` : o.dry ? `<path d="M-5.8 ${-52 + dy}Q-4 ${-59 + dy} 2 ${-58.4 + dy}Q7 ${-58 + dy} 7 ${-53 + dy}Q2 ${-55 + dy} -1 ${-54 + dy}Q-3 ${-50 + dy} -5.8 ${-49 + dy}Z" fill="${o.hair}"/>` : `<path d="M-5.6 ${-51 + dy}Q-5 ${-59 + dy} 1.5 ${-58.6 + dy}Q7.6 ${-58 + dy} 7.2 ${-51 + dy}L5 ${-51.5 + dy}Q1 ${-55 + dy} -3 ${-51 + dy}Z" fill="${HOOD}"/>`}
      <circle cx="4.4" cy="${-51.6 + dy}" r=".9" fill="#1B222C"/>${o.me ? "" : ""}`;
    const prop = o.p === "clip" ? `<rect x="${f1(L.hx - 3)}" y="${f1(L.hy - 7)}" width="8" height="10" rx="1" fill="#F2E8CF" stroke="#8B7355" stroke-width=".7"/>` : o.p === "phone" ? `<rect x="${f1(L.hx - 1.5)}" y="${f1(L.hy - 3)}" width="3.4" height="6" rx="1" fill="#1B222C"/>` : "";
    return `<g transform="translate(0 0)">${tank}${legs}
      <path d="M-3 ${-40 + dy}L${f1(L2.ex)} ${f1(L2.ey)}L${f1(L2.hx)} ${f1(L2.hy)}" stroke="${o.dry ? mix(suit, "#000000", .25) : "#0D1219"}" stroke-width="4.2" fill="none" stroke-linecap="round"/>
      <path d="M-7 ${-44 + dy}Q0 ${-47.5 + dy} 7.2 ${-44 + dy}L6.4 ${-25 + dy}Q0 ${-23 + dy} -6.4 ${-25 + dy}Z" fill="${suit}"/>${o.dry ? "" : `<path d="M5.6 ${-43 + dy}L5 ${-27 + dy}" stroke="${o.acc}" stroke-width="1.8"/>`}
      ${o.dp ? `<text x="-4.2" y="${-32 + dy}" font-size="5.4" font-weight="800" fill="#E5484D">DP</text>` : ""}
      ${head}<g>${wave}<path d="M4 ${-40 + dy}L${f1(L.ex)} ${f1(L.ey)}L${f1(L.hx)} ${f1(L.hy)}" stroke="${o.dry ? suit : SUIT}" stroke-width="4.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${f1(L.hx)}" cy="${f1(L.hy)}" r="2.3" fill="${o.skin}"/>${prop}</g></g>`;
  }
  /* Victime allongée (bateau, quai) : masque à oxygène possible. */
  function lyingSvg(o) {
    return `<g><path d="M-30 -5Q-6 -9 16 -6L18 2Q-6 4 -30 2Z" fill="${o.dry ? "#5D6B7E" : SUIT}"/>${o.dry ? "" : `<path d="M-28 -1H16" stroke="${o.acc}" stroke-width="1.4"/>`}
      <path d="M-30 -2L-52 -1" stroke="${o.dry ? "#2B3442" : SUIT}" stroke-width="5.6" stroke-linecap="round"/><path d="M-30 1L-51 3" stroke="${o.dry ? "#2B3442" : SUIT}" stroke-width="5.2" stroke-linecap="round" opacity=".85"/>
      <circle cx="24" cy="-3" r="6" fill="${o.skin}"/>${o.o2 ? `<path d="M26 -6.5q5 1 5 4.5t-5 4.5z" fill="#7FE3A8" opacity=".9"/><path d="M31 -2Q40 2 46 0" stroke="#7FE3A8" stroke-width="1.4" fill="none"/>` : ""}
      ${o.pls ? `<path d="M6 -6L14 -14L20 -10" stroke="${o.dry ? "#5D6B7E" : SUIT}" stroke-width="4" fill="none" stroke-linecap="round"/>` : `<path d="M8 -4L14 4" stroke="${o.dry ? "#5D6B7E" : SUIT}" stroke-width="4" stroke-linecap="round"/>`}</g>`;
  }

  /* ---------- Décors ---------- */
  function seaColors(site, d) {
    const P = (AA.story && AA.story.PAL && AA.story.PAL[site]) || { sea: ["#2EC1DC", "#127AA6", "#031B36"] };
    const k = Math.min(1, d / 42);
    return { top: mix(P.sea[0], P.sea[1], Math.min(1, k * 1.25)), bot: mix(P.sea[1], P.sea[2], Math.min(1, .35 + k * .8)), sky: (P.sky || ["#7DD3F0", "#D8F4FB"]), bed: P.bed || "#0E2B3F" };
  }
  function boatSvg(cx, y, L, o) {
    o = o || {};
    const x0 = cx - L / 2, x1 = cx + L / 2, cab0 = cx + L * .08, cab1 = cx + L * .36;
    const rail = Array.from({ length: Math.floor(L / 26) }, (_, i) => `<path d="M${f1(x0 + 14 + i * 26)} ${y}v-11"/>`).join("");
    return `<g class="dir-boat ${o.cls || ""}">
      <path d="M${f1(x0 - 6)} ${y}L${f1(x1 + 10)} ${y}L${f1(x1 - 14)} ${y + 30}Q${f1(cx)} ${y + 36} ${f1(x0 + 8)} ${y + 28}Z" fill="#F4F7F9"/>
      <path d="M${f1(x0 - 3)} ${y + 8}L${f1(x1 + 6)} ${y + 8}" stroke="#2F6FB0" stroke-width="4"/><path d="M${f1(x0 + 4)} ${y + 22}Q${f1(cx)} ${y + 30} ${f1(x1 - 10)} ${y + 22}" stroke="#C9D3DD" stroke-width="1.4" fill="none"/>
      <rect x="${f1(cab0)}" y="${y - 34}" width="${f1(cab1 - cab0)}" height="34" rx="4" fill="#E9EEF2"/><rect x="${f1(cab0 + 6)}" y="${y - 28}" width="${f1((cab1 - cab0) * .38)}" height="11" rx="2" fill="#2B4A66"/><rect x="${f1(cab0 + (cab1 - cab0) * .52)}" y="${y - 28}" width="${f1((cab1 - cab0) * .38)}" height="11" rx="2" fill="#2B4A66"/>
      <path d="M${f1(cab0 - 2)} ${y - 34}h${f1(cab1 - cab0 + 4)}" stroke="#C9D3DD" stroke-width="3"/>
      <path d="M${f1(cab1 - 8)} ${y - 34}v-26" stroke="#3A4654" stroke-width="1.6"/><g class="dir-flag"><path d="M${f1(cab1 - 8)} ${y - 60}h16l-5 5 5 5h-16z" fill="#fff"/><path d="M${f1(cab1)} ${y - 60}h8l-5 5 5 5h-8z" fill="#1E4FB8"/></g>
      <g stroke="#B7C2CC" stroke-width="1.3">${rail}<path d="M${f1(x0 + 8)} ${y - 11}H${f1(cab0 - 4)}"/></g>
      ${o.tanks !== false ? [0, 1, 2, 3].map(i => `<rect x="${f1(cab0 - 18 - i * 9)}" y="${y - 20}" width="7" height="20" rx="3.2" fill="${["#F2C230", "#C9D3DD", "#E5484D", "#5B8DEF"][i]}"/>`).join("") : ""}
      <g stroke="#9AA7B4" stroke-width="1.6"><path d="M${f1(x0 + 6)} ${y}l-6 34M${f1(x0 + 14)} ${y}l-6 34"/>${[8, 16, 24, 32].map(k => `<path d="M${f1(x0 + 6 - k * .176)} ${y + k}h8"/>`).join("")}</g>
      ${o.o2 ? `<g transform="translate(${f1(cab0 - 56)} ${y - 13})"><rect width="18" height="13" rx="2" fill="#F4F7F9" stroke="#E5484D" stroke-width="1.2"/><path d="M9 3v7M5.5 6.5h7" stroke="#E5484D" stroke-width="2"/><rect x="20" y="-12" width="6" height="25" rx="2.8" fill="#4ADE80"/><path d="M21 -12v-3h4v3" fill="#8A96A3"/></g>` : ""}</g>`;
  }
  function underBoat(cx, y, L) {
    return `<g class="dir-hull"><path d="M${f1(cx - L / 2)} ${y}L${f1(cx + L / 2)} ${y}L${f1(cx + L / 2 - 14)} ${y + 22}Q${f1(cx)} ${y + 28} ${f1(cx - L / 2 + 8)} ${y + 20}Z" fill="#0A2235" opacity=".85"/><path d="M${f1(cx - L / 2 + 20)} ${y + 24}v-6M${f1(cx - L / 2 + 30)} ${y + 24}v-6" stroke="#0A2235" stroke-width="2"/></g>`;
  }
  function decor(sp, W, r, R) {
    const { z, site, d, bot } = sp, cx = W / 2, sc = seaColors(site, isLand(z) || z === "surf" ? 2 : d), out = { back: "", mid: "", front: "", sky: "" };
    const ray = (x, w, op) => `<path class="dir-ray" style="animation-delay:-${f1(r() * 6)}s" d="M${f1(x)} 0h${f1(w)}l${f1(-w * 1.6)} ${H}h${f1(-w * 1.3)}z" fill="url(#dRay)" opacity="${f1(op)}"/>`;
    const snow = n => Array.from({ length: n }, () => `<circle class="dir-snow" style="animation-delay:-${f1(r() * 14)}s;animation-duration:${f1(10 + r() * 10)}s" cx="${f1(r() * W)}" cy="${f1(r() * H)}" r="${f1(.5 + r() * 1.1)}"/>`).join("");
    const fishes = (y0, n, col) => `<g class="dir-school" style="animation-delay:-${f1(r() * 20)}s">${Array.from({ length: n }, (_, i) => { const x = W + 20 + (i % 4) * 14 + r() * 8, y = y0 + Math.floor(i / 4) * 9 + r() * 6; return `<path d="M${f1(x)} ${f1(y)}q-6 -4 -12 0q6 4 12 0zm-12 0l-5 -3v6z" fill="${col}"/>`; }).join("")}</g>`;
    const surfaceY = z === "deck" ? 172 : z === "surf" ? 118 : (z === "shallow" || z === "palier") ? 30 : z === "quay" ? 162 : z === "beach" ? 164 : z === "poolside" ? 122 : z === "shore" ? 150 : -1;
    out.surfaceY = surfaceY;
    if (z === "club") {
      out.back = `<rect width="${W}" height="${H}" fill="#1F2A38"/><rect y="184" width="${W}" height="56" fill="#2A3646"/><path d="M0 184H${W}" stroke="#3A4A5E" stroke-width="2"/>
        <rect x="${f1(cx - 150)}" y="40" width="64" height="44" rx="4" fill="#9ED8F0" opacity=".55"/><path d="M${f1(cx - 118)} 40v44M${f1(cx - 150)} 62h64" stroke="#1F2A38" stroke-width="3"/>
        <g>${Array.from({ length: 7 }, (_, i) => `<rect x="${f1(cx + 60 + i * 12)}" y="128" width="9" height="56" rx="4" fill="${["#F2C230", "#C9D3DD", "#4ADE80", "#5B8DEF", "#F2C230", "#E5484D", "#C9D3DD"][i]}"/><path d="M${f1(cx + 62.5 + i * 12)} 128v-5h4v5" fill="#8A96A3"/>`).join("")}</g>
        <rect x="${f1(cx + 40)}" y="80" width="70" height="40" rx="4" fill="#3C4C60"/><text x="${f1(cx + 46)}" y="96" font-size="7" fill="#9ED8F0">${/nitrox|analy/.test(sp.txt || "") ? "NITROX" : "GONFLAGE"}</text><circle cx="${f1(cx + 98)}" cy="106" r="7" fill="#1F2A38" stroke="#9ED8F0"/><path d="M${f1(cx + 98)} 106l4 -4" stroke="#FFD23F" stroke-width="1.4"/>`;
      return out;
    }
    const sky = sp.fx.includes("storm") ? ["#3B4656", "#6B7787"] : sp.fx.includes("dusk") ? ["#3A2E5C", "#F2A65A"] : site === "lac" ? ["#AFC0C9", "#E3E9EC"] : sc.sky;
    if (surfaceY > 0) {
      out.sky = `<rect width="${W}" height="${surfaceY + 2}" fill="url(#dSky)"/>${site === "fosse" || z === "poolside" ? "" : `<circle class="dir-sun" cx="${f1(W - 46)}" cy="${f1(Math.min(30, surfaceY * .3))}" r="10"/>`}`;
      if (sp.fx.includes("storm")) out.sky += `<rect class="dir-flash" width="${W}" height="${surfaceY}" fill="#fff"/>`;
      out.skyC = sky;
    }
    if (z === "deck" || z === "surf" || z === "quay" || z === "beach" || z === "shore" || z === "poolside") {
      const wy = surfaceY;
      out.back += `<rect y="${wy}" width="${W}" height="${H - wy}" fill="url(#dSea)"/>`;
      if (z !== "poolside") out.back += `<path d="M0 ${wy - 1}H${W}" stroke="#fff" stroke-opacity=".5"/>` + (site === "lac" ? `<g fill="#3E5A4F">${Array.from({ length: Math.ceil(W / 22) }, (_, i) => `<path d="M${i * 22 + 4} ${wy - 1}l7 -${12 + (i % 3) * 5} 7 ${12 + (i % 3) * 5}z"/>`).join("")}</g>` : `<path d="M0 ${wy - 1}Q${f1(W * .25)} ${wy - 8} ${f1(W * .5)} ${wy - 2}T${W} ${wy - 4}V${wy}H0Z" fill="#5B7A8C" opacity=".35"/>`);
      out.front += `<path class="dir-wave" d="M-40 ${wy}${Array.from({ length: Math.ceil(W / 20) + 4 }, () => " q5 -3 10 0 t10 0").join("")} v4 H-40z" fill="#fff" opacity=".35"/>`;
      out.back += fishes(wy + 50, 6, "rgba(255,255,255,.25)");
    }
    if (z === "quay") out.back += `<rect x="0" y="${surfaceY - 12}" width="${f1(cx + 30)}" height="${H}" fill="#9AA3AD"/><path d="M0 ${surfaceY - 12}H${f1(cx + 30)}" stroke="#C9D0D7" stroke-width="3"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${f1(i * (cx + 30) / 6)} ${surfaceY - 10}V${H}" stroke="#87909A" stroke-width="1"/>`).join("")}<rect x="${f1(cx + 18)}" y="${surfaceY - 22}" width="6" height="10" rx="2" fill="#3A4654"/>`;
    if (z === "beach") out.back += `<path d="M0 ${surfaceY - 22}Q${f1(cx * .6)} ${surfaceY - 18} ${f1(cx + 20)} ${surfaceY + 2}L${f1(cx + 60)} ${H}H0Z" fill="#E8D2A6"/><path d="M0 ${surfaceY - 22}Q${f1(cx * .6)} ${surfaceY - 18} ${f1(cx + 20)} ${surfaceY + 2}" stroke="#F5E6C4" stroke-width="2" fill="none"/>`;
    if (z === "shore") out.back += `<path d="M0 ${surfaceY - 16}Q${f1(cx * .5)} ${surfaceY - 22} ${f1(cx + 10)} ${surfaceY}L${f1(cx + 40)} ${H}H0Z" fill="#4E5B4A"/><path d="M0 ${surfaceY - 16}Q${f1(cx * .5)} ${surfaceY - 22} ${f1(cx + 10)} ${surfaceY}" stroke="#DDE6EA" stroke-width="2.4" fill="none" opacity=".8"/>`;
    if (z === "poolside") out.back = `<rect width="${W}" height="${surfaceY}" fill="#3A4E66"/><rect width="${W}" height="18" fill="#2A3A4E"/>${[.2, .5, .8].map(k => `<circle cx="${f1(W * k)}" cy="10" r="4" fill="#FFF6D0"/><path d="M${f1(W * k - 30)} 14L${f1(W * k)} 10L${f1(W * k + 30)} 14" fill="#FFF6D0" opacity=".15"/>`).join("")}
        <rect y="${surfaceY}" width="${W}" height="${H - surfaceY}" fill="url(#dSea)"/>${Array.from({ length: Math.ceil(W / 18) }, (_, i) => `<path d="M${i * 18} ${surfaceY}V${H}" stroke="#fff" stroke-opacity=".07"/>`).join("")}${[0, 1, 2, 3, 4].map(i => `<path d="M0 ${surfaceY + 20 + i * 24}H${W}" stroke="#fff" stroke-opacity=".07"/>`).join("")}
        <rect x="0" y="${surfaceY - 8}" width="${f1(cx - 30)}" height="${H}" fill="#C9D6DE"/><path d="M0 ${surfaceY - 8}H${f1(cx - 30)}" stroke="#E8F0F4" stroke-width="3"/><path d="M${f1(cx - 30)} ${surfaceY - 8}V${H}" stroke="#AFC0CA" stroke-width="2"/>
        <g stroke="#B7C2CC" stroke-width="2" fill="none"><path d="M${f1(cx - 22)} ${surfaceY - 20}v40M${f1(cx - 14)} ${surfaceY - 20}v40"/><path d="M${f1(cx - 22)} ${surfaceY - 20}q4 -6 8 0"/></g>`;
    if (sp.props.includes("rescue") && z === "deck" && !sp.props.includes("heli")) sp.props.push("heli");
    if (sp.props.includes("heli")) out.sky += `<g transform="translate(${f1(W * .3)} 30)"><g class="dir-heli"><path d="M-26 0q0 -12 18 -12h14q14 0 16 12q-2 9 -16 9h-18q-14 0 -14 -9z" fill="#E5484D"/><path d="M6 -4h12v6h-12z" fill="#9ED8F0"/><path d="M-26 -2h-30l-4 -6h4l6 4h24z" fill="#E5484D"/><path class="dir-rotor" d="M-40 -16h80" stroke="#1B222C" stroke-width="2"/><path d="M-4 -12v-4" stroke="#1B222C" stroke-width="2"/><path d="M-16 9l-4 6h34l-4 -6" stroke="#1B222C" stroke-width="1.6" fill="none"/><path d="M0 9v${f1(70)}" stroke="#F2E8CF" stroke-width="1" stroke-dasharray="3 2"/></g></g>`;
    if (sp.props.includes("rescue") && isLand(z) && z !== "deck") out.mid += `<g transform="translate(14 ${z === "quay" ? 150 : 128})"><rect x="0" y="-30" width="64" height="26" rx="3" fill="#D93636"/><rect x="40" y="-24" width="20" height="10" rx="2" fill="#9ED8F0"/><rect x="6" y="-22" width="28" height="3" fill="#fff"/><circle cx="14" cy="-3" r="5" fill="#1B222C"/><circle cx="50" cy="-3" r="5" fill="#1B222C"/><rect class="dir-blink" x="24" y="-35" width="10" height="5" rx="2" fill="#5B8DEF"/></g>`;
    if (z === "deck") out.mid += boatSvg(cx, 150, Math.min(W - 30, 440), { o2: sp.props.includes("o2"), tanks: !sp.apn });
    if (z === "quay") out.mid += boatSvg(cx + Math.min(W * .35, 170), surfaceY - 8, Math.min(W * .55, 260), { cls: "far", o2: false });
    if (z === "surf" && site !== "lac" && site !== "fosse") out.mid += `<g transform="translate(${f1(W - 92)} ${surfaceY - 4}) scale(.6)">${boatSvg(0, 0, 260, { cls: "far" })}</g>`;
    if (z === "shallow" || z === "palier" || (z === "deep" && d <= 12)) {
      /* Vu du dessous : surface qui scintille, coque du bateau, bout de mouillage. */
      const sy = z === "deep" ? -40 : 30;
      if (sy > 0) out.sky = `<rect width="${W}" height="${sy}" fill="url(#dSurf)"/><path class="dir-wave" d="M-40 ${sy}${Array.from({ length: Math.ceil(W / 20) + 4 }, () => " q5 3 10 0 t10 0").join("")}" stroke="#E8FBFF" stroke-width="1.4" fill="none" opacity=".7"/>`;
      if (sy > 0 && site !== "lac" && site !== "fosse") out.back += underBoat(W * .68, sy - 6, Math.min(170, W * .4));
      if (sp.props.includes("line") || z === "palier") out.back += `<path class="dir-line" d="M${f1(W * .62)} ${sy > 0 ? sy + 16 : 0}Q${f1(W * .6)} ${H * .6} ${f1(W * .64)} ${H}" stroke="#F2E8CF" stroke-width="1.6" fill="none"/>`;
    }
    /* Sous l'eau */
    if (!isLand(z) && z !== "surf") {
      const deepK = Math.min(1, d / 40);
      out.back = `<rect width="${W}" height="${H}" fill="url(#dSea)"/>` + out.back;
      if (z !== "pool") out.back += [.18, .42, .7, .9].map(k => ray(W * k, 18 + r() * 26, .5 * (1 - deepK * .8))).join("");
      if (site === "tombant" || (site === "mer" && /tombant/.test(sp.txt || ""))) {
        let p = `M${W} 0`; for (let y = 0; y <= H; y += 16) p += ` L${f1(W - 70 - r() * 26 - Math.sin(y / 40) * 10)} ${y}`;
        out.back += `<path d="${p} L${W} ${H}Z" fill="${mix(sc.bed, "#000000", .15)}"/><path d="${p}" stroke="${mix(sc.top, "#ffffff", .15)}" stroke-opacity=".25" fill="none"/>`;
        out.back += [0, 1, 2, 3].map(i => { const y = 30 + i * 52 + r() * 16, x = W - 86 - r() * 14; return `<path class="dir-gorg" style="animation-delay:-${f1(r() * 4)}s" d="M${f1(x)} ${f1(y)}q-14 -10 -10 -26M${f1(x)} ${f1(y)}q-4 -16 3 -24M${f1(x)} ${f1(y)}q-16 -2 -22 -14M${f1(x)} ${f1(y)}q-12 4 -20 -2" stroke="#E5484D" stroke-width="2" fill="none" stroke-linecap="round"/>`; }).join("");
      }
      if (site === "epave" && (bot || d >= 25)) {
        const wy = bot ? 150 : 205, wx = cx - 40;
        out.back += `<g class="dir-wreck"><path d="M${f1(wx - 160)} ${wy + 40}L${f1(wx - 130)} ${wy}H${f1(wx + 200)}L${f1(wx + 230)} ${wy + 30}V${H}H${f1(wx - 170)}Z" fill="#3A2A24"/><path d="M${f1(wx - 130)} ${wy}H${f1(wx + 200)}" stroke="#7A5A44" stroke-width="2"/>
          ${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${f1(wx - 100 + i * 48)}" cy="${wy + 18}" r="5" fill="#120C0A" stroke="#6B4E3A" stroke-width="1.4"/>`).join("")}<path d="M${f1(wx + 120)} ${wy}l26 -90" stroke="#4A362C" stroke-width="5"/><path d="M${f1(wx - 40)} ${wy}v-24h50v24" fill="#2E211C"/>
          ${bot ? `<g transform="translate(${f1(wx + 220)} ${wy + 34})"><circle r="5" fill="#8C6A3A"/>${[0, 120, 240].map(a => `<path d="M0 0q14 -8 18 4" fill="#A9824A" transform="rotate(${a})"/>`).join("")}</g>` : ""}
          <path d="M${f1(wx - 120)} ${wy + 4}q4 -10 10 -14M${f1(wx + 60)} ${wy + 2}q-4 -12 4 -18" stroke="#E5484D" stroke-width="1.6" fill="none"/></g>`;
      }
      if (site === "fosse" || z === "pool") {
        out.back += `${Array.from({ length: Math.ceil(W / 22) }, (_, i) => `<path d="M${i * 22} 0V${H}" stroke="#fff" stroke-opacity=".08"/>`).join("")}${Array.from({ length: 11 }, (_, i) => `<path d="M0 ${i * 22}H${W}" stroke="#fff" stroke-opacity=".08"/>`).join("")}
          <g class="dir-fmk">${[5, 10, 15, 20].map(m => `<text x="${f1(W - 26)}" y="${f1(30 + (m - Math.max(0, d - 10)) * 9)}">${m} m</text>`).join("")}</g>`;
      }
      if (bot && site !== "fosse" && z !== "pool") {
        let bed = `M0 ${H - 34}`; for (let x = 0; x <= W; x += 24) bed += ` L${x} ${f1(H - 30 - r() * 14)}`; bed += ` L${W} ${H}L0 ${H}Z`;
        out.mid += `<path d="${bed}" fill="${site === "lac" ? "#2B3A30" : mix(sc.bed, "#C9B48A", site === "epave" || site === "grotte" ? .08 : .22)}"/>`;
        out.mid += Array.from({ length: Math.ceil(W / 60) }, () => `<ellipse cx="${f1(r() * W)}" cy="${f1(H - 22 + r() * 10)}" rx="${f1(10 + r() * 18)}" ry="${f1(5 + r() * 6)}" fill="${mix(sc.bed, "#000000", .3)}"/>`).join("");
        if (site !== "lac") out.mid += Array.from({ length: Math.ceil(W / 40) }, () => { const x = r() * W, h = 12 + r() * 20; return `<path class="dir-weed" style="animation-delay:-${f1(r() * 4)}s" d="M${f1(x)} ${H - 22}q${f1(-4 + r() * 8)} ${f1(-h / 2)} 0 ${f1(-h)}" stroke="#2F8F6A" stroke-width="2.2" fill="none" stroke-linecap="round"/>`; }).join("");
        if (site === "lac") out.mid += `<path d="M${f1(W * .15)} ${H - 26}l18 -40l6 8l-4 -22M${f1(W * .15 + 18)} ${H - 66}l14 -6" stroke="#5A4A3A" stroke-width="3" fill="none" stroke-linecap="round"/>`;
      }
      if (sp.props.includes("jar")) out.mid += `<g transform="translate(${f1(cx + 70)} ${H - 40})"><path d="M-10 -24q-4 -6 2 -8h16q6 2 2 8q14 10 8 26q-6 12 -18 12t-18 -12q-6 -16 8 -26z" fill="#B0703C"/><ellipse cx="0" cy="-28" rx="7" ry="2.4" fill="#3A2412"/><circle cx="-2" cy="-27" r="1.4" fill="#FFD23F"/><circle cx="3" cy="-27" r="1.4" fill="#FFD23F"/></g>`;
      if (site === "lac" && sp.fx.includes("thermo")) out.front += `<g class="dir-thermo"><rect y="${f1(H * .34)}" width="${W}" height="10" fill="#C9F0FF" opacity=".12"/><path d="M0 ${f1(H * .34 + 5)}Q${f1(W / 4)} ${f1(H * .34)} ${f1(W / 2)} ${f1(H * .34 + 5)}T${W} ${f1(H * .34 + 5)}" stroke="#E8FBFF" stroke-opacity=".35" fill="none"/></g>`;
      if (site !== "fosse" && z !== "pool") out.back += fishes(60 + r() * 60, 7, "rgba(200,240,255,.28)");
      out.front += `<g class="dir-snows" fill="#fff" opacity=".55">${snow(R ? 10 : 26)}</g>`;
    }
    return out;
  }

  /* ---------- Créatures ---------- */
  function creatureSvg(c, W, i, boss) {
    const sh = c.sh;
    if (sh === "dolphin") {
      return `<g class="dir-cr dir-dolph" style="--y:${f1(c.y || 80)}px"><path transform="translate(${f1(W + 40)} ${f1(c.y || 80)}) scale(-1.3 1.3)" d="M0 0q20 -14 46 -6q8 2 12 0l-4 6q-4 4 -12 4q-22 6 -42 -4zM18 -10l4 -10l6 10zM-2 0l-8 -6v12z" fill="#7C97AE"/></g>`;
    }
    const w = (c.sc || 1) * (boss ? 120 : sh === "jelly" ? 34 : 64), h = w * 80 / 120;
    const x = c.x != null ? c.x : W - w - 14 - i * 30, y = c.y != null ? c.y : H - h - 18;
    const svg = AA.creature(sh, c.colors || null, boss ? "premium dir-crs" : "dir-crs").replace("<svg ", `<svg x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" `);
    return `<g class="dir-cr ${boss ? "boss " + (c.k || "") : ""} ${c.f === -1 ? "flip" : ""}" style="--glow:${c.glow || "#5CE1E6"};transform-origin:${f1(x + w / 2)}px ${f1(y + h / 2)}px">${svg}</g>`;
  }

  /* ---------- Placement des personnages ---------- */
  const WATER_SLOTS = { me: [-40, 132], v: [42, 116], o: [[-118, 98, .86], [116, 150, .92], [-150, 160, .8], [150, 92, .78]] };
  function layout(s, sp, W) {
    const cast = castOf(s), cx = W / 2, spread = Math.min(1.15, Math.max(.7, (W - 70) / 300)), z = sp.z, R = [];
    const add = sp.add || {};
    const ppl = sp.who.map(k => actorOf(s, k, add)).filter(Boolean);
    const victim = sp.ev && sp.ev.who && sp.ev.who !== "me" ? sp.ev.who : null;
    const st = sp.state, ok = st === "ok" && sp.ok, evk = sp.ev ? sp.ev.k : null;
    const okk = ok ? sp.ok.k : null, okWho = ok ? (sp.ok.who || victim) : null;
    if (isLand(z)) {
      /* À terre ou à bord : les plongeurs côté échelle (gauche), l'encadrement côté cabine (droite). */
      const floor = z === "deck" ? 150 : z === "quay" ? 150 : z === "beach" ? 150 : z === "shore" ? 140 : z === "poolside" ? 114 : 184;
      const left = ppl.filter(a => a.place !== "boat"), right = ppl.filter(a => a.place === "boat");
      const span = z === "deck" ? Math.min(W - 60, 400) : z === "club" ? W - 80 : Math.min(cx + 10, 260);
      const x0 = z === "deck" ? cx - span / 2 + 34 : z === "club" ? 40 : 30;
      const order = left.concat(right), stepX = Math.min(62, (span - 40) / Math.max(1, order.length));
      const inWater = z === "poolside" && (/dans l'eau|petit bain|t'attendent/.test(sp.txt || "") || st === "x");
      order.forEach((a, i) => {
        const lying = (sp.lie === a.k) || (a.k === (sp.ev || {}).who && (evk === "limp" || (evk === "unwell" && /allong|effondr/.test(sp.txt || "")))) || (okWho === a.k && (okk === "o2" || okk === "pls") && (evk === "limp" || evk === "unwell"));
        let p = "stand";
        if (a.dp && sp.props.includes("slate")) p = "clip";
        if (sp.props.includes("phone") && (a.me && (okk === "phone" || evk !== "limp"))) p = "phone";
        if (a.k === (sp.ev || {}).who && evk === "unwell") p = "sit";
        if (sp.a && sp.a[a.k] && SPOSE[sp.a[a.k]]) p = sp.a[a.k];
        const o = Object.assign({}, a, { kind: lying ? "lying" : "person", p, x: x0 + i * stepX + (a.place === "boat" && z === "deck" ? 30 : 0), y: floor, sc: z === "club" ? 1.3 : z === "deck" ? 1.3 : 1.2, dry: a.place === "boat" || z === "club" || (z === "quay" && !/combinaison/.test(sp.txt || "")), f: a.place === "boat" ? -1 : 1, tankOn: z === "deck" && sp.d === 0 });
        if (lying) { o.o2 = sp.props.includes("o2") || okk === "o2" || (sp.lie === a.k && sp.props.includes("o2")); o.pls = okk === "pls"; o.y = floor - 3; o.x = Math.max(70, o.x); }
        if (z === "poolside" && a.place === "water" && !a.me && inWater) { o.kind = "diver"; o.p = "surf"; o.x = cx + 20 + i * 40; o.y = floor + 22; o.sc = .8; o.ang = POSE.surf.a; }
        R.push(o);
      });
      /* un rescapé allongé : quelqu'un s'agenouille à côté */
      const ly = R.find(o => o.kind === "lying");
      if (ly) ly.x = Math.max(70, Math.min.apply(null, R.map(o => o.x)) + 30);
      if (ly) { const helper = R.find(o => o.me) || R.find(o => o !== ly); if (helper) { helper.p = sp.props.includes("phone") && !(okk === "o2") ? "phone" : "kneel"; helper.x = ly.x + 56; helper.f = -1; } }
      if (ly) { const hp = R.find(o => o.kind !== "lying" && Math.abs(o.x - (ly.x + 56)) < 1); let nx = (hp ? hp.x : ly.x) + 46; R.filter(o => o !== ly && o !== hp && o.kind !== "diver").sort((a, b) => a.x - b.x).forEach(o => { o.x = Math.max(o.x, nx); nx = o.x + 44; }); }
      if (sp.far) { const a = actorOf(s, sp.far.k, add); if (a) R.push(Object.assign({}, a, { kind: "diver", p: sp.far.p || "limp", x: W - 46, y: (z === "deck" ? 172 : 140) + 8, sc: .5, f: -1, farA: 1 })); }
      return R;
    }
    if (z === "surf") {
      const water = ppl.filter(a => a.place !== "boat");
      water.forEach((a, i) => {
        const slot = a.me ? -60 : [20, 80, -120, 130][R.length % 4];
        let p = "surf";
        if (a.k === (sp.ev || {}).who && (evk === "limp")) p = "limp";
        else if (a.k === (sp.ev || {}).who && (evk === "breath" || evk === "panic")) p = "panic";
        else if (a.me && (okk === "sign" || okk === "calm")) p = "surfok";
        else if (/détresse|agite le bras/.test(sp.txt || "") && a.k === (sp.ev || {}).who) p = "wave";
        R.push(Object.assign({}, a, { kind: "diver", p, x: Math.min(W - 190, cx + slot * spread), y: 132, sc: .92 }));
      });
      if (sp.site !== "lac" && sp.site !== "fosse") ppl.filter(a => a.place === "boat").forEach((a, i) => R.push(Object.assign({}, a, { kind: "person", p: a.dp && sp.props.includes("slate") ? "clip" : "stand", x: W - 150 + i * 30, y: 114, sc: .78, dry: 1, f: -1 })));
      return R;
    }
    /* Sous l'eau */
    const others = ppl.filter(a => !a.me && a.place !== "boat");
    let oi = 0;
    const base = z === "palier" ? "palier" : z === "shallow" && sp.d <= 2 ? "hover" : sp.ph === "desc" ? "down" : sp.ph === "rem" ? "up" : "swim";
    ppl.filter(a => a.place !== "boat" || a.me).forEach(a => {
      let x, y, sc = 1;
      if (a.me) { x = WATER_SLOTS.me[0]; y = WATER_SLOTS.me[1]; }
      else if (a.k === victim || (!victim && oi === 0 && others.length === 1)) { x = WATER_SLOTS.v[0]; y = WATER_SLOTS.v[1]; }
      else { const sl = WATER_SLOTS.o[oi % 4]; oi++; x = sl[0]; y = sl[1]; sc = sl[2]; }
      if (z === "palier" || z === "shallow") y = Math.max(y, 120);
      if (sp.bot && y > 150) y = 150;
      if (z === "pool" && sp.d >= 15) y = Math.min(y, 160);
      R.push(Object.assign({}, a, { kind: "diver", p: base, x: cx + x * spread, y, sc }));
    });
    /* Situation (avant la réponse) */
    const vic = R.find(o => o.k === (sp.ev || {}).who), me = R.find(o => o.me);
    if (vic && sp.ev) {
      const k = sp.ev.k, P = { air: "air", flow: "flow", panic: "panic", breath: "breath", narco: "narco", limp: "limp", cold: "cold", ear: "ear", mask: "mask", rise: "up", sink: "sink", unwell: "breath", net: "look" }[k];
      if (P) vic.p = P;
      if (k === "rise") { vic.y -= 62; vic.rise = 1; }
      if (k === "sink") vic.y = Math.min(H - 40, vic.y + 26);
      if (k === "lost" && !vic.me) { vic.lost = 1; vic.x = Math.min(W - 20, vic.x + 120); vic.sc = .55; }
      if (k === "lost" && me) me.p = "look";
      if (k === "comp" || k === "gauge" || k === "calc") { vic.p = k === "calc" ? "slate" : "sign"; }
    }
    if (sp.ev && sp.ev.k === "lost" && !vic && me) me.p = "look";
    /* Partage d'air déjà en cours (st.share = clé du receveur) : ils restent liés quoi qu'il arrive. */
    const shTg = sp.share && R.find(o => o.k === sp.share && !o.me);
    if (shTg && me) { if (!vic || vic !== me) me.p = "give"; shTg.p = "recv"; shTg.x = me.x + 64 * me.sc; shTg.y = me.y - 14; shTg.f = -1; shTg.sc = Math.max(shTg.sc, .95); me.share = shTg; }
    /* Résolution (après la bonne réponse) */
    if (ok && me) {
      const tg = R.find(o => o.k === okWho && !o.me);
      if (tg) { tg.rise = 0; tg.lost = 0; tg.sc = Math.max(tg.sc, .95); }
      if (okk === "share" && tg) { me.p = "give"; tg.p = "recv"; tg.x = me.x + 64 * me.sc; tg.y = me.y - 14; tg.f = -1; me.share = tg; }
      else if (okk === "hold" && tg) { me.p = "hold"; tg.p = evk === "panic" ? "breath" : evk === "limp" ? "limp" : "hover"; tg.x = me.x + 36; tg.y = me.y - 4; tg.f = -1; }
      else if (okk === "ascend" || okk === "palier") { R.forEach(o => { o.p = okk === "palier" ? "palier" : "up"; }); if (tg && evk === "air") { me.p = "give"; tg.p = "recv"; tg.x = me.x + 64; tg.y = me.y - 14; tg.f = -1; me.share = tg; } }
      else if (okk === "descend") R.forEach(o => { o.p = "down"; });
      else if (okk === "regroup" || okk === "shelter") R.forEach((o, i) => { o.lost = 0; o.p = "hover"; if (!o.me) { o.x = me.x + (i % 2 ? 46 : -46) * (1 + Math.floor(i / 2) * .6); o.y = me.y - 10 + (i % 2) * 12; o.sc = .95; } });
      else if (okk === "sign" && tg) { me.p = "sign"; me.f = tg.x < me.x ? -1 : 1; }
      else if (okk === "ear" || okk === "purge" || okk === "light" || okk === "calm" || okk === "watch" || okk === "done") { if (tg && /air|panic|breath|narco|cold|ear|mask|unwell/.test(evk || "")) tg.p = evk === "ear" ? "ear" : "hover"; if (okk === "ear" && me && sp.ev && sp.ev.who === "me") me.p = "ear"; }
    }
    if (shTg && me) { shTg.x = me.x + 64 * me.sc; shTg.y = me.y - 14; me.share = shTg; }
    if ((st === "bad" || st === "conseq" || st === "to") && vic && sp.ev && /panic|air|breath|rise/.test(sp.ev.k)) vic.alarm = 1;
    return R;
  }

  /* ---------- Bulles de dialogue ---------- */
  const cut = (x, n) => { x = String(x || "").replace(/^«\s*|\s*»$/g, ""); return x.length > n ? x.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : x; };
  /* Une phrase qui parle de quelqu'un à la 3e personne n'est pas une réplique. */
  const isNarr = (s, k, x) => { const a = castOf(s).by[k], g = norm(x); return !!a && (g.indexOf(norm(a.name)) >= 0 || /^(il|elle|ses|son|sa) /.test(g)) && !/^«/.test(x.trim()); };
  function lines(s, n, sp) {
    const L = [];
    if (sp.say) sp.say.forEach(x => L.push({ k: x[0], x: x[1] }));
    else if (n.talk) n.talk.forEach(x => L.push({ k: x[0], x: x[1] }));
    else if (n.who && n.text && !isNarr(s, n.who, n.text)) { const q = /«\s*([^»]+?)\s*»/.exec(n.text); L.push({ k: n.who, x: q && /»\s*\S/.test(n.text) ? q[1] : n.text.replace(/^«\s*|\s*»$/g, "") }); }
    else if (n.text) { const m = /«\s*([^»]{12,})»/.exec(n.text); if (m) { const v = n.who || (sp.ev && sp.ev.who && sp.ev.who !== "me" ? sp.ev.who : null); if (v) L.push({ k: v, x: m[1] }); } }
    if (sp.state === "ok" || sp.state === "conseq" || sp.state === "bad" || sp.state === "slip") {
      const ch = sp.pick;
      const after = [];
      if (ch && ch.t) after.push({ k: "me", x: ch.t });
      if (ch && ch.say) after.push({ k: ch.say[0], x: ch.say[1] });
      return after.length ? after : L.slice(-1);
    }
    return L;
  }

  /* ---------- Assemblage ---------- */
  const store = new Map(); let seq = 0, prevKey = "", prevDepth = null, prevZone = "";
  function draw(s, n, sp, W, opts) {
    const R = reduced(), r = rnd(hash(s.id + ":" + (opts.id || "")));
    sp.txt = norm([n.scene, n.text, n.q].join(" "));
    const dec = decor(sp, W, r, R), sc = seaColors(sp.site, isLand(sp.z) || sp.z === "surf" ? 3 : sp.d);
    const actors = layout(s, sp, W);
    actors.forEach((o, i) => { if (o.kind === "diver" && !isLand(sp.z) && sp.z !== "surf") o.sc *= 1.14; o.ph = (hash(o.k) % 100) / 60; if (o.kind === "diver") o.ang = (POSE[o.p] || POSE.swim).a; o.f = o.f || 1; o.fin = mix(o.acc, "#000000", .55); });
    /* boss qui rôde */
    let boss = "";
    const fd = /^boss-/.test(s.id) && AA.games && AA.games.final ? AA.games.final(s.world) : null;
    if (fd && sp.boss !== "hide" && !isLand(sp.z) && sp.z !== "surf") {
      const k = sp.boss || (opts.prog > .75 ? "near" : "far");
      const bw = k === "face" ? Math.min(W * .62, 300) : k === "near" ? 132 : 96;
      const bx = k === "face" ? W / 2 - bw / 2 + 40 : W - bw - 6, by = k === "face" ? 40 : k === "near" ? 10 : 30;
      boss = creatureSvg({ sh: fd.shape, colors: fd.colors, glow: fd.glow, x: bx, y: by, sc: bw / 120, k: "k-" + k }, W, 0, true);
    }
    const crs = sp.cr.map((c, i) => creatureSvg(c, W, i, false)).join("");
    /* plongeurs et personnes */
    const bubs = [], tags = [], emo = [];
    const body = actors.map(o => {
      if (o.kind === "lying") return `<g class="dir-act" transform="translate(${f1(o.x)} ${f1(o.y)}) scale(${o.f || 1} 1)">${lyingSvg(o)}</g>`;
      if (o.kind === "person") return `<g class="dir-act ${o.me ? "me" : ""}" transform="translate(${f1(o.x)} ${f1(o.y)}) scale(${f1((o.f || 1) * o.sc)} ${f1(o.sc)})">${personSvg(Object.assign({}, o, { tank: o.tankOn ? o.tank : null }), R)}</g>`;
      const P = POSE[o.p] || POSE.swim;
      const g = `<g class="dir-act dv ${o.me ? "me" : ""} ${o.lost ? "lost" : ""} ${o.alarm ? "alarm" : ""} ${P.shiver ? "shiver" : ""} ${P.sway ? "sway" : ""} ${o.rise ? "rise" : ""}" style="--ph:-${f1(o.ph)}s">
        <g class="dir-bob"><g transform="translate(${f1(o.x)} ${f1(o.y)}) scale(${f1(o.f * o.sc)} ${f1(o.sc)}) rotate(${o.ang})">${o.me ? `<circle cx="0" cy="0" r="34" fill="url(#dHalo)"/>` : ""}${diverSvg(o, R)}</g></g></g>`;
      /* bulles d'air */
      const nb = o.apn ? 0 : o.lost ? 1 : P.bub === 3 ? 9 : P.bub === 2 ? 6 : P.bub ? 3 : 0;
      if (nb && (sp.z !== "surf")) { const [hx, hy] = toWorld(o, 30, 3); for (let i = 0; i < nb; i++) bubs.push(`<circle class="dir-bb ${P.bub >= 2 ? "fast" : ""}" style="--d:-${f1(i * (P.bub >= 2 ? .25 : .9) + o.ph)}s" cx="${f1(hx + (r() - .5) * 4)}" cy="${f1(hy)}" r="${f1((P.bub === 3 ? 1.8 : 1.2) + r() * 1.4)}"/>`); }
      if (o.p === "flow") { const [vx, vy] = toWorld(o, 15, -15); for (let i = 0; i < 12; i++) bubs.push(`<circle class="dir-bb fast big" style="--d:-${f1(i * .14)}s" cx="${f1(vx + (r() - .5) * 8)}" cy="${f1(vy)}" r="${f1(1.6 + r() * 2.6)}"/>`); }
      return g;
    }).join("");
    /* octopus partagé : flexible jaune entre les deux */
    const hoses = actors.filter(o => o.share).map(o => { const [ax, ay] = toWorld(o, 6, 6), [bx, by] = toWorld(o.share, 29, 4); return `<path class="dir-hose" d="M${f1(ax)} ${f1(ay)}Q${f1((ax + bx) / 2)} ${f1(Math.max(ay, by) + 16)} ${f1(bx)} ${f1(by)}" stroke="#FFD23F" stroke-width="2" fill="none"/>`; }).join("");
    /* noms, émoticônes */
    actors.forEach(o => {
      const top = o.kind === "diver" ? toWorld(o, 22, -14)[1] - 8 * o.sc : o.kind === "lying" ? o.y - 20 : o.y - 62 * o.sc - (o.p === "sit" ? -14 : o.p === "kneel" ? -10 : 0);
      const hx = o.kind === "diver" ? toWorld(o, 14, 0)[0] : o.kind === "lying" ? o.x + (o.f || 1) * 18 : o.x;
      o.hx = hx; o.top = top;
      if (!o.lost) tags.push(`<span class="dir-tag ${o.me ? "me" : ""}" style="left:${f1(hx / W * 100)}%;top:${f1((o.kind === "diver" ? toWorld(o, 0, 12)[1] + 6 : o.y + 4) / H * 100)}%;--c:${o.acc}">${esc(o.me ? t("dir.me") : o.name)}</span>`);
    });
    const evk = sp.ev && sp.ev.k, vic = actors.find(o => sp.ev && o.k === sp.ev.who);
    /* Signes de la main : miniature du dessin libre (Pbsouthwood et Thomei08, CC BY-SA 3.0) à la place de l'icône. */
    const SGPIC = { "sg:ok": "ok", "sg:up": "monte", "sg:res": "reserve", "sg:stop": "stop", "sg:down": "descend", "sg:q": "pasok", "sg:air": "air", "sg:cold": "cold", "sg:ear": "ear" };
    const emote = (o, ic, txt, cls) => { const x = Math.max(2, Math.min(98, o.hx / W * 100)); emo.push(`<span class="dir-emo ${cls || ""}" style="left:${f1(x)}%;top:${f1(Math.max(9, o.top / H * 100))}%;--ax:-${f1(x)}%">${SGPIC[ic] ? `<img class="dir-sgimg" src="${(AA.SIGNES_IMG && AA.SIGNES_IMG[SGPIC[ic]]) || "assets/signes/" + SGPIC[ic] + ".webp"}" alt="" width="28" height="28">` : AA.icon(ic)}<b>${esc(txt)}</b></span>`); };
    const EMO = { air: ["sg:air", "air", "bad"], flow: ["tank", "flow", "bad"], panic: ["bolt", "panic", "bad"], breath: ["lungs", "breath", "warn"], narco: ["brain", "narco", "warn"], limp: ["heart", "limp", "bad"], unwell: ["heart", "unwell", "warn"],
      cold: ["sg:cold", "cold", "warn"], ear: ["sg:ear", "ear", "warn"], mask: ["eye", "mask", "warn"], rise: ["balloon", "rise", "bad"], sink: ["scale", "sink", "warn"], lost: ["doubt", "lost", "warn"], comp: ["watch", "comp", "warn"], dark: ["bulb", "dark", "warn"], calc: ["calc", "calc", "info"], net: ["shield", "mask", "warn"] };
    if (sp.state === "q" || sp.state === "bad" || sp.state === "conseq" || sp.state === "to" || sp.state === "slip") {
      if (vic && EMO[evk]) { const E = EMO[evk]; emote(vic, E[0], t("dir.e." + E[1]), E[2]); }
      else if (vic && evk === "gauge" && sp.ev.bar != null) emote(vic, "gauge", sp.ev.bar + " bar", sp.ev.bar <= 50 ? "bad" : "info");
    } else if (sp.state === "ok") {
      const me = actors.find(o => o.me);
      const sg = sp.ok && sp.ok.sign, okk = sp.ok && sp.ok.k;
      if (me) emote(me, okk === "share" ? "tank" : okk === "o2" ? "o2" : okk === "phone" ? "phone" : okk === "ascend" ? "next" : (sg ? "sg:" + sg : "check"), sg ? t("dir.e." + sg) : t("dir.ok." + (okk || "done")), "ok" + (okk === "ascend" ? " up" : ""));
    }
    /* bulles de dialogue */
    const L = lines(s, n, sp), byK = Object.fromEntries(actors.map(o => [o.k, o]));
    const per = 2.9;
    const said = L.map((l, i) => {
      const o = byK[l.k], name = l.k === "me" ? t("dir.me") : ((actorOf(s, l.k, sp.add) || {}).name || l.k);
      const off = !o, x = o ? Math.max(3, Math.min(97, o.hx / W * 100)) : 24, y = o ? Math.max(4, o.top / H * 100 - 14) : 4;
      const tail = Math.max(6, Math.min(94, x));
      const last = i === L.length - 1;
      return `<div class="dir-say ${off ? "off" : ""} ${l.k === "me" ? "me" : ""} ${last ? "last" : ""} ${y < 14 ? "low" : ""}" style="left:${f1(x)}%;top:${f1(y)}%;--ax:-${f1(x)}%;--tail:${f1(tail)}%;--in:${f1(.5 + i * per)}s;--out:${f1(.5 + (i + 1) * per)}s;--c:${(o || actorOf(s, l.k, sp.add) || { acc: "#9ED8F0" }).acc}" data-i="${i}"><b>${esc(name)}${off ? ` · <i>${t("dir.boat")}</i>` : ""}</b><span>${esc(cut(l.x, 110))}</span></div>`;
    }).join("");
    /* légende : la mise en situation */
    let cap = "";
    const stt = sp.state;
    if (stt === "ok") cap = `<span class="dir-cap ok">${AA.icon("check")} ${esc(sp.capOk || t("dir.ok." + ((sp.ok && sp.ok.k) || "done")))}</span>`;
    else if (stt === "conseq") cap = `<span class="dir-cap bad">${AA.icon("bolt")} ${t("dir.conseq")}</span>`;
    else if (stt === "bad") cap = `<span class="dir-cap bad">${AA.icon("x")} ${t("dir.bad")}</span>`;
    else if (stt === "to") cap = `<span class="dir-cap bad">${AA.icon("timer")} ${t("dir.to")}</span>`;
    else if (stt === "slip") cap = `<span class="dir-cap">${AA.icon("note")} ${t("dir.slip")}</span>`;
    else if (sp.cap || evk) { const danger = /air|flow|panic|limp|rise|lost|storm|boat/.test(evk || ""); cap = `<span class="dir-cap ${danger ? "bad" : evk === "animal" || evk === "brief" || evk === "calc" ? "info" : "warn"}">${AA.icon(danger ? "bolt" : evk === "animal" ? "fish" : evk === "calc" ? "calc" : evk === "brief" ? "plan" : "info")} ${esc(sp.cap || t("dir.ev." + evk))}${vic && !vic.me && evk !== "animal" ? ` · ${esc(vic.name)}` : ""}</span>`; }
    /* ambiance : effets */
    const F = sp.fx, darkOn = F.includes("dark") && !isLand(sp.z);
    const beams = darkOn ? actors.filter(o => o.kind === "diver" && !(F.includes("flicker") && o.k === (sp.ev || {}).who && stt !== "ok")).map(o => { const [hx, hy] = toWorld(o, 26, -2), dir = o.f || 1; return `<path d="M${f1(hx)} ${f1(hy - 3)}L${f1(hx + dir * 150)} ${f1(hy - 44)}L${f1(hx + dir * 150)} ${f1(hy + 40)}Z" fill="#000"/><circle cx="${f1(hx)}" cy="${f1(hy)}" r="22" fill="#000"/>`; }).join("") : "";
    const fxs = (F.includes("current") ? `<g class="dir-cur">${Array.from({ length: 9 }, (_, i) => `<path style="animation-delay:-${f1(r() * 2)}s" d="M0 ${f1(20 + i * 24 + r() * 10)}h${f1(30 + r() * 50)}"/>`).join("")}</g>` : "")
      + (F.includes("murk") ? `<g class="dir-murk">${Array.from({ length: 7 }, () => `<circle cx="${f1(r() * W)}" cy="${f1(80 + r() * 160)}" r="${f1(40 + r() * 50)}"/>`).join("")}</g>` : "")
      + (darkOn ? `<mask id="dMask${seq}"><rect width="${W}" height="${H}" fill="#fff"/>${beams}</mask><rect class="dir-dark" width="${W}" height="${H}" mask="url(#dMask${seq})"/>` : "")
      + (F.includes("cold") ? `<rect class="dir-cold" width="${W}" height="${H}" fill="url(#dCold)"/>` : "")
      + (F.includes("storm") && !isLand(sp.z) ? `<rect class="dir-flash" width="${W}" height="${H}" fill="#fff"/>` : "");
    const mini = opts.mini && !isLand(sp.z) ? miniMap(s, opts.c, n) : "";
    const camCls = opts.cam || "";
    const grad = `<defs>
      <linearGradient id="dSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sp.z === "pool" || sp.z === "poolside" ? "#5BD6F0" : sc.top}"/><stop offset="1" stop-color="${sp.z === "pool" || sp.z === "poolside" ? "#1E7FC0" : sc.bot}"/></linearGradient>
      <linearGradient id="dSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${(dec.skyC || sc.sky)[0]}"/><stop offset="1" stop-color="${(dec.skyC || sc.sky)[1]}"/></linearGradient>
      <linearGradient id="dSurf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8FBFF"/><stop offset="1" stop-color="${sc.top}"/></linearGradient>
      <linearGradient id="dRay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <radialGradient id="dHalo"><stop offset="0" stop-color="#3EE6F0" stop-opacity=".28"/><stop offset="1" stop-color="#3EE6F0" stop-opacity="0"/></radialGradient>
      <radialGradient id="dCold" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#CFF4FF" stop-opacity="0"/><stop offset="1" stop-color="#CFF4FF" stop-opacity=".45"/></radialGradient></defs>`;
    const front = sp.z === "surf" || sp.z === "deck" || sp.z === "quay" || sp.z === "beach" || sp.z === "shore" ? `<rect y="${dec.surfaceY + 3}" width="${W}" height="${H - dec.surfaceY}" fill="${sc.top}" opacity="${sp.z === "surf" ? .5 : .35}"/>` : "";
    seq++;
    return `<svg class="dir-svg" viewBox="0 0 ${f1(W)} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${grad}
      <g class="dir-world ${camCls}"><g class="dir-far">${dec.sky || ""}${dec.back}${boss}</g><g class="dir-midl">${dec.mid}${crs}</g>
      <g class="dir-acts">${hoses}${body}<g class="dir-bbs">${bubs.join("")}</g></g>${front}${dec.front}${fxs}</g></svg>
      <div class="dir-ov" aria-hidden="true">${tags.join("")}${emo.join("")}</div>
      <div class="dir-says" ${said ? `role="log" aria-label="${t("aw2.fTalk")}"` : ""}>${said}</div>
      ${cap ? `<div class="dir-caps">${cap}</div>` : ""}${mini}
      ${sp.state === "bad" || sp.state === "conseq" || sp.state === "to" ? `<i class="dir-hit"></i>` : ""}`;
  }

  /* Mini-carte : profil réel de la plongée. */
  function miniMap(s, c, n) {
    if (!c || !c.trail) return "";
    const ds = c.trail.map(p => p.d).concat([n.depth || 0]), mx = Math.max(10, s.lim || 0, ...Object.values(s.nodes).map(x => x.depth || 0)) * 1.1;
    const w = 84, h = 34, N = Math.max(4, ds.length), X = i => 4 + i * (w - 8) / (N - 1), Y = d => 4 + d / mx * (h - 8);
    const pts = ds.map((d, i) => `${f1(X(i))} ${f1(Y(d))}`).join(" L");
    return `<div class="dir-map" aria-hidden="true"><svg viewBox="0 0 ${w} ${h}"><path d="M2 4H${w - 2}" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/>${s.lim ? `<path class="dir-lim${(n.depth || 0) > s.lim ? " over" : ""}" d="M2 ${f1(Y(s.lim))}H${w - 2}" stroke="#FF6B6B" stroke-width=".8" stroke-dasharray="2 2"/>` : ""}<path d="M${pts}" stroke="#FFD23F" stroke-width="1.6" fill="none" stroke-linejoin="round"/><circle cx="${f1(X(ds.length - 1))}" cy="${f1(Y(ds[ds.length - 1]))}" r="2.4" fill="#3EE6F0"/></svg><b>${n.depth ? "−" + n.depth + " m" : t("story.surface")}</b></div>`;
  }

  /* ---------- API ---------- */
  D.html = (s, id, n, c, opts) => {
    opts = opts || {};
    const fb = c && c.node === id ? c.fb : null, sp = spec(s, id, n, fb);
    sp.ph = AA.story && AA.story.phaseOf ? AA.story.phaseOf(s, id) : "";
    const key = s.id + ":" + id, k = "d" + (++seq);
    let cam = "";
    if (key !== prevKey) {
      if (prevZone && isLand(prevZone) !== isLand(sp.z) || (prevZone === "surf") !== (sp.z === "surf")) cam = "cam-splash";
      else if (prevDepth != null && (n.depth || 0) > prevDepth + 1) cam = "cam-down";
      else if (prevDepth != null && (n.depth || 0) < prevDepth - 1) cam = "cam-up";
      else cam = "cam-in";
      prevKey = key; prevDepth = n.depth || 0; prevZone = sp.z;
    }
    const total = AA.story && AA.story.mainPath ? AA.story.mainPath(s).length : 6;
    const args = { s, n, sp, id, opts: Object.assign({ id, prog: c ? Math.min(1, (c.steps + 1) / Math.max(1, total)) : 1, c, mini: !!opts.mini, cam }, opts) };
    store.set(k, args);
    if (store.size > 12) store.delete(store.keys().next().value);
    const evk = sp.ev ? sp.ev.k : "";
    return `<div class="dir x3 z-${sp.z} site-${sp.site} ${evk ? "ev-" + evk : ""} st-${sp.state} ${s.lim && (n.depth || 0) > s.lim ? "lim-over" : ""} ${reduced() ? "rm" : ""} ${opts.cls || ""}" data-dk="${k}" data-z="${sp.z}" data-ev="${evk}" data-who="${esc(sp.who.join(","))}" data-lim="${s.lim || ""}" style="--W:360">${draw(s, n, sp, 360, args.opts)}</div>`;
  };
  /* Redessine à la vraie largeur du cadre (rien n'est coupé). */
  D.mount = root => {
    (root || document).querySelectorAll(".dir[data-dk]").forEach(el => {
      const a = store.get(el.dataset.dk); if (!a) return;
      const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
      const W = Math.round(H * w / h);
      if (Math.abs(W - (+el.dataset.w || 360)) >= 3) { const tags = [...el.querySelectorAll(":scope > .aw-inc, :scope > .aw-rec")]; el.dataset.w = W; el.innerHTML = draw(a.s, a.n, a.sp, W, a.opts); tags.forEach(x => el.appendChild(x)); bindSay(el); }
      fitSay(el, h);
    });
  };
  /* Une bulle trop haute descend juste assez pour rester entière dans le cadre. */
  function fitSay(el, h) {
    el.querySelectorAll(".dir-say:not(.low):not(.off)").forEach(b => {
      if (!b.dataset.top) b.dataset.top = parseFloat(b.style.top) || 0;
      const need = (b.offsetHeight + 6) / h * 100, top = +b.dataset.top;
      b.style.top = f1(Math.max(top, need)) + "%";
    });
  }
  /* Les répliques s'enchaînent ; un toucher passe à la suivante. */
  function bindSay(el) {
    const L = el.querySelectorAll(".dir-say"); if (L.length < 2) return;
    el.onclick = e => {
      if (e.target.closest("a,button")) return;
      const cur = [...L].findIndex(x => { const r = getComputedStyle(x); return +r.opacity > .5; });
      const nx = cur < 0 ? 0 : cur + 1; if (nx >= L.length) return;
      L.forEach((x, i) => { x.style.animation = "none"; x.style.opacity = i === nx ? "1" : "0"; });
      if (fx.sfx && fx.sfx.tap) fx.sfx.tap();
    };
  }
  let rz = 0;
  addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => D.mount(document.getElementById("view")), 120); });

  /* Remontée en direct : les plongeurs suivent la profondeur affichée. */
  let live = 0;
  function follow(el) {
    cancelAnimationFrame(live);
    const L = el.querySelector("#awLive"); if (!L) return;
    const dir = el.querySelector(".dir"); if (!dir) return;
    let d0 = null;
    const loop = () => {
      if (!document.body.contains(L) || !document.body.contains(dir)) return;
      const asc = el.querySelector("#awAsc"), ad = el.querySelector("#awAD");
      const acts = dir.querySelector(".dir-acts");
      if (asc && !asc.hidden && ad && acts) {
        const d = parseFloat(String(ad.textContent).replace(",", "."));
        if (isFinite(d)) { if (d0 == null) d0 = Math.max(1, d); acts.setAttribute("transform", `translate(0 ${f1(-(1 - d / d0) * 96)})`); dir.classList.add("ascent"); }
      }
      dir.classList.toggle("live-run", L.classList.contains("run"));
      const done = el.querySelectorAll("#awLS li.done").length; dir.style.setProperty("--stp", done);
      live = requestAnimationFrame(loop);
    };
    live = requestAnimationFrame(loop);
  }

  /* ---------- Branchement sur le moteur d'aventures ---------- */
  if (V.story) {
    const r0 = V.story.render;
    V.story.render = function (el, args) {
      const out = r0.call(this, el, args);
      try {
        const sid = args && args[0], s = sid && C.storyById[sid], c = AA.ctx && AA.ctx.story;
        if (s && c && c.id === s.id) {
          const n = s.nodes[c.node];
          const old = el.querySelector(".story-scene .aw-stage.m-play");
          if (old && n && !n.end) {
            const keep = ["rare", "live", "alt"].filter(k => old.classList.contains(k)).join(" ");
            old.insertAdjacentHTML("beforebegin", D.html(s, c.node, n, c, { mini: true, cls: keep }));
            const nd = old.previousElementSibling;
            if (nd && nd.classList.contains("dir")) old.querySelectorAll(":scope > .aw-inc, :scope > .aw-rec").forEach(x => nd.appendChild(x));
            old.remove();
            const sc = el.querySelector(".story-scene"); if (sc) sc.classList.add("has-dir");
            D.mount(el); el.querySelectorAll(".dir").forEach(bindSay);
            if (n.rescue) follow(el);
            hype(s, n, c);
          }
          /* Fin d'une quête de boss : le face-à-face. */
          const end = el.querySelector(".story-end:not(.bad)");
          if (end && n && n.end && /^boss-/.test(s.id) && !end.querySelector(".dir")) {
            const fake = Object.assign({}, n, { depth: n.depth || 20, st: Object.assign({ z: (n.depth || 20) > 0 ? "deep" : "deck", boss: "face", ev: 0, ok: 0, bot: 1 }, n.st || {}) });
            end.insertAdjacentHTML("afterbegin", D.html(s, c.node, fake, null, { cls: "end" }));
            D.mount(end);
          }
        }
      } catch (e) { console.error(e); }
      return out;
    };
  }
  /* Sons de mise en scène (seulement à l'arrivée dans une scène). */
  let hyped = "";
  function hype(s, n, c) {
    const key = s.id + ":" + c.node; if (key === hyped || c.fb) return; hyped = key;
    const sp = spec(s, c.node, n, null), k = sp.ev && sp.ev.k;
    if (/^boss-/.test(s.id) && (sp.boss === "near" || sp.boss === "face") && AA.epicSnd) AA.epicSnd.roar();
    else if (/air|flow|panic|limp/.test(k || "") && AA.x3 && AA.x3.heart) { AA.x3.heart(); setTimeout(() => AA.x3.heart(), 700); }
  }
})();
