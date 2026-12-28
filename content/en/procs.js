/* Abysse Academy · EN content · emergency procedures "put the actions in order" */
(function () {
  const C = AA.content;
  const V = " To be validated with your instructor: the details may vary depending on your structure and the DP's briefing.";
  const P = (id, title, q, steps, extra, e, v) => {
    const p = (C.procs || []).find(x => x.id === id); if (!p) return;
    p.title = title; p.q = q; p.steps = steps; p.extra = extra; p.e = e + (v ? V : "");
    p.c = [steps.map(s => (Array.isArray(s) ? s.join(" + ") : s)).join(" → "), "A different sequence"];
  };
  P("proc-dec-oreille", "Earache on the way down", "During your intro dive, at 3 m, your ear hurts and the pain is getting worse. Put the right actions in order.",
    ["Stop descending", "Signal “not OK” to the instructor, pointing at the ear", "Ascend one metre with the instructor", "Equalise gently (light Valsalva, swallow)", "Resume the descent slowly, equalising often"],
    ["Blow very hard into the pinched nose until it clears", "Keep descending: the pain goes away by itself", "Ascend alone to the surface without telling anyone", "Take out the regulator to explain the problem"],
    "As soon as it hurts, you first stop descending: carrying on would make it worse. Then you warn the instructor, ascend a little with them to relieve it, then equalise gently. Forcing can damage the eardrum; if the pain persists, you end the dive.");
  P("proc-dec-eau", "Water in the regulator", "During your intro dive, you swallow a little water and feel like coughing. Put the right actions in order.",
    [["Keep the regulator in your mouth", "Stay calm, without ascending or panicking"], "Cough into the regulator", "Resume slow, deep breathing", "Signal “OK” to the instructor when it has passed"],
    ["Take out the regulator to cough more easily", "Hold your breath so you stop swallowing water", "Ascend alone, kicking fast", "Take off your mask to blow your nose", "Press the purge button to clear the water"],
    "You can cough into the regulator: it stays in your mouth. No purge button here: with the regulator in your mouth it sends more water and makes you cough more. Once the cough has passed, you resume slow, deep breathing, then reassure the instructor.");
  P("proc-n1-air", "Out of air with your instructor", "At 15 m, you can't breathe any more: your gauge is almost at zero. Your instructor is next to you. Put the right actions in order.",
    ["Give the instructor the “I'm out of air” signal", "Take the backup source they present to you", "Breathe calmly on this source", "Hold on to them (strap or arm), face to face", "Ascend with them at the speed they set, without letting go of the mouthpiece", "At the surface, inflate your BCD and stay with them"],
    ["Ascend alone as fast as possible", "Inflate your BCD on the bottom to ascend faster", "Take another diver's regulator without warning them", "Hold your breath during the ascent", "Let go of your regulator before you have the other source in hand"],
    "The signal first, then the backup source, calm breathing and an ascent controlled by the instructor. Never hold your breath on the ascent: risk of lung overpressure.");
  P("proc-n1-perte", "You lose your group", "In murky water, you can't see your group any more. Put the right actions in order.",
    [["Turn around on the spot to look around", "Look for the other divers' bubbles"], "Wait about a minute where you are", "Ascend slowly, without exceeding the ascent rate", "At the surface, inflate your BCD", "Signal yourself to the boat and wait for your group"],
    ["Go deeper to find them", "Set off alone in some direction", "Ascend as fast as possible", "Carry on the dive alone until the planned end"],
    "The lost-buddy procedure is announced at the briefing: you search, wait a little, then ascend calmly to meet at the surface. To be validated with your instructor: the details may vary depending on your structure and the DP's briefing.");
  P("proc-n1-crampe", "A calf cramp", "Underwater, a cramp locks your calf. Put the right actions in order.",
    ["Stop kicking", "Warn your instructor (“cramp” signal)", "Grab the tip of your fin", "Pull the fin towards you to stretch the calf", "Gently massage the muscle", "Set off again kicking more smoothly"],
    ["Kick harder to make the cramp go away", "Take off your fin and let it fall", "Ascend alone straight to the surface", "Stay on the bottom pressing on your foot"],
    "You stop the effort, warn, stretch the muscle by pulling the tip of the fin, then set off again kicking more smoothly.");
  P("proc-n2-assist", "Your buddy isn't feeling well", "At 20 m, your buddy signals that they are not feeling well. Put the right actions in order.",
    ["Go to them and catch their eye", "Grab them with your left hand (strap or BCD)", "Let them know you are taking charge", "Inflate their BCD a little to start the ascent", "Adjust with your BCD if needed", ["Ascend gently dumping air to keep the speed", "Watch their condition and their exhalation during the ascent"], "At the surface, inflate their BCD and keep their head out of the water", "Alert the boat (distress signal)"],
    ["Let them ascend alone and follow them with your eyes", "Ascend very fast to save time", "Inflate both BCDs to the maximum from the bottom", "Take out their regulator so they breathe better", "Grab them by the fin to pull them", "Ask them to do a safety stop alone"],
    "You make contact, hold the victim with your left hand, announce you are taking charge, ascend controlling the speed with the dump valve, monitor, then at the surface: buoyancy, airway out of the water and alert. Ascending and monitoring happen at the same time, continuously.", true);
  P("proc-n2-air", "Out of air in autonomy", "At 18 m in autonomy, your buddy gives you the “out of air” signal. Put the right actions in order.",
    ["Present your backup source", "Grab them face to face (strap or BCD)", "Check they are breathing properly on your source", "Announce the ascent by signal", "Ascend together controlling the speed with the BCDs", "Make the safety stop if the remaining air allows", "At the surface, inflate their BCD by mouth (their cylinder is empty) and signal yourselves to the boat"],
    ["Tell them to ascend alone breathing out", "Swap your cylinders on the bottom", "Ascend as fast as possible", "Give them your main regulator and go for help", "Inflate their BCD fully so they rise alone"],
    "The backup source first, a firm contact, then a controlled ascent for two. The safety stop is made only if the air allows. At the surface your buddy has no air left in their cylinder: the inflator gives nothing, so they inflate their BCD by mouth (oral inflator), or you inflate it for them with your own BCD if you still have air.", true);
  P("proc-n2-perte", "You lose your buddy in autonomy", "Autonomous dive at 25 m: you can't see your buddy any more. Put the right actions in order.",
    [["Do a full all-round check", "Look for their bubbles or their torch"], "Wait about a minute on the spot", "Ascend at normal speed", "Make the safety stop if possible", "At the surface, look for their bubbles and signal yourself to the boat", "Tell the dive director"],
    ["Go deeper to find them", "Carry on the dive alone as planned", "Ascend very fast to raise the alarm", "Go looking for them in the direction of the anchor"],
    "The lost-buddy procedure is decided at the briefing. The principle: search, wait a little, ascend normally and meet at the surface, then tell the DP.", true);
  P("proc-n2-essouf", "Your buddy is out of breath", "At 25 m, your buddy is breathing fast and hard, kicking against the current. Put the right actions in order.",
    ["Signal them to stop kicking", ["Stabilise yourself near them", "Grab them to help them stay still"], "Show them a long, slow exhalation", "Ascend a few metres with them if it doesn't ease", "Once calm, finish the dive quietly"],
    ["Tell them to breathe faster", "Speed up to reach the anchor line", "Ascend straight to the surface at full speed", "Carry on the dive at the same depth"],
    "You cut the effort, you keep still, you stress the exhalation. Ascending a little reduces the gas density and relieves them. You finish calmly.");
  P("proc-rif-surface", "Unresponsive diver at the surface", "A diver surfaces and stays unresponsive at the surface, face in the water. You are next to them. Put the right actions in order.",
    ["Raise your arm to alert the boat", "Turn them face up", "Inflate their BCD", "Get their airway out of the water (remove the regulator)", "Tow them to the boat, head out of the water", "Haul them on board with the team", "Do the assessment: consciousness, breathing"],
    ["Wait for them to regain consciousness in the water", "Take them back down to do a stop", "Give them something to drink as soon as they are on board", "Remove their BCD to tow them faster", "Swim alone to the boat to get help"],
    "Alert, turn, buoyancy, clear airway, tow, get out of the water, then assessment. What follows depends on the assessment (CPR, oxygen).", true);
  P("proc-rif-rcp", "Cardiac arrest on the boat", "On the boat, the victim is not responding and not breathing normally. Put the right actions in order.",
    ["Check consciousness (talk to them, stimulate them)", "Open the airway (tilt the head back)", "Check breathing (10 seconds at most)", "Have the rescue services alerted and the defibrillator brought", "Start chest compressions (30)", "Alternate with 2 breaths, with oxygen if possible", "Apply the defibrillator as soon as it arrives and follow its instructions"],
    ["Put them in the recovery position", "Wait for the rescue services to arrive before doing compressions", "Raise their legs and wait", "Give them sugared water", "Stop the compressions to check the pulse every 30 seconds"],
    "Consciousness, opening the airway, breathing, alert, then chest compressions 30/2 and defibrillator as early as possible. The recovery position is for an unconscious victim who is breathing.", true);
  P("proc-rif-add", "Suspected decompression sickness", "30 min after the dive, a diver complains of tingling in an arm and great fatigue. Put the right actions in order.",
    ["Settle them at rest, lying down, sheltered", ["Give them high-flow oxygen", "Have the rescue services alerted (VHF 16 at sea, 15 or 112 on land)"], "Do the assessment: signs, time, dive profile", "Have them drink water in small sips if they are conscious", "Monitor and note the progression of the signs", "Pass the sheet and the profile to the rescue services", "Also watch their buddy"],
    ["Put them back in the water to redo a stop", "Wait to see if it passes before calling", "Have them move their arm to test its strength", "Serve them a hot, sugared coffee", "Drive them home"],
    "Rest, oxygen and alert without waiting, then assessment, hydration if conscious and monitoring. The buddy did the same dive: you watch them too.", true);
  P("proc-nx-prepa", "Preparing a nitrox cylinder", "Before a nitrox dive, you prepare your cylinder. Put the right actions in order.",
    ["Analyse the mix yourself with a calibrated analyser", "Compare with the announced percentage", "Write the percentage on the cylinder and in the log, then sign", ["Calculate your maximum depth (O₂ Pp used)", "Set your computer to the analysed percentage"], "Announce the percentage and maximum depth to your buddy and the DP"],
    ["Trust the station's label without analysing", "Analyse the mix after the dive", "Take your buddy's cylinder without checking", "Set your computer to 21 % to go faster", "Calculate the maximum depth with an O₂ Pp of 2 bar"],
    "Each diver analyses their own cylinder, compares, notes and signs. Then: maximum depth, computer setting, and announcement to the group.", true);
  P("proc-nx-hyperox", "Signs of hyperoxia on the bottom", "At 32 m on nitrox, your buddy has lip twitching and seems confused. Put the right actions in order.",
    ["Grab them immediately", "Keep their regulator in their mouth", "Ascend a few metres to lower the O₂ Pp", "Announce the end of the dive", "Ascend with them controlling the speed and watching them", "At the surface, keep them head out of the water and alert"],
    ["Go down a little to calm them", "Take out their regulator so they breathe better", "Let them rest on the bottom for a few minutes", "Carry on the dive staying closer to them"],
    "These signs can herald a seizure. You hold the victim and their regulator, lower the O₂ Pp by ascending a little, and finish the dive under monitoring.", true);
  P("proc-n3-debit", "Free-flowing regulator", "At 35 m in autonomy, your main regulator goes into free-flow. Put the right actions in order.",
    ["Keep the mouthpiece and breathe letting the excess leak out through your lips", "Warn your buddy by signal", "Switch to your backup regulator", "Close the outlet of the free-flowing regulator (or have it closed)", "Announce the end of the dive", "Ascend together at controlled speed, stops according to the computer", "Report the incident to the DP"],
    ["Spit out the regulator and hold your breath", "Ascend very fast before the cylinder is empty", "Carry on the dive watching the gauge", "Bang the regulator on a rock to unblock it"],
    "You keep the mouthpiece: you can breathe in a free-flow. Then: warn, change source, shut the outlet that is leaking and ascend managing the stops.", true);
  P("proc-n3-narcose", "Your buddy is narcosed", "At 45 m, your buddy no longer responds to your signals, with a fixed stare. Put the right actions in order.",
    ["Grab them firmly", "Ascend a few metres with them", "Check they respond again (OK signal)", "Stay shallower for the rest of the dive", "Cut the dive short if the signs return"],
    ["Go down to see if they follow you", "Leave them to fetch the rest of the group", "Take off their mask to wake them up", "Ascend alone to raise the alarm"],
    "Narcosis eases when you ascend a little. You hold the victim, ascend, check they respond, then stay shallower or finish.");
  P("proc-n3-brief", "Planning an autonomous dive to 40 m", "You are planning an autonomous dive to 40 m with two teammates. Put the right actions in order.",
    [["Set the maximum depth and time", "Set the turnaround pressure and the reserve", "Agree the signals and the lost-buddy procedure"], "Have the DP validate the plan", "Check each other's equipment", "Enter the water together on signal"],
    ["Let everyone choose their own depth on the bottom", "Decide the reserve during the dive", "Enter the water without telling the DP", "Only check your own equipment"],
    "In autonomy, the plan is decided beforehand: limits, reserve, signals and lost-buddy procedure. The DP validates, then cross-check of the equipment and entry together.", true);
  P("proc-e1-panique", "Student panicking in the pool", "In the pool, at 3 m, your beginner student panics and wants to take out their regulator. Put the right actions in order.",
    ["Grab them face to face", "Hold their regulator in their mouth with your hand", "Reassure them with your eyes and touch", "Ascend gently with them making them breathe out", "At the surface, have them hold on to the edge and reassure them", "Go over what happened with them"],
    ["Let them ascend alone", "Tell them to hold their breath", "Carry on the exercise so they get used to it", "Take out their regulator so they breathe at the surface sooner"],
    "Contact, regulator held in the mouth, reassurance, gentle ascent with exhalation. Then you analyse with the student before resuming.");
  P("proc-e1-demo", "Teaching regulator removal", "You are teaching regulator removal and recovery to a beginner. Put the steps in order.",
    ["Explain the exercise on dry land and the signals used", "Do a slow demonstration in front of the student", "Have them do it while holding them", "Correct what is wrong", "Have them repeat until they are at ease", "Congratulate them and review"],
    ["Have them try before any explanation", "Do the demonstration fast so they remember it", "Leave them to do the exercise alone the first time", "Correct only at the end of the session"],
    "Explain, demonstrate, have them do it safely, correct, repeat, praise: that is the framework of a successful session.");
  P("proc-n4-panique", "Diver panicking", "You are the guide: at 20 m, a diver in your group panics and wants to ascend fast. Put the right actions in order.",
    ["Grab them face to face", "Control their BCD (dump) to prevent a fast ascent", "Check they have their regulator and are breathing", "Reassure them with your eyes and touch", "Signal the others to regroup", "Ascend with the whole group at controlled speed", "At the surface, inflate their BCD and alert the boat"],
    ["Let them ascend and watch them from below", "Hold them by the fin to slow them down", "Inflate their BCD to go faster", "Send another diver to take them back up"],
    "Grab, block the fast ascent, check breathing, reassure, then manage the whole group. The guide leaves nobody alone.", true);
  P("proc-n4-perte", "A diver has disappeared", "You are the guide: a diver in your group has disappeared. Put the right actions in order.",
    ["Regroup the rest of the group", ["Do an all-round check", "Look for their bubbles or their torch"], "Wait about a minute on the spot", "Ascend with the whole group at normal speed", "At the surface, look for their bubbles and alert the boat", "Let the DP organise the search"],
    ["Leave the group to search alone", "Go deeper to find them", "Carry on the dive hoping to cross paths with them", "Send two divers to look for them while you carry on"],
    "The guide keeps the group together, searches, waits a little then ascends with everyone. Searches are organised from the surface.", true);
  P("proc-e2-remontee", "A student's fast ascent", "At sea at 15 m, your N1 student heads for the surface, BCD over-inflated. Put the right actions in order.",
    ["Catch them by the strap or BCD", "Dump air from their BCD", "Check they are breathing out", "Stabilise then regroup your other students", "Ascend calmly with the whole group", "Do the assessment and watch for signs appearing", "Inform the DP"],
    ["Let them ascend, they will be waited for at the surface", "Inflate your own BCD to follow them", "Tell them to hold their breath", "Resume the dive without saying anything"],
    "Slow the ascent, make them breathe out, regroup the other students, ascend calmly then monitor: a fast ascent can cause lung overpressure or decompression sickness.", true);
  P("proc-e2-air", "A student runs out of air in the group", "You are an instructor at 18 m with three students. One of them gives the “out of air” signal. Put the right actions in order.",
    ["Give them your backup source", "Grab them face to face", "Signal the other students to regroup", "Announce the ascent", "Ascend the whole group at controlled speed", "Make the safety stop if the air allows", "Report the incident to the DP"],
    ["Send a student to give them their octopus", "Take them up alone and leave the others on the bottom", "Ask them to ascend breathing out", "Carry on the dive sharing air"],
    "Air first, contact, then you keep the whole group. An instructor never leaves students alone on the bottom.", true);
})();
