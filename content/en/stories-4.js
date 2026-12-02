/* Abysse Academy · EN content · adventures 4/7 */
(function () {
  const C = AA.content, S = C.storyEN, n = C.n, fin = C.fin;
  S("boss-n1", { role: "Supervised diver (N1)", title: "The Crab's Passage", sub: "With Maëlle and Paul, to the giant crab's crevice, 20 m. A small slip at the bottom can catch up with you at the stop…", cast: { maelle: "Maëlle, dive guide", paul: "Paul, N1 like you", odile: "Odile, dive director" },
    bossIntro: "At the bottom of the crevice, at 20 m, an immense crab blocks the way to open water. It waves its claws: signals, pressure, safety, it wants to check everything.",
    epilogue: "The crab backs away sideways and frees the passage. Maëlle shakes your hand at the surface: “You are ready for Level 2.”" }, {
    q1: n("On the boat, 8:45 a.m. Calm sea, water at 18 °C.", null, "What do you check?", [
      ["That it is well strapped; it was filled and checked this morning.", "You open it, read the pressure and breathe on both regulators: you don't rely on what you assume."],
      ["I open it, read the pressure, breathe on both regulators.", "It is the basic check before every dive: cylinder open, 200 bar, two regulators working."],
      ["I keep it closed until the entry to save air.", "A closed cylinder means out of air on the first breath."]],
      { talk: [["odile", "Maëlle, you take Paul and the newcomer. Crab's crevice, 20 m max, 40 minutes."], ["maelle", "Is your cylinder ready?"]] }),
    q2: n("Briefing, the site map on your knees.", "We come back with at least 50 bar. When your gauge reaches 100 bar, you show it to me.", "What is your role in the group?", [
      ["Follow Maëlle: she watches everyone's air.", "The guide watches, but everyone looks at their own gauge and warns without waiting."],
      ["Stay close to her, watch my air and Paul, warn at the slightest problem.", "An N1 dives supervised, but remains an actor in their own safety: air, buddy, signals."],
      ["Take photos: Maëlle takes care of safety.", "The photos can wait: you stay attentive to your air and your group."]]),
    q3: n("Sitting on the edge of the boat, back to the sea. Maëlle counts: “three, two…”", null, "Just before the backward roll?", [
      ["One hand on the mask and regulator, the other on the strap, I look behind.", "Mask and regulator held, and you check that nobody is in the water behind you."],
      ["I inflate my BCD fully to come back up fast after the entry.", "A slightly inflated BCD is enough to float. The priority: mask, regulator, and nobody behind."],
      ["I take off my mask so it doesn't get lost in the water.", "The mask is held with one hand: without it, you see nothing on arriving in the water."]]),
    q4: n("6 m, along the line. Paul stops and holds his ear.", null, "What do you do?", [
      ["I carry on: Maëlle will take care of it, she is right next to us.", "Your buddy is your responsibility too: you stop and warn."],
      ["I stop with him and signal Maëlle.", "You stay together. Paul goes up a metre and equalises gently, Maëlle waits.", ["maelle", "We wait for Paul. Gently."]],
      ["I signal him to pinch his nose and blow very hard.", "Blowing hard can injure the ear. You go up a metre and blow gently."]]),
    q5: n("12 m. Maëlle shows you her slate.", "At 20 m, the absolute pressure will be…?", "Absolute pressure at 20 m, in bar?", null, { calc: { e: "1 bar of air above the sea + 2 bar of water (1 bar every 10 m) = 3 bar absolute.", hint: "Absolute pressure = 1 + depth / 10." } }),
    q6: n("18 m. Your BCD lets you sink a little.", null, "What do you do?", [
      ["I kick upwards to stay at the same level.", "Kicking tires you and uses air: it is the BCD that corrects."],
      ["A small burst into the BCD, then I adjust with my breathing.", "The air in the BCD is compressed on the way down (Boyle-Mariotte): you add a little, then lung ballast fine-tunes."],
      ["I dump the BCD to settle on the bottom near the crevice.", "Dumping the BCD would make you sink even more, onto the attached life."]]),
    q7: n("20 m, in front of the crevice. Your gauge shows 100 bar.", "At the bottom, two enormous claws stick out of a rock.", "What do you do?", [
      ["I enjoy the crab: I'll show my pressure to Maëlle a bit later.", "Maëlle asked to be shown at 100 bar. Meanwhile, you consume without her knowing."],
      ["I show my gauge to Maëlle: 100 bar, as agreed.", "You apply what was agreed at the briefing: the guide can plan the turnaround in time.", ["maelle", "OK. We look at the crab and turn around."]],
      ["I breathe less to make the air last until the crab.", "Holding your breath causes breathlessness. You breathe normally and you warn."]]),
    q8: n("20 m. The crab comes out of the crevice and raises its claws.", null, "Paul wants to go and tickle its claw. What do you do?", [
      ["I let him, it will make a good photo.", "You don't touch wildlife: you disturb it and you can get hurt."],
      ["I go and find a stick to make it come out more.", "You don't provoke an animal: you observe it without disturbing it."],
      ["I wave my hand “no” to Paul and we stay at a distance.", "You observe without touching: the crab stays at home, and you stay safe."]]),
    q9: n("Ascent. Your BCD pulls you upwards.", null, "What do you do?", [
      ["I kick downwards to keep the same speed as Maëlle.", "The air in the BCD expands on the way up: you have to dump it, not fight it."],
      ["I dump a little from the BCD and ascend at Maëlle's pace.", "On the way up, the air in the BCD expands (Boyle-Mariotte): you dump regularly to keep a slow speed."],
      ["I inflate a bit more to ascend without effort.", "That is a guaranteed balloon ascent: too fast, dangerous."]]),
    q9bad: fin("Balloon ascent", "Your BCD carries you to the surface in a few seconds. Maëlle shoots up behind you in a panic.", ["On the way up, you dump the BCD.", "Slow speed, at the guide's pace."], { why: "By inflating on the ascent, the air expands even more: the speed runs away. You dump." }),
    q10: n("A 3-minute safety stop at 3 m.", null, "How do you hold your stop?", [
      ["Hanging on to the line, letting myself rise and fall with the swell.", "The swell makes you yo-yo: you stabilise with the BCD, near the line without hanging on it."],
      ["Stable with the BCD, near Maëlle, watching my computer.", "Stabilised, not kicking, at the requested depth, near the guide."],
      ["I shorten it: 3 m is almost the surface.", "The safety stop is done in full: it helps eliminate the nitrogen."]]),
    q10x: n("Stop at 3 m. Your gauge: 35 bar.", "She discovers your pressure and her eyes widen: you are below the reserve.", "What do you do?", [
      ["I do the whole stop next to her, ready to take her octopus.", "You finish the stop: there is enough air for 3 minutes at 3 m. The guide stays right by you, octopus ready."],
      ["I get out right away to keep some air.", "Skipping the stop to keep air makes no sense: you have enough for it, with the guide beside you."],
      ["I breathe as little as possible until the end of the stop.", "Holding your breath makes you breathless. Breathe normally, Maëlle is there."]]),
    q11: n("Surface. The boat is 30 m away.", null, "What do you do on reaching the surface?", [
      ["I take out my regulator and breathe the fresh air.", "You keep the regulator (or snorkel) until you are on board: a wave arrives quickly."],
      ["I inflate my BCD, keep the regulator and signal “all is well” to the boat.", "Buoyancy first, regulator in mouth, then the “OK” signal to the boat, arm in a loop above the head."],
      ["I swim to the boat without waiting for Paul.", "The group stays together until the boat."]]),
    end: fin("The crab blocks the crevice", "On the next dive, you go back to the crevice. The crab is there, claws raised. Maëlle smiles behind her mask: it is your exam.", ["3 bar at 20 m.", "You show your gauge at the agreed checkpoints.", "You dump the BCD while ascending.", "A stable stop, no yo-yo."])
  });

  S("boss-n2", { role: "Supervised diver to 40 m (N2)", title: "Towards the Big Blue", sub: "Supervised at 40 m, at the foot of the Guardian's drop-off. Narcosis, calculations, a live free-flow… The Guardian only lets through those who know.", cast: { lou: "Lou, dive director", yanis: "Yanis, dive guide (N4)", sam: "Sam, your N2 buddy" },
    bossIntro: "At the foot of the drop-off, at 40 m, an immense shadow detaches itself from the blue. The Guardian, a centuries-old grouper, stares at you. Physics, physiology, calculations, rules: it only lets through those who know.",
    epilogue: "The Guardian slowly moves aside and returns to its crevice. Lou is waiting for you at the surface: “The big blue is open to you. RIFAP and N3, your choice.”" }, {
    q1: n("The boat. Lou unfolds the map of the drop-off.", null, "Absolute pressure at 40 m in the sea?", [
      ["4 bar", "That is the relative pressure (water alone). With the atmosphere: 5 bar."],
      ["5 bar", "1 bar of air + 4 bar of water = 5 bar absolute."],
      ["40 bar", "You add 1 bar every 10 m, not per metre."]],
      { talk: [["lou", "The Guardian lives at 40 m. You go there supervised by Yanis: it is the limit of your level."], ["yanis", "Before we jump, a question: the pressure down there?"]] }),
    q2: n("Sam does his calculations, slate on his knees.", "I consume 20 L/min at the surface. And at 40 m?", "His consumption at the bottom?", [
      ["80 L/min", "You multiplied by the relative pressure (4). You need the absolute: 5."],
      ["100 L/min", "20 × 5 bar = 100 L/min. The cylinder empties five times faster than at the surface."],
      ["60 L/min", "That would be true at 20 m (3 bar). At 40 m: 5 bar."]]),
    q2c: n("Sam takes out his slate.", "My cylinder is 15 L, filled to 200 bar. I keep 50 bar as a reserve. And at the bottom, I consume 100 L/min.", "How many minutes at the bottom, at most, before dipping into his reserve?", null, { calc: { e: "Usable air: (200 − 50) × 15 = 2,250 L. At 100 L/min at the bottom: 2,250 / 100 = 22.5 minutes, descent included. In reality you keep a margin for the ascent.", hint: "Usable litres = (pressure − reserve) × cylinder volume, then divided by the consumption at the bottom." } }),
    q3: n("38 m. The drop-off plunges into the blue.", "Sam laughs, shows you a fish… then the void, his mind absent.", "Your analysis?", [
      ["He's having fun: I let him enjoy the view.", "A teammate who no longer responds normally is a warning sign."],
      ["Possible narcosis: I take him by the arm, we go up a few metres.", "Narcosis depends on the nitrogen partial pressure: it eases when you go up a few metres.", ["yanis", "Well spotted. We go up to 35 m."]],
      ["We go down further to see if it passes as we get used to it.", "Deeper = stronger narcosis, and beyond 40 m you leave the N2 privileges. Let's see…"]]),
    q3b: n("42 m. Your computer beeps: you have exceeded 40 m.", "Sam is floating, his gaze empty. You have trouble reading your own instruments.", "What do you do?", [
      ["I stare at my computer until it passes.", "Narcosis doesn't pass by staying at the same depth."],
      ["I take Sam by the arm and signal Yanis: we go up a few metres.", "Going up a few metres lowers the nitrogen partial pressure: the narcosis fades."],
      ["I go down to find Yanis, who is a bit lower.", "Going down makes narcosis worse. You go up and you signal each other."]]),
    q35: n("36 m. An enormous shadow comes out of a crevice. The Guardian.", null, "What do you do?", [
      ["I hold out a piece of fish so that it comes closer.", "You don't feed wildlife: it changes its behaviour. You observe."],
      ["I hold Sam back with a gesture: we stay at a distance, we observe it.", "The grouper is protected: no contact, no food. It is it that decides to approach.", ["yanis", "Perfect. It watches us leave."]],
      ["I go down below it to photograph it from underneath.", "Going down below the group is stepping outside the set framework and risking exceeding 40 m."]],
      { talk: [["sam", "It's huge! I'm going to stroke its head…"]] }),
    q4: n("30 m. Your computer and Sam's don't say the same thing.", null, "Which one do you follow?", [
      ["The one that gives the most time: it is the newest.", "The group follows the most conservative, not the most convenient."],
      ["We average them so as not to lengthen too much.", "An average makes no sense for decompression."],
      ["The one that requires the most stops: the most conservative.", "It is the group rule: you follow the most cautious computer."]]),
    q4r: n("25 m. Pschhhh! Sam's regulator starts to free-flow.", null, "Free-flow! Step in!", null, { rescue: { e: "Free-flow: Sam's regulator blows and empties his cylinder. He keeps breathing on it, mouth ajar, while you present your octopus. Once the swap is done, you hold each other, warn the guide, and ascend together at a controlled speed, managing the BCDs. At the stop, you stay held.", steps: [{ t: "Present my octopus, mouthpiece towards him" }, { t: "Hold him by the BCD strap" }, { t: "Signal the guide: out of air, we ascend" }, { t: "Ascend together, dumping our BCDs" }], traps: [{ t: "Ascend alone to fetch help from the boat", e: "You never leave a diver out of air: you are his only source of air." }, { t: "Rip out his free-flowing regulator", e: "As long as it flows, it still gives air. He keeps it until he has your octopus in his mouth." }, { t: "Inflate his BCD to make him ascend fast", e: "Uncontrolled ascent: lung overpressure and decompression sickness." }] } }),
    q4c: n("Sam is breathing on your octopus. Your BCD starts to inflate by itself.", "At 30 m, it contained 3 litres of air.", "Without dumping, how many litres will it contain at 5 m?", null, { calc: { e: "P × V stays constant (Boyle-Mariotte's law). At 30 m, 4 bar × 3 L = 12. At 5 m, the absolute pressure is 1.5 bar: 12 / 1.5 = 8 L. The BCD has almost tripled: you dump while ascending.", hint: "P1 × V1 = P2 × V2, with absolute pressures (1 + depth / 10)." } }),
    q5: n("Stop at 3 m. The Guardian has followed you with its eyes, way down below.", null, "Sam has breathed on your octopus again. How do you do the stop?", [
      ["Each on our own: Sam recovered his own regulator.", "His cylinder is almost empty after the free-flow: he stays on your octopus, and you stay held."],
      ["Together, held by the strap, Sam on my octopus, Yanis beside us.", "The stop is done in full, together. After an out-of-air, you stay linked all the way to the surface."],
      ["We skip it: after an incident, better to get out fast.", "Skipping the stop adds a risk of decompression sickness. There is enough air to do it."]]),
    q6: n("On board. Lou listens to you tell it.", "One last question before I let you face the Guardian.", "Who sets the parameters of an autonomous N2 group?", [
      ["The divers themselves, since they are autonomous.", "They prepare the dive, but within the framework set by the DP."],
      ["The dive director.", "The DP sets depth and time; the group organises itself within it."],
      ["The most experienced in the group, according to their logbook.", "It is the dive director who sets the framework."]]),
    end: fin("The Guardian awaits you", "The next day, Lou confides in you: “The Guardian only lets through those who master all of N2. Today, it is your turn.”", ["5 bar at 40 m, consumption × 5.", "Narcosis: you go up a few metres.", "Free-flow: octopus, you hold each other, controlled ascent.", "You follow the most conservative computer."])
  });

  S("boss-rifap", { role: "Rescuer (RIFAP)", title: "The Reef First-Aid Kit", sub: "A diver surfaces in distress off the reef. Live exit from the water, oxygen, alert: the moray guards the kit and watches every action.", cast: { nadia: "Nadia, dive director", lisa: "Lisa, rescuer like you", bruno: "Bruno, diver from group 3" },
    bossIntro: "The first-aid kit has slipped to the bottom of the reef. The moray has coiled around it. Alert, oxygen, assessment: prove you know how to react without hesitating, and it will give it back to you.",
    epilogue: "The moray unwinds its coils and pushes the kit towards you. Nadia nods: “Initiator, now. You know how to protect others.”" }, {
    q1: n("On the boat, 11 a.m. Bruno surfaces at 20 m, alone.", "He waves an arm… then his head tips back.", "Your first action?", [
      ["I call the emergency services right away on the VHF.", "The alert will come soon, but first: the DP must know, and someone must go and get Bruno."],
      ["I shout to Nadia and get in the water, kitted up, to go and get him.", "You warn the DP and you intervene fast: every second counts for an unconscious diver at the surface.", ["nadia", "Go! Lisa, prepare the oxygen."]],
      ["I wait to see if he comes round on his own.", "A head that tips back at the surface is a loss of consciousness: you intervene right away."]]),
    q2: n("By the time you arrive, Bruno has sunk: he is inert at 4 m, regulator out of his mouth.", null, "Bring him back to the boat!", null, { rescue: { e: "Unconscious diver below the surface: you grasp him firmly, bring him up controlling the speed with the BCDs, then at the surface you give him buoyancy, clear his airway (regulator removed, head tilted back), alert the boat and tow him, face out of the water, to the ladder.", steps: [{ t: "Grasp him firmly by the BCD strap" }, { t: "Bring him up, managing our BCDs" }, { t: "Inflate his BCD, remove his regulator, tilt his head back" }, { t: "Give the distress signal to the boat" }, { t: "Tow him, face out of the water, to the ladder" }], traps: [{ t: "Leave him his mask and regulator so that he breathes", e: "Unconscious, he no longer holds his regulator: he risks swallowing water. At the surface, you remove it and tilt the head back." }, { t: "Leave him floating to go and get help", e: "You never leave a victim alone in the water. You alert by signal and bring them back." }, { t: "Inflate his BCD fully so that he rises by himself", e: "An uncontrolled ascent makes everything worse: lung overpressure, decompression sickness. You ascend with him." }] } }),
    q3: n("Bruno is lying on the deck. He doesn't answer when spoken to, but he is breathing.", null, "What do you do with him?", [
      ["I leave him on his back and raise his legs.", "Unconscious and breathing: you protect his airway by putting him on his side."],
      ["I put him in the recovery position and Lisa prepares the oxygen.", "The recovery position keeps the airway clear. Oxygen right away, with a high-concentration mask."],
      ["I sit him against the cabin so that he breathes better.", "Sitting, an unconscious person risks toppling and choking. You put him on his side."]]),
    q4: n("Lisa opens the oxygen cylinder.", "What flow do I set?", "What do you answer?", [
      ["2 L/min, to make the cylinder last as long as possible.", "Too low: with the high-concentration mask, you need 15 L/min to breathe almost pure oxygen."],
      ["15 L/min, on the high-concentration mask, bag inflated.", "15 L/min with the reservoir bag inflated: the victim breathes a maximum concentration of oxygen.", ["lisa", "Fifteen litres. The bag is inflating."]],
      ["As high as the cylinder goes, flat out, to go faster.", "The recommended flow is 15 L/min. Beyond that, you empty the cylinder without benefit."]]),
    q5: n("Nadia hands you the VHF.", "Raise the alarm. We are at sea, two miles from the port.", "Who do you call?", [
      ["15 on my mobile phone, as on land.", "At sea, it is the CROSS that coordinates: VHF channel 16 (or 196 from a mobile)."],
      ["The club, so that it warns the family and the emergency services.", "You call the sea rescue directly: the CROSS, by VHF channel 16 or on 196."],
      ["The CROSS, on VHF channel 16.", "At sea, the CROSS coordinates the rescue (VHF 16, or 196 by phone). It liaises with the doctor."]]),
    q6: n("The oxygen cylinder: 5 litres, at 200 bar. Flow: 15 L/min.", null, "How many minutes of oxygen, roughly?", null, { calc: { e: "5 L × 200 bar = 1,000 L of oxygen. At 15 L/min: 1,000 / 15 ≈ 66 minutes. You therefore plan a relay if the helicopter is far.", hint: "Available litres = volume × pressure, divided by the flow." } }),
    q7: n("Ten minutes later. Bruno opens his eyes.", "I'm fine… take this mask off me.", "And the oxygen?", [
      ["We keep it until the doctor's advice, and I stay next to him.", "Even if he is better, the oxygen continues until medical care takes over. You reassure him and monitor.", ["bruno", "OK… Thank you."]],
      ["I take it off since he is awake and better.", "Improvement does not mean recovery: the oxygen continues until medical advice."],
      ["I lower it to 5 L/min to save the cylinder.", "Below 15 L/min, the high-concentration mask loses its efficiency. You keep the flow."]]),
    q7x: n("Five minutes without oxygen. Bruno goes pale, he complains of tingling in his legs.", null, "What do you do?", [
      ["I give him a sweet coffee to perk him up.", "No stimulating drink. You put the oxygen back and you report the worsening."],
      ["I put the oxygen back at 15 L/min and report the worsening to the CROSS.", "The signs are coming back: oxygen immediately, and the progress is passed on to the rescuers."],
      ["I make him walk on the deck to get the circulation going.", "Effort makes decompression sickness worse. Rest, oxygen, alert."]]),
    q8: n("The helicopter arrives above the boat.", null, "What do you pass on to the rescuer?", [
      ["Just his name: they will do the assessment themselves.", "The rescuers need everything you know: dive, symptoms, time, care given."],
      ["His dive logbook: everything is written there.", "The logbook doesn't say what happened today. You pass on the complete evacuation sheet."],
      ["The evacuation sheet: dive profile, symptoms, times, oxygen given.", "Depth, time, stops, time of the symptoms, progress, oxygen since what time: it all helps the chamber."]]),
    end: fin("The moray and the kit", "In the evening, you dive on the reef. At the bottom, the red kit… and the moray coiled around it, mouth open. It is waiting to see whether you really know.", ["Unconscious at the surface: buoyancy, airway, distress signal, tow.", "Unconscious and breathing: recovery position and oxygen.", "Oxygen: 15 L/min on a high-concentration mask.", "At sea: the CROSS, VHF 16 or 196."])
  });
})();
