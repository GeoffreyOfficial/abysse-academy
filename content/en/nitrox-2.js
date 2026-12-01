/* Abysse Academy · EN content · Nitrox world (2/2). */
AA.content.trans("nx-calculs", {
  title: "Nitrox calculations",
  sub: "Dalton, MOD, best mix, EAD",
  essentiel: `<p>All nitrox calculations come from a single law: <b>Dalton</b>. Pp O₂ = absolute P × O₂ fraction.</p>
<h3>The MOD (maximum operating depth)</h3>
<p>Max absolute P = max Pp O₂ ÷ FO₂. Subtract 1 bar and multiply by 10 to get the depth.</p>
<p><i>Example</i>: nitrox 32%, max Pp O₂ 1.4 bar → 1.4 ÷ 0.32 = 4.375 bar → about 33.7 m, rounded down to <b>33 m</b>.</p>
<h3>The best mix</h3>
<p>FO₂ = max Pp O₂ ÷ absolute P at the planned depth, <b>rounded down</b>.</p>
<p><i>Example</i>: 25 m (3.5 bar), max Pp O₂ 1.4 → 1.4 ÷ 3.5 = 0.40 → <b>40%</b>.</p>
<h3>The EAD (equivalent air depth)</h3>
<p>It is the depth at which air would have the same Pp N₂. EAD = (absolute P × FN₂ ÷ 0.79 − 1) × 10.</p>
<p><i>Example</i>: nitrox 32% at 30 m → 4 × 0.68 ÷ 0.79 = 3.44 bar → about <b>24 m</b>.</p>
<h3>Always round conservatively</h3>
<ul><li>MOD: <b>down</b>.</li>
<li>Best mix: <b>down</b> (less O₂).</li>
<li>EAD: <b>up</b> (deeper).</li></ul>
<h3>In practice</h3><div class="callout ex"><span class="eyebrow">Example · the MOD step by step</span><p>Nitrox 36%, max Pp O₂ 1.4 bar. Max absolute pressure = 1.4 ÷ 0.36 = <b>3.89 bar</b>. Depth = (3.89 − 1) × 10 = <b>28.9 m</b>, rounded conservatively to <b>28 m</b>. For the MOD you always round towards the shallower depth.</p></div>{{situ:nx-situ-calc}}`,
  memo: [["Dalton", "Pp O₂ = absolute P × FO₂."], ["MOD", "Max Pp O₂ ÷ FO₂, rounded down."], ["EAD", "Absolute P × FN₂ ÷ 0.79, rounded up."]],
  moniteur: ["Which max Pp O₂ values does the club use for the bottom and for decompression?"],
  quiz: [
    ["The law behind all nitrox calculations?", ["Boyle-Mariotte", "Dalton", "Henry", "Charles"], "Partial pressure = absolute P × fraction."],
    ["Pp O₂ of a nitrox 32% at 30 m?", ["≈ 0.96 bar", "≈ 1.28 bar", "≈ 1.60 bar", "≈ 1.12 bar"], "4 bar × 0.32 = 1.28 bar."],
    ["MOD of a nitrox 32% with max Pp O₂ 1.4 bar, approximately?", ["40 m", "30 m", "33 m", "36 m"], "1.4 ÷ 0.32 = 4.375 bar → 33.7 m, rounded down to 33 m."],
    ["Best mix for 25 m with max Pp O₂ 1.4 bar?", ["32%", "36%", "40%", "45%"], "1.4 ÷ 3.5 = 0.40."],
    ["The calculated best mix is rounded…", ["up, more O₂", "down, less O₂", "to the nearest round figure", "however you like"], "Less O₂ = lower Pp O₂ = conservative."],
    ["The EAD is rounded…", ["down", "up, deeper", "to the nearest ten", "it is never rounded"], "Deeper = more conservative decompression."],
    ["EAD of a nitrox 32% at 30 m, approximately?", ["≈ 30 m", "≈ 24 m", "≈ 18 m", "≈ 34 m"], "4 × 0.68 ÷ 0.79 ≈ 3.44 bar → 24.4 m."],
    ["Pp O₂ of a nitrox 36% at 20 m?", ["≈ 0.72 bar", "≈ 1.08 bar", "≈ 1.44 bar", "≈ 0.36 bar"], "3 bar × 0.36 = 1.08 bar."],
    ["MOD of a nitrox 40% with max Pp O₂ 1.6 bar?", ["30 m", "40 m", "25 m", "35 m"], "1.6 ÷ 0.40 = 4 bar → 30 m."],
    ["If the chosen max Pp O₂ goes down, the MOD…", ["increases", "decreases", "does not change", "doubles"], "You accept less O₂ at the bottom."],
    ["To calculate the MOD, you start from…", ["the max Pp O₂ and the O₂ fraction", "the max Pp N₂ and the nitrogen fraction of the mix", "the planned depth and the dive duration", "the cylinder pressure and its volume in litres"], "Max absolute P = max Pp O₂ ÷ FO₂."],
    ["FN₂ of a nitrox 36%?", ["0.36", "0.64", "0.79", "0.21"], "1 − 0.36 = 0.64."],
    ["What is the EAD used for?", ["To know the Pp O₂ at the bottom of the site", "To use an air decompression method", "To choose the colour of the cylinder label", "To calculate air consumption at the bottom"], "You decompress as if on air at that depth."],
    ["A nitrox 32% at 33 m with max Pp O₂ 1.4 bar is…", ["at the limit of the MOD", "well within the MOD", "well beyond the MOD", "unrelated to the MOD"], "4.3 bar × 0.32 ≈ 1.38 bar."],
    ["Pp O₂ of air at 40 m?", ["≈ 0.84 bar", "≈ 1.05 bar", "≈ 1.40 bar", "≈ 0.21 bar"], "5 bar × 0.21 = 1.05 bar."],
    ["For a 30 m dive, a nitrox 40% with max Pp O₂ 1.4 bar…", ["is usable", "exceeds the max Pp O₂", "is the best mix", "is too lean in O₂"], "4 × 0.40 = 1.6 bar > 1.4."]
  ]
});

AA.content.trans("nx-toxo", {
  title: "Oxygen toxicity",
  sub: "Neurological, pulmonary, prevention",
  essentiel: `<p>Oxygen is essential, but <b>toxic under pressure</b>. With nitrox, it is what sets the limits.</p>
<h3>Neurological toxicity (Paul Bert effect)</h3>
<ul><li>When the <b>Pp O₂ is too high</b>, even for a short time.</li>
<li>Possible signs: visual disturbances, ringing in the ears, nausea, facial twitching, irritability, dizziness, then <b>convulsions</b> without warning.</li>
<li>A convulsion underwater can make you lose the mouthpiece: risk of <b>drowning</b>.</li>
<li>Aggravating factors: <b>effort</b>, <b>cold</b>, <b>CO₂</b> (breathlessness), fatigue.</li></ul>
<h3>Pulmonary toxicity (Lorrain Smith effect)</h3>
<ul><li>When you breathe a <b>moderate Pp O₂ for a long time</b> (several dives, long exposures).</li>
<li>Signs: irritation, cough, breathing discomfort.</li>
<li>Mostly concerns long, repeated dives, and oxygen therapy.</li></ul>
<h3>Prevention</h3>
<ul><li>Respect the <b>max Pp O₂</b> and therefore the <b>MOD</b>.</li>
<li>Set the <b>computer</b> to the right mix: it tracks the exposure (CNS clock).</li>
<li>Avoid effort and breathlessness at depth.</li></ul>
<div class="callout trap"><span class="eyebrow">To validate</span>The maximum Pp O₂ values used (bottom, decompression) and the exposure limits depend on the training scheme and on the organisation. Check with your instructor.</div>
<h3>In practice</h3><div class="callout ex"><span class="eyebrow">Example · the warning signs</span><p>At 34 m on a Nitrox 40%, a diver sees their field of vision narrowing and their lips trembling. These are possible signs of neurological oxygen toxicity, which can come before a <b>seizure</b>. You ascend a few metres immediately and end the dive. Better still: never exceed the MOD.</p></div>{{situ:nx-situ-toxo}}`,
  memo: [["Neurological", "Pp O₂ too high: convulsions, risk of drowning."], ["Pulmonary", "Long exposure: cough, discomfort."], ["Prevent", "MOD, computer set, no effort."]],
  moniteur: ["Which max Pp O₂ does the club use?"],
  quiz: [
    ["Neurological O₂ toxicity appears when…", ["the Pp O₂ is too high", "you breathe air for hours at the surface", "the Pp O₂ is too low during the ascent", "you dive for a long time in warm, shallow water"], "Paul Bert effect."],
    ["The main danger of a convulsion underwater?", ["Losing the mouthpiece and drowning", "Higher air consumption", "Joint DCS", "Losing the mask, no serious consequence"], "Hence the strict respect of the MOD."],
    ["Which factor aggravates neurological toxicity?", ["Complete rest, lying on the bottom", "Effort and breathlessness", "Warm, clear, calm water", "A slow descent along the line"], "CO₂ increases sensitivity."],
    ["Pulmonary toxicity (Lorrain Smith) mostly concerns…", ["a very high, brief Pp O₂", "a moderate but long exposure", "shallow air dives", "a fast descent"], "Long, repeated dives."],
    ["Convulsions caused by O₂ are often…", ["preceded by clear signs every time", "sudden, sometimes without warning", "slow and gradual over hours", "impossible below 40 m"], "You do not count on warning signs."],
    ["How does the computer help prevent toxicity?", ["It tracks O₂ exposure if correctly set", "It raises the Pp O₂ at the stop to compensate", "It supplies pure oxygen on an alarm at the bottom", "It is only for decompression, not for oxygen"], "CNS clock and MOD alarm."],
    ["Possible signs before a seizure?", ["Blurred vision, ringing in the ears, twitching", "Euphoria and laughter, like narcosis", "Joint pain after the dive", "Itching and skin mottling"], "But they may be absent."],
    ["Preventing neurological toxicity means first of all…", ["respecting the MOD", "diving longer", "drinking a lot", "descending fast"], "The MOD comes from the max Pp O₂."],
    ["A nitrox diver has facial twitching at the bottom. You…", ["ascend a few metres and end the dive", "continue the dive, watching them closely", "descend a little to reassure them near the bottom", "have them kick hard to see if they recover"], "Lower the Pp O₂ immediately."],
    ["Cold, as far as O₂ toxicity is concerned…", ["favours it", "protects against it", "changes nothing", "eliminates it"], "Like effort and fatigue."],
    ["Pulmonary toxicity shows up as…", ["cough, irritation, breathing discomfort", "sudden convulsions without warning at the bottom", "euphoria and confusion like narcosis", "tingling in the hands and feet"], "It is slow and usually reversible."],
    ["Why is the MOD of nitrox shallower than for air?", ["More O₂: the max Pp O₂ is reached sooner", "Less nitrogen: narcosis is stronger at the bottom", "A nitrox cylinder is filled less than an air one", "The gas density is higher and slows the flow"], "More FO₂ = less depth."],
    ["Breathing air at 66 m, as far as oxygen is concerned, is…", ["exceeding 1.6 bar of Pp O₂", "staying below 1 bar of Pp O₂", "without any O₂-related risk", "a normal Pp O₂"], "7.6 bar × 0.21 ≈ 1.6 bar: air has its O₂ limit too."],
    ["The Paul Bert effect is…", ["neurological O₂ toxicity", "pulmonary oxygen toxicity", "narcosis due to nitrogen at depth", "spinal-cord decompression sickness"], "Paul Bert: neurological; Lorrain Smith: pulmonary."],
    ["Breathlessness at 30 m on nitrox is dangerous because…", ["CO₂ makes you more sensitive to O₂", "it lowers the Pp O₂ and tires the diver", "it reduces consumption and misleads the diver", "it removes narcosis and gives too much confidence"], "You stop, stabilise, ascend a little."],
    ["Who sets the max Pp O₂ used for a dive?", ["The training scheme and the organisation", "Each diver, according to how they feel that day", "The cylinder manufacturer, according to volume", "The filler, according to the mix available"], "Check with your instructor."]
  ]
});

AA.content.trans("nx-confirme", {
  title: "Towards advanced nitrox",
  sub: "Richer mixes, gas switching",
  essentiel: `<p><b>Advanced nitrox</b> widens the scope: mixes richer in oxygen and the use of a nitrox to <b>speed up decompression</b>.</p>
<h3>What changes</h3>
<ul><li><b>Richer</b> mixes, therefore shallower MODs: discipline on depth becomes vital.</li>
<li>Sometimes <b>two gases</b>: a bottom mix and a decompression mix.</li>
<li><b>Oxygen-compatible</b> equipment for the rich mixes.</li></ul>
<h3>Switching gas</h3>
<ol><li>On reaching the planned depth (shallower than the MOD of the deco mix), you stop and stabilise.</li>
<li>You <b>identify</b> the cylinder and the regulator (label, MOD, hose colour).</li>
<li>Your <b>buddy checks</b>: right regulator, right MOD, right depth.</li>
<li>You switch to the regulator and <b>set the computer</b> to the new gas.</li></ol>
<p>A gas error (a rich mix breathed too deep) can cause an <b>oxygen seizure</b>.</p>
<div class="callout trap"><span class="eyebrow">To validate</span>The advanced nitrox scheme (permitted mixes, decompression max Pp O₂, depths) is set by the federation. Check with your instructor before any practice.</div>
<h3>In practice</h3><div class="callout ex"><span class="eyebrow">Example · the gas switch</span><p>At the end of the dive, at 6 m, you switch to a cylinder with 80% oxygen to speed up decompression. Before breathing from it, the dive group checks: right cylinder, right depth (shallower than its MOD), right regulator, and the computer switched to this gas. Getting the gas wrong at depth can cause an oxygen seizure.</p></div><div class="callout trap"><span class="eyebrow">To validate</span><p>Mixes and uses allowed at Advanced Nitrox according to the FFESSM.</p></div>{{situ:nx-situ-conf}}`,
  memo: [["Advanced", "Rich mixes and decompression nitrox."], ["Gas switch", "Stop, identify, have it checked, set the computer."], ["Danger", "Rich mix too deep: hyperoxia."]],
  moniteur: ["Which mixes and which Pp O₂ values for advanced nitrox at the club?"],
  quiz: [
    ["Advanced nitrox notably allows…", ["using a nitrox for decompression", "diving deeper than on air thanks to oxygen", "removing stops, whatever the dive", "diving without a computer, using nitrox tables"], "Richer mixes and deco gas."],
    ["The richer a mix is in O₂, the more its MOD is…", ["deep", "shallow", "the same as air", "irrelevant"], "Discipline on depth becomes vital."],
    ["Before switching gas, the diver…", ["stops, stabilises, identifies the regulator", "switches while ascending, without stopping, to save time", "asks the guide to choose the regulator for them", "switches at the bottom, at the maximum depth of the dive"], "Then the buddy checks."],
    ["During the gas switch, the buddy…", ["checks regulator, MOD and depth", "carries on ascending", "switches gas at the same time without looking", "only watches the time"], "Double check."],
    ["After the gas switch, you set…", ["the computer to the new mix", "the BCD to maximum to stay stable", "the surface marker buoy to mark the stop", "the stop depth, deeper"], "Otherwise the deco and the O₂ tracking are wrong."],
    ["Breathing the rich deco gas at the bottom causes a risk of…", ["hyperoxia (neurological seizure)", "stronger narcosis than with air at the bottom", "immediate DCS on the next ascent", "breathlessness only, with no other consequence"], "The Pp O₂ far exceeds the limit."],
    ["Equipment for rich mixes must be…", ["oxygen-compatible", "greased with ordinary oil", "the same as for air", "plastic only"], "Fire risk with ordinary greases."],
    ["Why does a rich nitrox speed up decompression?", ["Less nitrogen: it is eliminated faster", "It cools the tissues and slows the bubbles", "It increases the ambient pressure at the stop", "It removes narcosis and calms the diver"], "Stronger elimination gradient."],
    ["You identify the right regulator thanks to…", ["the label, the MOD and the marking", "the position of the cylinder on the left side", "the order in which they were assembled", "the different sound of each regulator"], "Clear marking is essential."],
    ["The gas switch is made at a depth…", ["equal to or shallower than the gas MOD", "deeper than its MOD, to have a margin", "any depth, the computer corrects automatically", "always 30 m, whatever the mix used"], "Never deeper than the MOD."],
    ["With two gases, the main risk of error is…", ["breathing the wrong gas too deep", "using more air because of the two cylinders", "losing the mask while handling the regulators", "missing the descent because of the weight of two cylinders"], "Hence the strict procedures."],
    ["Advanced nitrox demands above all…", ["rigour, procedures, cross-checking", "a bigger cylinder and a second regulator", "a deeper dive than for basic nitrox", "less preparation, since the computer handles everything"], "An error is costly."],
    ["Each rich nitrox cylinder is analysed…", ["by the diver before the dive", "once a year, during the visual inspection", "by the filler only, who is responsible for it", "never: the filling station is reliable"], "As for any nitrox."],
    ["A multi-gas computer, if wrongly set, can…", ["give a wrong decompression", "change nothing, it detects the gas by itself", "double the MOD shown on the screen", "remove the ascent speed alarm"], "It must know each gas."],
    ["A diver did not have their gas switch checked. The risk?", ["Breathing the wrong mix without noticing", "Saving time on the decompression stop", "Using a little less gas during the deco", "None, the computer always warns the diver"], "That is what the buddy check is for."],
    ["Who sets the advanced nitrox scheme?", ["The federation", "Each diver", "The computer manufacturer", "The filler"], "Check with your instructor."]
  ]
});
