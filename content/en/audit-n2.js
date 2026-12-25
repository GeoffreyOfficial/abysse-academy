/* Abysse Academy · EN content · additions to the N2 courses (C.transAdd, same ids as the French audit). */
(function () {
const T = AA.content.transAdd;
T("pression", {
  approfondir: `<h3>Reading the pressure ratio at a glance</h3>
      <figure data-diagram="b-pression-rapport"></figure>
      <h3>Both ways: from depth to pressure, and back</h3>
      <p>Always subtract the atmosphere before converting to metres: <b>depth (m) = (abs. P − 1) × 10</b> at sea.</p>
      <div class="callout ex"><span class="eyebrow">Worked example · backwards</span>Your computer’s sensor reads 4.5 bar in total. Hydrostatic P = 4.5 − 1 = 3.5 bar, i.e. <b>35 m</b>. And 5.7 bar in total corresponds to 4.7 bar of water, so 47 m.</div>
      <h3>What your regulator really delivers</h3>
      <p>The 2nd stage delivers air at <b>ambient pressure</b>: at 20 m at sea, you breathe air at <b>3 bar absolute</b>, whatever the (high or intermediate) pressure upstream. That is why your body receives three times more molecules with each breath.</p>
      <div class="callout trap"><span class="eyebrow">Exam trap</span>To double the pressure felt at 10 m (2 bar), you must reach 4 bar, i.e. 30 m. Double the depth is not double the pressure.</div>`,
  memo: [["Round trip", "Depth → pressure: abs. P = 1 + depth/10. Pressure → depth: (abs. P − 1) × 10."]],
  quiz: [
    ["At 47 m at sea, what is the total pressure felt by the diver?", ["4.7 bar", "5.7 bar", "6.7 bar", "57 bar"], "Abs. P = 1 + 47/10 = 5.7 bar."],
    ["At sea, your computer’s sensor reads 4.5 bar in total. Where are you?", ["At 45 m", "At 25 m", "At 35 m", "At 40 m"], "Subtract the atmosphere: 4.5 − 1 = 3.5 bar of water, i.e. 35 m."],
    ["Between 15 m and 25 m at sea, the absolute pressure is multiplied by about…", ["× 1.67", "× 2", "× 1.5", "× 1.4"], "3.5 ÷ 2.5 = 1.4. You always compare absolute pressures."],
    ["Which of these statements about pressures is false?", ["At 20 m, the absolute pressure is double that of the surface", "At sea, water pressure increases by about 1 bar every 10 m", "Absolute pressure is the sum of the atmosphere and the water pressure", "A cylinder’s pressure gauge shows a relative pressure"], "At 20 m you have 3 bar absolute, i.e. × 3; doubling (× 2) is only true at 10 m."],
    ["1 bar is equivalent to…", ["1,000 Pa", "100,000 Pa", "10,000 Pa", "1,000,000 Pa"], "1 bar = 100,000 Pa = 1,000 hPa."],
    ["Strictly speaking, at sea, 1 bar of water pressure corresponds to a column of about…", ["10.3 m", "11 m", "9.7 m", "9 m"], "10 ÷ 1.03 ≈ 9.7 m. For calculations, we keep the convention 10 m = 1 bar."],
    ["What pressure is there in the air you breathe at 20 m, at sea?", ["2 bar", "1 bar", "8 to 10 bar (intermediate pressure)", "3 bar (absolute pressure)"], "The 2nd stage adjusts the air to ambient pressure: 1 + 20/10 = 3 bar."],
    ["To double the absolute pressure felt at 10 m, you must go down to…", ["30 m", "20 m", "40 m", "25 m"], "At 10 m: 2 bar. For 4 bar, you need 30 m."],
    ["Same depth of 20 m, at sea (atm. P 1 bar) or in a mountain lake (atm. P 0.8 bar): where is the bottom/surface pressure ratio the highest?", ["At sea, because salt water is heavier", "In the lake: 2.8 ÷ 0.8 = 3.5 against 3 at sea", "It is identical, 20 m of water weigh the same", "You cannot compare without the temperature"], "Sea ratio: 3/1 = 3; lake: 2.8/0.8 = 3.5. Hence the altitude procedures."]
  ]
});
T("mariotte", {
  approfondir: `<h3>One litre of air going down</h3>
      <figure data-diagram="b-mariotte-bulle"></figure>
      <h3>Three figures to be able to redo in your head</h3>
      <ul><li>A mask with 200 mL of air at the surface holds only <b>50 mL at 30 m</b> (÷ 4): that is mask squeeze, hence the breath through the nose.</li>
      <li>You breathe in 6 L at 10 m and go up holding your breath: <b>12 L</b> at the surface, far more than your lungs can hold. That is lung overpressure, and it happens even over a few metres.</li>
      <li>Two divers using 20 L/min who share one cylinder at 20 m use 2 × 20 × 3 = <b>120 L/min</b>.</li></ul>
      <div class="callout ex"><span class="eyebrow">Worked example · the stop</span>A 5 min stop at 3 m (absolute pressure 1.3 bar), surface consumption 20 L/min: 20 × 1.3 = 26 L/min, i.e. <b>130 L</b> for the stop. Low, but not zero: the reserve is there for that.</div>
      <div class="callout ex"><span class="eyebrow">Worked example · remaining pressure</span>A 15 L cylinder filled to 180 bar, 2,250 L used: 2,250 ÷ 15 = 150 bar used, <b>30 bar</b> left. Do not confuse pressure used with pressure remaining.</div>`,
  memo: [["Consumption", "For the same effort, consumption at depth = surface consumption × absolute pressure. Sharing air doubles the rate again."]],
  quiz: [
    ["A 12 L balloon at the surface is taken down to 30 m, with no leak. Its volume becomes…", ["4 L", "36 L", "3 L", "6 L"], "1 × 12 = 4 × V, so V = 3 L."],
    ["You breathe in fully 6 L at 10 m, then go up holding your breath. Theoretical volume at the surface?", ["6 L, the volume does not change", "3 L: the air is compressed on the way up", "9 L, i.e. +50 %", "12 L: more than the lungs’ capacity"], "2 × 6 = 1 × V, i.e. 12 L: the alveoli tear (lung overpressure)."],
    ["At 40 m, a diver who breathes 15 L/min at the surface uses what air flow from the cylinder?", ["75 L/min", "60 L/min", "600 L/min", "19 L/min"], "15 × 5 = 75 L/min."],
    ["12 L cylinder at 200 bar, reserve 50 bar, 20 L/min at the surface. Endurance at 30 m, rounded as in the exam?", ["23 min", "22 min", "30 min", "90 min"], "Available air 12 × 150 = 1,800 L; consumption 20 × 4 = 80 L/min; 1,800 ÷ 80 = 22.5, i.e. 22 min."],
    ["A 15 L cylinder is filled to 180 bar. You have used 2,250 L. Remaining pressure?", ["150 bar", "75 bar", "30 bar", "45 bar"], "2,250 ÷ 15 = 150 bar used; 180 − 150 = 30 bar."],
    ["At what depth is your consumption three times the surface one?", ["30 m", "10 m", "15 m", "20 m"], "× 3 for 3 bar absolute, i.e. 20 m."],
    ["Which of these statements about Boyle-Mariotte is false?", ["For the same effort, air consumption is the same at any depth", "A 12 L cylinder at 200 bar holds about 2,400 L of free air", "On the way down, the pressure increases and the volume of a gas decreases", "The air volume of a BCD doubles between 10 m and the surface"], "Consumption is multiplied by the absolute pressure: it increases with depth."],
    ["Your mask holds 200 mL of air at the surface. At 30 m, with no action, this volume is about…", ["67 mL", "50 mL", "100 mL", "800 mL"], "200 ÷ 4 = 50 mL: that is mask squeeze, hence the breath through the nose."],
    ["Two divers each using 20 L/min at the surface share a single cylinder at 20 m. Consumption on this cylinder?", ["40 L/min", "60 L/min", "120 L/min", "80 L/min"], "2 × 20 × 3 = 120 L/min: sharing air empties a cylinder very fast."],
    ["A 5 min stop at 3 m (absolute pressure 1.3 bar), surface consumption 20 L/min. Air used?", ["100 L", "300 L", "26 L", "130 L"], "20 × 1.3 = 26 L/min; × 5 min = 130 L."]
  ]
});
T("archimede", {
  approfondir: `<h3>The balance is unstable</h3>
      <figure data-diagram="b-archi-instable"></figure>
      <p>That is why you inflate and dump the BCD <b>in small touches</b>, and why a suit or a BCD of a few litres is enough to make you rise or sink.</p>
      <h3>What changes the buoyancy, and what does not</h3>
      <ul><li>A <b>rigid solid</b> (a solid block, an anchor) displaces the same volume at any depth: its buoyancy does not change.</li>
      <li>Only <b>gases</b> (lungs, BCD, neoprene) change volume with pressure, and so change buoyancy.</li>
      <li>3 L of air added to the BCD displace 3 L of sea water: <b>≈ 3 kg</b> more buoyancy, even though air weighs almost nothing.</li></ul>
      <div class="callout ex"><span class="eyebrow">Worked example · fresh water</span>An 80 kg diver for 82 L. In a lake: 82 − 80 = <b>2 kg</b> of weights. At sea: 82 × 1.03 = 84.5, so ≈ 4.5 kg.</div>
      <h3>Testing your weighting</h3>
      <p>At the surface, cylinder close to the reserve (≈ 50 bar), BCD empty, lungs half full: you must float with your <b>eyes at water level</b>. If you sink, you are over-weighted; if you come up to your shoulders, you are under-weighted and will struggle to hold your stop.</p>`,
  memo: [["Instability", "Deeper: the air is compressed, buoyancy drops, you get heavier, so you sink more. Small touches!"]],
  quiz: [
    ["A diver with equipment weighing 82 kg and occupying 80 L, at sea (density 1.03). Their apparent weight is…", ["−0.4 kg: they float very slightly", "+2 kg: they sink", "0 kg: perfectly balanced", "+0.4 kg: they sink slightly"], "Buoyancy 82.4 kg; apparent weight = 82 − 82.4 = −0.4 kg."],
    ["At the stop, cylinder almost empty, you have to fin downwards so as not to rise. Most likely?", ["Over-weighting", "Under-weighting: the cylinder has become 2 to 3 kg lighter", "Water that has become denser", "A suit more compressed than at the bottom"], "Weighting is checked with an almost empty cylinder: the air used has a mass (≈ 1.3 g/L)."],
    ["Balanced at 15 m, you go down 3 m without touching the BCD. What happens?", ["You stay balanced", "You become lighter and rise", "You become heavier and the descent speeds up", "Nothing: buoyancy only depends on the water"], "Boyle-Mariotte + Archimedes: deeper, less volume, less buoyancy, so even heavier. Hence the small BCD touches."],
    ["In a lake, an 80 kg equipped diver displaces 82 L of fresh water. What weighting do you add?", ["About 4.5 kg", "0 kg", "About 10 kg", "2 kg"], "Buoyancy 82 × 1 = 82 kg; weights = 82 − 80 = 2 kg."],
    ["Why must you never attach yourself to a load being raised by a lift bag?", ["It can run away to the surface with you", "The lift bag tears under the weight", "The load gets heavier as it rises", "The lift bag only rises if you pull it"], "The air expands on the way up (Boyle-Mariotte): you dump it and stay free to let go."],
    ["You inflate your BCD with 3 L of air at sea. Extra buoyancy?", ["≈ 0.3 kg", "≈ 3 kg", "≈ 30 kg", "None: air weighs almost nothing"], "3 L × 1.03 ≈ 3 kg more buoyancy."],
    ["A rigid 10 L object goes down from 10 m to 30 m at sea. Its Archimedes buoyancy…", ["doubles, like the absolute pressure", "is halved with depth", "stays ≈ 10.3 kg: volume unchanged", "triples, like the pressure at 20 m"], "Only gas volumes (BCD, lungs, suit) vary with pressure."],
    ["Weighting test at the surface (cylinder close to 50 bar, BCD empty, lungs half full). You should…", ["sink gently", "float with your shoulders out of the water", "stay motionless mid-water, 1 m under the surface", "float, eyes at water level"], "The right weighting lets you float with eyes at water level with an almost empty cylinder."]
  ]
});
T("dalton", {
  approfondir: `<h3>Partial pressures of air, from 0 to 60 m</h3>
      <div class="tbl"><table><thead><tr><th>Depth</th><th>Abs. P</th><th>O₂ pp (21 %)</th><th>N₂ pp (79 %)</th></tr></thead><tbody>
      <tr><td>0 m</td><td>1 bar</td><td>0.21 bar</td><td>0.79 bar</td></tr>
      <tr><td>20 m</td><td>3 bar</td><td>0.63 bar</td><td>2.4 bar</td></tr>
      <tr><td>30 m</td><td>4 bar</td><td>0.84 bar</td><td>3.2 bar</td></tr>
      <tr><td>40 m</td><td>5 bar</td><td>1.05 bar</td><td>3.95 bar</td></tr>
      <tr><td>60 m</td><td>7 bar</td><td>1.47 bar</td><td>5.5 bar</td></tr></tbody></table></div>
      <p>At 60 m the O₂ pp stays under 1.6 bar: it is not oxygen that limits you, it is narcosis. Hyperoxia on air only appears around 66 m.</p>
      <div class="callout ex"><span class="eyebrow">Worked example · depleted air</span>Air at 10 % O₂ gives, at the surface, O₂ pp = 1 × 0.10 = <b>0.1 bar</b>: below the hypoxia threshold (≈ 0.17 bar). Dalton’s law works both ways: a rich air is toxic at depth, a poor air is toxic even at the surface.</div>
      <div class="callout ex"><span class="eyebrow">Worked example · tissue with a 10 min half-time</span>After 1, 2, 3, 4 half-times (10, 20, 30, 40 min): 50 %, 75 %, <b>87.5 %</b>, 93.75 % loaded. A saturated tissue absorbs nothing more: staying longer adds no nitrogen, but will make desaturation longer.</div>
      <div class="callout trap"><span class="eyebrow">Exam trap</span>The percentage of a gas in air never changes with depth (21 % / 79 %). What is multiplied is the partial pressure.</div>`,
  memo: [["Two toxicities of O₂", "Paul Bert: high pp, short term, nervous. Lorrain Smith: duration, lungs."]],
  quiz: [
    ["At 25 m on air, what is the nitrogen partial pressure?", ["2.8 bar", "3.5 bar", "0.74 bar", "2.0 bar"], "Abs. P = 3.5 bar; N₂ pp = 3.5 × 0.79 ≈ 2.8 bar."],
    ["On air, the N₂ pp reaches 3.2 bar at about…", ["20 m", "30 m", "40 m", "10 m"], "4 × 0.79 ≈ 3.2 bar, i.e. 4 bar absolute, 30 m."],
    ["In air depleted to 10 % O₂, the O₂ pp at the surface is…", ["0.21 bar, like normal air", "1 bar, the atmospheric pressure", "0.1 bar, below the hypoxia threshold", "0.01 bar, barely breathable"], "pp = abs. P × % = 1 × 0.10 = 0.1 bar, below 0.17 bar: hypoxia."],
    ["A tissue with a 10 min half-time, at equilibrium at the surface, stays 30 min at 30 m on air (N₂ Pp of 3.2 bar). What share of the way to saturation at that depth has it covered?", ["75 %", "93.75 %", "100 %", "87.5 %"], "3 half-times: 50 + 25 + 12.5 = 87.5 %."],
    ["A tissue is saturated with nitrogen at 30 m. If you stay 10 more minutes at the same depth, it…", ["absorbs no more nitrogen", "becomes supersaturated", "still absorbs half of the gap", "gives nitrogen back"], "Saturated = in balance with the ambient N₂ pp: staying longer adds nothing, but desaturation will be long."],
    ["At 60 m on air, the O₂ pp is about…", ["1.26 bar", "1.5 bar", "1.6 bar", "2.1 bar"], "7 × 0.21 ≈ 1.47 bar, but at 60 m narcosis is already severe."],
    ["Which oxygen toxicity occurs after a long exposure to a moderate O₂ pp?", ["Nervous toxicity (Paul Bert effect)", "Oxygen narcosis", "Lung toxicity (Lorrain Smith effect)", "The Joule-Thomson effect"], "Paul Bert: high pressure, short term, nervous; Lorrain Smith: duration, lungs."],
    ["Which of these statements about the gases in air is false?", ["At 30 m, the O₂ pp of air is 4 times higher than at the surface", "The proportion of nitrogen in air stays 79 % at any depth", "The partial pressure of a gas = absolute pressure × percentage", "At 30 m, air contains 4 times more oxygen in percentage than at the surface"], "The percentage does not move; it is the partial pressure that is multiplied."],
    ["Why is hyperoxia unlikely on air within the N2 range?", ["It is only reached around 66 m", "Oxygen becomes inactive under pressure", "The regulator filters excess oxygen", "The suit protects the lungs"], "1.6 ÷ 0.21 ≈ 7.6 bar absolute, i.e. 66 m, beyond the N2 range."]
  ]
});
T("physio", {
  approfondir: `<h3>Breathing efficiently</h3>
      <p>With each breath, part of the air stays in the airways (trachea, bronchi): this is the <b>dead space</b>, which exchanges nothing with the blood. Breathing with small, quick breaths mostly renews this air, not that of the alveoli. It is better to breathe <b>deeply and slowly</b>, with a complete exhalation.</p>
      <h3>Why you feel like urinating while diving</h3>
      <p>Immersion pushes blood towards the chest: the body eliminates water (<b>immersion diuresis</b>). Result: possible dehydration, one of the DCS factors. You drink water before and after the dive.</p>
      <h3>The lung filter</h3>
      <p>The small bubbles formed after the dive circulate in the veins and are normally <b>stopped in the lung capillaries</b>, then evacuated on exhalation. A patent foramen ovale lets some of them bypass this filter.</p>
      <h3>After a maximal exhalation</h3>
      <p>There is always about 1 to 1.5 L of air left: the residual volume. On the way down, the eardrum is <b>pushed towards the middle ear</b> until air has been passed through the Eustachian tube.</p>
      <div class="callout trap"><span class="eyebrow">Exam trap</span>A strong Valsalva on the way up: never. If dizziness appears on the ascent, you stop, stabilise yourself and go back down a little if needed.</div>`,
  memo: [["Dead space", "Breathe deeply and slowly: fresh air must reach the alveoli."]],
  quiz: [
    ["Where are the small venous bubbles formed after the dive normally stopped?", ["In the liver, which filters the blood", "In the lung capillaries", "In the kidneys, with the waste", "In the left heart"], "The lung filter stops venous bubbles; a PFO lets them bypass it."],
    ["After a maximal exhalation, what remains in your lungs?", ["no air: the lungs are emptied", "4 to 5 L, the vital capacity", "1 to 1.5 L (the residual volume)", "0.5 L, the tidal volume"], "The residual volume always stays in the lungs."],
    ["On the way down, without equalising your ears, the eardrum is…", ["bulging outwards", "unchanged: the tube opens by itself", "torn immediately at 2 m", "pushed towards the middle ear"], "Outside pressure is higher: the eardrum is pushed inwards; you equalise early."],
    ["Sudden dizziness on the ascent: one ear equalises less well than the other. What do you do?", ["You stop, stabilise yourself, go back down a little", "You speed up the ascent so it passes", "You do a vigorous Valsalva", "You close your eyes and carry on"], "Alternobaric vertigo: stabilise, hold on to your buddy or the mooring line, go back down if needed."],
    ["What distinguishes the Frenzel from the Valsalva?", ["It is done by blowing harder, nose pinched", "The tongue pushes the air towards the nose, glottis closed", "It is performed on the ascent", "It consists of swallowing, nose pinched"], "The Frenzel is gentler: it does not rely on the breathing muscles."],
    ["Why avoid a fizzy drink just before the dive?", ["It lowers the CO₂ in the blood", "It blocks the Eustachian tubes", "Digestive gases expand on the way up", "It makes nitrogen more soluble"], "Boyle-Mariotte again: stomach and intestinal gases swell on the way up."],
    ["Why do you often feel like urinating during a dive?", ["Dissolved nitrogen irritates the bladder wall", "Water pressure squeezes the bladder", "The sea’s salt water makes you urinate", "Immersion pushes blood back towards the chest"], "This immersion diuresis encourages dehydration, a DCS factor: drink before and after."],
    ["Breathing with small quick breaths is inefficient because…", ["fresh air stays in the dead space", "the alveoli stick together", "the CO₂ in the blood is too low", "oxygen no longer passes into the blood"], "Breathing deeply and slowly renews the air in the alveoli; it is the remedy for breathlessness."]
  ]
});
T("accidents", {
  approfondir: `<h3>Immersion pulmonary oedema</h3>
      <p>Cold water, effort, sometimes in a middle-aged or hypertensive diver: unusual breathlessness, cough, <b>frothy or pink spit</b>, tightness. Fluid passes into the alveoli. The diver is taken out of the water, sitting, on <b>oxygen</b>, and the alert is raised. It is an immersion accident (cold, effort), not a decompression one, even though the first actions are the same.</p>
      <h3>What helps or worsens things after the dive</h3>
      <ul><li><b>Helps</b>: resting, drinking water, staying calm, monitoring your condition.</li>
      <li><b>Worsens</b>: intense effort, deep freediving, flying or going to the mountains too soon, alcohol (dehydration).</li></ul>
      <h3>Why pure oxygen</h3>
      <p>It replaces the nitrogen of the air with oxygen: the nitrogen elimination gradient increases and the tissues are better oxygenated. It does not dissolve the bubbles at once and does not replace the chamber, hence the immediate alert.</p>
      <h3>Toothache, sinuses, nosebleed</h3>
      <p>A tooth that hurts on the way up often betrays an air bubble under a filling or a cavity. A painful forehead with a nosebleed points to the <b>sinuses</b>. Narcosis, for its part, is a toxic accident (Dalton), DCS a biophysical accident (Henry) and barotraumas mechanical accidents (Boyle-Mariotte).</p>
      <h3>A diver who is shivering</h3>
      <p>You take them out of the wind, dry them, cover them, give them a hot sweet drink, no alcohol. You avoid vigorous rubbing and a scalding shower.</p>
      <div class="callout check"><span class="eyebrow">To validate with your instructor</span>Your club’s protocol (oxygen, drink, monitoring) and whether aspirin may be used.</div>`,
  memo: [["Three families", "Mechanical (Boyle-Mariotte), toxic (Dalton), biophysical (Henry)."]],
  quiz: [
    ["Water at 12 °C, intense effort, 55-year-old diver: tightness, cough and pink frothy spit, normal ascent. Hypothesis?", ["Narcosis, linked to the N₂ pp", "Immersion pulmonary oedema", "Skin DCS, the “itching” type", "Mask squeeze on the way down"], "Cold, effort and immersion can push fluid into the alveoli: oxygen and alert."],
    ["Out of the water, a diver is shivering. First action?", ["Rub them hard and offer them alcohol", "Put them under a scalding shower", "Dry them, cover them and give them a hot sweet drink", "Leave them in a wet suit in the wind"], "You limit losses (dry, cover) before warming up gently."],
    ["Sharp toothache during the ascent. Most likely cause?", ["Barotraumatic otitis, on the way down", "Mild narcosis at shallow depth", "A mask strapped too tight", "An air bubble trapped under a filling"], "Trapped air expands on the way up (Boyle-Mariotte): keep dental care up to date."],
    ["Which habit after the dive limits the risk of DCS?", ["Resting, hydrating and avoiding any intense effort", "Exercising to eliminate nitrogen", "Flying home right away", "Drinking alcohol to warm up"], "Rest, water, no effort, no freediving or flying too soon."],
    ["When can the signs of DCS appear?", ["During the ascent, then nothing afterwards", "Most often within the hour, sometimes up to 24 h", "Not after leaving the water, whatever the sign", "The next morning, after a night’s rest"], "Any sign after a dive is suspect, even a late one."],
    ["Why does breathing pure oxygen help in case of DCS?", ["It dissolves all the bubbles in a few seconds", "It lets you get back in the water for a stop", "It speeds up nitrogen elimination and oxygenates the tissues", "It calms the pain like a painkiller"], "Oxygen reduces the nitrogen breathed in, so it increases the elimination gradient."],
    ["Which family does narcosis belong to, and which law explains it?", ["Biophysical accident, Henry’s law", "Mechanical accident, Boyle-Mariotte’s law", "Mechanical accident, Archimedes’ principle", "Toxic accident, Dalton’s law (N₂ pp)"], "N₂ pp too high: toxic effect (Dalton)."],
    ["Can lung overpressure happen when going up only 2 m?", ["Yes, from a few metres, by holding the exhalation", "No, at least 10 m is needed", "No, you must exceed 20 m depth", "If the cylinder is still full"], "Between 2 m and the surface the pressure goes from 1.2 to 1 bar: the volume increases by ≈ 20 % if you hold your breath."],
    ["Back from a dive, blood runs from your nose and your forehead hurts. Most likely?", ["Lung overpressure", "Sinus barotrauma", "Vestibular DCS", "Stomach barotrauma"], "Forehead pain and nosebleed: sinuses. You do not dive with a cold."],
    ["Which is a mistake when DCS is suspected?", ["Putting them on oxygen", "Alerting the emergency services", "Sending them back to 3 m to do a stop again", "Noting the time and the dive parameters"], "A victim is never put back in the water: oxygen, alert, monitoring."]
  ]
});
T("deco", {
  approfondir: `<h3>Successive dive, step by step</h3>
      <figure data-diagram="b-deco-successive"></figure>
      <h3>Reading the duration and the depth without mistakes</h3>
      <ul><li><b>Dive duration</b>: from leaving the surface to leaving the bottom, without the stops. Example: leaving the surface at 10:00, leaving the bottom at 10:32: <b>32 min</b>.</li>
      <li><b>Exact depth</b>: if you are at exactly 20 m, you read the 20 m line; you only move to the next line if the depth is exceeded. Never interpolate.</li>
      <li><b>The longer the surface interval</b>, the more the residual nitrogen and the penalty decrease. Beyond 12 h, it is a simple dive.</li></ul>
      <div class="callout ex"><span class="eyebrow">Fictional example · DTR</span>Bottom → 6 m: 2 min; stop at 6 m: 2 min; 6 → 3 m: 0.5 min; stop at 3 m: 5 min; 3 m → surface: 0.5 min. DTR = 2 + 2 + 0.5 + 5 + 0.5 = <b>10 min</b>. Values made up for the method: use your official table.</div>
      <h3>Why 6 m/min near the surface</h3>
      <p>Between 10 m and the surface the pressure is divided by 2: it is the greatest relative change, so the gentlest ascent.</p>
      <h3>Safety stop</h3>
      <p>Even with no stop required, you stop for a few minutes at around 3 to 5 m. It is a margin, not a table obligation.</p>
      <div class="callout check"><span class="eyebrow">To validate with your instructor</span>The procedure after a fast ascent when you have been at the surface for more than 3 minutes (no re-immersion, warn the DP, monitoring, no further dive): to be confirmed against your club’s table and instructions.</div>`,
  memo: [["Dive duration", "Surface → leaving the bottom. The stops do not count."]],
  quiz: [
    ["Leaving the surface at 10:00, leaving the bottom at 10:32, out of the water at 10:50 (stops included). Which dive duration do you read in the table?", ["50 min, ascent and stops included", "18 min, the length of the ascent", "40 min, a column that always exists", "32 min, rounded up to the next column"], "Duration = from the surface to leaving the bottom: 32 min."],
    ["You went down to exactly 20 m. Which line of the table do you read?", ["The 20 m line", "The 25 m line", "The 15 m line", "An intermediate line at 22 m"], "The exact value is read as is; you only round when it is absent."],
    ["Two dives on the same morning are separated by 25 min at the surface. How do you treat them?", ["Consecutive dive: maximum depth, durations added", "Successive dive: group letter, interval, penalty", "Two simple dives", "A single dive, with the duration of the second one only"], "An interval between 15 min and 12 h: successive dive."],
    ["Two dives are separated by 14 h. The second is treated as…", ["a successive dive with the morning’s letter", "a consecutive dive", "a simple dive, with no residual nitrogen", "a successive dive with a flat penalty"], "More than 12 h: simple dive."],
    ["If the surface interval increases, the residual nitrogen and the penalty…", ["increase", "stay the same", "double every hour", "decrease"], "The longer you wait, the less nitrogen is left, so the smaller the penalty."],
    ["Successive dive with the table: what is the right sequence of operations?", ["Letter + interval, residual nitrogen, penalty, fictitious duration, stops", "Penalty, letter, interval, stops, fictitious duration", "Fictitious duration, residual nitrogen, letter, interval, stops", "Stops, penalty, letter, interval, residual nitrogen"], "Morning letter, interval, residual nitrogen, penalty, fictitious duration (actual + penalty), stops."],
    ["Your table requires no stop. What do you do at the end of the dive?", ["You speed up the ascent to save time", "A safety stop of a few minutes at around 3 to 5 m", "You stay at the bottom as long as there is air", "Nothing: the table removes the need for any precaution"], "The safety stop is a margin, not a table obligation."],
    ["Fast ascent with no signs at all; you have been at the surface for more than 3 minutes. What do you do?", ["You go back down to mid-depth for 5 min", "You dive again with another computer", "No re-immersion: warn the DP and monitor", "You say nothing, you have no signs"], "Beyond 3 min, the re-immersion procedure no longer applies (validate with your instructor)."],
    ["Fictional values: bottom → 6 m: 2 min; stop at 6 m: 2 min; 6 → 3 m: 0.5 min; stop at 3 m: 5 min; 3 m → surface: 0.5 min. DTR?", ["7 min", "9.5 min", "12 min", "10 min"], "DTR = all the ascents + all the stops. Values made up for the method."],
    ["Why do you ascend more slowly (6 m/min) over the last metres than from the bottom to the first stop?", ["That is where the pressure ratio is the greatest", "To save the cylinder’s air", "Because visibility is better there", "Because the BCD is heavier to dump there"], "Between 10 m and the surface the pressure is divided by 2: the greatest relative change, so the gentlest ascent."]
  ]
});
T("materiel", {
  approfondir: `<h3>Cylinder markings and checks</h3>
      <p>The <b>test pressure</b> engraved on the shoulder is higher than the working pressure: it is the pressure of the test, not of the filling. A cylinder whose re-test or visual inspection date is overdue is not filled and not used until it has been checked.</p>
      <h3>Small failures, good reflexes</h3>
      <ul><li><b>BCD that keeps inflating</b>: you disconnect the inflator hose and dump; you do not hold your breath.</li>
      <li><b>Dumping the BCD on the ascent</b>: head up, inflator raised, because the air rises to the highest point.</li>
      <li><b>Rinsing</b>: you do not press the 2nd stage button until the regulator is pressurised, otherwise water gets into the circuit.</li>
      <li><b>Very cold water</b>: you avoid letting the regulator breathe for long out of the water, because the expansion of dry air already cools the mechanism.</li></ul>
      <h3>The octopus and the weights</h3>
      <p>The octopus sits in the <b>chin-to-chest</b> triangle, visible. The weights are released <b>with one hand</b>, with no other strap in the way. A wetsuit insulates thanks to the gas bubbles in the neoprene and the thin layer of water it holds, but neoprene is crushed at depth.</p>
      <div class="callout check"><span class="eyebrow">To validate with your instructor</span>Visual inspection and re-test frequencies, autonomy equipment required by your club.</div>`,
  memo: [["Octopus", "In the chin-to-chest triangle. Weights released with one hand."]],
  quiz: [
    ["The test pressure engraved on a cylinder is…", ["equal to the working pressure", "higher than the working pressure", "lower than the working pressure", "the cylinder’s current pressure"], "The cylinder is tested above its working pressure."],
    ["The filler hands you a cylinder whose re-test date is overdue. You…", ["take it: only the visual inspection matters", "take it and have it filled to under 150 bar", "refuse it: neither filled nor used before inspection", "take it if it looks new"], "Inspection deadlines are mandatory (frequencies to be validated with your instructor)."],
    ["The BCD keeps inflating at 15 m (inflator stuck). First action?", ["You fin downwards until it stops", "You hold your breath to weigh more", "You close the cylinder valve", "You disconnect the inflator hose and dump"], "Disconnecting cuts the supply; you dump and control the ascent."],
    ["A neoprene suit protects from the cold mainly because…", ["it traps insulating gas bubbles", "it is completely watertight and cold-proof", "it produces heat for the body", "it reflects the sun like a mirror"], "Neoprene insulates thanks to its bubbles; it is crushed at depth and insulates less."],
    ["Where should the octopus be?", ["Stowed in a BCD pocket", "In the chin-to-chest triangle", "Hooked on the back of the BCD", "Wrapped around the cylinder valve"], "It must be spotted at first glance by the buddy."],
    ["Why must you not press the 2nd stage purge button during rinsing out of pressure?", ["It jams in the open position", "It raises the cylinder pressure", "Water seeps up to the 1st stage", "The rinsing becomes ineffective"], "An unpressurised regulator stays closed: you do not open it."],
    ["Why do you avoid letting your regulator breathe for long out of the water before a dive at 5 °C?", ["It empties a lot of air from the cylinder too fast", "Humidity gets into the cylinder and corrodes it", "It distorts the pressure gauge reading", "It starts cooling before immersion"], "Joule-Thomson: expansion cools; you limit continuous flows before immersion."],
    ["Which position lets you dump the air from your BCD on the ascent?", ["Head up, inflator raised", "Head down", "Face down, arms along the body", "On your back, knees bent"], "Air rises to the highest point of the BCD: the dump must be there."],
    ["The weights must be able to be released…", ["with the help of your buddy", "with one hand, with no other strap in the way", "after first taking off your BCD", "once at the surface"], "A belt is put on last and released with one hand."]
  ]
});
T("regles", {
  approfondir: `<h3>Who decides, who can stop</h3>
      <ul><li>The <b>DP</b> has the last word: if they cancel the outing or change your parameters, you stick to it, even if you feel ready.</li>
      <li>Any member of an autonomous dive group can stop the dive at any time; the whole group goes up.</li>
      <li>The N2 dives in a <b>dive group</b>, never alone: in PA20 autonomy, the limit is 20 m; deeper, you need a guide.</li></ul>
      <h3>What the safety sheet is for</h3>
      <p>It records the dive groups, their parameters and the <b>entry and exit times</b> so that you know who is in the water and can trigger the rescue if someone is late.</p>
      <h3>Papers, insurance, health</h3>
      <ul><li>The licence brings <b>third-party liability</b> insurance (damage caused to others); a complementary individual accident insurance is advised for your own injuries.</li>
      <li>The N2 certification is acquired for good; the licence and the medical certificate are renewed.</li>
      <li>New medication, illness, fatigue: you ask a doctor’s opinion before diving.</li>
      <li>If a club instruction is stricter than the regulatory minimum, the stricter one applies.</li></ul>
      <div class="callout check"><span class="eyebrow">To validate with your instructor</span>Autonomy and supervised depths, validity period of the medical certificate, required equipment: text in force this season.</div>`,
  memo: [["Golden rule", "Apply the strictest rule between the text, the FFESSM and the club."]],
  quiz: [
    ["What is it advised to take out in addition to the licence’s third-party liability?", ["Nothing: the licence covers any bodily injury", "Insurance for the club’s equipment", "A complementary individual accident insurance", "Travel cancellation insurance only"], "The licence brings liability cover; an individual accident insurance is advised."],
    ["Conditions worsen and the DP cancels the outing while you are PA20 and ready. You…", ["dive autonomously elsewhere on the site", "argue as a group until they give in", "dive if your buddy agrees", "respect their decision: they have the last word"], "The DP organises, composes the groups and can cancel."],
    ["Why are the entry and exit times noted on the safety sheet?", ["To know who is in the water and trigger the rescue", "To calculate each dive group’s air consumption", "To choose the next site", "To set the depth of the dive groups"], "The sheet lets you follow the dive groups live."],
    ["A member of your autonomous dive group signals to go up. Who can stop the dive?", ["The highest-ranked in the group, alone", "Any member, at any time", "The DP, from the boat, by radio", "No one before the turn-around pressure"], "A single problem is enough to end the dive for everyone."],
    ["You are an N2 in a group of 2 autonomous divers and you want to go down to 25 m without a guide. Possible?", ["Yes, down to 40 m between two autonomous N2s", "Yes, if the computer requires no stop", "No: PA20 stops at 20 m; deeper, supervised", "Yes, if the DP gives verbal agreement"], "PA20 = 20 m; PE40 = 40 m with a guide (to be confirmed with your instructor)."],
    ["Can an N2 dive alone with their PA20?", ["Yes, if they warn the DP", "Yes, down to 10 m", "Yes, with a lift bag", "No: always in a dive group"], "Autonomy is group autonomy."],
    ["A club instruction is stricter than the Sports Code’s minimum rule. You…", ["apply the club’s, the strictest", "apply only the legal minimum", "choose the most flexible rule", "follow the average of the two"], "The most restrictive rule applies."],
    ["Which of these is not renewed every year?", ["The licence", "The Level 2 certification, acquired", "The medical certificate", "The complementary insurance"], "The certification is acquired; the licence and certificate are renewed."],
    ["You take a new medication on the morning of a dive. You…", ["dive if the leaflet does not mention diving", "ask your buddy", "ask a doctor’s opinion before diving", "wait until you feel unwell"], "Medication, fatigue, illness: medical advice first."]
  ]
});
T("pa20", {
  approfondir: `<h3>Calculating the turn-around for several divers</h3>
      <figure data-diagram="b-pa20-demitour"></figure>
      <h3>Finding your way: the return heading</h3>
      <p>The return heading is the outward heading <b>± 180°</b>. Out on 300°, back on 300 − 180 = <b>120°</b>. Out on 90°, back on 270°.</p>
      <h3>Consuming as a pair</h3>
      <div class="callout ex"><span class="eyebrow">Worked example · air for two</span>A 12 L cylinder, two divers at 20 L/min at an average pressure of 2.5 bar: 2 × 20 × 2.5 = 100 L/min, i.e. 100 ÷ 12 ≈ <b>8.3 bar per minute</b>. A single diver would use only ≈ 4.2.</div>
      <div class="callout ex"><span class="eyebrow">Worked example · a buddy’s consumption</span>Your buddy breathes 30 L/min at the surface: at 20 m they use 30 × 3 = 90 L/min. With 1,800 L usable, they last 1,800 ÷ 90 = <b>20 min</b>.</div>
      <h3>A few dive group decisions</h3>
      <ul><li><b>Lost your buddy, at the surface without seeing them</b>: you inflate the BCD, signal to the boat, wait at the surface, you do not go back down.</li>
      <li><b>A team member is cold</b>, even with plenty of air: the dive ends, the first criterion reached decides.</li>
      <li><b>A buddy wants to exceed the DP’s limit</b>: you refuse, the DP’s limit prevails.</li>
      <li><b>Surface marker buoy for the stop</b>: you are stabilised, reel free, not attached to it.</li></ul>`,
  memo: [["Turn-around", "Calculated on the diver with the least air: (start − reserve) ÷ 2."]],
  quiz: [
    ["A starts at 200 bar and B at 170 bar, with 50 bar of reserve. Where does B call the return (half of the available air)?", ["125 bar", "85 bar", "60 bar", "110 bar"], "(170 − 50) ÷ 2 = 60 bar to use; 170 − 60 = 110 bar."],
    ["Your buddy uses 30 L/min at the surface. 12 L cylinder at 200 bar, reserve 50 bar. Endurance at 20 m?", ["20 min", "30 min", "40 min", "13 min"], "1,800 ÷ (30 × 3) = 20 min."],
    ["Outward heading 300° on the compass. Which heading to retrace your steps?", ["60°", "120°", "210°", "300°"], "300 − 180 = 120°."],
    ["After losing your buddy, you are at the surface and cannot see them. What do you do?", ["You go back down to look for them at the same depth", "You swim off without signalling", "You signal to the boat and wait at the surface", "You take off your mask to see them better in the distance"], "Usual principle: brief search, normal ascent, meet up at the surface."],
    ["At 20 m, your buddy wants to go down to 24 m to see a wreck. What do you do?", ["You follow them, 4 more metres changes nothing", "You follow them if the computer requires no stop", "You let them go down alone", "You refuse: the DP’s limit prevails, and you tell them so"], "The DP’s limit, the PA20 limit."],
    ["Two divers at 20 L/min share a 12 L cylinder at an average pressure of 2.5 bar. Consumption in bar per minute?", ["≈ 8.3 bar/min", "≈ 4.2 bar/min", "≈ 6.7 bar/min", "≈ 100 bar/min"], "2 × 20 × 2.5 = 100 L/min; 100 ÷ 12 ≈ 8.3 bar/min."],
    ["A team member’s teeth are chattering but they still have 100 bar. What does the dive group decide?", ["Carry on until the half-pressure", "End the dive: one person’s discomfort is enough", "Carry on, they will warm up by finning", "Let them go up alone"], "Cold, fatigue, stress: everyone goes up."],
    ["You launch your surface marker buoy for the stop. Which action is correct?", ["Attach yourself to the line to hold your stop", "Inflate it while ascending without stabilising", "Be stabilised, reel free, not attached to it", "Launch it at the end of the stop"], "Stabilised, reel free, not attached."]
  ]
});
T("environnement", {
  approfondir: `<h3>Thermocline, tide, swell: deciding with the weather</h3>
      <ul><li><b>Thermocline</b>: when crossing it, the temperature drops sharply. Cold makes you use more air and encourages breathlessness: you watch your gauge and your buddy.</li>
      <li><b>Slack water</b>: on a site with current, you dive at slack water (high or low tide), when the current is at its minimum.</li>
      <li><b>Coefficient</b>: a high coefficient (for example 105) means a large tidal range and stronger currents.</li>
      <li><b>Swell and orientation</b>: with equal wind and swell, you choose the sheltered site rather than the exposed one.</li></ul>
      <div class="callout ex"><span class="eyebrow">Worked example · twelfths</span>Tidal range of 9 m. After 2 h of rising tide: (1 + 2) ÷ 12 × 9 = <b>2.25 m</b>. The sea does not rise by 1/3 in 2 h: the 3rd hour is the fastest.</div>
      <h3>Why water cools you more than air</h3>
      <p>Water removes body heat much faster than air at the same temperature: you get cold even in a “good” water.</p>
      <h3>Jellyfish stings</h3>
      <p>You rinse with sea water without rubbing, remove the filaments without rubbing them, you do not use fresh water, and you ask for medical advice if the pain or the reaction persists.</p>
      <div class="callout check"><span class="eyebrow">To validate with your instructor</span>The first-aid action after a jellyfish sting, adapted to the fauna of your region.</div>`,
  memo: [["Slack water", "Minimum current around high and low tide: the right time to dive a site with current."]],
  quiz: [
    ["You cross a thermocline at 15 m: the water is 8 °C colder. Which adaptation is the most useful?", ["Inflate the BCD: cold water is denser", "Take off your hood to hear better", "Go down faster to cross the layer", "Watch your air: cold makes you use more"], "Cold = consumption and breathlessness up, and more DCS risk: you check your air and your buddy."],
    ["South-west swell, force 4 wind. Two sites: one exposed to the south-west, the other sheltered. The DP chooses…", ["The site sheltered from the swell", "The exposed site: underwater, swell does not matter", "The exposed site: more marine life", "Neither: swell does not count"], "The DP reads the wind, the swell and the site’s orientation."],
    ["Tidal range of 9 m. After 2 hours of rising tide, the sea has risen by…", ["3 m", "2.25 m", "1.5 m", "4.5 m"], "(1 + 2) ÷ 12 × 9 = 2.25 m."],
    ["Why dive at slack water on a site with current?", ["The water is clearer at high tide only", "The pressure is lower", "The current is at its minimum around high or low tide", "Fish do not move"], "Strong currents in the 3rd and 4th hours, weak at slack water."],
    ["A tide coefficient of 105 means…", ["A calmer sea and a small tidal range", "Warmer water", "A tide that does not change", "A large tidal range and stronger currents"], "Coefficient from 20 to 120: the higher it is, the bigger the tidal range."],
    ["After contact with a jellyfish, you rinse with…", ["Sea water, without rubbing", "Fresh water, rubbing", "90° alcohol", "Sand that you rub on"], "Sea water, remove the filaments without rubbing, medical advice (to validate with your instructor)."],
    ["Botanically, posidonia is…", ["A brown alga of sandy bottoms", "A protected flowering plant", "A sponge attached to the rocks", "A Mediterranean red coral"], "It shelters the fry and stabilises the seabed."],
    ["Why does water at 20 °C cool you much more than air at 20 °C?", ["Sea water is colder than its displayed temperature", "The pressure on the skin drives heat out", "Water removes heat much faster than air", "The suit is ineffective underwater"], "About twenty times faster: you get cold even in a “good” water."]
  ]
});
T("n2-ordi", {
  approfondir: `<h3>The screen words that trip you up</h3>
      <ul><li><b>Ceiling</b>: the depth above which you must not go up until the stop is finished. At 4 m with a ceiling at 6 m, you go back down to 6 m.</li>
      <li><b>Gauge mode</b>: the computer no longer calculates decompression, it is a depth gauge and timer. You then manage with tables.</li>
      <li><b>Fresh water or sea water</b>: it measures a pressure. In a lake with a “sea water” setting, it shows a slightly smaller depth than the real one (≈ 3 %).</li>
      <li><b>Altitude</b>: if you forget altitude mode, it underestimates the decompression to do.</li></ul>
      <h3>Before and over several days</h3>
      <ul><li>Low battery at the briefing: you recharge or swap it, otherwise a backup and the DP warned; switched off, it loses the memory of your nitrogen.</li>
      <li>Several days of deep dives: you increase caution (conservatism factor, shallower depth, a rest day).</li>
      <li>Computers often ask for an ascent slower than 17 m/min: their model is more cautious. You follow yours.</li>
      <li>You do the deep part first: a descending profile limits the nitrogen absorbed.</li></ul>`,
  memo: [["Ceiling", "Depth below which you stay until the stop is finished."]],
  quiz: [
    ["Your computer requires a stop at 6 m; by mistake you went up to 4 m. What do you do?", ["You stay at 4 m, closer to the surface is better", "You rush to the surface to save time", "You switch off the alarm", "You go back down to 6 m and carry on the stop"], "Respect the ceiling and the duration."],
    ["At a mountain lake, you forget altitude mode. Consequence?", ["It underestimates the decompression to do", "It overestimates: you will be more cautious", "It refuses to start", "The displayed depth is offset by 3 m"], "Set the altitude before the dive."],
    ["At the briefing, your computer shows “low battery”. What do you do?", ["You dive: there is enough for one dive", "You recharge it, otherwise a backup", "You switch it off to save the battery", "You lend it to your buddy who forgot theirs"], "Battery, time and settings are checked beforehand."],
    ["Why do you start with the deep part, then come up in stages?", ["To save the cylinder’s air at the bottom", "So the computer forgets the beginning", "A descending profile limits the nitrogen absorbed", "To see better at the start"], "Avoid reverse profiles and yo-yos."],
    ["What does “ceiling 3 m” mean on your screen?", ["You can go up to 3 m whenever you like", "The maximum authorised depth is 3 m", "The ascent speed is 3 m/min", "You do not go up above 3 m"], "Ceiling = the depth above which you do not go up."],
    ["Why do computers often require an ascent slower than 17 m/min?", ["Their model is more cautious", "Their sensor is less accurate", "The MN90 table requires it", "To save the battery"], "Follow your computer’s speed."],
    ["Third day of deep dives. You…", ["Keep the same parameters: the computer corrects everything", "increase caution: factor, or shallower dives and rest", "Dive deeper: you are acclimatised", "Switch off the alarm"], "Repeated dives: caution increases."],
    ["You dive in a lake with a computer set to sea water. Your real depth is…", ["Less than the device shows", "Strictly equal to the display", "A little greater than the display (≈ 3 %)", "20 % greater than the display"], "It measures pressure; set fresh water/sea water."],
    ["In “gauge” mode (depth gauge), your computer…", ["Calculates with a more cautious decompression model", "Automatically adds a 3 min stop to each dive", "Only records your air consumption and your duration", "No longer calculates decompression: a simple depth gauge"], "Gauge mode: you manage decompression with tables."]
  ]
});
})();
