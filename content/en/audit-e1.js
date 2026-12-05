/* Abysse Academy · EN content · additions to the E1 (initiator) courses (C.transAdd, same ids as the French audit). */
(function () {
const T = AA.content.transAdd;
const VALIDATE = `<div class="callout"><span class="eyebrow">To validate</span>The figures, ages, group sizes and privileges quoted here are indicative: have them validated by an instructor or your trainer against the FFESSM texts and the Sports Code in force.</div>`;
T("e1-cursus", {
  essentiel: `
<h3>From exercise to competence</h3>
<figure data-diagram="e1a-n1"></figure>
<h3>Example of a student’s progress sheet</h3>
<div class="tbl"><table><thead><tr><th>Competence</th><th>Status</th><th>Observation</th></tr></thead><tbody>
<tr><td>Calm breathing</td><td>Achieved</td><td>Breathes smoothly at 5 m</td></tr>
<tr><td>Mask clearing</td><td>In progress</td><td>Goes up 1 m on each attempt</td></tr>
<tr><td>Regulator recovery</td><td>To start</td><td>Apprehension to work on dry</td></tr>
<tr><td>Ear equalisation</td><td>Achieved</td><td>Manoeuvre without pain</td></tr></tbody></table></div>
<div class="callout ex"><span class="eyebrow">Example</span>Tom succeeds at everything in the pool but holds his breath on his first ascent at sea. The skill is “achieved” in the pool, not in a real situation: you go back to a simple step in the natural environment.</div>${VALIDATE}`,
  approfondir: `
<h3>Avoiding gaps in training</h3>
<p>A student who changes initiator must not redo what they know nor skip what they do not: the up-to-date logbook is the memory of the training. Date, competence, signatory, observation.</p>
<h3>Validating without rushing</h3>
<p>The certification is not a race. A student validated too early finds themselves in difficulty in a real dive, with a guide counting on them. Better one more step in safety.</p>`,
  memo: [["Sheet", "Date, competence, status, observation, signatory."], ["Situation", "A competence is proved outside the exercise, in a real dive."]],
  moniteur: ["Which version of the technical training manual is the reference today for the N1?"],
  quiz: [
    ["A student passes all the exercises in the pool but panics on their first dive at sea. What do you conclude about their incident-management competence?", ["It is achieved, the emotion of the first sea dive explains everything and calls nothing into question", "It is useless for the N1, which does not ask you to react to an incident in the natural environment", "They must be moved straight to the next level, so that they gain confidence by diving", "It is not achieved in a real situation: you go back to a simple step in the natural environment"], "A competence is validated in a real situation. The pool is a favourable setting; the natural environment adds cold, visibility and depth."],
    ["What does another initiator taking over your student mainly expect to find in their logbook?", ["The names of the club’s former students who followed the same progression as this particular student", "The previous initiator’s personal opinion on the student’s motivation and character", "What is achieved, in progress and to work on, dated and signed", "The cost of the courses already taken, to check that the student is up to date with their fees"], "The logbook lets you resume exactly where the training stopped."],
    ["Why is the dive table not a priority at level 1?", ["Tables are outdated and no longer have any teaching value in the current training of beginners", "The N1 dives supervised by a guide who manages depth and duration; the student first learns skills and reflexes", "The depth reached by the N1 is assumed to have no consequence for their body in all cases", "Initiators do not master the tables, which are the preserve of higher-level instructors alone"], "In a supervised dive group, the guide manages the parameters; the student first learns the basic skills and reflexes."],
    ["An N1 student asks why you breathe out when going up. Which explanation suits this level best?", ["A simple image: the air in the lungs expands when the pressure drops, and must be able to get out", "A calculated demonstration with Boyle-Mariotte’s law and a detailed table of pressures by depth", "Because the rules require it, with no further justification needed for beginners in training", "Because it avoids producing too many bubbles, which would hinder the visibility of the other members of the dive group"], "You link the theory to a lived consequence: lungs, ears, mask. No complicated calculation at N1."],
    ["When you judge that a student has mastered a competence, what do you do?", ["You hand them their certification on the spot, since you have followed their progress for weeks", "You wait until the end of the season to decide alone what is achieved or not for each student", "You ask the dive director to validate in your place, whatever their qualification", "You propose it to the instructor, who validates within the federal framework, and you note it in the logbook"], "Final validation is up to the instructor; the initiator proposes and documents."],
    ["Which learning order is the most consistent for a beginner in the pool?", ["Stabilisation, finning, mask clearing, then calm breathing once the rest is achieved", "Regulator release, breathing, finning, then mask clearing when the student is comfortable", "Calm breathing, mask clearing, regulator release, then stabilisation", "Mask clearing, finning, stabilisation, then calm breathing to finish the progression"], "You go from comfort to autonomy: breathe first, then handle what is frightening, then move around."]
  ]
});
T("e1-apprendre", {
  essentiel: `
<h3>The learning loop</h3>
<figure data-diagram="e1a-apprendre"></figure>
<h3>Stress and learning</h3>
<p>A little tension helps concentration; too much stress blocks memory and coordination. A student who is cold, worried or tired learns less: it is not ill will.</p>
<div class="callout ex"><span class="eyebrow">Example</span>A student fails the regulator recovery five times. You first have her breathe calmly for 30 seconds, then a single attempt, with the instruction “follow the hose with your left hand”. She succeeds. Stress, not technique, was the obstacle.</div>`,
  approfondir: `
<h3>Spaced repetition</h3>
<p>A skill is better fixed by repeating it over several sessions than by chaining it ten times at once. You pick it up again at the start of the next session, before moving on to something new.</p>
<h3>Mental load</h3>
<p>Adding a difficulty (depth, movement, cold) increases the load: an automated skill holds up, a skill still being stabilised collapses. You add only one difficulty at a time.</p>
<h3>The feedback that hurts</h3>
<p>Vague, late or mocking feedback discourages. Precise and immediate feedback, even on a detail, builds confidence.</p>`,
  memo: [["Stress", "Too much stress blocks learning: deal with it before correcting."], ["Repetition", "Several short sessions are better than one long one."], ["Load", "Add only one difficulty at a time."]],
  moniteur: ["How do you adapt a session when a student stagnates for several weeks on the same skill?"],
  quiz: [
    ["A student has mastered mask clearing at 2 m. You want to train them at 6 m with current. Which approach do you choose?", ["Add depth and current at the same time, to save time on the planned progression", "Add only one difficulty at a time and check that the skill stays calm", "Wait for them to ask you themselves before offering any extra difficulty", "Have them repeat the skill twenty times at 2 m before changing anything in the exercise"], "Each added difficulty uses up attention: you introduce them one by one."],
    ["Why does a student who is cold learn less well?", ["The drop in temperature and stress eat into attention and coordination", "They are less motivated on principle as soon as they are uncomfortable, and it shows in their movements", "Their suit is probably too tight, which limits their movements during the exercise", "Cold water blurs their vision underwater, which stops them seeing your demonstration properly"], "Cold taxes attention and degrades coordination: you deal with it (shorten, warm up) before demanding."],
    ["Among these pieces of feedback, which best promotes learning?", ["“Great!”, said enthusiastically after each attempt, without detailing the skill or the instruction", "“It is still not right”, so the student realises they must try harder", "“You will see, it will come with time”, to reassure them about their general progress", "“Your stabilisation is better, you move less. Keep your breathing slow.”"], "Precise feedback, focused on the skill, with a single instruction."],
    ["Why go over at the start of a session the skill learned the previous week?", ["To test whether the student studied at home between sessions, which lets you adjust the grade", "Because it lengthens the exercise and better fills the time available in the pool", "Spaced repetition consolidates memory better than massed repetition all at once", "Because the federal manual requires going back to the start of the progression each session"], "Going over it at regular intervals fixes the skill better than a single massed repetition."],
    ["A student succeeds in the pool but fails at sea. Which approach is the most appropriate?", ["Blame them lightly, they forgot their training and must try harder next time", "Go back to an easy step in the natural environment: the transfer must be redone", "Send them back to the pool for a month before offering a natural-environment dive again", "Remove the exercise from their programme, since they only succeed in the pool and not in real conditions"], "Transfer is not automatic: cold water, visibility and depth change the landmarks."],
    ["Which attitude of the supervisor most encourages the desire to try, and therefore to learn?", ["Playing down the mistake, which is part of learning", "Announcing that everyone fails at the start, so that nobody hopes to succeed first time", "Firmly correcting each fault in front of the group, so that everyone learns the lessons immediately", "Showing that you are very demanding so the student concentrates more on each instruction"], "Fear of error blocks: a calm supervisor who plays it down makes people progress."],
    ["A student fails the regulator recovery five times and breathes fast. What is the best decision?", ["Chain five more attempts, repetition will eventually produce the skill automatically", "Explain in detail the five mistakes made, so that she corrects them all at once", "Move on to the next exercise without talking about it, so as not to remind her of the current failure", "First bring calm back, then offer a single attempt with a single instruction"], "Stress blocks the memory of the skill: you deal with it first, then try again with a single instruction."]
  ]
});
T("e1-exercices", {
  essentiel: `
<h3>The common safety sequence</h3>
<figure data-diagram="e1a-exos"></figure>
<h3>Typical mistakes and corrections</h3>
<div class="tbl"><table><thead><tr><th>Exercise</th><th>Student’s mistake</th><th>Frequent cause</th><th>Correction</th></tr></thead><tbody>
<tr><td>Mask clearing</td><td>Head down</td><td>Fear of seeing the water</td><td>“Look up while you blow”</td></tr>
<tr><td>Regulator recovery</td><td>Searches for the mouthpiece blindly</td><td>Panic, no method</td><td>“Follow the hose with your hand”</td></tr>
<tr><td>Air request</td><td>Takes the wrong regulator</td><td>Rushing</td><td>Octopus of an identifiable colour, dry rehearsal</td></tr>
<tr><td>Ascent</td><td>Too fast</td><td>Wanting to get out</td><td>Contact, eye contact, slow speed shown, exhalation</td></tr></tbody></table></div>
<div class="callout ex"><span class="eyebrow">Example</span>Assisted ascent in a diving pit: clear instruction “We go up together, you breathe out all the way. You look at my eyes.” The initiator holds the student’s BCD and controls the speed with their computer and their bubbles.</div>`,
  approfondir: `
<h3>Stopping an exercise</h3>
<p>An exercise stops without negotiation if: the student holds their breath, panics, is cold, goes up alone, or if another student in the group puts themselves in danger. You do not carry on “to finish”.</p>
<h3>Going up with a student who breathes out</h3>
<p>A controlled ascent takes account of speed (to validate with your instructor, the club’s value), continuous exhalation and buoyancy. The student’s BCD is dumped progressively, not all at once.</p>
<h3>Defusing a failed exercise</h3>
<p>After a failure, you go back to a simple, successful skill before closing. The student must not be left with an impression of failure.</p>`,
  memo: [["Immediate stop", "Held breath, panic, cold, uncontrolled ascent."], ["End", "Always on a success, never on a failure."]],
  moniteur: ["What ascent speed do we teach N1 students?"],
  quiz: [
    ["Why explain an exercise on land before doing it underwater?", ["The rules require a ten-minute minimum explanation on land for each level", "The water is too cold to talk for long and you would lose half the session", "The student knows what will happen and how to stop: stress drops and practice saves time", "An exercise explained on land is considered validated for the rest of the student’s training"], "The student knows the sequence, the stop signal and what is expected: less surprise, less stress."],
    ["A student searches for their mouthpiece blindly while flailing. Which instruction improves their skill?", ["“Search around you, it must be floating near your head”, letting them fumble as they like", "“Follow your hose with your hand to the mouthpiece.”", "“Wait for me to give it back to you”, to avoid any pointless attempt on their part underwater", "“Go straight up to the surface”, which avoids wasting time with the missing mouthpiece"], "A simple, repeatable method prevents fumbling and panic."],
    ["The student fails their assisted-ascent exercise and seems upset. What do you do?", ["You go back to a simple, successful skill, then finish on a positive note", "You chain the next exercise without comment, so that they quickly forget what just happened", "You detail their mistakes for ten minutes so that they fully understand everything that failed", "You interrupt the session without saying anything and leave the student to reflect alone on what happened"], "You end on a success to preserve confidence."],
    ["Why avoid difficult exercises just before the ascent?", ["The cylinder’s air runs out faster during an exercise and you risk lacking reserve", "The bottom is darker at the end of the dive, which makes gestures harder to see", "Visibility worsens at the end of the dive because of the sediment stirred up by the students", "A tired or stressed student risks moving on to a badly controlled ascent"], "The ascent is the delicate moment (air volume): you get there calm and rested."],
    ["During the regulator release, what do you watch first?", ["That they keep their fins well aligned with the rest of their body throughout the skill", "That they smile to show they are relaxed and comfortable with the briefing instructions", "That the student keeps breathing out in small bubbles", "That they do the skill in the shortest time possible to limit the time without a regulator"], "Without a mouthpiece, holding your breath then going up is the real danger: you watch the exhalation."],
    ["Which situation requires the immediate stop of the exercise?", ["The student makes a small hand-placement mistake on top of their mask", "The student holds their breath and goes up on their own", "The student asks to start the exercise again to do the skill better next time", "The student says at the start of the exercise that their hands are a little cold, with no other sign of discomfort"], "Held breath and ascent: risk of lung overpressure. You stop and control the ascent."],
    ["The yo-yo, i.e. repeated ascents and descents, is discouraged mainly because it…", ["Taxes the ears and the body and multiplies the opportunities for a badly controlled ascent", "Tires the student’s fins and wears out their equipment faster during the pool session", "Costs session time and prevents finishing the planned programme within the allotted time", "Frightens neighbouring divers in the dive group, who do not understand the repeated movements"], "Repeated pressure variations tax the ears and the body, and encourage ascent mistakes."]
  ]
});
T("e1-piscine", {
  essentiel: `
<h3>Space and supervision</h3>
<figure data-diagram="e1a-bassin"></figure>
<h3>Frequent mistakes in the pool, and what to do</h3>
<div class="tbl"><table><thead><tr><th>Exercise</th><th>Frequent student mistake</th><th>The initiator’s response</th></tr></thead><tbody>
<tr><td>Mask clearing</td><td>Blows through the mouth</td><td>Pinch the nose on dry, “blow through your nose”</td></tr>
<tr><td>Regulator release</td><td>Holds their breath</td><td>Make “bubbles” on dry, then in the water</td></tr>
<tr><td>Stabilisation</td><td>Goes up on the inhale</td><td>Inflate/dump in small touches, breathe slowly</td></tr>
<tr><td>Finning</td><td>Pedals with the knees</td><td>Straight legs, movement from the hips</td></tr></tbody></table></div>
<div class="callout ex"><span class="eyebrow">Example instruction</span>“Kneel on the bottom, look at me. Blow small bubbles through your nose. When you want to stop, give the ‘stop’ signal.”</div>${VALIDATE}`,
  approfondir: `
<h3>Temperature and duration</h3>
<p>Even in “warm” water, a motionless beginner gets cold. You adapt the duration, plan a recovery time and keep an eye on lips and shivering.</p>
<h3>Using the pool as a tool</h3>
<p>Edge, steps, ladder, lane ropes, variable depth: you organise the exercises so that the student always has a support or an exit point.</p>
<h3>Hygiene and rules</h3>
<p>The pool rules (shower, cap, opening hours) also apply to the supervisor. The slots and their rules are set by the operator: to be known before the first session.</p>`,
  memo: [["Pool", "Defined space, visible group, equipment checked."], ["Typical mistakes", "Mask through the mouth, held breath, pedalling."]],
  moniteur: ["Who provides pool supervision (lifeguard, club supervisor) during our sessions?", "What is the maximum number per initiator in our pool?"],
  quiz: [
    ["A student goes up on every inhale during stabilisation. Which correction is the most relevant?", ["Add several kilos of weights without any other explanation about their breathing or their BCD", "Ask them to hold their breath to stay in place, to stabilise their position", "Have them breathe slowly and adjust their BCD in small touches", "Make them fin harder towards the bottom so that they hold there by leg strength alone"], "Breathing changes lung volume, so buoyancy. You work on a slow rhythm and small corrections, never on holding the breath."],
    ["Three groups are in the pool. Why ask for a space of your group’s own?", ["So that each initiator has a territory of their own, which gives more authority in front of the students", "To keep all your students in view and avoid collisions with other activities", "To impress the other groups with the progress of one’s own in a clear space", "So that students from different groups do not talk to each other during the session’s exercise"], "Seeing the whole group at every moment is the basis of pool safety."],
    ["During a regulator release, the student flails. What do you do first?", ["You put the mouthpiece back in their mouth and have them breathe out before any explanation", "You encourage them to carry on by talking calmly, so they finish what they started", "You move away for a moment to see whether they calm down by themselves, before stepping in if needed", "You leave your group to fetch the nearest instructor and ask for help"], "You put the mouthpiece back, have them breathe out, stabilise; the analysis comes afterwards."],
    ["When do you stop an exercise in the pool, even if it is almost successful?", ["When a quarter of an hour remains before the end of the slot booked by the club in the pool", "When the student asks to try one last time to do the requested skill better", "When the water temperature has dropped one degree compared with the start of the session", "When the student shivers or has bluish lips"], "Signs of cold require stopping; finishing the exercise is not the priority."],
    ["How do you stop the student waiting for their turn from getting cold?", ["Let them wait motionless, because cold is part of learning and builds character", "Send them back to the changing room unsupervised while their friend finishes the exercise", "Give them a simple observation task, at the surface, with a precise instruction", "Have them chain breath-holds at the bottom so they warm up while the other works"], "Active waiting limits cooling and keeps attention; no prolonged breath-hold, no unsupervised student."],
    ["Why put mask clearing before finning in immersion in the progression?", ["It is quicker to teach and leaves more time for finning at the end of the session", "You must know how to handle water in the mask before moving away from the edge", "Finning is dangerous for a beginner until they have received a level one certification", "The instructor requires it for equipment reasons, unrelated to the student’s progression"], "You build on the control of what is frightening before going further."],
    ["Which point must appear in the pool briefing before entering the water?", ["The signals, the sequence, the stop signal and the rallying point", "The club’s outing programme for the following months, to motivate the group of students", "The club’s depth records and the names of the divers who set them recently", "The opening hours of the snack bar and the changing room to organise the end of the slot"], "Signals, sequence, emergency stop and rallying point: the basics of a pool briefing."]
  ]
});
T("e1-cours", {
  essentiel: `
<h3>A timed 15-minute lesson</h3>
<figure data-diagram="e1a-cours"></figure>
<h3>Three typical lessons to prepare</h3>
<div class="tbl"><table><thead><tr><th>Subject</th><th>Hook</th><th>Central idea</th><th>Link with diving</th></tr></thead><tbody>
<tr><td>Ears</td><td>Empty bottle that gets crushed</td><td>Pressure increases, the air is compressed</td><td>Equalise early and often</td></tr>
<tr><td>Equipment</td><td>A regulator on the table</td><td>It supplies air at ambient pressure</td><td>Check, breathe before diving</td></tr>
<tr><td>Ascent</td><td>A balloon that inflates as it rises</td><td>The air expands: you breathe out</td><td>Go up slowly while breathing out</td></tr></tbody></table></div>
<div class="callout ex"><span class="eyebrow">Example of a check</span>“Who can tell me what happens in the ear at 5 m?” then a closed question: “Do you equalise before or after the pain?” Expected answer: before.</div>`,
  approfondir: `
<h3>Beginners’ mistakes in lessons</h3>
<ul><li>Too many ideas: aim for one idea, not three.</li><li>Overloaded slide: a readable diagram is worth ten lines.</li><li>Reading your notes: you look at the students.</li><li>Not checking: a collective “yes” proves nothing.</li></ul>
<h3>Handling a chatty or lost student</h3>
<p>An off-topic student: note their question for the end, do not cut off their interest. A lost student: rephrase differently (another example, another diagram). Never ridicule.</p>
<h3>Assessing after the lesson</h3>
<p>A three-question oral mini-quiz, or asking one student to explain to another. Peer rephrasing reveals misunderstandings.</p>`,
  memo: [["One idea", "One lesson = one main idea, one diagram, one diving example."], ["Checking", "Open questions, rephrasing, mini-quiz."]],
  moniteur: ["Which aids (board, models, tablet) does the club provide for lessons?"],
  quiz: [
    ["You are preparing a lesson on diving accidents for N1s. What is the main trap?", ["Making it too short, which leaves students without answers to their questions on the subject", "Using a diagram, which distracts from the oral explanation and weighs the lesson down unnecessarily", "Starting with a real situation, which may frighten the students before the lesson even begins", "Trying to cover everything instead of choosing one central idea"], "Beginners retain little: one lesson, one idea. The rest will go in another lesson."],
    ["After your explanation on the ears, a student rephrases that you equalise when it hurts. Your reaction?", ["You validate their sentence so as not to embarrass them in front of the group, the nuance will come with experience", "You redo the whole lesson from the start, because a wrong rephrasing proves they understood nothing", "You correct kindly: you equalise before the pain, from the first metres, and you have them rephrase", "You ask another student to correct them publicly, which will involve the group"], "A wrong rephrasing is a chance: you correct simply and have it redone."],
    ["Why build a diagram in front of the students rather than showing it ready-made?", ["It is nicer to look at and gives a livelier image of the supervisor at the board", "The student follows the reasoning step by step and remembers it better", "It avoids preparing the lesson in advance, which leaves more time for other tasks", "It takes more time in the lesson and leaves less room for the audience’s questions"], "A diagram built progressively guides attention to one piece of information at a time."],
    ["Which hook is the most effective for a lesson on the ascent?", ["Inflate a balloon then send it up in the water: what happens on the ascent?", "Announce that you will talk about Boyle-Mariotte’s law, which sets the scientific frame of the subject", "Hand out a three-page sheet that everyone will read before the discussion that follows", "Recite the club’s safety rules on the ascent, so that everyone has them in mind"], "A concrete, visual situation arouses curiosity before the explanation."],
    ["What best fixes the theory at the end of a lesson?", ["A ten-point summary on the board, which students copy in full into their logbook", "A long series of closed questions, to check each point one by one before concluding", "A round of applause to congratulate the group for the effort made during the lesson", "A link with the next dive: tomorrow, when you go down, here is what you will do"], "Theory is retained if it serves to act: the link with practice is the best anchor."],
    ["A student asks an off-topic question, interesting but which would take a long time to deal with. What do you do?", ["You answer in detail, because the group likes digressions and stays attentive afterwards", "You ignore it to save time, never coming back to it for the rest of the lesson", "You note it, thank them and come back to it at the end or in another lesson", "You change your lesson plan to deal with it thoroughly, abandoning the planned objective"], "You value the question without losing the thread of the lesson."],
    ["Which indicator shows that a lesson has reached its objective?", ["Students nod when you ask them whether they understood the notions covered", "Students explain in their own words and apply the point on the next dive", "The presenter spoke for all the planned time and was not interrupted by the group", "The board is completely filled with diagrams and notes, a sign of a rich, complete lesson"], "The proof is personal explanation and application."]
  ]
});
T("e1-public", {
  essentiel: `
<h3>A method for adapting</h3>
<figure data-diagram="e1a-adapter"></figure>
<h3>Landmarks by audience</h3>
<div class="tbl"><table><thead><tr><th>Audience</th><th>What you adapt</th><th>What you watch</th></tr></thead><tbody>
<tr><td>Children</td><td>Duration, games, equipment sized for them</td><td>Cold, sudden silence, purple lips</td></tr>
<tr><td>Teenagers</td><td>Autonomy, reasonable challenge</td><td>Risk-taking, peer gaze</td></tr>
<tr><td>Anxious adults</td><td>Gradual immersion, stop signal</td><td>Fast breathing, clinging</td></tr>
<tr><td>Seniors</td><td>Pace, wearing the equipment, recovery</td><td>Breathlessness, cold, fatigue</td></tr>
<tr><td>Disability</td><td>Communication, setup, aids</td><td>Depending on the situation: advice of a trained supervisor</td></tr></tbody></table></div>
<div class="callout ex"><span class="eyebrow">Example</span>A teenager wants to “show” his friends he can go deeper. You give him a challenge within the framework: “hold your stabilisation for 30 s at 3 m, without moving.”</div>${VALIDATE}`,
  approfondir: `
<h3>Disability: guiding and welcoming</h3>
<p>Depending on the situation (motor, sensory, mental, psychological), the welcome and the supervision change. The initiator does not improvise: they welcome, listen to the person about their needs, and rely on a trained supervisor (handisub, according to the federal qualification to be validated). They can take part in the session within this framework.</p>
<h3>Welcoming without condescension</h3>
<p>You address the person, not their companion. You ask “how can I help you?” rather than deciding for them.</p>
<h3>Medical certificate and special cases</h3>
<p>Some audiences need a specific medical certificate or medical advice: you do not decide in place of the doctor. The exact conditions are to be checked with the manager.</p>`,
  memo: [["Adapting", "Form, pace, equipment, language: never safety."], ["Observing", "Cold, breathlessness, stress: you do not wait for the complaint."], ["Disability", "Listen to the person, rely on a trained supervisor."]],
  moniteur: ["Which trained handisub or children’s supervisors can support me in our club?"],
  quiz: [
    ["A 9-year-old child, silent for a few minutes, looks at their hands and avoids your gaze. What do you do?", ["You move closer, check for cold and worry, then shorten or change the activity", "You carry on, because a silent child is generally a child concentrating on what they are doing", "You praise them loudly to motivate them in front of the other children and revive the energy", "You send them to ask another student their age for help who will understand their fear better"], "Sudden silence is a signal: children rarely say they are scared or cold."],
    ["An anxious adult hesitates to put her head under the water. What is the best approach?", ["Push her gently: she will quickly see that it is easy and her apprehension will then pass", "Offer to go down with you directly, to show her there is nothing to fear", "Explain that everyone manages it in one session, to reassure her about her abilities", "Let her give the signal for each step herself, starting where she can stand"], "Perceived control reduces anxiety: she decides when to move to the next step."],
    ["Why can a teenager be more exposed than an adult in a depth exercise?", ["They are always smaller and lighter, which complicates buoyancy at any depth", "They get colder than an adult, which exposes them more to skill errors underwater", "They may take risks to show off in front of the group", "They find it hard to understand safety instructions, which are addressed first to adults"], "The group effect pushes towards risk-taking: you offer supervised challenges and avoid one-upmanship."],
    ["What is the right reflex with a person with a disability who wants to try diving?", ["Decide their programme alone to make it easier for them, since you know the pool", "Listen to their needs, inform the manager and rely on a trained supervisor", "Refuse outright as a precaution, because no non-specialist supervisor can welcome them", "Have them sign a waiver and start the session immediately"], "The welcome is prepared with the person and with a trained supervisor; a waiver does not replace safety."],
    ["A senior who is breathless after kitting up tells you it will pass. What do you do?", ["You let them recover, you observe them and you warn the manager before any immersion", "You go diving with them, because breathlessness generally decreases once in the water", "You give them a heavier cylinder, which will help them stay stable once immersed", "You shorten the exercise to thirty seconds and have them do all the rest at the surface"], "Breathlessness at rest is a signal: you do not dive without the manager’s opinion."],
    ["According to the adaptation method, what does not change from one audience to another?", ["The session’s duration, which stays identical for all audiences whatever their age", "The vocabulary used, which must stay the same for all to avoid any confusion", "The equipment used, whatever the size and age of the person supervised", "The level of safety and the basic rules"], "You adapt the form; the substance (safety rules) stays the same, with more supervision if needed."],
    ["How do you address a person with a disability accompanied by a relative?", ["The relative, it is simpler and they have known their needs for a long time", "You avoid speaking to them so as not to embarrass them, or draw attention to their situation", "Directly to them, asking what they need", "You let the relative decide for them what is possible, they know their limits"], "Respecting the person means speaking to them directly and letting them say what they need."]
  ]
});
T("e1-cadre", {
  essentiel: `
<h3>Before, during, after: what protects</h3>
<figure data-diagram="e1a-resp"></figure>
<h3>The three responsibilities</h3>
<div class="tbl"><table><thead><tr><th>Type</th><th>What it penalises</th><th>Who pays / answers</th></tr></thead><tbody>
<tr><td>Civil</td><td>Damage caused to others</td><td>Financial compensation, covered by insurance</td></tr>
<tr><td>Criminal</td><td>An offence (recklessness, negligence, failure to assist)</td><td>The person, personal sanction</td></tr>
<tr><td>Disciplinary / administrative</td><td>Breach of the organisation’s or federation’s rules</td><td>Internal sanctions</td></tr></tbody></table></div>
<div class="callout ex"><span class="eyebrow">Example</span>A student falls in the club changing room before the session: in civil terms, the damage falls under the organisation’s insurance; in criminal terms, you look for whether there was a fault (unmarked slippery floor…).</div>${VALIDATE}`,
  approfondir: `
<h3>The duty to give assistance</h3>
<p>Everyone must assist a person in danger when they can do so without risk to themselves or others (failure to assist a person in danger: a criminal offence). For the supervisor, the duty is reinforced by their mission.</p>
<h3>Written records</h3>
<p>Session sheet, safety sheet, report: dates, names, conditions, incidents. They are the proof of careful and diligent conduct. In case of an accident, you note everything while it is fresh: time, facts, actions taken, people present.</p>
<h3>Insurance and licence</h3>
<p>The federal licence includes basic insurance; complementary individual cover is offered. The initiator checks with the club what is covered (to be validated).</p>
<h3>Image rights</h3>
<p>Photographing or filming students (especially children) requires their agreement (or that of their representatives): to be checked with the club.</p>`,
  memo: [["Civil / criminal", "Civil: repair. Criminal: personal sanction."], ["Records", "Sheet, briefing, report: proof of careful conduct."], ["Refusing", "An initiator must refuse a dangerous or out-of-framework situation."]],
  moniteur: ["Which insurance covers the initiator in our club, and what must I declare in case of an incident?", "Which documents must be filled in before each session?"],
  quiz: [
    ["A student is injured falling in the club changing room because of an unmarked slippery floor. Who can be prosecuted criminally?", ["The organisation’s insurer, who answers in place of everyone responsible for accidents occurring on site", "The person whose negligent fault is established, according to the facts", "The building manager, in all cases and whatever the possible fault", "Nobody, because an accident occurring in a sports activity remains a risk accepted by the victim"], "Criminal liability is personal and depends on the established fault. Insurance does not cover it."],
    ["What is the essential difference between civil and criminal liability?", ["Civil repairs damage, often covered by insurance; criminal punishes a personal offence", "Civil only concerns minors, criminal only the adults who supervise the activity", "Civil is optional and settled amicably, criminal is compulsory for all clubs", "Civil only concerns clubs, criminal only individuals who practise alone"], "Civil: repair. Criminal: punish. No insurance pays a criminal sanction."],
    ["A student has no valid medical certificate on the day of the session. What do you do?", ["You let them dive: the certificate’s validity is an administrative formality of no importance", "You have them sign a waiver and carry on the session normally", "You limit their depth to one metre, considering that the risk is then negligible", "You do not let them in the water and you warn the manager"], "The certificate’s validity is a condition of practice: a waiver does not replace a regulatory condition."],
    ["After a minor incident, which reflex is the most protective for the student and for you?", ["Note nothing, to avoid creating pointless administrative complications for the club", "Wait until the following week to decide whether the incident deserves to be reported to the manager", "Note the facts, the time and the actions taken while fresh, and warn the manager", "Ask the witnesses not to talk about it, so as not to worry the other students present"], "Immediate written records protect the student (follow-up) and the supervisor (proof of careful conduct)."],
    ["What does the obligation of means mean for a supervisor?", ["Guaranteeing that the student will pass their certification at the end of the training they followed", "Doing what a careful and competent supervisor would do to ensure safety", "Providing at their own expense all the rescue equipment needed for the session to run properly", "Filling in two separate safety sheets for each session they are in charge of"], "You do not promise a result; you undertake to implement reasonable means."],
    ["The DP changes the dive plan because of the current and the new instruction goes beyond your privileges. What do you do?", ["You tell them your limit and propose a solution suited to your privileges", "You apply the instruction without asking questions, since the DP decides everything", "You have the student dive in your place with another supervisor, without telling the DP of the change", "You refuse to dive while keeping silent about your reason, so as not to contradict the DP"], "Respecting the DP does not prevent you from flagging a limit; you propose a solution within the framework."],
    ["Find the mistake: “I have personal insurance, so I can exceed my privileges: in case of a fault, it will pay everything.”", ["Insurance also covers the criminal sanction, so the reasoning is correct in all cases", "Insurance is useless for an initiator, because the club always bears everything", "You would need to take out two to be really covered, but the principle remains right", "Insurance does not cover the criminal sanction and in no way legitimises exceeding the framework"], "Insurance covers civil liability, not the criminal sanction; and exceeding the framework aggravates the fault."]
  ]
});
})();
