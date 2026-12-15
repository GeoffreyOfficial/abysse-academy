/* Abysse Academy · EN content · adventures 7/7 */
(function () {
  const C = AA.content, S = C.storyEN, n = C.n, fin = C.fin;
  const RESC_E = "A breathless diver breathes fast and shallow: carbon dioxide builds up, he feels he is short of air and wants to shoot up at once. You control him face to face, make him exhale fully to break the breathlessness, then bring him up managing the BCDs at a slow speed. At the surface: buoyancy first, then the distress signal.";
  const RESC_STEPS = [{ t: "Face him and catch his eye" }, { t: "Grab him firmly by his BCD" }, { t: "Signal him to exhale fully, slowly" }, { t: "Bring him up, managing our BCDs" }, { t: "At the surface: inflate his BCD" }, { t: "Give the distress signal to the shore" }];
  const RESC_TRAPS = [
    { t: "Give him my backup regulator", e: "He has air: his problem is breathlessness (too much carbon dioxide). He needs to exhale, not another regulator." },
    { t: "Let go of him to fetch Léna", e: "You never leave a diver in difficulty alone. You stay with him." },
    { t: "Inflate his BCD fully so that he rises", e: "An uncontrolled ascent risks lung overpressure and decompression sickness." }];
  S("n2-fosse", { role: "Autonomous diver (N2)", title: "The 20 m Pit", sub: "Autonomy training. Your buddy slept badly… and is going to panic. It's up to you to step in, live.", cast: { lena: "Léna, dive director", malik: "Malik, your N2 buddy" } }, {
    f1: n("Edge of the pit, 19 h. The water is at 28 °C.", null, "What do you answer Malik?", [
      ["It'll be fine: you'll recover quietly during the descent.", "Fatigue and effort just before diving promote breathlessness. You should have told Léna and planned a calm dive.", ["malik", "Totally. Come on, let's get in the water!"]],
      ["We tell Léna, and plan a calm dive with no effort.", "Fatigue and effort before diving promote breathlessness. The DP must know: they are the one who adapts the dive.", ["lena", "Thank you for telling me. Stay relaxed, and at the slightest doubt, you ascend."]],
      ["Breathe faster for five minutes, it will wake you up.", "Breathing fast and shallow is precisely the start of breathlessness. You tell the DP and stay calm."]],
      { talk: [["lena", "Autonomy training: 20 m maximum, 30 minutes, you exit at 50 bar."], ["malik", "I slept badly and I ran from the car park… But it'll be fine, let's go!"]] }),
    f2: n("You kit up. Malik has a 15 L cylinder at 200 bar.", "At the surface, I consume 25 L/min. How much at 20 m?", "His consumption at the bottom of the pit, at 20 m?", null, { calc: { e: "At 20 m, the absolute pressure is 3 bar: 25 × 3 = 75 L/min. If he gets breathless, it will be much more: his cylinder would empty even faster.", hint: "Consumption at depth = surface consumption × absolute pressure (1 + 20/10)." } }),
    f3: n("Descending along the wall of the pit. Malik kicks hard to go down faster.", null, "What do you do?", [
      ["I follow him at the same pace so as not to lose sight of him.", "Kicking hard to descend is a pointless effort that makes you breathless. You must slow him down."],
      ["I dump my BCD fully to go down faster than him.", "You risk sinking too fast and missing your ears. You descend calmly, together."],
      ["I signal him to slow down and let himself sink with the BCD.", "You descend without effort: the BCD and the lung ballast do the work. Less effort, less breathlessness."]]),
    f4: n("16 m. Malik is breathing fast, his bubbles come out continuously.", null, "Which signal do you make first?", [
      ["The “are you OK?” signal, positioning myself in front of him.", "You first ask what is wrong, face to face, to see his eyes and his answer."],
      ["The “ascend” signal, and I start to go up.", "Before ascending, you need to know what is going on and stay with him: if he panics, he won't follow you calmly."],
      ["The “OK” signal, to show him everything is fine.", "He doesn't look fine: you ask “are you OK?” rather than asserting that everything is fine."]]),
    f5: n("18 m. Malik's eyes widen. He points to the surface: he wants to go up, right now.", null, "Malik is panicking. Step in!", null, { rescue: { e: RESC_E, steps: RESC_STEPS, traps: RESC_TRAPS } }),
    f5x: n("19 m. Tired since the start, Malik cracked sooner: he is already trying to rip out his regulator.", null, "Malik is panicking, and fast. Step in!", null, { rescue: { e: RESC_E, steps: RESC_STEPS, traps: RESC_TRAPS } }),
    f6: n("At the surface, at the edge. Malik is catching his breath. Léna arrives.", null, "What do you tell Léna?", [
      ["Nothing serious: we change and we don't talk about it again.", "An incident is always reported to the DP: they decide on the monitoring, and it helps the whole club."],
      ["Malik got breathless at 18 m: controlled ascent, no stop.", "You tell the DP everything: depth, what happened, the speed, the skipped stop. They monitor Malik and give oxygen if signs appear."],
      ["He's better: we go back down to finish the planned thirty minutes.", "After an incident, the dive is over. And Malik must be monitored."]]),
    f7: fin("Malik is safe", "Léna monitors him for twenty minutes: no worrying sign. “You did exactly what was needed,” she says.", ["Fatigue and effort before the dive: you tell the DP.", "Breathlessness: face to face, you hold on, make him exhale fully.", "Controlled ascent: the air in the BCDs expands, you dump (Mariotte).", "Every incident is reported to the DP."])
  });
  S("n2-derive", { role: "Supervised diver to 30 m (N2)", title: "The Cap Corbeau Drift", sub: "The current carries you along the cape. Two kilos too many at the start can complicate everything at the stop…", cast: { marc: "Marc, dive director", yanis: "Yanis, group guide (N4)", clara: "Clara, your N2 buddy" } }, {
    d1: n("On the boat, off Cap Corbeau. A one-knot current is forecast.", null, "What do you answer Clara?", [
      ["I take two less: I'll come up more easily at the stop.", "Underweighted, you risk not holding your stop at the end of the dive, when the cylinder has become several kilos lighter in air."],
      ["Yes, two kilos more, it's safer in the current.", "Too heavy, you compensate with more air in the BCD: that volume varies with depth (Mariotte), and stabilising becomes difficult, especially at the stop.", ["clara", "Great, we'll go down like stones!"]],
      ["No: I keep my usual weighting, checked at equilibrium.", "The right weighting is checked at equilibrium at the surface, with the cylinder almost empty. You don't make it heavier to descend faster.", ["clara", "Well… I'll keep mine too, then."]]],
      { talk: [["marc", "Drift along the cape: 30 m maximum, 45 minutes. The boat follows your bubbles and Yanis's surface marker buoy."], ["clara", "I'm taking two kilos more to go down fast in the current. Do you want some too?"]] }),
    d2: n("The boat positions itself upstream of the cape.", "Is everyone ready? Let's go.", "How do you enter the water?", [
      ["Everyone rolls in when ready, we meet at the bottom.", "In a current, those waiting at the surface are swept away. Let's see…"],
      ["Together, on Yanis's signal, and we descend without waiting.", "On a drift, you enter together and descend immediately: otherwise the current scatters the group before the descent."],
      ["We wait for each other at the surface, BCDs inflated, to regroup.", "While you wait, the current carries you far from the site. You descend straight away, together."]]),
    d2bad: fin("Group scattered", "Clara rolled in a minute after you: the current has already carried her fifty metres away. Marc cancels the dive and picks everyone up at the boat.", ["Drift: grouped entry, on the signal.", "Immediate descent, without waiting at the surface."], { why: "On a drift, the entry is grouped and the descent immediate. Otherwise the current separates the group." }),
    d3: n("Descending into the blue. The current pushes you, the speed increases.", null, "What do you do with your BCD?", [
      ["I inject a little air, in small touches, to stay level with Yanis.", "As you descend, the air in the BCD compresses: you add some bit by bit to keep a controlled descent."],
      ["I let it be and I'll dump everything once at the bottom.", "With no air in the BCD, you sink faster and faster: you risk exceeding the depth and missing your ears."],
      ["I kick upwards to brake the descent.", "Kicking to compensate makes you breathless. The BCD must stabilise you."]]),
    d4: n("28 m. You stabilised with 2 L of air in your BCD.", null, "If you went up to 8 m without dumping, what volume of air would your BCD hold?", null, { calc: { e: "At 28 m, 3.8 bar; at 8 m, 1.8 bar. P × V stays constant: 3.8 × 2 = 7.6, and 7.6 ÷ 1.8 ≈ 4.2 L: more than double. That's why you dump as you ascend!", hint: "P1 × V1 = P2 × V2. Absolute pressure = 1 + depth / 10." } }),
    d5: n("Along the cape, the current strengthens. Behind you, Clara kicks hard and falls behind.", null, "What do you do?", [
      ["I join Yanis in front: Clara will catch up with the current.", "You never let a teammate fall behind: in a current, the gap grows quickly and the group scatters."],
      ["I signal her to kick harder to keep up.", "Kicking hard at 26 m guarantees breathlessness. You must warn the guide."],
      ["I stay with Clara and alert Yanis by showing him she is struggling.", "You stay together and the guide is warned: they adapt the dive (closer to the bottom, shorter)."]]),
    d6: n("Yanis regroups you in the shelter of a rock. He writes on his slate.", "“Ascent in 5 min. Your pressures?” Clara shows 90 bar.", "What do you do?", [
      ["I show my 120 bar, then point to Clara, already under 100 bar.", "Everyone announces their air, and you watch over the other: the lowest sets the group's return."],
      ["I make the “OK” signal without looking at my gauge.", "“OK” means nothing to the guide: they need your real pressure to decide."],
      ["I show my 120 bar: Clara will announce her air herself.", "In a group, everyone also watches over the other. Clara has dropped below 100 bar: that changes Yanis's decision."]]),
    d7: n("Safety stop at 3 m under Yanis's marker buoy. The swell makes the line dance.", null, "How do you hold your stop?", [
      ["I grip the buoy line hard so as not to move.", "Pulling on the line sinks the buoy and hinders Yanis. You stabilise on your own, with the BCD and the lung."],
      ["I stabilise with the BCD and my breathing, near the line, without pulling it.", "At the stop, you stay stable at the right depth with the BCD and the lung ballast, without pulling on the buoy."],
      ["I go up to 1 m to see if the boat is coming.", "The stop is made at 3 m for its whole duration. The boat follows the buoy: it will know where you are."]]),
    d7x: n("Stop at 3 m. With your two extra kilos, you sink: 4 m, 5 m… Your BCD is already well inflated.", null, "What do you do?", [
      ["I grab Yanis's line to hold my depth.", "You drag the buoy towards the bottom and the whole group with it. Correct with the BCD."],
      ["I kick hard upwards until the end of the stop.", "You get breathless and your depth yo-yos. A small injection into the BCD is enough."],
      ["I inject in small touches, settle at 3 m and watch my computer.", "Too heavy, you compensate with the BCD, gently: near the surface, each touch of air counts double. And on return, you review your weighting."]]),
    d8: n("Surface. Chop. The boat approaches.", null, "What do you do at the surface?", [
      ["I swim to the ladder right away to get on first.", "The boat is approaching: swimming towards it risks the propeller. You wait grouped for the pilot's signal."],
      ["BCDs inflated, grouped, we wait for the pilot's signal to approach.", "At the surface: buoyancy, group together, and you wait for the pilot to stop the propeller and signal you to approach."],
      ["I remove my regulator and push my mask up onto my forehead.", "In chop, you keep mask and regulator (or snorkel) until the boat: one wave is enough to swallow water."]]),
    d9: fin("A fine drift", "Marc picks you all three up. “What a current today! Well done, the group.”", ["Drift: grouped entry, immediate descent.", "The right weighting is checked at equilibrium, not to descend fast.", "The lowest in air sets the group's return.", "At the surface: grouped, you wait for the pilot's signal."])
  });
  S("n2-grotte", { role: "Supervised diver (N2)", title: "The Cave of Echoes", sub: "A big chamber open on both sides, at 15 m. A forgotten torch can leave you in the dark…", cast: { ines: "Inès, group guide (N4)", sam: "Sam, your N2 buddy" } }, {
    g1: n("On the boat, in front of the cliff.", null, "And you?", [
      ["No torch: with two exits, daylight is enough.", "At the back of a cave, daylight isn't enough to see the relief or your gauge. And it's one of Inès's instructions."],
      ["My main torch AND my backup torch, both charged.", "In a cavity, a torch can fail: the backup torch isn't a luxury, it's the safety rule.", ["sam", "Okay, fine… I'll go and get mine too."]],
      ["Like Sam: one good main torch is enough.", "In a cave, a torch can fail: the backup torch is compulsory, it was Inès's instruction.", ["sam", "There! We travel light."]]],
      { talk: [["ines", "The Cave of Echoes: a chamber at 15 m, open on both sides. You can always see the light of the exit. Everyone takes a main torch and a backup torch."], ["sam", "I'm just taking my big torch. The small one is never used."]] }),
    g2: n("Inès's briefing in front of the site map.", null, "In the cave, how does the group move?", [
      ["Everyone explores at their own pace: the chamber isn't that big.", "In a cave you never scatter: you stay grouped behind the guide."],
      ["In single file behind Inès, the exit always in sight, without touching the bottom.", "You follow the guide, keep the light of the exit in sight and don't touch the bottom so as not to stir up silt."],
      ["We can go to the end of the gallery if we have enough air.", "Beyond the zone where you can see the exit, it is cave diving: other training, other equipment."]]),
    g3: n("Cave entrance, 12 m. The bottom is covered with very fine silt.", null, "How do you kick?", [
      ["Big powerful kicks, to cross quickly.", "Every kick stirs up silt. Let's see what happens…"],
      ["Gentle kicking, legs slightly raised, away from the bottom.", "Slow kicking with legs raised: the silt stays on the bottom and so does the visibility."],
      ["I push off the bottom with my hands.", "Touching the bottom stirs up silt and damages fixed life. You stabilise with the BCD."]]),
    g3x: n("A cloud of silt rises around you: you can't see your hands any more.", null, "What do you do?", [
      ["I kick harder to get out of the cloud.", "You stir up even more silt and risk losing the group."],
      ["I stop, keep contact with Sam and look for the light of the exit.", "You stay still, keep physical contact with your teammate and take your bearings from the exit light, then follow Inès."],
      ["I go straight up above me to find clear water.", "In a cave there is a ceiling above you: you never ascend vertically."]]),
    g4: n("In the chamber, at 15 m. Your main torch flickers… then goes out.", null, "What do you do?", [
      ["I shake my torch to relight it, and carry on.", "A torch that has failed can fail again. Backup torch, and you warn the group."],
      ["I carry on without a torch, following Sam's bubbles.", "With no light in a cave, you see neither the ceiling nor your instruments. Backup torch immediately."],
      ["I switch on my backup torch and warn Inès: we exit.", "A torch failing in a cave: backup torch, you warn the guide, and the group exits. That's the rule."]]),
    g4x: n("Your torch goes out. You have no backup torch: it is dark all around you.", null, "What do you do?", [
      ["I stay still, wave my hand in Sam's beam and hold on to him.", "In the dark, you don't move, you signal yourself in your teammate's light, keep contact and exit with the group towards the light."],
      ["I head to where I think the exit is.", "With no light, you risk getting lost or going deeper in. You signal yourself and keep contact."],
      ["I go straight up above me to find the surface.", "There is a ceiling above you: you never ascend vertically in a cave."]]),
    g5: n("Towards the exit. Sam shows his gauge: 100 bar in a 12 L cylinder.", "Reserve: 50 bar. Sam consumes 20 L/min at the surface.", "At 15 m, how many minutes before Sam dips into his reserve?", null, { calc: { e: "At 15 m, 2.5 bar: 20 × 2.5 = 50 L/min. Air before the reserve: (100 − 50) × 12 = 600 L. 600 ÷ 50 = 12 min. Enough to exit and ascend calmly.", hint: "Available air = (100 − 50) × 12 L. Consumption at 15 m = 20 × (1 + 15/10)." } }),
    g6: n("Outside the cave, you ascend along the cliff.", null, "How do you ascend?", [
      ["Fast: that was close, better to get out of the water.", "A fast ascent doesn't help: lung overpressure and decompression sickness. You keep the right speed."],
      ["Holding the cliff, without looking at the computer.", "The wall doesn't give you your speed: the computer does. You watch it."],
      ["Slowly, following the computer, then a safety stop at 3 m.", "Slow speed indicated by the computer, then 3 minutes at 3 m: you let the nitrogen be eliminated."]]),
    g7: n("On the boat.", "So, what do we take away from the cave?", "What do you answer?", [
      ["That a cave is too dangerous: an N2 should never go in one.", "An open cave, with a guide and clear instructions, remains accessible. What matters are the rules."],
      ["Two torches, in single file, the exit always in sight, without touching the bottom.", "Those are the four golden rules of an open cavity. Beyond that, it is cave diving, another training."],
      ["That you have to go right to the end of the gallery to really enjoy it.", "Beyond the light of the exit, it is cave diving: specific training is compulsory."]]),
    g8: fin("The Echoes of the Cave", "Inès smiles: “I'll take you back whenever you like.”", ["Cavity: main torch and backup torch.", "You stay in single file, exit in sight, without touching the bottom.", "In the dark: you stay still and keep contact.", "Never ascend vertically under a ceiling."])
  });
  S("n2-lac", { role: "Autonomous diver (N2)", title: "Brumeval Lake", sub: "Water at 6 °C below the thermocline. A regulator can freeze: what you say at the start will decide what follows.", cast: { sophie: "Sophie, dive director", hugo: "Hugo, your N2 buddy" } }, {
    l1: n("On the bank, it is 2 °C. The water is calm and grey.", null, "What do you answer Hugo?", [
      ["Yes, the octopus is enough: let's not waste time.", "With a single outlet and an octopus, everything goes through the same first stage: if it freezes, everything free-flows. Two complete regulators let you shut off the one that freezes.", ["hugo", "Perfect, let's go!"]],
      ["He can even dive without an octopus: the water is calm.", "Calm water changes nothing about the cold: in cold water you need two complete regulators, on two outlets."],
      ["No: in cold water you need two complete regulators on two outlets.", "In cold water, a first stage can freeze and free-flow. Two complete regulators, on two outlets, let you shut off the one that free-flows.", ["sophie", "Well spotted. Hugo, take the two-outlet cylinder from the truck."]]],
      { talk: [["sophie", "Water at 6 °C below 10 m. 20 m maximum, 30 minutes. Everyone two complete regulators, on two valve outlets."], ["hugo", "My cylinder has only one outlet, but I have an octopus. It comes to the same thing, doesn't it?"]] }),
    l2: n("Hugo has been testing his regulator by breathing from it in the cold for several minutes.", null, "What do you tell him?", [
      ["I do the same, to check mine properly too.", "Breathing from a regulator for a long time out of the water, in the cold, promotes freezing. A few breaths are enough."],
      ["To stop: a few breaths are enough, the rest promotes freezing.", "Out of the water, in great cold, the expanding air cools the regulator even more. You test briefly and keep it warm."],
      ["To press the purge button several times.", "A large airflow cools the regulator strongly: that is precisely what makes it freeze."]]),
    l3: n("At 10 m, the temperature suddenly drops to 6 °C: the thermocline. Visibility: 3 m.", null, "What do you do?", [
      ["I move closer to Hugo so as never to lose sight of him.", "With 3 m of visibility, you dive side by side: 5 m apart, you would lose each other."],
      ["I keep my usual distance of five metres.", "With 3 m of visibility, five metres is enough to get lost. You move closer."],
      ["I switch on my torch and go ahead to open the way.", "Going ahead means separating. You stay side by side."]]),
    l4: n("18 m. Hugo is shivering a little.", "At the surface I consume 20 L/min, but with this cold, it's 50 percent more.", "His consumption at 18 m?", null, { calc: { e: "With the cold: 20 × 1.5 = 30 L/min at the surface. At 18 m, 2.8 bar: 30 × 2.8 = 84 L/min. The cold makes the air melt away: you check your gauge more often.", hint: "Consumption with the cold = 20 × 1.5. Then × absolute pressure (1 + 18/10)." } }),
    l5: n("Suddenly, Hugo's regulator starts to free-flow: a torrent of bubbles.", null, "What do you do?", [
      ["I signal him to tap his regulator to defrost it.", "That defrosts nothing and he loses his air meanwhile. You must shut off the regulator that is free-flowing."],
      ["I help him close the valve outlet that is free-flowing; he switches to the other regulator.", "Two complete regulators: you close the outlet that free-flows, breathe from the other, and the dive stops: you ascend together."],
      ["I close both outlets of his valve to stop the bubbles.", "He would have no air at all! You only close the outlet of the regulator that free-flows."]]),
    l5x: n("Hugo's only first stage freezes: his regulator and his octopus free-flow. He gives you the “I'm out of air” signal.", null, "Hugo is out of air. Step in!", null, { rescue: { e: "A freezing regulator goes into continuous flow. With two complete regulators on two outlets, you close the one that free-flows and switch to the other. With a single first stage, everything free-flows: the teammate gives their backup air source, you hold each other face to face and ascend together at a controlled speed.", steps: [{ t: "Present my backup regulator to him" }, { t: "Grab him by the BCD, face to face" }, { t: "Signal him: we ascend together" }, { t: "Ascend together, managing our BCDs" }, { t: "At the surface: inflate his BCD" }, { t: "Give the distress signal to the bank" }], traps: [{ t: "Signal him to ascend alone, fast", e: "Without air and alone, he would ascend too fast: lung overpressure. You stay together, on your backup regulator." }, { t: "Go and fetch Sophie at the surface", e: "He is out of air: you don't leave him for a second." }, { t: "Drop my weights to ascend faster", e: "An uncontrolled ascent is the danger. You keep your weights and manage the BCDs." }] } }),
    l6: n("Stop at 3 m. Hugo is breathing from his second regulator.", null, "What do you do?", [
      ["I leave him at the stop and go up to warn Sophie.", "You don't leave a teammate who has just had a failure. You stay face to face until the surface."],
      ["We do the safety stop, face to face, then exit together.", "The failure is under control: you do the safety stop if all is well, staying close, then surface together."],
      ["We go back down to finish the dive, since everything works.", "After a failure, the dive is over: you don't go back down."]]),
    l7: n("On the bank, Sophie is waiting for you with blankets.", null, "What do you tell Sophie?", [
      ["Nothing special, it all ended well.", "A freeze is always reported to the DP: the regulator must be serviced, and it can happen to others."],
      ["That Hugo hadn't breathed from his regulator enough beforehand.", "It's the opposite: breathing from it for a long time in the cold promotes freezing. And you tell what happened."],
      ["Hugo's regulator froze at 18 m; we ascended together. It needs servicing.", "You tell the DP everything: where, when, what you did. The regulator goes for servicing before diving again."]]),
    l8: fin("Freezing under control", "Sophie writes everything on the sheet. “Cold doesn't forgive approximation. You were spot on.”", ["Cold water: two complete regulators on two outlets.", "You don't breathe from your regulator for long in the cold, out of the water.", "Freezing: you close the regulator that free-flows, switch to the other.", "No air: backup source, face to face, ascent together."])
  });
  S("n2-dp", { role: "Dive director (role play)", title: "In the DP's Shoes", sub: "For once, Nadia lets you decide in her place (in real life, a DP for exploration dives is at least N5). Your choices change the morning.", cast: { nadia: "Nadia, dive director", bastien: "Bastien, boat pilot", lou: "Lou, N2 diver", jade: "Jade, N1 diver" } }, {
    p1: n("8:30 a.m., at the port. Nadia hands you the DP's logbook.", null, "What do you decide?", [
      ["We wait until 14 h to see how the wind develops.", "Waiting for the gale means diving in the worst conditions. You make the most of the calm window."],
      ["We dive this morning at Red Rock, sheltered. Back at the port before noon.", "The DP chooses the site and time according to the weather: a sheltered site, in the calm window, with a margin."],
      ["We go to the offshore shoal as planned: it will only turn bad at 14 h.", "An exposed site with a gale forecast, and no margin: if the weather arrives early, the return becomes dangerous."]],
      { talk: [["bastien", "Weather: the wind picks up this afternoon, gusts of 25 knots around 14 h. This morning it's calm."], ["nadia", "You're the one deciding today."]] }),
    p2: n("Before leaving, you check the emergency equipment on board.", null, "What must be there?", [
      ["An oxygen cylinder at 50 bar, that will do for the morning.", "An almost empty oxygen cylinder lasts only a few minutes at high flow. You need enough O2 to last until the rescue arrives."],
      ["Enough oxygen, the first-aid kit, the VHF.", "Enough oxygen, first-aid kit, a means of alert (VHF or phone) and the safety sheet: that is the DP's emergency equipment."],
      ["The kit and a phone: oxygen is for the hospital.", "Oxygen is given on the spot, as early as possible: it is the first action in a diving accident."]]),
    p3: n("At the Red Rock mooring. Lou comes to see you.", null, "What do you decide?", [
      ["As autonomous divers, it's 20 m: you stay at 20 m, 40 minutes, exit at 10:15 a.m.", "An autonomous N2 dives in the 0-20 m range. The DP sets the depth, the duration and the exit time.", ["lou", "Okay, 20 m. We'll be back at 10:15."]],
      ["You join Rémi's group, with Jade: limit 20 m, because of her.", "Also possible: supervised by a guide, but a group follows the limit of the least qualified. With an N1, it's 20 m.", ["lou", "Okay, with Rémi then. It'll be 20 m anyway…"]],
      ["Okay for 30 m, as long as you stay together.", "As autonomous divers, an N2 is limited to 20 m. At 30 m, they need a group guide."],
      ["Okay for 30 m if one of you has a computer.", "The computer doesn't change the privileges: autonomous, it's 20 m maximum."]],
      { talk: [["lou", "Max and I would like to go down to 30 m on the drop-off. We're N2!"]] }),
    p4a: n("10:15 a.m. Rémi's group has come up. Lou and Max are not at the surface.", null, "What do you do?", [
      ["I wait half an hour: they may still have had air.", "A late group is searched for right away: every minute counts if something is wrong."],
      ["I look for their bubbles, note the time, and prepare the alert.", "The DP watches the exit time: you look for bubbles and a marker buoy, note the time, and get ready to alert if nothing shows."],
      ["I send Rémi to look for them alone on the bottom, right now.", "Sending someone alone, with no air or plan, risks a second victim. You search from the surface first."]]),
    p5a: n("10:22 a.m. Bastien spots a marker buoy 200 m away, carried by the current.", null, "What do you do?", [
      ["I signal them to swim to the boat.", "Against the current, they would exhaust themselves. The boat goes to get them."],
      ["We leave them: they will come back to the mooring along the bottom.", "They are already at the surface, far from the boat: you go and get them."],
      ["We go and get them, approaching slowly, engine in neutral near them.", "You pick up the divers with the boat, approaching slowly, propeller disengaged near the divers."]]),
    p4b: n("10:10 a.m. Rémi's group surfaces. Jade is breathless and shivering.", null, "What do you do?", [
      ["She rests in the water, at the ladder, while the others come up.", "A tired, cold diver gets out first: in the water, she gets even colder."],
      ["We get her out first, dry her, cover her and ask what she feels.", "You put her somewhere dry and warm, and get her talking: signs of an accident can appear after the exit."],
      ["I let her change alone while I put the equipment away.", "After a difficult dive, you don't leave a diver alone: you monitor them."]]),
    p5b: n("Ten minutes later.", null, "What do you do?", [
      ["High-flow oxygen, assessment, and I alert the CROSS (the French sea rescue centre): VHF channel 16 or 196.", "Tingling after a dive: possible decompression sickness. Oxygen right away, assessment, alert the CROSS (VHF 16, or 196 by phone), and note everything."],
      ["It's the cold: we wait for it to pass while warming her up.", "A neurological sign after a dive isn't “the cold” until proven otherwise: oxygen and alert."],
      ["We go back to the port and she'll see a doctor tomorrow.", "Decompression sickness is treated as fast as possible: oxygen on the spot and immediate alert."]],
      { talk: [["jade", "I have tingling in my arm… it's strange."]] }),
    p5bx: n("You open the oxygen for Jade: the cylinder's gauge is almost at zero. A few minutes, no more.", null, "What do you do?", [
      ["I stop the oxygen to keep what little is left, just in case.", "It's now that Jade needs it. You give everything that is left and look for another cylinder."],
      ["I give her what is left, alert the CROSS and ask neighbouring boats for O2.", "You give the remaining O2, alert the CROSS saying the oxygen will run short, and ask a neighbouring boat for some by VHF. Lesson: you check the O2 before leaving."],
      ["I have her breathe from a dive cylinder instead.", "The air in a cylinder contains 21 percent oxygen, not 100 percent: it isn't the same treatment. You alert and look for O2."]]),
    p6: n("Back at the port. The safety sheet remains.", null, "What do you write on it?", [
      ["Only the divers' names and the day's site.", "The safety sheet must allow everything to be traced: groups, levels, planned and actual parameters."],
      ["The weather and sea state: the rest is in the computers.", "Computers don't replace the sheet: it must list groups, divers, levels and parameters."],
      ["The groups, their divers and levels, the planned and actual parameters.", "The DP's safety sheet: make-up of the groups, levels, times, planned and actual depths and durations. It is kept by the club."]]),
    p7: fin("A DP's morning", "Nadia takes back the logbook. “Do you see everything the DP carries? Next time I give you an instruction, you'll know why.”", ["The DP chooses site and time according to the weather, with a margin.", "On board: enough oxygen, first-aid kit, means of alert, safety sheet.", "Autonomous N2: 20 m. A group follows the limit of the least qualified.", "Sign after a dive: oxygen, assessment, CROSS (VHF 16 or 196)."])
  });
})();
