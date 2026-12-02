/* Abysse Academy · EN content · badges (overlay by id: [name, description]) */
(function () {
  const T = {
    first: ["First bubble", "Finish a first quiz"], reader: ["Bookworm", "Read 5 courses"], deep: ["Deeper", "Read 3 “Go deeper” parts"],
    perfect: ["Flawless", "100 % on a topic"], combo5: ["Combo ×5", "5 correct answers in a row"], combo10: ["Combo ×10", "10 correct answers in a row"],
    half: ["Mid-depth", "5 N2 courses passed at 50 % or more"], bottom: ["Touched the bottom", "All N2 courses passed at 50 % or more"],
    gold: ["Golden Abyss", "All N2 courses passed at 100 %"], exam: ["Ready for the written exam", "15/20 on a mock exam"],
    examfull: ["Full test", "Finish a full exam"], apnee: ["Breath-hold diver", "8 correct answers in the breath-hold challenge"],
    rescue: ["Rescuer", "Rescue 10 mistakes"], daily: ["Ritual", "Finish a daily dive"], daily5: ["Pro routine", "5 daily dives"],
    flash: ["Elephant memory", "Review 50 flashcards"], scen: ["Good reflex", "Pass all the scenarios"], sim: ["Clean dive", "Simulator: a dive with no alert"],
    table: ["My table", "Enter 5 lines of your table"], duel: ["Duellist", "Play a duel"], pa20: ["Autonomous", "“Diving autonomously (PA20)” course passed at 80 %"],
    rifap: ["First aider", "All RIFAP courses passed at 50 % or more"], e2: ["Heading for E1", "A first E1 course passed at 50 % or more"],
    keep: ["Nothing is lost", "Review a “To review” topic"], validated: ["Validated by the instructor", "3 courses validated with your instructor"],
    quest1: ["N2 chapter finished", "Finish the N2 · PA20 quest"], streak3: ["Regular", "3 days in a row"], streak7: ["Blue week", "7 days in a row"],
    streak30: ["Month of the deep", "30 days in a row"], lvl5: ["Stabilised", "Reach level 5"], "boss-n2": ["Guardian defeated", "Beat the N2 world boss"],
    "boss-all": ["Boss hunter", "Beat the 3 bosses"], story1: ["Storyteller of the deep", "Finish an adventure"], five5: ["Diver in a hurry", "Finish 5 “5 minutes” sessions"],
    gloss20: ["Living dictionary", "Open 20 glossary words"], aqua10: ["Aquarist", "10 species in your aquarium"], brief1: ["Briefer", "Pass a group briefing"],
    succ1: ["Master of successive dives", "Solve 5 successive dives with no mistakes"], week1: ["Perfect week", "Finish the 3 challenges of a week"],
    event1: ["Seasonal", "Finish a seasonal event"], rduel1: ["Remote duel", "Play a remote duel with a code"],
    "tu-read-decouverte": ["Discovery library", "Read all the Discovery courses"], "tu-exam-decouverte": ["Intro dive passed", "Pass the full Discovery mock exam (15/20 or more)"],
    "tu-read-n1": ["N1 library", "Read all the N1 courses"], "tu-exam-n1": ["Supervised diver", "Pass the full N1 mock exam (15/20 or more)"],
    "tu-read-n2": ["N2 library", "Read all the N2 courses"], "tu-exam-n2": ["Autonomous at 20 m", "Pass the full N2 mock exam (15/20 or more)"],
    "tu-read-rifap": ["RIFAP library", "Read all the RIFAP courses"], "tu-exam-rifap": ["Trained first aider", "Pass the full RIFAP mock exam (15/20 or more)"],
    "tu-read-nitrox": ["Nitrox library", "Read all the Nitrox courses"], "tu-exam-nitrox": ["Enriched air", "Pass the full Nitrox mock exam (15/20 or more)"],
    "tu-read-n3": ["N3 library", "Read all the N3 courses"], "tu-exam-n3": ["Autonomous at 60 m", "Pass the full N3 mock exam (15/20 or more)"],
    "tu-read-e1": ["E1 library", "Read all the E1 courses"], "tu-exam-e1": ["Budding initiator", "Pass the full E1 mock exam (15/20 or more)"],
    "tu-read-n4": ["N4 library", "Read all the N4 courses"], "tu-exam-n4": ["Dive guide", "Pass the full N4 mock exam (15/20 or more)"],
    "tu-read-e2": ["E2 library", "Read all the E2 courses"], "tu-exam-e2": ["Instructor in sight", "Pass the full E2 mock exam (15/20 or more)"],
    "tu-read1": ["First reading", "Mark a first course as read"], "tu-read25": ["Avid reader", "25 courses read"], "tu-readall": ["Living encyclopedia", "All courses read, from Discovery to E2"],
    "tu-not1": ["Click", "First concept acquired"], "tu-not10": ["Sinking in", "10 concepts acquired"], "tu-not40": ["Well-formed mind", "40 concepts acquired"],
    "tu-not100": ["Solid knowledge", "100 concepts acquired"], "tu-mas10": ["Mastery", "10 concepts mastered"], "tu-mas50": ["Expertise", "50 concepts mastered"],
    "tu-mas100": ["Encyclopaedist", "100 concepts mastered"], "tu-gap1": ["Gap filled", "Pass a check after a gap"], "tu-gap10": ["Nothing escapes me", "10 gaps filled"],
    "tu-ecl1": ["Flash", "A lightning challenge with no mistakes"], "tu-ecl10": ["Storm of knowledge", "10 lightning challenges with no mistakes"],
    "tu-ses5": ["Good student", "5 tutor sessions"], "tu-ses30": ["Loyal to the tutor", "30 tutor sessions"], "tu-ses100": ["Inseparable", "100 tutor sessions"],
    "tu-ans500": ["500 answers", "Answer 500 questions"], "tu-ans2000": ["2,000 answers", "Answer 2,000 questions"], "tu-ans5000": ["5,000 answers", "Answer 5,000 questions"],
    "tu-str60": ["Two months of bubbles", "60 days in a row"], "tu-str100": ["Centenarian", "100 days in a row"], "tu-str365": ["A year underwater", "365 days in a row"],
    "tu-lv10": ["Level 10", "Reach level 10"], "tu-lv20": ["Level 20", "Reach level 20"], "tu-lv30": ["Level 30", "Reach level 30"], "tu-lv40": ["Level 40", "Reach level 40"],
    "tu-lv50": ["Legend of the abyss", "Reach level 50"], story5: ["Storyteller of the depths", "Finish 5 adventures"], story12: ["All the lives of the diver", "Finish all 12 adventures"]
  };
  const o = {}; for (const id in T) o[id] = { name: T[id][0], desc: T[id][1] };
  AA.content.over("badges", o);
})();
