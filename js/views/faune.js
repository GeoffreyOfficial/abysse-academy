/* =====================================================================
   Abysse Academy 2.25 · faune et flore en photo
   - Dans les cours (et les corrections, les fiches du glossaire, les
     mises en situation), le nom d'une espèce connue devient un lien
     discret : un toucher ouvre sa photo en grand, avec sa légende, ce
     qu'il faut savoir en plongée et le crédit de la photo.
   - Sous chaque bloc d'un cours qui cite des espèces, une bande « En
     photo » montre les vignettes (toucher pour agrandir).
   - Écran #/faune : toutes les espèces en photo.
   Photos : iNaturalist, licences libres (CC0, CC BY, CC BY-NC), auteurs
   crédités. Fichiers dans assets/faune/ (mis en cache hors ligne par le
   service worker) ; dans la version un seul fichier, build.py les inclut
   (AA.FAUNE_IMG).
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, C = AA.content, fx = AA.fx, ui = AA.ui;
  const esc = s => u.esc(String(s == null ? "" : s));
  const F = (AA.faune = {});
  const LETTER = /[A-Za-zÀ-ÖØ-öø-ÿœŒæÆ]/;
  let RX = null;
  const list = () => C.faune || [];
  F.byId = id => list().find(s => s.id === id);
  F.src = s => (AA.FAUNE_IMG && AA.FAUNE_IMG[s.id]) || "assets/faune/" + s.id + ".webp";
  /* Une seule expression, la plus longue d'abord (« gorgones jaunes » avant « gorgones »). */
  const rx = () => {
    if (RX) return RX;
    const alts = [];
    /* Découpe sur les « | » de premier niveau (pas ceux des groupes). */
    const top = re => { const out = []; let d = 0, cur = ""; for (const ch of re) { if (ch === "(") d++; if (ch === ")") d--; if (ch === "|" && !d) { out.push(cur); cur = ""; } else cur += ch; } out.push(cur); return out.filter(Boolean); };
    list().forEach(s => top(String(s.re)).forEach(a => alts.push([a, s.id])));
    alts.sort((a, b) => b[0].replace(/\(\?:[^)]*\)\??/g, "").length - a[0].replace(/\(\?:[^)]*\)\??/g, "").length);
    RX = { re: new RegExp(alts.map(a => "(" + a[0].replace(/\((?!\?)/g, "(?:") + ")").join("|"), "gi"), ids: alts.map(a => a[1]) };
    return RX;
  };
  /* « vive » est aussi un adjectif (douleur vive, de vive voix, vives-eaux) :
     on ne le prend que derrière un article, une virgule ou à côté de « rascasse ». */
  const okMatch = (id, txt, i, len) => {
    const before = txt.slice(0, i), after = txt.slice(i + len);
    if (LETTER.test(before.slice(-1)) || LETTER.test(after.charAt(0)) || /^[-‑]/.test(after)) return false;
    if (id === "vive") return /(?:^|\s)(?:la|une|les|des|grandes?)\s$|,\s?$|(?:^|\s)(?:et|ou)\s$/i.test(before) && !/^\s?(?:voix|eaux?)\b/i.test(after) || /^\s*$/.test(before);
    if (id === "corail" && /^s?\s/.test(after) && /\b(?:récif|tropical)/i.test(after.slice(0, 20))) return false;
    return true;
  };
  const SKIP = "button,a,input,textarea,select,label,svg,h1,h2,h3,h4,code,kbd,.sgl,.fau,.fau-strip,.chip,.eyebrow,nav,.choice,.tile,[contenteditable],summary,.fx-op,.sgl-pop,[role=button],title,option,.qtext,.fx-lab";
  const BLOCK = "p,li,td,dd,blockquote,figcaption,.memo > div,.callout,.feedback,.situ-text,.gl-sheet p";
  const textNodes = root => { const out = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) out.push(n); return out; };
  /* Transforme la 1re mention de chaque espèce dans chaque bloc en lien photo. */
  F.link = root => {
    if (!root || !list().length) return [];
    const R = rx(), found = [];
    const done = new WeakMap();
    textNodes(root).forEach(nd => {
      const p = nd.parentElement; if (!p || !nd.data || nd.data.length < 3 || p.closest(SKIP)) return;
      const blk = p.closest(BLOCK) || p;
      let seen = done.get(blk); if (!seen) { seen = new Set(u.$$(".fau", blk).map(x => x.dataset.fau)); done.set(blk, seen); }
      let node = nd, guard = 0;
      while (node && guard++ < 16) {
        R.re.lastIndex = 0; let m, hit = null;
        while ((m = R.re.exec(node.data))) {
          const k = m.slice(1).findIndex(x => x !== undefined), id = R.ids[k];
          if (!m[0].length) { R.re.lastIndex++; continue; }
          if (okMatch(id, node.data, m.index, m[0].length)) { hit = { i: m.index, len: m[0].length, id }; break; }
        }
        if (!hit) break;
        if (seen.has(hit.id)) { node = node.splitText(hit.i + hit.len); continue; }
        seen.add(hit.id); found.push(hit.id);
        const mid = node.splitText(hit.i), after = mid.splitText(hit.len);
        const b = document.createElement("span"); b.className = "fau"; b.dataset.fau = hit.id; b.tabIndex = 0; b.setAttribute("role", "button");
        const sp = F.byId(hit.id); b.setAttribute("aria-label", mid.data + " : voir la photo (" + sp.n + ")"); b.title = "Voir la photo : " + sp.n;
        b.textContent = mid.data; mid.replaceWith(b); node = after;
      }
    });
    return found;
  };
  /* Espèces citées dans un texte (même dans un bouton du glossaire), dans l'ordre. */
  F.find = txt => {
    const R = rx(), ids = []; let m; R.re.lastIndex = 0; txt = String(txt || "");
    while ((m = R.re.exec(txt))) { if (!m[0].length) { R.re.lastIndex++; continue; } const id = R.ids[m.slice(1).findIndex(x => x !== undefined)]; if (okMatch(id, txt, m.index, m[0].length) && !ids.includes(id)) ids.push(id); }
    return ids;
  };
  const card = (s, ctx) => `<button class="fau-card" type="button" data-fauc="${s.id}" data-ctx="${esc(ctx || "")}" aria-label="${esc(s.n)} : agrandir la photo">
      <span class="fau-ph"><img src="${F.src(s)}" alt="${esc(s.n)} (${esc(s.sci)})" loading="lazy" decoding="async" width="${s.w || 4}" height="${s.h || 3}"></span>
      <span class="fau-cap"><span class="fau-nm">${esc(s.n)}</span><span class="fau-sci">${esc(s.sci)}</span></span></button>`;
  F.strip = (ids, ctx) => `<div class="fau-strip no-sg" data-fau-strip><p class="fau-eb">${AA.icon("eye")} En photo <span class="fau-hint">toucher pour agrandir</span><a class="fau-more" href="#/faune">Toutes les espèces</a></p>
    <div class="fau-row" role="list">${ids.map(id => F.byId(id)).filter(Boolean).map(s => `<div role="listitem">${card(s, ctx || ids.join(","))}</div>`).join("")}</div></div>`;
  /* Cours : liens + bandes « En photo » sous les blocs qui citent des espèces. */
  F.decorate = prose => {
    if (!prose || prose.dataset.fau) return; prose.dataset.fau = "1";
    const shown = new Set();
    Array.from(prose.children).forEach(blk => {
      if (blk.matches("h1,h2,h3,h4,figure,.fau-strip,pre,.formula")) return;
      F.link(blk);
      const uniq = F.find(blk.textContent).filter(id => !shown.has(id)); if (!uniq.length) return;
      uniq.forEach(id => shown.add(id));
      blk.insertAdjacentHTML("afterend", F.strip(uniq));
    });
  };

  /* ---------- Photo en grand ---------- */
  let lb = null, lastFocus = null;
  F.close = () => { if (!lb) return; lb.remove(); lb = null; document.documentElement.classList.remove("fau-open"); if (lastFocus && lastFocus.isConnected) lastFocus.focus({ preventScroll: true }); lastFocus = null; };
  F.open = (id, ctx) => {
    const s = F.byId(id); if (!s) return;
    const seq = (ctx ? String(ctx).split(",") : list().map(x => x.id)).filter(F.byId), k = Math.max(0, seq.indexOf(id));
    if (!lb) lastFocus = document.activeElement;
    if (lb) lb.remove();
    fx.sfx && fx.sfx.tap && fx.sfx.tap();
    const m = s.m && C.byId[s.m];
    const d = document.createElement("div"); d.className = "fau-lb"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-label", s.n);
    d.innerHTML = `<div class="fau-lb-in">
      <button class="iconbtn fau-x" type="button" data-faux aria-label="Fermer">${AA.icon("close")}</button>
      <figure class="fau-fig"><div class="fau-big"><img src="${F.src(s)}" alt="${esc(s.n)} (${esc(s.sci)}), photo de ${esc(s.by)}" width="${s.w || 4}" height="${s.h || 3}"></div>
        <figcaption><p class="fau-t"><b>${esc(s.n)}</b> <i>${esc(s.sci)}</i></p><p class="fau-d">${esc(s.d)}</p>
        <p class="fau-cr">Photo : ${esc(s.by)} · ${esc(s.lic)} · <a href="${esc(s.url)}" target="_blank" rel="noopener">iNaturalist</a></p></figcaption></figure>
      ${seq.length > 1 ? `<div class="fau-nav"><button class="btn ghost sm" type="button" data-faup aria-label="Espèce précédente">${AA.icon("back")}</button><span class="xs muted" aria-live="polite">${k + 1} / ${seq.length}</span><button class="btn ghost sm" type="button" data-faun aria-label="Espèce suivante">${AA.icon("next")}</button></div>` : ""}
      ${(location.hash || "").indexOf("#/faune") === 0 ? "" : `<a class="fau-all xs" href="#/faune">Toutes les espèces en photo</a>`}
    </div>`;
    document.body.appendChild(d); lb = d; document.documentElement.classList.add("fau-open");
    const go = dir => F.open(seq[(k + dir + seq.length) % seq.length], seq.join(","));
    d.onclick = e => {
      if (e.target === d || e.target.closest("[data-faux]")) { e.preventDefault(); F.close(); return; }
      if (e.target.closest("[data-faup]")) return go(-1);
      if (e.target.closest("[data-faun]")) return go(1);
      if (e.target.closest(".fau-all")) setTimeout(F.close, 0);
    };
    /* Glisser à gauche / à droite pour changer d'espèce. */
    let x0 = null, y0 = 0;
    d.addEventListener("touchstart", e => { const p = e.touches[0]; x0 = p.clientX; y0 = p.clientY; }, { passive: true });
    d.addEventListener("touchend", e => { if (x0 == null || seq.length < 2) return; const p = e.changedTouches[0], dx = p.clientX - x0, dy = p.clientY - y0; x0 = null; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1); }, { passive: true });
    const x = d.querySelector("[data-faux]"); x && x.focus({ preventScroll: true });
    void m;
  };
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest(".fau,[data-fauc]"); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    if (b.dataset.fauc) F.open(b.dataset.fauc, b.dataset.ctx);
    else { const blk = b.closest(".lesson-body,.feedback,.gl-sheet,.card") || document; const ids = Array.from(new Set(u.$$(".fau", blk).map(x => x.dataset.fau))); F.open(b.dataset.fau, ids.join(",")); }
  }, true);
  document.addEventListener("keydown", e => {
    if (lb) {
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); F.close(); return; }
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { const b = lb.querySelector(e.key === "ArrowRight" ? "[data-faun]" : "[data-faup]"); if (b) { e.preventDefault(); e.stopPropagation(); b.click(); } return; }
      if (e.key === "Tab") { const f = u.$$("button,a", lb); if (f.length) { const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } } }
      return;
    }
    const b = e.target.closest && e.target.closest(".fau");
    if (b && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); e.stopPropagation(); b.click(); }
  }, true);
  addEventListener("hashchange", () => F.close());

  /* ---------- Où les noms deviennent des liens ---------- */
  const ROOTS = ".lesson-body .prose, .lesson-body .memo, .lesson-body .situ, .feedback, .gl-sheet, .situ";
  let q = new Set(), raf = 0;
  const flush = () => {
    raf = 0; const items = Array.from(q); q.clear();
    items.forEach(n => {
      if (!n.isConnected || n.nodeType !== 1 || n.closest(".fau-lb,.fau-strip,svg")) return;
      u.$$(".lesson-body .prose", n.matches(".lesson-body") ? n : n.closest(".lesson-body") ? n.closest(".lesson-body") : n).forEach(F.decorate);
      /* Fiche du glossaire : la photo de l'espèce sous sa définition. */
      (n.matches(".gl-sheet") ? [n] : u.$$(".gl-sheet", n)).forEach(gs => {
        if (gs.dataset.fau) return; gs.dataset.fau = "1";
        const h = gs.querySelector("h3"), d = h && h.parentElement.querySelector("h3 ~ p:not(.xs):not(.eyebrow)"); if (!d) return;
        const ids = F.find(h.textContent + " · " + d.textContent).slice(0, 4); if (ids.length) d.insertAdjacentHTML("afterend", F.strip(ids));
      });
      const roots = n.matches(ROOTS) ? [n] : n.closest(ROOTS) ? [n] : u.$$(ROOTS, n);
      roots.forEach(r => { if (!r.closest(".lesson-body .prose") || r.closest(".prose[data-fau]")) F.link(r); });
    });
  };
  const mo = new MutationObserver(recs => {
    recs.forEach(r => r.addedNodes.forEach(n => { if (n.nodeType === 1 && !/\bfau/.test(String(n.className || ""))) q.add(n); }));
    if (q.size && !raf) raf = requestAnimationFrame(flush);
  });
  const start = () => { mo.observe(document.body, { childList: true, subtree: true }); q.add(document.body); flush(); };
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
  F.flushNow = () => { if (raf) { cancelAnimationFrame(raf); flush(); } };

  /* ---------- Écran : toutes les espèces ---------- */
  AA.view("faune", {
    tab: "map", depth: 2,
    render(el) {
      const L = list(), groups = [["Protégées ou fragiles", "prot"], ["Ça pique, ça mord, ça brûle", "pique"], ["À observer", "obs"]];
      el.innerHTML = `${ui.head("Faune et flore en photo", "map")}
        <p class="muted small">${L.length} espèces citées dans les cours, en vraies photos. Touche une photo pour l’agrandir. Règle d’or : on regarde, on ne touche pas.</p>
        ${groups.map(([title, k]) => { const g = L.filter(s => (s.g || "obs") === k); return g.length ? `<h2 class="fau-h">${esc(title)}</h2><div class="fau-grid">${g.map(s => card(s, "")).join("")}</div>` : ""; }).join("")}
        <p class="xs muted fau-credits">Photos : contributeurs d’<a href="https://www.inaturalist.org" target="_blank" rel="noopener">iNaturalist</a>, sous licences Creative Commons (auteur et licence indiqués sous chaque photo agrandie).</p>`;
    }
  });
})();
