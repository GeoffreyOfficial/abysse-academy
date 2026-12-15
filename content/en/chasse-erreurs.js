/* Abysse Academy · EN content · Spot-the-mistakes game scenes, hand signs */
(function () {
  const C = AA.content, G = C.games29;
  if (!G) return;
  const S = (id, title, sub, bad, ok) => {
    const s = (G.scenes || []).find(x => x.id === id); if (!s) return;
    C.merge(s, { title, sub, bad: bad.map(([t, e]) => [t, e, null]), ok: ok.map(([t, e]) => [t, e, null]) });
    s.items = s.bad.map(x => [x[0], 1, x[1], x[2]]).concat(s.ok.map(x => [x[0], 0, x[1], x[2]]));
  };

  S("pont", "On the boat, before entering the water", "Autonomous PA20 group: you, Jade and Paul.", [
    ["Paul took a decongestant this morning to clear his nose.", "The medication can wear off during the dive: sinuses and ears block on the ascent. Blocked nose = you don't dive."],
    ["The needle on Jade's gauge drops a little with each breath.", "Valve not fully open or a first stage that isn't delivering well: at depth, the air could run short. You open it fully and redo the test."],
    ["Your cylinder strap was tightened dry, before being wetted.", "A fabric strap loosens once wet: the cylinder can slide out of the BCD. You wet it before tightening it."],
    ["Jade has a flight booked three hours after getting back to port.", "After a dive, you wait at least 12 to 24 h before flying: the drop in cabin pressure can trigger decompression sickness."],
    ["Your weighting is the one set last week in fresh water.", "Sea water carries more: with the fresh-water weights, you risk not being able to hold your stop at the end of the dive."],
    ["Paul's ears are still crackling since his cold on Tuesday.", "A cold that hasn't fully cleared hinders equalising: risk of ear barotrauma. He tells the DP and doesn't force it."],
    ["You plan to decide on the turnaround once on the bottom, according to the air left.", "In autonomy, the turnaround pressure and the reserve are decided at the briefing, before jumping in: on the bottom, you tend to head back too late."],
    ["Jade stowed her backup regulator in the BCD pocket.", "The backup source must be visible and reachable with one hand, in the chest triangle. Stowed in a pocket, you can't find it in an emergency."],
    ["The group's only marker buoy was left in the crate.", "Without a way to signal yourselves, a group that surfaces far from the boat is hard to spot."]
  ], [
    ["Jade opens her valve fully, then turns it back a quarter turn.", "An old habit that is harmless: the valve stays wide open, the air flows normally."],
    ["Paul's computer still holds nitrogen from this morning's dive.", "Normal for a second dive: it takes it into account. The important thing is to keep the same computer all day."],
    ["Paul wears a 5 mm wetsuit for water at 22 °C.", "A reasonable comfort choice: being a little warm is better than getting cold during the dive."],
    ["You only had a light meal an hour before entering the water.", "That is what is recommended: neither fasting nor a heavy meal just before."],
    ["You only put a little air in your BCD before jumping off the boat.", "A little air in the BCD lets you float comfortably at the surface after the jump."],
    ["Jade's cylinder is a 15 L, heavier than the 12 L cylinders.", "More air available; you just need to adapt the weighting and the consumption calculation."],
    ["You go over the signals and what to do if you get separated.", "Exactly what you do at the group briefing before an autonomous dive."],
    ["The DP gives you 20 m maximum and 45 minutes of dive time.", "Parameters announced by the dive director, suited to a PA20 group."],
    ["Paul checks that his computer is properly set to air.", "A good reflex: a computer set to another mix would give wrong readings."],
    ["You breathe three times on your regulator while looking at the gauge.", "That is the right test: if the needle doesn't move, the valve is open and the air flows well."]
  ]);

  S("descente", "During the descent", "Descent along the anchor line, bottom at 18 m.", [
    ["You force an energetic Valsalva at 8 m to make your ear clear.", "Forcing can injure the inner ear. You ascend a metre or two and try again gently, otherwise you stop."],
    ["Paul descends head first, already three or four metres below you.", "The group descends together and in sight; a difference in depth prevents any quick assistance."],
    ["You wait until you reach the bottom to blow into your mask.", "The mask squeezes from the first metres: without equalising, it is mask barotrauma (red eyes, bleeding)."],
    ["Jade lets herself sink at full speed until she touches the sand.", "Uncontrolled arrival: you damage the bottom, stir up sand and can exceed the planned depth."],
    ["Paul feels a pain in his forehead that grows with each metre.", "Frontal sinus barotrauma: you stop the descent and ascend a little; if it persists, you end the dive."],
    ["Your computer shows 23 m while the set limit is 20 m.", "The DP's and the PA20 limit is exceeded: you ascend above 20 m and warn the group."],
    ["Jade has ear discomfort but carries on to keep up with the group's pace.", "You never descend with an ear that hurts: you stop, you signal it, the group waits."],
    ["You descend into the blue, away from the line, eyes on the fish.", "With no visual reference or depth control, you easily exceed the limit without noticing."]
  ], [
    ["You don't wait for discomfort: gentle Valsalva every metre from the surface.", "That is the right method: equalise early and often, without forcing."],
    ["You blow a little through your nose into your mask when it presses.", "The right action to equalise the mask during the descent."],
    ["You stop around 3 m for one last “OK” signal.", "A short stop to check that everyone is fine before continuing: very good."],
    ["Jade descends feet first, one hand on the anchor line.", "Controlled descent, with a reference: nothing to criticise."],
    ["Paul ascends a metre because his ear won't clear.", "That is exactly what you should do before trying again gently."],
    ["You add small puffs of air into your BCD as you descend.", "The BCD compresses with pressure: you compensate in small touches to stay balanced."],
    ["Your computer shows 17 m for a set limit of 20 m.", "You stay within the planned limit: all is normal."],
    ["You descend side by side, less than two metres from each other.", "Group together and in sight: ideal for watching each other."],
    ["You feel the water suddenly cool as you pass the thermocline.", "Simply a change in water temperature, no danger."],
    ["The group stops two metres above the bottom to balance out.", "Good practice: you set your buoyancy before approaching the bottom."]
  ]);

  S("fond", "On the bottom, at 18 m", "The three of you are autonomous, turnaround planned at 100 bar.", [
    ["Your gauge shows 90 bar and you keep moving further away.", "The turnaround (100 bar) is passed: you should already have started back. You signal it and head back."],
    ["Jade kicks hard against the current, her bubbles coming out in bursts.", "Start of breathlessness: you stop, shelter from the current and breathe out slowly."],
    ["Paul answers the signals late and stares at a fish for a long time.", "Unusual behaviour: narcosis, stress or malaise. You move closer, check, and ascend a few metres."],
    ["The computer shows 4 minutes of no-stop time and you stay at 18 m.", "Too small a margin in autonomy: you ascend a little to stay within the no-stop limit."],
    ["Jade uses the coral to stay stable against the current.", "Coral is alive and fragile, sometimes stinging: you stabilise with the BCD and lungs."],
    ["You enter a long arch whose exit is not visible.", "No enclosed environments in N2 autonomy: without training or a guideline, you can get lost in there."],
    ["Paul's buddy lost sight of him a good minute ago.", "Lost buddy: you apply the procedure (look around, brief search, then ascend)."],
    ["Your regulator has been free-flowing gently since the start of the dive.", "A free-flow empties the cylinder faster than planned: you watch the gauge and cut the dive short."]
  ], [
    ["Your gauge shows 120 bar, the turnaround is planned at 100 bar.", "There is a margin before the turnaround: the dive continues normally."],
    ["You exchange the “OK” signal every two or three minutes.", "Watching each other regularly is what is expected of an autonomous group."],
    ["A grouper follows you from afar, never getting close to Paul.", "You observe it without touching or feeding it: no reason to worry."],
    ["The computer shows 18 minutes of no-stop time at 18 m.", "Normal information: you are far from the no-stop limit."],
    ["Jade steadies herself with her lungs, without touching the bottom, in front of a nudibranch.", "Good buoyancy control: she doesn't need to touch the bottom."],
    ["You keep a little air in your BCD and stay balanced.", "At 18 m, a little air in the BCD compensates for the weights: that is normal."],
    ["You follow the wall, the rock face on your right shoulder.", "Keeping the wall on the same side is a simple landmark for coming back."],
    ["Paul shows you his gauge when you ask by signal.", "Exchanging pressures is part of mutual monitoring."],
    ["You set off against the current and return letting it carry you.", "You start facing the current to come back with it when you are more tired: that is the rule."],
    ["Your computer shows 19 m for a set limit of 20 m.", "You are within the limit: nothing unusual."]
  ]);

  S("remontee", "During the ascent", "End of an autonomous dive, 70 bar left.", [
    ["You ascend at the same speed as your biggest bubbles.", "Big bubbles rise fast: the reference is the smallest ones. If too fast, you dump air and slow down."],
    ["You wait until 6 m to dump air from your BCD, which has been swelling since 15 m.", "The air in the BCD expands on the way up: without dumping as you go, the ascent runs away."],
    ["Jade surfaces while you finish your photo at the stop.", "The group ascends and exits together: you never leave your buddy alone."],
    ["You hold your breath for a few seconds as you let go of the line around 4 m.", "Near the surface, lung volume changes the most: holding your breath exposes you to lung overpressure."],
    ["Paul speeds up over the last three metres to get out faster.", "The last metres are where volumes change the most: you do them as slowly as possible."],
    ["The computer asks for 2 minutes at 3 m; you leave after one.", "A shortened mandatory stop exposes you to decompression sickness: you do it in full."],
    ["You do three minutes of stop at 9 m, then rise in one go.", "The safety stop is made around 3 to 5 m; rising 9 m in one go afterwards cancels part of its benefit."],
    ["You ascend with your eyes glued to your computer, head down.", "On the last metres, you look up and turn around: boats and obstacles."]
  ], [
    ["You dump air from your BCD in small touches throughout the ascent.", "The right action: the air in the BCD expands as you rise, you get rid of it as you go."],
    ["You do three minutes of safety stop between 3 and 5 m.", "The safety stop is recommended, even without a mandatory stop."],
    ["You ascend more slowly than your smallest bubbles.", "That is the right speed reference."],
    ["You stay face to face, within arm's reach, up to the surface.", "Each person watches the other during the most sensitive phase: perfect."],
    ["You raise one arm above your head over the last metres.", "The raised arm protects the head from a hull or an obstacle at the surface."],
    ["You turn on the spot looking upwards before surfacing.", "All-round check before exiting: you spot the boats."],
    ["Jade breathes out gently and continuously over the last two metres.", "Not essential if she breathes normally, but completely harmless."],
    ["Your computer beeps and you slow down until it goes quiet.", "That is what the speed alarm is for: you reacted well."],
    ["You begin the ascent at 70 bar, the planned reserve is 50.", "You keep the reserve for the stop and the surface: well managed."],
    ["Paul ascends slowly turning around the anchor line.", "Slow ascent with a reference: nothing unusual."]
  ]);

  S("surface", "At the surface, back to the boat", "You have just surfaced, the boat is 40 m away.", [
    ["You push your mask up onto your forehead while waiting for the boat.", "Mask on the forehead: it can fall off, and it is often read as a distress signal. You keep it on your face or at your neck."],
    ["Paul deflates his BCD while waiting for the boat at the surface.", "At the surface, you keep the BCD inflated to float effortlessly and not tire yourself out."],
    ["Jade swims towards the back of the boat, the engine still running.", "Propeller danger: you wait for the pilot's signal and approach with the engine off, by the ladder."],
    ["You swim to the boat each at your own pace, scattered.", "The group stays together to the boat: a lone diver at the surface is hard to spot."],
    ["Jade has pins and needles in her arm and says it will pass.", "Possible sign of decompression sickness: you tell the DP right away, oxygen and monitoring."],
    ["Paul coughs and spits a little pinkish foam after the exit.", "Possible sign of lung overpressure: immediate alert to the DP, oxygen, rescue."],
    ["To say all is well, you wave your arm up and down.", "The waving arm is the distress signal at the surface. “All is well” is the hand placed on the head."],
    ["You drop your weights to climb the ladder more easily.", "You hand your weights to the pilot; dropped, they sink and can injure a diver below."]
  ], [
    ["You inflate your BCD as soon as your head breaks the surface.", "First reflex at the surface: float effortlessly."],
    ["You give the “all is well” signal, hand placed on the head.", "That is the surface signal the boat is waiting for."],
    ["You don't take off your mask until you have reached the ladder.", "The mask stays on: you can see, breathe through the snorkel, it won't be lost."],
    ["Paul hands his weights then his cylinder to the pilot before climbing up.", "Climbing up lightened avoids falls: that is the custom."],
    ["You stay together while waiting for the boat to come to you.", "A group together is easy to spot: perfect."],
    ["Jade breathes on her snorkel, her regulator within reach.", "She saves her air and keeps her regulator accessible: very good."],
    ["You tell the DP your max depth and your time.", "The DP records each group's parameters: that is expected."],
    ["You drink a glass of water as soon as you are back on the boat.", "Hydrating after the dive helps the elimination of nitrogen."],
    ["You wait for the pilot to cut the engine before approaching.", "You never approach a boat with its engine running: a good reflex."]
  ]);

  S("apres", "After the dive", "Back to port, two dives planned today.", [
    ["Paul does lengths underwater holding his breath in the hotel pool.", "Breath-hold diving and effort just after a dive favour decompression sickness."],
    ["Jade has a sore shoulder and thinks it is a wrong movement with the cylinder.", "Joint pain after a dive can be decompression sickness: you tell the DP, without waiting."],
    ["You freedive to 8 m to retrieve your dropped fin.", "Deep breath-hold diving just after a scuba dive is not recommended: risk of decompression sickness."],
    ["Paul takes a very hot shower then a sauna right after.", "Intense heat just after a dive favours bubble formation: you wait."],
    ["Jade drives home over a mountain pass at 1,200 m altitude.", "Going up in altitude right after a dive amounts to lowering the pressure: risk of decompression sickness."],
    ["You do an intense weights session an hour later.", "Violent efforts after a dive favour decompression sickness."],
    ["Paul, very tired and numb, goes for a nap in his cabin.", "Unusual fatigue and numbness after a dive: you tell the DP, these are warning signs."],
    ["The second dive is planned deeper than the first.", "Reverse profile: you do the deepest dive first."]
  ], [
    ["You drink a big glass of water on getting back to port.", "Good hydration: it helps the elimination of nitrogen."],
    ["You fill in your logbooks on the boat.", "Keeping a record of your dives is useful for the future and for the instructor."],
    ["Jade rinses her regulator in fresh water, the cap in place.", "Proper maintenance: the cap stops water getting into the first stage."],
    ["Paul keeps his computer on his wrist until the next day.", "The computer keeps tracking desaturation: that is very good."],
    ["You tell the DP about a slight ear discomfort that goes away.", "Reporting discomfort, even a passing one, is the right reflex."],
    ["You wait 24 h before taking the flight home.", "A cautious delay after several dives: that is what is recommended."],
    ["Jade doesn't stay in the sun and rests before the second dive.", "Rest and no heatstroke between two dives: perfect."],
    ["The second dive is planned shallower than the first.", "Classic profile: the deepest first."],
    ["Paul stows his cylinder lying down and wedged in the bottom of the boat.", "A standing cylinder can fall and injure someone: lying down and wedged is the right way to stow it."]
  ]);

  const sg = {
    0: ["Thumb and index finger form a ring, the other fingers extended.", "All is well"],
    1: ["Open flat hand, rocking from side to side.", "Something is wrong"],
    2: ["Closed fist, thumb pointing up.", "Let's ascend"],
    3: ["Closed fist, thumb pointing down.", "Let's descend"],
    4: ["Closed fist placed on the head.", "I am on reserve"],
    5: ["Flat hand, palm down, passing across the throat.", "I'm out of air"],
    6: ["Flat hand moving up and down in front of the chest.", "I'm out of breath"],
    7: ["Arms crossed, hands rubbing the upper arms.", "I'm cold"],
    8: ["Index finger pointing at the ear.", "I can’t clear my ear"],
    9: ["Flat hand, palm down, held still.", "We stay at this depth"],
    10: ["At the surface, both arms arched over the head, hands touching.", "All is well at the surface"],
    11: ["At the surface, arm raised, open hand waving from side to side.", "Help! (distress at the surface)"],
    12: ["At night, the torch makes a slow circle.", "All is well (at night)"],
    13: ["At night, the torch waves quickly from left to right.", "Problem (at night)"],
    14: ["Flat hand, palm down, moving gently up and down.", "Slow down, relax"],
    15: ["Shrug, hands open palms up.", "I don't know"],
    16: ["One or two fingers of one hand placed on the palm of the other.", "How much air do you have left?"],
    17: ["Thumb and index moving apart and together, as if pinching a bubble.", "There is an air leak"],
    18: ["The hand opens, fingers spread, then closes into a fist.", "I have a cramp"],
    19: ["Flat hand, fingers together and slightly curved, back of the hand visible.", "I'm entangled"],
    20: ["Index and middle fingers opening and closing like scissors.", "Cut the line"],
    21: ["Arm stretched towards the danger, fist closed.", "Danger over there"],
    22: ["Thumb stuck out to the side, hand swinging from left to right.", "Which way?"],
    23: ["Raised index finger drawing a horizontal circle.", "Turn around"],
    24: ["Both index fingers extended, side by side, parallel.", "Stay with your buddy"],
    25: ["Both hands clasped together, fingers interlaced.", "Let's stay in contact"],
    26: ["One hand flat and horizontal, the other a fist with the thumb up beneath it.", "Ascend to the stop"],
    27: ["Closed fist with one finger extended horizontally.", "Safety stop"],
    28: ["At the surface, arm raised, open hand held still.", "Come and get me when you can"],
    29: ["A regulator held in one hand, moving back and forth in front of the mouth.", "Give me air"],
    30: ["Both fists clenched, crossed in an X in front of the chest.", "Danger!"],
    31: ["Two fingers in a V pointed at the eyes, then at the object.", "Look there"],
    32: ["A finger taps the temple.", "Think, remember"]
  };
  if (G.signs && G.signs.length === 33) for (const i in sg) G.signs[i] = sg[i];
})();
