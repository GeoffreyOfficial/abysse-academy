/* e2e · premier lancement, parcours, cursus, réglages, hors ligne, aide
   Chaque section est [nom, fonction]. Lancer : node tests/e2e.test.js <mot du nom>.
   Outils fournis par tests/e2e/lib.js (b = navigateur, URL, ok, errs, newPage, ready, unfold, seed). */
"use strict";
module.exports = E => {
  const { b, URL, ok, errs, say, newPage, ready, unfold, seed, fs, path, ROOT, PORT } = E;
  return [
    ["Premier lancement", async () => {
      { const { ctx, p } = await newPage(b, 390, 844);
        await p.goto(URL); await p.waitForSelector("#onext");
        /* 2.40.0 : langue (une fois), présentation, prénom, niveau + plongées, parcours, rythme + thème. */
        for (let i = 0; i < 9 && await p.$("#onext"); i++) {
          if (i === 0) ok(await p.evaluate(() => document.querySelectorAll(".onb-langs [data-lang]").length === 2 && document.querySelectorAll(".onb .dots i").length === 7), "premier lancement : écran de langue clair (2 langues, 7 écrans)");
          if (i === 2) { await p.fill("#oname", "Test"); ok(await p.evaluate(() => /1 \/ 5/.test(document.querySelector(".onb .eyebrow").textContent)), "premier lancement : 5 questions seulement"); }
          /* 2.55 : « Que veux-tu étudier ? » ; 06/12 : aucune discipline cochée au départ, Continuer désactivé tant qu'on n'en coche pas une. */
          if (i === 3) {
            ok(await p.evaluate(() => document.querySelectorAll("[data-uni]").length === 2 && !document.querySelector("[data-uni][aria-pressed=true]") && document.getElementById("onext").disabled), "premier lancement : choix de la discipline (bouteille, apnée), rien de coché, Continuer désactivé");
            await p.click('[data-uni="bouteille"]'); }
          if (i === 4) {
            ok(await p.evaluate(() => document.querySelectorAll("[data-dives]").length >= 4 && !!document.querySelector("[data-lgwhat]")), "accueil : niveau et plongées sur le même écran, « C’est quoi N1, N2, E1 ? » à portée");
            await p.click("[data-lgwhat]"); await p.waitForSelector(".sheet .lg"); ok(await p.evaluate(() => document.querySelectorAll(".lg-rung").length === 5 && document.querySelectorAll(".lg-side").length === 3 && document.querySelectorAll("[data-lgstart]").length === 4), "accueil : les niveaux expliqués aux débutants (chemin, à côté, par où commencer)");
            await p.click('[data-lgstart="bapteme"]'); await p.waitForTimeout(250);
            ok(await p.evaluate(() => document.querySelector('[data-lv="bapteme"]').getAttribute("aria-pressed") === "true"), "« J’ai fait un baptême » : niveau pré-choisi");
            ok((await p.$$("[data-lv]")).length === 8, "accueil : 8 niveaux proposés (de « pas de niveau » à E2)"); await p.click('[data-lv="n3"]'); await p.waitForTimeout(120);
            await p.click('[data-dives="100"]'); await p.waitForTimeout(120); }
          if (i === 5) ok(await p.evaluate(() => !document.querySelector("[data-om]") && document.querySelectorAll("[data-goal]").length >= 3 && !!document.querySelector("#oexam")), "parcours : objectif et date d’examen seulement (les modes par monde restent dans Mon parcours)");
          if (i === 6) ok(await p.evaluate(() => document.querySelectorAll("[data-daily]").length === 3 && document.querySelectorAll("[data-theme]").length >= 3), "dernier écran : rythme et thème ensemble");
          await p.click("#onext"); await p.waitForTimeout(150);
        }
        ok(await p.evaluate(() => AA.router.name === "home" && AA.S.profile.onboarded), "accueil atteint après l’accueil");
        ok(await p.evaluate(() => { const S = AA.S; return S.profile.level === "n3" && S.profile.goal === "n4" && S.certs.n2 && S.path.n1 === "review" && AA.path.expert() && AA.tutor.isRead("n3-gaz") && !AA.tutor.isRead("n4-guide"); }), "niveau N3 : objectif N4, niveaux obtenus acquis, expérience prise en compte");
        ok(await p.$(".place-card"), "accueil : test de positionnement proposé");
        await p.click("#plgo"); await p.waitForTimeout(250);
        for (let i = 0; i < 40 && !(await p.$(".result")); i++) { await p.click(".choice >> nth=0"); await p.waitForTimeout(40); const n = await p.$("#nextq"); if (n) await n.click(); await p.waitForTimeout(40); }
        ok(await p.$(".result [data-pm]"), "test de positionnement : résultat par thème et choix de la suite");
        await p.click('[data-pm="review"]'); await p.waitForTimeout(250);
        ok(await p.evaluate(() => Object.keys(AA.S.placeDone).length === 1 && !AA.S.profile.placeAsk), "positionnement enregistré, parcours adapté");
        await ctx.close(); }
    }],
    ["Prochaine étape", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p); await p.reload(); await ready(p); await p.waitForTimeout(200);
        /* 08/12 : le quiz passe en tête seulement après le cours lu en dernier ; sinon le prochain cours d'abord. */
        const r = await p.evaluate(() => { const S = AA.S, T = AA.tutor, W = AA.game.goalWorld(), l = AA.content.inWorld(W);
          S.read = {}; S.themes = {}; S.nstat = {}; S.gapChk = {};
          l.slice(0, 3).forEach((m, i) => (S.read[m.id] = { e: AA.u.today(), x: 1, ts: 1000 + i }));
          S.read[l[3].id] = { e: AA.u.today(), x: 1, a: 1, ts: Date.now() - 5 }; S.themes[l[3].id] = { done: 1 };
          const old = T.actions().map(a => a.k).filter(k => k === "quiz" || k === "read");
          delete S.themes[l[3].id]; S.read[l[3].id].ts = Date.now();
          const last = T.actions().map(a => a.k).filter(k => k === "quiz" || k === "read");
          return { old, last }; });
        ok(r.old[0] === "read" && r.old[1] === "quiz", "prochaine étape : quiz en retard, le prochain cours passe d'abord (" + r.old + ")");
        ok(r.last[0] === "quiz", "prochaine étape : juste après un cours lu, son quiz est proposé (" + r.last + ")");
        await ctx.close(); }
    }],
    ["Mon parcours", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p); await p.reload(); await ready(p); await p.waitForTimeout(200);
        ok(await p.evaluate(() => AA.game.inPlay("n1-signes") && AA.game.inPlay("d-bapteme") && AA.game.inPlay("pression") && !AA.game.inPlay("n3-gaz") && AA.game.unlocked("n3-gaz")), "profil N1 : N1 acquis, N2 lu, N3 lisible mais hors révisions");
        await p.goto(URL + "#/parcours"); await p.waitForTimeout(250);
        ok((await p.$$(".pworld")).length >= 9, "« Mon parcours » liste tous les mondes");
        await p.click('[data-mode="skip"][data-w="n1"]'); await p.waitForTimeout(150);
        ok(await p.evaluate(() => AA.S.path.n1 === "skip" && !AA.game.inPlay("n1-signes") && !AA.game.dailySet().some(q => q.m && AA.content.byId[q.m] && AA.content.byId[q.m].world === "n1")), "passer un monde : il sort des révisions");
        await p.click('[data-cert="n2"]'); await p.waitForTimeout(200); await p.click('[data-cm="skip"]'); await p.waitForTimeout(250);
        ok(await p.evaluate(() => AA.S.certs.n2 && AA.S.path.n2 === "skip" && AA.game.worldOpen("n3") && AA.game.worldOpen("rifap") && AA.S.profile.goal !== "n2"), "« J’ai obtenu ce niveau » : N2 passé, N3 et RIFAP ouverts, objectif suivant");
        await p.click('[data-mode="review"][data-w="n3"]'); await p.waitForTimeout(150);
        ok(await p.evaluate(() => AA.game.unlocked("n3-materiel") && AA.game.bossOpen("n3")), "réviser : tout le monde N3 ouvert");
        await p.goto(URL + "#/lesson/n3-gaz"); await p.waitForTimeout(200);
        ok(await p.evaluate(() => document.querySelector('[data-tab="memo"]').getAttribute("aria-pressed") === "true"), "en révision, le cours s’ouvre sur « À retenir »");
        await p.goto(URL + "#/map/n1"); ok(await p.waitForSelector("#wresume", { state: "attached", timeout: 5000 }).then(() => true, () => false), "carte : bandeau « monde passé » avec « Reprendre »");
        await p.click("#wresume"); await p.waitForTimeout(200);
        ok(await p.evaluate(() => AA.S.path.n1 === "review"), "reprendre un monde passé");
        await p.goto(URL + "#/parcours"); await p.waitForTimeout(200); await p.click("#chlv"); await p.waitForTimeout(200); await p.click('#lvbody [data-lv="e1"]'); await p.waitForTimeout(100); await p.click("#lvok"); await p.waitForTimeout(200);
        ok(await p.evaluate(() => AA.S.profile.level === "e1" && AA.S.certs.rifap && AA.game.worldOpen("e1")), "changer de niveau déclaré (Initiateur)");
        const ex = await p.evaluate(() => { AA.S.profile.goal = "n3"; AA.content.inWorld("n3").forEach(m => (AA.S.read[m.id] = { e: AA.u.today() })); AA.quiz.exam(false); const c = AA.ctx; return c.world === "n3" && c.items.length >= 10; });
        ok(ex, "examen blanc du monde visé (N3)");
        await ctx.close(); }
    }],
    ["Cursus (1.5)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p); await p.reload(); await ready(p); await p.waitForTimeout(200);
        await p.goto(URL + "#/cursus/n3"); await p.waitForTimeout(400);
        ok((await p.$$(".cur-node")).length >= 9 && await p.$('.cur-node.on[data-id="n3"]') && await p.$(".dchart .dc-bar") && /Niveau 3/.test(await p.textContent(".cur-detail h2")), "cursus : tous les niveaux, schéma des profondeurs, fiche du niveau choisi");
        await p.click('.cur-node[data-id="e1"]'); await p.waitForTimeout(150); ok(/Initiateur/.test(await p.textContent(".cur-detail h2")), "cursus : toucher un niveau ouvre sa fiche");
        ok(await p.evaluate(() => /ISO/.test(document.querySelector("#view").textContent) && /CMAS/.test(document.querySelector("#view").textContent)), "cursus : équivalences ANMP, CMAS, ISO");
        await p.goto(URL + "#/map/n3"); ok(await p.waitForSelector(".lvbadge", { state: "attached", timeout: 5000 }).then(() => true, () => false), "carte : « pour qui · quel examen » sur le monde");
        await p.goto(URL + "#/lesson/n3-gaz"); ok(await p.waitForSelector(".lvchip", { state: "attached", timeout: 5000 }).then(() => true, () => false), "cours : étiquette du niveau");
        ok(await p.evaluate(() => ["n3", "n4", "rifap", "e1", "e2", "nitrox"].every(w => AA.content.inWorld(w).reduce((a, m) => a + m.quiz.length, 0) >= 30)), "au moins 30 questions par monde au-delà du N2");
        await ctx.close(); }
    }],
    ["Un seul point d’entrée par parcours (2.6.1)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p); await p.reload(); await ready(p); await p.waitForTimeout(200);
        await p.evaluate(() => { AA.S.profile.placeAsk = true; AA.S.placeDone = {}; AA.store.save(true); AA.path.startPlacement("n2"); }); await p.waitForTimeout(300);
        const n = await p.evaluate(() => AA.ctx.items.length);
        ok(n === await p.evaluate(() => AA.content.inWorld("n2").length * 2), "positionnement : 2 questions par thème");
        await p.click(".choice >> nth=0"); await p.waitForTimeout(100); await p.click("#nextq"); await p.waitForTimeout(150);
        await p.goto(URL + "#/home"); ok(await p.waitForSelector(".run-card", { state: "attached", timeout: 5000 }).then(() => true, () => false) && !(await p.$(".place-card")), "accueil : positionnement en cours = seulement « Reprendre », pas « Commencer »");
        await p.goto(URL + "#/parcours"); await p.waitForTimeout(300);
        ok(/1\/\d+/.test(await p.evaluate(() => (document.querySelector('[data-place="n2"]') || {}).textContent || "")), "parcours : le bouton du test devient « Reprendre (1/n) »");
        await p.click('[data-place="n2"]'); await p.waitForTimeout(300);
        ok(await p.evaluate(n => AA.router.name === "quiz" && AA.ctx.mode === "place" && AA.ctx.answers.length === 1 && AA.ctx.items.length === n, n), "parcours : on reprend la même série au lieu d’en recommencer une");
        await p.evaluate(() => { AA.run.clear(); AA.content.inWorld("n2").slice(0, 4).forEach(m => m.quiz.slice(0, 4).forEach((q, i) => AA.game.record(q, i % 2 === 0, false, 0))); AA.store.save(true); });
        await p.goto(URL + "#/home"); await p.waitForTimeout(400);
        const dup = await p.evaluate(() => { const acts = AA.tutor._acts || []; const sess = document.querySelectorAll("#view [data-tusession]").length + acts.filter((a, i) => a.k === "session" && document.querySelector('#view [data-tuact="' + i + '"]')).length; const dg = document.querySelectorAll('#view a[href="#/diagnostic"]').length + acts.filter((a, i) => a.k === "diag" && document.querySelector('#view [data-tuact="' + i + '"]')).length; const titles = [...document.querySelectorAll("#view .tu-act b")].map(b => b.textContent); return { sess, dg, uniq: new Set(titles).size === titles.length }; });
        ok(dup.sess <= 1 && dup.dg <= 1 && dup.uniq, "accueil : une seule entrée pour la séance du tuteur et le diagnostic");
        await ctx.close(); }
    }],
    ["Sessions protégées, mise en page (2.6.2)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p); await p.reload(); await ready(p); await p.waitForTimeout(200);
        await p.evaluate(() => { window.AA_NOGUARD = 0; });
        /* Quiz : retour système → question, la série reste ; pause → carte « À reprendre ». */
        await p.evaluate(() => AA.quiz.module(AA.content.inWorld("n2")[0])); await p.waitForTimeout(300);
        await p.click(".choice >> nth=0"); await p.waitForTimeout(100); await p.click("#nextq"); await p.waitForTimeout(150);
        ok(await p.evaluate(() => getComputedStyle(document.getElementById("tabbar")).display === "none" || document.getElementById("tabbar").hidden), "quiz : onglets masqués pendant la série");
        await p.evaluate(() => { location.hash = "#/cours"; }); await p.waitForTimeout(300);
        ok(await p.evaluate(() => AA.router.name === "quiz" && !!document.querySelector(".sg-sheet") && AA.ctx.answers.length === 1), "quiz : quitter l’écran demande Pause ou Quitter, la série reste");
        await p.click('[data-sg="pause"]'); await p.waitForTimeout(300); await p.goto(URL + "#/home"); await p.waitForTimeout(400);
        ok(await p.$(".run-card [data-run=\"go\"]"), "quiz : en pause, la série se reprend depuis l’accueil");
        /* Combat : onglet ou retour → question ; pause → reprise au même point. */
        await p.evaluate(() => { AA.S.story["boss-n2"] = { done: AA.u.today(), node: "q1" }; AA.S.unlockAll = true; AA.store.save(true); });
        await p.goto(URL + "#/boss/n2"); await p.waitForTimeout(400); await p.click("#btGo"); await p.waitForTimeout(1200);
        ok(await p.evaluate(() => getComputedStyle(document.getElementById("tabbar")).display === "none"), "combat : onglets masqués");
        await p.click(".bt-c >> nth=0"); await p.waitForTimeout(300);
        const at = await p.evaluate(() => AA.games.battle().i);
        await p.evaluate(() => history.back()); await p.waitForTimeout(400);
        ok(await p.evaluate(() => AA.router.name === "boss" && !!document.querySelector(".sg-sheet")), "combat : le retour du téléphone demande Pause ou Quitter");
        await p.click('[data-sg="pause"]'); await p.waitForTimeout(400); await p.goto(URL + "#/home"); ok(await p.waitForSelector(".bt-run a.btn", { state: "attached", timeout: 5000 }).then(() => true, () => false), "combat : carte « À reprendre » sur l’accueil");
        await p.click(".bt-run a.btn"); await p.waitForTimeout(800);
        ok(await p.evaluate(a => AA.router.name === "boss" && !!document.querySelector("#btQbox") && AA.games.battle() && AA.games.battle().i >= a, at), "combat : reprise au même point");
        /* Réponses du boss : texte sur toute la largeur du bouton. */
        ok(await p.evaluate(() => [...document.querySelectorAll(".bt-c")].every(b => { const g = b.querySelector(".grow"); return g && g.getBoundingClientRect().width >= b.getBoundingClientRect().width - 90; })), "combat : texte des réponses sur toute la largeur");
        await p.evaluate(() => { const x = document.querySelector("#tabbar [data-tab=\"train\"]"); x && x.click(); }); await p.waitForTimeout(300);
        ok(await p.evaluate(() => AA.router.name === "boss"), "combat : un onglet ne fait pas quitter sans demander");
        await p.evaluate(() => { document.querySelectorAll(".sheet-wrap").forEach(x => x._close && x._close()); AA.games.drop(); location.hash = "#/home"; }); await p.waitForTimeout(500);
        /* Aventure : rien à confirmer avant le premier choix ; ensuite pause et reprise à la même scène. */
        await p.goto(URL + "#/story/n1-mer"); await p.waitForTimeout(300); await p.evaluate(() => { location.hash = "#/train"; }); await p.waitForTimeout(300);
        ok(await p.evaluate(() => AA.router.name === "train" && !document.querySelector(".sg-sheet")), "aventure : partir avant le premier choix ne demande rien");
        await p.goto(URL + "#/story/n1-mer"); await p.waitForSelector("#awGo"); await p.click("#awGo"); await p.waitForSelector(".st-choice");
        const gi = await p.evaluate(() => { const s = AA.content.storyById["n1-mer"], n = s.nodes[AA.ctx.story.node]; return n.choices.findIndex(c => c.ok); });
        await p.click(`.st-choice[data-i="${gi}"]`); await p.waitForTimeout(200); const nx = await p.$("#stnext"); if (nx) await nx.click(); await p.waitForTimeout(300);
        const node = await p.evaluate(() => AA.S.story["n1-mer"].node);
        await p.evaluate(() => { location.hash = "#/train"; }); await p.waitForTimeout(300);
        ok(await p.evaluate(() => AA.router.name === "story" && !!document.querySelector(".sg-sheet")), "aventure commencée : partir demande Continuer ou Pause");
        await p.click('[data-sg="pause"]'); await p.waitForTimeout(300); await p.goto(URL + "#/story/n1-mer"); await p.waitForTimeout(300);
        ok(await p.evaluate(n => AA.ctx.story && AA.ctx.story.node === n, node), "aventure : reprise à la même scène");
        await p.evaluate(() => { AA.S.story["n1-mer"] = { node: AA.content.storyById["n1-mer"].start, tries: 0 }; AA.store.save(true); location.hash = "#/home"; }); await p.waitForTimeout(400);
        /* Accueil : espacement régulier entre les cartes. */
        const gaps = await p.evaluate(() => { const els = [document.querySelector("#view .hello")].concat([...document.querySelectorAll("#view .col-main > .card, #view .col-main > .stack, #view .col-side > .card")]).filter(Boolean).map(e => e.getBoundingClientRect()).sort((a, b) => a.top - b.top); const g = []; for (let i = 1; i < els.length; i++) g.push(Math.round(els[i].top - els[i - 1].bottom)); return g; });
        ok(gaps.length >= 3 && gaps.every(g => g >= 8), "accueil : au moins 8 px entre chaque carte (" + gaps.join(", ") + ")");
        await ctx.close(); }
    }],
    ["Réglages et thèmes alignés sur petit écran (2.7.2)", async () => {
      { const { ctx, p } = await newPage(b, 360, 820); await p.goto(URL); await seed(p); const bad = [];
        for (const w of [280, 320, 360]) for (const ts of [1, 1.4]) for (const th of ["nacre", "minuit", "auto"]) {
          await p.setViewportSize({ width: w, height: 820 });
          await p.evaluate(([ts, th]) => { AA.S.profile.textSize = ts; AA.S.profile.theme = th; AA.store.save(true); }, [ts, th]);
          await p.reload(); await ready(p);
          for (const r of ["settings", "profile"]) {
            await p.evaluate(r => { location.hash = "#/" + r; }, r); await p.waitForTimeout(300);
            const out = await p.evaluate(() => { const o = [], vw = innerWidth;
              const scroller = e => { for (let q = e.parentElement; q && q.id !== "view"; q = q.parentElement) if (/auto|scroll/.test(getComputedStyle(q).overflowX)) return true; return false; };
              document.querySelectorAll("#view .swatch").forEach(s => { const R = s.getBoundingClientRect(); s.querySelectorAll("*").forEach(e => { const r = e.getBoundingClientRect(); if (r.width && (r.left < R.left - 1 || r.right > R.right + 1)) o.push("tuile de thème « " + s.textContent.trim() + " »"); }); });
              document.querySelectorAll("#view .card").forEach(c => { const R = c.getBoundingClientRect(); c.querySelectorAll("*").forEach(e => { const r = e.getBoundingClientRect(); if (!r.width || scroller(e) || getComputedStyle(e).position === "absolute") return; if (r.left < R.left - 1 || r.right > R.right + 1) o.push("sort de sa carte : " + (e.textContent || e.tagName).trim().slice(0, 24)); }); });
              document.querySelectorAll("#view *").forEach(e => { const r = e.getBoundingClientRect(); if (r.width && !scroller(e) && getComputedStyle(e).position !== "fixed" && (r.right > vw + 1 || r.left < -1)) o.push("sort de l’écran : " + (e.textContent || e.tagName).trim().slice(0, 24)); });
              return [...new Set(o)]; });
            out.forEach(x => bad.push(`${r} ${w}px ×${ts} ${th} : ${x}`));
          }
        }
        ok(!bad.length, "réglages et profil : rien ne déborde, thèmes Nacre, Minuit et Automatique, 280 à 360 px, texte ×1 et ×1,4" + (bad.length ? " — " + bad.slice(0, 5).join(" ; ") : ""));
        await ctx.close(); }
    }],
    ["Hors ligne, thèmes en 3 étapes, cursus, réponses à taper (2.8)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await ready(p);
        await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; AA.path.applyLevel("n1"); S.profile.goal = "n2"; AA.store.save(true); });
        await p.reload(); await ready(p);
        /* Hors ligne : l'appli se rouvre sans réseau une fois fermée. */
        const sw = await p.evaluate(async () => { if (!navigator.serviceWorker) return false; await navigator.serviceWorker.ready; return true; });
        if (sw) {
          await p.reload(); await ready(p); await p.waitForTimeout(300);
          await ctx.setOffline(true);
          const p2 = await ctx.newPage(); await p2.goto(URL + "#/home").catch(() => {}); await p2.waitForFunction(() => window.AA && AA.router && AA.router.name, null, { timeout: 8000 }).catch(() => {}); await p2.waitForTimeout(600);
          ok(await p2.evaluate(() => !!(window.AA && AA.router && AA.router.name)).catch(() => false), "hors ligne : l’appli se rouvre sans réseau après fermeture");
          ok(await p2.evaluate(() => { const b = document.getElementById("netbar"); return !!b && /Hors ligne/.test(b.textContent) && /appareil/.test(b.textContent); }).catch(() => false), "hors ligne : bandeau « progression gardée sur l’appareil »");
          await p2.close(); await ctx.setOffline(false);
        } else ok(true, "hors ligne : service worker indisponible ici (test sauté)");
        const sy = await p.evaluate(async () => { let called = 0; const s = AA.sync; s.linked = () => true; s.possible = () => true; s.now = () => { called++; return Promise.resolve(true); };
          Object.defineProperty(navigator, "onLine", { configurable: true, get: () => false }); dispatchEvent(new Event("offline")); await new Promise(r => setTimeout(r, 100));
          const txt = (document.getElementById("netbar") || {}).textContent || "";
          Object.defineProperty(navigator, "onLine", { configurable: true, get: () => true }); dispatchEvent(new Event("online")); await new Promise(r => setTimeout(r, 1800));
          return { txt, called, gone: !document.getElementById("netbar") }; });
        ok(/Google/.test(sy.txt) && sy.called >= 1 && sy.gone, "retour du réseau : synchro Google lancée seule, bandeau retiré");
        /* « Lu » = vraiment lu. */
        const st = await p.evaluate(() => { const T = AA.tutor, l = AA.content.inWorld("n2"), S = AA.S; S.placed = { [l[1].id]: AA.u.today() }; S.read[l[2].id] = { e: "2026-11-01", mig: 1 }; S.v28read = 0;
          const fixed = T.fixRead(); return { placed: T.state(l[1].id), read: T.worldInfo("n2").read, fixed, still: !!(S.read[l[2].id] || {}).e }; });
        ok(st.placed === "placed" && st.read === 0 && st.fixed >= 1 && !st.still, "un thème validé au test n’est pas « lu » ; les faux « lu » sont réparés");
        /* Trois étapes, gardien verrouillé avant lecture et quiz. */
        const mid = await p.evaluate(() => AA.content.inWorld("n2")[3].id);
        await p.evaluate(m => { location.hash = "#/gardien/" + m; }, mid); ok(await p.waitForSelector(".st3-lock", { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.$(".tu3-card .tu3.next"), "gardien : verrouillé tant que le cours n’est pas lu et le quiz pas réussi, avec l’étape suivante");
        await p.evaluate(m => { AA.S.read[m] = { e: AA.u.today(), a: AA.u.today(), x: 1 }; AA.S.themes[m] = { best: 60, tries: 1 }; AA.store.save(true); location.hash = "#/home"; }, mid); await p.waitForTimeout(200);
        await p.evaluate(m => { location.hash = "#/gardien/" + m; }, mid); await p.waitForTimeout(400);
        ok(!(await p.$(".st3-lock")) && await p.$("#btGo"), "gardien : ouvert après lecture et quiz réussi");
        await p.evaluate(m => { location.hash = "#/lesson/" + m; }, mid); await p.waitForTimeout(400);
        ok(await p.evaluate(() => document.querySelectorAll(".tu3-card .tu3.done").length === 2 && !!document.querySelector(".tu3-card .tu3.next")), "page du cours : 3 étapes, lu et entraîné cochés, gardien en prochaine étape");
        await p.evaluate(() => { location.hash = "#/cours/n2"; }); await p.waitForTimeout(400);
        ok(await p.evaluate(() => document.querySelectorAll(".tu-step .tu3s").length === AA.content.inWorld("n2").length), "liste des cours : les 3 étapes sur chaque thème");
        /* 2.11 : 3 étapes faites mais notions pas encore solides = « à ancrer », avec le prochain cap. */
        await p.evaluate(m => { AA.S.minis = AA.S.minis || {}; AA.S.minis[m] = { won: 1, best: 80 }; AA.content.questions.filter(q => q.m === m).slice(0, 6).forEach(q => AA.tutor.note(q, true)); delete AA.S.stale; AA.store.save(true); location.hash = "#/home"; }, mid); await p.waitForTimeout(200);
        await p.evaluate(() => { location.hash = "#/cours/n2"; }); await p.waitForTimeout(400);
        const an = await p.evaluate(m => { const a = document.querySelector(`.tu-step-a[href="#/lesson/${m}"]`), A = AA.tutor.anchor(m); return { chip: AA.tutor.state(m) === "learning" || AA.tutor.state(m) === "ok" ? !!a.querySelector(".st-anchor") : true, hint: !!a.querySelector(".an-hint"), anc: !!a.parentElement.querySelector(".tu-step-act .tu3a:not(.done)"), txt: a.textContent, A }; }, mid);
        ok(an.chip && an.hint && an.anc && an.txt.includes(an.A.solid + "/" + an.A.tot + " notions solides") && !an.A.all, "liste des cours : 3 étapes cochées, maîtrise expliquée (notions solides, prochain cap)");
        /* 2.66 : la rangée d'étapes de la carte est cliquable ; « Ancrer » lance une séance ciblée sur les notions pas solides. */
        const act = await p.evaluate(m => { const li = document.querySelector(`.tu-step-a[href="#/lesson/${m}"]`).parentElement, r = li.querySelector(".tu-step-act"); return { inA: !!li.querySelector(".tu-step-a .tu3s"), links: [...r.querySelectorAll("a.tu3")].map(x => x.getAttribute("href")), btns: r.querySelectorAll("button.tu3, button.tu3a").length, small: [...r.querySelectorAll(".tu3,.tu3a")].filter(x => x.getBoundingClientRect().height < 43).length }; }, mid);
        ok(!act.inA && act.links.includes("#/lesson/" + mid) && act.links.includes("#/gardien/" + mid) && act.btns === 2 && act.small === 0, "carte de cours : Lire, S'entraîner, Gardien, Ancrer sont de vrais boutons/liens hors du lien de la carte, zone ≥ 44 px");
        await p.evaluate(m => document.querySelector(`.tu-step-a[href="#/lesson/${m}"]`).parentElement.querySelector("[data-tuanchor]").click(), mid); await p.waitForTimeout(500);
        const run = await p.evaluate(m => { const q = AA.ctx || {}; return { h: location.hash, items: (q.items || []).length, anchor: q.anchor, notions: [...new Set((q.items || []).map(i => AA.tutor.notionOf(i.q)))].filter(Boolean).filter(n => !AA.tutor.solid(n)).length }; }, mid);
        ok(/quiz/.test(run.h) && run.items >= 2 && run.anchor === mid && run.notions >= 1, "Ancrer : séance ciblée sur les notions pas solides du thème (" + run.items + " questions)");
        await p.evaluate(() => { location.hash = "#/cours/n2"; }); await p.waitForTimeout(400);
        await p.evaluate(m => { location.hash = "#/lesson/" + m; }, mid); await p.waitForTimeout(400);
        ok(await p.evaluate(() => document.querySelectorAll(".tu3-card .tu3.done").length === 3 && !!document.querySelector(".tu3-card .tu3a:not(.done)") && /Reste à ancrer/.test(document.querySelector(".tu3-card").textContent) && !!document.querySelector(".tu3-card .an-gauge") && !!document.querySelector(".tu3-card details.an-why") && !/notion\(s\)/.test(document.querySelector(".tu3-card").textContent)), "page du cours : 3 étapes faites et repère « Ancrer » qui explique la maîtrise");
        /* Cursus en schéma. */
        await p.evaluate(() => { location.hash = "#/cursus"; }); await p.waitForTimeout(400);
        ok(await p.evaluate(() => document.querySelectorAll(".road > .rd-step").length >= 7 && !!document.querySelector(".rd-step.you .rd-you") && !!document.querySelector(".rd-node.st-next") && document.querySelectorAll(".rd-br .rd-node").length >= 3), "cursus : étapes numérotées reliées, « Tu es ici », prochaine étape, branches");
        /* Réponses à taper : aussi les valeurs chiffrées du contenu. */
        const ty = await p.evaluate(() => { const Q = AA.quiz, C = AA.content; const st = C.questions.filter(q => !q.gen && Q.canType(q)); return { n: st.length, rate: Q.typeRate, p0: Q.canType(C.qById["pression-0"]), listy: st.some(q => /parmi|lequel|laquelle/i.test(q.q)) }; });
        ok(ty.n >= 60 && ty.rate >= .8 && ty.p0 && !ty.listy, "réponses à taper : " + ty.n + " questions chiffrées du contenu en plus des calculs, 80 % des cas");
        /* Aventure du boss sur la carte. */
        await p.evaluate(() => { location.hash = "#/map/n2"; }); await p.waitForTimeout(500);
        ok(await p.evaluate(() => { const q = document.querySelector(".questspot a.node.quest"), b = document.querySelector(".bossspot"); return !!q && /#\/story\/boss-n2$/.test(q.getAttribute("href")) && !!(q.closest(".spot").nextElementSibling === b); }), "carte : l’aventure qui mène au boss apparaît juste avant lui");
        /* Calculatrice de plongée. */
        const ce = await p.evaluate(() => { const E = AA.quiz.calcEval; return [E("20×1,5+3"), E("(1,5+2)²"), E("√(16)÷2"), E("−3+5"), E("2×(3"), E("10÷4")]; });
        ok(ce[0] === 33 && ce[1] === 12.25 && ce[2] === 2 && ce[3] === 2 && ce[4] === null && ce[5] === 2.5, "calculatrice : priorités, parenthèses, carré, racine, erreurs refusées");
        await p.evaluate(() => { window.AA_PLAIN = 0; AA.quiz.typeRate = 1; AA.S.unlockAll = true; AA.quiz.start("drill", [AA.content.qById["pression-0"], AA.content.qById["mariotte-0"]], { title: "Calc", back: "home" }); }); ok(await p.waitForSelector("#dcopen", { state: "attached", timeout: 5000 }).then(() => true, () => false), "calculatrice : bouton sur une question de calcul");
        await p.click("#dcopen"); for (const k of ["3", "×", "1", "0", "÷", "1", "0", "+", "1", "="]) await p.click(`.dc-k[data-k="${k}"]`);
        const ins = await p.evaluate(() => { const b = document.getElementById("dcins"); if (b && !b.hidden) b.click(); const n = document.getElementById("numv"); return { v: n && n.value, closed: !document.getElementById("divecalc") }; });
        ok(ins.v === "4" && ins.closed, "calculatrice : le résultat se met dans la réponse à taper");
        await p.evaluate(() => { window.AA_PLAIN = 1; AA.quiz.typeRate = .8; location.hash = "#/home"; }); await p.waitForTimeout(200);
        await ctx.close(); }
    }],
    ["Hors ligne", async () => {
      { const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }); const p = await ctx.newPage();
        await p.goto(URL); await p.waitForTimeout(300); await seed(p);
        await p.evaluate(() => navigator.serviceWorker.ready); await p.reload(); await p.waitForTimeout(1500);
        await ctx.setOffline(true); await p.reload().catch(() => {});
        const back = await p.waitForFunction(() => window.AA && AA.router && AA.router.name, null, { timeout: 8000 }).then(() => true, () => false);
        ok(back, "l’appli se recharge sans réseau");
        await p.goto(URL + "#/lesson/deco");
        ok(await p.waitForFunction(() => window.AA && AA.router && AA.router.name === "lesson", null, { timeout: 8000 }).then(() => true, () => false), "un cours s’ouvre hors ligne");
        await ctx.close(); }
    }],
    ["Aide, quêtes, signalements (1.4)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p); await p.reload(); await ready(p); await p.waitForTimeout(200);
        await p.click(".pill.fire"); ok(await p.waitForSelector(".fl-cal", { state: "attached", timeout: 5000 }).then(() => true, () => false), "flamme cliquable : série expliquée sur un calendrier de 5 semaines");
        await p.keyboard.press("Escape"); await p.click(".pill.xp"); ok(await p.waitForSelector(".help-sheet [data-hx]", { state: "attached", timeout: 5000 }).then(() => true, () => false), "éclair cliquable : XP et niveau expliqués");
        await p.keyboard.press("Escape"); await p.click('[data-help="tuteur"]'); ok(await p.waitForSelector(".help-sheet", { state: "attached", timeout: 5000 }).then(() => true, () => false), "bouton « ? » : fiche d’aide du tuteur");
        await p.keyboard.press("Escape"); await p.waitForTimeout(150);
        const go = await p.$('[data-tuact="0"]'); ok(!!go, "accueil : prochaine étape du tuteur");
        if (go) { await go.click(); await p.waitForTimeout(400); ok(await p.evaluate(() => AA.router.name !== "home"), "la prochaine étape emmène au bon écran (" + await p.evaluate(() => AA.router.name) + ")"); }
        await p.goto(URL + "#/reviser"); await p.waitForTimeout(250); await p.click('.tile[data-t="flash"] .tile-help'); await p.waitForTimeout(250);
        ok(await p.evaluate(() => !!document.querySelector(".help-sheet") && AA.router.name === "reviser"), "« ? » sur une tuile : explique sans ouvrir l’écran");
        await p.keyboard.press("Escape");
        await p.goto(URL + "#/lesson/mariotte/essentiel"); await p.waitForSelector(".situ .situ-step");
        { const f = '.situ[data-situ="n2-mariotte"]'; const n = await p.$$eval(f + " .situ-step", e => e.length);
          await p.click(f + ' [data-situ-go="1"]'); const s1 = await p.$eval(f, e => e.dataset.i + "|" + e.querySelectorAll(".situ-step:not([hidden])").length + "|" + e.querySelector(".situ-trace").getAttribute("points").split(" ").length);
          for (let k = 1; k < n; k++) await p.click(f + ' [data-situ-go="1"]');
          ok(s1 === "1|1|2" && await p.$eval(f + " .situ-end", e => !e.hidden && e.querySelectorAll("li").length >= 2), "cours : mise en situation animée, étape par étape jusqu’à « ce qu’il faut retenir »"); }
        await p.goto(URL + "#/lesson/d-bapteme"); await p.waitForSelector(".lesson-body", { timeout: 5000 }); await p.waitForTimeout(150);
        ok(!(await p.$("#exbox")) && !(await p.$(".example-card")), "premier baptême : pas d’exemple de calcul hors sujet (encadré masqué)");
        await p.goto(URL + "#/lesson/mariotte"); ok(await p.waitForSelector("#exbox .ex-q", { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.$("details.sources"), "cours : exemple tiré au hasard et sources");
        const q1 = await p.textContent("#exbox .ex-q"); let changed = false;
        for (let i = 0; i < 6 && !changed; i++) { await p.click("#exnew"); await p.waitForTimeout(80); changed = (await p.textContent("#exbox .ex-q")) !== q1; }
        ok(changed, "« Un autre exemple » change les chiffres");
        await p.click("#exshow"); ok(await p.waitForSelector(".ex-steps li", { state: "attached", timeout: 5000 }).then(() => true, () => false), "solution pas à pas de l’exemple");
        await p.click('[data-rep="essentiel"]'); await p.waitForTimeout(200); await p.click('[data-rk="unclear"]'); await p.fill("#repn", "Test"); await p.click("#repok"); await p.waitForTimeout(200);
        await p.goto(URL + "#/lesson/pression"); await p.waitForTimeout(300);
        await p.click("#dive"); await p.waitForTimeout(300); await p.click(".choice >> nth=0"); await p.waitForTimeout(150); await p.click("#qrep"); await p.waitForTimeout(200); await p.click("#repok"); await p.waitForTimeout(200);
        ok(await p.evaluate(() => AA.S.reports.length === 2 && AA.S.reports[0].kind === "unclear" && AA.S.reports[0].file.startsWith("content/fr/n2.js") && AA.S.reports[1].type === "question"), "signalements enregistrés (cours et question), avec le fichier à corriger");
        await p.goto(URL + "#/reports"); await p.waitForTimeout(250); ok((await p.$$(".rep-item")).length === 2 && await p.$("#repx"), "« Mes signalements » : liste et export");
        await p.goto(URL + "#/valider"); await p.waitForTimeout(250); await p.click(".val-item .switch >> nth=0"); await p.waitForTimeout(200);
        ok(await p.evaluate(() => Object.keys(AA.S.validOk).length === 1), "« À valider » : point coché par le moniteur");
        ok(await p.evaluate(() => { const m = AA.content.byId.mariotte; AA.quiz.module(m); return AA.ctx.items.some(it => it.q.gen); }), "quiz de thème : calculs aléatoires mêlés aux questions");
        await ctx.close(); }
    }],
  ];
};
