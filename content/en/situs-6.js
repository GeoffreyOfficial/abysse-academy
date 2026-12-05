/* Abysse Academy · EN content · animated situations 6/8 */
(function () {
  const S = AA.content.situEN;
  S("n3-situ-tables", "A successive dive with the table", "Morning at 35 m, afternoon at 25 m · interval of 3h30 · your club's table", null, [
    ["1st dive", "You read the 35 m line at the real time: stops, and <b>group letter</b> on exit."],
    ["Interval of 3h30", "With the letter and the interval, the 2nd table gives the <b>residual nitrogen</b>. The longer the interval, the lower it is.", null, [["Interval", "3h30"]]],
    ["The penalty", "Residual nitrogen + depth of the 2nd dive (25 m) → the 3rd table gives a <b>penalty</b> in minutes.", null, [["Notional time", "actual + penalty"]]],
    ["2nd dive", "You read the stops on the 25 m line with the notional time. Your computer keeps the history: you must not change it between the two."],
    ["Decreasing depth", "You do the deepest first: a successive dive deeper than the first is not recommended."]
  ], ["Successive: letter → residual nitrogen → penalty → notional time.", "The deepest first.", "Values: those of your official table."], null);

  S("n3-situ-nuit", "Night dive", "Sheltered cove · 18 m · two torches each · light stick on the cylinder", null, [
    ["Prepare by day", "Scout the site by day, agree on torch signals: circle = OK, swaying = not OK, light your hand to make a signal."],
    ["Night life", "Octopuses, cuttlefish, crustaceans coming out. You light beside the animals, not straight into their eyes."],
    ["Fading torch", "Your main torch flickers: you switch to your backup torch and signal it. The dive ends."],
    ["Back to the exit point", "The fire lit on the shore is your landmark. You exit where you went in."]
  ], ["Two torches per diver, agreed torch signals.", "Scout the site by day.", "Torch failure = end of the dive."], null);

  S("n3-situ-bloc", "At the compressor", "Club filling station · 15 L steel cylinders, working pressure 230 bar", null, [
    ["Check before filling", "TIV and requalification dates valid, stamps legible, no impact marks or rust. Otherwise: no filling."],
    ["Fill in water", "Cylinder in a tub of cold water, clean valve, slow filling: compression heats the cylinder.", null, [["Filling", "230 bar hot"]]],
    ["The cylinder cools", "Filled to 230 bar at 45 °C, it drops to 230 × 293 / 318 ≈ <b>212 bar</b> at 20 °C. It is not a leak.", null, [["After cooling", "≈ 212 bar"]]],
    ["Store and transport", "Upright and tied, or lying down and wedged; never in the sun or in a scorching boot."]
  ], ["TIV and requalification up to date, otherwise no filling.", "Temperature changes the pressure: P / T constant.", "Slow filling, cylinder kept cool."], null);

  S("n4-situ-air", "Managing the air of three divers", "You guide three N2 divers at 35 m · 12 and 15 L cylinders", null, [
    ["At the briefing", "“You call me 100 bar and 70 bar. We turn around on the first one to reach 100 bar.”"],
    ["The hungriest", "Lucie, 12 L cylinder, is at 120 bar when the others are at 150. On a 12 L, each bar is worth less air: she runs the dive.", null, [["Lucie's pressure gauge"], ["The others"]]],
    ["Turnaround", "100 bar for Lucie: you turn around. You need air for the ascent, the stops and a reserve for an air-share.", null, [["Lucie's pressure gauge"]]],
    ["Stop", "Lucie reaches the stop with 55 bar: the calculation held.", null, [["Lucie's pressure gauge"]]]
  ], ["The group is managed on the diver with the least air.", "Turnaround planned at the briefing, with clear thresholds.", "Keep enough to cover an air-share at the stop."], null);

  S("n4-situ-orga", "The guide receives their group", "The DP entrusts you with two N1 divers and a PE40 · site at 30 m", null, [
    ["Qualifications decide", "Two N1 (PE20) and a PE40: the group goes down at most to the depth of the least qualified, <b>20 m</b>.", null, [["Max depth", "20 m"]]],
    ["The DP's parameters", "20 m, 40 min, back to the anchor. You note them, and ask what to do in case of a problem."],
    ["Your briefing", "Site, sequence, signals, air, lost group, stop. Then check everyone's equipment."],
    ["Return", "Actual parameters to the DP for the safety sheet."]
  ], ["The group dives within the limits of its least qualified diver.", "The guide applies the DP's parameters.", "Briefing, check, report."], null);

  S("n4-situ-deco", "Different computers in the group", "You guide three divers · 32 m · three computer brands (fictional values)", null, [
    ["Three screens", "Yours: NDL 6. Max's: a 2 min stop. Sara's: NDL 9.", null, null],
    ["You follow the most conservative", "You are already ascending: by staying on the bottom, Max's stop would get longer."],
    ["A stop for everyone", "The whole group does Max's stop, then a safety stop.", null, null],
    ["Surface", "Nobody leaves before the others."]
  ], ["You follow the most conservative computer.", "The guide anticipates: they ascend before the stops get longer.", "One computer per diver, all day."], null);

  S("n4-situ-physio", "A diver panics on the bottom", "You guide two N2 divers at 30 m · poor visibility", null, [
    ["The warning signs", "Wide-open eyes, fast breathing, disorganised movements: Tom is panicking."],
    ["Grab them before they bolt", "You hold them facing you by the BCD: panic means the risk of a breath-hold ascent (lung overpressure)."],
    ["Make them breathe out", "You show “breathe out”, you control the buoyancy for two. Shallower, they calm down."],
    ["Stops under control", "You keep them facing you to the end, and you keep an eye on your other diver."]
  ], ["Panic: risk of a breath-hold ascent.", "Grab, make them breathe out, manage the buoyancy for two.", "Never forget the other divers."], null);

  S("n4-situ-phys", "Calculating the group's air endurance", "Three divers · 30 m · 12 L cylinders at 200 bar · reserve 50 bar · 20 L/min at the surface", null, [
    ["Usable air", "12 × (200 − 50) = <b>1,800 L</b> per diver.", null, [["Usable air", "1,800 L"]]],
    ["Consumption at depth", "20 × 4 = <b>80 L/min</b> at 30 m. Theoretical endurance: 1,800 / 80 ≈ <b>22 min</b>, ascent included.", null, [["Consumption at 30 m", "80 L/min"], ["Endurance", "≈ 22 min"]]],
    ["With a stressed diver", "If they use 30 L/min: 120 L/min at depth, 15 min. They decide.", null, [["Endurance", "≈ 15 min"]]],
    ["Build in a margin", "The guide plans 15 min on the bottom and keeps the reserve untouched for the unexpected."]
  ], ["Endurance = volume × usable pressure ÷ (consumption × P abs).", "Plan on the hungriest.", "Always keep the reserve."], null);

  S("n4-situ-acc", "He ascended holding his breath", "You guide two N1 divers at 15 m · a student drops their regulator and heads for the surface", null, [
    ["He lets go of everything", "Mask full of water, he panics and ascends holding his breath."],
    ["At the surface", "15 m → surface: the air in his lungs wanted to take up <b>2.5 times</b> more room. You ascend fast but breathing out, with the other student.", null, [["Lung air (without breathing out)", "× 2.5"]]],
    ["Signs", "Coughing, chest pain: <b>lung overpressure</b> possible. Distress signal to the boat."],
    ["Care", "On board: lying down, oxygen, alert. No re-immersion."]
  ], ["Overpressure: breath-holding on the ascent, even from shallow depth.", "The guide keeps physical contact with fragile students.", "O₂, alert, never re-immersion."], null);

  S("n4-situ-modele", "Why slow tissues decide", "Two very different dives · compartment model (illustration)", null, [
    ["Short and deep", "50 m for 10 min: the <b>fast</b> tissues (half-time 5 to 10 min) load up a lot. They are the ones that impose the deep stops."],
    ["Surface", "The fast tissues empty quickly; the slow ones have barely started to load."],
    ["Long and shallow", "18 m for 60 min: the <b>slow</b> tissues (half-time 60 to 120 min) load up in turn. They are the ones that decide the stop at 3 m and the interval before flying."],
    ["The next day", "The slow tissues keep nitrogen for several hours: hence the intervals of 12 h or more to reset the counters to zero."]
  ], ["Compartments with different half-times: each loads at its own speed.", "Deep and short: fast tissues. Long and shallow: slow tissues.", "A tissue supersaturated beyond its threshold imposes a stop."], null);
})();
