/* Abysse Academy · EN content · "Incident" game (decision chains) */
(function () {
  const C = AA.content, G = C.games29; if (!G) return;
  const I = (id, title, sub, steps, learn) => {
    const inc = (G.incidents || []).find(x => x.id === id); if (!inc) return;
    C.merge(inc, { title, sub, learn, steps: steps.map(([scene, q, cs]) => ({ scene, q, c: cs.map(([t, e]) => ({ t, e })) })) });
  };
  I("air", "Out of air at 18 m", "Autonomous group, you and Jade. Your pressure gauge: 120 bar.", [
    ["Jade comes towards you and gives the “out of air” signal, eyes wide.", "What do you do right away?", [
      ["I show her the surface so she ascends, breathing out.", "An ascent alone and with no air is a risk of overpressure and panic. You have air: share it."],
      ["I present my backup source and grab her by the BCD.", "The backup source first, and a firm contact so you don't get separated."],
      ["I first look at her gauge to understand the failure.", "Every second counts: you give air before looking for the cause."]]],
    ["She is breathing on your regulator, fast and hard.", "And now?", [
      ["I start the ascent right away, we need to get out of here.", "Ascending with someone who is hyperventilating risks them letting go of the regulator. You stabilise first."],
      ["I let go of her BCD to give her the “OK” signal.", "Never let go of the victim: the contact reassures her and prevents separation."],
      ["I hold her facing me and wait for her breathing to calm down.", "Face to face, you check she is breathing properly on your source before announcing the ascent."]]],
    ["Her breathing slows. Your gauge: 100 bar for two.", "How do you ascend?", [
      ["Together, adjusting the speed with the BCDs' dump valves.", "A controlled ascent for two, staying face to face."],
      ["I inflate her BCD fully so she rises ahead of me.", "A fully inflated BCD means a balloon ascent and a regulator torn out."],
      ["Kicking hard, each at our own pace towards the surface.", "Each at your own pace, you get separated and she has no air."]]],
    ["At 5 m. No mandatory stop. 60 bar left for two.", "What do you decide?", [
      ["We skip the stop: after an out-of-air, we get out straight away.", "Not always: if the remaining air allows, the safety stop is extra protection."],
      ["A short safety stop, if the remaining air allows.", "With 60 bar for two, a few minutes at 5 m are still possible. You watch the gauge."],
      ["We stay ten minutes at 5 m to desaturate properly.", "Two on one cylinder, the air melts away: a stop that is too long exposes you to your own out-of-air."]]],
    ["Surface. The boat is 50 m away.", "What do you do?", [
      ["We swim to the boat without telling anyone, it isn't far.", "You make safe and signal yourselves first: the boat must know there has been an incident."],
      ["I take off my mask to ask her straight away what happened.", "The debrief will come on the boat. At the surface, buoyancy and signalling first."],
      ["I inflate her BCD, stay close to her and alert the boat.", "Buoyancy, contact, alert: the boat comes to get you and the DP is informed."]]]
  ], ["Give air first, understand afterwards.", "Firm contact and face to face throughout the ascent.", "Safety stop only if the air allows."]);

  I("courant", "Strong current on the way back", "End of the dive at 15 m, the anchor line is far. You and Jade.", [
    ["The current strengthens: you kick without moving forward. Jade is breathing fast.", "Your first reaction?", [
      ["We kick harder to reach the anchor line before we are exhausted.", "Fighting the current leads straight to breathlessness. You stop first."],
      ["We go up to open water straight away to swim at the surface.", "An improvised ascent with no stop or plan adds a risk to the first."],
      ["We stop and press down near the bottom, sheltered by a rock.", "The current is weaker near the bottom and behind the reliefs: you breathe in shelter."]]],
    ["Sheltered. Jade is still breathing hard.", "How do you help her?", [
      ["I show her a long exhalation and hold her still.", "A long exhalation brings the carbon dioxide down: it is the key to breathlessness."],
      ["I signal her to breathe in deeply to calm down.", "Breathing in deeply doesn't help: it is the long exhalation that gets the carbon dioxide out."],
      ["I signal her to set off again towards the anchor line.", "Setting off before recovering restarts the breathlessness."]]],
    ["Jade is better. The anchor line is 80 m away, against the current. Your gauge: 70 bar.", "What do you decide?", [
      ["We wait here for the current to ease, even if the air drops.", "The current can last: waiting while consuming deprives you of your reserve."],
      ["We ascend together, at a controlled speed, marker buoy ready.", "You give up on the anchor line: normal ascent, stop, and the boat will come to get you."],
      ["We set off again against the current staying in open water.", "In open water, the current is even stronger: exhaustion guaranteed."]]],
    ["During the stop, you drift with the current.", "What do you do?", [
      ["We finish the stop deeper to drift less.", "The stop is made at the planned depth: drifting is not a danger if you are spotted."],
      ["I send up the marker buoy so the boat follows us.", "The buoy signals your position throughout the drift: the boat follows you."],
      ["We shorten the stop to find the boat faster.", "Shortening the stop to save time is swapping one problem for an accident."]]],
    ["Surface, far from the boat. The sea has built up.", "What do you do?", [
      ["BCDs inflated, we stay together and signal ourselves to the boat.", "Together and visible: with the buoy raised, the boat reaches you."],
      ["We split up to swim to the coast and save time.", "Separated, you are twice as hard to spot and to rescue."],
      ["We swim together to the boat, BCDs half inflated.", "Swimming tires you and moves you when the boat has already spotted you: you float, grouped, and signal yourselves. The boat comes to you."]]]
  ], ["Strong current: you stop, you shelter, you don't fight it.", "Breathlessness: long exhalation, stay still.", "Marker buoy: you stay visible during the drift."]);
})();
