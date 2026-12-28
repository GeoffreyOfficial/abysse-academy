/* Abysse Academy · EN content · freediving · A1 world (ap-a1). Same ids as content/fr/apnee/. */
(function () {
  "use strict";
  const C = AA.content, { V, S } = C.apneeEN;
  const T = (id, x) => C.trans(id, x);

  T("ap-reflexe", {
    title: "The dive reflex", sub: "What your body does when your face touches the water",
    essentiel: V + `
<p>When your face enters the water, especially cool water, your body triggers the <b>dive reflex</b>, inherited from marine mammals. It helps you save oxygen.</p>
<h3>What happens</h3>
<ul><li>The <b>heart slows down</b> (bradycardia).</li><li>The <b>vessels of the arms and legs tighten</b>: blood goes mainly to the heart, brain and lungs.</li><li>The more <b>relaxed</b> you are, the more effective the reflex.</li></ul>
<div class="callout ex"><span class="eyebrow">Tip</span>Wetting your face before the breath-hold prepares the reflex. Relaxing helps even more.</div>
<h3>Blood moves towards the chest</h3>
<p>At depth, blood from the limbs is pushed towards the chest to compensate for the compression of the lungs: this is the <b>“blood shift”</b>, seen mostly at A3 and A4.</p>{{situ:ap-situ-reflexe}}`,
    approfondir: `
<h3>A limited effect</h3>
<p>The reflex is stronger in cold water and with the face immersed. It replaces neither relaxation nor supervision: it makes nobody invulnerable.</p>
<h3>And if you are cold?</h3>
<p>Too much cold makes you shiver and burns energy, so oxygen. Choose a suitable wetsuit rather than “resisting”.</p>
<figure data-diagram="ap-profil"></figure>
<h3>Three adaptations to know</h3>
<ol><li><b>Bradycardia</b>: the heart slows down, sometimes by 20 to 30%; oxygen is saved.</li><li><b>Peripheral vasoconstriction</b>: arms and legs receive less blood, which keeps oxygen for the vital organs.</li><li><b>Blood shift</b>: at depth, blood flows towards the chest and protects the lungs from being crushed.</li></ol>
<div class="callout ex"><span class="eyebrow">Example</span>Two freedivers do the same static hold: one wet their face and relaxed for a few minutes, the other started tense and dry. The first feels contractions later: their reflex worked better.</div>
<h3>What the reflex does not do</h3>
<p>It removes neither the need to breathe nor the risk of blackout. It helps, it does not protect: the buddy remains the rule.</p>
<h3>Common mistakes</h3>
<ul><li>Thinking the reflex protects from blackout.</li><li>Diving tense and without wetting the face.</li><li>Resisting the cold instead of getting equipped.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>In cool water, note the difference in feeling between a relaxed breath-hold and a tense one. What happens to your breathing?</div>
<h3>Before moving on</h3>
<ul><li>☐ I can name the three adaptations (heart, vessels, blood shift).</li><li>☐ I know the reflex does not replace supervision.</li><li>☐ I relax before the breath-hold.</li></ul>{{situ:ap-sx-reflexe}}`,
    memo: [["Dive reflex", "Slower heart, tightened limb vessels."], ["Relaxation", "The more relaxed you are, the more it helps."], ["Blood shift", "Blood concentrates towards the chest at depth."], ["Bradycardia", "The heart slows down."], ["Vasoconstriction", "Blood concentrates towards the vital organs."]],
    moniteur: ["How do you prepare your dive reflex before a session?", "What do you do when a student shivers during the breath-hold?"],
    quiz: [
      ["The dive reflex is triggered mostly when…", ["you wet your face, especially in cool water", "you breathe very fast and very hard just before", "your ears hurt", "you wear a weight"], "A face in the water, especially cool water, triggers the reflex."],
      ["What does the heart do during this reflex?", ["It speeds up", "It slows down", "It stops", "It does not change"], "The heart slows down (bradycardia) to save oxygen."],
      ["The vessels of the arms and legs…", ["widen", "tighten", "block", "stay the same"], "They tighten: blood goes mainly to the heart, brain and lungs."],
      ["The reflex works better when you are…", ["very tense", "relaxed", "out of breath", "drunk"], "Relaxation strengthens the reflex and saves oxygen."],
      ["The “blood shift” is…", ["blood flowing towards the chest at depth", "a change of skin colour at depth", "a loss of blood", "a type of wetsuit"], "At depth, blood from the limbs is pushed towards the chest."],
      ["Why is a wetsuit better than “resisting the cold”?", ["Cold makes you shiver and burns oxygen", "Cold makes you lighter", "Cold removes the urge to breathe", "Cold protects from blackouts"], "Shivering uses energy, so oxygen: you get equipped."],
      ["What is the effect of peripheral vasoconstriction?", ["Blood is kept for the vital organs", "Hands become warmer", "The heart speeds up a lot", "The lungs fill more"], "Arms and legs receive less blood: oxygen is kept for heart and brain."],
      ["What the dive reflex does not do…", ["remove the risk of blackout", "slow the heart", "tighten some vessels", "save oxygen"], "It helps but does not protect from blackout: the buddy remains essential."],
      ["Why does relaxing before the breath-hold help the reflex?", ["A relaxed body uses less oxygen and lets the reflex act", "Because the water gets warmer", "Because the lungs empty better at that moment in this case", "Because the mask fogs less"], "Relaxation and reflex reinforce each other: less oxygen used."]
    ]
  });
  C.situEN("ap-situ-reflexe", "Face in cool water", "Two freedivers · 22 °C lagoon · surface supervision", null, [
    ["Before the descent", "Camille wets her face and relaxes. Her buddy Sacha stays beside her, watching her breathing."],
    ["The reflex kicks in", "In the cool water, her heart slows and her vessels tighten: blood goes mainly to the heart, brain and lungs."],
    ["Back at the surface", "Camille breathes calmly, gives the OK sign and says all is well, as the surface protocol requires."]
  ], ["Dive reflex: slower heart, tightened vessels.", "Relaxation strengthens it.", "It does not replace supervision."]);
  C.situEN("ap-sx-reflexe", "Cold water and relaxation", "Two freedivers · 16 °C lake · wetsuit", null, [
    ["Before the breath-hold", "Anna wets her face, relaxes, breathes calmly. Her buddy notes her sensations."],
    ["Face immersed", "In the cool water her heart slows: the dive reflex is triggered."],
    ["Blood redistributes", "The vessels of her arms and legs tighten: blood is directed to the heart, brain and lungs."],
    ["Calm return", "Anna lifts her face, breathes, says “I’m OK”. The buddy keeps watching for 30 seconds."]
  ], ["Slower heart, tightened vessels.", "Relaxation strengthens the reflex.", "Supervision even when all is well."]);

  T("ap-pression", {
    title: "Pressure and your lungs", sub: "Boyle’s law in freediving: the volume shrinks",
    essentiel: V + `
<p>The deeper you go, the more the <b>pressure</b> increases: 1 bar every 10 m on top of the air pressure. Your gas volume shrinks (<b>Boyle’s</b> law).</p>
<div class="tbl"><table><tr><th>Depth</th><th>Absolute pressure</th><th>Lung volume</th></tr>
<tr><td>0 m</td><td>1 bar</td><td>100%</td></tr><tr><td>10 m</td><td>2 bar</td><td>50%</td></tr><tr><td>30 m</td><td>4 bar</td><td>25%</td></tr></table></div>
<p>The <b>biggest changes are near the surface</b>: between 0 and 10 m the volume is halved. That is where you equalise most often.</p>
<div class="callout trap"><span class="eyebrow">Remember</span>On the way up the volume comes back. In freediving you come up with the air you took down: no risk of overpressure as on scuba.</div>{{situ:ap-situ-pression}}`,
    approfondir: `
<h3>The cavities to equalise</h3>
<p>The lungs follow the pressure. The <b>ears</b>, <b>sinuses</b> and <b>mask</b> hold air that does not compress by itself: you must add air to them (see the ears course).</p>
<h3>Buoyancy</h3>
<p>The deeper you go, the more your lung volume shrinks, so the heavier you become: buoyancy changes (see the A2 course).</p>
<figure data-diagram="ap-volume"></figure>
<h3>Calculations to do in your head</h3>
<ul><li>Absolute pressure = 1 + depth ÷ 10 (in bar, at sea).</li><li>Gas volume = surface volume ÷ absolute pressure.</li><li>A 6 L balloon at the surface: 3 L at 10 m, 2 L at 20 m, 1.5 L at 30 m.</li></ul>
<div class="callout ex"><span class="eyebrow">Example</span>Your lungs hold 6 L at full capacity at the surface. At 30 m the pressure is 4 bar: 6 ÷ 4 = 1.5 L. They are down to a quarter of their volume, but your rib cage and the blood flowing in adapt.</div>
<h3>And the residual volume?</h3>
<p>It is the air left after a forced exhale (often around 1 to 1.5 L). When lung volume approaches it, the risk of injury rises: hence progressing in small steps.</p>
<h3>Common mistakes</h3>
<ul><li>Forgetting that the volume is halved from 10 m.</li><li>Calculating pressure without adding the 1 bar of air.</li><li>Thinking the lungs risk overpressure on the way up as on scuba.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>Calculate the volume of 6 L of gas at 10, 20, 30 and 40 m. Check with the diagram in the course.</div>
<h3>Before moving on</h3>
<ul><li>☐ I calculate absolute pressure in my head.</li><li>☐ I know where the change is greatest.</li><li>☐ I understand why we progress in small steps.</li></ul>{{situ:ap-sx-pression}}`,
    memo: [["Pressure", "1 bar more every 10 m."], ["Boyle", "Volume divided by 2 at 10 m, by 4 at 30 m."], ["Surface", "The biggest changes are between 0 and 10 m."], ["Calculation", "Volume = surface volume ÷ absolute pressure."], ["Residual", "Air left after a complete exhale."]],
    moniteur: ["Can you show me lung compression with an empty bottle?", "Why do the ears hurt first near the surface?"],
    quiz: [
      ["A freediver is at 10 m at sea: what absolute pressure do they experience?", ["1 bar", "2 bar", "3 bar", "10 bar"], "1 bar of air plus 1 bar of water: 2 bar absolute."],
      ["Going from the surface to 10 m, what volume does the air in your lungs take?", ["the same", "halved", "doubled", "divided by ten"], "Boyle’s law: pressure doubled, volume halved."],
      ["At 30 m, the volume of your lungs is…", ["half", "a third", "a quarter", "a tenth"], "At 30 m, 4 bar absolute: the volume is divided by four."],
      ["Where is the change in volume greatest, proportionally?", ["Between 0 and 10 m", "Between 20 and 30 m", "Between 30 and 40 m", "It is constant"], "Between 0 and 10 m the pressure doubles."],
      ["On the way up, the volume of the air in your lungs…", ["keeps shrinking until the surface", "gradually returns to its starting value", "becomes zero", "doubles"], "The air taken down regains its volume on the way up."],
      ["Why does a descent make you heavier?", ["Lung volume shrinks, so Archimedes’ thrust does too", "The weight grows when pressure increases on the way down", "The water becomes denser", "The body absorbs lead"], "Less volume, less thrust: you become heavier."],
      ["6 L lungs at the surface: what volume at 20 m (3 bar)?", ["2 L", "3 L", "1.5 L", "6 L"], "6 ÷ 3 = 2 L."],
      ["At what depth is the absolute pressure double that at 10 m?", ["At 30 m (4 bar against 2 bar)", "At 20 m (3 bar against 2 bar)", "At 40 m (5 bar against 2 bar)", "At 15 m (2.5 bar against 2 bar)"], "At 10 m: 2 bar; at 30 m: 4 bar, double."],
      ["Why do we progress in small steps at depth?", ["Lung volume approaches the residual volume, with a risk of injury", "To save weight", "Because the line is too short", "To avoid the mask filling at that moment in this case"], "The closer you get to the residual volume, the higher the risk: you advance carefully."]
    ]
  });
  C.situEN("ap-situ-pression", "Going down to 10 metres", "Two freedivers · calm sea · descent line", null, [
    ["At the surface", "You breathe in gently, your lungs are full. The pressure is 1 bar, the volume is 100%."],
    ["At 10 metres", "The pressure is 2 bar absolute: your lung volume is halved. You equalise your ears in time."],
    ["At 20 metres", "The pressure reaches 3 bar: the lungs are down to a third of their volume. You feel heavier, you stay relaxed."],
    ["Return", "On the way up the volume gradually returns to its starting value. You give your buddy the OK sign."]
  ], ["Pressure: 1 bar more every 10 m.", "Volume divided by 2 at 10 m, by 4 at 30 m.", "The biggest changes are near the surface."]);
  C.situEN("ap-sx-pression", "Boyle’s calculation live", "Two freedivers · 20 m line · buoy", null, [
    ["Surface", "At the surface the pressure is 1 bar. Sam’s lungs hold about 6 litres."],
    ["At 10 metres", "The pressure is 2 bar: his lung volume is halved, 3 litres. He equalises his ears."],
    ["At 20 metres", "The pressure is 3 bar: 6 ÷ 3 = 2 litres. He feels heavier and stays relaxed."],
    ["Ascent", "On the way up his lung volume returns: he keeps his breath and rises without sprinting."]
  ], ["Absolute pressure = 1 + depth ÷ 10.", "Volume = surface volume ÷ pressure.", "The volume returns on the way up."]);

  T("ap-oreilles", {
    title: "Equalising ears and mask", sub: "Valsalva, Frenzel, mask: early and gently",
    essentiel: V + `
<p>When pressure increases, air-filled cavities must be <b>equalised</b>: ears, sinuses, mask.</p>
<h3>The ears</h3>
<ul><li>Equalise <b>early</b> and <b>often</b>, from the first metres, before it hurts.</li><li><b>Valsalva</b>: pinch the nose and blow gently.</li><li><b>Frenzel</b>: pinch the nose and push the air with the tongue and throat (more useful in freediving).</li></ul>
<div class="callout trap"><span class="eyebrow">Rule</span>Ear pain: <b>stop descending</b>. Never force, or you risk perforating the eardrum.</div>
<h3>The mask</h3>
<p>On the way down the mask squeezes your face. You <b>blow a little air through your nose</b> into the mask to equalise. A low-volume mask reduces the problem.</p>{{situ:ap-situ-oreilles}}`,
    approfondir: `
<h3>Why early?</h3>
<p>The longer you wait, the more the Eustachian tubes lock under pressure: equalising becomes impossible. At the first pain, go up a few metres and try again gently.</p>
<h3>Colds</h3>
<p>Blocked nose, blocked ears: you do not dive. Insisting causes barotrauma.</p>
<figure data-diagram="ap-oreilles"></figure>
<h3>Why it gets blocked</h3>
<p>The <b>Eustachian tube</b> links the middle ear to the throat. When outside pressure rises, it <b>closes like a valve</b>: air no longer passes and the eardrum is pushed inwards. You must open this tube with an equalising move <b>before</b> it locks.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Sacha descends to 8 m: if he equalises at 1 m, 2 m, 4 m then 6 m, everything goes through. If he waits until 5 m to try, the pressure has already locked the tube: he must go up 2 m to unlock it.</div>
<h3>Common errors</h3>
<ul><li>Blowing <b>very hard</b>: risk for the eardrum and inner ear.</li><li>Diving with a cold or a blocked nose.</li><li>Going down head first without technique: equalising is harder.</li></ul>
<h3>Common mistakes</h3>
<ul><li>Blowing very hard to “get through”.</li><li>Waiting for pain to equalise.</li><li>Diving with a cold.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>On dry land, pinch your nose and practise the equalising move 10 times, gently. Where do you feel the air pass?</div>
<h3>Before moving on</h3>
<ul><li>☐ I equalise from the first metres.</li><li>☐ I stop as soon as it hurts.</li><li>☐ I also equalise my mask.</li></ul>{{situ:ap-sx-oreilles}}`,
    memo: [["Early and often", "Equalise before the pain."], ["Pain", "Stop descending, do not force."], ["Mask", "Blow a little air through the nose into it."], ["Eustachian tube", "Links the middle ear to the throat; closes under pressure."], ["Early", "Before the pain: otherwise the tube is locked."]],
    moniteur: ["Which equalising method do you advise?", "How can I test my ears before going deep?"],
    quiz: [
      ["When do you equalise the ears?", ["When pain appears", "Early and often, before the pain", "Once at the bottom", "Never in freediving"], "You equalise from the first metres, before pain sets in."],
      ["Sharp ear pain on the way down: you…", ["go down faster", "blow very hard", "stop descending", "remove the mask"], "You stop descending: forcing risks perforating the eardrum."],
      ["To equalise the mask, you…", ["blow a little air through the nose into it", "swallow some water to equalise", "tighten the strap more", "hold your breath"], "You breathe a little air out through the nose into the mask."],
      ["The Valsalva consists of…", ["pinching the nose and blowing gently", "yawning hard while tilting the head", "diving head down", "coughing"], "You pinch the nose and blow gently to send air towards the ear."],
      ["With a well-established cold, you…", ["dive gently", "do not dive", "dive deep", "dive without a mask"], "Nose and tubes blocked: equalising is impossible, you give up."],
      ["Why is the Frenzel better suited to freediving?", ["It works with little air, even at depth", "It is done without pinching the nose, at the surface", "It is done without an ear", "It replaces the mask"], "Frenzel uses the tongue and throat, so little air, which helps when the lungs compress."],
      ["What does the Eustachian tube link?", ["The middle ear and the throat", "The nose and the mask", "The lungs and the heart", "The outer ear and the eardrum"], "It lets air pass between throat and middle ear."],
      ["Why must you equalise before it hurts?", ["Under pressure the tube locks and no longer opens", "Because the pain goes away by itself at that moment", "Because the eardrum strengthens", "Because water cools the ear"], "Once locked, the tube opens with difficulty: you must go up."],
      ["What if the tube is already blocked at 5 m?", ["Go up a few metres, then try again gently", "Go down faster to get through at that moment", "Blow as hard as possible", "Remove the mask"], "Going up eases the pressure and lets you unlock."]
    ]
  });
  C.situEN("ap-situ-oreilles", "Ear pulling at 3 m", "Two freedivers · lagoon · descent on the line", null, [
    ["First metres", "You equalise early, from the first metre, pinching your nose and blowing gently."],
    ["A pain", "At 3 m your left ear pulls and the pain grows. You stop descending without forcing."],
    ["Trying again", "You go up a metre and equalise gently. The pain persists: you give up and tell your buddy."]
  ], ["Equalise early and often.", "Pain: stop descending, do not force.", "Mask: a little air through the nose."]);
  C.situEN("ap-sx-oreilles", "Equalising early and often", "A freediver · 12 m line · lagoon", null, [
    ["From 1 m", "Hugo pinches his nose and equalises gently: the first “click” is easy."],
    ["At 4 m", "He repeats the move every metre. The Eustachian tube stays open."],
    ["At 8 m", "A discomfort appears on the left. He goes up a metre, equalises gently and the discomfort disappears."],
    ["At the surface", "He tells his buddy the left ear was borderline: they stop at 8 m for the session."]
  ], ["Equalise from the first metre.", "Discomfort: go up, try again gently.", "Stop rather than force."]);

  T("ap-binome", {
    title: "The buddy and the surface protocol", sub: "Watching, recovering, signalling",
    essentiel: V + `
<p>In freediving, the buddy is <b>safety number 1</b>. One freediver dives, the other watches <b>without taking their eyes off them</b> during the whole breath-hold, then after the ascent.</p>
<h3>The surface protocol</h3>
<p>On the way up, the freediver, as soon as they reach the surface: removes the mask, gives the <b>OK sign</b> and says <b>“I’m OK”</b>, then breathes calmly. Their buddy keeps watching for <b>about 30 seconds</b>: that is when blackout is most likely.</p>
<ul><li>No clear OK sign? The buddy reacts at once.</li><li>Rest between two breath-holds is <b>at least equal to the length of the previous one</b> (often more), according to the instructor.</li></ul>
${S}{{situ:ap-situ-binome}}`,
    approfondir: `
<h3>The roles</h3>
<p>The one watching stays at the surface in open water, as close as possible, and never distracted. You swap roles after each breath-hold.</p>
<h3>The OK sign</h3>
<p>An “OK” must be <b>clear and deliberate</b>: a limp gesture or a false OK must raise the alarm. When in doubt, act.</p>
<figure data-diagram="ap-protocole"></figure>
<h3>What the buddy looks at</h3>
<ul><li>During the descent: rhythm, technique, any unusual movement.</li><li>On the way up: they move closer, stay within arm’s reach, watch the face and breathing.</li><li>At the surface: they wait for the OK sign <b>and</b> “I’m OK”, then keep watching for about 30 seconds.</li></ul>
<div class="callout ex"><span class="eyebrow">Example</span>Camille surfaces and gives a limp “OK” without speaking. Sacha catches her at once, holds her face out of the water and makes her breathe: she was about to lose consciousness.</div>
<h3>Organising the turns</h3>
<p>You alternate: one freediver dives while the other watches. No second breath-hold until the rest time has passed, and you note the times so as not to “get carried away”.</p>
<h3>Common mistakes</h3>
<ul><li>Getting distracted while the buddy is underwater.</li><li>Accepting an OK with no words.</li><li>Chaining without rest.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>In pairs, play the surface protocol three times, swapping roles. The watcher says out loud what they observe.</div>
<h3>Before moving on</h3>
<ul><li>☐ I know the surface protocol.</li><li>☐ I watch for about 30 seconds after the ascent.</li><li>☐ I note the rest times.</li></ul>{{situ:ap-sx-binome}}`,
    memo: [["Buddy", "Watches before, during and after the breath-hold."], ["Protocol", "Mask off, OK sign, “I’m OK”."], ["30 seconds", "Supervision after the ascent."], ["OK + words", "Both are needed."], ["Turn by turn", "One dives, the other watches."]],
    moniteur: ["What is the exact surface protocol in our club?", "How much rest between two deep breath-holds?"],
    quiz: [
      ["When does the buddy watch?", ["During the descent, not afterwards", "Before, during and after the breath-hold", "On return", "When they think of it"], "Supervision covers the whole breath-hold, including the recovery phase."],
      ["On returning to the surface, what does the freediver do?", ["Dive back down at once to make use of their breath", "Remove the mask, give the OK sign and say “I’m OK”", "Float on their back without moving", "Swim to the boat"], "That is the surface protocol: mask off, OK, words."],
      ["How long does the buddy keep watching after the ascent?", ["≈ 5 seconds", "≈ 30 seconds", "≈ 5 minutes", "No need"], "About 30 seconds: that is the at-risk period for blackout."],
      ["Rest between two breath-holds must be…", ["shorter each time to save time", "at least equal to the previous breath-hold", "zero", "always 10 seconds"], "You leave at least the length of the previous breath-hold, often more."],
      ["The buddy does not see the OK sign: they…", ["wait a bit", "react at once", "dive too", "look elsewhere"], "No clear OK sign: you react immediately."],
      ["Why does the buddy stay close to the freediver during the surface protocol?", ["Blackouts happen mostly just after returning to the surface", "They must check the weights are properly closed", "They must time the next breath-hold", "They must tidy the line first"], "The end of the ascent and the start of the protocol are the riskiest moments."],
      ["Camille gives a limp “OK” without saying anything. What does her buddy do?", ["Catches her and makes her breathe, face out of the water", "Considers all is well at that moment in this case", "Asks her to dive again", "Waits to see what happens"], "A vague OK or one without words must alert: you act at once."],
      ["Why note the rest times?", ["Not to chain breath-holds too fast", "To compare with others", "To fill a logbook at the end at that moment", "To calculate the weighting"], "Enough rest reduces the risk of blackout."],
      ["How close does the buddy stay on the ascent?", ["Within arm’s reach", "A few metres away", "On the boat", "At the bottom of the water"], "They stay close to step in immediately."]
    ]
  });
  C.situEN("ap-situ-binome", "Sacha’s return", "Two freedivers · lagoon · calm water", null, [
    ["On the way down", "Sacha descends on the line, Camille follows him with her eyes from the surface, without being distracted."],
    ["Back at the surface", "Sacha removes his mask, gives the OK sign and says “I’m OK”. Camille stays within arm’s reach."],
    ["Another 30 seconds", "Camille keeps watching Sacha for about thirty seconds: that is the blackout risk period."]
  ], ["Buddy: before, during and after.", "Protocol: mask off, OK, “I’m OK”.", "Keep watching for about 30 seconds."]);
  C.situEN("ap-sx-binome", "The distracted watcher", "Two freedivers · lagoon · buoy", null, [
    ["The start", "Nina leaves for a breath-hold while her buddy Eli adjusts his snorkel and looks elsewhere."],
    ["On the way down", "Eli looks up and loses sight of Nina for a few seconds: he moves closer at once."],
    ["On the ascent", "Nina surfaces. Eli is within arm’s reach, waits for the OK and the “I’m OK”, and watches for 30 seconds."],
    ["Lesson", "They promise not to get distracted again: the watcher keeps their eyes on the freediver from start to finish."]
  ], ["The watcher never takes their eyes off the freediver.", "Within arm’s reach on the ascent.", "OK, words, 30 seconds."]);

  T("ap-sante", {
    title: "Health, fitness and lifestyle", sub: "Medical certificate, fatigue, meals, alcohol, hydration",
    essentiel: V + `
<p>Freediving needs a body that is <b>fit and rested</b>. Before starting, a <b>medical certificate</b> of no contraindication is required (a sports doctor or a trained doctor).</p>
<ul><li><b>Sleep</b>: a tired freediver tenses up and uses more oxygen.</li><li><b>Meals</b>: light, 2 to 3 h before. No heavy meal and not fully fasted.</li><li><b>Hydration</b>: drink regularly, before and after.</li><li><b>Alcohol and medication</b>: you do not dive under the effect of alcohol, drugs or medication that impair alertness.</li><li><b>Cold, fever</b>: you do not dive.</li></ul>
${S}{{situ:ap-situ-sante}}`,
    approfondir: `
<h3>The medical certificate</h3>
<p>It checks the heart, lungs, ears and blood pressure. It is renewed according to the rules of the club or federation. The doctor may ask for further tests (electrocardiogram, stress test).</p>
<div class="callout ex"><span class="eyebrow">Example</span>Léo has a late night and sleeps 4 hours. The next day he feels tension in his neck and tires quickly. He chooses to do only easy breath-holds, with his buddy at his side: and no depth.</div>
<h3>Lifestyle over time</h3>
<p>Regular sleep, gentle physical activity (walking, swimming), a supple chest, rest between sessions. Performance comes from regularity more than from exceptional effort.</p><h3>Why today’s fitness matters</h3>
<p>A cold, fatigue, a heavy meal or alcohol the day before <b>change your tolerance</b>. Poor circulation, a blocked ear or difficult digestion make the breath-hold harder and less safe.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Clara has a blocked nose. She knows she will not equalise properly: she gives up the sea session and does only a few pool lengths with no depth.</div><h3>Common errors</h3><ul><li>Diving with a blocked nose on a decongestant.</li><li>Eating a big meal just before.</li><li>Drinking alcohol the day before a deep session.</li></ul>
<h3>Common mistakes</h3>
<ul><li>Diving tired or with a cold.</li><li>Eating a big meal before the session.</li><li>Drinking alcohol the day before a deep session.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>Plan the day before your session: sleep, meal, drink, what you avoid. Compare with the list in the course.</div>
<h3>Before moving on</h3>
<ul><li>☐ I have an up-to-date medical certificate.</li><li>☐ I know how to adapt the session when I am tired.</li><li>☐ I say when I am not fit.</li></ul>{{situ:ap-sx-sante}}`,
    memo: [["Certificate", "A doctor certifies no contraindication."], ["Cold", "No diving with a blocked nose or fever."]],
    moniteur: ["What kind of certificate does the club require?", "How should I organise my meals before the session?"],
    quiz: [
      ["Before starting freediving, what must you obtain?", ["A medical certificate of no contraindication", "An annual subscription", "Personal weights", "Permission from the boat at that moment"], "The medical certificate is a starting condition."],
      ["Which meal before the session is advised?", ["A light meal 2 to 3 h before", "A big meal just before", "No meal or drink", "A sugary meal just before diving"], "A light meal avoids a faint without weighing you down."],
      ["A freediver with a cold must…", ["avoid diving", "dive anyway gently", "dive deeper", "dive without a mask"], "Blocked nose, blocked ears: barotrauma guaranteed."],
      ["Why does a very short night justify reducing the session?", ["The safety margin shrinks with fatigue", "The sea is always colder in the morning", "Weights feel heavier after a bad night", "The medical certificate becomes void"], "Fatigue reduces tolerance and alertness: you keep a margin."],
      ["Why avoid alcohol before diving?", ["It impairs alertness and judgement", "It makes you float higher at that moment", "It cools the lungs", "It lengthens the breath-hold"], "Alertness is essential: alcohol is out."],
      ["Which habit promotes progress?", ["Regular sessions with rest", "One very long session a month", "Training alone in secret", "Doubling efforts after a cold"], "Regularity and rest make you progress safely."],
      ["Why do you give up descending with a blocked nose?", ["Equalising fails and exposes you to barotrauma", "A blocked nose lightens the weights", "A blocked nose removes contractions", "Cold water clears the sinuses"], "Without equalising, ears and sinuses suffer the pressure."],
      ["Which meal suits before a session?", ["A light meal, eaten a few hours before", "A big meal just before the water", "No hydration all day", "An alcoholic drink to relax"], "Light and early: digestion must not hinder the session."]
    ]
  });
  C.situEN("ap-situ-sante", "A night too short", "Two freedivers · pool · morning session", null, [
    ["At the poolside", "Léo slept 4 hours and feels tired; he tells Camille frankly before the warm-up."],
    ["A lighter programme", "They decide to do a few easy breath-holds, far from the limit, with continuous supervision."],
    ["End of session", "Léo did not chase performance; he drinks, rests and notes to sleep better the night before sessions."]
  ], ["Medical certificate before starting.", "Light meal, hydration, sleep.", "Tired? Lighten the session."]);
  C.situEN("ap-sx-sante", "When you do not feel well", "Two freedivers · pool · cold morning", null, [
    ["In the changing room", "Maya has a stuffy nose and slept badly. She hesitates to dive."],
    ["The decision", "She tells her buddy and the instructor: no diving with a cold that blocks the ears."],
    ["A useful role", "She becomes the watcher: she stays attentive and learns the protocol for her next session."],
    ["Later", "A week later, recovered, she dives rested and without discomfort."]
  ], ["Cold: you do not dive.", "Tell the instructor.", "Watching is a useful role."]);

  T("ap-eau-libre", {
    title: "First steps in open water", sub: "Entry, orientation, safety at the buoy",
    essentiel: V + `
<p>Open water (sea, lake) demands <b>more vigilance</b> than a pool: there is no edge and no lane lines. An A1 session stays <b>shallow</b>, near the edge or a buoy.</p>
<ol><li><b>Briefing</b>: conditions, area, signals, emergency plan.</li><li><b>Entry</b>: calm, from a safe access point, no jumping.</li><li><b>Buoy</b>: a meeting point and a visual reference.</li><li><b>Supervision</b>: always a buddy within arm’s reach.</li><li><b>Exit</b>: head count of everyone.</li></ol>
${S}{{situ:ap-situ-eau-libre}}`,
    approfondir: `
<h3>Where to stay?</h3>
<p>You stay close to the buoy and the line, never alone out at sea. The boat or shore must be in sight. In a current, you go back up to the starting point before diving.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Sacha and Camille drift away from the buoy because of a light current. At the surface, Camille notices the drift and suggests going back; they swim together to the buoy before continuing.</div>
<h3>Finding your way</h3>
<p>You pick a fixed point on land and check your position regularly. You do not follow a school of fish too far.</p>
<h3>The head count</h3>
<p>At the end, the session leader counts all the freedivers. Nobody leaves without telling.</p><h3>Landmarks before leaving</h3>
<p>In open water, there is no wall and no pool lanes any more. You choose <b>fixed landmarks</b> on the coast, check the current before entering the water, and plan an <b>exit point</b> in case of fatigue.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Before the session, Inès notes a lighthouse and a white rock: while swimming she checks she is not drifting. On the way back she knows where the nearest exit is.</div><h3>Common errors</h3><ul><li>Going far with no landmark or buddy.</li><li>Entering the water without checking the current.</li><li>Neglecting fatigue when returning against the current.</li></ul>
<h3>Common mistakes</h3>
<ul><li>Moving away from the buoy without telling.</li><li>Entering the water by jumping.</li><li>Forgetting the head count at the exit.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>Draw the plan of a session at your site: access, buoy, area, exit, roles. Where do you do the head count?</div>
<h3>Before moving on</h3>
<ul><li>☐ I stay near the buoy.</li><li>☐ I keep my buddy within arm’s reach.</li><li>☐ I take part in the head count.</li></ul>{{situ:ap-sx-eau-libre}}`,
    memo: [["Buoy", "Reference and meeting point."], ["Head count", "Everyone is counted at the exit."]],
    moniteur: ["Which access points do we use at this site?", "How do we do the head count?"],
    quiz: [
      ["What is the buoy for in open water?", ["A reference and meeting point", "Extra weight", "A measuring tool", "A way to warm up at that moment"], "It guides and gathers the team."],
      ["Why a head count at the end?", ["To make sure everyone is out", "To give marks", "To tidy the buoy", "To calculate the weighting at that moment"], "You check nobody stayed in the water."],
      ["How do you enter the water?", ["Calmly, from a safe access point", "Jumping from a height", "Belly flop as fast as possible", "Diving in head first"], "A calm entry avoids injury and breathlessness."],
      ["Drifting in a current: you…", ["go back near the buoy together", "move away to see better", "dive to avoid the current", "carry on alone"], "You go back before continuing, always as a pair."],
      ["Why keep the shore or boat in sight?", ["To know where to go if there is a problem", "To save air", "To watch the bottom better at that moment", "To be lighter"], "An exit reference saves precious time."],
      ["Why does an A1 session stay shallow?", ["You first learn safety reflexes", "Deep water is forbidden at that moment", "You lack weights", "The line is too short"], "At A1 you consolidate the basics before going further."],
      ["Why note fixed landmarks on the coast?", ["To detect a drift and reach the exit", "To measure depth at the bottom", "To replace the buoy", "To avoid looking at the current"], "Fixed landmarks show that the current is making you drift."],
      ["What do you do if fatigue appears far from the shore?", ["Signal, lean on the buoy and head back with the buddy", "Speed up to finish sooner", "Leave the buddy to save time", "Dive to regain energy"], "Fatigue is handled with the buddy and the buoy, not by forcing."]
    ]
  });
  C.situEN("ap-situ-eau-libre", "Drifting out to sea", "Two freedivers · lagoon · reference buoy", null, [
    ["Entering the water", "Camille and Sacha enter calmly from the beach and swim to the buoy."],
    ["Drift", "After a few breath-holds they notice they have drifted from the reference: the current is taking them away from the buoy."],
    ["Return", "They return together to the buoy, then the leader counts everyone at the exit."]
  ], ["Buoy: reference and meeting point.", "Come back together if you drift.", "Head count at the exit."]);
  C.situEN("ap-sx-eau-libre", "A well-organised A1 session", "Four freedivers · lagoon · buoy 100 m from the beach", null, [
    ["Briefing", "The leader presents the area, the buoy, the signals and the emergency plan."],
    ["Entry", "The pairs enter calmly and swim to the buoy on their stomachs."],
    ["Shallow breath-holds", "Each alternates breath-hold and supervision around the buoy, 3 m maximum."],
    ["Head count", "At the exit, the leader counts four freedivers: nobody is missing."]
  ], ["Full briefing before the water.", "Stay near the buoy.", "Final head count."]);

  T("ap-secours-a1", {
    title: "First aid at the surface", sub: "Helping a buddy in trouble without endangering yourself",
    essentiel: V + `
<p>At A1 you learn to <b>spot a buddy in trouble</b> and <b>help them at the surface</b>. Full rescue skills are taught at RIFAA.</p>
<ul><li><b>Recognise</b>: no OK, jerky movements, noisy breathing, calling out.</li><li><b>Approach</b>: calmly, without being dragged down.</li><li><b>Support</b>: face out of the water, hold the head.</li><li><b>Call</b>: voice, buoy, raised arm.</li><li><b>Alert</b>: the leader, the rescue services.</li></ul>
${S}{{situ:ap-situ-secours-a1}}`,
    approfondir: `
<figure data-diagram="ap-secours"></figure>
<h3>Not putting yourself in danger</h3>
<p>A panicking victim can drag their rescuer down. You approach from behind or hold out an object (buoy, board) to keep a distance.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Sacha is out of breath and panics. Camille holds out her buoy, speaks calmly and lets him cling to it; then she calls the leader to help him out of the water.</div>
<h3>What A1 does not replace</h3>
<p>Only RIFAA teaches ventilation, oxygen and full emergency skills: it comes after A2, before A3.</p><h3>Protect yourself first</h3>
<p>Rescuing at the surface means <b>not becoming a second victim</b>: you approach with the buoy between you and the buddy, call for help, keep the victim’s head out of the water.</p>
<figure data-diagram="ap-secours"></figure>
<div class="callout ex"><span class="eyebrow">Example</span>A buddy coughs and panics 30 m from the shore. Rémi holds out the buoy, calls calmly, brings them back to the line and alerts the leader.</div><h3>Common errors</h3><ul><li>Jumping in without a buoy or calling for help.</li><li>Leaving the victim alone to look for help.</li><li>Pulling the victim by the head or neck.</li></ul>
<h3>Common mistakes</h3>
<ul><li>Rushing at a panicking victim.</li><li>Playing down a small malaise.</li><li>Believing that helping is enough without alerting.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>Act it out with a partner: hold out a buoy, speak calmly, support the face out of the water, warn the leader. Who says what?</div>
<h3>Before moving on</h3>
<ul><li>☐ I can recognise a buddy in trouble.</li><li>☐ I approach without being dragged down.</li><li>☐ I alert the leader.</li></ul>{{situ:ap-sx-secours-a1}}`,
    memo: [["Recognise", "No OK, jerky movements, calling out."], ["Distance", "Hold out an object so as not to be dragged down."]],
    moniteur: ["How do you approach a panicking victim?", "When do we take RIFAA?"],
    quiz: [
      ["Facing a panicking buddy, you…", ["hold out a buoy and speak calmly", "take them in your arms", "dive to flee", "wait for them to calm down alone at that moment"], "You keep a safe distance and reassure."],
      ["What does a missing “OK” on the ascent mean?", ["A possible problem: you step in", "A harmless oversight at that moment", "A rest time", "A sign of success"], "No OK: you act at once."],
      ["You help a buddy in trouble by keeping their…", ["face out of the water", "head under the water", "legs in the air", "eyes closed"], "Airway free: face out of the water."],
      ["Why not rush at the victim?", ["They can drag you underwater", "They become heavier", "It wakes the dive reflex", "It upsets the weights"], "A panicking victim clings on: careful approach."],
      ["Full ventilation and oxygen skills are learned…", ["at RIFAA", "from A1", "at Introduction", "at the boat licence"], "RIFAA is the freediving rescue training."],
      ["Why alert the leader even for a mild malaise?", ["It can be the start of a more serious accident", "To please the team", "To end the session sooner at that moment", "To avoid the head count"], "A small malaise in freediving always deserves an expert look."],
      ["How do you approach a panicking buddy?", ["With the buoy between you and them, calling for help", "Directly, grabbing them by the head", "From underneath, diving under them", "Shouting from a long distance"], "The buoy protects the rescuer; you call for help without endangering yourself."],
      ["Why do you not leave the victim alone to look for help?", ["They may lose consciousness and sink", "They risk drifting to the coast", "They will deal with their gear", "They lose the buddy’s OK sign"], "Someone always stays with them; you alert without letting go."]
    ]
  });
  C.situEN("ap-situ-secours-a1", "A breathless buddy", "Two freedivers · lagoon · buoy nearby", null, [
    ["A sign", "Sacha comes back from a breath-hold, breathes noisily and does not give his OK: Camille notices at once."],
    ["Careful approach", "She holds out the buoy from a distance, speaks calmly and asks him to hold on to it."],
    ["Help", "Sacha calms down, Camille supports him, face out of the water, and warns the session leader."]
  ], ["Recognise: no OK, noisy breathing.", "Approach without being dragged down.", "Alert the leader."]);
  C.situEN("ap-sx-secours-a1", "Helping without being dragged down", "Two freedivers · calm sea · buoy", null, [
    ["The alert", "Paul surfaces coughing and waves a hand: he swallowed water and is panicking."],
    ["Approach", "Zoé stops an arm’s length away, holds out her buoy and speaks calmly."],
    ["Support", "Paul clings to the buoy, keeps his face out of the water. Zoé stays beside him."],
    ["Alert", "Zoé calls the leader, who helps Paul out. He is watched and kept at rest."]
  ], ["Hold out an object rather than rushing at the victim.", "Face out of the water.", "Alert the leader."]);

  T("ap-reglement", {
    title: "Rules, responsibility and signalling", sub: "Certificate, insurance, buoy, zones, alert at sea",
    essentiel: V + `
<p>Freediving involves a few <b>simple rules</b> that protect the freediver and other users of the sea.</p>
<ul><li><b>Medical certificate</b>: issued by a doctor, up to date, before joining a club.</li><li><b>Licence and insurance</b>: they cover practice accidents and civil liability.</li><li><b>Signalling buoy</b>: it signals a freediver’s presence to boats, especially outside swimming areas.</li><li><b>Zones</b>: avoid channels, moorings and harbours; respect marked areas and local bans.</li></ul>
<figure data-diagram="ap-signalisation"></figure>
<p>At sea, you <b>raise the alarm</b> with <b>112</b>, with <b>196</b> (CROSS, sea rescue) or on <b>VHF channel 16</b>.</p>
${S}{{situ:ap-situ-reglement}}`,
    approfondir: `
<h3>Who is responsible for what?</h3>
<p>Each freediver remains <b>responsible for their own safety</b> and their buddy’s. The instructor or session leader organises and watches, but cannot dive in place of everyone. Knowing how to say “no, not today” is a skill.</p>
<div class="callout ex"><span class="eyebrow">Example</span>The club plans a sea session, but the swell rises and visibility drops. The leader cancels: it is a safety decision, not a failure.</div>
<h3>A buoy does not protect everything</h3>
<p>The buoy <b>helps</b> boats see the freediver, but it replaces neither supervision nor caution. A fast boat may not see it: you keep an eye on the water.</p>
<h3>Before the alert, know where you are</h3>
<p>A clear alert message gives <b>the position</b> (beach, landmark, GPS), the number of people, the victim’s condition and what has already been done. Without a position, rescuers lose precious time.</p>`,
    memo: [["Certificate", "An up-to-date medical certificate before practising."], ["Buoy", "It signals the freediver, it does not replace supervision."], ["Alert", "112, 196 at sea, VHF 16."]],
    moniteur: ["Which insurance covers my freediving at sea?", "Which zones are off limits near our site?"],
    quiz: [
      ["Which number lets you alert the rescue services at sea?", ["196 (CROSS)", "The club’s 3636", "The shops’ 118", "The beach’s 17"], "196 reaches the CROSS, which coordinates sea rescue; VHF 16 and 112 also exist."],
      ["Why doesn’t a buoy alone protect a freediver at sea?", ["It signals their presence but does not replace supervision", "It is too heavy to stay at the surface", "It can never be seen from a boat", "It replaces the weights during the descent"], "A buoy alerts boats; safety depends on an attentive teammate."],
      ["Why is a medical certificate required before freediving?", ["To check there is no contraindication", "To get free weights", "To replace the buddy", "To choose a mask"], "The doctor looks for a heart, ear or breathing contraindication before the effort."],
      ["Which zone do you avoid when training at sea?", ["Busy channels and moorings", "A calm, clear cove", "An area near the club", "A supervised, marked area"], "Boats pass there: the collision risk is highest."],
      ["Who is responsible for a freediver’s safety?", ["Themself and their buddy, with the session leader", "Only the instructor", "Only the neighbouring boat", "Nobody in particular"], "Responsibility is shared; everyone stays vigilant."],
      ["Why give the position first in an alert at sea?", ["Without a place, rescuers cannot set off, even if the rest is accurate", "Because the CROSS asks for nothing else", "Because the victim’s condition does not matter", "Because the VHF cuts off after ten seconds"], "Position first: it is the information that triggers the resources."],
      ["What does a session leader do if the swell rises and visibility drops?", ["Cancels or postpones the session", "Asks everyone to descend faster", "Removes the buoy", "Lets everyone carry on alone"], "Cancelling is choosing safety."]
    ]
  });
  C.situEN("ap-situ-reglement", "The swell rises", "Club · sea session · buoy and clear area", null, [
    ["Before the session", "The leader checks the buoy, the clear area and the up-to-date medical certificates."],
    ["Conditions change", "The swell rises and visibility drops: the leader decides to cancel the sea session."],
    ["A boat approaches", "A boat passes near the buoy: the surface teammate raises the alert and calls the freediver back."]
  ], ["Up-to-date medical certificate.", "The buoy signals, it does not replace supervision.", "Alert: 112, 196 at sea, VHF 16."]);

  T("ap-vivant", {
    title: "Wildlife, flora and respect for the living", sub: "Jellyfish, sea urchins, venomous fish, gestures to avoid",
    essentiel: V + `
<p>In freediving, you are <b>a guest</b> in the marine environment: you look without touching and avoid contacts that hurt the animal or the freediver.</p>
<ul><li><b>Jellyfish</b>: painful stings; avoid areas where they abound.</li><li><b>Sea urchins and venomous fish</b> (scorpionfish, weever): put neither hands nor fins on the bottom.</li><li><b>Seagrass and corals</b>: fragile; do not lean on them.</li><li><b>No feeding</b> and no chasing an animal.</li></ul>
<p>After a stinging contact, you <b>rinse with sea water</b>, remove without rubbing and seek advice if you feel unwell.</p>
${S}{{situ:ap-situ-vivant}}`,
    approfondir: `
<h3>Why we do not rub</h3>
<p>Rubbing a jellyfish sting bursts the stinging cells left on the skin and <b>makes it worse</b>. Rinsing with sea water and gently removing the filaments is the right reflex; fresh water can burst them too.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Inès feels a burn on her arm on the way up. She gets out, rinses with sea water, removes the filaments with a plastic card and asks the session leader’s advice.</div>
<h3>Protected areas</h3>
<p>Some zones are <b>marine protected areas</b>: rules on diving, mooring, fishing. You find out before getting in; ignoring them can cost a fine and above all damage the environment.</p>
<h3>The right reflex down below</h3>
<p>The wetsuit’s weight and the weighting avoid scraping the bottom: <b>staying neutral</b> above the seagrass protects the wildlife.</p>`,
    memo: [["Look, don’t touch", "You observe without putting hand or fin down."], ["Sting", "Rinse with sea water, remove without rubbing."]],
    moniteur: ["Which at-risk species are on our site?", "How can I find out about protected areas?"],
    quiz: [
      ["After a jellyfish sting, what do you do first?", ["Rinse with sea water and remove without rubbing", "Rub hard with sand", "Rinse with hot fresh water", "Dive deeper"], "Rubbing makes it worse: the stinging cells burst."],
      ["Why avoid putting your hands on the bottom?", ["Urchins and venomous fish hide there", "The bottom is always cold", "The bottom detects the weights", "The bottom makes you rise"], "Urchins, scorpionfish and weevers hurt; you observe without touching."],
      ["What is the right behaviour towards a curious animal?", ["Watch it without touching or chasing it", "Feed it so it stays", "Catch it for a photo", "Block its way"], "The environment belongs to the animals; you stick to observing."],
      ["What is a marine protected area?", ["A zone with specific rules to respect", "A zone reserved for competitions", "A zone with no fish at all", "A zone reserved for boats"], "Diving, mooring and fishing are regulated there."],
      ["How do you protect the seagrass during a breath-hold?", ["By staying neutral above it without scraping it", "By leaning on it to catch your breath", "By anchoring the buoy in it", "By cutting it to get through"], "Good weighting avoids touching the bottom."],
      ["What is the right course of action if a malaise appears after a sting?", ["Get out of the water and alert the leader", "Carry on the session in silence", "Apply hot fresh water alone", "Stay in the water alone"], "A malaise after a sting justifies medical advice."]
    ]
  });
  C.situEN("ap-situ-vivant", "A burn on the way up", "Lagoon · freediver and buddy · jellyfish", null, [
    ["A burn on the arm", "On the way up, the freediver feels a burn: a jellyfish left filaments on their skin."],
    ["The right move", "They get out, rinse with sea water, remove the filaments without rubbing and tell the leader."],
    ["Respecting the environment", "They avoid leaning on the bottom or the seagrass and keep observing without touching."]
  ], ["Look, don’t touch.", "Rinse with sea water, without rubbing.", "A malaise justifies medical advice."]);
  C.over("cards", {
    "ap-c3": { f: "Effects of the dive reflex?", b: "Slower heart, tightened limb vessels." },
    "ap-c4": { f: "Lung volume at 10 m?", b: "Halved (2 bar)." },
    "ap-c5": { f: "Ear pain on the way down?", b: "Stop descending, do not force." },
    "ap-c6": { f: "Surface protocol?", b: "Mask off, OK sign, “I’m OK”, about 30 s of supervision." },
    "ap-c20": { f: "Before starting?", b: "A medical certificate of no contraindication." },
    "ap-c21": { f: "Role of the buoy?", b: "Reference and meeting point." },
    "ap-c22": { f: "Facing a panicking buddy?", b: "Hold out an object, speak calmly, keep the face out of the water." }
  });
  C.over("glossary", {
    "ap-frenzel": { t: "Frenzel", d: "Ear-equalising technique: nose pinched, you push the air with the tongue and throat. Suited to freediving." },
    "ap-protocole": { t: "Surface protocol", d: "Moves on the ascent: remove the mask, give the OK sign, say “I’m OK”. The buddy keeps watching for about 30 seconds." },
    "ap-reflexe": { t: "Dive reflex", d: "The body’s reaction when the face touches the water: the heart slows and the limb vessels tighten." }
  });
})();
