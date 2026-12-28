/* =====================================================================
   Abysse Academy · confort et accessibilité
   - Taille du texte (tout est en rem : on change la taille de base).
   - Mode daltonien : vert/rouge remplacés par bleu/orange (attribut
     data-aa-cvd, voir tokens.css), formes ✓ ✗ conservées.
   - Animations réduites (réglage de l'appli ou du téléphone).
   - Lecture vocale des cours et des questions (speechSynthesis, voix
     du téléphone : fonctionne hors ligne si la voix est installée).
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u;
  const A = (AA.a11y = {});
  A.SIZES = [0.9, 1, 1.12, 1.25, 1.4];

  A.apply = () => {
    const p = AA.S.profile, root = document.documentElement;
    root.style.setProperty("--ts", String(p.textSize || 1));
    if (p.cvd) root.dataset.aaCvd = "1"; else delete root.dataset.aaCvd;
    root.classList.toggle("reduce-motion", A.reduced());
  };
  A.reduced = () => AA.S.profile.motion === false || matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Lecture vocale ---------- */
  const synth = window.speechSynthesis;
  A.canSpeak = !!(synth && window.SpeechSynthesisUtterance);
  let voice = null, queue = [], onEnd = null, speaking = false, gen = 0;
  const loc = () => AA.i18n.locale || "fr-FR";
  const lg = () => loc().slice(0, 2).toLowerCase();
  /* Voix de la langue de l'appli, triées de la meilleure à la moins bonne. */
  A.scoreVoice = v => {
    const n = (v.name || "") + " " + (v.voiceURI || "");
    let sc = 0;
    if (/neural|natural|online|premium|enhanced|améliorée|wavenet|studio|siri/i.test(n)) sc += 40;
    if (/google/i.test(n)) sc += 25;
    if (/microsoft/i.test(n)) sc += 15;
    if (/compact|espeak|robot|novelty|bad news|bubbles|whisper|zarvox|trinoids|cellos|bells|organ|boing|albert|fred|junior|ralph|kathy|deranged|hysterical|good news|jester/i.test(n)) sc -= 80;
    if (v.localService) sc += 5;
    if (v.lang && v.lang.replace("_", "-").toLowerCase() === loc().toLowerCase()) sc += 8;
    if (v.default) sc += 1;
    return sc;
  };
  A.voices = () => {
    if (!A.canSpeak) return [];
    const l = lg();
    return synth.getVoices().filter(v => v.lang && v.lang.toLowerCase().replace("_", "-").startsWith(l))
      .map((v, i) => ({ v, sc: A.scoreVoice(v), i })).sort((x, y) => y.sc - x.sc || x.i - y.i).map(x => x.v);
  };
  /* Voix choisie dans le Profil (par langue), sinon la meilleure disponible. */
  const pickVoice = () => {
    if (!A.canSpeak) return null;
    const vs = A.voices(), want = (AA.S.profile.voices || {})[lg()];
    return (want && vs.find(v => v.voiceURI === want)) || vs.find(v => A.scoreVoice(v) > -40) || vs[0] || null;
  };
  A.currentVoice = () => (voice = pickVoice());
  A.setVoice = uri => { const p = AA.S.profile; p.voices = Object.assign({}, p.voices); if (uri) p.voices[lg()] = uri; else delete p.voices[lg()]; AA.store.save(); voice = pickVoice(); };
  const refresh = () => { voice = pickVoice(); A.onVoices && A.onVoices(); };
  if (A.canSpeak) {
    /* Chrome charge les voix en différé, Safari/WebView parfois sans événement : on réessaie un moment. */
    try { synth.addEventListener("voiceschanged", refresh); } catch (e) { synth.onvoiceschanged = refresh; }
    voice = pickVoice();
    let tries = 0; const poll = () => { if (!A.voices().length && tries++ < 10) setTimeout(() => { refresh(); poll(); }, 400); };
    poll();
  }

  /* Texte « à dire » : unités, symboles et formules lus comme à l'oral. */
  A.speakable = txt => {
    const fr = lg() === "fr";
    const U = fr
      ? { m3: "mètres cubes", m2: "mètres carrés", L: "litres", m: "mètres", cm: "centimètres", km: "kilomètres", kg: "kilos", min: "minutes", s: "secondes", h: "heures", C: "degrés Celsius", K: "kelvins", pct: "pour cent", times: "fois", div: "divisé par", eq: "égale", plus: "plus", minus: "moins", per: "par", arrow: "donne", approx: "environ", lte: "inférieur ou égal à", gte: "supérieur ou égal à", lt: "inférieur à", gt: "supérieur à", to: "à", dpt: "de profondeur" }
      : { m3: "cubic metres", m2: "square metres", L: "litres", m: "metres", cm: "centimetres", km: "kilometres", kg: "kilograms", min: "minutes", s: "seconds", h: "hours", C: "degrees Celsius", K: "kelvin", pct: "percent", times: "times", div: "divided by", eq: "equals", plus: "plus", minus: "minus", per: "per", arrow: "gives", approx: "about", lte: "at most", gte: "at least", lt: "less than", gt: "greater than", to: "to", dpt: "deep" };
    let t = String(txt);
    t = t.replace(/ | /g, " ")
      .replace(/(\d)\s?m³/g, "$1 " + U.m3).replace(/(\d)\s?m²/g, "$1 " + U.m2).replace(/m³/g, U.m3).replace(/m²/g, U.m2)
      .replace(/(\d)\s?°\s?C\b/g, "$1 " + U.C).replace(/(\d)\s?°/g, "$1 degrés")
      .replace(/(\d)\s?%/g, "$1 " + U.pct)
      .replace(/\b(L|l)\s?\/\s?min\b/g, U.L + " " + U.per + " minute").replace(/\bm\s?\/\s?(min|s)\b/g, U.m + " " + U.per + " " + (RegExp.$1 === "s" ? (fr ? "seconde" : "second") : "minute"))
      .replace(/\bbar\s?\/\s?m\b/g, "bar " + U.per + " mètre".replace("mètre", fr ? "mètre" : "metre"))
      .replace(/(\d)\s?(km|cm|kg|min|h|L|l|m|s)(?![\wÀ-ÿ])/g, (_, n, u) => n + " " + (U[u === "l" ? "L" : u] || u))
      .replace(/\s[×x✕]\s/g, " " + U.times + " ").replace(/\s[÷\/]\s/g, " " + U.div + " ")
      .replace(/\s?[−–]\s(?=\d|[A-Za-z(])/g, " " + U.minus + " ").replace(/\s\+\s/g, " " + U.plus + " ")
      .replace(/\s?≈\s?/g, " " + U.approx + " ").replace(/\s?≤\s?/g, " " + U.lte + " ").replace(/\s?≥\s?/g, " " + U.gte + " ")
      .replace(/\s=\s/g, " " + U.eq + " ").replace(/\s?[→⇒]\s?/g, " " + U.arrow + " ")
      .replace(/\s<\s/g, " " + U.lt + " ").replace(/\s>\s/g, " " + U.gt + " ")
      .replace(/[✓✔]/g, "").replace(/[✗✘]/g, "").replace(/[•·▪►▶]/g, ", ").replace(/[*_#`^~|]/g, " ")
      .replace(/\(\s*\)/g, "").replace(/\s{2,}/g, " ");
    return t.trim();
  };

  /* Découpe en phrases (pas sur « 1.5 » ni « 1,5 »), avec une courte pause après chaque phrase. */
  const chunks = txt => {
    const out = [], s = A.speakable(String(txt).replace(/\s+/g, " "));
    const re = /.+?(?:[.!?…]+(?=\s|$)|[;:](?=\s)|$)\s*/g; let m;
    while ((m = re.exec(s)) && m[0]) {
      let c = m[0];
      /* une phrase très longue est coupée aux virgules pour que la voix respire (et pour Android/Chrome) */
      while (c.length > 220) { const k = c.lastIndexOf(", ", 200); if (k < 40) break; out.push(c.slice(0, k + 1)); c = c.slice(k + 2); }
      out.push(c);
    }
    return out.filter(c => /[\wÀ-ÿ0-9]/.test(c));
  };
    /* Lit le texte d'un élément HTML (ignore les boutons et les schémas). */
  A.textOf = el => {
    const c = el.cloneNode(true);
    u.$$("button,svg,figure,.readdone,script,style", c).forEach(n => n.remove());
    u.$$("li,p,h1,h2,h3,h4,tr,div", c).forEach(n => n.append(". "));
    return c.textContent.replace(/(\.\s*){2,}/g, ". ").replace(/\s+/g, " ").trim();
  };
  A.speak = (text, done) => {
    if (!A.canSpeak) return false;
    A.stop();
    voice = pickVoice(); const g = ++gen;
    queue = chunks(text); onEnd = done || null; speaking = true; next(g);
    return true;
  };
  function next(g) {
    if (!speaking || g !== gen) return;
    const s = queue.shift();
    if (!s) { speaking = false; const f = onEnd; onEnd = null; f && f(); return; }
    const ut = new SpeechSynthesisUtterance(s.trim());
    ut.lang = (voice && voice.lang) || loc(); if (voice) ut.voice = voice;
    /* rythme un peu plus posé que le défaut, hauteur neutre */
    ut.rate = Math.max(0.5, Math.min(1.6, (AA.S.profile.voiceRate || 1) * 0.96)); ut.pitch = 1; ut.volume = 1;
    const pause = /[.!?…]\s*$/.test(s) ? 220 : 90;
    ut.onend = () => { if (g === gen && speaking) setTimeout(() => next(g), queue.length ? pause : 0); };
    ut.onerror = e => { if (g === gen && e && e.error !== "interrupted" && e.error !== "canceled") speaking = false; };
    synth.speak(ut);
  }
  A.stop = () => { gen++; speaking = false; queue = []; onEnd = null; if (A.canSpeak) synth.cancel(); };
  A.pause = () => A.canSpeak && synth.pause();
  A.resume = () => A.canSpeak && synth.resume();

  /* Bouton « écouter » réutilisable : data-speak="sélecteur" lit cet élément. */
  A.button = (target, label) => A.canSpeak ? `<button class="iconbtn speak" data-speak="${target}" aria-label="${label || AA.t("a11y.listen")}" aria-pressed="false">${AA.icon("sound")}</button>` : "";
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-speak]"); if (!b) return;
    if (b.getAttribute("aria-pressed") === "true") { A.stop(); b.setAttribute("aria-pressed", "false"); return; }
    u.$$("[data-speak][aria-pressed=true]").forEach(x => x.setAttribute("aria-pressed", "false"));
    const el = u.$(b.dataset.speak); if (!el) return;
    b.setAttribute("aria-pressed", "true");
    A.speak(A.textOf(el), () => b.setAttribute("aria-pressed", "false"));
  });
  /* On coupe la voix en changeant d'écran. */
  addEventListener("hashchange", () => A.stop());
})();
