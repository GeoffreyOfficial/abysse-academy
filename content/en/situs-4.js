/* Abysse Academy · EN content · animated situations 4/8 */
(function () {
  const S = AA.content.situEN;
  S("r-situ-role", "RIFAP on a club boat", "Outing with 16 divers · you are the RIFAP-trained diver named by the DP", null, [
    ["Before leaving", "You check the rescue equipment: full <b>oxygen</b> cylinder, masks, bag-valve mask, first-aid kit, blanket, water, evacuation sheet, means of alert."],
    ["During the dives", "You stay available and watch the divers coming up: face, behaviour, complaints."],
    ["A diver unwell", "You know what to do: make safe, give oxygen, have the alarm raised, monitor. The DP directs, you act."],
    ["Afterwards", "You put the equipment back in order and report what is missing (cylinder to refill)."]
  ], ["The RIFAP-trained diver knows how to deal with a diving accident until help arrives.", "They know and check the rescue equipment.", "They act under the DP's direction."], null);

  S("r-situ-alerte", "Raising the alarm from the boat", "Off Cassis · a diver suspected of DCS · VHF on board", null, [
    ["Who to call?", "At sea: the <b>CROSS</b>, by VHF <b>channel 16</b> or <b>196</b> by phone. On land: 15 or 112."],
    ["The message", "Who is calling and from where (boat name, GPS position), what is happening, number of victims, their condition, what has been done (oxygen), the dive parameters.", null, [["Position", "43°11' N 5°32' E"]]],
    ["Don't hang up first", "The CROSS asks questions, connects you to a doctor and decides the means of evacuation."],
    ["Stay reachable", "Channel 16 on watch, phone free. You prepare the landing point given."]
  ], ["Sea: CROSS (VHF 16, 196). Land: 15 or 112.", "Complete message: who, where, what, how many, condition, actions taken.", "You don't hang up first."], null);

  S("r-situ-vict", "Unconscious, but breathing", "Diver brought up unconscious, taken out of the water · she is breathing", null, [
    ["She doesn't respond", "You talk to her, squeeze her hand: no response. You open the airway: head tilted back, chin lifted."],
    ["Is she breathing?", "You look at her belly, listen, feel the breath for <b>10 seconds</b>: she is breathing normally."],
    ["Recovery position", "You turn her onto her side (PLS): her tongue no longer blocks the throat, and any vomit drains out."],
    ["Oxygen and alert", "High-concentration mask, <b>15 L/min</b>. The alert has been raised. You cover her.", null, [["Oxygen", "15 L/min"]]],
    ["Monitor non-stop", "You check her breathing continuously: if it stops, you move straight to CPR."]
  ], ["Unconscious and breathing: <b>PLS</b> + oxygen + alert.", "Breathing checked for 10 s, then monitored continuously.", "Breathing stops: CPR immediately."], null);

  S("r-situ-cas", "Two victims, one RIFAP diver", "Back from a dive to 38 m · two divers complain", null, [
    ["Triage", "Marc has itching. Léa has a weak leg and slurred speech: <b>neurological signs</b>, she is the more serious."],
    ["Oxygen for both", "One cylinder, two masks if possible; otherwise Léa first. You ask another trained diver for help.", null, [["Oxygen", "2 victims"]]],
    ["Alert", "The DP raises the alarm with the CROSS, specifying <b>two victims</b>: the rescue services plan accordingly."],
    ["Managing the oxygen", "You watch the cylinder pressure: at 15 L/min, a 5 L cylinder at 200 bar lasts ≈ 1,000 / 15 ≈ <b>1 h</b>. For two, half that.", null, [["O₂ cylinder"]]],
    ["Evacuation", "Both go to the chamber, with their parameters noted on the sheet."]
  ], ["Several victims: treat the most serious first.", "Work out how long the available oxygen will last.", "Ask the other divers for help."], null);

  S("r-situ-bilan", "Getting the victim to talk", "Diver tired after a dive to 30 m · conscious", null, [
    ["What you see", "He is pale, rubbing his shoulder, answering slowly. You note the time."],
    ["What he says", "“Since when? Where does it hurt? Tingling, dizziness, nausea?” And the dive: depth, time, stops, fast ascent?", null, [["Dive", "30 m · 35 min"]]],
    ["What you look for", "Strength of arms and legs, sensation, speech, vision, balance. A slightly weak leg changes everything."],
    ["Passing it on", "You give the DP and the rescue services a clear assessment: signs, time of onset, parameters, actions taken."]
  ], ["Assessment: what you see, what the victim says, what you look for.", "Note the times and the dive parameters.", "Repeat the assessment regularly: it changes."], null);

  S("r-situ-sortie", "Hauling a victim onto the boat", "Exhausted diver at the surface · RIB · small swell", null, [
    ["At the surface", "BCD inflated, weights dropped, mask pushed up: he floats effortlessly."],
    ["Unkit in the water", "You remove the cylinder and BCD: on board, they would weigh 15 to 20 kg too much."],
    ["Haul with two people", "Two people on board take him under the armpits, pulling with their legs, in time with the swell."],
    ["Lay down and give oxygen", "Sheltered, lying down, covered, oxygen if needed, and assessment."]
  ], ["Make the victim buoyant: BCD inflated, weights dropped.", "Unkit in the water before hauling.", "Haul with several people, without hurting yourselves."], null);

  S("r-situ-acc", "DCS or overpressure?", "Dive to 25 m · panic and breath-hold ascent · back on board", null, [
    ["Right at the exit", "He coughs, spits a little frothy blood, has chest pain: this is the picture of <b>lung overpressure</b>."],
    ["Same action plan", "Whether you think DCS or overpressure: lying down, <b>oxygen</b>, alert, monitoring. You don't look for the right name before acting.", null, [["Oxygen", "15 L/min"]]],
    ["Give nothing to drink?", "If he has altered consciousness or vomits, nothing by mouth. Otherwise still water in small sips."],
    ["Passing it on", "Fast breath-hold ascent from 25 m: that is the key information for the doctor."]
  ], ["Overpressure: rapid signs, chest, cough, bloody sputum, neurological problems.", "DCS: often within the hour, fatigue, skin, joints, neurological.", "Identical action plan: O₂, alert, monitoring."], null);

  S("nx-situ-secu", "The cylinder that wasn't yours", "Nitrox outing · several Nx32 and Nx36 cylinders on deck", ["Nx36 MOD: 28.9 m"], [
    ["Analyse your own cylinder", "Your buddy took the next cylinder without analysing it. The analyser shows <b>36 %</b>, not 32 %: he nearly dived to 32 m with an Nx36.", null, [["Analysis", "36 %"]]],
    ["Recalculate the MOD", "MOD at 1.4 bar = (1.4 / 0.36 − 1) × 10 ≈ <b>28.9 m</b>. The site goes down to 32 m: you stay above 28 m.", null, [["MOD", "28.9 m"]]],
    ["Label and set", "He writes the percentage, MOD, date and name, and sets his computer to 36 %."],
    ["On the bottom, below the MOD", "O₂ Pp = 3.7 × 0.36 = <b>1.33 bar</b>: under the limit of 1.4.", null, [["O₂ Pp"]]]
  ], ["Everyone analyses <b>their own</b> cylinder, before every dive.", "Label: %, MOD, date, name.", "Computer set to the analysed %."], null);

  S("nx-situ-pratique", "Filling and diving nitrox", "Club filling station · dedicated nitrox cylinder", null, [
    ["A dedicated cylinder", "Cylinder marked nitrox, valve and regulator oxygen-compatible, clean and free of ordinary grease: pressurised O₂ can ignite on contact with grease."],
    ["After filling", "You let the mix homogenise, then analyse, and write it in the log and on the label.", null, [["Analysis", "32.4 %"]]],
    ["During the dive", "Nitrox gives more no-stop time than air at 25 m: you keep a margin and still make the safety stop.", null, [["O₂ Pp"]]],
    ["Safety stop", "3 minutes at 5 m. Your computer, set to 32 %, handles your decompression."]
  ], ["Oxygen-compatible equipment, clean, free of grease.", "Analyse after filling, write it in the log.", "Nitrox serves safety, not depth."], null);

  S("nx-situ-calc", "Choosing your mix for a wreck at 30 m", "Dive planning · max O₂ Pp 1.4 bar", ["wreck bottom: 30 m"], [
    ["Best mix", "For 30 m at 1.4 bar: %O₂ = 1.4 / 4 = <b>35 %</b>. You often take an Nx32 or Nx34 to keep a margin.", null, [["Ideal mix", "35 %"]]],
    ["MOD of Nx32", "(1.4 / 0.32 − 1) × 10 ≈ <b>33.7 m</b>: well below the bottom at 30 m.", null, [["Nx32 MOD", "33.7 m"]]],
    ["Equivalent depth", "At 30 m on Nx32: N₂ Pp = 4 × 0.68 = 2.72 bar. EAD = (2.72 / 0.79 − 1) × 10 ≈ <b>24 m</b>: you “load” as if at 24 m on air.", null, [["EAD", "≈ 24 m"]]],
    ["On the wreck", "O₂ Pp = 4 × 0.32 = <b>1.28 bar</b>.", null, [["O₂ Pp"]]]
  ], ["Best mix: %O₂ = max O₂ Pp / P abs.", "MOD = (max O₂ Pp / %O₂ − 1) × 10.", "EAD = (P abs × %N₂ / 0.79 − 1) × 10."],
    ["EAD of an Nx36 at 25 m?", "N₂ Pp = 3.5 × 0.64 = 2.24 bar → (2.24 / 0.79 − 1) × 10 ≈ <b>18.4 m</b>."]);
})();
