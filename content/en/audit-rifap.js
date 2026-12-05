/* Abysse Academy · EN content · additions to the RIFAP courses (C.transAdd, same ids as the French audit). */
(function () {
const T = AA.content.transAdd;
T("r-role", {
  approfondir: `<h3>A boat’s first-aid station</h3>
      <p>Before casting off, the RIFAP diver knows <strong>where</strong> the first-aid station is and <strong>what it contains</strong>:</p>
      <ul><li>an oxygen cylinder, its regulator-flowmeter, high-concentration masks (adult) with a reservoir;</li>
      <li>a manual resuscitator, the bag-valve mask (BAVU), and face masks of several sizes;</li>
      <li>a defibrillator (AED) with spare pads and a razor;</li>
      <li>survival blankets, still water, a first-aid kit, an evacuation sheet, a pen;</li>
      <li>the means of alert: VHF, phone, numbers displayed.</li></ul>
      <p>There is <strong>no medication to hand out</strong> in it: the RIFAP diver does not treat, they protect, monitor, give oxygen and pass on information.</p>
      <h3>Who decides, who carries out</h3>
      <p>The <strong>dive director (DP)</strong> organises safety and triggers the rescue. In an emergency, one person coordinates and shares out the roles: alert, oxygen, monitoring, sheet, welcoming the rescuers. Three rescuers flapping around without a leader do worse than one well-guided rescuer. A RIFAP diver puts themselves under the DP’s direction and carries out their task.</p>
      <h3>An obligation that goes beyond the club</h3>
      <p>In France, <strong>assisting a person in danger</strong> is a legal obligation for anyone who can do so without risk to themselves or to others. Doing nothing is therefore not neutral. But the obligation covers the <strong>action possible</strong>: alerting, helping within your means, never putting yourself at risk.</p>
      <h3>What RIFAP adds to PSC1</h3>
      <p>PSC1 trains for everyday first-aid actions. RIFAP adds the <strong>aquatic environment and diving</strong>: recognising the signs of a diving accident, using oxygen, getting a victim out of the water, filling in the evacuation sheet.</p>
      <div class="callout check"><span class="eyebrow">To validate with your instructor</span>The exact prerequisites of RIFAP, its up-to-date content and the validity period of your skills depend on the federation and on your club. The minimum equipment of the first-aid station is set by the regulations and by your organisation’s rules.</div>`,
  memo: [["First-aid station", "O₂, BAVU, AED, blankets, still water, sheet, means of alert. No medication."], ["Who decides", "The DP. A single coordinator, roles shared out."]],
  moniteur: ["Have the boat’s first-aid station opened: each trainee names and shows each item, then repeats the same exercise with eyes closed on the kit.", "Stage an accident where nobody coordinates, then replay it with a designated coordinator: the difference in calm is the best argument."]
});
T("r-alerte", {
  approfondir: `<h3>When there is no network</h3>
      <p>At sea, the phone does not always have a signal. The <strong>boat’s VHF</strong> remains the reference means: channel 16 for distress, with the “MAYDAY” call repeated, the boat’s name, the position. You know how the VHF works <em>before</em> the dive, not during it.</p>
      <h3>Give facts, not interpretations</h3>
      <p>“She is unwell” says nothing. “Conscious, breathing, shoulder pain since 10:40, tingling in the hand” lets the emergency doctor decide. Likewise, you describe what you observe: you do not announce “it is DCS” as a certainty.</p>
      <h3>Preparing for the rescuers’ arrival</h3>
      <ul><li>One person is appointed to <strong>stay reachable</strong> and call back if needed; the phone stays free.</li>
      <li>The <strong>evacuation sheet</strong> is ready: identity, time of the first signs, dive parameters, actions taken, known treatments and allergies.</li>
      <li>The skipper holds the position and follows the CROSS’s instructions: the <strong>meeting point</strong> is chosen by the rescuers, not by the boat.</li>
      <li>In case of a <strong>helicopter winching</strong>, you clear the deck, secure light objects, follow the helicopter crew’s instructions. The victim stays on oxygen, monitored, until the last moment.</li></ul>
      <h3>On land</h3>
      <p>15 (SAMU) and 112 (the European number) lead to an emergency doctor: you give them the same information as at sea, plus the exact address and landmarks to guide the ambulance.</p>
      <div class="callout check"><span class="eyebrow">To validate with your instructor</span>Exact numbers and channels according to your area (CROSS, working channel, network coverage, local number abroad): they appear on the club’s safety sheet. Check them with your instructor before each season.</div>`,
  memo: [["Facts", "What you see, not what you assume."], ["After the call", "Stay reachable, sheet ready, position held."]]
});
T("r-o2", {
  approfondir: `<h3>Why pure oxygen helps</h3>
      <p>Breathing pure oxygen removes the nitrogen from the inhaled air: the nitrogen gradient between the tissues and the blood increases, the excess nitrogen is <strong>eliminated faster</strong>, and poorly supplied tissues receive more oxygen. That is why it is given <strong>as early as possible</strong>, without waiting for certainty.</p>
      <h3>The equipment, from the cylinder to the face</h3>
      <ul><li><strong>Cylinder</strong> of medical oxygen, wedged and sheltered from heat and shocks;</li>
      <li><strong>regulator-flowmeter</strong>: you set the flow in L/min;</li>
      <li><strong>high-concentration mask</strong> with a reservoir bag: the bag must stay <strong>inflated</strong> while the victim breathes in, otherwise they draw in ambient air and the concentration drops;</li>
      <li><strong>BAVU</strong> connected to the oxygen for a victim who is not breathing.</li></ul>
      <h3>Open slowly, and why</h3>
      <p>Opening abruptly compresses and heats the gas in the regulator: in the presence of a greasy residue, there is a risk of <strong>fire</strong>. The valve is opened slowly, without standing in front of the pressure gauge.</p>
      <h3>Calculating backwards: how much pressure do I need?</h3>
      <p>The formula can be turned around: <strong>minimum pressure = flow × duration ÷ volume</strong>.</p>
      <div class="callout ex"><span class="eyebrow">Worked example</span>Evacuation estimated at 45 min, flow 15 L/min, 5 L cylinder: 15 × 45 = 675 L; 675 ÷ 5 = <strong>135 bar</strong> at least, before leaving. With two victims on O₂ at the same time, the flow doubles and the endurance is halved: 5 L at 200 bar gives about 33 min.</div>
      <h3>After use</h3>
      <p>You report the consumption to the manager, the cylinder is refilled or replaced before the next outing, and you note the time oxygen started and ended on the sheet.</p>
      <div class="callout check"><span class="eyebrow">To validate with your instructor</span>The exact flow, the equipment used according to the victim’s condition and the regulations on medical oxygen (refilling, checks): to be confirmed with your trainer and your club.</div>`,
  memo: [["Minimum pressure", "Flow × duration ÷ volume."], ["Reservoir bag", "Stays inflated, otherwise the concentration drops."], ["Opening", "Slow: a gas shock heats up, and grease burns."]]
});
T("r-vict", {
  approfondir: `<h3>The life-saving actions, beyond the assessment</h3>
      <p><strong>Victim’s response.</strong> You ask a simple question and gently shake the shoulders: no answer, no movement, it is unconsciousness.</p>
      <p><strong>Noisy breathing.</strong> An unconscious victim who snores or gurgles has partially blocked airways: you tilt the head back again, clear the mouth and check again.</p>
      <p><strong>Haemorrhage.</strong> Heavy bleeding is treated <em>first</em> with <strong>direct pressure</strong> using your hand (or a pad), then a pressure dressing; you alert. The tourniquet remains a last resort for a limb.</p>
      <p><strong>Choking.</strong> A person who can no longer speak or cough is choking: you alternate back blows and abdominal thrusts according to your training, and you alert if the obstruction persists.</p>
      <p><strong>Convulsions.</strong> You protect the head, you do not restrain the victim, you put nothing in their mouth; once the fit has passed, you put them in the PLS if they are breathing.</p>
      <p><strong>Cold.</strong> An unconscious, wet victim cools quickly: you remove wet clothes if possible, you cover them (survival blanket) while keeping their breathing under watch.</p>
      <p><strong>Wetsuit.</strong> For resuscitation, the chest must be bare: you open or cut the suit, dry the chest, place the pads.</p>
      <div class="callout trap"><span class="eyebrow">Trap</span>Leaving an unconscious victim alone “while looking for equipment”. They are never left alone: you send someone else to fetch it.</div>
      <div class="callout check"><span class="eyebrow">To validate with your instructor</span>The details of the actions (positions, rhythm of blows and compressions, haemorrhage, tourniquet) change with the recommendations: only practical training with your trainer validates these actions.</div>`,
  memo: [["Haemorrhage", "Direct pressure first, alert."], ["Snoring", "Blocked airways: tilt the head back again."], ["Alone", "An unconscious victim is never left alone."]]
});
T("r-cas", {
  approfondir: `<h3>Four more cases to practise</h3>
      <p><strong>Case 5 · The diver who swallowed water.</strong> After a panic, a diver swallowed water, coughs, then says they are “fine”. Your reflex: oxygen, monitoring and medical advice <em>even if they feel well</em>: a drowning can worsen in the hours that follow.</p>
      <p><strong>Case 6 · Blocked ascent.</strong> A diver panicked and went up fast holding their breath. At the surface, chest pain, cough, bloody spit. Your reflex: think lung overpressure, oxygen, a position where they breathe best, medical alert, close monitoring.</p>
      <p><strong>Case 7 · Wound at the ladder.</strong> A diver cuts themselves climbing aboard and bleeds a lot. Direct pressure, alert, monitoring of the general condition: the haemorrhage comes before everything else.</p>
      <p><strong>Case 8 · Back home.</strong> Six hours after the outing, at home, a diver has tingling in the legs. There is no club any more: they call 15, say they have dived, give their parameters. They do not drive themselves.</p>
      <h3>The three mistakes in these cases</h3>
      <ul><li><strong>Waiting</strong> for it to pass.</li><li><strong>Reassuring yourself</strong> with what the victim says (“I’m fine”).</li><li><strong>Forgetting</strong> to note the times and pass on the parameters.</li></ul>`,
  memo: [["Swallowed water", "Even if fine: O₂, monitoring, medical advice."], ["Outside the club", "15 or 112, say “I dived”, do not drive."]]
});
T("r-bilan", {
  approfondir: `<h3>The questions that really inform</h3>
      <p>For the doctor, four pieces of information weigh heavily: <strong>which signs</strong>, <strong>since when</strong> (the exact time of the first sign), <strong>which dive</strong> (depth, duration, stops, ascent) and <strong>which history</strong> (treatments, allergies, known illnesses).</p>
      <h3>A simple neurological test</h3>
      <p>With no equipment: ask them to <strong>squeeze both your hands</strong>, move their feet, say whether they feel your touch on each limb, and speak. You do <strong>not</strong> make them walk or stand: a test is done lying down, so as not to expose them to a fall.</p>
      <h3>Recognising shock</h3>
      <p>Pale skin, cold sweats, a fast weak pulse, a victim who is agitated or very slow: you lay them down, stop any haemorrhage, give oxygen, cover and alert. The victim may say “I’m fine” while their condition is serious.</p>
      <h3>Several victims</h3>
      <p>You <strong>triage</strong>: first the one who is not breathing, then the one who is unconscious but breathing, then conscious victims with signs. A victim who is bleeding heavily is treated very early. A single rescuer cannot do everything: you alert straight away to get more help.</p>
      <div class="callout trap"><span class="eyebrow">Trap</span>Making oxygen wait to finish the assessment. As soon as a sign is suspect, the O₂ goes: the assessment continues under oxygen.</div>`,
  memo: [["Neuro test", "Squeeze hands, move feet, feel the touch: lying down."], ["Triage", "Not breathing, then unconscious who breathes, then conscious."]]
});
T("r-rcp", {
  approfondir: `<h3>Quality compressions</h3>
      <ul><li><strong>Where</strong>: centre of the chest, on a hard surface (you do not pump on an inflatable mattress);</li>
      <li><strong>how</strong>: arms straight, shoulders above the victim, chest pressed down by about 5 to 6 cm in an adult;</li>
      <li><strong>rhythm</strong>: 100 to 120 per minute;</li>
      <li><strong>release</strong>: the chest comes back up completely between two compressions;</li>
      <li><strong>interruptions</strong>: as short as possible; you swap quickly so as not to wear yourself out.</li></ul>
      <h3>Ventilating with the BAVU</h3>
      <p>Head tilted back, mask well sealed (thumb and index finger in a C, other fingers under the chin), you squeeze the bag for about <strong>one second</strong>: you aim for a <strong>visible rise</strong> of the chest, not maximum inflation of the bag. With two rescuers, one holds the mask, the other squeezes. If the victim vomits, you turn them onto their side, clear the mouth, then resume.</p>
      <h3>The defibrillator, a few precautions</h3>
      <ul><li>Bare and <strong>dry</strong> chest; a medicated patch gets in the way: you remove it and wipe;</li>
      <li>pads as shown in the diagram: under the right collarbone and on the left side;</li>
      <li>during the analysis and the shock, <strong>nobody touches</strong> the victim;</li>
      <li>you resume compressions immediately, whether or not a shock was delivered.</li></ul>
      <h3>If you are not trained in ventilations</h3>
      <p>Continuous compressions are better than nothing. But a rescuer trained for the aquatic environment does compressions + ventilations.</p>
      <h3>Why we pump</h3>
      <p>Resuscitation does not “restart” the heart: it <strong>maintains a circulation</strong> of oxygen to the brain while waiting for the defibrillator and the rescuers.</p>
      <div class="callout check"><span class="eyebrow">To validate with your instructor</span>Depth, rhythm, number of initial rescue breaths for a drowning victim (often five, then 30:2 cycles): values from the recommendations in force, to be validated on a manikin with your trainer.</div>`,
  memo: [["Quality", "Hard, centre, straight arms, 100 to 120/min, release."], ["BAVU", "Aim for the chest rise, not for force."], ["AED", "Dry, nobody touches, resume at once."]]
});
T("r-sortie", {
  approfondir: `<h3>Bringing the victim up from the bottom</h3>
      <p>An unconscious victim at the bottom: you grab them, gradually inflate their BCD, you can release their weights (and yours if needed) to get positive buoyancy, and you <strong>control the speed</strong> by dumping: an ascent that is too fast adds the risk of overpressure and DCS. The airways are cleared (head slightly back), the regulator stays in place as long as they breathe.</p>
      <h3>If they are not breathing at the surface</h3>
      <p>Time counts: a trained rescuer can start <strong>rescue breaths during the tow</strong>, while having the boat come over. The actions are practised in the water with a trainer.</p>
      <h3>Fatigue, current, distance</h3>
      <ul><li>Tired? Rather than wearing yourself out, you have the boat come to you.</li>
      <li>Current? You drift and the boat reaches you: fighting the current makes two victims.</li>
      <li>You never let go of your own floating equipment before being sure you float yourself.</li></ul>
      <h3>Hoisting aboard</h3>
      <ul><li><strong>Rear platform</strong>: the victim is brought in flat, lifted out by several crew members.</li>
      <li><strong>Hoisting</strong> with a sling or a hoist: straps under the arms, head supported.</li>
      <li>No help on board? You use the hoisting means provided and ask for the help of divers at the surface.</li></ul>
      <h3>Once aboard</h3>
      <p>You dry them, cover them (survival blanket), protect them from sun and wind, then assessment, oxygen, alert.</p>
      <div class="callout check"><span class="eyebrow">To validate with your instructor</span>Water rescue actions (rescue breaths while towing, releasing weights, hoisting) and the boat’s equipment are specific to each organisation: to be practised in the water with your trainer.</div>`,
  memo: [["Tired", "Have the boat come to you."], ["Current", "Do not fight it: drift, the boat reaches you."], ["Aboard", "Dry, cover, protect, then assessment, O₂, alert."]]
});
T("r-acc", {
  approfondir: `<h3>Beyond DCS: other accidents to recognise</h3>
      <ul><li><strong>Hypothermia</strong>: violent shivering then shivering stops, slow speech, confusion. You shelter them, remove wet clothes, cover them, a hot sweet drink only if conscious; no alcohol, no rubbing.</li>
      <li><strong>Carbon monoxide poisoning</strong> (air polluted at filling): headache, nausea, dizziness, confusion. Oxygen, alert, and you <strong>keep the cylinder</strong> for analysis.</li>
      <li><strong>Barotrauma</strong> of the ear or sinuses: pain or dizziness, especially if equalisation was forced. Sudden dizziness with nausea deserves medical advice.</li>
      <li><strong>Narcosis</strong>: euphoria, confusion at depth; the signs <em>disappear</em> when going up a few metres, unlike DCS.</li>
      <li><strong>Heart attack</strong>: tight chest pain that radiates, sweating, breathlessness. Immediate rest, comfortable position, O₂, alert: it can be mistaken for DCS, the action is the same.</li>
      <li><strong>Heatstroke</strong>: hot, dry skin, confusion, after effort and sun. Shade, remove equipment, cool down, alert.</li>
      <li><strong>Stings</strong> (weever, urchin, jellyfish): remove what is left, <em>bearably</em> hot water for weevers, medical advice if the pain is intense or if unwell.</li></ul>
      <h3>Why flying is dangerous</h3>
      <p>The cabin pressure is lower than at sea level: residual nitrogen bubbles can grow. Hence a <strong>delay</strong> to respect between the last dive and a flight.</p>
      <div class="callout check"><span class="eyebrow">To validate with your instructor</span>Delays before flying and at altitude, care for the stings of your region’s fauna, what to do with hypothermia: to be confirmed with your instructor and your diving doctor.</div>`,
  memo: [["Narcosis", "The signs fade when going up."], ["CO", "Headache after filling: O₂, alert, keep the cylinder."], ["Flying", "A delay before the flight: check your club’s rule."]]
});
})();
