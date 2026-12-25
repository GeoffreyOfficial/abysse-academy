/* Abysse Academy · EN content · tutor "notions": [id, title, keywords (regex on the normalised question text), highlight word].
   Same modules and same ids as the French list; only the texts and the keywords are English. */
(function () {
  const C = AA.content; if (!C.notions) return;
  const N = (mid, list) => { if (C.notions[mid] && C.notions[mid].length === list.length) C.notions[mid] = list; };
  N("pression", [
    ["unites", "Units and atmospheric pressure", "atmospher|altitude|pascal|hpa|unit|1.013|1013|millibar|sea level|mountain|lake", "atmospheric"],
    ["hydro", "Hydrostatic pressure", "hydrostat|column|fresh water|sea water|every 10|per 10 m|each 10|weight of (the )?water|densit", "hydrostatic"],
    ["abs", "Absolute and relative pressure", "absolute|relative|gauge|depth gauge|total|at \\d+ m", "absolute"],
    ["rapport", "Pressure ratio and sensitive zone", "ratio|double|triple|zone|first metres|first meters|variation|close to the surface|0 and 10", "ratio"]]);
  N("mariotte", [
    ["loi", "The law P × V = constant", "mariotte|boyle|p ?[x×*] ?v|volume|compress|expand|balloon|inflat|lung", "Boyle"],
    ["conso", "Consumption at depth", "consum|l/min|litres? per minute|liters? per minute|breath|breathless|effort|cold", "consumption"],
    ["autonomie", "Autonomy, reserve and available volume", "autonomy|reserve|cylinder of|bar left|available|duration|how (long|many minutes)|last", "autonomy"],
    ["temp", "Temperature and filling", "temperat|hot|sun|charles|filling|\\d+ ?°|cooled", "temperature"]]);
  N("archimede", [
    ["poussee", "Upthrust and apparent weight", "upthrust|buoyan|apparent weight|float|sink|densit|displaced|positive|negative|neutral", "upthrust"],
    ["ballast", "Lung ballast and BCD", "lung|bcd|inhal|exhal|breathe in|breathe out|stabilis|stabiliz|balanc", "lung"],
    ["lestage", "Weighting and end of the dive", "weight belt|weights|lead|end of (the )?dive|cylinder (empties|gets lighter)|fresh water|wetsuit|neoprene|compress", "weighting"],
    ["relevage", "Lift bag and lifting", "lift bag|lifting|raise|bring up|object|anchor", "lift bag"]]);
  N("dalton", [
    ["pp", "Partial pressures (Dalton)", "partial|dalton|pp ?o|ppn|ppo|percentage|%|fraction|composition|79|21", "partial"],
    ["seuils", "Thresholds and toxicities", "narcosis|rapture|toxic|hyperox|hypox|threshold|1.6|0.17|1.4|5.6|trial|paul bert|lorrain", "toxicity"],
    ["henry", "Dissolving gases (Henry)", "henry|dissol|saturat|supersaturat|desaturat|tissue|half-time|period|soda|fizzy|bubble|liquid", "Henry"]]);
  N("physio", [
    ["resp", "Breathing and its control", "breath|alveol|co2|ventilat|breathless|diaphragm|trachea|bronch|lung|tidal|vital capacity", "Breathing"],
    ["circ", "Circulation", "heart|blood|circulat|arter|vein|foramen|ventric|atri|capillar|haemoglobin|hemoglobin|red cell", "Circulation"],
    ["oreille", "The ear and equalising", "ear|eardrum|tympan|eustach|valsalva|equalis|equaliz|vertigo|sinus|cochlea|vestibul", "ear"]]);
  N("accidents", [
    ["baro", "Barotrauma (ears, sinuses, mask)", "barotrau|ear|sinus|squeeze|tooth|teeth|eardrum|mask", "barotrauma"],
    ["surp", "Lung overpressure", "overpressure|hold|exhal|holding (your|one's) breath|fast ascent|rapid ascent|lung", "overpressure"],
    ["add", "Decompression sickness (DCS)", "\\bdcs\\b|decompression sickness|bubble|factor|fatigue|dehydrat|effort|yo-?yo|tingl|paraly", "DCS"],
    ["autres", "Narcosis, breathlessness, cold, drowning", "narcosis|breathless|cold|hypotherm|co2|drown|rapture|unwell", "breathlessness"],
    ["cat", "Course of action and alert", "course of action|oxygen|o2|alert|rescue|aspirin|still water|cross|\\b15\\b|112|196|evacuat|chamber", "oxygen"]]);
  N("deco", [
    ["vocab", "Vocabulary and reading the tables", "depth|time|stop|penalty|group|gps|table|reading|missing value|immediately (deeper|longer|greater)|next", "stop"],
    ["vitesse", "Ascent speeds", "speed|m/min|ascen|between stops|tat|dtr", "speed"],
    ["succ", "Repetitive and consecutive dives", "repetitive|consecutive|two dives|interval|residual nitrogen|second dive|2nd dive", "repetitive"],
    ["ordi", "The dive computer", "computer|algorithm|mode|alarm", "computer"],
    ["avion", "Altitude and flying", "altitude|plane|flight|flying|mountain|pass\\b|fly", "flying"]]);
  N("materiel", [
    ["bloc", "The cylinder", "cylinder|valve|requalif|test|tiv|inspection|stamp|steel|alu|bottle|shoulder", "cylinder"],
    ["detendeur", "The regulator", "regulator|stage|free-?flow|freez|octopus|diaphragm|piston|flow|mouthpiece|balanced|valve seat", "regulator"],
    ["gilet", "BCD and instruments", "bcd|direct system|inflator|dump|pressure gauge|depth gauge|compass|instrument|computer|torch|light|marker buoy", "BCD"],
    ["entretien", "Maintenance and checks", "maintenance|rins|check|before diving|o-?ring|seal|grease|storage|dry", "Maintenance"]]);
  N("regles", [
    ["cadre", "Sports Code and diving areas", "sports code|area|0.?6|6.?20|20.?40|medical|certificate|licen[cs]e|insurance|decree|federation", "area"],
    ["n2", "N2 privileges (PA20, PE40)", "pa ?20|pe ?40|pa ?40|pe ?60|privilege|autonomous|supervised|n2 can", "PE40"],
    ["roles", "Roles: DP, dive guide", "director|\\bdp\\b|guide|\\bgp\\b|rear|group leader|responsible", "director"],
    ["secours", "Rescue equipment and the surface", "rescue|oxygen|first.aid kit|surface|flag|boat|vhf|sheet|phone|fresh water", "rescue"]]);
  N("pa20", [
    ["avant", "Preparing the dive", "prepar|before|briefing|parameter|buddy|plan|choos|weather", "briefing"],
    ["air", "Managing air with two or three", "air|reserve|gauge|\\bbar\\b|half-?pressure|return|consum|50 bar|third", "reserve"],
    ["perte", "Losing the group and navigation", "lost|loss|separat|navigat|compass|1 minute|one minute|rejoin|heading", "lost"],
    ["apres", "End of the dive and marker buoy", "after|marker buoy|buoy|stop|end of (the )?dive|surface|debrief|logbook|ascent", "buoy"]]);
  N("environnement", [
    ["milieu", "The environment: tides, currents, senses", "tide|twelfth|slack|current|wind|light|colou?r|sound|visib|thermocline|absorb|red", "tide"],
    ["faune", "Fauna and flora", "posidonia|grouper|scorpionfish|weever|jellyfish|urchin|gorgonian|coral|species|fish|moray|seagrass|bream|octopus", "posidonia"],
    ["gestes", "Good practices", "fin|touch|feed|anchor|mooring|respect|protect|waste|stabilis|stabiliz|collect|charter", "practices"]]);
  N("n3-gaz", [
    ["pp", "Calculating a partial pressure", "pp|partial pressure|\\d+ ?bar|x ?0\\.|fraction|absolute", "Pp"],
    ["narcose", "Narcosis: signs and response", "narcosis|rapture|nitrogen|laugh|euphor|anxi|few metres|few meters", "narcosis"],
    ["o2", "Oxygen toxicity", "oxygen|o2|paul bert|lorrain|convuls|1.6|66 m|hyperox", "oxygen"],
    ["co2", "CO₂ and effort", "co2|effort|breathless|dense|carbon", "CO₂"]]);
  N("n3-deco", [
    ["resid", "Residual nitrogen and repetitive dives", "residual|repetitive|group|penalty|interval", "residual"],
    ["consec", "Consecutive dives", "consecutive|single dive|too short", "consecutive"],
    ["ordi", "Computers in a group", "computer|conservative|profile", "computer"],
    ["modele", "Compartments and half-times", "compartment|half-?time|period|haldane|tissue|saturat", "compartment"]]);
  N("n3-autonomie", [
    ["conso", "Consumption at depth", "consum|l/min|x ?\\d|bar per minute|absolute pressure", "consumption"],
    ["plan", "Air plan and turnaround", "turnaround|turn around|reserve|margin|plan|return|autonomy", "turnaround"],
    ["perte", "Losing the group", "lost|loss|search|minute|surface", "lost"],
    ["dp", "Parameters set by the DP", "director|dp|parameters|set", "director"]]);
  N("n3-accidents", [
    ["add", "DCS: forms and signs", "dcs|desaturation|pain|tingl|mottl|vertigo|joint|neurolog|skin|vestib", "DCS"],
    ["secours", "Course of action", "oxygen|alert|chamber|still water|monitor", "oxygen"],
    ["prev", "Contributing factors", "effort|cold|hydrat|plane|flight|yo-?yo|factor|favour|favor", "factors"],
    ["autres", "CO, cold, breathlessness", "monoxide|co\\b|hypotherm|shiver|breathless", "hypothermia"]]);
  N("n3-materiel", [
    ["det", "Regulator: stages and pressures", "stage|intermediate pressure|balanced|high pressure|ambient|gauge|direct", "stage"],
    ["redond", "Redundancy", "redundan|two outlets|backup|failure|isolat", "redundancy"],
    ["acc", "Marker buoy, torch, tool", "marker buoy|buoy|torch|light|tool|cutting|colou?r", "buoy"]]);
  N("n3-cadre", [
    ["prerog", "Privileges and areas", "60 m|pa60|privilege|area|0-6|supervised|autonomous", "60 m"],
    ["orga", "Organisation and the DP", "director|forms|federation|ffessm|cmas|equivalen|certif", "director"],
    ["assur", "Insurance, certificate, logbook", "insurance|liability|certificate|logbook|licen[cs]e", "insurance"]]);
  N("n3-physio", [
    ["froid", "Cold and dehydration", "cold|heat|25 times|urin|dehydrat|shiver|hood", "cold"],
    ["ventil", "Ventilation and CO₂", "ventilat|dead space|exhal|co2|dense|alveol|breath", "dead space"],
    ["coeur", "Circulation and the foramen ovale", "foramen|heart|atri|blood|circulation|partial pressure", "foramen"]]);
  N("n3-physique", [
    ["relev", "Lifting with a lift bag", "lifting|lift bag|anchor|object|apparent weight", "lifting"],
    ["flott", "Buoyancy during the dive", "neoprene|compress|light|weight|fresh water|lung|cylinder .*(empt|light)", "buoyancy"],
    ["henry", "Henry's law and saturation", "henry|dissolved|saturat|tissue", "Henry"],
    ["vision", "Vision, colours and sound", "vision|mask|appears|colou?r|red|sound|noise|1.500", "Vision"],
    ["charles", "Temperature and pressure", "charles|kelvin|temperat|°c|sun|hot", "Charles"]]);
  N("n3-baro", [
    ["oreille", "Ears and equalising", "ear|eardrum|valsalva|frenzel|equalis|equaliz|eustach|vertigo", "ear"],
    ["sinus", "Sinuses, mask, teeth, stomach", "sinus|forehead|mask|tooth|teeth|filling|gas|intestin|stomach", "Sinuses"],
    ["sp", "Lung overpressure", "overpressure|lung|thorac|sputum|bloody|hold|alveol", "Overpressure"],
    ["zone", "The 0-10 m zone", "0 and 10|surface|double|10 m to the surface|close", "0-10 m"]]);
  N("n3-tables", [
    ["param", "Parameters and rounding", "maximum depth|time|rounding|round|line|next (deeper|longer)|leaving the bottom", "Depth"],
    ["succ", "Repetitive and consecutive", "repetitive|consecutive|group|penalty|interval", "Repetitive"],
    ["incid", "Fast ascent and interrupted stop", "fast|interrupted|incident|procedure|deeper", "ascent too fast"],
    ["alti", "Altitude, flying, computer", "altitude|plane|flight|pass|lake|computer|failure", "Altitude"]]);
  N("n3-orientation", [
    ["compas", "Using the compass", "compass|lubber|bezel|needle|metal", "compass"],
    ["caps", "Headings and typical routes", "heading|180|return|square|triangle|°", "route"],
    ["reperes", "Natural landmarks and distance", "landmark|relief|sand|light|cycle|distance|rising bottom", "landmarks"],
    ["courant", "Current and anchoring", "current|anchor|mooring|drift|line|marker buoy|boat", "current"]]);
  N("n3-speciales", [
    ["nuit", "Night diving", "night|torch|light|flash|circle", "night"],
    ["derive", "Drift diving", "drift|buoy|current|together|group", "Drift"],
    ["froid", "Cold water and ice", "cold|freez|ice|free-?flow", "Cold water"],
    ["voyage", "Abroad and equivalences", "abroad|egypt|cmas|star|logbook|centre|center|local", "abroad"],
    ["epave", "Wrecks, caves, shore", "wreck|cave|penetrat|shore|wave", "Wrecks"]]);
  N("n3-bloc", [
    ["marq", "PS and PE markings", "ps|pe|service|test|stamp|volume|marking", "Service pressure"],
    ["ctrl", "TIV and requalification", "tiv|inspection|requalif|knock|expired|check", "TIV"],
    ["gonfl", "Filling and air quality", "fill|compressor|monoxide|smell|heat|sun", "Filling"],
    ["robi", "Valves and storage", "din|yoke|valve|outlet|storage|empty|alumin", "DIN"]]);
  N("n4-guide", [
    ["brief", "Briefing and checks", "briefing|check|questions|air on|bcd|weight", "briefing"],
    ["place", "Placing and watching your divers", "place|reach|sight|group|pace|weak|descent", "Placing"],
    ["stress", "Stress and warning signs", "stress|breath(es|ing) fast|kick(s|ing) a lot|ear|anticipat", "stress"]]);
  N("n4-air", [
    ["plan", "Air plan and turnaround", "turnaround|turn around|plan|ascent|margin|pressure", "turnaround"],
    ["conso", "Heavy breather", "consum|stress|100 bar|bar per minute|l/min", "consumption"],
    ["partage", "Sharing air", "shar|donor|octopus|double", "sharing"]]);
  N("n4-assistance", [
    ["remontee", "Assisted ascent", "ascent|speed|bcd|dump|exhal", "ascent"],
    ["surface", "At the surface and getting out", "surface|tow|distress|buoyancy|boat|exit|shore", "surface"],
    ["palanquee", "The rest of the group", "rest of the group|sweeper|other divers", "group"]]);
  N("n4-orga", [
    ["dp", "The dive director's role", "director|dp|forms|parameters|present", "director"],
    ["fiche", "Safety sheet and returns", "sheet|return|missing|roll call|count", "sheet"],
    ["secours", "Rescue equipment", "oxygen|first.aid kit|alert|rescue", "rescue"]]);
  N("n4-deco", [
    ["palier", "The group's stop", "stop|conservative|together|buoy|open water|midwater", "stop"],
    ["profil", "Profiles to avoid", "yo-?yo|reverse|deep.*first|goes back down", "yo-yo"],
    ["vitesse", "Speed and control", "speed|fast|control|escape", "speed"]]);
  N("n4-physio", [
    ["signes", "Spotting a diver in difficulty", "pale|nause|freez|breathless|shiver|cramp|vomit", "signs"],
    ["apres", "After the dive", "after the dive|drink|dehydrat|mottl|shoulder|fatigue", "after"],
    ["medic", "Medication and fitness", "medic|seasick|fatigue|fitness|form", "fitness"]]);
  N("n4-physique", [
    ["mariotte", "Boyle-Mariotte: BCD, lift bag, consumption", "mariotte|boyle|bcd|lift bag|volume|l/min|bar per minute", "Boyle"],
    ["archi", "Archimedes: lifting and weighting", "archimedes|lift|apparent weight|weight|kg|buoyan", "Archimedes"],
    ["charles", "Temperature (kelvin)", "kelvin|°c|charles|temperat", "kelvin"],
    ["dalton", "MOD and EAD", "mod|ead|nitrox|pp ?o2|fraction", "MOD"],
    ["optique", "Optics and refraction", "refraction|index|vision|field|mask", "refraction"]]);
  N("n4-accidents", [
    ["meca", "Barotrauma", "barotrauma|ear|overpressure|mechanical", "Barotrauma"],
    ["gaz", "Gas toxicity", "narcosis|hyperox|co2|hypercap|breathless|monoxide|biochem", "Toxicity"],
    ["add", "DCS: mechanism and forms", "dcs|bubble|spinal|foramen|supersaturat|neurolog", "DCS"],
    ["milieu", "Drowning, cold, the guide's response", "drown|hypotherm|cold|guide|count|surface", "Drowning"]]);
  N("n4-modeles", [
    ["haldane", "Compartments and half-times", "haldane|compartment|half-?time|period|tension|load", "compartments"],
    ["coef", "Critical supersaturation", "coefficient|supersaturat|critical|stop", "coefficient"],
    ["ordi", "Computers and conservatism", "computer|gf|gradient|conservat|lend", "computers"],
    ["bulles", "Bubble models and profiles", "bubble|deep|reverse|square|profile", "bubble"]]);
  N("n4-materiel", [
    ["det", "How the regulator works", "stage|diaphragm|piston|valve|intermediate pressure|balanced", "1st stage"],
    ["pannes", "Failures and reflexes", "free-?flow|freez|hard|inflator|failure|stuck", "Freezing"],
    ["compr", "Compressor and air quality", "compressor|filter|oil|stage|smell", "compressor"]]);
  N("n4-resp", [
    ["civ", "Civil and criminal", "civil|criminal|insur|compensat|personal", "Civil"],
    ["faute", "Fault and duty of means", "means|prudent|fault|judge|endangering|failure to assist|assist", "duty of means"],
    ["cadre", "Framework and privileges", "privilege|sports code|dp|director|refuse|instruction", "Respect"]]);
  N("n4-milieu", [
    ["maree", "Tides and twelfths", "tide|twelfth|range|coefficient|slack|spring|neap", "tides"],
    ["vent", "Wind, swell, weather", "wind|beaufort|swell|weather|forecast|land", "Beaufort"],
    ["courant", "Currents and visibility", "current|visib|mediterranean|facing", "currents"]]);
  N("e2-role", [
    ["posture", "Attitude and setting an example", "example|exemplar|copy|attitude|kind|demanding", "attitude"],
    ["cadre", "Framework and path", "instructor|authority|0 to 6|e2|guide|course|zone", "authority"],
    ["priorite", "Safety first", "safety|conflict|dump|progress", "safety"]]);
  N("e2-peda", [
    ["obj", "Teaching objective", "objective|verifiable", "objective"],
    ["demo", "Demonstration", "demonstrat|show|break down|facing", "demonstration"],
    ["retour", "Feedback and correction", "feedback|correct|point|success|progression|static", "feedback"]]);
  N("e2-seance", [
    ["avant", "Preparing: sheet and briefing", "sheet|briefing|objective|plan b|signals|checks the equipment", "briefing"],
    ["pendant", "During the session", "during|contact|duration|cold|levels|load", "During"],
    ["apres", "Debrief and what follows", "debrief|feeling|note|end of a session|success", "debrief"]]);
  N("e2-secu", [
    ["bapteme", "The intro dive", "intro|try dive|instructions|contraindication|holds|depth|end of the", "intro dive"],
    ["stress", "Stress and panic", "stress|panic|breath(es|ing) very fast|agitat|eyes", "stress"],
    ["incidents", "Common incidents", "ear|mask|mouthpiece|pain|0 to 6", "Incidents"]]);
  N("e2-com", [
    ["consigne", "Instructions and signals", "instruction|signal|ok|large|broad", "instruction"],
    ["difficulte", "A student in difficulty", "blocks|fails|cause|cold|fear", "difficulty"],
    ["motiver", "Motivating", "motiv|progress|calm|voice", "Motivating"]]);
  N("e1-piscine", [
    ["progression", "Progression in the pool", "first|surface|clearing|lung|bcd|balanc|after the skills", "progression"],
    ["jeu", "Teaching games", "game|games", "games"],
    ["secu", "Pool safety", "breath-?hold|overpressure|space|students|checks|not well|responsible", "Safety"]]);
  N("e2-enseigner20", [
    ["seance", "A session in open water", "session|briefing|order|objective|sand|landmark|first exercise", "session"],
    ["progression", "Progression in depth", "6 m|20 m|automatic|deep|panic", "Progress"],
    ["eval", "Correcting and assessing", "correct|master|review|point", "Correct"]]);
  N("e2-securite", [
    ["anticiper", "Anticipating", "checks|fit|weight|air|before|oxygen|octopus", "Anticipate"],
    ["surveiller", "Watching the group", "reach|group|watch|field|others", "Watch"],
    ["intervenir", "Stepping in", "stress|ascent|cold|pale|failure|step in|intervene", "Step in"]]);
  N("e2-evaluer", [
    ["observer", "Observing", "observ|look|one point", "Observe"],
    ["corriger", "Correcting", "correct|show|start|reward|praise", "Correct"],
    ["valider", "Signing off without bias", "sign off|validat|criteri|logbook|halo|compar|first attempt", "Sign off"]]);
  N("e1-cursus", [
    ["but", "Aim and content of the N1", "n1|supervised|certif|equipment|table|theory|stop", "N1"],
    ["ordre", "Order of the progression", "start|order|balanc|breath|anxious|mouthpiece|failure", "order"],
    ["valid", "Signing off a skill", "acquired|logbook|sign off|redo|skill", "skill"]]);
  N("e1-apprendre", [
    ["phases", "The three phases", "discovery|stabilis|stabiliz|automat|complicat|transfer", "phases"],
    ["attention", "Attention and feedback", "instruction|feedback|correct|attention|explain, show", "feedback"],
    ["motiv", "Motivation", "motiv|fail|objective|pleasure|mistake", "motivation"]]);
  N("e1-exercices", [
    ["gestes", "N1 skills", "clearing|mouthpiece|air|kick|stabilis|stabiliz|octopus", "clearing"],
    ["secu", "Safety rules", "hyperventilat|breath-?hold|ascents|overpressure|cold|place|watch", "safety"],
    ["deroule", "How an exercise runs", "moment|landmark|signal|remember|before each", "runs"]]);
  N("e1-cours", [
    ["preparer", "Preparing a lesson", "ideas|objective|short|prepare|diagram|object", "Prepare"],
    ["captiver", "Captivating and involving", "hook|example|particip|technical word|plane|off.topic", "hook"],
    ["verifier", "Checking and concluding", "understood|open question|conclusion|rephrase", "Check"]]);
  N("e1-public", [
    ["enfant", "Children", "child", "child"],
    ["anxieux", "Anxious adults", "anxious|fear|refuse|stop signal", "anxious"],
    ["autres", "Seniors and disability", "senior|60 years|wheelchair|handi|certificate|adapt", "Seniors"]]);
  N("e1-cadre", [
    ["prerog", "Privileges and authority", "privilege|authority|dp|director|responsible|refuse", "privileges"],
    ["resp", "Responsibilities", "civil|criminal|obligation|insurance|imprudence|fault|prove", "liability"],
    ["avant", "Before and after the session", "licen[cs]e|certificate|rescue|count|cold", "licence"]]);
  N("e2-n1mer", [
    ["transfert", "Pool to sea", "pool|first dive|cold|visib|panic|go over|weight", "pool"],
    ["progression", "Going down gradually", "deep|automatic|bottom|sand|discovery", "deep"],
    ["gestes", "Skills specific to the sea", "entry|roll|descent|ascent|stop|boat|swell", "Entry"]]);
  N("e2-orga", [
    ["prep", "Preparing the outing", "day before|weather|site|plan b|logbook|weighting|checks", "weather"],
    ["dp", "The DP's role", "director|dp|sheet|forms|reports|depth", "director"],
    ["brief", "The briefing", "briefing|signals|return pressure|how the dive runs|objective", "briefing"]]);
  N("e2-exmer", [
    ["quand", "Where and when", "start|end of (the )?cylinder|place|sandy bottom|depth|discovery", "start"],
    ["comment", "Doing the skills at sea", "clearing|octopus|air request|lung|mouthpiece|kick", "clearing"],
    ["secu", "Safety of the exercises", "yo-?yo|ascent|air|groups|wait|remember|face", "yo-yo"]]);
  N("e2-incidents", [
    ["logique", "Logic of intervention", "logic|stabilis|stabiliz|signal|dp|logbook|briefing|lost", "stabilise"],
    ["air", "Air and fast ascent", "air|octopus|ascent|slow|dump|surface", "ascent"],
    ["autres", "Ears, mask, feeling unwell", "equalis|equaliz|mask|breathless|nausea|cold|others", "mask"]]);
  N("r-role", [
    ["chaine", "The chain of rescue", "protect|examin|alert|rescu|monitor|order|chain", "chain"],
    ["role", "The role of the RIFAP diver", "rifap|role|site|medic|recycl|ask", "RIFAP"],
    ["o2", "Oxygen at the heart", "oxygen|o₂", "oxygen"]]);
  N("r-alerte", [
    ["qui", "Who to call", "cross|15|112|196|vhf|16", "CROSS"],
    ["message", "The alert message", "message|say|position|prepare|precise", "message"],
    ["apres", "Hanging up and roles", "hang up|sheet|during the alert|parameters", "hang up"]]);
  N("r-o2", [
    ["debit", "Delivery and flow", "flow|mask|bag|15 l|bavu|blow", "flow"],
    ["autonomie", "Autonomy", "autonomy|cylinder|l/min|insufficient", "autonomy"],
    ["secu", "Safety and monitoring", "grease|flame|monitor|note|time|check|continu", "safety"]]);
  N("r-vict", [
    ["pls", "Recovery position", "pls|recovery|vomit|side", "recovery"],
    ["rcp", "Not breathing", "not breathing|resuscit|cpr|breath", "resuscitation"],
    ["noyade", "Drowning", "drown|worsen", "drowning"]]);
  N("r-cas", [
    ["add", "Signs after the dive", "pain|fatigue|elbow|knee|vomit|head spinning|too fast", "pain"],
    ["inconscient", "Unconscious victim", "unconscious|not breathing|pls|defibrill", "unconscious"],
    ["orga", "Organising the rescue", "alone|two victims|refuse|sheet|group leader|time|ill|drink", "Organise"]]);
  N("r-bilan", [
    ["vital", "Vital assessment", "conscious|breath|airway|circulation|10 seconds|not respond", "Consciousness"],
    ["compl", "Further assessment", "further|tingl|mottl|foam|parameters|time|pale", "further"],
    ["surv", "Monitoring and noting", "repeat|progress|note|regularly|before the further", "Monitor"]]);
  N("r-rcp", [
    ["reconnaitre", "Recognising cardiac arrest", "gasp|arrest|unconscious|alert", "arrest"],
    ["gestes", "Compressions and rescue breaths", "compression|breath|cycle|bavu|chest|relay|hard", "compressions"],
    ["dae", "The defibrillator", "defibrill|pad|analys|shock", "defibrillator"]]);
  N("r-sortie", [
    ["surface", "At the surface", "surface|buoyancy|weight|mask|distress|bcd", "surface"],
    ["tractage", "Towing", "tow|holds|talk", "Tow"],
    ["sortir", "Getting out and unkitting", "exit|get out|ladder|flat|cylinder|effort|position|ascent|safety", "get out"]]);
  N("r-acc", [
    ["add", "Signs of DCS", "dcs|fatigue|urinat|speech|shoulder|tingl|appear", "DCS"],
    ["autres", "Overpressure, drowning, cold", "overpressure|chest|drown|foam|shiver|hypotherm", "Overpressure"],
    ["conduite", "Common course of action", "course of action|oxygen|re-?immers|drink|sheet|diagnos|group", "Oxygen"]]);
  N("nx-base", [
    ["melange", "Composition of nitrox", "contains|percentage|nitrogen|32 %|composition", "nitrox"],
    ["mod", "MOD and EAD", "mod|ead|maximum depth|round", "MOD"],
    ["interet", "Benefits and limits", "advantage|narcosis|fatigue|worth|qualification|analys", "benefits"]]);
  N("nx-securite", [
    ["analyse", "Analysis and label", "analys|label|unlabel", "analysis"],
    ["ordi", "Computer and alarms", "computer|alarm|set", "computer"],
    ["mod", "MOD and mixes", "mod|best mix|different|exceed|toxicit|risk", "MOD"]]);
  N("nx-pratique", [
    ["analyse", "Analysing", "analys|calibrat|31.6|23 %", "analyser"],
    ["marquage", "Marking and tracing", "label|mark|filler's log|recogni", "label"],
    ["ordi", "Setting and following", "computer|mod|after the dive|dcs", "computer"]]);
  N("nx-calculs", [
    ["dalton", "Dalton and PpO₂", "dalton|pp o₂|fn₂|law", "Dalton"],
    ["mod", "MOD", "mod|max pp o₂", "MOD"],
    ["melange", "Best mix and EAD", "best mix|ead|round", "EAD"]]);
  N("nx-toxo", [
    ["neuro", "Neurological toxicity", "neurolog|paul bert|convuls|twitch|visual", "neurological"],
    ["pulmo", "Pulmonary toxicity", "pulmonary|lorrain|cough|long", "pulmonary"],
    ["prev", "Factors and prevention", "effort|cold|breathless|mod|computer|66 m|set", "prevent"]]);
  N("nx-confirme", [
    ["usage", "Rich mixes and decompression", "confirmed|rich|decompression|accelerat|path", "decompression"],
    ["changement", "Gas switching", "switch|chang|buddy|identif|set", "gas switch"],
    ["risques", "Risks and rigour", "hyperox|wrong|error|compatible|rigour|rigor|analys|multi-?gas", "rigour"]]);
  N("n2-ordi", [
    ["ndl", "No-stop time (NDL)", "ndl|no.stop|remaining time", "NDL"],
    ["palan", "Several computers in a group", "buddy|group|lend|friend|most conservative|two computers", "group"],
    ["regl", "The settings", "setting|nitrox|conservat|altitude|battery|mix", "settings"],
    ["vitesse", "Ascent speed and stops", "speed|alarm|safety|safety stop|stop", "Ascent speed"],
    ["panne", "Failure and missed stop", "failure|switches off|missed|locked|backup", "Failure"],
    ["apres", "After the dive: repetitive and flying", "no fly|plane|flight|desat|repetitive|switched on|day before", "After the dive"],
    ["profil", "Profiles and calculation", "profile|staircase|yo-?yo|table|model|tissue|ndl (that )?increases|shallower", "calculates"]]);
  N("d-bapteme", [
    ["deroul", "How the intro dive runs", "intro|instructor|age|child|certificate|wetsuit", "intro dive"],
    ["resp", "Breathing with a regulator", "breath|regulator|mouth|blow|bubble", "Breathing"],
    ["prof", "Depth of the intro dive", "depth|metre|meter|6 m|surface", "Depth"],
    ["souci", "If something is wrong", "signal|problem|fear|ascend|trouble|panic", "wrong"]]);
  N("d-materiel", [
    ["masque", "The mask", "mask|nose|fog|strap|glass", "Mask"],
    ["bloc", "The cylinder", "cylinder|bar|compressed air|oxygen", "Cylinder"],
    ["detendeur", "The regulator", "regulator|mouthpiece|octopus|second stage", "Regulator"],
    ["gilet", "The BCD and weights", "bcd|weight|lead|buoyan|wetsuit", "BCD"]]);
  N("d-oreilles", [
    ["equil", "Equalising your ears", "ear|equalis|equaliz|valsalva|pinch|eardrum|swallow", "Ears"],
    ["bloque", "If it won't clear", "blocked|won't|pain|hurt|force|ascend|go up", "won't clear"],
    ["masque", "The mask and the nose", "mask|squeeze|blow.*nose", "Mask"],
    ["calme", "Staying calm", "calm|stress|slow|panic|fear", "calm"]]);
  N("n1-signes", [
    ["ok", "“OK” and “not OK”", "ok|circle|thumb.*finger|waggl|not ok", "OK"],
    ["haut", "Going up, going down", "thumb|up|down|ascend|descend", "Thumb up"],
    ["air", "Out of air and reserve", "throat|out of air|reserve|half-?pressure|50 bar|gauge", "Hand on the throat"],
    ["autres", "Cold, breathless, stop", "cold|breathless|stop|together|look|torch", "waggling hand"]]);
  N("n1-physique", [
    ["press", "Pressure rises with depth", "pressure|bar|10 m|absolute|depth", "The rule"],
    ["air", "Air compresses and expands", "volume|compress|expand|balloon|boyle|mariotte|lung", "Air"],
    ["gilet", "The BCD and buoyancy", "bcd|buoyan|weight|dump|lung ballast|archimedes", "BCD"],
    ["zone", "The zone of the first metres", "first metres|first meters|0.10|surface|zone|double", "sensitive zone"]]);
  N("n1-accidents", [
    ["oreille", "Ears and mask", "ear|eardrum|sinus|mask|squeez", "Ears"],
    ["essouf", "Breathlessness", "breathless|co2|effort|puff|current", "Breathless"],
    ["froid", "Cold", "cold|shiver|hypotherm|temperature", "Cold"],
    ["remontee", "The ascent and its risks", "ascen|breath-?hold|overpressure|hold.*breath|fast|dcs|desat", "Ascent"]]);
  N("n1-secu", [
    ["n1", "What the N1 allows", "n1|20 m|supervised|guide|privilege", "N1"],
    ["palan", "The group", "group|buddy|partner|together", "Group"],
    ["panne", "Running out of air", "failure|out of air|octopus|shar|reserve", "Out of air"],
    ["remontee", "Ascending and getting out", "ascen|speed|stop|surface|boat|bubbles", "Ascent"]]);
  N("n1-milieu", [
    ["regle", "Look but don't touch", "touch|collect|feed|look|souvenir", "Rule"],
    ["stab", "Stabilising above the bottom", "stabil|bottom|fin|sand|just above", "Stabilisation"],
    ["posi", "Posidonia", "posidonia|seagrass|plant|nursery", "Posidonia"],
    ["dang", "Species to know", "scorpionfish|weever|urchin|jellyfish|moray|sting|venom|burn", "Scorpionfish"]]);
})();
