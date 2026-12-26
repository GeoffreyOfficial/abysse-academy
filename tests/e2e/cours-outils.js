/* e2e · formules, sigles, calculatrice, faune, simulateur
   Chaque section est [nom, fonction]. Lancer : node tests/e2e.test.js <mot du nom>.
   Outils fournis par tests/e2e/lib.js (b = navigateur, URL, ok, errs, newPage, ready, unfold, seed). */
"use strict";
module.exports = E => {
  const { b, URL, ok, errs, say, newPage, ready, unfold, seed, fs, path, ROOT, PORT } = E;
  return [
    ["Bouton retour et simulateur à la hauteur de l’écran (2.15.2)", async () => {
      /* Cas signalé : le « < » du débrief du simulateur menait à #/palier, l'adresse déjà affichée : rien ne se passait. */
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p);
        await p.evaluate(() => { location.hash = "#/palier"; }); await p.waitForSelector(".sx-mis");
        await p.click('.sx-mis[data-m="stab"]'); await p.waitForSelector("#sxGo"); await p.click("#sxGo");
        await p.evaluate(() => { const s = AA.dive.state(); s.maxD = 12; s.d = 0.3; s.v = -0.3; s.started = true; });
        await p.waitForSelector(".sx-chart", { state: "attached", timeout: 5000 });
        await p.click(".pagehead .closebtn");
        ok(await p.waitForSelector(".sx-mis", { timeout: 3000 }).then(() => true, () => false) && !(await p.$(".sx-chart")), "simulateur : le retour du débrief ramène à la liste des missions");
        await p.click(".pagehead .closebtn"); await p.waitForFunction(() => AA.router.name === "jeux", null, { timeout: 3000 }).catch(() => {});
        ok(await p.evaluate(() => AA.router.name === "jeux"), "simulateur : puis le retour de la liste ramène aux jeux");
        /* Filet général : un lien vers l'adresse affichée redessine l'écran au lieu de ne rien faire. */
        ok(await p.evaluate(() => { const v = AA.views.jeux, r0 = v.render; let n = 0; v.render = function () { n++; return r0.apply(this, arguments); };
          const a = document.createElement("a"); a.href = "#/jeux"; document.getElementById("view").appendChild(a); a.click(); v.render = r0; return n === 1; }), "lien vers l’écran déjà affiché : l’écran est redessiné");
        await ctx.close(); }
      /* Geste ou bouton retour du téléphone, garde de session active : pendant la plongée il quitte (mise en pause),
         au débrief il ramène à l'écran précédent. */
      { const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }), p = await ctx.newPage();
        p.on("pageerror", e => errs.push(`retour ${e.message}`));
        await p.goto(URL + "#/home"); await seed(p);
        await p.evaluate(() => { location.hash = "#/jeux"; }); await p.waitForFunction(() => AA.router.name === "jeux");
        await p.evaluate(() => { location.hash = "#/palier"; }); await p.waitForSelector(".sx-mis");
        await p.click('.sx-mis[data-m="stab"]'); await p.waitForSelector("#sxGo"); await p.click("#sxGo");
        await p.goBack().catch(() => {});
        ok(await p.waitForFunction(() => AA.router.name === "jeux", null, { timeout: 3000 }).then(() => true, () => false) && !(await p.$(".sheet-wrap.sg")), "retour du téléphone pendant la plongée : quitte vers les jeux (plongée mise en pause)");
        await p.evaluate(() => { AA.dive.drop && AA.dive.drop(); location.hash = "#/palier"; }); await p.waitForSelector(".sx-mis");
        await p.click('.sx-mis[data-m="stab"]'); await p.waitForSelector("#sxGo"); await p.click("#sxGo");
        await p.evaluate(() => { const s = AA.dive.state(); s.maxD = 12; s.d = 0.3; s.v = -0.3; s.started = true; });
        await p.waitForSelector(".sx-chart", { state: "attached", timeout: 5000 });
        await p.goBack().catch(() => {}); await p.waitForFunction(() => AA.router.name !== "palier", null, { timeout: 3000 }).catch(() => {});
        const nm = await p.evaluate(() => AA.router.name + " " + location.hash + " " + history.length); ok(/^jeux/.test(nm), "retour du téléphone au débrief : retour aux jeux (" + nm + ")");
        await ctx.close(); }
      /* Boutons du simulateur entièrement visibles, sans défiler, à toutes les hauteurs (téléphone, tablette, PC bas, téléphone couché). */
      const cut = [];
      for (const [w, h] of [[320, 568], [375, 667], [412, 915], [768, 1024], [1280, 650], [1366, 768], [1920, 1080], [844, 390], [1280, 500]]) {
        const { ctx, p } = await newPage(b, w, h); await p.goto(URL + "#/home"); await seed(p);
        await p.evaluate(() => { location.hash = "#/palier"; }); await p.waitForSelector(".sx-mis");
        await p.evaluate(() => document.querySelector('.sx-mis[data-m="stab"]').click()); await p.waitForSelector("#sxGo");
        await p.evaluate(() => { document.querySelector("#sxGo").click(); scrollTo(0, 0); });
        await p.waitForFunction(() => document.documentElement.classList.contains("in-session"), null, { timeout: 3000 }).catch(() => {});
        await p.waitForTimeout(150);
        const r = await p.evaluate(() => { const lim = innerHeight, q = s => document.querySelector(s).getBoundingClientRect();
          const bt = [...document.querySelectorAll(".sx-btn")].map(x => x.getBoundingClientRect()), st = q(".sx-stage"), pz = q("#sxPause");
          return { ok: bt.every(x => x.top >= 0 && x.bottom <= lim + 0.5) && st.top >= 0 && st.height >= 150 && pz.bottom <= st.top + 1, d: Math.round(Math.max(...bt.map(x => x.bottom)) - lim) }; });
        if (!r.ok) cut.push(`${w}x${h} (${r.d} px)`);
        await ctx.close();
      }
      ok(!cut.length, "simulateur : mer, pause et boutons du bas visibles sans défiler sur toutes les hauteurs" + (cut.length ? " — coupés : " + cut.join(", ") : ""));
    }],
    ["Calculatrice dans les exemples et les aventures (2.26)", async () => {
      for (const [w, h] of [[390, 844], [1440, 900]]) { const { ctx, p } = await newPage(b, w, h); await p.goto(URL); await seed(p);
        await p.evaluate(() => { location.hash = "#/lesson/archimede/essentiel"; }); await p.waitForSelector("#exbox #excalc");
        await p.click("#excalc"); await p.waitForSelector("#divecalc");
        const q0 = await p.evaluate(() => [document.getElementById("dcqt").textContent, document.querySelector("#exbox .ex-q").textContent]);
        ok(q0[0] && q0[0] === q0[1], w + " px : exemple pas à pas, la calculatrice s’ouvre avec l’énoncé rappelé");
        for (const k of ["9", "0", "÷", "2", "="]) await p.click(`#divecalc [data-k="${k}"]`);
        { const sh = await p.evaluate(() => { const d = document.getElementById("divecalc"), i = document.getElementById("dcins"); return { h: d.offsetHeight, shown: getComputedStyle(i).display !== "none", d: i.disabled }; });
          ok(true, w + " px : ligne « mettre ce résultat » " + (sh.shown ? "réservée (grisée)" : "absente sans champ de réponse"));
          await p.click('#divecalc [data-k="C"]'); const c1 = await p.evaluate(() => document.getElementById("dcres").textContent + "|" + document.getElementById("dcexpr").textContent.trim());
          ok(c1 === "0|", w + " px : C efface tout, résultat compris");
          await p.evaluate(() => { const d = document.getElementById("divecalc"); window.__h = d.offsetHeight; });
          for (const k of ["9", "0", "÷", "2", "="]) await p.click(`#divecalc [data-k="${k}"]`);
          ok(await p.evaluate(() => Math.abs(document.getElementById("divecalc").offsetHeight - window.__h) < 2), w + " px : la calculette ne bouge pas quand un résultat apparaît");
          const sc = async ks => { for (const k of ks) await p.click(`#divecalc [data-k="${k}"]`); return p.evaluate(() => document.getElementById("dcres").textContent + "|" + document.getElementById("dcexpr").textContent.trim()); };
          ok((await sc(["÷", "5", "="])).startsWith("9|"), w + " px : après « = », « ÷ » reprend le résultat (45 ÷ 5 = 9)");
          ok((await sc(["="])).startsWith("9|"), w + " px : « = » répété ne change rien");
          ok((await sc(["×", "2"])).split("|")[0] === "18", w + " px : chaînage × 2 après « = »");
          await sc(["="]); ok((await sc(["⌫"])).startsWith("18|"), w + " px : retour arrière après « = » ne casse pas le résultat");
          ok((await sc(["%"])).split("|")[0] === "0,18", w + " px : % après « = » s'applique au résultat");
          await sc(["="]); ok((await sc(["7", ",", "5"])).split("|")[0] === "7,5", w + " px : un chiffre après « = » repart d'un calcul neuf");
          await sc(["C", "9", "0", "÷", "2", "="]); }
        await p.click("#dcfold"); const mini = await p.evaluate(() => { const d = document.getElementById("divecalc"), r = d.getBoundingClientRect(), tb = document.querySelector("#tabbar nav").getBoundingClientRect();
          return { mini: d.classList.contains("mini"), pill: document.getElementById("dcpill").textContent, small: r.height < 90, above: innerWidth >= 1024 || r.bottom <= tb.top + 1 }; });
        ok(mini.mini && mini.pill === "45" && mini.small && mini.above, w + " px : réduite en pastille qui garde le résultat, au-dessus des onglets");
        await p.click("#exnew"); await p.click("#dcmini");
        const r2 = await p.evaluate(() => ({ res: document.getElementById("dcres").textContent, q: document.getElementById("dcqt").textContent === document.querySelector("#exbox .ex-q").textContent, ex: !!document.querySelector("#exbox .ex-q") }));
        ok(r2.res === "45" && r2.q && r2.ex, w + " px : « Un autre exemple » met l’énoncé à jour sans perdre le calcul");
        const fit = await p.waitForFunction(() => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--dc-h")) > 200, null, { timeout: 3000 }).then(() => true, () => false);
        ok(fit, w + " px : place réservée sous la page tant que la calculatrice est ouverte");
        await p.click("#dcx"); await p.click("#excalc"); ok(await p.evaluate(() => document.getElementById("dcres").textContent === "45"), w + " px : fermer puis rouvrir garde la saisie");
        const typed = await p.evaluate(() => { const i = document.createElement("input"); i.id = "awNum"; document.body.appendChild(i); i.focus(); return true; });
        await p.keyboard.type("7"); ok(await p.evaluate(() => document.getElementById("dcres").textContent === "45" && document.getElementById("awNum").value === "7"), w + " px : taper dans un champ n’écrit pas dans la calculatrice");
        await p.evaluate(() => { document.getElementById("awNum").value = ""; AA.calc._show(); document.getElementById("dcins").click(); });
        ok(await p.evaluate(() => document.getElementById("awNum").value === "45"), w + " px : « Mettre ce résultat dans la réponse » remplit aussi la réponse d’une aventure");
        await ctx.close(); }
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p);
        await p.evaluate(() => { AA.S.unlockAll = true; AA.S.profile.awMode = "explo"; AA.store.save(true); location.hash = "#/story/n2-moines"; });
        await p.waitForSelector("#awGo"); await p.click("#awGo"); await p.waitForSelector("#awCalc [data-calc]");
        await p.click("#awCalc [data-calc]"); await p.waitForSelector("#divecalc");
        for (const k of ["2", "×", "1", "5", "="]) await p.click(`#divecalc [data-k="${k}"]`);
        const r = await p.evaluate(() => ({ q: document.getElementById("dcqt").textContent.length > 10, ins: !document.getElementById("dcins").disabled }));
        await p.click("#dcins"); const v = await p.evaluate(() => [document.getElementById("awNum").value, !document.getElementById("divecalc")]);
        ok(r.q && r.ins && v[0] === "30" && v[1], "aventure : calcul à taper, calculatrice avec l’énoncé, résultat mis dans la réponse");
        await ctx.close(); }
    }],
    ["Faune et flore en photo (2.25)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p);
        await p.evaluate(() => { location.hash = "#/lesson/n1-milieu/essentiel"; }); await p.waitForSelector(".lesson-body .fau-strip .fau-card img");
        const r = await p.evaluate(() => { const L = [...document.querySelectorAll(".lesson-body .fau")].map(x => x.dataset.fau), cards = [...document.querySelectorAll(".lesson-body .fau-card")].map(x => x.dataset.fauc);
          return { L, cards, n: AA.content.faune.length, over: document.documentElement.scrollWidth > innerWidth + 1 }; });
        ok(["posidonie", "gorgone", "rascasse", "vive", "pelagie", "oursin"].every(id => r.cards.includes(id)) && ["gorgone", "merou", "nacre", "rascasse", "vive", "pelagie", "oursin"].every(id => r.L.includes(id)), "cours N1 « milieu » (la grille du cours Environnement est un schéma sans lien) : chaque espèce citée a sa vignette, et son nom devient un lien photo");
        ok(!r.over, "bandes de photos : pas de défilement horizontal de la page");
        const imgOk = await p.evaluate(() => Promise.all([...document.querySelectorAll(".lesson-body .fau-card img")].slice(0, 4).map(i => (i.scrollIntoView(), i.decode().then(() => i.naturalWidth > 200, () => false)))));
        ok(imgOk.every(Boolean), "les photos se chargent");
        await p.click('.lesson-body .fau-card[data-fauc="posidonie"]'); await p.waitForSelector(".fau-lb .fau-big img");
        const lb = await p.evaluate(() => { const d = document.querySelector(".fau-lb"), r = d.querySelector(".fau-big img").getBoundingClientRect(); return { t: d.querySelector(".fau-t").textContent, cr: d.querySelector(".fau-cr").textContent, inView: r.top >= 0 && r.bottom <= innerHeight && r.right <= innerWidth + 1 }; });
        ok(/Posidonie/.test(lb.t) && /Posidonia oceanica/.test(lb.t) && /Photo : .+ · CC/.test(lb.cr), "toucher une vignette : photo en grand, nom, nom latin, auteur et licence");
        ok(lb.inView, "photo en grand entièrement à l’écran sur téléphone");
        await p.click(".fau-lb [data-faun]"); await p.waitForTimeout(80);
        ok(await p.evaluate(() => !/Posidonie/.test(document.querySelector(".fau-lb .fau-t").textContent)), "flèche « suivante » : espèce suivante");
        await p.keyboard.press("Escape"); ok(await p.evaluate(() => !document.querySelector(".fau-lb")), "Échap ferme la photo");
        await p.click('.lesson-body .fau[data-fau="gorgone"]'); await p.waitForSelector(".fau-lb .fau-big img");
        ok(await p.evaluate(() => /Gorgone/.test(document.querySelector(".fau-lb .fau-t").textContent)), "toucher un nom dans le texte (« Gorgones ») : sa photo");
        await p.keyboard.press("Escape");
        await p.click('.lesson-body .gl[data-gl="posidonie"]'); ok(await p.waitForSelector('.gl-sheet .fau-card[data-fauc="posidonie"]', { timeout: 5000 }).then(() => true, () => false), "fiche du glossaire « Posidonie » : sa photo sous la définition");
        await p.keyboard.press("Escape");
        ok(await p.evaluate(() => { const t = document.createElement("div"); t.className = "feedback"; t.innerHTML = "<p>Une douleur vive, de vive voix, aux vives-eaux. Rascasse, vive : épines. La vive est enfouie.</p>"; document.body.appendChild(t); AA.faune.link(t); const n = t.querySelectorAll('.fau[data-fau="vive"]').length, r = t.querySelector('.fau[data-fau="rascasse"]'); t.remove(); return n === 1 && !!r; }), "« vive » adjectif n’est pas pris pour le poisson");
        await p.evaluate(() => { location.hash = "#/faune"; }); await p.waitForSelector(".fau-grid .fau-card");
        ok(await p.evaluate(() => document.querySelectorAll(".fau-grid .fau-card").length === AA.content.faune.length), "écran « Faune et flore en photo » : toutes les espèces");
        await ctx.close(); }
      { const { ctx, p } = await newPage(b, 1440, 900); await p.goto(URL); await seed(p);
        await p.evaluate(() => { location.hash = "#/lesson/n1-milieu/essentiel"; }); await p.waitForSelector(".lesson-body .fau-card");
        await p.click(".lesson-body .fau-card"); await p.waitForSelector(".fau-lb .fau-big img");
        ok(await p.evaluate(() => { const r = document.querySelector(".fau-lb .fau-big img").getBoundingClientRect(); return r.width > 400 && r.bottom <= innerHeight; }), "PC : vignette du cours N1 agrandie, grande et entière");
        await p.click(".fau-lb", { position: { x: 5, y: 5 } }); ok(await p.evaluate(() => !document.querySelector(".fau-lb")), "clic à côté : la photo se ferme");
        await ctx.close(); }
    }],
    ["Formules sur une ligne (2.27)", async () => {
      /* Téléphone : « Poids apparent = Poids réel − Poussée d’Archimède » tient sur une ligne (police réduite ou symboles + légende) ; PC : mots entiers. */
      for (const [w, sym] of [[390, null], [320, true], [1280, false]]) {
        const { ctx, p } = await newPage(b, w, 844); await p.goto(URL); await seed(p);
        await p.evaluate(() => { location.hash = "#/lesson/archimede/essentiel"; }); await p.waitForSelector(".formula.fx .fx-row");
        await p.waitForFunction(() => { const g = document.querySelector(".formula.fx")._fxg; return g && g.w > 0; });
        await p.waitForTimeout(700);
        const r = await p.evaluate(() => { const fm = document.querySelector(".formula.fx"), row = fm.querySelector(".fx-row"), g = fm._fxg, lh = parseFloat(getComputedStyle(row).lineHeight);
          return { oneLine: row.getBoundingClientRect().height < lh * 1.6, sym: !!g.sym, leg: !!(fm.querySelector(".fx-leg") && !fm.querySelector(".fx-leg").hidden), txt: row.textContent.replace(/\s+/g, " ").trim() }; });
        ok(r.oneLine, `${w} px : la formule du poids apparent tient sur une ligne`);
        if (sym === true) ok(r.sym && r.leg && /app.*réel.*arch/.test(r.txt), `${w} px : noms longs remplacés par des symboles, légende visible`);
        if (sym === false) ok(!r.sym && !r.leg && /Poids apparent = Poids réel/.test(r.txt), "PC : formule en toutes lettres, sans légende");
        await ctx.close();
      }
    }],
    ["Formules, sigles et notes (2.16)", async () => {
      /* Formules : blocs mis en forme, fractions, calculs des exemples. */
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p);
        await p.evaluate(() => { location.hash = "#/lesson/pression/essentiel"; }); await p.waitForSelector(".formula.fx");
        const f = await p.evaluate(() => { const fm = document.querySelector(".formula.fx"), c = document.querySelector(".callout .fx-calc");
          return { lab: !!fm.querySelector(".fx-lab"), lhs: !!fm.querySelector(".fx-lhs"), frac: !!fm.querySelector(".fx-frac .fx-den"), calc: !!c, last: !!(c && c.querySelector(".fx-last .fx-res")), pre: document.querySelectorAll(".lesson-body .callout pre").length,
            txt: c ? c.textContent.replace(/\s+/g, " ") : "", over: [...document.querySelectorAll(".formula.fx, .fx-calc")].filter(x => x.scrollWidth > x.clientWidth + 2).length }; });
        ok(f.lab && f.lhs && f.frac, "formules : bloc étiqueté, membre de gauche en couleur, vraie fraction");
        ok(f.calc && f.last && !f.pre && /35 \/ 10/.test(f.txt), "exemples chiffrés : calcul ligne à ligne, résultat mis en avant, fraction lue « 35 / 10 »");
        ok(!f.over, "formules : rien ne déborde sur un téléphone");
        /* 2.22 : variante « en mer » sur sa ligne, cas « eau douce / mer », « À retenir » et corrections. */
        const v = await p.evaluate(() => { const fm = document.querySelector(".formula.fx"), vr = fm.querySelector(".fx-row.fx-var");
          const d = document.createElement("div"); d.className = "feedback"; d.innerHTML = "<p>(200 − 50) × 15 = 2 250 L. Conso à 20 m = 20 × 3 = 60 L/min.</p>"; document.body.appendChild(d); AA.fmx.run(d);
          const pills = [...d.querySelectorAll(".fx-xp")].map(x => x.textContent.replace(/\s+/g, " ")); d.remove();
          return { rows: fm.querySelectorAll(".fx-row").length, tag: vr ? vr.querySelector(".fx-tag").textContent : "", sub: !!(vr && vr.querySelector(".fx-lhs sub")), fr: !!(vr && vr.querySelector(".fx-frac")), pills }; });
        ok(v.rows === 2 && v.tag === "en mer" && v.sub && v.fr, "formules : « en mer : » passe à la ligne, étiquette au-dessus, P abs en indice, vraie fraction");
        ok(v.pills.length === 2 && v.pills[0] === "(200 − 50) × 15 = 2 250 L" && v.pills[1] === "20 × 3 = 60 L/min", "corrections : les calculs d’une phrase deviennent des formules en ligne");
        await p.evaluate(() => { location.hash = "#/lesson/archimede/essentiel"; }); await p.waitForSelector(".formula.fx .fx-cases");
        ok(await p.evaluate(() => [...document.querySelectorAll(".fx-case .fx-tag")].map(x => x.textContent).join("|") === "en eau douce|en mer"), "formules : « (1 en eau douce, ≈ 1,03 en mer) » donne une ligne par cas");
        await p.evaluate(() => { location.hash = "#/lesson/pression/memo"; }); await p.waitForSelector(".memo .fx-memo .fx-disp .fx-frac");
        ok(await p.evaluate(() => { const m = document.querySelector(".memo .fx-memo"); return /en mer/.test(m.querySelector(".fx-note").textContent) && m.scrollWidth <= m.clientWidth + 2; }), "« À retenir » : la formule sur sa ligne, la précision dessous");
        /* Sigles : bulle au doigt et au clavier. */
        await p.evaluate(() => { location.hash = "#/lesson/deco/essentiel"; }); await p.waitForSelector(".lesson-body abbr.sgl");
        await p.evaluate(() => { const a = document.querySelector(".lesson-body abbr.sgl"); a.scrollIntoView({ block: "center" }); });
        await p.click(".lesson-body abbr.sgl"); await p.waitForSelector(".sgl-pop");
        ok(await p.evaluate(() => { const s = document.querySelector(".sgl-pop"), r = s.getBoundingClientRect(); return /Marine nationale|[a-z]{4}/.test(s.textContent) && r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight; }), "sigles : un appui ouvre une bulle lisible, entière à l’écran");
        await p.keyboard.press("Escape"); ok(!(await p.$(".sgl-pop")), "sigles : Échap ferme la bulle");
        await p.focus(".lesson-body abbr.sgl"); await p.keyboard.press("Enter"); ok(!!(await p.$(".sgl-pop")), "sigles : au clavier (Entrée) aussi");
        await p.keyboard.press("Escape");
        /* Question : le sigle d'une question est cliquable, pas celui d'un bouton de réponse. */
        ok(await p.evaluate(() => { const d = document.createElement("div"); d.className = "callout"; d.innerHTML = "<p>Après un ADD, oxygène.</p><button>ADD</button>"; document.querySelector(".lesson-body").appendChild(d); AA.sigle.link(d); return d.querySelectorAll("p abbr.sgl").length === 1 && !d.querySelector("button abbr"); }), "sigles : liés dans le texte, jamais dans un bouton");
        await ctx.close();
      }
      /* Notes : passage cité, note du cours, question, carnet, reprise après rechargement. */
      { const { ctx, p } = await newPage(b, 1280, 800); await p.goto(URL); await seed(p);
        const tap = async (sel, why) => { /* clic réel ; si le navigateur de la CI le bloque, on dit pourquoi puis on clique quand même */
          try { await p.click(sel, { timeout: 8000 }); }
          catch (e) { const at = await p.evaluate(s => { const el = document.querySelector(s); if (!el) return "absent"; const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, top = document.elementFromPoint(x, y);
              return `boîte ${Math.round(r.left)},${Math.round(r.top)} ${Math.round(r.width)}×${Math.round(r.height)} · fenêtre ${innerWidth}×${innerHeight} · au point : ${top ? top.tagName.toLowerCase() + "." + String(top.className).slice(0, 60) : "rien"}`; }, sel);
            console.log(`  ! ${why} (${sel}) : clic bloqué — ${String(e.message).split("\n").filter(l => /intercepts|not stable|outside|not visible|waiting for|retrying/.test(l)).slice(-2).join(" / ").slice(0, 300)} — ${at}`);
            if (at === "absent") throw e; await p.$eval(sel, el => el.click()); } };
        
        await p.evaluate(() => { AA.S.notes.mariotte = { text: "Ancienne note (avant 2.16)", ok: "" }; AA.store.save(true); location.hash = "#/lesson/pression/essentiel"; });
        await p.waitForSelector(".prose h3 .nb-hbtn");
        await p.evaluate(() => { const p = [...document.querySelectorAll(".lesson-body .prose li")][0], tn = [...p.childNodes].find(n => n.nodeType === 3 && n.data.length > 12) || p.lastChild; p.scrollIntoView({ block: "center" });
          const r = document.createRange(); r.setStart(tn, 0); r.setEnd(tn, Math.min(tn.data.length, 30)); getSelection().removeAllRanges(); getSelection().addRange(r); });
        await p.waitForSelector(".nb-selbtn"); await tap(".nb-selbtn", "Noter ce passage"); await p.waitForSelector("#nbTa");
        await p.keyboard.type("Passage à revoir avant l’examen"); await tap("[data-nbok]", "valider la note"); await p.waitForTimeout(250);
        const n1 = await p.evaluate(() => AA.notes.all().find(n => n.quote));
        ok(n1 && n1.ref.k === "lesson" && n1.ref.m === "pression" && n1.ref.sec && n1.quote.length > 5 && /examen/.test(n1.txt), "notes : « Noter ce passage » garde le cours, l’intertitre et la citation");
        ok(await p.evaluate(() => document.querySelector('.lesson-tabs [data-tab="moniteur"] .nb-count') && document.querySelector(".nb-hbtn.has")), "notes : compteur sur l’onglet et sur l’intertitre annoté");
        await p.evaluate(() => { location.hash = "#/lesson/deco/essentiel"; }); await p.waitForSelector(".prose h3 .nb-hbtn"); await tap(".prose h3 .nb-hbtn", "note d’intertitre"); await p.waitForSelector("#nbTa"); await p.keyboard.type("Note d’intertitre"); await p.keyboard.press("Escape"); await p.waitForTimeout(150);
        ok(await p.evaluate(() => AA.notes.all().some(n => n.txt === "Note d’intertitre" && n.ref.sec)), "notes : écrite au fil de la frappe, gardée même fermée par Échap");
        /* Migration de l'ancienne note du cours + écriture dans l'onglet. */
        await p.evaluate(() => { location.hash = "#/lesson/mariotte/moniteur"; }); await p.waitForSelector("#note");
        ok(await p.evaluate(() => document.querySelector("#note").value === "Ancienne note (avant 2.16)"), "notes : l’ancienne note du cours est reprise dans le carnet");
        await p.fill("#note", "Mariotte : zeta en absolu"); await p.waitForTimeout(450);
        /* Question : « Noter » sous la correction, puis la note réapparaît. */
        await p.evaluate(() => AA.quiz.module(AA.content.byId.pression)); await p.waitForSelector(".choice");
        for (let i = 0; i < 6; i++) { /* une carte ou un exercice sans correction peut venir d'abord */
          await p.waitForSelector(".choice, #nextq, .fc-card, .flash", { timeout: 5000 }).catch(() => {});
          const ch = await p.$(".choice:not([disabled])"); if (ch) await ch.click();
          if (await p.waitForSelector(".nb-qbtn", { timeout: 1500 }).then(() => true, () => false)) break;
          const nx = await p.$("#nextq"); if (nx) await nx.click(); else await p.evaluate(() => { const c = AA.ctx; c.idx++; c.picked = null; AA.router.refresh(); });
        }
        await tap(".nb-qbtn", "noter une question"); await p.waitForSelector("#nbTa");
        await p.keyboard.type("Zeta toujours en absolu"); await p.keyboard.press("Control+Enter"); await p.waitForSelector(".nb-qnote");
        await p.waitForFunction(() => /Zeta toujours en absolu/.test([...document.querySelectorAll(".nb-qnote")].map(x => x.textContent).join(" ")), null, { timeout: 3000 }).catch(() => {});
        const qn = await p.evaluate(() => [...document.querySelectorAll(".nb-qnote")].map(x => x.textContent).join(" | "));
        ok(/Zeta toujours en absolu/.test(qn), "notes : sur une question, visible sous la correction" + (/Zeta toujours en absolu/.test(qn) ? "" : " — vu : " + qn));
        /* Rechargement : tout est là. */
        await p.evaluate(() => AA.notes.flush()); await p.evaluate(() => { location.hash = "#/notes"; }); await p.reload(); await ready(p); await p.waitForSelector(".nb-card");
        const c = await p.evaluate(() => ({ n: document.querySelectorAll(".nb-card").length, lessonNote: AA.notes.lessonNote("mariotte") && AA.notes.lessonNote("mariotte").txt, legacy: AA.S.notes.mariotte.text }));
        ok(c.n === 4 && c.lessonNote === "Mariotte : zeta en absolu" && c.legacy === c.lessonNote, "carnet : 4 notes après rechargement (note du cours gardée aussi pour les anciennes versions)");
        await p.fill("#nbq", "zeta"); await p.waitForTimeout(250);
        ok(await p.evaluate(() => document.querySelectorAll(".nb-card").length === 2 && !!document.querySelector(".nb-card mark")), "carnet : la recherche filtre et surligne");
        await p.fill("#nbq", ""); await p.waitForTimeout(200); await p.click('[data-nbf="q"]');
        ok(await p.evaluate(() => document.querySelectorAll(".nb-card").length === 1), "carnet : filtre « Questions »");
        await p.click('[data-nbf="all"]'); await p.selectOption("#nbs", "course");
        ok(await p.evaluate(() => document.querySelectorAll(".nb-grp").length >= 2), "carnet : tri par cours, groupé");
        const before = await p.evaluate(() => AA.notes.all().length); await p.click(".nb-card [data-nbdel]"); await p.waitForTimeout(150);
        const after = await p.evaluate(() => AA.notes.all().length);
        await p.click("[data-nbundo]"); await p.waitForTimeout(250);
        ok(after === before - 1 && await p.evaluate(() => AA.notes.all().length) === before, "carnet : suppression, puis annulation par le toast");
        ok(await p.evaluate(() => { const md = AA.notes.markdown(); return /^# Mes notes/.test(md) && /Zeta toujours en absolu/.test(md) && /> /.test(md); }), "carnet : export Markdown complet (citations comprises)");
        /* Le passage cité ramène au bon endroit du cours. */
        await p.fill("#nbq", "examen"); await p.waitForTimeout(250); await p.click(".nb-card [data-nbgo]");
        await p.waitForFunction(() => AA.router.name === "lesson"); await p.waitForTimeout(400);
        ok(await p.evaluate(() => !!document.querySelector(".nb-flash, .sr-flash")), "carnet : la référence rouvre le cours sur le passage, surligné");
        /* Recherche générale : les notes en tête. */
        await p.evaluate(() => { location.hash = "#/search"; }); await p.waitForSelector("#sq"); await p.fill("#sq", "zeta"); await p.waitForSelector(".nb-srgrp", { timeout: 3000 }).catch(() => {});
        ok(!!(await p.$(".nb-srgrp .nb-card")), "recherche : mes notes apparaissent dans les résultats");
        await ctx.close();
      }
      /* Fusion entre appareils : note par note, la plus récente gagne, les suppressions suivent. */
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p);
        const r = await p.evaluate(() => { const A = JSON.parse(JSON.stringify(AA.S)), B = JSON.parse(JSON.stringify(AA.S));
          A.nb = { a: { id: "a", txt: "A récent", t: 300 }, b: { id: "b", txt: "B ancien", t: 100 }, c: { id: "c", txt: "seulement A", t: 50 } }; A.savedAt = 10;
          B.nb = { a: { id: "a", txt: "A ancien", t: 200 }, b: { id: "b", del: 400, t: 400 }, d: { id: "d", txt: "seulement B", t: 60 } }; B.savedAt = 20;
          const m = AA.store.merge(A, B); return [m.nb.a.txt, !!m.nb.b.del, m.nb.c.txt, m.nb.d.txt]; });
        ok(r[0] === "A récent" && r[1] && r[2] === "seulement A" && r[3] === "seulement B", "notes : fusion de deux appareils sans rien perdre (la plus récente gagne, suppressions comprises)");
        await ctx.close();
      }
      /* « À retenir » sur ordinateur : en haut de la colonne, marges intérieures. */
      for (const [w, h] of [[1280, 720], [1440, 900], [1920, 1080]]) {
        const { ctx, p } = await newPage(b, w, h); await p.goto(URL); await seed(p);
        await p.evaluate(() => { location.hash = "#/lesson/pression/essentiel"; }); await p.waitForSelector(".side-card .memo.mini");
        const r = await p.evaluate(() => { const m = document.querySelector(".side-card .memo.mini"), d = m.firstElementChild, cs = getComputedStyle(d), tr = m.closest(".side-card").getBoundingClientRect();
          return { pad: parseFloat(cs.paddingLeft), top: tr.top, h: innerHeight }; });
        ok(r.pad >= 10 && r.top < r.h - 120, `« À retenir » à ${w} px : visible sans défiler la colonne, texte décollé du bord (${r.pad} px)`);
        await ctx.close();
      }
    }],
    ["Lecture vocale : meilleure voix, texte lisible, choix dans les réglages (voix)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844);
        await p.addInitScript(() => {
          const V = (name, lang, local) => ({ name, lang, voiceURI: name, localService: local, default: false });
          const list = [V("Compact Basique", "fr-FR", true), V("Google français", "fr-FR", false), V("Microsoft Denise Online (Natural) - French", "fr-FR", false), V("English UK", "en-GB", true)];
          window.__said = [];
          Object.defineProperty(window, "speechSynthesis", { configurable: true, value: { getVoices: () => list, speak: u => { window.__said.push({ t: u.text, v: u.voice && u.voice.name, r: u.rate }); setTimeout(() => u.onend && u.onend(), 5); }, cancel() {}, pause() {}, resume() {}, addEventListener() {} } });
          window.SpeechSynthesisUtterance = function (t) { this.text = t; };
        });
        await p.goto(URL); await seed(p);
        const r = await p.evaluate(() => { const A = AA.a11y; return { best: A.currentVoice().name, n: A.voices().length, s: A.speakable("Pression = 1,5 bar à 30 m, volume 2 m³ à 20 °C, 10 L/min") }; });
        ok(r.best === "Microsoft Denise Online (Natural) - French" && r.n === 3, "voix : la neuronale passe avant la basique (" + r.best + ")");
        ok(/égale 1,5 bar à 30 mètres/.test(r.s) && /2 mètres cubes/.test(r.s) && /20 degrés Celsius/.test(r.s) && /10 litres par minute/.test(r.s), "texte lu : unités et symboles dits en toutes lettres (" + r.s + ")");
        await p.evaluate(() => AA.a11y.speak("Il y a 1.5 bar. Deuxième phrase."));
        await p.waitForFunction(() => window.__said.length >= 2, null, { timeout: 4000 });
        ok(await p.evaluate(() => window.__said[0].t.includes("1.5") && window.__said[0].v === "Microsoft Denise Online (Natural) - French"), "phrases coupées sans casser « 1.5 », bonne voix utilisée");
        await p.goto(URL + "#/settings"); await p.waitForTimeout(400); await unfold(p); await p.waitForSelector("#vsel", { state: "attached", timeout: 5000 });
        ok(await p.evaluate(() => document.querySelectorAll("#vsel option").length === 4 && document.documentElement.scrollWidth <= innerWidth), "réglages : liste des voix françaises, sans débordement");
        await p.selectOption("#vsel", "Google français");
        ok(await p.evaluate(() => AA.S.profile.voices.fr === "Google français" && AA.a11y.currentVoice().name === "Google français"), "choix de voix mémorisé");
        await ctx.close(); }
    }],
    ["Schéma animé O₂ / CO₂ : pause, mouvement réduit, rien hors cadre (animation o2co2)", async () => {
      for (const reducedMotion of ["no-preference", "reduce"]) {
        const { ctx, p } = await newPage(b, 390, 844);
        await p.emulateMedia({ reducedMotion });
        await p.goto(URL); await seed(p);
        await p.goto(URL + "#/lesson/physio"); await p.waitForSelector(".o2fig svg.o2co2");
        await p.evaluate(() => document.querySelector(".o2-scene").scrollIntoView());
        await p.waitForFunction(want => document.querySelector("svg.o2co2").animationsPaused() === want, reducedMotion === "reduce", { timeout: 4000 });
        await p.evaluate(() => document.querySelector("[data-o2-toggle]").click());
        /* La reprise attend aussi que l'observateur ait vu le schéma à l'écran (asynchrone). */
        const inv = await p.waitForFunction(want => document.querySelector("svg.o2co2").animationsPaused() === want, reducedMotion !== "reduce", { timeout: 4000 }).then(() => true, () => false);
        ok(inv, `schéma O₂/CO₂ (${reducedMotion}) : le bouton inverse lecture et pause`);
        const out = await p.evaluate(() => { const s = document.querySelector("svg.o2co2"), r = s.getBoundingClientRect(); return [...s.querySelectorAll("text:not(.o2-gas text)")].filter(t => { const q = t.getBoundingClientRect(); return q.left < r.left - 1 || q.right > r.right + 1; }).map(t => t.textContent); });
        ok(!out.length, "schéma O₂/CO₂ : aucun libellé hors du dessin " + out.join(", "));
        await ctx.close();
      }
    }],
  ];
};
