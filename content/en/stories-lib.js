/* Abysse Academy · EN content · adventure helpers.
   AA.content.storyEN(id, head, nodes) patches an adventure (by id) with English text.
   n(scene, text, q, [[choice, explanation, say?], …], extra?) builds a node patch (null = leave the French as is). */
(function () {
  const C = AA.content;
  C.storyEN = (id, head, nodes) => C.over("stories", { [id]: Object.assign({}, head, { nodes }) });
  C.n = (scene, text, q, ch, extra) => {
    const o = {}; if (scene != null) o.scene = scene; if (text != null) o.text = text; if (q != null) o.q = q;
    if (ch) o.choices = ch.map(c => { const x = { t: c[0], e: c[1] }; if (c[2] != null) x.say = c[2]; return x; });
    return Object.assign(o, extra || {});
  };
  C.fin = (title, text, learn, extra) => Object.assign({ title, text }, learn ? { learn } : {}, extra || {});
})();
