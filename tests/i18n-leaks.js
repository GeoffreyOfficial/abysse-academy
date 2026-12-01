/* Détecte du français dans un texte censé être en anglais (heuristique : accents et mots-outils). */
"use strict";
const ALLOWED = /Français|Abysse|Ardoise|FFESSM|ANMP|Fédération|École|Éducation|Guide de palanquée|RIFAP|MN90|Haldane|Unbounded|Figtree|Mariotte|Bouée/gi;
const STOP = new Set("le la les des du et est pour tu ton ta tes une dans sur avec qui que pas cette aux par vous votre nous sont ou où mais comme tout tous ce ces il elle ils vos mon mes notre son sa ses au aucun aucune sans après avant alors donc plus moins très être avoir fait faire peut peuvent doit dois dit si ni".split(" "));
const AMBIG = new Set("plus ou si ni son sa ses mon ma est sont tout fait pas sur par au dit moins comme ce".split(" "));
const frLeaks = text => String(text).split(/\n+/).map(s => s.trim()).filter(Boolean).filter(line => {
  const l = line.replace(ALLOWED, " ");
  if (/[éèêëàâùûôîïçœÉÈÀÇ]/.test(l)) return true;
  const w = l.toLowerCase().match(/[a-zà-ÿ’']+/g) || [];
  const hits = w.filter(x => STOP.has(x) && !AMBIG.has(x)).length;
  return hits >= 2 || (hits >= 1 && w.length <= 3 && w.some(x => ["le", "la", "les", "des", "du", "une", "pour", "avec", "dans"].includes(x)));
});
module.exports = { frLeaks };
