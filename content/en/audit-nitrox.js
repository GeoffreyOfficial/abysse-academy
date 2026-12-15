/* Abysse Academy · EN content · additions to the Nitrox courses (C.transAdd, same ids as the French audit). */
(function () {
const T = AA.content.transAdd;
T("nx-base", {
  approfondir: `<h3>Air and nitrox: what are we talking about?</h3>
      <p>Air contains about 21 % oxygen and 79 % nitrogen (rounded: there is a little argon left). A “nitrox” is any nitrogen-oxygen mix whose oxygen exceeds 21 %. It is written <strong>Nitrox 32</strong>, <strong>EAN32</strong> or “32 %”, and in calculations <strong>FO₂ = 0.32</strong>, <strong>FN₂ = 0.68</strong>.</p>
      <h3>Dalton in one line</h3>
      <p>The partial pressure of a gas is its fraction multiplied by the absolute pressure: <strong>pp = abs. P × fraction</strong>. At 25 m (3.5 bar) with a 36 % nitrox: N₂ pp = 3.5 × 0.64 = <strong>2.24 bar</strong> (on air: 3.5 × 0.79 = 2.77 bar). Less nitrogen breathed in, that is the whole point.</p>
      <h3>Three misconceptions to correct</h3>
      <ul><li><strong>“You can dive deeper”</strong>: false. Oxygen limits the depth, the MOD drops as the % rises.</li>
      <li><strong>“Narcosis disappears”</strong>: no. Oxygen is also narcotic. For narcosis, you reason on the <em>real</em> depth, not on the EAD.</li>
      <li><strong>“You use less air”</strong>: no. Consumption depends on effort and depth, not on the mix.</li></ul>
      <h3>How to plan</h3>
      <ul><li><strong>Nitrox computer</strong>: you set the percentage, it calculates decompression and O₂ pp;</li>
      <li>dedicated <strong>nitrox tables</strong>, or <strong>air tables at the EAD</strong> (equivalent air depth, rounded up);</li>
      <li>reading an air table at the <em>real</em> depth remains possible: it is more cautious, but you do not benefit from the nitrox.</li></ul>
      <h3>When is it useful?</h3>
      <p>Mostly for dives of 15 to 35 m, often repeated, where nitrogen is the limiting factor. At 45 m, a 32 % nitrox is not usable: its MOD is exceeded. The residual nitrogen of a nitrox dive also counts for the next one, even when you are back on air: the computer tracks nitrogen, whatever the mix.</p>
      <div class="callout check"><span class="eyebrow">To validate with your instructor</span>In the federal curriculum, “simple” nitrox generally covers mixes up to 40 % O₂; richer mixes belong to advanced nitrox. Check the exact limit, the O₂ pp used and the privileges with your instructor.</div>`,
  memo: [["Dalton", "pp = abs. P × fraction of the gas."], ["EAD", "To read an air table. Not for narcosis."], ["Consumption", "Unchanged by the mix."]],
  moniteur: ["Have each trainee calculate the N₂ pp of air and of a 32 % nitrox at 30 m before talking about MOD: the nitrogen saving becomes concrete.", "Provoke the mistake “with nitrox, I can go deeper” in order to correct it collectively."]
});
T("nx-securite", {
  approfondir: `<h3>A simple check-list before every dive</h3>
      <ol><li><strong>Analyse</strong> the cylinder yourself;</li><li><strong>label</strong> it: % O₂, MOD, date, name, and sign the register;</li><li><strong>set the computer</strong> (mix and maximum O₂ pp);</li><li><strong>announce</strong> your MOD to your teammates and compare it with the dive plan.</li></ol>
      <h3>Two wrong settings, two different dangers</h3>
      <ul><li><strong>Computer set to 32 % while the cylinder is 36 %</strong>: it thinks you breathe less oxygen than you really do, the O₂ pp alarm comes <em>too late</em>. Danger: oxygen.</li>
      <li><strong>Computer set to 36 % while the cylinder is 32 %</strong>: it thinks you breathe less nitrogen than you really do, the stops are <em>too short</em>. Danger: DCS.</li></ul>
      <h3>In the dive group</h3>
      <p>The dive group’s depth respects the <strong>lowest MOD</strong> among the mixes carried. Each diver checks <em>their</em> MOD and <em>their</em> computer.</p>
      <h3>Choosing your maximum O₂ pp</h3>
      <p>In general 1.4 bar at the bottom is used to keep a margin; higher values are reserved for specific uses (stops, higher curricula). A mix “about 32” does not exist: you <strong>measure</strong> and calculate with the measurement.</p>
      <div class="callout ex"><span class="eyebrow">Example</span>Dive planned at 28 m (3.8 bar), maximum O₂ pp 1.4. Best mix: 1.4 ÷ 3.8 = 0.368, i.e. 36 %. Its MOD: 1.4 ÷ 0.36 = 3.89 bar, i.e. 28.9 m, rounded down to <strong>28 m</strong>. You are right at the limit: a 32 % (MOD 33 m) gives more margin.</div>
      <div class="callout check"><span class="eyebrow">To validate with your instructor</span>The maximum O₂ pp at the bottom and in decompression, the oxygen-compatibility threshold of the equipment and the marking rules vary with the organisation and the curriculum: to be confirmed with your instructor.</div>`,
  memo: [["Computer too low in O₂", "O₂ pp alarm too late."], ["Computer too high in O₂", "Stops too short."], ["Dive group", "Lowest MOD."]]
});
T("nx-pratique", {
  approfondir: `<h3>The analyser, a fragile instrument</h3>
      <p>Most often, the analyser contains a <strong>galvanic cell</strong> that wears out with time and exposure to oxygen. A tired cell gives wrong values: if, after calibration, the device does not return to 20.9 % on air, it must be checked or the cell replaced before any use.</p>
      <h3>A reliable reading</h3>
      <ul><li>Calibration on air, away from draughts and fumes;</li>
      <li>slow, constant flow over the sensor;</li>
      <li>you read when the value is <strong>stable</strong>;</li>
      <li>the sensor goes back to open air before being put away.</li></ul>
      <h3>Changing cylinder means redoing everything</h3>
      <p>Between two dives, you change cylinder: new analysis, new label, <strong>new setting</strong> of the computer. You do not “top up” a nitrox cylinder with air to fill it: the percentage changes, it must be analysed again.</p>
      <h3>Keeping a record</h3>
      <p>The logbook notes the mix, the MOD and the depth reached: it is the memory of your oxygen exposure. A label washed off by sea water is redone after a new analysis.</p>
      <div class="callout ex"><span class="eyebrow">Example</span>The analyser reads 29 % on your cylinder. With maximum O₂ pp 1.4 bar: 1.4 ÷ 0.29 = 4.83 bar; (4.83 − 1) × 10 = 38.3 m, rounded down to <strong>38 m</strong>. You write 29 %, not 32 % as ordered.</div>
      <div class="callout check"><span class="eyebrow">To validate with your instructor</span>Calibration frequency, cell lifetime, filling and marking rules depend on your club and on the regulations: ask your instructor.</div>`,
  memo: [["Cell", "Worn out if air no longer gives 20.9 %."], ["New cylinder", "New analysis, label, setting."], ["Topping up with air", "Changes the %, you analyse again."]]
});
T("nx-calculs", {
  approfondir: `<h3>The formulas, side by side</h3>
      <div class="tbl"><table><thead><tr><th>I am looking for</th><th>Formula</th><th>Rounding</th></tr></thead><tbody>
      <tr><td>pp of a gas</td><td>abs. P × fraction</td><td>to the hundredth</td></tr>
      <tr><td>MOD</td><td>(max pp ÷ FO₂ − 1) × 10</td><td>down</td></tr>
      <tr><td>Best mix</td><td>max pp ÷ planned abs. P</td><td>down</td></tr>
      <tr><td>EAD</td><td>(abs. P × FN₂ ÷ 0.79 − 1) × 10</td><td>up</td></tr></tbody></table></div>
      <h3>O₂ pp at any depth</h3>
      <p>The absolute pressure is (depth ÷ 10) + 1. On air, the O₂ pp is 1.4 bar at about 56 m and 1.6 bar at about 66 m; with 32 % nitrox, it reaches 1.6 bar at 40 m. The richer the mix, the closer to the surface these depths move.</p>
      <h3>Calculating backwards</h3>
      <p>The computer shows an O₂ pp of 1.3 bar at 30 m (4 bar): FO₂ = 1.3 ÷ 4 = 0.325, i.e. about 32 %. This backwards reading lets you check a doubtful setting.</p>
      <h3>The most frequent mistakes</h3>
      <ul><li><strong>Forgetting to subtract 1 bar</strong> before multiplying by 10 (MOD too large).</li>
      <li><strong>Mixing up FO₂ and FN₂</strong>: 0.32 for oxygen, 0.68 for nitrogen.</li>
      <li><strong>Rounding the wrong way</strong>: MOD and best mix down, EAD up.</li>
      <li><strong>Keeping a value “from memory”</strong>: you calculate with the measured value of the cylinder.</li></ul>
      <div class="callout ex"><span class="eyebrow">Worked example</span>50 % nitrox at 18 m (2.8 bar): O₂ pp = 2.8 × 0.50 = <strong>1.4 bar</strong>. This is also the MOD of this mix at 1.4 bar: (1.4 ÷ 0.5 − 1) × 10 = 18 m.</div>`,
  memo: [["Abs. P", "Depth ÷ 10 + 1."], ["Backwards", "FO₂ = pp ÷ abs. P."], ["Rounding", "MOD and mix down, EAD up."]]
});
T("nx-toxo", {
  approfondir: `<h3>The warning signs, in one keyword</h3>
      <p>You remember them with the word <strong>VENTIDC</strong>: <strong>V</strong>ision (tunnel, blurred), <strong>E</strong>ars (buzzing), <strong>N</strong>ausea, <strong>T</strong>witching or <strong>T</strong>ics (lips, face), <strong>I</strong>rritability, <strong>D</strong>izziness, <strong>C</strong>onvulsions. None is guaranteed before the seizure: it can come without warning.</p>
      <h3>The higher the O₂ pp, the less you can tolerate</h3>
      <p>The tolerated exposure time decreases as the O₂ pp increases. The computer tracks an exposure <strong>“clock”</strong> (often expressed as a % of a limit). If it approaches 100 %, you go up, end the dive, and do not dive again until it is back to a low level.</p>
      <h3>Surface, evacuation: not the same risk</h3>
      <p>Pure oxygen by mask at 15 L/min, <em>at the surface</em>, corresponds to an O₂ pp of about 1 bar: no neurological risk for the length of an evacuation. The danger comes from the combination of <strong>pressure + duration</strong>: at 6 m, pure oxygen reaches 1.6 bar.</p>
      <h3>Recognising lung toxicity</h3>
      <p>After several days of intense nitrox dives: chest burning, dry cough on deep breaths, breathing discomfort. It comes from the <strong>cumulative dose</strong> and can occur even without ever exceeding the MOD: you rest and ask for medical advice.</p>
      <h3>Facing a convulsion underwater</h3>
      <p>The teammate holds the victim, keeps the regulator in place if possible, brings them up at a controlled speed without blocking their airways (they breathe out on the way up), then triggers the rescue. After a seizure: dive over, medical advice.</p>
      <div class="callout ex"><span class="eyebrow">Worked example</span>40 % nitrox at 34 m (4.4 bar): O₂ pp = 4.4 × 0.40 = <strong>1.76 bar</strong>. That is beyond 1.6 bar: the MOD of this mix at 1.6 bar is 30 m. This dive was not allowed.</div>
      <div class="callout check"><span class="eyebrow">To validate with your instructor</span>The exposure limits (CNS clock), the O₂ pp used and the exact action in a seizure are set by the curriculum: confirm them with your instructor.</div>`,
  memo: [["VENTIDC", "Vision, ears, nausea, twitching, irritability, dizziness, convulsions."], ["Surface", "Pure O₂ at 1 bar: no neurological risk for the length of an evacuation."], ["Lung", "Cumulative dose, even without exceeding the MOD."]]
});
T("nx-confirme", {
  approfondir: `<h3>The MODs of decompression gases</h3>
      <p>With an O₂ pp of 1.6 bar in decompression: a <strong>50 % nitrox</strong> has a MOD of about <strong>22 m</strong>; an <strong>80 % nitrox</strong> about <strong>10 m</strong>; <strong>pure oxygen</strong> <strong>6 m</strong> (O₂ pp = 1.6 bar). A rich gas is therefore only breathed once you have come up <em>above</em> its MOD.</p>
      <div class="callout ex"><span class="eyebrow">Example</span>At 12 m (2.2 bar), 80 % nitrox gives 2.2 × 0.80 = <strong>1.76 bar</strong> of O₂ pp: too high, you do not go there. On pure oxygen at 6 m, a wave that takes you to 9 m gives 1.9 bar: you go back up at once or switch back to the bottom gas.</div>
      <h3>Marking the regulator too</h3>
      <p>Each deco regulator carries the <strong>mix and the MOD</strong>, so that it is not grabbed by mistake at great depth. The stage cylinder is labelled the same way: “Nitrox 50 · MOD 22 m”.</p>
      <h3>Planning the deco gas</h3>
      <ul><li>You carry the quantity needed for the <strong>planned duration of the stops, with a margin</strong> for a delay or a problem;</li>
      <li>the multi-gas computer must only know the gases <strong>actually carried</strong>: a gas declared but absent distorts the deco;</li>
      <li>the deco gas is analysed like the bottom gas, by the diver.</li></ul>
      <h3>What if the deco gas is missing?</h3>
      <p>Loss or failure of the deco gas: you switch back to the <strong>bottom gas</strong>, the computer recalculates longer stops, and you warn your teammate. You do not push on with a doubtful gas.</p>
      <div class="callout check"><span class="eyebrow">To validate with your instructor</span>Maximum decompression O₂ pp, permitted mixes, gas-loss procedures and the privileges of advanced nitrox: they are set by the federation and your curriculum. Confirm them with your instructor before applying these examples.</div>`,
  memo: [["Deco MOD", "Nitrox 50: ≈ 22 m; nitrox 80: ≈ 10 m; pure O₂: 6 m (at 1.6 bar)."], ["Regulator", "Marked with the mix and the MOD."], ["Gas lost", "Switch back to the bottom gas."]]
});
})();
