/* =====================================================================
   Abysse Academy 2.18 · contenu FR · compléments de cours
   Ce que l'audit des cours a trouvé manquant ou trop rapide :
   - N2 décompression : lire la table pas à pas, remontée rapide (MN90).
   - N2 accidents : carte des barotraumatismes, le froid.
   - N2 réglementation : matériel exigé en autonomie, fiche de sécurité.
   - N2 PA20 : la panne d'air, geste par geste.
   - N2 environnement : lire la météo (échelle de Beaufort).
   - N3 tables : procédures particulières.
   Questions ajoutées à la fin des quiz (jamais réordonnés).
   ===================================================================== */
(function () {
  "use strict";
  const C = AA.content, D = C.dgb;
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const chk = t => `<div class="callout check"><span class="eyebrow">À faire valider avec ton moniteur</span>${t}</div>`;

  /* ---------- Schémas ---------- */
  C.addDiagrams({
    /* Lire une table : la ligne de profondeur, puis la durée, puis on lit à droite. */
    "tbl-lire": () => {
      const cols = ["Prof.", "Durée", "6 m", "3 m", "DTR", "GPS"], X = [6, 82, 158, 214, 270, 336], Wd = [72, 72, 52, 52, 62, 62];
      const cell = (c, yy, cls, txt, tcls, extra) => `<rect x="${X[c]}" y="${yy}" width="${Wd[c]}" height="26" rx="6" class="${cls}" ${extra || ""}/><text x="${X[c] + Wd[c] / 2}" y="${yy + 18}" class="${tcls}" text-anchor="middle">${txt}</text>`;
      let y = 40, body = cols.map((c, i) => cell(i, 8, "d-soft", c, "d-strong")).join("");
      body += cell(0, y, "d-soft", "22 m", "d-text"); y += 32;
      body += `<rect x="6" y="${y}" width="72" height="146" rx="8" class="d-gold an-step" style="--i:0"/><text x="42" y="${y + 20}" class="t-on" text-anchor="middle">25 m</text><text x="42" y="${y + 42}" class="t-on" text-anchor="middle">①</text>`;
      ["20 min", "25 min", "30 min", "35 min", "40 min"].forEach((d, k) => {
        const yy = y + k * 30, hit = k === 2;
        body += cell(1, yy, hit ? "d-pri an-step" : "d-soft", d, hit ? "t-on" : "d-text", 'style="--i:1"');
        [2, 3, 4, 5].forEach(c => body += cell(c, yy, hit ? "d-surf s-pri an-step" : "d-soft", hit ? ["a", "b", "DTR", "lettre"][c - 2] : "·", "d-text", hit ? 'stroke-width="2" style="--i:2"' : ""));
      });
      y += 150; body += cell(0, y, "d-soft", "28 m", "d-text");
      body += `<text x="118" y="${y + 50}" class="t-pri" text-anchor="middle">② 30 min ≥ 27</text><text x="316" y="${y + 50}" class="t-gold" text-anchor="middle">③ on lit la ligne</text>`;
      return `<figure class="diagram anim"><svg viewBox="0 0 404 ${y + 62}" role="img" aria-label="Lire une table : 23 m pendant 27 min se lit à la ligne 25 m, durée 30 min">${body}</svg><figcaption>Plongée à 23 m pendant 27 min : ① ligne 25 m (immédiatement supérieure), ② durée 30 min (immédiatement supérieure), ③ on lit les paliers, la DTR et la lettre de groupe. Valeurs a, b : celles de ta table officielle.</figcaption></figure>`;
    },
    /* Barotraumatismes : où, et à quel moment. */
    "baro-carte": () => {
      const pts = [[150, 40, "Sinus", "descente et remontée", "d-acc"], [114, 60, "Oreille moyenne", "surtout à la descente", "d-pri"], [190, 62, "Masque", "à la descente", "d-pri"],
        [150, 90, "Dents (carie)", "plutôt à la remontée", "d-gold"], [150, 152, "Poumons", "à la remontée : surpression", "d-bad"], [150, 206, "Intestins", "à la remontée (gaz)", "d-gold"]];
      return `<figure class="diagram anim baro-fig"><svg viewBox="70 0 160 240" role="img" aria-label="Carte des barotraumatismes">
        <ellipse cx="150" cy="58" rx="34" ry="40" class="d-soft"/><rect x="138" y="94" width="24" height="18" class="d-soft"/>
        <path d="M95 240 Q92 136 112 118 Q150 104 188 118 Q208 136 205 240 Z" class="d-soft"/>
        <rect x="166" y="50" width="30" height="20" rx="7" fill="none" class="s-pri" stroke-width="3"/>
        <ellipse cx="134" cy="152" rx="17" ry="28" fill="none" class="s-bad" stroke-width="2"/><ellipse cx="166" cy="152" rx="17" ry="28" fill="none" class="s-bad" stroke-width="2"/>
        ${pts.map(([x, y, , , cls], i) => `<g class="an-step" style="--i:${i}"><circle cx="${x}" cy="${y}" r="9" class="${cls}"/><text x="${x}" y="${y + 4}" class="t-on" text-anchor="middle">${i + 1}</text></g>`).join("")}</svg>
        <ol class="baro-leg">${pts.map(([, , t, w, cls]) => `<li class="${cls}"><b>${esc(t)}</b><span>${esc(w)}</span></li>`).join("")}</ol>
        <figcaption>Chaque cavité pleine d’air subit la loi de Mariotte. À la descente, l’air se comprime (on équilibre) ; à la remontée, il se dilate (on le laisse sortir).</figcaption></figure>`;
    },
    "rr-flow": () => D.flow([
      ["Vitesse > 17 m/min jusqu’en surface", "C’est une remontée rapide (gilet emballé, panique, palier oublié…)."],
      ["Un signe d’accident ?", "Oui : pas de réimmersion. Oxygène, alerte, évacuation."],
      ["Aucun signe, moins de 3 min", "Réimmersion à la mi-profondeur maximale, pendant 5 min."],
      ["Recalcul des paliers", "Profondeur maxi atteinte, durée de la 1re immersion à la fin des 5 min ; palier de 3 m d’au moins 2 min."],
      ["Après", "Prévenir le DP, surveiller, pas d’autre plongée dans la journée."]
    ], "Remontée rapide : la procédure de la table MN90 (à valider avec la table fédérale de ton club)."),
    "panne-air": () => D.flow([
      ["Signe « plus d’air »", "Main à plat, paume vers le bas, en travers de la gorge. On s’arrête, on se rapproche."],
      ["Donner l’octopus", "Ton détendeur de secours, embout dans le bon sens. Tu gardes le tien."],
      ["Se tenir et se calmer", "Sangle du gilet, face à face. Quelques respirations avant de bouger."],
      ["Remonter ensemble", "Un seul gère la vitesse. On purge, on expire. Palier si l’air le permet."],
      ["Surface", "Gilets gonflés, signe au bateau, compte rendu au DP."]
    ], "Panne d’air dans une palanquée autonome : cinq gestes."),
    "beaufort": () => `<div class="tbl"><table><thead><tr><th>Force</th><th>Nom</th><th>Vent (nœuds)</th><th>La mer</th><th>Pour la plongée, en général</th></tr></thead><tbody>
      <tr><td>0 à 2</td><td>calme à légère brise</td><td>0 à 6</td><td>plate à ridée</td><td>idéal</td></tr>
      <tr><td>3</td><td>petite brise</td><td>7 à 10</td><td>quelques moutons</td><td>bon</td></tr>
      <tr><td>4</td><td>jolie brise</td><td>11 à 16</td><td>moutons nombreux</td><td>mise à l’eau et retour à bord plus délicats</td></tr>
      <tr><td>5</td><td>bonne brise</td><td>17 à 21</td><td>mer agitée</td><td>sites abrités seulement, selon le DP</td></tr>
      <tr><td>6</td><td>vent frais</td><td>22 à 27</td><td>mer forte</td><td>souvent annulée</td></tr>
      <tr><td>7 et plus</td><td>grand frais…</td><td>28 et plus</td><td>très forte</td><td>on ne sort pas</td></tr></tbody></table></div>`
  });

  /* ---------- N2 · Décompression ---------- */
  C.extend("deco", {
    essentiel: `<h3>Lire la table, pas à pas</h3>
      <p>Trois gestes, toujours dans le même ordre : <b>la ligne</b> de profondeur (la plus grande atteinte, arrondie à la valeur immédiatement supérieure), <b>la durée</b> (arrondie à la valeur immédiatement supérieure dans cette ligne), puis <b>tout ce qu’il y a à droite</b> : paliers, durée totale de remontée (DTR) et lettre de groupe.</p>
      <figure data-diagram="tbl-lire"></figure>
      <div class="callout trap"><span class="eyebrow">Piège d’examen</span>On n’interpole jamais entre deux lignes ou deux durées : 23 m se lit à 25 m, 27 min se lit à 30 min. Arrondir vers le bas, c’est se donner moins de paliers que nécessaire.</div>
      <h3>Remontée rapide (procédure MN90)</h3>
      <p>Une remontée plus rapide que 17 m/min jusqu’en surface (gilet emballé, panique, palier oublié) laisse l’azote se libérer trop vite. Si <b>personne n’a de signe</b> et que tout le monde peut redescendre <b>dans les 3 minutes</b>, la table prévoit une réimmersion :</p>
      <ul><li>redescendre à la <b>mi-profondeur maximale</b> et y rester <b>5 minutes</b> ;</li>
      <li>calculer les paliers avec la <b>profondeur maximale</b> et une durée comptée de la <b>première immersion</b> à la fin de ces 5 minutes ;</li>
      <li>faire au moins <b>2 minutes à 3 m</b>.</li></ul>
      <p>Au moindre signe, ou si le délai de 3 min est dépassé : <b>pas de réimmersion</b>, oxygène et alerte.</p>
      <figure data-diagram="rr-flow"></figure>
      ${chk("La procédure exacte de remontée rapide et des autres cas (palier interrompu, remontée lente, altitude) sur la table fédérale utilisée par ton club, et la politique du club sur la réimmersion.")}`,
    memo: [["Remontée rapide", "Sans signe, < 3 min : mi-profondeur 5 min, paliers de la profondeur maxi, 3 m au moins 2 min."]],
    quiz: [
      { q: "Remontée rapide sans aucun symptôme d’accident de décompression (table MN90) : où redescend-on, et combien de temps ?", c: ["À la mi-profondeur maximale, pendant 5 min", "Au premier palier prévu, pendant 10 min", "À la profondeur maximale, pendant 3 min", "À 3 m, le temps de tous les paliers prévus"], a: 0, e: "On redescend à la moitié de la profondeur maximale et on y reste 5 min, puis on fait les paliers de la profondeur maxi avec la durée totale.", lvl: 2 },
      { q: "Après une remontée rapide, dans quel délai faut-il se réimmerger pour appliquer la procédure ?", c: ["Moins de 3 minutes", "Moins de 10 minutes", "Moins de 30 minutes", "Peu importe si tout va bien"], a: 0, e: "La procédure MN90 demande une réimmersion dans les 3 minutes. Au-delà, on ne redescend pas : surveillance, O₂ au moindre signe." },
      { q: "Remontée rapide : en surface, ton binôme a des fourmillements dans la main. Que fait-on ?", c: ["Pas de réimmersion : oxygène et alerte", "Réimmersion à mi-profondeur pendant 5 min", "Réimmersion à 3 m le temps des paliers", "On attend 30 min pour voir si ça passe"], a: 0, e: "Un signe d’accident interdit toute réimmersion : oxygène à fort débit, alerte, évacuation." },
      { q: "Plongée à 23 m pendant 27 min : quelle case de la table lis-tu ?", c: ["Ligne 25 m, durée 30 min", "Ligne 22 m, durée 25 min", "Ligne 25 m, durée 25 min", "Ligne 22 m, durée 30 min"], a: 0, e: "Profondeur et durée absentes de la table : on prend toujours les valeurs immédiatement supérieures (25 m, 30 min)." }
    ]
  });

  /* ---------- N2 · Accidents ---------- */
  C.extend("accidents", {
    essentiel: `<h3>Les barotraumatismes, cavité par cavité</h3>
      <figure data-diagram="baro-carte"></figure>
      <div class="tbl"><table><thead><tr><th>Où</th><th>Quand</th><th>Signes</th><th>Prévenir</th></tr></thead><tbody>
      <tr><td>Oreille moyenne</td><td>descente</td><td>douleur, bourdonnement, vertige</td><td>équilibrer tôt, sans forcer ; ne pas plonger enrhumé</td></tr>
      <tr><td>Sinus</td><td>descente et remontée</td><td>douleur au front ou sous l’œil, saignement de nez</td><td>pas de plongée avec un rhume ou une sinusite</td></tr>
      <tr><td>Masque</td><td>descente</td><td>yeux rouges, petits hématomes</td><td>souffler un peu par le nez dans le masque</td></tr>
      <tr><td>Dents</td><td>plutôt remontée</td><td>douleur vive d’une dent</td><td>soins dentaires à jour</td></tr>
      <tr><td>Estomac, intestins</td><td>remontée</td><td>ballonnement, douleur au ventre</td><td>éviter boissons gazeuses et repas lourd avant</td></tr>
      <tr><td>Poumons</td><td>remontée</td><td>douleur thoracique, toux, crachat sanglant, troubles neurologiques</td><td>ne jamais bloquer sa respiration, remonter lentement</td></tr></tbody></table></div>
      <h3>Le froid</h3>
      <p>L’eau retire la chaleur du corps environ 20 fois plus vite que l’air. Le froid fait frissonner, engourdit les mains, ralentit la réflexion, augmente la consommation d’air et <b>favorise l’accident de désaturation</b> (le sang circule moins bien dans les tissus en fin de plongée). Les frissons sont un signal : on écourte la plongée. Combinaison adaptée, cagoule, et on se réchauffe sans douche brûlante juste après.</p>`,
    memo: [["Cavités", "Oreilles, sinus, masque à la descente ; poumons, intestins, dents à la remontée."], ["Froid", "Frissons = on écourte. Le froid augmente la conso et favorise l’ADD."]],
    quiz: [
      { q: "Quel barotraumatisme survient surtout à la remontée ?", c: ["La surpression pulmonaire", "Le placage de masque", "Le barotraumatisme de l’oreille moyenne à la descente", "Le placage de combinaison étanche"], a: 0, e: "À la remontée, l’air des poumons se dilate : si on bloque sa respiration, les alvéoles se déchirent. Le placage de masque et l’oreille moyenne concernent surtout la descente." },
      { q: "Pourquoi le froid augmente-t-il le risque d’accident de désaturation ?", c: ["Il ralentit l’élimination de l’azote", "Il transforme l’azote en bulles d’oxygène", "Il fait remonter plus vite sans s’en rendre compte", "Il augmente la Pp N₂ de l’air respiré au fond"], a: 0, e: "Le froid resserre les vaisseaux de la peau et des membres : le sang y circule moins, l’azote en sort moins bien pendant la remontée." }
    ]
  });

  /* ---------- N2 · Réglementation ---------- */
  C.extend("regles", {
    essentiel: `<h3>Le matériel exigé en autonomie</h3>
      <p>Le Code du sport demande que chaque plongeur autonome (et chaque guide de palanquée) dispose :</p>
      <ul><li>d’un <b>système gonflable</b> permettant de regagner la surface et de s’y maintenir (le gilet) ;</li>
      <li>d’un équipement permettant de <b>donner de l’air à un équipier sans partager son embout</b> (un 2e détendeur, l’octopus, ou un 2e détendeur complet) ;</li>
      <li>de <b>moyens de contrôler</b> sa plongée et sa remontée : profondeur, durée, décompression (ordinateur, ou montre, profondimètre et tables).</li></ul>
      <p>Les clubs ajoutent souvent un <b>parachute de palier</b> et un moyen de signalisation (sifflet, lampe flash). En eau froide, deux détendeurs complets sur deux sorties indépendantes sont recommandés.</p>
      <h3>La fiche de sécurité</h3>
      <p>Le directeur de plongée tient une fiche pour chaque sortie : site, date, composition des palanquées avec leurs aptitudes, paramètres prévus (profondeur, durée), puis paramètres réels au retour (heure de sortie, profondeur maxi, durée, paliers). C’est pourquoi on <b>rend compte</b> au DP en sortant de l’eau. En cas d’accident, cette fiche accompagne la victime.</p>
      ${chk("Le matériel exigé en autonomie et les équipements imposés par ton club (parachute, lampe, sifflet), selon la version en vigueur du Code du sport.")}`,
    memo: [["Matériel autonomie", "Gilet, détendeur de secours sans partage d’embout, ordinateur (ou montre, profondimètre, tables)."], ["Fiche de sécurité", "Tenue par le DP : palanquées, paramètres prévus et réels."]],
    quiz: [
      { q: "Quel équipement est exigé pour plonger en autonomie ?", c: ["Gilet, détendeur de secours et ordinateur ou équivalent", "Gilet, lampe et couteau, l’ordinateur seulement conseillé", "Un seul détendeur, mais un bloc d’au moins 15 litres", "Un ordinateur seulement, le gilet facultatif jusqu’à 20 m"], a: 0, e: "Système gonflable, possibilité de donner de l’air sans partager son embout, et moyens de contrôler profondeur, durée et décompression." },
      { q: "Qui tient la fiche de sécurité d’une sortie ?", c: ["Le directeur de plongée", "Chaque plongeur autonome", "Le pilote du bateau", "Le plus expérimenté de chaque palanquée"], a: 0, e: "Le DP compose les palanquées, note les paramètres prévus puis les paramètres réels que chacun lui rapporte au retour." }
    ]
  });

  /* ---------- N2 · PA20 ---------- */
  C.extend("pa20", {
    essentiel: `<h3>La panne d’air, geste par geste</h3>
      <p>En autonomie, personne d’autre que ton binôme ne peut te donner de l’air. La panne arrive presque toujours pour la même raison : un manomètre pas assez regardé. Elle se prévient en annonçant la <b>mi-pression</b> et la <b>réserve</b>, et se gère en cinq gestes :</p>
      <figure data-diagram="panne-air"></figure>
      <div class="callout ex"><span class="eyebrow">Exemple chiffré · l’air à deux</span>Remontée de 18 m en partage d’air, consommation de 20 L/min chacun en surface. À 10 m en moyenne (2 bar) : 2 × 20 × 2 = 80 L/min sur ton bloc de 12 L, soit ≈ 6,7 bar par minute. Une remontée de 3 min et un palier de 3 min coûtent ≈ 40 bar : ta réserve de 50 bar est faite pour ça.</div>`,
    memo: [["Panne d’air", "Donner l’octopus, se tenir, se calmer, remonter ensemble à vitesse contrôlée."]],
    quiz: [
      { q: "Ton binôme fait le signe « plus d’air » à 18 m. Quel est ton premier geste ?", c: ["Lui présenter ton détendeur de secours", "Le remonter tout de suite en surface", "Lui montrer ton manomètre pour comparer", "Lui gonfler son gilet pour qu’il remonte"], a: 0, e: "D’abord lui donner de l’air (octopus), se tenir et se calmer ; ensuite seulement on remonte ensemble à vitesse contrôlée." }
    ]
  });

  /* ---------- N2 · Environnement ---------- */
  C.extend("environnement", {
    essentiel: `<h3>Lire la météo avant de plonger</h3>
      <p>Le vent fait la mer : plus il souffle fort et longtemps, plus les vagues sont grosses. On regarde la force du vent (échelle de <b>Beaufort</b>), la <b>houle</b> (vagues venues de loin, en mètres et en période), l’orientation du site par rapport au vent, et l’évolution prévue pendant la sortie. C’est le DP qui décide.</p>
      <figure data-diagram="beaufort"></figure>
      <p class="small muted">Repères généraux : un site abrité du vent reste souvent plongeable par force 4 ou 5, un site exposé non.</p>`,
    memo: [["Beaufort", "Force 4 : prudence ; 5 : sites abrités ; 6 et plus : souvent annulé."]],
    quiz: [
      { q: "Le bulletin annonce force 6 sur la zone. Qu’en comprendre ?", c: ["Vent fort et mer forte : sortie souvent annulée", "Brise légère et mer belle : conditions idéales", "Vent modéré et houle courte, sans conséquence", "Tempête : plongée possible seulement en lac"], a: 0, e: "Force 6 (vent frais, 22 à 27 nœuds) donne une mer forte : la plupart des sorties sont annulées, le DP décide." }
    ]
  });

  /* ---------- N3 · Tables : procédures ---------- */
  C.extend("n3-tables", {
    essentiel: `<h3>Procédures particulières à connaître</h3>
      <p><b>Remontée rapide</b> : sans signe et dans les 3 minutes, réimmersion à la mi-profondeur pendant 5 min, paliers de la profondeur maximale avec la durée totale, palier de 3 m d’au moins 2 min. Avec un signe : jamais de réimmersion.</p>
      <figure data-diagram="rr-flow"></figure>
      <p><b>Altitude</b> : la pression atmosphérique est plus faible, le rapport de pression à la remontée plus grand. On utilise une table ou un mode « altitude » adapté, des paliers à des profondeurs corrigées et des vitesses plus lentes.</p>
      ${chk("Les procédures exactes de ta table fédérale : remontée rapide, palier interrompu, remontée lente, plongée en altitude, oxygène au palier.")}`
  });
})();
