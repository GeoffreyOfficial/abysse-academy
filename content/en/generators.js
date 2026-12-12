/* Abysse Academy · EN content · generated calculation questions.
   The generators are French code; the question (q) and explanation (e) they produce are translated here by template
   (numbers replaced by "#" in the key, then restored in order). Answers and distractors are numbers with units, unchanged. */
(function () {
  const C = AA.content, G = AA.game; if (!C.generators || !G || !G.gen) return;
  const D = new Map([
    ["Pression absolue à # m en mer ?", "Absolute pressure at # m at sea?"],
    ["P abs = # + #/# = # bar.", "Abs P = # + #/# = # bar."],
    ["À quelle profondeur la pression absolue vaut-elle # bar en mer ?", "At what depth is the absolute pressure # bar at sea?"],
    ["# − # = # bar d’eau → # m.", "# − # = # bar of water → # m."],
    ["Lac en altitude, P atm = # bar. Pression absolue à # m (# bar/# m) ?", "Mountain lake, atm P = # bar. Absolute pressure at # m (# bar/# m)?"],
    ["# + #/# = # bar.", "# + #/# = # bar."],
    ["Un ballon de # L à # m remonte en surface. Son volume ?", "A # L balloon at # m rises to the surface. Its volume?"],
    ["# × # = # × V → V = # L.", "# × # = # × V → V = # L."],
    ["Un ballon de # L en surface est descendu à # m. Son volume ?", "A # L balloon at the surface is taken down to # m. Its volume?"],
    ["Tu consommes # L/min en surface. Combien à # m ?", "You consume # L/min at the surface. How much at # m?"],
    ["# × # = # L/min.", "# × # = # L/min."],
    ["Bloc # L à # bar, réserve # bar, conso # L/min en surface. Autonomie à # m ?", "# L cylinder at # bar, reserve # bar, consumption # L/min at the surface. Endurance at # m?"],
    ["(# − #) × # = # L. Conso au fond = # × # = # L/min. # / # ≈ # min (on arrondit en dessous).", "(# − #) × # = # L. Consumption at depth = # × # = # L/min. # / # ≈ # min (rounded down)."],
    ["Bloc # L. Tu restes # min à # m en consommant # L/min en surface. Combien de bar consommés ?", "# L cylinder. You stay # min at # m, consuming # L/min at the surface. How many bar used?"],
    ["Air = # × # × # = # L → ÷ # L ≈ # bar.", "Air = # × # × # = # L → ÷ # L ≈ # bar."],
    ["Plongeur équipé : # kg pour # L, en eau douce. Lest nécessaire pour être équilibré ?", "Equipped diver: # kg for # L, in fresh water. Weight needed to be balanced?"],
    ["Poussée = # × # = # kg. # − # = # kg → lest ≈ # kg.", "Buoyancy = # × # = # kg. # − # = # kg → weight ≈ # kg."],
    ["Plongeur équipé : # kg pour # L, en mer (densité #). Lest nécessaire pour être équilibré ?", "Equipped diver: # kg for # L, at sea (density #). Weight needed to be balanced?"],
    ["Objet de # kg et # L en mer. Volume d’air à mettre dans le parachute au fond pour l’équilibrer (≈ # L d’air = # kg de poussée) ?", "Object of # kg and # L at sea. Volume of air to put in the lift bag at depth to balance it (≈ # L of air = # kg of buoyancy)?"],
    ["Poids apparent = # − # × # = # kg → ≈ # L d’air.", "Apparent weight = # − # × # = # kg → ≈ # L of air."],
    ["Pp O₂ à # m avec un mélange à # % d’O₂ ?", "O₂ PP at # m with a mix of # % O₂?"],
    ["# × # = # bar.", "# × # = # bar."],
    ["Pp N₂ de l’air à # m ?", "N₂ PP of air at # m?"],
    ["Profondeur maximale pour une Pp O₂ de # bar avec # % d’O₂ ?", "Maximum depth for an O₂ PP of # bar with # % O₂?"],
    ["P abs max = # / # = # bar → (# − #) × # ≈ # m.", "Max abs P = # / # = # bar → (# − #) × # ≈ # m."],
    ["Air pollué à # % de CO. À # m, l’effet équivaut en surface à…", "Air polluted with # % CO. At # m, the effect is equivalent at the surface to…"],
    ["Pp × # : # % × # = # % équivalent surface.", "PP × #: # % × # = # % surface equivalent."],
    ["Profondeur maxi # m. Quelle ligne de la table MN# lis-tu ?", "Maximum depth # m. Which row of the MN# table do you read?"],
    ["On prend toujours la profondeur immédiatement supérieure : # m. (Liste des profondeurs à vérifier sur ta table.)", "You always take the next depth up: # m. (Check the list of depths on your table.)"],
    ["Remontée depuis # m (MN# : # m/min jusqu’au #er palier, # m/min ensuite). La table t’indique # min à # m. Durée totale de remontée (DTR) environ ?", "Ascent from # m (MN#: # m/min up to the #st stop, # m/min after). The table gives you # min at # m. Total ascent time (TAT), about?"],
    ["Fond → # m : #/# ≈ # min. Palier # m : # min. # m → surface : # min. Total ≈ # min.", "Bottom → # m: #/# ≈ # min. Stop # m: # min. # m → surface: # min. Total ≈ # min."],
    ["Remontée depuis # m (MN# : # m/min jusqu’au #er palier, # m/min ensuite). La table t’indique # min à # m et # min à # m. Durée totale de remontée (DTR) environ ?", "Ascent from # m (MN#: # m/min up to the #st stop, # m/min after). The table gives you # min at # m and # min at # m. Total ascent time (TAT), about?"],
    ["Fond → # m : #/# ≈ # min. Palier # m : # min, puis # → # m : # min. Palier # m : # min. # m → surface : # min. Total ≈ # min.", "Bottom → # m: #/# ≈ # min. Stop # m: # min, then # → # m: # min. Stop # m: # min. # m → surface: # min. Total ≈ # min."],
    ["#re plongée # m / # min, intervalle # min, #e plongée # m / # min. Quelle durée retiens-tu pour la table ?", "#st dive # m / # min, interval # min, #nd dive # m / # min. Which time do you use for the table?"],
    ["Intervalle < # min : plongée consécutive. Profondeur = # m, durée = # + # = # min.", "Interval < # min: consecutive dive. Depth = # m, time = # + # = # min."],
    ["Pression totale (absolue) à # m en mer ?", "Total (absolute) pressure at # m at sea?"],
    ["# bar d’air + #/# = # bar d’eau → # bar.", "# bar of air + #/# = # bar of water → # bar."],
    ["Un ballon de # L en surface descend à # m. Son volume ?", "A # L balloon at the surface goes down to # m. Its volume?"],
    ["La pression est multipliée par # → le volume est divisé par # : # L.", "The pressure is multiplied by # → the volume is divided by #: # L."],
    ["À # m : # bar. En surface : # bar. Pression ÷ # → volume × # : # L.", "At # m: # bar. At the surface: # bar. Pressure ÷ # → volume × #: # L."],
    ["P abs = # + #/# = # bar. Pp N₂ = # × # = # bar.", "Abs P = # + #/# = # bar. N₂ PP = # × # = # bar."],
    ["Pp O₂ de l’air à # m ?", "O₂ PP of air at # m?"],
    ["P abs = # bar. Pp O₂ = # × # = # bar.", "Abs P = # bar. O₂ PP = # × # = # bar."],
    ["P abs = # bar. Pp O₂ = # × # = # bar : proche de la limite !", "Abs P = # bar. O₂ PP = # × # = # bar: close to the limit!"],
    ["Bloc # L, conso # L/min en surface, à # m. Combien de bar par minute environ ?", "# L cylinder, consumption # L/min at the surface, at # m. How many bar per minute, about?"],
    ["Conso au fond = # × # = # L/min. ÷ # L = # bar par minute.", "Consumption at depth = # × # = # L/min. ÷ # L = # bar per minute."],
    ["Palanquée à # m, blocs # L à # bar. Plongeur A : # L/min en surface, plongeur B : # L/min. Remontée prévue à # bar. Au bout de combien de minutes au fond environ ?", "Group at # m, # L cylinders at # bar. Diver A: # L/min at the surface, diver B: # L/min. Ascent planned at # bar. After how many minutes at depth, about?"],
    ["On se règle sur le plus gros consommateur (B). Air utilisable = (# − #) × # = # L. Conso de B au fond = # × # = # L/min. # ÷ # ≈ # min.", "You work from the biggest consumer (B). Usable air = (# − #) × # = # L. B's consumption at depth = # × # = # L/min. # ÷ # ≈ # min."],
    ["Profondeur maximale (MOD) d’un nitrox # % avec une Pp O₂ max de # bar ?", "Maximum depth (MOD) of a # % nitrox with a max O₂ PP of # bar?"],
    ["# ÷ # = # bar absolu. − # bar d’air = # bar d’eau. × # ≈ # m (on arrondit vers le bas).", "# ÷ # = # bar absolute. − # bar of air = # bar of water. × # ≈ # m (rounded down)."],
    ["Profondeur équivalente air (EAD) d’un nitrox # % à # m ?", "Equivalent air depth (EAD) of a # % nitrox at # m?"],
    ["P abs = # bar. Azote du mélange = # × # = # bar. Même azote à l’air : ÷ # = # bar absolu → (# − #) × # ≈ # m.", "Abs P = # bar. Nitrogen in the mix = # × # = # bar. Same nitrogen in air: ÷ # = # bar absolute → (# − #) × # ≈ # m."],
    ["Plongée prévue à # m, Pp O₂ max # bar. Pourcentage d’O₂ maximal du mélange ?", "Dive planned at # m, max O₂ PP # bar. Maximum O₂ percentage of the mix?"],
    ["# ÷ # = # → # % au maximum (on arrondit vers le bas).", "# ÷ # = # → # % at most (rounded down)."],
    ["Bloc # L à # bar, remontée à # bar, conso # L/min en surface, à # m. Temps au fond environ ?", "# L cylinder at # bar, ascent at # bar, consumption # L/min at the surface, at # m. Time at depth, about?"],
    ["Air utilisable = (# − #) × # = # L. Conso au fond = # × # = # L/min. # ÷ # ≈ # min.", "Usable air = (# − #) × # = # L. Consumption at depth = # × # = # L/min. # ÷ # ≈ # min."],
    ["À l’air, à quelle profondeur environ la Pp O₂ atteint-elle # bar ?", "On air, at about what depth does the O₂ PP reach # bar?"],
    ["# ÷ # = # bar absolu. − # = # bar d’eau. × # ≈ # m.", "# ÷ # = # bar absolute. − # = # bar of water. × # ≈ # m."],
    ["Bloc # L. Retour prévu de # min à # m, conso # L/min en surface, remontée à # bar. Pression de demi-tour environ ?", "# L cylinder. Return planned: # min at # m, consumption # L/min at the surface, ascent at # bar. Turnaround pressure, about?"],
    ["Air du retour = # × # × # = # L, soit # ÷ # ≈ # bar. Demi-tour = # + # = # bar.", "Return air = # × # × # = # L, i.e. # ÷ # ≈ # bar. Turnaround = # + # = # bar."],
    ["Bouteille d’oxygène de # L à # bar, débit # L/min. Autonomie environ ?", "Oxygen cylinder of # L at # bar, flow # L/min. Endurance, about?"],
    ["Oxygène disponible = # × # = # L. ÷ # L/min ≈ # min. (En pratique on garde une petite réserve.)", "Available oxygen = # × # = # L. ÷ # L/min ≈ # min. (In practice you keep a small reserve.)"]
  ]);
  const NUM = /-?\d+(?:,\d{3})*(?:[.,]\d+)?/g;
  const suf = n => { const k = +n % 100, d = +n % 10; return n + (k >= 11 && k <= 13 ? "th" : d === 1 ? "st" : d === 2 ? "nd" : d === 3 ? "rd" : "th"); };
  const tr = t => {
    if (typeof t !== "string") return t;
    const nums = [], key = t.replace(NUM, m => { nums.push(m); return "#"; }), en = D.get(key); if (en == null) return t;
    let i = 0; return en.replace(/#/g, () => String(nums[i++] || "").replace(/^(-?\d),(\d{1,2})$/, "$1.$2")).replace(/(\d+)(?:st|nd|rd|th)\b/g, (m, n) => suf(n));
  };
  const g0 = G.gen;
  G.gen = function () { const q = g0.apply(this, arguments); if (q && typeof q === "object") { q.q = tr(q.q); q.e = tr(q.e); } return q; };
})();
