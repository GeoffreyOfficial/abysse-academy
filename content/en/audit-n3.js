/* Abysse Academy · EN content · additions to the N3 courses (C.transAdd, same ids as the French audit). */
(function () {
const T = AA.content.transAdd;
T("n3-cadre", {
  essentiel: `
<h3>Before boarding: what you must have</h3>
<ul><li>N3 <b>certification</b> (or a recognised equivalent), a current <b>licence</b> and a valid <b>medical certificate</b>.</li>
<li>An up-to-date <b>logbook</b>, to justify your experience and your parameters.</li>
<li>Suitable <b>insurance</b> (third-party liability and, preferably, individual accident).</li>
<li>Complete equipment: backup regulator, computer or depth gauge and watch, surface marker buoy, cutting tool, torch.</li></ul>
<h3>On the boat and at the site</h3>
<ul><li>The DP must have <b>oxygen</b>, a first-aid kit and a <b>means of alert</b>.</li>
<li>The <b>safety sheet</b> records the make-up of each dive group, the depth and the duration: in case of trouble, the rescuers know who is where.</li>
<li>In autonomy, <b>everyone remains responsible for themselves and their buddy</b>; the DP sets the framework, they do not dive for you.</li></ul>`,
  approfondir: `
<h3>After a long break</h3>
<p>Before resuming diving at 50 m after months off, you start with a shallower dive, with a supervisor, to get your skills back. Precise delays and conditions: to be validated by your instructor.</p>
<h3>N3, N4: who can do what?</h3>
<p>The N3 dives <b>autonomously</b> down to 60 m, but does not supervise. It is the <b>N4</b> who can guide a dive group. The exact privileges are to be validated by your instructor.</p>`,
  memo: [["To have", "Certification, licence, medical certificate, logbook, insurance."], ["Safety sheet", "Who, where, until when: essential for the rescuers."], ["N3 / N4", "The N3 is autonomous, the N4 can guide."]],
  moniteur: ["Have each student list the documents to show to a foreign club.", "Offer a mini role-play: the DP refuses an over-ambitious plan, the student must propose another."],
  quiz: [
    ["To dive in a club, besides your certification, what must you absolutely have?", ["Nothing more: the certification alone is enough to dive", "A valid licence and a valid medical certificate", "A credit card to pay for the dives", "A logbook with at least a hundred dives"], "Certification, licence and medical certificate: without them, no supervised club diving."],
    ["What must be on board for the diver’s safety?", ["A personal guide for each diver on board", "A spare BCD for each passenger on board", "Oxygen, a first-aid kit and a means of alert", "An extra air cylinder for each dive group"], "The DP organises the rescue: oxygen, alert, kit."],
    ["Why are the dive groups and their parameters noted on the safety sheet?", ["To know who is where and until when, if there is a problem", "To display the teams in the club room", "To plan the equipment rentals", "To calculate each diver’s nitrogen for them"], "It lets the rescuers react quickly and without error."],
    ["In autonomous N3 diving, who bears responsibility for the dive group’s safety?", ["The DP alone, for all the divers on the boat", "The boat’s skipper, for all the participants", "The longest-serving diver in the group", "Each diver, for themselves and their buddy"], "The autonomous diver is responsible for their decisions; the DP sets the framework."],
    ["What is the difference in privileges between an N3 and an N4?", ["None: they have exactly the same rights", "The N3 is autonomous; the N4 can guide", "The N3 can go deeper than the N4", "The N4 dives without a dive director"], "The N4 adds supervision. To be validated by an instructor for the details."],
    ["You have not dived for a year. Before 50 m, the best idea is…", ["to dive straight to 50 m to regain confidence", "to cancel all future dives as a precaution", "to halve your weighting before resuming", "to do a shallower dive again with a supervisor"], "Gradual return: regain your skills and ease before depth."]
  ]
});
T("n3-physio", {
  essentiel: `
<h3>Immersion: what changes in your body</h3>
<figure data-diagram="a3-immersion"></figure>
<h3>Understanding your air consumption</h3>
<p>Consumption increases with effort, cold and stress. At the surface, a gentle swim does not use the same as an intense effort. At the bottom, <b>everything is multiplied by the absolute pressure</b>: if under effort you breathe 45 L/min at the surface, at 40 m (5 bar) you draw <b>225 L/min</b> from the cylinder.</p>
<h3>Why do the hands get cold first?</h3>
<p>The body protects its heart and organs: the vessels of the extremities tighten, the skin cools quickly. Feeling numb fingers is an early signal.</p>`,
  approfondir: `
<h3>The trap of alcohol and hyperventilation</h3>
<ul><li><b>Alcohol before the dive</b>: the glass “to warm up” dilates the skin vessels, so you actually lose more heat; it also dehydrates.</li>
<li><b>Hyperventilating</b> before going down on scuba brings nothing: the blood is already saturated with oxygen, you only lower the CO₂ and risk feeling faint.</li>
<li>The heart rate tends to slow down in immersion, especially in cold water.</li></ul>`,
  memo: [["Immersion", "Blood goes up to the chest: you urinate, you get dehydrated."], ["Consumption at depth", "Surface consumption × absolute pressure."], ["Alcohol", "It makes you lose heat: avoid it before the dive."]],
  moniteur: ["Ask the student to calculate their consumption at 30 m from their average surface consumption.", "Bring up the case of a diver who has a drink “to warm up” before the outing."],
  quiz: [
    ["In vertical immersion, the blood from the legs is pushed back towards…", ["the feet", "the brain only", "the chest", "the skin"], "Water pressure pushes blood towards the heart: hence immersion diuresis."],
    ["Under effort, a diver draws 45 L/min at the surface. At 40 m, how much does the cylinder supply per minute?", ["225 L", "45 L", "180 L", "405 L"], "At 40 m, the absolute pressure is 5 bar: 45 × 5 = 225 L/min."],
    ["Why do the hands get cold before the trunk?", ["The skin there is a little thinner than on the trunk", "The body tightens the vessels of the extremities", "The water is colder at hand level", "The glove insulates much better than the suit"], "Peripheral vasoconstriction: a protective reflex for the heart and the brain."],
    ["Before a cold-water dive, a glass of alcohol “to warm up” is…", ["a bad idea: heat loss, dehydration", "recommended: it really warms the body", "generally neutral for the diver’s body", "useful provided it is served piping hot"], "It gives a false feeling of warmth and encourages heat loss."],
    ["Hyperventilating before going down on scuba…", ["lets you stay longer without breathing", "increases the blood’s oxygen by half", "protects from DCS", "brings nothing and can cause faintness"], "The blood is already saturated with O₂: you gain nothing."],
    ["The heart rate in immersion in cold water tends to…", ["race systematically", "stop", "slow down", "stay exactly the same"], "Immersion bradycardia: a frequent reflex, especially in cold water."]
  ]
});
T("n3-physique", {
  essentiel: `
<h3>Light underwater: the order of the colours</h3>
<p>Water absorbs colours in this order: <b>red, orange, yellow, green, blue</b>. Red disappears within a few metres. At 25 m, mostly blue is left: a torch gives back the true colours.</p>
<h3>Worked examples to be able to redo</h3>
<div class="callout ex"><span class="eyebrow">Lift bag</span>An 8 L lift bag filled at 30 m (4 bar) holds at 10 m (2 bar): 8 × 4 ÷ 2 = <b>16 L</b>. It must therefore be able to vent on the way up.</div>
<div class="callout ex"><span class="eyebrow">Minimum volume</span>An object with an apparent weight of 12 kg needs at least 12 ÷ 1.03 ≈ <b>11.7 L</b> of air in the lift bag to take off, in sea water. Do not multiply by 1.03.</div>
<div class="callout ex"><span class="eyebrow">Lungs</span>6 L of air breathed in at 30 m, glottis closed: at the surface, 6 × 4 = <b>24 L</b>. No lung can hold that: hence the importance of breathing out.</div>`,
  approfondir: `
<h3>Why does the regulator freeze?</h3>
<p>When air expands suddenly, it cools. In cold water, at high flow, this cold can freeze the moisture in the 2nd stage: it is one of the causes of free flow.</p>
<h3>Adjusting your weighting, the point of physics</h3>
<p>The cylinder empties during the dive: about 2 kg less for a 12 L going from 200 to 50 bar. If you are neutral at 3 m at the end of the dive, you will have 2 kg too much at the start, compensated by the BCD.</p>`,
  memo: [["Colours", "Red, orange, yellow, green, blue: the order of disappearance."], ["Lift bag", "Volume doubled each time the pressure is halved."], ["Expansion", "Expanding air cools: freezing possible."]],
  moniteur: ["Have a lift bag filled at 20 m launched and watch it inflate on the way up.", "Show coloured objects at 5, 15 and 25 m, with and without a torch."],
  quiz: [
    ["An 8 L lift bag is filled at 30 m. What volume at 10 m, if it is not vented?", ["8 L", "16 L", "12 L", "24 L"], "30 m = 4 bar; 10 m = 2 bar. 8 × 4 ÷ 2 = 16 L."],
    ["An object with an apparent weight of 12 kg. What minimum air volume to lift it, at sea (1.03)?", ["12.4 L", "6 L", "11.7 L", "1.2 L"], "12 ÷ 1.03 ≈ 11.7 L: you divide the force by the density."],
    ["In which order does water absorb the colours?", ["Red, orange, yellow, green, blue", "Blue, green, yellow, red", "Yellow, red, blue, green", "All together"], "Red disappears first, blue last."],
    ["Why does the regulator sometimes freeze in cold water at high flow?", ["Sea water is too salty for it", "The cylinder’s air has become too dry", "The cylinder is too full to work", "The air expands and cools"], "The expansion of the air cools the 2nd stage, which can freeze."],
    ["You adjust your weighting: when must you be stabilised at 3 m, fins still?", ["Cylinder full, BCD empty, right at the start", "At the end of the dive, cylinder at ~50 bar, BCD empty", "BCD half inflated, at the start of the dive", "No matter: a standard weight is enough"], "The cylinder gets lighter: you adjust for the moment when you are lightest."],
    ["You breathe in 6 L at 30 m then go up with a closed glottis. What volume at the surface?", ["6 L", "12 L", "18 L", "24 L"], "30 m = 4 bar: 6 × 4 = 24 L. Hence lung overpressure."]
  ]
});
T("n3-baro", {
  essentiel: `
<h3>Prevention is better than cure</h3>
<ul><li><b>Equalise early, equalise often</b>: from the first metres, before the pain appears.</li>
<li><b>Mask</b>: if the mask squeezes, you blow a little air into it through the nose.</li>
<li><b>Never use airtight earplugs</b>: the trapped air cannot equalise and the eardrum suffers.</li>
<li><b>No decongestant spray “to get through”</b>: its effect can stop in the middle of the dive, and the ear blocks on the way up.</li>
<li><b>After a barotrauma</b>: medical advice from an ear specialist before resuming.</li></ul>
<figure data-diagram="a3-baro"></figure>`,
  approfondir: `
<h3>Lung overpressure: the signs to know</h3>
<div class="tbl"><table><tr><th>Injury</th><th>Signs</th></tr>
<tr><td>Pneumothorax</td><td>Pain on one side of the chest, breathing difficulty</td></tr>
<tr><td>Subcutaneous emphysema</td><td>Crackling under the skin of the neck, changed voice</td></tr>
<tr><td>Gas embolism</td><td>Immediate neurological signs: loss of consciousness, paralysis, vision problems</td></tr></table></div>
<p>In every case: oxygen, alert and continuous monitoring.</p>`,
  memo: [["Equalising", "Early, often, gently."], ["Earplugs", "Airtight earplugs are banned."], ["Decongestant", "Bad idea: the effect stops during the dive."]],
  moniteur: ["Observe each student’s equalising frequency during the first 10 metres.", "Cover the forbidden actions (forced Valsalva, spray, earplugs)."],
  quiz: [
    ["How often must you equalise your ears on the way down?", ["Only once, at around 10 m depth", "Only if your ear hurts", "From the first metres, often, before the pain", "At each stop, about every three metres"], "The Eustachian tube locks when you wait."],
    ["After a fast ascent: chest pain on one side, breathing difficulty, weaker breath sounds. Likely injury?", ["Pneumothorax", "Sinusitis", "Toothache", "Hypothermia"], "Air between the lung and the wall: the lung collapses."],
    ["After an emergency ascent: a crackling feeling under the skin of the neck, changed voice. What is it?", ["Narcosis", "Subcutaneous emphysema", "Skin DCS", "Mask squeeze"], "Air has seeped under the skin, after a lung overpressure."],
    ["A diver with a cold takes a decongestant spray “to get through”. The main risk is…", ["that the effect stops during the dive: blockage on return", "that the spray lowers the pressure in the BCD", "that they swallow too much water breathing on the regulator", "none: this action is even recommended to get through"], "The spray’s effect is limited in time: the ear can block on the way up."],
    ["At 10 m, your mask squeezes your face. What do you do?", ["You tighten the strap to hold it in place", "You take the mask off and put it straight back on", "You ascend urgently to the surface", "You blow a little air into the mask through your nose"], "The mask’s air volume rebalances with the breath through the nose."],
    ["Why are airtight earplugs banned?", ["They fall off too easily in the water", "They only block part of the noises", "The trapped air does not equalise: injured eardrum", "They warm the ear canal too much"], "A closed air volume in front of the eardrum is subjected to pressure with no compensation."],
    ["After an ear barotrauma, before resuming, you…", ["Dive again the very next day", "Ask a specialist doctor’s opinion", "Take a decongestant spray", "Wait two hours of rest"], "A badly healed ear risks a new, more serious accident."]
  ]
});
T("n3-deco", {
  essentiel: `
<h3>Organising your diving day</h3>
<figure data-diagram="a3-deco"></figure>
<ul><li><b>Deepest first</b>: the 2nd dive of the day is shallower, with a shorter bottom time.</li>
<li><b>Avoid the yo-yo</b>: going up then down several times leaves micro-bubbles that pressure no longer dissolves well.</li>
<li><b>Your computer is personal</b>: it calculates your nitrogen load. Do not lend it, and do not leave it to someone else before the end of the day.</li>
<li><b>Computer failure or reset</b>: your residual nitrogen is unknown. You do not chain dives; you wait the planned delay and ask an instructor’s advice.</li></ul>
<div class="callout ex"><span class="eyebrow">Air calculation for the stops</span>Two divers on the same 15 L cylinder, 10 min at 3 m (1.3 bar absolute), consumption 20 L/min at the surface: 20 × 1.3 × 2 × 10 = 520 L, i.e. 520 ÷ 15 ≈ <b>35 bar</b>. So those bar must stay in the cylinder <b>on top of</b> the reserve and the ascent.</div>`,
  approfondir: `
<h3>When to increase caution</h3>
<p>Fatigue, cold, effort at the bottom, dehydration, excess weight, repeated dives: these are DCS factors. If the computer offers a caution level, you choose the highest in these cases. A precautionary stop (a few minutes between 3 and 5 m) costs very little and reduces silent bubbles.</p>
<p>Durations and computer reset values: to be validated by your instructor.</p>`,
  memo: [["Yo-yo", "Avoid: going up and down multiplies the bubbles."], ["Computer", "Personal. Reset or failed: residual nitrogen unknown."], ["Air for stops", "Litres = consumption × abs. P × number of divers × minutes."]],
  moniteur: ["Have them calculate the air needed for an ascent with a stop for two divers on a single cylinder.", "Put the divers in front of a simulated computer failure: what do they decide for the rest of the day?"],
  quiz: [
    ["A tissue saturated with nitrogen at 30 m (10 min half-time) returns to the surface. After 20 min, roughly what share of its load does it keep?", ["Half", "A quarter", "A tenth", "Three quarters"], "20 min = 2 half-times: 50 % then 25 % of the starting load remain."],
    ["Going up then down several times during the dive (yo-yo) is dangerous because…", ["silent bubbles form and are poorly eliminated", "nitrogen no longer dissolves at all in the tissues", "it dangerously increases the O₂ pp at the bottom", "the weighting changes with every change of depth"], "Repeated pressure changes maintain micro-bubbles, far more troublesome than a steady dive."],
    ["Dive to 32 m with no compulsory stop. What do you think of a precautionary stop of a few minutes at about 3-5 m?", ["It is dangerous because you head back down", "It is pointless because the computer advises against it", "It replaces the compulsory stop of deep dives", "It is a useful safety margin for a low cost"], "It never replaces a compulsory stop, but it limits bubbles."],
    ["Your computer switched off and restarted at zero after your first dive of the morning (40 m). What do you do for the afternoon?", ["You dive with its readings, as if nothing had happened", "You increase the depth by 5 m to compensate for the calculation", "You do not consider yourself “clean” and ask an instructor’s advice", "You borrow a friend’s computer for the 2nd dive"], "A reset erases the residual nitrogen from the calculation, not from your body."],
    ["10 min stop at 3 m (1.3 bar abs.) for two on the same 15 L cylinder, consumption 20 L/min at the surface. Air used, roughly?", ["10 bar", "35 bar", "70 bar", "100 bar"], "20 × 1.3 × 2 × 10 = 520 L; 520 ÷ 15 ≈ 35 bar."],
    ["Two dives in the day: one to 40 m, the other to 25 m. Which order is the most cautious?", ["The shallower first", "The order does not matter at all", "The deepest first", "The deepest last to warm up"], "You load less nitrogen with a deep dive on a body that is still clean."],
    ["Why must you not lend your dive computer to another diver between two dives?", ["It calculates the nitrogen load of its wearer, not yours", "It wears out faster when several people use it", "Another diver’s profile is too heavy to load in its memory", "You risk losing the battery or the strap during the loan"], "It tracks a single body. Lending it makes its readings wrong for both."]
  ]
});
T("n3-autonomie", {
  essentiel: `
<h3>A calculated air plan, from A to Z</h3>
<div class="callout ex"><span class="eyebrow">Example</span>15 L cylinder at 200 bar, dive to 40 m, consumption 20 L/min, reserve 50 bar.<br>1) Usable air: 200 − 50 = 150 bar.<br>2) Consumption at the bottom: 20 × 5 = 100 L/min, i.e. 100 ÷ 15 ≈ 6.7 bar/min.<br>3) Bottom time with the ascent already reserved elsewhere: 150 ÷ 6.7 ≈ 22 min.<br>4) You still have to subtract the air for the descent and the ascent: the <b>real</b> bottom time is shorter.</div>
<div class="callout"><span class="eyebrow">Trap</span>The plan “40 min at 40 m with a 12 L cylinder” does not hold: it would need more than 300 bar. When the plan does not hold, you reduce the time or the depth, never the reserve.</div>
<h3>The buddy’s out-of-air, calculated</h3>
<p>To go up from 40 m as a pair on a single cylinder: average depth 20 m (3 bar), 4 min, consumption 20 L/min: 20 × 3 × 2 × 4 = 480 L, i.e. 40 bar for a 12 L cylinder. This volume is added to any stop. That is why the reserve is never a “luxury”.</p>
<figure data-diagram="a3-perte"></figure>`,
  approfondir: `
<h3>Autonomy as three: a crew, not three soloists</h3>
<ul><li>All three are within sight; the diver who uses the most sets the turn-around.</li>
<li>A single incident, and the whole dive group goes up together, no exception.</li>
<li>On return, you <b>inform the DP</b>: real depth, duration, air left, any incident.</li>
<li>Starting cylinder lower than planned (160 bar instead of 200): <b>you recalculate</b> the turn-around and the time, or you change cylinder.</li>
<li>Cold water, effort or stress: consumption can climb noticeably. You keep a margin.</li></ul>`,
  memo: [["Air plan", "Usable = start − reserve. Time = usable ÷ bar/min at the bottom."], ["Out of air", "Ascent as a pair on one cylinder: consumption × 2 × average P × duration."], ["Return", "I warn the DP, with the real parameters."]],
  moniteur: ["Give the students an “impossible” plan (cylinder too small) and ask them to find the mistake before entering the water.", "Simulate a cylinder that is not full (160 bar): what do they change in the plan?"],
  quiz: [
    ["Rule of thirds applied to a starting cylinder at 210 bar. At what pressure at the latest is the turn-around?", ["70 bar", "105 bar", "150 bar", "140 bar"], "One third used on the way out: 210 ÷ 3 = 70 bar, so turn-around at 210 − 70 = 140 bar."],
    ["In your group of three autonomous divers, one diver can no longer equalise their ears at 12 m and wants to abort. What do you do?", ["The other two carry on without them", "The whole dive group goes up together with them", "They go up alone, the others continue at 40 m", "You wait for them to clear at 12 m, without moving at all"], "An incident concerns the whole dive group: you go up together, nobody stays alone."],
    ["Two divers on a single 12 L cylinder to go up from 40 m in 4 min, consumption 20 L/min at the surface, average pressure 3 bar. Air needed, roughly?", ["20 bar", "80 bar", "120 bar", "40 bar"], "20 × 3 × 2 × 4 = 480 L; 480 ÷ 12 = 40 bar."],
    ["Announced plan: 40 min at 40 m, 12 L cylinder at 200 bar, reserve 50 bar, consumption 20 L/min. This plan is…", ["feasible with a margin", "feasible by going up at 100 bar", "unfeasible: about 18 min of usable air at the bottom", "unfeasible: only a few minutes, taking a bigger safety margin than planned"], "At 40 m: 20 × 5 = 100 L/min, i.e. 8.3 bar/min. 150 usable bar ÷ 8.3 ≈ 18 min."],
    ["On returning from an autonomous dive, what must you tell the DP?", ["Your return and the real parameters of your dive group", "Nothing: the dive is over with no follow-up", "The depth planned in the initial dive plan", "Your end-of-dive pressure, with no further detail"], "The DP must know you are back, with depth, duration and any incident."],
    ["Your cylinder is only at 160 bar at the start, while the plan assumed 200 bar. What do you do?", ["You keep the turn-around pressures of the planned dive", "You recalculate the turn-around and the time, or take another cylinder", "You remove the 50 bar reserve to make up the gap", "You go down faster to gain time at the bottom"], "The pressure markers depend on the starting pressure."],
    ["In cold water, with sustained effort, your real consumption is likely to be…", ["higher than calculated at rest: margin needed", "lower, because you move less underwater", "unchanged, whatever the conditions", "independent of depth and bottom duration"], "Cold, effort and stress increase consumption."]
  ]
});
T("n3-accidents", {
  essentiel: `
<h3>Recognising the accident: which sign, which hypothesis?</h3>
<div class="tbl"><table><tr><th>Signs</th><th>Hypothesis</th><th>Reflex</th></tr>
<tr><td>Joint pain, tingling, unusual fatigue after a dive</td><td>DCS</td><td>Oxygen, alert</td></tr>
<tr><td>Heavy legs, urinary problems</td><td>Spinal DCS (spinal cord)</td><td>Oxygen, immediate alert</td></tr>
<tr><td>Chest pain on one side, breathing difficulty</td><td>Pneumothorax (overpressure)</td><td>Oxygen, position, alert</td></tr>
<tr><td>Crackling under the skin of the neck</td><td>Subcutaneous emphysema</td><td>Oxygen, alert</td></tr>
<tr><td>Cough, breathlessness, frothy pink spit in cold water</td><td>Immersion pulmonary oedema</td><td>Out of the water, oxygen, alert</td></tr>
<tr><td>Headache, nausea, confusion after a suspect cylinder</td><td>CO poisoning</td><td>Fresh air, oxygen, alert</td></tr></table></div>
<figure data-diagram="a3-add"></figure>`,
  approfondir: `
<h3>What you must absolutely not do</h3>
<ul><li><b>Recompress in the water</b> to “make the symptoms go away”: dangerous and forbidden.</li>
<li><b>Wait</b> “to see”: most often, DCS appears shortly after leaving the water, sometimes a few hours later.</li>
<li><b>Resume diving</b> after an accident without the opinion of a competent doctor.</li></ul>
<p>High-flow pure oxygen replaces dissolved nitrogen with O₂ in the blood, reduces the size of the bubbles and helps eliminate them. For CO, it drives out the monoxide bound to haemoglobin.</p>
<p>Resumption delays and protocols: to be validated by your instructor and the doctor.</p>`,
  memo: [["Spinal DCS", "Heavy legs, urinary problems: emergency."], ["Pneumothorax", "Pain on one side and breathing difficulty after a fast ascent."], ["Forbidden", "Recompression in the water."]],
  moniteur: ["Give three clinical cases (legs, chest, breathlessness in cold water) and have them match hypothesis and reflex.", "Remind them of the information to note for the doctor: profile, times, oxygen given."],
  quiz: [
    ["When does DCS most often appear?", ["Only a whole day after the dive", "During the dive, at the bottom, before the ascent starts", "Never after a dive with no compulsory stop", "Shortly after leaving the water, sometimes a few hours later"], "Most often quickly, but you monitor for several hours and rule nothing out."],
    ["Why give pure oxygen to a diver suspected of DCS?", ["To warm them up while waiting for the rescuers", "To ease the pain before the rescuers arrive", "To lower the dissolved nitrogen and reduce the bubbles", "To test their breathing capacity before transfer"], "High-flow O₂ speeds up nitrogen elimination."],
    ["A diver has tingling. Their buddy suggests going back in the water to “recompress”. What do you do?", ["You agree if the sea is calm", "You refuse: dangerous, you give O₂ and alert", "You agree if you dive shallower", "You do a 5 min dive only, with a long stop"], "In-water recompression is dangerous and to be ruled out."],
    ["After a dive, a diver can no longer feel their legs and cannot urinate. Which form is suspected?", ["Delayed narcosis", "Mild hypothermia", "Spinal DCS", "Ear barotrauma"], "Motor and sphincter problems: spinal cord involvement, maximum emergency."],
    ["Headache, nausea and confusion after breathing from a suspect cylinder. Why is oxygen useful?", ["It drives out the CO bound to haemoglobin", "It warms the poisoned victim’s blood", "It lowers the N₂ pp in the tissues", "It replaces the water lost by the diver"], "CO binds to haemoglobin: high-flow O₂ helps eliminate it."],
    ["At 12 m, in cold water, after an effort: cough, breathlessness and frothy pink spit. Hypothesis?", ["Skin DCS", "Narcosis", "Inner-ear barotrauma", "Immersion pulmonary oedema"], "A typical sign in cold water and effort: you get out of the water and alert."],
    ["A diver swallowed water on leaving the water, coughs, then claims all is well. What do you do?", ["You let them rest, it is over", "You have them monitored and examined by a doctor: a late worsening is possible", "You make them do another dive to test their recovery", "You give them a hot drink and let them go home alone"], "Inhaled water can worsen several hours later: monitoring and medical advice."]
  ]
});
T("n3-materiel", {
  essentiel: `
<h3>Common failures and good reflexes</h3>
<div class="tbl"><table><tr><th>Problem</th><th>Reflex</th></tr>
<tr><td>BCD inflator stuck in inflation</td><td>Disconnect the hose, empty through the dump, ascend controlling with the fins</td></tr>
<tr><td>Marker buoy line wrapped around the arm</td><td>Let go of the reel; cut if needed, without pulling</td></tr>
<tr><td>Drysuit squeezing on the way down</td><td>Inject a little air into the suit</td></tr>
<tr><td>Need to go up fast in an emergency</td><td>Never by dropping the weights at the bottom: uncontrolled ascent</td></tr></table></div>
<h3>Adjusting your weighting</h3>
<p>Weighting is adjusted at the <b>end of the dive</b>: BCD empty, cylinder almost empty (about 50 bar), you must be able to hold a stop at 3 m with no effort. At the start with a full cylinder, you will be a few kilos heavier: the BCD compensates.</p>`,
  approfondir: `
<h3>Basic regulator maintenance</h3>
<ul><li>Protective cap of the 1st stage <b>firmly in place</b> before rinsing: water must not get into the filter.</li>
<li>Rinse with fresh water, dry, never press the 2nd stage purge during soaking.</li>
<li>Servicing by a professional at the interval set by the manufacturer.</li>
<li>The octopus always goes in the same place, clearly visible, known to the whole dive group at the briefing.</li></ul>`,
  memo: [["Stuck inflator", "Disconnect the hose, empty, control the ascent."], ["Weighting", "Adjusted at the end of the dive, cylinder at ~50 bar, stable at 3 m."], ["Cap", "1st stage protected before rinsing."]],
  moniteur: ["Simulate a BCD in continuous inflation, out of the water then at shallow depth.", "Check that each student knows where their buddy’s backup regulator is."],
  quiz: [
    ["Your reel’s line wraps around your arm while launching a marker buoy. What do you do first?", ["You pull hard to free it", "You go up by dropping your weights", "You tie the line to your cylinder to tighten it further", "You let go of the reel or cut the line if needed, calmly"], "Never let yourself be dragged by a line: let go or cut."],
    ["Your inflator jams in continuous inflation at 30 m. Which reflex?", ["Drop the weights immediately to go up fast", "Blow into the BCD to stabilise it at depth", "Disconnect the hose, empty, control the ascent", "Calmly wait for it to empty by itself"], "You cut off the air supply to the BCD, then manage the ascent."],
    ["With a drysuit, you feel on the way down that it is squeezing you. You must…", ["inject a little air into the suit", "tighten your weight belt and BCD harder", "go up immediately to the surface without waiting", "open the dump valve to let the air out"], "Squeeze is corrected by adding a little air."],
    ["At 45 m, a diver drops their weight belt to go up faster. What is the main risk?", ["None, it is a perfectly normal emergency action", "An uncontrolled ascent: overpressure or DCS", "A loss of negative buoyancy with no consequence", "A simple chill during the ascent"], "Weights are not dropped at depth to make life easier."],
    ["Why must the 1st stage cap be in place before rinsing?", ["To stop water getting into the filter", "To avoid damaging the regulator hose", "To purge the air left in the dive cylinder", "To change the regulator’s intermediate pressure"], "Water would get into the filter and the regulator, with corrosion or freezing."],
    ["How do you adjust your weighting correctly?", ["With a full cylinder and an inflated BCD at the surface", "With an empty cylinder and no BCD, only in a pool", "From the diver’s weight, with no test in the water", "At the end of the dive, cylinder at ~50 bar, stable at 3 m"], "The cylinder gets lighter: you adjust for the end of the dive, when you are lightest."],
    ["Why must the octopus always be in the same place on each diver?", ["For purely aesthetic storage reasons", "So that it weighs less and hinders less while swimming", "So the buddy finds it without hesitation in an emergency", "So that it never touches the dive computer"], "In an out-of-air emergency, every second counts: you must find the regulator without searching."]
  ]
});
T("n3-tables", {
  essentiel: `
<h3>The successive dive, step by step</h3>
<figure data-diagram="a3-succ"></figure>
<h3>A few reading rules</h3>
<ul><li><b>Real</b> maximum depth, rounded to the <b>next higher</b> table value if it does not exist.</li>
<li>Two divers come out with different group letters: the successive dive is not the same for them.</li>
<li>You cannot switch from computer to table during the day: the table needs a group letter, which the computer does not give.</li>
<li>At altitude, you convert the depth into a larger <b>fictitious depth</b>: to be validated by an instructor.</li></ul>
<div class="callout ex"><span class="eyebrow">Air calculation for the DTR</span>DTR of 12 min for two on a 15 L cylinder, average depth 6 m (1.6 bar), consumption 20 L/min: 20 × 1.6 × 2 × 12 = 768 L, i.e. about <b>51 bar</b>.</div>`,
  approfondir: `
<h3>Flying and altitude after the dive</h3>
<p>The greater the nitrogen load (successive dives, stops), the longer the delay before a flight or a mountain pass. The precise delays are to be validated by your instructor.</p>`,
  memo: [["Depth for the table", "Real maximum, rounded up."], ["Computer → table", "Impossible during the day."], ["DTR", "To be included in the air calculation."]],
  moniteur: ["Have each student redo a successive-dive reading with a cross-check.", "Ask for the air calculation for a given DTR."],
  quiz: [
    ["Your maximum depth is 31 m and the table offers 30 m and 35 m. Which do you take?", ["30 m", "32 m", "35 m", "The average of the two"], "You round up to the deeper value, never to the shallower."],
    ["Why is the delay before a flight longer after successive dives with stops?", ["The remaining nitrogen load is greater", "Aircraft valves are more sensitive", "The air is drier in the cabin", "The cylinders are heavier"], "More dissolved nitrogen: the delay is longer. Values to be validated by an instructor."],
    ["DTR of 12 min for two on a 15 L cylinder, average depth 6 m, consumption 20 L/min at the surface. Air needed?", ["20 bar", "100 bar", "12 bar", "51 bar"], "20 × 1.6 × 2 × 12 = 768 L; 768 ÷ 15 ≈ 51 bar."],
    ["Why can you not do the 1st dive with a computer and the 2nd with a table?", ["The table gives different depths from the computer", "The computer does not give the table’s group letter", "The table is forbidden in the afternoon", "The computer is too expensive for a second dive"], "The two tools do not mix."],
    ["Two divers come out of the same dive with different group letters. Their successive dives…", ["will be exactly identical in all circumstances", "will be forbidden for both divers together", "do not depend at all on the group letter", "differ: the higher letter keeps more nitrogen"], "Group letter = residual nitrogen: the penalty calculation differs."],
    ["At an altitude lake, the sea-level table…", ["is used with no change of depth", "becomes more lenient because of the low pressure", "requires a conversion to a larger fictitious depth", "is used exclusively in the morning before noon"], "The surface pressure is lower: you correct the depth. To be validated."]
  ]
});
T("n3-orientation", {
  essentiel: `
<h3>Calculating without mistakes</h3>
<figure data-diagram="a3-cap"></figure>
<ul><li>Return heading = outward heading + 180°, or − 180° if the result exceeds 360°. Out 355°: back 175°.</li>
<li><b>Square</b>: you turn 90° at each corner. Start at 40°, turn to the right: 130°, 220°, 310°.</li>
<li><b>Fin kicks</b>: you calibrate the distance per kick. 20 kicks for 15 m: for 60 m, 80 kicks.</li>
<li><b>Current</b>: 0.5 knot ≈ 15 m/min. In 10 min without correcting, you are drifted by about 150 m.</li></ul>`,
  approfondir: `
<h3>The compass shows magnetic north</h3>
<p>The compass points to magnetic north, not geographic north. The difference (declination) varies with the place. For navigating back to the mooring, it is not a problem: the same instrument is used out and back.</p>
<p>A wall or a drop-off followed on the right on the way out will be on the left on the way back.</p>`,
  memo: [["Return", "Outward heading ± 180°."], ["Square", "4 sides, 90° at each corner."], ["Current", "0.5 knot ≈ 15 m/min."]],
  moniteur: ["Ask them to calibrate their fin kicks over 20 m in a pool.", "Offer a square course with a return to the starting point."],
  quiz: [
    ["A heading error of 5° over a 100 m outward leg causes a lateral offset of about…", ["4 m", "50 m", "9 m", "18 m"], "Offset ≈ 100 × tan 5° ≈ 8.7 m, i.e. about 9 m: a small heading error costs dearly over long distances."],
    ["Square course, first side on heading 40° with turns to the right. Which heading for the third side?", ["130°", "220°", "310°", "40°"], "40°, 130°, 220°, 310°: the 3rd side is at 220°."],
    ["You count 20 fin kicks for 15 m. How many for 60 m?", ["80 kicks", "60 kicks", "100 kicks", "45 kicks"], "20 ÷ 15 = 1.33 kicks/m; 60 × 1.33 = 80 kicks."],
    ["Current of 0.5 knot (≈ 15 m/min) for 10 min on a fixed heading without correcting. Approximate drift?", ["15 m", "50 m", "500 m", "150 m"], "15 m/min × 10 min = 150 m."],
    ["You follow a drop-off with the wall on your right on the way out. On the way back it will be…", ["on the right", "above", "on the left", "behind you"], "When you turn around, right becomes left."],
    ["The compass shows…", ["geographic north", "magnetic north", "south only", "the current"], "The needle aligns with the Earth’s magnetic field."]
  ]
});
T("n3-speciales", {
  essentiel: `
<h3>The night dive, step by step</h3>
<figure data-diagram="a3-nuit"></figure>
<h3>At the surface, drifting</h3>
<p>If the boat does not see you: BCD inflated, group tightened, surface marker buoy launched, whistle and raised arm. You stay together and do not drift apart.</p>
<h3>Abroad and on a wreck</h3>
<ul><li>The <b>local rule</b> applies: if the country or the centre limits the depth, you respect it despite your level.</li>
<li>On a wreck: nets and cables are common. You freeze, do not pull, cut calmly with your buddy’s help.</li>
<li>At sea with tides: you preferably dive at <b>slack water</b>, when the current is weak.</li></ul>`,
  approfondir: `
<h3>Torch failure at night</h3>
<p>Main torch failure: you switch to the backup torch, warn your buddy, end the dive without moving away from the mooring.</p>`,
  memo: [["Night", "Dive the same site by day first, two torches, return to the mooring."], ["Abroad", "The local rule prevails."], ["Tide", "You dive at slack water."]],
  moniteur: ["Simulate a night torch failure in a pool or at shallow depth.", "Bring up the topic of returning to the surface while drifting when the boat is not visible."],
  quiz: [
    ["Your main torch goes out at night at 20 m. What do you do?", ["You rush to the surface without warning your buddy", "You switch off your backup torch too to save it", "You take the backup torch and warn your buddy", "You continue the dive in complete darkness"], "You have a backup torch for that: you end the dive without moving away."],
    ["At the surface after a drift dive, the boat is far away and does not see you. What do you do?", ["You inflate the BCDs, stay together, signal", "You swim towards it, each on your own", "You all go back down together to hide", "You wait for night without moving or signalling"], "Together and visible: that is how to be spotted."],
    ["In a country that limits depth to 30 m for recreational divers, with your N3 card, you…", ["dive to 60 m", "simply ask for a delay", "go down to 40 m only so as not to be noticed", "respect the local limit"], "Local regulations apply."],
    ["You come across an abandoned net on a wreck. What do you do?", ["You pull hard to free it from the wreck", "You freeze, stay calm, cut with your buddy", "You go up at once, dropping your weights", "You switch off your torch so as not to attract it"], "Struggling makes the entanglement worse: calm and a cutting tool."],
    ["In a tidal zone, what is the best time to dive?", ["In the full rising current, when the water is strong", "In mid-ebb, when the water is clearest", "No matter: the tide has no effect", "At slack water, when the current is weak"], "Slack water offers the weakest current."],
    ["Why is a night dive preferably done on a site already seen by day?", ["To reduce the cost of the club outing", "For better colour visibility at night", "You know the mooring, the relief and the exit: useful landmarks", "There is no particular reason for this"], "Knowing the site makes up for the lack of visual landmarks."]
  ]
});
T("n3-bloc", {
  essentiel: `
<h3>Filling safely</h3>
<figure data-diagram="a3-bloc"></figure>
<div class="callout ex"><span class="eyebrow">Calculation</span>A 15 L cylinder at 150 bar: 15 × 150 = <b>2,250 L</b> of air available at atmospheric pressure.</div>
<ul><li>A <b>visual inspection</b> that reveals major internal corrosion leads to an expert opinion, or even decommissioning.</li>
<li>Compressor filters have a <b>lifespan</b>: saturated, they let oil, moisture and CO through.</li>
<li>After the dive: <b>close the valve</b>, purge the regulator, and only then take it apart.</li></ul>`,
  approfondir: `
<h3>The dangers of a falling cylinder and of oxygen</h3>
<ul><li>A full cylinder that falls on its valve can break it and take off like a projectile: it is carried lying down, wedged, valve protected.</li>
<li>A regulator used with air must not be used for pure oxygen without “O₂” cleaning: traces of oil and a risk of ignition.</li></ul>`,
  memo: [["Air volume", "Engraved volume × pressure."], ["Filters", "Have a lifespan, to be replaced."], ["After the dive", "Valve closed, purge, then dismantling."]],
  moniteur: ["Show a visual inspection and explain what it detects.", "Have them calculate the air volume of several cylinders."],
  quiz: [
    ["A 15 L cylinder is at 150 bar. What “surface” air volume does it hold?", ["2,250 L", "150 L", "1,500 L", "22,500 L"], "15 × 150 = 2,250 L."],
    ["A visual inspection reveals major internal corrosion. What happens?", ["The cylinder is refilled as usual", "Expert opinion, or even decommissioning of the cylinder", "The cylinder is simply rinsed with fresh water", "The cylinder is resold as is to another diver"], "An attacked wall can be dangerous under pressure."],
    ["Why are a compressor’s filters replaced at regular intervals?", ["Saturated, they let oil, moisture and CO through", "To change the colour of the air coming out", "To save the compressor’s electricity", "To fill the cylinders faster than before"], "Saturated filters = air of doubtful quality."],
    ["What is the biggest danger of a full cylinder falling on its valve?", ["A simple dent in the cylinder, with no consequence", "A change in the paint colour", "The loss of its test date on the cylinder", "A broken valve: the cylinder takes off like a projectile"], "The broken valve lets the air escape with considerable force."],
    ["After the dive, in what order do you take your regulator apart?", ["Unscrew first, then close the valve", "Purge first, then close the valve", "Close the valve, purge, then dismantle", "Dismantle the regulator with the valve left open"], "You release the pressure before any dismantling."],
    ["Why must a regulator used with air not be used for pure oxygen without cleaning?", ["For a reason of equipment colour", "Traces of oil can ignite with pure O₂", "It would freeze faster with a drier gas", "It would use far too much gas"], "Pure O₂ ignites grease: “O₂ clean” equipment is mandatory."]
  ]
});
T("n3-gaz", {
  essentiel: `
<h3>Landmarks to know by heart: air, from 30 to 60 m</h3>
<div class="tbl"><table><tr><th>Depth</th><th>Absolute P</th><th>O₂ Pp (21 %)</th><th>N₂ Pp (79 %)</th></tr>
<tr><td>30 m</td><td>4 bar</td><td>0.84 bar</td><td>3.16 bar</td></tr>
<tr><td>40 m</td><td>5 bar</td><td>1.05 bar</td><td>3.95 bar</td></tr>
<tr><td>50 m</td><td>6 bar</td><td>1.26 bar</td><td>4.74 bar</td></tr>
<tr><td>60 m</td><td>7 bar</td><td>1.47 bar</td><td>5.53 bar</td></tr></table></div>
<p>Note: at 60 m, the O₂ Pp approaches 1.5 bar. This is <b>the margin that remains</b> before the toxicity threshold, and that is why you stop at 60 m on air.</p>
<h3>The vicious circle of CO₂</h3>
<figure data-diagram="a3-co2"></figure>
<p>Another trap: <b>skip-breathing</b>, that is, holding your breath in bursts “to save air”. You save little and let the CO₂ build up: headaches after the dive, tiredness, worse narcosis.</p>`,
  approfondir: `
<h3>And with an enriched mix? The MOD formula</h3>
<p>With a nitrox, the maximum depth (<b>MOD</b>) for a limit O₂ Pp is calculated backwards: <b>MOD = (limit O₂ Pp ÷ O₂ fraction − 1) × 10</b>.</p>
<div class="callout ex"><span class="eyebrow">Example</span>32 % mix with a limit of 1.4 bar: 1.4 ÷ 0.32 = 4.375 bar absolute; − 1 = 3.375; × 10 ≈ 33.7 m. You <b>always round down</b>: MOD ≈ 33 m.</div>
<p>Diving on nitrox requires specific training: this passage is for understanding the principle. The exact threshold used is to be validated by your instructor.</p>`,
  memo: [["Air at 60 m", "Abs P 7 bar, O₂ Pp ≈ 1.47 bar: almost at the limit, no margin."], ["Skip-breathing", "Holding your breath to save air: ineffective, CO₂ rises."], ["MOD", "(limit Pp ÷ O₂ fraction − 1) × 10, rounded down."]],
  moniteur: ["Ask them to fill in the O₂ Pp / N₂ Pp table at 30, 40, 50 and 60 m on a slate, then to find the depth where the O₂ Pp of air reaches 1.4 bar.", "In an exercise, have them spot skip-breathing in a tired student and suggest an alternative (full, regular breathing)."],
  quiz: [
    ["A 32 % O₂ mix is breathed at 35 m. What is the O₂ Pp?", ["1.15 bar", "1.6 bar", "1.44 bar", "0.95 bar"], "Abs P = 4.5 bar; 4.5 × 0.32 = 1.44 bar."],
    ["At roughly what depth does the N₂ Pp of air reach 4 bar?", ["40 m", "30 m", "50 m", "The calculation does not depend on the gas"], "4 ÷ 0.79 ≈ 5.06 bar absolute; − 1 = 4.06 bar of water, i.e. about 40 m."],
    ["To “save air”, a diver holds their breath in bursts. Most likely consequence?", ["Better buoyancy, with no drawback", "A drop in the N₂ Pp in the diver’s blood", "Much easier ear equalisation", "CO₂ builds up: headaches, tiredness, narcosis"], "Holding your breath (skip-breathing) makes CO₂ rise and saves very little air."],
    ["Which of these statements about narcosis is incorrect?", ["It gets worse with cold and anxiety", "An experienced diver is completely protected from it", "It disappears on ascending a few metres", "It can appear from 30 m in some people"], "Experience helps to manage it better, never to avoid it entirely."],
    ["36 % O₂ mix and a limit O₂ Pp of 1.4 bar. What MOD, rounding down?", ["39 m", "35 m", "24 m", "28 m"], "1.4 ÷ 0.36 ≈ 3.89 bar absolute; − 1 ≈ 2.89; × 10 ≈ 28.9 m, rounded to 28 m."],
    ["After a prolonged exposure to a moderate O₂ Pp, a diver coughs and feels chest discomfort. Which effect is suggested?", ["Paul Bert effect (neurological toxicity)", "Henry’s law on gas dissolution", "Lorrain Smith effect (pulmonary toxicity)", "Nitrogen narcosis of deep dives"], "Lorrain Smith: pulmonary toxicity, slow. Paul Bert is neurological and fast."],
    ["Why is a neurological oxygen toxicity seizure particularly serious underwater?", ["Convulsions: the regulator is lost, risk of drowning", "It lowers the diver’s body temperature", "It raises the N₂ Pp in the diver’s tissues", "It only prevents reading the dive computer"], "Convulsions: the regulator is spat out, the victim drowns or ascends uncontrolled."]
  ]
});
})();
