/* Abysse Academy · EN content · additions to the E2 (instructor) courses (C.transAdd, same ids as the French audit). */
(function () {
const T = AA.content.transAdd;
const VALIDATE = `<div class="callout"><span class="eyebrow">To validate</span>The figures, ages, group sizes and privileges quoted here are indicative: have them validated by an instructor or your trainer against the FFESSM texts and the Sports Code in force.</div>`;
T("e2-role", {
  essentiel: `
<h3>What the initiator does… and does not do</h3>
<figure data-diagram="e1a-autorite"></figure>
<div class="tbl"><table><thead><tr><th>They do</th><th>They do not</th></tr></thead><tbody>
<tr><td>Teach the skills within the set session framework</td><td>Compose the dive groups alone or set the dive’s parameters</td></tr>
<tr><td>Validate competences by taking part in the training</td><td>Issue the certification (that is the instructor)</td></tr>
<tr><td>Refuse a dangerous situation and report it</td><td>Exceed their privileges “because the student is comfortable”</td></tr>
<tr><td>Set an example in equipment and behaviour</td><td>Skip a check “because they are in a hurry”</td></tr></tbody></table></div>
<div class="callout ex"><span class="eyebrow">Example</span>Saturday morning, an N1 student tells you: “Take me to 12 m, I’m comfortable.” You answer: “Not today: the framework set by the manager is… (6 m). We will talk to them about it for next time.” You do not negotiate, you report.</div>${VALIDATE}`,
  approfondir: `
<h3>Initiator or instructor: where is the boundary?</h3>
<p>The initiator is a supervised teacher: someone else (instructor, dive director) keeps responsibility for the organisation. As soon as you are asked for a decision that commits the whole dive (cancelling, changing site, composing the dive groups), it is not yours: you pass the information up.</p>
<h3>Three classic mistakes of the beginner initiator</h3>
<ul><li><b>Wanting to show everything</b>: you teach an objective, not your knowledge.</li><li><b>Becoming a friend at the expense of the framework</b>: kind does not mean permissive.</li><li><b>Staying silent when in doubt</b>: asking the instructor is a sign of seriousness, not of weakness.</li></ul>`,
  memo: [["Authority", "DP / instructor organise; the initiator applies and reports."], ["Does not", "Does not issue certifications, does not compose dive groups alone."]],
  moniteur: ["In our club, what group sizes and depth am I allowed to manage as an initiator?", "Who replaces me if I have to stop a session in progress?"],
  quiz: [
    ["A very comfortable student begs you to exceed the set framework, just by two metres. What is the best reaction?", ["You agree if nobody is watching, because the difference is small and they clearly have the level to do it", "You refuse, explain that the framework is set by the manager and report it after the session", "You ask the other students in the group whether they agree to go down to this depth too", "You refuse, telling them they do not have the level, with no other explanation, to cut the discussion short"], "The framework is not negotiable with the student: the initiator respects it, explains it and discusses it with the manager. Saying “you do not have the level” is often untrue and discouraging."],
    ["Who issues the student’s certification at the end of their training?", ["The instructor or authorised trainer, after validation of the competences within the federal framework", "The initiator who followed the student all season, since they know their progress perfectly", "The day’s dive director, whatever their qualification, because they organise all the dives", "The club, as soon as the student’s logbook is full and the annual fee has been paid"], "The initiator takes part in the training and in validating competences, but issuing the certification is for the instructor (to be validated with your trainer)."],
    ["Find the mistake in this sentence: “As I am an initiator, I compose the dive groups at sea alone.”", ["No mistake: composing dive groups is a normal privilege of the initiator in the natural environment", "The mistake concerns the announced depth and not the composition of the dive groups themselves", "The initiator may compose them at sea without prior agreement, but not in the pool where the instructor decides", "The composition of the dive groups and the parameters are set by the dive director, not by the initiator"], "At sea, the DP composes the dive groups and sets the parameters. The initiator applies and reports."],
    ["The instructor leaves you alone with your group for five minutes to answer the phone. What do you do?", ["You move on to harder exercises to use the time while nobody is checking", "You release the students, because without an instructor nearby the session framework no longer exists", "You carry on with the planned programme, within the planned framework, with the same supervision", "You get the group out of the water and wait in silence, without telling anyone about the pause"], "You stay within the set framework. No extra difficulty, no improvised rule of your own."],
    ["Why is it said that the initiator must set an example, even out of the water?", ["Because an irreproachable supervisor earns the club’s esteem, which is the association’s pride", "Students imitate what they see: punctuality, checks, respect for the environment and the equipment", "Because the federal rules forbid an initiator to dive without students or outside a session", "Because students only watch what the supervisor says, never what they do in practice"], "Learning by imitation is powerful: a student who sees the equipment check skipped will skip it too."],
    ["You have a doubt about a safety skill you have to teach tomorrow. What do you do?", ["You ask the instructor to show it to you again before teaching it to your students", "You teach it as you understood it, the student will correct themselves with practice afterwards", "You avoid it in your sessions until you are sure, without telling anyone about the situation", "You rely on a video found online, since it shows the skill in a real situation"], "A safety skill taught wrongly is hard to correct. Asking for confirmation is good practice."],
    ["Which of these behaviours betrays a role confusion?", ["Writing a report after each session and passing it to the responsible instructor", "Refusing to dive with a student who has a cold, explaining the decision to the session manager", "Being called by your first name while keeping the same safety rules as the instructor", "Telling a student they are validated N1, when only the instructor can decide that"], "Announcing an official validation without having the power to do so commits the club. Say instead: “it is achieved for me, I propose it to the instructor”."]
  ]
});
T("e2-peda", {
  essentiel: `
<h3>Assessing without judging</h3>
<p>You distinguish <b>formative</b> assessment (during, to help progress: “what is going well, what remains”) from <b>validation</b> assessment (at the end, to say whether the competence is achieved). The initiator mostly does the first.</p>
<figure data-diagram="e1a-erreur"></figure>
<h3>Mistake or cause?</h3>
<div class="tbl"><table><thead><tr><th>What you see</th><th>Possible cause</th><th>Lead</th></tr></thead><tbody>
<tr><td>The student goes up during mask clearing</td><td>Fear of water on the face, weights too light</td><td>Go back to the surface, at the edge, then kneeling</td></tr>
<tr><td>Vigorous bubbles then a block</td><td>“Blow hard” instruction misunderstood</td><td>“Blow gently through your nose”</td></tr>
<tr><td>Correct skill but very slow</td><td>Discovery phase, concentration</td><td>Repeat, it is normal</td></tr></tbody></table></div>
<div class="callout ex"><span class="eyebrow">Example</span>Bad: “No, you have forgotten everything again.” Good: “Your mask is well held. For the next one, look up when you blow.” An observation, an instruction, a new attempt.</div>`,
  approfondir: `
<h3>Three methods, three uses</h3>
<ul><li><b>Demonstrative</b>: I show, you do (precise technical skills).</li><li><b>Active</b>: you try, I correct (the most used in the pool).</li><li><b>By discovery</b>: I pose a problem (“how do you stay stable without finning?”), the student searches. It works for comfortable students and with no risk.</li></ul>
<h3>The trap of oral correction underwater</h3>
<p>Underwater you do not talk: the correction is done by a signal, a demonstration, or at the surface. Correcting during the exercise with three different gestures adds stress.</p>`,
  memo: [["Formative", "You assess to help progress, not to rank."], ["Cause before skill", "A mistake has a cause: fear, cold, equipment, instruction."]],
  moniteur: ["Which assessment grid (criteria, thresholds) do we use to validate a competence?"],
  quiz: [
    ["A student succeeds at mask clearing when you are beside them, never alone. What is the most accurate diagnosis?", ["They pretend not to know so that you stay with them longer during the session", "They are ready for immediate validation, since they succeed at the skill at every requested attempt", "The skill is not yet automated: the student depends on your presence to succeed", "The exercise is badly chosen for them and must be removed for good from their training programme"], "Succeeding only in the supervisor’s presence signals a skill still being stabilised. You repeat while gradually reducing assistance."],
    ["Which objective is best worded for a pool session?", ["Make the group progress on mask clearing throughout the whole pool session", "At 2 m, clear your mask three times in a row without going up, regulator in the mouth", "Understand how the mask works and how water behaves when it gets inside", "Know how to clear your mask like an advanced diver by the end of the training season"], "A good objective describes an observable behaviour, with conditions and a criterion. “Make progress” or “understand” cannot be checked."],
    ["Formative assessment is…", ["The feedback given during learning to help the student progress", "The end-of-training check that decides the issue of the certification by the responsible instructor", "A ranking of students against each other, meant to stimulate motivation through comparison", "A mark out of twenty sent to the club at the end of each training session in the pool"], "Formative means during, to progress. Validation is another moment, managed by the instructor."],
    ["Why is it rarely wise to show the mistake not to make during a demonstration?", ["The federal rules forbid reproducing an incorrect skill in front of beginner students in training", "You lose session time and the students get bored while the initiator imitates faults", "The mistake always depends on the equipment used and so says nothing about the skill’s technique", "The student often remembers the most striking image, so the mistake rather than the right skill"], "Visual memory retains the strong image: you show the right skill, even if you name the mistake orally."],
    ["A student goes up on every attempt during the mask exercise. What is your first hypothesis?", ["They lack willpower and simply need to concentrate harder on the instruction they are given", "Their mask is not the right size, you must change equipment for the whole session", "Their weighting is badly adjusted or they are afraid: you look for the cause before correcting the skill", "They did not listen to the briefing and you must start it all over again before resuming the exercise"], "Before blaming, you look for the material cause (weighting) or the emotional one (fear). You correct the cause, not the symptom."],
    ["In which case is the discovery method best suited?", ["Teaching the assisted ascent to students discovering it, with a precise skill to reproduce", "Looking for how to stay stable with comfortable students, in a situation with no particular risk", "Accompanying an introductory dive in the natural environment with a worried adult discovering the regulator", "Learning a vital safety exercise that the student does not know yet and must remember exactly"], "Discovery lets the student fumble: reserved for situations with no risk. Safety skills are taught by demonstration then practice."],
    ["In the loop explain, show, have them do, correct, repeat, what do you do if the student fails twice?", ["You simplify the exercise and go back to the last successful step before raising the difficulty again", "You move on to the next exercise so as not to discourage them and you will come back to it later", "You start again identically, insisting, because repetition is bound to produce success", "You stop the session and the student comes back in a month, with no assessment or particular instruction"], "After two failures, repeating identically is useless: you reduce the difficulty to regain success, then build up again."]
  ]
});
T("e2-seance", {
  essentiel: `
<h3>A session’s stopwatch</h3>
<figure data-diagram="e1a-seance45"></figure>
<h3>Check-list before leaving</h3>
<ul><li>Objective written in one observable sentence.</li><li>Group size and levels known, register ready.</li><li>Each student’s equipment checked (size, condition, weighting).</li><li>Rescue means located: oxygen, kit, phone.</li><li>Plan B (simpler) and plan C (harder) prepared.</li></ul>
<div class="callout ex"><span class="eyebrow">Example of a sheet filled in after a session</span>Audience: Léa and Hugo, N1, 4th session. Objective: ascent on the octopus at 3 m. Léa: achieved, calm. Hugo: too fast, holds his breath; to review at 1.5 m. Next: resume the exercise, then stabilisation. Signed: initiator.</div>`,
  approfondir: `
<h3>Managing waiting time</h3>
<p>When you follow two students, one waits while the other works. Passive waiting chills and bores: give them a task (observe and name a positive point, hold the position, a stabilisation mini-game).</p>
<h3>Knowing how to cut short</h3>
<p>Cutting short is not a failure: cold, fatigue, stress, poor visibility are valid reasons. A short successful session is better than a full session endured.</p>`,
  memo: [["Thread of a session", "Briefing, warm-up, exercises, cool-down, debriefing, sheet."], ["Plan B", "Always a simpler exercise and a harder one in reserve."]],
  moniteur: ["Which session sheet model does the club use, and where is it filed?"],
  quiz: [
    ["You follow two students. One fails the exercise and takes your attention, the other waits shivering. What do you do?", ["You carry on with the first until they succeed: the cold one will wait a few more minutes", "You tell the waiting student to manage on their own underwater to save time", "You swap the roles so that the cold student goes first and finishes sooner", "You stop the exercise and take the cold student out, without leaving them alone"], "Cold is a reason to stop: safety comes first. You never leave a student unsupervised."],
    ["Where do you place the most demanding exercise in a session’s sequence?", ["Right at the end, to finish the session with a challenge that will leave the student a good memory", "At the very start, before the warm-up, to test what the student can really do that day", "In the core of the session, when the student is fresh, and never just before the ascent", "Wherever the most free time is left, with no other particular session constraint"], "You place the demanding one when the student is rested and attentive; you finish with something easy or enjoyable."],
    ["What do you note on the sheet when a student has met a difficulty?", ["Nothing at all, so as not to stigmatise the student or discourage them if another supervisor reads the sheet", "The precise observation, the supposed cause and the step planned for the next session", "A general assessment of their motivation, with no detail on the exercises worked during the session", "The other students’ opinion on how they behaved during the session"], "The sheet is used to resume the training where it stopped: observation, probable cause, next step."],
    ["Why is a fifteen-minute briefing just before the water generally clumsy?", ["Students retain little: a short briefing on objective, signals and safety is better", "The regulations limit a briefing’s duration to two minutes for any training session", "Students learn better through surprise and it is better to announce nothing before immersion", "Skills are learned in the water and there is no point explaining anything on land to beginners"], "Attention is limited. A short briefing (objective, sequence, signals, safety) then practice."],
    ["At the debriefing, the student says everything went well while you saw two problems. What do you do?", ["You contradict them at once, listing what did not work during the session", "You say nothing to preserve their confidence and note the faults on the sheet in silence", "You cut the debriefing short and pass the faults directly to the instructor in their place", "You validate their feelings, then an open question leads them to talk about the point to work on"], "You start from the student’s feelings then guide with open questions: they remember better what they discover themselves."],
    ["Why prepare a harder plan C as well as a simpler plan B?", ["To be able to mark the student more harshly when they succeed at all the exercises planned in advance", "Because the rules require it in each session’s file, whatever the group’s level", "To usefully occupy the student who progresses fast, while staying within the set depth framework", "To go deeper if visibility is good and the instructor is not on site"], "Plan C stays within the framework (depth, privileges): it is a skill difficulty, not a depth one."],
    ["Which item of the pre-session check-list is decisive in an accident, but often neglected?", ["The colour of each student’s fins, which makes them easy to spot in the pool or at the site", "Knowing where the oxygen, the kit and the means of alert are, and who uses them", "The list of the previous season’s exercises, which lets you compare students with each other", "The noise level of the briefing room, so that everyone hears the instructions well"], "You do not look for the oxygen on the day of the accident: you know where it is and who uses it."]
  ]
});
T("e2-secu", {
  essentiel: `
<h3>Deciding during an introductory dive</h3>
<figure data-diagram="e1a-bapteme-decision"></figure>
<h3>Health questions before the immersion</h3>
<ul><li>Cold, sinusitis, ear infection or blocked nose today?</li><li>Known breathing problem (asthma…), heart problem, epilepsy?</li><li>Medication, alcohol, significant tiredness?</li><li>Pregnancy?</li></ul>
<p>At the slightest doubt, you do not decide alone: you ask the session manager and, if necessary, a medical opinion. The exact questionnaire is the club’s (to be validated).</p>
<div class="callout ex"><span class="eyebrow">Example of a 3-sentence briefing</span>“You breathe normally through your mouth, never holding your breath. You pinch your nose and blow gently for your ears as soon as you feel the pressure. If something is wrong, give the “problem” signal: we stop right away.”</div>`,
  approfondir: `
<h3>Panic: prevention before intervention</h3>
<p>Panic sets in when the person loses their perceived control: unexplained water in the mask, cold, a regulator that “sounds” different. You prevent it: clear briefing, gradual immersion, contact, regular checks of the face. You do not wait for the “problem”.</p>
<h3>When you stop</h3>
<ul><li>Persistent ear pain.</li><li>Marked cold, shivering, bluish lips.</li><li>Stress that does not drop after stabilising and exhaling.</li></ul>
<h3>Watching what cannot be seen</h3>
<p>Bubble counting, breathing rhythm, gaze, colour: these are more reliable indicators than speech, which is impossible underwater.</p>`,
  memo: [["Before", "Health questions, doubt = ask the manager."], ["During", "I hold on, I watch the face, I control the depth."], ["Stop", "Persistent pain, cold, stress that does not drop."]],
  moniteur: ["Which health questionnaire does the club use for introductory dives, and who decides in case of doubt?"],
  quiz: [
    ["A person arrives for an introductory dive with a heavy cold. What do you do?", ["You tell the manager: a blocked nose prevents equalising the ears, so the dive is postponed", "You take them in anyway, after having them put a few drops in the nose before entering", "You limit the depth to one metre so that they can equalise their ears more easily", "You offer a decongestant from your personal first-aid kit before the immersion"], "A cold means blocked ears and sinuses, hence a barotrauma risk. You postpone; the decision belongs to the manager."],
    ["At 3 m, the beginner’s breathing speeds up and their eyes widen. What is your first action?", ["You bring them up quickly to the surface to end the stressful situation as soon as possible", "You remove their mask so that they breathe better and their field of view is clear", "You carry on with the exercise at normal speed so that they gradually get used to the feeling", "You stop, hold them facing you, look them in the eyes and have them exhale for a long time"], "Signs of stress are dealt with before panic sets in: stabilise, make contact, show slow exhalation. A rapid ascent is to be avoided."],
    ["Why do you keep the beginner at a modest depth, even if they seem comfortable?", ["The deeper you go, the colder the water, and that is the only reason the depth is limited", "Beginners tire faster at depth, so you must keep reserves in case of need", "The depth framework of the introductory dive is set by the manager and apparent ease does not change it", "It is prettier near the surface and the light shows off the discovery of the environment better"], "The introductory dive has a precise framework (to be validated with your instructor); the beginner’s ease does not change it."],
    ["A beginner holds their breath while ascending from 3 m. Why is this serious despite the shallow depth?", ["They will get cold faster and risk panicking on reaching the surface after a few seconds", "The air in the lungs expands quickly near the surface and can cause a lung overpressure injury", "They risk losing their mask and no longer seeing the instructor who must hold them during the ascent", "They will inflate their jacket by reflex and rise far too fast towards the surface without control"], "The greatest relative volume changes occur near the surface: holding your breath on the ascent is dangerous from just a few metres."],
    ["Which clue is the most reliable for detecting emerging stress underwater?", ["Bubbles coming faster and a fixed, wide-eyed gaze", "A smile while looking around, which shows a relaxed beginner attentive to the scenery", "The colour of their suit, which changes the impression of comfort felt by the beginner", "The length of their fins, which determines the energy spent during the walk on the bottom"], "Fast breathing and a fixed gaze are early clues; they come before the gestures of panic."],
    ["In which case do you stop the introductory dive without hesitating?", ["The beginner holds their fins badly and cannot keep a perfectly horizontal position", "The beginner asks a question through their regulator about the fish they have just spotted", "Visibility is excellent and the beginner asks to stay longer to enjoy the site", "Ear pain persists despite an ascent of one metre and a new gentle attempt"], "Persistent pain signals a barotrauma risk: you do not force it, you stop and ascend."],
    ["Find the mistake in this introductory-dive briefing: “Breathe normally, do not hold your breath, and if there is a problem go up fast on your own.”", ["You must not talk about breathing to a beginner, it may scare them from the surface", "You must not mention possible problems, so as not to worry the beginner needlessly", "The beginner does not go up alone: they signal the problem and the instructor controls the ascent", "The briefing is far too short and should last at least half an hour before the immersion"], "The beginner never goes up alone: they signal it and it is the instructor, in contact, who controls the ascent."]
  ]
});
T("e2-com", {
  essentiel: `
<h3>Teaching signals</h3>
<figure data-diagram="e1a-com"></figure>
<h3>A positive instruction is an effective instruction</h3>
<div class="tbl"><table><thead><tr><th>Avoid</th><th>Prefer</th></tr></thead><tbody>
<tr><td>“Don’t hold your breath!”</td><td>“Breathe out gently all the time.”</td></tr>
<tr><td>“Don’t look down.”</td><td>“Look me in the eyes.”</td></tr>
<tr><td>“Did you understand?”</td><td>“Show me how you are going to do it.”</td></tr></tbody></table></div>
<div class="callout ex"><span class="eyebrow">Example</span>A student mimes the exercise on land before doing it: if their movement is wrong, you correct it dry, warm, without stress.</div>`,
  approfondir: `
<h3>Really listening</h3>
<p>A silent student is not a student without a problem: ask an open question (“What worries you most?”), then listen without interrupting. Rephrase: “If I understand correctly, you are afraid of running out of air.”</p>
<h3>Non-verbal communication</h3>
<p>Your gaze, your posture, your calm voice count for more than words. A tense instructor makes the student tense. Your regular bubbles are reassuring.</p>
<h3>Underwater, without words</h3>
<p>A misunderstood signal is better than an ignored one: you show it on land, repeat it, and require it back. If the student does not respond, you stop and move closer.</p>`,
  memo: [["Instruction", "Positive, short, with an action verb."], ["Check", "“Show me” is better than “did you understand?”."], ["Silence", "A student who goes quiet may be afraid: open questions."]],
  moniteur: ["Which teaching signals are standard in our club?"],
  quiz: [
    ["A student nods yes to all your questions but does not perform the requested exercise. What do you understand?", ["That they are shy but have perfectly understood and just need a little time", "That they say yes out of politeness: they must be made to show or rephrase the instruction", "That they are deliberately refusing to cooperate and must be removed from the session for the sake of the group", "That you must raise your voice to be heard clearly over the noise of the pool or the boat"], "A yes proves nothing. Rephrasing and demonstration are the only real checks."],
    ["Which of these pieces of feedback is the most useful to a student?", ["“You kept the regulator in your mouth throughout the descent: that is exactly what we were looking for.”", "“Good!”, said enthusiastically at the end of each exercise, whatever the result", "“Not bad for a beginner”, which reassures the student without giving any avenues for progress", "“You are doing like everyone at the start”, which plays it down without specifying anything about the movement"], "Precise feedback says what was done right: the student knows what to reproduce."],
    ["Why favour positive instructions, even in an emergency?", ["They are much shorter to say than negative instructions, and the time saved matters", "Students dislike prohibitions, and may bristle at an absolute rule", "The sports code forbids negative instructions when supervising an underwater activity", "The brain first retains the named action: you say what to do, not what to avoid"], "“Don’t hold your breath” makes you think of holding it. “Breathe out gently” gives the action to carry out."],
    ["Your student does not answer your OK signal at the bottom. What do you do?", ["You repeat the signal a third time, bigger and stronger, from the same distance as before", "You carry on with the exercise while waiting: they will eventually react once focused on the activity", "You move closer, look them in the eyes and assess whether there is a problem before continuing", "You ascend alone to warn the instructor at the surface and come back afterwards with help"], "No answer, no OK. You move closer and assess; you never abandon the student."],
    ["How do you check at the briefing that a signal is understood?", ["You show it once, clearly, then ask whether everything is clear for the whole group", "The student produces it themselves and says what they will do in response to the signal you give them", "You write it on the board with its meaning without doing it in front of the students to save time", "You let the student discover it underwater in a real situation, that is how it is best remembered"], "Having the signal and the response produced proves understanding."],
    ["A student fails for the third time and starts joking. What is the most likely reading?", ["They are hiding their frustration or stress: you must simplify the exercise and highlight a success", "They are mocking you and the session: you must restore authority in front of the group immediately", "They are motivated and simply want to have fun: you can carry on without changing the programme", "They are not serious enough and must be sanctioned with an extra exercise to bring them back in line"], "Humour can hide fear of failure. You adapt the difficulty and value the progress."],
    ["Which position underwater best helps the student understand a signal?", ["Behind them, so that they are not distracted by what is happening around the group", "Above them, to have an overview of their equipment and behaviour", "Apart from the group, so as to observe the whole group without being taken up by any one of them", "Facing them, at their level, in the light, with the signal clearly visible"], "Face and hands in their field of view, in the light: that is the minimum condition."]
  ]
});
T("e2-enseigner20", {
  essentiel: `
<figure data-diagram="e2a-methode"></figure>
<h3>Three types of objective to tell apart</h3>
<div class="tbl"><table><tr><th>Type</th><th>What the student does</th><th>Example</th></tr>
<tr><td>Knowledge</td><td>They explain or recognise</td><td>Name the ascent signals</td></tr>
<tr><td>Skill</td><td>They perform a movement</td><td>Clear the mask at 6 m</td></tr>
<tr><td>Attitude</td><td>They behave safely</td><td>Look at their instructor before moving away</td></tr></table></div>
<h3>An effective instruction</h3>
<ul><li><b>Short</b>: one action verb, a single idea (“breathe out through the nose”).</li>
<li><b>Positive</b>: you say what to do, not what to avoid.</li>
<li><b>Checked</b>: the student rephrases it or shows it before diving.</li></ul>
<h3>Adapting to the student</h3>
<ul><li><b>Anxious</b>: shorter exercises, reassuring physical contact, an easy win to start with.</li>
<li><b>Confident or in a hurry</b>: remind them of the criteria, because they seem to pass quickly.</li>
<li><b>Child or teenager</b>: very simple instructions, games, shorter sessions. Rules specific to minors: to be validated by an instructor.</li>
<li><b>Fast learner</b>: add difficulty (another position, another depth), not extra exercises.</li></ul>
<div class="callout ex"><span class="eyebrow">Example</span>A student who drops their regulator abruptly: rather than “don’t do that”, you say “breathe out gently while your regulator is out” and you show it. Positive instruction, one idea, demonstration.</div>`,
  approfondir: `
<h3>Why demonstrate without speaking</h3><p>Underwater, the demonstration is the only real support: slow, exaggerated, facing the student and at their level. You announce the content <b>before</b> entering the water, show it without comment, then let them do it.</p>
<h3>The control circle</h3><p>Before each exercise, three checks: enough air, relaxed student, clear environment. If one is missing, the exercise is postponed, not forced.</p>`,
  memo: [["Objective", "Just one, measurable, announced in advance."], ["Instruction", "Short, positive, checked."], ["Loop", "Demonstrate, try, correct one point, repeat."]],
  moniteur: ["How do you adapt the same session to an anxious student and a very self-assured one?"],
  quiz: [
    ["An instructor tells their student “whatever you do, don’t go up during the clearing”. What is not optimal about this instruction?", ["It is too short for the student to remember it", "It says what to avoid rather than the movement to make", "It should be given only underwater", "It is correct, because it stresses the main danger"], "A positive instruction (“stay at the same depth, breathe out through the nose”) guides the movement better."],
    ["Naming the ascent signals is an objective of the type…", ["skill", "attitude", "knowledge, because it concerns a piece of knowledge", "skill and attitude at the same time"], "Knowledge is checked by explanation; a skill by a movement performed."],
    ["Your student succeeds too fast, with no apparent effort. The best reaction?", ["Validate right away to save time", "Have them repeat the exercise five times identically", "Complicate the situation (position or depth) while keeping the criteria", "Move on to a totally different skill"], "You add difficulty, not volume: you check mastery."],
    ["Which demonstration is correct for a regulator-recovery exercise?", ["Slow, facing the student, exaggerating the continuous exhalation", "Fast, to show that it is easy", "Back to the student, so that they see what you see", "Complete but commented, with continuous gestures"], "Slowness, face to face, exaggerated gestures: the student copies what they see."],
    ["Before starting an exercise, is any one of the three checks enough?", ["The student’s wish to do it", "You adapt during the exercise", "Enough air, relaxed student and clear environment: all three", "The air, which remains the main risk at this stage"], "If one is missing, you postpone the exercise."],
    ["An anxious student is stuck on an exercise. Which strategy is appropriate?", ["Repeat the instruction louder", "Leave them to find their own solution", "Have them redo the exercise five times without a break", "Simplify, give them an easy success, then resume"], "A quick win restores confidence."],
    ["Why have the instruction rephrased before entering the water?", ["To make sure it is understood, because underwater you can no longer explain it", "To keep the students busy while the others get equipped", "To test the students’ memory before the final assessment", "To save time during the next dive"], "You cannot rephrase underwater: everything is decided on land."]
  ]
});
T("e2-securite", {
  essentiel: `
<figure data-diagram="e2a-secu"></figure>
<h3>Reading a student in a few seconds</h3>
<div class="tbl"><table><tr><th>What you see</th><th>What it may mean</th><th>Your reaction</th></tr>
<tr><td>Fixed gaze, wide eyes</td><td>Rising stress</td><td>Contact, “calm” signal, wait</td></tr>
<tr><td>Fast, short bubbles</td><td>Breathlessness</td><td>Stop, long exhalations</td></tr>
<tr><td>Fin kicks speeding up</td><td>Effort, ascent coming</td><td>Grab them, stabilise them</td></tr>
<tr><td>Hand towards the mouthpiece or mask</td><td>Discomfort, possible failure</td><td>Check air and equipment</td></tr>
<tr><td>Drifts away from the group</td><td>Loss of reference</td><td>Bring them back within reach</td></tr></table></div>
<h3>The student’s pressure</h3>
<p>A beginner uses more than an experienced diver, especially early in training. You <b>set the ascent pressure by the student who uses the most</b> and you check it before each exercise. The precise values are set by the club: to be validated.</p>
<div class="callout ex"><span class="eyebrow">Example</span>Two students, 200 bar at the start. At 10 minutes, one has 150 bar, the other 110. The second sets the pace: you shorten the exercises and plan the return around them.</div>`,
  approfondir: `
<h3>Preventing DCS during teaching</h3><p>Successive dives, yo-yoing between exercises, ascents that are too fast: teaching multiplies risky situations. You group the exercises at one depth, ascend slowly and make the safety stop together.</p>
<h3>Equipment that makes things safe</h3><p>A badly weighted student, a jacket whose dump valve is hard to reach or a regulator that breathes badly create incidents. The equipment check is a safety action, not a formality.</p>`,
  memo: [["Read", "Gaze, breathing, position."], ["Consumption", "The student who uses the most sets the return."], ["Intervene", "Early, by contact and a calm signal."]],
  moniteur: ["How do you react at the first sign of stress in a student, at the bottom?"],
  quiz: [
    ["Two students: at 10 min, one has 150 bar, the other 110 bar. Who sets the return?", ["The one with 150 bar", "The one with 110 bar, who uses the most", "The average of the two", "The instructor, based only on their own pressure"], "The group lives at the pace of the biggest consumer."],
    ["A student drifts quietly away from the group while you help another. What is the priority?", ["Finish helping first, since they show no problem", "Catch up by kicking fast, without a signal, then bring them back within reach", "Signal everyone to ascend immediately", "Let them explore, autonomy is an objective"], "A student who drifts away is a warning sign: they come back within reach."],
    ["Fast, short bubbles with a fixed gaze in a student: what interpretation?", ["They are relaxed and breathing with full lungs", "They are taking a normal pause before an exercise", "They are breathless or stressed: you stop and stabilise them", "They lack weight and must take more"], "Fast, short breathing: breathlessness or stress."],
    ["Why group the exercises at the same depth?", ["To make the group souvenir photo easier", "To limit repeated ascents", "To use less air at each exercise", "To avoid warming the student too fast"], "Repeated yo-yos increase the risk of decompression sickness."],
    ["A badly weighted student floats too much at 3 m during an exercise. Why is this a safety problem?", ["They use less air, which is dangerous for the exercise", "They risk an uncontrolled ascent and tire themselves staying at the bottom", "They hinder the visibility of the other students at the bottom", "They warm up too fast with the effort"], "Poor weighting leads to effort and an ascent risk: you correct the weight beforehand."],
    ["Before an ascent exercise with a student, you check their 70 bar. What do you do?", ["You do the exercise, because 70 bar is always enough", "You cancel or shorten it: the reserve must stay sufficient for the return", "You give them your octopus for the whole exercise", "You ask another student to watch over them"], "The pressure must allow for the exercise, the return and a safety margin; exact value to be validated with the club."],
    ["Why is the student’s equipment (dump valve, weighting, regulator) checked before the immersion?", ["Because the safety sheet requires it, with no other reason", "Because an unseen fault is the leading cause of avoidable incidents", "Because the student is not allowed to adjust it themselves", "Because the club’s equipment is not very reliable"], "Preventing costs less than handling an incident at the bottom."]
  ]
});
T("e2-evaluer", {
  essentiel: `
<figure data-diagram="e2a-eval"></figure>
<h3>Three moments of assessment</h3>
<div class="tbl"><table><tr><th>Type</th><th>When</th><th>Role</th></tr>
<tr><td>Diagnostic</td><td>Before starting</td><td>Where is the student? Prior knowledge, fears, experience</td></tr>
<tr><td>Formative</td><td>During learning</td><td>Correct, encourage, adjust the session</td></tr>
<tr><td>Certifying</td><td>At the end of the course</td><td>Officially validate the competence</td></tr></table></div>
<h3>Giving feedback that helps progress</h3>
<ul><li><b>Done well</b>: one precise point (“you stayed stable at 6 m”).</li>
<li><b>To improve</b>: one single thing, with a concrete movement.</li>
<li><b>Next</b>: what you do next time.</li></ul>
<h3>Other biases to know</h3>
<ul><li><b>Leniency</b>: you validate out of kindness or fear of disappointing.</li>
<li><b>Severity</b>: you demand more than the criteria.</li>
<li><b>Assessor fatigue</b>: you judge differently at the end of the day.</li></ul>
<div class="callout ex"><span class="eyebrow">Example</span>A likeable student, but their stop at 3 m varies by 2 m. You do not validate: “Your stop is within plus or minus 1 m, we are aiming for stability over 30 seconds. We will work on it again with the reference.” Kindness is not part of the criteria.</div>`,
  approfondir: `
<h3>Assess safety first</h3><p>Safety criteria (ascent control, air management, communication) come before style or ease. An elegant but dangerous movement is not validated.</p>
<h3>What to do with a failure</h3><p>A failure is information: too deep, too early, too cold, instruction misunderstood? You look for the cause first before blaming the student.</p>
<h3>The logbook, a follow-up tool</h3><p>Date, site, conditions, criteria achieved, point to work on. It lets another instructor take over without losing time.</p>`,
  memo: [["Three assessments", "Diagnostic, formative, certifying."], ["Feedback", "Done well, one correction, next step."], ["Biases", "Halo, first impression, leniency."]],
  moniteur: ["Which observable criteria do you use to validate a controlled ascent?"],
  quiz: [
    ["Before the first session, you ask the student about their experience and fears. This is an assessment that is…", ["certifying", "formative, because it serves to correct", "diagnostic, because it locates the starting point", "summative, because it closes the training"], "Diagnostic assessment comes before learning."],
    ["A very likeable student misses their 3 m stop one time in two. What do you do?", ["You validate: their attitude makes up for it", "You refuse to continue with them", "You do not validate and you specify the criterion to reach", "You validate on condition that they pay for an extra session"], "You assess on criteria, not on personality (halo effect)."],
    ["Which bias consists of validating out of fear of disappointing a student?", ["Severity", "Comparison", "Leniency", "First impression"], "Leniency pushes you to validate too fast."],
    ["A student succeeds at an exercise but with slight panic, jacket badly managed. Assessment priority?", ["Safety and jacket control, before style", "The speed of the movement", "The aesthetics of the position", "Nothing: success is enough to validate"], "Safety criteria come before ease."],
    ["A student fails an exercise at the end of the day after three dives. Your first step?", ["Write the failure in the logbook", "Look for the cause (fatigue, cold, instruction) before concluding", "Move them to another group", "Validate to avoid discouraging them"], "A failure is information about the conditions as much as about the student."],
    ["Which logbook entry really helps another instructor?", ["“Good, keep going”", "“Student at ease”", "“10 m ascent at slow speed, stop at 3 m for 30 s, to redo without reference”", "“Validated, what a diver!”"], "Date, conditions, criteria achieved and point to work on."],
    ["You are tired at the end of the day and more demanding than in the morning. What remedy?", ["Rely on the written criteria grid, the same for everyone", "Stop assessing after midday", "Ask the other students’ opinion", "Trust your overall intuition"], "Written criteria protect against variations in the assessor."]
  ]
});
T("e2-n1mer", {
  essentiel: `
<figure data-diagram="e2a-n1mer"></figure>
<h3>Checking the weighting at sea</h3>
<p>Weighting changes with the suit, the salt and the cylinder. You check it <b>at the surface</b>, jacket empty, lungs half full: the student must float at eye level. A student who is too heavy uses more air and tires; too light, they are unstable and rise.</p>
<h3>Finding your way at their level</h3>
<ul><li>The student follows the instructor, the line or the terrain: they do not navigate alone.</li>
<li>You set a simple reference at the briefing (“the big black rock”).</li>
<li>On the way back, you find the boat thanks to the mooring line or the instructor.</li></ul>
<div class="tbl"><table><tr><th>Condition</th><th>Instructor’s adaptation</th></tr>
<tr><td>Weak to moderate current</td><td>Set off against the current, return carried</td></tr>
<tr><td>Cold water</td><td>Shorter exercises, suitable clothing, hot drinks at the surface</td></tr>
<tr><td>Poor visibility</td><td>Students close together, bigger signals, very simple exercises</td></tr>
<tr><td>Swell</td><td>Quick regrouping at the surface, help at the ladder</td></tr></table></div>
<div class="callout ex"><span class="eyebrow">Example</span>3 m visibility in the morning. At the briefing you announce: “We stay in a cluster, with no moving away at all, two simple exercises and then we observe.” You adapt the objective rather than forcing the programme.</div>`,
  approfondir: `
<h3>The surface, a phase to teach</h3><p>The surface is the most tiring and most forgotten moment: regrouping, checking the OK signals, inflating the jacket, moving to the line. You check on everyone’s condition there before going down.</p>
<h3>Observing students’ adaptations</h3><p>A student who descends slowly, looks everywhere or bites the mouthpiece too hard is not ready: you let them slow down and reassure them.</p>
<h3>A successful dive</h3><p>Exercises done, happy students, everyone in good shape on the return. The rest can be made up.</p>`,
  memo: [["Weighting", "Check at the surface, jacket empty."], ["Poor visibility", "Students close together, simplified programme."], ["Surface", "A phase to teach: regrouping and signals."]],
  moniteur: ["Which landmarks do you choose to find the boat again with N1 students?"],
  quiz: [
    ["How do you check a student’s weighting at sea?", ["At the surface, jacket empty, lungs half full: floating at eye level", "At the bottom, by checking whether they rise when they breathe in deeply", "On land, by weighing the weights on a club scale", "By their weight alone, with no test in the water"], "You test the weighting in real conditions, with the day’s equipment."],
    ["Why is an overweighted student a problem?", ["They float too much and rise on their own", "They tire and use more air kicking or managing their jacket", "They see less well without light", "They are more prone to seasickness"], "Excess weight tires and raises consumption."],
    ["3 m visibility on the day of the briefing. What do you do?", ["You keep the programme as planned", "You cancel all diving", "You leave the students to manage on their own at the surface", "You adapt: students grouped, simple exercises, reduced objective"], "Conditions dictate the programme, not the other way round."],
    ["A light current is forecast on the site. What route principle for the students?", ["Set off against the current and return carried", "Set off with the current and return against it", "Stay still at the bottom", "Cover long distances quickly"], "You keep energy for the return."],
    ["Why check in at the surface before going down?", ["To take souvenir photos", "To let the students rest for a quarter of an hour", "To check everyone’s condition, signals and equipment", "So that the boat can set off"], "The surface is the time to detect tension, cold, badly adjusted equipment."],
    ["A student descends slowly looking everywhere, mouthpiece clenched. What does it signal?", ["They are at ease", "They are adapting to the environment but may tense up: you let them slow down and reassure them", "They want to go deeper", "They have too much weight"], "This behaviour signals tension: you slow down and reassure."],
    ["In the morning, a student is very cold after 15 minutes in 14 °C water. What adaptation for the next dive?", ["Warmer clothing, shorter exercises, hot drink at the surface", "Make them kick longer to warm them up", "Take off their suit so that they move better", "Skip the briefing"], "Cold degrades learning and judgement: you prevent it."]
  ]
});
T("e2-orga", {
  essentiel: `
<figure data-diagram="e2a-alerte"></figure>
<h3>Who does what, before, during, after</h3>
<div class="tbl"><table><tr><th>Moment</th><th>Dive director</th><th>E2 instructor</th></tr>
<tr><td>Before</td><td>Choice of site, composition of the dive groups, rescue equipment</td><td>Objectives, students ready, equipment checked</td></tr>
<tr><td>During</td><td>Surface watch, running the boat</td><td>The group, parameters respected</td></tr>
<tr><td>After</td><td>Head count of everyone, returns, incidents</td><td>Report, logbooks, equipment</td></tr></table></div>
<h3>The boat’s safety briefing</h3>
<ul><li>Where the rescue equipment and the oxygen are kept.</li>
<li>How you climb up and down the ladder.</li>
<li>Who warns whom and by what means in an emergency.</li>
<li>Recall signal (for example, horn or float): to be set with the dive director.</li></ul>
<div class="callout ex"><span class="eyebrow">Example</span>On the return, one diver is missing at the safety-sheet roll call. The dive director does not look “a little”: they trigger the planned search and alert procedure. A missed head count is an emergency.</div>
<div class="callout trap"><span class="eyebrow">To validate</span>Exact alert means (VHF, emergency number at sea) and conditions for composing dive groups: to be checked with your dive director and the texts in force.</div>`,
  approfondir: `
<h3>The concrete plan B</h3><p>Before departure: a sheltered fallback site if the wind turns, a lighter exercise if the cold comes, an early return if the swell rises. Plan B is announced at the briefing, not improvised.</p>
<h3>Managing the student’s time</h3><p>A beginner on a boat loses clarity: tiredness, sun, seasickness. You plan water, protection and a settling-in time before diving.</p>`,
  memo: [["Before", "Weather, site, plan B, students."], ["Alert chain", "Observation, rescue, dive director, call."], ["Head count", "Everyone back, otherwise alert."]],
  moniteur: ["What is your plan B if the wind rises before the outing?"],
  quiz: [
    ["At the end of the outing, one diver is missing at the safety-sheet roll call. What do you do?", ["You wait ten minutes, they will surely surface", "You trigger the planned search and alert procedure", "You call them on their phone to find out", "You pack up the equipment so as not to lose time"], "An incomplete head count is an emergency."],
    ["Which part of the boat’s safety briefing is essential?", ["The location of the rescue equipment and the oxygen", "The history of the boat", "The list of species", "The swimming rules for the neighbouring beach"], "Everyone must know where the rescue equipment is."],
    ["The wind rises before departure. Which plan B is the most consistent?", ["Keep the planned site but with a single exercise", "A sheltered fallback site, announced at the briefing", "Dive anyway and check on the return", "Let the students choose"], "Plan B is planned beforehand, not improvised."],
    ["Who first decides the composition of the dive groups?", ["The most experienced student", "Each instructor, according to their preferences", "The dive director, together with the instructors", "The boat’s owner"], "The dive director organises; exact group sizes fall under the Sports Code (to be validated)."],
    ["Why plan water and sun protection for the students before the dive?", ["For the club’s commercial comfort", "Because tiredness, sun and seasickness reduce clarity", "Because they will drink less while diving", "Because it is the dive director’s habit"], "A tired student before entering the water raises the risk of an incident."],
    ["You want to change your planned depth during the session because everything is going well. What do you do?", ["You change it, because you are the only one who sees the situation", "You respect the dive director’s parameters, unless you inform them beforehand", "You change it and note it afterwards", "You ask the student to decide"], "You do not change a plan without warning: the dive director must be able to locate their group."],
    ["What is the role of the recall signal between boat and divers?", ["To bring all the divers up or back quickly if conditions change", "To signal that the meal is ready", "To tell the students who stayed ashore the departure time", "To mark the end of the briefing"], "It is set with the dive director and is used to recall the groups."]
  ]
});
T("e2-exmer", {
  essentiel: `
<figure data-diagram="e2a-demande"></figure>
<h3>Frequent mistakes, exercise by exercise</h3>
<div class="tbl"><table><tr><th>Exercise</th><th>Typical mistake</th><th>Correction</th></tr>
<tr><td>Mask clearing</td><td>Holding the breath or lifting the head</td><td>“Look up, breathe out through the nose”</td></tr>
<tr><td>Regulator recovery</td><td>Blocking the breath with the mouthpiece out</td><td>“A thin, continuous trickle of bubbles”</td></tr>
<tr><td>Out-of-air request</td><td>Rushing to the surface</td><td>Signal, gaze, contact, octopus</td></tr>
<tr><td>Stabilisation</td><td>Inflating too much then dumping abruptly</td><td>Small touches, lung as ballast</td></tr>
<tr><td>Controlled ascent</td><td>Rising faster than their bubbles</td><td>Follow the instructor, breathe out</td></tr></table></div>
<h3>Recommended order of an exercise session</h3>
<ol><li>Warm-up: breathing, stabilisation.</li><li>Exercises needing the most concentration.</li><li>Safety exercises (octopus, out-of-air request).</li><li>Discovery, ascent, stop.</li></ol>
<div class="callout ex"><span class="eyebrow">Example</span>Mask clearing failed three times because of looking down. One correction: “look towards me and breathe out through the nose”. No pressure theory, one concrete movement, next attempt.</div>`,
  approfondir: `
<h3>The expected level of success</h3><p>At sea, you do not expect pool perfection: you expect a <b>safe</b> movement. The criterion remains safety: the student does not ascend, does not panic, resumes normal breathing.</p>
<h3>When to give up on an exercise</h3><p>Cold, swell, zero visibility, a tense student, low air: you drop the exercise and carry on with discovery. Forcing nothing is a teaching choice.</p>`,
  memo: [["Clearing", "Look up, breathe out through the nose."], ["Recovery", "Continuous trickle of bubbles."], ["Give up", "When cold, tension or low air."]],
  moniteur: ["Which exercise do you drop first when conditions deteriorate?"],
  quiz: [
    ["A student fails their mask clearing three times while looking down. Which correction?", ["“Hold your breath well”", "“Look towards me and breathe out through the nose”, showing it", "A full explanation of water pressure", "Let them start again without saying anything"], "One single concrete correction, shown."],
    ["At regulator recovery, the student blocks their breath with the mouthpiece out. Main risk?", ["Lung overpressure injury on ascent", "Ear pain", "Loss of weight", "Fogged mask"], "Holding your breath on ascent is dangerous: the exhalation must stay continuous."],
    ["In the recommended order, which exercise comes first?", ["The controlled ascent", "The out-of-air request, to secure things fast", "A warm-up: breathing and stabilisation", "The regulator recovery"], "You start with calm before the demanding exercises."],
    ["During stabilisation, the student inflates then dumps abruptly. What do you advise?", ["Use small touches and their lung as ballast", "Add more weight", "Hold on to the bottom with their hands", "Stop the exercise for good"], "Small adjustments, breathing as the regulator."],
    ["There is swell, cold and zero visibility. What is the most consistent?", ["Do all the planned exercises", "Drop or lighten the exercises and carry on with discovery", "Postpone the exercises to the end of the dive", "Go deeper to find calm water"], "Forcing nothing is a teaching choice."],
    ["During the out-of-air request, what must you see before taking the octopus?", ["That the student ascends alone", "An “out of air” signal and the student’s gaze towards you", "That the student removes their mask", "That the student inflates their jacket"], "Signal, gaze, contact, then octopus."],
    ["What is the success criterion for mask clearing at sea?", ["The fastest possible movement", "A safe movement: no ascent, no panic, normal breathing", "A perfectly dry mask", "Five exercises in a row"], "Safety comes before a perfect look."]
  ]
});
T("e2-incidents", {
  essentiel: `
<figure data-diagram="e2a-remonte"></figure>
<h3>Telling quickly: incident, accident, emergency</h3>
<div class="tbl"><table><tr><th>Type</th><th>Definition</th><th>Example</th><th>Action</th></tr>
<tr><td>Incident</td><td>Problem solved with no consequence</td><td>Flooded mask</td><td>Fix, note</td></tr>
<tr><td>Accident</td><td>Possible physical consequence</td><td>Fast ascent, faintness</td><td>Monitor, oxygen, dive director</td></tr>
<tr><td>Life-threatening emergency</td><td>Immediate danger</td><td>Unconsciousness, drowning</td><td>Rescue, alert, oxygen</td></tr></table></div>
<h3>Signs that must alert you after the outing</h3>
<ul><li>Abnormal tiredness, headaches, dizziness.</li><li>Joint pain, tingling, vision problems.</li><li>Breathing difficulty, cough, breathlessness.</li></ul>
<p>If in doubt, <b>oxygen, rest, alert</b>: the dive director decides what happens next.</p>
<div class="callout ex"><span class="eyebrow">Example</span>A student ascends in 10 seconds from 8 m, then says “I’m fine”. Thirty minutes later, she complains of tingling in her arm. You warn the dive director, put her on oxygen and note the parameters. She is not “just tired”.</div>
<div class="callout trap"><span class="eyebrow">To validate</span>Numbers and means of alert at sea, as well as the procedure in case of decompression sickness: to be validated with your dive director and your trainer.</div>`,
  approfondir: `
<h3>After the incident: the debriefing without blame</h3><p>What happened, why, how to avoid it. The student must not remember “I failed”, but “we found the cause”.</p>
<h3>The instructor’s own incidents</h3><p>The instructor may be cold, have an equipment problem or feel unwell: they signal it and ascend, as they ask their students to. An instructor who hides their problem puts the whole group in danger.</p>`,
  memo: [["Three levels", "Incident, accident, life-threatening emergency."], ["Doubt", "Oxygen, rest, alert."], ["Instructor", "They also report their own problems."]],
  moniteur: ["How do you announce an incident to a student without making them feel guilty?"],
  quiz: [
    ["A mask fills with water, the student clears it and carries on. This is called…", ["a decompression accident", "a life-threatening emergency", "an incident, solved with no consequence", "an air failure"], "An incident is fixed on the spot and noted."],
    ["A student ascends fast, says she is fine, then feels tingling 30 minutes later. Reaction?", ["She is tired: rest in the sun", "Oxygen, dive director warned, parameters noted", "Another dive to recompress", "Wait until the next day"], "Late signs after a fast ascent call for oxygen and an alert."],
    ["If in doubt about a health state after a dive, the correct order is…", ["Wait, then note", "Alert, then oxygen", "Oxygen, rest, alert", "Drink water, then go home"], "Make safe first, then the dive director decides."],
    ["Why must the instructor report their own faintness or failures?", ["To earn the club’s trust", "Because an instructor hiding their problem puts the group in danger", "Because insurance always requires it", "To change groups"], "The instructor applies what they demand of students."],
    ["During a student’s uncontrolled ascent, you slow down and first look at…", ["The other students, who are left alone at 12 m", "The boat’s arrival time", "Whether the student is well at the surface: breathing, consciousness", "Your own computer"], "You check the student’s condition, after protecting those who stay grouped."],
    ["At the debriefing of an incident, which sentence is the most instructive?", ["“You failed again”", "“It’s nothing, let’s forget it”", "“Here is what happened, why, and how we avoid it”", "“Next time, you won’t do that”"], "You look for the cause without blame."],
    ["Why note even a minor incident?", ["To protect the following students and adapt the training", "To fill an administrative box", "To make an annual review of the club", "To use it only in case of dispute"], "An incident is never hidden: it is used to protect."]
  ]
});
AA.content.over("cards", {
  "ac-o2-1": { f: "Minimum pressure of an O₂ cylinder for an evacuation?", b: "Flow × duration ÷ volume. E.g.: 15 L/min × 45 min ÷ 5 L = 135 bar." },
  "ac-o2-2": { f: "Why open the O₂ valve slowly?", b: "A gas shock heats the regulator: a greasy residue can catch fire." },
  "ac-rcp-1": { f: "Quality of chest compressions in an adult?", b: "Centre of the chest, hard surface, 5 to 6 cm, 100 to 120/min, release fully. To be validated in training." },
  "ac-sortie-1": { f: "Exhausted rescuer or strong current: what to do?", b: "Let yourself drift and have the boat come. Fighting makes two victims." },
  "ac-nxs-1": { f: "Computer set to 36 % for a 32 % cylinder: danger?", b: "It underestimates nitrogen: stops too short, risk of DCS." },
  "ac-nxs-2": { f: "Computer set to 32 % for a 36 % cylinder: danger?", b: "The O₂ Pp alarm comes too late: the real MOD is shallower." },
  "ac-nxc-1": { f: "Three classic calculation mistakes with nitrox?", b: "Forgetting to subtract 1 bar; confusing FO₂ and FN₂; rounding the wrong way." },
  "ac-nxt-1": { f: "Paul Bert or Lorrain Smith?", b: "Paul Bert: neurological, high O₂ Pp. Lorrain Smith: pulmonary, cumulative dose." },
  "ac-nxcf-1": { f: "MOD of deco gases at 1.6 bar O₂ Pp?", b: "Nitrox 50: ≈ 22 m; nitrox 80: ≈ 10 m; pure O₂: 6 m. To be validated with your instructor." }
});
})();
