/* Abysse Academy · EN content · freediving · A4 world (ap-a4). Same ids as content/fr/apnee/. */
(function () {
  "use strict";
  const C = AA.content, { V, S } = C.apneeEN;
  const T = (id, x) => C.trans(id, x);

  T("ap-profondeur", {
    title: "Depth, narcosis, decompression", sub: "Going to 40 m",
    essentiel: V + `
<p>Around 40 m, the pressure reaches <b>5 bar</b>: the volume of the lungs is divided by five. The body adapts, but its limits get closer.</p>
<ul><li><b>Blood shift</b>: blood from the limbs flows to the chest to compensate.</li><li><b>Nitrogen narcosis</b>: the “rapture of the deep” can appear even in freediving, with less precise movements.</li><li><b>Decompression</b>: repeated deep breath-holds with little rest can cause an accident (“taravana”).</li></ul>
<div class="callout trap"><span class="eyebrow">Remember</span>Depth is never improvised: you reach it in <b>small steps</b>, session after session, with a safety team.</div>
${S}{{situ:ap-situ-profondeur}}`,
    approfondir: `
<h3>Rest between two deep breath-holds</h3>
<p>The deeper you go, the longer the surface interval must be. You cannot “catch up” on poor recovery.</p>
<h3>An individual threshold</h3>
<p>Every body reacts differently: you rely on your sensations and your instructor's opinion, not on a copied number.</p>
<figure data-diagram="ap-volume"></figure>
<h3>What changes beyond 30 m</h3>
<ul><li>The lungs approach the residual volume: the <b>blood shift</b> becomes significant.</li><li><b>Narcosis</b> can make movements less precise and judgement blurry.</li><li><b>Repeated breath-holds</b> with short surface intervals expose you to decompression.</li></ul>
<div class="callout ex"><span class="eyebrow">Example</span>Camille makes three descents to 35 m with 3 minutes of rest between each. On the ascent of the third, she feels dizzy: a possible sign of a decompression accident. The team applies the alert and oxygen protocol.</div>
<h3>Rule of caution</h3>
<p>You think in terms of “margin”: a shorter, easier breath-hold is better than a “borderline” one. A long surface interval, good hydration and rest afterwards reduce the risk.</p>
<h3>Common mistakes</h3>
<ul><li>Going deeper than planned.</li><li>Chaining deep breath-holds without rest.</li><li>Not mentioning a dizzy spell.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>Calculate the pressure and volume at 40 m, then list three rules of caution.</div>
<h3>Before moving on</h3>
<ul><li>☐ I know the pressure and volume at 40 m.</li><li>☐ I know the decompression risks.</li><li>☐ I keep a margin.</li></ul>{{situ:ap-sx-profondeur}}`,
    memo: [["40 m", "5 bar: lung volume divided by 5."], ["Narcosis", "Possible in deep freediving."], ["Repeats", "Long rest, decompression risk."]],
    moniteur: ["How do I progress safely in steps?", "What surface interval between two deep breath-holds?"],
    quiz: [
      ["Going from 10 m (2 bar) to 40 m (5 bar), by how much does lung volume decrease?", ["It is divided by 2.5", "It is divided by 4", "It is divided by 2", "It is divided by 5"], "Boyle: V × P is constant, so 5 ÷ 2 = 2.5."],
      ["Why does lung volume change the most in the first metres?", ["From 1 to 2 bar it is divided by 2; from 4 to 5 bar, only by a fifth", "Because the water is warmer near the surface", "Because the lungs harden at depth", "Because the weight lightens quickly at the surface"], "The relative pressure change is greatest near the surface."],
      ["Why is narcosis rarer in freediving than on scuba?", ["You do not breathe compressed air at depth: nitrogen stays low", "Because freediving is always done closer to the surface", "Because cold water suppresses narcosis", "Because the mask filters the nitrogen from the air"], "The lungs do not receive air at ambient pressure: the nitrogen absorbed stays limited."],
      ["What increases the risk of a decompression accident the most in deep freediving?", ["Chaining deep breath-holds with short surface intervals", "Diving after a light meal and water", "Breathing slowly before each breath-hold", "Doing a single breath-hold with a long rest"], "Each deep breath-hold loads a little nitrogen; without rest, it builds up."],
      ["To progress towards 40 m, you…", ["go in small steps with a safety team", "go as deep as possible the first time", "dive alone at night", "copy a friend's record"], "Progress in steps, with safety."],
      ["Why does the blood shift limit the crushing of the lungs at depth?", ["Blood fills the vessels of the chest and compensates for the loss of volume", "It removes air from the lungs through the mouth", "It heats the lungs to expand them", "It sends blood back to the legs"], "Blood floods the thoracic vessels: the chest is better protected."],
      ["What danger awaits someone who chains deep descents without recovering?", ["A decompression accident", "A better tolerance to CO₂", "Better buoyancy", "Weaker narcosis"], "The dissolved gases have no time to be eliminated."],
      ["Which sign after a deep descent should raise the alarm?", ["Dizziness or vision problems", "A slight smile at the time", "Mild thirst", "A fogged mask"], "Neurological signs can indicate a decompression accident."],
      ["At depth, it is better to do…", ["an easier breath-hold with a margin", "a borderline breath-hold every time", "a very long solo breath-hold", "a breath-hold with no rest"], "Margin is the best safety."]
    ]
  });
  C.situEN("ap-situ-profondeur", "A descent to 40 m", "Team of four · weighted line · buoy", null, [
    ["Briefing", "Sacha recalls the plan: dive in steps, safety buddy in place, signal agreed."],
    ["At 25 m", "Camille feels the pressure rise and her lungs compress: she stays relaxed, the blood shift does its job."],
    ["At 40 m", "The pressure reaches 5 bar: the lungs are at a fifth of their volume. She does not linger."],
    ["Ascent", "She comes up calmly, does the surface protocol in front of her team and rests for a long time before the next one."]
  ], ["40 m: 5 bar, volume divided by 5.", "Narcosis possible at depth.", "Long rest between deep breath-holds."]);
  C.situEN("ap-sx-profondeur", "At 35 metres, calmly", "Team of three · 40 m line", null, [
    ["Plan", "The supervisor recalls the maximum depth, the times and the meeting point."],
    ["At the bottom", "At 35 m, the pressure is 4.5 bar: the lungs are heavily compressed. Lila stays relaxed."],
    ["Meeting", "The safety diver joins her at 18 m and accompanies her to the surface."],
    ["Rest", "She respects a long rest before the next one to avoid decompression."]
  ], ["Pressure at 35 m: 4.5 bar.", "Safety at mid-depth.", "Long rest between deep breath-holds."]);

  T("ap-planif", {
    title: "Planning a deep session", sub: "Conditions, roles, emergency plan",
    essentiel: V + `
<p>A deep session is prepared in advance, like a supervised dive.</p>
<ul><li><b>Weather and current</b>: you give up if the current is strong or the sea is rough.</li><li><b>Buoy and line</b>: surface marker, weighted line to guide the descent.</li><li><b>Safety</b>: a trained safety freediver descends to meet the freediver at an agreed depth.</li><li><b>Medical</b>: in good shape, no cold, with the medical certificate.</li><li><b>Delays</b>: never a deep breath-hold just after a scuba dive (delay to validate with your instructor).</li></ul>
<div class="callout trap"><span class="eyebrow">Rule</span>One person decides: the session supervisor. If in doubt, <b>you cancel</b>.</div>
${S}{{situ:ap-situ-planif}}`,
    approfondir: `
<h3>The emergency plan</h3>
<p>Before leaving: who raises the alarm, where the oxygen is, where the nearest hospital is. Everyone knows their RIFAA role.</p>
<h3>The debrief</h3>
<p>After the session, you note depths, times and sensations. You adjust the next programme.</p>
<figure data-diagram="ap-plan"></figure>
<h3>Roles in a deep session</h3>
<ul><li><b>Session supervisor</b>: decides, cancels if in doubt.</li><li><b>Freediver</b>: dives, follows the plan.</li><li><b>Safety</b>: descends to the meeting point at an agreed depth.</li><li><b>Surface</b>: watches the line, times, raises the alarm.</li></ul>
<div class="callout ex"><span class="eyebrow">Example</span>A 30 m session: the supervisor announces the maximum depth, safety descends to 15 m to meet, the surface times the breath-hold. With 1 min 30 past the planned time and no news, the emergency plan is triggered.</div>
<h3>After the session</h3>
<p>Rest, hydration, observation of the freediver. A short debrief: depth, time, sensations, difficulties. You adapt the next session.</p>
<h3>Common mistakes</h3>
<ul><li>Not cancelling despite the current.</li><li>Not defining the emergency plan.</li><li>Not debriefing.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>Write the plan for a 30 m session: roles, maximum time, delay signal, emergency plan.</div>
<h3>Before moving on</h3>
<ul><li>☐ I have defined the roles.</li><li>☐ I have planned the cancellation conditions.</li><li>☐ I debrief after the session.</li></ul>{{situ:ap-sx-planif}}`,
    memo: [["Weather", "Current or rough sea: you give up."], ["Safety", "A trained safety freediver descends to meet."], ["After scuba", "No deep freediving."]],
    moniteur: ["Which emergency plan do we follow?", "What delay after a scuba dive?"],
    quiz: [
      ["Rough sea and strong current: you…", ["give up or postpone", "dive deeper", "dive alone", "remove the line"], "If in doubt about the conditions, you cancel."],
      ["Who decides to cancel a session?", ["The session supervisor", "The oldest person", "A show of hands", "The last to arrive"], "The session supervisor decides; if in doubt, you cancel."],
      ["What is the role of your safety freediver?", ["Descend to meet the freediver at an agreed depth", "Stay on the beach to watch for the return to the boat", "Hold the line without moving", "Take photos"], "They welcome the freediver on the ascent and can intervene."],
      ["After a scuba dive, a deep breath-hold is…", ["to be avoided", "recommended", "mandatory", "irrelevant"], "Dissolved nitrogen increases the risk of an accident: you avoid it."],
      ["What does an emergency plan contain?", ["Who raises the alarm, where the oxygen is, where the hospital is", "The list of equipment to buy again", "The programme of the next session on the spot", "The times of the team dinner"], "Who alerts, where the rescue equipment is, where to go."],
      ["What is the debrief for?", ["Noting depths, times and sensations to adjust what follows", "Naming the winner of the day's depth session", "Forgetting the session", "Filling in a holiday notebook"], "You learn from every session to better prepare the next one."],
      ["Who times and watches the line?", ["The surface team", "Only the safety diver", "The most experienced person who is diving", "Nobody"], "The surface keeps the thread of the session."],
      ["What is a mid-depth meeting point with safety for?", ["To welcome the freediver and intervene fast if there is a problem", "To drop the weight", "To change mask", "To equalise the ears at the time in this particular case"], "Safety accompanies the ascent when the risk is highest."],
      ["What triggers the emergency plan?", ["A delay on the planned time with no news", "A nice day", "A line change on the spot", "A lunch break"], "Delay with no news: you act without waiting."]
    ]
  });
  C.situEN("ap-situ-planif", "Cancelling in time", "Team of four · boat · strong current forecast", null, [
    ["Briefing", "The supervisor announces strong current and rough sea at the planned site: the plan is reviewed, the depth reduced."],
    ["Doubt", "On the buoy, the current pulls harder than planned: the supervisor decides to cancel the deep descent."],
    ["Debrief", "The team notes the conditions and sensations, and postpones the deep session."]
  ], ["Strong current: you cancel.", "One supervisor decides.", "Trained safety and emergency plan."]);
  C.situEN("ap-sx-planif", "Briefing for a deep session", "Team of four · boat · 30 m line", null, [
    ["Conditions", "The supervisor reads the weather: weak current, calm sea, good visibility. They can keep the session."],
    ["Roles", "They assign the roles: freediver, safety, surface, line observer."],
    ["Emergency plan", "They recall who raises the alarm, where the oxygen is and which hospital is nearest."],
    ["Debrief", "After the session, the team notes the times, the sensations and one point to improve."]
  ], ["Conditions first.", "Clear roles.", "Emergency plan known."]);

  T("ap-mouthfill", {
    title: "Mouthfill and advanced equalisation", sub: "Beyond 30 m",
    essentiel: V + `
<p>Around 30 to 40 m, the lungs are too compressed to supply the air needed for equalising. Freedivers then use the <b>mouthfill</b>: at a chosen depth, they <b>store air in the mouth</b> and use it to equalise afterwards.</p>
<ul><li><b>Advanced</b> technique, taught by an instructor.</li><li>You never try it alone nor at depth straight away.</li><li>You work on it <b>on dry land</b>, then in a pool, then at gradually increasing depth.</li></ul>
${S}{{situ:ap-situ-mouthfill}}`,
    approfondir: `
<h3>Why it is delicate</h3>
<p>Keeping air in the mouth means controlling your glottis while staying relaxed. It is a difficult movement, which can disturb the descent if it is poorly mastered. You test it first at shallow depth.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Camille learns with her instructor: first seated, to feel the air pocket in the mouth; then at 5 m, 10 m, 15 m, adding depth only when the movement is easy.</div>
<h3>Other adaptations</h3>
<p>A fitted mask, a thin suit to limit buoyancy, economical movements. A deep freediver is a <b>technical and careful</b> freediver: never in a hurry.</p>
<h3>Air “kept in reserve”</h3>
<p>At great depth, the volume of air in the lungs is too small. The <b>mouthfill</b> consists in <b>keeping in the mouth a reserve of air</b> taken higher up, which you send to the ears when the lungs are no longer enough. It requires guided learning.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Around 30 m, Yann takes a last classic equalisation, closes his glottis and keeps his mouth full. At 40 m, he uses this reserve to equalise without touching the air in his lungs.</div>
<h3>Frequent mistakes</h3>
<ul><li>Trying the mouthfill alone, without supervision.</li><li>Equalising too late, once the pain has set in.</li><li>Losing the reserve by coughing or talking.</li></ul>
<h3>Common mistakes</h3>
<ul><li>Trying it straight away at depth.</li><li>Tensing up to keep the air.</li><li>Learning it without supervision.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>On dry land, feel the air pocket in the mouth while staying relaxed for 20 seconds.</div>
<h3>Before moving on</h3>
<ul><li>☐ I know what the mouthfill is.</li><li>☐ I learn it in steps.</li><li>☐ I have supervision.</li></ul>{{situ:ap-sx-mouthfill}}`,
    memo: [["Mouthfill", "Storing air in the mouth to equalise at depth."], ["Progressive", "Dry land then depth in steps."]],
    moniteur: ["When can I start working on the mouthfill?", "Which dry-land exercise do you recommend?"],
    quiz: [
      ["What is the mouthfill for?", ["To equalise when the lungs no longer supply enough air", "To inflate the mask on the spot in this particular case", "To replace the weight", "To clear fog"], "A reserve of air in the mouth allows equalising at great depth."],
      ["The mouthfill is worked on…", ["on dry land then at gradually increasing depth", "straight at 40 m on the spot", "with no supervision", "alone at sea"], "Always in steps and with an instructor."],
      ["Why are the lungs no longer enough around 35 m?", ["Their volume is greatly reduced by the pressure", "They empty through the nose on the spot", "They fill with water", "They expand"], "Little volume, little air available."],
      ["A deep freediver is above all…", ["technical and careful", "eager to break records", "independent of their team", "free of safety rules"], "Depth demands rigour and caution."],
      ["Which dry-land reflex prepares the mouthfill?", ["Feeling the air pocket in the mouth while staying relaxed", "Breathing very fast", "Blocking the ears", "Pinching the nose very hard on the spot in this particular case"], "You learn glottis control without pressure."],
      ["If the movement is difficult at 10 m, you…", ["stay at shallow depth until it is easy", "go deeper to get used to it on the spot in this particular case", "stop the buddy system", "change line"], "You add depth only once the movement is mastered."],
      ["What does the mouthfill “reserve” contain?", ["Air kept in the mouth and sent to the ears", "Air kept in the mask instead of the nose", "Salt water stored as weight", "CO₂ to delay the contraction"], "The mouthfill serves to equalise when the lungs no longer have enough air."],
      ["Who supervises the learning of the mouthfill?", ["A freediving instructor, with progression and safety", "A friend with no training or supervision", "A lone freediver in open water", "A scuba diver instead"], "Advanced technique: you learn with a supervisor."]
    ]
  });
  C.situEN("ap-situ-mouthfill", "Learning the mouthfill in steps", "Two freedivers · 15 m line · instructor", null, [
    ["On dry land", "Camille first learns, seated, with her instructor, to store air in the mouth while staying relaxed."],
    ["At 5 m", "She tests the movement at shallow depth: the equalising goes through without difficulty."],
    ["At 10 m", "The movement is easy: she goes a few metres deeper, always under her instructor's eye."]
  ], ["Mouthfill: advanced, supervised technique.", "Dry land then steps.", "You add depth only with an easy movement."]);
  C.situEN("ap-sx-mouthfill", "The mouthfill in steps", "Two freedivers and an instructor · 15 m line", null, [
    ["On dry land", "Eva learns to store a small air pocket in the mouth, seated, without tension."],
    ["At 5 m", "She tests the movement at 5 m then at 10 m, under the instructor's eye."],
    ["A doubt", "At 10 m, she feels herself tensing up: she goes up and talks about it."],
    ["Decision", "The instructor advises her to stay at shallow depth until the movement is easy."]
  ], ["Mouthfill: advanced technique.", "Stay shallow while it is difficult.", "Always supervised."]);

  T("ap-mental", {
    title: "Mental preparation and fear", sub: "Relaxation, visualisation, saying “no”",
    essentiel: V + `
<p>Fear, stress and the pressure to “do well” consume oxygen. A deep freediver <b>prepares mentally</b> as much as physically.</p>
<ul><li><b>Relaxation</b>: calm breathing, progressive release.</li><li><b>Visualisation</b>: you “see” the descent, the plate and the ascent before going.</li><li><b>Fear</b>: you listen to it, you do not deny it; a strong fear justifies stopping.</li><li><b>Confidence</b>: it comes from preparation and from the buddy.</li></ul>
{{situ:ap-situ-mental}}`,
    approfondir: `
<h3>The pre-breath-hold routine</h3>
<p>A fixed routine helps: breathe, relax shoulders and jaw, recall the plan, commit. The same sequence every time reassures.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Before descending, Camille closes her eyes, mentally goes through every metre of the line, spots where she will equalise, the plate, the ascent. She feels prepared and relaxed.</div>
<h3>Accepting to cancel</h3>
<p>A feeling of unease, a bad night, a doubt: “not today” is the decision of a good freediver, not a failure.</p>
<h3>Stress consumes oxygen</h3>
<p>A racing heart and tense muscles <b>consume more oxygen</b>: a calm 2 min breath-hold can become borderline in 1 min if you are tense. Relaxation is not a comfort, it is <b>safety</b>.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Nina arrives late, in a hurry. Her first breath-hold is short and painful. She takes 5 minutes of calm breathing, relaxes her neck and jaw: the next one lasts almost twice as long, with fewer contractions.</div>
<h3>A routine that reassures</h3>
<p>An identical routine before every breath-hold (breathing, release, visualising the route, sign to the buddy) gives landmarks and lowers anxiety. Fear of the dark depths or of the descent is worked on <b>in small steps</b>, with the buddy.</p>
<h3>Frequent mistakes</h3>
<ul><li>Forcing yourself to dive despite a strong fear.</li><li>Hiding your stress from the buddy.</li><li>Visualising only the performance and forgetting safety.</li></ul>
<h3>Common mistakes</h3>
<ul><li>Denying your fear.</li><li>Descending to prove you can.</li><li>Having no routine.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>Write your pre-breath-hold routine in 5 steps and rehearse it on dry land.</div>
<h3>Before moving on</h3>
<ul><li>☐ I have a routine.</li><li>☐ I visualise the descent.</li><li>☐ I accept to cancel.</li></ul>{{situ:ap-sx-mental}}`,
    memo: [["Visualise", "Imagine the descent before doing it."], ["Cancel", "A good freediver knows how to say “not today”."]],
    moniteur: ["Which mental routine do you recommend?", "How do I manage the fear of depth?"],
    quiz: [
      ["Why is stress a problem in freediving?", ["It consumes oxygen", "It makes you float higher", "It makes the line heavier", "It heats the water"], "A tense body consumes more oxygen."],
      ["What is visualisation for?", ["Preparing the descent mentally", "Replacing physical training", "Avoiding supervision", "Inflating the lungs"], "You rehearse every step mentally."],
      ["A strong fear before the descent: you…", ["listen to it and accept to stop", "deny it and go down on the spot", "descend faster", "dive alone"], "Fear is information, not weakness."],
      ["What does “not today” mean?", ["A decision of caution", "A failure", "A fault at the time", "An oversight"], "Cancelling is a good decision."],
      ["Why is a fixed routine useful?", ["It reassures and automates the preparation", "It lengthens the session on the spot", "It warms the water", "It replaces the weight"], "The same sequence calms the mind."],
      ["Where does a deep freediver's confidence come from?", ["From preparation and from the buddy", "From chance", "From a single performance", "From a rescue cylinder"], "Confidence is built through preparation."],
      ["Why is a tense breath-hold shorter than a relaxed one?", ["Stress and muscle tension consume more oxygen", "Tension makes the weight rise", "Relaxation increases lung volume", "Stress suppresses contractions"], "A tense body burns more oxygen: relaxing lengthens the time safely."],
      ["What do you do about a strong fear before a descent?", ["Progress in small steps and talk to the buddy", "Dive faster to get past it", "Hide it so as not to worry the group", "Increase the weight on the belt"], "Fear is worked on with progressiveness and communication, never by forcing yourself."]
    ]
  });
  C.situEN("ap-situ-mental", "Visualising before descending", "Two freedivers · boat · 40 m line", null, [
    ["On the boat", "Camille closes her eyes and visualises the whole descent: ears, plate, ascent."],
    ["A doubt", "She feels an unusual tension and talks about it frankly with Sacha."],
    ["Decision", "They decide to postpone the deep descent and do some gentle work at shallow depth."]
  ], ["Relaxation and visualisation.", "Listen to your fear.", "Know how to say “not today”."]);
  C.situEN("ap-sx-mental", "Managing apprehension", "A freediver and their buddy · boat", null, [
    ["Before the breath-hold", "Ava visualises the descent: ears, plate, ascent. She breathes calmly."],
    ["The fear", "A tension rises in her chest. She talks about it with her buddy instead of hiding it."],
    ["Routine", "She does her breathing routine and relaxes her shoulders: the tension eases."],
    ["Decision", "She makes a mid-depth descent, serene, and puts the depth off until later."]
  ], ["Visualise and breathe.", "Talk about your fear.", "Choose caution."]);

  T("ap-secu-profonde", {
    title: "Deep safety", sub: "Roles, delay, meeting",
    essentiel: V + `
<p>At 40 m, safety is <b>organised</b>. Everyone has a precise role:</p>
<ul><li><b>Freediver</b>: dives according to the plan.</li><li><b>Deep safety</b>: descends to meet at an agreed depth.</li><li><b>Surface</b>: watches line and time, raises the alarm.</li><li><b>Supervisor</b>: decides, cancels, triggers the emergency plan.</li></ul>
<p>You agree in advance on the <b>maximum time</b>, the <b>delay signal</b> and the <b>meeting depth</b>.</p>
${S}{{situ:ap-situ-secu-profonde}}`,
    approfondir: `
<figure data-diagram="ap-plan"></figure>
<h3>If the freediver is late</h3>
<p>As soon as the planned time is exceeded by a few seconds, safety descends. The surface prepares the oxygen. On arrival, the surface protocol and the RIFAA gestures are applied.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Camille must come up in 2 min 10. At 2 min 25 she is not there: Sacha descends along the line, meets her at 18 m, accompanies her; at the surface, she gives a clear OK.</div>
<h3>After the session</h3>
<p>Debrief: time, sensations, difficulties, decisions. You note what went well and what you change next time.</p>
<h3>Precise roles</h3>
<p>A deep session rests on <b>three clear roles</b>: the freediver, the surface safety (who watches the line and the time) and, as needed, a deep safety. Everyone knows the signals and the <b>maximum delay tolerated</b> before intervening.</p>
<figure data-diagram="ap-plan"></figure>
<div class="callout ex"><span class="eyebrow">Example</span>The plan provides a 2 min 30 breath-hold to 35 m. At 3 min, the freediver has not come back: the deep safety descends without waiting and the surface safety prepares the alert.</div>
<h3>Frequent mistakes</h3>
<ul><li>Improvising the roles on site.</li><li>Waiting a long time before intervening.</li><li>Diving with a safety who has never practised the ascent.</li></ul>
<h3>Common mistakes</h3>
<ul><li>Not defining a delay signal.</li><li>Waiting too long before acting.</li><li>Not sharing out the roles.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>Write the roles for a session of four and the scenario of a 15-second delay.</div>
<h3>Before moving on</h3>
<ul><li>☐ The roles are clear.</li><li>☐ The delay signal is known.</li><li>☐ The debrief is planned.</li></ul>{{situ:ap-sx-secu-profonde}}`,
    memo: [["Delay", "You act within a few seconds of the planned time."], ["Meeting", "Depth agreed before the session."]],
    moniteur: ["Which roles do we take today?", "What is our maximum time and our delay signal?"],
    quiz: [
      ["When does safety descend in case of delay?", ["As soon as the planned time is exceeded by a few seconds", "After ten minutes of waiting on the spot in this particular case", "When the freediver calls", "On the audience's signal"], "Every second counts: you act fast."],
      ["What does the surface prepare meanwhile?", ["The oxygen and the rescue equipment", "A meal", "The weight", "A new plan on the spot"], "You anticipate the care."],
      ["Who decides if the deep session is cancelled?", ["The session supervisor", "The audience", "The freediver alone", "The first to arrive"], "One voice decides, to avoid hesitation."],
      ["Why agree on a meeting depth?", ["So that safety knows where to intervene", "To save weight", "To change line", "To count metres on the spot"], "Everyone knows where and when to meet."],
      ["What do you do on arrival at the surface after a delay?", ["Surface protocol, then RIFAA gestures if needed", "Nothing more", "A new descent", "Back to port without saying anything on the spot"], "You apply the protocol and keep watching."],
      ["What do you do during the end-of-session debrief?", ["Adjust the following session", "Name a culprit", "Forget the incident", "Shorten the session"], "You learn from every session."],
      ["What do you do if the freediver exceeds the planned delay?", ["Safety intervenes according to the plan, without waiting", "You wait ten minutes to see", "You remove the line so it does not tangle", "You announce the result on their return"], "The maximum delay is set in advance: you act as soon as it is reached."],
      ["Why define the roles before the session?", ["So that everyone knows what to do in case of an incident", "To share the equipment fairly", "To choose the discipline of the day", "To determine the winner"], "An incident leaves no time to improvise."]
    ]
  });
  C.situEN("ap-situ-secu-profonde", "A late ascent", "Team of four · boat · 40 m line", null, [
    ["Briefing", "The supervisor announces the plan: maximum time 2 min 10, safety at 18 m, surface times."],
    ["At the bottom", "Camille reaches the plate at 40 m and starts her ascent."],
    ["Delay", "At 2 min 25, Camille is not there: Sacha descends, meets her at 18 m and accompanies her to the surface."],
    ["At the surface", "Camille gives a clear OK and says “I'm fine”; the team applies the protocol and notes the incident at the debrief."]
  ], ["Clear roles: freediver, safety, surface, supervisor.", "Delay: you act within seconds.", "Debrief after every session."]);
  C.situEN("ap-sx-secu-profonde", "A delay and a meeting", "Team of four · 30 m line", null, [
    ["Plan", "Maximum time: 2 min. Delay signal: 15 seconds. Meeting at 15 m."],
    ["At the bottom", "Léa reaches the plate at 30 m and starts her ascent."],
    ["Delay", "At 2 min 15, the surface gives the signal: safety descends and joins Léa at 15 m."],
    ["Surface", "Léa gives a clear OK. The team applies the protocol and notes the incident at the debrief."]
  ], ["Agreed delay signal.", "Meeting at a set depth.", "Protocol and debrief."]);

  C.over("cards", {
    "ap-c15": { f: "Pressure and volume at 40 m?", b: "5 bar, lung volume divided by 5." },
    "ap-c16": { f: "Role of the safety freediver?", b: "Descend to meet the freediver, at an agreed depth." },
    "ap-c32": { f: "Mouthfill?", b: "Air stored in the mouth to equalise at great depth." },
    "ap-c33": { f: "A good freediver knows how to say…?", b: "“Not today”." },
    "ap-c34": { f: "Late ascent?", b: "Safety descends as soon as a few seconds late." }
  });
  C.over("glossary", {
    "ap-securite": { t: "Safety freediver", d: "Trained freediver who descends to meet the freediver on the ascent, at an agreed depth." },
    "ap-mouthf": { t: "Mouthfill", d: "Advanced technique: storing air in the mouth to equalise the ears at great depth." },
    "ap-taravana": { t: "Taravana", d: "Decompression accident seen in breath-hold divers repeating deep descents without enough rest." }
  });
})();
