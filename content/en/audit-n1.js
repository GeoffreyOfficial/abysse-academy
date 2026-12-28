/* Abysse Academy · EN content · additions to the discovery (d-*) and N1 courses (C.transAdd, same ids as the French audit). */
(function () {
const T = AA.content.transAdd;
T("d-bapteme", {
  approfondir: `
<h3>Before getting in the water: your health</h3>
<p>An introductory dive is open to almost everyone, but not in any condition. You will be asked questions: a cold or blocked nose, asthma, heart or ear problems, epilepsy, medication, pregnancy… It is not meant to scare you: it is to spot what makes immersion risky. Answer honestly. An instructor’s “no” is a protection, not a judgement.</p>
<p>The day before: sleep, drink water, avoid alcohol. On the day: a light meal, and no diving on an empty stomach or right after a big meal.</p>
<h3>A little physics, no formulas</h3>
<p>At 5 m, the pressure is 1.5 bar (1 bar of air + 0.5 bar of water). That sounds small, but the air in your lungs is already compressed by a third. If you went up holding your breath, it would expand by half: 4 L at 5 m would become 6 L at the surface. That is why <b>even a shallow introductory dive</b> means never holding your breath.</p>
<h3>What the instructor does for you</h3>
<ul><li>they check your equipment and your air, and they adjust your BCD;</li><li>they choose the site, the depth and the duration to suit you;</li><li>they keep you within arm’s reach and watch your breathing, your eyes, your signals;</li><li>they decide to go up as soon as they think it is useful.</li></ul>
<h3>And afterwards?</h3>
<p>An introductory dive is <b>not a certification</b>: it gives you no autonomy and leaves you dependent on the instructor. If you enjoyed it, the logical next step is Level 1 diver training, which teaches you the safety skills to dive in a group down to 20 m with a guide. In the hours after an introductory dive: drink water, rest, and ask your instructor about flying (the delay to respect).</p>
<div class="callout check"><span class="eyebrow">To validate with your instructor</span>The minimum age, the maximum depth of an introductory dive and the documents required (certificate, parental consent) depend on your club and on the regulations in force. So does the delay to respect before flying after a dive.</div>`,
  memo: [["Health", "Cold, asthma, heart, ears: tell the instructor before, never after."], ["At 5 m", "1.5 bar: the air in your lungs would expand by half if you held your breath on the way up."]]
});
T("d-materiel", {
  essentiel: `
<h3>The regulator, stage by stage</h3>
<figure data-diagram="d-detendeur"></figure>`,
  approfondir: `
<h3>The parts, one by one</h3>
<ul><li><b>The valve</b>: it screws onto the cylinder. It is open for diving (check that it really is: the pressure gauge fills up) and closed when the cylinder is not in use.</li>
<li><b>The pressure gauge</b>: it shows the pressure left in the cylinder. You look at it often, and you call out your pressure when the guide asks for it.</li>
<li><b>The octopus</b> (yellow mouthpiece): the backup regulator, which you give to a buddy who is out of air.</li>
<li><b>The inflator</b> of the BCD: one button to inflate, another to dump. Your buoyancy is adjusted with this alone, not by finning.</li>
<li><b>The weight belt</b>: it is released with one hand. It must stay accessible and never be caught under a strap.</li>
<li><b>The depth gauge and the computer</b>: they measure depth and time. At N1, the guide runs the dive.</li></ul>
<h3>Adjusting your weights</h3>
<p>Weights compensate for the buoyancy of your suit and of your body. A thicker suit, or going from fresh water to sea water, needs more lead. The classic test: BCD empty, lungs half full, you should float with your eyes at the surface.</p>
<h3>Before and after the dive</h3>
<p>Before: valve open, gauge full, main regulator and octopus both breathing, BCD that inflates and empties, mask cleaned. After: rinse everything with fresh water (salt crystallises and damages), keeping the cap on the regulator’s air inlet so that no drop gets into the first stage.</p>
<div class="callout check"><span class="eyebrow">To validate with your instructor</span>The exact checks required by your club (equipment check-list), the values of the intermediate pressure and the rules for filling and re-testing cylinders.</div>`,
  memo: [["Octopus", "Yellow mouthpiece: the backup you give to a buddy."], ["After the dive", "Rinse with fresh water, cap on the regulator."]]
});
T("d-oreilles", {
  essentiel: `
<h3>Pressures near the surface</h3>
<figure data-diagram="d-pression-0-10"></figure>`,
  approfondir: `
<h3>Which technique to choose?</h3>
<ul><li><b>Swallowing or moving the jaw</b>: the gentlest. Swallowing or yawning opens the Eustachian tube. Good for the first descents.</li>
<li><b>Valsalva</b>: nose pinched, mouth closed, gentle blow. The best known, but forced, it is the riskiest for the ear.</li>
<li><b>Frenzel / Toynbee</b>: variants you learn later with an instructor.</li></ul>
<h3>What can go wrong</h3>
<p>A forced ear can suffer a <b>barotrauma</b>: an irritated or even perforated eardrum. Signs: sharp pain, a blocked-ear feeling that lasts, buzzing, dizziness (dizziness underwater makes you lose your bearings: you stop). On the way up, the air behind the eardrum expands and leaves by itself through the tube; if a blockage occurs (“reverse block”), you go back down a little, then come up more slowly while swallowing.</p>
<h3>What you must never do</h3>
<ul><li>Dive with <b>waterproof earplugs</b>: the trapped air cannot be equalised.</li><li>Dive with a blocked nose, counting on a <b>decongestant spray</b>: its effect can wear off in the middle of the dive.</li><li>Go down <b>head first</b> and fast when your ear hesitates.</li></ul>
<div class="callout check"><span class="eyebrow">To validate with your instructor</span>The choice of equalisation techniques taught (Valsalva, Frenzel, Toynbee) and what to do after persistent ear pain (medical consultation) are up to your instructor and your doctor.</div>`,
  memo: [["Gentle technique", "Swallow or yawn first; Valsalva without forcing."], ["Forbidden", "Waterproof earplugs, miracle sprays, fast descent."]]
});
T("n1-signes", {
  essentiel: `
<h3>The expected answers</h3>
<figure data-diagram="sg-n1-reponses"></figure>`,
  approfondir: `
<h3>Getting attention before signalling</h3>
<p>A signal only means something if the other person is looking at you. To make them turn: tap your cylinder with a hard object (a key, the handle of a torch), shake your torch, or touch them gently. Then make your signal in front of their mask and wait for the answer. Shouting is useless: a shout does not carry underwater.</p>
<h3>Announcing your pressure</h3>
<p>When the guide shows you “your pressure?”, you show your pressure gauge or you give the value according to the convention agreed at the briefing. Above all, you never answer with an automatic “OK”: the right answer is a number, not a feeling.</p>
<h3>When signals get blurred</h3>
<ul><li><b>Murky water or night</b>: light your own hand with the torch and move closer.</li><li><b>Stress or cold</b>: gestures become sloppy. Slow down, stop, breathe, then repeat the signal slowly.</li><li><b>Signal not understood</b>: shrug with open hands (“I don’t know / I didn’t understand”) and move closer. The guide will start again.</li><li><b>Another club’s signal</b>: have it explained at the briefing, never at 20 m.</li></ul>
<h3>At the surface</h3>
<p>A raised arm held still means “come and get me”; an arm waving means “help”. When all is well, you give the big “OK” (two arms in a circle, or one hand on your head if the other is busy). At the boat, you warn them whatever the signal: a whistle or a wide gesture is enough.</p>
<div class="callout check"><span class="eyebrow">To validate with your instructor</span>The exact signals used by your club (reserve, pressure, stop, surface) and the convention for announcing bar: have them confirmed at the briefing, because they vary slightly from one club to another.</div>`,
  memo: [["Before signalling", "Get attention: tap the cylinder, shake the torch."], ["At the surface", "Raised arm held still: come and get me. Arm waving: help."]]
});
T("n1-physique", {
  essentiel: `
<h3>The same mass of air at different depths</h3>
<figure data-diagram="n1-pv"></figure>`,
  approfondir: `
<h3>Buoyancy: why you float or sink</h3>
<p>Any object immersed in water receives an upward push equal to the weight of the water it displaces: this is Archimedes’ principle. If this push is greater than the object’s weight, it rises; smaller, it sinks; equal, it stays in balance. Your buoyancy is therefore <b>positive</b>, <b>neutral</b> or <b>negative</b>.</p>
<figure data-diagram="n1-flot"></figure>
<p>What changes your buoyancy: the air in your lungs (breathe in, you rise a little; breathe out, you sink), the air in the BCD, the thickness of the suit (neoprene is full of tiny air bubbles that get crushed with depth), the weights, salt water (denser, so more buoyancy than fresh water) and the air left in the cylinder (it gets lighter as it empties).</p>
<div class="callout"><span class="eyebrow">Why buoyancy changes as you go down</span>Your volume decreases with pressure (Boyle-Mariotte), so your buoyancy decreases: you become heavier. Going up, the opposite: you have to dump air.</div>
<h3>Air consumption: why the cylinder empties faster</h3>
<p>You breathe roughly the same volume with each breath, but the air is compressed: at 20 m, the air is at 3 bar, so each breath “costs” you 3 times more bar than at the surface. Example: you use 20 L per minute at the surface. At 30 m (4 bar), 5 minutes need 5 × 20 × 4 = 400 L of free air. Your 12 L cylinder at 200 bar holds 2,400 L: 400 L is a sixth of the cylinder, in just 5 minutes.</p>
<h3>Light and colours</h3>
<figure data-diagram="n1-lumiere"></figure>
<p>Water absorbs colours: red disappears first (a red suit looks black at 10 m), then orange, yellow, green. Only blue is left. With a torch, you get all the colours back. Another effect: seen through the mask, an object looks about a quarter closer and a third bigger than it really is. Do not conclude that a fish is bigger than it is, or that the bottom is closer: check with the depth displayed.</p>
<h3>Sounds</h3>
<p>Sound travels about four times faster in water than in air. Your brain can no longer tell which direction a noise comes from (a boat engine seems to come from everywhere). You hear, but you do not know from where: so you look around, especially on the way up.</p>
<h3>Cold</h3>
<p>Water conducts heat about 25 times better than air. At the same temperature, you therefore cool down much faster in the water than outside. A neoprene suit protects you by trapping insulating air bubbles and a thin layer of water that your body warms up. It gets crushed at depth: the deeper you go, the less it insulates.</p>
<div class="callout check"><span class="eyebrow">To validate with your instructor</span>The depths at which each colour disappears vary with the clarity of the water: they are given here as orders of magnitude. The magnification and speed-of-sound coefficients should be known at the level your instructor requires.</div>`,
  memo: [["Archimedes", "Buoyancy = weight of the water displaced. More volume, more buoyancy."], ["Consumption", "At 3 bar, 3 times more free air than at the surface."], ["Colours", "Red disappears first, blue stays."], ["Cold", "Water cools you about 25 times faster than air."]]
});
T("n1-accidents", {
  essentiel: `
<h3>The three-step reflex</h3>
<figure data-diagram="fl-n1-add"></figure>`,
  approfondir: `
<h3>Barotraumas: it all comes from a closed air space</h3>
<p>Ears, sinuses, mask, lungs, teeth (a cavity with an air pocket): all “barotraumas” have the same origin. An air-filled space cannot follow the change in pressure. On the way down, it is compressed: mask squeeze, ear pain, forehead pain for the sinuses. On the way up, the air expands and cannot escape: pain in the ear or the sinuses, or even lung overpressure, the most serious.</p>
<div class="callout trap"><span class="eyebrow">Lung overpressure</span>It can happen when going up just a few metres if you hold your breath (the pressure change is greatest near the surface). Signs: chest pain or tightness, cough, pink spit, breathlessness, a changed voice. It is an emergency: alert, oxygen, no further dive.</div>
<h3>Decompression sickness, in one idea</h3>
<p>Breathing compressed air, your body dissolves nitrogen. If you come up too fast, this nitrogen forms bubbles, like in a soda bottle opened suddenly. Signs (within minutes or hours afterwards): unusual fatigue, tingling, joint pain, dizziness, itching. The action that saves: breathe oxygen, lie down and stay calm, alert the emergency services.</p>
<h3>The diver’s other troubles</h3>
<ul><li><b>Cramp</b>: you stop, gently pull the tip of the fin to stretch the muscle (calf) and signal.</li><li><b>Seasickness</b>: on board, warn before kitting up. Diving while nauseous is dangerous: you may vomit into the regulator.</li><li><b>Hypothermia</b>: uncontrollable shivering, blue lips, clumsy movements: you signal it, stop, and warm up.</li><li><b>Sunburn, dehydration</b>: cover up and drink before and after the dive.</li><li><b>Alcohol, fatigue, medication</b>: they make you more fragile. When in doubt, ask for medical advice.</li></ul>
<div class="callout check"><span class="eyebrow">To validate with your instructor</span>The oxygen flow rate, the alert protocol and the medical contraindications (medical certificate) are part of RIFAP training and of your doctor’s remit. At N1 you mainly learn to recognise and to alert.</div>`,
  memo: [["Barotrauma", "A closed air space does not follow the pressure."], ["Overpressure", "Possible even over a few metres if you hold your breath."], ["DCS", "Nitrogen bubbles: fatigue, tingling, pain. Oxygen and alert."], ["No diving", "Cold, nausea, alcohol, heavy fatigue."]]
});
T("n1-secu", {
  essentiel: `
<h3>A typical N1 dive</h3>
<figure data-diagram="pr-n1"></figure>`,
  approfondir: `
<h3>From start to finish: the stages of the dive</h3>
<ol><li><b>Briefing</b>: site, depth, duration, signals, the guide’s role, turn-around and reserve pressures.</li><li><b>Entry</b>: BCD inflated, regulator in your mouth, one hand on the mask and the regulator, the other on the equipment (giant stride), or a seated entry depending on the boat. You move away from the ladder quickly.</li><li><b>Regrouping at the surface</b>: you give “OK”, you check each other, you agree on the descent.</li><li><b>Descent</b>: slow, facing the guide or along a line, equalising your ears. You keep visual contact.</li><li><b>Bottom</b>: you follow the guide, you watch your gauge, you call out your pressure when asked.</li><li><b>Return and ascent</b>: decided by the guide at the turn-around (pressure or time reached). You go up together, slowly.</li><li><b>Safety stop</b>: a few minutes at 3-5 m, as a precaution, even with no obligation.</li><li><b>Surface</b>: you inflate the BCD (positive buoyancy), you give “OK” or you call, you swim to the boat.</li></ol>
<h3>Who decides what?</h3>
<ul><li>The <b>guide</b> decides the route, the depth and the return.</li><li>Any diver can <b>call off the dive</b> by signalling a problem: cold, ear, breathlessness, low air.</li><li>The group stops at the pace of the diver lowest on air or in the worst shape.</li></ul>
<h3>Yours to manage</h3>
<ul><li>Look often at your pressure gauge, your depth and your guide.</li><li>Stay between the guide and the others, within reach.</li><li>Keep the BCD dumped on the way up and never hold your breath.</li></ul>
<figure data-diagram="fl-panne-air"></figure>
<p>In the N1 procedure, it is <b>the donor</b> who keeps their main regulator and passes their <b>octopus</b> to the diver who needs it. The receiver takes it, purges and breathes; you hold on to each other, look around, and go up together while breathing out.</p>
<div class="callout check"><span class="eyebrow">To validate with your instructor</span>The turn-around and reserve pressures, the precise ascent rate and the duration of the safety stop are set by your club and your instructor (according to the tables or computer used). Do not take these values as universal.</div>`,
  memo: [["Who decides?", "The guide, but any diver can call off the dive by signalling."], ["Donor", "They keep their main regulator and give the octopus."], ["Surface", "Inflate the BCD first, signal afterwards."]]
});
T("n1-milieu", {
  essentiel: `
<h3>The right action after a sting or a burn</h3>
<figure data-diagram="fl-n1-piqure"></figure>`,
  approfondir: `
<h3>What stings, what bites, what burns?</h3>
<div class="tbl"><table><tr><th>Animal</th><th>Risk</th><th>How to avoid it</th></tr>
<tr><td>Sea urchin</td><td>Spines that break off in the skin</td><td>Keep knees and hands away from the rocks</td></tr>
<tr><td>Scorpionfish, weever</td><td>Venomous spines (the weever hides in the sand)</td><td>Put nothing down without looking, no hands on the sand</td></tr>
<tr><td>Jellyfish</td><td>Burn on contact with the filaments</td><td>Go around them, do not touch them</td></tr>
<tr><td>Moray, conger</td><td>Bite if you put your hand in the hole</td><td>Never put your hand in a cavity; it opens its mouth to breathe</td></tr>
<tr><td>Fire coral, anemone</td><td>Mild burn</td><td>No contact</td></tr></table></div>
<h3>What we protect</h3>
<ul><li><b>Posidonia</b>: a flowering plant (roots, stems, leaves, flowers and fruits), a nursery and an oxygen reserve.</li><li><b>Gorgonians</b> and <b>red coral</b>: very slow growing, one fin kick destroys decades of growth.</li><li>The <b>noble pen shell</b>: a large, rare and protected shellfish, in danger of extinction.</li><li>The <b>grouper</b>: a protected species in the French Mediterranean.</li></ul>
<h3>Good practice</h3>
<ul><li>Do not put your hands on a sandy bottom (weevers, rays) or on rocks (urchins, scorpionfish).</li><li>When anchoring, drop the anchor on sand, <b>never</b> in the seagrass. Many areas have moorings.</li><li>An abandoned fishing net traps animals and divers: you report it to the guide, you do not deal with it yourself.</li><li>Photographing? You stabilise yourself at a distance, you move neither the animal nor its support, you never force a pose.</li><li>On land too: no litter, sensible sunscreen, shoes that do not trample seagrass.</li></ul>
<div class="callout check"><span class="eyebrow">To validate with your instructor</span>The precise actions after a sting (bearably hot water, tweezers, disinfection) and the protected species in your area: ask your club’s manager and your doctor.</div>`,
  memo: [["Sandy bottom", "No hands on it: weevers and rays hide there."], ["Moray", "It opens its mouth to breathe: never a hand in the holes."], ["Anchoring", "On sand, never in the seagrass."]]
});
})();
