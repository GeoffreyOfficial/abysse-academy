/* Abysse Academy · EN content · adventures 5/7 */
(function () {
  const C = AA.content, S = C.storyEN, n = C.n, fin = C.fin;
  const AIR = { e: "Out of air: the guide gives their octopus right away, holds the diver by the strap, warns the rest of the group and ascends at a controlled speed managing both BCDs. They keep an eye on the other divers throughout the ascent.", steps: [{ t: "Present my octopus" }, { t: "Hold him by his BCD strap" }, { t: "Signal Ana and Léo: we ascend, stay close to me" }, { t: "Ascend, managing our two BCDs" }], traps: [{ t: "Entrust him to Léo and finish the dive with Ana", e: "The guide keeps the diver in difficulty: it is their responsibility, and the dive stops for everyone." }, { t: "Give him my main regulator and take the octopus", e: "That works too in theory, but here your octopus is ready: you give it, it is quicker." }, { t: "Drop my weights to ascend faster", e: "An uncontrolled ascent for two: decompression sickness and lung overpressure guaranteed." }] };

  S("boss-n3", { role: "Autonomous diver (N3)", title: "The Conger's Wreck", sub: "Autonomous at 55 m, towards the Conger's wreck. Narcosis, free-flow, cold at the stop, and a symptom on board: a cool head to the very end.", cast: { lina: "Lina, N3", remi: "Rémi, N3", odile: "Odile, dive director" },
    bossIntro: "At the foot of the drop-off, a grey conger comes out of the wreck, as long as a diver. Narcosis, oxygen, decompression: keep a cool head.",
    epilogue: "The conger goes back into the wreck. Odile is waiting for you on the deck: “N4 opens its doors to you. Guide, now.”" }, {
    q1: n("Preparation. 15 L cylinders at 230 bar, two first stages each.", null, "Which rule do you choose?", [
      ["We ascend when the first one reaches 50 bar.", "At 55 m, 50 bar goes in a few minutes. You need a rule that keeps air for the ascent, the stops and sharing."],
      ["Turnaround at a third, ascent before half, reserve kept for sharing.", "The rule of thirds keeps enough to come back and help a teammate. At this depth, it is essential."],
      ["Everyone follows their computer, it calculates the autonomy on its own.", "The computer doesn't know your teammate's consumption: the group sets a common rule."]],
      { talk: [["odile", "Autonomous down to 55 m. I want a clear air rule."], ["lina", "Do we do thirds? Or half plus reserve?"]] }),
    q2: n("Rémi does his calculations.", "I consume 20 L/min at the surface. At 55 m?", "His consumption at the bottom, in L/min?", null, { calc: { e: "At 55 m, the absolute pressure is 6.5 bar: 20 × 6.5 = 130 L/min. His 15 L cylinder drops by about 9 bar per minute.", hint: "Consumption at the bottom = surface consumption × (1 + depth / 10)." } }),
    q3: n("45 m, descent along the drop-off. Everything seems slow, your thoughts too.", null, "What do you do?", [
      ["I signal it to my teammates and we go up a few metres.", "Narcosis eases as you ascend: you signal each other, you adapt the depth."],
      ["I carry on: it is normal at this depth, it will pass.", "Narcosis doesn't pass by staying: it can make you miss a gauge or a teammate."],
      ["I speed up the descent to reach the wreck quickly.", "Descending fast makes narcosis and breathlessness worse."]]),
    q4: n("55 m, the wreck. An open door to the holds.", "Shall we have a look inside? Just two metres…", "Do we go in?", [
      ["Just at the entrance, with a torch: we won't go far.", "Without a guideline or training, penetration is forbidden: the silt rises and you lose the exit."],
      ["Yes, but only Lina and me, Rémi waits for us outside.", "You don't split the group, and you don't go in without training and equipment."],
      ["No: we stay outside, it wasn't planned or prepared.", "Entering a wreck requires training, a line and planning. You admire it from outside."]]),
    q4x: n("In the hold. Your fin stirs up the silt: you can't see anything any more.", "You still have your hand on the metal of the door.", "What do you do?", [
      ["I don't let go of the plate and I back out gently.", "Contact with the exit is your only reference: you come out calmly, without kicking towards the bottom."],
      ["I kick hard to get out of the cloud faster.", "Kicking hard stirs up even more silt and you can sink into the hold."],
      ["I wait for the silt to settle, without moving.", "In a hold, it can take long minutes at 56 m. You keep contact and you come out."]]),
    q5: n("50 m. Rémi's first stage goes into free-flow.", "A torrent of bubbles. He looks at you.", "What does the group do?", [
      ["We ascend fast to save his air.", "Ascending fast at 50 m is dangerous. He switches to his other first stage and closes the one that is leaking."],
      ["He switches to his 2nd first stage, we close the valve that is leaking, we ascend.", "Two first stages are for that: you switch, close the free-flowing valve and finish the dive."],
      ["I give him my octopus and we stay to finish the visit.", "After a free-flow at 50 m, the dive stops: his cylinder emptied fast."]]),
    q6: n("Ascent towards the stops.", null, "Your computer announces more stops than Lina's. What do you do?", [
      ["We follow the most conservative: mine.", "The group follows the most cautious computer."],
      ["We follow Lina's, it has a more modern algorithm.", "Modern or not, you follow the one that protects the most."],
      ["Everyone follows their own, and we meet at the surface.", "You don't split the group: you follow the most conservative, together."]]),
    q7: n("Stop at 6 m. 8 minutes left. The water is at 14 °C.", "She shows you her gauge: 40 bar. She is shivering.", "What do you do?", [
      ["We cut the stop short: the cold is dangerous too.", "Skipping compulsory stops is guaranteed decompression sickness. You deal with the cold another way."],
      ["We stay close, I give her my octopus if needed, and we launch the buoy.", "The stop is done in full. You share air if needed, signal yourselves to the boat and huddle against the cold."],
      ["She ascends alone to warm up, I finish the stop.", "You never let a teammate ascend alone, especially with stops to do."]]),
    q8: n("On the boat, twenty minutes later.", "I have itching on my stomach, and purple mottling.", "What do you do?", [
      ["I give her some cream: it's surely an allergy.", "After a deep dive, mottling is cutaneous decompression sickness: you treat it as such."],
      ["Oxygen right away, I warn Odile who alerts the CROSS.", "Mottling = possible DCS: oxygen at 15 L/min, alert, still water to drink if she is conscious."],
      ["We wait to see whether it passes before we get back to port.", "The longer you wait, the more after-effects are possible. Oxygen and alert, without waiting."]]),
    end: fin("The conger comes out of the wreck", "Lina is fine, the oxygen did its work. The following week, you go back to the wreck. The conger sticks out its grey head: it wants to see whether you kept a cool head.", ["Rule of thirds at great depth.", "Narcosis: you go up a few metres.", "Free-flow: 2nd first stage, close the valve, ascend.", "Mottling: oxygen and alert."])
  });

  S("boss-e1", { role: "Initiator (E1)", title: "The Island Session", sub: "Your initiator session in the lagoon: three students, a lost mouthpiece, a student who drifts off… and a ray watching every move.", cast: { helene: "Hélène, instructor in charge", lea: "Léa, student", tom: "Tom, student", noe: "Noé, student, 14 years old" },
    bossIntro: "A manta ray circles the island. Prove that you know how to prepare, lead and secure a session.",
    epilogue: "The ray brushes you with a wingbeat and heads back out to sea. Hélène shakes your hand: “You teach now.”" }, {
    q1: n("Lagoon shore, 9 a.m. The water is turquoise.", null, "How do you prepare your session?", [
      ["I show the exercise directly at 6 m, they'll understand by seeing.", "A session is prepared: objective, demonstration at the surface, safety instructions, suitable place."],
      ["Clear objective, demo at the surface, instructions and signals reviewed, spot at 2-3 m.", "You announce the objective, show first at the surface, review the signals and choose a shallow depth."],
      ["I let Noé, the most comfortable, show the others.", "The demonstration is you: a student can show a mistake."]],
      { talk: [["helene", "Three students, one objective: letting go of and recovering the mouthpiece. I'll watch you work."], ["noe", "Are we going to see the ray?"]] }),
    q2: n("2 m, kneeling on the sand, in an arc facing you.", null, "How do you present the skill?", [
      ["Quickly, once, then everyone tries at the same time.", "Slowly, broken down, then one by one: you can only watch one student closely at a time."],
      ["Slowly, broken down, then each in turn, facing me.", "A slow, broken-down demonstration, then each one's attempt under your eye."],
      ["I explain it with my slate, without showing it.", "The skill is shown: students imitate what they see."]]),
    q3: n("Léa lets go of the mouthpiece… and can't find it. She fumbles behind her shoulder.", null, "What do you do?", [
      ["I present the mouthpiece in front of her mouth, looking her in the eyes.", "You stay calm, give her the mouthpiece back, then show her the arm sweep again.", ["lea", "Phew… Thank you."]],
      ["I take her up to the surface right away.", "At 2 m, the simplest and safest thing is to present the mouthpiece. Taking up a student with no air is an unnecessary risk."],
      ["I signal her to keep looking, she has to learn.", "A student with no air learns nothing: you give her the mouthpiece back first."]]),
    q3x: n("At the surface. Léa is coughing. Tom and Noé are alone at the bottom.", null, "What do you do?", [
      ["I stay with Léa and wait for them to ascend.", "Two students alone at the bottom is unacceptable. Léa stays with someone at the surface and you go back down."],
      ["I entrust Léa to Hélène and go back down right away to Tom and Noé.", "Your group is never alone. You entrust the student at the surface and rejoin the others."],
      ["I signal them to ascend from the surface.", "They can't see you from the bottom. You go back down to get them."]]),
    q4: n("Tom is rising gently, without realising: already 1 m above you.", null, "What do you do?", [
      ["I let him: at 2 m, it isn't serious.", "An uncontrolled rise, even small, is a dangerous habit. You stabilise him."],
      ["I signal him to go down from where I am.", "He isn't looking at you. You go and get him and help him dump."],
      ["I catch him by the strap and help him dump his BCD.", "You stay close to your students to catch them. You correct, then resume the exercise."]]),
    q5: n("In the distance, a black shadow glides: the ray. Noé points at it.", "Shall we go and see it? It's near the drop-off, at 15 m!", "What do you answer?", [
      ["No: we stay at 3 m, we watch it from here, that is the session.", "You teach down to 6 m, with a precise objective. You enjoy the show without leaving the framework.", ["noe", "OK… it's still magnificent."]],
      ["Yes, quickly, just for a photo.", "An initiator works down to 6 m. And a 14-year-old student has their own depth limits."],
      ["Yes, but only Noé, he is the most comfortable.", "You don't split the group and you don't leave the framework of the session."]]),
    q6: n("Twenty minutes. Léa has blue lips and is shivering.", null, "What do you do?", [
      ["Five more minutes: the exercise is almost achieved.", "Cold tires and can make you panic. The session stops."],
      ["We stop the session and we all ascend together.", "A student who is cold means the end of the session for the whole group."],
      ["Léa ascends alone, we continue without her.", "A student never ascends alone: you ascend together."]]),
    q7: n("On the beach, warm in the towels.", "How do you finish your session?", "Your debrief?", [
      ["I say who succeeded and who failed, in public.", "You speak to each one kindly, without humiliating. What is going well, what we improve."],
      ["What succeeded, what we'll go over again, and I get everyone talking.", "A positive, concrete debrief in which each student speaks: that is where you learn."],
      ["I don't give one: they were tired.", "The debrief is part of the session, even a short one."]]),
    end: fin("The ray approaches", "The next day, the ray comes back to circle the island. Hélène signals you: it is up to you to prove that you know how to teach.", ["Objective, demo at the surface, instructions, shallow depth.", "Slow demonstration, then each in turn.", "You stay close to catch them.", "A student is cold: end of the session."])
  });

  S("boss-n4", { role: "Dive guide (N4)", title: "The Offshore Barracudas", sub: "You guide three N2s to the school of barracudas, 35 m. Air, narcosis, a live out-of-air: keep your whole group safe.", cast: { claire: "Claire, dive director", ana: "Ana, N2", leo: "Léo, N2", max: "Max, N2" },
    bossIntro: "A school of barracudas circles your group. The guide's role, air management, assistance: keep everyone safe.",
    epilogue: "The school parts and heads out to sea. Claire pats you on the back: “Your divers came back smiling. That is what a guide is.”" }, {
    q1: n("On the boat. Claire entrusts three N2s to you.", null, "Your briefing contains…", [
      ["The site and the fish to see, the rest they know.", "A guide's briefing: parameters, air, signals, what to do if separated, order in the group."],
      ["Parameters, air checkpoints, signals, what to do if we get lost, everyone's place.", "Everything that lets the group react without hesitating. And Max will be close to you."],
      ["Just the exit time: they are autonomous N2s.", "Supervised at 35 m, they depend on your briefing."]],
      { talk: [["claire", "The barracuda school, 35 m max, 40 minutes."], ["max", "I consume a lot, I'm warning you…"]] }),
    q2: n("35 m. The school arrives, hundreds of barracudas in a spiral.", null, "Where do you place your group?", [
      ["In front of you, so they see the school better.", "You must see your divers, and they must see you: you place yourselves side by side, together."],
      ["Grouped next to me, facing the school, Max on my right.", "A grouped group, visible at a glance, the heaviest breather near the guide."],
      ["Everyone places themselves where they like, we meet at the anchor line.", "The guide keeps their group together at all times."]]),
    q3: n("You compare gauges. Ana and Léo: 140 bar. Max: 90 bar.", null, "What do you decide?", [
      ["We stay another 5 minutes: the school is here, Max still has margin.", "The turnaround is decided on the heaviest breather. Max will lack margin for the ascent."],
      ["Turnaround for the whole group, set on Max's air.", "The group is set on the heaviest breather: you turn around for him.", ["max", "Thank you… I was starting to stress."]],
      ["Max ascends alone, we finish the dive without him.", "You never let a diver ascend alone. The whole group turns around."]]),
    q4: n("38 m. Léo has followed the school downwards. He is laughing into his regulator.", null, "What do you do?", [
      ["I let him, he always comes back.", "A diver who goes down laughing: probable narcosis. You go and get him."],
      ["I join him, take him by the arm and bring him up a few metres.", "Narcosis: you go up a few metres and it eases. You stay in contact."],
      ["I signal him to stop from the group.", "Under narcosis, he may not react. You go to him."]]),
    q5: n("25 m, on the way back. Max gives the signal: out of air.", null, "Max is out of air. Step in!", null, { rescue: AIR }),
    q5x: n("28 m. Max emptied his cylinder earlier than planned: he almost tears off your octopus.", null, "Max is out of air, and you are deeper. Step in!", null, { rescue: AIR }),
    q6: n("5 m. Max is breathing on your octopus. The school has followed you.", null, "During the stop?", [
      ["I hold Max, Ana and Léo manage by themselves beside us.", "The guide remains responsible for everyone: they keep Ana and Léo in view."],
      ["I hold Max, keep Ana and Léo close to me, I launch the buoy.", "A grouped stop, the assisted diver held, a buoy to signal your position to the boat."],
      ["We skip the stop, Max needs fresh air at the surface.", "He is breathing on your octopus: there is enough to do the stop. You don't skip it."]]),
    q7: n("On board. Claire is waiting for you.", "Tell me.", "What do you tell Claire?", [
      ["Nothing special: it all ended well.", "An incident is always told to the DP: they monitor Max and adapt the following dives."],
      ["Max's out-of-air at 25 m, the assisted ascent, Léo's narcosis.", "The DP must know everything: they monitor the divers, give oxygen if needed, fill in the sheet."],
      ["That Max consumes too much and shouldn't dive deep any more.", "The DP needs facts, not a judgement. Tell what happened."]]),
    end: fin("The school surrounds you", "The next day, the school comes back. Hundreds of barracudas circle around you: prove that you know how to guide.", ["A complete guide's briefing.", "You set yourself on the heaviest breather.", "Narcosis: you go up a few metres, in contact.", "Out of air: octopus, you hold, you ascend, you watch the others."])
  });

  S("boss-e2", { role: "Instructor (E2)", title: "The Offshore Sunfish", sub: "Your instructor session at sea with two N1 students: exercise, sign-off, a rising current, sinuses at the surface… under a giant's eye.", cast: { bastien: "Bastien, dive director", clara: "Clara, N1 student", yanis: "Yanis, N1 student" },
    bossIntro: "An immense sunfish observes your session. Objective, demonstration, safety: teach like a pro.",
    epilogue: "The sunfish heads back out to sea. Bastien smiles: “You've been through the whole app. Well done, instructor.”" }, {
    q1: n("Preparing the session, on the deck.", null, "How do you build the session?", [
      ["I do the whole exercise at 12 m, they'll go faster.", "You start where the student is safe: shallow depth, then you progress."],
      ["Objective, demo at the surface, exercise at 6 m, then a little exploration.", "A progressive session, with a clear objective and pleasure at the end.", ["yanis", "OK, if we start gently…"]],
      ["We improvise according to the weather when we get to the bottom.", "A session is prepared: objective, running order, safety."]],
      { talk: [["clara", "What are we doing today?"], ["yanis", "I'm a bit scared of letting go of the mouthpiece…"]] }),
    q2: n("Before setting off.", "Bastien is waiting for your request before departure.", "What do you tell him?", [
      ["Clara and Yanis, 6 m exercises, 40 minutes: do you approve the site, the parameters and the return time?", "The DP sets the dive parameters: the instructor gives their need (group, session) and applies what the DP decides."],
      ["We're just going next door, I'll signal you as I come up.", "The DP needs your precise need to set the parameters and the safety sheet."],
      ["Nothing: I'm an instructor, I handle it.", "Even as an instructor, you work within the framework set by the DP."]]),
    q3: n("6 m, kneeling on the sand. Clara lets go of the mouthpiece and can't find it.", null, "What do you do?", [
      ["I let her search: that's the exercise.", "A student with no air shouldn't search for long. You give her the mouthpiece back."],
      ["I present the mouthpiece, then show the arm sweep demo again.", "You secure first, then you correct the skill."],
      ["I take her to the surface to explain.", "At 6 m, you can give her the mouthpiece back on the spot, without an unnecessary ascent."]]),
    q4: n("Out of the corner of your eye, you see Yanis slowly rising, already at 4 m.", null, "What do you do?", [
      ["I finish with Clara, then I deal with Yanis.", "An uncontrolled rise is caught right away. And you don't leave Clara alone: you go together."],
      ["I take Clara with me and catch Yanis.", "You leave no student alone, neither the one who rises nor the one who stays."],
      ["I wave my arms at him to come back down.", "He isn't looking at you: you go and get him, with Clara."]]),
    q4bad: fin("Yanis at the surface", "Yanis reached the surface alone, out of breath. Bastien picked him up, worried.", ["You watch all your students.", "You leave nobody alone."], { why: "A student who rises is caught immediately, keeping the other one with you." }),
    q5: n("End of the exercises. Clara succeeded two times out of three.", null, "Do you sign off the skill?", [
      ["Yes: two out of three is the majority.", "Signing off means noting that the skill is acquired and reproducible."],
      ["Not yet: we'll redo it at the next session, and I note it as progress.", "A skill is signed off when it is reliably mastered. You encourage and reschedule."],
      ["No, and I tell her she isn't ready for the N1.", "You stay positive: what she achieved, what we will rework."]]),
    q6: n("A little exploration at 12 m. The current is rising. Clara is breathing fast and hard.", null, "What do you do?", [
      ["I take her in contact, we shelter behind the relief and turn around.", "Contact, shelter from the current, calm exhalation, and you cut it short: the breathlessness passes."],
      ["We all three kick hard to get out of the current.", "Kicking hard makes the breathlessness worse. You shelter and set off again with the current."],
      ["We go up fast to the surface so that she can breathe.", "Taking a breathless diver up fast risks lung overpressure."]]),
    q7: n("Safety stop. The sunfish passes right under you, immense.", "It's enormous! Shall we go down and see it?", "What do you answer?", [
      ["Yes, quick, it's going to leave.", "You don't go back down during the stop: a yo-yo profile, bad for decompression."],
      ["No: we finish the stop and watch it from here.", "You enjoy the show without breaking the stop.", ["yanis", "OK… it's looking at us, too!"]],
      ["You can, Clara and I will wait for you here.", "You don't split the group, and no yo-yo at the stop."]]),
    q8: n("On board.", "I have a pain in my forehead, above the eyes.", "What do you do?", [
      ["I give him a painkiller from my personal kit.", "You don't give medication. You assess and you warn the DP."],
      ["Probable sinus barotrauma: he doesn't dive again and I warn Bastien.", "Forehead pain after the dive: sinus. No further dive, medical advice if it persists."],
      ["Nothing: it will pass before this afternoon's dive.", "A painful sinus rules out diving again. You warn the DP."]]),
    end: fin("The giant watches", "The following week, the sunfish comes back, immense and calm. It circles around you: show it the instructor you have become.", ["A progressive session, a clear objective.", "You announce your group to the DP.", "You sign off a skill that is reliably acquired.", "Painful sinus: no further dive."])
  });
})();
