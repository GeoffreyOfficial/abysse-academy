/* Abysse Academy · EN content · boss fights, adventure roles, sites and random events */
(function () {
  const O = AA.content.over;
  O("bossFight", {
    decouverte: { phases: [
      { n: "Entering the water", say: "So, little diver, afraid of getting wet?" },
      { n: "The try dive", say: "Are your ears holding up? Me, I've got eight arms to make you doubt!" },
      { n: "The return", d: "−4 m → surface", say: "I change colour… and do you change your mind?" }],
      names: { bite: "Tentacle strike", trouble: "Ink cloud", courant: "Surprise ripple", souffle: "Breathing too fast", proc: "A little problem underwater", last: "Camouflage" },
      last: "The octopus hides in a cloud of ink to recover its strength!",
      lose: "Your reserve is empty: your instructor takes you back to the surface. The octopus is amused by you… for now." },
    n1: { phases: [
      { n: "The descent", say: "Your ears, your mask, your weights… is everything in order, really?" },
      { n: "The stroll", say: "At 20 metres, your air goes twice as fast. Did you know that?" },
      { n: "The ascent", d: "−20 m → stop", say: "Ascend too fast and I win!" }],
      names: { bite: "Rock pincer", trouble: "Stirred-up sand", courant: "Cove current", souffle: "Breathlessness", proc: "Incident in the group", calc: "Quick calculation", charge: "Double pincer", last: "Spare shell" },
      last: "The crab burrows into the sand to grow a new shell!",
      lose: "Out of air: your guide gives you their octopus and you ascend. The crab keeps the passage." },
    n2: { phases: [
      { n: "The descent", say: "You are entering my domain. Every metre costs you air." },
      { n: "The bottom", say: "At 40 metres, nitrogen goes to your head… Seeing double?" },
      { n: "The ascent", d: "−40 m → stops", say: "Your deco, your stops, your speed: one mistake and you stay here!" }],
      names: { bite: "Jaw strike", trouble: "Sediment cloud", narcose: "Rapture of the deep", courant: "Drop-off current", souffle: "Breathlessness at depth", proc: "Accident in the group", calc: "Calculation under pressure", charge: "The Guardian's charge", last: "Breath of the big blue" },
      last: "The Guardian draws in the water of the big blue to regenerate!",
      lose: "Your gauge is at zero. Your buddy hands you their octopus and you ascend at 10 m/min: the Guardian keeps its passage." },
    rifap: { phases: [
      { n: "The alert", d: "Out of the water", say: "A diver is not well. Will you even be able to see it?" },
      { n: "The actions", d: "On the boat", say: "Oxygen, position, assessment: every minute counts!" },
      { n: "The evacuation", d: "Towards the emergency services", say: "Who do you call? What do you say? Time is running out…" }],
      names: { bite: "Reef bite", trouble: "Crowd on the deck", narcose: "Panic on board", courant: "Rocking boat", souffle: "Rescuer's stress", proc: "Life-threatening emergency", calc: "Oxygen flow", charge: "Fatal bite", last: "Retreat into the coral" },
      last: "The moray retreats into the coral to recover its strength!",
      lose: "You hesitated too long: another rescuer takes over. The moray goes back to its hole." },
    n3: { phases: [
      { n: "The descent", d: "0 → −40 m", say: "Autonomous, really? Here nobody will tell you what to do." },
      { n: "The bottom", say: "At 60 metres, narcosis is my ally. Your thoughts get muddled…" },
      { n: "The decompression", d: "Stops", say: "Your computer, your tables, your stops: I'm watching for the slightest mistake." }],
      names: { bite: "Conger bite", trouble: "Wreck silt", narcose: "Narcosis at 60 m", courant: "Wreck current", souffle: "Deep breathlessness", proc: "Problem at 60 m", calc: "Gas calculation", charge: "Assault from the wreck", last: "Retreat into the wreck" },
      last: "The conger takes refuge in the wreck to regenerate!",
      lose: "Air exhausted: your group takes charge of you and cuts the dive short. The conger remains master of the wreck." },
    e1: { phases: [
      { n: "The preparation", d: "Before the session", say: "Objective, equipment, briefing: are you ready to pass it on?" },
      { n: "The session", d: "In the pit or at the poolside", say: "Your student is watching you. The slightest wrong move, they will copy it!" },
      { n: "The safety", d: "End of the session", say: "A student panics: what do you do, initiator?" }],
      names: { bite: "Wing strike", trouble: "Cloudy pool", narcose: "A student's panic", courant: "Session going off the rails", souffle: "Instructor's stress", proc: "Incident during the session", charge: "Ray's dive-bomb", last: "Flight to the open sea" },
      last: "The ray flies off to the open sea to recover its strength!",
      lose: "Your session was cut short: the instructor takes over. The ray keeps circling the island." },
    n4: { phases: [
      { n: "The briefing", d: "On the boat", say: "A group of four, a current, poor visibility. Your briefing?" },
      { n: "Leading", say: "You guide, you watch, you manage everyone's air. Will you hold up?" },
      { n: "The assistance", d: "Ascent", say: "One diver in difficulty, three others to watch: over to you, guide." }],
      names: { bite: "School strike", trouble: "School hiding everything", narcose: "The group's narcosis", courant: "Offshore current", souffle: "A breathless group", proc: "Group incident", calc: "Air management", charge: "Attack of the whole school", last: "The school re-forms" },
      last: "The school of barracudas re-forms around you!",
      lose: "The group does not have enough air left: you cut the dive short. The barracudas won this round." },
    e2: { phases: [
      { n: "The objective", d: "Preparation", say: "What is your session objective? I need a precise answer." },
      { n: "The demonstration", d: "−6 to −20 m", say: "Demonstrate, explain, correct… without ever taking your eyes off your students." },
      { n: "The safety", d: "Ascent", say: "A student is ascending too fast. You are the instructor: decide!" }],
      names: { bite: "Fin strike", trouble: "Stirred-up bottom", narcose: "Distracted student", courant: "Surface current", souffle: "Talking rate", proc: "Emergency during the session", charge: "Sunfish dive", last: "Sunbathing" },
      last: "The sunfish rises to sunbathe and regenerate!",
      lose: "Your session is interrupted: safety comes before everything. The sunfish heads back out to sea." }
  });
  O("awRoles", {
    bapt: { label: "Try-dive participant", short: "Try dive", duty: ["You are discovering diving: your instructor takes care of everything.", "You tell them right away if something isn't right."] },
    enc1: { label: "Supervised diver (N1)", short: "Supervised N1", duty: ["You dive with a guide, down to 20 m.", "You stay close to them and signal your air."] },
    auto: { label: "Autonomous diver (N2)", short: "Autonomous N2", duty: ["You dive without a guide with your buddy, down to 20 m.", "You follow the DP's instructions: depth, time, exit time.", "You look after your buddy: air, stops, signs."] },
    enc: { label: "Supervised diver (N2)", short: "Supervised N2", duty: ["You dive with a dive guide, down to 40 m.", "You stay close to them and tell them your air at the checkpoints they gave.", "You watch your teammates and yourself: narcosis, cold, breathlessness."] },
    gp: { label: "Dive guide (N4)", short: "Guide", duty: ["You lead the group and you are responsible for it underwater.", "You apply the DP's instructions and you decide on the turnaround.", "You watch the air, the depth and everyone's condition."] },
    dp: { label: "Dive director", short: "DP", duty: ["You organise the dive: groups, instructions, timings.", "You have the rescue equipment on board: oxygen, first-aid kit, a way to raise the alarm.", "You trigger the rescue and fill in the safety sheet."] },
    n3: { label: "Autonomous diver (N3)", short: "Autonomous N3", duty: ["You dive autonomously down to 60 m, as decided by the DP.", "You plan your gas and your decompression."] },
    secu: { label: "Rescuer (RIFAP)", short: "Rescuer", duty: ["You get the victim out of the water and carry out the assessment.", "You give the oxygen and alert the emergency services."] },
    init: { label: "Initiator (E1)", short: "Initiator", duty: ["You teach in the pool and down to 6 m.", "You secure your students before anything else."] },
    mon: { label: "Instructor (E2)", short: "Instructor", duty: ["You teach down to 20 m.", "You assess and sign off skills."] },
    nx: { label: "Nitrox diver", short: "Nitrox", duty: ["You analyse your mix before diving.", "You respect your maximum operating depth."] }
  });
  O("awSites", {
    mer: { label: "Open sea", short: "Sea", risks: ["swell", "current", "boats"] },
    tombant: { label: "Drop-off", risks: ["depth that races away", "no bottom to get your bearings"] },
    epave: { label: "Wreck", risks: ["sharp metal plates", "nets", "no penetration"] },
    grotte: { label: "Cave", risks: ["darkness", "ceiling", "silt that clouds the water"] },
    derive: { label: "Drift", risks: ["strong current", "scattered group", "boat following"] },
    lac: { label: "Lake", risks: ["cold water", "freezing", "poor visibility"] },
    fosse: { label: "Diving pit", risks: ["constant depth", "no scenery to distract you"] }
  });
  O("awEvents", {
    dauphins: { kind: "Encounter", title: "Dolphins!", node: { scene: "A sharp whistle, then three dolphins pass a few metres from you.", q: "What do you do?", choices: [
      { t: "I kick fast after them to follow them out to sea.", e: "You move away from your group and get out of breath. Animals are not to be chased." },
      { t: "I stay with my group and watch them pass, without chasing them.", e: "You enjoy the show without disturbing them or leaving your group: it is they who decide to come closer." },
      { t: "I go up a few metres to see them pass better.", e: "Going up and down for an animal is a yo-yo profile: bad for desaturation. And you leave your group." }] } },
    orage: { kind: "Weather", title: "Storm at the surface", node: { scene: "A deep rumble runs through the water, the light drops suddenly. Then the recall signal agreed at the briefing.", q: "What do you do?", choices: [
      { t: "We ascend as fast as possible to get back to the boat.", e: "A fast ascent exposes you to lung overpressure and decompression sickness. You do go up quickly… but at the right speed." },
      { t: "We stay at the bottom, sheltered, until the storm passes.", e: "The DP's recall means: come back. Staying at the bottom burns your air and worries the whole boat." },
      { t: "We cut the dive short and ascend at normal speed, stops included.", e: "Recall signal = end of the dive for everyone. You ascend without rushing, respecting speed and stops." }] } },
    ordi: { kind: "Failure", title: "Your computer switches off", node: { scene: "Your computer flashes, then the screen goes black. No more depth or time.", q: "What do you do?", choices: [
      { t: "I warn my buddy, and we ascend using their computer, stops included.", e: "Without a computer, the dive ends: you ascend with your buddy following theirs (speed and stops), then you don't dive again that day." },
      { t: "I carry on with the dive, staying right next to my buddy.", e: "A dive without your instruments isn't continued: you end it, following your buddy's computer." },
      { t: "I tap the screen and wait at the bottom for it to come back on.", e: "Meanwhile, nitrogen builds up and you no longer know where you stand. You ascend with your buddy." }] } },
    filet: { kind: "Surprise", title: "Caught in a fishing line", node: { scene: "Moving along the bottom, a fishing line catches on your valve. You are held back.", q: "What do you do?", choices: [
      { t: "I give a sharp pull to tear myself free of the line.", e: "Pulling tightens the line and can tear off a hose. You stop and get help." },
      { t: "I take off my BCD to free myself more easily.", e: "Taking your BCD off underwater risks losing your air and your buoyancy. Your buddy can help you." },
      { t: "I stop, call my buddy who frees me, with a knife if necessary.", e: "Calm first: you keep still, your buddy sees what you can't see behind your back and cuts the line if need be. The knife is made for that." }] } },
    bateau: { kind: "Surprise", title: "An engine above you", node: { scene: "During the ascent, the sound of an engine grows above you.", q: "What do you do?", choices: [
      { t: "We surface right away, so the pilot sees us.", e: "That is exactly what not to do: a propeller doesn't see a diver. You wait for the noise to move away." },
      { t: "We stay below the surface, wait for the noise to move away, then come out looking above.", e: "You never surface under an engine. You wait, and make a sweep of the horizon as you rise, arm stretched above your head." },
      { t: "We wave our arms towards the boat from the stop.", e: "The pilot can't see you underwater. Stay below the surface until the noise moves away." }] } },
    meduses: { kind: "Encounter", title: "A swarm of jellyfish", node: { scene: "A cloud of small mauve jellyfish drifts right in front of you.", q: "What do you do?", choices: [
      { t: "I push them aside with my hands to go through the middle.", e: "Their filaments sting, even through thin gloves. You don't touch them." },
      { t: "I charge through the swarm, it will be quicker.", e: "Your face and hands are exposed: you risk burns. You go around." },
      { t: "I signal my buddy and we go around them underneath.", e: "You avoid them without touching them. If you are stung, you rinse with sea water, without rubbing, and tell the DP." }] } },
    merou: { kind: "Encounter", title: "A giant grouper", node: { scene: "An enormous grouper comes out of its hole and stares at you, motionless.", q: "What do you do?", choices: [
      { t: "I stay at a distance, calm, without touching or feeding it.", e: "You observe without disturbing: no contact, no food. It is a protected species in the Mediterranean." },
      { t: "I gently hold out my hand so that it comes closer.", e: "Touching an animal stresses it and can damage its protective mucus. You don't touch." },
      { t: "I look into its hole to see if there are others.", e: "Putting your head or hand into a hole disturbs the animal and risks a bite. You keep your distance." }] } },
    courant: { kind: "Weather", title: "The current picks up", node: { scene: "Suddenly the current picks up: you kick without moving forward.", q: "What do you do?", choices: [
      { t: "We kick hard against the current to stay on the site.", e: "Fighting the current means getting breathless and emptying your cylinder. You shelter and adapt the dive." },
      { t: "We get closer to the bottom, sheltered by the relief, and turn around with the current.", e: "Near the bottom, the current is weaker. You set off again in its direction and watch your air: the dive will be shorter." },
      { t: "We let ourselves be carried in open water, the boat will find us.", e: "Far from the site and the anchor, the group risks scattering and the boat losing you. You stay near the bottom." }] } },
    lampe: { kind: "Failure", title: "Your torch is fading", node: { scene: "The beam of your torch turns yellow and weakens by the second.", q: "What do you do?", choices: [
      { t: "I carry on with what is left, it will hold a little longer.", e: "A fading torch ends up going out at the worst moment. You switch to the backup torch and warn the others." },
      { t: "I switch to my backup torch and warn my group.", e: "Two torches are made for that. You warn them, and the group decides to shorten the dive if needed." },
      { t: "I switch it off and on several times to restart it.", e: "That recharges nothing and you are left in the dark at times. Backup torch, and you warn the group." }] } }
  });
})();
