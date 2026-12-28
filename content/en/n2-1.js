/* Abysse Academy · EN content · N2 world (1/3). Same ids as content/fr/n2.js and its extensions. quiz: [question, [choices], explanation] */
AA.content.trans("pression", {
  title: "Pressure",
  sub: "Atmospheric, hydrostatic, absolute",
  essentiel: `<p>Underwater, everything starts from one idea: <b>the deeper you go, the more the water weighs on you.</b></p>
<h3>The three pressures</h3>
<ul>
<li><b>Atmospheric pressure</b>: the weight of the air above us. At sea level ≈ <b>1 bar</b>. It drops with altitude (≈ 0.8 bar at about 2,000 m).</li>
<li><b>Hydrostatic pressure</b> (or gauge pressure): the weight of the water. In the sea, <b>+1 bar every 10 m</b>.</li>
<li><b>Absolute pressure</b>: what the diver really experiences. It is the sum of the two.</li>
</ul>
<div class="formula">P<sub>abs</sub> = P<sub>atm</sub> + P<sub>hydro</sub> &nbsp;&nbsp;→ in the sea: P<sub>abs</sub> = 1 + depth/10</div>
<div class="tbl"><table><tr><th>Depth</th><th>P hydro</th><th>P absolute</th><th>Ratio to the surface</th></tr>
<tr><td>0 m</td><td>0 bar</td><td>1 bar</td><td>×1</td></tr>
<tr><td>10 m</td><td>1 bar</td><td>2 bar</td><td>×2</td></tr>
<tr><td>20 m</td><td>2 bar</td><td>3 bar</td><td>×3</td></tr>
<tr><td>30 m</td><td>3 bar</td><td>4 bar</td><td>×4</td></tr>
<tr><td>40 m</td><td>4 bar</td><td>5 bar</td><td>×5</td></tr></table></div>
<div class="callout ex"><span class="eyebrow">Worked example</span>What is the absolute pressure at 35 m in the sea?
<pre>P abs = 1 + 35/10 = 1 + 3.5 = 4.5 bar</pre></div>
<div class="callout ex"><span class="eyebrow">Worked example · altitude</span>A lake at 1,500 m altitude, P atm ≈ 0.85 bar. Absolute pressure at 20 m (fresh water, we keep ≈ 1 bar/10 m)?
<pre>P abs = 0.85 + 2 = 2.85 bar
Bottom/surface ratio = 2.85 / 0.85 ≈ 3.35 (against 3 in the sea)
→ the effects are stronger: "altitude" procedures are used.</pre></div>
<div class="callout trap"><span class="eyebrow">Exam trap</span>The <b>cylinder pressure gauge</b> shows a <b>gauge (relative)</b> pressure (it reads 0 when the cylinder is empty in the open air). And it is between <b>0 and 10 m</b> that pressure varies most in proportion: it doubles. That is where barotrauma is most frequent.</div>
{{situ:n2-pression}}`,
  approfondir: `<h3>Units, once and for all</h3>
<p>A pressure is a force spread over a surface. In diving we count in <b>bar</b>, but you will meet other units:</p>
<div class="tbl"><table><tr><th>Unit</th><th>Equivalence</th><th>Where you meet it</th></tr>
<tr><td>1 bar</td><td>100,000 Pa = 1,000 hPa</td><td>pressure gauge, calculations</td></tr>
<tr><td>1 atm</td><td>≈ 1.013 bar</td><td>average pressure at sea level</td></tr>
<tr><td>1,013 hPa</td><td>≈ 1 bar</td><td>weather forecast</td></tr>
<tr><td>760 mmHg</td><td>≈ 1.013 bar</td><td>medicine</td></tr></table></div>
<p>In the exam, atmospheric pressure is rounded to <b>1 bar</b>. It is a calculation convention, not the exact reality.</p>
<h3>Why "1 bar every 10 m"?</h3>
<p>Water pressure depends on its height and its density. A 10 m column of fresh water weighs about 1 kg per cm², i.e. ≈ 1 bar. Sea water is slightly denser (≈ 1.03): strictly, 1 bar corresponds to ≈ 9.7 m. The 10 m rule remains the convention for N2 calculations.</p>
<div class="formula">P hydro (bar) ≈ depth (m) × density / 10</div>
<h3>The pressure ratio, the key to everything</h3>
<p>What matters for your body and for gases is not the depth but the <b>ratio</b> between two pressures. Boyle-Mariotte, Dalton and decompression all follow from it.</p>
<div class="tbl"><table><tr><th>Route</th><th>Pressures</th><th>Ratio</th></tr>
<tr><td>10 m → 0 m</td><td>2 → 1 bar</td><td>÷ 2</td></tr>
<tr><td>20 m → 10 m</td><td>3 → 2 bar</td><td>÷ 1.5</td></tr>
<tr><td>40 m → 30 m</td><td>5 → 4 bar</td><td>÷ 1.25</td></tr></table></div>
<p>The last 10 metres of the ascent are where volumes change the most: that is where you need the most control (BCD, lungs, speed).</p>
<div class="callout ex"><span class="eyebrow">Worked example · lake dive</span>A lake at 2,000 m altitude, P atm ≈ 0.8 bar. You dive to 15 m.<pre>P abs = 0.8 + 1.5 = 2.3 bar
Bottom / surface ratio = 2.3 / 0.8 ≈ 2.9
In the sea, at 15 m: 2.5 / 1 = 2.5
→ at altitude, the ratio is stronger at the same depth.</pre></div>
<div class="callout trap"><span class="eyebrow">Exam trap</span>You are asked for the "gauge" or "hydrostatic" pressure: it is only the water (depth/10). The "absolute" pressure adds the atmosphere. Read the word carefully.</div>`,
  memo: [["The formula", "P abs = P atm + depth / 10 (in the sea, in the exam)."], ["The ratio", "What acts on gases is the ratio of pressures, not the depth."], ["The sensitive zone", "From 0 to 10 m the pressure doubles: that is where everything changes fastest."], ["Pressure gauge", "It shows a gauge (relative) pressure."]],
  moniteur: ["In the written exam, should we use 1 bar or 1.013 bar for atmospheric pressure?", "Are altitude exercises part of our exam?"],
  quiz: [
    ["What is the absolute pressure at 30 m in the sea?", ["3 bar", "4 bar", "3.1 bar", "30 bar"], "P abs = 1 bar (atmosphere) + 30 ÷ 10 = 3 bar of water, i.e. 4 bar. You never forget the 1 bar of the air: the depth gauge, for its part, does not count it."],
    { q: "In which band is the relative pressure change the greatest?", c: ["0 to 10 m", "10 to 20 m", "20 to 30 m", "30 to 40 m"], vfModele: "The relative pressure change is greatest in the band {}.", e: "From 0 to 10 m you go from 1 to 2 bar: the pressure doubles. From 30 to 40 m you go from 4 to 5 bar: only +25%. Hence the vigilance near the surface." },
    ["Your cylinder's pressure gauge reads 180 bar. This is a… pressure.", ["gauge (relative)", "absolute", "partial", "hydrostatic"], "The gauge measures the difference from ambient pressure: it is a gauge (relative) pressure."],
    ["Lake at 1,500 m (P atm ≈ 0.85 bar). Absolute pressure at 20 m?", ["3 bar", "2.85 bar", "2.15 bar", "2.7 bar"], "0.85 + 2 = 2.85 bar. You add the water pressure to the atmospheric pressure of the place."],
    ["What is the hydrostatic pressure at 25 m in the sea?", ["3.5 bar", "2.5 bar", "25 bar", "1.25 bar"], "Hydrostatic pressure = depth / 10 = 2.5 bar. The absolute pressure would be 3.5 bar."],
    ["At what depth is the absolute pressure 3.5 bar in the sea?", ["35 m", "30 m", "25 m", "20 m"], "First you remove the atmosphere: 3.5 − 1 = 2.5 bar of water. Each bar of water is worth 10 m: 2.5 × 10 = 25 m."],
    ["Atmospheric pressure at sea level is about…", ["1 bar", "0.8 bar", "10 bar", "0 bar"], "≈ 1.013 bar, rounded to 1 bar for calculations."],
    ["When you go up in altitude, atmospheric pressure…", ["increases", "decreases", "does not change", "doubles every 1,000 m"], "There is less air above us: it drops (≈ 0.8 bar at about 2,000 m)."],
    ["At 10 m, by how much has the absolute pressure been multiplied compared with the surface?", ["1.5", "2", "10", "3"], "You go from 1 to 2 bar: ×2. It is the biggest ratio in all of diving."],
    ["At equal depth, the pressure is slightly higher…", ["in fresh water", "in the sea", "it is identical", "in a pool"], "Sea water is denser (≈ 1.03), it weighs a bit more. We keep the convention of 1 bar per 10 m."],
    ["1,013 hPa corresponds to about…", ["101 bar", "1 bar", "10 bar", "0.1 bar"], "1 bar = 1,000 hPa. 1,013 hPa ≈ 1.013 bar, rounded to 1 bar in calculations."],
    ["Between 40 and 30 m, the absolute pressure is divided by…", ["2", "1.5", "4", "1.25"], "5 bar → 4 bar: 5/4 = 1.25. Much less than between 10 m and the surface (÷ 2)."],
    ["Lake at 2,000 m (P atm ≈ 0.8 bar). Bottom/surface ratio at 15 m?", ["1.5", "3.5", "≈ 2.9", "2.5"], "(0.8 + 1.5) / 0.8 = 2.3 / 0.8 ≈ 2.9. Stronger than in the sea (2.5): hence procedures adapted to altitude."],
    ["Between the surface and 10 m, the absolute pressure goes from 1 to 2 bar. What is the pressure ratio?", ["2: it doubles", "1.5", "10", "1: it does not change"], "2 bar / 1 bar = 2: the pressure doubles between 0 and 10 m. It is the biggest ratio in all of diving."],
    ["Why is the first 10 metres zone said to be the most \"sensitive\"?", ["The pressure ratio is greatest there: air volumes change fastest", "The water is colder there", "The pressure is highest there", "The visibility is poorer there"], "From 0 to 10 m the pressure ratio is 2, from 30 to 40 m only 1.25. Ears, mask, BCD and lungs undergo the biggest changes there: vigilance on the way down as well as on the way up."],
    ["Between 30 m and 40 m, what is the absolute pressure ratio?", ["5/4 = 1.25", "2", "4/3 ≈ 1.33", "10"], "At 30 m: 4 bar; at 40 m: 5 bar. The ratio is 5 / 4 = 1.25, much less than between 0 and 10 m (× 2)."]
  ]
});

AA.content.trans("mariotte", {
  title: "Boyle-Mariotte's law",
  sub: "Volumes, consumption, endurance",
  essentiel: `<p>When pressure increases, a gas is compressed. When it drops, it expands. At constant temperature:</p>
<div class="formula">P × V = constant &nbsp;&nbsp;→&nbsp;&nbsp; P₁ × V₁ = P₂ × V₂</div>
<h3>Where it concerns you</h3>
<ul>
<li><b>The lungs</b>: if you hold your breath while ascending, the air expands and can tear the alveoli (lung overpressure injury). Golden rule: <b>never hold your breath</b>.</li>
<li><b>The BCD</b>: the air in it expands on the ascent. You must vent continuously.</li>
<li><b>Ears, mask, sinuses</b>: air cavities undergo these volume changes.</li>
<li><b>Consumption</b>: with every breath, the regulator gives you air at ambient pressure. At 3 bar, one breath "costs" three times more air from the cylinder.</li>
</ul>
<div class="formula">Available air (L) = Cylinder volume × Usable pressure<br>Consumption at depth = Surface consumption × P abs<br>Endurance (min) = Available air / Consumption at depth</div>
<div class="callout ex"><span class="eyebrow">Worked example · balloon</span>A 6 L balloon at 20 m (3 bar) rises to the surface (1 bar). Final volume?
<pre>3 × 6 = 1 × V  →  V = 18 L</pre></div>
<div class="callout ex"><span class="eyebrow">Worked example · endurance</span>15 L cylinder filled to 200 bar, reserve 50 bar, consumption 20 L/min at the surface. How long at 20 m?
<pre>Usable pressure = 200 − 50 = 150 bar
Available air = 15 × 150 = 2,250 L
Consumption at 20 m = 20 × 3 = 60 L/min
Endurance = 2,250 / 60 ≈ 37 min
→ this time must include the ascent and the stops.</pre></div>
<div class="callout trap"><span class="eyebrow">Exam trap</span>Always use the <b>absolute pressure</b> (1 + depth/10) in Boyle-Mariotte, never the gauge pressure. And remember to subtract the reserve before calculating endurance.</div>
{{situ:n2-mariotte}}`,
  approfondir: `<h3>The law, and its condition</h3>
<div class="formula">P₁ × V₁ = P₂ × V₂ (at constant temperature)</div>
<p>It applies to any gas-filled, deformable space: lungs, BCD, wetsuit, mask, surface marker buoy, middle ear, sinuses.</p>
<h3>And when the temperature changes? (Charles)</h3>
<p>At constant volume (a cylinder), pressure varies with absolute temperature (in kelvins: °C + 273).</p>
<div class="formula">P₁ / T₁ = P₂ / T₂</div>
<div class="callout ex"><span class="eyebrow">Worked example · cylinder filled hot</span>A cylinder filled to 200 bar leaves the compressor at 40 °C. In water at 15 °C?<pre>T₁ = 40 + 273 = 313 K ; T₂ = 15 + 273 = 288 K
P₂ = 200 × 288 / 313 ≈ 184 bar</pre>It is not a leak: the cylinder has cooled. And a cylinder left in the sun rises in pressure.</div>
<h3>The "available" volume of a cylinder</h3>
<p>A 12 L cylinder filled to 200 bar holds about 12 × 200 = <b>2,400 L of expanded air</b> (at atmospheric pressure). This is the volume you "spend" by breathing.</p>
<h3>Breathing denser air</h3>
<p>At 30 m, each litre you breathe in contains 4 times more molecules than at the surface. The air is denser, "thicker": it takes more effort to flow through the regulator and bronchi. Effort at depth makes CO₂ rise fast: this is where breathlessness comes from.</p>
<h3>What makes your consumption vary</h3>
<ul><li><b>Depth</b>: × P abs (Boyle-Mariotte).</li><li><b>Effort, current, cold, stress</b>: the surface consumption itself increases, often by 50% or more.</li><li><b>Poor stabilisation</b>: kicking to compensate costs air.</li></ul>
<p>Always plan a margin: a calculated endurance is a theoretical maximum.</p>
<div class="callout trap"><span class="eyebrow">Exam trap</span>In an endurance calculation, you deduct the <b>reserve</b> before dividing. And you round the result <b>down</b>: 23.8 min is 23 min.</div>`,
  memo: [["Boyle-Mariotte", "P × V = constant: pressure doubles, volume is halved."], ["Consumption at depth", "Surface consumption × P abs."], ["Endurance", "(P start − reserve) × cylinder volume ÷ consumption at depth."], ["Temperature", "A cylinder that cools loses pressure without losing air."]],
  moniteur: ["What surface consumption should we use by default in the exercises (15, 20 L/min)?", "Is Charles's law (temperature) required in our written exam?"],
  quiz: [
    ["A 6 L balloon at 20 m rises to the surface. What is its volume?", ["12 L", "18 L", "24 L", "2 L"], "P × V stays constant. At 20 m, P = 3 bar: 3 × 6 = 18. At the surface (1 bar), V = 18 L. The volume triples: that is why you never ascend holding your breath."],
    ["A 12 L cylinder filled to 200 bar holds about…", ["200 L of air", "1,200 L of air", "2,400 L of air", "2,600 L of air"], "12 × 200 = 2,400 L of air expanded to atmospheric pressure."],
    ["You consume 20 L/min at the surface. How much at 30 m?", ["60 L/min", "80 L/min", "600 L/min", "26 L/min"], "You breathe the same volume in your lungs, but the air is 4 times more compressed at 30 m (4 bar): 20 × 4 = 80 L/min drawn from the cylinder."],
    ["15 L cylinder at 200 bar, reserve 50 bar, consumption 20 L/min at the surface. Endurance at 20 m?", ["About 37 min", "About 56 min", "About 50 min", "About 112 min"], "(200 − 50) × 15 = 2,250 L. Consumption at 20 m = 20 × 3 = 60 L/min. 2,250 / 60 ≈ 37 min, ascent included."],
    ["Why must you never hold your breath on the ascent?", ["To save air", "Because the air in the lungs expands and can injure the alveoli", "To avoid narcosis", "Because the regulator jams"], "Pressure drops, the volume of air in the lungs increases (Boyle-Mariotte). With the glottis closed, it cannot get out: that is lung overpressure injury."],
    ["Your BCD holds 1 L of air at 30 m. You ascend to 10 m without venting. Volume?", ["1 L", "2 L", "3 L", "4 L"], "4 bar × 1 L = 2 bar × V → V = 2 L. The volume doubles: you must vent, otherwise the ascent speeds up."],
    ["Boyle-Mariotte's law concerns…", ["liquids", "gases", "solids", "light"], "Only gases are compressible. Water and body tissues are almost not."],
    ["You ascend from 10 m to the surface without venting. The air in your BCD…", ["is halved", "doubles", "stays the same", "triples"], "2 bar → 1 bar: the volume doubles. It is the zone where you most easily run away."],
    ["On which route does a balloon's volume increase the most in proportion?", ["From 40 m to 30 m", "From 30 m to 20 m", "From 20 m to 10 m", "From 10 m to 0 m"], "10 → 0 m: ×2. 40 → 30 m: only ×1.25 (5/4)."],
    ["12 L cylinder at 200 bar. You have used 1,200 L of air. What is left?", ["100 bar", "150 bar", "50 bar", "80 bar"], "1,200 L / 12 L = 100 bar used. 200 − 100 = 100 bar."],
    ["A cylinder filled to 200 bar at 40 °C is put in water at 15 °C. Its pressure becomes about…", ["184 bar", "200 bar", "75 bar", "215 bar"], "200 × (15 + 273) / (40 + 273) ≈ 184 bar. You calculate with kelvins."],
    ["How many litres of expanded air in a 12 L cylinder at 200 bar?", ["12 L", "2,400 L", "200 L", "1,200 L"], "12 × 200 = 2,400 L at atmospheric pressure."],
    ["Why does effort at depth make you out of breath faster than at the surface?", ["The water is colder", "The regulator gives less oxygen", "You have less nitrogen", "The air is denser, harder to move, and CO₂ builds up"], "Gas density increases with pressure: so does the work of breathing."],
    ["12 L cylinder filled to 200 bar, reserve at 50 bar. What volume of air is available before the reserve?", ["1,800 L", "2,400 L", "600 L", "150 L"], "(200 − 50) × 12 = 1,800 L of expanded air available before reaching the reserve."],
    ["With 1,800 L available and a consumption of 60 L/min at depth, about what endurance?", ["30 min", "60 min", "18 min", "45 min"], "1,800 / 60 = 30 minutes at depth, not counting the ascent or the stops: you always keep a margin."],
    ["A full cylinder is left in the sun and warms up. What does its pressure do?", ["It increases", "It drops", "It does not change", "It becomes zero"], "At constant volume, the pressure of a gas increases with temperature: you do not leave a full cylinder in the sun."]
  ]
});
