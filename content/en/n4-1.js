/* Abysse Academy · EN content · N4 world (1/3). */
AA.content.trans("n4-physique", {
  title: "The leader's physics",
  sub: "Exam calculations, buoyancy, optics",
  essentiel: `<p>At the dive group leader exam, physics is graded with <b>multi-step problems</b>. The laws are those of N3; what changes is the rigour and the traps.</p>
<h3>A 5-step method</h3>
<ol><li>Make a <b>diagram</b>: surface, bottom, what moves.</li><li>Note the <b>data</b> with their units (bar, L, kg).</li><li>Choose the <b>law</b>: Archimedes, Boyle-Mariotte, Dalton, Charles.</li><li>Calculate <b>step by step</b>, in absolute pressure.</li><li>Check that the result is <b>plausible</b> and answer the question asked.</li></ol>
<h3>Boyle-Mariotte working for the leader</h3>
<div class="callout ex"><span class="eyebrow">Example</span>A diver inflates their 4 L BCD at 35 m then ascends without venting up to 10 m. Abs. P: 4.5 bar → 2 bar. Volume: 4 × 4.5 ÷ 2 = <b>9 L</b>, i.e. 5 L more upthrust: uncontrolled ascent if nobody vents.</div>
<h3>Archimedes and lifting</h3>
<div class="callout ex"><span class="eyebrow">Example</span>An 80 kg engine, volume 20 L, at 25 m in the sea. Apparent weight = 80 − 20 × 1.03 = 59.4 kg → ≈ 60 L of air at the bottom. At 3.5 bar, that is 210 L at surface volume: ≈ 14 bar in a 15 L.</div>
<h3>Dalton and the mix</h3>
<p>The maximum depth of a mix is calculated from the Pp O₂ limit: max abs. P = max Pp O₂ ÷ O₂ fraction. The equivalent air depth (EAD) compares the Pp N₂ of a nitrox with that of air.</p>
<h3>Optics</h3>
<p>Light changes medium when going from water to the air of the mask: it is <b>refracted</b> (refractive index of water ≈ 1.33). Result: objects closer (≈ ¾) and bigger (≈ 4/3), a <b>reduced field of view</b>. Water also absorbs light: colours lost, visibility reduced by particles (turbidity).</p>{{situ:n4-situ-phys}}`,
  approfondir: `<h3>The classic traps</h3>
<ul><li>Using <b>gauge</b> pressure instead of absolute.</li>
<li>Forgetting the <b>density</b> of sea water (1.03).</li>
<li>Calculating Charles in <b>°C</b> instead of kelvins (K = °C + 273).</li>
<li>Answering in "bottom" litres when the question asks for bar used from the cylinder.</li></ul>
<h3>The real gas</h3>
<p>Beyond 200 bar, air no longer follows Boyle-Mariotte perfectly: a cylinder at 300 bar contains a little less than "1.5 times" a cylinder at 200 bar. In the exam, you calculate with a perfect gas unless stated otherwise.</p>`,
  memo: [["Method", "Diagram, data, law, calculation in abs. P, check."], ["BCD", "Volume × abs. P bottom ÷ abs. P arrival."], ["Lifting", "Apparent weight → L at the bottom → × abs. P → ÷ cylinder volume."], ["MOD", "Max abs. P = max Pp O₂ ÷ O₂ fraction."], ["Optics", "Refraction: ¾ of the distance, 4/3 of the size, reduced field."], ["Traps", "Gauge instead of absolute, density 1.03, Celsius instead of kelvins."]],
  moniteur: ["Can you give me past physics papers from the GP exam?", "What level of detail does the jury expect in writing up a calculation?"],
  quiz: [
    ["4 L of air in a BCD at 35 m. Volume at 10 m without venting?", ["9 L", "14 L", "8 L", "4.5 L"], "4.5 bar → 2 bar: 4 × 4.5 ÷ 2 = 9 L. The trap: using the ratio of depths (35/10)."],
    ["Object of 80 kg, 20 L, in the sea. Air to put in at the bottom to balance it?", ["≈ 60 L", "≈ 80 L", "≈ 20 L", "≈ 100 L"], "Apparent weight = 80 − 20 × 1.03 = 59.4 kg → ≈ 60 L of air at the bottom."],
    ["60 L of air at the bottom at 25 m. Litres at surface volume taken from the cylinder?", ["150 L", "210 L", "60 L", "250 L"], "Abs. P = 3.5 bar: 60 × 3.5 = 210 L. With 2.5 (gauge pressure), you get 150 L: the trap."],
    ["A cylinder filled to 230 bar at 47 °C. At 17 °C, it reads about…", ["≈ 85 bar", "≈ 208 bar", "≈ 230 bar", "≈ 252 bar"], "230 × (17 + 273) ÷ (47 + 273) = 230 × 290 ÷ 320 ≈ 208 bar. In °C you would get 85 bar: absurd."],
    ["MOD of a nitrox 32% with a max Pp O₂ of 1.4 bar?", ["≈ 33 m", "≈ 40 m", "≈ 34 m", "≈ 44 m"], "1.4 ÷ 0.32 = 4.375 bar absolute → 33.75 m, rounded down: 33 m. At 1.6 bar you would find 40 m."],
    ["Refractive index of water, about?", ["1", "1.33", "1.03", "4"], "It is what explains the ¾ and 4/3. 1.03 is the density of sea water: do not confuse them."],
    ["Why is the field of view reduced with a mask?", ["The window is too thick", "Refraction and the mask skirt", "Water absorbs the colours", "Cold contracts the eye"], "Refraction narrows the field, the skirt hides the sides: the leader often turns to see their divers."],
    ["A diver of 85 kg equipped, volume 88 L, in the sea. Without weights, they are…", ["negative by 5.6 kg", "positive by about 5.6 kg", "balanced", "positive by 3 kg"], "Upthrust = 88 × 1.03 = 90.6 kg > 85 kg: they float with ≈ 5.6 kg of excess upthrust, to be offset with weights."],
    ["A classic error in a Boyle-Mariotte calculation?", ["Using gauge pressure", "Using litres and not m³", "Making a diagram before calculating", "Rounding only at the end"], "Boyle-Mariotte is always calculated in absolute pressure."],
    ["A 30 L lifting bag filled at 20 m, closed at the bottom, rises. Theoretical volume at the surface?", ["60 L", "90 L", "30 L", "120 L"], "3 bar → 1 bar: 30 × 3 = 90 L. Closed, it cannot vent: it bursts or runs away."],
    ["At 40 m, a diver consumes 25 L/min at the surface. 15 L cylinder: how many bar per minute?", ["≈ 8.3 bar/min", "≈ 6.7 bar/min", "≈ 1.7 bar/min", "≈ 10 bar/min"], "25 × 5 = 125 L/min; ÷ 15 ≈ 8.3 bar/min."],
    ["Converting 20 °C to kelvins gives…", ["253 K", "293 K", "273 K", "313 K"], "K = °C + 273."],
    ["Does a 300 bar cylinder contain exactly 1.5 times the air of a 200 bar one?", ["Yes, Boyle-Mariotte applies perfectly", "No, a little less: air is no longer a perfect gas", "No, a little more: air compresses better", "Yes, if the temperature stays stable"], "At very high pressure, the molecules get in each other's way: the gas is less compressible than expected. In the exam, you stay with a perfect gas."],
    ["EAD: you compare…", ["the Pp O₂ of the nitrox with that of air", "the Pp N₂ of the nitrox with that of air", "the volume of the two cylinders", "the density of the two mixes"], "Depth at which air would give the same Pp N₂: it is used to read an air table."],
    ["For a multi-step problem, the good practice?", ["Round at each step, to a whole number", "Keep the exact values and round at the end, on the cautious side", "Round to the nearest to simplify the calculations", "Give only the result, without the steps"], "Rounding too early accumulates errors. And the jury wants to see the method."],
    ["An 80 kg engine being lifted: halfway up, what does the leader do?", ["Speeds up to finish the ascent", "Moves aside and controls the venting of the bag", "Gets underneath to guide the load", "Inflates more to keep the speed"], "The air expands: the lift accelerates. You stay beside it, ready to vent or let go."]
  ]
});

AA.content.trans("n4-physio", {
  title: "Physiology and accidents (leader level)",
  sub: "Understanding to prevent in others",
  essentiel: `<p>The leader must <b>recognise problems early</b> in less experienced divers.</p>
<div class="tbl"><table><tr><th>Accident</th><th>Mechanism</th><th>What the leader sees</th></tr>
<tr><td>Ear barotrauma</td><td>Poorly equalised pressure</td><td>Diver who stops, holds their ear, descends badly</td></tr>
<tr><td>Lung overpressure injury</td><td>Blocked exhalation on the ascent</td><td>Panicked ascent, regulator let go</td></tr>
<tr><td>Breathlessness</td><td>Excess CO₂</td><td>Fast breathing, agitation</td></tr>
<tr><td>Narcosis</td><td>Nitrogen under pressure</td><td>Unusual behaviour</td></tr>
<tr><td>DCS</td><td>Nitrogen bubbles</td><td>After the dive: abnormal fatigue, pains, disorders</td></tr>
<tr><td>Hypothermia</td><td>Cold</td><td>Shivering, clumsy movements</td></tr></table></div>
<h3>The leader's role after the dive</h3>
<p>They observe their divers <b>after the exit</b>: DCS can appear within minutes or hours. A diver who "does not feel well" is taken seriously: oxygen and medical advice.</p>{{situ:n4-situ-physio}}`,
  approfondir: `<h3>Reading the signs in others</h3><p>The leader does not feel what their divers feel: they must see it. A diver who stops often, holds their ear, kicks fast, no longer answers signals, shivers or holds their depth badly is a diver with a problem.</p>
    <div class="callout ex"><span class="eyebrow">Example</span>After the dive, Karim is pale, silent, and says "I'm just tired". The leader does not settle for that: they ask precise questions (pain? tingling? vertigo?) and inform the DP. At the slightest doubt: oxygen.</div>
    <div class="callout trap"><span class="eyebrow">Pitfall</span>Believing that the diver will say on their own that they are unwell. Many play down their signs.</div>`,
  memo: [["Before", "Recognise the signs in others."], ["After", "Observe: DCS can come later."], ["Doubt", "Oxygen and medical advice."]],
  moniteur: [],
  quiz: [
    ["A diver holds their ear and cannot descend. The leader…", ["pushes them down", "ascends a little with them so they can equalise", "continues without them", "tells them to force"], "You ascend a few metres and give time to equalise. Never force."],
    ["After the dive, a diver says they are very tired and has shoulder pain. The leader…", ["advises a nap", "thinks DCS: oxygen and medical advice", "ignores it", "suggests diving again"], "A suspicion of DCS is acted on: oxygen, alert, medical advice."],
    ["Shivering and clumsy movements underwater suggest…", ["hypothermia", "narcosis only", "DCS", "nothing"], "Cold makes you clumsy: you shorten the dive."],
    ["Why does the leader observe their divers after the exit?", ["DCS can appear later", "To pack up the equipment", "Out of habit", "For the photo"], "Signs of DCS often appear after the dive."],
    ["A supervised diver lets go of their regulator and shoots to the surface. Main risk?", ["Lung overpressure injury", "Narcosis", "Cold", "None"], "Panicked ascent, often with blocked lungs: major risk of lung overpressure injury."],
    ["Unusual behaviour at 38 m in a supervised diver suggests first…", ["narcosis", "DCS", "seasickness", "hunger"], "At this depth, narcosis is the first hypothesis: you ascend a few metres."],
    ["A diver pale and nauseous on the boat before the dive. The leader…", ["has them dive so they feel better", "prevents them from diving and tells the DP", "gives them a coffee", "puts them at the head of the dive group"], "Seasickness, fatigue: risk of vomiting underwater, panicking, desaturating badly."],
    ["A diver vomits into their regulator. They must…", ["remove the regulator and vomit into the water, then put it back", "keep the regulator in the mouth and vomit into it, then purge", "switch to the leader's octopus before vomiting", "ascend immediately, exhaling gently"], "The regulator avoids inhaling water. Then you purge and ascend calmly."],
    ["Signs of hypothermia in a supervised diver?", ["Unusual euphoria and laughter", "Shivering, slow and clumsy movements", "Pain in the elbow and shoulder", "Cough and frothy sputum"], "You ascend, warm up, monitor."],
    ["After the dive, a diver complains of itching and mottling. You think…", ["sunburn", "skin DCS", "neoprene allergy", "jellyfish sting"], "Oxygen, medical advice: skin DCS can precede other signs."],
    ["Why does the leader have their divers drink after the dive?", ["To eliminate nitrogen through urine", "Dehydration favours DCS", "To warm the body after the cold", "To avoid narcosis on the next dive"], "Still water, no alcohol: thinner blood desaturates better."],
    ["A diver very breathless at the surface after the dive. The leader…", ["has them kick fast to the boat to get them out", "inflates their BCD, reassures them, tows them if needed", "has them put their regulator back in to breathe", "asks them to hold their breath a moment"], "Buoyancy, calm, minimal effort."],
    ["A calf cramp underwater. The action?", ["Kick harder to chase the cramp", "Stretch the muscle: pull the fin towards you", "Ascend fast to massage at the surface", "Remove the fin and keep kicking"], "You stretch, rest, the leader helps if needed."],
    ["The leader observes their divers after the exit because…", ["hypothermia often declares itself on exit", "signs of DCS can appear later", "narcosis can last another hour", "they must note everyone's consumption"], "Most DCS cases appear within the hour that follows."],
    ["A diver takes a seasickness medicine that makes them drowsy. Risk?", ["None, it even protects against narcosis", "Drowsiness that adds to narcosis", "It mostly favours barotrauma", "It speeds up desaturation"], "Some medicines reduce alertness: medical advice before diving with them."],
    ["A beginner freezes and no longer reacts at 15 m. The leader…", ["waits for them to recover, without touching them", "takes them, stabilises them, reassures them, then decides what next", "signals them to ascend and accompanies them with their eyes", "continues slowly, they will follow once they recover"], "Freezing often comes before panic: contact, calm, stabilisation."]
  ]
});

AA.content.trans("n4-deco", {
  title: "The leader's decompression",
  sub: "Managing the stops of a whole dive group",
  essentiel: `<p>The leader manages the decompression <b>of all their divers</b>. Each has their own computer, with settings and profiles that sometimes differ.</p>
<h3>The leader's rules</h3>
<ul><li>Choose a dive profile that <b>stays within the safety curve</b> if beginners are supervised.</li><li>Bring the dive group up <b>together</b>, at a slow speed, the leader controlling the speed.</li><li>At the stops, follow <b>the most restrictive computer</b> of the dive group.</li><li>Watch the divers during the stop: buoyancy, cold, air.</li></ul>
<h3>"Yo-yo" diving</h3>
<p>Repeated ascents and descents favour bubbles. The leader conducts a profile <b>from the deepest to the shallowest</b>, without going up then down again.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Two divers have a 3-minute stop at 3 m, a third has 6 minutes. The whole dive group does <b>6 minutes</b>: nobody is left alone at the stop.</div>{{situ:n4-situ-deco}}`,
  approfondir: `<h3>Why an "inverted" profile is dangerous</h3>
<p>Going deep at the end of a dive, when the body is already loaded with nitrogen, increases the risk: the small bubbles formed at the start can be compressed and then grow on the ascent. You always finish <b>with the shallowest part</b>.</p><div class="callout ex"><span class="eyebrow">Example</span>End of the dive at 30 m: the leader brings the dive group up to 15 m on the drop-off, then 10 m, then 5 m, watching everyone's computers. Clara's asks for 4 minutes at 3 m, the others 1 minute: everyone does 4 minutes together.</div>`,
  memo: [["Computer", "You follow the most restrictive."], ["Profile", "From deepest to shallowest, no yo-yo."], ["Stop", "The whole dive group together."]],
  moniteur: ["Which ascent speed and which precautionary stops do we apply with beginners?"],
  quiz: [
    ["At the stop, the dive group follows…", ["the least restrictive computer", "the most restrictive computer", "the average", "the leader alone"], "Nobody does less than their computer asks."],
    ["A \"yo-yo\" profile…", ["favours bubble formation", "is recommended", "saves air", "has no effect"], "Repeated ascents and descents are to be avoided."],
    ["One diver has a 6 min stop, the others 3 min. The dive group…", ["does 6 min together", "leaves the diver alone", "does 3 min", "ascends without a stop"], "The dive group stays together: you follow the one with the longest stop, otherwise you would leave a diver alone."],
    ["The recommended profile is…", ["from the deepest to the shallowest", "from the shallowest to the deepest", "random", "always at the same depth"], "You start deep and finish higher: the body desaturates gradually, without recompressing bubbles already formed."],
    ["Why avoid going back down deep at the end of the dive?", ["Bubbles already formed can grow on the next ascent", "You consume less", "The current changes", "It is not a problem"], "The inverted profile increases the risk of decompression sickness."],
    ["Who controls the ascent speed of the dive group?", ["The leader", "The fastest", "Everyone for themselves", "The boat"], "The leader sets and controls a slow speed, dive group together."],
    ["The safety stop, the leader has it done…", ["only if the computer requires it", "systematically, by the whole dive group", "by beginners only", "never at sea"], "A few minutes around 3-5 m: a simple and effective margin."],
    ["A diver ascends too fast and escapes. The leader…", ["follows at the same speed to catch them", "keeps their dive group under control, then deals with it at the surface", "leaves their dive group at the bottom to fetch them", "signals the others to ascend as fast as them"], "You do not endanger the rest of the dive group; at the surface: monitoring, O₂ if needed, DP."],
    ["During the stop, the dive group stays…", ["each at the depth their computer gives", "together, at the most restrictive depth", "together, at the average depth of the dive group", "at 3 m, more comfortable for everyone"], "You follow the most demanding computer and stay together."],
    ["Holding a stop in open water, without a line, requires…", ["a well-inflated BCD and light weighting", "a buoy and good stabilisation", "heavier weights so as not to drift", "kicking gently upwards"], "The buoy provides a reference and signals the dive group."],
    ["Two dives in the day: the leader advises…", ["the deepest second", "the deepest first", "two identical dives", "no rule"], "You avoid inverted profiles over the day as well."],
    ["Why avoid effort during the stop?", ["It chills the diver at the stop", "It favours bubble formation", "It makes you consume and shortens the stop", "It makes the stop depth vary"], "You stabilise, you breathe calmly."],
    ["The leader steers the ascent…", ["towards the boat or the mooring, going up the relief", "straight to the surface, vertically above the deepest point", "against the current, to finish the stop near the boat", "towards the brightest area, to see the surface better"], "Going up the relief gives a gradual ascent and a reference for the stops."],
    ["A diver wants to exit before the end of the stop, they are cold. The leader…", ["lets them exit, cold is an emergency", "keeps them at the stop while reassuring them, then monitors them", "has them finish the stop a little higher, at 1 m", "has them exit with another diver of the dive group"], "You do not skip a mandatory stop; you report the cold to the DP on exit."],
    ["The leader controls the ascent speed by watching…", ["the divers' small bubbles", "their computer and their divers", "the mooring line and the light", "the depth gauge of the lightest diver"], "They set the pace and make sure everyone follows it."],
    ["A dive series of 3 days in a row: the DCS risk…", ["decreases, you get used to it", "increases with accumulated nitrogen", "does not change", "disappears with a computer"], "Repeated dives over several days accumulate nitrogen: a rest day is often advised."]
  ]
});

AA.content.trans("n4-accidents", {
  title: "Accidents: mechanisms",
  sub: "Understanding to prevent and react",
  essentiel: `<p>The leader must <b>explain</b> accidents, not just name them: the jury expects the mechanism, the signs, the action to take and the prevention.</p>
<h3>Barotrauma (mechanical)</h3>
<p>Air cavity + pressure variation + insufficient communication = injury. Middle ear on the descent, lung overpressure injury on the ascent, inner ear with a forced Valsalva. <b>Prevention</b>: equalise early, never force, exhale on the ascent, controlled ascent.</p>
<h3>Gas toxicity (biochemical)</h3>
<ul><li><b>Narcosis</b>: nitrogen at high Pp, anaesthetic effect. Variable, worsened by cold, CO₂, fatigue. You ascend a few metres.</li>
<li><b>Hyperoxia</b>: Pp O₂ too high. Neurological (convulsions); pulmonary over a long duration.</li>
<li><b>Breathlessness</b>: hypercapnia (excess CO₂) from effort, dense air, hard regulator, stress. Vicious circle: fast, shallow breathing that eliminates CO₂ poorly.</li>
<li><b>Carbon monoxide</b>: air polluted at filling. It binds to haemoglobin in place of O₂.</li></ul>
<h3>DCS (biophysical)</h3>
<p>The tissues load up with nitrogen at the bottom (Henry). On the ascent, if the supersaturation exceeds what is tolerated, <b>bubbles</b> form: they compress, block vessels and trigger an inflammatory reaction. Forms: musculoskeletal, skin, neurological (spinal, cerebral), vestibular, pulmonary. Factors: profile, effort, cold, dehydration, fatigue, age, overweight, patent foramen ovale, yo-yo, fast ascent.</p>
<h3>Environment-related accidents</h3>
<p>Hypothermia, drowning (water inhalation, often after loss of consciousness or panic), marine life (stings, bites), current, medical issue.</p>
<h3>The leader's action</h3>
<p>Underwater: <b>stop, reassure, check, ascend</b> if needed, while managing the whole dive group. At the surface: buoyancy, distress signal, exit, then RIFAP actions (oxygen, alert, monitoring) and report to the DP.</p><h3>In practice</h3><div class="callout ex"><span class="eyebrow">Example · sorting the signs</span><p>Three divers, three complaints after the same dive. Paul has ear pain and vertigo from the descent: <b>barotrauma</b> (mechanical). Inès felt euphoric at 38 m, it disappeared on ascending: <b>narcosis</b> (toxicity). Marc has tingling in his leg 30 minutes after exiting: <b>DCS</b> (biophysical). The leader does not make the diagnosis: they spot, they protect, they alert.</p></div>{{situ:n4-situ-acc}}`,
  approfondir: `<h3>Why is neurological DCS often spinal?</h3>
<p>The spinal cord is surrounded by a slow network of veins (plexus) where bubbles accumulate and hinder the drainage of blood: hence signs in the legs, the sphincters, weakness. It is an absolute emergency.</p>
<h3>"Silent" bubbles</h3>
<p>After a normal dive, small bubbles are often detected in the venous blood, without any sign: the lungs filter them. The danger comes when they are numerous or when they pass to the arterial side (foramen ovale, overpressure).</p>
<h3>Drowning</h3>
<p>Inhaled water prevents gas exchange: lack of oxygen. A "saved" victim can worsen several hours later: every drowning, even mild, is seen by a doctor.</p>`,
  memo: [["4 families", "Mechanical, biochemical, biophysical, environment."], ["Breathlessness", "Hypercapnia: effort, dense air, stress → vicious circle."], ["DCS", "Excessive supersaturation → bubbles → compression, obstruction, inflammation."], ["Spinal", "Legs, sphincters, weakness: absolute emergency."], ["Drowning", "Always medical advice, even if all is well."], ["Leader", "Stop, reassure, check, ascend, then RIFAP and DP."]],
  moniteur: ["Which structure does the jury expect for an accident question (mechanism, signs, action, prevention)?", "Which accident cases have we experienced at the club and what did we learn from them?"],
  quiz: [
    ["Breathlessness is first of all an excess of…", ["nitrogen", "CO₂ (hypercapnia)", "oxygen", "carbon monoxide"], "CO₂ builds up: breathing speeds up and becomes shallow, which eliminates it even less well."],
    ["Why does breathlessness sustain itself?", ["Dissolved nitrogen increases with effort", "Fast breathing mostly ventilates the dead space", "The regulator delivers less when you force", "Oxygen becomes toxic with effort"], "The air stays in the airways and the hose: CO₂ is poorly eliminated, the urge to breathe increases. You break the cycle by stopping effort and exhaling for a long time."],
    ["Carbon monoxide is dangerous because it…", ["causes narcosis like nitrogen", "takes the place of O₂ on haemoglobin", "forms bubbles in the venous blood", "blocks nitrogen elimination"], "It binds much more strongly than oxygen: the blood no longer carries enough O₂, and pressure makes it worse."],
    ["Signs in the legs and urinary disorders after a dive. Form of DCS?", ["Skin", "Spinal (neurological)", "Musculoskeletal", "Vestibular"], "The spinal cord is affected: absolute emergency, oxygen and evacuation to a chamber."],
    ["\"Silent bubbles\" are…", ["harmless arterial bubbles, eliminated on their own", "frequent venous bubbles, with no sign, filtered by the lungs", "bubbles that appear only after the stops", "bubbles that form in the regulator in cold water"], "They exist after many normal dives. The risk comes from their number or their passage to the arterial side."],
    ["Which is NOT a factor favouring DCS?", ["Dehydration", "Effort after the dive", "A slow ascent with a stop", "Cold"], "A slow ascent and a stop are precisely what protects."],
    ["A drowning victim is fine on leaving the water. What does the leader do?", ["Nothing more, they recovered well", "Asks for medical advice: they may worsen later", "Puts them to rest and lets them go home", "Gives them a drink and warms them up, that is all"], "Water in the lungs can cause delayed respiratory distress."],
    ["\"Biochemical\" accidents group together…", ["barotrauma", "gas toxicities", "DCS", "stings"], "Narcosis, hyperoxia, hypercapnia, CO: it is the chemistry of gases under pressure that is the problem."],
    ["At 38 m, a supervised diver no longer answers and stares at the bottom. The leader…", ["waits for them to recover, staying next to them", "takes them, ascends the dive group a few metres and observes", "ascends them alone to the surface without delay, leaving the dive group", "gives them their octopus and continues the dive"], "Probable narcosis: you ascend a little, the whole dive group, and assess. If it does not pass: end of the dive."],
    ["To answer an accident question in the exam, the expected structure?", ["Signs, then action to take", "Mechanism, signs, action to take, prevention", "Contributing factors and an example from experience", "Definition, causes and list of factors"], "Understanding the mechanism lets you deduce signs, action and prevention: that is what the jury checks."],
    ["Pulmonary hyperoxia appears rather…", ["with a very high, brief Pp O₂", "with a moderate Pp O₂ but for a long time", "at shallow depth on air", "with narcosis"], "Lorrain Smith effect: long oxygen therapy, technical dives. The neurological effect, by contrast, is rapid and at high Pp."],
    ["A patent foramen ovale increases the risk of DCS that is…", ["musculoskeletal", "neurological", "skin", "vestibular only"], "Venous bubbles can pass into the arteries to the brain or the spinal cord."],
    ["At the surface with a victim, the leader's priority?", ["Removing their mask", "Ensuring buoyancy and signalling distress", "Bringing the other divers back at once", "Giving them two rescue breaths"], "Victim and rescuer float, the boat is alerted; then towing, exit, RIFAP."],
    ["Preventing breathlessness in the dive group is mostly…", ["descending fast to enjoy the bottom", "avoiding effort, heading into the current, and stress", "inflating the BCDs a bit to kick less", "taking bigger cylinders for the margin"], "The leader adapts the pace, shelters from the current and watches everyone's breathing."],
    ["Inner-ear barotrauma is distinguished by…", ["a simple pain on the descent", "vertigo, tinnitus, hearing loss", "skin mottling", "bloody sputum"], "Signs close to vestibular DCS: when in doubt, oxygen and medical advice."],
    ["After an incident, the leader reports to the DP…", ["only if someone was injured", "always, even if all is well", "the next day", "only if the diver asks"], "The DP must know in order to monitor, adapt what follows and organise rescue if signs appear."]
  ]
});
