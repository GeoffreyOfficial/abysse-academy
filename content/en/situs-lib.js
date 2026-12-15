/* Abysse Academy · EN content · helper for the animated situations.
   situ(id, title, ctx, marks, steps, retenir, defi) with steps = [[heading, text, why|null, [[label, value?], …]?], …]
   (the hud entries follow the French order; the structure, timings and numbers stay those of the French situation). */
AA.content.situEN = (id, title, ctx, marks, steps, retenir, defi) => {
  const C = AA.content, d = C.situById[id]; if (!d) return;
  const x = { title, ctx, retenir, defi };
  if (marks) x.marks = marks.map(l => ({ l }));
  x.steps = steps.map((s, i) => {
    const o = { h: s[0], p: s[1] }; if (s[2]) o.why = s[2];
    if (s[3]) o.hud = s[3].map((e, j) => { const orig = ((d.steps[i] || {}).hud || [])[j]; if (e == null) return null; if (Array.isArray(orig)) return e; const r = { l: e[0] }; if (e[1] != null) r.txt = e[1]; return r; });
    return o;
  });
  C.transSitu(id, x);
};

/* Mixed questions (cross-course): mixEN(id, question, choices, explanation) ; choices = single-answer options or the options of a multi-answer question (null = unchanged). */
AA.content.mixEN = (id, q, ch, e) => {
  const C = AA.content, m = (C.mix || []).find(x => x.id === id); if (!m) return;
  const x = { q, e }; if (ch) x[m.type === "multi" ? "opts" : "c"] = ch;
  C.merge(m, x);
};
