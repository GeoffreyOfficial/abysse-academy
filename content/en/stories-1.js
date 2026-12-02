/* Abysse Academy · EN content · adventures 1/7 */
(function () {
  const C = AA.content, S = C.storyEN, n = C.n, fin = C.fin;
  S("anse", { title: "Grouper Cove", sub: "Your first autonomous outing at 20 m, with Sam.", cast: { lou: "Lou, dive director", sam: "Sam, your buddy" }, role: "Autonomous diver (N2)" }, {
    s1: n("On the boat, 9 a.m. The sea is calm, the water at 19 °C.", "You are diving autonomously, Sam and you: 20 metres maximum, 40 minutes. Plan your dive and come and tell me about it.", "Before kitting up, what do you prepare together?", [
      ["Depth, time, reserve, signals and what to do if we get lost.", "In autonomy, the group prepares everything itself and announces it to the DP. If you lose sight of each other, you apply what you agreed."],
      ["Depth, time and turnaround pressure, the rest we know.", "The signals are missing, and above all what to do if you separate: it is decided BEFORE, underwater communication is poor."],
      ["We follow the most conservative computer, we just fix the route.", "The computer handles decompression, not the organisation: reserve, signals and separation remain your plan."],
      ["The route, the time and the signal to return to the boat.", "With no maximum depth, reserve or separation procedure, the plan is incomplete."]]),
    s2: n("Sam checks his cylinder: 12 litres, 200 bar.", "We're going down to 20 m. Do you remember what pressure we'll have down there?", "The absolute pressure at 20 m in the sea?", [
      ["2 bar", "That is the water pressure alone (relative). The bar of the atmosphere is missing."],
      ["3 bar", "1 bar of air above the water + 2 bar of water (20 m) = 3 bar."],
      ["2.5 bar", "The pressure rises by 1 bar every 10 m: 1 + 2 = 3 bar, no half-bar here."],
      ["4 bar", "4 bar is at 30 m. At 20 m: 1 bar of atmosphere + 2 bar of water = 3 bar."]]),
    s3: n("Descending along the anchor line. At 5 m, your left ear blocks.", "A small pain, getting sharper.", "What do you do?", [
      ["I stop, blow a bit harder with my nose pinched, then carry on.", "Blowing harder against a blocked ear can injure the inner ear. You go up a little first."],
      ["I swallow several times while continuing to descend slowly.", "Continuing to descend increases the pressure difference: the pain will get worse."],
      ["I go up a metre, equalise gently, then go back down.", "You never force it: you go up a little to reduce the pressure difference, equalise gently, and go back down slowly."]]),
    s4: n("12 m. Below you, a large posidonia meadow. You are descending a bit too fast.", "Your fins are about to touch the seagrass.", "How do you stabilise?", [
      ["I dump a little from my BCD and settle gently on the sand.", "Dumping the BCD makes you sink even more, and settling on the seagrass damages it."],
      ["I breathe in fully and hold it to rise above.", "You never hold your breath underwater. Lung ballast is adjusted with full breathing cycles, not breath-holding."],
      ["A short burst into the BCD, then fine adjustment with my breathing.", "The BCD corrects the big part, lung ballast fine-tunes. And you protect the seagrass, the Mediterranean's nursery."],
      ["I kick upwards to lift off, without touching the BCD.", "Kicking near the bottom stirs up the sand and damages the seagrass, and it tires you (CO₂). The BCD is there for that."]]),
    s5: n("20 m. A grouper watches you from its crevice.", "Sam laughs into his regulator, shows you the grouper… then a rock… then he stops answering your “OK?” signal.", "Your analysis?", [
      ["I ask him “OK?” again from closer and wait for his answer.", "He already isn't answering: waiting lets the narcosis set in. You act by going up a few metres."],
      ["Possible narcosis: I hold him and we go up a few metres.", "Narcosis (nitrogen under pressure) gives euphoria and mistakes. It eases when you go up a few metres."],
      ["Possible narcosis: I hold him and we go straight up to the surface.", "Going up a few metres is enough to make narcosis pass. A direct ascent adds an unnecessary risk."]]),
    s6: n("16 m. Sam is better, he gives you the “OK” signal. Your gauge reads 110 bar.", "You wonder why the air is dropping so fast.", "You breathe 20 L/min at the surface. How much at the bottom, at 20 m?", [
      ["40 L/min", "You multiplied by the relative pressure (2). You need the absolute pressure (3)."],
      ["20 L/min", "Consumption is multiplied by the absolute pressure (Boyle-Mariotte's law)."],
      ["80 L/min", "80 L/min is at 30 m (4 bar). At 20 m: 20 × 3 = 60 L/min."],
      ["60 L/min", "20 L/min × 3 bar = 60 L/min. At 20 m, each breath takes three times more air than at the surface."]]),
    s7: n("14 m. Sam turns to you, flat hand slicing across his throat: out of air.", "His eyes are wide open behind the mask.", "Reaction?", [
      ["I give him my octopus, we hold each other and ascend together.", "Give air first, hold each other so as not to separate, then a controlled ascent. It is something you practise in training."],
      ["I give him my octopus, then we finish the dive calmly.", "An out-of-air is the end of the dive: you ascend together, at a controlled speed, without prolonging it."],
      ["I show him to ascend while exhaling, I follow right behind him.", "Ascending without air is the last resort: your octopus is there. And a fast ascent exposes you to lung overpressure."],
      ["I hand him my main regulator and take the octopus.", "That is practised in some schools, but in the French syllabus you give the octopus: fewer manipulations, less risk."]]),
    s8: n("5 m. You are stable, Sam is breathing on your octopus. Your computer asks for a safety stop.", "The boat is 50 m away, you are in open water.", "What do you do?", [
      ["We do the stop, watching Sam and the air, marker buoy launched.", "Stop held, buddy monitored, and a marker buoy so the surface knows where you are."],
      ["We shorten the stop to one minute: we had an incident.", "There is no hurry at this stage: you have air. Shortening the stop adds a risk of accident."],
      ["We do the stop, then launch the buoy when we reach the surface.", "The buoy is precisely for signalling the group DURING the stop, before the boat looks for you."]]),
    s9: n("On the boat, 20 minutes later.", "“I have a strange pain in my shoulder, and I'm really tired.”", "What do you do?", [
      ["It's probably the cylinder: we watch and talk about it again tonight.", "You never play down a sign after a dive. Better a false alarm than an untreated accident."],
      ["I tell Lou right away: it could be decompression sickness.", "Pain and unusual fatigue after a dive: think DCS. Alert the DP, oxygen according to the protocol, monitoring."],
      ["I give him water and aspirin, then we watch.", "Drinking is useful, but you don't treat on your own: alert the DP and oxygen first. Aspirin is not a RIFAP action."],
      ["We dive again for ten minutes at 6 m to “recompress”.", "Never. DCS is treated in a chamber, after oxygen and transport. Diving again makes everything worse."]]),
    end: fin("Back in port", "Lou gave Sam oxygen and called the emergency services as a precaution. Result: he is fine. At the debrief, she tells you: “You had planned, you stayed together, you raised the alarm. That is exactly what autonomy is.”")
  });

  S("recif", { title: "Reef alert", sub: "A diver surfaces in difficulty. You are the first to react.", cast: { lou: "Lou, dive director" }, role: "Rescuer (RIFAP)" }, {
    r1: n("Boat, late afternoon. A diver surfaces 20 m from the boat.", "He waves an arm, then his head tips back.", "Your first action?", [
      ["I throw him a buoy and jump in to reach him.", "Before acting, you alert: nobody knows you are intervening and you could become a second victim. Alert, then intervene without putting yourself in danger."],
      ["I alert the boat by shouting and prepare the intervention from safety.", "Alerting right away mobilises the DP and the rescue. You intervene without putting yourself in danger."],
      ["I call the CROSS first, then go and get him.", "The CROSS will come, but first you alert those who are there (boat, DP) so as to act at once."]]),
    r2: n("He is hauled on board. He doesn't answer when spoken to, but he is breathing.", "", "What do you do with him?", [
      ["Recovery position, then oxygen and monitoring of his breathing.", "Unconscious and breathing: recovery position to protect the airway, oxygen according to the protocol, continuous monitoring."],
      ["On his back, head tilted, oxygen by mask and monitoring.", "On his back, an unconscious person can choke (tongue, vomiting). If he is breathing: recovery position."],
      ["Chest compressions and defibrillator, then oxygen.", "He is breathing: no compressions. CPR is for when there is no normal breathing."],
      ["Sitting against the side, oxygen by mask, we talk to him.", "An unconscious person is never sat up: they can collapse and choke. Recovery position."]]),
    r3: n("Lou takes the radio.", "I need you to prepare the message for the emergency services.", "The message contains…", [
      ["Diving accident, our GPS position, and “come quickly”.", "The position is essential, but without the victim's condition or the actions taken, the rescue can't get organised."],
      ["The victim's condition and the actions taken, they will find the boat.", "Without a position, the rescue loses precious time at sea."],
      ["Who is calling, where, what happened, the victim's condition, the actions.", "A short, complete message saves the rescuers time. The numbers and channels to use must be known before the outing."]]),
    r4: n("Ten minutes later. He opens his eyes, still very tired.", "“It's fine, I'm OK, take this mask off me.”", "And the oxygen?", [
      ["We lower the oxygen flow since he is better.", "Improvement does not mean recovery. You keep the high flow until the rescue arrives."],
      ["We carry on with the oxygen and the monitoring until the rescue arrives.", "Improvement does not mean recovery. You keep the oxygen and hand over to the rescue."],
      ["We take the mask off for a few minutes, then put it back.", "Interrupting the oxygen loses its benefit. You keep it continuous."]]),
    r5: n("The rescue arrives.", "", "What do you give them?", [
      ["His level, his equipment and the name of his club.", "That can be useful, but the doctor first needs the time, the actions, the progress and the dive parameters."],
      ["The time of the alert, what he said and his current condition.", "The actions taken and the dive parameters (computer) are missing, and they are essential for the treatment."],
      ["The time, the actions taken, the progress and his dive parameters.", "The dive parameters and the history help the doctor choose the treatment."]]),
    rend: fin("Chain of rescue", "Thanks to a quick alert and the oxygen, the diver was taken care of in the best conditions. Lou: “Protect, alert, rescue, hand over. You held the whole chain.”")
  });

  S("bapteme", { title: "Your first try dive", sub: "You supervise Nour, who has never breathed underwater.", cast: { nour: "Nour, doing her try dive" }, role: "Try-dive instructor" }, {
    b1: n("Beach, morning. Nour is smiling but gripping her BCD straps tightly.", "I'm a bit stressed… What do I need to know?", "Your briefing?", [
      ["The basic signals, ears, the BCD and the stop, so she's ready.", "Too much information increases stress. The BCD and the depth are for you to handle."],
      ["Three signals, breathing calmly, and I take care of the rest.", "A try dive means little information, very clear. Pleasure and confidence come before everything."],
      ["Why the pressure rises and why you have to equalise.", "Explaining physics rarely reassures a stressed beginner. You keep the theory for later."]]),
    b2: n("At 2 m. Nour is breathing fast, her eyes searching for the surface.", "", "What do you do?", [
      ["We go down gently, seeing the fish will relax her.", "Going down with unresolved stress risks panic."],
      ["I hold her, show her to breathe out slowly, we wait.", "You stabilise, reassure, slow the breathing. If it doesn't pass, you ascend without making it a failure."],
      ["We go up right away and stop the try dive.", "It isn't necessarily over: you stabilise first, reassure, and only ascend if it doesn't pass."]]),
    b3: n("At 4 m, all is well. Nour has a pain in her ear.", "She shows you her ear, grimacing.", "Your reaction?", [
      ["We go up a little, I show her the technique, we resume gently.", "The same reflex as for you, but you are the one guiding and controlling the depth."],
      ["I show her to pinch her nose and blow, without changing depth.", "At this depth the difference is already there: you go up a little so that equalising goes through gently."],
      ["I carry on gently, signalling her to swallow.", "You never force an ear, even less with a beginner: you go up a little."]]),
    b4: n("Back on the beach, Nour is beaming.", "It was incredible! I saw an octopus!", "How do you finish?", [
      ["What she managed, then the two mistakes to correct next time.", "For a try dive, the aim is pleasure and safety, not correction. You keep the mistakes for the training."],
      ["We fill in her try-dive sheet and set the date for level 1.", "That may come, but first a real debrief: what she felt, achieved, saw."],
      ["A positive debrief: what she achieved, saw, and the wish to come back.", "The debrief anchors the memory. You praise, you make her want to continue."]]),
    bend: fin("A new diver", "Nour signs up for Level 1 the following week. Your instructor slips you: “Calm, clear, attentive. You have the eye of an initiator.”")
  });

  S("bapt-mer", { role: "Try-dive participant", title: "First bubbles at sea", sub: "Your try dive from the boat, with Karim, your instructor.", cast: { karim: "Karim, instructor", ines: "Inès, your sister" } }, {
    a1: n("On the jetty, 10 a.m. Sun, water at 21 °C.", "Before you kit up, tell me if there is anything I should know about your health.", "You had a bad cold last week and your nose is still a bit blocked. What do you answer?", [
      ["I'd rather not mention it, otherwise he might cancel my try dive.", "A blocked nose often stops you equalising your ears. The instructor must know to decide, and he would rather postpone than damage an ear."],
      ["I tell him about my cold and my blocked nose, he will decide with me.", "The instructor needs to know everything for your safety. Here, the nose clears well at the surface: he will have you go down very gently."],
      ["I tell him all is well, a cold that has cleared doesn't really count.", "The sinuses and the Eustachian tube often stay inflamed for a few days. It is exactly the information he needs."]]),
    a2: n("Karim hands you a mask.", "Check that it is your size.", "How do you check?", [
      ["I tighten the strap as far as it goes so that not a drop of water can get in.", "Too tight, it marks the face and leaks even more. A good mask almost holds on its own."],
      ["I choose the biggest model, it gives a wider field of view.", "A mask that is too big lets water in. The size is chosen on your face, not on the field of view."],
      ["I put it on without the strap and breathe in through my nose: it should hold on its own.", "It's the classic test: if it stays stuck when you breathe in through your nose, it is watertight. The strap just holds it in place."]]),
    a3: n("In the water, held by Karim, your head under the surface.", "You hear your breathing, loud. Your heart speeds up a little.", "What do you do?", [
      ["I take out the regulator to get a real breath of fresh air.", "Without the regulator, head in the water, you swallow water. The regulator gives normal air: it is only the noise that surprises."],
      ["I breathe out for a long time through my mouth, then breathe in calmly.", "Breathe out first, for a long time: that is what calms the rhythm. The sound of the bubbles quickly becomes reassuring."],
      ["I breathe fast and hard, to be sure of having enough air.", "Breathing fast tires you and increases the feeling of running short. You do the opposite: long exhalation, calm inhalation."]]),
    a3b: n("You swallowed water and you are coughing.", "Karim holds you, puts the regulator back in your mouth and looks you in the eyes. “Gently. Breathe out.”", "And now?", [
      ["I immediately give him the “OK” signal so as not to disappoint him.", "You only signal “OK” when it's true. The instructor needs an honest signal to decide."],
      ["I breathe out for a long time, then signal “OK” when it's true.", "Well recovered. You have understood that you keep the regulator and that the air arrives normally."],
      ["I signal him to stop everything, I realise it isn't for me.", "That is possible, but an incident like this often passes in ten seconds. First try to breathe calmly with him."]]),
    a4: n("Karim takes you down along a rock.", "At 2 m, you feel a slight pressure in your ears.", "What do you do?", [
      ["I pinch my nose and blow gently, then repeat often.", "You equalise early and often, before it hurts. Always gently."],
      ["I blow hard, nose pinched, as soon as I feel it pulling.", "Blowing hard can injure the ear; and when it pulls, it's already a bit late. You equalise gently, often, before the discomfort."],
      ["I already equalised at the surface, that's done for the whole descent.", "The pressure rises with every metre: you have to equalise throughout the descent."]]),
    a5: n("4 m. The right ear clears, the left stays blocked and starts to hurt.", null, "What do you do?", [
      ["I blow very hard, nose pinched, so that it goes through in one go.", "A forced Valsalva can damage the ear. You go up a little instead of forcing."],
      ["I carry on going down behind Karim without showing anything, it will pass.", "The deeper you go, the greater the difference: that's guaranteed barotrauma. You have to warn him."],
      ["I show my ear to Karim, we go up a metre and I try again.", "By going up a little, the difference decreases and the ear unblocks more easily. Karim adapts the descent."]]),
    a5bad: fin("Try dive cut short", "A sharp pain, dizziness: Karim takes you back to the surface. The doctor will talk about ear barotrauma. A few weeks without diving.", ["You equalise early, often and gently.", "Blocked ear: you go up a metre, you never force.", "Always warn the instructor with a signal."], { why: "Forcing on a blocked ear creates a sudden overpressure. You should have signalled, gone up a little and tried again gently." }),
    a6: n("5 m. Karim makes a circle with his thumb and index finger.", "He is waiting for your answer.", "All is well. Which signal do you make?", [
      ["Thumb up, like you do on land to say it's great.", "Underwater, thumb up means “we ascend”. It is the most common trap of the try dive."],
      ["The same thumb-index circle, to answer that all is well.", "The circle means “OK”. Thumb up means “we ascend”."],
      ["A nod of the head, he can see my face very well through the mask.", "Underwater, you understand each other through clear, agreed signals. A head movement is too vague."]]),
    a7: n("6 m. A posidonia meadow, a purple sea urchin, an octopus hiding.", "You really want to touch.", "What do you do?", [
      ["I bring back a little starfish as a souvenir to show Inès.", "Animals and plants stay in the water. A starfish taken out of the water dies."],
      ["I gently stroke the urchin, it doesn't sting if it doesn't move.", "Urchin spines break off in the skin and get infected. You look, you don't touch."],
      ["I look closely without touching, fins well away from the bottom.", "Looking without touching protects the environment and also protects you: spines, burns, cuts."]]),
    a8: n("Karim gives a thumbs up: we ascend.", "You still have your lungs full of air after a big breath in.", "How do you ascend?", [
      ["Gently, with Karim, breathing normally the whole way.", "On the way up, the air in the lungs expands: you breathe normally so that it escapes. Never hold your breath while ascending."],
      ["Gently with Karim, holding my breath for the last few metres.", "The last metres are where the air in the lungs expands the most: you breathe normally all the way to the surface."],
      ["I ascend at my own pace, a bit ahead of Karim to guide him.", "You don't go ahead of your instructor: they set the speed, you stay beside them."]]),
    a8bad: fin("Karim stops you short", "Karim saw your puffed cheeks: he holds you firmly, makes you breathe out and ascends very slowly. Nothing serious this time, but he explains the danger at the surface.", ["Never hold your breath while ascending.", "Breathing normally means letting out the air that expands.", "The instructor sets the speed: you follow."], { why: "The air in your lungs expands when the pressure drops (Boyle-Mariotte's law). By holding your breath, you risk lung overpressure, even at a few metres." }),
    a9: n("On the boat, an hour later.", "So, how was it? You're pulling a funny face.", "Your left ear is still a little blocked. What do you do?", [
      ["I say nothing to Karim, it will go away on its own tonight.", "That is often true, but the instructor must know, and a pain that lasts should be seen by a doctor."],
      ["I do a few more very hard Valsalvas to unblock it.", "Forcing on an irritated ear can make it worse. Gentleness, and medical advice if it lasts."],
      ["I tell Karim, and a doctor checks if it lasts.", "Discomfort that persists after the dive is reported. The doctor checks the eardrum before the next dive."]]),
    end: fin("You want to do it again!", "Karim notes your try dive in your logbook. “You breathed well, you warned about your ear, and you touched nothing. You have the right mindset for Level 1.”", ["Tell the instructor everything, even a cold.", "Equalise early and gently; go up a little if it blocks.", "The circle = OK; thumb up = we ascend.", "Never hold your breath while ascending."])
  });

  S("n1-mer", { role: "Supervised diver (N1)", title: "The Gorgonian Pinnacle", sub: "Your first real dive at sea, supervised by Maëlle, with Paul.", cast: { maelle: "Maëlle, dive guide", paul: "Paul, N1 like you" } }, {
    b1: n("On the boat. Your cylinder is strapped in, regulator fitted.", "Maëlle asks you to check your equipment before kitting up.", "What do you check?", [
      ["That the cylinder is tied to the boat; it was filled and checked this morning.", "Filled doesn't mean open or in working order. Everyone checks their own air and regulators."],
      ["I keep the cylinder closed until I'm in the water so as not to lose air.", "A cylinder closed at the entry means out of air at the very first breath."],
      ["I open the cylinder, read the pressure and breathe on both regulators.", "Pressure read, two regulators tested, BCD inflating: you know everything works before jumping."]]),
    b2: n("Briefing.", "18 metres maximum, 40 minutes, we come back with at least 50 bar. You stay close to me.", "What is your role in this group?", [
      ["Stay close to Maëlle, watch Paul and show him my gauge.", "Supervised doesn't mean passive: you follow the guide, you watch your buddy and you give your air when asked."],
      ["Enjoy the scenery a little off to the side; she handles the safety.", "The guide is responsible, but she counts on you: stay close, watch your buddy, answer the signals."],
      ["Manage my route with my computer, I'm certified now.", "The N1 dives supervised down to 20 m (to be validated): the guide chooses the route."]]),
    b3: n("Sitting on the boat's tube, back to the sea.", "Maëlle counts “three, two, one”.", "Just before the backward roll?", [
      ["I inflate my BCD fully and jump forwards to see better.", "On a rigid inflatable, you roll backwards. And it is the hand on the mask that counts, not the jump."],
      ["One hand on the mask and the regulator, I check that behind me is clear.", "The hand protects the mask and regulator from the impact, and you avoid landing on someone."],
      ["I'll put the regulator in my mouth once in the water, so as not to bang it.", "Regulator in your mouth before rolling: otherwise you arrive in the water with no air, head down."]]),
    b4: n("Descending along the line. Paul is below you.", "He stops and holds his ear.", "What do you do?", [
      ["I signal him to carry on, it always ends up passing.", "Continuing to descend makes the pressure difference worse. You have to tell the guide and wait."],
      ["I go down to join Maëlle so as not to lose the group.", "Leaving your buddy in difficulty is the opposite of a group. You stay together."],
      ["I stay next to Paul and attract Maëlle's attention.", "Stay with your buddy and warn the guide: she will have him go up a little to equalise."]]),
    b5: n("15 m. The red gorgonians. Water at 16 °C.", "It has been 20 minutes. You are shivering more and more.", "What do you do?", [
      ["I give Maëlle the “I'm cold” signal.", "Cold tires you, makes you consume more and favours decompression sickness. The guide shortens the dive."],
      ["I kick harder to warm up, without bothering anyone.", "Kicking hard increases consumption and breathlessness. You have to warn."],
      ["I wait for the end: there are only about twenty minutes left.", "Twenty minutes of shivering is a lot. The guide needs to know to decide."]]),
    b6: n("16 m. You look at your gauge without being asked.", "The needle is on 50 bar.", "What do you do?", [
      ["I wait for Maëlle to ask me, so as not to interrupt the dive.", "The reserve is signalled right away: it is what allows the ascent."],
      ["I immediately give Maëlle the “reserve” signal.", "50 bar is the reserve announced at the briefing: you warn without waiting, and the group ascends."],
      ["I breathe less often to make my air last until the end.", "Holding your breath creates breathlessness. You signal, you don't cheat with the air."]]),
    b6b: n("Five minutes later.", "Maëlle asks for your pressure. You show her: 30 bar. She immediately signals: we ascend.", "How do you react?", [
      ["I go up fast ahead of everyone to get out before I run out of air.", "A fast ascent exposes you to lung overpressure. There is air left: you ascend with the guide, calmly."],
      ["I suggest staying a little longer, I still have 30 bar.", "30 bar is below the reserve. You ascend now."],
      ["I stay against her, breathe normally and ascend at her pace.", "Well recovered. Next time, signal the reserve as soon as you reach it."]]),
    b7: n("Ascent. Maëlle holds you by the strap.", "Your BCD starts to pull you upwards.", "What do you do?", [
      ["I inflate the BCD a bit more to let myself be carried gently to the surface.", "The air in the BCD expands as you ascend: adding more means a “balloon” ascent."],
      ["I dump a little from the BCD and ascend slowly, at her pace.", "On the way up, the air in the BCD expands: you dump regularly to keep a slow ascent."],
      ["I kick upwards to stay level with Maëlle.", "The problem comes from the BCD that is expanding: that is what you need to dump."]]),
    b7bad: fin("Balloon ascent", "You shoot up towards the surface, Maëlle can't hold you back. At the surface, she makes you stay calm and warns the dive director to watch you.", ["On the way up, you dump the BCD.", "The speed is set by the guide.", "A fast ascent is always reported to the DP."], { why: "Air expands when the pressure drops: a BCD that you inflate while ascending carries you away. An ascent that is too fast = risk of lung overpressure and decompression sickness." }),
    b8: n("A safety stop of a few minutes at 3 m.", "Paul goes up, down, up.", "And you, how do you hold the stop?", [
      ["I hang on to the anchor line with both hands so as to stop moving.", "Holding the line helps, but the real technique is breathing and a well-adjusted BCD."],
      ["I go up to the surface to wait, the safety stop is optional.", "Recommended, not compulsory, but you never leave your group to get out alone."],
      ["I stabilise with my breathing and stay level with Maëlle.", "Lung ballast: breathing in makes you rise a little, breathing out makes you sink. And you stay together."]]),
    b9: n("Surface. The boat is 30 m away. Paul is out of breath.", null, "What do you do?", [
      ["BCDs inflated, regulator or snorkel in mouth, we signal the boat.", "At the surface, you float first (BCD), you breathe without swallowing water, then you signal and wait."],
      ["We take off the BCDs to swim faster to the boat.", "Without a BCD, you no longer float. You inflate and wait for the boat."],
      ["Paul takes off his mask to breathe better, I do the same.", "Without a mask, the waves get in your nose and you swallow water. You keep the mask on."]]),
    end: fin("A group that works", "At the debrief, Maëlle smiles: “You thought of Paul, you signalled the cold and the reserve. You are a real teammate.”", ["Check your air and your two regulators before the water.", "Signal cold, ear and reserve right away.", "Dump the BCD while ascending.", "At the surface: BCD inflated, mask kept on."])
  });
})();
