/* Abysse Academy · EN content · freediving · A3 world (ap-a3). Same ids as content/fr/apnee/. */
(function () {
  "use strict";
  const C = AA.content, { V, S } = C.apneeEN;
  const T = (id, x) => C.trans(id, x);

  T("ap-barotraumas", {
    title: "Barotrauma in freediving", sub: "Ears, sinuses, mask, lungs",
    essentiel: V + `
<p>A <b>barotrauma</b> is an injury caused by a pressure change on an air cavity. In freediving it happens mostly on the <b>descent</b> (compression).</p>
<div class="tbl"><table><tr><th>Where</th><th>Cause</th><th>Prevention</th></tr>
<tr><td>Middle ear</td><td>Closed Eustachian tube</td><td>Equalise early, do not force</td></tr>
<tr><td>Sinuses</td><td>Blocked nose or cold</td><td>Do not dive with a cold</td></tr>
<tr><td>Mask</td><td>Uncompensated air</td><td>Blow through the nose into it</td></tr>
<tr><td>Lungs</td><td>Volume below the residual volume</td><td>Progress in steps, keep some breath</td></tr></table></div>
<div class="callout trap"><span class="eyebrow">Trap</span>Lung <b>“squeeze”</b> happens when the chest is compressed too much at depth: cough, pink sputum, discomfort. The freediver stops the session.</div>
${S}{{situ:ap-situ-barotraumas}}`,
    approfondir: `
<h3>The residual volume</h3>
<p>It is the air left in the lungs after a complete exhale. At depth, lung volume approaches it: below it, the risk of injury rises. It varies from person to person, hence a careful progression.</p>
<h3>After scuba</h3>
<p>After a scuba dive, you <b>avoid deep freediving</b>: dissolved nitrogen increases the risk of an accident. Delays to validate with your instructor.</p>
<figure data-diagram="ap-oreilles"></figure>
<h3>The four zones, one by one</h3>
<ul><li><b>Middle ear</b>: eardrum pushed inwards, pain, sometimes bleeding.</li><li><b>Sinuses</b>: pain in the forehead or cheekbones, nosebleed.</li><li><b>Mask</b>: red eye, swollen eyelids if you do not blow into it.</li><li><b>Lungs</b>: cough, pink sputum, breathlessness after a deep descent.</li></ul>
<div class="callout ex"><span class="eyebrow">Example</span>On the way down, Camille forgets to blow into her mask: on returning, her eyes are red (“rabbit eye”). Nothing serious, but it is a reminder to equalise the mask too.</div>
<h3>After a barotrauma</h3>
<p>You stop diving until medical advice if the ear bleeds, if pain persists, if dizziness appears. Rest is safer than “trying again”.</p>
<h3>Common mistakes</h3>
<ul><li>Forcing equalisation.</li><li>Carrying on despite an ear bleeding.</li><li>Diving deep just after a scuba dive.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>List the four risk zones and, for each, one sign and one prevention.</div>
<h3>Before moving on</h3>
<ul><li>☐ I know the four zones.</li><li>☐ I know when to stop.</li><li>☐ I know the rule after scuba.</li></ul>{{situ:ap-sx-barotraumas}}`,
    memo: [["Barotrauma", "Injury due to pressure on an air cavity."], ["Squeeze", "Lungs compressed too much: stop the session."], ["After scuba", "No deep freediving."]],
    moniteur: ["How can I assess my depth without endangering myself?", "What delay after a scuba dive?"],
    quiz: [
      ["A barotrauma in freediving happens mostly…", ["on the descent", "at rest at the surface", "on leaving the water", "during the briefing"], "On the descent the pressure compresses air cavities."],
      ["To avoid a mask squeeze, you…", ["blow a little air through the nose into it", "tighten the strap hard around the head", "hold your breath", "remove the mask"], "You compensate the pressure by blowing through the nose into the mask."],
      ["Cough and pink sputum after a deep descent suggest…", ["a lung barotrauma", "a simple passing muscle fatigue", "a cold", "a weight that is too heavy"], "These signs suggest lung injury: stop, oxygen, doctor."],
      ["A blocked nose mainly prevents…", ["equalising ears and sinuses", "seeing the bottom", "weighting", "holding the line at that moment"], "Blocked nose: you can no longer equalise ears and sinuses, hence the barotrauma risk."],
      ["Your residual volume is…", ["the air left after a complete exhale", "the volume of air in a vest", "the capacity of the weights", "a number of fin kicks"], "It is the volume remaining after a complete exhale."],
      ["What risk does dissolved nitrogen add just after a scuba dive?", ["A decompression accident in deep freediving", "Better buoyancy in deep freediving", "A mask that fogs", "Weights too heavy"], "Dissolved nitrogen increases the risk of a decompression accident: you avoid deep freediving after scuba."],
      ["Which sign suggests a mask barotrauma?", ["Red eyes after the descent", "A pink cough", "A knee pain", "Dizziness at the surface at that moment"], "Without compensation, the mask “sucks” the face: red eyes."],
      ["After a bleeding ear, you…", ["stop diving and seek medical advice", "resume the next day without advice", "blow harder to unblock at that moment", "dive deeper"], "A bleeding ear requires medical advice."],
      ["After a descent to 15 m, a freediver coughs and spits a little pink blood. What do you suspect?", ["A lung barotrauma: stop, oxygen, alarm", "A simple chill with no consequence", "Slight dehydration to monitor", "A mask irritation of no seriousness"], "Cough and pink blood after a descent require stopping and raising the alarm."]
    ]
  });
  C.situEN("ap-situ-barotraumas", "Too ambitious a descent", "Two freedivers · drop-off · 20 m descent", null, [
    ["Start of the descent", "Camille equalises her ears and blows a little air through her nose into the mask: no discomfort."],
    ["Deeper", "At 15 m her lungs are very compressed; she feels discomfort in her chest and decides not to push."],
    ["At the surface", "She coughs a little pink: Sacha stops the session, puts on oxygen and raises the alarm, then she sees a doctor."]
  ], ["Barotrauma on the descent.", "Pink sputum: stop, oxygen, doctor.", "No deep freediving after scuba."]);
  C.situEN("ap-sx-barotraumas", "A mask and red eyes", "Two freedivers · 20 m line", null, [
    ["Start", "Yann descends equalising his ears, but forgets to blow into his mask."],
    ["Squeeze", "At 15 m the mask squeezes and pulls on his eyes: he comes up at once."],
    ["At the surface", "His eyes are red: a mask barotrauma. Not serious, but he notes the oversight."],
    ["Prevention", "At the next session, he blows a little air into the mask at every equalisation."]
  ], ["Mask: blow through the nose.", "Red eyes: mask barotrauma.", "Prevention: compensate all air spaces."]);

  T("ap-entrainement", {
    title: "Training: CO₂ and O₂ tables", sub: "On dry land, seated, with someone",
    essentiel: V + `
<p>To progress in freediving, you train with <b>tables</b>, <b>on dry land</b>, seated or lying, <b>with a buddy present</b>.</p>
<h3>CO₂ table</h3>
<p>The <b>recovery time decreases</b> with each breath-hold, the breath-hold stays fixed: you get used to a <b>growing amount of CO₂</b>.</p>
<h3>O₂ table</h3>
<p>The <b>recovery time stays fixed</b>, the breath-hold increases: you get used to a growing <b>lack of oxygen</b>. Riskier: it is done with supervision.</p>
<div class="callout trap"><span class="eyebrow">Rule</span>You train with tables <b>on dry land, never alone in the water</b>, nor while driving, nor in a bath.</div>
${S}{{situ:ap-situ-entrainement}}`,
    approfondir: `
<h3>Progression</h3>
<p>Short, regular sessions, with rest: little and often is better. You note your sensations, you do not force to beat a figure.</p>
<h3>After training</h3>
<p>A dry-land breath-hold is safer than in a pool, but a malaise is still possible: you stay seated, with someone.</p>
<figure data-diagram="ap-tables"></figure>
<h3>Example of a CO₂ table</h3>
<p>8 breath-holds of 1 min 30 each, with a rest going from 2 min down to 30 s (for example: 2:00, 1:45, 1:30, 1:15, 1:00, 0:45, 0:30). You stop as soon as discomfort becomes too strong or in case of a malaise.</p>
<h3>Example of an O₂ table</h3>
<p>Fixed rest of 2 min, breath-holds of 1:00, 1:15, 1:30, 1:45, 2:00… depending on your level. This table is more demanding on the body: you do it with a supervisor.</p>
<div class="callout ex"><span class="eyebrow">Precaution</span>You <b>always train on dry land</b>, seated or lying, with someone who times and watches. Never alone in the water, never standing, never at the wheel.</div>
<h3>Other exercises</h3>
<p>Diaphragmatic breathing, stretching of the chest and diaphragm, relaxation: they prepare the body without risk.</p>
<h3>Common mistakes</h3>
<ul><li>Training alone in the water.</li><li>Chasing the figure rather than the feeling.</li><li>Doing an O₂ table without supervision.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>Build a CO₂ table of 8 breath-holds and note what changes between each set.</div>
<h3>Before moving on</h3>
<ul><li>☐ I can tell CO₂ and O₂ tables apart.</li><li>☐ I train on dry land with someone.</li><li>☐ I do not force.</li></ul>{{situ:ap-sx-entrainement}}`,
    memo: [["CO₂ table", "Recovery that gets shorter."], ["O₂ table", "Breath-hold that gets longer."], ["On dry land", "Never alone, never alone in the water."]],
    moniteur: ["Which table do you advise for my progression?", "How do I organise a safe dry-land session?"],
    quiz: [
      ["In a CO₂ table, what decreases is…", ["the length of the breath-hold", "the recovery time", "the temperature", "the depth"], "The rest shortens, the breath-hold stays fixed: CO₂ builds up."],
      ["In an O₂ table, what increases is…", ["the rest", "the length of the breath-hold", "the size of the weights", "the number of buddies"], "The rest is fixed and the breath-hold gets longer."],
      ["Where do you train with tables?", ["On dry land, seated, with someone", "Alone in a warm bath", "At the wheel", "Alone in a pool"], "On dry land, seated or lying, with a buddy present."],
      ["Which table is the riskiest?", ["The CO₂ table", "The O₂ table", "None", "Both are risk-free"], "The O₂ table accustoms you to lack of oxygen: riskier, so supervised."],
      ["To progress, it is better to have…", ["short, regular sessions", "a single very long session", "beating your record each time", "training fasted alone"], "Short and regular, with rest, without forcing."],
      ["Why doesn’t a CO₂ table replace supervision?", ["A malaise is still possible even on dry land", "It is banned by the federation", "It heats the lungs", "It removes CO₂"], "Even on dry land a malaise is possible: you stay with someone."],
      ["What do you do if the urge to breathe becomes unbearable during a CO₂ table?", ["Stop the set and recover, without forcing", "Force the set to finish the table", "Shorten the next rest to catch up", "Move to an O₂ table at once"], "You train to progress, never to suffer: you stop and recover."],
      ["Why supervise an O₂ table?", ["It accustoms you to lack of oxygen and is riskier", "It takes longer to read at that moment", "It is done with a line", "It is done in a pool"], "The O₂ table increases the malaise risk: supervision."],
      ["Which exercise prepares the body without risk?", ["Diaphragmatic breathing and stretching", "Solo static apnea", "Apnea without a buddy at the wheel at that moment", "Seated hyperventilation"], "Breathing and stretching are safe and useful."]
    ]
  });
  C.situEN("ap-situ-entrainement", "A CO₂ table on dry land", "Two freedivers · room · mat", null, [
    ["In place", "Camille sits down, Sacha beside her with a stopwatch."],
    ["First breath-hold", "She does her first breath-hold, then a long rest: the CO₂ table starts with a generous rest."],
    ["Shortening rest", "With each set the rest shortens: CO₂ builds up, she stays relaxed and reports any malaise."]
  ], ["CO₂ table: shrinking rest.", "O₂ table: growing breath-hold.", "On dry land, never alone."]);
  C.situEN("ap-sx-entrainement", "A CO₂ table on dry land", "Two freedivers · room · mat", null, [
    ["Setting up", "Elio sits comfortably. His buddy holds the stopwatch."],
    ["Sets", "Eight breath-holds of 1 min 30 with a rest going from 2 minutes down to 30 seconds."],
    ["Contractions", "In the last sets the contractions come faster: that is the point of a CO₂ table."],
    ["Stop", "As soon as discomfort becomes too strong, Elio finishes calmly. His buddy notes the times."]
  ], ["CO₂ table: shrinking rest.", "On dry land, with a buddy.", "Stop without forcing."]);

  T("ap-physio3", {
    title: "Physiology of deeper freediving", sub: "CO₂ tolerance, oxygen, spleen, contractions",
    essentiel: V + `
<p>At A3, you understand <b>what the body feels and does</b> during a breath-hold to about 20 m.</p>
<ul><li><b>Easy phase</b>: at first, no discomfort; the body uses its oxygen.</li><li><b>Struggle phase</b>: diaphragm contractions appear (CO₂).</li><li><b>Oxygen reserve</b>: it runs out; blackout lurks if you exceed your margin.</li></ul>
<figure data-diagram="ap-alarmes"></figure>
<p><b>CO₂ tolerance</b> can be trained (CO₂ tables), <b>tolerance to lack of oxygen</b> remains dangerous to push: it is not a goal.</p>
${S}{{situ:ap-situ-physio3}}`,
    approfondir: `
<h3>The spleen and red blood cells</h3>
<p>During the breath-hold, the <b>spleen</b> contracts and releases extra red blood cells: the blood carries a little more oxygen. This effect grows with repeated breath-holds in the same session.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Camille finds her 3rd breath-hold easier than the first: the body has “got going”. She uses it to schedule breath-holds in gentle progression, never to force the last one.</div>
<h3>Why the margin matters</h3>
<p>One day’s limit is not the next day’s: fatigue, stress and cold shift it. An “easy” breath-hold today can become borderline tomorrow.</p>
<h3>Common mistakes</h3>
<ul><li>Trying to push hypoxia tolerance.</li><li>Forcing the last breath-hold of a session.</li><li>Ignoring the day’s fatigue.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>After a session, rate each breath-hold’s ease from 0 to 10: what do you notice about the 3rd?</div>
<h3>Before moving on</h3>
<ul><li>☐ I know what the spleen does.</li><li>☐ I keep a margin.</li><li>☐ I adapt to my condition of the day.</li></ul>{{situ:ap-sx-physio3}}`,
    memo: [["Spleen", "Contracts and releases red blood cells."], ["Margin", "The limit changes from day to day."]],
    moniteur: ["How can I measure my margin from one session to the next?", "Which progression do you advise?"],
    quiz: [
      ["What does the spleen release during a breath-hold?", ["Extra red blood cells", "Salt water at that moment", "Pure CO₂", "Weights"], "More red blood cells, more oxygen carried."],
      ["Why does a breath-hold become easier mid-session?", ["The body has got going", "The weights got lighter", "The mask adjusted", "The water warmed up"], "Spleen and circulation adapt over the breath-holds."],
      ["What can be trained without excessive risk?", ["CO₂ tolerance", "Pushed lack of oxygen", "Breath-holding alone", "Breath-holding without rest"], "You train CO₂ on dry land with a buddy; hypoxia remains dangerous."],
      ["Why does the limit vary from day to day?", ["Fatigue, stress and cold shift it", "The weights change weight at that moment", "The wetsuit shrinks", "The line shortens"], "The day’s conditions change the margin."],
      ["At A3, you mainly seek…", ["to understand your body and keep a margin", "to exceed your limit every session", "to dive without a buddy", "to ignore contractions"], "Understanding means protecting yourself."],
      ["The struggle phase is the one where…", ["contractions appear", "you feel nothing at all", "blackout is impossible", "oxygen is at its maximum"], "Contractions mark the arrival of CO₂."]
    ]
  });
  C.situEN("ap-situ-physio3", "A gentle progression session", "Two freedivers · pool · programme of 4 breath-holds", null, [
    ["First breath-hold", "Camille does an easy first breath-hold; she feels almost no contractions."],
    ["The body gets going", "On the third breath-hold, she finds the effort easier: the spleen has released red blood cells."],
    ["No forcing", "She does not try to beat her time: she keeps a margin and finishes serene."]
  ], ["Spleen: more red blood cells.", "CO₂ tolerance: can be trained.", "Keep a margin."]);
  C.situEN("ap-sx-physio3", "The third breath-hold", "A freediver · pool · series of four", null, [
    ["Breath-hold 1", "Clara does a first 1 min 30 breath-hold: a few contractions at the end."],
    ["Breath-hold 2", "The second is a little easier: her spleen is already releasing red blood cells."],
    ["Breath-hold 3", "She finds the third even easier: the body is “on its way”."],
    ["No forcing", "She does not try to beat her record with the fourth: she keeps a margin."]
  ], ["Spleen: more red blood cells.", "The first breath-holds are harder.", "Always a margin."]);

  T("ap-frenzel", {
    title: "Advanced equalising: Frenzel", sub: "Equalising at depth with little air",
    essentiel: V + `
<p>At 20 m, the lungs’ air volume is small: the classic Valsalva, which needs a lot of air, becomes difficult. The <b>Frenzel</b> uses the <b>tongue and back of the throat</b> like a piston: it works with little air.</p>
<ol><li>Nose pinched, glottis closed.</li><li>The tongue rises like a piston, compressing the air in the mouth.</li><li>The air passes through the Eustachian tubes: the middle ear fills.</li></ol>
<p>You learn it first <b>on dry land</b>, then in a pool, then at progressive depth.</p>{{situ:ap-situ-frenzel}}`,
    approfondir: `
<figure data-diagram="ap-oreilles"></figure>
<h3>Why start early</h3>
<p>The deeper you go, the more pressure locks the tubes. With Frenzel, you start <b>from the first metres</b> and repeat very regularly.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Sacha learns the Frenzel seated: he pinches his nose, moves his tongue towards the palate, feels a “click” in the ear. In the pool he uses it every metre; at sea, at 10, 15, 20 m: everything goes through.</div>
<h3>Do not force</h3>
<p>If equalising does not go through, you go up a few metres and try again. If the pain persists, you give up: a barotrauma takes weeks to heal.</p><h3>Why so little air?</h3>
<p>At 20 m, the pressure is 3 bar: a 6 L lung holds only <b>2 L</b> of usable air. The Valsalva, which compresses the chest air, becomes ineffective. The Frenzel moves only <b>the air of the mouth and nose</b>, which just needs renewing at each equalisation.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Sacha descends to 15 m: equalising at 1 m, 2 m, 3 m, 5 m, 8 m, 11 m, 15 m. The deeper he goes, the more frequent equalising is at the start, because the ear closes fast near the surface.</div><h3>Common errors</h3><ul><li>Waiting for pain to equalise.</li><li>Forcing by pinching the nose very hard.</li><li>Equalising head down without having trained.</li></ul>
<h3>Common mistakes</h3>
<ul><li>Learning directly at depth.</li><li>Forcing when it does not go through.</li><li>Starting too late.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>On dry land, learn the Frenzel move: nose pinched, tongue as a piston. Do you feel the “click”?</div>
<h3>Before moving on</h3>
<ul><li>☐ I understand the piston principle.</li><li>☐ I start from the first metres.</li><li>☐ I go up if it blocks.</li></ul>{{situ:ap-sx-frenzel}}`,
    memo: [["Frenzel", "Tongue and throat as a piston: little air."], ["Early", "From the first metres."]],
    moniteur: ["Can you correct my Frenzel on dry land?", "How often should I equalise on the descent?"],
    quiz: [
      ["The Frenzel uses…", ["the tongue and the back of the throat", "lung strength at that moment", "the arms", "the weights"], "The tongue pushes the air like a piston."],
      ["Why does the Frenzel suit depth?", ["It needs very little air", "It is done without a nose", "It replaces the mask", "It makes you float higher"], "With compressed lungs, you save air."],
      ["Where do you learn the Frenzel first?", ["On dry land, seated", "Directly at sea", "At 20 m", "Without a buddy"], "You learn without pressure, then increase the difficulty."],
      ["If equalising does not go through at 12 m, you…", ["go up a little and try again", "force harder", "go down faster at that moment", "remove the mask"], "You ease the pressure, then try again."],
      ["Why start from the first metres?", ["Pressure locks the tubes if you wait", "To pass the time", "To use up oxygen at that moment", "To relax the fins"], "Before it hurts, it is easier."],
      ["An ear barotrauma often takes…", ["weeks to heal", "a few seconds", "a night", "no time"], "Better to give up than to force."],
      ["Why is the Frenzel useful at 20 m?", ["It uses only the air of the mouth, when the lungs are compressed", "It fills the lungs with air again", "It removes the pressure on the eardrum", "It replaces the duck dive"], "At 20 m, the Valsalva needs too much air; the Frenzel uses the air of the mouth."],
      ["When do you equalise most often during the descent?", ["At the start, because pressure varies most near the surface", "At the end, because depth is maximal", "Only in case of strong pain", "Only when the mask squeezes"], "Relative pressure changes most in the first metres: you equalise early and often."]
    ]
  });
  C.situEN("ap-situ-frenzel", "A Frenzel at 15 metres", "Two freedivers · descent line · 20 m", null, [
    ["From the start", "Sacha pinches his nose and pushes his tongue towards the palate: a little “click” in the ear from 2 m."],
    ["At 10 m", "He repeats the move every metre; the air needed is small, his ears go through easily."],
    ["At 15 m", "The right ear resists: he goes up 2 m, tries again, and the Frenzel goes through."],
    ["Return", "He does the surface protocol in front of Camille: OK and “I’m OK”."]
  ], ["Frenzel: tongue and throat, little air.", "Equalise early and often.", "Never force."]);
  C.situEN("ap-sx-frenzel", "Frenzel on dry land then at 10 m", "A freediver and an instructor", null, [
    ["On dry land", "Marc pinches his nose, pushes his tongue against the palate: he feels a click in the ears."],
    ["In the pool", "At 3 m, he repeats the move at every metre. He notices he needs very little air."],
    ["At sea", "At 10 m, the right ear resists: he goes up 2 m, tries again and goes through."],
    ["Assessment", "The instructor notes he equalises early and without forcing: he can try 15 m."]
  ], ["Frenzel: little air.", "Equalise early.", "Go up if it blocks."]);

  T("ap-ligne", {
    title: "The line, the buoy and the lanyard", sub: "Guided descent, safety, depth gear",
    essentiel: V + `
<p>To descend to 20 m, you use a <b>vertical line</b> stretched between the buoy and a weight. It guides, reassures and is a reference for safety.</p>
<ul><li><b>Lanyard</b>: a cord linking the freediver to the line (depending on the club and discipline), with a quick-release snap hook.</li><li><b>Plate or marker</b>: marks the target depth.</li><li><b>Descent</b>: you keep the line in your field of view, equalise, descend relaxed.</li><li><b>Ascent</b>: facing the line, no sprint.</li></ul>
${S}{{situ:ap-situ-ligne}}`,
    approfondir: `
<figure data-diagram="ap-profil"></figure>
<h3>Hold on to the line?</h3>
<p>In constant weight, you do not pull on the line: it is a reference. In free immersion (FIM), you pull on it to go down and up. The rules change: you follow the club’s.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Camille descends to the plate at 20 m, keeping the line a few centimetres away. She takes the tag, turns, goes up watching the line. At the surface: OK, “I’m OK”.</div>
<h3>Why the line reassures</h3>
<p>It avoids losing the bottom, drifting or ending up in the blue with no reference. It also shows where safety will step in.</p>
<h3>Common mistakes</h3>
<ul><li>Hanging on the line with all your weight.</li><li>Not keeping it in your field of view.</li><li>Ignoring the club’s rules on the lanyard.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>Draw a line setup: buoy, cable, plate, weight, safety meeting point.</div>
<h3>Before moving on</h3>
<ul><li>☐ I know what the line does.</li><li>☐ I tell CWT and FIM apart.</li><li>☐ I know the role of safety.</li></ul>{{situ:ap-sx-ligne}}`,
    memo: [["Line", "Vertical reference: guides, reassures."], ["FIM", "Free immersion: you pull on the line."]],
    moniteur: ["Do we use a lanyard in this club?", "Which depth does the plate mark today?"],
    quiz: [
      ["Why does the line stay taut and attached to a buoy?", ["It guides the descent and ascent and marks the zone", "It is used to tow neighbouring boats", "It replaces the diver’s weight belt", "It lets you breathe underwater in an emergency"], "A taut line gives a visual reference and a safety anchor."],
      ["In FIM, the freediver…", ["pulls on the line to go down", "fins without touching it", "waits on the bottom", "detaches from the line at that moment"], "FIM: free immersion, you pull on the line."],
      ["In CWT, the line mostly serves…", ["as a reference without pulling", "as a means of propulsion", "as weight", "as a buoy"], "In constant weight, you fin without pulling on it."],
      ["Why does safety watch the line?", ["It shows the freediver’s trajectory", "It serves as lighting", "It replaces the buoy at that moment", "It warms the water"], "Safety knows where to look and where to descend."],
      ["What do you do if the line tangles?", ["Come up calmly and tell the team", "Pull with all your strength at that moment", "Keep descending", "Cut it without telling"], "You do not force: you tell the team."],
      ["What is the plate or marker at the target depth for?", ["To prove and mark the depth reached", "To fix the wetsuit at that moment", "To weigh the freediver down", "To secure the buoy"], "A concrete marker makes the goal clear."]
    ]
  });
  C.situEN("ap-situ-ligne", "Descent to the plate", "Two freedivers · calm sea · 20 m line", null, [
    ["Preparation", "Camille breathes calmly, Sacha checks the line and the buoy, the plate is placed at 20 m."],
    ["Guided descent", "Camille descends keeping the line in her field of view, ears equalised."],
    ["At the plate", "She takes the marker, turns without rushing and gets into ascent position."],
    ["At the surface", "Calm return: OK, “I’m OK”, 30 seconds of supervision by Sacha."]
  ], ["Line: vertical reference.", "CWT: no pulling, FIM: pulling.", "Safety: watch the line."]);
  C.situEN("ap-sx-ligne", "Descending without clinging", "Two freedivers · 20 m line · plate", null, [
    ["Preparation", "Sacha checks the buoy, the taut line and the plate placed at 20 m."],
    ["Descent", "Nora descends in CWT, the line in her field of view, without pulling on it."],
    ["Plate", "She takes the marker, turns and comes up relaxed."],
    ["Surface", "OK and “I’m OK”, then Sacha watches her for another 30 seconds."]
  ], ["CWT: no pulling.", "The line stays a reference.", "Protocol at the surface."]);

  T("ap-gaz", {
    title: "Gases, partial pressures and ascent blackout", sub: "Dalton, oxygen, CO₂, hyperventilation, end of ascent",
    essentiel: V + `
<p>Air contains about <b>21% oxygen</b>. At the surface, oxygen exerts a <b>partial pressure</b> of about 0.21 bar. On the way down, absolute pressure rises and so does the partial pressure of oxygen in the compressed lungs (<b>Dalton’s law</b>).</p>
<figure data-diagram="ap-syncope-remontee"></figure>
<p>On the way up, pressure drops fast: the <b>partial pressure of oxygen falls</b> and the brain may lack oxygen. That is why <b>ascent blackout</b> happens mostly in the last metres.</p>
<p><b>Hyperventilation</b> lowers CO₂ but adds almost no oxygen: it delays the urge to breathe and <b>hides the danger</b>.</p>
${S}{{situ:ap-situ-gaz}}`,
    approfondir: `
<h3>A simple calculation</h3>
<p>At 10 m, absolute pressure is 2 bar. The partial pressure of oxygen in the compressed lungs is therefore about 0.21 × 2 = <b>0.42 bar</b>: it stays fine. On the way up it drops back towards 0.21 bar then lower if oxygen has been consumed: <b>the risk is at the top</b>, not at the bottom.</p>
<div class="callout ex"><span class="eyebrow">Example</span>At 20 m, absolute pressure is 3 bar: 0.21 × 3 = 0.63 bar of oxygen. After 2 min of breath-hold, the oxygen consumed lowers this value. Arriving near the surface, the partial pressure falls below the consciousness threshold.</div>
<h3>Why hyperventilation misleads</h3>
<p>The need to breathe is triggered by <b>CO₂</b>. If you hyperventilate, CO₂ drops, you no longer feel the urge to breathe… while oxygen is already low: <b>the alarm signal is cut</b>.</p>
<h3>Narcosis and nitrogen in freediving</h3>
<p>In deep freediving, the amount of nitrogen stays low; narcosis exists mostly at extreme depths. It can impair judgement: the buddy stays vigilant.</p>`,
    memo: [["Dalton", "Partial pressure = gas percentage × absolute pressure."], ["Ascent blackout", "Maximum risk in the last metres."], ["Hyperventilation", "Cuts the CO₂ alarm, no extra oxygen."]],
    moniteur: ["Can you redo the partial pressure calculation?", "How do we watch the end of the ascent?"],
    quiz: [
      ["What is the partial pressure of oxygen in air at the surface?", ["About 0.21 bar", "About 2.1 bar", "About 21 bar", "About 0.021 bar"], "21% of 1 bar gives 0.21 bar."],
      ["Why does ascent blackout happen in the last metres?", ["Pressure drops and the available oxygen falls", "The weights become too light", "The mask fills with water", "The buoy hampers swimming"], "On the way up, the partial pressure of oxygen drops fast."],
      ["Why can a freediver who hyperventilates faint without prior contractions?", ["Low CO₂ delays the alarm while oxygen drops", "CO₂ rises too fast in the blood", "Oxygen becomes toxic at the surface", "The heart stops with slow breathing in"], "Without the CO₂ alarm, oxygen falls until consciousness is lost."],
      ["What is the partial pressure of oxygen of 21% air at 20 m (3 bar absolute)?", ["About 0.63 bar", "About 0.21 bar", "About 2.1 bar", "About 6.3 bar"], "0.21 × 3 = 0.63 bar."],
      ["Why do you watch the freediver until they are completely out of the water?", ["The blackout risk stays high near the surface", "The freediver must be weighed", "The buoy risks sinking", "The weights must be recovered"], "The surface protocol covers the riskiest moment."],
      ["What can be said about narcosis in freediving?", ["It appears mostly at extreme depth", "It never exists", "It replaces blackout", "It cures hyperventilation"], "It remains rare but can impair judgement."]
    ]
  });
  C.situEN("ap-situ-gaz", "The end of the ascent", "Deep blue · freediver, buddy and buoy · 20 m ascent", null, [
    ["Relaxed ascent", "The freediver comes up from 20 m; pressure drops and the available oxygen decreases."],
    ["Last metres", "Near the surface, the blackout risk is at its maximum: the buddy keeps an eye on them."],
    ["Surface protocol", "They give the OK sign and say “I’m OK”; the buddy keeps watching."]
  ], ["Dalton: partial pressure grows with pressure.", "Blackout happens in the last metres.", "Hyperventilation cuts the CO₂ alarm."]);

  T("ap-bouteille", {
    title: "Freediving, scuba, flying and altitude", sub: "Chaining activities without a decompression accident",
    essentiel: V + `
<p>A freediver can also dive on scuba, but <b>decompression rules</b> apply differently.</p>
<ul><li><b>Freediving after scuba</b>: nitrogen stays dissolved in the body. A deep breath-hold right afterwards can cause a decompression accident.</li><li><b>Scuba after freediving</b>: possible, but you stay cautious after a tiring session.</li><li><b>Flying and altitude</b>: after deep and repeated breath-holds, you respect a delay and ask the leader’s advice.</li></ul>
<p>You follow <b>the delay advised by the club’s organisation</b> and favour the longer one when in doubt.</p>
${S}{{situ:ap-situ-bouteille}}`,
    approfondir: `
<h3>Why nitrogen matters in freediving too</h3>
<p>Several deep, close breath-holds load the body with nitrogen, even if each is brief. <b>Short surface intervals</b> worsen the risk: this is sometimes called a decompression accident in freediving (“taravana”).</p>
<div class="callout ex"><span class="eyebrow">Example</span>Pierre has just done a scuba dive to 25 m. He wants to chain with deep freediving within the hour. The instructor refuses: dissolved nitrogen increases the risk.</div>
<h3>When to do what?</h3>
<p>The most cautious order is <b>freediving first, then scuba</b> if the breath-holds are moderate; the reverse needs a much longer delay. You follow the club’s instructions.</p>
<h3>Flying and altitude</h3>
<p>After a deep, repeated session, flying or going up to altitude too fast can trigger symptoms (fatigue, pain). You wait, drink, rest, and ask the leader’s advice.</p>`,
    memo: [["Nitrogen", "It stays dissolved after scuba and hampers deep freediving."], ["Delay", "Follow the club’s delay and choose the longer one when in doubt."], ["Taravana", "Decompression accident of repeated breath-holds."]],
    moniteur: ["Which delay do we apply between scuba and freediving?", "And before flying?"],
    quiz: [
      ["A freediver did 40 min of scuba at 20 m in the morning. What do you advise for the afternoon?", ["A long delay or light breath-holds, with the leader’s advice", "A deep breath-hold as soon as she has had lunch", "A chain of breath-holds at 30 m without rest", "Nothing special, nitrogen clears in 5 min"], "Dissolved nitrogen lingers: you wait longer and stay cautious."],
      ["After five breath-holds at 30 m with 1 min of rest, a freediver is dizzy on leaving the water. What do you do?", ["Oxygen, alarm, monitoring, no new breath-hold", "Send them back down to compensate", "Let them walk alone to warm up", "Wait without monitoring while they rest"], "Dizziness after repeated breath-holds suggests a decompression accident: oxygen and rescue."],
      ["Which surface interval limits the risk?", ["A long interval between deep breath-holds", "A ten-second interval", "No interval", "An interval reduced to the minimum"], "A long rest lets nitrogen clear."],
      ["Before flying after a deep, repeated session, what do you do?", ["Wait and ask the leader’s advice", "Fly straight away", "Double the breath-holds the day before", "Skip hydration"], "A cautious delay limits symptoms."],
      ["Which order is the most cautious between moderate freediving and scuba?", ["Freediving first, then scuba", "Deep scuba first, then deep freediving", "Both at the same time", "The order does not matter"], "Scuba leaves nitrogen; the reverse needs more precautions."],
      ["Why follow the longest delay when in doubt?", ["Because a decompression accident is serious", "Because the short delay is forbidden", "Because the weights change", "Because the sea is cold"], "Caution outweighs saving time."]
    ]
  });
  C.situEN("ap-situ-bouteille", "Chaining scuba and freediving", "Club · scuba diver and freediver · session of the day", null, [
    ["After scuba", "Pierre comes out of a scuba dive to 25 m and wants to chain with a deep breath-hold."],
    ["The instructor refuses", "The instructor recalls dissolved nitrogen: a deep breath-hold right afterwards is risky."],
    ["Long delay", "Pierre waits, hydrates and chooses a light breath-hold later instead."]
  ], ["Nitrogen stays dissolved after scuba.", "Follow the club’s delay, the longer when in doubt.", "Flying: ask the leader’s advice."]);

  C.over("cards", {
    "ap-c13": { f: "Lung squeeze?", b: "Chest compressed too much at depth: stop, oxygen, doctor." },
    "ap-c14": { f: "CO₂ vs O₂ table?", b: "CO₂: shrinking rest. O₂: growing breath-hold." },
    "ap-c29": { f: "Role of the spleen?", b: "Releases red blood cells during the breath-hold." },
    "ap-c30": { f: "Frenzel?", b: "Tongue and throat as a piston: equalise with little air." },
    "ap-c31": { f: "CWT / FIM?", b: "Constant weight with no pulling / free immersion pulling on the line." }
  });
  C.over("glossary", {
    "ap-fim": { t: "FIM", d: "Free Immersion: descent and ascent pulling on the line, without fins or changing weights." },
    "ap-tag": { t: "Plate (tag)", d: "Marker fixed at the target depth on the line to prove the descent." },
    "ap-squeeze": { t: "Squeeze", d: "Injury of the lungs (or a cavity) by too strong compression at depth. Cough, pink sputum: you stop the session." },
    "ap-table": { t: "Training table", d: "Series of dry-land breath-holds with planned rest times. CO₂: shrinking rest. O₂: growing breath-hold." }
  });
})();
