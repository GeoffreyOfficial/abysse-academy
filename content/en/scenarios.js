/* Abysse Academy · EN content · Scenarios, chapters, daily quests, aquarium creatures (overlay by id) */
(function () {
  const O = AA.content.over;
  const S = (title, intro, steps) => ({ title, intro, steps: steps.map(([q, cs]) => ({ q, c: cs.map(([t, e]) => [t, null, e]) })) });
  O("scenarios", {
    s1: S("Tingling on the boat", "Dive to 32 m, 25 min, stops done. 20 min after the dive, your buddy Léo complains of tingling in the left hand and great fatigue.", [
      ["What is your first thought?", [["Tendinitis flared up by carrying the cylinder", "Tendon pain does not cause tingling. Neurological signs after a dive = DCS until proven otherwise."], ["He got cold and circulation is coming back", "Cold can make it worse, but localised tingling with great fatigue points to DCS."], ["Suspected decompression sickness", "Yes: even with the stops respected, DCS remains possible."]]],
      ["What do you do first?", [["You lay him down and start high-flow oxygen", "O₂ is the number-one action."], ["You make him drink a lot and watch him", "Drinking still water helps, but oxygen comes first."], ["You sit him down somewhere warm and give him aspirin", "Aspirin is not a diving first-aid action: oxygen and alert first."]]],
      ["And at the same time?", [["You tell the DP, who will decide whether to call", "The DP must be told, but the alert to the rescue services must not wait: VHF 16 or 196."], ["You call 15 from your phone", "On land that is the right number. At sea you go through the CROSS (VHF 16 or 196), which coordinates the evacuation."], ["You raise the alarm: VHF channel 16 or 196", "The CROSS organises evacuation to a recompression chamber."]]],
      ["While waiting for help…", [["Oxygen until he feels better, then rest in the shade", "Keep the O₂ going until he is handed over, even if he feels better."], ["Still water, blanket, monitoring, time and parameters noted", "This information will be valuable for the doctor."], ["You walk him around a bit to get circulation going", "No exertion: it favours bubbles."]]]
    ]),
    s2: S("Out of air at 18 m", "You are diving autonomously with Sarah at 18 m. She gives you the “I'm out of air” signal.", [
      ["Your first action?", [["You point to the surface and follow her up, breathing out", "An ascent with no air from 18 m is very dangerous: your octopus is right there."], ["You give her your octopus and hold on to her", "Air first, and contact so she cannot bolt."], ["You give her your octopus and show her her gauge", "Contact (holding her) comes first: a diver with no air can panic and shoot to the surface."]]],
      ["She is breathing on your octopus. Next?", [["Controlled ascent together, holding on to each other", "You manage the buoyancy for two, slow speed."], ["You join the guide so they manage the ascent", "No detour: you are breathing for two, the ascent starts now."], ["You finish the route at 10 m, then ascend", "Running out of air ends the dive: you ascend."]]],
      ["During the ascent, Sarah over-inflates her BCD and you speed up.", [["You inflate your BCD a little to keep up with her", "That speeds you up even more: you dump air, you don't inflate."], ["You dump air and slow down, fins in opposition if needed", "Boyle: the higher you go, the faster you accelerate. Dump early."], ["You let her go and carry on at your own pace", "She is breathing on your octopus: you stay together."]]],
      ["At the surface?", [["Inflate the BCDs, signal, report to the DP, monitor", "Then look for the cause: gauge not checked?"], ["Inflate the BCDs and head back to the boat without saying anything", "You have to report and watch for signs appearing."], ["Inflate the BCDs, then check your gauge to understand", "Understanding comes later: first signal to the boat and tell the DP."]]]
    ]),
    s3: S("Out of breath at 25 m", "You are kicking against the current at 25 m. Your buddy is breathing very fast, making big movements and giving you a confused signal.", [
      ["What is probably happening?", [["Narcosis making them lose their means", "At 25 m, narcosis is possible, but fast breathing and a feeling of not getting enough air after exertion point to breathlessness."], ["Breathlessness", "Exertion + depth + a stressed regulator: CO₂ builds up."], ["A failed regulator", "The regulator is delivering air: it is the exertion that makes CO₂ rise."]]],
      ["Your reaction?", [["Kick hard to get out of the current quickly", "More exertion = more CO₂."], ["Give them your octopus so they have more air", "They have air: the problem is CO₂. They need to stop the effort and breathe out."], ["Stop the effort, find shelter, help them breathe out slowly and fully", "Break the vicious circle of CO₂."]]],
      ["They do not recover.", [["Ascend a few metres together, in control", "The pressure drops, breathing gets easier."], ["Stay where you are until it passes", "If they do not recover, you ascend a little: less dense air is easier to breathe."], ["Ascend straight to the surface as fast as possible", "A fast ascent adds a risk of accident. A few metres is often enough."]]]
    ]),
    s4: S("Panic ascent", "During a skill at 12 m, your buddy panics, drops everything and shoots to the surface holding their breath. At the surface they cough and complain of chest pain.", [
      ["What can you suspect?", [["Decompression sickness", "After a fast ascent with a closed glottis, chest pain points first to lung overpressure."], ["Breathlessness that lingers", "Chest pain after a fast ascent is a warning sign, not simple breathlessness."], ["Lung overpressure", "Ascent with a closed glottis: the expanded air damages the lungs."]]],
      ["What do you do?", [["Get them out of the water, oxygen, alert", "Life-threatening emergency."], ["Get them out of the water, make them cough, monitor", "This is a life-threatening emergency: oxygen and alert without waiting."], ["Get them out of the water, lay them down, call their doctor", "You alert the rescue services (CROSS or 15), not their family doctor, and give oxygen."]]],
      ["To prevent this kind of accident in a student (E2 mindset)…", [["Do the skills deeper, away from the surface", "Going deeper solves nothing: the risk is on the ascent."], ["Breathe out on the ascent, watch closely near the surface", "The 0 to 10 m zone is the riskiest for the lungs."], ["Limit the ascent rate to 6 m/min", "Speed matters for DCS, but overpressure comes first from a blocked exhalation."]]]
    ])
  });
  O("chapters", {
    q1: { title: "Chapter 1 · N2 certificate and PA20 autonomy", desc: "The priority: pass the written exam and become autonomous at 20 m.", steps: [
      { t: "Finish the quiz of a first course" }, { t: "Read the “Go deeper” part of a course" }, { t: "2 stars on “Diving autonomously (PA20)”" },
      { t: "Pass the “Out of air at 18 m” scenario" }, { t: "1 star on 6 N2 topics" }, { t: "1 star on all the N2 topics" },
      { t: "Enter 5 lines of your club's table" }, { t: "5 daily dives" }, { t: "15/20 on a full exam" }] },
    q2: { title: "Chapter 2 · RIFAP", desc: "Knowing how to react to a diving accident.", steps: [
      { t: "1 star on each of the RIFAP reefs" }, { t: "Pass all the accident scenarios" }, { t: "3 stars on “Accidents”" }] },
    q3: { title: "Chapter 3 · Initiator E1", desc: "Learning to pass it on, without losing your N2 basics.", steps: [
      { t: "1 star on all the initiator's islands" }, { t: "3 stars on “Teaching”" }, { t: "Keeping skills sharp: no N2 topic “To review”" }, { t: "2 stars on all the N2 topics" }] },
    q4: { title: "Chapter 4 · Towards E2", desc: "Your real milestones, to tick when you earn them.", steps: [
      { t: "Level 2 obtained" }, { t: "RIFAP validated" }, { t: "Initiator (E1) obtained" }, { t: "Level 3 obtained" }, { t: "Level 4 · dive guide obtained" }, { t: "E2" }] }
  });
  O("dailyQuests", {
    daily: { t: "Finish today's dive" }, ans20: { t: "Answer 20 questions" }, ok15: { t: "Give 15 correct answers" }, flash10: { t: "Review 10 flashcards" },
    scen: { t: "Play an accident scenario" }, apnee5: { t: "Breath-hold challenge: 5 correct answers" }, read: { t: "Read or re-read a course" },
    keep: { t: "Review a “To review” topic or your oldest one" }, "dq-five": { t: "Do a “5 minutes” session" }
  });
})();
