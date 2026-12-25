/* Abysse Academy 2.55.2 · APNÉE · trophées et quête dédiés (affichés seulement en apnée : champ univers).
   Conditions déclaratives, voir content/fr/progress.js. */
(function () {
  "use strict";
  const C = AA.content;
  const W = (w, n, min) => ({ k: "worldStars", w, n: n || "all", min });
  const B = [
    { id: "ap-t-init", icon: "wave", name: "Première respiration", desc: "Un premier cours d’Initiation réussi à 50 % ou plus", test: W("ap-init", 1) },
    { id: "ap-t-init-all", icon: "lungs", name: "À l’aise en bassin", desc: "Tous les cours d’Initiation réussis à 50 % ou plus", test: W("ap-init") },
    { id: "ap-t-a1", icon: "heart", name: "Réflexe d’immersion", desc: "Tous les cours A1 réussis à 50 % ou plus", test: W("ap-a1") },
    { id: "ap-t-a2", icon: "dive", name: "Apnéiste autonome", desc: "Tous les cours A2 réussis à 50 % ou plus", test: W("ap-a2") },
    { id: "ap-t-rifaa", icon: "buoy", name: "Secouriste d’apnée", desc: "Tous les cours RIFAA réussis à 50 % ou plus", test: W("ap-rifaa") },
    { id: "ap-t-a3", icon: "compass", name: "Cap sur 20 m", desc: "Tous les cours A3 réussis à 50 % ou plus", test: W("ap-a3") },
    { id: "ap-t-a4", icon: "trophy", name: "Le grand bleu", desc: "Tous les cours A4 réussis à 50 % ou plus", test: W("ap-a4") },
    { id: "ap-t-gold1", icon: "star", name: "A1 sans faute", desc: "Tous les cours A1 réussis à 100 %", test: W("ap-a1", "all", 3) },
    { id: "ap-t-gold2", icon: "star", name: "A2 sans faute", desc: "Tous les cours A2 réussis à 100 %", test: W("ap-a2", "all", 3) },
    { id: "ap-t-goldr", icon: "star", name: "RIFAA sans faute", desc: "Tous les cours RIFAA réussis à 100 %", test: W("ap-rifaa", "all", 3) },
    { id: "ap-t-gold4", icon: "star", name: "A4 sans faute", desc: "Tous les cours A4 réussis à 100 %", test: W("ap-a4", "all", 3) },
    { id: "ap-b-init", icon: "swords", name: "La Méduse paisible", desc: "Vaincre le boss de l’Initiation", test: { k: "boss", w: "ap-init" } },
    { id: "ap-b-a1", icon: "swords", name: "La Tortue de la baie", desc: "Vaincre le boss de l’A1", test: { k: "boss", w: "ap-a1" } },
    { id: "ap-b-a2", icon: "swords", name: "La Raie du tombant", desc: "Vaincre le boss de l’A2", test: { k: "boss", w: "ap-a2" } },
    { id: "ap-b-rifaa", icon: "swords", name: "La Murène des récifs", desc: "Vaincre le boss du RIFAA", test: { k: "boss", w: "ap-rifaa" } },
    { id: "ap-b-a3", icon: "swords", name: "Le Thon rouge", desc: "Vaincre le boss de l’A3", test: { k: "boss", w: "ap-a3" } },
    { id: "ap-b-a4", icon: "swords", name: "Le Géant du grand bleu", desc: "Vaincre le boss de l’A4", test: { k: "boss", w: "ap-a4" } },
    { id: "ap-s-souffle", icon: "lungs", name: "Souffle maîtrisé", desc: "3 étoiles sur « Respirer et se détendre »", test: { k: "stars", m: "ap-respirer", n: 3 } },
    { id: "ap-s-oreilles", icon: "sound", name: "Équilibriste", desc: "3 étoiles sur « Équilibrer oreilles et masque »", test: { k: "stars", m: "ap-oreilles", n: 3 } },
    { id: "ap-s-binome", icon: "users", name: "Binôme en or", desc: "3 étoiles sur « Le binôme et le protocole de surface »", test: { k: "stars", m: "ap-binome", n: 3 } },
    { id: "ap-s-lest", icon: "scale", name: "Maître du lest", desc: "3 étoiles sur « Flottabilité et lestage »", test: { k: "stars", m: "ap-flotte", n: 3 } },
    { id: "ap-s-syncope", icon: "o2", name: "Sang-froid", desc: "3 étoiles sur « Le besoin de respirer et la syncope »", test: { k: "stars", m: "ap-hypo", n: 3 } },
    { id: "ap-s-btt", icon: "shield", name: "Gestes qui sauvent", desc: "3 étoiles sur « Réagir à une syncope en apnée »", test: { k: "stars", m: "ap-rifaa-syncope", n: 3 } },
    { id: "ap-s-frenzel", icon: "sound", name: "Frenzel au point", desc: "3 étoiles sur « L’équilibrage avancé : Frenzel »", test: { k: "stars", m: "ap-frenzel", n: 3 } },
    { id: "ap-s-profond", icon: "gauge", name: "Profondeur maîtrisée", desc: "3 étoiles sur « La profondeur et ton corps »", test: { k: "stars", m: "ap-profondeur", n: 3 } },
    { id: "ap-s-resp", icon: "flag", name: "Responsable de séance", desc: "3 étoiles sur « Organiser une séance profonde »", test: { k: "stars", m: "ap-planif", n: 3 } },
    { id: "ap-s-mental", icon: "brain", name: "Mental d’acier", desc: "3 étoiles sur « Le mental de l’apnéiste »", test: { k: "stars", m: "ap-mental", n: 3 } },
    { id: "ap-q1", icon: "flag", name: "Quête apnée terminée", desc: "Finir la quête « De l’Initiation au grand bleu »", test: { k: "chapter", id: "ap-q1" } }
  ].map(b => Object.assign({ univers: "apnee" }, b));
  C.addBadges(B);

  C.addChapters([
    { id: "ap-q1", univers: "apnee", title: "Quête · De l’Initiation au grand bleu", desc: "Progresse d’un niveau d’apnée à l’autre, avec le RIFAA en chemin.", color: "--world-n1", steps: [
      { t: "Tous les cours d’Initiation à 50 % ou plus", test: W("ap-init"), xp: 40 },
      { t: "Tous les cours A1 à 50 % ou plus", test: W("ap-a1"), xp: 60 },
      { t: "Vaincre La Tortue de la baie", test: { k: "boss", w: "ap-a1" }, xp: 60 },
      { t: "Tous les cours A2 à 50 % ou plus", test: W("ap-a2"), xp: 80 },
      { t: "Tous les cours RIFAA à 50 % ou plus", test: W("ap-rifaa"), xp: 80 },
      { t: "Tous les cours A3 à 50 % ou plus", test: W("ap-a3"), xp: 100 },
      { t: "Tous les cours A4 à 50 % ou plus", test: W("ap-a4"), xp: 120 }] }
  ]);
})();
