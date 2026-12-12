/* =====================================================================
   Abysse Academy · Vrai ou faux : transformer un QCM en affirmation
   AA.vf.ok(q)        le QCM se prête-t-il à un « vrai ou faux » ?
   AA.vf.say(q, i)    l'affirmation qui propose le choix i (toujours une
                      phrase affirmative, jamais une question ouverte)
   Trois formes, de la plus naturelle à la plus sûre :
   1. un modèle écrit à la main dans la question (champ `vfModele`, avec « {} »
      à la place du choix proposé) ;
   2. la phrase à compléter (« … ») : le choix la complète ;
   3. toute autre question : « À la question « … ? », la bonne réponse est « … ». »
   La vérité de l'affirmation vient du QCM : bonne réponse = vrai.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, VF = (AA.vf = {});
  const NOVF = /parmi|lequel|laquelle|lesquel|quelle affirmation|toutes|aucune|faux|vrai|n[’']est pas|ne .{1,30} pas|sauf|inexact|intrus|ordre/i;
  const BAD_CHOICE = /toutes|aucune|les deux|ci-dessus/i;
  const end = s => (/[.!?»)\]]$/.test(s) ? s : s + ".");
  /* Un choix qui commence par une majuscule (« Je suis essoufflé ») reste entre guillemets ; un sigle ou un nombre se lit tel quel. */
  const join = (stem, c) => (/^[A-ZÀ-Ý][a-zà-ÿ’']/.test(c) && !/^(Pp|Pa)\b/.test(c) ? stem + " « " + c + " »." : stem + " " + end(c));
  const inner = s => s.replace(/«\s?/g, "“").replace(/\s?»/g, "”");
  const complement = q => /…\s*$/.test(q);
  /* Questions courtes de la forme « Pp O₂ de l’air à 40 m ? » → « La Pp O₂ de l’air à 40 m vaut 1,05 bar. » */
  const PPO2 = /^(Pp [ON]₂) ((?:de |d’|du ).+? à \d+(?:,\d+)? m)(?: environ)? ?\?$/;
  VF.ok = q => !!(q && !q.gen && !q.calc && !q.proc && !q.card && q.type !== "multi" && Array.isArray(q.c) && q.c.length >= 3 && !NOVF.test(q.q) && !q.c.some(c => BAD_CHOICE.test(c)));
  VF.say = (q, i) => {
    const c = String(q.c[i]).trim(), s = String(q.q).trim();
    if (q.vfModele) return q.vfModele.replace("{}", c);
    if (complement(s)) return join(s.replace(/\s*…\s*$/, ""), c);
    const p = s.match(PPO2);
    if (p) return "La " + p[1] + " " + p[2] + " vaut " + end(c.replace(/^≈\s*/, "environ "));
    return "À la question « " + inner(s.replace(/\s*\?\s*$/, "")) + " ? », la bonne réponse est « " + c.replace(/[.]$/, "") + " ».";
  };
  /* Reste vrai si le QCM est corrigé plus tard : jamais de « ? » dans une affirmation. */
  VF.isStatement = s => !/\?\s*$/.test(s) && !/^\s*(quel|quelle|quels|quelles|combien|pourquoi|comment|où|qui|que|dans quel)/i.test(s);
})();
