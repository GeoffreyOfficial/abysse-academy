/* =====================================================================
   Schémas lisibles : le texte des schémas des cours ne déborde jamais.
   Les schémas sont dessinés dans un repère fixe (viewBox) et mis à l'échelle :
   le même texte était minuscule sur téléphone et énorme sur grand écran, et
   des mots dépassaient des cases ou du cadre. Après chaque affichage, pour
   chaque texte : taille à l'écran proche de celle du cours (bornée, jamais
   « super gros » sur PC), passage à la ligne dans sa case ou dans le cadre,
   réduction si ça ne rentre toujours pas, jamais de texte coupé.
   AA.schemas.fit(svg) peut être rappelé ; AA.schemas.audit(svg) sert aux tests.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, NS = "http://www.w3.org/2000/svg";
  const SEL = ".diagram svg:not(.aa-i):not(.gauge):not(.o2co2)";
  const num = v => { const n = parseFloat(v); return isFinite(n) ? n : 0; };

  const xform = el => { for (let n = el; n && n.nodeName !== "svg"; n = n.parentNode) if (n.getAttribute && n.getAttribute("transform")) return n; return null; };
  const kids = t => [...t.children].filter(c => c.nodeName === "tspan");

  /* Lignes d'origine d'un texte (une ligne par tspan ayant son propre dy/x, sinon tout le texte). */
  function origin(t) {
    if (t.__fit) return t.__fit;
    const ks = kids(t), lines = [];
    if (ks.length && ks.every(k => k.children.length === 0)) {
      ks.forEach(k => lines.push({ s: k.textContent, x: k.getAttribute("x"), dy: k.getAttribute("dy") }));
    }
    const o = { html: t.innerHTML, style: t.getAttribute("style"), lines: lines.length ? lines : null, x: t.getAttribute("x"), y: t.getAttribute("y"), txt: t.textContent };
    t.__fit = o; return o;
  }
  function restore(t) {
    const o = t.__fit; if (!o) return;
    t.innerHTML = o.html; if (o.style == null) t.removeAttribute("style"); else t.setAttribute("style", o.style);
    if (o.x != null) t.setAttribute("x", o.x); if (o.y != null) t.setAttribute("y", o.y);
  }

  function container(svg, t, bb, vb) {
    const tx = xform(t); let best = null;
    svg.querySelectorAll("rect,circle,ellipse").forEach(e => {
      if (e.closest("text,defs,pattern,clipPath,mask") || xform(e) !== tx) return;
      let eb; try { eb = e.getBBox(); } catch (er) { return; }
      if (eb.width >= vb.width * 0.97 || eb.width < 14 || eb.height < 10) return;
      if (e.nodeName !== "rect" && getComputedStyle(e).fill === "none") return; /* anneau décoratif */
      const cx = bb.x + bb.width / 2, cy = bb.y + bb.height / 2;
      if (cx > eb.x && cx < eb.x + eb.width && cy > eb.y && cy < eb.y + eb.height) { const a = eb.width * eb.height; if (!best || a < best.a) best = { a, eb, el: e, circ: e.nodeName !== "rect" }; }
    });
    return best;
  }

  /* Espace libre à gauche et à droite du texte : les cases voisines à la même hauteur sont des obstacles. */
  function gaps(svg, t, bb, vb, box) {
    const tx = xform(t), cx = bb.x + bb.width / 2, cy = bb.y + bb.height / 2; let L = -Infinity, R = Infinity;
    svg.querySelectorAll("rect,circle,ellipse").forEach(e => {
      if ((box && e === box.el) || e.closest("text,defs,pattern,clipPath,mask") || xform(e) !== tx) return;
      let eb; try { eb = e.getBBox(); } catch (er) { return; }
      if (eb.width < 8 || eb.height < 8 || eb.width >= vb.width * 0.6) return;
      if (e.nodeName !== "rect" && getComputedStyle(e).fill === "none") return;
      if (getComputedStyle(e).fill === "none" && getComputedStyle(e).stroke === "none") return;
      if (cx > eb.x - 1 && cx < eb.x + eb.width + 1 && cy > eb.y && cy < eb.y + eb.height) return;
      if (Math.min(bb.y + bb.height, eb.y + eb.height) - Math.max(bb.y, eb.y) < bb.height * 0.4) return;
      if (eb.x + eb.width <= cx) L = Math.max(L, eb.x + eb.width); else if (eb.x >= cx) R = Math.min(R, eb.x);
    });
    return { L, R };
  }

  function fit(svg) {
    const vb = svg.viewBox && svg.viewBox.baseVal; if (!vb || !vb.width) return;
    const W = svg.getBoundingClientRect().width; if (W < 40) return;
    const s = W / vb.width, stamp = String(Math.round(W / 8));
    if (svg.dataset.fit === stamp) return;
    svg.dataset.fit = stamp;
    const tmp = document.createElementNS(NS, "text"); svg.appendChild(tmp);
    const mw = (str, cls, size) => { tmp.setAttribute("class", cls); tmp.style.fontSize = size + "px"; tmp.textContent = str; return tmp.getComputedTextLength(); };
    const texts = [...svg.querySelectorAll("text")].filter(t => t !== tmp && !t.closest("defs") && t.textContent.trim());
    texts.forEach(restore);
    /* 1. mesures d'origine et case de chaque texte */
    const items = [];
    texts.forEach(t => {
      const o = origin(t); let bb; try { bb = t.getBBox(); } catch (e) { return; }
      if (!bb.width) return;
      const tx = xform(t), box = container(svg, t, bb, vb), cs = getComputedStyle(t);
      const b = num(cs.fontSize) || 12, anchor = cs.textAnchor || "start";
      const x0 = num(o.lines ? o.lines[0].x : o.x) || (anchor === "middle" ? bb.x + bb.width / 2 : anchor === "end" ? bb.x + bb.width : bb.x);
      let avail;
      if (box) avail = box.eb.width * (box.circ ? 0.8 : 1) - 10;
      else if (tx) avail = Infinity;
      else { const L = x0 - vb.x - 4, R = vb.x + vb.width - x0 - 4; avail = anchor === "middle" ? 2 * Math.min(L, R) : anchor === "end" ? L : R; }
      if (!tx) {
        const g = gaps(svg, t, bb, vb, box), L2 = isFinite(g.L) ? x0 - g.L - 6 : Infinity, R2 = isFinite(g.R) ? g.R - x0 - 6 : Infinity;
        const a2 = anchor === "middle" ? 2 * Math.min(L2, R2) : anchor === "end" ? L2 : R2;
        if (isFinite(a2)) avail = Math.min(avail, Math.max(a2, 40));
      }
      items.push({ t, o, bb, tx, box, b, anchor, x0, avail, cls: t.getAttribute("class") || "", src: o.lines ? o.lines.map(l => l.s.trim()) : [o.txt.replace(/\s+/g, " ").trim()], y0: num(o.y) });
    });
    /* 2. groupes : tous les textes d'une même case se partagent sa hauteur */
    const groups = new Map();
    items.forEach(it => { const k = it.box && it.box.eb.height < 120 ? it.box.el : it; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(it); });
    groups.forEach(g => {
      g.sort((a, c) => a.bb.y - c.bb.y);
      const box = g[0].box, maxH = box ? box.eb.height - 6 : Infinity, b0 = Math.max(...g.map(i => i.b));
      /* taille voulue : proche du texte des cours à l'écran, jamais plus de 1,25 × l'original */
      let u0 = box && box.eb.height < 120 ? Math.max(11.5 / s, Math.min(b0 * 1.25, 14.5 / s)) : Math.min(b0, Math.max(11.5 / s, 14.5 / s)); if (!box && s >= 1) u0 = Math.min(b0, 14.5 / s); const floor = Math.min(b0, 8.2 / s);
      let u = u0, lay;
      const layout = uu => g.map(it => {
        const ui = uu * it.b / b0, lines = [];
        it.src.forEach(sl => {
          if (!isFinite(it.avail) || mw(sl, it.cls, ui) <= it.avail || (sl.split(" ").length <= 2 && ui > it.b * 0.7)) { lines.push(sl); return; }
          let cur = "";
          sl.split(" ").forEach(w => { const tr = cur ? cur + " " + w : w; if (cur && mw(tr, it.cls, ui) > it.avail) { lines.push(cur); cur = w; } else cur = tr; });
          if (cur) lines.push(cur);
        });
        return { it, ui, lines, lh: ui * 1.22, wide: isFinite(it.avail) && lines.some(l => mw(l, it.cls, ui) > it.avail + 0.5) };
      });
      for (let k = 0; k < 16; k++) {
        lay = layout(u);
        const H = lay.reduce((a, l) => a + l.lines.length * l.lh, 0) + (lay.length - 1) * u * 0.35;
        if (!lay.some(l => l.wide) && H <= maxH) break;
        if (u <= floor * 0.62) break;
        u = Math.max(floor * 0.62, u * 0.93);
      }
      const total = lay.reduce((a, l) => a + l.lines.length * l.lh, 0) + (lay.length - 1) * u * 0.35;
      const changed = lay.some(l => l.lines.length !== l.it.src.length || l.lines.some((x, i) => x !== l.it.src[i]) || Math.abs(l.ui - l.it.b) > 0.05);
      if (!changed) { g.forEach(it => { if (!it.tx && !it.box) shiftIn(it.t, vb); }); return; }
      let yy = box && lay.length > 1 ? box.eb.y + (box.eb.height - total) / 2 : null;
      lay.forEach(l => {
        const { it } = l, t = it.t, n = l.lines.length, n0 = it.src.length;
        t.style.fontSize = l.ui + "px";
        let y;
        if (yy != null) { y = yy + l.lh * 0.8; yy += n * l.lh + u * 0.35; }
        else y = it.y0 - (n - n0) * l.lh / 2 + (l.ui - it.b) * 0.3;
        t.setAttribute("y", String(y)); t.textContent = "";
        l.lines.forEach((ln, i) => { const ts = document.createElementNS(NS, "tspan"); ts.setAttribute("x", String(it.x0)); ts.setAttribute("dy", i ? String(l.lh) : "0"); ts.textContent = ln; t.appendChild(ts); });
        if (!it.tx && !it.box) shiftIn(t, vb);
      });
    });
    tmp.remove();
    separate(svg, vb, items);
  }

  /* Déplace un texte (et ses lignes) de dx, dy. */
  function move(t, dx, dy) {
    const f = (e, a, d) => { if (d) e.setAttribute(a, String(num(e.getAttribute(a)) + d)); };
    f(t, "x", dx); f(t, "y", dy);
    kids(t).forEach(k => { if (k.hasAttribute("x")) f(k, "x", dx); if (k.hasAttribute("y")) f(k, "y", dy); });
  }
  /* Ramène un texte dans le cadre du schéma. */
  function shiftIn(t, vb) {
    let b; try { b = t.getBBox(); } catch (e) { return; }
    let dx = 0; if (b.x < vb.x + 3) dx = vb.x + 3 - b.x; else if (b.x + b.width > vb.x + vb.width - 3) dx = vb.x + vb.width - 3 - (b.x + b.width);
    if (dx) move(t, dx, 0);
  }
  /* Deux textes qui se touchent : celui du dessous descend, ou celui de droite se décale ; le cadre grandit au besoin. */
  function separate(svg, vb, items) {
    const free = items.filter(i => !i.tx && !i.box).map(i => i.t);
    let bottom = vb.y + vb.height;
    for (let pass = 0; pass < 4; pass++) {
      let moved = false; const bbs = free.map(t => { let b; try { b = t.getBBox(); } catch (e) { b = null; } return b; });
      for (let i = 0; i < free.length; i++) for (let j = i + 1; j < free.length; j++) {
        const a = bbs[i], c = bbs[j]; if (!a || !c) continue;
        const ox = Math.min(a.x + a.width, c.x + c.width) - Math.max(a.x, c.x), oy = Math.min(a.y + a.height, c.y + c.height) - Math.max(a.y, c.y);
        if (ox <= 1.5 || oy <= 2.5) continue;
        const lo = a.y <= c.y ? j : i, hi = lo === j ? i : j, B = bbs[lo], narrow = Math.min(a.width, c.width);
        if (ox > narrow * 0.5) { move(free[lo], 0, oy + 1.5); bbs[lo] = null; moved = true; }
        else { const right = a.x <= c.x ? j : i; move(free[right], ox + 3, 0); shiftIn(free[right], vb); bbs[right] = null; moved = true; }
        void B; void hi;
      }
      if (!moved) break;
    }
    free.forEach(t => { try { const b = t.getBBox(); bottom = Math.max(bottom, b.y + b.height + 4); } catch (e) { } });
    if (bottom > vb.y + vb.height + 0.5) svg.setAttribute("viewBox", [vb.x, vb.y, vb.width, bottom - vb.y].join(" "));
  }

  /* Pour les tests : liste des problèmes restants dans un schéma (hors cadre, hors case, chevauchement). */
  function audit(svg) {
    const vb = svg.viewBox.baseVal, out = [];
    const ts = [...svg.querySelectorAll("text")].filter(t => t.textContent.trim() && t.getClientRects().length && !t.closest("defs"));
    const bbs = ts.map(t => ({ t, bb: t.getBBox(), tx: xform(t), s: t.textContent.trim().slice(0, 30) }));
    bbs.forEach(o => {
      const b = o.bb;
      if (!o.tx && (b.x < vb.x - 1 || b.y < vb.y - 1 || b.x + b.width > vb.x + vb.width + 1 || b.y + b.height > vb.y + vb.height + 1)) out.push("hors cadre : " + o.s);
      const bx = container(svg, o.t, b, vb);
      if (bx) { const e = bx.eb; if (b.x < e.x - 1 || b.x + b.width > e.x + e.width + 1 || b.y < e.y - 1 || b.y + b.height > e.y + e.height + 1) out.push("déborde de sa case : " + o.s); }
    });
    for (let i = 0; i < bbs.length; i++) for (let j = i + 1; j < bbs.length; j++) {
      if (bbs[i].tx !== bbs[j].tx) continue;
      const a = bbs[i].bb, c = bbs[j].bb, ox = Math.min(a.x + a.width, c.x + c.width) - Math.max(a.x, c.x), oy = Math.min(a.y + a.height, c.y + c.height) - Math.max(a.y, c.y);
      if (ox > 2 && oy > 3) out.push("chevauchement : " + bbs[i].s + " / " + bbs[j].s);
    }
    return out;
  }

  const run = () => { if (document.hidden) return; document.querySelectorAll(SEL).forEach(svg => { try { fit(svg); } catch (e) { } }); };
  AA.schemas = { fit, audit, run };
  setInterval(run, 450);
  addEventListener("resize", () => setTimeout(run, 120));
})();
