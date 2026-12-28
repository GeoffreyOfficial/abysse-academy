/* Abysse Academy · EN content · companions, methods, events, weekly, decor, validate, sources, synonyms */
(function () {
  const C = AA.content, O = C.over;
  /* Companions: names of the five stages */
  O("companions", {
    poulpe: { n: ["Little Octo", "Octopus", "Clever Octopus", "Cave Octopus", "Kraken of the Deep"] },
    hippo: { n: ["Seahorsey", "Seahorse", "Spotted Seahorse", "Rider of the Seagrass", "Celestial Seahorse"] },
    tortue: { n: ["Turtlet", "Turtle", "Loggerhead Turtle", "Leatherback Turtle", "Ancient Turtle"] },
    raie: { n: ["Little Ray", "Stingray", "Eagle Ray", "Manta", "Astral Manta"] },
    meduse: { n: ["Droplet", "Jellyfish", "Mauve Stinger", "Moon Jelly", "Aurora Jelly"] },
    merou: { n: ["Grouperling", "Grouper", "Brown Grouper", "Ancient Grouper", "Titan Grouper"] },
    murene: { n: ["Little Moray", "Moray", "Tiger Moray", "Guardian Moray", "Moray of the Deep"] },
    nudi: { n: ["Nudi", "Flabellina", "Golden Doris", "Royal Nudibranch", "Rainbow Nudi"] },
    etoile: { n: ["Little Star", "Starfish", "Red Starfish", "Shooting Star", "Pole Star"] },
    lune: { n: ["Sunny", "Sunfish", "Mola", "Giant Mola", "Moon of the Deep"] },
    barra: { n: ["Baby Barra", "Young Barracuda", "Barracuda", "Lightning Barracuda", "Silver Barracuda"] },
    rascasse: { n: ["Scorpy", "Scorpionfish", "Red Scorpionfish", "Large Scorpionfish", "Dragon Scorpionfish"] },
    congre: { n: ["Little Conger", "Conger", "Giant Conger", "Lord of the Wreck", "Ghost Conger"] },
    crabe: { n: ["Crabby", "Crab", "Green Crab", "Spider Crab", "Titan Crab"] },
    girelle: { n: ["Wrassey", "Wrasse", "Peacock Wrasse", "Royal Wrasse", "Rainbow Wrasse"] },
    demoiselle: { n: ["Bluey", "Damselfish", "Blue Damselfish", "Demoiselle", "Azure Damsel"] },
    sar: { n: ["Breamlet", "Bream", "Annular Bream", "Imperial Bream", "Golden Bream"] },
    daurade: { n: ["Little Bream", "Sea Bream", "Royal Sea Bream", "Golden Sea Bream", "Solar Sea Bream"] },
    eponge: { n: ["Sprout", "Sponge", "Tube Sponge", "Giant Sponge", "Living Reef"] }
  });

  /* Calculation methods */
  O("methods", {
    pabs: { title: "Absolute pressure and depth", re: "absolute pressure|bar.*depth|depth.*bar|absolute", steps: [
      "At the surface you already have <b>1 bar</b> on you: it is the weight of the air (atmospheric pressure).",
      "The water adds <b>1 bar every 10 m</b>. Water pressure (relative) = depth ÷ 10.",
      "Absolute pressure = <b>1 (air) + depth ÷ 10 (water)</b>. Example: at 20 m, 1 + 2 = 3 bar.",
      "The other way round (you know the absolute pressure): <b>first take off the 1 bar of air</b>, because it corresponds to no metre of water. What is left is the water pressure.",
      "Then depth = water pressure × 10. Example: 3.5 bar absolute − 1 = 2.5 bar of water, × 10 = 25 m."],
      tip: "Absolute = air + water. To get back to metres, take off the air (−1), then × 10." },
    alti: { title: "Diving at altitude", re: "altitude|lake", steps: [
      "In the mountains there is less air above you: the surface pressure is <b>below 1 bar</b> (about 0.8 bar around 2,000 m).",
      "The water, for its part, still adds 1 bar every 10 m.",
      "Absolute pressure = lake surface pressure + depth ÷ 10.",
      "Since the surface pressure is lower, pressure changes are proportionally larger: that is why decompression procedures change at altitude."],
      tip: "Replace the sea's “1” with the lake's pressure." },
    mariotte: { title: "Boyle-Mariotte's law (volume and pressure)", re: "volume|balloon|lift bag|lung|bcd|buoyancy", steps: [
      "At constant temperature, an enclosed gas is compressed when the pressure rises, and expands when it drops.",
      "The rule: <b>P1 × V1 = P2 × V2</b> (pressure × volume stays constant).",
      "Always use the <b>absolute pressure</b> (with the +1 for the air), never the water pressure alone.",
      "Work out P1 and P2 in absolute terms, then V2 = P1 × V1 ÷ P2.",
      "Example: 6 L at 20 m (3 bar) brought up to the surface (1 bar): 3 × 6 ÷ 1 = 18 L. The volume triples!"],
      tip: "Pressures ALWAYS in absolute. The higher you go, the more it swells." },
    conso: { title: "Consumption and air autonomy", re: "autonomy|consum|cylinder|reserve|litres", steps: [
      "Air available in the cylinder = cylinder volume (L) × usable pressure (bar). Usable pressure = cylinder pressure − reserve.",
      "At depth, you breathe air at ambient pressure: your consumption is <b>multiplied by the absolute pressure</b>.",
      "Consumption at depth (L/min) = surface consumption × absolute pressure.",
      "Possible time (min) = available air ÷ consumption at depth.",
      "Example: 15 L cylinder at 200 bar, reserve 50 bar → 15 × 150 = 2,250 L. At 20 m (3 bar), 20 L/min × 3 = 60 L/min. 2,250 ÷ 60 ≈ 37 min."],
      tip: "Available air = V × (P − reserve). Consumption at depth = surface consumption × absolute P." },
    archimede: { title: "Buoyancy (Archimedes)", re: "weight|buoyan|upthrust|apparent weight|lift|float", steps: [
      "An object in water is pushed upwards by a force equal to the <b>weight of the water it displaces</b> (Archimedes' principle).",
      "Upthrust (kg) = volume of the object (L) × water density (1 in fresh water, about 1.03 in the sea).",
      "Apparent weight = real weight − upthrust. Positive: it sinks. Negative: it floats. Zero: it is balanced.",
      "To balance it, you add weight (if it floats) or a volume of air (if it sinks) equal to the apparent weight.",
      "In the sea the water is denser: the upthrust is stronger, so you need a little more weight than in a lake."],
      tip: "Apparent weight = real weight − volume × density." },
    dalton: { title: "Partial pressures (Dalton)", re: "partial|pp ?o|pp ?n|ppo2|ppn2|dalton|monoxide|co\\b", steps: [
      "Air is a mix: about <b>21% oxygen and 79% nitrogen</b>.",
      "Each gas “weighs” its share of the total pressure: that is its partial pressure.",
      "Partial pressure = <b>absolute pressure × percentage of the gas</b> (as a decimal: 21% = 0.21).",
      "Don't forget the +1: the absolute pressure at 30 m is 4 bar, so PpO₂ = 4 × 0.21 = 0.84 bar.",
      "A toxic gas (like CO) becomes dangerous faster at depth, because its partial pressure rises with the pressure."],
      tip: "Pp = absolute P × %. Always the absolute pressure." },
    maxo2: { title: "Maximum depth of a mix", re: "maximum depth|limit|toxicity|nitrox|mod", steps: [
      "Start from the PpO₂ limit not to be exceeded (for example 1.6 bar).",
      "Maximum absolute pressure = PpO₂ limit ÷ oxygen percentage (as a decimal).",
      "Take off 1 bar of air to keep only the water pressure.",
      "Maximum depth = water pressure × 10.",
      "Example with air: 1.6 ÷ 0.21 ≈ 7.6 bar → 7.6 − 1 = 6.6 → about 66 m."],
      tip: "Max absolute P = limit Pp ÷ %, then −1, then × 10." },
    deco: { title: "Reading a decompression procedure", re: "stop|table|ascent|GPS|repetitive|consecutive", steps: [
      "Look for the line with the <b>actual maximum depth</b> reached (if it doesn't exist, take the next one, deeper).",
      "Then the <b>time</b>: from the start of the descent to the start of the ascent (if it doesn't exist, take the next one, longer).",
      "On that line you read the stops and the repetitive-dive group.",
      "The ascent speed is respected up to the first stop, then between stops.",
      "The exact values depend on your club's table: always check with your instructor."],
      tip: "Always round to the least favourable value: deeper, longer." },
    o2: { title: "Oxygen reserve (rescue)", re: "flow|litres|oxygen cylinder|autonomy", steps: [
      "Available oxygen (L) = cylinder volume (L) × pressure (bar).",
      "Time (min) = available oxygen ÷ flow (L/min).",
      "Example: 5 L at 200 bar = 1,000 L. At 15 L/min: 1,000 ÷ 15 ≈ 66 min.",
      "Keep a margin: you alert the emergency services early, without waiting for the end of the cylinder."],
      tip: "Litres = V × P. Time = litres ÷ flow." },
    charles: { title: "Pressure and temperature", re: "temperature|heat|sun|°C|kelvin", steps: [
      "At constant volume (a closed cylinder), the pressure rises when the gas heats up and drops when it cools.",
      "The rule: P1 ÷ T1 = P2 ÷ T2, with temperatures in <b>kelvin</b> (°C + 273).",
      "Example: a cylinder at 200 bar and 40 °C (313 K) put into water at 15 °C (288 K): 200 × 288 ÷ 313 ≈ 184 bar.",
      "That is why a cylinder filled hot seems to “lose” pressure in cold water."],
      tip: "Temperatures in kelvin: + 273." }
  });

  /* Seasonal events */
  O("events", {
    fosse: { title: "Pit season", text: "In winter we train in the diving pit and revise theory. Answer 200 questions before the end of the month." },
    avent: { title: "Advent calendar of the deep", text: "One box a day: come at least 12 days between now and 24 December to open the chest." },
    hiver: { title: "Winter challenge: calculations", text: "During the winter, get 60 calculations right: Boyle-Mariotte, buoyancy, consumption, tables." },
    reprise: { title: "Back to the season", text: "Before the first dives at sea, pass 4 group briefings." },
    printemps: { title: "Computer spring", text: "Do 5 sets of computer mode and 5 repetitive dives to prepare for the outings." },
    grandbleu: { title: "The big blue", text: "In summer, keep up the rhythm: take 3 mock exams to be ready for the new season." },
    rentree: { title: "Club's new season", text: "Challenge your club mates: play 3 duels, local or remote." },
    abysses: { title: "Night of the deep", text: "Review 80 memo cards before the end of the month." }
  });

  /* Weekly challenges */
  O("weekly", {
    "w-ans": { t: "Answer 150 questions" }, "w-ok": { t: "Give 100 correct answers" }, "w-calc": { t: "Get 20 calculations right" },
    "w-flash": { t: "Review 60 memo cards" }, "w-days": { t: "Come on 5 different days" }, "w-exam": { t: "Take a mock exam" },
    "w-brief": { t: "Pass 2 group briefings" }, "w-succ": { t: "Solve 3 repetitive dives with no mistakes" },
    "w-pc": { t: "Do 2 sets of computer mode" }, "w-duel": { t: "Play a duel, local or remote" },
    "w-xp": { t: "Earn 600 XP" }, "w-srs": { t: "Answer 30 questions to review (spaced reviews)" }
  });

  /* Aquarium scenery */
  O("decor", {
    sable: { name: "Shells", how: "From the start" }, rocher: { name: "Rocks", how: "Level 2" },
    posidonie: { name: "Posidonia meadow", how: "Level 3" }, gorgone: { name: "Red gorgonian", how: "Level 5" },
    amphore: { name: "Amphora", how: "10/20 or more in an exam" }, ancre: { name: "Old anchor", how: "Beat a boss" },
    epave: { name: "Wreck", how: "Level 10" }, coffre: { name: "Chest", how: "3 stars everywhere in N2" },
    anemone: { name: "Anemone", how: "Level 2" }, bulleur: { name: "Bubble diffuser", how: "Level 3" },
    oursins: { name: "Sea urchins", how: "3 days in a row" }, corail: { name: "Brain coral", how: "Level 4" },
    lanterne: { name: "Lantern", how: "3 “5 minutes” sessions" }, colonne: { name: "Ancient column", how: "Finish an adventure" },
    benitier: { name: "Giant clam", how: "300 answers" }, scaphandre: { name: "Diving helmet", how: "Level 6" },
    laminaires: { name: "Giant kelp", how: "Level 7" }, arche: { name: "Rock arch", how: "Level 8" },
    statue: { name: "Sunken statue", how: "Beat 2 bosses" }, phare: { name: "Little lighthouse", how: "Level 9" },
    eventail: { name: "Fan gorgonian", how: "Read 10 lessons" }, caverne: { name: "Cave (morays love it)", how: "Finish 2 adventures" },
    huitre: { name: "Pearl oyster", how: "Combo ×10" }, tour: { name: "Sunken tower", how: "7 daily sessions" },
    sousmarin: { name: "Mini submarine", how: "500 answers" }, figurine: { name: "Diver figurine", how: "Finish 10 themes" },
    pavillon: { name: "Alpha flag", how: "7 days in a row" }, bloc: { name: "Old diving cylinder", how: "14/20 or more in an exam" }
  });

  /* To be validated list (entry by entry) */
  if (C.validate) C.validate = C.merge(C.validate, [
    ["Format of the N2 written exam", "Number of questions, duration, calculator, marking scheme. The mock exam here is an assumption (MCQ + calculations)."],
    ["Tables", "Version used, particular procedures, waiting time before flying. Enter your own table in the workshop."],
    ["Regulations", "Ages, group sizes, equipment required for autonomous diving, medical certificate."],
    ["Equipment", "Inspection and requalification frequencies for cylinders."],
    ["Rescue", "Club protocol: oxygen, water, aspirin, alert."],
    ["Initiator and E2", "Entry requirements, privileges, training content."],
    ["Level privileges", "Depths and conditions of N1, N3, N4 and E2 quoted here: check them against your federation's texts."],
    ["Nitrox", "Maximum PpO₂ chosen (1.4 or 1.6 bar), analysis and oxygen-compatible equipment."],
    ["Simulator", "Simplified teaching model, thresholds chosen for the example."],
    ["Simplified values", "Air 21% / 79%, 1 bar per 10 m, sea water 1.03."]
  ]);
  C.succNote = "The values in this workshop come from the MN90 table shown on screen. For a real dive, always read your club’s official table or follow your computer. MN90 rules: an interval of less than 15 min = consecutive, from 15 min to 12 h = repetitive, more than 12 h = isolated. To be validated with your instructor.";

  /* Sources */
  if (C.sources) C.merge(C.sources, {
    reg: { t: "Regulations", list: [
      ["French Sports Code, regulatory part: establishments organising underwater diving (articles A322-71 onwards, annexes III-14 onwards)", "https://www.legifrance.gouv.fr", "Privileges, diving areas, supervision, compulsory equipment."],
      ["FFESSM: technical training manual (MFT) and certification path", "https://ffessm.fr", "Content and privileges of the levels, RIFAP, initiator, E2."],
      ["ANMP: training path and standards", "https://www.anmp-plongee.com", "ANMP N1 equivalences and association courses."]] },
    phys: { t: "Diving physics", list: [
      ["Gas laws: Boyle-Mariotte, Dalton, Henry; Archimedes' principle", "", "General physics, the same in every diving textbook."],
      ["FFESSM: theory content of levels 1 to 4 (national technical commission)", "https://ffessm.fr", "Examples of the calculations expected in the exam."]] },
    med: { t: "Medicine and accidents", list: [
      ["FFESSM: national medical and prevention commission", "https://medical.ffessm.fr", "Diving accidents, contraindications, course of action."],
      ["DAN Europe: prevention resources", "https://www.daneurope.org", "Decompression accidents, oxygen therapy, prevention."],
      ["RIFAP: FFESSM syllabus", "https://ffessm.fr", "Alert, oxygenation, first-aid actions."]] },
    deco: { t: "Decompression and tables", list: [
      ["MN90 tables (French Navy) and federal procedures", "", "The MN90 air table is shown in the method questions. For a real dive, read your club's official table."],
      ["Your dive computer's manuals", "", "Every model has its own algorithm: always follow its manual."]] },
    gear: { t: "Equipment", list: [
      ["Manufacturers' data sheets and cylinder inspection rules (requalification, visual inspection)", "", "Frequencies to be confirmed by your club: they depend on the rules in force."]] },
    env: { t: "Environment and biology", list: [
      ["DORIS: observation data for the recognition and identification of underwater fauna and flora (FFESSM)", "https://doris.ffessm.fr", "Species, risks (stings, bites), protection."]] },
    teach: { t: "Teaching", list: [
      ["FFESSM: initiator and E2 path, teacher's guide", "https://ffessm.fr", "Organising a session, progression, safety."]] },
    nx: { t: "Nitrox", list: [
      ["FFESSM and ANMP: nitrox qualifications", "https://ffessm.fr", "Maximum PpO₂, mix analysis, maximum depth."],
      ["Dalton's laws (partial pressures)", "", "MOD and equivalent depth calculations."]] }
  });

  /* Search synonyms (normalised, no accents) */
  if (C.synonyms) C.synonyms = C.merge(C.synonyms, [
    ["octopus", "backup regulator", "second regulator", "alternate air source", "spare air source"],
    ["bcd", "jacket", "buoyancy jacket", "buoyancy compensator", "stab"],
    ["cylinder", "tank", "bottle"],
    ["gauge", "pressure gauge", "spg"],
    ["computer", "dive computer"],
    ["regulator", "demand valve"],
    ["wetsuit", "suit", "drysuit"],
    ["dcs", "decompression sickness", "the bends", "decompression illness"],
    ["stop", "decompression stop", "deco"],
    ["narcosis", "rapture of the deep", "nitrogen narcosis"],
    ["breathlessness", "hypercapnia", "co2 buildup"],
    ["barotrauma", "ear squeeze", "squeeze"],
    ["valsalva", "equalisation", "equalization", "equalising", "clearing"],
    ["lung overpressure", "pulmonary barotrauma", "burst lung"],
    ["boyle", "mariotte", "boyle mariotte"],
    ["archimedes", "buoyancy", "upthrust"],
    ["dalton", "partial pressure"],
    ["henry", "dissolution", "saturation"],
    ["mn90", "table", "dive tables"],
    ["nitrox", "enriched air", "eanx"],
    ["oxygen", "o2"],
    ["rifap", "first aid", "rescue"],
    ["signal", "sign", "hand signal", "communication"],
    ["ascent", "surfacing"],
    ["group", "buddy", "buddy pair"],
    ["pa20", "autonomous diver"],
    ["hypothermia", "cold"],
    ["ear", "eardrum"],
    ["consumption", "sac", "air consumption"],
    ["dive guide", "gp", "n4"],
    ["initiator", "e1"],
    ["instructor", "e2"],
    ["privileges", "pe", "pa"],
    ["repetitive", "repetitive dives", "penalty"],
    ["hyperoxia", "paul bert effect", "oxygen toxicity"]
  ]);
  /* Aquarium backdrops and floors, depth labels of the course map. */
  C.over("aquaBgs", { med: { name: "Mediterranean" }, lagon: { name: "Lagoon" }, sunset: { name: "Sunset" }, grotte: { name: "Cave" }, recif: { name: "Tropical reef" }, abysse: { name: "Abyss" } });
  C.over("aquaFloors", { sand: { name: "Fine sand" }, pebble: { name: "Pebbles" }, black: { name: "Volcanic sand" } });
  C.modules.forEach(m => { if (typeof m.depth === "string") m.depth = m.depth.replace(/^Récif /, "Reef ").replace(/^Île /, "Island "); });
})();
