/* Abysse Academy · EN content · adventures 6/7 */
(function () {
  const C = AA.content, S = C.storyEN, n = C.n, fin = C.fin;
  S("n2-guidee", { role: "Supervised diver to 30 m (N2)", title: "The Guided Dive", sub: "A complete dive at the Grouper Pinnacle with Léa, dive guide.", cast: { lea: "Léa, dive guide", tom: "Tom, your N2 buddy" } }, {
    g1: n("On the boat, 9 a.m. Fine sea, water at 19 °C.", "The Grouper Pinnacle: 30 m maximum, 45 minutes, back to the anchor line. Any questions?", "What do you do?", [
      ["Nothing: she knows the site and I'll follow her anyway.", "Even supervised, you must know the plan: depth, time, signals and what to do if you get lost."],
      ["I ask her to specify what we do if we lose sight of each other.", "What to do if separated is decided before the dive: underwater, communication is poor."],
      ["I ask whether we can go a little deeper than planned.", "The maximum depth is set by the guide according to your levels and the conditions: it is not negotiable."]]),
    g2: n("Tom and you kit up side by side.", "Shall we do the checks before jumping?", "What do you check together?", [
      ["Just the gauge: the rest was checked at the club this morning.", "A valve closed again or a direct system disconnected happens: you check right before jumping."],
      ["Nothing for now, we'll check the weighting on the descent.", "Checks are done at the surface, before descending: underwater, it is too late."],
      ["Cylinder open, BCD inflating and dumping, regulators breathing.", "Valve, BCD, main regulator and backup source: the cross-check avoids nasty surprises."]]),
    g3: n("Descending along the line, at 3 m.", "Your right ear blocks, it hurts more and more.", "What do you do?", [
      ["I stop, go up a metre and try again gently.", "By going up a little, the pressure difference decreases and the ear unblocks more easily."],
      ["I blow very hard, nose pinched, so that it goes through in one go.", "A forced Valsalva can damage the ear. You go up a little instead of forcing."],
      ["I keep following Léa, it will end up passing lower down.", "The deeper you go, the greater the difference. You have to stop and warn the guide."]]),
    g3bad: fin("Dive cancelled", "A sharp pain, then dizziness: Léa takes you back to the surface. The doctor will talk about ear barotrauma.", ["You equalise early and often, without forcing.", "Blocked ear: you go up a metre and warn the guide."], { why: "Forcing on a blocked ear creates a sudden overpressure. You should have stopped, gone up a little and tried again gently." }),
    g4: n("20 m. A big grouper under a rock.", "Tom approaches and holds out his hand to it.", "What do you do?", [
      ["I let him: this grouper is used to divers.", "Touching an animal stresses it and can hurt you. You observe from a distance."],
      ["I stop him with a signal: we look without touching.", "A good diver touches neither fauna nor flora: it is also your safety."],
      ["I let him, but I show him to go gently.", "Even gently, touching an animal stresses it and damages its protective mucus. You stop him with a signal: you look without touching."]]),
    g5: n("30 m, at the foot of the pinnacle.", "You feel light and euphoric, everything makes you laugh.", "What do you do?", [
      ["I take the opportunity to wander off a little and explore the drop-off.", "Euphoria is a sign of narcosis: wandering off alone is exactly the mistake it causes."],
      ["I wait a bit: narcosis passes as you get used to it.", "Narcosis doesn't pass by waiting: it depends on depth. You warn the guide and go up a few metres."],
      ["I signal it to Léa and we go up a few metres.", "Narcosis lessens as soon as you go up a little. You always report it to the guide."]]),
    g6: n("25 m. Léa asks everyone for their pressure.", "Your gauge shows 100 bar.", "What do you answer?", [
      ["I show her my pressure with the signal from the briefing.", "The guide manages the air of the whole group: she needs an exact answer."],
      ["I give her “OK”: my pressure is my business.", "The guide decides on the return according to everyone's air: without a precise answer, she can't do it."],
      ["I announce 150 bar so I can keep strolling.", "Lying about your pressure risks the whole group running out of air."]]),
    g7: n("Back towards the anchor line, 15 m.", "You turn around: Tom is no longer behind you.", "What do you do?", [
      ["I signal my buddy and we go and look for him together.", "Leaving without warning the guide splits the group even more: you warn Léa, she organises the search."],
      ["I warn Léa right away with a signal.", "The guide is responsible for the group: she organises the search."],
      ["I carry on behind Léa, she counts the group.", "Everyone watches their teammates: if you saw one missing, you say so right away."]]),
    g7bad: fin("Two lost divers", "Behind the rock, nobody. You find yourself alone. You ascend and wait at the surface. Tom, meanwhile, had found Léa: it is you who is being searched for.", ["Group separated: you apply the briefing procedure.", "In supervised diving, you warn the guide before anything else."], { why: "Leaving alone turns one loss into two. The right reflex: warn the guide, who applies the procedure announced at the briefing." }),
    g8: n("Léa starts the ascent.", "Your computer beeps: you are going up too fast.", "What do you do?", [
      ["I inflate my BCD a little to stay level with Léa.", "The air in the BCD expands as you rise: you speed up even more. You have to dump."],
      ["I dump my BCD and match my speed to Léa's.", "On the ascent, you dump as you go: the speed stays under control."],
      ["I kick upwards, Léa is already above me.", "Kicking towards the surface speeds up the ascent. You stay with the guide, at her speed."]]),
    g9: n("5 m. Léa announces a three-minute safety stop.", "The swell makes you go up and down a little.", "What do you do during the stop?", [
      ["I go up to 2 m, it's more comfortable with the swell.", "The stop is made at the announced depth: at 2 m, it loses its purpose."],
      ["I overtake Léa to finish the stop as close to the surface as possible.", "You don't overtake the guide: the group does its stop together."],
      ["I stay stable facing Léa and Tom, watching my computer.", "Stable, together, at the planned depth: a successful stop."]]),
    g10: n("Surface. The boat is 30 m away.", "The sun, the waves. Tom gives a thumbs up.", "What do you do on arrival?", [
      ["BCD inflated, regulator in mouth, I stay with the group.", "You keep the mask and regulator until the boat and you stay together: the sea can surprise you."],
      ["I immediately take off my mask to breathe better.", "Mask and regulator stay in place until the boat: a wave can arrive."],
      ["I swim alone to the ladder to climb up first.", "The group stays together until the boat, under the guide's eye."]]),
    end: fin("A successful guided dive", "At the debrief, Léa smiles: “You signalled everything: your ear, the narcosis, Tom. You respected the plan. You're ready for dives at 30 m.”", ["Know the plan, even when supervised.", "Report everything to the guide: ear, narcosis, a teammate lost.", "Ascent: you dump the BCD, you keep the guide's speed.", "At the surface: BCD inflated, regulator in mouth, group together."])
  });

  S("n2-moines", { role: "Autonomous diver (N2)", title: "The Monks' Drop-off", sub: "From preparation to the report: a complete autonomous dive, with an out-of-air to handle.", cast: { nadia: "Nadia, dive director", theo: "Théo, your N2 buddy" } }, {
    m1: n("8:30 a.m., at the quay. Fine sea, 15 m visibility.", "Théo and you are autonomous: 20 m maximum, 40 minutes. Your cylinder is 12 litres, filled to 200 bar. Reserve: 50 bar. You consume about 20 L/min at the surface.", "At 20 m, how many minutes can you stay at the bottom before dipping into your reserve?", null, { calc: { e: "At 20 m, the absolute pressure is 3 bar: you consume 20 × 3 = 60 L/min. Usable air: (200 − 50) × 12 = 1,800 L. 1,800 ÷ 60 = 30 min. Nadia gives 40 min: it is the air that will decide before the clock.", hint: "Usable air = (200 − 50) × 12 L. Consumption at the bottom = surface consumption × absolute pressure (1 + 20/10)." } }),
    m2: n("On the boat, you prepare the dive.", "We set off facing the current, and come back to the anchor line. But when do we turn around?", "What do you suggest?", [
      ["When the computer of one of us shows the 50 bar reserve.", "50 bar is what must still be left on arriving at the stop. You have to turn around well before."],
      ["At 100 bar for the first of us two: we compare gauges often.", "A return checkpoint fixed in advance, and whoever reaches it first gives the signal: the group follows the heaviest breather."],
      ["At half of the 40 minutes given by Nadia, whatever the air.", "Time counts, but at 20 m the air goes twice as fast as you think. You also set a gauge checkpoint."]]),
    m3: n("Théo kits up. You do the cross-check.", null, "What do you check first on his equipment?", [
      ["That his suit is properly closed and his fin straps are tight.", "It's useful for comfort, but it isn't what can put him in danger. First air and buoyancy."],
      ["That his computer is set to the same time and date as mine.", "The time has no importance for safety. You check what lets him breathe and float."],
      ["Cylinder open, pressure read, BCD inflating and dumping, weights releasable.", "Air, buoyancy, weights: these are the three points that save a dive. You check them on yourself and on your buddy."]]),
    m4: n("Sitting on the boat's tube, back to the sea.", null, "Just before rolling, what do you do?", [
      ["I check that the surface is clear behind me, one hand on the mask.", "You check that nobody is below, and you hold the mask and regulator so as not to lose them on impact."],
      ["I take the regulator out of my mouth so as not to rip it out when I fall.", "On the contrary: you keep the regulator in your mouth and hold it. You must be able to breathe on entering the water."],
      ["I roll right after Théo, so as not to lose sight of him.", "If you land on him, you can hurt him. You wait until he has moved away and the surface is clear."]]),
    m5: n("6 m, along the line. Your right ear hurts, it won't clear.", null, "What do you do?", [
      ["I pinch my nose and blow harder and harder until it clears.", "Forcing the manoeuvre can damage the eardrum or the inner ear. Let's see what happens…"],
      ["I keep going down: it usually ends up clearing lower down.", "Lower down, the pressure difference increases: and so does the pain. You never descend with an ear that won't clear."],
      ["I go up a metre or two and repeat the manoeuvre, gently.", "By going up a little, the pressure difference decreases and the tube opens more easily. Gently, without forcing."]]),
    m5bad: fin("Dive cancelled", "A crack, a sharp pain, then everything starts to spin. Théo takes you back to the surface. Nadia cancels your dive: off to the doctor.", ["An ear that won't clear: you go up a little, you try again gently.", "Never force the manoeuvre.", "If it still won't clear, you give up the dive."], { why: "Forcing a Valsalva on an ear that won't clear can tear the eardrum or hit the inner ear (vertigo). You should have gone up a little and tried again gently, or given up." }),
    m6: n("At the foot of the drop-off. The gorgonians are immense.", "You glance at your computer: 22 m. You went down without noticing.", "What do you do?", [
      ["I stay at 22 m but watch my computer closely.", "Watching changes nothing: the limit set by the DP is 20 m. You go back above it right away."],
      ["I warn Théo and we go back above 20 m together.", "The limit given by the DP is a contract. Two metres too many, you correct them at once, and you will talk about it on return."],
      ["I look at Théo's computer: if it shows less, we stay.", "Depth is not negotiated between two computers: beyond 20 m, you leave your privileges."]]),
    m7: n("18 m. You compare gauges.", "You: 130 bar. Théo: 100 bar.", "What do you do?", [
      ["We carry on: between the two of us, we have 115 bar left on average.", "An average means nothing: it is the lowest cylinder that decides for the group."],
      ["We carry on until I too reach the 100 bar checkpoint.", "The checkpoint applies to the first to reach it. Théo is there: we turn around now."],
      ["Turnaround: Théo has just reached our return checkpoint.", "It is the plan set on the boat: the first at 100 bar gives the signal, and the group returns together."]]),
    m8: n("15 m, on the way back. A column of bubbles shoots out of Théo's valve.", "His gauge drops visibly. He gives you the signal “I'm out of air”.", "What do you do?", [
      ["I present my octopus and hold him by the BCD, facing me.", "You give air first, you hold each other next: face to face, in contact, you can control everything."],
      ["I signal him to ascend fast: the surface is only 15 m away.", "Without air, he risks ascending holding his breath, lungs blocked. Let's see what follows…"],
      ["I show him the direction of the anchor line so that he reaches it alone.", "Without air, every second counts: you are his air source. You don't let him leave alone."]]),
    m8bad: fin("Emergency ascent", "Théo shoots towards the surface. He bursts out, coughs, spits a little blood. Nadia raises the alarm and brings the oxygen.", ["Buddy out of air: octopus first, contact next.", "You ascend together, slowly, breathing out.", "Never ascend holding your breath."], { why: "Without air, you panic and hold your breath: a fast ascent with full lungs exposes you to lung overpressure. You should have given him your octopus and ascended together, slowly." }),
    m9: n("Théo is breathing on your octopus. He is tense, breathing fast.", null, "How do you ascend?", [
      ["I inflate my BCD to take us both up faster.", "The BCD carries the group away. Let's see what happens…"],
      ["Face to face, holding him, slowly, each dumping their BCD.", "Slow speed, constant contact, regular dumping: the ascent stays under control even for two on one cylinder."],
      ["I position myself behind him and push him towards the surface by the cylinder.", "Behind him, you can see neither his face nor his regulator. You stay face to face to monitor."]]),
    m9b: n("9 m. You are rising faster and faster. The computer beeps: excessive speed.", null, "What do you do?", [
      ["I let it run: the sooner he is at the surface, the better.", "A fast ascent exposes you to lung overpressure and decompression sickness. You brake."],
      ["I dump my BCD fully, brake and we get back to a slow speed.", "Well recovered: the BCD expands on the way up, you have to dump it to keep a slow speed."],
      ["I let go of Théo to have both hands free and dump.", "Letting go of a diver who is breathing on your octopus risks losing him with no air. You dump with one hand."]]),
    m10: n("10 m. Your BCD inflates by itself as you ascend.", "At 15 m, it contained 3 litres of air.", "If you don't dump, how many litres will it contain at 5 m?", null, { calc: { e: "P × V stays constant. At 15 m: 2.5 bar × 3 L = 7.5. At 5 m (1.5 bar): 7.5 ÷ 1.5 = 5 L. The BCD swells as you ascend: you dump all through the ascent, otherwise it runs away.", hint: "Absolute pressure: 2.5 bar at 15 m, 1.5 bar at 5 m. P1 × V1 = P2 × V2." } }),
    m11: n("5 m. Théo is calmer. Your gauge: 100 bar.", "You are breathing as two on your 12 L cylinder. Each consumes 20 L/min at the surface.", "How many bar will a 3-minute stop at 5 m cost you?", null, { calc: { e: "At 5 m, 1.5 bar: each consumes 20 × 1.5 = 30 L/min, so 60 L/min for two. 3 min = 180 L. 180 ÷ 12 L = 15 bar. You will have about 85 bar left: the stop is possible.", hint: "Consumption for two = 2 × 20 × 1.5 L/min. Then litres ÷ cylinder volume = bar." } }),
    m12: n("Still 5 m. Your computer shows no compulsory stop.", null, "What do you do?", [
      ["The 3-minute safety stop: the air is enough and it calms everyone.", "The calculation shows it: there is air left for two. The safety stop ends the ascent gently."],
      ["We skip the stop: Théo has no cylinder left, we have to get out as fast as possible.", "Théo is breathing normally on your octopus and there is air left. There is no hurry: the stop remains recommended."],
      ["We stay at the stop until my gauge reaches 50 bar.", "A safety stop lasts about 3 minutes. Staying longer uses up your reserve for nothing."]]),
    m13: n("Surface. The boat is 50 m away.", null, "How do you ensure Théo's buoyancy?", [
      ["I press his inflator until his BCD is nice and full.", "His cylinder is empty: his inflator can no longer give anything. You have to inflate his BCD by mouth."],
      ["I inflate his BCD by mouth: his inflator has no air.", "Well spotted: empty cylinder = useless inflator. You inflate by mouth, then give the “OK” signal to the boat."],
      ["We keep the BCDs empty and kick to stay at the surface.", "Kicking exhausts you and your head goes under. At the surface, you float with your BCD, not with your legs."]]),
    m14: n("On board. Nadia listens to you.", "So, that dive?", "What do you tell her?", [
      ["That everything went well: we came up with no problem, no need to make a fuss.", "Keeping quiet about an incident stops the DP from monitoring Théo and having the cylinder checked."],
      ["Only that Théo's cylinder leaks, so that she has it serviced.", "The cylinder matters, but so do the 22 m, the ascent speed and Théo's condition: the DP must know everything."],
      ["Everything: the 22 m, the leak, the air sharing, the speed, and we monitor Théo.", "The report to the DP serves everyone's safety: monitoring Théo, having the cylinder serviced, learning the lessons."]]),
    end: fin("A dive under control", "Nadia nods: “You turned around at the right moment, handled the out-of-air and calculated your air at the stop. That is exactly what being autonomous means.”", ["Consumption at the bottom = surface consumption × absolute P; reserve 50 bar.", "The first at the return checkpoint gives the signal.", "Buddy out of air: octopus, contact, slow ascent.", "The BCD expands as you ascend: you dump.", "Empty cylinder: BCD inflated by mouth.", "Everything is told to the DP."])
  });

  S("n2-epave", { role: "Supervised diver to 40 m (N2)", title: "The Wreck of the Saint-Lys", sub: "35 m on a wreck with your guide: narcosis, a lost group and monitoring after the dive.", cast: { yann: "Yann, dive guide", ines: "Inès, N2 diver", helene: "Hélène, dive director" } }, {
    e1: n("The boat is pitching above the wreck.", "The deck of the Saint-Lys is at 35 m. Before descending, we revise.", "What is the absolute pressure on the wreck's deck?", null, { calc: { e: "1 bar of atmosphere + 35 ÷ 10 = 3.5 bar of water: 4.5 bar. Everything gaseous is compressed 4.5 times.", hint: "Absolute pressure = 1 + depth ÷ 10." } }),
    e2: n("Inès puts her slate away.", "Me, I consume 20 L/min at the surface.", "How many litres per minute will she consume on the deck, at 35 m?", null, { calc: { e: "20 L/min × 4.5 bar = 90 L/min: at 35 m, a cylinder empties 4.5 times faster than at the surface.", hint: "Consumption at the bottom = surface consumption × absolute pressure." } }),
    e3: n("Yann's briefing.", "The silt can rise very fast down there.", "If you lose sight of me, what do you do?", [
      ["We stay at the bottom, near the wreck, waiting for you to come back and get us.", "Waiting at the bottom uses air and decompression margin. The procedure is known to all: a short search, then ascent."],
      ["We hold each other, search for a minute around us, then ascend together.", "A short search on the spot, then ascent respecting speed and stops. The guide does the same: you meet at the surface."],
      ["We ascend right away, as fast as possible, to warn the boat.", "A fast ascent from 35 m is dangerous. You search a little, then ascend at normal speed."]]),
    e4: n("12 m, along the descent line.", "Inès stops: her mask fills with water. She looks at you, eyes wide open.", "What do you do?", [
      ["I signal her to go up alone and clear it calmly at the surface.", "You never send a diver alone to the surface. And a mask is cleared underwater."],
      ["I look her in the eyes and show her: blow through the nose, hand on top of the mask.", "Eye contact reassures, and the skill is shown: air through the nose, top of the mask held, head tilted up a little."],
      ["I give her my octopus: with water in her mask, she breathes badly.", "She has air: it is her mask that is the problem. Giving her your octopus adds confusion."]]),
    e5: n("35 m, on the deck. The propeller is covered in gorgonians.", "Inès laughs into her regulator. She no longer answers your signals and heads towards a narrow opening in the hull.", "What do you do?", [
      ["I hold her by the arm, warn Yann and we go up a few metres.", "Laughing for no reason, no longer answering: probable narcosis. It eases when you go up a little. And you never enter a wreck without training."],
      ["I follow her inside to get her back before she goes further in.", "Entering a wreck without training, narcosed, is the perfect trap. Let's see what happens…"],
      ["I let her: she looks like she is having a very good time.", "A teammate who no longer responds normally is in danger. It is a warning, not a good time."]]),
    e5b: n("In the hold. Your fin stirs up the silt: you can't see anything any more.", "You still have your hand on Inès's arm.", "What do you do?", [
      ["I grope around the hold to find the opening we came in by.", "Groping blindly stirs up even more silt and uses air. You come out towards the light, calmly."],
      ["I kick very hard upwards: there must be an exit above.", "Kicking hard stirs up the silt and makes you breathless. And above may be the deck: you can get stuck."],
      ["I keep hold of Inès, I come out slowly towards the glow, without touching the bottom.", "Well recovered: calm, contact, gentle kicking towards the light. Once outside, you go up a few metres."]]),
    e6: n("32 m. A cloud of silt envelops you.", "When it clears, Yann has disappeared.", "What do you do?", [
      ["We search the wreck to find him: he can't be far.", "Searching a wreck means getting lost in it and using your air. The planned procedure: a short search, then ascent."],
      ["We shoot up to arrive before him and raise the alarm.", "A fast ascent from 32 m exposes you to decompression sickness. Let's see…"],
      ["We hold each other, a one-minute look around, then we ascend together.", "It is the procedure announced by Yann: he ascends on his side, you meet at the surface."]]),
    e6bad: fin("Ascent too fast", "You burst out at the surface. Ten minutes later, Inès has pins and needles in her legs. Hélène raises the alarm and puts Inès on oxygen.", ["Group separated: one minute of searching, then a normal ascent.", "Ascent speed and stops are never sacrificed.", "Tingling after a dive: probable accident, oxygen and alert."], { why: "After a dive to 35 m, the tissues are loaded with nitrogen: a fast ascent with no stop makes bubbles appear. Group separated: short search, then a slow ascent with stops." }),
    e7: n("15 m. You ascend slowly, side by side.", "Your computers ask for an ascent at 10 m/min. You started the ascent at 32 m (you are at 15 m now) and the stop is at 3 m.", "In total, from the start at 32 m, how many minutes must this ascent to the stop last?", null, { calc: { e: "32 − 3 = 29 m to cover. 29 ÷ 10 = 2.9 min, a little under 3 minutes. Ascending faster risks decompression sickness.", hint: "Distance = 32 − 3 m. Time = distance ÷ speed." } }),
    e8: n("3 m, at the stop. You launch your buoy to signal your position.", "Your computer: 4-minute stop. Inès's: 6 minutes.", "How long do you stay at the stop?", [
      ["4 minutes: my computer has been the most reliable so far.", "Each computer calculates for its diver. The group always follows the most conservative."],
      ["5 minutes: the average of the two, that should be enough for each.", "An average makes no sense in decompression: Inès would be 1 minute short."],
      ["6 minutes for both: you follow the most conservative computer.", "The group stays together and follows the one that requires the most. And you have enough air for 6 minutes at 3 m."]]),
    e9: n("Surface. Yann is already there and signals you.", null, "What do you do on arrival?", [
      ["BCD inflated, “OK” signal to the boat, and I stay next to Inès.", "At the surface: float, signal, stay together. The group re-forms."],
      ["I take off my mask and regulator to breathe better and talk to Yann.", "Mask and regulator stay in place until you are on board: a wave arrives quickly."],
      ["I swim fast to the boat to tell Hélène what happened.", "Swimming fast just after the dive is an effort to avoid. And you don't leave Inès alone."]]),
    e10: n("On board, twenty minutes later.", "Inès says she has had a pain in her shoulder since getting out of the water.", "What do you do?", [
      ["It's surely the cylinder she carried: we wait until tomorrow to see.", "After a dive, joint pain is decompression sickness until proven otherwise."],
      ["Possible decompression sickness: oxygen, alert, and we don't leave her alone.", "Any pain or tingling after a dive: you think accident, put her on oxygen and alert the emergency services."],
      ["We have her drink plenty of water and lie down in the shade until the port.", "Drinking helps, but doesn't treat an accident. Oxygen and alert, without waiting."]]),
    end: fin("Well monitored", "The rescuers take charge of Inès, on oxygen from the start. Hélène tells you: “Your vigilance changed everything. We'll fill in the evacuation sheet together.”", ["4.5 bar at 35 m: consumption × 4.5.", "Narcosis: you go up a few metres. No wreck without training.", "Group separated: one minute of searching, then a normal ascent.", "The group follows the most conservative computer.", "Pain after a dive: oxygen and alert."])
  });
})();
