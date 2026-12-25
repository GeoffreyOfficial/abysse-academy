/* Abysse Academy · EN content · help sheets */
(function () {
  AA.content.over("help", {
    flash: { t: "Flashcards", goL: "Review my cards", html: `<p>A <b>flashcard</b> is a small two-sided card: a <b>question</b> on the front, the <b>answer</b> on the back.</p>
        <ol><li>Read the question and answer <b>in your head</b>.</li><li>Tap “Show answer”.</li><li>Say honestly whether you knew it: <b>“I knew it”</b> or <b>“Review”</b>.</li></ol>
        <p>The app files each card in a <b>box</b>: a card you know well comes back in 1, then 3, 7, 14, 30 days. A missed card comes back right away. This is <b>spaced repetition</b>: you review just before you forget.</p>` },
    daily: { t: "Today's dive", goL: "Start today's dive", html: `<p>A set of <b>10 questions picked for you</b>: your recent mistakes, your doubts, your weakest theme, some old reminders and 2 calculations.</p><p>Do it once a day: it is the most effective way to progress (+30 XP the first time).</p>` },
    five: { t: "5-minute mode", goL: "Start 5 minutes", html: `<p>A quick mix of cards, mistakes and new material that stops by itself after 5 minutes. Ideal on the commute or while waiting for the boat.</p>` },
    quests: { t: "Quests", goL: "See my quests", html: `<p><b>Daily quests</b>: 3 small goals that change every day. <b>Tap a quest to do it</b>: the app takes you to the right place.</p>
        <p>When the bar is full, the <b>20 XP</b> are added to your total straight away: nothing to collect. All 3 quests done = a 30 XP bonus, also credited automatically.</p>
        <p><b>Chapters</b>: the big stages of your path (N2, RIFAP, Initiator…), to finish over several weeks.</p>` },
    streak: { t: "The flame: your streak", goL: "Keep my streak", html: `<p>The flame counts the <b>days in a row</b> on which you answered at least one question.</p><p>A single quiz, a single card or the question of the day is enough to keep it alight. If you skip a day, it starts again from zero.</p>` },
    xp: { t: "The bolt: your experience points (XP)", goL: "See my level", html: `<p>XP rewards what you <b>learn</b>, not the number of clicks: redoing the same quiz ten times on the same day earns almost nothing.</p>
    <table class="tu-xptab"><tr><th>Action</th><th>XP</th></tr>
    <tr><td>Lesson read (the 1st time)</td><td>25</td></tr>
    <tr><td>Correct answer to a question never answered correctly before</td><td>10</td></tr>
    <tr><td>Correct answer in spaced review (3 days or more later)</td><td>7</td></tr>
    <tr><td>Review 1 to 2 days later / the same day</td><td>4 / 1</td></tr>
    <tr><td>Generated calculation (first 15 of the day, then 1)</td><td>6</td></tr>
    <tr><td>Streak of 5 correct answers</td><td>+2 per answer</td></tr>
    <tr><td>Flash challenge with no mistakes</td><td>15</td></tr>
    <tr><td>Concept learned / mastered (once each)</td><td>15 / 25</td></tr>
    <tr><td>Gap closed (check passed)</td><td>30</td></tr>
    <tr><td>Tutor session (1 per day)</td><td>20</td></tr>
    <tr><td>Score milestones of a lesson: 50%, 80%, 100%</td><td>25 each</td></tr>
    <tr><td>Lesson set passed at 60% (1 per lesson per day)</td><td>15</td></tr>
    <tr><td>10 answers in a day (day streak: ×2 from 7 days, ×3 from 30)</td><td>10 / 20 / 30</td></tr>
    <tr><td>Mock exam finished (1 per day) / passed at 15/20 (1st time per level)</td><td>30 / 150</td></tr></table>
    <p><b>Levels.</b> Each level asks a little more than the previous one. At 20 minutes a day: level 5 in the 1st week, 10 in two weeks, 20 around six weeks, 30 around four months. The top rank, <b>Legend of the Deep</b>, arrives at level 50, after about a year and a half of regular upkeep of the whole path up to E2 (one year at 40 minutes a day). Levels keep going after that.</p>
    <p><b>Avatar.</b> 10 evolutions (levels 1, 3, 6, 10, 15, 20, 26, 32, 40 and 50) and 12 ranks.</p>` },
    cursus: { t: "The certification path", goL: "See the path", html: `<p>The road through the FFESSM levels (the French federation): <b>N1 → N2 → N3</b> to dive, <b>RIFAP</b> to rescue, <b>Initiator, N4, E2</b> to teach and lead. For each level: who it is for, entry requirements, what it allows, the exam and the equivalences (ANMP, CMAS, ISO).</p>` },
    countdown: { t: "The countdown", goL: "Change the date", html: `<p>The number of days until your exam, if you entered its date. You can change it in Settings.</p>` },
    exam: { t: "The mock exam", goL: "Quick exam", html: `<p>A timed test <b>with no correction during the test</b>, like the real day, on the world you are aiming for. At the end you get a mark out of 20 and a breakdown by theme.</p><p>The exact format of your exam must be confirmed with your instructor.</p>` },
    doubt: { t: "Doubts", goL: "Practise", html: `<p>During a quiz, tap <b>“I'm not sure”</b> (or long-press an answer) when you are not certain. Even if you answer correctly, the question will come back: a lucky right answer is not knowledge.</p>` },
    calcs: { t: "The calculation room", goL: "Practise", html: `<p>Calculations <b>drawn at random</b> every time (pressures, volumes, air autonomy, partial pressures…): never the same numbers twice. Each correction explains the method step by step.</p>` },
    apnee: { t: "The 60-second challenge", goL: "Take the challenge", html: `<p>60 seconds to answer as many questions correctly as you can. Each mistake costs you 5 seconds of air.</p>` },
    duel: { t: "The duel", goL: "Start a duel", html: `<p>Two players on the same phone answer the same questions in turn. Perfect between students at the club.</p>` },
    pc: { t: "Dive computer mode", goL: "Open", html: `<p>Dive computer screens to read: depth, time, stop, alarms. You have to say what to do.</p>` },
    scen: { t: "Accident scenarios", goL: "Open", html: `<p>A realistic situation (breathlessness, out of air, feeling unwell…): you choose the right actions, in the right order.</p>` },
    tables: { t: "The tables workshop", goL: "Open", html: `<p>Enter the decompression table of <b>your club</b> to practise reading it. The MN90 table is shown in the method questions; for a real dive, your club’s table is the one that counts.</p>` },
    calc: { t: "The dive calculator", goL: "Open", html: `<p>Tools to check a calculation: pressure, volume, air autonomy, partial pressures.</p>` },
    example: { t: "Step-by-step examples", goL: "Practise calculations", html: `<p>Each example is <b>drawn at random</b>: tap “Another example” to change the numbers. Try first on your own, then tap “Show solution” to follow each step and understand <b>why</b> it is done.</p><p>The quizzes use other numbers: learn the method, not the answer.</p>` },
    stars: { t: "Stars", goL: "See the map", html: `<p>Each theme ends with a quiz: <b>1 star</b> at 50%, <b>2</b> at 80%, <b>3</b> at 100%. One star opens the next theme (in “Learn” mode).</p><p>When every theme in a world has a star, the world's <b>boss</b> wakes up.</p>` },
    map: { t: "The map", goL: "Manage my path", html: `<p>Each <b>world</b> is a diving level (Discovery, N1, N2…). You go down theme by theme, like a real dive: the further you go, the deeper it gets.</p>
        <ul><li><b>Blinking bubble</b>: your next theme.</li><li><b>Gold</b>: theme passed (at least 1 star).</li><li><b>Padlock</b>: finish the previous theme, or set this world to “Review” in “My path”.</li><li><b>Orange “!”</b>: theme to review (not seen for a long time).</li><li><b>Boss</b> at the bottom: the world's final challenge.</li></ul>` },
    parcours: { t: "My path", goL: "Open My path", html: `<p>For each world, you choose:</p><ul><li><b>Learn</b>: full lessons, the themes open one by one.</li><li><b>Review</b>: everything is open, lessons start with “To remember”.</li><li><b>Skip</b>: the world leaves your reviews, without blocking what follows.</li></ul><p>“I got this level” records a real certification. The <b>placement test</b> validates what you already know.</p>` },
    stale: { t: "Themes to review", goL: "Review now", html: `<p>A theme you passed but <b>haven't seen for a long time</b> may fade from memory. The app flags it with an orange “!”. A short review is enough to bring it up to date.</p>` },
    errors: { t: "Questions to catch up", goL: "Catch up on my mistakes", html: `<p>Takes up the questions you got wrong. Each corrected mistake earns an XP bonus. A question leaves the list when you answer it correctly.</p>` },
    mistakes: { t: "Common mistakes", goL: "See the pitfalls", html: `<p>The classic exam traps, with <b>your</b> statistics on each. Tap a pitfall to have it explained and to practise on it.</p>` },
    qod: { t: "Question of the day", html: `<p>One question drawn each day from your open themes. Answer right on the home screen: +15 XP if it is correct. Your answer is kept until the next day.</p>` },
    validate: { t: "“To be validated with your instructor”", goL: "See the list", html: `<p>There is <b>nothing to do in the app</b>. It is the list of points the app cannot guarantee: the exact format of your exam, the version of the tables, your club's rules…</p><p>Show it to your instructor. When they have confirmed a point, tick it: it turns green. If they tell you something different, tap “Report” so we can fix the app.</p>` },
    boss: { t: "Bosses", goL: "Practise", html: `<p>At the end of each world, a boss asks you a series of questions on the whole world. Each correct answer takes one life point off it; each mistake costs you air. Beating it often opens the next world.</p>` },
    aquarium: { t: "The aquarium", goL: "Open the aquarium", html: `<p>Every species you meet in the lessons and adventures joins your aquarium. Your level makes it bigger and unlocks scenery. Feed your fish once a day: +5 XP.</p>` },
    story: { t: "Adventures", goL: "Play an adventure", html: `<p>Diving stories where <b>you choose</b> what to do. Each choice is explained: a good way to check that you can apply the lesson in a real situation.</p>` },
    sim: { t: "The simulator", goL: "Open the simulator", html: `<p>Pilot a dive: descent, ascent, stops. The app monitors your speed, your air and your saturation. Tap <b>Pause</b> (or Space) at any time to think.</p><p>A simplified teaching model: it replaces neither your tables nor your computer.</p>` },
    reports: { t: "Report a problem", goL: "My reports", html: `<p>A mistake, an unclear explanation, a source to check? Tap <b>“Report”</b> on a lesson or a question.</p><p>Your reports are kept in <b>Profile › My reports</b>. Export them as a file and send it: each report says exactly which text to fix.</p>` },
    sources: { t: "Where do the lessons come from?", goL: "All sources", html: `<p>The lessons rely on the <b>official texts</b> (the French Sports Code), the <b>federations' syllabi</b> (FFESSM, ANMP) and <b>reference books</b> on diving physics and medicine.</p><p>These are general sources: the rules change. When in doubt, the version currently in force and your instructor are always right. Uncertain points are marked “to be validated with your instructor”.</p>` },
    srs: { t: "Spaced reviews", goL: "Review now", html: `<p>Every question you have already seen now has a <b>return date</b>.</p><ul><li>Correct answer with no doubt: it comes back in 2, then 4, 9, 20 and 45 days.</li><li>Mistake or doubt: it comes back <b>tomorrow</b>.</li></ul><p>You review just before you forget: it is the most effective method for remembering long-term. Today's dive also starts with these questions.</p>` },
    explain: { t: "Explain it to me", html: `<p>When you get one wrong, tap <b>“Explain it to me”</b>: a mini-lesson built on the question you just missed opens. Your answer and the right one, a diagram of the reasoning, the passage of the lesson that covers this point (with its diagram), the calculation method if needed, and what to remember.</p><p>You set the pace: <b>Next</b> and <b>Back</b>, the keyboard arrows or a swipe. Nothing scrolls by itself.</p>` },
    carnet: { t: "The sign-off logbook", goL: "Open my logbook", html: `<p>When your instructor has gone through a theme with you (in class, in the pool or at sea), they can <b>sign it off</b>: their name, the date and a comment.</p><p>The theme then carries a tick on the map and in the lesson. You can share or download your logbook to show it at the club.</p><p class="small">The logbook is an aid for following your training: it does not replace the official booklet of your federation.</p>` },
    net: { t: "Offline and backup", html: `<p>Your progress is saved <b>on the device</b> with every answer, and a backup copy is made every day. With no network, the app keeps working normally.</p>` },
    fiches: { t: "Printable sheets", goL: "Open the sheets", html: `<p>All the “To remember” points of a level on a few pages: formulas, key points, pitfalls and, if you want, the diagrams.</p><p><b>Print</b> opens printing: choose “Save as PDF” to keep a PDF. <b>Download</b> keeps a file you can open and print later, even without the app.</p>` },
    brief: { t: "The group briefing", goL: "Give a briefing", html: `<p>Before every dive, the guide (or the buddy, in an autonomous dive) gives a briefing. Here you prepare the one for a randomly drawn dive: site, conditions, group.</p><p>In 3 steps: choose what has to be said, put it in order, then answer the group's questions. At the end you get a model briefing to read again.</p>` },
    succ: { t: "The repetitive dives workshop", goL: "Open the workshop", html: `<p>Each case takes you through the method, step by step: type of dive, repetitive-dive group, residual nitrogen, penalty, then the time and depth to read for the 2nd dive.</p><p>The MN90 table and its sub-tables are shown under each question: you read the real values.</p>` },
    week: { t: "Weekly challenges and events", goL: "See the challenges", html: `<p>Every Monday, 3 new challenges. Each one earns 50 XP, and completing all 3 gives a 100 XP bonus.</p><p>Depending on the time of year, a seasonal event offers a longer goal and a reward.</p>` },
    club: { t: "The club: duels and leaderboard", goL: "Open the club", html: `<p><b>Local duel</b>: two players on the same phone. <b>Remote duel</b>: you play 10 questions, then send the code (or the link) to a friend. They play the same questions and send you back their answer code.</p><p><b>Club leaderboard</b>: everyone shares their score card. Nothing goes through a server: everything stays on the phones.</p>` },
    maitrise: { t: "Statuses and mastery", goL: "See my progress", html: `<p>Each lesson goes through these <b>statuses</b>:</p>
        <ul><li><b>To read</b>: not read yet. Its quiz is closed.</li>
        <li><b>Read · quiz to do</b>: you marked it read, test yourself on it.</li>
        <li><b>Read · in progress</b>: you have started answering, mastery is rising.</li>
        <li><b>Learned</b>: mastery of at least 65%.</li>
        <li><b>Mastered</b>: at least 85% and all its concepts worked.</li>
        <li><b>Gap to close</b>: at least one concept missed several times.</li>
        <li><b>To review</b>: not seen for a long time.</li></ul>
        <p><b>Mastery</b> is calculated <b>concept by concept</b> (the sub-parts of a lesson) from your answers: the most recent count the most, and it drops slowly if you don't review.</p>
        <p>A <b>concept</b> is <i>fragile</i> under 45%, <i>in progress</i> up to 65%, <i>learned</i> above, <i>mastered</i> from 85% with at least 4 answers. Two mistakes in a row on a concept = a <b>gap</b>.</p>
        <p>The old stars are replaced by these statuses.</p>` },
    niveaux: { t: "Levels (N1, N2, E1…)", goL: "Levels explained", html: `<p>A <b>level</b> is a diving certification, a bit like a driving licence. <b>N</b> as in Niveau (N1, N2, N3, N4): your diver certification. <b>E</b> as in Encadrant (E1, E2): to teach.</p>
        <p>Each level lets you go a little deeper with a little more freedom: an N1 dives with a guide down to 20 m, an N2 can dive without a guide down to 20 m. RIFAP (rescue) and Nitrox (a different air) are added alongside.</p>` },
    tuteur: { t: "The tutor", goL: "See my next step", html: `<p>The tutor chooses your <b>next step</b>, in this order:</p>
        <ol><li>test a lesson you have just read;</li><li>check a gap you worked on 2 days ago;</li><li>close a gap (re-read the passage, then 5 targeted questions);</li><li>do your spaced reviews of the day;</li><li>read the next lesson on your path;</li><li>take the mock exam when everything has been read.</li></ol>
        <p>All the questions come from the <b>lessons you have read</b>. Nothing depends on an instructor: the app is made for learning on your own.</p>` }
  });
})();
