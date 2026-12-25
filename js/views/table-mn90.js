/* Abysse Academy · la table MN90 sous les yeux
   Affiche la table (données : content/fr/table-mn90.js) dans les questions de méthode des tables
   et dans l'atelier des plongées successives (signalement #21). */
(function () {
  const u = AA.u, t = (k, v) => AA.t(k, v);
  const GENS = ["ligne", "remontee", "consec"];
  const ASK = /(quelle (ligne|case) (de la table )?(lis|dans la table)|which (row|line|box) .*table)/i;
  const M = (AA.mn90 = AA.mn90 || {});
  const nums = s => String(s).split(" ").map(Number);
  const depths = () => M.depths();
  const box = (title, body, open) => `<details class="mn90"${open ? " open" : ""}><summary>${title}</summary>${body}</details>`;
  const main = () => {
    const stops = [15, 12, 9, 6, 3];
    return `<label class="mn90-jump"><span>${t("mn90.jump")}</span><select data-mn90-jump>${depths().map(d => `<option value="${d}">${d} m</option>`).join("")}</select></label>
      <div class="mn90-scroll" tabindex="0"><table><thead><tr><th>${t("mn90.time")}</th>${stops.map(s => `<th>${s} m</th>`).join("")}<th>DTR</th><th>GPS</th></tr></thead>
      ${depths().map(d => `<tbody data-d="${d}"><tr class="mn90-depth"><th colspan="8">${d} m</th></tr>${M.rows(d).map(r => `<tr><td>${M.hm(r.t)}</td>${stops.map(s => `<td>${r.p[s] || "·"}</td>`).join("")}<td>${r.dtr}</td><td>${r.gps}</td></tr>`).join("")}</tbody>`).join("")}</table></div>`;
  };
  const grid = (head, cols, rows) => `<div class="mn90-scroll" tabindex="0"><table class="mn90-wide"><thead><tr><th>${head}</th>${cols.map(c => `<th>${c}</th>`).join("")}</tr></thead>
    <tbody>${rows.map(([name, v]) => `<tr><th>${name}</th>${cols.map((c, i) => `<td>${v[i] !== undefined ? v[i] : "·"}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  M.html = () => box(t("mn90.title"), main(), true);
  M.htmlSucc = () => {
    const D = AA.MN90;
    return M.html()
      + box(t("mn90.n2"), grid("GPS", D.intervalles.map(M.hm), Object.keys(D.azote).map(g => [g, nums(D.azote[g]).map(M.n2txt)])))
      + box(t("mn90.maj"), grid("N₂", D.profondeurs.map(p => p + " m"), Object.keys(D.majoration).map(Number).sort((a, b) => a - b).map(k => [M.n2txt(k), nums(D.majoration[k])])));
  };
  M.wants = q => !!(q && (GENS.includes(q.gen) || q.table === "mn90" || ASK.test(q.q || "")));
  M.forQuestion = q => M.wants(q) ? M.html() : "";

  /* Faire défiler la table ne doit pas être pris pour un balayage (question suivante). */
  ["pointerdown", "touchstart"].forEach(ev => document.addEventListener(ev, e => { if (e.target.closest && e.target.closest(".mn90")) e.stopPropagation(); }, true));
  document.addEventListener("change", e => {
    const s = e.target.closest && e.target.closest("[data-mn90-jump]"); if (!s) return;
    const wrap = s.closest(".mn90"), sc = wrap.querySelector(".mn90-scroll"), tb = sc.querySelector(`tbody[data-d="${s.value}"]`);
    sc.scrollTop += tb.getBoundingClientRect().top - sc.getBoundingClientRect().top - sc.querySelector("thead").offsetHeight;
  });
})();
