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

/* Audit bouteille (lot c) : questions nitrox ajoutées en fin de quiz, traduites. Même format que content/en/rifap-3.js. */
(function () {
  const C = AA.content;
  const T = (id, i, q, ok, bad, e) => { const a = C.byId[id].quiz[i].a, c = bad.slice(); c.splice(a, 0, ok); const arr = []; arr[i] = [q, c, e]; C.trans(id, { quiz: arr }); };
  /* nx-base */
  T("nx-base", 16, "A diver wants to go to 40 m on nitrox 36 (“less nitrogen, so less narcosis”). What do you answer?", "No way: at 40 m, the 36 % is beyond its maximum depth", ["Go ahead: nitrox lets you go deeper than air", "Go ahead, adding a precautionary stop at 6 m", "Go ahead, after lowering the max PO₂ on the computer"], "At 1.4 bar, a 36 % nitrox has a MOD of about 28 m; at 1.6 bar, about 34 m. At 40 m the PO₂ exceeds the limit, and oxygen is still narcotic.");
  T("nx-base", 17, "PN₂ of a 36 % nitrox at 25 m?", "≈ 2.24 bar", ["≈ 1.26 bar", "≈ 2.77 bar", "≈ 3.50 bar"], "Abs. pressure = 3.5 bar; FN₂ = 0.64; 3.5 × 0.64 = 2.24 bar, against 2.77 bar on air.");
  T("nx-base", 18, "Nitrox 32 %, planned dive to 45 m. What can be said?", "Unsuitable mix: its MOD is exceeded", ["It suits: the reduced nitrogen makes up for the depth", "It suits provided the bottom time is limited", "It suits with a computer set to air"], "The MOD of 32 % is about 33 m at 1.4 bar. At 45 m, the PO₂ nears 1.76 bar: neurological danger.");
  T("nx-base", 19, "You read an air table at the actual depth for a dive on 32 % nitrox. Consequence?", "More conservative, but without benefiting from the nitrox", ["Riskier dive: the air table underestimates nitrogen", "Dive impossible: an air table cannot be used here", "Equivalent dive: the mix has no effect on decompression"], "The nitrogen breathed is lower than the air table assumes: the margin increases. You only lose the nitrox advantage.");
  T("nx-base", 20, "Nitrox 40 %, max PO₂ 1.4 bar. MOD approximately?", "25 m", ["35 m", "30 m", "21 m"], "1.4 ÷ 0.40 = 3.5 bar; minus 1 bar = 2.5; × 10 = 25 m.");
  T("nx-base", 21, "To use a nitrox mix directly without calculating the EAD, you need…", "a computer with an adjustable mix or dedicated tables", ["a computer set to air, more conservative", "air tables read at the maximum depth", "a depth gauge graduated in EAD"], "A nitrox computer includes FO₂ and PO₂. Otherwise you need dedicated tables or the EAD method.");
  T("nx-base", 22, "Why is the EAD not used to estimate narcosis?", "Oxygen is narcotic too: the actual depth counts", ["Because the EAD is only calculated at the surface", "Because narcosis depends mostly on temperature", "Because the EAD only concerns the bottom mix"], "The EAD compares nitrogen pressures for decompression. Narcosis depends on all the gases breathed at the actual depth.");
  T("nx-base", 23, "Nitrox dive in the morning, air dive in the afternoon. The morning's residual nitrogen…", "still counts: the computer tracks nitrogen whatever the gas", ["disappears because the afternoon air is a different gas", "does not exist, because nitrox contains less nitrogen", "counts if the interval exceeds two hours"], "Dissolved nitrogen does not vanish because you change cylinder. The computer must be reset to the right mix.");
  T("nx-base", 24, "“With nitrox, I use less air.” This statement is…", "false: consumption depends on effort and depth", ["true: a gas richer in oxygen makes you breathe less", "true: nitrox empties more slowly in the cylinder", "true from 30 m deep"], "You breathe the same volume for a given effort. The advantage of nitrox concerns nitrogen, not consumption.");
  /* nx-securite */
  T("nx-securite", 16, "What is the right order before a nitrox dive?", "Analyse, label, set the computer, announce your MOD", ["Set the computer, analyse, label, announce your MOD", "Label, set the computer, announce your MOD, analyse", "Announce your MOD, set the computer, analyse, label"], "You set the computer with the measured value: so the analysis comes first. Announcing the MOD to your buddy closes the preparation.");
  T("nx-securite", 17, "On a 36 % cylinder, someone wrote “MOD 29 m”. At 1.4 bar, the calculation gives 28.9 m. What do you do?", "I write 28 m: a MOD is always rounded down", ["I keep 29 m: it is the nearest rounding", "I write 30 m, a round figure that is easier to remember", "I erase the MOD: it has no place on the label"], "You always round the MOD down: 1.4 ÷ 0.36 = 3.89 bar, i.e. 28.9 m, so 28 m.");
  T("nx-securite", 18, "To dive to 28 m keeping at most 1.4 bar of PO₂, which nitrox should you fill?", "36 %", ["40 %", "32 %", "38 %"], "1.4 ÷ 3.8 bar = 0.368: you round down, 36 %. Its MOD is 28 m: you are at the limit.");
  T("nx-securite", 19, "Computer setting: 32 %. Actual cylinder content: 36 %. What is the main danger?", "The PO₂ alarm sounds too late", ["The stops are too long, the dive is spoilt", "The computer refuses to start the dive", "Consumption is higher than it displays"], "It thinks you are breathing less oxygen than you really are: the real MOD (28 m) is shallower than the one it monitors (33 m).");
  T("nx-securite", 20, "Conversely, the computer is set to 36 % while the cylinder contains 32 %. Main danger?", "It underestimates nitrogen: stops too short", ["It overestimates PO₂ and cuts the dive short", "It doubles the displayed cylinder consumption", "None: a richer setting is still more conservative"], "It thinks you breathe 64 % nitrogen when it is 68 %: decompression is underestimated. A setting that is too rich is not conservative for nitrogen.");
  T("nx-securite", 21, "Why choose 1.4 bar rather than 1.6 bar of PO₂ on the bottom?", "To keep a margin against oxygen toxicity", ["Because 1.6 bar destroys regulators in a short time", "Because 1.4 bar is imposed by the cylinder manufacturer", "Because narcosis disappears below 1.4 bar"], "The lower the PO₂, the greater the margin. Higher values are reserved for specific cases.");
  T("nx-securite", 22, "Your cylinder is labelled “32 % · MOD 33 m”. Your planned dive goes to 35 m. What do you do?", "Change the plan: stay above 33 m or change mix", ["You dive: 2 m over doesn't matter", "You set the computer to 28 % to gain margin", "You dive, but descend very slowly"], "The MOD is a limit, not an average. You adapt the plan, not the computer.");
  T("nx-securite", 23, "The filler tells you: “It's nitrox, about 32 %.” What do you do?", "Measure it yourself, then calculate with your measurement", ["You set the computer to 32 %, it's close enough", "You subtract 2 % from the stated figure to be safe", "You ask your buddy to confirm their own analysis"], "“About” has no place here: your own measurement sets the MOD and the settings.");
  T("nx-securite", 24, "Why write the date on the analysis label?", "It shows the analysis is recent, the cylinder may have been refilled", ["It indicates the legal validity date of the cylinder", "It is used to calculate the age of the mix for decompression", "It replaces the diver's signature"], "A cylinder can have been emptied and refilled since an old analysis: the date limits the risk of mixing up mixes.");
  /* nx-pratique */
  T("nx-pratique", 16, "After calibration, the analyser does not read 20.9 % in open air. What do you do?", "You don't use it: the cell needs checking", ["You measure anyway and subtract the difference", "You leave it to warm up for an hour in full sun", "You analyse faster, with a stronger flow"], "A worn cell gives false values: the error is not constant. The device is set aside.");
  T("nx-pratique", 17, "When do you read the analyser's value?", "When the display is stable, flow slow and constant", ["From the first seconds, the value climbs fast", "After a strong blast from the valve to purge the sensor", "When the device beeps, without looking at the screen"], "The value settles after a few moments. Reading too early means reading a transient value.");
  T("nx-pratique", 18, "What is the max PO₂ set in the computer for?", "To trigger the alarm when PO₂ reaches this value", ["To adjust the time spent in the water", "To fix the maximum filling pressure of the cylinder", "To replace the O₂ percentage setting"], "The computer compares its calculated PO₂ with the chosen value and alerts: mix and max PO₂ are two separate settings.");
  T("nx-pratique", 19, "Your analysis gives 29 % O₂. For a max PO₂ of 1.4 bar, what MOD do you write on the label?", "38 m", ["43 m", "33 m", "48 m"], "1.4 ÷ 0.29 = 4.83 bar; minus 1 = 3.83; × 10 = 38.3 m, rounded to 38 m.");
  T("nx-pratique", 20, "Between two dives, you go from a 32 % cylinder to a 36 % one. What do you do?", "New analysis, label and setting to 36 %", ["You keep the morning's settings to save time", "You change the percentage only", "You set 34 %, the average of the two"], "Each cylinder has its own mix: analysis, label and setting are redone at each change.");
  T("nx-pratique", 21, "A nitrox cylinder is “topped up” with air to fill it. Consequence?", "The percentage drops: you re-analyse", ["None: the mix stays the same", "The percentage rises a little, through compression", "The cylinder becomes unfit for diving"], "Adding air dilutes the oxygen: the old figure is no longer true and the MOD changes.");
  T("nx-pratique", 22, "Why write the mix and the MOD in your logbook?", "It is the record of your oxygen and nitrogen exposure", ["It is compulsory for the club's insurance only", "It serves to prove your air consumption of the day", "It replaces the label stuck on the cylinder"], "Mix and depth allow you to follow your cumulative exposure, useful for subsequent dives.");
  T("nx-pratique", 23, "The label on your cylinder has been washed off by seawater. What do you do?", "Redo the analysis and relabel", ["You write the percentage from memory", "You dive as on air, to be safe", "You ask the filler what they had written"], "Without a label, nothing proves the contents: you measure again, label, sign.");
  T("nx-pratique", 24, "Why must the gas flow to the sensor stay slow and constant?", "A varying flow distorts the reading", ["So as not to frost the cylinder valve", "So the sensor warms up faster", "To make the cylinder's mix last"], "The cell also reacts to the pressure of the flow: an unstable flow gives an unstable value.");
  /* nx-calculs */
  T("nx-calculs", 16, "With a 28 % nitrox and a max PO₂ of 1.4 bar, how deep can you go at most?", "40 m", ["50 m", "34 m", "28 m"], "1.4 ÷ 0.28 = 5 bar; minus 1 = 4; × 10 = 40 m.");
  T("nx-calculs", 17, "Your cylinder is at 34 % O₂ and your limit at 1.4 bar. What maximum depth do you announce?", "31 m", ["41 m", "36 m", "27 m"], "1.4 ÷ 0.34 = 4.12 bar; minus 1 = 3.12; × 10 = 31.2 m, rounded to 31 m.");
  T("nx-calculs", 18, "You want to dive to 35 m while keeping to 1.4 bar of PO₂. Which mix do you ask the filler for?", "31 %", ["35 %", "28 %", "40 %"], "Abs. pressure = 4.5 bar; 1.4 ÷ 4.5 = 0.311: you round down, 31 %.");
  T("nx-calculs", 19, "For 28 m with a 1.6 bar limit, what is the richest usable nitrox?", "42 %", ["36 %", "32 %", "45 %"], "Abs. pressure = 3.8 bar; 1.6 ÷ 3.8 = 0.421: you round down, 42 %.");
  T("nx-calculs", 20, "For decompression, 25 m on this 32 % mix is equivalent to an air dive at what depth?", "20 m", ["25 m", "15 m", "29 m"], "Abs. pressure 3.5 bar; 3.5 × 0.68 ÷ 0.79 ≈ 3.01 bar; minus 1 = 2.01; × 10 ≈ 20 m.");
  T("nx-calculs", 21, "You are breathing a 32 % nitrox at 38 m. What PO₂ are you subjected to?", "≈ 1.54 bar", ["≈ 1.22 bar", "≈ 1.82 bar", "≈ 1.28 bar"], "Abs. pressure = 4.8 bar; 4.8 × 0.32 = 1.54 bar: above 1.4 bar, just under 1.6.");
  T("nx-calculs", 22, "A student writes: “32 % nitrox, 1.4 bar: 1.4 ÷ 0.32 = 4.375 bar, so 43 m”. The result is wrong. Which explanation is right?", "They did not subtract 1 bar before multiplying by 10", ["They should have divided by 0.68, the nitrogen fraction", "They should have multiplied by 4 and not by 10", "They rounded down when they should have rounded up"], "(4.375 − 1) × 10 = 33.75 m. Forgetting to subtract 1 bar gives a MOD 10 m too deep.");
  T("nx-calculs", 23, "For the nitrogen breathed at 20 m on a 32 % nitrox, a student writes “3 bar × 0.32”. That is wrong. Which explanation is right?", "They used the O₂ share; nitrogen takes 0.68", ["PN₂ is calculated with Boyle's law", "You must divide by abs. pressure, not multiply", "Nitrogen is 0.79 in every mix"], "FN₂ = 1 − FO₂ = 0.68. Mixing up the two fractions spoils every nitrogen calculation.");
  T("nx-calculs", 24, "The computer shows 1.3 bar of PO₂ at 30 m. Which mix is set, approximately?", "32 %", ["28 %", "36 %", "40 %"], "Abs. pressure 4 bar; FO₂ = 1.3 ÷ 4 = 0.325, about 32 %. Calculating backwards checks the setting.");
  T("nx-calculs", 25, "What PO₂ do you breathe on a 32 % nitrox at the bottom of a 40 m dive?", "1.6 bar", ["1.28 bar", "1.12 bar", "2.0 bar"], "Abs. pressure 5 bar; 5 × 0.32 = 1.6 bar: the upper limit, far beyond the MOD at 1.4 bar.");
  T("nx-calculs", 26, "On decompression, you breathe a 50 % nitrox at 18 m. What is the PO₂?", "1.4 bar", ["1.0 bar", "1.8 bar", "0.9 bar"], "Abs. pressure 2.8 bar; 2.8 × 0.50 = 1.4 bar. The mix is therefore at its MOD at 1.4 bar.");
  /* nx-toxo */
  T("nx-toxo", 16, "Which of these signs is NOT a typical warning sign of neurological oxygen toxicity?", "Itching with mottled skin", ["Vision narrowing into a tunnel", "Ringing in the ears", "Twitching of the lips or face"], "Mottling and itching suggest skin DCS. Vision, ears, nausea, twitching, irritability and dizziness make up the list of warning signs.");
  T("nx-toxo", 17, "A buddy convulses at 25 m and loses their regulator. What do you do?", "Hold them, replace the mouthpiece if possible, ascend at a controlled speed", ["Let go to ascend and fetch help", "Take them up as fast as possible, clamping their mouth", "Wait on the bottom for the seizure to end without touching them"], "You keep hold of the victim and keep the airways open during a controlled ascent. You do not block their breathing and you do not abandon them.");
  T("nx-toxo", 18, "A diver had a convulsive seizure at the end of their dive, then feels fine. Do they dive again in the afternoon?", "No: diving over for the day, medical advice", ["Yes, if they choose a mix with less O₂", "Yes, provided they stay above 10 m", "Yes, if they slept for an hour between the dives"], "A seizure is a medical event. Even fully recovered, the diver stops diving and sees a doctor.");
  T("nx-toxo", 19, "A DCS victim breathes pure oxygen at 15 L/min on the boat during the evacuation. Neurological risk from the O₂?", "No risk: PO₂ at the surface stays close to 1 bar", ["High risk: pure O₂ is toxic at any pressure", "Real risk beyond ten minutes of use", "High risk in a victim who breathes slowly"], "At the surface, pure O₂ corresponds to about 1 bar: no neurological danger for the duration of an evacuation. At 6 m it would reach 1.6 bar.");
  T("nx-toxo", 20, "After four days of intense nitrox diving, a diver feels a burning in the chest and coughs on deep breaths, without ever exceeding their MOD. What should you think of?", "Pulmonary toxicity by cumulative dose: rest, medical advice", ["Joint DCS: back into the water to recompress", "A neurological oxygen seizure: dive deeper", "A simple allergy to the mouthpiece rubber"], "Pulmonary toxicity depends on the cumulative dose, not on exceeding the MOD. It is treated by stopping the exposure and seeing a doctor.");
  T("nx-toxo", 21, "The computer shows “O₂ 85 %” mid-dive. What do you do?", "You ascend and end the dive, without diving again soon", ["You carry on calmly: 15 % margin remains", "You change the mix set on the computer", "You descend to finish the planned route"], "The clock nears its limit: you stop, and let the exposure fall before diving again.");
  T("nx-toxo", 22, "The higher the dive's PO₂, the tolerated exposure time…", "decreases, and so does the safety margin", ["increases, because the body quickly gets used to oxygen", "stays the same, only depth matters", "doubles for each extra 0.1 bar of PO₂"], "Toxicity depends on level and duration: at high PO₂, the tolerated time is short.");
  T("nx-toxo", 23, "Nitrox 40 % at 34 m. What is the PO₂, and what should you conclude?", "≈ 1.76 bar: above 1.6 bar, unsuitable dive", ["≈ 1.36 bar: within the limit, valid dive", "≈ 1.40 bar: at the limit, dive possible", "≈ 2.10 bar: always acceptable for a short time"], "4.4 bar × 0.40 = 1.76 bar. The MOD of this mix at 1.6 bar is 30 m: the dive is not permitted.");
  T("nx-toxo", 24, "Which toxicity can occur even if the MOD is never exceeded?", "Pulmonary toxicity, by cumulative dose", ["Neurological toxicity, through narcosis", "Nitrogen narcosis, through depth", "Skin DCS, through cold"], "Paul Bert depends on the PO₂ level, Lorrain Smith on the cumulative dose: you can accumulate a dose without ever crossing the MOD.");
  /* nx-confirme */
  T("nx-confirme", 16, "50 % O₂ decompression gas: down to what depth can you breathe it, with a maximum PO₂ of 1.6 bar?", "≈ 22 m", ["≈ 32 m", "≈ 18 m", "≈ 12 m"], "1.6 ÷ 0.50 = 3.2 bar; minus 1 = 2.2; × 10 = 22 m.");
  T("nx-confirme", 17, "From what depth can you breathe an 80 % nitrox with a max PO₂ of 1.6 bar?", "From 10 m, ascending", ["From 20 m, ascending", "From 6 m, ascending", "At any depth below 40 m"], "1.6 ÷ 0.80 = 2 bar; minus 1 = 1; × 10 = 10 m. Deeper, the PO₂ exceeds the limit.");
  T("nx-confirme", 18, "What is the PO₂ of pure oxygen at 6 m?", "1.6 bar", ["1.0 bar", "1.3 bar", "2.0 bar"], "At 6 m, abs. pressure = 1.6 bar; × 1.00 = 1.6 bar: the upper decompression limit.");
  T("nx-confirme", 19, "You breathe an 80 % nitrox at 12 m by mistake. What is the PO₂, and what is the risk?", "≈ 1.76 bar: risk of an oxygen seizure", ["≈ 0.96 bar: no particular risk", "≈ 1.20 bar: risk of narcosis", "≈ 2.2 bar: risk of immediate DCS"], "2.2 bar × 0.80 = 1.76 bar: above the limit. A neurological seizure becomes possible.");
  T("nx-confirme", 20, "If you lose your decompression gas, what do you do?", "I switch back to the bottom gas and extend the stops", ["I ascend to the surface without stops", "I breathe my buddy's gas without telling them", "I carry on the stop breathing nothing"], "You go back to the bottom gas: the computer lengthens the stops. You warn your buddy and follow the emergency plan.");
  T("nx-confirme", 21, "Why is the decompression regulator also marked with the mix and the MOD?", "So it is not picked up by mistake at great depth", ["So the filler recognises it faster", "To tell the regulator from the air cylinder's", "To calculate its consumption separately"], "A decompression gas is breathed below its MOD: the marking avoids grabbing it at depth, where it is toxic.");
  T("nx-confirme", 22, "A multi-gas computer knows three gases, but you carried only two. Consequence?", "Decompression may be wrong: it plans a gas you don't have", ["None: it automatically ignores the missing gas", "The computer is more conservative, so it is harmless", "It picks the richest O₂ gas by itself"], "Only the gases actually carried must be declared: otherwise the decompression relies on a gas you cannot breathe.");
  T("nx-confirme", 23, "How do you size the decompression gas to carry?", "Planned stop duration, with a margin for delays", ["A full cylinder, whatever the dive", "Half the bottom gas, as a general rule", "A fixed quantity that does not depend on the plan"], "You calculate the need from the planned decompression, with a margin for the unexpected. A cylinder “at random” makes no sense.");
  T("nx-confirme", 24, "You are breathing pure O₂ at the 6 m stop. A swell carries you to 9 m. What do you do?", "I go back up towards 6 m at once or switch to the bottom gas", ["I stay there: 3 m more doesn't matter", "I go down further to steady my stop", "I silence the alarm and finish the whole stop"], "At 9 m, the PO₂ of pure oxygen reaches 1.9 bar: above the limit. You correct it immediately.");
})();
