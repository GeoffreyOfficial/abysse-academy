/* Abysse Academy · EN content · animated situations 9/9 (complementary situations, 2.45) */
(function () {
  const C = AA.content;
  /* The EN course texts are complete translations without the situation block: add it where the French course has it. */
  const S = (id, title, ...rest) => {
    const d = C.situById[id], m = d && C.byId[d.m], k = d && d.tab === "approfondir" ? "approfondir" : "essentiel";
    if (m && m[k] && !m[k].includes('data-diagram="situ-' + id + '"')) m[k] += `<h3>Underwater · ${title}</h3><figure data-diagram="situ-${id}"></figure>`;
    C.situEN(id, title, ...rest);
  };
  S("n2-accidents-poumons", "He held his breath on the way up", "Supervised dive · bottom at 12 m · Hugo, N2, and you · calm sea", ["safety stop: 3 m"], [
    ["A mask filling with water", "Hugo panicked: his mask filled with water. He lets go of it, clenches his teeth and <b>stops breathing through his mouth</b>. You see him go stiff.", null, [["Hugo", "breath held"], ["Your pressure gauge"]]],
    ["He shoots to the surface", "He kicks and rises, <b>lungs full, glottis closed</b>. During the ascent the air in his lungs expands: it has nowhere to go.", "Boyle's law in reverse: from 12 m to the surface the volume of air is multiplied by 2.2. If the air cannot get out, it tears the lung tissue: this is <b>pulmonary overpressure</b>.", [["Lung volume", "× 2.2"]]],
    ["You catch him", "You grab his BCD and show him to <b>breathe out for a long time</b>, letting bubbles escape. He exhales, the movement slows down and you keep him close.", null, [["Hugo", "breathing out"]]],
    ["Slow ascent and stop", "You finish the ascent <b>slowly</b>, exhaling, up to the safety stop. He complains of nothing, but you watch his breathing and his eyes."],
    ["At the surface: you observe", "Hugo coughs a little and says “it hurts when I breathe”. <b>Chest pain, cough, bloody sputum, neurological signs</b>: these are the signs of an overpressure. You tell the DP, oxygen and alert, without waiting for it to “pass”.", null, [["Signs", "chest pain"]]]
  ], ["The <b>lungs</b> are the most serious barotrauma: it happens on the <b>ascent</b>, when you hold your breath.", "Never hold your breath on the way up: <b>breathe out continuously</b> and ascend slowly.", "Chest pain, cough, bloody sputum or a neurological sign after a dive: <b>alert and oxygen</b>, even if “it feels better”."],
    ["Why is a diver who panics without a mask mostly at risk during the ascent?", "Because they may <b>hold their breath</b> and rise fast: the air in the lungs expands, cannot get out, and damages the lung tissue."]);

  S("n2-materiel-gilet", "The BCD that inflates by itself", "Sea dive · 15 m · the BCD inflator stays open", null, [
    ["A BCD gaining volume", "You are well stabilised at 15 m when your BCD starts to inflate <b>without you touching the inflator</b>. You feel yourself rising.", null, [["BCD", "inflating by itself"]]],
    ["You dump air right away", "You <b>dump</b> through the upper valve, arm raised. It is not enough: the BCD inflates again at once. You keep rising, and the air inside expands even more.", "The higher you go, the more the air in the BCD expands: it rises faster still. You have to cut the air source.", [["Ascent rate", "too fast"]]],
    ["You disconnect the inflator", "You <b>disconnect the hose</b> from the inflator: the air supply stops. You dump air, regain control, kick a little to stabilise. You signal your buddy.", null, [["Air supply", "cut"]]],
    ["Stop and end of dive", "You ascend calmly by mouth, regulating buoyancy with the <b>dump valves</b>, up to the safety stop. The dive is over: you do not carry on with a suspect BCD."],
    ["Afterwards", "On board, you rinse your BCD in fresh water and show it to the equipment manager. <b>You do not dive with it again until it is serviced.</b>"]
  ], ["The BCD is inflated with the direct system (inflator) and emptied with the <b>upper and lower dump valves</b>.", "Stuck inflator: dump, then <b>disconnect the hose</b> to cut the air.", "A BCD that leaks or inflates by itself: report it, ascend under control, and have it serviced."],
    ["Your BCD inflates by itself and your dump valves are not enough. Which action removes the source of the problem?", "Disconnecting the inflator hose: with no air supply, you regain control of your buoyancy with the dump valves."]);

  S("n2-mariotte-autonomie", "How long at 30 m?", "Planning a 30 m dive · 15 L cylinder filled to 200 bar · 50 bar reserve", null, [
    ["The usable air", "15 L cylinder at 200 bar. You <b>subtract the reserve before dividing</b>: 200 − 50 = 150 usable bar. Volume: 15 × 150 = <b>2,250 L</b>.", null, [["Cylinder", "15 L · 200 bar"], ["Usable", "2,250 L"]]],
    ["Your consumption at the bottom", "At 30 m the absolute pressure is 4 bar. With 20 L/min at the surface, you breathe <b>20 × 4 = 80 L/min</b> at the bottom.", "Boyle's law: at 4 bar, each breath holds 4 times more matter. Consumption is multiplied by the absolute pressure.", [["P abs", "4 bar"], ["Consumption", "80 L/min"]]],
    ["The theoretical time", "2,250 ÷ 80 = 28.1: you round <b>down</b>, so <b>28 min</b> at the bottom at most, not counting the descent and ascent.", null, [["Endurance", "28 min"]]],
    ["And if the dive is tiring?", "Current, cold, stress: your surface consumption rises to 30 L/min. At the bottom: 30 × 4 = 120 L/min, and 2,250 ÷ 120 = 18.7, i.e. <b>18 min</b>. The calculated endurance is a <b>theoretical maximum</b>.", null, [["Consumption", "120 L/min"], ["Endurance", "18 min"]]]
  ], ["Consumption at depth = surface consumption × absolute pressure.", "You subtract the <b>reserve</b> before dividing, and round <b>down</b>.", "Effort, cold and stress raise consumption: always keep a margin."],
    ["Same cylinder, same reserve, but at 20 m with 20 L/min: how many minutes?", "At 20 m, P abs = 3 bar, consumption = 60 L/min: 2,250 ÷ 60 = 37.5, i.e. <b>37 min</b>."]);

  S("n2-environnement-pique", "A weever under your hand", "Dive over a sandy bottom in the Mediterranean · 10 m · decent visibility", null, [
    ["A fish lying on the sand", "Almost invisible, <b>a weever</b> is half buried, only its head showing. It looks like a small pebble.", null, [["Bottom", "sand · 10 m"]]],
    ["Do not touch it", "Your buddy wants to point at it with a finger, very close. You hold their arm: the <b>fin spines</b> are venomous. “We look, we don't touch.”", "The weever, like the scorpionfish, has venomous spines. One poke is enough for a very sharp pain."],
    ["Where to put your hands", "To stabilise yourself, you put <b>nothing</b> on the bottom: no hand on a rock covered in sea urchins, no knee on sand hiding a fish. You correct with your BCD, not with your hands."],
    ["The right reflex", "If someone is stung anyway: they <b>signal it</b>, you ascend calmly and tell the DP. You do not keep diving with growing pain."]
  ], ["Scorpionfish and weever: venomous spines. Sea urchins, jellyfish, anemones: we do not touch.", "Moray eel: it only bites if disturbed.", "Simple rule: <b>we look, we don't touch</b>. If stung: say so and ascend, the DP decides."],
    ["Why is it better to stabilise with the BCD than with your hands?", "Because you would put your hands on a bottom where <b>weevers, urchins and scorpionfish</b> hide: the BCD avoids stings and protects the environment."]);

  S("n2-ordi-panne", "Your computer switches off at 20 m", "Wall dive · 20 m · you dive with Zoé, one computer each", ["safety stop: 3 m"], [
    ["The screen is black", "You look at your computer: nothing. No depth, no time. You have <b>no reliable information</b> about your decompression.", null, [["Computer", "off"]]],
    ["You signal it", "You signal Zoé “problem” and point to your wrist. You have had the <b>same profile</b> since the start of the dive. Her computer now serves for both of you.", null, [["Zoé's computer", "OK"]]],
    ["You ascend slowly", "You follow her computer's readings, at her pace, <b>right next to her</b>. You ascend slowly: the goal is no longer to enjoy the dive, but to get back properly."],
    ["A longer stop", "At the safety stop, you stay <b>longer</b> than planned, to be safe. You do not try to save time on your decompression."],
    ["After the dive", "You tell the DP. You do not dive again that day with a doubtful computer. To resume, follow the club procedure: the delay before diving again with another computer must be <b>validated</b>."]
  ], ["Screen off or inconsistent: signal, follow a team-mate's computer who had the <b>same profile</b>, ascend slowly.", "<b>Extended</b> safety stop, then report to the DP.", "To validate with the club: delay before diving again with a new computer."],
    ["Why is following your buddy's computer only valid if you did the same dive?", "Because their decompression is calculated with <b>their</b> profile: if they stayed shallower than you, it would let you ascend too early."]);

  S("n2-deco-altitude", "The mountain pass after the dive", "Weekend by a mountain lake · two dives on Saturday · drive home over a pass", null, [
    ["Saturday: two good dives", "Two dives in the lake. Your tissues are still loaded with nitrogen at the end of the day: <b>your body is still decompressing</b> for hours.", null, [["Dives of the day", "2"]]],
    ["Sunday morning: the pass", "To go home, the road crosses a high pass. The higher you go, the more the <b>pressure drops</b>: it is like ascending again after the dive.", "Going up in altitude after a dive is ascending again: remaining micro-bubbles can grow.", [["Pressure", "lower"]]],
    ["You check your computer", "It shows a <b>delay before altitude or flying</b>. You read the value, note the time the dive ended, and wait until the delay has passed before crossing the pass.", null, [["Altitude/flight delay", "shown"]]],
    ["The same logic for flying", "Same logic for a flight: you respect the computer's delay, <b>at the very least</b> your federation's recommendations. You have the exact delay validated with your instructor."]
  ], ["Altitude and flying = ascending again after the dive: the pressure drops.", "You respect the <b>delay shown by the computer</b>, at least the federation's recommendations.", "To validate: exact FFESSM and manufacturer delays."],
    ["Why wait before driving up to a pass when you are already out of the water?", "Because your body is <b>still decompressing</b>: going up in altitude lowers the pressure, like an extra ascent."]);

  S("n3-situ-derivante", "Drift dive: the boat follows your bubbles", "Strong-current pass (1 knot) · group of 3 · guide with a surface buoy · following boat", ["safety stop: 3 m"], [
    ["Dropped upstream", "The boat drops you <b>upstream</b> of the site. Briefing: fast, grouped descent, tight group. The guide holds a <b>surface buoy</b> that will mark your position.", null, [["Current", "1 knot"]]],
    ["Grouped descent", "You descend together, without dawdling: the current is already carrying you. You stay in contact, watching your buddy and the guide.", null, [["Group", "tight"]]],
    ["Letting yourself be carried", "No need to kick against the current: you <b>let yourself be carried</b>, at a constant depth, watching the bottom go by."],
    ["Stop in open water", "The current keeps moving you. You do your stop <b>while drifting</b>, with no reference. The guide releases the marker buoy and <b>the following boat</b> comes to get you.", "In open water, with no bottom as a reference, the buoy shows the boat where you are and protects the ascent.", [["Marker buoy", "deployed"]]],
    ["On board", "The boat picks you up. Everyone reports depth and time to the DP. No need to swim back: the boat is there."]
  ], ["Drift dive: you let yourself be carried, the boat follows the bubbles or the guide's buoy.", "Fast, grouped descent, tight group, marker buoy <b>mandatory</b> for the open-water ascent.", "Stop while drifting, with no reference: stay close to the guide."],
    ["Why does the guide keep a surface buoy on a drift dive?", "To <b>mark the group's position</b>: the boat follows the buoy and picks you up at the end."]);
})();
