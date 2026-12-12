/* Abysse Academy · EN content · freediving · A2 world (ap-a2). Same ids as content/fr/apnee/. */
(function () {
  "use strict";
  const C = AA.content, { V, S } = C.apneeEN;
  const T = (id, x) => C.trans(id, x);

  T("ap-flotte", {
    title: "Buoyancy and weighting", sub: "Light at the surface, neutral around 10 m",
    essentiel: V + `
<p>In freediving, <b>buoyancy</b> changes fast: on the way down, the volume of the lungs and of the wetsuit shrinks, so you become heavier.</p>
<h3>Weighting</h3>
<ul><li>You weight yourself to <b>float slightly at the surface</b>, lungs full.</li><li>Often you aim to be <b>neutral around 10 m</b>: beyond it you fall without effort, above it you rise with a fin kick.</li><li>A thick wetsuit floats more: you need more weight, which compresses at depth.</li></ul>
<div class="callout trap"><span class="eyebrow">Safety</span>The weight is worn on a belt, with a buckle that <b>drops in a single move</b>, buckle free at the front. You never fix it in a way that prevents dropping it.</div>
<h3>Free fall</h3>
<p>When you become heavier than the water, you fall in <b>free fall</b>: no need to fin, you save oxygen. On the way up, you must fight negative buoyancy until the neutral zone.</p>{{situ:ap-situ-flotte}}`,
    approfondir: `
<h3>Adjusting your weights</h3>
<p>The right weighting depends on the wetsuit, your lung volume and the place (fresh water or sea). You set it with the instructor, in small steps, rather than “by guess”.</p>
<h3>Fresh water or sea water?</h3>
<p>Salt water supports more than fresh water: you need <b>more weight at sea</b> than in a lake or pool. Re-set it whenever you change place.</p>
<figure data-diagram="ap-flotte"></figure>
<h3>Why you get heavier on the way down</h3>
<p>Three effects add up: the volume of the <b>lungs</b> shrinks, the <b>wetsuit</b> is crushed (neoprene contains bubbles), and the <b>weight</b> does not change. Archimedes’ thrust drops, the weight stays: buoyancy becomes negative.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Léo carries 4 kg with a 5 mm wetsuit: he just floats at the surface, is neutral around 10 m, then sinks gently. With 6 kg, he sinks from 3 or 4 m: he struggles to come up.</div>
<h3>Setting your weighting</h3>
<ol><li>At the surface, lungs full, head out, you must float just at eye level.</li><li>Lungs empty, you sink slowly.</li><li>You adjust in 500 g steps, with the instructor.</li></ol>
<h3>Special cases</h3>
<p>New wetsuit: more buoyant. Fresh water: less weight. After a session the neoprene is more compressed: the weighting changes. You check at every change.</p>
<h3>Common mistakes</h3>
<ul><li>Adding weight “by guess”.</li><li>Fixing the belt with a knot that is hard to drop.</li><li>Forgetting to change the weighting with another wetsuit.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>Test your weighting in a pool with your instructor: do you float at eye level with full lungs? Note the mass and the wetsuit.</div>
<h3>Before moving on</h3>
<ul><li>☐ I know why I get heavier on the way down.</li><li>☐ I know how to set my weights in small steps.</li><li>☐ My buckle drops in one move.</li></ul>{{situ:ap-sx-flotte}}`,
    memo: [["Neutral ≈ 10 m", "A common weighting reference, to validate with your instructor."], ["Belt", "Drops in one move, buckle free."], ["Sea", "More weight than in fresh water."], ["Three effects", "Lungs, wetsuit, weight: the weight does not change."], ["500 g", "Adjust in small steps."]],
    moniteur: ["Which weighting for my wetsuit?", "How can I test my buoyancy at the surface?"],
    quiz: [
      ["On the way down, your buoyancy…", ["increases", "gradually becomes negative", "stays the same at every depth", "becomes zero"], "Volumes shrink, so you become heavier and tend towards negative buoyancy."],
      ["The right weighting makes you, at the surface…", ["very heavy", "slightly floating", "fully submerged", "unstable"], "You float slightly at the surface, lungs full."],
      ["Where do you often aim to be neutral?", ["At the surface", "Around 10 m", "On the bottom", "After the ascent"], "A common reference: neutral around 10 m, to validate with the instructor."],
      ["The weight belt…", ["locks with no way to drop it", "drops in a single move", "is fixed under the vest", "is closed with a knot"], "You must be able to drop the weights in a single move, buckle free."],
      ["Why more weight at sea than in fresh water?", ["Salt water supports more", "The sea is colder", "There are more waves", "The fish pull"], "Sea water is denser, so more buoyant: you add weight."],
      ["A thicker wetsuit needs…", ["more weight", "less weight", "no weight", "a weight on the chest"], "It floats more: you compensate with more weight."],
      ["Why do you become heavier on the way down?", ["Lungs and wetsuit compress, the weight stays the same", "The weight grows", "The water gets colder at that moment in this case", "The mask fills"], "Less volume, less thrust: the weight stays."],
      ["Lungs full, head out, you float…", ["at eye level", "at ankle level", "completely out of the water", "on the bottom"], "Classic test: float just at eye level."],
      ["In fresh water, compared with the sea, you need…", ["less weight", "more weight", "exactly the same weight", "no weight"], "Fresh water supports less: you weight yourself less."],
      ["Why is too heavy a weighting risky?", ["The ascent demands a lot of effort, so oxygen", "It makes you float higher", "It shortens the belt at that moment", "It warms the body"], "Too much weight forces you to fight to come up: effort uses oxygen."]
    ]
  });
  C.situEN("ap-situ-flotte", "Weighting well at sea", "Two freedivers · sea · 5 mm wetsuit", null, [
    ["Floating at the surface", "Sacha floats slightly at the surface, lungs full: his weighting suits this thick wetsuit."],
    ["Neutral at 10 m", "At 10 m Sacha is neutral: he no longer needs to fin to go down, he saves his oxygen."],
    ["Free fall", "Deeper, he becomes heavier and falls without effort; he watches the line and stays calm."],
    ["Ascent", "On the way up he fights the weight a little until the neutral zone, then floats to the surface."]
  ], ["Floating at the surface, neutral around 10 m.", "Belt releasable in one move.", "More weight at sea than in fresh water."]);
  C.situEN("ap-sx-flotte", "Setting your weights in a pool", "A freediver and an instructor · 5 m deep pool", null, [
    ["Surface test", "Tom puts on 4 kg and a 5 mm wetsuit. Lungs full, he floats at eye level: a good start."],
    ["Descent", "At 5 m he starts to sink gently: lungs and neoprene compress."],
    ["Lungs empty", "Lungs empty, he sinks without effort: the instructor suggests removing 500 g to stay neutral around 10 m."],
    ["Noted adjustment", "Tom notes the weighting with this wetsuit for the next sessions."]
  ], ["Float at eye level with full lungs.", "Adjust in small steps.", "Note weights and wetsuit."]);

  T("ap-hypo", {
    title: "The urge to breathe and blackout", sub: "CO₂, hypoxia, warning signs",
    essentiel: V + `
<p>Two distinct signals: the <b>urge to breathe</b> (CO₂) and the <b>lack of oxygen</b> (hypoxia). The first warns you, the second hardly warns at all.</p>
<h3>The urge to breathe</h3>
<p>Diaphragm contractions, discomfort in the throat: <b>that is CO₂</b>. You can often carry on a little, but you must think about the ascent.</p>
<h3>Hypoxic blackout</h3>
<p>When oxygen drops too low, the brain “switches off”: that is <b>blackout</b> (syncope). It often happens <b>at the end of the ascent or at the surface</b>, because pressure drops and oxygen with it.</p>
<ul><li>Warning signs: jerky movements (<b>LMC</b>), narrowing vision, tingling.</li><li>Factors: hyperventilation, a breath-hold that is too long, effort, chained breath-holds.</li></ul>
${S}{{situ:ap-situ-hypo}}`,
    approfondir: `
<h3>Samba and LMC</h3>
<p><b>Loss of motor control (LMC)</b> is a partial blackout: the freediver “sambas”, trembles, loses balance. They may recover alone, but must be watched closely: it is a signal to reduce the programme.</p>
<h3>Recovery</h3>
<p>After an incident, you stop the session and do not resume before a doctor’s opinion if the blackout lasted.</p>
<figure data-diagram="ap-hypo-ch"></figure>
<h3>The forms of loss of consciousness</h3>
<ul><li><b>LMC</b> (loss of motor control): jerky movements, the freediver “sambas”, then recovers.</li><li><b>Hypoxic blackout</b>: complete loss of consciousness.</li></ul>
<h3>When is it most likely?</h3>
<p>Mostly at the <b>end of the ascent</b> and in the <b>first seconds at the surface</b>, after a long breath-hold, close breath-holds, or preparation with hyperventilation.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Inès chains four breath-holds with 1 minute of rest between each. On the fourth, she surfaces, makes a sudden move, loses balance: LMC. Her buddy supports her, she comes round. The session stops.</div>
<h3>Prevention reflexes</h3>
<p>Enough rest, no hyperventilation, breath-holds far from the limit, constant supervision, stopping at the first warning sign.</p>
<h3>Common mistakes</h3>
<ul><li>Taking the absence of an urge to breathe as good news.</li><li>Ignoring an LMC.</li><li>Surfacing fast and letting go at the surface.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>Explain in 4 sentences to a beginner: why CO₂ warns, why oxygen does not, and why the buddy stays.</div>
<h3>Before moving on</h3>
<ul><li>☐ I tell the urge to breathe from the lack of oxygen.</li><li>☐ I know the signs of an LMC.</li><li>☐ I know the end of the ascent is the risk zone.</li></ul>{{situ:ap-sx-hypo}}`,
    memo: [["Urge to breathe", "CO₂: a warning."], ["Blackout", "Hypoxia: no warning, mostly at the end of the ascent."], ["LMC", "Jerky movements: a warning signal."], ["End of ascent", "The riskiest period for blackout."], ["Stop the session", "After an LMC: you stop and talk about it."]],
    moniteur: ["Which early signs do we watch for in a student?", "What do we do after an LMC?"],
    quiz: [
      ["The urge to breathe comes mostly from…", ["lack of oxygen", "CO₂ building up", "cold", "pressure"], "CO₂ gives you the urge to breathe."],
      ["Hypoxic blackout often happens…", ["at the very start of the descent", "at the end of the ascent or at the surface", "only on the bottom", "during the briefing"], "Pressure drops on the way up, and oxygen with it: blackout lurks at the end of the ascent."],
      ["LMC stands for…", ["Long Mastery of the Body during the breath-hold", "Loss of Motor Control", "Heavy Warm-up Load", "Maximum Load Limit"], "LMC: jerky movements, a sign of partial blackout."],
      ["Which factor favours blackout?", ["Relaxation", "Hyperventilation", "A tight wetsuit", "Calm water"], "Hyperventilation delays the urge to breathe and hides the lack of oxygen."],
      ["Why is blackout not announced by the urge to breathe?", ["CO₂ has not yet passed its threshold while oxygen is already dropping", "Oxygen acts as the brain’s alarm, well before CO₂ rises", "The heart stops first", "Water smothers the signal"], "If you hyperventilated, CO₂ is low: the alarm does not come while oxygen drops."],
      ["After an LMC, the right decision is to…", ["do a longer breath-hold the same day", "stop the session and tell the instructor", "hide the incident", "dive deeper"], "An LMC is a warning: you stop, analyse and report."],
      ["Hypoxic blackout is more likely…", ["after long or too close breath-holds", "after a long period of rest at that moment", "after slow breathing", "before entering the water"], "Fatigue, close breath-holds and effort raise the risk."],
      ["What distinguishes an LMC from a full blackout?", ["The freediver stays conscious but loses coordination", "An LMC happens on dry land, out of the water", "An LMC guarantees a spontaneous awakening", "An LMC is harmless"], "LMC: jerky movements, partial consciousness; a blackout is total."],
      ["After four close breath-holds, Inès has an LMC. What do you do?", ["Support her and stop the session", "Let her do another breath-hold", "Ask her to swim", "Ignore the incident"], "LMC: you secure, stop and analyse."],
      ["What can you do to reduce the risk of blackout?", ["Keep a margin and respect rest times", "Try to exceed your limit", "Do shorter breath-holds but without rest", "Dive alone to concentrate"], "Margin, rest, supervision: prevention lies there."]
    ]
  });
  C.situEN("ap-situ-hypo", "A risky ascent", "Two freedivers · drop-off · surface supervision", null, [
    ["On the bottom", "Léo reaches 10 m. The urge to breathe appears as contractions: that is CO₂, a warning."],
    ["Going up", "The higher he goes, the more pressure drops and oxygen with it: the risk of blackout approaches the surface."],
    ["At the surface", "Inès sees his jerky movements (LMC): she supports him at once, makes him breathe calmly, then stops the session."]
  ], ["The urge to breathe comes from CO₂.", "Blackout lurks at the end of the ascent.", "LMC: we stop the session."]);
  C.situEN("ap-sx-hypo", "A series of breath-holds too close together", "Two freedivers · drop-off · 10 m session", null, [
    ["Breath-hold 1", "Ben does a first breath-hold to 10 m, proper rest, all goes well."],
    ["Breath-hold 3", "On the third breath-hold the rest is short: he feels contractions from the bottom."],
    ["End of ascent", "Near the surface his movements become jerky: LMC. His buddy supports him at once."],
    ["Stop", "Ben comes round, the session stops. They plan longer rests next time."]
  ], ["Rests too short: the risk rises.", "LMC: support and stop.", "The end of the ascent is the risk zone."]);

  T("ap-technique", {
    title: "Duck dive and finning technique", sub: "Duck dive, long fin strokes, relaxation",
    essentiel: V + `
<p>Good technique saves oxygen: wide, slow movements, body stretched out, head in line.</p>
<h3>The descent</h3>
<ul><li><b>Duck dive</b>: you bend the torso, lift the legs in the air: you sink in one go, without effort.</li><li>You equalise the ears <b>during</b> the descent, without waiting.</li><li>Then you let yourself sink, or fin gently, depending on buoyancy.</li></ul>
<h3>Finning</h3>
<p><b>Wide and slow</b> strokes, from the hips, legs almost straight. Fast finning wastes oxygen.</p>
<h3>The ascent</h3>
<p>Come up <b>facing the surface</b>, arms relaxed, no sprint. Your gaze stays on the surface and the buddy.</p>{{situ:ap-situ-technique}}`,
    approfondir: `
<h3>The line</h3>
<p>At depth, the line guides and secures. Avoid hanging on it with all your weight: it is sometimes under tension and serves the buddy.</p>
<h3>End of the ascent</h3>
<p>The last metres are the most critical: you keep some breath, do not force, and prepare the surface protocol.</p>
<figure data-diagram="ap-chaine"></figure>
<h3>The duck dive in three stages</h3>
<ol><li>You breathe in, the torso bends forward, hands down.</li><li>The legs rise to vertical: their weight propels you to the bottom.</li><li>You straighten up head down, arms relaxed or on the line.</li></ol>
<div class="callout ex"><span class="eyebrow">Example</span>Camille does the duck dive too fast and ends up crooked, short of breath. She does it more slowly, watches her feet leave, and descends straight along the line.</div>
<h3>Economical finning</h3>
<p>Small hip movement, legs almost straight, toes relaxed. The movement starts from the pelvis, not the knees. In free fall, you stop finning: you let negative buoyancy work.</p>
<h3>Ascent</h3>
<p>Wide finning, head in line, gaze towards the surface. The last metres: do not rush, stay relaxed to preserve oxygen.</p>
<h3>Common mistakes</h3>
<ul><li>Doing the duck dive too fast.</li><li>Finning from the knees.</li><li>Rushing in the last metres.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>In a pool, descend 3 m with a slow duck dive then come back up: film yourself or ask for feedback on your finning.</div>
<h3>Before moving on</h3>
<ul><li>☐ My finning is wide and slow.</li><li>☐ I equalise during the descent.</li><li>☐ I come up facing the surface with no sprint.</li></ul>{{situ:ap-sx-technique}}`,
    memo: [["Duck dive", "Torso bent, legs in the air: you sink in one go."], ["Finning", "Wide and slow."], ["Ascent", "Facing the surface, no sprint."], ["Hips", "Finning starts from the pelvis."], ["Free fall", "You stop finning when buoyancy becomes negative."]],
    moniteur: ["Can you correct my duck dive?", "How can I work on more economical finning?"],
    quiz: [
      ["The “duck dive” consists of…", ["bending the torso and lifting the legs to sink", "swimming on your back watching the bottom", "finning fast with your head out of the water", "pulling on the line with your arms to go down"], "You bend the torso and lift the legs: the legs’ weight makes you descend."],
      ["Good finning is…", ["fast and nervous", "wide and slow", "jerky", "only from the knees"], "Wide and slow: you waste less oxygen."],
      ["You equalise the ears…", ["during the descent, from the first metres", "once you reach the very bottom", "not at all, the body adapts alone", "on the way up, when it hurts"], "You equalise during the descent, before the pain."],
      ["On the ascent, you look…", ["at the bottom, to spot the descent line", "towards the surface, keeping an eye on the buddy", "at your feet", "at the pressure gauge"], "You come up facing the surface, relaxed."],
      ["The last metres of the ascent are…", ["the most critical", "without risk", "useless", "faster"], "Pressure drops fast: you keep breath there and prepare for the protocol."],
      ["Why avoid hanging on the line with all your weight?", ["It is a reference and a safety, so must stay available", "It is dangerous in itself for all divers", "It always breaks", "It hinders finning"], "The line guides and may serve the buddy: you hold it lightly."],
      ["Where does economical finning start?", ["From the hips", "From the knees", "From the ankles", "From the shoulders"], "A wide hip movement wastes less energy."],
      ["In free fall, you…", ["stop finning to save oxygen", "fin harder", "hold your breath even harder at that moment", "come up at once"], "Negative buoyancy is enough to go down."],
      ["Why do the duck dive slowly?", ["To descend straight and keep some breath", "To save time", "To fill the lungs more at that moment", "To avoid the mask"], "A precise duck dive avoids ending up crooked and wasting oxygen."]
    ]
  });
  C.situEN("ap-situ-technique", "A duck dive and economical finning", "Two freedivers · calm water · descent line", null, [
    ["The duck dive", "Sacha bends the torso, lifts the legs: he sinks in one go, without effort, and equalises his ears from the first metres."],
    ["Slow finning", "He descends with wide, slow finning from the hips, without wasting oxygen."],
    ["Facing the surface", "He comes up facing the surface, arms relaxed, no sprint, keeping an eye on his buddy."]
  ], ["Duck dive, wide and slow finning.", "Equalise during the descent.", "Come up facing the surface, no sprint."]);
  C.situEN("ap-sx-technique", "A failed then successful duck dive", "A freediver · 8 m line · calm sea", null, [
    ["First try", "Lina bends the torso too fast: her legs go crooked and she loses the line."],
    ["Second go", "She starts again more slowly, watching her feet rise to vertical."],
    ["Smooth descent", "She descends straight along the line, ears equalised, no finning in free fall."],
    ["Ascent", "She comes up facing the surface, wide slow finning, and does the protocol."]
  ], ["Slow, vertical duck dive.", "Free fall without finning.", "Come up facing the surface."]);

  T("ap-dyn", {
    title: "Dynamic apnea in the pool", sub: "Distance underwater, with or without fins, safety",
    essentiel: V + `
<p><b>Dynamic apnea</b> (DYN) means covering a <b>distance underwater</b>, in a pool. With fins (DYN), without fins (DNF) or breaststroke underwater.</p>
<ul><li><b>Position</b>: body stretched out, head in line, arms in front or along the body.</li><li><b>Finning</b>: wide, slow, steady; no forceful start.</li><li><b>Safety</b>: a buddy <b>walks along the edge</b> or swims above, ready to step in.</li><li><b>Arrival</b>: you lift your head out, do the surface protocol.</li></ul>
${S}{{situ:ap-situ-dyn}}`,
    approfondir: `
<h3>Why it is risky</h3>
<p>In dynamic, the effort uses oxygen and blackout can occur <b>far from the edge</b>, underwater, without the buddy seeing it at once. Hence the rule: one watcher <b>per freediver</b> and a short course at first.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Léo aims for 25 m. Camille walks along the edge, level with his head. At 18 m he slows then stops: Camille helps him up and checks his OK. The distance will be reduced next time.</div>
<h3>Landmarks</h3>
<p>Marking 5 m, 10 m and 25 m helps the freediver self-assess. You progress in <b>metres</b>, never by “forcing to beat a figure”.</p>
<h3>Fins or no fins</h3>
<p>Fins are more economical. Without fins the effort is more intense: you start with shorter distances.</p>
<h3>Common mistakes</h3>
<ul><li>Starting with force.</li><li>Going for 25 m with no progression.</li><li>Swimming alone with no watcher.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>Plan a distance progression over 4 sessions, with rest and supervision each time.</div>
<h3>Before moving on</h3>
<ul><li>☐ I know what DYN and DNF mean.</li><li>☐ I swim with a watcher at the edge.</li><li>☐ I progress by small additions.</li></ul>{{situ:ap-sx-dyn}}`,
    memo: [["DYN / DNF", "Dynamic with or without fins."], ["One watcher per freediver", "They follow along the edge."]],
    moniteur: ["Which distance do you advise to start?", "How do we organise supervision along the pool?"],
    quiz: [
      ["DNF stands for…", ["dynamic without fins", "static at the edge", "descent at sea", "the training table"], "DNF: dynamic no fins, the distance underwater without fins."],
      ["Who watches a freediver in dynamic?", ["A buddy following along the edge", "Nobody if the water is clear", "The fastest swimmer", "The lifeguard alone"], "A dedicated watcher stays at their level."],
      ["Why is dynamic riskier than static?", ["The effort uses oxygen and blackout is less visible", "The pool is too deep", "Fins hold the water at that moment in this case", "The wetsuit weighs more"], "Effort speeds up the lack of oxygen, far from the edge."],
      ["You progress in dynamic…", ["by small additions of distance", "by doubling the distance each time", "by forcing to beat a figure", "without rest between attempts"], "Small steps, with margin."],
      ["A freediver slows and stops at 18 m: the watcher…", ["helps them up and checks their OK", "lets them finish alone at that moment", "moves away from the edge", "gives them a weight"], "You step in without waiting."],
      ["Why mark distances on the pool edge?", ["To self-assess and progress carefully", "To count the swimmers in the pool", "To make more noise at that moment", "To count the swimmers"], "Landmarks allow a measured progression."],
      ["What extra risk without fins?", ["A more intense effort so more oxygen used", "Weights too light", "A mask that fills", "More positive buoyancy at that moment"], "Without fins you spend more energy."]
    ]
  });
  C.situEN("ap-situ-dyn", "A 25 metres in the pool", "Two freedivers · 25 m pool · supervision along the edge", null, [
    ["Start", "Léo gets ready, breathes calmly and sets off with wide finning; Camille walks along the edge level with his head."],
    ["First third", "He keeps a steady, relaxed rhythm, no forceful start, and looks at the far wall."],
    ["Slowing down", "At 18 m Léo slows then stops: Camille helps him up to the surface, checks his OK."],
    ["Calm return", "Léo breathes calmly, says “I’m OK”. They note 18 m: the next distance will be shorter."]
  ], ["Dynamic: distance underwater.", "One watcher per freediver.", "You progress without forcing."]);
  C.situEN("ap-sx-dyn", "Progressing from 15 to 20 m", "Two freedivers · 25 m pool", null, [
    ["15 metres", "Inès completes 15 m with wide finning. Her watcher walks along the edge."],
    ["Rest", "She breathes calmly for 3 minutes: a rest at least equal to the effort."],
    ["20 metres", "She tries 20 m, slows at 18 m, finishes gently. The watcher accompanies her to the surface."],
    ["Consolidation", "They decide to redo 18 m in a later session before going further."]
  ], ["Progress by small additions.", "Enough rest.", "A watcher along the edge."]);

  T("ap-sta", {
    title: "Static apnea", sub: "Motionless, contractions, relaxation, recovery",
    essentiel: V + `
<p><b>Static apnea</b> (STA) is done <b>motionless</b>, face in the water, body floating. It is the basic breathing exercise: you learn relaxation and managing contractions.</p>
<h3>The phases</h3>
<ol><li><b>Relaxation</b>: calm breathing, letting the body go.</li><li><b>Stillness</b>: you do not move, you save oxygen.</li><li><b>Contractions</b>: the diaphragm contracts (CO₂): you stay relaxed.</li><li><b>End</b>: you lift your face, do the surface protocol.</li></ol>
${S}{{situ:ap-situ-sta}}`,
    approfondir: `
<figure data-diagram="ap-alarmes"></figure>
<h3>Taming the contractions</h3>
<p>They are unpleasant but not dangerous in themselves. You welcome them with your breath: relax jaw, shoulders, belly. If the discomfort becomes strong, you end the breath-hold calmly without waiting.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Camille does 1 min 30 of static. At 1 min the first contractions appear; she relaxes her jaw, keeps her eyes closed, and finishes serenely at 1 min 30 rather than forcing to 2 minutes.</div>
<h3>Rest</h3>
<p>Between two breath-holds, you breathe calmly and leave at least <b>the same time</b> as the previous one (often double). You note time and sensations.</p>
<h3>Common mistakes</h3>
<ul><li>Clenching the jaw during contractions.</li><li>Forcing beyond the signal.</li><li>Not resting enough.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>Do a short STA with a stopwatch held by your buddy. Note when the first contractions appear.</div>
<h3>Before moving on</h3>
<ul><li>☐ I stay motionless and relaxed.</li><li>☐ I finish calmly when it is too strong.</li><li>☐ I respect the rest.</li></ul>{{situ:ap-sx-sta}}`,
    memo: [["Contractions", "CO₂ signal: you stay relaxed."], ["Rest", "At least the length of the previous breath-hold."]],
    moniteur: ["How do I manage my first contractions?", "How long a rest do you advise?"],
    quiz: [
      ["During a static, what do the first contractions correspond to?", ["CO₂ building up in the blood", "An already critical lack of oxygen", "A sudden muscle chill", "A weighting error on the belt"], "Contractions signal CO₂, well before real lack of oxygen."],
      ["Diaphragm contractions come from…", ["CO₂ building up", "lack of weight", "cold", "fins"], "CO₂ triggers the contractions."],
      ["In static, you save oxygen by…", ["staying motionless and relaxed", "moving the legs", "inflating the belly", "clenching the jaw"], "Relaxation and stillness make the breath-hold last."],
      ["When contractions become too strong, you…", ["end the breath-hold calmly", "grit your teeth to hold on", "start another breath-hold", "move to distract yourself"], "You do not force: you finish serenely."],
      ["Why must the rest between two static breath-holds be long?", ["To clear the accumulated CO₂ and recover", "To warm the water around the body", "So the instructor has time to take notes", "So the stopwatch resets to zero"], "CO₂ has built up and O₂ is depleted: without enough rest, the urge to breathe comes early and the blackout risk climbs."],
      ["Why relax the jaw during contractions?", ["Relaxation saves oxygen", "It makes you float higher", "It removes the mask", "It makes the weights last"], "A relaxed body uses less oxygen."]
    ]
  });
  C.situEN("ap-situ-sta", "A 1 min 30 static", "Two freedivers · pool · calm water", null, [
    ["Relaxation", "Camille breathes calmly, relaxes shoulders, jaw and belly. Sacha, beside her, holds the stopwatch."],
    ["Motionless", "Camille stays motionless, face in the water, body floating and completely relaxed."],
    ["Contractions", "At 1 min the first contractions appear: she welcomes them, relaxes her jaw."],
    ["End", "At 1 min 30 she lifts her face, breathes, gives the OK and says “I’m OK”: the breath-hold ends serenely."]
  ], ["STA: motionless, face in the water.", "Contractions = CO₂: you stay relaxed.", "Rest at least equal to the breath-hold."]);
  C.situEN("ap-sx-sta", "Managing contractions", "A freediver · pool · supervision at the edge", null, [
    ["Relaxation", "Rita breathes calmly for 2 minutes and lets go, face in the water."],
    ["Motionless", "She stays motionless. Her buddy holds the stopwatch."],
    ["First contractions", "At 1 min 15 the diaphragm contractions appear: she relaxes her jaw and reminds herself it is CO₂."],
    ["Serene finish", "At 1 min 40 she finishes calmly, gives OK and “I’m OK”, without trying to exceed her limit."]
  ], ["Contractions: CO₂, not immediate danger.", "Relax the jaw.", "Finish serenely."]);

  T("ap-froid", {
    title: "Cold and the wetsuit", sub: "Hypothermia, neoprene, preparing your warmth",
    essentiel: V + `
<p>Water takes heat from the body <b>25 times faster than air</b>. Cold makes you shiver and uses oxygen: the breath-hold becomes short and blackout more likely.</p>
<ul><li><b>Wetsuit</b>: thickness suited to the temperature (3, 5, 7 mm).</li><li><b>Hood, gloves, boots</b>: limit heat loss.</li><li><b>Before</b>: be warm, avoid staying wet and still.</li><li><b>After</b>: dry off, cover up, drink something hot.</li></ul>
<h3>Signs of hypothermia</h3>
<p>Violent shivering, blue lips, slowness, confusion. You get out of the water and warm up gently.</p>{{situ:ap-situ-froid}}`,
    approfondir: `
<h3>Neoprene and buoyancy</h3>
<p>A thick wetsuit floats more: you need more weight. As you go down it is crushed: you can become heavier than you had planned.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Camille switches from a 3 mm wetsuit to a 5 mm one without changing her weights: she floats too much and has to force to go down. She adds 1 kg and finds neutrality around 10 m.</div>
<h3>Mistakes to avoid</h3>
<p>Staying in the water “a bit longer” while shivering, diving fasted, chaining breath-holds instead of warming up. Prolonged shivering is a stop signal.</p><h3>Cold shortens the breath-hold in two ways</h3>
<p>A cold body <b>shivers</b> and uses more oxygen; skin vessels tighten. Water at 16 °C can noticeably reduce breath-hold time, even in a trained freediver.</p>
<div class="callout ex"><span class="eyebrow">Example</span>In 28 °C water, Marc holds a 3 min static. In 16 °C water without a thick suit, he stops at 2 min with shivering. With 5 mm, he nearly regains his time.</div>
<h3>A wetsuit changes the weighting</h3>
<p>Neoprene floats: <b>the thicker the wetsuit, the more weight you add</b>. At depth, neoprene is crushed and loses buoyancy, which means checking the weighting at 10 m.</p><h3>Common errors</h3><ul><li>Staying in the water shivering out of bravado.</li><li>Forgetting to warm up after the session (hot drink, dry clothes).</li><li>Keeping the same belt when changing wetsuit.</li></ul>
<h3>Common mistakes</h3>
<ul><li>Staying in the water shivering.</li><li>Keeping the same weighting after changing wetsuit.</li><li>Getting dressed too late.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>Choose the equipment for 14 °C water and for 24 °C water. Justify the thickness and weighting.</div>
<h3>Before moving on</h3>
<ul><li>☐ I recognise the signs of hypothermia.</li><li>☐ I choose a suitable wetsuit.</li><li>☐ I know how to warm up after the session.</li></ul>{{situ:ap-sx-froid}}`,
    memo: [["Water vs air", "Water cools about 25 times faster than air."], ["Shivering", "A stop signal, not a challenge."]],
    moniteur: ["Which thickness do you advise for this water?", "When do we get out of the water because of cold?"],
    quiz: [
      ["Why does cold shorten the breath-hold?", ["It makes you shiver and uses oxygen", "It makes the weights heavier", "It makes you float higher", "It makes fins stiffer at that moment"], "Shivering uses energy, so oxygen."],
      ["Water cools the body faster than air by about…", ["25 times", "about the same", "half as fast", "barely more"], "Water conducts heat far faster."],
      ["After the session, you…", ["dry off, cover up and drink something hot", "stay wet in the wind", "go back in the water to warm up", "take an ice-cold shower"], "You limit heat loss."],
      ["Which sign announces hypothermia setting in?", ["Intense shivering then loss of coordination", "A sudden feeling of great heat", "A later urge to breathe", "Better buoyancy at rest"], "Strong shivering then clumsiness: you get out, cover up, warm up."],
      ["Violent shivering during a session: you…", ["get out and warm up", "persevere to get used to it", "dive deeper", "time it to see"], "Shivering is a stop signal."],
      ["Why can a wetsuit make you heavier at depth?", ["Neoprene is crushed by the pressure", "The weights grow", "Salt weighs it down at that moment", "It fills with air"], "The neoprene’s bubbles compress."],
      ["Why does a thicker wetsuit need more weight?", ["Neoprene floats more at the surface", "Neoprene makes the water around you heavier", "Cold water makes neoprene sink", "The belt gets lighter with warmth"], "More neoprene gives more buoyancy to compensate."],
      ["What do you do after a session in cold water?", ["Warm up: dry clothes and a hot drink", "Stay wet to dry in the air", "Chain one more static", "Take off the wetsuit and wait outside"], "Warming up quickly limits hypothermia after the session."]
    ]
  });
  C.situEN("ap-situ-froid", "A freediver’s shivers", "Two freedivers · 14 °C lake · 5 mm wetsuit", null, [
    ["At the start", "Sacha puts on wetsuit, hood and gloves before entering the cool lake water."],
    ["First hour", "He chains breath-holds, but his hands start to tremble: a sign of cold."],
    ["Stop", "Camille asks him to get out. They dry off, cover up and drink something hot: the session stops."]
  ], ["Suitable wetsuit, hood, gloves.", "Shivering: you get out.", "Dry off, cover up, drink something hot."]);
  C.situEN("ap-sx-froid", "From shivering to leaving the water", "Two freedivers · 14 °C lake", null, [
    ["Equipment", "Max puts on a 7 mm wetsuit, a hood, gloves and boots."],
    ["First shivers", "After 40 minutes his hands tremble and he chains his breath-holds badly."],
    ["Leaving", "His buddy asks him to get out. He dries off, covers up and drinks something hot."],
    ["Recovery", "He warms up gradually: no scalding shower. He does not dive again."]
  ], ["Shivering = stop signal.", "Dry off, cover up, drink something hot.", "Warm up gradually."]);

  T("ap-disciplines", {
    title: "Freediving disciplines", sub: "Static, dynamic, constant weight, free immersion, competition rules",
    essentiel: V + `
<p>Freediving comes in several forms, each with <b>its own risks and protocol</b>.</p>
<figure data-diagram="ap-disciplines"></figure>
<ul><li><b>STA</b> (static): duration, motionless, face in the water.</li><li><b>DYN</b> (dynamic with fins) and <b>DNF</b> (without fins): distance in a pool.</li><li><b>CWT</b> (constant weight with fins), <b>CNF</b> (without fins) and <b>FIM</b> (pulling on the line): depth.</li></ul>
<p>In competition, the <b>surface protocol</b> validates the performance: OK sign, “I’m OK” within 15 seconds. A judge gives a <b>white card</b> (validated) or <b>red</b> (not validated) depending on whether the protocol was respected.</p>
${S}{{situ:ap-situ-disciplines}}`,
    approfondir: `
<h3>Why so many forms?</h3>
<p>Each discipline trains one aspect: <b>duration</b> (tolerance to CO₂ and hypoxia), <b>distance</b> (finning technique and energy economy), <b>depth</b> (equalising, narcosis, ascent). A beginner starts with static and dynamic in a pool, with a buddy alongside.</p>
<div class="callout ex"><span class="eyebrow">Example</span>In DYN, Léa aims for 50 m without forcing. Her buddy follows at the surface and picks her up at the exit. She respects the rule: never alone, even in a pool.</div>
<h3>The protocol, a safety net</h3>
<p>The surface protocol exists to <b>spot an LMC or blackout quickly</b>: a clear OK sign, speech, and supervision by the buddy. A red card does not punish the freediver: it signals a performance not validated or a protocol not respected.</p>`,
    memo: [["STA, DYN, CWT", "Duration, distance, depth."], ["Protocol", "OK sign and “I’m OK” within 15 s."], ["Never alone", "Even in a pool, a buddy watches."]],
    moniteur: ["Which discipline do you advise to start with?", "What is the difference between DNF and DYN?"],
    quiz: [
      ["Which depth discipline is done without fins?", ["CNF", "CWT", "DYN", "STA"], "CNF = constant weight without fins; CWT with fins; DYN and STA are not depth disciplines."],
      ["What is the difference between DYN and DNF?", ["With fins or without fins", "Sea or pool", "Day or night", "Equipped or not with a vest"], "DYN with fins, DNF without fins."],
      ["What does CWT stand for?", ["Constant weight with fins", "Free diving with no weights", "Static in cold water", "Dynamic with a mask"], "CWT: depth, fins, coming back up by your own means."],
      ["What is the role of the surface protocol?", ["To spot an LMC or blackout quickly", "To time the weights", "To choose the next discipline", "To replace the buddy"], "The OK sign and speech show the freediver is well."],
      ["Why start with static and dynamic in a pool?", ["You learn with a buddy, without depth", "They need no control", "The sea is always colder", "They have no protocol"], "A pool lets you progress with little risk."],
      ["What does a red card indicate in competition?", ["A performance not validated", "A performance validated", "A world record", "A change of buddy"], "Red: protocol not respected or performance invalidated."]
    ]
  });
  C.situEN("ap-situ-disciplines", "A first dynamic in the pool", "Pool · freediver and buddy · 50 m lane", null, [
    ["Choosing the discipline", "Léa is a beginner: she chooses dynamic with fins rather than depth."],
    ["Buddy alongside", "Her buddy follows at the surface and checks the OK sign on arrival."],
    ["Surface protocol", "She says “I’m OK” within 15 seconds: the protocol is respected."]
  ], ["STA, DYN, CWT: duration, distance, depth.", "Never alone, even in a pool.", "Protocol: OK sign, “I’m OK”."]);

  T("ap-prepa", {
    title: "Preparing your session and progressing", sub: "Warm-up, ventilation, rest between breath-holds, progression and logbook",
    essentiel: V + `
<p>A good session starts <b>before the water</b>: warm-up, breathing, enough rest, reasonable progression.</p>
<ol><li><b>Warm-up</b>: walking, shoulder and chest mobility, gentle stretching.</li><li><b>Calm ventilation</b>: breathe slowly from the belly, without hyperventilating.</li><li><b>Progressive breath-holds</b>: start easy, go up in steps.</li><li><b>Rest</b> between two breath-holds: at least <b>2 times the length</b> of the previous one.</li></ol>
<p>A <b>logbook</b> (duration, feeling, conditions) helps you progress without forcing. On a tired day, you <b>scale down</b>: margin matters more than performance.</p>
${S}{{situ:ap-situ-prepa}}`,
    approfondir: `
<h3>Why not increase fast?</h3>
<p>A progression of <b>5 to 10% per session</b> gives the body time to adapt. Blackouts happen mostly when you try to gain too fast, or when rest is too short.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Marc notes: 1 min 40 effortless, 2 min 00 with contractions. He keeps 1 min 40 for the session and aims for 1 min 45 the following week.</div>
<h3>Warming up body and mind</h3>
<p>A supple chest and a relaxed diaphragm limit early contractions. <b>Belly breathing</b> then chest breathing fills the lungs without forcing, without hyperventilation.</p>
<h3>Recovering between sessions</h3>
<p>Sleep, hydration and a light meal help recovery. You avoid alcohol the day before and breath-holds when very tired or ill.</p>`,
    memo: [["Rest", "At least twice the length of the breath-hold."], ["Progression", "In small steps, never all at once."], ["Logbook", "Note duration, feeling and conditions."]],
    moniteur: ["Which warm-up do you advise?", "How can I organise my breath-holds over 4 weeks?"],
    quiz: [
      ["After a 1 min 30 breath-hold, what minimum rest do you aim for before the next?", ["3 minutes", "45 seconds", "1 minute", "about 1 min 30"], "At least twice the length of the breath-hold: 2 × 1 min 30 = 3 min."],
      ["What is calm ventilation before the breath-hold for?", ["To relax without hyperventilating", "To fill the lungs to the maximum", "To empty the lungs of air", "To hold your breath longer"], "You breathe calmly, without dangerous hyperventilation."],
      ["Why progress in small steps?", ["The body needs time to adapt", "The weights end up getting lighter", "The mask fits better", "The sea warms up"], "Progressing too fast increases the risk of blackout."],
      ["What is a freediving logbook for?", ["To track feeling and conditions in order to progress", "To replace the buddy", "To correct equalising errors", "To choose your gear"], "Noting lets you adapt without forcing."],
      ["What do you do on a day of great fatigue?", ["Reduce or give up breath-holds", "Double the breath-holds", "Remove the rest", "Lengthen the duration with no warm-up"], "The safety margin shrinks with fatigue."],
      ["What percentage increase from one session to the next remains reasonable?", ["About 5 to 10%", "About 50%", "About 100%", "About 200%"], "A moderate increase avoids overstepping your margin."]
    ]
  });
  C.situEN("ap-situ-prepa", "A session without forcing", "Pool · freediver and buddy · warm-up and breath-holds", null, [
    ["Warm-up", "Marc mobilises his shoulders and chest, then breathes calmly from the belly."],
    ["Enough rest", "Between two breath-holds, he leaves at least twice the length of the previous one."],
    ["Logbook and caution", "He notes duration and feeling, and keeps his margin: he does not try to beat his time."]
  ], ["Rest: at least twice the breath-hold.", "Progress in small steps.", "Note to progress without forcing."]);

  C.over("cards", {
    "ap-c7": { f: "Where do you aim for neutral buoyancy?", b: "Around 10 m (a reference to validate with your instructor)." },
    "ap-c8": { f: "Who gives the urge to breathe?", b: "CO₂. Blackout comes from lack of oxygen, with no warning." },
    "ap-c9": { f: "Economical finning?", b: "Wide and slow, from the hips." },
    "ap-c23": { f: "DNF?", b: "Dynamic without fins: distance underwater, more intense effort." },
    "ap-c24": { f: "Contractions come from?", b: "CO₂: you stay relaxed, you end calmly if it is too strong." },
    "ap-c25": { f: "Violent shivering?", b: "A stop signal: get out of the water, dry off, cover up, warm up." }
  });
  C.over("glossary", {
    "ap-dnf": { t: "DNF", d: "Dynamic No Fins: dynamic without fins. More intense effort than with fins." },
    "ap-hypoth": { t: "Hypothermia", d: "Drop in body temperature: shivering, blue lips, slowness. You get out of the water and warm up gradually." },
    "ap-lest": { t: "Weighting", d: "Weight added to the belt to float slightly at the surface and be neutral around 10 m. The buckle drops in a single move." },
    "ap-lmc": { t: "LMC", d: "Loss of motor control: jerky movements, trembling. A warning signal before blackout." },
    "ap-syncope": { t: "Hypoxic blackout", d: "Loss of consciousness from lack of oxygen, often at the end of the ascent or at the surface. It gives little warning: the buddy watches." }
  });
})();
