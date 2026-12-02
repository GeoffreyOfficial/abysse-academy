/* Abysse Academy 2.17 : mise en scène des aventures (réglages scène par scène).
   s.stage.z : décor par défaut des scènes en surface ; n.st : champs lus par AA.dir.spec
   (z, who, add, a, ev, ok, fx, props, cr, boss, cap, say, far, lie). */
(function () {
  "use strict";
  const C = window.AA.content;
  const S = (id, stage, nodes) => {
    const s = C.storyById[id]; if (!s) return;
    if (stage) s.stage = Object.assign({}, s.stage || {}, stage);
    Object.entries(nodes || {}).forEach(([k, st]) => { if (s.nodes[k]) s.nodes[k].st = Object.assign({}, s.nodes[k].st || {}, st); });
    delete s._dir;
  };

  /* Malaise au port : Didier sous oxygène, sur le quai. */
  S("rifap-port", { z: "quay" }, {
    r1: { ev: { k: "unwell", who: "didier" }, a: { didier: "sit" } },
    r2: { lie: "didier", props: ["o2"] },
    r3: { lie: "didier", props: ["o2"] },
    r4: { lie: "didier", props: ["o2", "phone"] },
    r5: { lie: "didier", props: ["o2"] },
    r6: { lie: "didier", props: ["o2"], ev: { k: "limp", who: "didier" } },
    r7: { lie: "didier", props: ["o2", "rescue"] },
  });

  /* Alerte au récif : le plongeur inconnu, d'abord au loin, puis à bord. */
  const VIC = { vic: { get name() { return AA.L("Le plongeur", "The diver"); }, place: "water" } };
  S("recif", { z: "deck" }, {
    r1: { add: VIC, far: { k: "vic", p: "limp" }, ev: { k: "limp", who: "vic" } },
    r2: { add: VIC, who: ["me", "lou", "vic"], lie: "vic", ev: { k: "limp", who: "vic" } },
    r3: { add: VIC, who: ["me", "lou", "vic"], lie: "vic", props: ["o2", "phone"] },
    r4: { add: VIC, who: ["me", "lou", "vic"], lie: "vic", props: ["o2"] },
    r5: { add: VIC, who: ["me", "lou", "vic"], lie: "vic", props: ["o2", "heli"] },
  });

  /* Directeur de plongée d'un jour. */
  S("n2-dp", { z: "deck" }, {
    p4a: { who: ["me", "nadia", "bastien"], ev: { k: "lost", who: "lou" }, cap: "Lou et Max manquent à l’appel" },
    p5a: { who: ["me", "nadia", "bastien"], far: { k: "lou", p: "surf" }, props: ["para"], ev: { k: "lost", who: "lou" } },
    p4b: { z: "surf", ev: { k: "breath", who: "jade" } },
    p5b: { a: { jade: "sit" }, ev: { k: "unwell", who: "jade" } },
    p5bx: { lie: "jade", props: ["o2"], ev: { k: "unwell", who: "jade" } },
  });

  /* Nitrox sur l'épave : l'analyse du mélange se fait au club. */
  S("nx-epave", null, { x1: { z: "club" }, x2: { z: "club", ev: { k: "calc", who: "me" }, cap: "Analyseur : 33 % d’oxygène" }, x3: { z: "club", ev: { k: "calc", who: "me" } } });
})();
