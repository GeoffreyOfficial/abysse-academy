/* Abysse Academy · EN content · freediving · RIFAA world (ap-rifaa). Same ids as content/fr/apnee/. */
(function () {
  "use strict";
  const C = AA.content, { V } = C.apneeEN;
  const V2 = V + `<div class="callout check"><span class="eyebrow">Your training first</span>These moves follow public first-aid recommendations. Your RIFAA training and your instructor take precedence: have them validated.</div>`;
  const T = (id, x) => C.trans(id, x);

  T("ap-rifaa-syncope", {
    title: "Reacting to a blackout", sub: "Get out, clear the airway, BTT, ventilate",
    essentiel: V2 + `
<p>A blackout in freediving is an <b>immediate emergency</b>: the victim is often face down in the water, unresponsive. Every second counts, but <b>without putting yourself in danger</b>.</p>
<h3>The moves in order</h3>
<ol><li><b>Get the face out of the water</b> and hold the head: mouth and nose out of the water.</li><li><b>Remove the mask</b> and clear the face.</li><li><b>BTT</b>: blow (<i>blow</i>) on the face, tap (<i>tap</i>) the cheeks, talk (<i>talk</i>) loudly to get a reaction.</li><li>If no quick recovery: <b>raise the alarm</b> and <b>ventilate</b> (rescue breaths) until breathing resumes.</li><li>As soon as possible, <b>get out of the water</b> and give oxygen.</li></ol>
<div class="callout ex"><span class="eyebrow">Often</span>After a BTT and a few seconds of air, many freedivers regain consciousness. But you <b>raise the alarm and keep watching anyway</b>.</div>{{situ:ap-situ-rifaa-syncope}}`,
    approfondir: `
<h3>In the water or at the edge?</h3>
<p>If the victim is not breathing, you ventilate <b>as soon as possible</b>, even in the water if you can do it safely, otherwise you bring them to the edge or boat.</p>
<h3>Why ventilate?</h3>
<p>The problem is the <b>lack of oxygen</b>, not a cardiac arrest to begin with. Giving air back early prevents the heart from stopping.</p>
<figure data-diagram="ap-btt"></figure>
<figure data-diagram="ap-secours"></figure>
<h3>In the water: details that matter</h3>
<ul><li>Position yourself <b>behind or beside</b> the victim, hold them at the surface, face out of the water.</li><li>Remove the mask <b>without letting go of the head</b>.</li><li>Check breathing for about ten seconds, by looking, listening, feeling.</li></ul>
<div class="callout ex"><span class="eyebrow">Example</span>Léo loses consciousness at the surface. Inès turns him face up, removes his mask, blows on his face and taps his cheeks. Léo breathes in, coughs, opens his eyes. She keeps holding him, has the alarm raised, then brings him to the edge.</div>
<h3>If the victim is not breathing</h3>
<p>You raise the alarm and ventilate (according to your training: initial rescue breaths then a regular rhythm). As soon as possible: out of the water, oxygen, resuscitation if cardiac arrest, defibrillator nearby.</p>
<h3>Common mistakes</h3>
<ul><li>Leaving the victim face down.</li><li>Forgetting to remove the mask.</li><li>Not raising the alarm after a quick recovery.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>In pairs in a pool, act out the sequence: face out of the water, mask, BTT, alarm, ventilation. Time it.</div>
<h3>Before moving on</h3>
<ul><li>☐ I know the order of the moves.</li><li>☐ I know what BTT means.</li><li>☐ I raise the alarm even after recovery.</li></ul>{{situ:ap-sx-rifaa-syncope}}`,
    memo: [["BTT", "Blow, Tap, Talk: blow, tap, talk."], ["Airway", "Face out of the water, mask removed."], ["Ventilate", "If no breathing: rescue breaths, raise the alarm."]],
    moniteur: ["Which in-water ventilation protocol do we apply here?", "How do we train for the BTT?"],
    quiz: [
      ["First action facing a blackout in freediving?", ["Get the face out of the water", "Wait for them to wake up", "Remove their weights last", "Call without moving"], "You free the airway first: face out of the water."],
      ["What does BTT stand for?", ["Blow, Tap, Talk", "Breathe, Test, Time", "Bring, Tow, Tell", "Bag, Tube, Tank"], "Blow on the face, tap the cheeks, talk loudly."],
      ["Why do you remove the mask?", ["To clear the face and mouth", "To keep it with you on the way back", "To clean it", "To lighten it"], "You clear the face to check breathing and ventilate."],
      ["If the victim does not breathe despite the BTT, you…", ["wait two minutes", "raise the alarm and ventilate", "let them float", "give them a drink"], "Without breathing, you raise the alarm and ventilate without waiting."],
      ["Why ventilate early?", ["Lack of oxygen is the cause: giving it back prevents cardiac arrest", "To warm them faster than with a survival blanket", "To wake them by shaking", "To save oxygen"], "Blackout comes from lack of oxygen: giving air back protects the heart."],
      ["After a quick recovery, you…", ["let the freediver dive again", "raise the alarm anyway and keep watching", "say nothing", "send them home swimming alone"], "Even after recovery, you raise the alarm and watch: complications can appear."],
      ["To remove a victim’s mask, you…", ["hold their head at the surface before removing it", "remove it leaving their head free at that moment", "leave it in place to protect them", "remove it only after the alarm"], "You keep the face out of the water throughout the move."],
      ["How long does the breathing check (look, listen, feel) last?", ["about ten seconds", "one second", "a whole minute", "thirty minutes"], "About ten seconds is enough to decide."],
      ["Why tap the cheeks in the BTT?", ["To stimulate the victim and get a reaction", "To warm them", "To clear water from the mouth at that moment", "To clear the mask"], "Tapping and voice aim to wake the victim."]
    ]
  });
  C.situEN("ap-situ-rifaa-syncope", "An inert freediver at the surface", "Team of three · buoy · calm sea", null, [
    ["Spotting", "Léo comes up and slumps, face in the water, unresponsive. Inès rushes in, without putting herself in danger."],
    ["Airway", "She gets his face out of the water, removes the mask and clears his mouth and nose."],
    ["BTT", "She blows on his face, taps his cheeks and talks loudly: Léo opens his eyes and breathes."],
    ["Alarm and monitoring", "Inès still has the alarm raised, reaches the edge and gives oxygen, watching his breathing."]
  ], ["Face out of the water, mask removed.", "BTT: blow, tap, talk.", "Raise the alarm and ventilate if no breathing."]);
  C.situEN("ap-sx-rifaa-syncope", "Blackout 1 m from the buoy", "Three freedivers · calm sea · surface buoy", null, [
    ["The alert", "Éva surfaces and slumps face in the water. Karim grabs her from behind."],
    ["Airway", "He gets her face out of the water, removes the mask and clears the mouth."],
    ["BTT", "Blow on the face, tap the cheeks, talk loudly: Éva opens her eyes, coughs and breathes."],
    ["Next", "Karim has the alarm raised, brings Éva to the edge and asks for oxygen: she is monitored, not put back in the water."]
  ], ["Airway first.", "BTT in three moves.", "Raise the alarm even after recovery."]);

  T("ap-rifaa-bilan", {
    title: "Alert, oxygen and assessment", sub: "Alert message, oxygen, monitoring",
    essentiel: V2 + `
<h3>Raising the alarm</h3>
<p>A clear alert message: <b>who</b> is calling, <b>where</b> (position of the boat or site), <b>what</b> (blackout in freediving), <b>condition</b> of the victim, <b>moves already done</b>. At sea: <b>VHF channel 16</b> or <b>196</b>; on land: <b>15</b> or <b>112</b>.</p>
<h3>Oxygen</h3>
<p>You give oxygen <b>as soon as possible</b>, even if the victim feels fine: a lack of oxygen has lasted. You note the start time.</p>
<h3>The assessment</h3>
<ul><li>Do they respond? Are they breathing normally?</li><li>What happened: breath-hold, depth, duration, time of the blackout.</li><li>Keep them <b>warm</b>, calm, <b>half-seated or lying</b> depending on their condition.</li></ul>{{situ:ap-situ-rifaa-bilan}}`,
    approfondir: `
<h3>Why keep the victim under observation?</h3>
<p>After a blackout in freediving, complications may appear later (lung, heart). You do not go back in the water the same day without medical advice.</p>
<h3>Equipment</h3>
<p>Rescue equipment (oxygen, survival blanket, kit) must be accessible and checked before the session.</p>
<h3>The alert message, word for word</h3>
<ol><li><b>Who</b> is calling and from where: boat or site name, position, call-back number.</li><li><b>What</b>: blackout in freediving, number of victims.</li><li><b>Condition</b>: conscious or not, breathing or not.</li><li><b>Moves done</b>: BTT, ventilation, oxygen since what time.</li><li>Parameters: depth, duration, number of breath-holds.</li></ol>
<div class="callout ex"><span class="eyebrow">Example</span>“This is the boat Alizé, off the East point, call-back on 06… A 35-year-old freediver had a blackout at the surface after a 25 m dive. He has been conscious for 2 minutes, is breathing, and has been on oxygen since 2:10 pm.”</div>
<h3>The written assessment</h3>
<p>You note: the time, the length of the breath-hold, the signs (cough, pink sputum, dizziness), the moves performed. This assessment is handed to the rescuers.</p>
<h3>Common mistakes</h3>
<ul><li>Hanging up before the rescuers.</li><li>Giving an incomplete message.</li><li>Forgetting to note the oxygen time.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>Write a complete alert message for a blackout at 25 m, in 6 lines at most.</div>
<h3>Before moving on</h3>
<ul><li>☐ My message says who, where, what, condition, moves done.</li><li>☐ I note the oxygen time.</li><li>☐ I hand the assessment to the rescuers.</li></ul>{{situ:ap-sx-rifaa-bilan}}`,
    memo: [["Alert", "Who, where, what, condition, moves done."], ["Oxygen", "As soon as possible, note the time."], ["Monitoring", "Warm, calm, not put back in the water."]],
    moniteur: ["Where is the rescue equipment on this site?", "Who raises the alarm and who does the assessment in the team?"],
    quiz: [
      ["At sea, to raise the alarm, you use…", ["VHF channel 16 or 196", "a bottle thrown into the sea", "a message to a friend", "a call to the club the next day"], "At sea: VHF channel 16 (CROSS) or 196."],
      ["In an alert message, you state…", ["the colour of the weights", "the position and the victim’s condition", "the freediver’s record", "the instructor’s name only"], "Position and the victim’s condition are essential to the rescuers."],
      ["When do you give oxygen?", ["As soon as possible", "After arriving at hospital", "If they ask for it at the edge", "After an hour’s wait"], "As soon as possible, even if they feel fine."],
      ["Why note the time oxygen was started for the victim?", ["To guide the rescuers and the doctor", "To fill the club’s logbook", "For the club’s schedule", "To decide the next time slot"], "The length of oxygen therapy helps the rest of the care."],
      ["After a blackout in freediving, the victim…", ["can dive again after a hot coffee", "stays under observation and does not dive again that day", "drinks alcohol to recover", "must swim to warm up"], "You watch them, warm, with no return to the water without medical advice."],
      ["Which element of the alert message helps prepare care?", ["Moves already done, such as oxygen since a given time", "Next month’s weather on land", "The mask maker’s name", "The place of the next course"], "Moves already done and their time guide the doctor."],
      ["Which information is useful in the alert message for a blackout in freediving?", ["Depth and duration of the last breath-hold", "The brand of the wetsuit", "The number of sessions this season at that moment", "The weight maker’s name"], "These parameters help the doctor understand the accident."],
      ["What is the written assessment for?", ["To pass times, signs and moves on to the rescuers", "To fill the club logbook only at that moment", "To decide a new session", "To calculate the weighting"], "It keeps a record of what was done and observed."],
      ["Who hangs up first at the end of an emergency call?", ["The rescuers", "The caller", "Nobody hangs up", "The oldest witness"], "You wait to be released by the rescuers."]
    ]
  });
  C.situEN("ap-situ-rifaa-bilan", "Raising the alarm after a blackout", "Team of three · boat · VHF on board", null, [
    ["Alert", "While Inès treats Léo, Sacha calls on VHF channel 16 and gives the position, Léo’s condition and the moves already done."],
    ["Oxygen", "Inès puts Léo on oxygen, notes the time and keeps the mask in place."],
    ["Monitoring", "Léo is kept warm and calm, his breathing is monitored while waiting for the rescuers."]
  ], ["Alert: who, where, what, condition, moves done.", "Oxygen as soon as possible, note the time.", "Monitoring warm, no return to the water."]);
  C.situEN("ap-sx-rifaa-bilan", "A call that really helps", "Two rescuers · boat · VHF", null, [
    ["The message", "Noé calls the CROSS on channel 16: boat Alizé, position, blackout in freediving, victim conscious for 2 minutes."],
    ["Details", "He gives the moves done: BTT, oxygen since 2:10 pm, normal breathing."],
    ["Listening", "He does not hang up until the rescuers have understood everything and ask him to stay on the line."],
    ["Written assessment", "While waiting, Lisa notes the oxygen time, the length of the breath-hold and the signs observed."]
  ], ["Message: who, where, what, condition, moves.", "Do not hang up before the rescuers.", "Written assessment handed to the rescuers."]);

  T("ap-rifaa-accidents", {
    title: "Other freediving accidents", sub: "Lung barotrauma, oedema, drowning, cold",
    essentiel: V2 + `
<p>Blackout is not the only accident. The rescuers also recognise:</p>
<div class="tbl"><table><tr><th>Accident</th><th>Signs</th><th>Action</th></tr>
<tr><td>Lung barotrauma</td><td>Cough, pink sputum, breathing discomfort after a deep descent</td><td>Oxygen, alarm, rest</td></tr>
<tr><td>Immersion pulmonary oedema</td><td>Breathlessness, cough, pink sputum</td><td>Get out of the water, oxygen, alarm</td></tr>
<tr><td>Drowning</td><td>Water inhaled, distress</td><td>Get out, ventilate, raise the alarm</td></tr>
<tr><td>Hypothermia</td><td>Shivering, confusion</td><td>Get out, warm up, monitor</td></tr></table></div>
<div class="callout trap"><span class="eyebrow">Rule</span>A freediver who coughs up blood or has difficulty breathing after a breath-hold <b>stops the session</b> and is assessed by a doctor.</div>{{situ:ap-situ-rifaa-accidents}}`,
    approfondir: `
<h3>Desaturation accident?</h3>
<p>Very deep, repeated breath-holds with little rest can cause a decompression accident (“taravana”). Signs: dizziness, vision or speech problems. Oxygen and alarm, as in scuba.</p>
<h3>Cold</h3>
<p>Shivering, blue lips, confusion: hypothermia. You get the victim out of the water, dry them, cover them (survival blanket), warm them gradually. You avoid a sudden hot shower.</p>
<div class="callout ex"><span class="eyebrow">Example</span>After a long session in a lake, Sacha trembles and answers poorly. Inès gets him out of the water, dries him, covers him and warns the rescuers: hypothermia can worsen even after leaving the water.</div>
<h3>Drowning and inhalation</h3>
<p>A victim who has inhaled water coughs, sometimes with no apparent seriousness. They must be <b>monitored</b> and seen by a doctor, even if they feel better: their condition can deteriorate in the following hours.</p>
<h3>Immersion pulmonary oedema</h3>
<p>Abnormal breathlessness, cough, sometimes pink sputum, during or just after immersion. You get out of the water, place them half-seated, oxygen, alarm.</p>
<h3>Common mistakes</h3>
<ul><li>Underestimating pink sputum.</li><li>Diving again after a malaise.</li><li>Warming a victim up brutally.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>Make a signs / action table for: barotrauma, immersion oedema, drowning, hypothermia.</div>
<h3>Before moving on</h3>
<ul><li>☐ I can recognise each accident.</li><li>☐ I know the action to take.</li><li>☐ I put nobody back in the water too early.</li></ul>{{situ:ap-sx-rifaa-accidents}}`,
    memo: [["Pink sputum", "Stop the session, oxygen, doctor."], ["Drowning", "Get out, ventilate, raise the alarm."], ["Cold", "Get out, warm up."]],
    moniteur: ["Which signs make me stop the session?", "What do we do after an immersion oedema?"],
    quiz: [
      ["You see your buddy cough and spit pink after a breath-hold: you…", ["stop the session, raise the alarm, oxygen on the way", "carry on the session to warm up more", "drink hot water", "do a shorter breath-hold"], "These signs suggest lung damage: stop, oxygen, doctor."],
      ["Hypothermia is treated by…", ["getting out of the water and warming up", "diving deeper to warm up", "doing a long breath-hold", "drinking cold"], "You get the victim out of the water, warm them and monitor them."],
      ["For a drowning, you…", ["get out, ventilate and raise the alarm", "wait", "massage the belly", "give a drink"], "You get the victim out, ventilate and raise the alarm."],
      ["Taravana stands for…", ["a decompression accident from very deep repeated breath-holds", "a type of long fin designed for depth", "a wetsuit", "a descent line"], "Repeated deep breath-holds without enough rest can cause a decompression accident."],
      ["Which sign makes you suspect a lung problem?", ["Pink sputum", "A fogged mask", "Weights too light", "A tangled line"], "Pink sputum signals lung bleeding."],
      ["Before going back in the water after a lung incident, you…", ["wait for a doctor’s opinion", "resume the next day without advice", "do a breath test alone", "dive deeper to check"], "Medical advice is required before any return."],
      ["Why do you monitor a victim who inhaled water, even if they feel better?", ["Their condition can deteriorate in the following hours", "To put them back in the water faster", "Because they must lie still", "To make them drink something hot"], "Inhalation can damage the lungs with a delay."],
      ["Facing hypothermia, you avoid…", ["a sudden hot shower", "the survival blanket", "drying the victim", "raising the alarm"], "Warming must be gradual."],
      ["For an immersion pulmonary oedema, you place the victim…", ["half-seated", "face down", "standing", "head down"], "Half-seated makes breathing easier."]
    ]
  });
  C.situEN("ap-situ-rifaa-accidents", "Pink sputum after a descent", "Two freedivers · quay · deep session", null, [
    ["A worrying sign", "After a deep descent, Sacha coughs and spits a little pink. Inès stops the session at once."],
    ["Action", "She settles him somewhere calm, puts on oxygen, notes the time and alerts the rescuers."],
    ["Medical advice", "Sacha is assessed by a doctor before any return to the water: he does not dive again that day."]
  ], ["Pink sputum: stop, oxygen, alarm.", "Drowning: get out, ventilate, raise the alarm.", "No return without medical advice."]);
  C.situEN("ap-sx-rifaa-accidents", "Hypothermia after a long session", "Two freedivers · lake · end of session", null, [
    ["Sign", "Ali leaves the water shivering, answers slowly and has blue lips."],
    ["Care", "Chloé dries him, covers him with a survival blanket and gives him a hot drink."],
    ["Monitoring", "She monitors his consciousness and breathing, and alerts the rescuers if his condition worsens."],
    ["Calm return", "Ali warms up gradually and does not go back in the water."]
  ], ["Hypothermia: get out, dry off, cover up.", "Hot drink, monitoring.", "No return to the water."]);

  T("ap-rifaa-materiel", {
    title: "Rescue equipment", sub: "Oxygen, bag-valve mask, blanket, kit, means of alert",
    essentiel: V2 + `
<p>A safe freediving session plans <b>rescue equipment that is ready to use</b> and <b>known to everyone</b>.</p>
<div class="tbl"><table><tr><th>Equipment</th><th>Use</th></tr>
<tr><td>Oxygen cylinder + mask</td><td>Normobaric oxygen as soon as possible</td></tr>
<tr><td>Bag-valve mask</td><td>Ventilate a victim who is not breathing</td></tr>
<tr><td>Survival blanket</td><td>Prevent cooling</td></tr>
<tr><td>First-aid kit</td><td>Everyday care</td></tr>
<tr><td>VHF, phone</td><td>Alert the rescue services</td></tr>
<tr><td>Defibrillator</td><td>If cardiac arrest, nearby</td></tr></table></div>
<p>You check <b>before the session</b>: cylinder pressure, state of the mask, access.</p>{{situ:ap-situ-rifaa-materiel}}`,
    approfondir: `
<figure data-diagram="ap-secours"></figure>
<h3>Oxygen autonomy</h3>
<p>A 5 L cylinder at 200 bar holds about 1,000 L of oxygen. At 15 L/min: about 66 minutes. With a less full cylinder, the duration drops: you calculate beforehand.</p>
<div class="callout ex"><span class="eyebrow">Example</span>5 L cylinder at 150 bar: 750 L. At 15 L/min, 750 ÷ 15 = 50 minutes. The leader decides to plan a second one for a long session.</div>
<h3>Equipment safety</h3>
<p>No grease, no flame, cylinder wedged. You store the rescue equipment in a place known to everyone and easy to reach.</p>
<h3>Common mistakes</h3>
<ul><li>Not checking the pressure.</li><li>Greasing oxygen equipment.</li><li>Not knowing where the equipment is.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>Calculate the autonomy of a 5 L cylinder at 120 bar at 15 L/min, then list the equipment to check before your next session.</div>
<h3>Before moving on</h3>
<ul><li>☐ I can calculate autonomy.</li><li>☐ I know where the equipment is.</li><li>☐ I check it before the session.</li></ul>{{situ:ap-sx-rifaa-materiel}}`,
    memo: [["Autonomy", "Volume (L) = size × pressure; divided by the flow."], ["Check", "Before every session."]],
    moniteur: ["Where is the rescue equipment on this site?", "Who checks it before the session?"],
    quiz: [
      ["A 5 L cylinder at 150 bar at 15 L/min lasts about…", ["50 min", "25 min", "100 min", "10 min"], "5 × 150 = 750 L; 750 ÷ 15 = 50 min."],
      ["When do you check the rescue equipment?", ["Before the session", "After the accident", "Once a year", "Never"], "It must be ready before you need it."],
      ["What is the bag-valve mask for?", ["To ventilate a victim who is not breathing", "To inflate the buoy", "To warm the victim at that moment", "To alert the rescuers"], "It lets you blow air into the victim."],
      ["Why no grease on oxygen equipment?", ["Risk of ignition on contact with oxygen", "It damages the mask", "It slows the flow", "It scares the fish at that moment"], "Oxygen and grease: risk of combustion."],
      ["What is the survival blanket for?", ["To limit the victim’s cooling", "To protect from the sun only at that moment", "To make things float", "To measure temperature"], "It keeps body heat."],
      ["What is the right reflex for oxygen in a long session?", ["Calculate autonomy and plan enough to last", "Count on a neighbour’s cylinder", "Bring only a small one", "Use it to inflate a buoy"], "You anticipate the duration before the session."]
    ]
  });
  C.situEN("ap-situ-rifaa-materiel", "Checking the equipment before the session", "Team of three · boat · scheduled session", null, [
    ["Before leaving", "Inès opens the oxygen cylinder and reads the gauge: 150 bar, the mask and bag are clean."],
    ["The calculation", "5 L × 150 bar = 750 L; at 15 L/min that gives 50 minutes: enough for a two-hour session with a second cylinder."],
    ["Storage", "The rescue equipment is stored within reach and everyone knows where it is."]
  ], ["Check pressure and accessories before the session.", "Autonomy = volume ÷ flow.", "Everyone knows where the equipment is."]);
  C.situEN("ap-sx-rifaa-materiel", "A check that changes everything", "Two rescuers · quay · rescue equipment", null, [
    ["Before the session", "Lou opens the oxygen cylinder and reads 110 bar: 5 × 110 = 550 litres."],
    ["Calculation", "At 15 litres per minute, 550 ÷ 15 ≈ 36 minutes: too short for a two-hour session."],
    ["Decision", "She has the cylinder refilled and plans a second reserve cylinder."],
    ["Storage", "The mask, bag and blanket are clean and stored within reach."]
  ], ["Check the pressure.", "Autonomy = volume ÷ flow.", "Plan a reserve."]);

  T("ap-rifaa-noyade", {
    title: "Drowning and resuscitation", sub: "Ventilations, compressions, defibrillator",
    essentiel: V2 + `
<p>An unconscious victim who is <b>not breathing</b> is in respiratory then cardiac arrest. In freediving, the cause is often <b>lack of oxygen</b>: you start by <b>ventilating</b>.</p>
<ol><li><b>Check</b> breathing for about ten seconds.</li><li><b>Raise the alarm</b> (or have it raised): 112, 15, VHF 16.</li><li><b>5 initial rescue breaths</b>, one about every 5 seconds.</li><li>No sign of life: <b>chest compressions</b> (30) and breaths (2), defibrillator as soon as possible.</li><li>Carry on until recovery or the rescuers arrive.</li></ol>{{situ:ap-situ-rifaa-noyade}}`,
    approfondir: `
<h3>Why start with rescue breaths?</h3>
<p>A drowning is a lack of oxygen: the heart only stops afterwards. Giving air back early gives the heart a chance to restart.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Léo is not breathing. Camille gives 5 breaths with the bag-valve mask, checks: no sign of life. She starts 30 compressions then 2 breaths, while Sacha fetches the defibrillator.</div>
<h3>After recovery</h3>
<p>Even if the victim breathes again, you put them in the recovery position or half-seated, on oxygen, and monitor them. They will be seen by a doctor.</p>
<h3>Common mistakes</h3>
<ul><li>Starting with compressions without ventilating.</li><li>Stopping the moves too early.</li><li>Forgetting the defibrillator.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>With a manikin, chain 5 breaths then 30 compressions and 2 breaths, under a trainer’s eye.</div>
<h3>Before moving on</h3>
<ul><li>☐ I know how to start by ventilating.</li><li>☐ I know the 30 and 2 cycle.</li><li>☐ I have the defibrillator fetched.</li></ul>{{situ:ap-sx-rifaa-noyade}}`,
    memo: [["5 breaths", "Start of resuscitation after drowning."], ["30 + 2", "30 compressions then 2 breaths."]],
    moniteur: ["Which exact protocol do we apply?", "Where is the defibrillator?"],
    quiz: [
      ["After a drowning, resuscitation starts with…", ["rescue breaths", "compressions only", "a two-minute wait", "a stomach wash"], "The cause is lack of oxygen: you ventilate first."],
      ["The rhythm of compressions and breaths is…", ["30 compressions then 2 breaths", "2 compressions then 30 breaths", "5 compressions then 5 breaths", "10 compressions only"], "The classic cycle is 30 and 2."],
      ["When do you use the defibrillator?", ["As soon as it is available, if no sign of life", "After hospital", "Before raising the alarm", "Only if the victim coughs at that moment"], "As early as possible for a victim in arrest."],
      ["Why 5 breaths before the compressions?", ["Lack of oxygen is the cause of the arrest", "To wet the victim", "To wake the victim at that moment", "To assess their weight"], "Giving air back early acts on the cause."],
      ["Who raises the alarm during resuscitation?", ["Another rescuer, so as not to interrupt the moves", "The rescuer who ventilates, stopping at that moment", "The victim", "Nobody"], "You share the roles."],
      ["After recovery, the victim stays…", ["monitored, on oxygen, seen by a doctor", "free to leave at that moment in this case", "immersed", "standing"], "Medical advice is essential."]
    ]
  });
  C.situEN("ap-situ-rifaa-noyade", "A victim who is not breathing", "Team of three · boat · defibrillator on board", null, [
    ["Finding", "Léo has been taken out of the water, he does not respond and does not breathe. Camille calls the rescuers and starts the moves."],
    ["Rescue breaths", "She gives five breaths with the bag-valve mask, one about every five seconds."],
    ["Compressions", "No sign of life: thirty compressions then two breaths; Sacha brings the defibrillator."],
    ["Recovery", "Léo breathes again. He is put in the recovery position, on oxygen, while waiting for the rescuers."]
  ], ["Drowning: ventilate first.", "30 compressions then 2 breaths.", "Defibrillator as soon as possible."]);
  C.situEN("ap-sx-rifaa-noyade", "Two-person resuscitation", "Two rescuers · boat · bag-valve mask", null, [
    ["Finding", "A victim comes out of the water, unconscious and not breathing. One rescuer calls the rescuers."],
    ["Rescue breaths", "The other gives five breaths with the bag-valve mask."],
    ["Cycle", "No sign of life: thirty compressions, two breaths. The defibrillator is brought."],
    ["Recovery", "The victim breathes: recovery position, oxygen, monitoring until the rescuers arrive."]
  ], ["Start by ventilating.", "30 compressions, 2 breaths.", "Defibrillator as soon as possible."]);

  T("ap-rifaa-remorquage", {
    title: "Towing and leaving the water", sub: "Bringing a victim back without endangering yourself",
    essentiel: V2 + `
<p>An unconscious victim must be brought <b>to the edge or the boat</b> to receive oxygen and care. You move <b>fast but without putting yourself in danger</b>.</p>
<ul><li><b>Hold</b>: from behind, one arm under the armpit or under the chin, face out of the water.</li><li><b>Swimming</b>: on your back, legs or fins, victim on you.</li><li><b>Weights</b>: drop yours and, if needed, the victim’s.</li><li><b>Call</b>: buoy, boat, help.</li><li><b>Exit</b>: with several people if possible, lying down, head protected.</li></ul>{{situ:ap-situ-rifaa-remorquage}}`,
    approfondir: `
<figure data-diagram="ap-secours"></figure>
<h3>Ventilating on the way</h3>
<p>If you are trained, you can give rescue breaths during the tow (mouth-to-mouth or bag) as long as the victim is not breathing. You avoid losing time: at the edge you chain the next moves.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Camille brings Léo back 30 m, keeping him on his back and giving him a breath every 5 fin kicks. Sacha prepares the oxygen and defibrillator at the edge.</div>
<h3>Protecting yourself</h3>
<p>You only enter the water with buoyancy: buoy, vest if needed. You do not exhaust yourself: you call for help rather than commit alone.</p>
<h3>Common mistakes</h3>
<ul><li>Entering the water without buoyancy.</li><li>Keeping your weights.</li><li>Leaving the victim’s face in the water.</li></ul>
<div class="callout ex"><span class="eyebrow">Your turn</span>In a pool, tow a buddy over 25 m keeping them on their back, face out of the water.</div>
<h3>Before moving on</h3>
<ul><li>☐ I drop my weights.</li><li>☐ I keep the airway free.</li><li>☐ I call for help.</li></ul>{{situ:ap-sx-rifaa-remorquage}}`,
    memo: [["On the back", "Tow the victim on you, face out of the water."], ["Weights", "Drop yours, then the victim’s."]],
    moniteur: ["Which hold do you use for towing?", "How do you get a victim out of a boat?"],
    quiz: [
      ["To tow a victim, you…", ["hold them on their back, face out of the water", "pull them by the feet", "leave them on their stomach at that moment", "hold them by one arm"], "Airway free throughout the trip."],
      ["Before towing, what do you do with the weights?", ["Drop yours, then the victim’s", "Keep them both at that moment", "Swap them", "Give them to the boat"], "Weights weigh you down and prevent floating."],
      ["Why call for help during the tow?", ["Not to exhaust yourself alone", "To fill a register", "To save oxygen", "To unstick the mask"], "You share the effort and prepare the next step."],
      ["Can you ventilate during the tow?", ["Yes, if trained", "No, it is forbidden", "Yes, but at the edge", "Yes, with a defibrillator"], "Depending on training, you give breaths during the trip."],
      ["On leaving the water, you lay the victim down…", ["protecting their head", "standing", "on their stomach", "shaking them"], "A careful exit so as not to make things worse."],
      ["Why enter the water with a buoy?", ["To keep buoyancy and not drown", "To warm the victim while swimming", "To warm the victim at that moment", "To count seconds"], "The rescuer must not become a victim."]
    ]
  });
  C.situEN("ap-situ-rifaa-remorquage", "Bringing back an unconscious freediver", "Team of three · calm sea · boat 30 m away", null, [
    ["The call", "Léo has blacked out: Camille drops her weights, grabs the buoy and swims to him."],
    ["The hold", "She puts him on his back, face out of the water, and starts the tow with her fins."],
    ["On the way", "She gives a breath every five fin kicks, while Sacha prepares the oxygen at the edge."],
    ["At the boat", "Léo is lifted out by several people, lying down, head protected; oxygen starts at once."]
  ], ["On the back, face out of the water.", "Drop the weights.", "Call for help."]);
  C.situEN("ap-sx-rifaa-remorquage", "Towing over 40 metres", "Two rescuers · calm sea · boat 40 m away", null, [
    ["The call", "A freediver is unconscious 40 m from the boat. Dan drops his weights and takes the buoy."],
    ["The hold", "He takes her from behind, puts her on her back, face out of the water, and fins."],
    ["On the way", "He gives a breath every five fin kicks, while Mia prepares the oxygen."],
    ["Exit", "With several people, they lift her out of the water, lying down, head protected. Oxygen starts."]
  ], ["Drop the weights.", "On the back, face out of the water.", "Exit with several people."]);

  C.over("cards", {
    "ap-c10": { f: "BTT?", b: "Blow, Tap, Talk: blow on the face, tap, talk loudly." },
    "ap-c11": { f: "Alert message?", b: "Who, where, what, victim’s condition, moves already done." },
    "ap-c12": { f: "Pink sputum after a breath-hold?", b: "Stop the session, oxygen, alarm, doctor." },
    "ap-c26": { f: "Oxygen autonomy?", b: "Size × pressure ÷ flow." },
    "ap-c27": { f: "Drowning: where do you start?", b: "With rescue breaths: the cause is lack of oxygen." },
    "ap-c28": { f: "Towing?", b: "On the back, face out of the water, weights dropped." }
  });
  C.over("glossary", {
    "ap-btt": { t: "BTT", d: "Blow, Tap, Talk: blow on the face, tap the cheeks, talk loudly. The first reflex facing a blackout in freediving." },
    "ap-plsap": { t: "Recovery position (PLS)", d: "Position for an unconscious victim who is breathing: on the side, airway free." },
    "ap-rifaa": { t: "RIFAA", d: "Reactions and intervention facing a freediving accident: the freediving rescue qualification, the equivalent of RIFAP in scuba." }
  });
})();
