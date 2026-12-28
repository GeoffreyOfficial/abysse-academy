/* Abysse Academy · EN content · adventures 2/7 */
(function () {
  const C = AA.content, S = C.storyEN, n = C.n, fin = C.fin;
  S("n2-courant", { role: "Autonomous diver (N2)", title: "The Drift off Cap Rouge", sub: "Autonomy at 20 m with Jade, when the current picks up.", cast: { marc: "Marc, dive director", jade: "Jade, your N2 buddy" } }, {
    c1: n("Boat at anchor. The line is pulling hard to the east.", "There is a current today. You are autonomous: 20 m max, 45 min. Present me your plan.", "Which way do you set off?", [
      ["With the current, to keep some strength for the return.", "The return would then be against the current, tired and with less air. It is the opposite you need."],
      ["Facing the current, to come back with it towards the anchor.", "You spend your strength at the start, when you are fresh and have air. The return is carried."],
      ["Across the current, so it doesn't affect either leg.", "The current will make you drift anyway. You set off facing it to come back carried."]]),
    c2: n("Marc looks over your equipment.", "Do you have a way to signal yourselves if you come out far from the boat?", "What do you answer?", [
      ["No need, we'll surely ascend along the anchor line.", "With a current, missing the anchor line happens fast. The marker buoy for the stop is essential."],
      ["Yes, a marker buoy with its reel, and we both know how to launch it.", "A well-launched buoy at the stop shows the boat your position, even far from the anchor line."],
      ["Yes, a powerful flash torch, it can be seen from very far even in broad daylight.", "A torch helps at night. In broad daylight, you signal yourselves with a very visible marker buoy."]]),
    c3: n("Entry. The current is already pulling you away from the boat at the surface.", null, "How do you descend?", [
      ["Along the line, holding it, and we regroup at the bottom.", "The line guides you and stops you drifting during the descent."],
      ["In open water, each at our own pace, meeting at 20 m.", "In open water, the current separates you and takes you away from the anchor."],
      ["We wait at the surface for the current to ease before descending.", "At the surface, you drift even faster. You descend along the line."]]),
    c4: n("20 m. Your computer shows 21.5 m.", "Jade points out a moray lower down, around 26 m, and starts to descend.", "What do you do?", [
      ["I follow her a few metres, just long enough to see the moray.", "The limit set is 20 m in autonomy (to be validated): it protects against narcosis and decompression."],
      ["I stay at 20 m and watch her go down, she knows her limits.", "In autonomy, you are responsible for each other: you don't let your buddy exceed it."],
      ["I hold her back with a firm signal: 20 m is the announced limit.", "In autonomy, the plan announced to the DP is the contract. The buddy reminds the other of the limits."]]),
    c4b: n("26 m. The moray is magnificent.", "You feel light, a little euphoric. Jade laughs into her regulator.", "What do you do?", [
      ["We enjoy it one more minute, it's only mild narcosis.", "Narcosis impairs judgement: you never feel it as strongly as it is. You ascend."],
      ["We go back above 20 m together and check our parameters.", "Well recovered: going up a few metres makes narcosis pass. You will report it to the DP."],
      ["We stay at 26 m, but slow down to breathe better.", "Narcosis depends on depth: slowing down changes nothing. You have to go up a few metres."]]),
    c5: n("18 m. The current picks up. You kick hard without moving forward.", null, "What do you do?", [
      ["We kick even harder in open water to get past the point.", "Fighting the current leads to breathlessness. You use the relief."],
      ["We get closer to the bottom, sheltered by the rocks, and turn around.", "Near the bottom, the current is weaker. Turning around earlier means keeping air and strength."],
      ["We let the current carry us, the boat will pick us up at the surface at the end.", "You risk coming out very far from the boat. Better to turn around while you still can."]]),
    c6: n("Behind a rock.", "Jade is breathing very fast, in short puffs. She signals that she is out of breath.", "What do you do?", [
      ["We ascend fast to the surface so she can breathe better.", "Ascending fast while breathless means the risk of lung overpressure."],
      ["I have her stop, hold on and breathe out for a long time.", "Breathlessness comes from an excess of CO₂. You stop the effort and breathe out for a long time to get rid of it."],
      ["I give her my octopus, she must be short of air.", "She has air: it is the exhalation that is too short. The remedy is stopping and a long exhalation."]]),
    c6bad: fin("Emergency exit", "You burst out at the surface far from the boat. Jade coughs, has chest pain. Marc raises the alarm and brings the oxygen.", ["Breathlessness: stop, hold on, long exhalation.", "You only ascend once the breathing has calmed.", "The current is handled with the relief, not with the legs."], { why: "When breathless, you exhale poorly: a fast ascent with full lungs exposes you to lung overpressure. You should first stop the effort and breathe out." }),
    c7: n("15 m. Jade is breathing calmly. You compare your gauges.", "You: 90 bar. Jade: 60 bar.", "What do you do?", [
      ["We start the return: the lowest pressure decides for the group.", "The group is set by whoever has the least air. You must keep enough to ascend and do the stop."],
      ["We carry on a bit: I still have 90 bar, I can give her some.", "Your air is your emergency reserve, not a supplement. You manage with whoever has the least."],
      ["We carry on until Jade reaches exactly 50 bar, then ascend calmly.", "At 50 bar, you should already be on your way: the ascent, the stop and the unexpected consume air."]]),
    c8: n("5 m. The anchor line is nowhere to be found. You are drifting.", null, "What do you do?", [
      ["We go back down to look for the anchor at the bottom while we have air.", "Searching at the bottom uses up air and time. The stop is made where you are."],
      ["We skip the stop to show ourselves at the surface faster.", "The safety stop is recommended, and there is no hurry: the buoy signals you."],
      ["We launch the buoy and do the stop while drifting.", "The buoy signals your position, and you do the stop calmly, drifting together."]]),
    c9: n("Surface. The boat is 300 m away, it has seen you.", null, "While waiting for the boat?", [
      ["We swim together to the coast, buoy in hand.", "Swimming against the current exhausts you and takes you away from where the boat is waiting: you stay together, visible, and wait."],
      ["BCDs inflated, together, buoy held high, and we wait.", "At the surface: float, stay together, stay visible. The boat comes to you."],
      ["We separate a little to be spotted from two places at once.", "Separated, you are harder to pick up. You stay together."]]),
    end: fin("Picked up offshore", "Marc picks you up: “The current picked up more than expected. You turned around, handled the breathlessness and launched the buoy. That is what being autonomous means.”", ["Set off facing the current, come back with it.", "The lowest pressure decides for the group.", "Breathlessness: stop and long exhalation.", "Marker buoy at the stop if you miss the anchor line."])
  });

  S("n3-tombant", { role: "Autonomous diver (N3)", title: "The Fifty Drop-off", sub: "Autonomous dive at 50 m with Lina and Rémi. Gas, narcosis, cold.", cast: { lina: "Lina, N3", remi: "Rémi, N3", dp: "Odile, dive director" } }, {
    d1: n("Preparation. 15 L cylinders at 230 bar, two first stages each.", "You are autonomous down to 50 m. What is your air rule?", "Which rule do you choose?", [
      ["Turn around at 50 bar as at 20 m: the reserve rule stays the same whatever the depth.", "At 50 m you consume much more: 50 bar at the bottom may not be enough to ascend, do the stops and help."],
      ["A return pressure that covers the ascent, the stops and a teammate.", "At depth, you calculate the reserve: ascent, stops and sharing air with a teammate who has a failure."],
      ["We'll ascend at the computer's alarm, it is set for that.", "The alarm is an aid. The return pressure is decided and announced beforehand, for the whole group."]]),
    d2: n("Rémi does his calculations on his slate.", "I consume 20 litres per minute at the surface. And at 50 m?", "His consumption at the bottom?", [
      ["100 L/min", "You multiplied by the relative pressure (5 bar). You need the absolute pressure: 6 bar."],
      ["70 L/min", "Consumption is multiplied by the absolute pressure: 20 × 6."],
      ["120 L/min", "20 L/min × 6 bar (absolute pressure at 50 m) = 120 L/min. A cylinder empties six times faster than at the surface."]]),
    d3: n("Fast descent along the drop-off. 40 m.", "Lina stares into the blue, her hand motionless on the wall. She takes a long time to answer the “OK”.", "What do you do?", [
      ["I take her arm, we go up a few metres and observe.", "Slow answer and a fixed stare: possible narcosis. A few metres higher, it eases."],
      ["We carry on to 50 m, narcosis eases as you get used to it.", "Narcosis depends on depth: it does not pass by continuing to descend."],
      ["I let her recover on her own while I watch Rémi.", "A narcosed teammate isn't watched from afar: contact, ascent of a few metres."]]),
    d4: n("45 m. Lina is better. You compare the computers.", "Rémi's announces more stops than yours.", "Which one do you follow?", [
      ["Mine, it's newer and I set it better.", "You don't choose the computer that suits you. The group follows the most conservative."],
      ["Rémi's: the most conservative decides for the whole group.", "Computers calculate differently. The whole group follows the one that requires the most stops."],
      ["We average the two computers so as not to lengthen the stops needlessly.", "An average makes no sense for decompression. You follow the most conservative."]]),
    d5: n("Water at 13 °C. Rémi's regulator goes into free-flow.", "A torrent of bubbles. He looks at you.", "What does the group do?", [
      ["He breathes on it, holding it ajar, until the end of the dive.", "Possible for a few seconds, but at 45 m the cylinder empties very fast. You have to shut off the faulty valve."],
      ["He closes the valve of that first stage and switches to his second regulator.", "Two independent first stages are for exactly that. You do the rest of the planned dive, with no extra depth."],
      ["We ascend right away, direct, without doing any stops.", "A free-flow doesn't justify skipping the stops: that is almost guaranteed DCS."]]),
    d5bad: fin("Stops skipped", "At the surface, an hour later, Rémi can no longer feel his legs. Odile raises the alarm and brings the oxygen. He goes to the chamber.", ["Two first stages: you close the one that has failed.", "An incident never makes you skip the stops.", "Plan cylinders or regulators suited to cold water."], { why: "After 45 m, the dissolved nitrogen has to come out slowly, during the stops. A free-flow is handled by closing the faulty first stage; you keep the ascent and the planned stops." }),
    d6: n("Ascent towards the stops.", null, "At what speed?", [
      ["That of the fastest of us, to stay together.", "You set yourself on the computer and on the slowest, not on the fastest."],
      ["Fast up to the first stop: before it, dissolved nitrogen is not a problem.", "Speed matters over the whole ascent. Too fast, you create bubbles even before the stop."],
      ["Slow and steady, as the computer indicates, even more so close to the surface.", "The ascent is part of the decompression. Close to the surface, the pressure changes fastest in proportion."]]),
    d7: n("Stop. There are 9 minutes left to do.", "Lina shows you her gauge: 40 bar. She is shivering.", "What do you do?", [
      ["I share my air with her at the stop and we launch the buoy.", "She breathes on your octopus, you finish the stops together, and the buoy alerts the surface."],
      ["She gets out alone, she only has a few minutes of stop left.", "Getting out alone with stops not done is stacking two risks. You share the air."],
      ["We cut all the stops in half so she can last on her air.", "Stops are not negotiable. It is the air that you share."]]),
    d8: n("On the boat.", "Shall we do 40 m again this afternoon?", "What do you decide?", [
      ["We keep 40 m, the computer handles the repetitive dive very well.", "The computer calculates, but it knows neither the cold nor the incidents. You plan something gentler."],
      ["A gentler, shallower dive, still with the computer.", "After a deep, cold and eventful dive, you choose a shorter, shallower repetitive dive."],
      ["We dive this afternoon at 50 m to finish the drop-off we didn't see.", "A repetitive dive deeper than the first loads even more nitrogen: you do the opposite."]]),
    d9: n("Half an hour later.", "I have itching on my stomach, and purple mottling.", "What do you do?", [
      ["It's surely jellyfish stings, we put vinegar on and watch.", "Itching and mottling after a deep dive: you think first of cutaneous decompression sickness."],
      ["A hot bath in the harbour to get the circulation going.", "No hot bath: you treat it as DCS, oxygen and alert."],
      ["I think of cutaneous DCS: oxygen, alert Odile, monitoring.", "Mottling is a form of DCS that can progress. Oxygen, alert, transport according to medical advice."]]),
    end: fin("N3 decisions", "Lina is treated in time and recovers with no after-effects. Odile concludes: “Gas calculated, narcosis spotted, failure handled, stops held. You were autonomous to the end.”", ["At 50 m, you consume 6 times more than at the surface.", "Narcosis: you go up a few metres.", "Free-flow: close the faulty first stage.", "The most conservative computer decides."])
  });

  S("n4-guide", { role: "Dive guide (N4)", title: "Guide for a day", sub: "You take three N1s to the wreck. They are counting on you.", cast: { claire: "Claire, dive director", theo: "Théo, N1", anna: "Anna, N1", sofiane: "Sofiane, N1" } }, {
    g1: n("On the boat.", "You take Anna, Théo and Sofiane, three N1s. 20 m maximum, 40 minutes.", "Before kitting up, what do you do?", [
      ["I only check my own cylinder and BCD, everyone manages their own equipment.", "The guide checks that their group is ready: level, experience, equipment, condition on the day."],
      ["I get to know them: experience, last dive, equipment, how they feel today.", "Knowing who you are taking lets you adapt the route and spot the one you will have to watch more closely."],
      ["I look at their certification cards, the rest is their business.", "The card says what they can do, not how they are today or how long since they last dived."]]),
    g2: n("Briefing.", "Théo hasn't dived for two years. Anna has a new BCD.", "What must your briefing contain?", [
      ["The fish we'll see and the plan of the wreck, so they enjoy it.", "It's good for motivation, but the essentials are missing: parameters, signals, what to do if there is a problem."],
      ["My stops and my consumption, so they know when to follow me.", "It is their parameters that matter: return pressure, depth, signals."],
      ["Depth, time, return pressure, signals, and what to do if we get lost.", "A guide's briefing sets the limits and prepares for incidents. The N1s must know what to do without you."]]),
    g3: n("At the surface, next to the boat.", "Théo is breathing fast and gripping your arm.", "What do you do?", [
      ["I stay with him, reassure him and we descend once he is breathing calmly.", "A diver who is stressed at the surface will be stressed at the bottom. You take two minutes: it is safety."],
      ["I take him down right away holding him, underwater it will pass on its own.", "Stress often increases underwater. You only descend with a calm diver."],
      ["We descend gently along the line, I hold him.", "Descending with a still-stressed diver, even held, makes the breathlessness rise: you first wait for him to breathe calmly."]]),
    g4: n("15 m, on the wreck.", null, "How do you position your group?", [
      ["Behind me in a line, I turn around from time to time.", "Behind you, you can't see them. An incident can go on for a long time before you notice it."],
      ["Beside me or just in front, in my field of view.", "The guide always sees their group and checks everyone often, especially Théo."],
      ["Free around the wreck, I regroup them for the ascent.", "Supervised N1s stay with their guide for the whole dive."]]),
    g5: n("18 m.", "Anna rises without meaning to: already 4 m above you, fumbling with her new BCD.", "What do you do?", [
      ["I signal the others to wait and I watch her: she will manage.", "An uncontrolled ascent doesn't sort itself out. The guide steps in quickly."],
      ["I rush underneath her and push her down by the fins.", "You grab her and dump her BCD. Pushing her by the fins doesn't slow an ascent."],
      ["I catch up with her, grab her and dump her BCD to slow her.", "Fast, but keeping an eye on the other two: you dump and slow her. Then you regroup."]]),
    g5bad: fin("Anna ascends alone", "Anna reaches the surface in a few seconds. You have to bring the other two up to join her. Claire puts her on oxygen as a precaution.", ["Uncontrolled ascent: grab and dump.", "New BCD = have it tried before the dive.", "Any ascent incident is reported to the DP."], { why: "A diver in an uncontrolled ascent often can no longer stop: the BCD expands. The guide steps in right away, then regroups the group." }),
    g6: n("Group regrouped.", "Sofiane gives you the signal: out of air.", "What do you do?", [
      ["I give him my octopus and let the other two finish the tour.", "You never scatter the group during an incident. Everyone ascends."],
      ["I give him my octopus, hold him, regroup and we all ascend.", "Air first, contact next, group regrouped, controlled ascent."],
      ["I pass Théo's octopus to Sofiane, it's closer to him.", "Théo is an N1 and nervous. It is the guide who gives their air and controls the ascent."]]),
    g7: n("5 m. You are holding Sofiane. Anna and Théo are drifting a little.", null, "During the stop?", [
      ["I shorten the stop to limit the drift.", "Drift is handled with the buoy and by regrouping, not by cutting the stop."],
      ["I have Anna and Théo go up first, together, and I stay at the stop with Sofiane.", "You don't send N1s out alone. The group gets out together."],
      ["Buoy launched, all regrouped around me, I watch air and signals.", "The buoy signals you, the regrouping lets you watch all four."]]),
    g8: n("On board.", "So, that dive?", "What do you tell her?", [
      ["The out-of-air and Anna's BCD, with times and depths, and I keep watch.", "The DP must know everything to monitor, complete the safety sheet and decide what happens next."],
      ["The out-of-air; Anna's BCD came to nothing, no need.", "The DP must know everything: an uncontrolled ascent can show signs later. It is the DP who decides on the monitoring."],
      ["I'll talk about it at the end-of-week debrief, with everyone.", "The DP needs the information now, to monitor the divers concerned."]]),
    end: fin("A group brought back", "Claire notes everything on the sheet. “You saw them, you reacted fast, and you tell me everything. That is exactly what I expect of a guide.”", ["Know your group before the water.", "Keep them in your field of view.", "Uncontrolled ascent: grab and dump.", "Any incident is told to the DP, right away."])
  });

  S("e1-piscine", { role: "Initiator (E1)", title: "Beginners' Tuesday night", sub: "Your first session as an initiator in the pool, under Hélène's responsibility.", cast: { helene: "Hélène, instructor in charge", lea: "Léa, beginner", tom: "Tom, beginner" } }, {
    p1: n("Poolside, 20 h.", "I'm entrusting three beginners to you. The goal today: clearing a mask.", "How do you prepare your session?", [
      ["I show all the clearing techniques at once to save time.", "Too much information at once, nothing sticks. One objective, steps, one technique."],
      ["One objective, simple steps, the equipment ready and my place in the water.", "A session is prepared: objective, progression, equipment, safety. You know where you are going."],
      ["I'll see on the spot depending on how they are, it's more natural.", "Adapting, yes, but from a plan. Without a plan, you improvise the safety too."]]),
    p2: n("The three beginners are waiting for you in the shallow end.", null, "How do you present the skill?", [
      ["I explain it at the side for twenty minutes, with all the details.", "Beginners remember little from a long talk. They remember what they see and what they do."],
      ["I let them try on their own in the deep end, you learn by making mistakes.", "Trying, yes, but in a safe setting and after a demonstration."],
      ["I show it slowly, explain why in one sentence, then they try.", "Demonstration, short explanation, attempt: it is the basis of effective learning."]]),
    p3: n("2 m. Léa lets water into her mask.", "She panics, quick movements, and pushes on her fins upwards.", "What do you do?", [
      ["I hold her gently, eye contact, I show her to blow out through her nose.", "Contact, calm, a simple instruction. If it doesn't pass, you ascend together, calmly."],
      ["I let her go up alone to the side and carry on the exercise with the other two at the bottom.", "A student who panics never ascends alone: you go with them, and you don't leave the others unsupervised."],
      ["I show her to start again right away, a bit faster.", "Starting again without having calmed down reinforces the panic. You hold her, show slowly, and resume calmly."]]),
    p3b: n("Léa is at the side, in tears. Tom and Lucas are alone at the bottom.", null, "What do you do?", [
      ["I stay with Léa until the end, the other two carry on alone.", "Beginners alone at the bottom, even in a pool, is not possible."],
      ["I bring the other two up, reassure Léa, and we resume in the shallow end.", "Well recovered: everyone regrouped, then the exercise resumes where Léa can stand."],
      ["I call Hélène to take charge of Léa and I go back down quickly to join the others.", "Hélène can help, but your two students are alone at the bottom meanwhile. You regroup first."]]),
    p4: n("The group resumes the exercise.", null, "Where do you position yourself?", [
      ["Behind them, so as not to bother them with my gaze.", "Behind, you can see neither their eyes nor their movements, and they can't see your signals."],
      ["Facing them, within reach, seeing the whole group.", "Facing them, you see everyone, you show the skill and you can step in right away."],
      ["At the side, standing, to get an overview of the pool.", "From the side, you can't step in quickly. The initiator is in the water with their students."]]),
    p5: n("Tom clears his mask with his head down. The water stays in.", null, "How do you correct?", [
      ["I tell him in front of the group that it's wrong and move on to the next.", "Correcting without showing the solution or encouraging discourages. You praise the attempt and you show."],
      ["I praise the attempt, I show it with the head tilted up, and he tries again.", "A correction: one positive point, a single precise tip, a new attempt."],
      ["I don't correct, he'll work it out on his own in time.", "Without correction, he picks up a bad habit. A precise tip saves a lot of time."]]),
    p6: n("Hélène arrives with a 10-year-old boy.", "Hugo wants to try with your group.", "How do you go about it?", [
      ["The same session as the adults, with the same instructions: the rules are the same for everyone.", "A child doesn't learn like an adult: shorter concentration, gets cold faster, adapted equipment."],
      ["I let him play at the surface while the adults work.", "He came to dive: you include him with an adapted session, under supervision."],
      ["Equipment his size, short and playful instructions, shorter session, shallow end.", "Children: adapted equipment, play, short sessions, shallow depth (children's rules: to be validated)."]]),
    p7: n("End of the exercise.", "Can we go and see the pit at 6 metres?", "What do you answer?", [
      ["Not tonight: we stay in the area and depth planned by Hélène.", "The initiator works within the framework set by the instructor in charge, within their privileges (to be validated)."],
      ["Yes, it's the pool, there is no risk.", "Even in a pool, the pressure acts on the ears, and it wasn't planned."],
      ["Yes, but only with Tom, he is the most comfortable in the group.", "Leaving the group to take a single student deeper is stepping outside the framework and the supervision."]]),
    p7bad: fin("Session stopped", "In the pit, Léa has ear pain and ascends fast. Hélène stops your session and explains what is wrong.", ["You stay within the framework set by the person in charge.", "A new depth is prepared.", "The initiator always keeps their group together."], { why: "Your students had never gone beyond 2 m. By going down to 6 m with no preparation, you step outside the set framework and expose them to barotrauma." }),
    p8: n("Poolside.", null, "How do you finish?", [
      ["I list all their mistakes so they correct them next time.", "A list of mistakes discourages. You praise progress and give a single lead."],
      ["I ask them how they felt, I point out progress and the next step.", "A good wrap-up: they speak first, you praise, you announce what comes next."],
      ["No wrap-up, we already finished a bit late.", "The wrap-up is short but essential: it is where the session sticks."]]),
    p9: n("Changing room.", "Tell me about your session.", "What do you tell her?", [
      ["That everything went very well, so as not to worry her.", "Hélène is responsible: she must know about Léa's panic to follow the student."],
      ["Only what went wrong during the session, so she gives me precise advice.", "Also say what worked: it is useful for the group's next steps and for you."],
      ["What worked, Léa's panic, and what I suggest for next time.", "An honest report and suggestions: that is how you progress as an initiator."]]),
    end: fin("A real session", "Hélène: “You prepared, showed, corrected kindly, and stayed within the framework. Next Tuesday, we'll work on regulator recovery.”", ["One objective per session.", "Demonstration, short explanation, attempt.", "Facing the students, within reach.", "You stay within the framework set by the person in charge."])
  });
})();
