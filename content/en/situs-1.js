/* Abysse Academy · EN content · animated situations 1/8 */
(function () {
  const S = AA.content.situEN;
  S("n2-pression", "Going down the anchor line", "Calanques of Marseille · boat at anchor · bottom at 20 m · you and Léo, supervised for this first outing of the season", null, [
    ["On the boat, before jumping in", "Above you, the whole atmosphere is already weighing on you: <b>1 bar</b>. Your body is used to it, you feel nothing.", null, [["Air in your mask", "normal volume"]]],
    ["At 3 m, your ears pull", "Only 3 m of water and already <b>+0.3 bar</b>: the pressure has gone up by 30 %. The eardrum is pushed inwards. You equalise <b>before</b> it hurts, then blow a little air through your nose into the mask.", "Air spaces (middle ear, mask) keep the surface pressure as long as you don't let air into them.", [["Air in your mask", "÷ 1.3"]]],
    ["At 10 m, the pressure has doubled", "P abs = 1 + 10/10 = <b>2 bar</b>. Every volume of air has been <b>halved</b> since the surface. This is the zone where you have to equalise most often.", null, [["Air in your mask", "÷ 2"]]],
    ["On the bottom, at 20 m", "P abs = 1 + 20/10 = <b>3 bar</b>. From 10 to 20 m, the pressure has only been multiplied by <b>1.5</b>: your ears need less attention than between 0 and 10 m.", "What matters is not the number of metres but the <b>ratio</b> of pressures: ×2 between 0 and 10 m, ×1.5 between 10 and 20 m.", [["Air in your mask", "÷ 3"], ["Ratio 10 → 20 m", "× 1.5"]]],
    ["The ascent: the sensitive zone is coming", "Ascending from 10 m to the surface, the pressure is divided by 2: volumes of air <b>double</b>. BCD, lungs, suit: everything swells at once. You slow down, you dump air, you breathe out.", null, [["Ratio 10 → 0 m", "÷ 2"]]],
    ["Surface", "Back to 1 bar. You inflate your BCD and signal to the boat that everything is fine."]
  ], ["<b>P abs = 1 + depth / 10</b> at sea: 2 bar at 10 m, 3 bar at 20 m, 5 bar at 40 m.", "The pressure doubles between 0 and 10 m: that is where volumes change the most, on the way down as on the way up.", "You equalise ears and mask <b>from the first metres</b>, before it hurts."],
    ["What is the absolute pressure at 27 m, and by how much is it multiplied compared with the surface?", "P abs = 1 + 2.7 = <b>3.7 bar</b>, i.e. 3.7 times the surface pressure."]);

  S("n2-mariotte", "The BCD that runs away on the ascent", "Autonomous dive PA20 · Port-Cros drop-off · Lou (N2) and you · 20 m", ["safety stop"], [
    ["Stable at 20 m", "To be balanced on the bottom, you put <b>3 L</b> of air in your BCD, at 3 bar.", null, [["Air in the BCD", "3 L"], ["Speed", "steady"]]],
    ["You ascend without dumping air", "At 10 m (2 bar): 3 × 3 = 2 × V, so <b>V = 4.5 L</b>. The BCD has gained 1.5 L of volume: you become lighter and speed up without doing anything.", "P₁ × V₁ = P₂ × V₂: the same amount of air takes up more room when the pressure drops.", [["Air in the BCD", "4.5 L"], ["Speed", "↑ too fast"], [null]]],
    ["If you do nothing…", "At 6 m (1.6 bar), the BCD would hold <b>5.6 L</b>, then 9 L at the surface: the ascent becomes uncontrollable. That is the lung overpressure scenario if you hold your breath.", null, [["Air in the BCD", "5.6 L"]]],
    ["The right reflex", "You raise the upper dump valve (or pull the lower one), <b>breathe out</b> slowly, kick a little downwards: the speed drops. Lou does the same beside you.", null, [["Air in the BCD", "dumped"], ["Speed", "≈ 10 m/min"]]],
    ["Safety stop at 5 m", "You hold 3 minutes at 5 m. The BCD is almost empty: at this depth, a few centilitres too many are enough to make you rise.", null, [["Air in the BCD", "almost empty"]]],
    ["Surface", "You re-inflate the BCD <b>at the surface</b> to float. Ascending means dumping continuously; reaching the surface means inflating."]
  ], ["<b>P₁ × V₁ = P₂ × V₂</b> with <b>absolute</b> pressures.", "On the ascent, the air in the BCD and lungs expands: you dump air and breathe out <b>continuously</b>.", "The closer you get to the surface, the faster the expansion: the last metres need the most control."],
    ["You have 2 L of air in the BCD at 30 m. What volume at 10 m if you do not dump any?", "4 × 2 = 2 × V → <b>V = 4 L</b>: the volume doubles."]);

  S("n2-archimede", "Weighted just right, from start to finish", "15 L steel cylinder · 7 mm wetsuit · sea · 18 m", ["3 m stop"], [
    ["The surface test", "BCD empty, lungs half full: you float <b>with your eyes at water level</b>. Your weighting is right. Too much lead, and you would spend the dive compensating with the BCD.", null, [["Apparent weight", "≈ 0 kg"], ["Your pressure gauge"]]],
    ["The wetsuit compresses", "The neoprene bubbles get compressed (Boyle): your volume decreases, so does the buoyancy. You become heavier: you add a little air to the BCD.", "Buoyancy = volume × density of the water. Less volume = less buoyancy.", [["Apparent weight", "heavier"], ["Air in the BCD", "a little"]]],
    ["Lung ballast", "To get over a rock, you breathe in deeply: +2 L of volume, you rise gently. To go back down, you breathe out. It is your fine adjustment, without touching the BCD."],
    ["At the stop, cylinder at 50 bar", "You have used 15 × 150 = 2,250 L of air, i.e. ≈ <b>2.9 kg</b> (1 L of air ≈ 1.3 g). You are lighter than at the start: thanks to the initial test, you hold your stop without clinging to anything.", null, [["Your pressure gauge"], ["Cylinder lighter by", "≈ 2.9 kg"]]],
    ["And in a lake?", "Fresh water carries less (density 1 instead of 1.03). With an equipped volume of 90 L, the buoyancy drops by about 2.7 kg. Should your weighting change, and in which direction? Answer the challenge below."]
  ], ["<b>Apparent weight = real weight − volume × density of the water</b>.", "You check your weighting for the <b>end</b> of the dive: the cylinder gets several kilos lighter.", "Wetsuit compressed at depth = heavier: you compensate with the BCD, in small amounts."],
    ["From sea to lake, do you add or remove lead?", "Fresh water carries <b>less</b>: you sink more easily, so you <b>remove</b> lead (≈ 90 × 0.03 ≈ 2.7 kg for a volume of 90 L)."]);

  S("n2-dalton", "Narcosis on the wall at 38 m", "Supervised dive PE40 · N4 guide · you are with Sam (N2) · water at 15 °C", ["N₂ Pp ≈ 3.2 bar"], [
    ["At 20 m, all is well", "N₂ Pp = 3 × 0.79 = <b>2.37 bar</b>. O₂ Pp = 3 × 0.21 = 0.63 bar. No noticeable effect.", null, [["N₂ Pp"], ["O₂ Pp"]]],
    ["Around 30 m, the nitrogen makes itself felt", "N₂ Pp = 4 × 0.79 = <b>3.16 bar</b>: this is the threshold where many divers feel narcosis. You read your gauge twice to be sure of the figure.", null, [["N₂ Pp"], ["O₂ Pp"]]],
    ["At 38 m, Sam is not really there any more", "N₂ Pp = 4.8 × 0.79 = <b>3.79 bar</b>. Sam laughs into his regulator and stares at his gauge without answering your signal. He doesn't notice he is down to 100 bar.", "Narcosis acts like drunkenness: fixed ideas, euphoria or anxiety, slow reflexes. Cold and fatigue make it worse.", [["N₂ Pp"], ["O₂ Pp"]]],
    ["The remedy: ascend a few metres", "The guide takes Sam by the strap and ascends with him by 5 m. Within a minute, Sam is himself again and signals “OK”. The narcosis goes away as soon as the N₂ Pp drops.", null, [["N₂ Pp"]]],
    ["Surface: Henry takes over", "During all that time at 38 m, your body has <b>dissolved</b> nitrogen (Henry's law). On the way up, your tissues are <b>supersaturated</b>: the nitrogen comes out, gently thanks to the speed and the stops.", null, [["Tissues", "supersaturated"]]]
  ], ["<b>Pp = P abs × % of the gas</b>. At 38 m: N₂ Pp ≈ 3.8 bar.", "Narcosis: watch your buddy from around 30 m and deeper. The remedy is to <b>ascend a few metres</b>.", "Henry: the higher and longer the N₂ Pp, the more nitrogen you absorb; it comes out on the ascent."],
    ["At what depth does the O₂ Pp of air reach 1.6 bar?", "1.6 / 0.21 ≈ 7.6 bar absolute → (7.6 − 1) × 10 ≈ <b>66 m</b>: well beyond the 60 m allowed on air."]);

  S("n2-physio", "Out of breath against the current", "Autonomy PA20 · Banyuls · current picking up · 18 m", null, [
    ["The current strengthens", "To reach the rock, you kick hard. Your heart speeds up, and so does your breathing.", null, [["Breathing", "16 / min"], ["Your pressure gauge"]]],
    ["“I'm out of air!”", "Your breathing becomes <b>short and fast</b>. You feel you have no air left, yet your gauge reads 140 bar.", "It is not O₂ that is lacking: <b>CO₂</b> is building up because you are no longer breathing out fully. Dense air at 2.8 bar flows less easily through the regulator and bronchi.", [["Breathing", "30 / min"], ["CO₂", "rising"], ["Your pressure gauge"]]],
    ["Stop: we stop and breathe out", "You hold on to the rock, stop kicking and give Noé the “out of breath” signal. You <b>breathe out slowly</b> and fully, then breathe in calmly.", null, [["Breathing", "slowing"]]],
    ["Back to calm", "In one to two minutes, the rate comes back down. You ascend a little and turn your back to the current: you go back with it.", null, [["Breathing", "14 / min"], ["Your pressure gauge"]]],
    ["Exit with a margin", "Your effort cost a lot of air: you cut the dive short. And hard exertion also favours decompression sickness: no violent effort afterwards.", null, [["Your pressure gauge"]]]
  ], ["The urge to breathe comes mostly from <b>CO₂</b>, not from a lack of O₂.", "Out of breath: <b>stop the effort</b>, hold on, <b>breathe out slowly</b>, tell your buddy.", "The deeper you are, the denser the air: effort makes you breathless faster."],
    ["Why does breathing in harder make breathlessness worse?", "Because the problem is the CO₂ that stays in the lungs: it is the <b>exhalation</b> you need to lengthen to get rid of it."]);

  S("n2-accidents", "“My shoulder is pulling”", "Supervised dive at 35 m · 30 min · back to the boat · Hugo (N2) is in your group", null, [
    ["A normal dive", "35 m, stops done according to the guide's computer. Nothing unusual underwater."],
    ["On the boat, Hugo carries his cylinder", "He hoists his cylinder at arm's length and strains to climb the ladder with it. Exertion just after the dive favours bubbles."],
    ["20 minutes later", "Hugo is <b>very tired</b>, scratching his forearm and says his shoulder “pulls”. He thinks it is a wrong movement.", "Unusual fatigue, itching, joint pain after a dive: these are possible signs of <b>DCS</b>. You don't look for another explanation.", [["Signs", "fatigue · skin · shoulder"]]],
    ["You alert the DP", "Hugo is laid down and put on <b>oxygen</b> with a high-flow mask (≈ 15 L/min). The DP calls the <b>CROSS</b> (VHF channel 16 or 196). He is given still water, covered, and the time and parameters are noted.", null, [["O₂", "15 L/min"], ["Alert", "CROSS · 196 / VHF 16"]]],
    ["In the chamber", "The doctor confirms DCS and treats it in a hyperbaric chamber. Thanks to the quick oxygen and alert, Hugo recovers with no after-effects."]
  ], ["Any sign after a dive is an <b>accident until proven otherwise</b>.", "Action no. 1: high-flow <b>oxygen</b> and <b>alert</b>, without waiting.", "You <b>never</b> put a victim back in the water to “redo a stop”."],
    ["Why does pure oxygen help in the case of DCS?", "By breathing 100 % O₂, the N₂ Pp in the lungs falls almost to zero: the nitrogen from the bubbles and tissues comes out faster, and poorly supplied tissues get more oxygen."]);

  S("n2-deco-vitesse", "Ascending at the right speed", "Dive to 30 m · computer and table · example of a method (fictional stops, use your official table)", ["6 m", "3 m"], [
    ["Immersion: the clock starts", "<b>Dive time</b> is counted from the moment you leave the surface until the <b>start of the ascent</b>."],
    ["On the bottom, at 30 m", "Maximum depth of the dive: it is what counts for the table, even if you only stay there an instant.", null, [["Max depth", "30 m"]]],
    ["Start of the ascent at 25 min", "Max depth 30 m, time 25 min: that is the line you read in the table. If your time is not in the table, you take the <b>next higher</b> time.", null, [["Dive time", "25 min"], ["Max depth", "30 m"]]],
    ["From the bottom to the first stop: 15 to 17 m/min", "30 → 6 m = 24 m at 15 m/min: ≈ <b>1 min 36 s</b>. Your computer often asks for slower (≈ 10 m/min): you follow the slowest instruction.", null, [["MN90 speed", "15 to 17 m/min"]]],
    ["Stop at 6 m", "You stay at 6 m for the time indicated: stop depth = <b>chest</b> at 6 m, stabilised, without holding on to the line that moves with the swell.", null, [["Stop", "6 m"]]],
    ["Between stops: 6 m/min", "6 → 3 m = 3 m at 6 m/min: <b>30 seconds</b>. Slowly: that is where the nitrogen comes out the most.", null, [["Speed", "6 m/min"]]],
    ["Stop at 3 m", "Usually the longest. You use it to watch your teammates and your air.", null, [["Your pressure gauge"]]],
    ["3 m → surface in 30 s", "Still at 6 m/min. At the surface, you stay calm, with no effort: the tissues keep giving up their nitrogen for hours."]
  ], ["Dive time: from immersion to the <b>start of the ascent</b>.", "MN90: <b>15 to 17 m/min</b> to the 1st stop, then <b>6 m/min</b>.", "Depth or time missing from the table: take the <b>next higher</b> value."],
    ["You start your ascent at 23 m after 42 min. Which line of the table do you read?", "Depth <b>25 m</b> (the next higher value above 23 m) and the time <b>next higher than or equal to 42 min</b> in that line."]);

  S("n2-deco-rapide", "Fast ascent: the MN90 procedure", "Dive to 26 m · Jules's inflator gets stuck inflating · no signs or discomfort at the surface", ["half depth 13 m", "3 m"], [
    ["The BCD inflates on its own", "The inflate button stays jammed. Jules heads for the surface; you can't hold him back."],
    ["Surface in under a minute", "Speed well above 17 m/min: it is a <b>fast ascent</b>. Jules has no pain or symptoms, and neither do you.", null, [["Speed", "> 17 m/min"]]],
    ["Re-immersion in under 3 min", "With the inflator disconnected and no signs, you go back down <b>to half the maximum depth</b> (13 m) within 3 minutes, and stay there <b>5 min</b>.", "Recompress any bubbles early, before they grow.", [["Half depth", "26 ÷ 2 = 13 m"], ["Time", "5 min"]]],
    ["The stops are recalculated", "Time taken into account: from the <b>first immersion</b> to the end of the 5-minute stop. Depth: the <b>maximum</b> (26 m → 28 m line). You read the stops of that line, with <b>at least 2 min at 3 m</b>.", null, [["Reading depth", "max reached"]]],
    ["Stops, then exit", "You make the stops, exit calmly, and tell the DP. Jules does not dive again that day and is monitored."],
    ["And if there were signs?", "If one of you had a sign of an accident, or if the 3 minutes were exceeded: <b>no re-immersion</b>. Oxygen, alert, evacuation."]
  ], ["Fast ascent without signs: re-immersion <b>within 3 min</b> at <b>half depth</b> for <b>5 min</b>, then stops for the max depth with the total time, 3 m for at least 2 min.", "With a sign or out of time: <b>never</b> re-immersion, O₂ and alert.", "To be validated with your club's federal table: exact procedures and times."],
    ["Fast ascent from 34 m, no signs. To what depth do you go back down?", "To half depth: <b>17 m</b>, for 5 min, within the 3 min after leaving the water."]);

  S("n2-materiel", "The regulator freezes in the lake", "Lake Annecy in April · water at 8 °C · cylinder with two outlets, two complete regulators", null, [
    ["Cold-water preparation", "Cylinder fitted with <b>two 1st stages</b> on two independent outlets. You don't breathe from your regulator before immersion: expanding air cools it.", null, [["Water", "8 °C"]]],
    ["You inflate your BCD for a long time", "A big flow of air through an icy regulator… The 2nd stage starts to hiss: <b>free-flow</b>.", "The expansion of the air cools the mechanism strongly: in cold water, ice can lock it open.", [["Regulator", "free-flow"], ["Your pressure gauge"]]],
    ["Switch to the other regulator", "You take the regulator on the <b>other outlet</b>. Your buddy closes the valve of the outlet that is free-flowing. The cylinder stops emptying.", null, [["Regulator 2", "OK"], ["Your pressure gauge"]]],
    ["Controlled ascent", "“Ascend” signal. You ascend together, slowly, with a safety stop, without big BCD inflations.", null, [["Your pressure gauge"]]],
    ["Afterwards", "The regulator dries, somewhere warm, and goes for servicing. You note the incident and rinse in fresh water, dry cap in place."]
  ], ["1st stage: cylinder HP → <b>intermediate pressure</b> (≈ ambient + 8 to 10 bar). 2nd stage: air at <b>ambient pressure</b>, on demand.", "Cold water: two complete regulators on <b>two outlets</b>; avoid big flows.", "Free-flow: switch to the other source and <b>close the valve</b> at fault."],
    ["Why do you need two independent outlets and not only an octopus?", "An octopus is connected to the <b>same 1st stage</b>: if that 1st stage freezes, both 2nd stages free-flow. Two outlets let you close the one that has the problem."]);

  S("n2-regles", "Your first autonomous outing", "Club in Brittany · the DP forms the groups · you and Inès, N2, in PA20", ["PA20 limit: 20 m"], [
    ["At the club desk", "The DP checks your <b>N2 card</b>, your <b>licence</b> (insurance), your <b>medical certificate</b> and your logbook. They decide whether to let you dive autonomously.", null, [["Qualification", "PA20 · PE40"]]],
    ["The DP's parameters", "“You two, autonomous: <b>20 m max</b>, <b>40 min</b>, back at the boat with 50 bar.” They note them on the <b>safety sheet</b>.", null, [["Parameters", "20 m · 40 min"]]],
    ["Mandatory equipment", "Each: BCD (inflatable system), a <b>second regulator</b> to give air without sharing the mouthpiece, and the means to manage your dive and ascent (<b>computer</b> or watch, depth gauge and tables). Plus a surface marker buoy.", null, [["Buddy check", "done"]]],
    ["A grouper at 24 m…", "It is right there, deeper. But your parameters are clear: you stay above <b>20 m</b>. In autonomy, it is you who enforce the rule."],
    ["Return and report", "On board, you give the DP your <b>max depth and time</b> and any incident. They record them on the sheet. Alpha flag up as long as divers are in the water."]
  ], ["N2: <b>PE40</b> (supervised down to 40 m) and <b>PA20</b> (autonomous down to 20 m, 3 autonomous divers max, at the DP's decision).", "The DP sets the parameters and keeps the safety sheet: they have the last word.", "Autonomy = BCD, backup regulator, computer (or watch, depth gauge, tables), plus a surface marker buoy. To be validated with your club."],
    ["Your N2 buddy wants to go down to 25 m “just two minutes”. What do you answer?", "No: in PA20, the limit is <b>20 m</b> and those are the parameters set by the DP. Exceeding them means diving outside the framework, without assurance of proper handling."]);
})();
