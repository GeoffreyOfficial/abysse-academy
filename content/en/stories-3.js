/* Abysse Academy · EN content · adventures 3/7 */
(function () {
  const C = AA.content, S = C.storyEN, n = C.n, fin = C.fin;
  S("e2-mer", { role: "Instructor (E2)", title: "Two N1s at the Turtle Rock", sub: "You teach Clara and Yanis at sea, then you have to assess them.", cast: { bastien: "Bastien, dive director", clara: "Clara, N1 student", yanis: "Yanis, N1 student" } }, {
    m1: n("Preparing the session.", "Objective: letting go of and recovering the regulator, then breathing on a teammate's octopus, at 6 m.", "How do you build the session?", [
      ["Both exercises at the same time, at 6 m, so they see the link between the two right away.", "Two new things at once is too much. You chain them: one skill mastered, then the next."],
      ["The whole session in open water at 15 m, to be in real conditions.", "A new skill is learned near a bottom, shallow. Real conditions come afterwards."],
      ["One exercise at a time, near a bottom, demonstration then attempt, with a stop signal.", "Progression, nearby bottom, demonstration, stop signal: the student learns safely."]]),
    m2: n("Before setting off.", "Where are you going, with whom?", "What do you announce to him?", [
      ["Objective, area, depth, time and return time, and the students' level.", "The DP organises the safety of all the groups: they need this information."],
      ["Only the return time, he already knows my students.", "Area and depth matter too: that is where they will look for you if there is a problem."],
      ["I ask him to choose the exercises and the area himself, he's the dive director.", "The DP organises, the instructor designs their session. You present your plan to them."]]),
    m3: n("6 m, kneeling on the sand.", "Clara lets go of the regulator and can't find it. She fumbles behind her shoulder.", "What do you do?", [
      ["I have her go up, she'll take the regulator back at the surface.", "Ascending without air is exactly the danger we want to avoid. You recover the regulator at the bottom."],
      ["I show her the arm sweep, my octopus ready to give her.", "You guide the right action and keep the air solution ready: she learns without being in danger."],
      ["I put the regulator back in her mouth myself, at every attempt, to go faster.", "She won't know how to do it on her own. You guide the skill, you only act for her in case of need."]]),
    m4: n("You are with Clara.", "Out of the corner of your eye, you see Yanis slowly rising, already at 4 m.", "What do you do?", [
      ["I finish with Clara, Yanis will manage to come back down.", "A student who rises alone may not be able to stop. The instructor watches the whole group."],
      ["I bring Yanis back with a gesture, then I resume with Clara.", "The instructor always sees all their students: you deal with the most serious emergency, and resume."],
      ["I entrust Clara to Yanis and go to see what's happening.", "Two students don't watch each other: it is you who keep the group together."]]),
    m4bad: fin("Yanis at the surface", "Yanis reaches the surface alone, surprised, regulator out of his mouth. Bastien picks him up and puts an end to your session.", ["The group stays in your field of view.", "You deal with the most serious danger first.", "Any incident is reported to the DP."], { why: "An N1 in training must never leave the bottom without you. The instructor keeps all their students in view and steps in on the most serious danger first." }),
    m5: n("End of the exercises.", "On the way back, Bastien will ask you whether Clara passes the skill. She succeeded two times out of three.", "What will you tell him?", [
      ["I sign her off: she is very motivated and she succeeded at least once.", "Motivation isn't enough: you sign off a skill that is reliably reproduced."],
      ["Not yet: she succeeded two times out of three, to be redone before signing off.", "An assessment says what was observed. A safety skill must be reliable before it is signed off."],
      ["I sign her off so as not to discourage her, she'll progress afterwards.", "A courtesy sign-off puts her in danger later. You encourage her in another way."]]),
    m6: n("A little exploration at 12 m. The current is rising.", "Clara is breathing fast and hard.", "What do you do?", [
      ["I stop the group in shelter, she breathes out for a long time, we set off again with the current.", "Breathlessness: stop, shelter, long exhalation. You set off again in the easiest direction."],
      ["We speed up to get out of the current zone quickly.", "Speeding up means more effort and more CO₂: the breathlessness gets worse."],
      ["I give her my octopus right away, she must be out of air with this effort.", "She has air: it is the exhalation that is missing. You stop the effort."]]),
    m7: n("Safety stop.", "Clara and Yanis have computers. Yanis's shows a 2-minute stop that you hadn't planned.", "What do you do?", [
      ["We get out, my computer doesn't require anything and I'm the instructor.", "The group follows the most conservative computer, even if it is a student's."],
      ["Yanis does his stop alone, Clara and I get out.", "You don't split up a group of students. Everyone stays."],
      ["The whole group does the stop required by Yanis's computer.", "The most conservative computer decides for everyone."]]),
    m8: n("On board.", "I have a pain in my forehead, above the eyes.", "What do you do?", [
      ["It's surely the mask being too tight: he'll adjust it better tomorrow.", "Forehead pain after the dive: possible sinus barotrauma. You note it, you warn the DP, no further dive without advice."],
      ["I warn Bastien, I note the incident, no further dive without advice.", "Possible sinus barotrauma: you report it, note it, and have a doctor see it if it persists."],
      ["We'll talk about it again next week if it lasts.", "The DP must know now, and Yanis must not dive again today."]]),
    m9: n("Debrief with the students.", null, "How do you run it?", [
      ["I go over everything that was wrong in detail so that they progress fast.", "A debrief that only talks about mistakes discourages. Feelings, successes, one lead, what comes next."],
      ["I congratulate them warmly, everything went well, and we meet again next week.", "They need to know what is left to work on, and why."],
      ["Their feelings, what they achieved, what is left to work on, the next step.", "Feelings, successes, areas to improve, the rest of the path: everyone leaves knowing where they stand."]]),
    end: fin("An instructor, not just a diver", "Bastien: “Session built, group watched, honest assessment, incident reported. That's the job.”", ["One skill at a time, near a bottom.", "All the students in your field of view.", "You sign off what is reliable, not what is hoped for.", "Incident = DP warned, noted, no further dive."])
  });

  S("rifap-port", { role: "Rescuer (RIFAP)", title: "The unwell diver on the jetty", sub: "Forty minutes after the dive, Didier doesn't feel well.", cast: { nadia: "Nadia, dive director", didier: "Didier, 55 years old", eric: "Éric, Didier's buddy" } }, {
    r1: n("At the port, 40 minutes after a dive to 32 m.", "I have pins and needles in my legs… and I feel weak.", "What do you do?", [
      ["I advise him to walk a little to get the circulation going.", "Effort makes decompression sickness worse. You put him at rest, lying down."],
      ["I lay him down, warn Nadia and think of decompression sickness.", "Tingling and weakness after a dive: you think DCS until proven otherwise."],
      ["I tell him to sit in his car in the cool while he waits.", "Alone in his car, nobody is watching him. You lay him down and warn the DP."]]),
    r2: n("Nadia brings you the oxygen cylinder.", null, "How do you use it?", [
      ["With nasal glasses, at a low flow, to save the cylinder.", "You need a high concentration: high-concentration mask and high flow (exact flow: to be validated)."],
      ["Only if he starts to have trouble breathing.", "In a diving accident, oxygen is given right away, even if he is breathing well."],
      ["High-concentration mask, high flow, right away.", "Pure oxygen helps eliminate nitrogen and limits the damage. The earlier it is given, the better."]]),
    r3: n("Didier is on oxygen.", "Will you raise the alarm while I stay with him?", "Who do you call?", [
      ["15 (or 112): diving accident, signs, time, profile, actions taken.", "On land, 15 or 112 connects you to a medical dispatcher. At sea, it is the CROSS on VHF channel 16."],
      ["His family first, so they come quickly to fetch him and take him to the emergency room themselves.", "Transport by car wastes time and oxygen. The medical dispatcher decides on the transport."],
      ["The neighbouring club that has a chamber, so they take him directly.", "The chamber is decided by medical dispatch, which also organises the transport."]]),
    r4: n("On the phone.", "The medical dispatcher asks you questions.", "What do you give them as a priority?", [
      ["His name, his address and the name of his family doctor.", "Useful afterwards, but the doctor first needs the dive profile and the signs."],
      ["Depth, time, stops, computer, signs and the time they started.", "The profile and the time the signs appeared guide the diagnosis and the treatment."],
      ["The name of the club and the dive director, and his licence number.", "That is administrative information. Dispatch needs the victim's condition and the profile."]]),
    r5: n("Didier is fully conscious.", "I'm thirsty.", "What do you do?", [
      ["I definitely don't give him anything to drink, whatever the situation.", "If he is fully conscious and has no nausea, drinking water in small sips is advised (to be validated)."],
      ["Still water in small sips, if he is fully conscious and has no nausea.", "Hydration helps the circulation. Only if he is conscious and not vomiting."],
      ["A very cold, fizzy drink, to wake him up a little.", "You give still water, not a fizzy drink."]]),
    r6: n("Ten minutes later.", "Didier no longer answers when you call him. He is breathing.", "What do you do?", [
      ["I leave him lying on his back, quiet, and run to find help at the end of the quay.", "An unconscious victim on their back can choke on their tongue or by vomiting."],
      ["I start chest compressions right away.", "He is breathing: no compressions. The recovery position protects his airway."],
      ["Recovery position, oxygen maintained, and I call back to report the worsening.", "Unconscious and breathing: recovery position, oxygen, new call. Dispatch adapts the rescue."]]),
    r6bad: fin("Blocked airway", "When you come back, Didier has vomited and is breathing very badly. Nadia puts him in the recovery position urgently; the rescuers arrive, worried.", ["Unconscious and breathing: recovery position.", "You never leave the victim alone.", "Any worsening is reported to dispatch."], { why: "An unconscious person on their back can choke: the tongue falls backwards, the vomit goes into the lungs. You never leave them alone." }),
    r7: n("The firefighters arrive.", null, "What do you pass on to them?", [
      ["That he dived this morning and he is on oxygen, they'll learn the rest at the hospital.", "Without details, the team loses time. Profile, times, actions and progress must follow the victim."],
      ["The evacuation sheet: profile, time of the signs, how long on oxygen, progress.", "The sheet follows the victim to the chamber: the doctor knows everything that happened."],
      ["His computer only, everything is in it.", "The computer helps, but not for the signs, the times and the actions taken: the sheet is indispensable."]]),
    r8: n("Didier leaves for the chamber.", "I did exactly the same dive as him. Shall I dive again this afternoon?", "What do you tell him?", [
      ["Yes, he has no signs, so everything is fine for him.", "Same profile, same risk: signs can appear several hours later."],
      ["You can dive again, but no more than 10 m.", "Same profile, same risk: no diving at all today, monitoring and a report to dispatch."],
      ["No: same profile, same risk. You stay under watch and we report it.", "The buddy of an injured diver is also at risk: no diving, monitoring, report to dispatch."]]),
    end: fin("The right actions, in order", "The next day, Nadia has news: Didier is recovering well after the chamber. “Oxygen early, a precise alert, the recovery position at the right moment. You made the difference.”", ["A sign after a dive = DCS until proven otherwise.", "Oxygen right away, high flow.", "Alert: 15 or 112 on land, CROSS at sea.", "Unconscious and breathing: recovery position."])
  });

  S("nx-epave", { role: "Nitrox diver", title: "The Nitrox wreck", sub: "Your first Nitrox on a wreck at 30 m, with Malik who is diving on air.", cast: { malik: "Malik, your air buddy", sarah: "Sarah, the club's filler" } }, {
    x1: n("Filling room. Your cylinder is labelled “Nitrox 32%”.", "Your cylinder is ready.", "What do you do?", [
      ["I trust the label: Sarah analysed it this morning.", "Every diver analyses their own cylinder before diving, and records it."],
      ["I analyse only one cylinder in two, since they all come from the same fill.", "Every cylinder can be different. You analyse your own, every time."],
      ["I analyse my cylinder myself, I note the result and I sign the register.", "Personal analysis is the rule: you know exactly what you are breathing."]]),
    x2: n("The analyser shows 33%.", null, "How do you set your computer?", [
      ["To 33%, the value I measured.", "You set the computer to the analysed value: it is what is used to calculate the oxygen."],
      ["To 32%, a one-point difference doesn't change much.", "Underestimating the oxygen distorts the maximum depth. You set what you measured."],
      ["To 21%, like air, to keep more margin.", "Setting “air” with nitrox underestimates the oxygen: the computer won't warn you at the right depth."]]),
    x3: n("Your slate. Maximum PpO₂ chosen by the club: 1.6 bar (to be validated), 1.4 bar advised.", null, "Your maximum depth with 33%?", [
      ["40 m, the classic value for a Nitrox 32%.", "With 33%: 1.6 / 0.33 ≈ 4.85 bar, so about 38 m. Your mix is slightly richer."],
      ["About 38 m at 1.6 bar, and I aim rather for 32 m at 1.4 bar.", "Pabs = PpO₂ / FO₂: 1.6 / 0.33 ≈ 4.85 bar (≈ 38 m); 1.4 / 0.33 ≈ 4.2 bar (≈ 32 m)."],
      ["48 m, adding the usual margin of air.", "You don't start from air: the limit comes from the oxygen partial pressure."]]),
    x4: n("On the boat.", "With your Nitrox, you won't get narcosis, you.", "What do you answer?", [
      ["Yes, less nitrogen: no narcosis at all with a Nitrox 32%.", "Oxygen is probably narcotic too. You treat narcosis as with air at the same depth."],
      ["Not really: you treat it as with air, the oxygen counts too.", "Nitrox doesn't protect against narcosis. Its advantage is less nitrogen for the decompression."],
      ["Yes, but only below 30 m, where nitrogen really starts to count.", "No such rule exists. You treat it as with air."]]),
    x5: n("Dive plan.", "You on Nitrox, Malik on air.", "How do you manage the group?", [
      ["Everyone follows their own computer, even if it means ascending at slightly different times.", "A group stays together. It follows the strictest limits of the two."],
      ["His air computer for the deco, my maximum depth for the depth.", "You combine: the most conservative decompression (air) and the most limited depth (your Nitrox)."],
      ["We follow mine, Nitrox gives more time to both of us.", "Malik breathes air: his nitrogen counts. Your computer doesn't protect him."]]),
    x6: n("30 m. A corridor of the wreck goes down towards 37 m.", "Your computer beeps: high PpO₂.", "What do you do?", [
      ["I stay just long enough for a photo, the limit already has a margin.", "The margin is for the unexpected, not for the photo. The PpO₂ alarm means: ascend."],
      ["I go down a bit more to see if the alarm switches off by itself.", "Deeper = more oxygen. You go back above the limit."],
      ["I go back above my limit, we stay on the top of the wreck.", "You respect the calculated maximum depth: hyperoxia can cause a seizure without warning."]]),
    x6b: n("37 m.", "Your vision narrows, your lips tremble.", "What do you do?", [
      ["I go up a few metres, Malik holds me, we end the dive.", "Signs of hyperoxia: you ascend right away and end the dive. The DP will be warned."],
      ["I breathe more slowly to consume less oxygen.", "It is not the quantity breathed that counts, it is the PpO₂: you have to ascend."],
      ["I carry on with the photo, holding the wreck tight so as not to fall.", "These signs can precede a convulsion. You ascend immediately."]]),
    x7: n("After the dive.", "Your computer displays an oxygen exposure (CNS %) higher than usual.", "And for the next dive?", [
      ["That figure only matters for technical dives.", "Oxygen exposure adds up between dives: it counts in recreational diving too."],
      ["I take it into account: a longer interval, or shallower.", "Oxygen exposure accumulates and drops with time at the surface."],
      ["I dive again at the same place, the counter resets at the boat.", "The counter comes down slowly, not instantly. You have to build it into the plan."]]),
    x8: n("The afternoon.", "I have one cylinder left at 40% for you.", "What do you check?", [
      ["Nothing new: same plan as at 32%, only the no-stop time changes.", "The maximum depth drops a lot with 40%: about 25 m at 1.4 bar."],
      ["That the cylinder is really full and properly closed, the percentage is already written on the label.", "You analyse, you check your qualification and you recalculate the maximum depth."],
      ["My qualification for this mix, the analysis, and the max depth: about 25 m at 1.4 bar.", "1.4 / 0.40 = 3.5 bar, so 25 m. Also check that your qualification covers this percentage (to be validated)."]]),
    end: fin("Nitrox mastered", "Malik: “I thought Nitrox was just more time. You analysed everything, recalculated everything.” Sarah hands you the signed register.", ["You analyse your cylinder and set the computer to the measurement.", "Max depth (m) = (max PpO₂ ÷ FO₂ − 1) × 10.", "Nitrox doesn't protect against narcosis.", "Oxygen exposure accumulates."])
  });

  S("boss-decouverte", { role: "Try dive", title: "The Octopus Challenge", sub: "Your second dive. At the bottom of the cove, a mischievous octopus is waiting for you… and it only lets through those who have remembered the basics.", cast: { karim: "Karim, instructor", zoe: "Zoé, your friend who also dives" },
    bossIntro: "At the bottom of the cove, between two stones, the octopus has followed you with its eyes the whole dive. It turns red: it wants to see whether you remembered the basics.",
    epilogue: "The octopus scuttles off to hide in its jar, releasing a little cloud of ink. Karim laughs: “It has adopted you. Level 1 is waiting for you.”" }, {
    q1: n("The cove, 10 a.m. The sun beats down on the beach.", null, "Which signal do you give Karim?", [
      ["Thumb up, clearly visible in front of the mask.", "Underwater, thumb up means “we ascend”. For “OK”, it is the thumb-index circle."],
      ["The circle with thumb and index finger, other fingers stretched out.", "The thumb-index circle is “OK”. You go over it at the briefing to be sure of understanding each other.", ["karim", "Perfect. And if it's not OK, the flat hand that rocks."]],
      ["The flat hand gently waggling from left to right.", "The waggling hand means “not OK”. For “OK”, it is the circle."]],
      { talk: [["karim", "Today, we're going to the octopus's jar, 6 metres."], ["zoe", "The octopus? Apparently it challenges every diver!"], ["karim", "Then first show me how you tell me that everything is fine."]] }),
    q2: n("In the water up to your waist. Karim helps you put on your BCD.", "You put your head under the water for the first time today. Your breathing echoes, loud, and your heart races a little.", "What do you do?", [
      ["I breathe fast to have enough air in my lungs.", "Breathing fast and shallow is the start of breathlessness. You breathe out for a long time, then breathe in calmly."],
      ["I hold my breath while I get used to the noise.", "Underwater, you never hold your breath. You breathe calmly, emphasising the exhalation."],
      ["I breathe out for a long time into the regulator, then breathe in calmly.", "A long exhalation calms the rhythm. The noise of the bubbles is normal: it is your breathing."]]),
    q3: n("2 m, along a rock covered in algae. It presses on your ears.", null, "What do you do?", [
      ["I wait until it really hurts to be sure I need to.", "You equalise before it hurts, often, from the first metres."],
      ["I go down faster to get through this unpleasant zone.", "Faster means a bigger pressure difference at once: the pain increases."],
      ["I pinch my nose and blow gently, often.", "Nose pinched, light blow: the air passes behind the eardrum. You repeat it every metre."]]),
    q3x: n("4 m. A sharp pain in the right ear.", "Karim sees your grimace and signals: “not OK?”", "What do you do?", [
      ["I force it by blowing very hard, nose pinched, so that it goes through.", "Blowing hard can damage the inner ear. You go up a little and blow gently."],
      ["I show my ear, go up a metre and blow gently.", "By going up a little, the pressure difference decreases: the ear clears more easily. If it doesn't, you stop."],
      ["I carry on: the pain will surely pass on its own.", "An ear pain is not to be forced. You tell the instructor and go up a little."]]),
    q4: n("4 m. A trickle of water gets into your mask.", null, "How do you clear it?", [
      ["I take the mask off to put it back properly.", "Taking the mask off is not necessary: you clear it by blowing through your nose."],
      ["I blow through my nose, holding the top of the mask.", "The air pushes the water out from below. Head slightly tilted up, and it's done."],
      ["I signal Karim that I want to go up and clear it at the surface.", "You can clear it underwater without going up: blow through the nose, top of the mask held."]]),
    q5: n("5 m. In front of you, an old jar. Two golden eyes stare at you.", null, "What do you do?", [
      ["I gently hold out my hand with Zoé so that it comes and touches it.", "You don't touch: you stress it, damage its skin and you can get bitten. You observe."],
      ["I hold Zoé back, we stay at a distance, motionless, and we watch it.", "Staying calm and at a distance: it often comes out by itself out of curiosity.", ["zoe", "Look, it's changing colour!"]],
      ["I turn the jar to see it fully.", "You move nothing: the jar is its home."]],
      { talk: [["zoe", "It's so beautiful! I'm going to stroke it…"]] }),
    q6: n("Pfff! The octopus releases a cloud of ink right in front of your mask.", "Startled, you breathe fast and want to shoot for the surface.", "What do you do?", [
      ["I stop, breathe out for a long time and look for Karim.", "You stop, resume slow breathing, find your instructor. The ink clears in a few seconds."],
      ["I kick fast towards the surface to get out of the cloud.", "Going up fast out of surprise is dangerous: you stop and breathe out."],
      ["I close my eyes and hold my breath while I wait.", "You never hold your breath underwater. You stop and breathe calmly."]]),
    q6x: n("2 m. Karim has caught you by the BCD strap.", "He looks you in the eyes and shows his hand rising slowly.", "What do you do?", [
      ["I breathe calmly and let him set our speed.", "The instructor sets the speed: slowly, breathing normally."],
      ["I pull away to finish ascending on my own.", "You never ascend alone and fast: the instructor guides."],
      ["I hold my breath to the surface to go faster.", "Never hold your breath while ascending: the air expands in the lungs."]]),
    q7: n("Karim gives a thumbs up: we ascend.", null, "How do you ascend?", [
      ["Holding my breath so I arrive with air in reserve.", "Never hold your breath while ascending: the air expands in the lungs."],
      ["Gently, with Karim, breathing normally.", "You breathe normally and follow the instructor's pace."],
      ["Kicking fast towards the light to get out before Karim.", "The instructor sets the speed: you ascend gently with them."]]),
    q7bad: fin("Karim stops you short", "Karim saw you puff your cheeks and stopped you. At the surface, he explains: on the way up, the air in the lungs expands.", ["Never hold your breath while ascending.", "The instructor sets the speed."], { why: "Holding your breath while ascending exposes you to lung overpressure. You always breathe normally." }),
    q8: n("Surface. The school's boat is 20 m away.", "Tell the boat everything is fine!", "Which signal do you give towards the boat?", [
      ["I wave both arms above my head.", "Waving your arms is a call for help: the boat would come to rescue you."],
      ["The thumb-index circle, held out in front of my mask.", "From afar, a small circle can't be seen. At the surface, “OK” is made with the arm."],
      ["The arm in a loop above my head, the hand resting on it.", "At the surface, the arm arched over the head means “all is well”: it can be seen from afar."]]),
    end: fin("The octopus challenges you", "The next day, you go back to the jar. The octopus unfurls its arms, bright red: it is its challenge. Karim smiles behind his mask. Ready?", ["Thumb-index circle = OK; thumb up = we ascend.", "You equalise early and gently.", "You observe without touching.", "At the surface: the arm in a loop above the head."])
  });
})();
