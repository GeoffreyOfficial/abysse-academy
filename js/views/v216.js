/* =====================================================================
   Abysse Academy 2.16
   - Formules lisibles : blocs .formula (ligne par ligne, membre de gauche
     en couleur, opérateurs espacés, vraies fractions, unités en pastille,
     conditions en petit), calculs des exemples chiffrés (étapes, résultat
     mis en avant), formules dans le texte (pastille). AA.fmx.run(root).
   - Sigles cliquables : chaque sigle de content/fr/sigles.js devient un
     bouton discret dans les textes (cours, questions, corrections,
     aventures, fiches) ; une bulle donne sa signification, au doigt, à
     la souris et au clavier (Entrée, Échap). AA.sigle.link(root).
   - Notes : carnet complet (S.nb). Note du cours, notes sur un passage
     (sélection de texte ou intertitre), sur une question, sur un terme du
     glossaire, notes libres. Recherche, filtres, tri, épingles, export
     Markdown, retrouvées dans la recherche générale. Enregistrées tout de
     suite sur l'appareil, fusionnées note par note entre appareils (Drive,
     code de transfert, fichier) : la plus récente gagne, les suppressions
     suivent. Raccourci N.
   - « À retenir » : marges intérieures sur ordinateur, encadré latéral
     placé en haut de la colonne (il était caché tout en bas).
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, C = AA.content, fx = AA.fx, ui = AA.ui, esc = s => u.esc(String(s == null ? "" : s)), V = AA.views || {};
  const S = () => AA.S;
  const wrap = (name, fn) => { const v = V[name]; if (!v) return; const r = v.render; v.render = function (el, args) { const out = r.call(this, el, args); try { fn(el, args || []); } catch (e) { console.error(e); } return out; }; };
  const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’']/g, "'").replace(/\s+/g, " ").trim();

  /* =================================================================
     1. Formules
     ================================================================= */
  const F = (AA.fmx = {});
  const UNIT = /^(?:L|bar|min|kg|m|s|h|K|°C|%|m\/min|L\/min|kg\/L|bar\/min|g\/L|L\/bar|bar\s?abs|bars?)$/;
  const UNITW = /^(?:L|bar|bars|min|kg|m|s|h|K|km)$/;
  const OPS = { "=": "eq", "≈": "eq", "×": "mul", "÷": "div", "+": "add", "−": "sub", "→": "arw", "⇒": "arw", "≤": "cmp", "≥": "cmp", "<": "cmp", ">": "cmp", "/": "div" };
  const NUM = /\d{1,3}(?:[   ]\d{3})+(?:,\d+)?|\d+(?:[,.]\d+)?/g;
  const nums = s => esc(s).replace(/\d{1,3}(?:(?: | | )\d{3})+(?:,\d+)?|\d+(?:[,.]\d+)?/g, m => `<span class="fx-n">${m}</span>`).replace(/\bP ?(abs|atm|hydro|amb|rel)\b/g, "P<sub>$1</sub>");
  /* Opérateurs (espacés et colorés) puis nombres. inline : la barre « / » reste un opérateur. */
  const ops = (s, inline, mid) => {
    let out = "", last = 0;
    s = s.replace(/(\d)\s?x\s?(\d)/g, "$1 × $2");
    s.replace(/\s*(=|≈|×|÷|\+|−|→|⇒|≤|≥|\s-\s|\s\/\s)\s*/g, (m, op, i) => {
      let o = op.trim(); if (o === "-") o = "−";
      /* « +1 bar », « −3 m » en début d'expression : un signe, pas une opération. */
      if ((o === "+" || o === "−") && !mid && !s.slice(0, i).trim()) { out += nums(s.slice(last, i)) + `<span class="fx-sign">${o}</span>`; last = i + m.length; return m; }
      out += nums(s.slice(last, i)) + ` <span class="fx-op fx-${OPS[o] || "op"}" data-op="${OPS[o] || "op"}">${esc(o)}</span> `; last = i + m.length; return m;
    });
    return out + nums(s.slice(last));
  };
  /* Fractions « a/b » ou « a / b » : nombres, lettres, indices (pas les unités m/min, bar/10…). */
  const FRAC = /([0-9A-Za-zÀ-ÿ₀-₉%]+(?:,\d+)?)\s?\/\s?([0-9A-Za-zÀ-ÿ₀-₉%]+(?:,\d+)?)/g;
  const fracs = (s, inline, mid) => {
    if (inline) return ops(s, true, mid);
    let out = "", last = 0;
    s.replace(FRAC, (m, a, b, i) => {
      if (UNITW.test(a) || UNITW.test(b) || UNIT.test(a + "/" + b)) return m;
      /* « Air disponible / Conso au fond » : un mot pris au milieu d'une expression en mots ne fait pas une fraction. */
      if (/[A-Za-zÀ-ÿ]{3,}/.test(a) && /[A-Za-zÀ-ÿ’]\s+$/.test(s.slice(0, i)) || /[A-Za-zÀ-ÿ]{3,}/.test(b) && /^\s+[a-zà-ÿ]/.test(s.slice(i + m.length))) return m;
      out += ops(s.slice(last, i), false, mid || last > 0) + `<span class="fx-frac"><span class="fx-num">${nums(a)}</span><span class="fx-sr"> / </span><span class="fx-den">${nums(b)}</span></span>`; last = i + m.length; return m;
    });
    return out + ops(s.slice(last), false, mid || last > 0);
  };
  /* Parenthèses : unité → pastille ; condition en mots → note discrète ; sinon calcul entre parenthèses. */
  F.math = (s, inline, mid) => {
    let out = "", last = 0;
    s.replace(/\(([^()]*)\)/g, (m, inner, i) => {
      const k = inner.trim();
      let h;
      if (UNIT.test(k)) h = `<span class="fx-u">${esc(k)}</span>`;
      else if (/[a-zà-ÿ]{3,}/i.test(k) && !/=/.test(k) && k.replace(/[^a-zà-ÿ]/gi, "").length > 6 && !/^[A-Za-z₀-₉ ]+[×÷+−/]/.test(k) && !/\s[×÷+−]\s/.test(k)) h = `<span class="fx-note">(${esc(k)})</span>`;
      else h = `<span class="fx-par">(</span>${fracs(inner, inline)}<span class="fx-par">)</span>`;
      out += fracs(s.slice(last, i), inline, mid || last > 0) + h; last = i + m.length; return m;
    });
    return out + fracs(s.slice(last), inline, mid || last > 0);
  };
  const frag = html => { const tp = document.createElement("template"); tp.innerHTML = html; return tp.content; };
  /* Remplace les nœuds texte d'un élément (sauf indices/exposants) par leur version mise en forme. */
  const textNodes = (el, skip) => { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), a = []; while (w.nextNode()) if (!skip || !w.currentNode.parentNode.closest(skip)) a.push(w.currentNode); return a; };
  const mathify = (el, inline) => textNodes(el, "sub,sup,.fx-n,.fx-op,.fx-u,.fx-note,.fx-tag,.sgl,.gl").forEach(nd => { if (!nd.data.trim()) return; const pv = nd.previousSibling, mid = !!(pv && (pv.textContent || "").trim()) || (nd.parentNode !== el && !!nd.parentNode.previousSibling); nd.replaceWith(frag(F.math(nd.data.replace(/ {2,}/g, " "), inline, mid))); });
  /* Membre de gauche (avant le premier « = ») mis en couleur ; résultat (après le dernier « = ») en gras. */
  const wrapRange = (row, from, to, cls) => { const sp = document.createElement("span"); sp.className = cls; let n = from; const stop = to; while (n && n !== stop) { const nx = n.nextSibling; sp.appendChild(n); n = nx; } row.insertBefore(sp, stop || null); return sp; };
  const firstEq = row => Array.from(row.children).find(c => c.dataset && c.dataset.op === "eq");
  const lastEq = row => Array.from(row.children).filter(c => c.dataset && c.dataset.op === "eq").pop();
  const lhs = row => { const eq = firstEq(row); if (!eq || !row.firstChild || row.firstChild === eq) return; let len = 0; for (let n = row.firstChild; n && n !== eq; n = n.nextSibling) len += (n.textContent || "").length; if (len > 48) return; wrapRange(row, row.firstChild, eq, "fx-lhs"); };
  const result = row => { const eq = lastEq(row); if (!eq || !eq.nextSibling) return; let end = eq.nextSibling; while (end && !(end.dataset && end.dataset.op === "arw") && !(end.nodeType === 3 && /[;:]/.test(end.data))) end = end.nextSibling; const sp = wrapRange(row, eq.nextSibling, end, "fx-res"); if (!sp.textContent.trim()) sp.replaceWith(...sp.childNodes); };
  /* Lignes d'un bloc (séparées par <br> ou des retours à la ligne). */
  const lines = el => {
    const out = [[]]; Array.from(el.childNodes).forEach(n => {
      if (n.nodeName === "BR") { out.push([]); return; }
      if (n.nodeType === 3 && n.data.includes("\n")) { n.data.split("\n").forEach((p, i) => { if (i) out.push([]); if (p) out[out.length - 1].push(document.createTextNode(p)); }); return; }
      out[out.length - 1].push(n);
    });
    return out.filter(l => l.some(n => (n.textContent || "").trim()));
  };
  /* 2.22 : « … → en mer : formule » et « A = B → C = D » : chaque variante sur sa propre ligne, son étiquette au-dessus. */
  F.variants = el => {
    const h0 = el.innerHTML;
    let h = h0.replace(/(?:\s|&nbsp;)*→(?:\s|&nbsp;)*([A-Za-zÀ-ÿ’' ]{2,28}?)\s*:(?:\s|&nbsp;)*/g, (m, lab) => `<br><span class="fx-tag">${esc(lab.trim())}</span>`);
    h = h.split(/<br\s*\/?>/).map(seg => { const pr = seg.split(/(?:\s|&nbsp;)+→(?:\s|&nbsp;)+/); return pr.length === 2 && /=/.test(pr[0]) && /=/.test(pr[1]) ? pr[0] + `<br><span class="fx-tag">${esc(t("fx.so"))}</span>` + pr[1] : seg; }).join("<br>");
    if (h !== h0) el.innerHTML = h;
  };
  /* Cas en mots entre parenthèses « (1 en eau douce, ≈ 1,03 en mer) » : une ligne par cas sous la formule, avec la grandeur qui précède. */
  const CASE = /^(.*\d.*?)\s((?:en|à|au|dans|sous)\s[^\d]+)$/;
  const cases = row => {
    u.$$(".fx-note", row).forEach(nt => {
      const parts = nt.textContent.trim().replace(/^\(|\)$/g, "").split(/\s*[,;]\s+/);
      if (parts.length < 2 || !parts.every(x => CASE.test(x.trim()))) return;
      const pv = nt.previousSibling, name = pv && pv.nodeType === 3 && pv.data.trim().length < 30 ? pv.data.trim() : "";
      const box = document.createElement("span"); box.className = "fx-cases";
      box.innerHTML = parts.map(x => { const m = CASE.exec(x.trim()), v = m[1].trim(), approx = /^[≈~]/.test(v);
        return `<span class="fx-case"><span class="fx-tag">${esc(m[2])}</span><span class="fx-in">${name ? esc(name) + ` <span class="fx-op fx-eq" data-op="eq">${approx ? "≈" : "="}</span> ` : ""}${F.math(v.replace(/^[≈~]\s*/, ""), true, true)}</span></span>`; }).join("");
      nt.replaceWith(box);
    });
  };
  /* Les termes restent d'un seul tenant : une formule ne se coupe qu'avant un opérateur, jamais au milieu de « P abs » ou d'une fraction. */
  const glue = row => {
    const groups = [[]];
    Array.from(row.childNodes).forEach(n => { if (n.nodeType === 1 && n.classList.contains("fx-op") && groups[groups.length - 1].some(x => (x.textContent || "").trim())) groups.push([]); groups[groups.length - 1].push(n); });
    if (groups.length < 2) return;
    groups.forEach(g => {
      const len = g.reduce((a, n) => a + (n.textContent || "").length, 0);
      if (len > 24 || g.some(n => n.nodeType === 1 && /fx-cases|fx-tag/.test(n.className))) return;
      /* Les espaces des bords restent hors du bloc insécable : c'est là que la ligne peut se couper. */
      const a = g[0], z = g[g.length - 1];
      if (a.nodeType === 3 && /^\s/.test(a.data)) { row.insertBefore(document.createTextNode(" "), a); a.data = a.data.replace(/^\s+/, ""); }
      const sp = document.createElement("span"); sp.className = "fx-t"; row.insertBefore(sp, a); g.forEach(n => sp.appendChild(n));
      /* Dernier texte du groupe, même au fond d'un élément (membre de gauche) : son espace final sort du bloc. */
      let lt = z; while (lt && lt.nodeType === 1) lt = lt.lastChild;
      if (lt && lt.nodeType === 3 && /\s$/.test(lt.data)) { lt.data = lt.data.replace(/\s+$/, ""); row.insertBefore(document.createTextNode(" "), sp.nextSibling); }
    });
  };
  /* =================================================================
     2.27 : une formule tient sur UNE ligne.
     Sur grand écran rien ne change. Quand la ligne déborde : 1) la police
     rétrécit en douceur (jusqu’à 75 %), 2) si ça ne suffit pas, les noms
     longs deviennent des symboles (P app = P réel − P arch) avec la légende
     dessous, 3) en dernier recours la ligne se coupe, avant un opérateur.
     ================================================================= */
  const SYM = [
    [/Poids apparent/i, "P|app", "poids apparent"],
    [/Poids réel/i, "P|réel", "poids réel"],
    [/Poussée d’Archimède/, "P|arch", "poussée d’Archimède"],
    [/\b[Pp]oussée\b/, "P|arch", "poussée d’Archimède"],
    [/volume immergé/i, "V|imm", "volume immergé"],
    [/masse volumique du liquide/i, "ρ", "masse volumique du liquide"],
    [/densité de l’eau/i, "d", "densité de l’eau"],
    [/volume du bloc/i, "V|bloc", "volume du bloc"],
    [/Air disponible/, "V|air", "air disponible"],
    [/Pression utilisable/, "P|util", "pression utilisable"],
    [/[Cc]onso au fond/, "C|fond", "consommation au fond"],
    [/[Cc]onso en surface/, "C|surf", "consommation en surface"],
    [/Autonomie/, "T", "autonomie"],
    [/\b[Vv]olume\b/, "V", "volume"],
    [/\b[Pp]ression\b(?!s)/, "P", "pression"],
    [/\b[Dd]ébit\b/, "Q", "débit"]
  ];
  const symHtml = s => esc(s).replace(/^(.+?)\|(.+)$/, "$1<sub>$2</sub>");
  const symbolize = (root, used) => {
    textNodes(root, "sub,sup,.fx-tag,.fx-op,.fx-u").forEach(nd => {
      let s = nd.data, hit = false;
      SYM.forEach((r, i) => { s = s.replace(r[0], () => { hit = true; used.add(i); return "\u0001" + i + "\u0002"; }); });
      if (hit) nd.replaceWith(frag(esc(s).replace(/\u0001(\d+)\u0002/g, (m, i) => symHtml(SYM[i][1]))));
    });
  };
  const mkItem = el => {
    const it = { el, words: Array.from(el.childNodes), alt: null, used: null }, used = new Set(), c = el.cloneNode(true);
    symbolize(c, used); if (used.size) { it.alt = Array.from(c.childNodes); it.used = used; } return it;
  };
  const mkLegend = items => {
    const seen = {}, used = new Set(); items.forEach(it => it.used && it.used.forEach(i => used.add(i)));
    const li = Array.from(used).sort((a, b) => a - b).filter(i => !seen[SYM[i][1]] && (seen[SYM[i][1]] = 1)).map(i => `<small class="fx-li"><em>${symHtml(SYM[i][1])}</em> ${esc(SYM[i][2])}</small>`);
    if (!li.length) return null; const d = document.createElement("div"); d.className = "fx-leg"; d.hidden = true; d.innerHTML = li.join(""); return d;
  };
  const FIT = new Set(), fitQ = new Set(); let fitRaf = 0;
  const px = (cs, ks) => ks.reduce((a, k) => a + (parseFloat(cs[k]) || 0), 0);
  /* Rapport largeur disponible / largeur naturelle d'une ligne (1 = elle tient). */
  const ratio = (el, A) => {
    el.classList.add("fx-meas"); const nat = el.getBoundingClientRect().width; el.classList.remove("fx-meas");
    const pad = px(getComputedStyle(el), ["paddingLeft", "paddingRight", "borderLeftWidth", "borderRightWidth"]);
    return nat <= A + .5 ? 1 : Math.max(.2, (A - pad) / Math.max(1, nat - pad));
  };
  const setMode = (g, sym) => {
    if (g.sym === sym) return; g.sym = sym;
    g.items.forEach(it => { if (it.alt) it.el.replaceChildren(...(sym ? it.alt : it.words)); });
    if (g.leg) g.leg.hidden = !sym;
  };
  const fitGroup = g => {
    const h = g.host;
    if (!h.isConnected) { FIT.delete(g); if (g.ro) g.ro.unobserve(h); return; }
    const A = h.clientWidth - px(getComputedStyle(h), ["paddingLeft", "paddingRight"]);
    g.w = A; if (A < 24) return;
    g.items.forEach(it => { it.el.style.fontSize = ""; });
    const bases = () => g.items.map(it => parseFloat(getComputedStyle(it.el).fontSize) || 16);
    const minR = Math.max(.74, 12.5 / Math.max(...bases()));
    const measure = () => Math.min(1, ...g.items.map(it => ratio(it.el, A)));
    setMode(g, false); let r = measure();
    if (r < minR && g.items.some(it => it.alt)) { setMode(g, true); r = measure(); }
    h.classList.toggle("fx-sym", !!g.sym);
    if (r >= 1) return;
    r = Math.max(r * .985, minR); const b = bases(); g.items.forEach((it, i) => { it.el.style.fontSize = (b[i] * r).toFixed(2) + "px"; });
  };
  const RO = typeof ResizeObserver === "function" ? new ResizeObserver(es => es.forEach(e => { const g = e.target._fxg; if (g && Math.abs(e.contentRect.width - g.w) > 1) queueFit(g); })) : null;
  const queueFit = g => { fitQ.add(g); if (!fitRaf) fitRaf = requestAnimationFrame(() => { fitRaf = 0; const a = Array.from(fitQ); fitQ.clear(); a.forEach(x => { try { fitGroup(x); } catch (er) { console.error(er); } }); }); };
  const track = (host, els, legAfter, noAlt) => {
    if (!els.length) return;
    const items = els.map(e => noAlt ? { el: e, words: [], alt: null, used: null } : mkItem(e)), leg = mkLegend(items);
    if (leg) { if (legAfter) legAfter.after(leg); else host.appendChild(leg); }
    const g = { host, items, leg, sym: false, w: -1, ro: RO }; host._fxg = g; FIT.add(g); if (RO) RO.observe(host); queueFit(g); setTimeout(() => queueFit(g), 500);
  };
  F.refit = () => FIT.forEach(queueFit);
  if (document.fonts) { if (document.fonts.ready) document.fonts.ready.then(F.refit); if (document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", F.refit); }
  new MutationObserver(F.refit).observe(document.documentElement, { attributes: true, attributeFilter: ["style", "class"] });
  F.block = el => {
    if (el.classList.contains("fx")) return; el.classList.add("fx");
    F.variants(el);
    const rows = lines(el); el.textContent = "";
    let kind = "rule";
    const body = document.createElement("div"); body.className = "fx-rows";
    rows.forEach(ns => {
      const row = document.createElement("div"); row.className = "fx-row"; ns.forEach(n => row.appendChild(n));
      const txt = row.textContent;
      if (!/=|≈/.test(txt) && (txt.match(/→/g) || []).length >= 2 && !/\d/.test(txt)) {
        /* Enchaînement d'étapes : pastilles reliées par des flèches. */
        row.className = "fx-row fx-chain"; row.innerHTML = txt.split("→").map(x => `<span class="fx-chip">${esc(x.trim())}</span>`).join(`<span class="fx-op fx-arw" aria-hidden="true">→</span>`);
        if (kind === "rule") kind = "chain";
      } else {
        /* Variante (« en mer », « soit ») : l'étiquette passe au-dessus, la formule dessous. */
        const tag = row.firstElementChild && row.firstElementChild.classList.contains("fx-tag") && !(row.firstChild.nodeType === 3 && row.firstChild.data.trim()) ? row.firstElementChild : null;
        if (tag) tag.remove();
        mathify(row); cases(row); lhs(row); glue(row); if (/=|≈/.test(txt)) kind = "formula";
        if (tag) { row.classList.add("fx-var"); row.insertBefore(tag, row.firstChild); }
      }
      body.appendChild(row);
    });
    el.insertAdjacentHTML("afterbegin", `<span class="fx-lab">${AA.icon(kind === "formula" ? "calc" : kind === "chain" ? "next" : "bulb")}${t("fx." + kind)}</span>`);
    el.appendChild(body);
    el.setAttribute("role", "group"); el.setAttribute("aria-label", t("fx." + kind));
    if (kind === "formula") track(el, Array.from(body.children).filter(r => !r.classList.contains("fx-chain")), body);
  };
  F.calc = pre => {
    if (pre.classList.contains("fx-done")) return; pre.classList.add("fx-done");
    const box = document.createElement("div"); box.className = "fx-calc"; box.setAttribute("role", "group"); box.setAttribute("aria-label", t("fx.calc"));
    const rows = lines(pre);
    rows.forEach((ns, i) => {
      const row = document.createElement("div"); row.className = "fx-line"; ns.forEach(n => row.appendChild(n.cloneNode(true)));
      const txt = row.textContent.trim();
      if (/^→/.test(txt)) row.classList.add("fx-then");
      else if (/^\d+[.)]\s/.test(txt)) row.classList.add("fx-stepl");
      mathify(row); if (!row.classList.contains("fx-then")) { result(row); glue(row); }
      if (i === rows.length - 1 && rows.length > 1 && /=|≈/.test(txt)) row.classList.add("fx-last");
      box.appendChild(row);
    });
    if (rows.length === 1 && /=|≈/.test(rows[0].map(n => n.textContent).join(""))) box.firstChild.classList.add("fx-last");
    pre.replaceWith(box);
    /* 2.27 : les lignes de calcul courtes rétrécissent plutôt que de se couper (pas les phrases). */
    track(box, Array.from(box.children).filter(l => !/fx-then|fx-stepl/.test(l.className) && /[=≈]/.test(l.textContent) && l.textContent.length <= 60), null, true);
  };
  const MATHY = /[=×÷≈]|\d\s?[+−]\s?\d|\d\s?\/\s?\d/;
  F.inline = el => { if (el.classList.contains("fx-in") || !MATHY.test(el.textContent) || el.textContent.length > 90 || el.closest(".fx,.fx-calc,.fx-in,pre,svg,button,h1,h2,h3")) return; el.classList.add("fx-in"); mathify(el, true); };
  /* Texte d'un « À retenir » qui commence par une formule : « P abs = … (en mer) ». */
  F.memo = sp => {
    if (sp.dataset.fx || sp.children.length) return; sp.dataset.fx = 1;
    const s = sp.textContent; let m = /^([^=.;:]{1,40}=[^.;:(]*?)(\s*\(|\.\s|\s?:\s|;|\.$|$)/.exec(s);
    /* Sans « = » : une ligne courte faite d'opérations (« Conso surface × P abs. »). */
    if (!m) { const k = /^((?:[^,;:]|,(?=\d)){3,70}?)(,\s|;|\s?:\s|\.\s|\.$|$)/.exec(s); if (k && /[×÷]|\s[+−]\s/.test(k[1])) m = k; }
    /* 2.22 : une équivalence en mots (« Frissons = on écourte ») reste du texte ; seule une vraie formule passe en affichage. */
    if (!m || !/[=×÷≈]|\s[+−]\s|\d\s?\/\s?\d/.test(m[1]) || m[1].length > 90 || !/\d|[×÷/]|\bP ?abs|\bPp\b|F[ON]₂|%/.test(m[1])) { F.prose(sp); return; }
    /* Formule sur sa propre ligne (vraies fractions, indices), précision et suite du texte dessous. */
    let rest = s.slice(m[1].length).trim().replace(/^[.,:;]\s*/, ""), note = "";
    const pm = /^\(([^()]*)\)\.?\s*([\s\S]*)$/.exec(rest); if (pm) { note = pm[1]; rest = pm[2]; }
    sp.classList.add("fx-memo");
    sp.innerHTML = `<span class="fx-disp">${F.math(m[1].trim(), false)}</span>${note ? `<span class="fx-note">${esc(note)}</span>` : ""}${rest ? `<span class="fx-rest">${esc(rest)}</span>` : ""}`;
    const d = sp.firstChild; lhs(d); glue(d); track(sp, [d], d);
    const r = sp.querySelector(".fx-rest"); if (r) F.prose(r);
  };
  /* 2.22 : calculs glissés dans une phrase (corrections, débriefs, exemples) : « (200 − 50) × 15 = 2 250 L » devient une formule en ligne. */
  const TERM = String.raw`\(?\s?(?:\d{1,3}(?:[   ]\d{3})+(?:,\d+)?|\d+(?:,\d+)?|P\s?(?:abs|atm|hydro)\b|Pp\s?[ON]₂|[PVT][₀-₉]?(?![A-Za-zÀ-ÿ’']))(?:\s?(?:L\/min|bar|hPa|kg|min|L|m|%)(?![A-Za-zÀ-ÿ]))?\s?\)?`;
  const RUN = new RegExp(`${TERM}(?:\\s?[=≈×÷+−→/]\\s?${TERM})+`, "g");
  F.prose = el => {
    if (!el || el.dataset.fxp) return; el.dataset.fxp = 1;
    textNodes(el, "b,strong,a,button,code,pre,svg,sub,sup,.fx-in,.fx-n,.fx-op,.fx-calc,.fx,.fx-note,.fx-tag,.sgl,.gl,.chip").forEach(nd => {
      const s = nd.data; if (!/\d/.test(s) || !/[=≈×÷+−→/]/.test(s)) return;
      let out = "", last = 0, hit = false;
      s.replace(RUN, (m, i) => {
        /* « à 20 m = 20 × 3 » : la profondeur appartient à la phrase, pas au calcul. */
        const dm = /^\s*\d+(?:,\d+)?\s?m\s?=\s?/.exec(m); if (dm && i > 0 && /[A-Za-zÀ-ÿ]\s*$/.test(s.slice(0, i))) { i += dm[0].length; m = m.slice(dm[0].length); }
        const core = m.trim(); if (!/[=×÷+−]/.test(core) && !/\d\s?\/\s?\d.*[=≈]|[=≈].*\d\s?\/\s?\d/.test(core)) return m;
        if (!/\d/.test(core) || (core.match(/\(/g) || []).length !== (core.match(/\)/g) || []).length) return m;
        const lead = m.length - m.trimStart().length, tail = m.length - m.trimEnd().length;
        out += esc(s.slice(last, i + lead)) + `<span class="fx-in fx-xp">${F.math(core, true)}</span>`; last = i + m.length - tail; hit = true; return m;
      });
      if (!hit) return; out += esc(s.slice(last)); nd.replaceWith(frag(out));
    });
  };
  F.SEL = ".formula:not(.fx), .callout pre:not(.fx-done), .prose pre:not(.fx-done), .ex-sol pre:not(.fx-done)";
  F.run = root => {
    if (!root || !root.querySelectorAll) return;
    const all = sel => (root.matches && root.matches(sel) ? [root] : []).concat(Array.from(root.querySelectorAll(sel)));
    all(".formula:not(.fx)").forEach(e => { try { F.block(e); } catch (er) { console.error(er); } });
    all(".callout pre:not(.fx-done), .prose pre:not(.fx-done), .ex-sol pre:not(.fx-done), .feedback pre:not(.fx-done)").forEach(e => { try { F.calc(e); } catch (er) { console.error(er); } });
    all(".prose b, .prose strong, .ex-steps b, .method b, .feedback b, .callout b, .exp-step b, .memo b").forEach(e => { try { F.inline(e); } catch (er) {} });
    all(".memo > div > span").forEach(e => { try { F.memo(e); } catch (er) {} });
    all(".prose p, .prose li, .callout, .feedback p, .feedback li, .rv .small, .rv .xs, .bt-fb span, .ex-sol p, .ex-steps li, .exp-step, .aw-deb p, .aw-deb li, .aw-fact, .aw-text, .situ-why, .pit-why, .st-text").forEach(e => { try { F.prose(e); } catch (er) { console.error(er); } });
  };

  /* =================================================================
     2. Sigles cliquables
     ================================================================= */
  const G = (AA.sigle = {});
  let SG = null;
  const sigles = () => SG || (SG = (C.sigles || []).map(s => { let re; try { re = new RegExp(s[1], "g"); } catch (e) { re = null; } return re && { s: s[0], re, x: s[2], d: s[3] }; }).filter(Boolean));
  const glossOf = sg => { const k = norm(sg.s); return (C.glossary || []).find(g => [g.t].concat(g.alt || []).some(w => norm(w) === k)) || (C.glossary || []).find(g => norm(g.t) === norm(sg.x.split("(")[0])); };
  const SKIP = "button,a,input,textarea,select,label,svg,h1,code,kbd,.sgl,.gl,.chip,.eyebrow,.no-sg,nav,.topbar,.tabbar,.qmeta,.choice,.tile,[contenteditable],summary,.fx-op,.sgl-pop,[role=button],.sr-eb,title,.qread,.fx-lab,option";
  const BLOCK = "p,li,td,dd,blockquote,figcaption,.qtext,.memo > div,.callout,.feedback,.ex-q,.fx-note,.nb-txt,.aw-text,.st-text,.sr-row,.fx-row,.fx-line";
  G.link = root => {
    if (!root || !root.ownerDocument) return; const L = sigles(); if (!L.length) return;
    const nodes = root.nodeType === 3 ? [root] : textNodes(root);
    const done = new WeakMap();
    nodes.forEach(nd => {
      const p = nd.parentElement; if (!p || !nd.data || nd.data.length < 2 || p.closest(SKIP)) return;
      const blk = p.closest(BLOCK); if (!blk) return;
      if (!/[A-Z]{2}|Pp|O₂|N₂/.test(nd.data)) return;
      let seen = done.get(blk); if (!seen) { seen = new Set(u.$$(".sgl", blk).map(x => x.dataset.sgl)); done.set(blk, seen); }
      let node = nd, guard = 0;
      while (node && guard++ < 12) {
        let best = null; L.forEach(sg => { sg.re.lastIndex = 0; const m = sg.re.exec(node.data); if (m && m[0] && (!best || m.index < best.i)) best = { i: m.index, len: m[0].length, sg }; });
        if (!best) break;
        if (seen.has(best.sg.s)) { node = node.splitText(best.i + best.len); continue; }
        seen.add(best.sg.s);
        const mid = node.splitText(best.i), after = mid.splitText(best.len);
        const b = document.createElement("abbr"); b.className = "sgl"; b.dataset.sgl = best.sg.s; b.tabIndex = 0; b.setAttribute("role", "button"); b.setAttribute("aria-haspopup", "dialog"); b.setAttribute("aria-expanded", "false");
        b.title = best.sg.x; b.textContent = mid.data; mid.replaceWith(b); node = after;
      }
    });
  };
  let pop = null, popFor = null;
  G.close = back => { if (!pop) return; pop.remove(); pop = null; if (popFor) { popFor.setAttribute("aria-expanded", "false"); if (back) popFor.focus({ preventScroll: true }); } popFor = null; };
  G.open = (el, kb) => {
    const sg = sigles().find(x => x.s === el.dataset.sgl); if (!sg) return;
    if (popFor === el) return G.close(true);
    G.close(); fx.sfx.tap && fx.sfx.tap();
    const gl = glossOf(sg), m = gl && gl.m && C.byId[gl.m];
    const d = document.createElement("div"); d.className = "sgl-pop"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", sg.s + " : " + sg.x); d.tabIndex = -1;
    d.innerHTML = `<div class="sgl-pop-h"><b class="sgl-big">${esc(sg.s)}</b><button class="iconbtn sgl-x" data-sglx aria-label="${t("nav.back")}">${AA.icon("close")}</button></div>
      <p class="sgl-x2">${esc(sg.x)}</p><p class="small sg-d">${esc(sg.d)}</p>
      <div class="row sgl-acts">${gl ? `<button class="btn ghost sm" data-gl="${gl.id}">${AA.icon("book")} ${t("sg.gloss")}</button>` : ""}${m && location.hash.indexOf("#/lesson/" + m.id) !== 0 ? `<a class="btn ghost sm" href="#/lesson/${m.id}">${AA.icon("next")} ${esc(m.title)}</a>` : ""}<button class="btn ghost sm" data-sglnote>${AA.icon("note")} ${t("nb.noteIt")}</button></div>`;
    document.body.appendChild(d); pop = d; popFor = el; el.setAttribute("aria-expanded", "true");
    const r = el.getBoundingClientRect(), w = Math.min(innerWidth - 24, 352); d.style.width = w + "px";
    const h = d.offsetHeight, below = r.bottom + 8 + h < innerHeight || r.top < h + 16;
    d.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2)) + "px";
    d.style.top = (below ? Math.min(innerHeight - h - 8, r.bottom + 8) : Math.max(8, r.top - h - 8)) + "px";
    d.classList.add(below ? "below" : "above");
    d.querySelector("[data-sglx]").onclick = e => { e.stopPropagation(); G.close(true); };
    d.querySelector("[data-sglnote]").onclick = e => { e.stopPropagation(); const gid = gl ? gl.id : null; G.close(); N.compose({ ref: gid ? { k: "gloss", g: gid } : N.here(), text: "" }); };
    d.querySelectorAll("a,[data-gl]").forEach(a => a.addEventListener("click", () => setTimeout(() => G.close(), 0)));
    if (kb) d.focus({ preventScroll: true });
  };
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest(".sgl");
    if (b) { e.preventDefault(); e.stopPropagation(); G.open(b, false); return; }
    if (pop && !e.target.closest(".sgl-pop")) G.close();
  }, true);
  document.addEventListener("keydown", e => {
    if (pop && e.key === "Escape") { e.preventDefault(); e.stopPropagation(); G.close(true); return; }
    const b = e.target.closest && e.target.closest(".sgl");
    if (b && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); e.stopPropagation(); G.open(b, true); }
  }, true);
  /* Au défilement, la bulle suit son sigle ; elle se ferme quand il sort de l'écran. */
  const place = () => {
    if (!pop || !popFor) return; if (!popFor.isConnected) return G.close();
    const r = popFor.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return G.close();
    const w = pop.offsetWidth, h = pop.offsetHeight, below = pop.classList.contains("below");
    pop.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2)) + "px";
    pop.style.top = (below ? Math.min(innerHeight - h - 8, r.bottom + 8) : Math.max(8, r.top - h - 8)) + "px";
  };
  addEventListener("scroll", () => { if (pop) requestAnimationFrame(place); }, { passive: true, capture: true });
  addEventListener("resize", () => G.close());
  addEventListener("hashchange", () => G.close());

  /* =================================================================
     3. Notes
     ================================================================= */
  const N = (AA.notes = {}), migDone = new WeakSet();
  const nb = () => {
    const s = S(); if (!s.nb || typeof s.nb !== "object") s.nb = {};
    if (!migDone.has(s)) { /* 2.16 : les notes des cours (S.notes, aussi celles d'un appareil pas encore à jour) rejoignent le carnet. */
      migDone.add(s);
      Object.entries(s.notes || {}).forEach(([mid, v]) => { const tx = v && String(v.text || "").trim(); if (tx && !s.nb["L:" + mid]) s.nb["L:" + mid] = { id: "L:" + mid, txt: v.text, ref: { k: "lesson", m: mid }, c: Date.now(), t: 1 }; });
      s.nbMig = 1;
    }
    return s.nb;
  };
  N.raw = nb;
  N.all = () => Object.values(nb()).filter(n => n && !n.del && String(n.txt || "").trim() || n && !n.del && n.quote);
  N.get = id => { const n = nb()[id]; return n && !n.del ? n : null; };
  N.newId = () => "n" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  let saveT = 0, pending = false;
  const persist = now => { pending = true; clearTimeout(saveT); const go = () => { pending = false; AA.store.save(true); }; if (now) go(); else saveT = setTimeout(go, 350); };
  N.flush = () => { if (pending) { clearTimeout(saveT); pending = false; AA.store.save(true); } };
  addEventListener("pagehide", N.flush); document.addEventListener("visibilitychange", () => { if (document.hidden) N.flush(); }); addEventListener("hashchange", N.flush);
  /* Écriture : la date t sert à la fusion entre appareils (la plus récente gagne). */
  N.put = (o, now) => {
    const all = nb(), prev = all[o.id] || {}, ts = Date.now();
    const n = Object.assign({}, prev, o, { t: ts, c: prev.c || o.c || ts }); delete n.del;
    all[o.id] = n;
    if (n.ref && n.ref.k === "lesson" && o.id === "L:" + n.ref.m) { const s = S(); s.notes = s.notes || {}; s.notes[n.ref.m] = Object.assign({}, s.notes[n.ref.m], { text: n.txt }); }
    persist(now); return n;
  };
  N.del = id => { const all = nb(), n = all[id]; if (!n) return null; const copy = Object.assign({}, n); all[id] = { id, del: Date.now(), t: Date.now() };
    if (n.ref && n.ref.k === "lesson" && id === "L:" + n.ref.m && S().notes && S().notes[n.ref.m]) S().notes[n.ref.m].text = "";
    persist(true); return copy; };
  N.restore = copy => { if (copy) N.put(copy, true); };
  N.lessonNote = mid => N.get("L:" + mid);
  /* Module lié à une référence (pour les filtres par niveau et le tri par cours). */
  N.modOf = ref => { if (!ref) return null; if (ref.m) return ref.m; if (ref.k === "q") { const q = C.qById ? C.qById[ref.q] : (C.questions || []).find(x => x.id === ref.q); return q && q.m; } if (ref.k === "gloss") { const g = C.glossById[ref.g]; return g && g.m; } return null; };
  N.forMod = mid => N.all().filter(n => N.modOf(n.ref) === mid);
  N.forQ = qid => N.all().filter(n => n.ref && n.ref.k === "q" && n.ref.q === qid);
  N.forSec = (mid, sec) => N.all().filter(n => n.ref && n.ref.k === "lesson" && n.ref.m === mid && n.ref.sec && norm(n.ref.sec) === norm(sec));
  const qOf = id => (C.qById ? C.qById[id] : null) || (C.questions || []).find(x => x.id === id);
  /* Calcul tiré au hasard (pas d'identifiant durable) : la note garde une copie de la question. */
  const qRef = r => qOf(r.q) || (r.snap ? { id: r.q, q: r.snap.q, c: [r.snap.a], a: 0, e: r.snap.e, m: r.m } : null);
  const qNoteRef = id => { const c = AA.ctx, cur = c && c.items && c.items[c.idx] && c.items[c.idx].q, q = qOf(id) || (cur && cur.id === id ? cur : null); const ref = { k: "q", q: id, m: q && q.m }; if (q && !qOf(id)) ref.snap = { q: q.q, a: String(q.c[q.a]), e: q.e || "" }; return ref; };
  N.kind = n => !n.ref ? "free" : n.ref.k === "q" ? "q" : n.ref.k === "gloss" ? "gloss" : "lesson";
  N.label = ref => {
    if (!ref) return t("nb.free");
    if (ref.k === "lesson") { const m = C.byId[ref.m]; if (!m) return t("nb.free"); return m.title + (ref.sec ? " › " + ref.sec : ref.tab && ref.tab !== "essentiel" ? " › " + t("lesson.tab." + ref.tab) : ""); }
    if (ref.k === "q") { const q = qRef(ref); return q ? t("nb.qOf", { t: q.q.length > 70 ? q.q.slice(0, 68) + "…" : q.q }) : t("nb.qGone"); }
    if (ref.k === "gloss") { const g = C.glossById[ref.g]; return g ? t("nb.glOf", { t: g.t }) : t("nb.free"); }
    return t("nb.free");
  };
  N.icon = ref => !ref ? "note" : ref.k === "q" ? "doubt" : ref.k === "gloss" ? "book" : ref.sec || ref.quote ? "quote" : "book";
  /* Ouvrir la référence : le cours défile jusqu'à l'intertitre et surligne le passage cité. */
  N.go = n => {
    const r = n.ref; if (!r) return;
    if (r.k === "lesson" && C.byId[r.m]) { AA.ctx.nbSec = r.sec || null; AA.ctx.nbQuote = n.quote || null; AA.router.go("lesson/" + r.m + "/" + (r.tab || (r.sec || n.quote ? "essentiel" : "moniteur"))); return; }
    if (r.k === "gloss" && C.glossById[r.g]) { AA.gloss.open(r.g); return; }
    if (r.k === "q") { N.showQ(r); }
  };
  N.showQ = r => {
    r = typeof r === "string" ? { k: "q", q: r } : r; const qid = r.q, q = qRef(r); if (!q) return; const m = C.byId[q.m];
    ui.sheet(`<div class="nb-qsheet"><p class="eyebrow">${t("nb.theQ")}${m ? " · " + esc(m.title) : ""}</p><h3>${esc(q.q)}</h3>
      <ul class="nb-qc">${q.c.map((c, i) => `<li class="${i === q.a ? "ok" : ""}">${i === q.a ? AA.icon("check") : ""}<span>${esc(c)}</span></li>`).join("")}</ul>
      ${q.e ? `<div class="callout ok"><span class="eyebrow">${t("nb.why")}</span><p class="small" style="margin:0">${esc(q.e)}</p></div>` : ""}
      ${N.forQ(qid).map(n => `<div class="nb-mine"><span class="eyebrow">${AA.icon("note")} ${t("nb.yourNote")}</span><p class="nb-txt">${esc(n.txt)}</p><button class="btn ghost sm" data-nbedit="${esc(n.id)}">${AA.icon("edit")} ${t("nb.edit")}</button></div>`).join("")}
      <div class="row">${m ? `<a class="btn ghost sm" href="#/lesson/${m.id}">${AA.icon("book")} ${t("nb.toLesson")}</a>` : ""}</div></div>`, t("nb.theQ"));
    const sh = u.$(".nb-qsheet"); if (sh) { G.link(sh); F.run(sh); }
  };
  /* Contexte de l'écran courant : cours, question, terme… pour une note rapide (touche N). */
  N.here = () => {
    const name = AA.router.name, args = AA.router.parse().args;
    if (name === "lesson" && C.byId[args[0]]) return { k: "lesson", m: args[0] };
    if (name === "quiz" && AA.ctx && AA.ctx.items) { const it = AA.ctx.items[AA.ctx.idx]; if (it && it.q && it.q.id && !it.q.card && AA.ctx.picked != null) return qNoteRef(it.q.id); if (AA.ctx.module) return { k: "lesson", m: AA.ctx.module }; }
    if (name === "glossary" && args[0] && C.glossById[args[0]]) return { k: "gloss", g: args[0] };
    return null;
  };
  /* Feuille « Note » : écrite au fil de la frappe, rien à valider pour l'enregistrer. */
  N.compose = o => {
    o = o || {}; let n = o.id ? N.get(o.id) : null; const id = n ? n.id : o.id || N.newId();
    let ref = n ? n.ref : o.ref || null; const quote = n ? n.quote : o.quote || "";
    const others = () => ref ? N.all().filter(x => x.id !== id && JSON.stringify(x.ref) === JSON.stringify(ref)).length : 0;
    const refHtml = () => ref ? `<span class="chip pri nb-ref">${AA.icon(N.icon(ref))} <span>${esc(N.label(ref))}</span></span><button class="linkbtn xs" data-nbunref>${t("nb.unlink")}</button>` : `<span class="chip nb-ref">${AA.icon("note")} ${t("nb.free")}</span>${N.here() ? `<button class="linkbtn xs" data-nbrelink>${t("nb.link")}</button>` : ""}`;
    ui.sheet(`<div class="nb-sheet"><p class="eyebrow">${AA.icon("note")} ${n ? t("nb.editT") : t("nb.newT")}</p>
      <div class="row nb-refrow">${refHtml()}</div>
      ${quote ? `<blockquote class="nb-quote">${esc(quote)}</blockquote>` : ""}
      <textarea class="input nb-ta" id="nbTa" rows="6" maxlength="6000" placeholder="${t(ref && ref.k === "q" ? "nb.phQ" : "nb.ph")}" aria-label="${t("nb.newT")}">${esc(n ? n.txt : o.text || "")}</textarea>
      <div class="row between nb-foot"><span class="xs muted" id="nbSaved" aria-live="polite">${n ? t("nb.savedOn", { d: fmt(n.t) }) : t("nb.autosave")}</span>
        <span class="row"><button class="iconbtn" data-nbpin aria-pressed="${!!(n && n.pin)}" aria-label="${t("nb.pin")}" title="${t("nb.pin")}">${AA.icon("star")}</button>${n ? `<button class="iconbtn" data-nbdel aria-label="${t("nb.del")}" title="${t("nb.del")}">${AA.icon("x")}</button>` : ""}<button class="btn sm" data-nbok>${AA.icon("check")} ${t("nb.done")}</button></span></div>
      <p class="xs muted nb-more">${others() ? `<a href="#/notes">${t("nb.others", { n: others() })}</a> · ` : ""}<a href="#/notes">${t("nb.all")}</a> · ${t("nb.kbd")}</p></div>`, t("nb.newT"));
    const sh = u.$(".nb-sheet"), ta = u.$("#nbTa", sh), saved = u.$("#nbSaved", sh);
    let pin = !!(n && n.pin);
    const save = now => { const txt = ta.value; if (!txt.trim() && !n) return; n = N.put({ id, txt, ref, quote: quote || undefined, pin }, now); saved.textContent = t("nb.saved"); };
    ta.addEventListener("input", () => save(false));
    ta.addEventListener("keydown", e => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); done(); } });
    const done = () => { save(true); N.flush(); const w = sh.closest(".sheet-wrap"); if (w && w._close) w._close(); if (o.after) o.after(); refreshAfter(); };
    sh.addEventListener("click", e => {
      if (e.target.closest("[data-nbok]")) return done();
      if (e.target.closest("[data-nbpin]")) { pin = !pin; e.target.closest("[data-nbpin]").setAttribute("aria-pressed", pin); if (n || ta.value.trim()) save(true); return; }
      if (e.target.closest("[data-nbdel]")) { const copy = N.del(id); const w = sh.closest(".sheet-wrap"); if (w && w._close) w._close(); undoToast(copy); refreshAfter(); return; }
      if (e.target.closest("[data-nbunref]")) { ref = null; u.$(".nb-refrow", sh).innerHTML = refHtml(); if (n) save(true); return; }
      if (e.target.closest("[data-nbrelink]")) { ref = N.here(); u.$(".nb-refrow", sh).innerHTML = refHtml(); if (n) save(true); return; }
    });
    /* Fermeture par la croix, Échap ou le fond : la note est déjà enregistrée. */
    const w = sh.closest(".sheet-wrap"); if (w && w._close) { const c0 = w._close; w._close = () => { save(true); N.flush(); c0(); refreshAfter(); }; w.addEventListener("click", e => { if (e.target === w || e.target.closest("[data-no]")) refreshAfter(); }); }
    const onEsc = e => { if (e.key !== "Escape") return; document.removeEventListener("keydown", onEsc); save(true); N.flush(); refreshAfter(); };
    document.addEventListener("keydown", onEsc);
    const foc = () => { try { ta.focus({ preventScroll: true }); ta.setSelectionRange(ta.value.length, ta.value.length); } catch (e) {} }; foc(); setTimeout(foc, 60);
  };
  let rfT = 0;
  N._dq = r => decorateQuiz(r || document);
  const refreshAfter = () => { clearTimeout(rfT); rfT = setTimeout(() => { if (["notes", "lesson"].includes(AA.router.name) && !u.$(".sheet-wrap")) AA.router.refresh(); else if (AA.router.name === "quiz") decorateQuiz(document); }, 30); };
  /* Barre « Note supprimée · Annuler » immédiate (les toasts, eux, attendent leur tour). */
  const undoToast = copy => {
    if (!copy) return; u.$$(".nb-undo").forEach(x => x.remove());
    const d = document.createElement("div"); d.className = "nb-undo"; d.setAttribute("role", "status");
    d.innerHTML = `<span>${AA.icon("x")} ${t("nb.deletedT")}</span><button class="btn sm" data-nbundo>${AA.icon("refresh")} ${t("nb.undoBtn")}</button>`;
    document.body.appendChild(d);
    const tm = setTimeout(() => d.remove(), 8000);
    d.querySelector("[data-nbundo]").onclick = () => { clearTimeout(tm); d.remove(); N.restore(copy); fx.sfx.tap(); refreshAfter(); };
  };
  const fmt = ts => { if (!ts) return ""; const d = new Date(ts), today = new Date(); const same = d.toDateString() === today.toDateString(); return same ? t("nb.todayAt", { h: d.toLocaleTimeString(AA.i18n.locale, { hour: "2-digit", minute: "2-digit" }) }) : d.toLocaleDateString(AA.i18n.locale, { day: "numeric", month: "short", year: d.getFullYear() === today.getFullYear() ? undefined : "numeric" }); };
  N.fmt = fmt;

  /* Export Markdown (lisible partout, à garder ou imprimer). */
  N.markdown = list => {
    list = list || sorted(N.all(), "course");
    const L = [`# ${t("nb.title")} · Abysse Academy`, "", t("nb.mdDate", { d: new Date().toLocaleDateString(AA.i18n.locale) }), ""];
    let cur = null;
    list.forEach(n => {
      const mid = N.modOf(n.ref), m = mid && C.byId[mid], head = m ? (C.worldById[m.world] ? C.worldById[m.world].short + " · " : "") + m.title : t("nb.free");
      if (head !== cur) { L.push("## " + head, ""); cur = head; }
      L.push(`### ${n.pin ? "★ " : ""}${N.label(n.ref)}`); if (n.quote) L.push("> " + n.quote.replace(/\n/g, "\n> "), "");
      L.push(String(n.txt || "").trim(), "", `_${t("nb.mdEdited", { d: fmt(n.t) })}_`, "");
    });
    return L.join("\n");
  };
  /* Tri : récentes, anciennes, par cours (ordre du cursus), A → Z. */
  const modIdx = mid => { const i = C.modules.findIndex(m => m.id === mid); return i < 0 ? 1e6 : i; };
  const sorted = (list, how) => list.slice().sort((a, b) =>
    (b.pin ? 1 : 0) - (a.pin ? 1 : 0) || (how === "old" ? (a.c || a.t) - (b.c || b.t) : how === "course" ? modIdx(N.modOf(a.ref)) - modIdx(N.modOf(b.ref)) || (a.c || 0) - (b.c || 0) : how === "az" ? norm(a.txt).localeCompare(norm(b.txt)) : b.t - a.t));
  N.sorted = sorted;
  const hl = (s, q) => { const e = esc(s); if (!q) return e; const ws = norm(q).split(" ").filter(w => w.length > 1); if (!ws.length) return e;
    /* Surlignage tolérant aux accents : on compare sur une copie normalisée, caractère par caractère. */
    const src = String(s), base = src.split("").map(ch => norm(ch) || ch).join("").toLowerCase(); const marks = new Array(src.length).fill(false);
    ws.forEach(w => { let i = base.indexOf(w); while (i >= 0) { for (let k = i; k < i + w.length; k++) marks[k] = true; i = base.indexOf(w, i + w.length); } });
    if (base.length !== src.length) return e; let out = "", open = false; src.split("").forEach((ch, i) => { if (marks[i] && !open) { out += "<mark>"; open = true; } if (!marks[i] && open) { out += "</mark>"; open = false; } out += esc(ch); }); return out + (open ? "</mark>" : ""); };
  const match = (n, q) => { if (!q) return true; const hay = norm(n.txt + " " + (n.quote || "") + " " + N.label(n.ref)); return norm(q).split(" ").every(w => hay.includes(w)); };
  N.search = q => N.all().filter(n => match(n, q));
  const card = (n, q) => {
    const mid = N.modOf(n.ref), m = mid && C.byId[mid], w = m && C.worldById[m.world];
    return `<article class="card nb-card ${n.pin ? "pin" : ""}" data-nid="${esc(n.id)}" ${w ? `style="--wc:var(${w.color})"` : ""}>
      <div class="nb-card-h">${n.ref ? `<button class="nb-refbtn" data-nbgo="${esc(n.id)}" title="${t("nb.open")}">${AA.icon(N.icon(n.ref))}<span>${w ? `<b class="nb-w">${esc(w.short)}</b> ` : ""}${hl(N.label(n.ref), q)}</span></button>` : `<span class="nb-refbtn free">${AA.icon("note")}<span>${t("nb.free")}</span></span>`}
        <button class="iconbtn nb-pin" data-nbpin="${esc(n.id)}" aria-pressed="${!!n.pin}" aria-label="${t("nb.pin")}" title="${t("nb.pin")}">${AA.icon("star")}</button></div>
      ${n.quote ? `<blockquote class="nb-quote">${hl(n.quote, q)}</blockquote>` : ""}
      <p class="nb-txt">${hl(n.txt, q)}</p>
      <div class="nb-card-f"><span class="xs muted">${n.c && Math.abs(n.t - n.c) > 6e4 ? t("nb.editedOn", { d: fmt(n.t) }) : t("nb.createdOn", { d: fmt(n.c || n.t) })}</span>
        <span class="row"><button class="btn ghost sm" data-nbedit="${esc(n.id)}">${AA.icon("edit")} ${t("nb.edit")}</button><button class="iconbtn" data-nbdel="${esc(n.id)}" aria-label="${t("nb.del")}" title="${t("nb.del")}">${AA.icon("x")}</button></span></div></article>`;
  };
  N.card = card;
  /* Actions communes (carnet, cours, recherche). */
  document.addEventListener("click", e => {
    const tg = e.target.closest && e.target.closest("[data-nbedit],[data-nbdel],[data-nbgo],[data-nbpin],[data-nbnew]"); if (!tg || tg.closest(".nb-sheet")) return;
    const d = tg.dataset;
    if (d.nbedit) { e.preventDefault(); N.compose({ id: d.nbedit }); }
    else if (d.nbdel) { e.preventDefault(); const c = tg.closest(".nb-card"); const copy = N.del(d.nbdel); if (c) c.remove(); undoToast(copy); refreshAfter(); }
    else if (d.nbgo) { e.preventDefault(); const n = N.get(d.nbgo); if (n) { fx.sfx.tap(); N.go(n); } }
    else if (d.nbpin) { e.preventDefault(); const n = N.get(d.nbpin); if (n) { N.put({ id: n.id, pin: !n.pin }, true); fx.sfx.tap(); refreshAfter(); } }
    else if (d.nbnew != null) { e.preventDefault(); let ref = null; try { ref = d.nbnew ? JSON.parse(d.nbnew) : N.here(); } catch (er) {} N.compose({ ref }); }
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "n" && e.key !== "N" || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.target.isContentEditable || u.$(".sheet-wrap") || !AA.S.profile.onboarded) return;
    const v = AA.views[AA.router.name]; if (v && v.immersive && AA.router.name !== "quiz") return;
    e.preventDefault(); N.compose({ ref: N.here() });
  });

  /* ---------- Le carnet : #/notes ---------- */
  const NS = { q: "", f: "all", sort: "recent", w: "all" };
  const KINDS = ["all", "pin", "lesson", "q", "gloss", "free"];
  AA.view("notes", {
    tab: null, depth: 4,
    render(el, [arg]) {
      if (arg && C.byId[arg]) { NS.w = "all"; NS.q = ""; NS.mod = arg; } else if (!arg) NS.mod = null;
      const all = N.all(), mods = new Set(all.map(n => N.modOf(n.ref)).filter(Boolean)), worlds = C.worlds.filter(w => [...mods].some(m => C.byId[m] && C.byId[m].world === w.id));
      const st = AA.sync ? AA.sync.status() : null;
      el.innerHTML = `${ui.head(t("nb.title"), "profile", `<button class="btn sm" data-nbnew="">${AA.icon("plus")} ${t("nb.new")}</button>`)}
        <p class="muted nb-intro">${t("nb.intro")}</p>
        <div class="nb-sync small ${st && st.linked ? "ok" : ""}">${AA.icon(st && st.linked ? "check" : "save")} <span>${st && st.linked ? t("nb.syncOn") : t("nb.syncOff")}</span>${st && !st.linked ? ` <a href="#/backup">${t("nb.syncGo")}</a>` : ""}</div>
        ${all.length ? `<div class="nb-tools">
          <div class="searchbox"><span>${AA.icon("search")}</span><input class="input" id="nbq" type="search" autocomplete="off" placeholder="${t("nb.searchPh")}" value="${esc(NS.q)}" aria-label="${t("nb.searchPh")}"></div>
          <div class="nb-row2"><div class="seg nb-kinds" role="group" aria-label="${t("nb.filter")}" id="nbk"></div>
          <label class="nb-sortl"><span class="xs muted">${t("nb.sort")}</span><select class="input nb-sort" id="nbs">${["recent", "old", "course", "az"].map(k => `<option value="${k}" ${NS.sort === k ? "selected" : ""}>${t("nb.sort." + k)}</option>`).join("")}</select></label></div>
          ${worlds.length > 1 ? `<div class="nb-ws" role="group" aria-label="${t("sr.lvLabel")}"><button class="chip" data-nbw="all" aria-pressed="${NS.w === "all"}">${t("sr.lvAll")}</button>${worlds.map(w => `<button class="chip" data-nbw="${w.id}" aria-pressed="${NS.w === w.id}">${esc(w.short)}</button>`).join("")}</div>` : ""}
          ${NS.mod ? `<div class="nb-modf"><span class="chip pri">${AA.icon("book")} ${esc(C.byId[NS.mod].title)}</span><a class="linkbtn xs" href="#/notes">${t("nb.allLessons")}</a></div>` : ""}
        </div><div id="nbl" class="nb-list" aria-live="polite"></div>
        <div class="row nb-exp"><button class="btn ghost sm" id="nbmd">${AA.icon("download")} ${t("nb.export")}</button><button class="btn ghost sm" id="nbcp">${AA.icon("share")} ${t("nb.copy")}</button></div>`
        : `<div class="card soft nb-empty"><div class="medal">${AA.icon("note")}</div><h3>${t("nb.emptyT")}</h3><ol class="small">${["nb.how1", "nb.how2", "nb.how3", "nb.how4"].map(k => `<li>${t(k)}</li>`).join("")}</ol><button class="btn" data-nbnew="">${AA.icon("plus")} ${t("nb.new")}</button></div>`}`;
      if (!all.length) return;
      const list = () => { let l = N.search(NS.q); if (NS.mod) l = l.filter(n => N.modOf(n.ref) === NS.mod); if (NS.w !== "all") l = l.filter(n => { const m = C.byId[N.modOf(n.ref)]; return m && m.world === NS.w; }); return l; };
      const draw = () => {
        const l0 = list(), cnt = k => k === "all" ? l0.length : k === "pin" ? l0.filter(n => n.pin).length : l0.filter(n => N.kind(n) === k).length;
        u.$("#nbk").innerHTML = KINDS.filter(k => k === "all" || cnt(k)).map(k => `<button data-nbf="${k}" aria-pressed="${NS.f === k}">${t("nb.f." + k)} <span class="sr-n">${cnt(k)}</span></button>`).join("");
        const l = sorted(l0.filter(n => NS.f === "all" || (NS.f === "pin" ? n.pin : N.kind(n) === NS.f)), NS.sort);
        let html = "";
        if (NS.sort === "course") { let cur = null; l.forEach(n => { const mid = N.modOf(n.ref), h = mid && C.byId[mid] ? C.byId[mid].title : t("nb.free"); if (h !== cur && !n.pin) { html += `<h3 class="nb-grp">${esc(h)}</h3>`; cur = h; } html += card(n, NS.q); }); }
        else html = l.map(n => card(n, NS.q)).join("");
        u.$("#nbl").innerHTML = l.length ? html : `<div class="card soft center"><p class="muted" style="margin:0">${t("nb.none")}</p>${NS.q || NS.f !== "all" || NS.w !== "all" ? `<button class="btn ghost sm" id="nbclr" style="margin-top:var(--sp-3)">${t("sr.noFilters")}</button>` : ""}</div>`;
        const c = u.$("#nbclr"); if (c) c.onclick = () => { NS.q = ""; NS.f = "all"; NS.w = "all"; u.$("#nbq").value = ""; draw(); };
        G.link(u.$("#nbl"));
      };
      u.$("#nbq").oninput = u.debounce(e => { NS.q = u.$("#nbq") ? u.$("#nbq").value : ""; draw(); }, 120);
      u.$("#nbs").onchange = e => { NS.sort = e.target.value; draw(); };
      el.addEventListener("click", e => {
        const f = e.target.closest("[data-nbf]"); if (f) { NS.f = f.dataset.nbf; fx.sfx.tap(); draw(); return; }
        const w = e.target.closest("[data-nbw]"); if (w) { NS.w = w.dataset.nbw; u.$$("[data-nbw]", el).forEach(x => x.setAttribute("aria-pressed", x === w)); draw(); }
      });
      const name = "abysse-notes-" + u.today() + ".md";
      u.$("#nbmd").onclick = () => AA.pwa && AA.pwa.saveFile ? AA.pwa.saveFile(name, N.markdown(sorted(list(), "course")), m => fx.toast(t("nb.export"), m, "download")) : null;
      u.$("#nbcp").onclick = async () => { try { await navigator.clipboard.writeText(N.markdown(sorted(list(), "course"))); fx.toast(t("nb.copied"), "", "check"); } catch (e) { fx.toast(t("nb.copyFail"), "", "info"); } };
      draw();
      if (matchMedia("(pointer:fine)").matches) setTimeout(() => { const i = u.$("#nbq"); if (i) i.focus({ preventScroll: true }); }, 80);
    }
  });

  /* ---------- Dans le cours ---------- */
  const secText = h => { const c = h.cloneNode(true); u.$$(".sec-n,.nb-hbtn", c).forEach(x => x.remove()); return c.textContent.trim(); };
  const secOf = node => { let n = node && (node.nodeType === 1 ? node : node.parentElement); const prose = n && n.closest(".prose"); if (!prose) return null; let top = n; while (top && top.parentElement !== prose) top = top.parentElement; for (let s = top; s; s = s.previousElementSibling) if (s.tagName === "H3") return secText(s); return null; };
  wrap("lesson", (el, [id, tab0]) => {
    const m = C.byId[id]; if (!m) return;
    const tabBtn = u.$(".lesson-tabs [aria-pressed=true]", el), tab = tabBtn ? tabBtn.dataset.tab : tab0 || "essentiel";
    const mine = N.forMod(id);
    /* Onglet « Mes notes » : nombre de notes. */
    const nt = u.$('.lesson-tabs [data-tab="moniteur"]', el); if (nt && mine.length) nt.insertAdjacentHTML("beforeend", ` <span class="nb-count" aria-label="${t("nb.count", { n: mine.length })}">${mine.length}</span>`);
    /* Intertitres : un bouton « noter » (avec le nombre de notes déjà prises). */
    u.$$(".prose h3", el).forEach(h => { if (u.$(".nb-hbtn", h)) return; const sec = secText(h), k = N.forSec(id, sec).length;
      h.insertAdjacentHTML("beforeend", `<button class="nb-hbtn ${k ? "has" : ""}" data-nbsec="${esc(sec)}" aria-label="${t("nb.noteSec", { s: esc(sec) })}" title="${t("nb.noteSec", { s: esc(sec) })}">${AA.icon("note")}${k ? `<span>${k}</span>` : ""}</button>`); });
    u.$$("[data-nbsec]", el).forEach(b => b.onclick = e => { e.preventDefault(); e.stopPropagation(); const sec = b.dataset.nbsec, ex = N.forSec(id, sec);
      if (ex.length === 1) N.compose({ id: ex[0].id }); else N.compose({ ref: { k: "lesson", m: id, tab, sec } }); });
    /* Onglet « Mes notes » : la note du cours, enregistrée et fusionnée comme les autres. */
    const ta = u.$("#note", el);
    if (ta) {
      const L = N.lessonNote(id); if (L) ta.value = L.txt; ta.rows = 8;
      const saved = u.$("#notesaved", el);
      const put = now => { N.put({ id: "L:" + id, txt: ta.value, ref: { k: "lesson", m: id } }, now); if (saved) saved.textContent = t("nb.saved"); };
      ta.oninput = () => put(false); ta.onblur = () => { put(true); N.flush(); };
      u.$$("[data-addq]", el).forEach(b => { if (ta.value.includes(m.moniteur[+b.dataset.addq])) b.disabled = true; b.onclick = () => { const q = m.moniteur[+b.dataset.addq]; if (!ta.value.includes(q)) { ta.value = (ta.value ? ta.value.trim() + "\n" : "") + "• " + q; put(true); fx.sfx.tap(); b.disabled = true; } }; });
      if (saved) saved.textContent = L ? t("nb.savedOn", { d: fmt(L.t) }) : t("nb.autosave");
      const lab = u.$('label[for="note"]', el); if (lab) lab.textContent = t("nb.lessonNote");
      const field = ta.closest(".field");
      const others = mine.filter(n => n.id !== "L:" + id);
      if (field) field.insertAdjacentHTML("afterend", `<section class="nb-inlesson"><div class="row between"><h3 class="h4">${t("nb.inLesson")}${others.length ? ` <span class="sr-n">${others.length}</span>` : ""}</h3><button class="btn ghost sm" data-nbnew='${esc(JSON.stringify({ k: "lesson", m: id }))}'>${AA.icon("plus")} ${t("nb.new")}</button></div>
        ${others.length ? `<div class="nb-list">${sorted(others, "course").map(n => card(n)).join("")}</div>` : `<p class="small muted">${t("nb.inLessonS")}</p>`}
        <p class="xs muted"><a href="#/notes">${t("nb.all")}</a> · ${t("nb.kbd")}</p></section>`);
    }
    /* Colonne de droite (ordinateur) : « À retenir » en haut, puis mes notes. */
    const side = u.$(".lesson-side", el);
    if (side) {
      const memo = u.$(".side-card .memo.mini", side), mc = memo && memo.closest(".side-card"), cta = u.$(".sticky-cta", side);
      const themes = u.$(".side-card:not(.nb-side)", side);
      if (mc && themes && mc !== themes) side.insertBefore(mc, themes);
      if (tab !== "moniteur") (themes || side).insertAdjacentHTML(themes ? "beforebegin" : "beforeend", `<section class="card side-card desk-only nb-side"><div class="row between"><p class="eyebrow">${t("nb.title")}${mine.length ? ` · ${mine.length}` : ""}</p><button class="iconbtn" data-nbnew='${esc(JSON.stringify({ k: "lesson", m: id }))}' aria-label="${t("nb.new")}" title="${t("nb.new")} (N)">${AA.icon("plus")}</button></div>
        ${mine.length ? sorted(mine, "recent").slice(0, 3).map(n => `<button class="nb-mini" data-nbedit="${esc(n.id)}"><span class="xs muted">${esc(n.ref && n.ref.sec ? n.ref.sec : N.label(n.ref))}</span><span class="small">${esc(String(n.txt).slice(0, 110))}${String(n.txt).length > 110 ? "…" : ""}</span></button>`).join("") + (mine.length > 3 ? `<a class="xs" href="#/notes/${id}">${t("nb.seeAll", { n: mine.length })}</a>` : "") : `<p class="xs muted" style="margin:0">${t("nb.sideEmpty")}</p>`}</section>`);
    }
    /* Arrivée depuis une note : intertitre puis passage cité. */
    const body = u.$(".lesson-body", el);
    if (body && (AA.ctx.nbSec || AA.ctx.nbQuote)) {
      const sec = AA.ctx.nbSec, quote = AA.ctx.nbQuote; AA.ctx.nbSec = AA.ctx.nbQuote = null;
      setTimeout(() => {
        let to = sec ? u.$$(".prose h3", body).find(h => norm(secText(h)) === norm(sec)) : null;
        if (quote) { const q = norm(quote).slice(0, 60); const p = u.$$(".prose p, .prose li, .prose .callout", body).find(x => norm(x.textContent).includes(q)); if (p) { p.classList.add("nb-flash"); setTimeout(() => p.classList.remove("nb-flash"), 2600); to = to && !quote ? to : p; } }
        if (to) { if (to.tagName === "H3") { to.classList.add("sr-flash"); setTimeout(() => to.classList.remove("sr-flash"), 2400); } to.scrollIntoView({ block: to.tagName === "H3" ? "start" : "center", behavior: AA.a11y.reduced() ? "auto" : "smooth" }); }
      }, 160);
    }
  });
  /* Sélection d'un passage du cours → « Noter ce passage ». */
  let selBtn = null;
  const hideSel = () => { if (selBtn) { selBtn.remove(); selBtn = null; } };
  const onSel = () => {
    const s = getSelection(); if (!s || s.isCollapsed || AA.router.name !== "lesson") return hideSel();
    const txt = s.toString().replace(/\s+/g, " ").trim(); if (txt.length < 3 || txt.length > 600) return hideSel();
    const node = s.anchorNode, pr = node && (node.nodeType === 1 ? node : node.parentElement); if (!pr || !pr.closest(".lesson-body .prose, .lesson-body .memo")) return hideSel();
    const r = s.getRangeAt(0).getBoundingClientRect(); if (!r.width && !r.height) return hideSel();
    if (!selBtn) { selBtn = document.createElement("button"); selBtn.className = "btn sm nb-selbtn"; selBtn.type = "button"; document.body.appendChild(selBtn);
      selBtn.addEventListener("pointerdown", e => e.preventDefault());
      selBtn.onclick = () => { const id = AA.router.parse().args[0], tb = u.$(".lesson-tabs [aria-pressed=true]"), sec = secOf(selBtn._node); const q = selBtn._txt; hideSel(); try { getSelection().removeAllRanges(); } catch (e) {} N.compose({ ref: { k: "lesson", m: id, tab: tb ? tb.dataset.tab : "essentiel", sec: sec || undefined }, quote: q }); }; }
    selBtn.innerHTML = `${AA.icon("note")} ${t("nb.noteSel")}`; selBtn._txt = txt; selBtn._node = node;
    const coarse = matchMedia("(pointer:coarse)").matches, bw = selBtn.offsetWidth || 170, bh = selBtn.offsetHeight || 40;
    let top = coarse ? r.bottom + 14 : r.top - bh - 10; if (top < 8) top = r.bottom + 10; if (top + bh > innerHeight - 8) top = Math.max(8, r.top - bh - 10);
    selBtn.style.top = top + "px"; selBtn.style.left = Math.max(10, Math.min(innerWidth - bw - 10, r.left + r.width / 2 - bw / 2)) + "px";
  };
  document.addEventListener("selectionchange", u.debounce(onSel, 180));
  addEventListener("scroll", () => { if (selBtn) onSel(); }, { passive: true });
  addEventListener("hashchange", hideSel);

  /* ---------- Dans les questions : « Noter » sous la correction, et la note déjà prise ---------- */
  const decorateQuiz = root => {
    const fb = u.$("#qc .feedback", root.nodeType === 1 || root.nodeType === 9 ? root : document); if (!fb) return;
    const c = AA.ctx, it = c && c.items && c.items[c.idx], q = it && it.q; if (!q || !q.id || q.card) return;
    const sig = q.id + ":" + N.forQ(q.id).map(n => n.t).join(","); if (fb.dataset.nbsig === sig) return; fb.dataset.nbsig = sig;
    u.$$(".nb-qnote,.nb-qbtn", fb).forEach(x => x.remove());
    const mine = N.forQ(q.id);
    const row = u.$("#qrep", fb) ? u.$("#qrep", fb).parentElement : null;
    const btn = `<button class="btn ghost sm nb-qbtn" data-nbq="${esc(q.id)}">${AA.icon("note")} ${mine.length ? t("nb.myNoteQ") : t("nb.noteQ")}</button>`;
    if (row) { row.classList.add("nb-qrow"); row.insertAdjacentHTML("afterbegin", btn); } else fb.insertAdjacentHTML("beforeend", `<div class="row nb-qrow">${btn}</div>`);
    if (mine.length) (row || fb).insertAdjacentHTML("beforebegin", mine.map(n => `<div class="nb-qnote"><span class="eyebrow">${AA.icon("note")} ${t("nb.yourNote")}</span><p class="nb-txt">${esc(n.txt)}</p></div>`).join(""));
  };
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-nbq]"); if (!b) return; e.preventDefault(); const ex = N.forQ(b.dataset.nbq); if (ex.length) N.compose({ id: ex[0].id }); else N.compose({ ref: qNoteRef(b.dataset.nbq) }); });

  /* ---------- Glossaire : « Noter » dans la fiche d'un terme ---------- */
  const decorateGloss = sh => {
    if (u.$(".nb-glbtn", sh)) return; const h = u.$("h3", sh); const g = (C.glossary || []).find(x => h && x.t === h.textContent.trim()); if (!g) return;
    const row = u.$(".row", sh); const k = N.all().filter(n => n.ref && n.ref.k === "gloss" && n.ref.g === g.id);
    const html = `<button class="btn ghost sm nb-glbtn" ${k.length ? `data-nbedit="${esc(k[0].id)}"` : `data-nbnew='${esc(JSON.stringify({ k: "gloss", g: g.id }))}'`}>${AA.icon("note")} ${k.length ? t("nb.myNote") : t("nb.noteIt")}</button>`;
    if (row) row.insertAdjacentHTML("beforeend", html);
    if (k.length) (row || sh).insertAdjacentHTML("afterend", `<div class="nb-qnote"><span class="eyebrow">${AA.icon("note")} ${t("nb.yourNote")}</span><p class="nb-txt">${esc(k[0].txt)}</p></div>`);
  };

  /* ---------- Recherche générale : mes notes en tête des résultats ---------- */
  wrap("search", el => {
    const res = u.$("#sres", el), inp = u.$("#sq", el); if (!res || !inp) return;
    const add = () => {
      if (u.$(".nb-srgrp", res)) return; const q = inp.value.trim();
      if (q.length < 2) { if (!u.$(".nb-srtile", res) && N.all().length) { const b = u.$(".sr-browse", res); if (b) b.insertAdjacentHTML("afterbegin", `<a class="sr-tile nb-srtile" href="#/notes"><span class="ric">${AA.icon("note")}</span><b>${t("nb.title")}</b></a>`); } return; }
      const l = sorted(N.search(q), "recent"); if (!l.length) return;
      const html = `<section class="sr-grp nb-srgrp"><div class="row between sr-grp-h"><h3 class="sr-h">${t("nb.title")} <span class="sr-n">${l.length}</span></h3><a class="btn ghost sm" href="#/notes" data-nbsq="${esc(q)}">${t("sr.more", { n: l.length })}</a></div><div class="nb-list">${l.slice(0, 3).map(n => card(n, q)).join("")}</div></section>`;
      const best = u.$(".sr-best", res); if (best) best.insertAdjacentHTML("afterend", html); else { const e0 = u.$(".sr-empty", res); if (e0) e0.insertAdjacentHTML("beforebegin", html); else res.insertAdjacentHTML("afterbegin", html); }
    };
    new MutationObserver(() => add()).observe(res, { childList: true });
    res.addEventListener("click", e => { const a = e.target.closest("[data-nbsq]"); if (a) { NS.q = a.dataset.nbsq; NS.f = "all"; NS.w = "all"; } });
    add();
  });

  /* ---------- Profil : tuile « Mes notes » ---------- */
  wrap("profile", el => {
    const tiles = u.$(".tiles", el); if (!tiles || u.$('.tile[data-t="notes"]', tiles)) return; const n = N.all().length;
    tiles.insertAdjacentHTML("afterbegin", ui.tile("notes", "note", "var(--gold)", t("nb.title"), n ? t("nb.tileS", { n }) : t("nb.tileS0")));
  });
  /* Liste des cours : accès au carnet. */
  wrap("cours", el => {
    const n = N.all().length; if (!n || u.$(".nb-cours", el)) return; const h = u.$(".pagehead", el);
    if (h) h.insertAdjacentHTML("beforeend", `<a class="btn ghost sm nb-cours" href="#/notes">${AA.icon("note")} ${t("nb.title")} <span class="sr-n">${n}</span></a>`);
  });

  /* =================================================================
     4. Observateur unique : formules, sigles, questions, glossaire
     ================================================================= */
  const SGROOT = ".lesson-body, .qcard, .sheet, .card, .callout, .prose, .memo, .story, .aw-stage, .result, .feedback, .nb-list, .help-sheet";
  let queue = new Set(), raf = 0;
  const flush = () => {
    raf = 0; const items = Array.from(queue); queue.clear();
    items.forEach(n => {
      if (!n.isConnected) return;
      if (n.nodeType === 1) {
        if (n.closest(".sgl-pop,.nb-selbtn,#bubbles,svg,.tabbar,.topbar")) return;
        F.run(n);
        if (n.closest(SGROOT) || n.querySelector(SGROOT)) G.link(n);
        if (n.closest("#qc") && n.closest(".feedback") || n.querySelector && n.querySelector("#qc .feedback")) { if (AA.router.name === "quiz") decorateQuiz(n.closest("#qc") || n); }
        const gs = n.matches(".gl-sheet") ? n : n.querySelector && n.querySelector(".gl-sheet"); if (gs) decorateGloss(gs);
      } else if (n.nodeType === 3 && n.parentElement && n.parentElement.closest(SGROOT)) G.link(n);
    });
  };
  const mo = new MutationObserver(recs => {
    recs.forEach(r => r.addedNodes.forEach(n => { if (n.nodeType === 1 ? !n.classList.contains("sgl") && !/^(fx-|nb-q|nb-gl|nb-hbtn)/.test(String(n.className || "")) : n.nodeType === 3) queue.add(n); }));
    if (queue.size && !raf) raf = requestAnimationFrame(flush);
  });
  const start = () => { mo.observe(document.body, { childList: true, subtree: true }); queue.add(document.body); flush(); };
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
  F.flushNow = () => { if (raf) { cancelAnimationFrame(raf); flush(); } };
})();
