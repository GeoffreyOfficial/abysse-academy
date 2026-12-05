/* Abysse Academy · EN content · freediving adventures */
(function () {
  "use strict";
  const C = AA.content, S = C.storyEN, n = C.n, fin = C.fin;
  S("ap-bassin", { title: "First session in the pool", sub: "Static apnea in pairs: breathing too fast, a breath-hold that is too long, a buddy who stops moving.", cast: {"manon":"Manon, freediving instructor","yanis":"Yanis, your buddy"}, role: "Beginner freediver (Initiation)" }, {
    b1: n("Poolside, 7 p.m. The water is at 28 °C. Manon gathers the group.", "Tonight, static apnea in pairs: one with their face in the water, the other beside them, never taking their eyes off them.", "With Yanis, what do you decide before starting?", [
      ["Each trains on their own: the instructor watches the whole room.", "Manon cannot watch every face continuously. The real safety net is your buddy, next to you."],
      ["We see who lasts the longest, it's motivating.", "A duration contest pushes you past your limit: that is how blackouts happen. You always stop before it."],
      ["We split up: one does the breath-hold, the other watches without taking their eyes off them.", "One freediver, one attentive watcher: that is the basic rule. You never train alone."]]),
    b2: n("Before lying on the water, Yanis fidgets.", "Me, I do ten big, very fast breaths just before. It makes you last way longer!", "What do you answer?", [
      ["Do as you like, each to their own method.", "Breathing fast and hard before a breath-hold is dangerous: you last longer without feeling the urge to breathe, but the oxygen still drops.", [null, "Perfect, I'm off."]],
      ["No: breathing fast masks the warning signal. You breathe slowly and fully.", "Hyperventilation delays the urge to breathe without adding oxygen: it favours blackout. Calm, full, relaxed breathing."],
      ["Good idea, let's do it together: we'll perform better.", "It is the classic trap. Hyperventilation is the open door to blackout: you never do it."]]),
    b3: n("In the water, face down, relaxed. After thirty seconds, your diaphragm contracts for the first time.", null, "What do you do?", [
      ["I grit my teeth and hold on another minute to beat my record.", "Contractions are a warning, not a challenge. You do not chase a record on the first evening, and above all not alone facing the water."],
      ["I stick to what I had planned: I lift my face and breathe calmly.", "You stop on the agreed plan, with a margin. Contractions come well before the real limit: you handle them by staying relaxed."],
      ["I tense up to resist: it will make the contractions go away.", "Tensing consumes oxygen and makes the breath-hold harder. You relax, breathe calmly and come out."]]),
    b3x: n("You lie on the water. The tingling in your fingers and the dizzy head are already there: Yanis pushed you to copy his fast breathing.", null, "What do you do?", [
      ["I put my face in anyway: it will pass underwater.", "Tingling and a dizzy head show that hyperventilation is already at work. Starting a breath-hold in this state is dangerous."],
      ["I skip the breath-hold: I breathe normally until it passes and tell Manon.", "You give up when you feel unwell before starting, and you tell the instructor. You do not repeat the hyperventilation."]]),
    b4: n("Your turn to watch. Yanis is lying on the water, face immersed. Your phone buzzes on the edge.", null, "What do you do during his breath-hold?", [
      ["I glance at my message: he told me he had it under control.", "A blackout comes without warning and without noise. The watcher never takes their eyes off the freediver, not for a second."],
      ["I stay next to him, I watch him and I am ready to lift his face out of the water.", "Watching means looking, being close, being ready to act. Nothing else matters while the other is holding their breath."],
      ["I move away a little to do my own exercises at the same time.", "Each in turn: you do not do your own session while watching. The watcher is dedicated to the other."]]),
    b5: n("One minute ten. Yanis stops moving. You touch his shoulder: no response, his face stays in the water.", "(Manon is at the other end of the pool.)", "What do you do, right away?", [
      ["I wait another ten seconds: he may wake up on his own.", "Every second counts when the brain lacks oxygen. You lift the face out straight away."],
      ["I lift his face out of the water, blow on it, tap his cheeks, talk loudly, and call Manon.", "Face out of the water first, then BTT (blow, tap, talk) and call for help. Often, the person comes round quickly."],
      ["I run to fetch Manon and leave him floating.", "With the face in the water, he is not breathing: you do not leave him. You shout to call, you stay with him."]]),
    b5bad: fin("Too late at the water's edge", "Ten seconds more. Yanis is unconscious, his face still in the water. Manon comes running and pulls him out, but the alert is already serious. The pool is evacuated.", ["No response: face out of the water straight away.","BTT: blow, tap, talk loudly.","You call for help without leaving the victim."], { why: "A blackout in freediving is an immediate emergency: you lift the face out of the water without waiting, you do the BTT and you call for help." }),
    b6: n("Yanis opens his eyes and coughs. He is breathing.", "Whoa… I felt nothing coming. I did my big breaths earlier, too.", "What do you do now?", [
      ["I keep him on dry land, I tell Manon and we do not let him dive again tonight.", "Even after a quick recovery, you alert and monitor: a complication is possible. You do not go back in the water the same day."],
      ["We do another, shorter breath-hold: he needs to get his confidence back.", "A person who has just had a blackout does not go back in the water the same day, even after recovering well."],
      ["We say nothing to Manon, so as not to spoil the evening.", "Hiding an incident prevents the instructor from monitoring Yanis and from preventing it happening again. She must know everything."]]),
    end: fin("A first session that teaches you everything", "Manon congratulates you: “You watched, you reacted fast, you warned. That is what a freediving buddy is.”", ["You never freedive alone.","No hyperventilation: slow, full breathing.","The watcher never takes their eyes off the freediver.","Blackout: face out of the water, BTT, you call for help.","After a blackout, you do not dive again the same day."])
  });
  S("ap-lagon", { title: "The lagoon and the blocked ear", sub: "A stuffy nose, a 6 m descent, a mask squeeze and a buddy who comes up shaking.", cast: {"lea":"Léa, A1 instructor","sami":"Sami, your buddy"}, role: "A1 freediver" }, {
    l1: n("On the beach, 9 a.m. The lagoon is calm, 6 m maximum today.", "Before getting in, tell me if you have the slightest health problem: blocked nose, cough, tiredness…", "You have had a cold for three days, your nose a little stuffy. What do you say?", [
      ["Nothing serious, I'd rather not talk about it: I want to dive.", "A stuffy nose hinders ear equalising: it is a real barotrauma risk. Léa must be able to decide knowing the facts.", [null, "Perfect, then off we go, everybody."]],
      ["I tell her my nose is still stuffy: she will decide with me.", "A lingering cold makes equalising difficult. Talking about it lets you decide with the instructor: a very gentle descent, or giving up."],
      ["I say I just slept badly: it's the same.", "Hiding the stuffy nose deprives the instructor of the important information. Sleep is not the issue."]]),
    l2: n("You adjust your mask.", null, "Which mask suits you for freediving descents?", [
      ["A big mask, to see widely.", "The bigger the volume, the more air there is to compensate and the more the mask squeezes. You choose a small volume."],
      ["A mask with no nose pocket: more comfortable.", "You must be able to pinch your nose to equalise the ears. A mask that prevents it is not suitable."],
      ["A low-volume mask where I can pinch my nose.", "Small volume, accessible nose: you can equalise easily and compensate the mask with little air."]]),
    l3: n("3 m, along the line. Your mask squeezes on your face: it pulls around the eyes.", null, "What do you do?", [
      ["I press the mask harder against my face.", "Pressing harder solves nothing: the air in the mask compresses. You have to add a little air to it."],
      ["I blow a little air through my nose into my mask.", "On the way down, the air in the mask compresses: you compensate by gently blowing into it through the nose."],
      ["I take off my mask to make it stop.", "Without the mask you can no longer see anything. You compensate the mask with a little air from the nose instead."]]),
    l4: n("4 m. Your right ear clears, the left stays blocked and starts to hurt.", null, "What do you do?", [
      ["I pinch my nose and blow hard until it clears.", "Forcing on an ear that will not clear can damage the eardrum. You never force."],
      ["I keep descending: lower down, it will end up clearing.", "Lower down, the pressure difference grows: and so does the pain. You do not descend with an ear that will not clear."],
      ["I go up a metre and try again gently, otherwise I give up.", "Going up a little reduces the difference and the tube opens more easily. If it will not clear, you give up the descent."]]),
    l4x: n("4 m. Your nose was stuffy at the start: neither ear clears, and the pain is rising.", null, "What do you do?", [
      ["I pinch my nose and blow with all my strength to get through.", "With a stuffy nose, forcing is dangerous: eardrum, inner ear. You should not have descended."],
      ["I come straight back up gently and give up diving today.", "Well decided: with a stuffy nose, you give up rather than force. Next time, you talk about the cold beforehand."]]),
    l4bad: fin("Injured ear", "A sharp pain, dizziness: you come up holding your ear. The doctor will talk about a barotrauma. A few days away from the water.", ["You equalise early, often and gently.","Blocked ear: you go up a little.","Never by force, never with a stuffy nose."], { why: "Forcing a manoeuvre on an ear that will not clear creates a sudden overpressure. You should have gone up a little, tried again gently or given up." }),
    l5: n("6 m. You touch the bottom of the line, the ears clear. Your body reminds you that it needs to breathe.", null, "What do you do?", [
      ["I go straight up, calmly, keeping some breath.", "At 6 m you have a margin. Ascending at the first signal, without forcing, keeps a reserve for the end of the ascent."],
      ["I stay a little longer to admire the bottom: I have time.", "The urge to breathe is a warning. You ascend as soon as it appears, that is where the margin is played."],
      ["I let all the air out at once to ascend faster.", "Keeping the air in the lungs helps you ascend and protects you. Freedivers do not empty their lungs."]]),
    l6: n("Surface. Sami looks at you, hand ready.", "So, are you OK? You look a bit pale.", "What is your surface protocol?", [
      ["I dive again straight away to take advantage of my breath.", "At the surface, you recover first: you never chain a second dive without a break."],
      ["I remove my mask, make the OK sign and say “I'm OK”: I breathe calmly.", "That is the surface protocol: mask off, OK sign, clear speech, calm breaths. Sami sees that you are fine."],
      ["I just make a hand sign and swim to the beach.", "A sign alone does not show that you are fine. You make the OK sign and you speak: it is what the buddy expects."]]),
    l7: n("It is Sami's turn. At the end of his ascent, he emerges with jerky movements, loses his balance and does not answer your question.", null, "What do you do?", [
      ["I shout “are you OK?” and wait for an answer.", "A freediver who loses control of their movements on surfacing is having a partial blackout: you must support them immediately."],
      ["I hold his head, face out of the water, I talk to him loudly and I call Léa.", "Support, face out of the water, speech and call: you secure the breathing and you warn. Sami quickly comes round."],
      ["I leave him to manage: he will pull himself together.", "A loss of motor control must trigger the rescue straight away. You never leave your buddy alone in that state."]]),
    end: fin("A buddy you can count on", "Léa checks Sami, then looks at you with a smile: “You told the truth about your nose, you handled your ears, you supported your buddy. That is a real A1 freediver.”", ["Stuffy nose: you talk about it, you may give up.","You compensate the mask, you equalise early and gently.","Urge to breathe: you ascend, without forcing.","Surface protocol: mask off, OK, speech.","Jerky movements on surfacing: you support and call."])
  });
  S("ap-mauvais-binome", { title: "The wrong buddy", sub: "A buddy in a hurry, a smartphone, an “it'll be fine”: what happens when you do not watch each other.", cast: {"noa":"Noa, your buddy for the day","jo":"Jo, instructor for the outing"}, role: "A1 freediver" }, {
    m1: n("On the pontoon, 10 a.m. Fine weather, flat sea. Jo gives you the instructions.", "Buddy pairs for the whole outing. 6 m maximum, only one in the water holding their breath, the other watches from the surface.", "Noa tells you he prefers to dive alone at his own pace. What do you do?", [
      ["No problem, each does their own dive without watching each other.", "The buddy is the only safety net of a breath-hold. Each on their own exposes both to a blackout with no witness."],
      ["I remind him of the rule: we watch each other in turn, otherwise I tell Jo.", "You do not negotiate the buddy system. If the other refuses, you talk to the instructor: you do not dive without watching."],
      ["I dive on my own and say nothing to Jo.", "Diving alone means taking a risk nobody can cover. If your buddy refuses, the instructor must know."]]),
    m2: n("Your turn to be watched. Noa is next to you, phone in hand.", "Go ahead, I'm watching! I'm just answering a message.", "What do you do?", [
      ["I do not dive until he puts his phone away and looks at me.", "Watching means a continuous gaze. If the buddy is distracted, you wait: better to lose a minute."],
      ["I dive: he told me he was watching, it will be fine.", "An “I'm watching” while typing on a phone does not replace real watching. The risk is invisible until it happens.", [null, "No worries, I'm here!"]],
      ["I ask him to watch from afar, from the boat.", "A buddy watches up close, within arm's reach. From afar, they can neither see nor act in time."]]),
    m3: n("At 5 m, you ascend. You feel you are running out of breath sooner than planned: you slept little last night.", null, "What do you do?", [
      ["I ascend calmly, without waiting: tiredness reduces my margin.", "Tired, you have less reserve. You ascend early, calmly, and keep a margin for the end of the ascent."],
      ["I hold on a few seconds more to finish the planned dive.", "When breath runs short early, the end of the ascent is the critical moment. You give in, you do not cling to the plan."],
      ["I ascend fast, kicking hard to save time.", "Ascending fast by forcing consumes more oxygen. A calm, efficient ascent is safer."]]),
    m3x: n("One metre from the surface, your body stiffens. Your movements become jerky, you lose your balance. Noa, head down, has seen nothing.", null, "What happens?", [
      ["Nothing: you reach the surface alone and take a breath.", "A freediver who “samba”-s (jerky movements) is a hair's breadth from blackout. With no watching, they can fall into the water."],
      ["You hold on to the line, you breathe, and Noa, looking up, catches you.", "You were lucky: a loss of motor control with no witness can end in a blackout. The attentive buddy is your only net."]]),
    m4: n("At the surface, Jo comes to see you: he noticed Noa's phone.", "I saw you diving while Noa was looking elsewhere. What do you have to tell me?", "How do you react?", [
      ["Nothing: I do not want to get into trouble or get him into it.", "Staying quiet leaves the risk intact for the rest of the day. An instructor must be able to correct things straight away."],
      ["I admit I dived while Noa was not attentive and I suggest changing buddy.", "Admitting your part lets Jo reorganise the pairs and prevents someone else from taking the same risk."],
      ["I say Noa did everything wrong and I had nothing to do with it.", "Passing the blame helps nobody. Watching is a shared responsibility: you could have refused to dive."]]),
    m5: n("Jo pairs you with Lola, who puts her phone away as soon as she arrives.", null, "What makes a good freediving buddy?", [
      ["Someone who dives deeper than me.", "Depth does not make a good buddy. Attention, availability and respect for the rules do."],
      ["Someone fast, who does not waste time between two dives.", "Speed is not a buddy quality. You take the time to recover and to watch properly."],
      ["Someone attentive, within arm's reach, who knows the rescue procedure.", "Present, available, trained: that is what you expect of a buddy. It is what makes an outing safe."]]),
    end: fin("A lesson before the accident", "Jo concludes: “You were lucky this time. A buddy is not someone who is there: it is someone who is watching.”", ["You do not dive without an attentive buddy.","Distracted buddy: you wait, or you tell the instructor.","Jerky movements = warning sign, immediate rescue.","You tell the instructor everything, even when it ended well."])
  });
  S("ap-lest", { title: "One weight too many", sub: "Excessive weighting, cold water, a 10 m drop-off and a samba at the end of the ascent.", cast: {"eve":"Ève, your A2 buddy","marc":"Marc, instructor"}, role: "A2 freediver" }, {
    t1: n("On the boat, 9:30 a.m. The drop-off is 10 minutes away. Water at 16 °C.", "Today you dive as a pair to 10 m maximum, one dive in two spent watching. Adjust your weights.", "To adjust your weighting, you look for…", [
      ["Sinking easily: I take two kilos more to descend effortlessly.", "Too heavily weighted, you consume far more oxygen ascending and you risk not being able to come up at the end of the dive.", [null, "Me, I stay as before, it suits me."]],
      ["Neutral buoyancy around 10 m, slightly positive at the surface.", "Weighting is set to be neutral around 10 m: you descend without struggling and ascend effortlessly when your breath runs low."],
      ["Being weighted as heavily as possible to stay at the bottom longest.", "More weight does not make you last longer: you will struggle to ascend. Weighting is for balancing, not for staying at the bottom."]]),
    t2: n("You put on your belt.", null, "How should it be worn?", [
      ["Fixed under the life vest, wedged in tight.", "The weight must be releasable in one movement, buckle free. Nothing must block it."],
      ["On top of everything, with a buckle that releases in one movement.", "The belt is worn over everything, with a buckle that is easy to release with one hand: it is what saves you if there is a problem."],
      ["Closed with a knot so it never falls off.", "A knot that is hard to undo prevents releasing. The quick-release buckle is mandatory."]]),
    t3: n("In the water, the first minutes are cold. Ève shivers.", "Brr… My fingers are starting not to respond. But it will be fine.", "What do you do?", [
      ["I tell her the cold passes once you move: she dives.", "The cold reduces vigilance and coordination, and increases oxygen consumption. You do not dive chilled."],
      ["I suggest she gets out to warm up and gives up this dive if it does not pass.", "Cold, numb fingers, chattering teeth: you warm up first. Better to give up than to chain dives in that state."],
      ["We speed up to finish before she gets too cold.", "Speeding up means diving more tired and more tense. You slow down, warm up, decide afterwards."]]),
    t4: n("10 m. You touch the bottom of the line, at the foot of the drop-off. Your urge to breathe rises.", null, "What do you do?", [
      ["I start the ascent at the first signal, without forcing.", "The first signal to breathe is the moment to ascend. You keep a margin for the end, where the risk is greatest."],
      ["I tighten up and hold on: the sensation will pass.", "The urge to breathe is a signal, not a challenge. Carrying on eats into the margin that protects you on the ascent."],
      ["I ascend at full speed to come out sooner.", "A forced ascent consumes a lot of oxygen. A steady pace is more economical and safer."]]),
    t4x: n("10 m. Your extra weight pins you to the bottom: at the first kick to ascend, you feel the heaviness in your legs.", null, "What do you do?", [
      ["I kick flat out to free myself and I keep the weight.", "Kicking flat out uses up your oxygen in seconds. If you cannot ascend with a reasonable effort, you are too heavy."],
      ["I release my belt immediately and ascend with the weight in my hand.", "In difficulty, you drop the weight: that is exactly why the buckle is free. You should have set it lighter from the start."]]),
    t4bad: fin("Caught by the weight", "You wear yourself out kicking, your breath disappears, you ascend too slowly. At 3 m, everything blurs. Ève sees you faltering and brings you to the surface urgently.", ["Neutral weighting around 10 m, never in excess.","Free buckle: you drop at the first problem.","Weight too heavy = an ascent that is costly in oxygen."], { why: "Excessive weighting drains the oxygen on the ascent. You should have dropped the weight at the first difficulty, and above all set it lighter at the start." }),
    t5: n("3 m from the surface, your brain gets confused: your movements become jerky, you no longer feel your arms well.", null, "What do you do?", [
      ["I keep going up by force: only 3 m left.", "Jerky movements announce a blackout. By forcing, you risk losing consciousness before the surface. You have to rely on your buddy."],
      ["I keep going up gently, I look towards Ève and signal her to come.", "At the slightest loss of control, you signal. Ève, attentive, comes close to you: she supports you on surfacing."],
      ["I let myself sink for a few seconds to get my wits back.", "Going back down while your brain lacks oxygen is dangerous: it is the end of the ascent, you do not lose margin."]]),
    t6: n("At the surface, Ève has joined you. You are breathing hard, your vision blurry.", "Are you OK? Look at me. Make the OK sign and say something.", "What do you do?", [
      ["I remove my mask, make the OK sign and say “I'm OK”, with calm breaths.", "Surface protocol: mask off, OK sign, speech. Ève sees that you are fully back."],
      ["I just signal that all is well and dive for the next dive.", "Chaining after a samba is dangerous. You get out of the water, recover, and talk to the instructor."],
      ["I say nothing: I do not want to worry Ève.", "Staying quiet deprives your buddy of the information. You must say what you felt so that she can watch you better."]]),
    t7: n("On the boat, Marc listens to you.", "So, how was that dive?", "What do you tell him?", [
      ["That it all went well, it was just a little chill.", "Playing it down is the best way to make the same mistake again. Marc needs to know about the samba and the weighting."],
      ["Everything: Ève's cold, my extra weight, the samba at 3 m, and what I did.", "A full report lets you adjust your weighting, review your margins and prevent someone else from taking the same risk."],
      ["Only that my weight was a bit heavy.", "The weight is one part. The samba, the cold and the ascent must also be told: it is the whole that counts."]]),
    end: fin("A samba that does not end badly", "Marc looks at you: “A samba that ends well is a buddy who saw and a freediver who spoke up. You know it now: you set the weight, you listen to the cold, you ascend at the first signal.”", ["Neutral weighting around 10 m: never heavier.","Free buckle, you drop at the first problem.","Cold = reduced margin: you warm up, you give up.","First signal to breathe: you ascend.","Samba: you signal, you recover, you tell the instructor everything."])
  });
  S("ap-syncope-bord", { title: "Blackout at the foot of the line", sub: "A freediver comes up limp: get out, clear, BTT, ventilate, alert. Every action counts.", cast: {"leo":"Léo, the freediver","ines":"Inès, your rescuer teammate"}, role: "Freediving rescuer (RIFAA)" }, {
    r1: n("Line area, 11 a.m. A support boat, a buoy, calm sea. You are watching Léo from the buoy.", "Léo comes up from 15 m. He reaches the surface… and slumps, face in the water.", "What is your first action?", [
      ["I run to fetch the rescue equipment from the boat.", "Léo is breathing badly or not at all: every second counts. The action first, the equipment afterwards."],
      ["I lift his face out of the water straight away and support his head.", "Airway first: face out of the water. Without that, nothing else is any use."],
      ["I dive to retrieve his weight belt.", "The weight can wait. If Léo is not breathing, it is air, not weight, that saves him."]]),
    r1bad: fin("Too long", "You come back with the kit: Léo is still face down in the water, limp. A whole minute has passed. The alert is already serious.", ["First action: face out of the water.","Equipment and alert come afterwards.","Every second counts, without putting yourself in danger."], { why: "You lift the face out of the water first: without an airway, no chance of recovery." }),
    r2: n("You have Léo's face out of the water. His mask is still on his eyes and nose.", null, "What do you do?", [
      ["I leave the mask on: it protects him from the water.", "The mask hinders checking the breathing and ventilating. You clear the face."],
      ["I remove the mask and clear the mouth and nose.", "You clear the face: mouth and nose free to check the breathing and ventilate if needed."],
      ["I also take off his suit so he can breathe better.", "It wastes precious time and does not help the breathing. The mask is enough."]]),
    r3: n("Léo does not respond, but you are holding him well.", null, "What do you do to try to wake him?", [
      ["I shake him hard by the shoulders.", "Shaking is not much use and can get in the way. The right action is the BTT."],
      ["I put fresh water on his face.", "It does not fix the lack of oxygen. You blow on his face and talk loudly."],
      ["BTT: I blow on his face, tap his cheeks and talk to him loudly.", "Blow, Tap, Talk. It is the wake-up reflex for a freediver in blackout."]]),
    r4: n("After a few seconds, Léo opens his eyes, coughs and breathes.", "What? I… I must have fainted.", "What do you do now?", [
      ["I tell him to get back in the water: the worst is over.", "After a blackout, even with a quick recovery, you do not put the freediver back in the water. You alert and monitor."],
      ["I keep him in my arms, have Inès alert and we prepare the oxygen.", "You alert and give oxygen as soon as possible, even if he feels fine: the lack of oxygen lasted."],
      ["I leave him floating alone at the surface while I reach the boat.", "You do not leave Léo alone: he may lose consciousness again. You stay with him until the boat."]]),
    r5: n("Inès, on the boat, holds the VHF.", "I'm raising the alert: what do I say?", "What does the alert message contain?", [
      ["“Help us!” and that's all.", "A message that is too short does not help the rescuers. Who, where, what, state, actions already taken."],
      ["The colour of the boat and the name of the instructor.", "Those details are not essential. Position, nature of the accident, state of the victim: that is the essential."],
      ["Who is calling, where we are, what happened, Léo's state, the actions taken.", "Who, where, what, state, actions taken: it is a complete message. At sea, VHF channel 16 or 196."]]),
    r6: n("On board, Léo is on oxygen, covered up. He is breathing normally.", "I'm fine, I could dive again.", "What do you answer?", [
      ["No: we keep you warm, on oxygen, under observation and we follow the rescuers' instructions.", "After a blackout in freediving, complications may appear later. You do not go back in the water the same day without medical advice."],
      ["OK, but only for a short dive to 5 m.", "Even a short one, a new breath-hold is out of the question. A blackout requires rest and medical advice."],
      ["Yes, but I'll watch you closely this time.", "Watching is not enough: a recent blackout makes any new breath-hold dangerous. You keep him on dry land."]]),
    end: fin("A blackout handled well", "The rescuers take over. Inès looks at you: “Face out of the water, BTT, alert, oxygen. You did not hesitate.”", ["First action: face out of the water.","Mask removed, airway cleared.","BTT: blow, tap, talk.","Complete alert: who, where, what, state, actions.","You never put someone back in the water after a blackout."])
  });
  S("ap-vingt-metres", { title: "Twenty metres in the current", sub: "A drifting line, dives chained too fast and an ear that no longer clears.", cast: {"sacha":"Sacha, your safety buddy","alma":"Alma, instructor"}, role: "A3 freediver" }, {
    v1: n("On the boat, 8:30 a.m. The line is taut on the mooring, a small surface current.", "Constant-weight session, 20 m maximum. A safety dive is mandatory on every pass.", "What does your session plan contain?", [
      ["One dive after another, as many passes as possible in the morning.", "Chaining too fast without recovery time tires the body. You plan a long surface interval."],
      ["A progression, long surface intervals and a plan for giving up.", "Progression, recovery, a plan for giving up: that is the basis of a safe session."],
      ["Straight to 20 m from the first pass, to save time.", "You build up depth gradually. Going to the maximum from the start exposes you to accidents."]]),
    v2: n("Alma watches you set up the line.", "The buoy is drifting a little. What do you think?", "What do you do?", [
      ["Nothing: the current is weak, the line will hold.", "A current, even a weak one, can make the line drift and distort the reference. You must stabilise it or change site."],
      ["I reinforce it with a weight and plan a return heading to the boat.", "You stabilise the line and plan the ascent in the current: safety and a return reference."],
      ["We dive without a line, we'll navigate by sight.", "The line is the reference and the support. Without it, you can lose the reference and make safety ineffective."]]),
    v3: n("Two dives already chained in twenty minutes. Sacha is waiting.", "Come on, let's chain the third: we have time before lunch!", "What do you decide?", [
      ["OK, let's do another to make the most of the morning.", "Intervals that are too short build up fatigue and CO₂. The risk of samba or blackout rises with every dive.", [null, "Great, let's go right away."]],
      ["No: we respect the surface interval, at least double the dive time, and then we resume.", "Recovering between two dives is vital: the body clears the CO₂ and rebuilds its reserves. You do not save time on that."],
      ["We go straight to 20 m, since we are warmed up.", "Warmed up does not mean recovered. Intervals protect; you do not shorten them."]]),
    v4: n("12 m. You equalise your ears on the way down. The left stays blocked.", null, "What do you do?", [
      ["I carry on: at 20 m, the pressure will end up unblocking it.", "Deeper, the pressure difference increases. You do not continue with an ear that will not clear."],
      ["I stop, go up a few metres, start again gently and otherwise I give up.", "You equalise early and gently. If an ear will not clear, you go up a little, try again, and give up if needed."],
      ["I force with a powerful Valsalva to get through in one go.", "Forcing on a blocked ear risks damaging the eardrum or the inner ear. You never force."]]),
    v4x: n("12 m. After three dives in a row, your ears are already irritated: neither clears any more.", null, "What do you do?", [
      ["I descend anyway: it's the last dive of the morning.", "Irritated ears: the slightest pressure difference injures them. You go up and give up."],
      ["I go straight up and end the session: my ears are tired.", "When the ears are irritated, you stop: it is exactly the effect of chained dives. Less pressure, less risk."]]),
    v4bad: fin("Perforated eardrum", "A pop, a sharp pain, then dizziness that forces you to hold on to the line. Sacha brings you back: an ENT consultation, several weeks without diving.", ["Blocked ear: you go up, try again, give up.","Never a forced manoeuvre.","Chained dives irritate the ears."], { why: "Forcing or descending with a blocked ear can tear the eardrum. You should have gone up, tried again gently, or stopped." }),
    v5: n("You have equalised, you pass 15 m. The current pushes the line against the bottom; your buddy Sacha is at the top, ready to descend to meet you.", null, "What do you do at the end of the descent?", [
      ["I turn around at my planned depth, even if I feel good.", "You stop at the set depth, with a margin. Feeling good at the bottom can be misleading: the risk is on the ascent."],
      ["I go 3 m deeper: I feel easy.", "Feeling good at the bottom is misleading. You respect the planned depth, without exceeding it."],
      ["I linger at the bottom to enjoy the view.", "The bottom is not a place to hang around: the oxygen drops. You ascend at the planned time."]]),
    v6: n("At 5 m, Sacha joins you, as agreed, to accompany the end of your ascent.", "I'm here. Ascend calmly.", "What do you do?", [
      ["I cling to him: he will help me ascend faster.", "The safety buddy watches, they do not tow a conscious freediver. You ascend by yourself, calmly."],
      ["I keep ascending on my own, calmly, keeping eye contact with him.", "End of the ascent: the critical moment. Buddy within sight, calm ascent."],
      ["I signal him to move away: I've got this.", "The end of the ascent is the riskiest moment: the safety buddy stays close."]]),
    v7: n("At the surface, the current pushes you a bit far from the line.", null, "What do you do?", [
      ["I do the surface protocol, then let myself be towed to the line with Sacha.", "Protocol first (mask, OK, speech), then you rejoin the reference with the buddy, without tiring yourself."],
      ["I swim flat out on my own to get back to the line.", "Swimming flat out after the breath-hold uses up the little oxygen left. You let yourself be accompanied."],
      ["I dive again immediately to shelter from the current.", "You do not dive again without recovery. The current is handled at the surface, with the buddy."]]),
    end: fin("A session run properly", "Alma smiles: “A session is not the number of dives. It is the quality of each one, and yours was clean.”", ["Progression and long surface intervals.","Stabilised line, return reference.","Blocked ear: you go up, you give up.","You respect the planned depth.","Safety buddy close for the end of the ascent."])
  });
  S("ap-grand-large", { title: "The open sea", sub: "A 40 m depth, a briefing that degrades, a plan B to hold to and a line that slips.", cast: {"iris":"Iris, session supervisor","paul":"Paul, safety freediver"}, role: "A4 freediver" }, {
    g1: n("On the boat, 8 a.m. Wind rising, swell, line installed down to 45 m.", "Forecast: the wind rises by late morning. Do you want to do 40 m today?", "What do you decide?", [
      ["We dive, I'm ready: the wind will wait.", "The weather is part of the plan. A sea that builds complicates safety at the surface: you decide beforehand."],
      ["We bring the session forward and set a cut-off time: no more diving beyond it, whatever happens.", "Plan and plan B: you take advantage of the weather window and set a non-negotiable cut-off time."],
      ["We cancel everything: the slightest wind makes the session impossible.", "Cancelling without analysing is not planning either. You adapt: window, times, safety."]]),
    g2: n("The safety briefing with Paul, the safety freediver.", "I'm planned to dive to 20 m, to accompany you on the ascent. But if the current pulls, I'm no longer comfortable.", "What do you do?", [
      ["I say he will manage: I'm used to the current.", "A safety freediver who is uncomfortable is a weak link. The plan is also set around them."],
      ["We review the plan: shallower meeting depth, a second safety freediver, or we give up.", "The plan adapts to the limits of the safety, not the other way round. Two divers or a reduced depth: you decide together."],
      ["I ask him not to descend, I handle the ascent alone.", "Without safety at the right depth, a blackout at 20 m has no net. You do not dive without it."]]),
    g3: n("Before diving, you prepare your breathing, seated on the edge.", null, "How do you prepare?", [
      ["I do several big, sharp breaths to oxygenate fully.", "Hyperventilation lowers the signal to breathe without adding oxygen: it raises the blackout risk, especially at this depth."],
      ["Calm, slow breathing, total relaxation, then one last full inhalation.", "Calm, slow, relaxed: that is the preparation that saves oxygen. No hyperventilation."],
      ["I hold my breath for 2 minutes to test my form.", "Testing yourself on a breath-hold before diving means spending oxygen. You prepare, you do not test."]]),
    g4: n("25 m. You pull on the line, you feel the compression. A metallic taste in your mouth.", null, "What do you do?", [
      ["I carry on: this taste usually passes.", "An unusual symptom at 25 m is a sign to stop. You do not ignore it at this depth."],
      ["I stop and ascend calmly: an unusual signal is a reason to give up.", "An abnormal sign at this depth: you stop, ascend, analyse afterwards. You do not try to finish at all costs."],
      ["I descend fast to finish sooner.", "Speeding up fixes nothing and worsens the risk. You ascend with control."]]),
    g4x: n("25 m. Your urge to breathe has never come, although you have been under water a long time: hyperventilation masked it. Your hands are tingling.", null, "What do you do?", [
      ["I carry on: if I feel nothing, it means all is well.", "The absence of a signal is precisely the trap of hyperventilation. You must ascend immediately."],
      ["I ascend immediately, calmly, without waiting or forcing.", "You are right: the missing alarm is a danger. Ascending right away without forcing is the only right answer."]]),
    g4bad: fin("Blackout on the ascent", "Your movements become jerky at 15 m, then nothing. Paul catches you and brings you to the surface, face out of the water. You come round after the BTT, but the session ends there.", ["No hyperventilation before a deep breath-hold.","No signal to breathe = be wary.","A safety freediver at 20 m = a vital net."], { why: "Hyperventilation masks the urge to breathe and leads to blackout, especially at depth. You should not have done it, and you should have ascended the instant something felt wrong." }),
    g5: n("You meet Paul at 20 m, as agreed. He makes the “OK?” sign.", "(He raises his thumb and index finger in a circle.)", "What do you answer?", [
      ["I make no sign: I want to save my oxygen.", "The safety buddy is waiting for your answer. Saving oxygen does not justify not answering."],
      ["I make the OK sign while continuing to ascend calmly.", "A clear OK sign, without stopping the ascent: Paul knows you are lucid and can follow you."],
      ["I signal him to go away: I don't need help.", "At this depth, safety is essential. You know it: you never send your buddy away."]]),
    g6: n("Surface. The wind rises: the buoy starts to flap.", "It's 10:20. We had set 10:30 as the cut-off time.", "What do you decide?", [
      ["I do one last dive, there are ten minutes left.", "The cut-off time is a safety limit. With the swell rising, you stop: that is plan B."],
      ["We stow the line and head back: that is the plan.", "A plan B is only useful if it is respected. You stop, stow, head back."],
      ["I ask Iris to push the cut-off time back by an hour.", "You do not reopen the negotiation when the weather worsens. The cut-off time is decided in cold blood."]]),
    end: fin("The deep blue, with a margin", "Iris stows the line: “40 m is not the depth. It is everything you decided before going.”", ["Weather, line, safety, cut-off time: everything is decided beforehand.","Safety freediver comfortable: otherwise, you adapt.","No hyperventilation, ever.","Unusual signal: you ascend.","Plan B respected without negotiating."])
  });
})();
