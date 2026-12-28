/* Abysse Academy · EN content · freediving (apnée): titles of worlds and courses, bosses, trophies, quest, procedure titles.
   Course text, quizzes and scenes still fall back to French (to be translated in batches).
   FFESSM freediving levels A1 to A4 and RIFAA (rescue course for freedivers): to be validated by a freediving instructor. */
AA.content.rename({
  worlds: {
    "ap-init": { short: "Intro", title: "Introduction · The surface", sub: "First breath-hold: relaxation, breathing, basic safety.", surface: "Surface · 0 m",
      boss: { name: "The Peaceful Jellyfish", depth: "−3 m", intro: "A jellyfish floats in mid-water. Relaxation, breathing, safety: show you understood the basics before your first level.", win: "The jellyfish drifts gently aside. The A1 world is open." } },
    "ap-a1": { short: "A1", title: "A1 · The calm lagoon", sub: "First level: dive reflex, pressure, ears, buddy.", surface: "Lagoon · 0 m",
      boss: { name: "The Bay Turtle", depth: "−6 m", intro: "An old turtle patrols the lagoon. She lets you pass if you know your body, pressure and the surface protocol.", win: "The turtle lets you through. The A2 world is open." } },
    "ap-a2": { short: "A2", title: "A2 · The blue drop-off", sub: "First level of autonomy: buoyancy, urge to breathe, technique.", surface: "Drop-off · 0 m",
      boss: { name: "The Drop-off Ray", depth: "−10 m", intro: "A ray glides along the wall. Weighting, physiology, technique: it checks whether you can dive autonomously.", win: "The ray undulates away. The A3 world is open." } },
    "ap-rifaa": { short: "RIFAA", title: "RIFAA · The reefs", sub: "Reacting to a freediving accident: blackout, alert, oxygen.", surface: "Reef · 0 m",
      boss: { name: "The Reef Moray", depth: "Reef 3", intro: "The moray watches those who hesitate. Blackout, alert, oxygen, assessment: show you can react without losing a second.", win: "The moray goes back into its hole. You can rescue a freediver." } },
    "ap-a3": { short: "A3", title: "A3 · The near deep blue", sub: "Down to about 20 m: barotrauma, training, rescue.", surface: "Deep blue · 0 m",
      boss: { name: "The Bluefin Tuna", depth: "−20 m", intro: "A bluefin tuna shoots through the blue. Barotrauma, training, rescue: it will not slow down for you.", win: "The tuna flicks its tail and leaves. The A4 world is open." } },
    "ap-a4": { short: "A4", title: "A4 · The open sea", sub: "Down to about 40 m: deep physiology, organising a session.", surface: "Open sea · 0 m",
      boss: { name: "The Giant of the Deep Blue", depth: "−40 m", intro: "A huge silhouette rises from the deep blue. Depth, planning, composure: show you can prepare and secure a session.", win: "The giant sinks back into the blue. You have completed the freediving path." } }
  },
  modules: {
    "ap-decouverte": ["Discovering freediving", "What it is, what it is not, the golden rule"],
    "ap-respirer": ["Breathing and relaxing", "Ventilation, relaxation, first breath-holds"],
    "ap-reflexe": ["The dive reflex", "What your body does when your face touches the water"],
    "ap-pression": ["Pressure and your lungs", "Boyle’s law in freediving: the volume shrinks"],
    "ap-oreilles": ["Equalising ears and mask", "Valsalva, Frenzel, mask: early and gently"],
    "ap-binome": ["The buddy and the surface protocol", "Watching, recovering, signalling"],
    "ap-flotte": ["Buoyancy and weighting", "Light at the surface, neutral around 10 m"],
    "ap-hypo": ["The urge to breathe and blackout", "CO₂, hypoxia, warning signs"],
    "ap-technique": ["Duck dive and finning technique", "Duck dive, long fin strokes, relaxation"],
    "ap-rifaa-syncope": ["Reacting to a blackout", "Get out, clear the airway, BTT, ventilate"],
    "ap-rifaa-bilan": ["Alert, oxygen and assessment", "Alert message, oxygen, monitoring"],
    "ap-rifaa-accidents": ["Other freediving accidents", "Lung barotrauma, oedema, drowning, cold"],
    "ap-barotraumas": ["Barotrauma in freediving", "Ears, sinuses, mask, lungs"],
    "ap-entrainement": ["Training: CO₂ and O₂ tables", "On dry land, seated, with someone"],
    "ap-profondeur": ["Depth and your body", "Blood shift, narcosis, decompression, repeated dives"],
    "ap-planif": ["Organising a deep session", "Weather, buoy, safety, after scuba"],
    "ap-materiel": ["The freediver’s gear", "Mask, snorkel, fins, wetsuit, weights, buoy"],
    "ap-milieu": ["The environment and conditions", "Water, temperature, current, visibility, respect for wildlife"],
    "ap-signes": ["Communicating at the surface", "Signals, voice, alerts between freedivers"],
    "ap-sante": ["Health, fitness and lifestyle", "Medical certificate, fatigue, meals, alcohol, hydration"],
    "ap-eau-libre": ["First steps in open water", "Entry, orientation, safety at the buoy"],
    "ap-secours-a1": ["First aid at the surface", "Helping a buddy in trouble without endangering yourself"],
    "ap-dyn": ["Dynamic apnea in the pool", "Distance underwater, with or without fins, safety"],
    "ap-sta": ["Static apnea", "Motionless, contractions, relaxation, recovery"],
    "ap-froid": ["Cold and the wetsuit", "Hypothermia, neoprene, preparing your warmth"],
    "ap-rifaa-materiel": ["Rescue equipment", "Oxygen, bag-valve mask, blanket, kit, means of alert"],
    "ap-rifaa-noyade": ["Drowning and resuscitation", "Ventilations, compressions, defibrillator"],
    "ap-rifaa-remorquage": ["Towing and leaving the water", "Bringing a victim back without endangering yourself"],
    "ap-physio3": ["Physiology of deeper freediving", "CO₂ tolerance, oxygen, spleen, contractions"],
    "ap-frenzel": ["Advanced equalising: Frenzel", "Equalising at depth with little air"],
    "ap-ligne": ["The line, the buoy and the lanyard", "Guided descent, safety, depth gear"],
    "ap-mouthfill": ["Equalising at great depth", "Beyond lung air: mouthfill"],
    "ap-mental": ["The freediver’s mind", "Stress, relaxation, visualisation, fear"],
    "ap-secu-profonde": ["Safety at depth", "Roles, communication, late ascent"]
  }
});
AA.content.over("badges", {
  "ap-t-init": { name: "First breath", desc: "Pass a first Introduction course with 50% or more" },
  "ap-t-init-all": { name: "At ease in the pool", desc: "Pass every Introduction course with 50% or more" },
  "ap-t-a1": { name: "Dive reflex", desc: "Pass every A1 course with 50% or more" },
  "ap-t-a2": { name: "Autonomous freediver", desc: "Pass every A2 course with 50% or more" },
  "ap-t-rifaa": { name: "Freediving rescuer", desc: "Pass every RIFAA course with 50% or more" },
  "ap-t-a3": { name: "Heading for 20 m", desc: "Pass every A3 course with 50% or more" },
  "ap-t-a4": { name: "The Big Blue", desc: "Pass every A4 course with 50% or more" },
  "ap-t-gold1": { name: "A1 flawless", desc: "Pass every A1 course with 100%" },
  "ap-t-gold2": { name: "A2 flawless", desc: "Pass every A2 course with 100%" },
  "ap-t-goldr": { name: "RIFAA flawless", desc: "Pass every RIFAA course with 100%" },
  "ap-t-gold4": { name: "A4 flawless", desc: "Pass every A4 course with 100%" },
  "ap-b-init": { name: "The Peaceful Jellyfish", desc: "Beat the Introduction boss" },
  "ap-b-a1": { name: "The Bay Turtle", desc: "Beat the A1 boss" },
  "ap-b-a2": { name: "The Drop-off Ray", desc: "Beat the A2 boss" },
  "ap-b-rifaa": { name: "The Reef Moray", desc: "Beat the RIFAA boss" },
  "ap-b-a3": { name: "The Bluefin Tuna", desc: "Beat the A3 boss" },
  "ap-b-a4": { name: "The Giant of the Deep Blue", desc: "Beat the A4 boss" },
  "ap-s-souffle": { name: "Breath mastered", desc: "3 stars on “Breathing and relaxing”" },
  "ap-s-oreilles": { name: "Equalising ace", desc: "3 stars on “Equalising ears and mask”" },
  "ap-s-binome": { name: "Golden buddy", desc: "3 stars on “The buddy and the surface protocol”" },
  "ap-s-lest": { name: "Weighting master", desc: "3 stars on “Buoyancy and weighting”" },
  "ap-s-syncope": { name: "Cool head", desc: "3 stars on “The urge to breathe and blackout”" },
  "ap-s-btt": { name: "Life-saving moves", desc: "3 stars on “Reacting to a blackout”" },
  "ap-s-frenzel": { name: "Frenzel on point", desc: "3 stars on “Advanced equalising: Frenzel”" },
  "ap-s-profond": { name: "Depth mastered", desc: "3 stars on “Depth and your body”" },
  "ap-s-resp": { name: "Session leader", desc: "3 stars on “Organising a deep session”" },
  "ap-s-mental": { name: "Mind of steel", desc: "3 stars on “The freediver’s mind”" }
});
AA.content.over("chapters", {
  "ap-q1": { title: "Quest · From Introduction to the deep blue", desc: "Progress from one freediving level to the next, with RIFAA along the way.",
    steps: [{ t: "Every Introduction course at 50% or more" }, { t: "Every A1 course at 50% or more" }, { t: "Beat The Bay Turtle" }, { t: "Every A2 course at 50% or more" }, { t: "Every RIFAA course at 50% or more" }, { t: "Every A3 course at 50% or more" }, { t: "Every A4 course at 50% or more" }] }
});
AA.content.over("procs", {
  "proc-ap-init-fin": { title: "Ending a static breath-hold" },
  "proc-ap-oreille": { title: "Ear pain on the way down" },
  "proc-ap-protocole": { title: "Your buddy surfaces from a dive" },
  "proc-ap-envie": { title: "Urge to breathe at 8 m" },
  "proc-ap-syncope": { title: "Blackout at the surface" },
  "proc-ap-reprise": { title: "After the victim regains consciousness" },
  "proc-ap-squeeze": { title: "Pink cough after a dive" },
  "proc-ap-retard": { title: "Late ascent at 30 m" }
});
