/* Abysse Academy · EN content · Legendary creatures (very rare event), overlay by id */
(function () {
  const O = AA.content.over;
  O("creatures", {
    kraken: { name: "Kraken", how: "Touch it when it swims by (very rare)", fact: "A monster of Nordic legend that dragged ships to the bottom. It was probably born from tales of giant squid. No kraken has ever been filmed: this one lives only in stories, and in your aquarium." },
    "requin-blanc": { name: "Great white shark", how: "Touch it when it swims by (very rare)", fact: "Up to 6 m long and over a tonne. It senses the faintest electric fields through pores under its snout. Very rare in the Mediterranean and protected: you almost never meet one, let alone while diving." },
    "baleine-bosse": { name: "Humpback whale", how: "Touch her when she swims by (very rare)", fact: "Up to 16 m and 30 tonnes. Males sing songs that carry for tens of kilometres, and she sometimes leaps out of the water. She feeds on krill and small fish and never attacks a diver." },
    "calmar-geant": { name: "Giant squid", how: "Touch it when it swims by (very rare)", fact: "Its eyes, up to 27 cm, are the largest in the animal kingdom. It lives between 300 and 1,000 m deep and was only filmed alive in 2012. Much of the kraken legend comes from it." }
  });
  O("badges", {
    "lg-kraken": { name: "Facing the Kraken", desc: "Touch the Kraken when it crosses the screen" },
    "lg-requin-blanc": { name: "Nose to nose with the great white", desc: "Touch the great white shark when it swims by" },
    "lg-baleine-bosse": { name: "The whale's song", desc: "Touch the humpback whale when she swims by" },
    "lg-calmar-geant": { name: "The squid nobody sees", desc: "Touch the giant squid when it swims by" },
    "lg-tous": { name: "Legend of the abyss", desc: "Meet the 4 legendary creatures" }
  });
})();
