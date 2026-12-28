/* Abysse Academy · EN content · Wildlife and flora, aquarium creatures, game badges (overlay by id) */
(function () {
  const O = AA.content.over;
  const F = {
    posidonie: ["Posidonia", "posidonias?|neptune grass|seagrass", "Flowering plant (not an alga) that forms the Mediterranean seagrass meadows. Protected: fish nursery, oxygen, stabilised seabed. Never anchor in it."],
    gorgone: ["Purple gorgonian", "(?:red |purple )?gorgonians?|sea fans?", "A colony of animals (polyps), not a plant. Fixed on the walls, it grows a few centimetres a year: one fin kick breaks it."],
    "gorgone-jaune": ["Yellow gorgonian", "yellow gorgonians?|yellow sea fans?", "Smaller and more flexible than the purple gorgonian, equally fragile: keep your fins away from it."],
    merou: ["Dusky grouper", "(?:dusky |brown )?groupers?", "Big, curious fish of rocky crevices, protected on French coasts: that is why we see it again. Observe it without chasing it."],
    nacre: ["Noble pen shell", "(?:noble )?pen shells?|fan mussels?", "The largest shell in the Mediterranean (up to 1 m), planted in the seagrass. Protected, decimated by a disease since 2016: do not touch it."],
    rascasse: ["Brown scorpionfish", "scorpionfish|scorpion fish|rascasses?", "Motionless and camouflaged on the rocks. Its dorsal spines are venomous: intense pain. The venom does not withstand heat."],
    chapon: ["Large red scorpionfish", "large red scorpionfish|red scorpionfish|chapons?", "The biggest of the scorpionfish, red, often deeper. Same venomous spines: look, don't touch."],
    vive: ["Greater weever", "weever fish|weevers?|greater weevers?", "Buried in the sand with only the eyes showing. Venomous spines on the back and gill covers: a very painful sting, soak in very hot water without burning yourself."],
    pelagie: ["Mauve stinger (jellyfish)", "mauve stingers?|pelagia|jellyfish", "The most common stinging jellyfish in the Mediterranean, purple and luminous at night. Its filaments sting even when detached: don't rub, rinse with sea water."],
    oursin: ["Purple sea urchin", "(?:purple |edible )?sea urchins?|urchins?", "Algae grazer of shallow rocks. Its spines break off in the skin: watch your hands and knees when you settle."],
    "oursin-noir": ["Black sea urchin", "black sea urchins?|black urchins?", "Black and shiny, on wave-beaten rocks near the surface. Short, hard spines: avoid leaning on it."],
    murene: ["Moray eel", "moray(?: eels?)?|morays", "Lives in a hole, mouth open to breathe (it is not a threat). It bites if you put your hand in its hole."],
    poulpe: ["Octopus", "octopus(?:es)?|octopi", "Changes colour and texture in an instant. Spot it by its hole ringed with empty shells. Be patient: it puts out one arm, then two."],
    datte: ["Date mussel", "date mussels?|date shells?", "A shell that bores into rock. Harvesting it destroys rocky seabed: fishing and sale are forbidden."],
    corail: ["Red coral", "red corals?", "Small red branches with white polyps, in the shade of caves and overhangs. Very slow growth, regulated harvesting."],
    anemone: ["Green anemone", "(?:green |snakelocks )?anemones?|sea anemones?", "Its green tentacles with purple tips sting (stinging cells). Look without touching."],
    parazoanthus: ["Yellow encrusting anemone", "yellow encrusting anemones?|encrusting anemones?|yellow cluster anemones?", "A carpet of small yellow polyps on shaded walls, often beside gorgonians. Very fragile to rubbing."],
    congre: ["Conger eel", "conger(?: eels?)?", "Large grey snake-like fish with no scales, found on wrecks and in crevices. It comes out mostly at night."],
    seiche: ["Cuttlefish", "cuttlefish|cuttlefishes", "Cephalopod with a skirt-like fin that changes colour. It lays its clusters of black eggs in the seagrass in spring."],
    hippocampe: ["Spotted seahorse", "seahorses?", "Hangs on to the seagrass by its tail. The male carries the eggs. Rare and fragile: don't move it for a photo."],
    girelle: ["Mediterranean rainbow wrasse", "rainbow wrasses?|wrasses?|girelles?", "Small colourful fish, very common and curious, that follows divers. It sleeps buried in the sand at night."],
    castagnole: ["Damselfish", "damselfish(?:es)?|castagnoles?", "Small brown-black fish in schools in front of the walls. The young are electric blue."],
    sar: ["White seabream", "(?:white |common )?seabreams?|sargo|sars?", "Silver fish with dark vertical bands, in schools around rocks and wrecks."],
    saupe: ["Salema", "salemas?|saupes?", "Schools of yellow-striped fish that graze on the Posidonia seagrass."],
    corb: ["Brown meagre", "meagres?|corbs?", "Golden-brown fish with black-edged fins that hides in crevices. Protected (fishing banned) in France."],
    denti: ["Common dentex", "dentex(?:es)?|dentis?", "Silver predator of the open sea, often in open water along the walls and the shoals."],
    barracuda: ["Barracuda", "barracudas?", "In motionless schools in open water over the shoals. Impressive but harmless to divers."],
    pastenague: ["Stingray", "stingrays?|common stingrays?", "Ray lying on the sand, with a venomous barb on its tail. Don't corner it and don't pass right over it close to the bottom."],
    torpille: ["Marbled electric ray", "electric rays?|torpedo rays?|marbled electric rays?", "Round ray buried in the sand, able to give an electric shock. Don't touch it."],
    tortue: ["Loggerhead turtle", "(?:loggerhead )?(?:sea )?turtles?", "The most frequent sea turtle in the Mediterranean. Protected: don't touch it, don't chase it."],
    dauphin: ["Bottlenose dolphin", "(?:bottlenose )?dolphins?", "Protected mammal: at the surface the boat slows down; in the water, don't try to touch or follow it."],
    etoile: ["Red starfish", "(?:red )?starfish(?:es)?|sea stars?", "Bright red starfish of rocky seabeds and seagrass. Leave it where it is."],
    flabelline: ["Flabellina", "flabellinas?|nudibranchs?|sea slugs?", "Small purple sea slug (a nudibranch) that feeds on hydroids. It takes a watchful eye and good buoyancy control."],
    langouste: ["Spiny lobster", "(?:spiny )?lobsters?|langoustes?", "Crustacean with long antennae, hidden in crevices by day. Comes out at night."],
    araignee: ["Spider crab", "spider crabs?", "Big crab with long legs, often covered in algae for camouflage."],
    laminaire: ["Kelp", "kelps?|laminaria", "Large brown alga of the Channel and Atlantic coasts, in forests where fish and crustaceans shelter."]
  };
  const f = {}; for (const id in F) f[id] = { n: F[id][0], re: F[id][1], d: F[id][2] };
  O("faune", f);

  const K = {
    castagnole: ["Damselfish", "Finish a first topic", "Always in small groups above the rocks. The young are electric blue, the adults dark brown."],
    girelle: ["Rainbow wrasse", "Read 3 courses", "It can change sex and colours during its life. At night it buries itself in the sand to sleep."],
    saupe: ["Salema", "Combo ×5", "A grazing fish: it eats algae in tight schools. Spot its fine golden lines."],
    oblade: ["Saddled seabream", "Review 30 flashcards", "The black spot at the tip of its tail gives it away. It often swims in open water, near the surface."],
    sar: ["White seabream", "3 days in a row", "Dark vertical bands and a spot near the tail. Curious, it sometimes follows divers who stir up the sand."],
    etoile: ["Red starfish", "Read 2 “Go deeper” parts", "It can regrow a lost arm. It moves using hundreds of tiny feet under its body."],
    flabelline: ["Flabellina", "3 stars on Pressure", "A purple sea slug. Some of its cousins keep the stinging cells of the prey they eat to defend themselves."],
    hippocampe: ["Seahorse", "1 star on 4 N2 topics", "The male carries the eggs in a belly pouch until they hatch. It holds on to the seagrass with its tail."],
    rascasse: ["Scorpionfish", "Catch up 5 mistakes", "Master of camouflage, motionless on the rock. Its spines are venomous: look, don't touch."],
    poulpe: ["Octopus", "Do 3 daily sessions", "Three hearts, bluish blood, and skin that changes colour and texture in a split second."],
    pelagie: ["Mauve stinger", "8 correct answers in breath-hold", "A stinging jellyfish, common in some summers. It can glow in the dark when disturbed."],
    murene: ["Moray eel", "Pass all the scenarios", "It opens and closes its mouth to pass water over its gills: that is not a threat. Still keep your fingers away from its hole."],
    corb: ["Brown meagre", "Finish 3 “5 minutes” sessions", "It makes sounds by vibrating its swim bladder. A fragile species, protected in France by a fishing moratorium."],
    girellepaon: ["Ornate wrasse", "Open 10 glossary words", "Bright tropical-reef colours, yet well present in the Mediterranean. A sign of warming waters in the north of the basin."],
    denti: ["Common dentex", "75 % success (60 answers min.)", "A silver predator that hunts in open water. It often passes quickly, at the edge of the blue."],
    araignee: ["Spider crab", "Enter a table line", "It camouflages itself by sticking algae and sponges on its shell. Its long legs make it very slow."],
    eponge: ["Sponge", "Validate 2 topics with your instructor", "It is an animal! It filters thousands of litres of water a day to feed."],
    congre: ["Conger eel", "20 cards in box 3 or higher", "Bigger than the moray, scaleless, plain grey. It likes wrecks and comes out mostly at night."],
    barracuda: ["Barracuda", "15/20 on a mock exam", "In the Mediterranean it circles in motionless schools in open water. Impressive, but not dangerous for the diver."],
    merou: ["Dusky grouper", "Defeat the Guardian of the 40 metres", "It can live over 50 years. Protected in France for years, it has become curious about divers again."],
    torpille: ["Electric ray", "Finish an adventure", "It can send out an electric discharge to defend itself or stun prey. Lying on the sand, it lets itself be forgotten."],
    tortue: ["Loggerhead turtle", "Reach level 8", "It breathes air: at rest, it can stay underwater a long time. Don't touch it, and don't follow too close."],
    poissonlune: ["Sunfish", "Answer 1,000 questions", "The heaviest of the bony fishes. It sometimes comes to be cleaned near the surface by other fish."],
    manta: ["Island ray", "Defeat the Island Ray", "The initiators' trophy. A big ray that glides above the drop-offs, as if flying."]
  };
  const k = {}; for (const id in K) k[id] = { name: K[id][0], how: K[id][1], fact: K[id][2] };
  O("creatures", k);

  O("badges", {
    "gm-mini1": { name: "First guardian", desc: "Defeat a course guardian" },
    "gm-mini5": { name: "Guardian hunter", desc: "Defeat 5 guardians" },
    "gm-mini15": { name: "Terror of guardians", desc: "Defeat 15 guardians" },
    "gm-miniall": { name: "Master of guardians", desc: "Defeat all the guardians, from Discovery to E2" },
    "gm-boss1": { name: "Boss slayer", desc: "Defeat a first final boss" },
    "gm-boss5": { name: "Legend of the deep", desc: "Defeat 5 final bosses" },
    "gm-p1": { name: "Good memory", desc: "Finish a game of Pairs" },
    "gm-p10": { name: "Elephant-seal memory", desc: "Finish 10 games of Pairs" },
    "gm-vf15": { name: "Reflexes", desc: "15 correct answers in one game of True or false" },
    "gm-vf30": { name: "Lightning of the deep", desc: "30 correct answers in one game of True or false" },
    "gm-b-decouverte": { name: "The Mischievous Octopus", desc: "Defeat the Discovery final boss" },
    "gm-b-n1": { name: "The Rock Crab", desc: "Defeat the N1 final boss" },
    "gm-b-n2": { name: "The Guardian of 40 Metres", desc: "Defeat the N2 final boss" },
    "gm-b-rifap": { name: "The Reef Moray", desc: "Defeat the RIFAP final boss" },
    "gm-b-n3": { name: "The Wreck Conger", desc: "Defeat the N3 final boss" },
    "gm-b-e1": { name: "The Island Ray", desc: "Defeat the E1 final boss" },
    "gm-b-n4": { name: "The Open-Sea Barracuda", desc: "Defeat the N4 final boss" },
    "gm-b-e2": { name: "The Sunfish", desc: "Defeat the E2 final boss" }
  });
  O("aquaTiers", { 0: { name: "Fishbowl" }, 2: { name: "Big tank" }, 3: { name: "Private lagoon" }, 4: { name: "Ocean" } });
  O("dive.missions", {
    stab: { t: "Find your balance", s: "Descend to 12 m, stay stable for 20 seconds, then ascend and do your safety stop.", brief: "You are at the surface, BCD slightly inflated. Sandy bottom at 20 m. Plan: 12 m maximum." },
    n2: { t: "Return from 30 m", s: "25 minutes spent at 30 m. Read your computer and ascend without a mistake.", brief: "End of the wreck dive. You are stabilised at 30 m. Your computer may announce stops: it's up to you to read them." },
    deep: { t: "Ascent from 40 m", s: "Deep dive, several stops possible, air counted.", brief: "At the foot of the drop-off, at 40 m, after 16 minutes. Every minute costs air: read your computer carefully." },
    free: { t: "Free dive", s: "No instructions: descend, explore, ascend. The debrief will tell all.", brief: "You are at the surface. Bottom at 28 m. Do your dive as you feel, then return to the surface." }
  });
})();
