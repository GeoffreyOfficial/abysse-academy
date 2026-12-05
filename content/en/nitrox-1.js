/* Abysse Academy · EN content · Nitrox world (1/2). */
AA.content.trans("nx-base", {
  title: "What is nitrox?",
  sub: "More oxygen, less nitrogen",
  essentiel: `<p><b>Nitrox</b> is a mix of nitrogen and oxygen <b>richer in oxygen than air</b> (for example 32% or 36% O₂).</p>
<h3>The benefit</h3><p>Less nitrogen breathed → <b>less dissolved nitrogen</b> → longer no-stop times or a bigger safety margin.</p>
<h3>The limit</h3><p>More oxygen → the Pp O₂ rises faster → <b>lower maximum depth</b>.</p>
<div class="formula">Maximum depth (MOD) = (max Pp O₂ ÷ %O₂ − 1) × 10</div>
<div class="callout ex"><span class="eyebrow">Example</span>Nitrox 32%, max Pp O₂ 1.4 bar: 1.4 ÷ 0.32 = 4.375 bar → 3.375 × 10 ≈ <b>33 m</b>. With 1.6 bar: 1.6 ÷ 0.32 = 5 bar → <b>40 m</b>.</div>
<h3>Equivalent air depth (EAD)</h3>
<div class="formula">EAD = (P abs × %N₂ of the mix ÷ 0.79 − 1) × 10</div>
<p>It gives the depth at which air would make you breathe the same amount of nitrogen: it is what you use to read an air table.</p>
<div class="callout trap"><span class="eyebrow">Always</span><b>Analyse your mix</b> yourself before the dive, and note the % and the MOD on the cylinder. <i>Limits (1.4 or 1.6 bar) and training: to be checked.</i></div>
<h3>Method: the maximum depth (MOD)</h3>
<ol><li>Choose the <b>maximum Pp O₂</b> (often 1.4 or 1.6 bar depending on the federation and use).</li><li>Divide by the <b>oxygen fraction</b>: you get the maximum absolute pressure.</li><li>Subtract 1 bar (the air), multiply by 10.</li><li><b>Round down</b>.</li></ol>
<div class="callout ex"><span class="eyebrow">Example</span>Nitrox 33%, max Pp O₂ 1.4 bar: 1.4 ÷ 0.33 ≈ 4.24 bar; − 1 = 3.24; × 10 ≈ <b>32 m</b>.</div>
<h3>Why less nitrogen = less decompression</h3>
<p>With 32% O₂, there is only 68% nitrogen instead of 79%. At the same depth, you dissolve less nitrogen: it is as if you were diving <b>shallower</b> for decompression (equivalent air depth).</p>{{situ:nx-situ}}`,
  approfondir: `<h3>Why less nitrogen changes everything</h3><p>At the same depth, a 32% nitrox makes you breathe 68% nitrogen instead of 79%. The body absorbs less: on an equal profile, you keep more margin (or you can stay a little longer without a stop). In exchange, oxygen reaches its limit sooner: the maximum depth goes down.</p>
    <div class="callout ex"><span class="eyebrow">Example</span>At 30 m (4 bar), Pp N₂ on air: 4 × 0.79 = 3.16 bar. On 32% nitrox: 4 × 0.68 = 2.72 bar. It is as if you were breathing air at about 24 m (equivalent air depth).</div>
    <div class="callout trap"><span class="eyebrow">Trap</span>Believing that nitrox removes narcosis or lets you dive deeper: it is the opposite for depth.</div>`,
  memo: [["Nitrox", "More O₂, less N₂."], ["MOD", "(Pp max ÷ %O₂ − 1) × 10."], ["EAD", "Equivalent air depth for nitrogen."], ["Before", "Analyse your mix, label the cylinder."]],
  moniteur: ["Which maximum Pp O₂ do we use at the club: 1.4 or 1.6 bar?"],
  quiz: [
    ["Compared with air, nitrox contains…", ["more oxygen and less nitrogen", "less oxygen", "helium", "exactly the same"], "Example: 32% O₂ and 68% N₂ instead of 21/79."],
    ["Maximum depth of a 32% nitrox with a max Pp O₂ of 1.6 bar?", ["33 m", "40 m", "56 m", "66 m"], "MOD: 1.6 ÷ 0.32 = 5 bar absolute, i.e. 4 bar of water → 40 m. Beyond that, the Pp O₂ would exceed 1.6 bar."],
    ["The main advantage of nitrox?", ["Going deeper", "Less dissolved nitrogen", "Breathing less", "Being less cold"], "Less nitrogen: more margin with regard to decompression."],
    ["Before diving on nitrox, you…", ["analyse your mix yourself", "trust your neighbour", "check nothing", "taste the air"], "A mix error changes the maximum depth: you always analyse."],
    ["Why is the maximum depth lower than on air?", ["The mix is heavier", "The Pp O₂ reaches the limit sooner", "Nitrogen is toxic", "The cylinder is smaller"], "More oxygen = higher Pp O₂ at equal depth."],
    ["EAD of a 36% nitrox at 30 m (approximately)?", ["≈ 22 m", "≈ 30 m", "≈ 36 m", "≈ 10 m"], "4 × 0.64 = 2.56 bar of nitrogen; ÷ 0.79 = 3.24 bar → (3.24 − 1) × 10 ≈ 22 m."],
    ["Nitrox 30%, max Pp O₂ 1.4 bar. MOD about?", ["36 m", "43 m", "50 m", "26 m"], "1.4 ÷ 0.30 ≈ 4.67 bar; − 1 = 3.67; × 10 ≈ 36 m."],
    ["You round the MOD…", ["down", "up", "at random", "never"], "Rounding down keeps the Pp O₂ under the limit. Rounding up, you would exceed it by a few hundredths."],
    ["Nitrox 36%, max Pp O₂ 1.6 bar. MOD about?", ["34 m", "44 m", "54 m", "28 m"], "1.6 ÷ 0.36 ≈ 4.44 bar; − 1 = 3.44; × 10 ≈ 34 m."],
    ["A nitrox contains…", ["more oxygen and less nitrogen than air", "less oxygen than air", "helium", "only oxygen"], "Air enriched in oxygen: nitrogen decreases accordingly."],
    ["The higher the O₂ percentage, the more the MOD…", ["decreases", "increases", "does not change", "depends on temperature"], "Oxygen reaches its limit Pp sooner: the maximum depth goes down."],
    ["A 32% nitrox contains about…", ["32% O₂ and 68% nitrogen", "32% nitrogen and 68% O₂", "21% O₂ and 79% nitrogen", "50% of each"], "The percentage given is that of O₂."],
    ["Does nitrox reduce narcosis?", ["Not really: O₂ would be narcotic too", "Yes, it removes it completely at any depth", "Yes, it halves it thanks to less nitrogen", "It always increases it because of oxygen"], "You do not count on it."],
    ["Nitrox is mostly useful…", ["between about 15 and 35 m", "beyond 50 m, to reduce narcosis", "at the surface and in the first 6 m", "only in a pool, for training"], "Where the decompression gain is useful and the MOD compatible."],
    ["Does nitrox tire you less?", ["Often felt, not a safety argument", "Yes, it is proven and guaranteed by studies", "No, it tires more because of oxygen", "It removes all fatigue after the dive"], "You rely on decompression, not on impressions."],
    ["To dive on nitrox, you need…", ["the appropriate nitrox qualification", "only N1 and a recent computer", "no training, just the filler's agreement", "a computer set to 21% to be cautious"], "Specific training."]
  ]
});

AA.content.trans("nx-securite", {
  title: "Diving nitrox safely",
  sub: "Analysis, labelling, computer, oxygen",
  essentiel: `<p>Diving on nitrox adds <b>three reflexes</b> to those of air.</p>
<ol><li><b>Analyse</b>: an oxygen analyser gives the real % of the cylinder. You write it on a label with the <b>MOD</b>, the date and your name.</li>
<li><b>Set the computer</b> to the right O₂ %. Otherwise its calculations (stops, alarms) are wrong.</li>
<li><b>Respect the MOD</b>: never exceed it, even by a few metres.</li></ol>
<h3>The best mix for a dive</h3>
<div class="formula">Ideal % O₂ = max Pp O₂ ÷ P abs at the planned depth</div>
<div class="callout ex"><span class="eyebrow">Example</span>Dive planned at 30 m (4 bar), max Pp O₂ 1.4 bar: 1.4 ÷ 4 = 0.35 → a <b>35% nitrox</b> at most (you round down).</div>
<div class="callout trap"><span class="eyebrow">Equipment</span>Above a certain O₂ %, the equipment must be <b>oxygen compatible</b> (cleaning, greases). <i>Limits and rules: to be checked.</i></div>
<h3>The golden rules of nitrox</h3>
<ul><li><b>Analyse your cylinder yourself</b> before diving and note the percentage.</li><li><b>Set the computer</b> to the right mix.</li><li>Never exceed the <b>MOD</b> written on the cylinder.</li><li>Use <b>oxygen-compatible</b> equipment for rich mixes.</li></ul>{{situ:nx-situ-secu}}`,
  approfondir: `<figure data-diagram="mod"></figure><h3>Reading the diagram</h3><p>For each mix, the bar shows how deep you can go without exceeding the limit Pp O₂. The more oxygen, the shorter the bar. With a limit of 1.4 bar, you keep more margin than with 1.6.</p>
    <div class="callout ex"><span class="eyebrow">Example</span>Dive planned at 28 m. Nitrox 36%: MOD at 1.4 bar ≈ 28.9 m. It is tight: you would prefer a 32% (MOD ≈ 33 m) to keep some margin.</div>
    <div class="callout trap"><span class="eyebrow">Trap</span>Rounding the MOD up. You always round down.</div>`,
  memo: [["Analyse", "Yourself, label % and MOD."], ["Computer", "Set to the right %."], ["MOD", "Never exceeded."], ["Best mix", "Max Pp ÷ planned P abs."]],
  moniteur: ["Which analysis and labelling procedure do we use at the club?"],
  quiz: [
    ["Your computer is set to 21% but you dive on 32% nitrox. Consequence?", ["None", "The oxygen alarms are wrong: risk of exceeding the MOD without warning", "It calculates more stops, that is all", "It switches off"], "The computer does not know your real mix: its Pp O₂ alarms no longer protect you."],
    ["Best mix for 30 m with a max Pp O₂ of 1.4 bar?", ["28%", "35%", "40%", "21%"], "At 30 m, P abs = 4 bar. 1.4 ÷ 4 = 0.35: above 35% O₂, the Pp O₂ would exceed 1.4 bar at 30 m."],
    ["What do you write on a nitrox cylinder's label?", ["The O₂ %, the MOD, the date and the name", "The colour of the cylinder", "Nothing", "The price"], "Anyone who takes the cylinder must know what it contains."],
    ["Who analyses the mix before the dive?", ["The diver themselves", "Nobody", "The pilot", "The first person who comes along"], "You do not dive a mix you have not checked yourself."],
    ["Exceeding the MOD by a few metres is…", ["harmless", "to be absolutely avoided: the Pp O₂ exceeds the limit", "recommended", "compulsory"], "The MOD is calculated so that the Pp O₂ does not exceed the chosen limit: beyond it, the risk of oxygen toxicity increases."],
    ["Equipment for O₂-rich mixes must be…", ["oxygen compatible", "bigger", "yellow", "unimportant"], "Oxygen favours combustion: suitable greases and cleaning are necessary."],
    ["Who analyses the nitrox cylinder's mix?", ["The diver themselves, before the dive", "Nobody", "The filler only", "The computer alone"], "Everyone checks their own gas: a mix error can be serious."],
    ["Your computer is set to air but you dive on 32 nitrox. Consequence?", ["It calculates more cautious decompression but does not monitor your Pp O₂", "Nothing", "It explodes", "It gives you too much time"], "It will not monitor oxygen toxicity: always set it to the right mix."],
    ["Exceeding the MOD mostly exposes you to…", ["the neurological toxicity of oxygen", "narcosis alone", "hypothermia", "nothing"], "Beyond the MOD, the Pp O₂ exceeds the chosen limit: risk of seizures."],
    ["With nitrox, narcosis…", ["still exists (oxygen can be narcotic too)", "disappears totally", "necessarily increases", "only exists at the surface"], "You stay careful: nitrox is not an \"anti-narcosis\" mix."],
    ["A Pp O₂ alarm on the computer. You…", ["ascend a few metres", "carry on the dive watching the screen", "go down a little to check the depth", "mute the alarm and finish the planned route"], "Lower the Pp O₂ straight away."],
    ["Two divers in a dive group have different mixes. The MOD used…", ["is the lower of the two", "is the deeper one, that of the poorer mix", "is the average of the two calculated MODs", "is the guide's, who leads the dive group"], "The dive group respects the most restrictive."],
    ["An unlabelled nitrox cylinder…", ["is not dived before analysis and labelling", "is dived like an air cylinder, without precautions", "is dived limiting the depth to 20 m", "is returned to the club without telling the filler"], "You do not guess a mix."],
    ["Does nitrox allow longer no-stop dives?", ["Yes, at equal depth, generally", "No, never: the safety curve is the same", "Yes, with no limit of time at depth", "Only beyond 40 m depth"], "Less nitrogen, more margin."],
    ["Diving nitrox with a computer set to air remains…", ["cautious for deco, if you monitor the MOD yourself", "forbidden in all cases by federal regulations", "more dangerous for decompression than diving on air", "with no consequence, neither on deco nor on O₂"], "The computer no longer tracks the Pp O₂."],
    ["The main risk specific to nitrox?", ["Oxygen toxicity", "Narcosis, stronger than on air", "DCS, more frequent than on air", "Cold, due to the drier gas"], "Hence the MOD."]
  ]
});

AA.content.trans("nx-pratique", {
  title: "Nitrox in practice",
  sub: "Analyse, label, set, dive",
  essentiel: `<h3>Before the dive</h3>
<ol><li><b>Analysis</b>: the analyser is calibrated on air (21%), then you measure the cylinder. You note the percentage, the MOD, the date and your name on the label or the register.</li><li><b>Labelling</b>: a nitrox cylinder is identified (band, label) so it is not mistaken for an air cylinder.</li><li><b>Computer</b>: set the O₂ percentage and the maximum Pp O₂.</li></ol>
<h3>During the dive</h3>
<p>You respect the <b>MOD</b>. The computer warns if the Pp O₂ becomes too high. Decompression is shorter at equal depth, but you keep good habits (slow speed, routine safety stop).</p>
<h3>Afterwards</h3>
<p>Nitrox does not remove the risk of decompression sickness: it reduces it if you keep the same profile as on air.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Cylinder analysed at 31.6%: do you use 32% to set the computer? No: you set <b>the measured value</b> (31 or 32% depending on the computer, staying cautious) and you calculate the MOD with it.</div>{{situ:nx-situ-pratique}}`,
  approfondir: `<h3>Why so many checks</h3><p>A nitrox cylinder looks like an air cylinder. If you get the mix or the setting wrong, the computer calculates wrongly and the MOD is no longer the right one. Analysis, label and computer setting are three barriers against the same error.</p>
    <div class="callout ex"><span class="eyebrow">Example</span>The analyser reads 21.0% on air, then 33.2% on your cylinder. You note "33% · MOD 32 m (1.4) · date · your name", you set the computer to 33% and 1.4 bar. The dive planned at 30 m is fine.</div>
    <div class="callout trap"><span class="eyebrow">Trap</span>Leaving the computer on "air" or on yesterday's mix.</div>`,
  memo: [["Analysis", "Calibrate at 21%, measure, note."], ["Labelling", "Nitrox cylinder identified."], ["Computer", "Right percentage, right max Pp O₂."]],
  moniteur: [],
  quiz: [
    ["You calibrate the oxygen analyser…", ["on air (21%)", "in the water", "at 100% only", "never"], "The simplest reference is ambient air at 21%."],
    ["Why label a nitrox cylinder?", ["So it is not mistaken for an air cylinder", "For decoration", "To weigh it", "No reason"], "A cylinder mix-up can distort the MOD and the computer."],
    ["Does nitrox remove the risk of DCS?", ["No, it reduces it if the profile stays that of air", "Yes, totally", "It increases it", "It has no link"], "Less nitrogen, less risk, but never zero."],
    ["On the analysis label, you note…", ["the percentage, the MOD, the date, the name", "the colour of the cylinder", "the weather", "nothing"], "Everyone can check the mix before the dive: the label stops a cylinder being taken for another."],
    ["Before diving on nitrox, the computer must be set to…", ["the measured O₂ percentage and the max Pp O₂", "air", "the temperature", "the date"], "Otherwise it monitors neither oxygen toxicity nor the right decompression."],
    ["Your cylinder is analysed at 34%. What was written on yesterday's label says 32%. You use…", ["34%, your own measurement", "32%, it is written", "21%", "the average"], "You rely on your own analysis of the day: the MOD changes with the mix."],
    ["Analysis: the analyser shows 23% in open air. You…", ["recalibrate it before measuring your cylinder", "measure your cylinder anyway", "add 2% to the result", "ignore it"], "On air, it must read 21%: otherwise you recalibrate."],
    ["On a nitrox cylinder's label, you note at least…", ["the analysed O₂ %, the MOD, the date and the name of who analysed", "only the colour of the cylinder", "the regulator's brand", "nothing, the analysis is enough"], "The label lets everyone check the mix before diving."],
    ["Who must analyse the mix before the dive?", ["the diver who is going to use it", "only the filler", "nobody", "the buddy only after the dive"], "You analyse your own cylinder: it is the basic nitrox rule."],
    ["Your computer is set to air while you dive on 32% nitrox. Consequence?", ["it is more cautious on desaturation but does not monitor your Pp O₂", "it is dangerous for desaturation", "no difference", "it refuses to switch on"], "Better to set it to the right mix to follow the MOD and the oxygen (to be validated)."],
    ["You analyse a nitrox cylinder…", ["just before the dive, valve slightly open", "once a season, after filling", "only after the dive, to check", "cylinder closed, from the filler's label"], "Low flow to the analyser."],
    ["The analyser reads 31.6%. You note…", ["31.6% and the calculated MOD", "32%, the nearest round value", "30%, rounding down", "the value asked of the filler, 32%"], "You note the measured value."],
    ["The nitrox filler's log is used to…", ["trace every filling and every analysis", "note all the dives made by the club", "calculate the stops of each nitrox diver", "reserve the nitrox cylinders for the next outing"], "Traceability of each mix."],
    ["A nitrox cylinder is often recognised by…", ["a specific marking", "a compulsory red valve colour", "its smaller size", "its lighter weight"], "The marking depends on the rules in force."],
    ["During a nitrox dive, you also monitor…", ["the depth against the MOD", "the colour of the water and the visibility at the bottom", "the cylinder temperature, which heats up on nitrox", "nothing more than on air: only the deco changes"], "Never exceed the MOD."],
    ["After the nitrox dive, the computer…", ["keeps track of nitrogen and O₂", "clears itself automatically on leaving the water", "must be reset to air before the next dive", "records nothing in nitrox mode"], "It is used for the following dives."]
  ]
});
