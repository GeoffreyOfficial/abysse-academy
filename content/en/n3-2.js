/* Abysse Academy · EN content · N3 world (2/3). */
AA.content.trans("n3-tables", {
  title: "Tables: procedures and cases",
  sub: "Reading, rounding, fast ascent, altitude, flying",
  essentiel: `<p>The N3 exam asks you to <b>plan</b> a dive with stops and to know how to react when it does not go as planned. Here we work on the <b>method</b>; the values are read on <b>your official table</b>.</p>
<h3>The parameters</h3>
<ul><li><b>Depth</b>: the maximum depth reached, even for a short moment.</li>
<li><b>Duration</b>: from the start of the descent to <b>leaving the bottom</b> (start of the ascent).</li>
<li><b>Rounding</b>: if the exact value does not exist, you take the <b>next line up</b> (depth and duration). Always on the safe side.</li></ul>
<h3>The ascent</h3>
<p>Speed imposed by the table up to the first stop, stops at the indicated depth (reference: the chest), a slower speed between stops and up to the surface. The <b>total ascent time</b> (TAT) is used to plan the air needed.</p>
<h3>Successive and consecutive dives</h3>
<p>End of the 1st dive: a <b>group</b> (letter). During the interval, the residual nitrogen decreases. For the 2nd dive: residual nitrogen + depth → a <b>penalty</b> in minutes to add to the actual duration. Interval too short: <b>a single dive</b> (greatest depth, durations added together). Very long interval: an isolated dive.</p>
<h3>When it does not go as planned</h3>
<ul><li><b>Ascent too fast</b>: the table provides a procedure (go back down if it is possible without danger, increased stops). If you cannot: oxygen, monitoring, no new dive.</li>
<li><b>Interrupted stop</b> (incident, air): the table's procedure, or at the surface oxygen and monitoring.</li>
<li><b>Dive deeper or longer than planned</b>: you reread the table with the real parameters, and the air must keep up.</li></ul>
<div class="callout trap"><span class="eyebrow">To validate</span>Intervals, speeds and exact procedures depend on the table used (MN90 or other): read them on your official table and have your instructor validate them.</div><h3>In practice</h3><div class="callout ex"><span class="eyebrow">Example · reading a table without copying the figures</span><p>Your dive: 31 m maximum, 22 minutes. You do not read the 30 m line: you take the <b>next depth up</b>. For the duration, the same: the line <b>just above</b> 22 min. You read the stops and the group letter. Always round on the safe side.</p></div><h3>Special procedures to know</h3>
      <p><b>Fast ascent</b>: with no symptoms and within 3 minutes, re-immersion at half depth for 5 min, stops for the maximum depth with the total duration, a 3 m stop of at least 2 min. With a symptom: never re-immerse.</p>
      <figure data-diagram="rr-flow"></figure>
      <p><b>Altitude</b>: atmospheric pressure is lower, so the pressure ratio on the ascent is greater. You use a table or an "altitude" mode adapted to it, stops at corrected depths and slower speeds.</p>
      <div class="callout check"><span class="eyebrow">To validate with your instructor</span>The exact procedures of your federal table: fast ascent, interrupted stop, slow ascent, altitude diving, oxygen at the stop.</div>{{situ:n3-situ-tables}}`,
  approfondir: `<h3>Altitude</h3>
<p>Above about 300 m of altitude, the surface pressure is lower: the ratio between bottom pressure and surface pressure is <b>greater</b> than at sea level for the same depth. "Sea" tables no longer apply: you use an altitude method (specific tables, fictitious depth, computer in altitude mode). Going up to altitude just after a dive (mountain pass, mountain road) causes the same problem as flying.</p>
<h3>Flying after diving</h3>
<p>The cabin is pressurised to an equivalent altitude of about 1,800 to 2,400 m: the pressure drops, and the remaining nitrogen can form bubbles. You respect the delay advised by the computer or by the recommendations (often at least 12 h after a single dive, more after several days or with stops).</p>
<h3>Table and computer together</h3>
<p>The computer tracks your real profile and often gives more no-stop time than the table, which assumes you stayed at the maximum the whole time. But if it fails, the table plus a watch and a depth gauge get you back. In a dive group, you follow the most restrictive one.</p>`,
  memo: [["Depth", "The maximum reached, even for an instant."], ["Duration", "From the start of the descent to leaving the bottom."], ["Rounding", "Next line up, depth and duration."], ["Successive", "Group → residual nitrogen → penalty added to the duration."], ["Consecutive", "Interval too short: a single dive."], ["Altitude, flying", "Lower surface pressure: adapted method, delay before going up."]],
  moniteur: ["Which fast-ascent procedure do we apply with our table?", "Which delay before flying does the club use?"],
  quiz: [
    ["You reached 33 m for a minute, then spent the rest at 25 m. Which depth do you use in the table?", ["25 m", "29 m, the average", "33 m, rounded to the next line up", "30 m, the nearest line"], "The table works with the maximum depth, rounded to the equal or next line up. The computer, for its part, tracks the real profile."],
    ["The dive duration to use in the table is counted…", ["from immersion to leaving the water", "from the start of the descent to leaving the bottom", "from reaching the bottom to leaving the bottom", "from the start of the descent to the first stop"], "It stops when you leave the bottom to ascend. The ascent and the stops do not count in this duration."],
    ["Your exact duration does not exist in the table. You take…", ["the next duration down", "the next duration up", "the nearest", "the average of the two"], "Always rounding on the safe side."],
    ["What is the group letter given at the end of a dive for?", ["Choosing the ascent speed", "Calculating a successive dive", "Setting the stop duration", "Recording the diver's level"], "It measures the remaining nitrogen: with the interval, you get the residual nitrogen and then the penalty."],
    ["The penalty of a successive dive is added…", ["to the depth", "to the actual duration of the 2nd dive", "to the duration of the interval", "to the 3 m stop"], "Fictitious duration = actual duration + penalty. You then read the table with this duration and the depth of the 2nd dive."],
    ["Two dives separated by an interval too short for a successive dive. You calculate…", ["two isolated dives, with no penalty", "a successive dive with the maximum penalty", "a single one: maximum depth, durations added", "the 2nd dive alone, the most recent"], "It is a consecutive dive: the body did not have time to desaturate, so you treat them as one."],
    ["The TAT is…", ["the total duration of the dive", "the total ascent time, stops included", "the duration of the longest stop", "the ascent time up to the 1st stop"], "It is used to plan the ascent air: TAT × average consumption × average pressure."],
    ["Ascent too fast and you cannot go back down (no more air). At the surface, you…", ["dive again quickly with another cylinder", "give O₂, monitor, no other dive", "wait an hour then dive again to 6 m", "do a 3 m stop holding your breath"], "You treat it as a DCS risk: oxygen, monitoring, DP informed, no new dive."],
    ["Why are \"sea\" tables unsuitable in a mountain lake?", ["Fresh water is denser", "The surface pressure is lower", "The water is always colder there", "Narcosis is stronger there"], "The bottom/surface pressure ratio is greater for the same depth: you need an altitude method."],
    ["Why avoid a mountain pass road just after a sea dive?", ["Because of motion sickness", "Pressure drops at altitude, as on a plane", "The cold of the pass favours cramps", "It is only a problem after 3 dives"], "Going up to altitude lowers the ambient pressure: the remaining nitrogen can form bubbles."],
    ["During a dive planned to 30 m, you go down to 36 m. For the ascent, you…", ["follow the table at 30 m, it was planned", "reread the table with 36 m (next line up)", "average 30 and 36 m", "add 6 minutes to the stop"], "You calculate with the real parameters. And you check that the air is enough for the new ascent."],
    ["At the stop, which part of the body is at the indicated depth?", ["The fins", "The chest", "The mask", "The computer on the wrist, whatever the position"], "It is the lungs that count: the chest at the depth of the stop."],
    ["Why does the computer often give more no-stop time than the table?", ["It is less cautious than the table", "It tracks the real profile, not the maximum", "It does not count the descent time", "It ignores the nitrogen of past dives"], "The table assumes the worst (square) profile. The computer tracks each real metre."],
    ["In a dive group, two computers do not give the same stop. You follow…", ["the less restrictive", "the more restrictive", "the guide's", "the table, by default"], "You stay together and take the greatest margin."],
    ["Your computer fails at the bottom, you have a table. You also need…", ["nothing else", "a watch and a depth gauge", "a compass", "a backup pressure gauge"], "Without depth or time, the table is useless: that is why you dive with a backup."],
    ["A stop was interrupted by an incident. What you do depends on…", ["the guide's computer only", "your table's procedure and the situation", "the dive duration only", "the stop depth only"], "Tables provide procedures. At the surface, you monitor and give oxygen at the slightest sign."]
  ]
});

AA.content.trans("n3-gaz", {
  title: "Gases at depth",
  sub: "Narcosis, oxygen toxicity, Dalton applied",
  essentiel: `<p>Beyond 40 m, partial pressures become high. Two gases cause problems: <b>nitrogen</b> (narcosis) and <b>oxygen</b> (toxicity).</p>
<div class="formula">Pp gas = absolute P × % of the gas</div>
<div class="tbl"><table><tr><th>Depth</th><th>Abs. P</th><th>Pp N₂ (air)</th><th>Pp O₂ (air)</th></tr>
<tr><td>30 m</td><td>4 bar</td><td>3.16 bar</td><td>0.84 bar</td></tr>
<tr><td>40 m</td><td>5 bar</td><td>3.95 bar</td><td>1.05 bar</td></tr>
<tr><td>50 m</td><td>6 bar</td><td>4.74 bar</td><td>1.26 bar</td></tr>
<tr><td>60 m</td><td>7 bar</td><td>5.53 bar</td><td>1.47 bar</td></tr></table></div>
<h3>Narcosis (rapture of the deep)</h3>
<p>Nitrogen under high pressure acts as an anaesthetic: euphoria or anxiety, fixed ideas, slowness, reading errors. It is <b>very variable</b> from one day to the next. It <b>disappears when you ascend</b> a few metres. It is worsened by cold, fatigue, stress, effort, alcohol, carbon dioxide.</p>
<h3>Oxygen</h3>
<p>Beyond about <b>1.6 bar of Pp O₂</b>, oxygen becomes toxic for the nervous system (convulsions possible, fatal underwater). With air, this threshold is reached at about <b>66 m</b>: it is one of the reasons for the 60 m limit.</p>
<div class="callout ex"><span class="eyebrow">Example</span>At 55 m on air: absolute P = 6.5 bar; Pp N₂ = 6.5 × 0.79 ≈ 5.1 bar; Pp O₂ = 6.5 × 0.21 ≈ 1.37 bar.</div>
<h3>Reading narcosis in yourself and in others</h3>
<p>Narcosis gives no warning: you do not always feel it in yourself. The signs are often seen <b>in your buddy</b>:</p>
<ul><li>fixed stare, slow answers to signals, repeated gestures;</li><li>laughing for no reason or, on the contrary, sudden anxiety;</li><li>reading errors: pressure gauge or computer reread several times;</li><li>forgetting the plan (turnaround, ascent pressure).</li></ul>
<p><b>Reflex</b>: signal "something is wrong", you ascend <b>a few metres</b> together, stabilise, check the air. If it does not pass, you end the dive.</p>
<h3>Method: calculating a partial pressure without mistakes</h3>
<ol><li>Depth → <b>absolute pressure</b>: 1 + depth ÷ 10.</li><li>Percentage → <b>fraction</b>: 21% = 0.21; 79% = 0.79.</li><li>Pp = abs. P × fraction.</li></ol>
<div class="callout ex"><span class="eyebrow">Example</span>At 45 m: absolute P = 5.5 bar. Pp O₂ = 5.5 × 0.21 ≈ 1.16 bar; Pp N₂ = 5.5 × 0.79 ≈ 4.35 bar.</div>
<div class="callout ex"><span class="eyebrow">The other way round</span>At what depth does air reach a Pp O₂ of 1.4 bar? 1.4 ÷ 0.21 ≈ 6.67 bar absolute; − 1 = 5.67 bar of water; × 10 ≈ <b>56 m</b>.</div>{{situ:n3-situ-gaz}}`,
  approfondir: `<h3>CO₂, the hidden enemy</h3>
<p>At depth, the air is denser: breathing takes more effort, and carbon dioxide builds up faster. Yet CO₂ <b>worsens narcosis</b> and favours breathlessness. Hence the rule: at depth, <b>no effort</b>, long exhalation, a high-performance regulator.</p>
<h3>Why does nitrogen make you drowsy?</h3>
<p>Nitrogen dissolves in fats, notably in the membranes of nerve cells. Under high pressure, it disturbs the transmission of the nerve impulse, like certain anaesthetic gases. That is why narcosis resembles drunkenness and why it <b>disappears as soon as the pressure drops</b>.</p>
<h3>The two toxicities of oxygen</h3>
<ul><li><b>Neurological</b> (Paul Bert effect): high Pp O₂, rapid effect, convulsions. It is the risk of deep air diving and of nitrox.</li>
<li><b>Pulmonary</b> (Lorrain Smith effect): more moderate Pp O₂ but for a long time (prolonged oxygen therapy, technical dives). Lung irritation.</li></ul>`,
  memo: [["Pp", "Abs. P × % of the gas."], ["Narcosis", "Variable, worsened by cold, effort, stress. Disappears on ascending."], ["O₂", "Toxic beyond about 1.6 bar (≈ 66 m on air)."], ["CO₂", "Effort increases it and worsens everything."], ["Narcosis in the other", "Fixed stare, slowness, laughter or anxiety: you ascend a few metres."], ["Pp", "1) Abs. P 2) fraction 3) multiply."], ["Neurological O₂", "Paul Bert: convulsions, high Pp O₂."]],
  moniteur: ["Which Pp O₂ threshold do we use in our N3 training?", "How do we work on narcosis management in exercises?"],
  quiz: [
    ["Pp N₂ of air at 50 m?", ["3.95 bar", "4.74 bar", "5.53 bar", "6 bar"], "Abs. P = 1 + 50/10 = 6 bar. 6 × 0.79 = 4.74 bar."],
    ["Narcosis disappears…", ["only at the surface", "when you ascend a few metres", "after several hours", "never during the dive"], "It depends on the Pp N₂: by ascending a little, it decreases quickly."],
    ["What worsens narcosis?", ["Calm and warmth", "Cold, effort, stress, CO₂", "A good night's sleep", "A slow descent"], "All these factors increase the effects of nitrogen."],
    ["At about what depth does air reach a Pp O₂ of 1.6 bar?", ["40 m", "56 m", "66 m", "90 m"], "1.6 ÷ 0.21 ≈ 7.6 bar absolute, i.e. about 66 m."],
    ["What is the main risk of a too-high Pp O₂?", ["Narcosis", "Convulsions (neurological toxicity)", "Cold", "Breathlessness alone"], "Oxygen under high pressure acts on the nervous system: a seizure underwater can be fatal."],
    ["Why avoid effort at depth?", ["It increases CO₂, which worsens narcosis and breathlessness", "It makes you ascend", "It cools you", "It is not useful"], "Dense air is harder to breathe. Effort raises CO₂: a vicious circle."],
    ["Pp O₂ of air at 60 m?", ["1.26 bar", "1.47 bar", "1.6 bar", "0.84 bar"], "At 60 m, abs. P = 7 bar; 7 × 0.21 ≈ 1.47 bar. You are approaching the 1.6 bar limit: it is one of the reasons why air stops at 60 m for recreational diving."],
    ["A typical sign of narcosis?", ["Rereading your pressure gauge three times without understanding", "Feeling hungry", "Sneezing", "Having warm hands"], "Slowness, difficulty reading and deciding, fixed ideas: you ascend a few metres and signal it."],
    ["Your buddy rereads their pressure gauge three times at 48 m and laughs for no reason. What do you do?", ["You continue the descent", "You signal them and you ascend a few metres together", "You leave them alone", "You drop your weights"], "Signs of narcosis: you ascend a little together, stabilise, check the air. If it persists, end the dive."],
    ["Pp O₂ of air at 35 m?", ["0.74 bar", "0.95 bar", "1.05 bar", "3.56 bar"], "Abs. P at 35 m = 1 + 3.5 = 4.5 bar; 4.5 × 0.21 ≈ 0.95 bar."],
    ["The Paul Bert effect refers to…", ["the neurological toxicity of oxygen", "narcosis", "DCS", "cold"], "High Pp O₂: nervous system damage, possible convulsions."],
    ["Why does narcosis resemble drunkenness?", ["Nitrogen under pressure disturbs the functioning of the nerves", "You drink sea water", "Cold makes you drink", "Oxygen is lacking"], "Nitrogen dissolved in nerve membranes acts as an anaesthetic."],
    ["A diver feels narcosis at 40 m one day and not another. This is…", ["impossible", "normal: narcosis varies with fitness, cold, stress", "an equipment problem", "a sign of DCS"], "Sensitivity varies from one day to the next: you stay humble on every deep dive."],
    ["To calculate a Pp, the first step is…", ["the absolute pressure", "the ascent speed", "the cylinder volume", "the temperature"], "You always start from the absolute pressure (1 + depth ÷ 10)."],
    ["Pp N₂ of air at 25 m?", ["1.98 bar", "2.77 bar", "3.5 bar", "0.74 bar"], "Abs. P at 25 m = 3.5 bar; nitrogen is 79%: 3.5 × 0.79 ≈ 2.77 bar. This nitrogen Pp is what explains narcosis."],
    ["Pp O₂ of air at about 45 m?", ["0.95 bar", "1.16 bar", "1.26 bar", "1.47 bar"], "Abs. P = 5.5 bar; 5.5 × 0.21 ≈ 1.16 bar."]
  ]
});

AA.content.trans("n3-deco", {
  title: "Advanced decompression",
  sub: "Successive dives, abnormal ascents, computers",
  essentiel: `<p>At N3 you plan your own dives with stops. You must master the <b>special cases</b>.</p>
<h3>Successive dives</h3>
<p>After a dive, <b>residual nitrogen</b> remains. A second dive on the same day (after a sufficient interval) takes it into account: the table gives a <b>group</b> at the end of the dive, then a <b>penalty</b> to add to the duration of the 2nd dive.</p>
<h3>Consecutive dives</h3>
<p>When the interval is too short for a successive dive (often less than 15 min depending on the tables), you consider it <b>a single dive</b>: cumulated duration, greatest depth.</p>
<h3>Abnormal ascents</h3>
<ul><li><b>Ascent too fast</b>: procedures often provide for going back down to redo increased stops, if it is possible and without danger.</li>
<li><b>Interrupted stop</b>: specific procedures of the table.</li></ul>
<h3>Computer or table?</h3>
<p>The computer continuously calculates your real profile. It does not excuse you from <b>knowing your table</b> (failure, cross-checking). In a dive group, you follow <b>the most restrictive computer</b>.</p>
<div class="callout trap"><span class="eyebrow">To validate</span>The exact rules (intervals, fast-ascent procedures, delay before flying) depend on the table and the computer used: check them with your instructor and your official table.</div>
<h3>How the body loads and unloads nitrogen</h3>
<p>Under pressure, nitrogen <b>dissolves</b> in the blood and then in the tissues (Henry's law). Some tissues load quickly (blood, brain), others slowly (fats, joints). On the ascent, nitrogen must leave <b>through the lungs</b>. If the pressure drops too fast, it forms <b>bubbles</b>: that is decompression sickness.</p>
<p>The <b>stops</b> give the nitrogen time to leave without forming large bubbles. A slow <b>ascent speed</b> plays the same role.</p>
<h3>The safety curve</h3>
<p>For each depth, there is a duration beyond which a stop becomes mandatory: that is the <b>safety curve</b> ("no-stop" dive). The deeper you go, the shorter this duration. Your table and your computer give it to you.</p>
<div class="callout"><span class="eyebrow">Good reflex</span>Even without a mandatory stop, a <b>precautionary stop</b> of a few minutes around 3 to 5 m is a good habit (to be confirmed according to your training).</div>
<h3>Planning a dive with stops</h3>
<ol><li>Choose the <b>maximum depth</b> and the <b>duration</b> with your table (or the computer's planning mode).</li><li>Note the <b>stops</b> and the <b>total ascent time</b>.</li><li>Check that the <b>air</b> is enough for the ascent and the stops, with a margin.</li><li>Plan the plan B: what do you do if you exceed the time or the depth?</li></ol><h3>In practice</h3><div class="callout ex"><span class="eyebrow">Example · the two-dive day</span><p>In the morning, 40 m. In the afternoon, planned: 35 m. At lunch, your computer still shows several hours of desaturation. You choose a <b>shallower</b> second dive (25 m), shorter, with a long safety stop. You respect the classic order: the deepest first, the shallowest after. In the evening, you do not take a plane.</p></div>{{situ:n3-situ-deco}}`,
  approfondir: `<h3>The Haldane model, in two ideas</h3>
<p>Tables are based on a model: the body is seen as several <b>compartments</b> that load and unload at different speeds (periods). Each compartment tolerates a certain <b>supersaturation</b> (ratio between dissolved nitrogen and ambient pressure) without forming dangerous bubbles. The stop is used to stay below this threshold.</p>
<p>Computers use derived models (for example compartment models with "conservatism factors"). They continuously calculate your real profile, hence durations that often differ from the table.</p>
<h3>Silent bubbles</h3>
<p>Even after a perfect dive, small bubbles are often detected in the venous blood, without symptoms: they are filtered by the lungs. The rules (slow speed, stops, no effort, hydration) aim to limit their number.</p>`,
  memo: [["Successive", "Residual nitrogen → group, then penalty."], ["Consecutive", "Interval too short: a single dive."], ["Fast ascent", "Table procedure, if possible without danger."], ["Computers", "You follow the most restrictive of the dive group."], ["Henry", "More pressure = more dissolved nitrogen."], ["Safety curve", "Beyond it: mandatory stop."], ["Haldane", "Compartments + critical supersaturation."]],
  moniteur: ["Which minimum interval between two dives do we use for a successive dive?", "Which fast-ascent procedure do we apply?", "Which ascent speed and which precautionary stop do we apply?"],
  quiz: [
    ["What is residual nitrogen?", ["Nitrogen still dissolved in the body after a dive", "The nitrogen in the empty cylinder", "The nitrogen of the air at the surface", "A rare gas"], "The body takes hours to eliminate nitrogen. You must take it into account for the next dive."],
    ["Two dives separated by 10 minutes are generally treated as…", ["two independent dives", "a successive dive", "a single (consecutive) dive", "a no-stop dive"], "Interval too short: you add the durations and take the greatest depth. Check the threshold on your table."],
    ["In a dive group, two computers give different stops. You follow…", ["the less restrictive", "the more restrictive", "the average of the two", "the youngest's"], "Safety requires following the most cautious calculation."],
    ["For a successive dive, at the end of the 1st dive the table gives…", ["a group letter", "a speed", "a temperature", "a mix"], "This group, with the interval, lets you find the residual nitrogen and the penalty."],
    ["Why know your table even with a computer?", ["To be able to plan and react in case of failure", "It is not useful", "For decoration", "To go faster"], "A computer can fail. Knowing how to plan without it remains essential."],
    ["The penalty of a successive dive is added…", ["to the depth", "to the duration of the 2nd dive", "to the ascent speed", "to the 3 m stop only"], "You read the table with a fictitious duration = actual duration + penalty."],
    ["The \"safety curve\" indicates…", ["the maximum duration without a mandatory stop at a given depth", "the maximum depth of the N3", "the speed of the boat", "the air reserve"], "Beyond this duration, the table imposes stops."],
    ["How does dissolved nitrogen leave the body?", ["Through the lungs, on exhalation", "Through the skin only", "Through the stomach", "It never leaves"], "The blood brings the nitrogen back to the lungs, which eliminate it with each exhalation."],
    ["Tissues that load nitrogen slowly…", ["also unload slowly", "empty instantly", "do not count", "are only the blood"], "Fats and joints load and empty slowly: hence the importance of successive dives."],
    ["In the Haldane model, a compartment is characterised by…", ["its period (loading speed)", "its colour", "its maximum depth", "its temperature"], "Each compartment has a period and a critical supersaturation threshold."],
    ["Why does the computer often give more time than the table?", ["It calculates the real profile, not the maximum depth for the whole time", "It is less cautious by default", "It does not handle decompression", "It is wrong"], "The table assumes the whole dive at the maximum depth; the computer tracks your real depth."],
    ["Before a dive with stops, you check that the air is enough for…", ["the ascent and the stops, with a margin", "the bottom only", "the return to the boat", "nothing more"], "The air for the stops is part of the plan: no air, no stop."],
    ["A compartment with a 20 min period is half loaded after…", ["10 min", "20 min", "40 min", "60 min"], "The period is the time to go half the way to saturation."],
    ["After 3 periods, about what share of the way to saturation has a compartment covered?", ["50%", "75%", "87.5%", "100%"], "50%, then 75%, then 87.5%: you never quite reach 100%, saturation is considered reached after about 6 periods."],
    ["\"Short\" compartments (short periods)…", ["load and empty quickly", "load quickly and empty slowly", "only count in free diving", "never load"], "They are the ones that often impose the first deep stops on short, deep dives."],
    ["Why is strenuous effort just after the dive not recommended?", ["It chills", "It favours bubble formation", "It increases narcosis", "It only tires the muscles"], "Effort stirs the tissues and can make micro-bubbles grow: you pack up the equipment calmly."]
  ]
});

AA.content.trans("n3-autonomie", {
  title: "Autonomous down to 60 m",
  sub: "Planning, managing air, deciding",
  essentiel: `<p>The N3 dives <b>autonomously</b> with other divers of the same level, under the responsibility of a <b>dive director</b> who sets the parameters. <i>Exact privileges: to be checked.</i></p>
<h3>Planning</h3>
<ol><li>Maximum depth and duration, compatible with the <b>available air</b> and the <b>stops</b>.</li>
<li>Turnaround pressure and pressure at which to start the ascent.</li>
<li>Procedure in case of losing the dive group, an air failure, a problem.</li></ol>
<h3>Managing air</h3>
<p>Air needed to ascend = consumption during the ascent + stops + a <b>safety margin</b>. At depth, consumption is multiplied by the pressure: <b>at 50 m, ×6</b>.</p>
<div class="callout ex"><span class="eyebrow">Worked example</span>15 L cylinder at 200 bar. Consumption 20 L/min at the surface. At 40 m (5 bar): 100 L/min, i.e. about 6.7 bar/min in a 15 L. 10 minutes at the bottom = about 67 bar. <b>It goes very fast.</b></div>
<div class="callout trap"><span class="eyebrow">The real danger</span>The deep autonomous diver combines narcosis, effort and high consumption. The rule: <b>a wide margin</b>, a simple plan, and the turnaround decided in advance.</div>
<h3>Method: how long at the bottom?</h3>
<ol><li><b>Usable air</b> = (cylinder pressure − ascent pressure) × cylinder volume.</li><li><b>Consumption at the bottom</b> = surface consumption × absolute pressure.</li><li><b>Time</b> = usable air ÷ consumption at the bottom.</li></ol>
<div class="callout ex"><span class="eyebrow">Example</span>12 L cylinder at 210 bar, ascent decided at 100 bar, consumption 18 L/min at the surface, at 35 m (4.5 bar). Usable air: 110 × 12 = 1,320 L. Consumption at the bottom: 18 × 4.5 = 81 L/min. Time ≈ 1,320 ÷ 81 ≈ <b>16 min</b>.</div>
<h3>The rule of thirds (cautious variant)</h3>
<p>Some divers apply: one third of the air for the way out, one third for the way back, one third in reserve. At sea from a boat, you rather reason with an <b>ascent pressure</b> that covers the ascent, the stops and the unexpected.</p>
<h3>Losing the dive group</h3>
<ol><li>Look around for about <b>one minute</b>, turning, looking upwards (bubbles).</li><li>If nothing: <b>ascend</b>, respecting speed and stops.</li><li>Meet again <b>at the surface</b>, signal to the boat.</li></ol>
<p>The exact procedure is set <b>before</b> the dive with the DP.</p>
<h3>The air plan in 4 lines</h3>
<ol><li>Available air = (starting pressure − reserve) × cylinder volume.</li><li>Consumption at the bottom = surface consumption × absolute P.</li><li>Ascent air: TAT × consumption × average ascent pressure, plus a margin.</li><li>Turnaround: when the air for the return + the ascent + the margin remains.</li></ol>{{situ:n3-situ-auto}}`,
  approfondir: `<h3>Handling an incident at 50 m</h3>
<p>At 50 m, one minute of panic uses more air than five minutes of calm at the surface. Order of priority: <b>breathe, stabilise, think, act</b>. A regulator problem? Backup air source (octopus or second regulator on another outlet), then a controlled ascent. Breathlessness? You stop all effort, long exhalations, you ascend a few metres.</p>
<h3>The dive director (DP)</h3>
<p>They organise the dive on site: dive groups, maximum parameters (depth, duration), rescue equipment, procedures. Autonomous divers remain responsible for respecting these parameters.</p><div class="callout ex"><span class="eyebrow">Planning example</span>15 L cylinder at 200 bar, dive planned at 40 m, consumption 20 L/min. You set: turnaround at 130 bar, start of the ascent at 70 bar at the latest, reserve 50 bar at the surface. Everyone in the dive group announces their pressures: the first to reach a mark triggers the step.</div>`,
  memo: [["Framework", "Autonomous, under the responsibility of a DP."], ["Consumption", "× absolute pressure: ×5 at 40 m, ×7 at 60 m."], ["Plan", "Turnaround and ascent decided beforehand."], ["Margin", "Always keep enough to handle the unexpected."], ["Time at the bottom", "(P cylinder − P ascent) × V ÷ (consumption × abs. P)."], ["Lost dive group", "1 min search, then normal ascent, meet at the surface."], ["Order", "Breathe, stabilise, think, act."]],
  moniteur: ["Which reserve and which margin do we use for deep dives at the club?"],
  quiz: [
    ["Your consumption at 50 m compared to the surface is…", ["×5", "×6", "×50", "identical"], "Abs. P at 50 m = 6 bar: consumption is multiplied by 6."],
    ["Who sets the parameters of an autonomous dive group?", ["The youngest", "The dive director", "Nobody", "The boat skipper"], "The DP organises the dive and sets the maximum depth and duration."],
    ["12 L cylinder, consumption 20 L/min at the surface, at 30 m. How many bar per minute about?", ["≈ 1.7 bar/min", "≈ 6.7 bar/min", "≈ 10 bar/min", "≈ 3 bar/min"], "Consumption at the bottom = 20 × 4 = 80 L/min. 80 ÷ 12 ≈ 6.7 bar per minute."],
    ["The turnaround pressure is decided…", ["at the bottom, by feel", "before the dive", "after the dive", "never"], "Under narcosis you decide badly: everything is prepared on land."],
    ["Why a bigger air margin at depth?", ["Consumption is high and the unexpected costs a lot of air", "To bring air back to the club", "To float", "It is not necessary"], "Sharing air or an unplanned stop at 50 m uses an enormous amount."],
    ["Before an autonomous dive, you agree on…", ["the procedure in case of losing the dive group", "the evening menu", "nothing", "the colour of the fins"], "Lost dive group, air failure, signals: everything is planned at the briefing."],
    ["15 L cylinder at 200 bar, ascent at 90 bar, consumption 20 L/min, at 45 m. Time at the bottom about?", ["≈ 8 min", "≈ 15 min", "≈ 30 min", "≈ 55 min"], "Usable air: 110 × 15 = 1,650 L. Consumption at the bottom: 20 × 5.5 = 110 L/min. 1,650 ÷ 110 = 15 min."],
    ["You lost your dive group at 40 m. After about a minute of searching…", ["you stay at the bottom and wait", "you ascend normally (speed, stops) and meet the others at the surface", "you ascend as fast as possible", "you continue the dive alone"], "Classic procedure: short search, normal ascent, meeting at the surface. To be set beforehand with the DP."],
    ["In case of an incident at depth, the recommended order is…", ["act fast without thinking", "breathe, stabilise, think, act", "ascend first, think afterwards", "call the boat"], "At depth, panic uses a lot of air and leads to mistakes. Breathing and stabilising first gives you time to think."],
    ["Who sets the maximum depth and duration of an autonomous dive group on a site?", ["The dive director", "The skipper", "The most experienced of the dive group alone", "Nobody"], "The DP organises and sets the parameters; the dive group respects them."],
    ["Consumption at the bottom is calculated…", ["surface consumption × absolute pressure", "surface consumption + depth", "surface consumption ÷ pressure", "surface consumption × depth"], "The volume of air breathed is multiplied by the absolute pressure."],
    ["12 L cylinder, 200 bar, reserve 50 bar. Usable air before the reserve?", ["1,800 L", "2,400 L", "600 L", "1,200 L"], "(200 − 50) × 12 = 1,800 L."],
    ["Consumption 20 L/min at the surface. At 40 m, in one minute you draw from the cylinder…", ["80 L", "100 L", "60 L", "800 L"], "Abs. P = 5 bar: 20 × 5 = 100 L/min."],
    ["Your buddy consumes much more than you. The turnaround is set on…", ["you", "them", "the average", "the boat's guide"], "The dive group lives at the pace of the one who empties their cylinder fastest."],
    ["Why keep an air margin on top of the reserve?", ["To be able to prolong the dive if all goes well", "For the unexpected: air sharing, a longer stop, current", "To hand back a cylinder with pressure to the club", "To keep good buoyancy at the stop"], "Sharing air doubles consumption: the margin is what lets you return together."],
    ["Diving as a team of 2, your buddy no longer answers your signals. First action?", ["Continue: they are autonomous, they manage", "Join them, physical contact, assess", "Ascend alone to warn the boat", "Repeat the signal and wait"], "Contact and assessment first: narcosis, breathlessness, failure? Then you act together."]
  ]
});
