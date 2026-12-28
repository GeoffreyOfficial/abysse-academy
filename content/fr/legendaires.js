/* Abysse Academy · contenu FR · Créatures légendaires (événement très rare)
   Elles traversent le fond d'écran de temps en temps (js/views/legendaires.js) ;
   les toucher donne un trophée et les installe dans l'aquarium. Aucune condition
   de progression : test { k: "legend", id } n'est vrai qu'une fois touchée.
   shape : dessin détaillé de js/ui/legendaires-dessins.js. big : taille dans l'aquarium.
   w : poids de tirage (plus petit = plus rare). */
AA.content.addCreatures([
  { id: "kraken", name: "Kraken", shape: "kraken", big: 1.9, w: 1, legend: 1, test: { k: "legend", id: "kraken" }, how: "Le toucher quand il passe (très rare)", fact: "Monstre des légendes nordiques, qui entraînait les navires par le fond. Il est sans doute né de récits de calmars géants. Aucun kraken n’a jamais été filmé : celui-ci n’existe que dans les histoires, et dans ton aquarium." },
  { id: "requin-blanc", name: "Grand requin blanc", shape: "requin", big: 1.7, w: 3, legend: 1, test: { k: "legend", id: "requin-blanc" }, how: "Le toucher quand il passe (très rare)", fact: "Jusqu’à 6 m de long et plus d’une tonne. Il détecte les moindres champs électriques grâce à des pores sous le museau. Très rare en Méditerranée, il est protégé : on ne le rencontre presque jamais, encore moins en plongée." },
  { id: "baleine-bosse", name: "Baleine à bosse", shape: "baleine", big: 2.1, w: 3, legend: 1, test: { k: "legend", id: "baleine-bosse" }, how: "La toucher quand elle passe (très rare)", fact: "Jusqu’à 16 m et 30 tonnes. Les mâles chantent des airs qui portent à des dizaines de kilomètres, et elle saute parfois hors de l’eau. Elle se nourrit de krill et de petits poissons, sans jamais attaquer un plongeur." },
  { id: "calmar-geant", name: "Calmar géant", shape: "calmar", big: 1.6, w: 2, legend: 1, test: { k: "legend", id: "calmar-geant" }, how: "Le toucher quand il passe (très rare)", fact: "Ses yeux, jusqu’à 27 cm, sont les plus grands du règne animal. Il vit entre 300 et 1 000 m et n’a été filmé vivant qu’en 2012. Une bonne part de la légende du kraken vient de lui." }
]);
AA.content.addBadges([
  { id: "lg-kraken", icon: "trophy", name: "Face au Kraken", desc: "Toucher le Kraken quand il traverse l’écran", test: { k: "legend", id: "kraken" } },
  { id: "lg-requin-blanc", icon: "trophy", name: "Nez à nez avec le grand blanc", desc: "Toucher le grand requin blanc quand il passe", test: { k: "legend", id: "requin-blanc" } },
  { id: "lg-baleine-bosse", icon: "trophy", name: "Le chant de la baleine", desc: "Toucher la baleine à bosse quand elle passe", test: { k: "legend", id: "baleine-bosse" } },
  { id: "lg-calmar-geant", icon: "trophy", name: "Le calmar que personne ne voit", desc: "Toucher le calmar géant quand il passe", test: { k: "legend", id: "calmar-geant" } },
  { id: "lg-tous", icon: "crown", name: "Légende des abysses", desc: "Rencontrer les 4 créatures légendaires", test: { k: "legend", n: 4 } }
]);
