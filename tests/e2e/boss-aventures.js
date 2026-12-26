/* e2e · boss, combats, aventures, mise en scène, jeux, aquarium
   Chaque section est [nom, fonction]. Lancer : node tests/e2e.test.js <mot du nom>.
   Outils fournis par tests/e2e/lib.js (b = navigateur, URL, ok, errs, newPage, ready, unfold, seed). */
"use strict";
module.exports = E => {
  const { b, URL, ok, errs, say, newPage, ready, unfold, seed, fs, path, ROOT, PORT } = E;
  return [
    ["Boss jeu vidéo (2.19)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844, true); await p.goto(URL); await seed(p);
        await p.evaluate(() => { const S = AA.S; S.unlockAll = true; AA.content.inWorld("n2").forEach(m => { S.read[m.id] = { e: AA.u.today(), x: 1 }; }); S.story["boss-n2"] = { done: AA.u.today(), node: "q1" }; AA.store.save(true); });
        await p.goto(URL + "#/boss/n2"); await p.waitForSelector("#btGo");
        ok(await p.evaluate(() => document.querySelectorAll(".bx-phases li").length === 3 && document.querySelectorAll(".bx-atkc").length >= 5 && /200 bar/.test(document.querySelector(".bx-brief").textContent)), "boss : briefing (3 phases, attaques, air 200 bar)");
        await p.click("#btGo"); await p.waitForSelector("#bxMano");
        const F = () => p.evaluate(() => { const X = AA.games.bossFight(); return X && { atk: X.turns[X.i].atk, phase: X.phase, hp: X.hp, air: X.air, shield: X.shield, proc: !!X.qs[X.i].proc, picked: X.picked, done: X.done, won: X.won }; });
        const right = () => p.evaluate(() => { const X = AA.games.bossFight(), q = X.qs[X.i], tr = X.turns[X.i];
          if (q.proc) { tr.cards.filter(c => !c.x).sort((a, b2) => a.g - b2.g).forEach(c => { const e = document.querySelector(`.bx-st[data-k="${c.k}"]`); if (e && !e.disabled) e.click(); }); return; }
          const e = [...document.querySelectorAll(".bt-c")].find(x => +x.dataset.ci === q.a); e && e.click(); });
        const nextT = async () => { await p.waitForSelector("#btNext", { timeout: 4000 }).catch(() => {}); if (await p.$("#btNext")) await p.click("#btNext"); };
        if (await p.$("#btDoubt")) { await p.click("#btDoubt"); ok(await p.evaluate(() => AA.games.bossFight().doubt === true), "boss : « Je doute » s’active sans toucher au chrono"); await p.click("#btDoubt"); }
        ok((await F()).atk === "bite" && !!(await p.$(".bx-timer")) && !!(await p.$("#bxLamp")) && !!(await p.$("#bxOcto")), "boss : chrono, lampe et octopus");
        /* Temps écoulé : attaque encaissée, air perdu. */
        await p.evaluate(() => { const X = AA.games.bossFight(); X.grace = 0; X.left = 150; });
        await p.waitForFunction(() => AA.games.bossFight().picked === -2, null, { timeout: 4000 });
        ok((await F()).air < 190 && /Trop lent/.test(await p.textContent("#btFb")), "boss : temps écoulé = attaque encaissée (air perdu)");
        await nextT();
        /* Octopus : +air une seule fois. */
        const a0 = (await F()).air; await p.click("#bxOcto"); const a1 = (await F()).air;
        ok(a1 > a0 && await p.evaluate(() => document.querySelector("#bxOcto").disabled), "boss : octopus du binôme, une seule fois");
        /* Jusqu'à la phase 2 : carapace. */
        for (let i = 0; i < 20 && (await F()).phase < 2; i++) { await right(); await nextT(); }
        let f = await F(); ok(f.phase === 2 && f.shield === 2 && await p.evaluate(() => !document.querySelector("#bxShield").hidden), "boss : phase 2 avec carapace");
        const hpS = f.hp; await right(); await p.waitForTimeout(100); f = await F();
        ok(f.hp === hpS && f.shield <= 1, "boss : la carapace encaisse d’abord les coups");
        await nextT();
        /* 2.23 · Eau trouble (remplace le mirage, qui aidait) : réponses cachées, découvertes une à une au hasard. */
        const mk = () => p.evaluate(() => { const X = AA.games.bossFight(), tr = X.turns[X.i]; tr.atk = "trouble"; tr.mud = AA.u.shuffle(tr.ord.slice()); tr.at = tr.mud.map((_, k) => .14 + k * .36 / Math.max(1, tr.mud.length - 1)); tr.clear = []; tr.off = null; X.grace = 999999; X.left = tr.time; document.querySelector("#bxCh").innerHTML = ""; });
        for (let i = 0; i < 4 && (await F()).proc; i++) { await right(); await nextT(); }
        await mk(); await p.evaluate(() => AA.router.refresh()); await p.waitForSelector(".bt-c.bx-mud");
        ok(await p.evaluate(() => { const X = AA.games.bossFight(), n = document.querySelectorAll(".bt-c").length; return n > 1 && document.querySelectorAll(".bt-c.bx-mud").length === n && !document.querySelector(".bx-lure") && /trouble/i.test(document.querySelector(".bx-atk").textContent + X.turns[X.i].atk); }), "boss : eau trouble, toutes les réponses cachées au départ, aucune mise en avant");
        await p.evaluate(() => { const X = AA.games.bossFight(), tr = X.turns[X.i]; X.grace = 0; X.left = Math.round(tr.time * .84); });
        await p.waitForFunction(() => document.querySelectorAll(".bt-c.bx-mud").length === document.querySelectorAll(".bt-c").length - 1, null, { timeout: 3000 });
        ok(await p.evaluate(() => { const tr = AA.games.bossFight().turns[AA.games.bossFight().i], b = document.querySelector(".bt-c:not(.bx-mud)"); return +b.dataset.ci === tr.mud[0]; }), "boss : eau trouble, les réponses se découvrent dans l’ordre tiré au hasard");
        const blindCi = await p.evaluate(() => { const X = AA.games.bossFight(), q = X.qs[X.i]; X.grace = 999999; const h = [...document.querySelectorAll(".bt-c.bx-mud")].map(b => +b.dataset.ci), w = h.find(c => c !== q.a); return w == null ? -9 : w; });
        if (blindCi >= 0) {
          const air0 = (await F()).air; await p.click(`.bt-c[data-ci="${blindCi}"]`); await p.waitForTimeout(50);
          ok(air0 - (await F()).air >= 59 && /aveugle/.test(await p.textContent("#btFb")) && !(await p.$(".bt-c.bx-mud")), "boss : eau trouble, répondre faux à l’aveugle double les dégâts, puis tout se découvre");
          await nextT();
        }
        /* Attendre d'y voir clair : bonne réponse = « sang-froid ». */
        for (let i = 0; i < 4 && (await F()).proc; i++) { await right(); await nextT(); }
        await mk(); await p.evaluate(() => AA.router.refresh()); await p.waitForSelector(".bt-c.bx-mud");
        await p.evaluate(() => { const X = AA.games.bossFight(), tr = X.turns[X.i]; X.grace = 0; X.left = Math.round(tr.time * .45); });
        await p.waitForFunction(() => !document.querySelector(".bt-c.bx-mud"), null, { timeout: 3000 });
        await right(); await p.waitForSelector("#btFb .callout");
        ok(/Sang-froid|Carapace|carapace/.test(await p.textContent("#btFb")) && await p.evaluate(() => AA.games.bossFight().st.dodged >= 1), "boss : eau trouble, attendre d’y voir clair puis répondre juste");
        await nextT();
        /* Jusqu'à la victoire (procédures et calculs compris). */
        for (let i = 0; i < 40 && !(await p.$(".bt-res")); i++) { if ((await F() || {}).done) break; await right(); await nextT(); }
        await p.waitForSelector(".bt-res.won", { timeout: 6000 }).catch(() => {});
        ok(!!(await p.$(".bt-res.won .bx-rank")) && !!(await p.$(".bx-stat-grid")) && await p.evaluate(() => AA.S.boss.n2.won && !!AA.S.boss.n2.rank), "boss : victoire, rang et statistiques enregistrés");
        /* Défaite : manomètre à zéro. */
        await p.click("#btAgain"); await p.waitForSelector("#bxMano");
        await p.evaluate(() => { const X = AA.games.bossFight(); X.air = 0.05; X.grace = 0; });
        await p.waitForSelector(".bt-res.lost", { timeout: 8000 }).catch(() => {});
        ok(!!(await p.$(".bt-res.lost")) && /zéro|air/i.test(await p.textContent(".bt-res.lost")), "boss : air épuisé = défaite expliquée");
        await ctx.close(); }
    }],
    ["Boss sur téléphone : scène visible et cinématique (2.54)", async () => {
      for (const [w, h] of [[360, 640], [390, 844], [412, 915], [320, 568], [844, 390]]) {
        const { ctx, p } = await newPage(b, w, h, true); await ctx.addInitScript(() => { window.AA_CINE = 1; }); await p.goto(URL); await seed(p);
        await p.evaluate(() => { const S = AA.S; S.unlockAll = true; AA.content.inWorld("n2").forEach(m => { S.read[m.id] = { e: AA.u.today(), x: 1 }; }); S.story["boss-n2"] = { done: AA.u.today(), node: "q1" }; AA.store.save(true); });
        await p.goto(URL + "#/boss/n2"); await p.waitForSelector("#btGo"); await p.click("#btGo"); await p.waitForSelector("#bxMano");
        await p.evaluate(() => { AA.games.bossFight().grace = 1e9; });
        const vis = () => p.evaluate(() => { const a = document.querySelector("#btA").getBoundingClientRect(); return a.top >= -1 && a.bottom > 60 && a.top < innerHeight / 2 && a.bottom <= innerHeight; });
        ok(await vis(), `${w}x${h} : la scène du boss est visible pendant la question`);
        await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await p.waitForTimeout(200);
        ok(await vis(), `${w}x${h} : et le reste en bas de page (scène collée)`);
        ok(await p.evaluate(() => { const c = document.querySelector(".bt-c"), a = document.querySelector("#btA").getBoundingClientRect(); return !!c && c.getBoundingClientRect().bottom > a.bottom; }), `${w}x${h} : les réponses restent accessibles sous la scène`);
        await p.evaluate(() => { const X = AA.games.bossFight(), q = X.qs[X.i]; [...document.querySelectorAll(".bt-c")].find(x => +x.dataset.ci === q.a)?.click(); });
        const cine = await p.waitForFunction(() => document.querySelector("#btA.bx-cine"), null, { timeout: 900 }).then(() => true, () => false);
        const full = h >= 560 && h > w * 0.9;
        ok(cine === full, `${w}x${h} : cinématique ${full ? "lancée" : "sautée (écran trop petit)"}`);
        if (cine) { ok(await p.evaluate(() => { const r = document.querySelector("#btA").getBoundingClientRect(); return r.width >= innerWidth - 1 && r.height >= innerHeight - 1; }), `${w}x${h} : cinématique plein écran`);
          await p.mouse.click(Math.round(w / 2), Math.round(h / 2));
          ok(await p.waitForFunction(() => !document.querySelector(".bx-cine") && !document.querySelector(".bx-cine-ph"), null, { timeout: 1000 }).then(() => true, () => false), `${w}x${h} : un toucher ferme la cinématique`); }
        ok(await p.waitForSelector("#btNext", { timeout: 3000 }).then(() => true, () => false), `${w}x${h} : « Suivant » disponible après la cinématique`);
        await ctx.close(); }
      { const { ctx, p } = await newPage(b, 390, 844, true); await ctx.addInitScript(() => { window.AA_CINE = 1; }); await p.goto(URL); await seed(p); await p.emulateMedia({ reducedMotion: "reduce" });
        await p.evaluate(() => { const S = AA.S; S.unlockAll = true; AA.content.inWorld("n2").forEach(m => { S.read[m.id] = { e: AA.u.today(), x: 1 }; }); S.story["boss-n2"] = { done: AA.u.today(), node: "q1" }; AA.store.save(true); document.documentElement.classList.add("reduce-motion"); });
        await p.goto(URL + "#/boss/n2"); await p.waitForSelector("#btGo"); await p.click("#btGo"); await p.waitForSelector("#bxMano");
        await p.evaluate(() => { const X = AA.games.bossFight(); X.grace = 1e9; const q = X.qs[X.i]; [...document.querySelectorAll(".bt-c")].find(x => +x.dataset.ci === q.a)?.click(); });
        await p.waitForSelector("#btNext", { timeout: 3000 });
        ok(!(await p.$(".bx-cine")), "réduire les animations : pas de cinématique, le combat reste jouable");
        await ctx.close(); }
    }],
    ["Combats et aventures épiques (2.10)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p);
        await p.evaluate(() => { AA.S.unlockAll = false; delete AA.S.story["boss-n2"]; AA.store.save(true); });
        /* 2.11 : rien n'est ouvert tant que tous les thèmes du niveau ne sont pas bouclés. */
        await p.goto(URL + "#/story/boss-n2"); await p.waitForTimeout(400);
        ok(await p.evaluate(() => !!document.querySelector(".pq-lock") && document.querySelectorAll(".pq-it").length === AA.content.inWorld("n2").length && !document.querySelector(".story-choices")), "aventure du boss verrouillée : la page liste chaque thème à boucler");
        await p.goto(URL + "#/boss/n2"); await p.waitForTimeout(400);
        ok(await p.evaluate(() => !!document.querySelector(".pq-bosslock") && !document.querySelector("#btGo") && !document.querySelector(".bt-quest")), "boss : verrou « niveau pas bouclé » avant même l’aventure");
        await p.goto(URL + "#/home"); await p.waitForTimeout(400);
        ok(await p.evaluate(() => !document.querySelector("#epadv.boss") && !document.querySelector(".tu-then")), "accueil : pas de quête du boss verrouillée ni de rubrique « Ensuite »");
        await p.goto(URL + "#/story"); await p.waitForTimeout(400); await p.evaluate(() => document.querySelector("[data-s='boss-n2']").click()); await p.waitForTimeout(400);
        ok(await p.evaluate(() => location.hash === "#/story/boss-n2" && !!document.querySelector(".pq-lock")), "liste des aventures : la quête verrouillée mène à ce qu’il reste");
        /* Tout sauf un gardien : toujours fermé. Puis tout. */
        await p.evaluate(() => { const S = AA.S, l = AA.content.inWorld("n2"); S.minis = S.minis || {}; l.forEach((m, i) => { S.read[m.id] = { e: AA.u.today(), x: 1 }; S.themes[m.id] = { best: 80, tries: 1 }; if (i) S.minis[m.id] = { won: 1, best: 80 }; }); AA.store.save(true); });
        ok(await p.evaluate(() => AA.game.prepLeft("n2").length === 1 && !AA.game.prepOk("n2")), "un seul gardien manquant suffit à garder l’aventure fermée");
        await p.evaluate(() => { const m = AA.content.inWorld("n2")[0]; AA.S.minis[m.id] = { won: 1, best: 80 }; AA.store.save(true); });
        await p.goto(URL + "#/home"); await p.waitForTimeout(400);
        ok(!!(await p.$("#epadv a[href='#/story/boss-n2']")), "accueil : l’aventure du boss est proposée");
        await p.goto(URL + "#/boss/n2"); await p.waitForTimeout(400);
        ok(await p.evaluate(() => !AA.game.bossOpen("n2") && !!document.querySelector(".ep-lock") && !document.querySelector("#btGo") && !!document.querySelector("a[href='#/story/boss-n2']")), "boss verrouillé tant que son aventure n’est pas vécue");
        await p.goto(URL + "#/story/boss-n2"); await p.waitForSelector("#awGo"); await p.click("#awGo"); await p.waitForSelector(".story-scene");
        ok(!!(await p.$(".ep-chap")) && !!(await p.$(".dir[data-who*=',']")), "aventure : phase annoncée et toute la palanquée en scène");
        await p.goto(URL + "#/jeux/n2"); await p.waitForTimeout(400);
        ok(!!(await p.$(".ep-advs")) && !!(await p.$(".ep-advlist a[href^='#/story/']")), "jeux : les aventures sont listées");
        await p.evaluate(() => { AA.S.story["boss-n2"] = { done: AA.u.today(), node: "q1" }; AA.store.save(true); });
        await p.goto(URL + "#/boss/n2"); await p.waitForTimeout(400);
        ok(await p.evaluate(() => AA.game.bossOpen("n2") && !document.querySelector(".ep-lock")), "boss ouvert une fois l’aventure terminée");
        await p.click("#btGo"); await p.waitForTimeout(500);
        ok(!!(await p.$(".ep-cine")) && !!(await p.$(".bt-hp")) && !(await p.$(".ep-hp")), "combat : entrée du boss, vies en segments, pas de 2e barre");
        const wrong = () => p.evaluate(() => { const B = AA.games.battle(); if (!B) return false; const q = AA.games.qs()[B.i]; const x = [...document.querySelectorAll(".bt-c")].find(e => +e.dataset.ci !== q.a); x && x.click(); return !!x; });
        const right = () => p.evaluate(() => { const B = AA.games.battle(); if (!B) return false; const q = AA.games.qs()[B.i]; const x = [...document.querySelectorAll(".bt-c")].find(e => +e.dataset.ci === q.a); x && x.click(); return !!x; });
        await wrong(); await p.waitForTimeout(300);
        ok(await p.evaluate(() => !!document.querySelector("#btFb .callout.warn b") && /−\d+ (bar|%)/.test(document.querySelector("#btFb").textContent) && !document.querySelector(".ep-atk,.bx-tele,.bx-fx")), "combat : riposte nommée et chiffrée dans la correction, sans bandeau en double");
        /* « Suivant » pressé avant l’impact : le coup compte. */
        await p.click("#btNext"); await p.waitForTimeout(200); const hp0 = await p.evaluate(() => AA.games.battle().hp);
        await right(); await p.waitForTimeout(80); await p.click("#btNext"); await p.waitForTimeout(150);
        ok(await p.evaluate(h => AA.games.battle().hp === h - 1, hp0), "combat : un coup compte même si l’on passe vite à la suite");
        for (let i = 0; i < 40 && !(await p.$(".bt-res")); i++) { if (await p.$("#btNext")) await p.click("#btNext", { timeout: 3000 }).catch(() => {}); await p.waitForTimeout(120); await right(); await p.waitForTimeout(520); }
        ok(!!(await p.$(".bt-res.won")) && !!(await p.$(".ep-res.win")), "combat : victoire mise en scène");
        await p.evaluate(() => { AA.S.unlockAll = true; AA.store.save(true); }); await p.goto(URL + "#/gardien/pression"); await p.waitForTimeout(400); await p.click("#btGo"); await p.waitForTimeout(500);
        ok(!!(await p.$(".ep-cine")) && !!(await p.$(".bt-hp")) && !(await p.$(".ep-hp")), "gardien : entrée, vies en segments, pas de 2e barre");
        /* 2.72+ : « Je doute » dans le gardien : réponse juste cochée comme doute = révisée, bouton retiré après la réponse. */
        ok(!!(await p.$("#btDoubt")) && !!(await p.$("#btDk")), "gardien : « Je doute » à côté de « Je ne sais pas »");
        await p.click("#btDoubt"); ok(await p.evaluate(() => document.querySelector("#btDoubt").getAttribute("aria-pressed") === "true"), "gardien : « Je doute » s’active");
        const dq = await p.evaluate(() => { const B = AA.games.battle(), q = AA.games.qs()[B.i]; const e = [...document.querySelectorAll(".bt-c")].find(x => +x.dataset.ci === q.a); e.click(); return q.id; });
        await p.waitForTimeout(200);
        ok(await p.evaluate(id => !!AA.S.doubt[id] && !document.querySelector("#btDoubt"), dq), "gardien : bonne réponse + doute = question dans « Je doute », bouton retiré");
        await ctx.close(); }
    }],
    ["Aventures wahou (2.14)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p);
        const errs = []; p.on("pageerror", e => errs.push(e.message));
        await p.evaluate(() => { AA.S.unlockAll = true; AA.S.profile.awMode = "explo"; AA.store.save(true); location.hash = "#/story/n2-moines"; });
        await p.waitForSelector("#awGo");
        ok(await p.evaluate(() => !!document.querySelector(".aw-brief .aw-stage .aw-plan") && document.querySelectorAll(".aw-mode").length === 2 && document.querySelectorAll(".aw-brief .aw-ph li").length >= 4 && !document.querySelector(".st-choice")), "briefing : profil prévu, phases, 2 modes, pas encore de choix");
        await p.click("#awGo"); await p.waitForSelector("#awCalc");
        ok(await p.evaluate(() => !!document.querySelector(".story-scene .dir .dir-acts") && !!document.querySelector(".aw-air b") && document.querySelector(".aw-sec b").textContent === "100" && !!document.querySelector(".aw-ph li.cur") && !document.querySelector(".aw-clock")), "scène : mise en scène, plongeurs, manomètre, sécurité 100, phase en cours, pas de chrono en Exploration");
        /* calcul faux : explication, réponse donnée, sécurité −10 */
        await p.fill("#awNum", "45"); await p.click("#awCalcGo"); await p.waitForSelector("#stnext");
        ok(await p.evaluate(() => /30/.test(document.querySelector(".feedback h4").textContent) && AA.ctx.story.sec === 90 && AA.ctx.story.score === 0 && AA.ctx.story.made === 1), "calcul faux : bonne réponse et explication, sécurité 90");
        await p.click("#stnext"); await p.waitForSelector(".st-choice");
        /* ordre des réponses mélangé mais stable : le bon choix n'est pas toujours au même endroit */
        const pos = await p.evaluate(() => { const st = AA.content.storyById["n2-moines"]; return Object.keys(st.nodes).filter(id => st.nodes[id].choices).map(id => 1); });
        ok(pos.length > 5, "aventure : scènes à choix");
        const play = async (bad) => { for (let k = 0; k < 40; k++) {
            const st = await p.evaluate(() => { const c = AA.ctx.story; if (!c) return { end: 1 }; const n = AA.content.storyById[c.id].nodes[c.node]; return { end: !!n.end || !!c.ko, node: c.node, calc: n.calc ? String(n.calc.a).replace(".", ",") : null, gi: n.choices ? n.choices.findIndex(x => x.ok) : -1 }; });
            if (st.end) return st; if (st.calc != null) { await p.fill("#awNum", bad && bad.includes(st.node) ? "999" : st.calc); await p.click("#awCalcGo"); }
            else { if (bad && bad.includes(st.node)) { const bi = await p.evaluate(() => { const c = AA.ctx.story, n = AA.content.storyById[c.id].nodes[c.node]; return n.choices.findIndex(x => !x.ok && !x.go); }); if (bi >= 0) { await p.click(`.st-choice[data-i="${bi}"]`); await p.waitForTimeout(60); } }
              if (!(await p.evaluate(() => !!(AA.ctx.story && AA.ctx.story.ko)))) await p.click(`.st-choice[data-i="${st.gi}"]`); }
            await p.waitForSelector("#stnext, .aw-ko", { timeout: 4000 }).catch(() => {}); const nx = await p.$("#stnext"); if (nx) await nx.click(); else await p.waitForTimeout(1500);
            await p.waitForTimeout(80); } };
        await play(["m6"]); await p.waitForSelector(".aw-end");
        const d = await p.evaluate(() => ({ errs: document.querySelectorAll(".aw-errs li").length, marks: document.querySelectorAll(".aw-deb .aw-mk.bad").length, plan: !!document.querySelector(".aw-deb .aw-plan"), real: !!document.querySelector(".aw-deb .aw-real"), medal: !!document.querySelector(".aw-medal.tq-ok"), ex: !!document.querySelector("#awEx"), rec: AA.S.story["n2-moines"] }));
        ok(d.errs === 2 && d.marks === 2 && d.plan && d.real, "débrief : profil prévu et réel, 2 erreurs numérotées et expliquées");
        ok(d.medal && d.ex && d.rec.done && !d.rec.trail, "fin : rang « Réussi », bouton Rejouer en Expert, partie nettoyée");
        await p.evaluate(() => { location.hash = "#/story"; }); await p.waitForSelector(".story-card.tq");
        ok(await p.evaluate(() => document.querySelector('[data-s="n2-moines"]').classList.contains("tq-ok") && !!document.querySelector(".aw-key .tq-key")), "liste : carte colorée selon le meilleur résultat, légende");
        /* Expert : chrono, 3 vies ; trois erreurs = plongée interrompue */
        await p.evaluate(() => { location.hash = "#/story/n2-moines"; }); await p.waitForSelector(".aw-end #awEx").catch(() => {});
        await p.evaluate(() => { AA.ctx.story = null; AA.S.profile.awMode = "expert"; AA.store.save(true); AA.router.refresh(); }); await p.waitForSelector("#awGo"); await p.click("#awGo"); await p.waitForSelector("#awCalc");
        ok(await p.evaluate(() => !!document.querySelector(".aw-clock #awClock") && document.querySelectorAll(".aw-lives i.on").length === 3 && !document.querySelector(".aw-hint")), "Expert : chrono, 3 vies, pas de coup de pouce");
        /* temps écoulé simulé */
        await p.evaluate(() => { const c = AA.ctx.story; c.dl[c.node] = Date.now() - 1; }); await p.waitForSelector(".aw-to");
        ok(await p.evaluate(() => AA.ctx.story.lives === 2 && AA.ctx.story.missed.m1), "Expert : temps écoulé = une vie perdue");
        await p.fill("#awNum", "30"); await p.click("#awCalcGo"); await p.waitForSelector("#stnext"); await p.click("#stnext"); await p.waitForSelector(".st-choice");
        await play(["m2", "m3"]); await p.waitForSelector(".aw-ko", { timeout: 5000 }).catch(() => {});
        ok(await p.evaluate(() => !!document.querySelector(".aw-ko #awAgain") && document.querySelectorAll(".aw-errs li").length === 3 && !AA.S.story["n2-moines"].trail), "Expert : plus de vies, le DP interrompt la plongée, débrief des 3 erreurs");
        /* Légendaire : sans faute en Expert */
        await p.click("#awAgain"); await p.waitForSelector("#awCalc"); await play(); await p.waitForSelector(".aw-end");
        ok(await p.evaluate(() => !!document.querySelector(".aw-medal.tq-legend") && AA.tier.of("story", "n2-moines").r === 5), "Expert sans faute : rang Légendaire");
        /* Conséquence rattrapable et fin ratée, reprise avant l'erreur */
        await p.evaluate(() => { AA.ctx.story = null; AA.S.profile.awMode = "explo"; location.hash = "#/story/boss-n2"; }); await p.waitForSelector("#awGo"); await p.click("#awGo"); await p.waitForSelector(".st-choice");
        ok(await p.evaluate(() => document.querySelector(".dir").dataset.lim === "40"), "quête du boss : limite 40 m");
        await p.evaluate(() => { const c = AA.ctx.story; c.node = "q3"; c.steps = 3; AA.router.refresh(); }); await p.waitForSelector(".st-choice");
        const bi = await p.evaluate(() => AA.content.storyById["boss-n2"].nodes.q3.choices.findIndex(x => x.go === "q3b"));
        await p.click(`.st-choice[data-i="${bi}"]`); await p.waitForSelector("#stnext"); await p.click("#stnext"); await p.waitForSelector(".aw-inc");
        ok(await p.evaluate(() => AA.ctx.story.node === "q3b" && !!document.querySelector(".dir.lim-over") && !!document.querySelector(".dir .dir-cr.boss") && !!document.querySelector(".aw-ph li.inc")), "conséquence : 42 m, gardien tout proche, limite franchie qui clignote, phase Incident");
        await p.setViewportSize({ width: 280, height: 700 }); await p.waitForTimeout(200);
        ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "280 px : scène d’aventure sans débordement");
        ok(!errs.length, "aucune erreur JS (" + errs.slice(0, 2).join(" | ") + ")");
        await ctx.close(); }
    }],
    ["Aventures jeu vidéo (2.15)", async () => {
      { const { ctx, p } = await newPage(b, 320, 700); await p.goto(URL); await seed(p);
        const errs = []; p.on("pageerror", e => errs.push(e.message));
        const pick = async (id, sel) => { await p.waitForSelector(".st-choice"); const i = await p.evaluate(([id, sel]) => { const c = AA.ctx.story, n = AA.content.storyById[c.id].nodes[id || c.node]; return n.choices.findIndex(x => sel === "slip" ? x.slip : x.ok && !x.br); }, [id, sel]); await p.click(`.st-choice[data-i="${i}"]`); await p.waitForSelector("#stnext"); };
        await p.evaluate(() => { AA.S.unlockAll = true; AA.S.profile.awMode = "explo"; AA.store.save(true); location.hash = "#/story/n2-fosse"; });
        await p.waitForSelector("#awGo");
        ok(await p.evaluate(() => !!document.querySelector(".aw-site") && !!document.querySelector(".aw-role li") && !!document.querySelector(".aw-stage.site-fosse .aw-tiles")), "briefing : site (fosse, décor carrelé) et rôle avec responsabilités");
        await p.click("#awGo"); await p.waitForSelector(".aw-talk .aw-bub2");
        ok(await p.evaluate(() => document.querySelectorAll(".story-scene .aw-bub2").length === 2 && document.querySelectorAll(".dir .dir-say").length >= 2 && !!document.querySelector(".dir.x3")), "dialogue : deux bulles, répliques dans la scène");
        await pick(null, "slip");
        ok(await p.evaluate(() => !!document.querySelector(".aw-slip") && !document.querySelector(".feedback.bad") && AA.ctx.story.sec === 100 && !!AA.ctx.story.flags.tired && !!document.querySelector(".aw-talk.reply .aw-bub2.me")), "petite erreur : rien ne se voit, sécurité intacte, réponse du binôme");
        await p.click("#stnext"); await p.waitForSelector("#awCalc"); await p.fill("#awNum", "75"); await p.click("#awCalcGo"); await p.click("#stnext");
        await pick(); await p.click("#stnext"); await pick(); await p.click("#stnext");
        await p.waitForSelector("#awLGo");
        ok(await p.evaluate(() => AA.ctx.story.node === "f5x" && !!document.querySelector(".aw-cause") && AA.ctx.story.sec === 75 && AA.ctx.story.chain.length === 1 && !!document.querySelector(".dir.ev-air, .dir.ev-panic")), "chaîne de conséquences : la scène change, sécurité −25, binôme en panique");
        await p.click("#awLGo"); await p.waitForSelector(".aw-act");
        await p.click('.aw-act[data-k="s1"]'); ok(await p.evaluate(() => AA.story._rs.st.wrong === 1 && /^(2[0-9])$/.test(String(Math.ceil(AA.story._rs.st.left / 1000))) ), "secours : un geste trop tôt coûte 4 s");
        const n = await p.evaluate(() => AA.content.storyById["n2-fosse"].nodes.f5x.rescue.steps.length);
        for (let j = 0; j < n; j++) { await p.click(`.aw-act[data-k="s${j}"]`);
          if (await p.$("#awAsc:not([hidden])")) { await p.waitForTimeout(400); ok(await p.evaluate(() => +document.querySelector("#awAD").textContent.replace(",", ".") > 0), "remontée contrôlée : la profondeur s’affiche"); await p.evaluate(() => AA.story._rs.win()); await p.waitForSelector("#awAsc[hidden]", { state: "attached" }); } }
        await p.waitForSelector(".aw-resfb");
        ok(await p.evaluate(() => !!document.querySelector(".aw-resfb.bad") && document.querySelectorAll(".aw-resfb .cx-live .cx-l").length === 6 && !!document.querySelector(".aw-resfb .cx-l.early") && AA.ctx.story.log.some(x => x.id === "f5x" && !x.ok)), "secours avec une erreur : bilan, bons gestes dans l’ordre");
        await p.click("#stnext"); await pick(); await p.click("#stnext");
        await p.waitForSelector(".aw-end"); await p.waitForTimeout(300);
        ok(await p.evaluate(() => !!document.querySelector(".x3-vic") && !!document.querySelector(".aw-chain .aw-chl") && !!document.querySelector(".aw-slipchip") && !!AA.S.story["n2-fosse"].bp), "fin : victoire cinématique, chaîne expliquée au débrief, meilleur profil gardé");
        await p.waitForFunction(() => !document.querySelector(".x3-vic"), null, { timeout: 6000 });
        /* Événement rare forcé, embranchement de la DP */
        await p.evaluate(() => { AA.awEvChance = 1; AA.ctx.story = null; location.hash = "#/story/n2-derive"; }); await p.waitForSelector("#awGo"); await p.click("#awGo");
        const ev = await p.evaluate(() => AA.ctx.story.ev);
        ok(!!ev && !!ev.at, "événement rare tiré au départ");
        for (let k = 0; k < 12 && !(await p.evaluate(() => AA.ctx.story.node === "__ev")); k++) { const calc = await p.evaluate(() => { const c = AA.ctx.story, n = AA.content.storyById[c.id].nodes[c.node]; return n.calc ? String(n.calc.a).replace(".", ",") : null; });
          if (calc) { await p.fill("#awNum", calc); await p.click("#awCalcGo"); await p.waitForSelector("#stnext"); } else await pick(); await p.click("#stnext"); await p.waitForTimeout(80); }
        ok(await p.evaluate(() => AA.ctx.story.node === "__ev" && !!document.querySelector(".aw-evhead") && !!document.querySelector(".dir.rare") && !!AA.S.awx.ev[AA.ctx.story.ev.id]), "événement rare : scène dorée, ajouté à la collection");
        await pick(); await p.click("#stnext");
        ok(await p.evaluate(e => AA.ctx.story.node === e.at, ev), "après l’événement, la plongée reprend où elle allait");
        await p.evaluate(() => { AA.awEvChance = 0; AA.ctx.story = null; location.hash = "#/story/n2-dp"; }); await p.waitForSelector("#awGo"); await p.click("#awGo");
        await pick(); await p.click("#stnext"); await pick(); await p.click("#stnext"); await p.waitForSelector(".st-choice");
        const bi = await p.evaluate(() => AA.content.storyById["n2-dp"].nodes.p3.choices.findIndex(x => x.br));
        await p.click(`.st-choice[data-i="${bi}"]`); await p.click("#stnext");
        ok(await p.evaluate(() => AA.ctx.story.node === "p4b" && AA.ctx.story.score === 3), "embranchement : l’autre bon choix mène à une autre suite, compté juste");
        await p.evaluate(() => { location.hash = "#/collection"; }); await p.waitForSelector(".x3-comp.big");
        ok(await p.evaluate(() => document.querySelectorAll(".x3-pin").length === AA.content.stories.length && document.querySelectorAll(".x3-sec.on").length >= 1 && document.querySelectorAll(".x3-ev.on").length >= 1 && !!document.querySelector(".x3-med .x3-spark")), "collection : carte, boussole, événement vu, meilleur profil");
        ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "320 px : collection sans débordement");
        await p.evaluate(() => { location.hash = "#/gardien/pression"; }); await p.waitForSelector(".bt-stage");
        ok(await p.evaluate(() => !!document.querySelector(".bt-stage.x3-arena .x3-grid")), "gardien : arène en 3D");
        ok(!errs.length, "aucune erreur JS (" + errs.slice(0, 2).join(" | ") + ")");
        await ctx.close(); }
    }],
    ["Mise en scène des aventures (2.17)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p);
        const errs = []; p.on("pageerror", e => errs.push(e.message));
        await p.evaluate(() => { AA.S.unlockAll = true; AA.S.profile.awMode = "explo"; AA.store.save(true); });
        /* Toutes les scènes : décor connu, personnages connus, victime présente, rendu sans erreur. */
        const bad = await p.evaluate(() => { const Z = /^(deck|quay|beach|poolside|shore|club|surf|shallow|palier|deep|pool)$/, out = [];
          AA.content.stories.forEach(s => Object.entries(s.nodes).forEach(([k, n]) => { if (n.end) return;
            try { const sp = AA.dir.spec(s, k, n, null), add = sp.add || {}, known = x => !!AA.dir.castOf(s).by[x] || !!add[x];
              if (!Z.test(sp.z)) out.push(s.id + "/" + k + " décor " + sp.z);
              sp.who.forEach(x => { if (!known(x)) out.push(s.id + "/" + k + " inconnu " + x); });
              if (sp.ev && sp.ev.who && sp.ev.who !== "me" && sp.ev.k !== "lost" && !sp.who.includes(sp.ev.who) && !(sp.far && sp.far.k === sp.ev.who)) out.push(s.id + "/" + k + " victime absente " + sp.ev.who);
              if (!/class="dir /.test(AA.dir.html(s, k, n, { trail: [], steps: 1 }, { mini: true }))) out.push(s.id + "/" + k + " rendu vide");
            } catch (e) { out.push(s.id + "/" + k + " " + e.message); } }));
          return out; });
        ok(!bad.length, "toutes les scènes ont un décor, des personnages et une victime cohérents (" + bad.slice(0, 3).join(" | ") + ")");
        /* Une scène avec dialogue : tous les plongeurs de l'aventure, répliques dans la scène. */
        const go = (id, node) => p.evaluate(([id, node]) => { AA.ctx.story = { id, node, score: 0, made: 0, missed: {}, decided: {}, fb: null, steps: 2, trail: [{ d: 0 }, { d: 5 }], log: [], mode: "explo", lives: 3, sec: 100, dl: {}, go: true, flags: {}, chain: [], ev: null, cz: {} }; if (location.hash !== "#/story/" + id) location.hash = "#/story/" + id; else AA.router.refresh(); }, [id, node]);
        await go("n2-dp", "p1"); await p.waitForSelector(".story-scene .dir .dir-acts"); await p.waitForTimeout(300);
        ok(await p.evaluate(() => document.querySelectorAll(".dir .dir-tag").length >= 5 && document.querySelectorAll(".dir .dir-say").length >= 1 && !!document.querySelector(".story-scene.has-dir") && !document.querySelector(".story-scene .aw-stage.m-play")), "DP d’un jour : les cinq personnages sur le bateau, répliques en bulles");
        ok(await p.evaluate(() => { const d = document.querySelector(".dir").getBoundingClientRect(); return [...document.querySelectorAll(".dir .dir-say")].every(x => { const r = x.getBoundingClientRect(); return r.left >= d.left - 1 && r.right <= d.right + 1 && r.top >= d.top - 1; }); }), "bulles entières dans le cadre");
        /* Panne d'air : après la bonne réponse, le partage d'air se voit. */
        const air = await p.evaluate(() => { for (const s of AA.content.stories) for (const [k, n] of Object.entries(s.nodes)) { if (!n.choices || n.rescue) continue; const sp = AA.dir.spec(s, k, n, { i: 0, ok: 1 }); const g = n.choices.findIndex(c => c.ok && !c.br); if (sp.ev && sp.ev.k === "air" && sp.ok && sp.ok.k === "share" && g >= 0) return [s.id, k, g]; } return null; });
        ok(!!air, "une scène de panne d’air existe");
        if (air) { await go(air[0], air[1]); await p.waitForSelector(".st-choice");
          ok(await p.evaluate(() => !!document.querySelector(".dir.ev-air.st-q")), "panne d’air : la victime est en scène avant la réponse");
          await p.click(`.st-choice[data-i="${air[2]}"]`); await p.waitForSelector("#stnext"); await p.waitForTimeout(300);
          ok(await p.evaluate(() => !!document.querySelector(".dir.st-ok .dir-hose")), "bonne réponse : on voit l’octopus passer au binôme"); }
        /* Boss : le gardien rôde dans la quête, puis face-à-face à la fin. */
        await go("boss-n2", "q3b"); await p.waitForSelector(".dir"); await p.waitForTimeout(200);
        ok(await p.evaluate(() => !!document.querySelector(".dir .dir-cr.boss") && !!document.querySelector(".dir.lim-over")), "quête du boss : le gardien tout proche quand on dépasse la limite");
        for (const w of [280, 320, 768, 1280]) { await p.setViewportSize({ width: w, height: w > 700 ? 900 : 700 }); await p.waitForTimeout(250);
          ok(await p.evaluate(() => { const d = document.querySelector(".dir"), sv = d && d.querySelector("svg"); return document.documentElement.scrollWidth <= innerWidth + 1 && !!sv && Math.abs(sv.getBoundingClientRect().width - d.getBoundingClientRect().width) < 3; }), w + " px : scène à pleine largeur, sans débordement"); }
        await p.evaluate(() => { const s = AA.content.storyById["boss-n2"], e = Object.keys(s.nodes).find(k => s.nodes[k].end && !s.nodes[k].bad && !/bad/.test(k)); AA.ctx.story.node = e; AA.router.refresh(); }); await p.waitForTimeout(400);
        ok(await p.evaluate(() => !!document.querySelector(".story-end .dir.end .dir-cr.boss")), "fin de quête : face-à-face avec le gardien");
        ok(!errs.length, "aucune erreur JS (" + errs.slice(0, 2).join(" | ") + ")");
        await ctx.close(); }
    }],
    ["Briefing, successives, défis, club (1.9)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p); await p.reload(); await ready(p); await p.waitForTimeout(200);
        ok(await p.evaluate(() => AA.content.computer.length >= 19 && AA.content.qById["pc-" + (AA.content.computer.length - 1)]), "mode ordinateur : nouveaux cas ajoutés à la fin");
        await p.goto(URL + "#/brief"); await p.waitForTimeout(250); await p.click('.tile[data-t="gp"]'); ok(await p.waitForSelector(".br-card .br-facts", { state: "attached", timeout: 5000 }).then(() => true, () => false) && (await p.$$(".br-it")).length >= 12, "briefing : plongée tirée au hasard et liste à trier");
        const idx = await p.evaluate(() => AA.ctx.brief.items.map((x, i) => x.ok ? i : -1).filter(i => i >= 0));
        for (const i of idx) await p.click(`.br-it[data-i="${i}"]`);
        await p.click("#brv"); ok(await p.waitForSelector(".br-it.res.good", { state: "attached", timeout: 5000 }).then(() => true, () => false) && !(await p.$(".br-it.res.wrong")), "briefing : correction du contenu"); await p.click("#brn"); await p.waitForTimeout(150);
        for (let i = 0; i < 6; i++) { await p.click(`[data-p="${i}"]`); await p.waitForTimeout(60); }
        await p.click("#brv"); await p.waitForTimeout(120); ok((await p.$$(".cx-ord .cx-r.ok")).length === 6, "briefing : ordre des parties vérifié"); await p.click("#brn"); await p.waitForTimeout(150);
        for (let i = 0; i < 8 && !(await p.$(".result")); i++) { const a = await p.evaluate(() => AA.ctx.brief.qs[AA.ctx.brief.qi].a); await p.click(`.opt[data-k="${a}"]`); await p.waitForTimeout(80); await p.click("#brn"); await p.waitForTimeout(100); }
        ok(await p.$(".result") && await p.$(".br-model .br-step") && await p.evaluate(() => AA.S.v19.brief === 1 && AA.v19.week().c.brief === 1), "briefing : réussi, briefing modèle, compté pour les défis");
        await p.goto(URL + "#/succ"); await p.waitForTimeout(250); await p.click('.tile[data-t="go"]'); ok(await p.waitForSelector(".su-case .su-svg", { state: "attached", timeout: 5000 }).then(() => true, () => false), "successives : cas illustré (profil des deux plongées)");
        for (let i = 0; i < 12 && !(await p.$(".result")); i++) { const a = await p.evaluate(() => AA.ctx.succ.steps[AA.ctx.succ.i].a); await p.click(`.opt[data-k="${a}"]`); await p.waitForTimeout(80); await p.click("#sun"); await p.waitForTimeout(100); }
        ok(await p.evaluate(() => AA.S.v19.succ === 1), "successives : cas résolu sans faute");
        await p.goto(URL + "#/quests"); await p.waitForTimeout(300); ok(await p.evaluate(() => AA.router.name === "quests" && !!document.querySelector(".wk-full")), "jeux de retour : quêtes, défis de la semaine");
        await p.goto(URL + "#/aquarium"); await p.waitForTimeout(300); ok(await p.evaluate(() => AA.router.name === "aquarium" && AA.content.creatures.length > 10), "jeux de retour : aquarium");
        await p.goto(URL + "#/story"); await p.waitForTimeout(300); ok(await p.evaluate(() => AA.router.name === "story" && document.querySelectorAll(".story-card").length > 0), "jeux de retour : aventures");
        await p.goto(URL + "#/jeux"); ok(await p.waitForSelector(".gx-day", { state: "attached", timeout: 5000 }).then(() => true, () => false) && !(await p.$('#view a[href="#/aquarium"]')) && await p.$('a[href="#/story"]'), "espace Jeux : quotidien et aventures, sans l’aquarium");
        await p.goto(URL + "#/profile"); ok(await p.waitForSelector('.aq3[href="#/aquarium"]', { state: "attached", timeout: 5000 }).then(() => true, () => false), "profil : l’aquarium est rangé dans la collection");
        await p.goto(URL + "#/aquarium"); ok(await p.waitForSelector('.pagehead a.closebtn[href="#/profile"]', { state: "attached", timeout: 5000 }).then(() => true, () => false), "aquarium : retour vers le profil");
        await p.goto(URL + "#/home"); ok(await p.waitForSelector(".gx-home", { state: "attached", timeout: 5000 }).then(() => true, () => false) && !(await p.$(".wk-card")), "accueil calme : une seule petite carte Jeux");
        ok(await p.evaluate(() => { const c = document.querySelector(".gx-home"); return !!c && c.getAttribute("href") === "#/quests"; }), "accueil : « Quêtes du jour » ouvre directement l’écran Quêtes");
        await p.click(".gx-home"); await p.waitForFunction(() => AA.router.name === "quests", null, { timeout: 5000 });
        ok(await p.evaluate(() => document.querySelector(".pagehead a.closebtn").getAttribute("href") === "#/home"), "Quêtes ouvertes depuis l’accueil : le retour mène à l’accueil");
        await p.goto(URL + "#/jeux"); await p.waitForSelector(".g29-tiles", { state: "attached", timeout: 5000 }); await p.evaluate(() => { location.hash = "#/quests"; }); await p.waitForFunction(() => AA.router.name === "quests", null, { timeout: 5000 });
        ok(await p.evaluate(() => document.querySelector(".pagehead a.closebtn").getAttribute("href") === "#/jeux"), "Quêtes ouvertes depuis Jeux : le retour mène à Jeux");
        /* Retour à l'écran d'origine après une série (2.49.0) */
        { const finish = async () => { for (let i = 0; i < 12 && !(await p.$(".result")); i++) { const a = await p.evaluate(() => { const it = AA.ctx.items[AA.ctx.idx]; return it ? it.q.a : 0; }); /* clic dans la page : l’écran peut être redessiné entre la recherche et le clic. */ await p.evaluate(x => { const c = document.querySelector(`.choice[data-ci="${x}"]`); if (c) c.click(); }, a); await p.waitForTimeout(60); await p.evaluate(() => { const n = document.querySelector("#nextq"); if (n) n.click(); }); await p.waitForTimeout(60); } };
          const run = async (from, label) => {
            await p.goto(URL + "#/" + from); await p.waitForTimeout(250);
            await p.evaluate(() => { const qs = AA.content.questions.filter(q => !q.gen && !q.steps && q.c && q.c.length >= 3).slice(0, 3); AA.quiz.start("errors", qs, { title: "t", back: "home" }); });
            await p.waitForFunction(() => AA.router.name === "quiz" && AA.ctx && AA.ctx.items, null, { timeout: 4000 });
            ok(await p.evaluate(f => AA.ctx.back === f, from), label + " : l’origine est mémorisée au lancement");
            await finish();
            ok(await p.evaluate(f => { const a = [...document.querySelectorAll(".result a.btn.ghost")].pop(); return !!a && a.getAttribute("href") === "#/" + f; }, from), label + " : « Continuer » revient à l’écran d’origine");
            ok(await p.evaluate(() => { const b = document.getElementById("again"); b.click(); return true; }) && await p.waitForFunction(f => AA.ctx && AA.ctx.back === f, from, { timeout: 4000 }).then(() => true, () => false), label + " : « Rejouer » garde l’origine"); await finish(); };
          await run("progres", "Progrès"); await run("train", "Entraîner"); await run("home", "Accueil"); await run("quests", "Quêtes"); }
        { const sid = await p.evaluate(() => (AA.content.stories || AA.content.adventures || [])[0].id), go = async h => { await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(450); };
          await go("#/quests"); await go("#/story/" + sid); await p.click('#view .pagehead a.closebtn'); await p.waitForTimeout(400);
          ok(await p.evaluate(() => AA.router.name === "quests"), "aventure ouverte depuis les Quêtes : la flèche retour revient aux Quêtes");
          await go("#/progres"); await go("#/boss/" + await p.evaluate(() => AA.game.goalWorld()));
          ok(await p.evaluate(() => !!document.querySelector('a.btn.ghost[href="#/progres"]')), "boss ouvert depuis Progrès : « Fuir » revient à Progrès"); }
        { const go = async h => { await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(450); };
          for (const [from, to, label] of [["progres", "diagnostic", "Progrès → Diagnostic"], ["home", "diagnostic", "Accueil → Diagnostic"], ["quests", "calc", "Quêtes → Calculatrice"], ["jeux", "sim", "Jeux → Simulateur d’air"], ["train", "reviser", "Entraîner → Réviser"], ["progres", "mistakes", "Progrès → Pièges à éviter"]]) {
            await go("#/" + from); await go("#/" + to); const b = await p.$("#view .pagehead a.closebtn"); if (!b) { ok(false, label + " : flèche retour introuvable"); continue; }
            await b.click(); await p.waitForTimeout(450);
            ok(await p.evaluate(f => AA.router.name === f, from), label + " : la flèche retour revient à l’écran d’origine"); } }
        { const lbl = async (r, sel) => { await p.goto(URL + "#/" + r); await p.waitForSelector(sel, { state: "attached", timeout: 5000 }); return p.evaluate(s => document.querySelector(s).textContent, sel); };
          const a = await lbl("train", ".gm-entry"), h = await lbl("home", ".gx-home");
          ok(!/récupérer/i.test(a + h) && !(await p.$(".gx-claim")) && await p.evaluate(() => AA.game.claimable() === 0), "carte Jeux : plus de « récompenses à récupérer » (l’XP est créditée toute seule, 2.38.0)"); }
        await p.evaluate(() => AA.tour.start(0)); ok(await p.waitForSelector(".tour .tour-card", { state: "attached", timeout: 5000 }).then(() => true, () => false) && (await p.$$(".tour-dots button")).length === await p.evaluate(() => AA.tour.STEPS.length), "visite guidée : s’ouvre avec ses étapes");
        const spot0 = await p.evaluate(() => { window.__sp = document.querySelector(".tour-spot"); window.__cd = document.querySelector(".tour-card"); return 1; });
        await p.click('[data-tour="next"]'); await p.waitForFunction(() => AA.S.tour.step === 1 && !document.querySelector(".tour.free") && !document.querySelector(".tour.swap"), null, { timeout: 5000 }).catch(() => {});
        ok(await p.evaluate(() => AA.S.tour.step === 1 && !document.querySelector(".tour.free")), "visite : étape suivante, menu mis en lumière");
        ok(await p.evaluate(() => window.__sp === document.querySelector(".tour-spot") && window.__cd === document.querySelector(".tour-card")), "visite : le spot et la bulle glissent d’une étape à l’autre (mêmes éléments, pas de clignotement)");
        await p.click('[data-tour-go="6"]'); await p.waitForFunction(() => AA.S.tour.step === 6 && !document.querySelector(".tour.swap"), null, { timeout: 5000 }).catch(() => {}); ok(await p.evaluate(() => AA.S.tour.step === 6), "visite : saut direct à une étape");
        for (const w of [320, 360, 390]) {
          await p.setViewportSize({ width: w, height: 700 });
          const bad = [];
          for (let i = 0; i < 10; i++) {
            await p.click('[data-tour-go="' + i + '"]'); await p.waitForFunction(i => AA.S.tour.step === i && !document.querySelector(".tour.swap"), i, { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(550);
            const r = await p.evaluate(() => { const c = document.querySelector(".tour-card").getBoundingClientRect(), k = document.querySelector('[data-tour="skip"]').getBoundingClientRect(); return c.left >= -1 && c.top >= -1 && c.right <= innerWidth + 1 && c.bottom <= innerHeight + 1 && k.width > 0 && k.bottom <= innerHeight && k.right <= innerWidth + 1; });
            if (!r) bad.push(i);
          }
          ok(bad.length === 0, "visite " + w + " px : bulle entière dans l’écran et bouton Passer visible à chaque étape" + (bad.length ? " (étapes " + bad + ")" : ""));
        }
        await p.setViewportSize({ width: 1280, height: 800 });
        await p.click('[data-tour-go="6"]'); await p.waitForTimeout(700); await p.click('[data-tour="skip"]'); await p.waitForTimeout(250); ok(!(await p.$(".tour")) && await p.evaluate(() => AA.S.tour.skip === 1 && AA.S.tour.step === 6), "visite : passer toute la visite, étape gardée");
        await p.goto(URL + "#/profile"); await p.waitForTimeout(300); await p.click('.tile[data-t="tour"]'); await p.waitForTimeout(800);
        ok(await p.evaluate(() => !!document.querySelector(".tour") && document.querySelector(".tour-dots .on") === document.querySelectorAll(".tour-dots button")[6]), "visite : reprise depuis Profil à la bonne étape");
        await p.keyboard.press("Escape"); await p.waitForTimeout(200); ok(!(await p.$(".tour")), "visite : Échap la ferme");
        await p.evaluate(() => { const S = AA.S; S.days = []; for (let i = 8; i >= 0; i--) S.days.push(AA.u.addDays(-i)); S.flCel = 0; AA.store.save(true); AA.ui.hud(); document.querySelectorAll(".toasts,.toast").forEach(x => x.remove()); });
        await p.click('#topbar [data-hud="streak"]'); await p.waitForTimeout(400);
        ok(await p.evaluate(() => { const c = [...document.querySelectorAll(".fl-cal i")], tdy = c.findIndex(x => x.classList.contains("tod")); return c.length === 35 && tdy >= 28 && c[tdy].classList.contains("cur") && c.filter(x => x.classList.contains("cur")).length === 9 && !!document.querySelector(".fl.fl-t3"); }), "série : calendrier lundi→dimanche, aujourd’hui en dernière semaine, flamme du palier");
        ok(await p.waitForSelector(".fl-cel", { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.evaluate(() => AA.S.flCel === 7), "série : palier 7 jours célébré une fois");
        await p.keyboard.press("Escape"); await p.waitForTimeout(300);
        await p.goto(URL + "#/club"); await p.waitForTimeout(250);
        const card = await p.evaluate(() => AA.v19.encode("AAC1", { id: "zz9", n: "Léa", x: 4200, l: 7, wk: AA.v19.isoWeek(), wx: 300, s: 4, e: 14.5, t: Date.now() }));
        await p.fill("#clin", "Voici ma carte : " + card + " à bientôt"); await p.click("#clgo"); await p.waitForTimeout(1200);
        ok((await p.$$(".cl-list li")).length === 2 && /Léa/.test(await p.textContent(".cl-list")), "club : carte de score ajoutée au classement");
        await p.fill("#clin", card.slice(0, 20) + (card[20] === "A" ? "B" : "A") + card.slice(21)); await p.click("#clgo"); await p.waitForTimeout(200);
        ok(/modifié|incomplet/.test(await p.textContent("#clout")), "club : code abîmé refusé avec un message clair");
        await p.click("#clnew"); await p.waitForTimeout(250);
        for (let i = 0; i < 14 && !(await p.$(".result")); i++) { const c = await p.$(".choice:not([disabled])"); if (c) await c.click(); await p.waitForTimeout(70); }
        const code = await p.inputValue(".cl-code textarea"); ok(/^AAD1\./.test(code), "duel à distance : code du défi après la partie");
        const B = await newPage(b, 390, 844); await B.p.goto(URL); await seed(B.p); await B.p.evaluate(() => { AA.S.profile.name = "Lou"; AA.store.save(); });
        await B.p.goto(URL + "#/club/d/" + code); ok(await B.p.waitForSelector(".cl-chal #clplay", { state: "attached", timeout: 5000 }).then(() => true, () => false), "duel à distance : le lien ouvre le défi chez l’ami");
        await B.p.click("#clplay"); await B.p.waitForTimeout(250);
        for (let i = 0; i < 14 && !(await B.p.$(".result")); i++) { const c = await B.p.$(".choice:not([disabled])"); if (c) await c.click(); await B.p.waitForTimeout(70); }
        ok(await B.p.$(".result .cl-vs"), "duel à distance : résultat comparé chez l’ami");
        const reply = await B.p.inputValue(".cl-code textarea"); await B.ctx.close();
        await p.goto(URL + "#/club"); await p.waitForTimeout(250); await p.fill("#clin", reply); await p.click("#clgo"); ok(await p.waitForSelector("#clout .cl-vs", { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.evaluate(() => AA.S.v19.duels.some(d => d.role === "a" && d.opp && d.opp.n === "Lou")), "duel à distance : la réponse donne le résultat chez le lanceur");
        const m = await p.evaluate(() => { const a = AA.S, b = JSON.parse(JSON.stringify(a)); b.savedAt = (a.savedAt || 0) + 5; b.v19.club.members.yy1 = { id: "yy1", n: "Max", x: 10, t: 1 }; b.v19.brief = 0; const r = AA.store.merge(a, b); return r.v19.club.members.zz9 && r.v19.club.members.yy1 && r.v19.brief === 1; });
        ok(m, "fusion de sauvegardes : club et compteurs 1.9 conservés");
        const rz = await p.evaluate(() => { const old = JSON.parse(JSON.stringify(AA.S)); old.xp = 99999; old.savedAt = Date.now() + 9e6; const fresh = Object.assign(AA.store.FRESH(), { resetAt: Date.now(), savedAt: Date.now(), xp: 5 }); const a = AA.store.merge(old, fresh), b = AA.store.merge(fresh, old), c = AA.store.merge(AA.store.FRESH(), AA.store.FRESH()); return a.xp === 5 && b.xp === 5 && !!a.resetAt && !c.resetAt && !Object.keys((a.v19 && a.v19.club && a.v19.club.members) || {}).length; });
        ok(rz, "réinitialisation « Drive compris » : l’ancienne progression ne revient pas par la synchro");
        const rsd = await p.evaluate(() => { const s0 = AA.sync.possible, c0 = AA.sync.clientId; AA.sync.possible = () => true; AA.sync.clientId = () => "test"; AA.resetFlow(); document.querySelector("#rsnext").click(); const ok = !!document.querySelector("#rsdrive"); AA.sync.possible = s0; AA.sync.clientId = c0; document.querySelector(".sheet-wrap [data-no]").click(); return ok; });
        ok(rsd, "réinitialiser : case « effacer aussi le Google Drive » proposée");
        /* 2.39.1 : effacer un Drive vide, hors ligne, ou dont la connexion échoue : toujours une remise à zéro locale, jamais bloqué. */
        const wp = await p.evaluate(async () => {
          const out = {}, s0 = AA.sync.possible, c0 = AA.sync.clientId, f0 = window.fetch, g0 = window.google, on0 = Object.getOwnPropertyDescriptor(Navigator.prototype, "onLine");
          AA.sync.possible = () => true; AA.sync.clientId = () => "test";
          window.google = { accounts: { oauth2: { initTokenClient: () => ({ requestAccessToken() { this.callback({ access_token: "tk", expires_in: 3600 }); } }), revoke() {} } } };
          const calls = []; window.fetch = async (u, o) => { calls.push((o && o.method || "GET") + " " + u); return new Response(JSON.stringify({ files: [] }), { status: 200 }); };
          let n = 0; out.empty = await AA.sync.wipe(async () => { n++; });
          out.emptyReset = n === 1; out.emptyNoWrite = calls.length === 1 && /^GET/.test(calls[0]);
          window.fetch = async () => new Response("", { status: 500 }); n = 0;
          out.http = await AA.sync.wipe(async () => { n++; }); out.httpReset = n === 1; out.httpKind = AA.sync.errKind();
          Object.defineProperty(Navigator.prototype, "onLine", { get: () => false, configurable: true }); n = 0;
          out.off = await AA.sync.wipe(async () => { n++; }); out.offReset = n === 1; out.offKind = AA.sync.errKind();
          if (on0) Object.defineProperty(Navigator.prototype, "onLine", on0); else delete Navigator.prototype.onLine;
          window.google = { accounts: { oauth2: { initTokenClient: () => ({ requestAccessToken() { this.error_callback({ type: "popup_closed" }); } }), revoke() {} } } };
          AA.sync.possible = s0; AA.sync.clientId = c0; window.fetch = f0; window.google = g0;
          return out;
        });
        ok(wp.empty === true && wp.emptyReset && wp.emptyNoWrite, "réinitialiser : effacer un Drive vide réussit, sans rien écrire ni erreur");
        ok(wp.http === false && wp.httpReset && wp.httpKind === "other", "réinitialiser : erreur Drive → remise à zéro locale faite, message générique");
        ok(wp.off === false && wp.offReset && wp.offKind === "network", "réinitialiser : hors ligne → remise à zéro locale faite, message « hors connexion »");
        /* 2.42.4 : un échec de « Connecter » s'affiche sous le bouton avec son code, même sans être relié. */
        const ce = await p.evaluate(async () => {
          const s0 = AA.sync.possible, c0 = AA.sync.clientId, SLold = window.Capacitor, n0 = AA.native;
          AA.native = true; AA.sync.possible = () => true; AA.sync.clientId = () => "test";
          window.Capacitor = { Plugins: { SocialLogin: { initialize: async () => {}, login: async () => { const e = new Error("No credentials available"); e.code = "NO_CREDENTIAL"; throw e; } } } };
          AA.S.profile.onboarded = true; AA.sync.disconnect(); AA.router.go("backup", {}, true); for (let i = 0; i < 30 && !document.querySelector("#don"); i++) await new Promise(r => setTimeout(r, 100));
          document.querySelector("#don").click(); await new Promise(r => setTimeout(r, 600));
          const b = document.querySelector("#driveerr"), out = { shown: !!b, code: !!b && /login: \[NO_CREDENTIAL\] No credentials/.test(b.textContent), kind: AA.sync.errKind() };
          AA.sync.errClear(); AA.sync.possible = s0; AA.sync.clientId = c0; AA.native = n0; window.Capacitor = SLold;
          return out;
        });
        ok(ce.shown && ce.code && ce.kind === "config", "Drive : l’échec de connexion s’affiche avec son code d’erreur");
        /* 2.47.1 : sauvegarde intégrée Android (Auto Backup) mise en avant dans l'appli Play ; Drive replié ; sur le site, Drive comme avant. */
        const ab = await p.evaluate(async () => {
          const n0 = AA.native, out = {}, wait = async f => { for (let i = 0; i < 30 && !f(); i++) await new Promise(r => setTimeout(r, 100)); };
          AA.S.profile.onboarded = true;
          const cap0 = window.Capacitor; window.Capacitor = { Plugins: { DriveAuth: {} } };
          AA.native = true; AA.router.go("backup", {}, true); await wait(() => document.querySelector("#drivebox"));
          out.card = !!document.querySelector("#androidbk"); out.det = !document.querySelector("#drivedet") && !!document.querySelector("#don") && !!(document.querySelector("#drive").compareDocumentPosition(document.querySelector("#androidbk")) & 4); out.sendFile = !!document.querySelector("#sendfile");
          if (cap0) window.Capacitor = cap0; else delete window.Capacitor;
          AA.native = false; AA.router.go("home", {}, true); AA.router.go("backup", {}, true); await wait(() => document.querySelector("#drivebox"));
          out.webCard = !!document.querySelector("#androidbk"); out.webDet = !document.querySelector("#don");
          AA.native = n0; return out;
        });
        /* 2.75 : la synchro n'est plus repliée sur Android (c'est la seule voie vers l'ordinateur). */
        ok(ab.card && ab.det && ab.sendFile && !ab.webCard && !ab.webDet, "Sauvegarde : sur Android, synchro Drive visible en premier + « Sauvegarde intégrée » ; sur le site, Drive seul");
        const man = fs.readFileSync(path.join(ROOT, "android/app/src/main/AndroidManifest.xml"), "utf8"), dxr = fs.readFileSync(path.join(ROOT, "android/app/src/main/res/xml/data_extraction_rules.xml"), "utf8");
        ok(/allowBackup="true"/.test(man) && /dataExtractionRules="@xml\/data_extraction_rules"/.test(man) && /fullBackupContent="@xml\/backup_rules"/.test(man) && /<cloud-backup>[\s\S]*include domain="root" path="app_webview"/.test(dxr), "Android : Auto Backup activé, règles incluant la WebView (progression)");
        /* 2.46.1 : autorisation Drive directe (plugin DriveAuth) : jeton obtenu sans connexion Credential Manager ; un échec garde les deux erreurs. */
        const da = await p.evaluate(async () => {
          const s0 = AA.sync.possible, c0 = AA.sync.clientId, SLold = window.Capacitor, n0 = AA.native, f0 = window.fetch;
          AA.native = true; AA.sync.possible = () => true; AA.sync.clientId = () => "test"; AA.sync.disconnect();
          let sl = 0; const SL = { initialize: async () => {}, login: async () => { sl++; throw new Error("reauth"); } };
          window.fetch = async () => new Response(JSON.stringify({ files: [] }), { status: 200 });
          window.Capacitor = { Plugins: { SocialLogin: SL, DriveAuth: { authorize: async o => ({ accessToken: "tok-" + o.scopes.length + (o.silent ? "s" : "i") }) } } };
          const ok1 = await AA.sync.now(true), out = { ok1, noSL: sl === 0, tok: AA.sync.tokenOk() };
          AA.sync.disconnect();
          window.Capacitor = { Plugins: { SocialLogin: SL, DriveAuth: { authorize: async () => { const e = new Error("boom"); e.code = "10"; throw e; }, authorizeWeb: async () => ({ accessToken: "webtok", expiresIn: "3600" }) } } };
          await AA.sync.now(true); out.web = AA.sync.tokenOk(); AA.sync.disconnect(); window.Capacitor.Plugins.DriveAuth.authorizeWeb = async () => { throw new Error("nope"); };
          await AA.sync.now(true); const e2 = AA.sync.status().err; out.both = /drive: \[10\] boom \| web: nope/.test(e2) && sl === 0;
          AA.sync.disconnect(); AA.sync.possible = s0; AA.sync.clientId = c0; AA.native = n0; window.Capacitor = SLold; window.fetch = f0;
          return out;
        });
        ok(da.ok1 && da.noSL && da.tok && da.web && da.both, "Drive Android : autorisation directe d’abord, ancienne voie en secours, deux erreurs gardées");
        /* 2.42.0 : sauvegarde fiable entre le site (PWA) et l'appli Play : fichier Drive illisible jamais écrasé, copie avant fusion, rien ne se perd, connexion native Android, plus d'invite d'installation dans l'appli. */
        const sv = await p.evaluate(async () => {
          const out = {}, c0 = AA.sync.clientId, f0 = window.fetch, g0 = window.google, nat0 = AA.native, cap0 = window.Capacitor;
          AA.sync.clientId = () => "test"; AA.sync.disconnect();
          window.google = { accounts: { oauth2: { initTokenClient: () => ({ requestAccessToken() { this.callback({ access_token: "tk", expires_in: 3600 }); } }), revoke() {} } } };
          let media = "{oops", calls = [];
          window.fetch = async (u, o) => { const m = (o && o.method) || "GET"; calls.push({ m, u, auth: o && o.headers && o.headers.Authorization, body: o && o.body });
            if (m === "GET" && /alt=media/.test(u)) return new Response(media, { status: 200 });
            if (m === "GET") return new Response(JSON.stringify({ files: [{ id: "f1" }] }), { status: 200 });
            return new Response(JSON.stringify({ id: "f1" }), { status: 200 }); };
          /* 1. fichier du Drive abîmé : on s'arrête, aucune écriture */
          const xp0 = AA.S.xp; out.badOk = await AA.sync.now(true); out.badWrite = calls.some(c => c.m !== "GET"); out.badErr = AA.sync.status().err; out.badKeep = AA.S.xp === xp0;
          /* 2. copie du Drive plus avancée : fusion sans perte + copie de secours « avant synchro » */
          const rem = JSON.parse(AA.store.exportText()); rem.xp = 99990; rem.savedAt = Date.now() + 5000; rem.stats = Object.assign({}, rem.stats, { "zz-test": { n: 9, ok: 9 } }); media = JSON.stringify(rem); calls = [];
          out.mergeOk = await AA.sync.now(true); out.mergeXp = AA.S.xp; out.mergeStat = !!AA.S.stats["zz-test"] && Object.keys(AA.S.stats).length > 3;
          const put = calls.find(c => c.m !== "GET"); out.pushed = !!put && JSON.parse(put.body).xp === 99990;
          out.snap = (await AA.store.snapshots()).some(x => x.kind === "sync");
          /* 3. copie du Drive plus ancienne : la progression locale reste */
          const old = JSON.parse(AA.store.exportText()); old.xp = 10; old.savedAt = 1; old.stats = {}; media = JSON.stringify(old); out.oldOk = await AA.sync.now(true); out.oldKeep = AA.S.xp === 99990 && !!AA.S.stats["zz-test"];
          /* 4. appli Android : connexion native, même fichier, plus d'installation proposée */
          AA.sync.disconnect(); AA.native = true; const log = [];
          window.Capacitor = { Plugins: { SocialLogin: { initialize: async o => log.push(["init", o.google.webClientId]), login: async o => { log.push(["login", o.options.scopes[0]]); return { result: { accessToken: { token: "ntk" }, profile: { email: "x@y.z" } } }; }, refresh: async () => {}, getAuthorizationCode: async () => ({ accessToken: "ntk2" }), logout: async () => {} } } };
          out.natPossible = AA.sync.possible(); calls = []; media = JSON.stringify(rem);
          out.natOk = await AA.sync.now(true); out.natLogin = log.some(l => l[0] === "login" && /drive\.file/.test(l[1])); out.natAuth = calls.length > 0 && calls.every(c => c.auth === "Bearer ntk"); out.natAuto = AA.sync.canAuto();
          out.natKind = AA.pwa.installedKind(); document.body.insertAdjacentHTML("beforeend", '<button id="dlapp"></button>'); AA.pwa.wireSettings(() => {}); out.natBtn = document.querySelector("#dlapp").disabled; document.querySelector("#dlapp").remove();
          AA.sync.disconnect(); AA.native = nat0; if (cap0) window.Capacitor = cap0; else delete window.Capacitor;
          AA.sync.clientId = c0; window.fetch = f0; window.google = g0; return out;
        });
        ok(sv.badOk === false && !sv.badWrite && sv.badErr === "format" && sv.badKeep, "Drive : fichier illisible → jamais écrasé, progression locale intacte");
        ok(sv.mergeOk && sv.mergeXp === 99990 && sv.mergeStat && sv.pushed, "Drive : copie plus avancée → fusion sans perte, résultat renvoyé au Drive");
        ok(sv.snap, "Drive : copie de secours « avant synchro » créée avant la fusion");
        ok(sv.oldOk && sv.oldKeep, "Drive : copie plus ancienne → la progression locale reste");
        ok(sv.natPossible && sv.natOk && sv.natLogin && sv.natAuth && sv.natAuto, "appli Android : synchro Drive par connexion Google native (même fichier)");
        ok(sv.natKind === "play" && sv.natBtn, "appli Android : plus d’invite « installer l’appli »");
        ok(await p.evaluate(() => { const F = AA.store.FRESH(), on = { profile: { onboarded: true } }, f = AA.sync.onbAfter; return f(false, F, false) === false && f(true, F, false) === true && f(false, on, false) === true && f(true, F, true) === false; }),
          "synchro Drive après réinitialisation : l’accueil (prénom, niveau, plongées) n’est plus sauté");
        { const R = await newPage(b, 390, 844); await R.p.goto(URL); await seed(R.p); await R.p.goto(URL + "#/settings"); await R.p.waitForTimeout(300);
          await R.p.evaluate(() => AA.resetFlow()); await R.p.waitForTimeout(200); await R.p.click("#rsnext"); await R.p.waitForTimeout(150);
          await R.p.check("#rsok"); await R.p.click("#rsnext"); await R.p.waitForTimeout(150); await R.p.fill("#rsword", "EFFACER");
          await R.p.waitForFunction(() => { const g = document.querySelector("#rsgo"); return g && !g.disabled; }, null, { timeout: 8000 }); await R.p.click("#rsgo"); await R.p.waitForTimeout(800);
          ok(await R.p.evaluate(() => AA.router.name === "welcome" && !AA.S.profile.onboarded && AA.S.xp === 0), "tout réinitialiser : retour à l’accueil du début (prénom, niveau, plongées, objectif)");
          await R.ctx.close(); }
        /* 2.2.2 : reprendre une série là où on s'était arrêté */
        { const R = await newPage(b, 390, 844); await R.p.goto(URL); await seed(R.p);
          const ans = async n => { for (let i = 0; i < n; i++) { await R.p.click(".choice:not([disabled])"); await R.p.waitForTimeout(120); if (i < n - 1) { await R.p.click("#nextq"); await R.p.waitForTimeout(120); } } };
          await R.p.evaluate(() => AA.path.startPlacement("n2")); await R.p.waitForTimeout(300); await ans(3);
          await R.p.reload(); await ready(R.p); await R.p.goto(URL + "#/home"); ok(await R.p.waitForSelector(".run-card", { state: "attached", timeout: 5000 }).then(() => true, () => false) && /3 \/ /.test(await R.p.textContent(".run-card")), "série en cours : l’accueil propose « Reprendre » (3 réponses gardées)");
          await R.p.evaluate(() => AA.path.startPlacement("n2")); await R.p.waitForTimeout(400);
          ok(await R.p.evaluate(() => AA.router.name === "quiz" && AA.ctx.mode === "place" && AA.ctx.answers.length === 3 && AA.ctx.idx === 3), "positionnement relancé après fermeture : reprise à la question 4");
          await ans(1); await R.p.reload(); await ready(R.p); await R.p.goto(URL + "#/quiz"); await R.p.waitForTimeout(400);
          ok(await R.p.evaluate(() => AA.router.name === "quiz" && AA.ctx.answers.length === 4 && AA.ctx.idx === 4), "rechargement en pleine série : reprise directe, réponse donnée gardée");
          await R.p.click("#qclose"); await R.p.waitForTimeout(200); const yes = await R.p.$(".sheet-wrap.cf [data-ok]"); if (yes) await yes.click(); await R.p.waitForTimeout(400);
          ok(await R.p.evaluate(() => AA.router.name === "home") && /4 \/ /.test(await R.p.textContent(".run-card")), "2.2.5 : la croix met en pause, retour à l’accueil, série gardée");
          await R.p.evaluate(() => AA.path.startPlacement("n2")); await R.p.waitForTimeout(400);
          ok(await R.p.evaluate(() => AA.router.name === "quiz" && AA.ctx.answers.length === 4 && AA.ctx.idx === 4), "après la pause, le positionnement reprend à la question 5");
          await R.p.goto(URL + "#/home"); await R.p.waitForTimeout(300); await R.p.click('[data-run="drop"]'); await R.p.waitForTimeout(200); const y2 = await R.p.$(".sheet-wrap.cf [data-ok]"); if (y2) await y2.click(); await R.p.waitForTimeout(400);
          ok(!(await R.p.$(".run-card")) && await R.p.evaluate(() => !AA.run.get()), "« Abandonner » sur l’accueil : la série est supprimée");
          await R.p.evaluate(() => { const S = AA.S; S.days = [AA.u.today()]; AA.store.save(true); AA.ui.hud(); }); await R.p.click('#topbar [data-hud="streak"]'); await R.p.waitForTimeout(500);
          ok(await R.p.evaluate(() => { const i = document.querySelector(".fl-cal i.tod"), s = i.querySelector("span"), a = i.getBoundingClientRect(), r = s.getBoundingClientRect(), f = i.querySelector("b").getBoundingClientRect(); return Math.abs((a.left + a.right) / 2 - (r.left + r.right) / 2) < 2 && f.right <= a.right + 1 && f.top >= a.top - 1; }), "série : numéro du jour centré, flamme dans la case");
          await R.p.keyboard.press("Escape"); await R.p.waitForTimeout(200);
          /* 2.2.3 : « Je ne sais pas » */
          await R.p.evaluate(() => AA.quiz.start("module", AA.content.byId.pression.quiz.slice(0, 3), { module: "pression", title: "t", back: "home" })); await R.p.waitForTimeout(300);
          await R.p.click("#qdk"); await R.p.waitForTimeout(300);
          ok(await R.p.evaluate(() => { const q = AA.ctx.items[0].q; return AA.ctx.answers[0].picked === -1 && !AA.ctx.answers[0].ok && !!AA.S.errors[q.id] && !!document.querySelector(".choice.good") && !document.querySelector(".choice.wrong") && /Pas grave/.test(document.querySelector(".feedback").textContent); }), "quiz : « Je ne sais pas » montre la réponse et la garde à revoir");
          for (let i = 0; i < 2; i++) { await R.p.click("#nextq"); await R.p.waitForTimeout(150); await R.p.click("#qdk"); await R.p.waitForTimeout(150); }
          await R.p.click("#nextq"); await R.p.waitForTimeout(300);
          ok(await R.p.evaluate(() => AA.ctx.done && !/undefined/.test(document.querySelector("#view").innerText) && /ne savais pas/.test(document.querySelector("#view").innerText)), "quiz : bilan lisible après des « Je ne sais pas »");
          /* 2.8 : le gardien demande le cours lu et le quiz du thème réussi. */
          await R.p.evaluate(() => { AA.S.read.pression = Object.assign({}, AA.S.read.pression, { e: AA.u.today(), a: AA.u.today(), x: 1 }); AA.S.themes.pression = Object.assign({ tries: 1 }, AA.S.themes.pression, { best: Math.max(60, (AA.S.themes.pression || {}).best || 0) }); AA.store.save(true); });
          await R.p.goto(URL + "#/gardien/pression"); await R.p.waitForTimeout(300); await R.p.click("#btGo"); await R.p.waitForTimeout(400);
          await R.p.click("#btDk"); await R.p.waitForTimeout(900);
          ok(await R.p.evaluate(() => document.querySelectorAll("#btLives span.off").length === 1 && !!document.querySelector(".bt-c.good") && !document.querySelector("#btDk")), "combat : « Je ne sais pas » montre la réponse (une vie perdue)");
          await R.ctx.close(); }
        await ctx.close(); }
    }],
    ["Parties de jeu", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p); await p.reload(); await ready(p); await p.waitForTimeout(200);
        /* Quiz d'un thème */
        await p.goto(URL + "#/lesson/pression"); await p.click("#dive"); await p.waitForTimeout(300);
        for (let i = 0; i < 10; i++) { await p.click(".choice >> nth=0"); await p.waitForTimeout(60); const n = await p.$("#nextq"); if (n) await n.click(); await p.waitForTimeout(60); if (await p.$(".result")) break; }
        ok(await p.$(".result"), "quiz de thème jusqu’au résultat");
        /* 5 minutes */
        await p.goto(URL + "#/train"); await p.waitForTimeout(250); await p.goto(URL + "#/express"); await p.waitForTimeout(250); await p.click('.tile[data-t="five"]'); await p.waitForTimeout(300);
        for (let i = 0; i < 14 && !(await p.$(".result")); i++) {
          if (await p.$("#show")) { await p.click("#show"); await p.waitForTimeout(80); await p.click("#yes"); }
          else { await p.click(".choice >> nth=0"); await p.waitForTimeout(60); const n = await p.$("#nextq"); if (n) await n.click(); }
          await p.waitForTimeout(80);
        }
        ok(await p.$(".result") && await p.evaluate(() => AA.S.five >= 1), "session 5 minutes terminée et comptée");
        /* Recherche et glossaire */
        await p.goto(URL + "#/search"); await p.fill("#sq", "narcose"); ok(await p.waitForSelector(".sr-best", { state: "attached", timeout: 5000 }).then(() => true, () => false) && (await p.$$(".sr-row")).length > 0, "la recherche trouve « narcose » (meilleur résultat + groupes)");
        ok(await p.evaluate(() => { const S = AA.search; const top = q => (S.query(q).list[0] || {}).title || "";
          return /octopus/i.test(top("ocotpus")) && /octopus/i.test(top("detendeur de secours")) && /narcose/i.test(top("NARCOZE")) && /manom/i.test(top("mano")) && S.query("ocotpus").fuzzy && S.query("palliers").list.length > 0; }), "recherche : fautes, majuscules, accents et synonymes de plongée");
        await p.fill("#sq", "pression partielle"); await p.waitForTimeout(250);
        ok(/\d/.test(await p.textContent('#sf [data-f="question"]')) && await p.$(".sr-grp .sr-h"), "recherche : compteurs par type et résultats groupés");
        await p.click('[data-lv="n3"]'); await p.waitForTimeout(200);
        ok(await p.evaluate(() => [...document.querySelectorAll(".sr-row .sr-lv")].every(x => x.textContent.trim() === "N3")), "recherche : filtre par niveau");
        await p.click('[data-lv="all"]'); await p.waitForTimeout(150);
        await p.evaluate(() => { const L = AA.search.query("loi de dalton chaque gaz").list; const i = L.findIndex(x => x.type === "section"); AA.search.goTo(L[i], "x"); }); await p.waitForTimeout(600);
        ok(/#\/lesson\/dalton/.test(await p.evaluate(() => location.hash)) && await p.$(".lesson-body .sr-flash"), "recherche : lien direct vers le passage du cours");
        await p.goto(URL + "#/search"); await p.fill("#sq", "zzqxw"); ok(await p.waitForSelector(".sr-empty", { state: "attached", timeout: 5000 }).then(() => true, () => false), "recherche : état vide utile");
        await p.fill("#sq", ""); ok(await p.waitForSelector(".sr-browse .sr-tile", { state: "attached", timeout: 5000 }).then(() => true, () => false), "recherche : accueil avec raccourcis et idées");
        await p.goto(URL + "#/lesson/dalton"); await p.waitForTimeout(250);
        ok((await p.$$(".prose .gl")).length > 0, "mots du glossaire cliquables dans un cours");
        /* 2.2 : onglet Carte, boss, gardiens, mini-jeux */
        ok(!(await p.$('.tabbar [data-tab="map"]')) && (await p.$$(".tabbar .tab")).length === 5, "Cours et Carte réunis dans un seul onglet Parcours (5 onglets)");
        ok(await p.evaluate(() => { const nav = document.querySelector("#tabbar nav").getBoundingClientRect(), r = [...document.querySelectorAll("#tabbar .tab")].map(x => x.getBoundingClientRect()), vert = r[0].left === r[1].left; return vert ? true : Math.abs(r[0].left - nav.left) < 14 && Math.abs(nav.right - r[4].right) < 14 && Math.max(...r.map(x => x.width)) - Math.min(...r.map(x => x.width)) < 2; }), "barre d’onglets : 5 onglets répartis sur toute la largeur, sans place vide");
        /* 2.33 : bouton bascule Liste | Carte, affichage et niveau gardés */
        await p.goto(URL + "#/cours/n3"); await p.waitForSelector(".pc-seg");
        ok(await p.evaluate(() => document.querySelector('.pc-seg [data-pcv="list"]').getAttribute("aria-pressed") === "true" && document.querySelector('.tabbar [data-tab="cours"]').getAttribute("aria-current") === "page"), "parcours : liste active, onglet Parcours actif");
        await p.click('.pc-seg [data-pcv="map"]'); await p.waitForSelector(".map[data-world='n3']");
        ok(await p.evaluate(() => location.hash === "#/map/n3" && document.querySelector('.pc-seg [data-pcv="map"]').getAttribute("aria-pressed") === "true" && document.querySelector('.tabbar [data-tab="cours"]').getAttribute("aria-current") === "page"), "parcours : bascule vers la carte, même niveau");
        await p.goto(URL + "#/home"); await p.waitForTimeout(300); await p.click('.tabbar [data-tab="cours"]'); await p.waitForSelector(".map[data-world='n3']");
        ok(await p.evaluate(() => location.hash === "#/map/n3"), "parcours : l’onglet rouvre la carte et le niveau gardés");
        await p.click('.pc-seg [data-pcv="list"]'); await p.waitForSelector(".tu-path");
        ok(await p.evaluate(() => location.hash === "#/cours/n3"), "parcours : retour à la liste");
        await p.goto(URL + "#/home"); await p.waitForTimeout(300); await p.click('.tabbar [data-tab="cours"]'); await p.waitForSelector(".tu-path");
        ok(await p.evaluate(() => location.hash === "#/cours/n3"), "parcours : la liste est aussi mémorisée");
        const bossIds = await p.evaluate(() => AA.content.worlds.filter(w => w.boss && !w.soon).map(w => w.id));
        const bossBad = [];
        for (const wid of bossIds) { await p.goto(URL + "#/boss/" + wid); await p.waitForTimeout(250); if (!(await p.evaluate(() => AA.router.name === "boss" && !!document.querySelector(".bt-intro")))) bossBad.push(wid); }
        ok(bossIds.length >= 8 && !bossBad.length, `chaque boss s’ouvre (${bossIds.length}) ${bossBad.join(",")}`);
        await p.evaluate(() => { AA.S.unlockAll = true; AA.store.save(true); });
        const fightBad = [];
        for (const wid of bossIds) { await p.goto(URL + "#/boss/" + wid); await p.waitForTimeout(200); const go = await p.$("#btGo"); if (!go) { fightBad.push(wid); continue; } await go.click(); await p.waitForTimeout(250); if (!(await p.$("#btA .bt-boss")) || !(await p.$(".bt-c"))) fightBad.push(wid); }
        ok(!fightBad.length, "chaque boss se combat : arène, boss et questions " + fightBad.join(","));
        await p.evaluate(() => { AA.S.unlockAll = false; AA.store.save(true); });
        ok(await p.evaluate(() => AA.S.path.n2 !== "learn" || !AA.game.bossOpen("n2") || AA.game.questDone("n2")), "boss : la quête du gardien est demandée avant le combat");
        await p.evaluate(() => { const S = AA.S; S.minis = S.minis || {}; AA.content.inWorld("n2").forEach(m => { S.read[m.id] = { e: AA.u.today(), x: 1 }; S.themes[m.id] = { best: 80, tries: 1 }; S.minis[m.id] = { won: 1, best: 80 }; }); S.story["boss-n2"] = { done: AA.u.today(), node: "q1" }; AA.store.save(true); });
        await p.goto(URL + "#/boss/n2"); await p.waitForTimeout(200); await p.click("#btGo"); await p.waitForTimeout(300);
        const hp0 = await p.evaluate(() => document.querySelectorAll("#btHp i:not(.off)").length);
        await p.evaluate(() => { const q = document.querySelector(".bt-qt").textContent, Q = AA.content.questions.find(x => x.q === q); [...document.querySelectorAll(".bt-c")].find(b => +b.dataset.ci === Q.a).click(); }); await p.waitForTimeout(700);
        ok(await p.evaluate(() => document.querySelectorAll("#btHp i:not(.off)").length) === hp0 - 1 && await p.$("#btNext"), "combat : bonne réponse = le boss perd un PV");
        await p.evaluate(() => document.querySelectorAll(".toast").forEach(x => x.remove())); await p.click("#btNext"); await p.waitForTimeout(200);
        await p.evaluate(() => { const q = document.querySelector(".bt-qt").textContent, Q = AA.content.questions.find(x => x.q === q); [...document.querySelectorAll(".bt-c")].find(b => +b.dataset.ci !== Q.a).click(); }); await p.waitForTimeout(800);
        ok(await p.evaluate(() => AA.games.battle().air < 200 && +document.querySelector("#bxAirN").textContent < 200) && await p.$(".bt-c.good"), "combat : erreur = de l’air perdu au manomètre et la bonne réponse montrée");
        await p.evaluate(() => { AA.S.themes.pression = Object.assign({ tries: 1 }, AA.S.themes.pression, { best: 60 }); AA.store.save(true); });
        await p.goto(URL + "#/gardien/pression"); ok(await p.waitForSelector("#btGo", { state: "attached", timeout: 5000 }).then(() => true, () => false), "gardien d’un cours lu et entraîné prêt au combat");
        await p.goto(URL + "#/jeux/n2"); await p.waitForTimeout(250); ok((await p.$$(".gm-g")).length === 12 && await p.$(".gm-final"), "jeux : gardiens et boss final du niveau");
        await p.goto(URL + "#/paires"); await p.waitForTimeout(250); ok((await p.$$(".pg-card")).length === 12, "Paires : 12 cartes");
        await p.goto(URL + "#/vraifaux"); await p.waitForTimeout(250); await p.click("#vfGo"); ok(await p.waitForSelector("#vfCard", { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.$("[data-v='1']"), "Vrai ou faux : partie lancée");
        await p.goto(URL + "#/map/n2"); await p.waitForTimeout(300); await p.goto(URL + "#/lesson/pression"); await p.waitForTimeout(250);
        ok(/#\/map\/n2/.test(await p.getAttribute(".pagehead a.closebtn", "href")), "cours ouvert depuis la carte : retour vers la carte");
        await p.goto(URL + "#/cours/n2"); await p.waitForTimeout(250); await p.goto(URL + "#/lesson/pression"); await p.waitForTimeout(250);
        ok(/#\/cours\/n2/.test(await p.getAttribute(".pagehead a.closebtn", "href")), "cours ouvert depuis Cours : retour vers la liste");
        /* Correction détaillée : méthode pas à pas + revoir le cours sans quitter */
        await p.evaluate(() => AA.quiz.start("gen", [AA.game.gen("prof")], { title: "t", back: "home" })); await p.waitForTimeout(300);
        const wrongCi = await p.evaluate(() => { const q = AA.ctx.items[0].q; return (q.a + 1) % q.c.length; });
        await p.click(`.choice[data-ci="${wrongCi}"]`); await p.waitForTimeout(150);
        const exp = await p.evaluate(() => ({ m: !!document.querySelector(".feedback details.method[open] ol li"), pit: !!document.querySelector(".feedback .pit"), rev: !!document.querySelector("#revcours") }));
        await p.click("#revcours"); await p.waitForTimeout(200);
        const sheet = await p.evaluate(() => !!document.querySelector(".rev-sheet .prose") && AA.router.name === "quiz");
        ok(exp.m && exp.pit && exp.rev && sheet, "correction : méthode pas à pas, piège classique et cours sans quitter la série");
        await p.keyboard.press("Escape");
        /* Labo : chaque tuile ouvre son propre écran */
        await p.goto(URL + "#/train"); await p.waitForTimeout(200);
        const tiles = [["jeux", "sim"], ["jeux", "pc"], ["jeux", "scen"], ["calculs", "tables"], ["calculs", "brief"], ["calculs", "succ"], ["calculs", "calc"]], opened = [];
        for (const [page, id] of tiles) { await p.goto(URL + "#/" + page); await p.waitForTimeout(250); await p.click(page === "jeux" ? `.gm-tile[href="#/${id}"]` : `.tile[data-t="${id}"]`); await p.waitForTimeout(300); const nm = await p.evaluate(() => AA.router.name); opened.push(nm === id ? id : id + "→" + nm); }
        ok(opened.every(x => !x.includes("→")), "chaque atelier ouvre son écran : " + opened.join(", "));
        await p.goto(URL + "#/pc"); await p.waitForTimeout(200); await p.click('.tile[data-t="quick"]'); await p.waitForFunction(() => AA.router.name === "quiz", null, { timeout: 4000 }).catch(() => {});
        ok(await p.evaluate(() => AA.router.name === "quiz" && AA.ctx.mode === "pc" && AA.ctx.items.length === 6 && !!document.querySelector("#view .dc")), "mode ordinateur : série rapide avec écran");
        /* Attente d'un état précis (et non d'un délai fixe) : sur un runner lent, 250 ms ne suffisaient pas toujours
           et la tuile lue était encore celle des ateliers. */
        await p.goto(URL + "#/jeux"); await p.waitForFunction(() => AA.router.name === "jeux", null, { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(250);
        await p.click('.gm-tile[href="#/scen"]'); await p.waitForFunction(() => AA.router.name === "scen" && !!document.querySelector("#view .tile"), null, { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(150);
        const sid = await p.$eval("#view .tile", b => b.dataset.t); await p.click("#view .tile");
        ok(await p.waitForFunction(s => location.hash === "#/scen/" + s && !!document.querySelector(".qcard"), sid, { timeout: 5000 }).then(() => true, () => false), "scénario ouvert depuis les ateliers (aucun clic fantôme)");
        /* Simulateur : pause */
        await p.goto(URL + "#/sim"); await p.waitForTimeout(250); await p.click("#sdown"); await p.waitForTimeout(600);
        await p.click("#spp"); const t1 = await p.evaluate(() => AA.ctx.sim.t); await p.waitForTimeout(600);
        const t2 = await p.evaluate(() => AA.ctx.sim.t), shown = await p.isVisible("#spause");
        await p.keyboard.press("Space"); await p.waitForTimeout(500); const t3 = await p.evaluate(() => AA.ctx.sim.t);
        ok(t1 > 0 && t1 === t2 && shown && t3 > t2, "simulateur : la pause fige le temps, Espace reprend");
        await p.evaluate(() => { AA.ctx.sim = null; });
        /* Tuteur (2.0) : cours lu obligatoire, notions, lacunes */
        await p.evaluate(() => { AA.S.unlockAll = false; delete AA.S.read.archimede; delete AA.S.themes.archimede; Object.keys(AA.S.nstat || {}).forEach(k => k.startsWith("archimede:") && delete AA.S.nstat[k]); AA.store.save(true); });
        await p.goto(URL + "#/lesson/archimede"); ok(await p.waitForSelector('[data-turead="archimede"]', { state: "attached", timeout: 5000 }).then(() => true, () => false) && /Quiz après lecture/.test(await p.textContent("#dive")), "cours non lu : bouton « J’ai lu ce cours » et quiz fermé");
        await p.evaluate(() => AA.quiz.module(AA.content.byId.archimede)); await p.waitForTimeout(250);
        ok(await p.evaluate(() => AA.router.name === "lesson" && !!document.querySelector(".tu-sheet") && /Lis d’abord/.test(document.querySelector(".tu-sheet").textContent)), "quiz d’un cours non lu : bloqué, lien vers le cours");
        await p.keyboard.press("Escape"); await p.waitForTimeout(100);
        ok(await p.evaluate(() => { AA.quiz.daily(); return !AA.ctx.items || AA.ctx.items.every(it => !it.q.m || !AA.content.byId[it.q.m] || it.q.m !== "archimede"); }), "révisions : aucune question d’un cours non lu");
        await p.goto(URL + "#/lesson/archimede"); await p.waitForTimeout(250); await p.click('[data-turead="archimede"]'); await p.waitForTimeout(300);
        ok(await p.evaluate(() => AA.tutor.isRead("archimede") && !!document.querySelector(".tu-read.done") && !!document.querySelector(".tu-notcard .tu-nrow")), "cours marqué lu : quiz ouvert, notions affichées");
        await p.goto(URL + "#/home"); await p.waitForTimeout(250);
        { const nx = await p.textContent(".tu-next"); ok(/Archimède/.test(nx), "accueil : la prochaine étape propose le quiz du cours lu (" + nx.replace(/\s+/g, " ").slice(0, 120) + ")"); }
        const gap = await p.evaluate(() => { const T = AA.tutor, q = T.qsOf("archimede:poussee")[0]; AA.game.record(q, false); AA.game.record(q, false); return T.isGap("archimede:poussee") && T.gaps().some(g => g.id === "archimede:poussee"); });
        ok(gap, "deux erreurs sur une notion : lacune détectée");
        await p.evaluate(() => AA.tutor.drill("archimede:poussee")); await p.waitForTimeout(300);
        ok(await p.evaluate(() => AA.ctx.mode === "drill" && AA.ctx.items.length >= 4), "lacune : série ciblée sur la notion");
        for (let i = 0; i < 8 && !(await p.$(".result")); i++) { const a = await p.evaluate(() => { const it = AA.ctx.items[AA.ctx.idx]; return it ? it.q.a : 0; }); /* clic dans la page : l’écran peut être redessiné entre la recherche et le clic. */ await p.evaluate(x => { const c = document.querySelector(`.choice[data-ci="${x}"]`); if (c) c.click(); }, a); await p.waitForTimeout(60); await p.evaluate(() => { const n = document.querySelector("#nextq"); if (n) n.click(); }); await p.waitForTimeout(60); }
        ok(await p.evaluate(() => !!(AA.S.gapChk || {})["archimede:poussee"]), "lacune travaillée : vérification programmée");
        await p.goto(URL + "#/cours/n2"); await p.waitForTimeout(250); const nExo = await p.evaluate(() => AA.exos.of("n2").length); ok(nExo >= 4 && (await p.$$(".tu-step")).length === 15 + nExo, "écran Cours : 12 cours dans l’ordre, puis les exercices pratiques, l’examen blanc, l’aventure et le boss");
        /* 2.48 : la Liste et la Carte montrent les mêmes étapes de fin de niveau, avec le même état. */
        {
          const lst = await p.evaluate(() => [...document.querySelectorAll(".tu-step.et-step")].map(x => x.dataset.etape + ":" + x.querySelector(".et-chip").className.match(/es-(\w+)/)[1]));
          await p.goto(URL + "#/map/n2"); await p.waitForTimeout(500);
          const mp = await p.evaluate(() => [...document.querySelectorAll(".map .spot[data-etape], .map .bossspot")].map(x => (x.dataset.etape || "boss") + ":" + x.querySelector(".et-chip").className.match(/es-(\w+)/)[1]));
          ok(lst.length === 3 + nExo && lst.filter(x => x.startsWith("exo")).length === nExo && JSON.stringify(lst) === JSON.stringify(mp), "Liste et Carte : mêmes étapes (exercices facultatifs, examen blanc, aventure, boss) dans le même ordre et le même état · " + lst.join(" | ") + " // " + mp.join(" | "));
        }
        /* 2.50 : exercices spéciaux = étapes facultatives du parcours (jamais bloquantes), Simple n’en garde que l’essentiel, lien direct qui s’ouvre. */
        {
          await p.goto(URL + "#/cours/n2"); await p.waitForSelector(".et-step[data-exo]");
          const ex = await p.evaluate(() => [...document.querySelectorAll(".et-step[data-exo]")].map(x => x.dataset.exo + ":" + x.querySelector(".tu-step-a").getAttribute("href")));
          ok(ex.some(x => x.startsWith("procs:#/procsw/n2")) && ex.some(x => x.startsWith("briefAuto:#/brief/auto")) && ex.some(x => x.startsWith("succ:#/succ")), "parcours N2 : problèmes, briefing et plongées successives en étapes · " + ex.join(" "));
          ok(await p.evaluate(() => AA.etapes.of("n2").filter(x => x.k === "exo").every(x => x.opt) && AA.etapes.of("n2").some(x => x.k === "exam")), "exercices facultatifs : l’examen blanc ne dépend pas d’eux");
          await p.evaluate(() => { AA.S.profile.uiMode = "simple"; AA.router.refresh(); }); await p.waitForTimeout(300);
          const sm = await p.evaluate(() => [...document.querySelectorAll(".et-step[data-exo]")].map(x => x.dataset.exo));
          ok(sm.length > 0 && sm.length < nExo && !sm.includes("sim") && !sm.includes("pc"), "mode Simple : seulement l’essentiel · " + sm.join(","));
          await p.evaluate(() => { AA.S.profile.uiMode = "full"; });
          await p.goto(URL + "#/procsw/n2"); await p.waitForFunction(() => AA.router.name === "quiz", null, { timeout: 5000 }).then(() => ok(true, "procédures du niveau : la série démarre depuis le parcours"), () => ok(false, "procédures du niveau : la série ne démarre pas"));
          /* 2.66.1 : une étape verrouillée ne marque jamais « Fait », n'ouvre rien et ne vide pas le parcours ; les faux « Fait » sans trace sont retirés. */
          await p.evaluate(async () => { AA.univers.add("apnee"); AA.univers.use("apnee"); await new Promise(r => setTimeout(r, 300)); });
          await p.evaluate(() => { const S = AA.S; delete S.read["ap-binome"]; delete S.read["ap-signes"]; S.apxo = { "apxBinome:ap-a1": 1, "apxSigne:ap-init": 1, "apxHypo:ap-a2": 1 }; delete S.apxFix1; S.read["ap-hypo"] = { e: AA.u.today() }; (AA.content.questions.find(q => q.m === "ap-hypo") || {}).id && (S.seen = S.seen || {}, S.seen[AA.content.questions.find(q => q.m === "ap-hypo").id] = 1); });
          const fx1 = await p.evaluate(() => { const n = AA.exos.fixApx(), r = AA.S.apxo; return { n, bin: r["apxBinome:ap-a1"], sig: r["apxSigne:ap-init"], hyp: r["apxHypo:ap-a2"], st: AA.exos.of("ap-a1").find(x => x.id === "apxBinome") }; });
          ok(fx1.n === 2 && !fx1.bin && !fx1.sig && fx1.hyp === 1 && fx1.st && fx1.st.st === "lock" && fx1.st.need === "ap-binome", "réparation : faux « Fait » sans trace retirés, vraie activité gardée, étape verrouillée · " + JSON.stringify(fx1));
          await p.goto(URL + "#/cours/n2"); await p.waitForTimeout(300);
          await p.goto(URL + "#/apx/apxBinome/ap-a1"); await p.waitForTimeout(500);
          const lk = await p.evaluate(() => ({ h: location.hash, apxo: JSON.stringify(AA.S.apxo), sheet: !!document.querySelector(".sheet"), name: AA.router.name }));
          ok(!/apxBinome:ap-a1/.test(lk.apxo) && lk.name !== "quiz" && lk.name !== "apx", "étape verrouillée : l'adresse directe ne marque rien et ne lance rien · " + JSON.stringify(lk));
          await p.evaluate(() => { document.body.insertAdjacentHTML("beforeend", '<a id="lkx" data-need="ap-binome" href="#/apx/apxBinome/ap-a1">x</a>'); }); await p.evaluate(() => document.getElementById("lkx").click()); await p.waitForTimeout(300);
          ok(await p.evaluate(() => !!document.querySelector(".sheet") && !/apxBinome:ap-a1/.test(JSON.stringify(AA.S.apxo)) && !/apx/.test(location.hash)), "clic sur étape verrouillée : modale « lis le cours », rien ne change");
          await p.evaluate(async () => { AA.univers.use("bouteille"); await new Promise(r => setTimeout(r, 300)); });
          /* 2.66.1 : petit texte au-dessus des bulles = « Étape k/N », une règle unique pour tous les cours du niveau (jamais vide, jamais une profondeur au hasard). */
          await p.goto(URL + "#/map/n2"); await p.waitForSelector(".spot .node[data-id]"); await p.waitForTimeout(300);
          const lb = await p.evaluate(() => [...document.querySelectorAll(".spot:has(.node[data-id])")].map(sp => { const s = sp.querySelector(".info small"); return s && !s.hidden ? s.textContent : ""; }));
          ok(lb.length >= 8 && lb.every((x, i) => x === "Étape " + (i + 1) + "/" + lb.length), "carte : chaque bulle de cours porte « Étape k/N » · " + lb.join(" | "));
        }
        await p.goto(URL + "#/progres"); ok(await p.waitForSelector(".tu-mod .tu-nrow", { state: "attached", timeout: 5000 }).then(() => true, () => false), "écran Progrès : maîtrise notion par notion");
        /* Avatar */
        await p.goto(URL + "#/profile"); await p.waitForTimeout(200); await p.click("#avedit"); await p.waitForTimeout(150);
        await p.click('[data-hair="2"]'); await p.click('[data-k="suit"] [data-v="3"]'); await p.click("#avok"); await p.waitForTimeout(200);
        ok(await p.evaluate(() => AA.S.profile.avatar && AA.S.profile.avatar.hair === 2 && AA.S.profile.avatar.suit === 3 && !!document.querySelector(".profile .ava")), "avatar modifié et enregistré");
        ok(await p.evaluate(() => { const a = AA.avatar; return a.STAGES.length === 10 && a.stage(1) === 0 && a.stage(3) === 1 && a.stage(49) === 8 && a.stage(50) === 9 && /ava-s4 ava-t9/.test(a.svg(a.get(), 50)) && /ava-t3/.test(a.svg(a.get(), 10)); }), "avatar : évolutions par niveau");
        /* Compagnons : évolution */
        await p.click("#avedit"); await p.waitForTimeout(150); await p.click('[data-kind="creature"]'); await p.waitForTimeout(100);
        const nComp = (await p.$$(".ava-comp")).length; await p.click('.ava-comp[data-cid="poulpe"]'); await p.click("#avok"); await p.waitForTimeout(150);
        ok(nComp >= 15 && await p.evaluate(() => { const a = AA.avatar, av = a.get(); return av.kind === "creature" && av.id === "poulpe" && a.formName(av, 1) === "Poulpinet" && a.formName(av, 40) === "Kraken des abysses" && a.formName(av, 50) === "Kraken des abysses ★"; }), `compagnons : ${nComp} au choix, le poulpe évolue en Kraken`);
        /* Réinitialisation : 3 étapes, bouton bloqué tant que le mot n'est pas tapé */
        await p.goto(URL + "#/settings"); await p.waitForTimeout(200); await unfold(p); await p.waitForSelector("#reset", { state: "visible", timeout: 8000 }); await p.click("#reset"); await p.waitForTimeout(150);
        await p.click("#rsnext"); await p.waitForTimeout(100);
        const lock2 = await p.$eval("#rsnext", b => b.disabled); await p.check("#rsok"); await p.click("#rsnext"); await p.waitForTimeout(100);
        await p.fill("#rsword", "effacer"); const lock3 = await p.$eval("#rsgo", b => b.disabled);
        await p.waitForFunction(() => !document.querySelector("#rsgo").disabled, null, { timeout: 8000 }); await p.click("#rsgo"); await p.waitForTimeout(500);
        ok(lock2 && lock3 && await p.evaluate(() => AA.S.xp === 0 && !AA.S.profile.onboarded && AA.router.name === "welcome"), "réinitialisation en 3 étapes, puis retour à l’accueil");
        ok(await p.evaluate(async () => (await AA.store.snapshots()).some(s => s.reset)), "copie « avant réinitialisation » gardée");
        await seed(p); await p.goto(URL + "#/profile"); await p.waitForTimeout(250);
        const pathW = await p.evaluate(() => { const s = document.querySelector(".path li>span"); return s ? s.getBoundingClientRect().width : 0; });
        ok(pathW > 200, "parcours vers E2 : texte sur toute la largeur (" + Math.round(pathW) + " px)");
        await ctx.close(); }
    }],
    ["Couleur des mises en situation (2.13)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p);
        /* Seuils : < 50 raté, 50–74 pas terrible, 75–99 réussi, 100 totalement réussi, 100 + exploit légendaire. */
        ok(await p.evaluate(() => { const r = AA.tier.rank; return [r(null), r(0), r(49), r(50), r(74), r(75), r(99), r(100), r(100, true), r(80, true)].join() === "0,1,1,2,2,3,3,4,5,3"; }), "rangs : seuils 50 / 75 / 100 et légendaire seulement avec un sans-faute");
        await p.evaluate(() => { location.hash = "#/jeux"; }); await p.waitForSelector(".g29-tile.tq");
        ok(await p.evaluate(() => { const T = [...document.querySelectorAll(".g29-tile")]; return T.length === 5 && T.every(a => a.classList.contains("tq-none") && /Jamais fait/.test(a.querySelector(".tq-badge").textContent)) && document.querySelectorAll(".g29-tq .tq-key .tq-dot").length === 6; }), "jeux : 5 tuiles « Jamais fait » (icône + libellé) et légende des 6 états");
        /* Scénario d'accident joué pour de vrai, sans faute du premier coup : légendaire. */
        const play = async (sid, good) => { await p.evaluate(s => { location.hash = "#/scen/" + s; }, sid); await p.waitForSelector(".opt");
          for (let i = 0; i < 9; i++) { const k = await p.evaluate(g => { const o = [...document.querySelectorAll(".opt")]; if (!o.length) return -1; const st = AA.content.scenById[location.hash.split("/")[2]].steps[AA.ctx.scen.i]; const i = st.c.findIndex(c => (c[1] ? 1 : 0) === (g ? 1 : 0)); return i; }, good); if (k < 0) break;
            await p.click(`.opt[data-k="${k}"]`); await p.waitForSelector("#nx"); await p.click("#nx"); await p.waitForTimeout(80); } };
        const [s1, s2, s3] = await p.evaluate(() => AA.content.scenarios.slice(0, 3).map(s => s.id));
        await play(s1, true); await play(s2, false);
        await p.evaluate(s => { AA.S.scen[s] = 1; AA.store.save(true); location.hash = "#/scen"; }, s3); await p.waitForSelector(".tile.tq");
        const sc = await p.evaluate(([a, b, c]) => { const k = id => { const e = document.querySelector(`.tile[data-t="${id}"]`); return e && [...e.classList].find(x => /^tq-/.test(x)); }; return [k(a), k(b), k(c), !!document.querySelector(`.tile[data-t="${a}"] .tq-fx`), !!document.querySelector(".tq-key"), !document.querySelector(".tile .badge")]; }, [s1, s2, s3]);
        ok(sc[0] === "tq-legend" && sc[3], "scénario sans faute du premier coup : légendaire, avec reflets et étincelles");
        ok(sc[1] === "tq-fail" && sc[2] === "tq-top" && sc[4] && sc[5], "scénario tout faux : raté ; ancien « réussi ✓ » relu en totalement réussi ; légende affichée");
        /* Le meilleur résultat compte : une partie ratée ne fait pas redescendre la couleur. */
        await play(s3, false); await p.evaluate(() => { location.hash = "#/scen"; }); await p.waitForSelector(".tile.tq");
        ok(await p.evaluate(s => document.querySelector(`.tile[data-t="${s}"]`).classList.contains("tq-top"), s3), "une partie ratée après un sans-faute : la couleur reste");
        /* Missions du simulateur et incidents : même règle, par sous-partie. */
        await p.evaluate(() => { const T = AA.tier; T.note("palier", "stab", 100, { run: 2 }); T.note("palier", "n2", 100, { run: 2 }); T.note("palier", "n2", 100, { run: 2 }); T.note("palier", "deep", 60); T.note("incident", "air", 80); location.hash = "#/palier"; });
        await p.waitForSelector(".sx-mis.tq");
        ok(await p.evaluate(() => { const c = id => [...document.querySelector(`.sx-mis[data-m="${id}"]`).classList].find(x => /^tq-/.test(x)); return c("stab") === "tq-top" && c("n2") === "tq-legend" && c("deep") === "tq-meh" && c("free") === "tq-none" && !!document.querySelector(".sx-mlist + .tq-key"); }), "simulateur : chaque mission a sa couleur (100 deux fois de suite = légendaire)");
        await p.evaluate(() => { location.hash = "#/incident/air"; }); await p.waitForSelector('.chip[data-tq="incident:air"]');
        ok(await p.evaluate(() => { const c = document.querySelector('.chip[data-tq="incident:air"]'); return c.classList.contains("tq-ok") && /Réussi/.test(c.querySelector(".tq-sr").textContent) && document.querySelector('.chip[data-tq="incident:courant"]').classList.contains("tq-none"); }), "incidents : puce colorée + libellé lisible par un lecteur d’écran");
        await p.evaluate(() => { location.hash = "#/jeux"; }); await p.waitForSelector(".g29-tile.tq");
        ok(await p.evaluate(() => { const c = id => [...document.querySelector(`.g29-tile[href="#/${id}"]`).classList].find(x => /^tq-/.test(x)); return c("palier") === "tq-legend" && c("incident") === "tq-ok" && c("chasse") === "tq-none"; }), "jeux : la tuile prend le meilleur résultat de ses missions");
        await p.setViewportSize({ width: 280, height: 700 }); await p.waitForTimeout(200);
        ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1 && [...document.querySelectorAll(".g29-tile .tq-badge, .tq-dot")].every(e => e.getBoundingClientRect().right <= innerWidth + 1)), "280 px : étiquettes et légende sans débordement");
        await ctx.close(); }
    }],
    ["État de réussite des jeux (2.15.1)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p);
        /* Cas signalé : record 80 de l'ancien « Palier en direct » (2.9), puis UNE plongée ratée au simulateur (49),
           et la note 2.13 qui avait repris le 80 comme résultat. Attendu : simulateur « Raté 49 % », record 49. */
        await p.evaluate(() => { AA.S.games = { palier: { n: 4, best: 80, d: "2026-11-27", dn: 1, m: { stab: 49 }, tq: { p: 80, n: 1, run: 0, by: { stab: { p: 49, n: 1, run: 0 } } } },
          chasse: { n: 1, best: 42 }, sauvetage: { n: 2, by: { p1: 30 } } }; AA.store.save(true); location.hash = "#/jeux"; });
        await p.waitForSelector(".g29-tile.tq");
        const r = await p.evaluate(() => { const a = document.querySelector('.g29-tile[href="#/palier"]'); const g = AA.S.games.palier; return { k: [...a.classList].find(x => /^tq-/.test(x)), txt: a.textContent, best: g.best, old: g.old, p: g.tq.p, n: g.tq.n }; });
        ok(r.k === "tq-fail" && /Raté/.test(r.txt) && /49 %/.test(r.txt) && !/80/.test(r.txt), "simulateur : une seule plongée ratée (49) affiche Raté 49 %, plus « Réussi 80 % »");
        ok(r.best === 49 && r.old === 80 && r.p === 49 && r.n === 1, "ancien record de « Palier en direct » mis de côté ; record et couleur recalculés sur les plongées du simulateur");
        await p.evaluate(() => { location.hash = "#/palier"; }); await p.waitForSelector(".sx-mis.tq");
        ok(await p.evaluate(() => document.querySelector('.sx-mis[data-m="stab"]').classList.contains("tq-fail") && document.querySelector('.sx-mis[data-m="n2"]').classList.contains("tq-none")), "missions : Trouver son équilibre Raté, les autres Jamais fait");
        /* Réparation idempotente : une 2e lecture ne change rien, une nouvelle plongée réussie monte normalement. */
        ok(await p.evaluate(() => { AA.tier.heal(); AA.tier.note("palier", "n2", 82); const g = AA.S.games.palier; return g.tq.p === 82 && g.tq.n === 2 && g.old === 80 && AA.tier.of("palier").k === "ok"; }), "nouvelle plongée à 82 : Réussi 82 %, 2 plongées comptées");
        /* Sans aucune plongée au simulateur : l'ancien record ne compte pas, « Jamais fait ». */
        ok(await p.evaluate(() => { AA.S.games = { palier: { n: 3, best: 90 } }; return AA.tier.of("palier").k === "none" && AA.S.games.palier.best == null && AA.S.games.palier.old === 90; }), "ancien record seul : simulateur Jamais fait");
        /* Estimation (ancienne chasse gagnée = 70 au moins, vies inconnues : Pas terrible) remplacée par la vraie première partie, sans mélange. */
        ok(await p.evaluate(() => { AA.S.games = { chasse: { n: 1, best: 42 } }; const a = AA.tier.of("chasse"); AA.tier.note("chasse", null, 30); const b = AA.tier.of("chasse"); return a.k === "meh" && a.p === 70 && b.k === "fail" && b.p === 30; }), "ancienne estimation affichée en attendant, puis remplacée par la vraie partie");
        ok(await p.evaluate(() => { AA.S.games = { signes: { n: 1, best: 9 } }; AA.tier.note("signes", null, 40); return AA.tier.of("signes").p === 90; }), "ancien record convertible exactement (signes 9/10) : reste le meilleur résultat");
        await ctx.close(); }
    }],
    ["Aquarium vivant (2.7.1)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await ready(p);
        await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; S.xp = 99999; AA.content.creatures.slice(0, 14).forEach(f => (S.aqua[f.id] = "2026-11-01")); delete S.fedOn; AA.store.save(true); });
        await p.reload(); await ready(p); await p.evaluate(() => { location.hash = "#/aquarium"; }); await p.waitForTimeout(1200);
        const a = await p.evaluate(() => AA.aquaLive.state()); await p.waitForTimeout(1500); const a2 = await p.evaluate(() => AA.aquaLive.state());
        const moved = a.fish.map((f, i) => Math.hypot(f.x - a2.fish[i].x, f.y - a2.fish[i].y));
        ok(a.running && new Set(a.fish.map(f => f.role)).size >= 4, "aquarium : comportements différents selon l’espèce (" + [...new Set(a.fish.map(f => f.role))].join(", ") + ")");
        ok(moved.filter(m => m > 3).length >= a.fish.length / 2 && new Set(moved.map(m => Math.round(m / 5))).size >= 4, "aquarium : les poissons nagent, à des vitesses variées");
        ok(a2.fish.every(f => f.x >= 0 && f.x <= a2.W && f.y >= 0 && f.y <= a2.H), "aquarium : tout le monde reste dans le bac");
        await p.click("#aqfeed"); await p.waitForTimeout(300); const f1 = await p.evaluate(() => AA.aquaLive.state());
        ok(f1.food >= 10 && await p.evaluate(() => AA.S.fedOn === AA.u.today()), "nourrir : les granulés tombent, le repas du jour est compté");
        await p.waitForFunction(() => { const s = AA.aquaLive.state(); return s && s.eaten >= 5 && s.fish.some(f => f.sat); }, null, { timeout: 25000, polling: 250 }).catch(() => {}); const f2 = await p.evaluate(() => AA.aquaLive.state());
        ok(f2.eaten >= 5 && f2.fish.some(f => f.sat), "nourrir : les poissons viennent manger puis repartent rassasiés (" + f2.eaten + " granulés mangés)");
        const box = await p.evaluate(() => { const r = document.querySelector("#tank").getBoundingClientRect(), fs = [...document.querySelectorAll(".aq-fish, .aq-fs")].map(f => f.getBoundingClientRect());
          for (let y = r.top + 30; y < r.bottom - 60; y += 12) for (let x = r.left + 20; x < r.right - 20; x += 12) if (!fs.some(f => x >= f.left - 4 && x <= f.right + 4 && y >= f.top - 4 && y <= f.bottom + 4)) return { x, y };
          return { x: r.left + 10, y: r.top + 10 }; });
        await p.evaluate(() => { window.__food0 = AA.aquaLive.state().food; window.__foodMax = 0; const f = () => { window.__foodMax = Math.max(window.__foodMax, AA.aquaLive.state().food); window.__foodRaf = requestAnimationFrame(f); }; f(); });
        await p.mouse.click(box.x, box.y);
        /* On attend l’état (maximum de nourriture vu depuis le clic) plutôt qu’un délai fixe : machine chargée sur GitHub. */
        await p.waitForFunction(() => Math.max(AA.aquaLive.state().food, window.__foodMax) > window.__food0, null, { timeout: 3000, polling: 50 }).catch(() => {});
        /* Les poissons peuvent manger la pincée avant la lecture : on regarde le maximum atteint depuis le clic. */
        ok((await p.evaluate(() => { cancelAnimationFrame(window.__foodRaf); return Math.max(AA.aquaLive.state().food, window.__foodMax); })) > (await p.evaluate(() => window.__food0)) - 0 && !(await p.$(".sheet-wrap")), "toucher l’eau : une pincée de nourriture, sans ouvrir de fiche");
        ok(await p.evaluate(() => AA.content.decor.length >= 28 && ["fan", "cave", "oyster", "castle", "sub", "diver", "flag", "tank"].every(k => AA.content.decor.some(d => d.kind === k))), "décors : 8 nouveaux décors à débloquer");
        await p.evaluate(() => { AA.S.profile.motion = false; AA.store.save(true); location.hash = "#/home"; }); await p.waitForTimeout(200);
        await p.evaluate(() => { location.hash = "#/aquarium"; }); await p.waitForTimeout(800); const r1 = await p.evaluate(() => AA.aquaLive.state()); await p.waitForTimeout(800); const r2 = await p.evaluate(() => AA.aquaLive.state());
        ok(r1.reduced && !r1.running && r1.fish.every((f, i) => f.x === r2.fish[i].x && f.y === r2.fish[i].y), "réduire les animations : aquarium immobile");
        await p.evaluate(() => { location.hash = "#/home"; }); await p.waitForTimeout(200);
        ok(await p.evaluate(() => !AA.aquaLive.state()), "aquarium quitté : l’animation s’arrête");
        await ctx.close(); }
    }],
    ["Son et image disent la même chose (2.6)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p); await p.reload(); await ready(p); await p.waitForTimeout(200);
        await p.evaluate(() => { window.__snd = []; ["ok", "bad", "flip"].forEach(k => { const f = AA.fx.sfx[k]; AA.fx.sfx[k] = () => { window.__snd.push(k); f(); }; }); });
        const qs = await p.evaluate(() => AA.content.inWorld("n2")[0].quiz.slice(0, 4).map(q => q.id));
        const answerCi = good => p.evaluate(g => { const q = AA.ctx.items[AA.ctx.idx].q; return g ? q.a : (q.a + 1) % q.c.length; }, good);
        /* Brevet blanc : ni son ni image ne trahissent la réponse. */
        await p.evaluate(ids => AA.quiz.start("exam", ids.map(id => AA.content.qById[id]), { full: true, world: "n2", timeLeft: 600, title: "Examen" }), qs); await p.waitForTimeout(250);
        await p.click(`.choice[data-ci="${await answerCi(true)}"]`); await p.waitForTimeout(80);
        const ex1 = await p.evaluate(() => ({ s: window.__snd.slice(), v: !!document.querySelector(".verdict"), f: !!document.querySelector(".float") }));
        await p.click(`.choice[data-ci="${await answerCi(false)}"]`); await p.waitForTimeout(80);
        const ex2 = await p.evaluate(() => window.__snd.slice());
        ok(ex1.s.join() === "flip" && !ex1.v && !ex1.f && ex2.join() === "flip,flip", "brevet blanc : même son neutre et rien à l’écran, bonne ou mauvaise réponse");
        /* Apnée (passage immédiat) : le verdict s'affiche avec le son. */
        await p.evaluate(ids => { window.__snd = []; AA.quiz.start("apnee", ids.map(id => AA.content.qById[id]), { title: "Apnée", time: 60 }); }, qs); await p.waitForTimeout(250);
        await p.click(`.choice[data-ci="${await answerCi(true)}"]`); await p.waitForTimeout(60);
        const ap1 = await p.evaluate(() => ({ s: window.__snd.slice(), v: !!document.querySelector(".verdict.ok") }));
        await p.click(`.choice[data-ci="${await answerCi(false)}"]`); await p.waitForTimeout(60);
        const ap2 = await p.evaluate(() => ({ s: window.__snd.slice(), v: !!document.querySelector(".verdict.bad") }));
        ok(ap1.s.includes("ok") && ap1.v && ap2.s.includes("bad") && ap2.v, "apnée : « Bonne réponse » ou « Raté » affiché en même temps que le son");
        /* Quiz de thème : correction à l'écran avec le son. */
        await p.evaluate(ids => { window.__snd = []; AA.quiz.start("errors", ids.map(id => AA.content.qById[id]), { title: "Q" }); }, qs); await p.waitForTimeout(250);
        await p.click(`.choice[data-ci="${await answerCi(true)}"]`); await p.waitForTimeout(60);
        ok(await p.evaluate(() => window.__snd.includes("ok") && !!document.querySelector(".feedback.ok")), "quiz : correction affichée avec le son");
        /* Aucun effet (toast, verdict, bulle d'XP, sonar) ne doit empêcher de cliquer. */
        await p.evaluate(() => { const c = AA.ctx; c.combo = 4; AA.fx.toast("Trophée", "Un trophée cliquable", "star", () => {}); AA.fx.toast("Combo", "x", "dive"); AA.fx.verdict(true); AA.fx.float("+10 XP", document.querySelector("#nextq")); AA.fx.dive.combo({ combo: 5 }); });
        await p.waitForTimeout(350);
        const blocked = await p.evaluate(() => [...document.querySelectorAll("#view button, #view a.btn")].filter(b => { const r = b.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return false; const pts = [[r.left + r.width / 2, r.top + r.height / 2], [r.left + 8, r.top + r.height / 2], [r.right - 8, r.top + r.height / 2]]; return pts.some(([x, y]) => { const e = document.elementFromPoint(x, Math.min(y, innerHeight - 1)); return e && !b.contains(e); }); }).map(b => b.id || b.className));
        ok(await p.$(".toast") && blocked.length === 0, "effets : toasts, verdict et bulles ne bloquent aucun bouton" + (blocked.length ? " (" + blocked.join(", ") + ")" : ""));
        await p.click("#nextq", { timeout: 2000 }); await p.waitForTimeout(150);
        ok(await p.evaluate(() => AA.ctx.idx === 1), "effets : « Continuer » reste cliquable pendant un toast");
        await p.evaluate(ids => { AA.quiz.start("errors", ids.map(id => AA.content.qById[id]), { title: "Q" }); }, qs); await p.waitForTimeout(250);
        await p.click(`.choice[data-ci="${await answerCi(true)}"]`); await p.waitForTimeout(60);
        /* Ambiance : profondeur du combo, réglage, coupure. */
        await p.click("#nextq"); await p.waitForTimeout(150); await p.click(`.choice[data-ci="${await answerCi(true)}"]`); await p.waitForTimeout(80);
        ok(await p.evaluate(() => /−6 m/.test((document.querySelector(".combo") || {}).textContent || "")), "ambiance : le combo se lit en profondeur");
        await p.goto(URL + "#/settings"); await p.waitForTimeout(300); await p.click('[data-amb="off"]'); await p.waitForTimeout(80);
        ok(await p.evaluate(() => AA.S.profile.amb === "off" && AA.fx.dive.level() === 0 && AA.fx.dive.comboLabel(4) !== "−12 m"), "ambiance : réglable et coupable dans les paramètres");
        await ctx.close(); }
    }],
    ["Apnée : aucun équipement de bouteille sur la carte et l’avatar", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p); await p.reload(); await ready(p);
        const r = await p.evaluate(async () => {
          const out = {}, av = (st, lvl) => { const a = AA.avatar; return a.svg({ kind: "diver", skin: 1, hair: 0, hairC: 0, suit: 0, id: "" }, lvl); };
          AA.univers.use("apnee"); AA.ui.applyTheme(); AA.router.go("map/ap-init"); await new Promise(r => setTimeout(r, 900));
          out.apnTank = !!document.querySelector("#diver .dv-tank"); out.apnDiver = !!document.querySelector("#diver svg");
          out.apnAva = av(0, 30); out.apnName = AA.avatar.formName({ kind: "diver" }, 10);
          AA.univers.use("bouteille"); AA.ui.applyTheme(); AA.router.go("map/n1"); await new Promise(r => setTimeout(r, 900));
          out.botTank = !!document.querySelector("#diver .dv-tank"); out.botAva = av(0, 30); out.botName = AA.avatar.formName({ kind: "diver" }, 10);
          return out;
        });
        ok(r.apnDiver && !r.apnTank && r.botTank, "carte : le plongeur d’apnée n’a pas de bouteille, celui de la bouteille en garde une");
        ok(r.apnAva !== r.botAva && !/#F0B73A/.test(r.apnAva) && /#F0B73A/.test(r.botAva), "avatar : pas de bloc jaune en apnée, présent en bouteille");
        ok(!/détendeur|regulator/i.test(r.apnName) && /détendeur|regulator/i.test(r.botName), "évolution d’avatar : plus de « Bloc et détendeur » en apnée");
        await ctx.close(); }
    }],
    ["Tuteur : en apnée, aucune suggestion vers la bouteille et toutes exécutables", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p); await p.reload(); await ready(p);
        const r = await p.evaluate(async () => {
          const S = AA.S, T = AA.tutor, C = AA.content, U = AA.univers, today = AA.u.today();
          /* Notions fragiles et en bonne voie dans les deux disciplines (cours de bouteille certifiés, apnée entamée). */
          const bot = C.full.modules.filter(m => U.ofModule(m.id) === "bouteille").slice(0, 12), apn = C.full.modules.filter(m => U.ofModule(m.id) === "apnee");
          U.use("bouteille");
          bot.forEach(m => { S.read[m.id] = { e: today }; T.notions(m.id).slice(0, 2).forEach((n, i) => { S.nstat[n.id] = { h: i ? "1011" : "0100", n: 4, ok: 2, d: today }; }); });
          U.use("apnee"); AA.ui.applyTheme(); AA.path.applyLevel("a1"); S.read[apn[0].id] = { e: today };
          const seenGo = [], seenQ = [], sheets = [];
          const go0 = AA.router.go, q0 = AA.quiz.start, sh0 = AA.ui.sheet;
          AA.router.go = (to, ...a) => { seenGo.push(String(to)); };
          AA.quiz.start = (mode, qs, o) => { seenQ.push({ mode, n: (qs || []).length, bad: (qs || []).filter(q => q && q.m && U.ofModule(q.m) !== "apnee").length }); };
          AA.ui.sheet = (h) => { sheets.push(String(h).replace(/<[^>]+>/g, " ")); };
          const acts = T.actions(), keys = acts.map(a => a.k);
          acts.forEach(a => { try { a.run(); } catch (e) { sheets.push("ERREUR " + e.message); } });
          AA.router.go = go0; AA.quiz.start = q0; AA.ui.sheet = sh0;
          const bad = seenGo.filter(x => /^lesson\/(.+)/.test(x) && U.ofModule(x.replace("lesson/", "")) !== "apnee");
          return { keys, seenGo, seenQ, sheets, bad, gaps: T.gaps().length, weak: T.weakNotions().length, prove: T.toProve ? T.toProve().length : 0 };
        });
        ok(r.keys.length >= 1 && r.gaps === 0 && r.weak === 0 && r.prove === 0, "apnée : aucune lacune, notion fragile ou à prouver venue de la bouteille (" + r.keys.join(",") + ")");
        ok(!r.bad.length && r.seenQ.every(q => q.bad === 0 && q.n > 0), "apnée : aucune suggestion ne mène à un cours ou à des questions de bouteille");
        ok(!r.sheets.length, "apnée : chaque suggestion s’exécute (pas de « Aucun cours lu » ni de « Lis d’abord ») " + r.sheets.join(" | ").slice(0, 100));
        await ctx.close(); }
    }],
  ];
};
