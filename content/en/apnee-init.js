/* Abysse Academy · EN content · freediving · Introduction world (ap-init). Same ids as content/fr/apnee/. */
(function () {
  "use strict";
  const C = AA.content, { V, S } = C.apneeEN;
  const T = (id, x) => C.trans(id, x);

  T("ap-decouverte", {
    title: "Discovering freediving", sub: "What it is, what it is not, the golden rule",
    essentiel: V + `
<p><b>Freediving</b> means staying underwater <b>holding your breath</b>, with no cylinder. You leave with the air in your lungs: duration, depth and safety depend on your body, your relaxation and your buddy.</p>
<h3>Two big families</h3>
<div class="tbl"><table><tr><th>In the pool</th><th>At sea</th></tr>
<tr><td>Static (STA): motionless, face in the water.<br>Dynamic (DYN): a distance underwater.</td><td>Depth (CWT, FIM): descent and ascent along a line.<br>Fun, observation, photography, spearfishing (a separate framework).</td></tr></table></div>
<h3>The golden rule</h3>
<p>You <b>never practise alone</b>. A freediver who loses consciousness underwater cannot save themself: the buddy watches from start to finish and stays ready to step in.</p>
${S}{{situ:ap-situ-decouverte}}`,
    approfondir: `
<h3>Why a course in levels?</h3>
<p>Each level (A1, A2, A3, A4 at the FFESSM) adds permitted depth, but above all <b>autonomy</b>: knowing your body, watching, rescuing. Equivalences with other organisations (AIDA, PADI, SSI, Molchanovs) exist but are not automatic: ask your instructor.</p>
<h3>Freediving and scuba</h3>
<p>The two disciplines complement each other, but their rules sometimes oppose each other: on scuba you <b>never</b> hold your breath, in freediving you hold it on purpose. That is why the app keeps the two paths separate.</p>
<h3>Why we start in a pool</h3>
<p>A pool offers calm water, a known depth, an edge always close and visible supervision. The first sessions teach you <b>to relax</b>, <b>to watch</b> and <b>to be watched</b>, long before chasing a time or a distance.</p>
<figure data-diagram="ap-chaine"></figure>
<div class="callout ex"><span class="eyebrow">Example</span>Typical introductory session: gentle warm-up on dry land, breathing, three short static holds swapping roles, a 10 to 15 m dynamic course, cool-down. No figure is asked for.</div>
<h3>The kinds of practice</h3>
<ul><li><b>Pool</b>: static (STA), dynamic with fins (DYN) or without fins (DNF).</li><li><b>Sea or deep pool</b>: depth on a line, with fins (CWT), without fins (CNF) or pulling on the line (FIM).</li><li><b>Leisure</b>: observation, photography, spearfishing (regulations and training apart).</li></ul>
<h3>What the levels bring</h3>
<p>A1: first supervised steps, down to about 6 m. A2: first level of autonomy. A3: about 20 m. A4: about 40 m. Exact depths and conditions must be confirmed by your instructor.</p>
<h3>Common mistakes</h3>
<ul><li>Thinking you can freedive in pairs “whenever you like”: the buddy is the rule, not an option.</li><li>Chasing a time or a distance from the very first session.</li><li>Mixing up freediving and scuba: the breathing rules are opposite.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>Say the golden rule out loud, then explain to someone close the difference between STA, DYN and CWT in one sentence each.</div>
<h3>Before moving on</h3>
<ul><li>☐ I know why we never practise alone.</li><li>☐ I can tell static, dynamic and depth apart.</li><li>☐ I know what each level (A1 to A4) brings.</li></ul>{{situ:ap-sx-decouverte}}`,
    memo: [["Freediving", "Holding your breath, with no cylinder."], ["Golden rule", "Never alone: a buddy always watches."], ["STA / DYN / CWT", "Static, dynamic, depth with fins."], ["DNF / CNF", "Dynamic or depth without fins."], ["Pool first", "Calm water, edge close: learn to relax before performance."]],
    moniteur: ["Which disciplines does our club practise?", "How do you organise buddy supervision?"],
    quiz: [
      ["Freediving is…", ["swimming underwater holding your breath", "diving with an air cylinder", "swimming at the surface with a snorkel", "diving with a rebreather"], "In freediving you leave with the air in your lungs, with no cylinder."],
      ["Which rule has no exception?", ["You always wear a heavy weight", "You never practise alone", "You descend as fast as possible", "You avoid talking to your buddy"], "A loss of consciousness underwater is serious: a buddy who is there can step in on time."],
      ["STA stands for…", ["descending along a line", "a distance covered underwater", "static apnea, motionless", "a training table"], "STA = static apnea: you stay motionless, face in the water."],
      ["DYN stands for…", ["static apnea, motionless, face in the water", "a distance covered underwater in a pool", "depth at sea", "the surface protocol"], "DYN = dynamic apnea: you cover a distance underwater, with or without fins."],
      ["Why does the app separate freediving and scuba?", ["Their rules can be opposite, like breathing", "They have nothing in common", "Because one is a sport and the other is not", "To have twice as many questions"], "You never hold your breath on scuba, while you do it on purpose in freediving: mixing the rules is dangerous."],
      ["A higher level (A1 to A4) mainly brings…", ["more expensive gear", "more autonomy and responsibility", "the right to dive alone", "a minimum breath-hold imposed on everyone"], "Each level adds depth, but above all autonomy: knowing your body, watching, rescuing."],
      ["Why do we start freediving in a pool?", ["Calm water, known depth and the edge always close", "Because the sea is forbidden to beginners", "Because you can hold longer there", "To avoid having a buddy"], "A pool offers a safe setting to learn relaxation and supervision."],
      ["At sea, CWT stands for…", ["descent with fins along a line", "static apnea at the edge", "a dry-land training table", "the surface protocol"], "CWT: constant weight, descent and ascent with fins along the line."],
      ["In an introductory session we mainly ask you…", ["to relax and watch each other closely", "to break a duration record", "to go as deep as possible", "to chain ten dives in a row"], "The aim is relaxation and supervision, not a figure."]
    ]
  });
  C.situEN("ap-situ-decouverte", "First session in the pool", "Two beginners · 2 m pool · instructor at the edge", null, [
    ["The briefing", "The instructor recalls the golden rule: you practise in pairs, one holds their breath, the other watches closely, never alone."],
    ["Static apnea", "You do a static hold, face in the water, motionless. Your buddy stays at your side and never takes their eyes off you."],
    ["Calm return", "You lift your face out of the water, breathe calmly and give your buddy the OK sign before swapping roles."]
  ], ["Never alone: a buddy always watches.", "STA: static apnea, motionless.", "Take turns: one dives, the other watches."]);
  C.situEN("ap-sx-decouverte", "From introduction to the first level", "A group of beginners · pool · instructor on deck", null, [
    ["The group", "Four beginners pair up: in each pair, one freediver does the exercise while the other watches closely."],
    ["Static", "Each does a static hold, face in the water. The watcher keeps a hand near their buddy’s shoulder."],
    ["Dynamic", "The instructor suggests 10 m of dynamic with fins: the watcher walks along the edge level with the freediver."],
    ["Debrief", "The group takes stock: relaxation, buddy, protocol. No performance figure is recorded."]
  ], ["Pairs: one does, the other watches.", "Static then dynamic, gently.", "No performance figures in an introduction."]);

  T("ap-respirer", {
    title: "Breathing and relaxing", sub: "Ventilation, relaxation, first breath-holds",
    essentiel: V + `
<p>In freediving, <b>relaxation is your first tool</b>: a tense body uses a lot of oxygen. Before diving, you breathe calmly and let go.</p>
<h3>Before the breath-hold</h3>
<ul><li>Breathe <b>slowly and fully</b>, breathing out longer than you breathe in.</li><li>Relax: shoulders, jaw, face, legs.</li><li>One last <b>full but unforced</b> breath in, then go.</li></ul>
<div class="callout trap"><span class="eyebrow">Trap</span>Breathing very fast and very hard several times (<b>hyperventilation</b>) lowers the CO₂: the urge to breathe comes later, but the lack of oxygen is still there. It is the royal road to blackout.</div>
<h3>After the breath-hold</h3>
<p>You lift your face out of the water, take calm, full breaths again, then wait <b>a few minutes</b> before the next one. The longer or deeper the dive, the longer the recovery.</p>{{situ:ap-situ-respirer}}`,
    approfondir: `
<h3>The role of CO₂</h3>
<p>It is not the lack of oxygen that makes you want to breathe, but the <b>build-up of carbon dioxide</b> (CO₂). First signals: discomfort in the throat, then diaphragm contractions. They are unpleasant but, in a relaxed breath-hold, they arrive well before the danger.</p>
<h3>Why we avoid hyperventilation</h3>
<p>By hyperventilating you blow off CO₂ without bringing in more oxygen. The alarm signal is delayed: you can run short of oxygen <b>without seeing it coming</b>.</p>
<figure data-diagram="ap-alarmes"></figure>
<h3>Breathing before the breath-hold: what helps</h3>
<p>Good preparation has three stages: <b>calm breaths</b> (belly then chest), <b>breaths out a little longer</b> than breaths in to settle down, then a <b>last full breath in without forcing</b>. No series of fast breaths.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Léa breathes for 2 minutes counting 4 seconds in and 6 out, keeps her shoulders heavy, then breathes in to about 80% of her capacity. She feels less tension than when “filling up completely”.</div>
<h3>Why “breathing in fully” is not the goal</h3>
<p>Filling the lungs to the brim strains the chest and neck: you tense up, use more oxygen and the dive reflex works less well. A full but comfortable breath is better.</p>
<h3>Recovering after the breath-hold</h3>
<p>First breaths <b>active but calm</b> to renew the air and clear the CO₂, then back to normal breathing. You never replace rest with hyperventilation.</p>
<h3>Common mistakes</h3>
<ul><li>Hyperventilating “to last longer”.</li><li>Breathing in fully until you tense up.</li><li>Chaining breath-holds without rest.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>On dry land, seated: 2 minutes of breathing (4 s in, 6 s out), then rate the tension in your shoulders from 0 to 10 before and after.</div>
<h3>Before moving on</h3>
<ul><li>☐ I breathe slowly and without forcing.</li><li>☐ I know why hyperventilation is dangerous.</li><li>☐ I leave enough rest between two breath-holds.</li></ul>{{situ:ap-sx-respirer}}`,
    memo: [["Relaxation", "Relaxed body = less oxygen used."], ["Hyperventilation", "Forbidden: delays the urge to breathe, not the lack of O₂."], ["Recovery", "Breathe calmly, then leave time."], ["80%", "Last breath in full but comfortable."], ["Long exhale", "Breathing out longer than in settles you."]],
    moniteur: ["Which breathing routine do you advise before a breath-hold?", "How much rest between two static holds?"],
    quiz: [
      ["Before a breath-hold, the right breathing is…", ["very fast and very hard", "slow and full, without forcing", "held three times", "jerky, in small bursts"], "You breathe slowly and fully, relaxing your body."],
      ["Hyperventilation before a breath-hold is dangerous because…", ["it delays the urge to breathe without adding oxygen", "it cools the lungs and slows the heart", "it increases pressure", "it blocks the ears"], "You blow off CO₂, so the alarm comes late, while oxygen keeps dropping."],
      ["What gives you the urge to breathe?", ["Lack of oxygen only", "The cold of the water", "The build-up of CO₂", "Pressure on the ears"], "CO₂ triggers the urge to breathe, not the lack of oxygen."],
      ["To use less oxygen during a breath-hold, you aim…", ["to move fast to go further", "to tense the muscles", "to relax completely", "to talk to your buddy"], "A relaxed body uses less oxygen, so the breath-hold lasts longer."],
      ["After a breath-hold, you…", ["do another one at once to save time", "breathe calmly then rest before the next one", "hold a few more seconds", "leave the water without a word"], "You take calm breaths again and leave enough rest."],
      ["Why does the urge to breathe come before real danger?", ["Because the body reacts to CO₂ before oxygen runs short", "Because the lungs empty faster than the blood", "Because the water is cold", "Because you ate too much"], "CO₂ rises and triggers the signal before oxygen becomes critical, unless you hyperventilated."],
      ["Why avoid “filling up completely” before the breath-hold?", ["The chest tenses, you tighten up and use more oxygen", "The air is colder with full lungs", "The lungs cannot empty afterwards at that moment", "The mask fills with water"], "A comfortable breath keeps the body relaxed: less oxygen used."],
      ["To settle down before the breath-hold, you rather do…", ["breaths out a little longer than breaths in", "very short, fast breaths in", "successive holds of a few seconds", "vigorous arm movements"], "A longer exhale slows the rhythm and relaxes."],
      ["At the end of a breath-hold, the first breaths are…", ["active but calm", "replaced by a new breath-hold", "very fast for a minute", "held a few seconds"], "You renew the air without racing, then go back to normal breathing."]
    ]
  });
  C.situEN("ap-situ-respirer", "A static hold that goes wrong", "A freediver and their buddy · pool · calm water", null, [
    ["Before the breath-hold", "Léo breathes fast and very hard several times to last longer. His buddy Inès frowns."],
    ["Too late", "Léo feels almost no urge to breathe: hyperventilation delayed the CO₂ alarm, but his oxygen is dropping."],
    ["Inès steps in", "Inès sees a jerky movement and pulls Léo out of the pool. She then explains why you breathe calmly and fully, never hyperventilating."]
  ], ["Breathe slowly and fully before the breath-hold.", "Hyperventilation delays the urge to breathe, not the lack of oxygen.", "The buddy watches from start to finish."]);
  C.situEN("ap-sx-respirer", "Preparing your breathing on dry land", "A freediver · mat · coach beside her", null, [
    ["Setting up", "Léa lies on her back, a cushion under her head, hands on her belly, with a coach next to her."],
    ["Calm breathing", "She breathes in for 4 seconds and out for 6, relaxing shoulders and jaw: the rhythm slows."],
    ["Last breath", "She breathes in fully but comfortably, without overfilling or hyperventilating, then starts her breath-hold."],
    ["Return", "At the end, she takes calm, active breaths, then leaves a long rest."]
  ], ["Breathe out longer than in.", "Last breath without forcing.", "Long rest between breath-holds."]);

  T("ap-materiel", {
    title: "The freediver’s gear", sub: "Mask, snorkel, fins, wetsuit, weights, buoy",
    essentiel: V + `
<p>In freediving, gear is <b>light and simple</b>. There is <b>no cylinder and no regulator</b>: everything is for seeing, moving, staying warm and being seen.</p>
<div class="tbl"><table><tr><th>Item</th><th>Role</th><th>To check</th></tr>
<tr><td>Low-volume mask</td><td>See underwater, nose reachable to equalise</td><td>Seal, no fogging</td></tr>
<tr><td>Snorkel</td><td>Breathe at the surface, face in the water</td><td>Clean mouthpiece, tube not cracked</td></tr>
<tr><td>Long fins</td><td>Propel yourself with little effort</td><td>Fitting foot pocket, no rubbing</td></tr>
<tr><td>Wetsuit</td><td>Keep warm</td><td>Thickness suited to the water</td></tr>
<tr><td>Weight belt</td><td>Adjust buoyancy</td><td>Buckle releasable in one move</td></tr>
<tr><td>Buoy and line</td><td>Signal yourself, guide the descent</td><td>Weighted line, visible buoy</td></tr></table></div>
${S}{{situ:ap-situ-materiel}}`,
    approfondir: `
<figure data-diagram="ap-protocole"></figure>
<h3>Why a low-volume mask?</h3>
<p>Less air in the mask means less air to compensate on the way down: equalising is easier and the view stays wide. A mask with no nose protection prevents you pinching your nose: choose a model that leaves the nose reachable.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Léo buys a large-volume mask “to see better”. Going down to 10 m, the mask squeezes his face and hurts; he has to blow more air in. With a low-volume mask, compensation is almost automatic.</div>
<h3>The line and the buoy</h3>
<p>The <b>buoy</b> signals the freedivers to boats and marks the session site. The <b>line</b> runs from the buoy down to a weight: it guides descent and ascent, and is a reference for the safety freediver.</p>
<h3>The wetsuit</h3>
<p>It protects from the cold. Without it you shiver, use more oxygen and shorten your breath-holds. Thickness changes the weighting: you set it with the suit you actually use.</p>
<h3>Common mistakes</h3>
<ul><li>Choosing a large-volume mask.</li><li>Forgetting to check the weight buckle.</li><li>Leaving without a buoy and line.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>Take stock of your gear: for each piece, say what it is for and what you check before entering the water.</div>
<h3>Before moving on</h3>
<ul><li>☐ I know there is no cylinder and no regulator.</li><li>☐ I know how to drop my weights in one move.</li><li>☐ I know the role of the buoy and the line.</li></ul>{{situ:ap-sx-materiel}}`,
    memo: [["No cylinder", "A freediver has neither cylinder nor regulator."], ["Low volume", "A mask that needs little air to compensate."], ["Buoy + line", "Signal and guide the descent."]],
    moniteur: ["Which mask and fins do you advise?", "How do I check my line and buoy before the session?"],
    quiz: [
      ["Why choose a low-volume mask?", ["It needs little air to compensate on the way down", "It fills with water more slowly", "It protects the eyes better", "It lets you breathe in it underwater"], "Less air in the mask, less compensation."],
      ["What is the descent line for?", ["To guide the descent and ascent", "To tow the boat", "To hang the wetsuit on at that moment", "To measure the temperature"], "It guides the freediver and is a reference for safety."],
      ["Which item is not part of a freediver’s equipment?", ["A regulator", "A mask", "A weight belt", "A snorkel"], "In freediving you use neither cylinder nor regulator."],
      ["What is the surface buoy for?", ["To signal yourself to boats and mark the session", "To inflate the wetsuit at that moment", "To hold the weights", "To warm the freediver"], "The buoy makes freedivers visible and marks the spot."],
      ["Why does a low-volume mask help equalising at depth?", ["It needs less air sent through the nose", "It filters salt water better at that moment in this case", "It brings you up faster", "It replaces the fins"], "Less air volume to compensate, so less pressure to equalise."],
      ["Long fins mainly allow you…", ["to propel yourself with little effort", "to stay motionless on the bottom", "to breathe underwater", "to replace the weights"], "A large blade gives a lot of thrust for little energy."],
      ["Why must the belt buckle be free at the front?", ["To drop it in one move if needed", "To make it prettier at that moment", "To attach it to the vest", "To hang the buoy on it"], "Dropping the weights in one move can save the ascent."]
    ]
  });
  C.situEN("ap-situ-materiel", "Preparing your gear before the session", "Two freedivers · quay · buoy and line ready", null, [
    ["At the edge", "Camille and Sacha check their mask, snorkel and fins: no cracks, no fogging, foot pockets well fitted."],
    ["The weights", "Each puts on a weight belt, buckle free at the front, and checks they can drop it in a single move."],
    ["The buoy and the line", "The buoy goes in the water, the weighted line goes down: it will guide the descent and signal the freedivers to boats."]
  ], ["No cylinder or regulator: mask, snorkel, fins, wetsuit, weights.", "Belt releasable in one move.", "Buoy and line: signal and guide."]);
  C.situEN("ap-sx-materiel", "A mask that squeezes", "A freediver · lagoon · large-volume mask", null, [
    ["At the edge", "Théo bought a large-volume mask thinking he would see better, with a snorkel and long fins."],
    ["At 6 m", "The mask squeezes his face: he has to blow a lot of air through his nose to compensate."],
    ["The advice", "His buddy shows him a low-volume mask: less air to compensate, the nose stays reachable to equalise."],
    ["Successful trial", "With the new mask, Théo descends to 8 m without discomfort and comes back up relaxed."]
  ], ["Low volume: less air to compensate.", "The nose must stay reachable.", "Try gear before you buy it."]);

  T("ap-milieu", {
    title: "The environment and conditions", sub: "Water, temperature, current, visibility, respect for wildlife",
    essentiel: V + `
<p>Before getting in, you <b>look at the conditions</b>: the same breath-hold can be easy one day and dangerous the next.</p>
<ul><li><b>Temperature</b>: strong cold tires you and shortens the breath-hold.</li><li><b>Current</b>: it makes you drift, wears you out and takes you away from the buoy.</li><li><b>Swell and chop</b>: they complicate supervision and breathing at the surface.</li><li><b>Visibility</b>: if you cannot see your buddy, you cannot watch them.</li></ul>
<h3>Respecting wildlife</h3>
<p>You look without touching, you do not feed animals, you pull nothing up, you avoid finning on the bottom.</p>
${S}{{situ:ap-situ-milieu}}`,
    approfondir: `
<h3>Reading conditions in five questions</h3>
<ol><li>What is the water temperature?</li><li>Is there a current? Which way?</li><li>Is the sea rough? What is the swell?</li><li>Can you see the bottom and your buddy?</li><li>Where is the way out to the shore, the boat, the rescue?</li></ol>
<div class="callout ex"><span class="eyebrow">Example</span>Just as they are about to go in, the current pulls harder than expected. Camille suggests staying near the coast and doing breath-holds in place. Sacha agrees: no deep dive that day.</div>
<h3>Fresh water, salt water</h3>
<p>Fresh water supports you less than sea water: you carry slightly less weight. Lakes are often colder at depth and visibility changes fast.</p>
<h3>Common mistakes</h3>
<ul><li>Ignoring the current because “it’s fine”.</li><li>Diving without seeing your buddy.</li><li>Touching or feeding animals.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>For a site of your choice, write the 5 questions to ask yourself (temperature, current, swell, visibility, access) and what you do if an answer is bad.</div>
<h3>Before moving on</h3>
<ul><li>☐ I read the conditions before getting in the water.</li><li>☐ I adapt or cancel when doubt appears.</li><li>☐ I respect wildlife.</li></ul>{{situ:ap-sx-milieu}}`,
    memo: [["Conditions", "Temperature, current, swell, visibility."], ["No touching", "Look without touching or feeding."]],
    moniteur: ["Which conditions make us cancel the session?", "Where are the access points and rescue on this site?"],
    quiz: [
      ["A strong current at the session site: you…", ["reduce the programme or give up", "go deeper to avoid it", "dive without the buoy", "remove the line"], "Current wears you out and carries you away: you adapt or cancel."],
      ["What is the problem with poor visibility?", ["You can no longer see your buddy to watch them", "You get colder", "You become heavier at that moment", "You breathe faster"], "Supervision is the golden rule: you must see your buddy."],
      ["Respecting wildlife means…", ["looking without touching or feeding", "picking up a shell as a souvenir", "chasing a fish to photograph it", "leaning on the coral"], "You observe without disturbing or damaging."],
      ["In fresh water, compared with the sea, the weight is…", ["slightly lighter", "slightly heavier", "exactly the same", "useless"], "Fresh water supports you less: you need less weight."],
      ["Why does swell complicate supervision?", ["You lose sight of the buddy between the waves", "The water becomes denser at that moment", "The weights get heavier", "The mask fills up"], "Waves hide the freediver: you stay close."],
      ["Which question do you ask to judge the conditions?", ["Is there current, swell, visibility?", "How many fish will we see? at that moment", "Is the sun nice and warm?", "What music will we listen to?"], "Current, swell and visibility determine safety."]
    ]
  });
  C.situEN("ap-situ-milieu", "Current stronger than expected", "Two freedivers · sea · increasing current", null, [
    ["At the water’s edge", "Camille and Sacha read the conditions: cool water, decent visibility, but a current pulling out to sea."],
    ["The doubt", "The current pulls harder than expected: the buoy drifts and the line is no longer vertical. They give up the descent."],
    ["Plan B", "They stay near the coast and do static holds at the surface, watching each other: no depth that day."]
  ], ["Temperature, current, swell, visibility.", "Respect wildlife: look without touching.", "When in doubt, reduce the programme."]);
  C.situEN("ap-sx-milieu", "Reading the sea before the session", "Three freedivers · beach · wind picking up", null, [
    ["On the beach", "The group watches the sea: short swell, crosswind, clear water, a slight current parallel to the beach."],
    ["Questions", "Water temperature? Visibility? Current? Swell? They note each answer before deciding."],
    ["Decision", "The swell hampers supervision: they choose a sheltered area, 5 m deep at most."],
    ["Return", "On leaving, they count everyone, note the conditions and tidy up without leaving anything on the beach."]
  ], ["Temperature, current, swell, visibility.", "A sheltered area if the swell hampers.", "Head count and respect for the site."]);

  T("ap-signes", {
    title: "Communicating at the surface", sub: "Signals, voice, alerts between freedivers",
    essentiel: V + `
<p>In freediving, you communicate <b>at the surface</b>: underwater, you hold your breath. Signals must be <b>clear, deliberate and known to everyone</b>.</p>
<div class="tbl"><table><tr><th>Signal</th><th>Meaning</th></tr>
<tr><td>Thumb and index finger in a circle (OK)</td><td>All is well</td></tr>
<tr><td>Open hand slapping the water, calling out loud</td><td>I have a problem</td></tr>
<tr><td>Raised arm, hand held out</td><td>Come and help me</td></tr>
<tr><td>Flat hand, palm towards the ground</td><td>Stop, we stop</td></tr></table></div>
<p>The <b>OK sign</b> on surfacing is followed by the phrase <b>“I’m OK”</b>: a gesture alone is not enough.</p>{{situ:ap-situ-signes}}`,
    approfondir: `
<h3>A briefing before every session</h3>
<p>You recall the signals, the surface protocol, the emergency plan and the stop signal. These reminders avoid misunderstandings during the action.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Sacha raises an arm and shouts “Help!”: Camille arrives at once. Before the session they had agreed this gesture meant “I need help”, even if the situation looked minor.</div>
<h3>No false OK</h3>
<p>An “OK” given out of politeness while you feel unwell is dangerous. Better to say “not well”: the buddy prefers a false alarm to an accident.</p><h3>An ambiguous signal is a danger</h3>
<p>A signal must be <b>deliberate, slow and readable</b> from a distance. The OK sign made with the hand near the face, then the words “I’m fine”, confirm a clean exit. An incomplete gesture is treated as <b>not OK</b> and triggers the buddy’s help.</p>
<div class="callout ex"><span class="eyebrow">Example</span>On the way up, Léo raises a thumb too quickly and his head drops back. His buddy reads “not OK” and supports him at once: that is the right reading.</div><h3>Common mistakes</h3><ul><li>Making the OK sign out of habit, without thinking.</li><li>Laughing instead of giving a clear signal.</li><li>Letting go of the buoy before seeing the signal.</li></ul>
<h3>Common mistakes</h3>
<ul><li>Giving an “OK” out of politeness while feeling bad.</li><li>Forgetting to say “I’m OK”.</li><li>Not recalling the signals before the session.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>With a buddy, replay the end of a breath-hold: OK, “I’m OK”, supervision. Then make a deliberate “not well”: how do you react?</div>
<h3>Before moving on</h3>
<ul><li>☐ I know the basic signals.</li><li>☐ I know why OK and voice go together.</li><li>☐ I dare to say “not well”.</li></ul>{{situ:ap-sx-signes}}`,
    memo: [["OK + “I’m OK”", "Both together on surfacing."], ["Stop", "Flat hand palm down."]],
    moniteur: ["Which signals do we use in this club?", "What is our signal to stop a session?"],
    quiz: [
      ["Where do you communicate in freediving?", ["At the surface, before and after the breath-hold", "On the bottom, by talking", "During the descent", "Only in writing at that moment"], "Underwater you hold your breath: you talk at the surface."],
      ["After the OK sign, the freediver must…", ["say “I’m OK” out loud", "go back under the water", "stay silent", "lift the legs"], "The gesture is followed by the phrase to confirm."],
      ["What does a flat hand, palm down, mean?", ["We stop", "We go down", "All is very well", "Come to me"], "It is a stop signal."],
      ["Why avoid a false OK?", ["The buddy may not step in on time", "It tires the arms", "It shortens the breath-hold", "It makes you lose the weights at that moment"], "A false OK delays help: saying “not well” is better."],
      ["Why a signals briefing before the session?", ["So everyone understands the same thing", "To lengthen the session", "To choose the best freediver", "To save time"], "Shared signals avoid misunderstandings."],
      ["An “OK” given while you feel unwell is…", ["dangerous: better to say “not well”", "polite and recommended at that moment", "mandatory", "neutral"], "The buddy prefers a false alarm to an accident."],
      ["What is the right reading of an incomplete OK sign?", ["A “not OK”: the buddy steps in", "An acceptable OK at the end of the session", "A tiredness message of no importance", "A start signal for the next one"], "When in doubt, help: a signal must be complete and deliberate."],
      ["Why combine voice and signal when leaving a breath-hold?", ["To confirm the freediver is conscious and coherent", "To check the belt weights", "To call the boat to the buoy", "To announce the depth reached"], "Voice adds to the signal: consciousness and coherence are checked."]
    ]
  });
  C.situEN("ap-situ-signes", "A distress signal at the surface", "Two freedivers · pool · calm water", null, [
    ["Before diving", "At the briefing, Camille and Sacha recall the signals: OK, need help, stop. Everyone knows what each gesture means."],
    ["A malaise", "Sacha surfaces, does not feel well and raises a hand: he says so clearly, with no false OK."],
    ["Reaction", "Camille arrives at once, supports him and helps him breathe: the session stops."]
  ], ["Talk at the surface: OK, need help, stop.", "OK + “I’m OK” on surfacing.", "No false OK."]);
  C.situEN("ap-sx-signes", "Signals briefing", "Two freedivers and an instructor · pool", null, [
    ["The briefing", "The instructor recalls the signals: OK followed by “I’m OK”, flat hand for stop, raised arm for help."],
    ["A false OK", "Back from a breath-hold, Lou gives an OK without speaking. His buddy notices and asks him to answer out loud."],
    ["A malaise", "Lou admits he feels hazy: the buddy helps him breathe and the session stops for him."],
    ["Debrief", "The instructor congratulates the buddy: better a false alarm than an ignored malaise."]
  ], ["OK + “I’m OK”: both together.", "An OK with no words raises the alert.", "Saying “not well” is a good decision."]);

  C.over("cards", {
    "ap-c0": { f: "Golden rule of freediving?", b: "Never practise alone: a buddy always watches." },
    "ap-c1": { f: "What triggers the urge to breathe?", b: "CO₂, not the lack of oxygen." },
    "ap-c2": { f: "Why avoid hyperventilation?", b: "It delays the urge to breathe without adding oxygen: risk of blackout." },
    "ap-c17": { f: "A freediver’s equipment?", b: "Low-volume mask, snorkel, fins, wetsuit, releasable weights, buoy and line. No cylinder." },
    "ap-c18": { f: "Four conditions to read?", b: "Temperature, current, swell, visibility." },
    "ap-c19": { f: "On surfacing?", b: "OK sign and “I’m OK”, then supervision." }
  });
  C.over("glossary", {
    "ap-apnee": { t: "Apnea (freediving)", d: "Holding your breath underwater, with no cylinder. Never practised alone." },
    "ap-bouee": { t: "Surface buoy", d: "Float that signals freedivers to boats and marks the meeting point." },
    "ap-co2": { t: "Carbon dioxide (CO₂)", d: "Gas produced by the body. Its build-up triggers the urge to breathe during a breath-hold." },
    "ap-hyperv": { t: "Hyperventilation", d: "Breathing very fast and very hard before the breath-hold. Forbidden: it lowers CO₂, delays the urge to breathe and hides the lack of oxygen." },
    "ap-ligne": { t: "Descent line", d: "Weighted rope from the buoy that guides descent and ascent. Also a reference for the safety freediver." },
    "ap-okapn": { t: "OK sign", d: "Thumb and index finger in a circle, followed by “I’m OK”: the buddy waits for both before relaxing supervision." }
  });
})();
