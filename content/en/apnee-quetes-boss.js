/* Abysse Academy · EN content · freediving boss quests */
(function () {
  "use strict";
  const C = AA.content, S = C.storyEN, n = C.n, fin = C.fin;
  S("boss-ap-init", { title: "The peaceful jellyfish", sub: "One evening at the pool, a giant jellyfish floats in mid-water: show it that you know how to relax and watch over yourself.", cast: {"manon":"Manon, freediving instructor","yanis":"Yanis, your buddy"}, role: "Freediving boss quest",
    bossIntro: "At the bottom of the imaginary pool, a jellyfish floats in mid-water. Relaxation, breathing, safety: it wants to see whether you have understood the basics before your first level.",
    epilogue: "The jellyfish gently moves aside and lets you through. Manon smiles: “The A1 level awaits you.”" }, {
    q1: n("Poolside, 7 p.m. Water at 28 °C.", "We start with the preparation: how do you breathe before a breath-hold?", "What do you do?", [
      ["Ten fast, deep breaths to fill my lungs.", "Hyperventilation masks the urge to breathe and favours blackout. You breathe slowly and fully."],
      ["A few slow, full breaths, relaxed, without forcing.", "Slow, full, relaxed: that is the right preparation. No hyperventilation."],
      ["I hold my breath for a minute to warm up.", "Testing yourself by holding your breath uses oxygen for nothing. You prepare calmly."]]),
    q2: n("In the water, Yanis watches, the jellyfish floats in the distance.", "I'm watching you, go ahead.", "While you do your breath-hold, Yanis…", [
      ["looks at his phone: he will be able to see me.", "The buddy never takes their eyes off the freediver."],
      ["stays next to me, eyes on my face.", "An attentive watcher, within arm's reach: that is the basis of safety."],
      ["trains on his own, he'll join me at the end.", "You do not train while you are watching. Each in turn."]], { st: { cap: "The peaceful jellyfish" } }),
    q3: n("The diaphragm contracts: once, then again.", null, "What do you do?", [
      ["I finish the planned breath-hold, relaxed, then come out gently.", "Contractions come well before the limit: you stay relaxed and stop on the agreed plan."],
      ["I tense up to hold on longer: I want a record.", "A record is not the aim on the first evening. You come out before the limit."],
      ["I let all the air out at once for relief.", "You keep the air in your lungs: letting it all out lowers buoyancy and does not help."]]),
    q3x: fin("The jellyfish's trap", "You hang on, your body shakes, your movements turn jerky. Yanis lifts your face out of the water and calls Manon. The session stops there.", ["You stop before your limit.","Contractions = a signal, not a challenge."], { why: "Holding on at all costs is the road to blackout. You should have come out on the agreed plan, with a margin." }),
    q4: n("At the surface, the jellyfish floats in front of you.", null, "When you come out, what is the final action?", [
      ["Dive again straight away to chain.", "You recover between two breath-holds, at least double the dive time."],
      ["Breathe calmly, make the OK sign and say “I'm OK”.", "Surface protocol: calm breaths, OK sign, clear speech."],
      ["Leave without saying anything so as not to disturb the others.", "The buddy and the instructor are waiting for your sign: it is what shows that you are lucid."]]),
    end: fin("The jellyfish challenges you", "The jellyfish unfurls its sails. Manon raises a thumb: “Show it what you know.” Ready?", ["Slow breathing, never hyperventilation.","Continuous watching by the buddy.","You come out before the limit.","Surface protocol."])
  });
  S("boss-ap-a1", { title: "The bay's turtle", sub: "The lagoon at 6 m, a patrolling turtle and a mask that squeezes: pressure, ears and surface protocol.", cast: {"lea":"Léa, A1 instructor","sami":"Sami, your buddy"}, role: "Freediving boss quest",
    bossIntro: "An old turtle patrols the lagoon. It lets you pass if you know your body, the pressure and the surface protocol.",
    epilogue: "The turtle accompanies you a few metres then swims away. Léa shakes your hand: “A2, whenever you want.”" }, {
    q1: n("On the beach, 9 a.m. Calm lagoon.", "Did you rest well? Is your nose clear?", "Your nose is still a little stuffy. What do you say?", [
      ["Nothing: it will pass in the water.", "A stuffy nose hinders ear equalising: barotrauma risk. Léa must know."],
      ["That my nose is stuffy: we decide together, even if it means giving up.", "You say everything: the decision is made with the instructor, safely."],
      ["That I'm just a little tired.", "Hiding the real problem amounts to saying nothing. The stuffy nose is the useful information."]]),
    q2: n("3 m along the line. The mask squeezes, your ears pull. The turtle approaches.", null, "What do you do?", [
      ["I blow a little air through my nose into the mask and equalise my ears.", "You compensate the mask and equalise early, gently, from the first metres."],
      ["I descend faster to get past the discomfort.", "Faster means a bigger pressure difference at once. You equalise without rushing."],
      ["I press the mask harder against my face.", "Pressing solves nothing: you must add air to the mask."]], { st: { cap: "The bay's turtle" } }),
    q3: n("5 m. The left ear blocks, the turtle passes very close.", null, "What do you do?", [
      ["I blow with all my strength, nose pinched.", "Forcing risks damaging the eardrum. You never force."],
      ["I go up a metre and try again gently, otherwise I give up.", "Going up a little reduces the difference: the ear clears more easily."],
      ["I carry on descending: lower down, it will clear.", "Lower down, the difference grows: and so does the pain. You do not descend with a blocked ear."]]),
    q3x: fin("A blow from the shell", "A sharp pain, dizziness: you ascend, the turtle swims away. Léa puts you at rest: the ear has taken a knock.", ["Blocked ear: you go up, try again, give up.","Never a forced manoeuvre."], { why: "Forcing a Valsalva on a blocked ear exposes you to barotrauma. You should have gone up, tried again gently or given up." }),
    q4: n("Surface. The turtle raises its head a few metres away.", "So, is everything OK?", "What is your surface protocol?", [
      ["I make a hand sign and dive again.", "You do not dive again without recovering: you never chain directly."],
      ["I remove my mask, make OK and say “I'm OK”.", "Mask off, OK sign, clear speech: Sami sees that you are lucid."],
      ["I swim to the beach without a word.", "The buddy waits for your sign: it is what shows that you are well."]]),
    end: fin("The turtle challenges you", "The turtle dives in front of you, slow and sure. Sami smiles at you: this is the moment. Ready?", ["Stuffy nose: you say so, you may give up.","You compensate the mask and equalise early.","Blocked ear: you go up, you give up.","Surface protocol."])
  });
  S("boss-ap-a2", { title: "The ray of the drop-off", sub: "10 m at the foot of the drop-off, a slightly heavy weight, a pulling current and a ray observing you.", cast: {"eve":"Ève, your A2 buddy","marc":"Marc, instructor"}, role: "Freediving boss quest",
    bossIntro: "A ray glides along the drop-off. Weighting, physiology, technique: it watches whether you can dive independently.",
    epilogue: "The ray swims away in waves. Marc nods: “Independent. Keep that rigour.”" }, {
    q1: n("On the boat, 9:30 a.m. Water at 17 °C.", "Adjust your weights before diving.", "How do you set your weighting?", [
      ["Heavier than necessary, to descend effortlessly.", "A weight that is too heavy makes the ascent costly in oxygen. You aim for neutral buoyancy around 10 m."],
      ["As light as possible: I'll manage on the way down.", "Too light, you struggle to descend and spend oxygen. Neutral around 10 m."],
      ["Neutral around 10 m, slightly positive at the surface.", "You descend without struggling and ascend effortlessly when your breath runs low."]]),
    q2: n("4 m. The current pulls on the line. The ray undulates in the distance.", null, "What do you do?", [
      ["I fight the current by kicking hard.", "Fighting uses up your oxygen. You move economically, you give up if the current is too strong."],
      ["I hold on to the line, descend economically and give up if needed.", "You lean on the line and save energy. Giving up is part of the plan."],
      ["I let go of the line to go faster.", "The line is your reference and your safety. You do not let go of it."]], { st: { cap: "The ray of the drop-off" } }),
    q3: n("10 m. The urge to breathe rises, the ray passes right by your mask.", null, "What do you do?", [
      ["I stay a little longer to look at it.", "The urge to breathe is a signal: you ascend, that is where the margin is played."],
      ["I go straight up, calmly, without forcing.", "First signal: you ascend, with a margin for the end."],
      ["I ascend at full speed, kicking hard.", "A forced ascent costs oxygen. A steady pace is safer."]]),
    q3x: fin("The drop-off samba", "3 m from the surface, your movements turn jerky and you lose your balance. Ève catches you and supports you out of the water. The ray darts away.", ["First signal: you ascend.","Jerky movements: the buddy supports, you recover.","The end of the ascent is the critical moment."], { why: "Staying too long eats into the margin that protects the end of the ascent. You should have ascended at the first signal." }),
    q4: n("Surface. Ève is beside you.", "Give me the OK sign, and say something.", "What do you do?", [
      ["Mask off, OK sign, “I'm OK” with calm breaths.", "The surface protocol shows your buddy that you are lucid."],
      ["A hand sign, then I dive again straight away.", "You do not dive again without recovering: you never chain directly."],
      ["I say nothing so as not to worry her.", "You must say what you felt: it is what allows you to be watched better."]]),
    end: fin("The ray challenges you", "The ray glides in front of you, a flat silhouette on the drop-off. Ève raises a thumb: “Your turn.”", ["Neutral weighting around 10 m.","Current: economy, line, give up if needed.","First signal: you ascend.","Surface protocol on every exit."])
  });
  S("boss-ap-rifaa", { title: "The reef moray", sub: "A freediver comes up limp near a reef: everything is decided in the first seconds.", cast: {"ines":"Inès, your rescuer teammate","leo":"Léo, a freediver in difficulty"}, role: "Freediving boss quest",
    bossIntro: "The moray lies in wait for those who hesitate. Blackout, alert, oxygen, assessment: show that you know how to react without losing a second.",
    epilogue: "The moray returns to its hole. Inès pats your shoulder: “You made the right moves.”" }, {
    q1: n("Reef area, buoy at the surface. The moray passes beneath the boat.", "Léo comes up from 15 m. He reaches the surface… and slumps, face in the water.", "Your first action?", [
      ["I go to fetch the kit from the boat.", "Every second counts: face out of the water first, equipment afterwards."],
      ["I lift his face out of the water and support his head.", "Airway first: face out of the water, without putting yourself in danger."],
      ["I dive to remove his weight belt.", "The weight can wait. Air and face out of the water, right now."]], { st: { cap: "The reef moray" } }),
    q1x: fin("Too long", "You come back with the kit: Léo is still face down in the water, limp. The moray watches you without moving.", ["First action: face out of the water.","The equipment comes afterwards."], { why: "Without a clear airway, nothing helps. The action first, the equipment afterwards." }),
    q2: n("You have Léo's face out of the water. The moray comes out of its hole, a few metres away.", null, "What do you do to wake him?", [
      ["I shake him hard by the shoulders.", "The right action is the BTT: blow, tap, talk."],
      ["BTT: I blow on his face, tap his cheeks and talk to him loudly.", "Blow, Tap, Talk: the wake-up reflex for a freediver in blackout."],
      ["I wait a little for it to pass by itself.", "You do not wait: every second without breathing counts."]]),
    q3: n("Léo opens his eyes, coughs, breathes.", "What? I… I must have fainted.", "What do you do next?", [
      ["I tell him to dive again to regain confidence.", "After a blackout, you do not put them back in the water. You alert and monitor."],
      ["I alert, prepare the oxygen and keep him warm and under observation.", "Alert, oxygen as soon as possible, monitoring: even if he feels fine."],
      ["I leave him floating while I put the equipment away.", "You do not leave Léo alone: he may lose consciousness again. You stay with him."]]),
    end: fin("The moray challenges you", "The moray comes out of its hole, jaws open, as if sizing up your reflexes. Inès whispers: “Show it.” Ready?", ["Face out of the water, airway clear.","BTT: blow, tap, talk.","Alert and oxygen, even if he is better.","You never put someone back in the water after a blackout."])
  });
  S("boss-ap-a3", { title: "The bluefin tuna", sub: "Twenty metres in the blue, chained dives, an ear that no longer clears and a tuna that does not slow down.", cast: {"sacha":"Sacha, your safety buddy","alma":"Alma, instructor"}, role: "Freediving boss quest",
    bossIntro: "A bluefin tuna streaks through the blue. Barotraumas, training, rescue: it does not slow down for you.",
    epilogue: "The tuna sets off with a flick of its tail. Alma looks at you: “We'll be waiting for you at A4.”" }, {
    q1: n("On the boat, 8:30 a.m. Line taut, small current.", "Session to 20 m maximum. What is your plan?", "What do you decide?", [
      ["Ten passes in the morning, without stopping much.", "Chaining too fast tires the body. You plan long surface intervals."],
      ["Progression, long surface intervals, a plan for giving up.", "It is the foundation of a safe session: progression, recovery, giving up."],
      ["Going down to 20 m from the first dive to save time.", "You build up depth gradually. Going to the maximum from the start exposes you to accidents."]]),
    q2: n("12 m. You equalise your ears: the left stays blocked. The tuna shoots past.", null, "What do you do?", [
      ["I force with a powerful Valsalva.", "Forcing on a blocked ear can damage the eardrum. You never force."],
      ["I go up a few metres, try again gently and otherwise give up.", "You equalise early and gently; if the ear does not clear, you give up."],
      ["I carry on descending: lower down, it will clear.", "Deeper, the pressure difference increases: you do not continue with a blocked ear."]], { st: { cap: "The bluefin tuna" } }),
    q2x: fin("The tail flick", "A pop, a sharp pain, dizziness: Sacha brings you back. The tuna darts off into the blue.", ["Blocked ear: you go up, try again, give up.","Never a forced manoeuvre."], { why: "Forcing on a blocked ear exposes you to barotrauma. You should have gone up, tried again gently or given up." }),
    q3: n("15 m. You turn around at your planned depth. The tuna circles around you.", null, "What do you do at the bottom?", [
      ["I go 3 m deeper: I feel good.", "Feeling good at the bottom is misleading. You respect the planned depth."],
      ["I turn around at my planned depth, even if I feel good.", "You stop at the set depth, with a margin: the risk is on the ascent."],
      ["I linger a little to admire the tuna.", "The bottom is not a place to hang around: the oxygen drops."]]),
    q4: n("5 m. Sacha joins you to accompany the end of the ascent.", "I'm here. Ascend calmly.", "What do you do?", [
      ["I carry on alone, calmly, keeping eye contact with him.", "End of the ascent: the critical moment. Buddy within sight, calm ascent."],
      ["I cling to him so he tows me faster.", "The safety buddy watches; they do not tow a conscious freediver."],
      ["I signal him to move away: I've got this.", "The end of the ascent is the riskiest moment: the buddy stays close."]]),
    end: fin("The tuna challenges you", "The tuna cleaves the water, then turns back, straight towards you. Alma raises a thumb: “It's now.” Ready?", ["Progression and long surface intervals.","Blocked ear: you give up.","You respect the planned depth.","Safety buddy close for the end of the ascent."])
  });
  S("boss-ap-a4", { title: "The giant of the deep blue", sub: "Forty metres, a plan to hold to, changing weather: the greatest challenge is played before you even dive.", cast: {"iris":"Iris, session supervisor","paul":"Paul, safety freediver"}, role: "Freediving boss quest",
    bossIntro: "An immense silhouette rises from the deep blue. Depth, planning, composure: show that you know how to prepare and secure a session.",
    epilogue: "The giant dives back into the abyss. Iris stows the line: “What matters most is what you decided beforehand.”" }, {
    q1: n("On the boat, 8 a.m. Wind forecast for late morning.", "Forty metres today? What decides?", "What do you decide?", [
      ["We dive: the wind will wait.", "The weather is part of the plan: you take it into account beforehand, not during."],
      ["We bring the session forward and set a non-negotiable cut-off time.", "Plan and plan B: you take advantage of the weather window and give yourself a firm limit."],
      ["We cancel everything: the slightest wind makes the session impossible.", "Cancelling without analysing is not planning. You adapt: window, times, safety."]]),
    q2: n("The safety briefing with Paul.", "At 20 m I accompany you. But if the current pulls, I'm no longer comfortable.", "What do you do?", [
      ["I tell him to manage: I'm used to it.", "A safety freediver who is uncomfortable is a weak link. The plan is also set around them."],
      ["We review the plan: shallower meeting, a second safety, or we give up.", "The plan adapts to the limits of the safety, not the other way round."],
      ["I ask him not to descend: I handle it alone.", "Without safety at the right depth, a blackout has no net. You do not dive without it."]], { st: { cap: "The giant of the deep blue" } }),
    q3: n("25 m. A metallic taste, a strange feeling. The giant rises from the blue.", null, "What do you do?", [
      ["I carry on: it usually passes.", "An unusual symptom at 25 m is a sign to stop."],
      ["I ascend calmly: an unusual signal is a reason to give up.", "You stop, ascend, analyse afterwards. You do not try to finish at all costs."],
      ["I descend fast to finish sooner.", "Speeding up worsens the risk. You ascend with control."]]),
    q3x: fin("Blackout on the ascent", "At 12 m, your movements turn jerky then nothing. Paul catches you and brings you back face out of the water. You come round after the BTT.", ["Unusual signal: you ascend.","The safety freediver is a vital net."], { why: "An unusual signal at depth is a reason to ascend right away. Carrying on eats into your margin." }),
    q4: n("Surface. The wind rises: the buoy flaps.", "It's 10:20. The cut-off time is 10:30.", "What do you decide?", [
      ["One last dive: there are ten minutes left.", "The cut-off time is a safety limit. With the swell rising, you stop."],
      ["We stow the line and head back: that is the plan.", "A plan B is only useful if it is respected."],
      ["I ask to push the cut-off time back by an hour.", "You do not reopen the negotiation when the weather worsens."]]),
    end: fin("The giant challenges you", "An enormous mass rises slowly from the blue. Iris whispers: “This is the moment. Everything you decided, you defend now.”", ["Weather, line, safety, cut-off time: everything is decided beforehand.","Unusual signal: you ascend.","Plan B respected without negotiating."])
  });
})();
