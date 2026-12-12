/* Abysse Academy · EN content · N4 world (2/3). */
AA.content.trans("n4-modeles", {
  title: "Decompression models",
  sub: "Haldane, compartments, computers, bubbles",
  essentiel: `<p>Tables and computers are based on <b>models</b> of the human body. The leader must know what they calculate and where their limits lie.</p>
<h3>The Haldane model</h3>
<ul><li>The body is divided into <b>compartments</b> (theoretical tissues), each defined by its <b>period</b>: the time needed to go half the way to saturation.</li>
<li>Each compartment has a nitrogen <b>tension</b>. On the descent, it rises towards the ambient Pp N₂; on the ascent, it drops back.</li>
<li>You can ascend as long as, for each compartment, the tension / ambient pressure ratio stays below a <b>critical supersaturation coefficient</b>. Otherwise: a stop.</li>
<li>Short compartments (brief periods): load and empty quickly, drive short, deep dives. Long compartments: impose the long stops and the residual nitrogen.</li></ul>
<p>The MN90 tables use this principle with 12 compartments.</p>
<h3>Computers</h3>
<p>They apply a model (often a modified Haldane, sometimes a bubble model) in real time from the measured depth. Many let you set the conservatism (levels, "gradient factors"). They know neither your state of fatigue, nor your dehydration, nor the cold you feel.</p>
<h3>Bubble models</h3>
<p>They start from the idea that micro-bubbles always exist and try to limit their growth: they often add <b>deeper, shorter stops</b>. Haldane, for its part, reasons on dissolved nitrogen.</p>
<h3>For the dive group</h3>
<p>You follow the most restrictive, you avoid yo-yo and inverted profiles, you ascend slowly and you keep the safety stop. A respected computer does not prevent every case of DCS.</p><h3>In practice</h3><div class="callout ex"><span class="eyebrow">Example · two computers, two answers</span><p>Same dive, same dive group: one computer shows a 3-minute stop, the other none. One uses a more cautious model, or a higher conservatism factor. Neither is "wrong". The leader has the whole dive group follow <b>the most restrictive</b>.</p></div>{{situ:n4-situ-modele}}`,
  approfondir: `<h3>Gradient factors</h3>
<p>They reduce the allowed supersaturation: the first figure (low GF) sets the depth of the first stop, the second (high GF) the supersaturation tolerated at the surface. Lower values = more cautious. Example: 30/85 is more cautious than 50/95.</p>
<h3>Why the table is more restrictive than a computer</h3>
<p>It assumes you stayed at the maximum the whole duration (square profile). The computer integrates every real metre: a stepped profile gives it more margin.</p>
<div class="callout trap"><span class="eyebrow">To validate</span>The conservatism settings used at the club and the way of following several computers are decided with your instructor and the DP.</div>`,
  memo: [["Compartment", "Theoretical tissue defined by its period."], ["Period", "Time to go half the way to saturation."], ["Critical coefficient", "Maximum tolerated supersaturation: beyond it, a stop."], ["Short / long", "Short: deep, short dives. Long: long stops, residual nitrogen."], ["Bubble models", "Limit the growth of micro-bubbles: deeper stops."], ["GF", "Lower = more cautious (30/85 < 50/95)."]],
  moniteur: ["Which conservatism setting do you advise for my computer?", "How does the jury ask questions about models?"],
  quiz: [
    ["In the Haldane model, a compartment is defined by…", ["its maximum depth", "its period", "its temperature", "its real vascularisation"], "The period sets the loading and unloading speed of the theoretical tissue."],
    ["How many compartments do the MN90 tables use?", ["5", "9", "12", "16"], "12 compartments. Computer models often have 16 (Bühlmann)."],
    ["The nitrogen \"tension\" of a compartment is…", ["the water pressure on the tissue", "the pressure of the nitrogen dissolved in that tissue", "the amount of nitrogen the tissue can contain", "the speed at which the tissue loads"], "It tends towards the ambient Pp N₂: it rises on the descent, drops on the ascent."],
    ["The critical supersaturation coefficient sets…", ["the ascent speed between stops", "how far you can ascend without a stop", "the maximum depth according to the mix", "the minimum duration of the interval"], "As long as tension / ambient pressure stays below this coefficient, you can ascend; otherwise you stop at the stop."],
    ["It is mostly the long compartments that…", ["impose the first stops of a short, deep dive", "impose the long stops and weigh on the residual nitrogen", "are never used", "empty in a few minutes"], "They load slowly but also empty slowly."],
    ["Bubble models often add…", ["deeper, shorter stops", "longer stops at 3 m only", "a faster ascent speed", "no difference"], "They try to prevent micro-bubbles from growing from the start of the ascent."],
    ["Gradient factors: which is the most cautious?", ["50/95", "30/85", "100/100", "70/90"], "The lower the values, the less supersaturation is tolerated."],
    ["Why does a respected computer not prevent every case of DCS?", ["It is set for average divers", "It ignores fatigue, cold, hydration, PFO", "It measures depth badly in cold water", "It does not count the previous day's dives"], "The model is a statistical average: every body and every day is different."],
    ["Why is the table more restrictive than a computer?", ["It is older", "It assumes a square profile at the maximum", "It does not count the descent", "It uses fewer compartments"], "The computer integrates the real profile: a stepped profile leaves it more margin."],
    ["A compartment with a 10 min period, at equilibrium at the surface, spends 20 min at the bottom: what share of the way to saturation at that depth has it covered?", ["25%", "50%", "75%", "100%"], "1 period: 50%, 2 periods: 75%."],
    ["In the dive group, the computers disagree. The leader…", ["follows their own, they are responsible", "follows the most restrictive for everyone", "averages the computers", "follows the most recent one in the dive group"], "The dive group stays together at the longest stop."],
    ["The inverted profile (the deepest at the end of the dive) is not recommended because…", ["it increases air consumption at the end of the dive", "bubbles already formed can grow on the final ascent", "it forces deeper stops than planned", "it prevents the computer from calculating desaturation"], "Models handle these profiles badly: you go from the deepest to the shallowest."],
    ["The low GF of a computer mostly influences…", ["the depth of the first stop", "the descent speed", "the duration of the interval", "the maximum Pp O₂"], "A lower low GF makes you stop deeper; the high GF sets the supersaturation tolerated at the surface."],
    ["Haldane's principle rests on…", ["the formation and growth of bubbles", "the loading and unloading of dissolved nitrogen", "the toxicity of oxygen under pressure", "the partial pressure of each gas"], "Haldane reasons on dissolved gas (Henry's law); bubble models, on micro-bubbles."],
    ["For a short, deep dive, which compartments drive the ascent?", ["The longest", "The shortest", "All equally", "None, there is no stop"], "They loaded quickly at the bottom: they are the ones that reach their limit first."],
    ["Lending your computer to a friend for the afternoon…", ["is possible if they reset it first", "is to be avoided: it keeps your nitrogen, not theirs", "is possible if they dive shallower", "is no problem in depth gauge mode"], "Each computer tracks the history of one diver only."]
  ]
});

AA.content.trans("n4-materiel", {
  title: "Equipment at depth",
  sub: "Regulator, compressor, computer, BCD",
  essentiel: `<p>The leader can explain how the equipment works, recognise a failure and deduce the right reflex for the whole dive group.</p>
<h3>The regulator</h3>
<ul><li><b>1st stage</b>: a valve, controlled by a diaphragm or a piston, lets the air through from the cylinder until an <b>intermediate pressure</b> (IP) of about 8 to 10 bar above the ambient pressure is reached. The water pressure acts on the diaphragm or the piston: the IP follows the depth.</li>
<li><b>Balanced</b>: the IP does not drop when the cylinder empties. Unbalanced: it varies with the cylinder pressure.</li>
<li><b>2nd stage</b>: when you inhale, the diaphragm sinks, a lever opens the <b>downstream valve</b>. If the IP rises too much (faulty 1st stage), the downstream valve opens: <b>free flow</b>. It empties the cylinder, but it lets you breathe.</li>
<li><b>Freezing</b>: the expansion cools the air; in cold water, ice holds a valve open. Prevention: suitable regulator, do not breathe from it out of the water in the cold, two 1st stages.</li></ul>
<h3>The compressor</h3>
<p>It compresses the air in <b>several stages</b> with cooling between each, drains the condensed water and filters (activated carbon, molecular sieve) humidity, oil and odours. Air intake upwind, away from engines (carbon monoxide). Maintenance and filter changes are logged.</p>
<h3>The BCD and the computer</h3>
<p>The BCD has <b>dump valves</b> (high, low) and an overpressure valve. A direct-feed stuck open inflates without stopping: you disconnect the hose and vent. The computer measures pressure (depth) and time; if it is air-integrated, it also reads the cylinder pressure and calculates the endurance.</p><h3>In practice</h3><div class="callout ex"><span class="eyebrow">Example · freezing</span><p>Water at 11 °C, 40 m. A buddy inflates their BCD at length: their first stage cools suddenly and goes into <b>free flow</b>. They close the valve of that first stage and switch to their second, independent regulator. Long inflations and abrupt venting in cold water are to be avoided.</p></div>{{situ:n4-situ-mat}}`,
  approfondir: `<h3>Diagnosing a failure in the dive group</h3>
<ul><li><b>Free flow</b>: you breathe "beside" the flow, you close the outlet concerned if two 1st stages, otherwise end of the dive and accompanied ascent.</li>
<li><b>Hard-breathing regulator</b>: low IP, valve not fully open, blocked filter, almost empty cylinder.</li>
<li><b>Stuck inflator</b>: disconnect the hose, vent, control the speed.</li>
<li><b>Computer failure</b>: backup table or the buddy's most restrictive computer, a cautious end of dive.</li></ul>
<h3>Maintenance</h3>
<p>Rinsing in fresh water, cap in place, regular servicing by a technician, storage away from heat and UV.</p>`,
  memo: [["1st stage", "Diaphragm or piston; IP ≈ 8-10 bar above ambient."], ["Balanced", "Stable IP even with an almost empty cylinder."], ["Downstream valve", "If the IP rises too much: free flow, not blocking."], ["Freezing", "Valve held open: close the outlet, switch to the other."], ["Compressor", "Several stages, drains, filters, clean air intake."], ["Stuck inflator", "Disconnect the hose, vent."]],
  moniteur: ["Can we take a regulator apart together to see the parts?", "Who manages the compressor filters at the club?"],
  quiz: [
    ["Why does the intermediate pressure follow the depth?", ["The cylinder empties and the pressure drops", "Water acts on the diaphragm or piston of the 1st stage", "The 2nd stage sets the IP according to depth", "The computer corrects it using its sensor"], "The IP thus stays ≈ 8-10 bar above the ambient pressure, whatever the depth."],
    ["The 2nd stage uses a downstream valve. Consequence of an IP that is too high?", ["It jams shut", "It goes into free flow", "It changes nothing", "It reduces the IP"], "The downstream valve opens under the excess pressure: the diver can still breathe, but the cylinder empties."],
    ["An unbalanced 1st stage…", ["delivers an IP that varies with the cylinder pressure", "gives a fixed IP, whatever the depth", "does not work properly below 50 bar", "is forbidden for diving deeper than 20 m"], "Harder breathing with an almost empty cylinder. The balanced one fixes this flaw."],
    ["Your diver is breathing from a regulator in free flow. You…", ["have them ascend fast before the cylinder is empty", "show them how to breathe beside the flow, then you ascend", "give them your octopus and you continue the dive", "tap on the 2nd stage to unjam the diaphragm"], "You breathe letting the excess escape; closing the faulty outlet if there are two, otherwise an accompanied end of dive."],
    ["The regulator becomes hard to breathe from at 35 m, cylinder at 120 bar. Possible cause?", ["Cylinder too full, the pressure holds it back", "Valve not fully open or a clogged filter", "Narcosis giving that impression", "Water too warm for the regulator"], "A half-open valve or a clogged filter limits the flow, especially at depth where you consume more."],
    ["Why does a compressor have several stages?", ["To fill several cylinders at the same time", "To compress gradually, cooling between each", "To filter humidity at each compression step", "To enrich the air with oxygen at the last stage"], "Compressing all at once would heat enormously; between each stage, you cool and drain the water."],
    ["The compressor's filters mainly retain…", ["nitrogen and carbon dioxide", "water, oil and odours", "excess carbon monoxide", "salt and sand drawn in"], "Activated carbon and molecular sieve: dry, clean air. They do not remove all the CO, hence the clean air intake."],
    ["A diver's direct-feed inflates without stopping. The leader…", ["deflates by pulling the upper dump valve only", "disconnects the hose and vents", "has them drop their weights", "lets them ascend"], "Disconnecting cuts the air supply; you vent and control the speed together."],
    ["An \"air-integrated\" computer also measures…", ["the temperature", "the cylinder pressure", "the Pp N₂ of the blood", "the heart rate"], "Through a sensor on the 1st stage; it then calculates the remaining endurance."],
    ["Freezing is more likely…", ["in warm, shallow water", "in cold water, with a high flow", "with an almost empty cylinder", "with a balanced regulator"], "High flow = strong expansion = intense cold. You also avoid breathing from it out of the water in extreme cold."],
    ["The BCD's overpressure valve is used…", ["to inflate faster at the surface, by mouth", "to prevent the bladder from bursting if over-inflated", "to vent quickly throughout the descent", "to keep a stable pressure during the stop"], "It opens on its own if the internal pressure becomes too high."],
    ["Why two 1st stages on a cylinder in cold water?", ["To have twice the air available", "To isolate a frozen stage and breathe on the other", "To inflate the BCD and the buoy separately", "So that the leader and the diver each have their own"], "Redundancy lets you close the faulty outlet and finish the dive normally."],
    ["A piston or a diaphragm, in a 1st stage, is used to…", ["measure the remaining cylinder pressure", "control the opening of the valve according to pressure", "limit the flow when you inhale hard", "prevent freezing in cold water"], "It balances the IP, the water pressure and a spring: the valve opens or closes accordingly."],
    ["After every sea dive, the basic care of the regulator?", ["Rinse in fresh water, cap in place", "Rinse in fresh water, cap removed", "Light greasing of the 2nd stage with oil", "Soaking the 1st stage in soapy water"], "The cap stops water entering the 1st stage. The full service is the technician's job."],
    ["Computer failure at the bottom for a supervised diver. The leader…", ["continues the planned dive staying close to them", "finishes cautiously following the most restrictive computer", "has them ascend with another diver of the dive group", "has them follow the tables for the rest of the dive"], "You secure things: end of dive, slow ascent, stop on the most restrictive computer of the dive group."],
    ["A smell of oil in the cylinder air probably comes from…", ["an over-greased regulator", "a poorly maintained compressor", "a cylinder badly rinsed inside", "a recently changed valve"], "Saturated filters or overheated oil: you do not use the cylinder and you warn the person in charge."]
  ]
});

AA.content.trans("n4-resp", {
  title: "The leader's responsibilities",
  sub: "Civil, criminal, framework and insurance",
  essentiel: `<p>Supervising means being <b>responsible</b> for the safety of other people. The leader acts within a <b>framework</b>: Sports Code, federal rules, the dive director's instructions.</p>
<h3>Two kinds of responsibility</h3>
<ul><li><b>Civil</b>: repairing damage caused to someone else (fault, recklessness, negligence). It is covered by <b>third-party liability insurance</b> (licence, organisation).</li>
<li><b>Criminal</b>: punishing an offence (unintentional injury or manslaughter, deliberate endangerment of others' lives, failure to assist a person in danger). It is <b>personal</b>: no insurance covers it.</li></ul>
<h3>What is expected of a leader</h3>
<ul><li>Respect their <b>privileges</b> and the parameters set by the DP.</li>
<li>Prepare the dive (briefing, checks) and adapt it to the level of their divers and the conditions.</li>
<li>Watch, prevent, assist, report.</li>
<li>Refuse what is not reasonable: a diver not fit to dive, dangerous conditions.</li></ul>
<p>This is called an <b>obligation of means</b>: it is not required that no accident ever happens, but that everything was done with prudence and competence.</p>
<h3>Insurance</h3>
<p>Third-party liability covers damage caused to others. <b>Individual accident insurance</b> covers your own damage. The leader checks that their divers are licensed or insured according to the organisation's rules.</p>
<div class="callout trap"><span class="eyebrow">To validate</span>The exact privileges of the dive group leader (zones, number of divers supervised, special conditions) are set by the Sports Code and the federation: check them in the texts in force with your instructor.</div><h3>In practice</h3><div class="callout ex"><span class="eyebrow">Example · the incident with no injury</span><p>One of your divers ascended alone too fast, with no sign of an accident. You report it to the DP, who records it on the safety sheet and has them monitored. If signs appear later, everything is traceable: profile, time, decisions. Reporting protects the diver… and you.</p></div>{{situ:n4-situ-resp}}`,
  approfondir: `<h3>Fault, concretely</h3>
<p>A judge asks what a "normally prudent and competent" leader would have done in your place: briefing done? Parameters respected? Divers watched? Rescue organised? The logbook, the safety sheet and witness statements serve as evidence.</p>
<h3>Failure to assist</h3>
<p>Not helping when you could have done so without danger is an offence. Helping clumsily, but in good faith, is not.</p>`,
  memo: [["Civil", "Repairing damage: covered by liability insurance."], ["Criminal", "Punishing an offence: personal, not insurable."], ["Obligation of means", "Having acted with prudence and competence."], ["Framework", "Sports Code, federation, DP's instructions."], ["Refuse", "A diver not fit, dangerous conditions."], ["Evidence", "Briefing, safety sheet, report."]],
  moniteur: ["What exactly are the privileges of the dive group leader today?", "What does the organisation's insurance cover for a volunteer leader?"],
  quiz: [
    ["The leader's criminal liability…", ["is covered by the licence insurance", "is personal and cannot be insured", "is borne by the club", "does not exist for a volunteer"], "A fine or a sentence cannot be paid by insurance: it is personal."],
    ["Civil liability is used to…", ["punish a fault", "repair damage caused to someone else", "check privileges", "issue certifications"], "It translates into compensation, covered by liability insurance."],
    ["The leader has an obligation…", ["of result: no accident possible", "of means: acting with prudence and competence", "of individual insurance for each diver", "of running the site"], "They are not blamed for an unforeseeable accident, but for recklessness or negligence."],
    ["A diver turns up tired and ill. The leader…", ["takes them anyway, staying shallow", "may refuse to take them and talks to the DP", "lets them decide alone", "has them dive with another leader"], "Refusing an unreasonable dive is part of the prudence expected."],
    ["Not helping when you could have done so without danger is…", ["a simple clumsiness", "a criminal offence", "a civil fault only", "allowed if you are not a leader"], "Failure to assist a person in danger is punished, leader or not."],
    ["A judge assesses the leader's fault by asking…", ["whether the accident had serious consequences", "what a prudent and competent leader would have done", "how many dives the leader had supervised", "whether the leader followed the club's habits"], "It is the comparison with a \"normally prudent\" professional in the same situation."],
    ["Who sets the parameters the leader must respect on the site?", ["The leader themselves", "The dive director", "The oldest in the dive group", "The insurer"], "The DP, within the Sports Code and everyone's privileges."],
    ["Individual accident insurance covers…", ["damage caused to others", "your own bodily damage", "criminal liability", "the club's boat"], "Repatriation, care, chamber: what liability insurance does not cover."],
    ["Which documents can prove that a leader was prudent?", ["Their logbook and certification", "Safety sheet, report to the DP, witness statements", "The data from their own computer only", "The organisation's insurance certificate"], "They show that the framework was respected and that the incident was handled."],
    ["Deliberate endangerment of others' lives: for example…", ["a briefing that is too short before the dive", "knowingly taking N1s to 35 m despite the rules", "forgetting to check a diver's compass", "doing a shorter stop than planned"], "Deliberately breaking a safety rule while exposing others to a serious risk."],
    ["A clumsy but good-faith rescue…", ["is always punished", "is not a failure to assist", "engages the criminal liability of the victim", "is forbidden without a qualification"], "The law punishes abstention, not sincere help. Better to act than to stay passive."],
    ["Before the dive, the leader checks…", ["the weather, the site and the rescue equipment on board", "their divers' level, condition, equipment and insurance", "their own equipment and the pressure of their cylinder", "the certification cards, the DP does the rest"], "The DP organises, but the leader checks their dive group before taking it."],
    ["The leader's privileges are set by…", ["their personal experience", "the Sports Code and the federation", "the boat skipper", "their divers"], "To be checked in the texts in force: zones, number of divers, conditions."],
    ["A diver refuses to follow a safety instruction underwater. The leader…", ["lets them be, everyone is responsible for themselves", "ends the dive for them if need be and reports to the DP", "continues the dive and tells the DP on exit", "entrusts them to another diver and continues with the others"], "The dive group's safety comes first; the DP must be informed."],
    ["The leader's liability insurance is often…", ["to be taken out alone, personally, each year", "included in the licence or the organisation's insurance", "to be taken in addition for each supervised outing", "reserved for instructors, not dive group leaders"], "Check the cover of your licence and your organisation."],
    ["After an accident, the leader…", ["goes home and waits to be contacted by the DP", "takes part in the rescue then reports precisely to the DP", "notes their parameters and writes their own report alone", "leaves the DP to manage and looks after the other divers"], "Rescue, then pass on precise facts: time, parameters, actions taken."]
  ]
});

AA.content.trans("n4-milieu", {
  title: "Environment: weather, tides, currents",
  sub: "Choosing the right time and the right site",
  essentiel: `<p>The leader chooses their course according to the <b>environment</b>: wind, swell, tide, current, visibility. Good reading avoids most difficulties.</p>
<h3>Wind, sea and swell</h3>
<ul><li>The <b>Beaufort</b> scale measures wind force (0 to 12). Beyond force 4 to 5, entering the water and recovery become delicate.</li>
<li><b>Wind sea</b> is created by the local wind; <b>swell</b> comes from a distant wind and can be strong in fine weather.</li>
<li>An offshore wind pushes divers at the surface away from the coast: danger for shore diving.</li></ul>
<h3>Tides</h3>
<ul><li><b>Tidal range</b>: the difference in height between high tide and low tide.</li>
<li><b>Coefficient</b>: from 20 (neap tides) to 120 (spring tides). The higher it is, the stronger the range and the currents.</li>
<li><b>Rule of twelfths</b>: the sea rises by 1/12, 2/12, 3/12, 3/12, 2/12, 1/12 of the range over the six hours. The current is strongest in the 3rd and 4th hours.</li>
<li><b>Slack water</b>: around high or low tide, the current is weak. It is often the right window.</li></ul>
<h3>Currents</h3>
<p>Tidal currents, general currents, wind currents. The leader anticipates them: start against the current, shelter behind the relief, mooring spotted, buoy for the drift. In the Mediterranean, the tide is weak, but the wind creates currents.</p>
<h3>Visibility and marine life</h3>
<p>After a gale or heavy rain, visibility drops: a tighter dive group. The leader knows the site's hazardous marine life (scorpionfish, weevers, jellyfish, moray eels) and briefs on it.</p>{{situ:n4-situ-milieu}}`,
  approfondir: `<h3>Calculating with the rule of twelfths</h3>
<div class="callout ex"><span class="eyebrow">Example</span>A 6 m tidal range: 1/12 = 0.5 m. After 3 hours, the sea has risen by 1 + 2 + 3 = 6 twelfths, i.e. <b>3 m</b>. During the 3rd hour alone: 3/12 = 1.5 m, which is when the current is strongest.</div>
<h3>Reading a forecast</h3>
<p>Wind direction and force, sea state, swell (height, period), trend. You read it the day before and in the morning, and the DP decides.</p>
<div class="callout trap"><span class="eyebrow">To validate</span>The wind and swell limits used for diving depend on the site, the boat and the DP.</div>`,
  memo: [["Beaufort", "Wind force 0 to 12; beyond 4-5, caution."], ["Swell", "Comes from a distant wind, can be strong in fine weather."], ["Coefficient", "20 to 120: higher = more range and current."], ["Twelfths", "1, 2, 3, 3, 2, 1: maximum current in the 3rd and 4th hours."], ["Slack water", "Around high or low tide: weak current."], ["Offshore wind", "Pushes out to sea: danger at the surface."]],
  moniteur: ["Which wind and swell limits do we use for our sites?", "At what tide time do we usually dive at our current sites?"],
  quiz: [
    ["A 6 m tidal range. By how much does the sea rise during the first 3 hours?", ["1.5 m", "3 m", "4.5 m", "6 m"], "1 + 2 + 3 = 6 twelfths = half the range: 3 m."],
    ["The tidal current is strongest…", ["at slack water", "in the 3rd and 4th hours", "in the 1st hour", "in the 6th hour"], "That is when the sea rises or falls fastest (3/12 per hour)."],
    ["The best window at a site with a strong tidal current?", ["At mid-tide, when the water is clear", "Slack water at high or low tide", "At spring tides, the water renews itself", "One hour after high tide"], "Weak current: entering the water, diving and recovery are easier."],
    ["A coefficient of 110 is…", ["neap tides, with little current", "spring tides, strong range and strong currents", "an average tide, with moderate currents", "a rough sea, with a 1.10 m swell"], "The coefficient goes from 20 to 120: 110 means big tides."],
    ["Swell differs from wind sea because…", ["it comes from a distant wind", "it only exists in the Mediterranean", "it is always weak", "it follows the tide"], "It can arrive in fine local weather, with long periods."],
    ["Why is an offshore wind treacherous for shore diving?", ["It strongly cools the surface water", "It pushes divers at the surface out to sea", "It creates a strong swell breaking on the coast", "It clouds the water near the shore by stirring up sand"], "The sea looks flat near the shore, but a tired diver at the surface drifts out to sea."],
    ["The Beaufort scale measures…", ["the height of the swell", "the wind force", "the tide", "the visibility"], "From 0 (calm) to 12 (hurricane)."],
    ["In the Mediterranean, currents mostly come from…", ["the tide, as in the Atlantic", "the wind and general currents", "rivers and coastal streams", "temperature differences"], "The tide is weak there; wind can create clear currents, especially around capes and shoals."],
    ["A 4 m tidal range. During the 3rd hour alone, the sea rises by…", ["0.33 m", "0.67 m", "1 m", "2 m"], "1/12 = 0.33 m; 3/12 = 1 m."],
    ["After a strong gale, visibility is poor. The leader…", ["plans the same course", "tightens the dive group, shortens distances and adapts the course", "dives deeper to find clear water", "always cancels"], "With little visibility, a dive group gets lost quickly. The DP may also cancel."],
    ["Who has the final say on whether to dive or not according to the weather?", ["The dive group leader", "The dive director", "The boat skipper alone", "The club president"], "The DP decides, in liaison with the skipper for anything concerning the boat."],
    ["The scorpionfish is dangerous because of…", ["its bite", "its venomous spines", "its electricity", "its poison when eaten raw"], "You do not touch it; a sting is treated with very hot water (without burning) then a medical consultation."],
    ["Starting against the current allows…", ["going further on the way out, without tiring", "coming back with the current behind you, when the air is lower", "consuming less on the way out thanks to the current", "doing the stop sheltered from the current"], "You make the effort when you are fresh and full of air."],
    ["Tidal range is…", ["the speed of the current at tide time", "the difference in height between high and low tide", "the time between two successive high tides", "the tidal coefficient converted into metres"], "It varies with the coefficient and the place."],
    ["You read the weather forecast…", ["only the day before", "the day before and the same morning", "only on the boat", "never, you look at the sea"], "Forecasts change; you also compare with what you see on site."],
    ["A long 2 m swell in fine weather. Main risk?", ["The surface current that always goes with it", "Difficult entry and recovery, surge on the rocks", "Colder water brought up from the bottom by the swell", "Poor visibility at the bottom because of sand"], "Swell can be dangerous near rocks and at the boat's ladder, even without wind."]
  ]
});
