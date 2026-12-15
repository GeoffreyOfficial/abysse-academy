/* Abysse Academy · EN content · N2 world (2/3). */
AA.content.trans("archimede", {
  title: "Archimedes",
  sub: "Buoyancy, weighting, lifting",
  essentiel: `<p>Any body immersed in a liquid receives an <b>upward vertical thrust</b> equal to the <b>weight of the volume of liquid displaced</b>.</p>
<div class="formula">Apparent weight = Real weight − Archimedes' thrust<br>Thrust (kg) = Volume (L) × water density (1 for fresh water, ≈ 1.03 for sea water)</div>
<ul>
<li><b>Positive</b> apparent weight: the object sinks.</li>
<li><b>Negative</b> apparent weight: it floats.</li>
<li><b>Zero</b> apparent weight: it is balanced. That is the goal of stabilisation.</li>
</ul>
<h3>What makes your buoyancy vary during the dive</h3>
<ul>
<li><b>The wetsuit</b>: neoprene is compressed at depth, its volume decreases, you become heavier. You compensate with the BCD.</li>
<li><b>The cylinder</b>: it gets lighter as you consume. 1 L of air weighs ≈ 1.2 to 1.3 g.</li>
<li><b>The water</b>: sea water supports more than fresh water. From lake to sea, you must add weight.</li>
<li><b>The lungs</b>: full lungs, you rise a little; empty lungs, you sink. This is the "lung ballast".</li>
</ul>
<div class="callout ex"><span class="eyebrow">Worked example · weighting</span>Equipped diver: 90 kg, volume 92 L, in the sea. What weight is needed?
<pre>Thrust = 92 × 1.03 ≈ 94.8 kg
Apparent weight = 90 − 94.8 = −4.8 kg  → they float
Weight needed ≈ 5 kg
In a lake: 92 − 90 = −2 kg → ≈ 2 kg is enough.</pre></div>
<div class="callout ex"><span class="eyebrow">Worked example · end of dive</span>15 L cylinder, from 200 to 50 bar. How much lighter?
<pre>Air consumed = 15 × 150 = 2,250 L
Mass ≈ 2,250 × 1.3 g ≈ 2.9 kg
→ that is why you check your weighting with an almost empty cylinder:
  at the stop, at the end of the dive, you are ~3 kg lighter.</pre></div>
<div class="callout ex"><span class="eyebrow">Worked example · lifting</span>40 kg anchor, volume 10 L, in the sea. How much air in the lift bag to balance it?
<pre>Apparent weight = 40 − 10 × 1.03 = 29.7 kg
You need to displace ≈ 29.7 kg of sea water ≈ 29 L of air in the bag, at the bottom.</pre></div>
{{situ:n2-archimede}}`,
  approfondir: `<h3>The thrust, precisely</h3>
<div class="formula">Thrust (kg) = immersed volume (L) × density of the liquid (kg/L)</div>
<div class="formula">Apparent weight = real weight − thrust</div>
<p>Positive apparent weight: you sink. Negative: you float. Zero: you are balanced.</p>
<h3>What changes between the start and the end of the dive</h3>
<ul><li><b>The cylinder gets lighter</b>: air has mass (≈ 1.3 g per litre). A 15 L cylinder going from 200 to 50 bar loses about 15 × 150 × 1.3 ≈ <b>2.9 kg</b>. Your weighting must let you hold the stop at the end of the dive, with an almost empty cylinder.</li>
<li><b>The wetsuit is compressed</b>: neoprene contains gas bubbles that are compressed (Boyle-Mariotte). A thick wetsuit can lose several kilos of buoyancy at depth.</li>
<li><b>The lung</b>: a full breath adds a few litres of volume. It is your fine adjustment.</li></ul>
<h3>Good weighting</h3>
<p>A common test at the surface: BCD empty, lungs half full, you should float with your eyes at water level. Do the test with a cylinder close to reserve if possible. Over-weighted, you compensate with the BCD all the time: more air in the BCD, more volume that varies, more risk of an uncontrolled ascent.</p>
<div class="callout ex"><span class="eyebrow">Worked example · fresh water and sea</span>Equipped diver 85 kg for 88 L.<pre>In the sea: thrust = 88 × 1.03 = 90.6 kg → weight ≈ 5.6 kg
In a lake: thrust = 88 × 1 = 88 kg → weight ≈ 3 kg</pre>Going from sea to lake, you take weight off.</div>
<h3>The lift bag</h3>
<p>A lift bag inflated at the bottom gains thrust as it rises (Boyle-Mariotte): the object accelerates. You inflate it just enough to lift off, you vent as it rises, and you never hold on to the load.</p>
<div class="callout trap"><span class="eyebrow">Exam trap</span>The density of sea water (≈ 1.03) applies to the diver's <b>volume</b>, not their weight.</div>`,
  memo: [["Formula", "Thrust = volume × water density."], ["End of dive", "The cylinder gets several kilos lighter: that is where the weights must be enough."], ["Wetsuit", "It is compressed at depth: compensate with the BCD."], ["Lifting", "Inflate just enough, vent while rising, never follow the load."]],
  moniteur: ["What weighting test do we use at the club, and with which cylinder?", "Are lifting calculations part of the N2 written exam?"],
  quiz: [
    ["Archimedes' thrust is equal…", ["to the object's weight", "to the weight of the volume of liquid displaced", "to the pressure at the bottom", "to the object's volume in kg, always"], "That is the definition: the weight of the liquid displaced, directed upward."],
    ["Object of 30 kg, volume 20 L, in fresh water. Apparent weight?", ["+10 kg (it sinks)", "−10 kg (it floats)", "+50 kg", "0 kg"], "30 − 20 × 1 = +10 kg. Positive apparent weight: it sinks."],
    ["Equipped diver of 90 kg for 92 L, in the sea (density 1.03). Weight needed?", ["≈ 2 kg", "≈ 5 kg", "≈ 9 kg", "None"], "Thrust ≈ 92 × 1.03 = 94.8 kg. 90 − 94.8 = −4.8 kg. You need ≈ 5 kg."],
    ["You go from a sea dive to a lake dive. Your weights…", ["must increase", "must decrease", "do not change", "depend only on the cylinder"], "Fresh water is less dense, it supports less. You need less weight."],
    ["On the way down, your neoprene wetsuit…", ["makes you lighter", "makes you heavier because it is compressed", "changes nothing", "fills with air"], "The neoprene bubbles are compressed, its volume decreases, so the thrust decreases. You compensate with the BCD."],
    ["At the end of a dive, 15 L cylinder gone from 200 to 50 bar: you are lighter by about…", ["300 g", "1 kg", "3 kg", "10 kg"], "2,250 L of air consumed × ≈1.3 g/L ≈ 2.9 kg. Hence the weighting checked with an almost empty cylinder."],
    ["40 kg anchor, 10 L, in the sea. Air to put in the lift bag at the bottom to balance it?", ["≈ 10 L", "≈ 30 L", "≈ 40 L", "≈ 50 L"], "Apparent weight = 40 − 10.3 ≈ 29.7 kg. You need ≈ 29 to 30 L of air at the bottom."],
    ["To start your descent, you…", ["inflate your BCD", "empty your BCD and breathe out", "kick upward", "remove some weight"], "BCD empty and lungs empty: you reduce your volume, hence the thrust."],
    ["A zero apparent weight means the diver…", ["sinks", "floats at the surface", "is balanced", "has no weights"], "Real weight = thrust: they neither rise nor sink. That is stabilisation."],
    ["Why does a lift bag tend to run away as it rises?", ["It becomes heavier", "The air expands, the thrust increases", "The water becomes less dense", "The cold inflates it"], "Boyle-Mariotte + Archimedes: the higher it goes, the more the air expands, the more it pushes, the more it accelerates. You vent while it rises."],
    ["The density of sea water is about…", ["0.97", "1", "1.03", "1.3"], "1 L of sea water weighs ≈ 1.03 kg. 1 is often used for simplicity, unless stated otherwise."],
    ["A 15 L cylinder goes from 200 to 50 bar. About how much mass of air did it lose?", ["≈ 15 kg", "nothing, air weighs nothing", "≈ 2.9 kg", "≈ 0.3 kg"], "15 × 150 = 2,250 L of air × ≈ 1.3 g/L ≈ 2.9 kg."],
    ["Why do you need more air in the BCD at depth with a thick wetsuit?", ["The neoprene is compressed and loses volume", "The water is denser at depth", "The cylinder gets heavier", "The weights grow"], "The neoprene bubbles are compressed: smaller volume, weaker thrust."],
    ["You go from sea to lake with the same equipment. Your weights…", ["depend on depth only", "must decrease", "must increase", "do not change"], "Fresh water supports less (density 1 instead of 1.03): you sink more easily, you need less weight."],
    ["Stabilised near the bottom, you take a deep breath. What happens?", ["You rise slightly: your volume increases", "You sink", "Nothing changes", "Your BCD empties"], "It is the lung ballast: by breathing in, your volume increases, so does the thrust. You fine-tune your stabilisation with breathing."],
    ["Why inflate your BCD in small touches?", ["To adjust your buoyancy finely without shooting to the surface", "To save cylinder air", "Because the direct system is fragile", "To warm up"], "Too much air in the BCD makes you rise, and this air expands as you rise: you adjust little by little, wait, then correct."]
  ]
});

AA.content.trans("dalton", {
  title: "Dalton and Henry",
  sub: "Partial pressures and gas dissolution",
  essentiel: `<h3>Dalton's law: each gas has its share</h3>
<p>In a mixture, each gas exerts its own pressure, the <b>partial pressure</b>, proportional to its share of the mixture.</p>
<div class="formula">Pp gas = P abs × % of the gas &nbsp;&nbsp;(air ≈ 21% O₂, 79% N₂)</div>
<div class="tbl"><table><tr><th>Threshold</th><th>Why</th><th>On air</th></tr>
<tr><td>Pp N₂ ≈ 3.2 bar</td><td>Clear narcosis (very variable between people)</td><td>≈ 30 m</td></tr>
<tr><td>Pp O₂ = 1.6 bar</td><td>Risk of hyperoxia (seizure)</td><td>≈ 66 m</td></tr>
<tr><td>Pp O₂ &lt; 0.17 bar</td><td>Hypoxia</td><td>not applicable on air</td></tr></table></div>
<div class="callout ex"><span class="eyebrow">Worked example</span>Partial pressures at 40 m on air?
<pre>P abs = 5 bar
Pp O₂ = 5 × 0.21 = 1.05 bar
Pp N₂ = 5 × 0.79 = 3.95 bar</pre></div>
<div class="callout ex"><span class="eyebrow">Worked example · depth limit</span>At what depth does the Pp O₂ of air reach 1.6 bar?
<pre>P abs = 1.6 / 0.21 ≈ 7.6 bar  → (7.6 − 1) × 10 ≈ 66 m</pre></div>
<div class="callout ex"><span class="eyebrow">Worked example · polluted air</span>A cylinder contains 0.1% CO. At 40 m, what effect?
<pre>Pp CO = 5 × 0.001 = 0.005 bar → the effect is that of 0.5% at the surface.
A toxic gas is 5 times more dangerous at 40 m.</pre></div>
<h3>Henry's law: gases dissolve</h3>
<p>At a given temperature, the amount of gas dissolved in a liquid is <b>proportional to the partial pressure</b> of that gas in contact with the liquid.</p>
<ul>
<li><b>Descent and bottom</b>: the Pp N₂ increases, your body absorbs nitrogen. Your tissues are <b>undersaturated</b> then load up.</li>
<li><b>Equilibrium</b>: <b>saturation</b>, the tissue no longer absorbs.</li>
<li><b>Ascent</b>: pressure drops, the tissues hold more nitrogen than at equilibrium: <b>supersaturation</b>. Nitrogen leaves through the blood and the lungs.</li>
<li>If supersaturation exceeds a critical threshold (ascent too fast), <b>bubbles</b> form: that is the origin of decompression sickness.</li>
</ul>
<p>A concrete picture: a soda bottle. Closed, the gas stays dissolved. Opened suddenly, it foams. Opened gently, the gas escapes without overflowing. Decompression stops are opening gently.</p>
{{situ:n2-dalton}}`,
  approfondir: `<h3>Thresholds to know (air)</h3>
<div class="tbl"><table><tr><th>Gas</th><th>Threshold</th><th>What happens</th><th>Depth on air</th></tr>
<tr><td>O₂</td><td>&lt; 0.17 bar</td><td>hypoxia</td><td>badly filled cylinder, rebreather</td></tr>
<tr><td>O₂</td><td>&gt; 1.6 bar</td><td>hyperoxia (nervous toxicity, seizures)</td><td>≈ 66 m</td></tr>
<tr><td>N₂</td><td>≈ 3.2 bar</td><td>clear narcosis in many divers</td><td>≈ 30 m</td></tr></table></div>
<p>Narcosis varies a lot between people and between days (fatigue, cold, stress, alcohol the day before). It can start before 30 m.</p>
<h3>Two oxygen toxicities</h3>
<ul><li><b>Nervous (Paul Bert effect)</b>: high partial pressure, rapid effect, risk of seizure. That is the 1.6 bar limit.</li>
<li><b>Pulmonary (Lorrain Smith effect)</b>: long exposure to a moderate partial pressure (prolonged oxygen therapy, long dives on mixes). Hardly relevant to recreational diving on air.</li></ul>
<h3>Henry: saturation and half-time</h3>
<p>A tissue loads with nitrogen more or less quickly. It is described by its <b>half-time</b>: the time it takes to go half the way to equilibrium.</p>
<div class="tbl"><table><tr><th>Time elapsed</th><th>1 half-time</th><th>2</th><th>3</th><th>4</th><th>6</th></tr>
<tr><td>Loading</td><td>50%</td><td>75%</td><td>87.5%</td><td>93.75%</td><td>≈ 98% (considered saturated)</td></tr></table></div>
<figure data-diagram="periode"></figure>
<p>Three states: <b>undersaturated</b> (it absorbs, on the descent), <b>saturated</b> (equilibrium), <b>supersaturated</b> (it gives gas back, on the ascent). Too much supersaturation (beyond a critical threshold) forms bubbles: that is decompression sickness.</p>
<div class="callout ex"><span class="eyebrow">Worked example · tissue with a 20 min half-time</span>You descend to 30 m (Pp N₂ = 3.2 bar). The tissue starts at 0.8 bar.<pre>Gap to fill: 3.2 − 0.8 = 2.4 bar
After 20 min: + 50% → 0.8 + 1.2 = 2.0 bar
After 40 min: + 75% → 0.8 + 1.8 = 2.6 bar</pre></div>
<div class="callout ex"><span class="eyebrow">Worked example · pollution</span>An air contains 0.1% CO₂ at the surface (Pp = 0.001 bar). At 40 m (5 bar): 0.005 bar, like 0.5% at the surface. Depth multiplies the effect of a polluting gas.</div>
<div class="callout trap"><span class="eyebrow">Exam trap</span>Pp = absolute pressure × percentage. Never the gauge pressure.</div>`,
  memo: [["Dalton", "Pp = P abs × % of the gas."], ["Air thresholds", "O₂ max 1.6 bar; narcosis around Pp N₂ 3.2 bar (≈ 30 m)."], ["Henry", "The dissolved amount depends on Pp and time."], ["Half-time", "1 half-time = 50%, 2 = 75%, 6 = saturated."]],
  moniteur: ["Which PpO₂ limits do we use at the club (1.4 or 1.6 bar)?", "Is the notion of half-time asked with calculations in the written exam?"],
  quiz: [
    ["Pp O₂ of air at 40 m?", ["0.84 bar", "1.05 bar", "1.6 bar", "3.95 bar"], "Pp = P abs × proportion. At 40 m, P abs = 5 bar; oxygen is 21% of air: 5 × 0.21 = 1.05 bar."],
    ["At what depth does the Pp O₂ of air reach 1.6 bar?", ["≈ 40 m", "≈ 56 m", "≈ 66 m", "≈ 76 m"], "You look for the pressure where 21% makes 1.6 bar: 1.6 ÷ 0.21 ≈ 7.6 bar absolute, i.e. 6.6 bar of water → ≈ 66 m. Beyond that, the oxygen in air becomes toxic."],
    ["Pp N₂ at 30 m on air?", ["2.37 bar", "3.16 bar", "3.95 bar", "0.84 bar"], "4 bar × 0.79 = 3.16 bar. You are close to the threshold where narcosis becomes clear."],
    ["Henry's law says that the amount of dissolved gas is proportional…", ["to the volume of the gas", "to the temperature", "to the partial pressure of the gas", "to the depth squared"], "At a given temperature, dissolved gas ∝ partial pressure."],
    ["During the ascent, your tissues are generally…", ["undersaturated", "saturated and stable", "supersaturated", "empty of nitrogen"], "Pressure drops faster than the tissues empty: they are supersaturated, nitrogen leaves. Too fast → bubbles."],
    ["A cylinder contains 0.1% CO. At 40 m, the effect is equivalent at the surface to…", ["0.1%", "0.4%", "0.5%", "1%"], "Pp CO = 5 × 0.001 = 0.005 bar, i.e. the effect of 0.5% at the surface."],
    ["Why does narcosis increase with depth?", ["Because the Pp N₂ increases", "Because the water is colder", "Because the Pp O₂ decreases", "Because CO₂ disappears"], "Pp N₂ = P abs × 0.79. The deeper you go, the higher it gets. Cold, fatigue and CO₂ worsen the effects."],
    ["Simplified composition of the air used in diving?", ["50% O₂, 50% N₂", "21% O₂, 79% N₂", "79% O₂, 21% N₂", "32% O₂, 68% N₂"], "It is rounded to 21% / 79% (the other gases are counted with the nitrogen)."],
    ["The partial pressure of a gas depends…", ["only on its proportion", "on the absolute pressure and its proportion", "only on the depth", "on temperature alone"], "Pp = P abs × proportion: if you descend (P abs ↑) or if the mixture is richer (proportion ↑), the partial pressure increases."],
    ["Narcosis is mainly caused by…", ["oxygen", "CO₂", "nitrogen under pressure", "cold"], "Nitrogen at high partial pressure has an \"anaesthetic\" effect. Cold and CO₂ worsen it."],
    ["At the end of a dive, the excess gas to eliminate is mostly…", ["oxygen", "nitrogen", "helium", "CO₂"], "O₂ is consumed by the body. Nitrogen is not used: it accumulates and must come out."],
    ["After 2 half-times, how far has a tissue gone towards saturation?", ["50%", "100%", "25%", "75%"], "50% after 1 half-time, then half of the rest: 75% after 2."],
    ["On air, the PpO₂ reaches 1.6 bar at about…", ["30 m", "90 m", "66 m", "40 m"], "1.6 / 0.21 ≈ 7.6 bar, i.e. ≈ 66 m. Well beyond the N2 limits."],
    ["The nervous toxicity of oxygen is called…", ["the Paul Bert effect", "the Lorrain Smith effect", "the Haldane effect", "the Henry effect"], "Paul Bert: high PpO₂, rapid effect. Lorrain Smith: pulmonary effect, long exposure."],
    ["Why does an autonomous N2 limited to 20 m stay far from severe narcosis?", ["Because at 20 m the Pp N₂ stays moderate, narcosis is generally mild", "Because narcosis only exists beyond 60 m, whoever you are", "Because the computer cuts the nitrogen supply when you pass 20 m", "Because nitrogen does not dissolve in the blood before 30 m"], "Narcosis increases with the Pp N₂, so with depth. At 20 m it is generally weak, but it varies between people and days."],
    ["Pp O₂ of air at 20 m?", ["0.42 bar", "0.63 bar", "0.84 bar", "3 bar"], "P abs = 3 bar; Pp O₂ = 3 × 0.21 = 0.63 bar."]
  ]
});

AA.content.trans("physio", {
  title: "Anatomy and physiology",
  sub: "Breathing, circulation, the ear",
  essentiel: `<h3>Breathing</h3>
<div class="tbl"><table><tr><th>Step</th><th>What happens</th></tr>
<tr><td>1 · The airways</td><td>Trachea → bronchi: air passes through but <b>exchanges nothing</b> with the blood. This is the <b>dead space</b>.</td></tr>
<tr><td>2 · The alveoli</td><td>Tiny sacs at the end of the bronchi. <b>Gas exchange</b> with the blood: O₂ goes in, CO₂ comes out.</td></tr>
<tr><td>3 · The trigger</td><td>The urge to breathe comes mostly from the <b>rise in CO₂</b> in the blood, not from the lack of O₂.</td></tr></table></div>
<ul>
<li><b>Residual volume</b>: even after a maximal exhalation, <b>1 to 1.5 L</b> of air stays in the lungs. They never empty completely.</li>
<li><b>Breathe deeply and slowly</b>, with a complete exhalation: fresh air reaches the alveoli. Small, quick breaths only renew the dead space and let CO₂ build up: that is the basis of breathlessness.</li>
</ul>
<h3>Circulation</h3>
<div class="callout ex"><span class="eyebrow">The path of the blood</span><p><b>Body</b> → right heart → <b>lungs</b> (the blood takes up O₂, gives off CO₂ and nitrogen) → left heart → <b>body</b>.</p></div>
<ul>
<li>After the dive, <b>small nitrogen bubbles</b> circulate in the veins. They are normally <b>stopped in the lung capillaries</b> (the "lung filter"), then breathed out. Hence the value of a slow ascent.</li>
<li>A <b>patent foramen ovale (PFO)</b>, a small communication between the atria present in part of the population, lets bubbles bypass this filter towards the arteries: higher risk of DCS.</li>
<li><b>Immersion</b>: blood is pushed towards the chest and the body eliminates water (immersion diuresis, hence the urge to urinate). Dehydration favours DCS: drink before and after.</li>
</ul>
<h3>Ear</h3>
<div class="tbl"><table><tr><th>Part</th><th>Content</th><th>Role</th></tr>
<tr><td>External</td><td>Canal up to the <b>eardrum</b></td><td>Picks up sounds</td></tr>
<tr><td>Middle</td><td><b>Air</b> cavity, linked to the throat by the <b>Eustachian tube</b></td><td>This is what you equalise</td></tr>
<tr><td>Inner</td><td>Filled with fluid</td><td>Hearing and balance</td></tr></table></div>
<ul>
<li>On the descent, water pressure <b>pushes the eardrum towards the middle ear</b> until air is passed through the Eustachian tube.</li>
<li>Equalise <b>early and often, before the pain</b>. Pain = go up a little and try again.</li>
<li><b>Valsalva</b>: pinch the nose, blow gently. <b>Frenzel</b>: the tongue pushes air towards the nose, glottis closed (gentler). Swallowing and jaw movements help too. Never a forced manoeuvre.</li>
<li><b>On the ascent</b>, air escapes by itself: <b>never a Valsalva</b>. Sudden dizziness on the ascent (one ear equalising less well than the other): stop, stabilise, go back down a little.</li>
</ul>
<h3>Sinuses and digestion</h3>
<ul>
<li>The <b>sinuses</b> (forehead, above the eyes) are air cavities linked to the nose. Blocked by a cold, they hurt on the descent: go up a little, do not force, give up if it persists.</li>
<li>Stomach gas expands on the ascent: avoid fizzy drinks and heavy meals before the dive.</li>
</ul>
<h3>Linking organ to accident</h3>
<div class="tbl"><table><tr><th>Organ</th><th>Accident</th><th>Cause</th></tr>
<tr><td>Alveoli</td><td>Lung overpressure injury</td><td>Ascending while holding your breath (Boyle-Mariotte)</td></tr>
<tr><td>Middle ear, sinuses</td><td>Barotrauma</td><td>Air that cannot get through (Boyle-Mariotte)</td></tr>
<tr><td>Blood, tissues</td><td>DCS</td><td>Nitrogen bubbles (Henry)</td></tr></table></div>
<div class="callout check"><span class="eyebrow">For the written exam</span>N2 physiology questions stay simple: link an organ to an accident (table above) and know the right reflexes: long exhalation against breathlessness, never a Valsalva on the ascent.</div>
<h3>In practice</h3><div class="callout ex"><span class="eyebrow">Example · breathlessness</span><p>You kick against the current at 20 m. Your breathing becomes short and fast, you feel you are running out of air although your cylinder is full. It is not oxygen that is missing: it is <b>CO₂</b> building up, because you are no longer breathing out enough. Remedy: you stop, you hold on, and you <b>breathe out slowly</b>. Within a minute, the rhythm drops.</p></div><div class="callout trap"><span class="eyebrow">The trap</span><p>Breathing in harder to "get more air" makes breathlessness worse. It is the exhalation you must lengthen.</p></div>{{situ:n2-physio}}`,
  approfondir: `<h3>Lung volumes</h3>
<div class="tbl"><table><tr><th>Volume</th><th>Adult order of magnitude</th></tr>
<tr><td>Tidal volume (calm breathing)</td><td>≈ 0.5 L</td></tr>
<tr><td>Vital capacity (max inhalation after max exhalation)</td><td>≈ 4 to 5 L</td></tr>
<tr><td>Residual volume (always stays in the lungs)</td><td>≈ 1.2 to 1.5 L</td></tr></table></div>
<p>Indicative values: they vary with height, age, training.</p>
<h3>What controls breathing?</h3>
<p>The need to breathe is triggered mostly by the <b>rise in CO₂</b> in the blood, not by the lack of oxygen. That is why hyperventilating before a breath-hold dive is dangerous: it lowers CO₂, delays the urge to breathe, and you can run short of oxygen without warning (blackout).</p>
<h3>Circulation</h3>
<ul><li><b>Pulmonary circulation</b>: right heart → lungs → left heart. The blood loads up with O₂ and gives off CO₂ (and nitrogen on the ascent).</li>
<li><b>Systemic circulation</b>: left heart → organs → right heart.</li>
<li>The lungs normally filter the small venous bubbles formed after a dive.</li></ul>
<p>In part of the population, a small communication between the atria can stay open (<b>patent foramen ovale</b>). Bubbles can then pass to the arterial side without being filtered: it is a risk factor for decompression sickness, mentioned by doctors after certain accidents.</p>
<h3>The ear, in detail</h3>
<ul><li><b>External</b>: canal up to the eardrum.</li><li><b>Middle</b>: air cavity behind the eardrum, linked to the throat by the <b>Eustachian tube</b>. This is what you equalise.</li><li><b>Inner</b>: hearing and balance (vestibule), filled with fluid.</li></ul>
<div class="tbl"><table><tr><th>Method</th><th>Principle</th></tr>
<tr><td>Valsalva</td><td>blow with the nose pinched, mouth closed. Simple, but not forcefully.</td></tr>
<tr><td>Frenzel</td><td>the tongue pushes air towards the nose, glottis closed. Gentler.</td></tr>
<tr><td>Voluntary tubal opening</td><td>open the tubes with the muscles (yawning, swallowing), without pressure.</td></tr>
<tr><td>Toynbee</td><td>swallow with the nose pinched.</td></tr></table></div>
<div class="callout trap"><span class="eyebrow">Exam trap</span>You equalise <b>on the descent</b>, often and early, without forcing. On the ascent, air escapes by itself: you <b>never</b> do a Valsalva while ascending.</div>
<h3>Alternobaric vertigo</h3>
<p>If one ear equalises less well than the other (often on the ascent), the pressure difference can cause vertigo. You stop, descend a little if needed, and hold on to your buddy or the mooring line.</p>`,
  memo: [["Control", "It is CO₂ that makes you want to breathe: no hyperventilation before a breath-hold."], ["Middle ear", "Air behind the eardrum, linked to the throat by the Eustachian tube."], ["Equalising", "On the descent, early and often, without forcing. Never Valsalva on the ascent."], ["Foramen ovale", "Bubbles may pass to the arterial side: risk factor for DCS."]],
  moniteur: ["How far does the anatomy syllabus of the written exam go (diagrams to label?)", "Which equalising method do you recommend for me?"],
  quiz: [
    ["Where does gas exchange between air and blood take place?", ["In the trachea", "In the bronchi", "In the alveoli", "In the heart"], "The alveoli are surrounded by capillaries: O₂ passes into the blood there, CO₂ comes out."],
    ["What mainly triggers the urge to breathe?", ["A drop in O₂", "A rise in CO₂", "Water pressure", "Muscle fatigue"], "The respiratory centre reacts mostly to the CO₂ level. That is why breathlessness is linked to CO₂ build-up."],
    ["The Eustachian tube connects…", ["the external ear and the middle ear", "the middle ear and the back of the throat", "the inner ear and the brain", "the sinuses and the mask"], "It connects the middle ear to the nasopharynx. That is where the air passes when you equalise."],
    ["When should you equalise your ears?", ["Only when it hurts", "From the start of the descent, often, before the pain", "Only at the bottom", "On the ascent"], "Early and often. Waiting for the pain is already being injured."],
    ["Which action should be avoided on the ascent?", ["Breathing out normally", "Doing a Valsalva manoeuvre", "Venting the BCD", "Looking at the computer"], "On the ascent, air leaves the middle ear by itself. A Valsalva can cause an inner-ear accident."],
    ["Oxygenated blood leaves the lungs and goes to…", ["the right heart", "the left heart then the body", "directly to the muscles", "the liver"], "Lungs → pulmonary veins → left heart → aorta → body."],
    ["The patent foramen ovale (PFO)…", ["protects against barotrauma", "may let bubbles pass towards the arteries", "prevents narcosis", "increases air consumption"], "Normally the lungs filter bubbles. With a PFO, some can pass directly from the right heart to the left heart."],
    ["In the blood, oxygen is mainly carried by…", ["plasma alone", "the haemoglobin of red blood cells", "white blood cells", "platelets"], "Haemoglobin binds O₂ in the lungs and releases it in the tissues."],
    ["Why is carbon monoxide (CO) dangerous?", ["It causes narcosis", "It takes the place of O₂ on haemoglobin", "It inflates the lungs", "It cools the body"], "CO binds to haemoglobin much more strongly than O₂: the tissues lack oxygen."],
    ["The inner ear is responsible for…", ["hearing and balance", "only equalising", "breathing", "taste"], "Hence the vertigo when the inner ear is affected."],
    ["The sinuses are…", ["facial muscles", "bony air cavities connected to the nose", "blood vessels", "part of the ear"], "Like the middle ear, they can suffer barotrauma if the air passage is blocked (cold)."],
    ["What mainly triggers the urge to breathe?", ["water pressure", "the rise of CO₂ in the blood", "the drop of nitrogen", "the drop of O₂ only"], "Hence the danger of hyperventilation: it delays this signal."],
    ["The Eustachian tube connects…", ["the inner ear to the brain", "the eardrum to the external canal", "the sinuses to the lungs", "the middle ear to the throat"], "It is through it that air reaches the middle ear when you equalise."],
    ["A patent foramen ovale mainly increases the risk of…", ["breathlessness", "mask squeeze", "decompression sickness", "narcosis"], "Venous bubbles may pass into the arterial circulation without being filtered by the lungs."],
    ["Why does a long exhalation calm breathlessness?", ["It removes the CO₂ that builds up and triggers the urge to breathe", "It lets more oxygen into the lungs on the next inhalation", "It warms the cylinder's air before it reaches the lungs", "It lowers the water pressure on the rib cage"], "CO₂ drives the urge to breathe. A long exhalation clears it and the rhythm calms."],
    ["You have pain above the eyes on the descent. Which cavity is involved?", ["The middle ear, behind the eardrum", "The frontal sinuses", "The lungs", "The stomach"], "The frontal sinuses are above the eyes. A blocked sinus hurts: you go up a little, you do not force."]
  ]
});
