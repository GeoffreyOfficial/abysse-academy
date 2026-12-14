/* e2e · quiz, maîtrise, procédures, calculs, vrai/faux
   Chaque section est [nom, fonction]. Lancer : node tests/e2e.test.js <mot du nom>.
   Outils fournis par tests/e2e/lib.js (b = navigateur, URL, ok, errs, newPage, ready, unfold, seed). */
"use strict";
module.exports = E => {
  const { b, URL, ok, errs, say, newPage, ready, unfold, seed, fs, path, ROOT, PORT } = E;
  return [
    ["Procédures d’urgence et calculs à taper (2.5)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844, true); await p.goto(URL); await seed(p); await p.reload(); await ready(p); await p.waitForTimeout(200);
        await p.goto(URL + "#/procs"); await p.waitForTimeout(300);
        ok((await p.$$(".pr-item")).length >= 18, "procédures : page dédiée, tous les niveaux");
        await p.click('[data-pr="proc-n2-assist"]'); await p.waitForTimeout(300);
        ok((await p.$$(".ord-pool .ord-it")).length >= 13, "procédures : longue liste de gestes avec pièges");
        const steps = await p.evaluate(() => AA.content.qById["proc-n2-assist"].steps.flat());
        for (const s of steps) { await p.evaluate(x => [...document.querySelectorAll(".ord-pool .ord-it")].find(b => b.dataset.p === x).click(), s); await p.waitForTimeout(30); }
        await p.click("#ordGo"); ok(await p.waitForSelector(".feedback.ok", { state: "attached", timeout: 5000 }).then(() => true, () => false) && (await p.$$(".cx-ord .cx-r.ok")).length === steps.length && !(await p.$(".cx-ord .cx-r.bad")), "procédures : bon enchaînement validé");
        ok(await p.evaluate(() => !!(AA.S.procs || {})["proc-n2-assist"]), "procédures : réussite enregistrée");
        await p.evaluate(() => AA.quiz.procs([AA.content.qById["proc-n1-perte"]])); await p.waitForTimeout(300);
        const fl = await p.evaluate(() => AA.content.qById["proc-n1-perte"]), bad = [fl.steps[0][0], fl.extra[0]];
        for (const s of bad) { await p.evaluate(x => [...document.querySelectorAll(".ord-pool .ord-it")].find(b => b.dataset.p === x).click(), s); await p.waitForTimeout(30); }
        await p.click("#ordGo"); ok(await p.waitForSelector(".feedback.bad", { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.$(".cx-ord .cx-traps .cx-trapit") && await p.$(".cx-ord .cx-c.ans.miss .cx-tag.miss") && await p.$(".cx-ord .cx-sum .cx-chip.trap"), "procédures : erreur corrigée avec le bon enchaînement");
        ok(await p.evaluate(() => { const ids = []; for (let k = 0; k < 4; k++) AA.quiz.examPlan("n2", true).forEach(q => q.proc && ids.push(q.id)); return ids.length === 8; }), "procédures : 2 par brevet blanc complet");
        ok(await p.evaluate(() => { const D = AA.fix.orderDiag(["a", "b", "c", ["d", "e"], "f"], ["b", "a", "c", "e", "x", "f"]);
          return D.good === 3 && D.swaps === 1 && D.traps === 1 && D.missing === 1 && D.moved === 0 && D.rows[3].ok && D.rows[0].yt[0] === "swap" && D.rows[1].yt[0] === "swap" && D.rows[4].yt[0] === "trap" && D.rows[4].at[0] === "miss"; }),
          "correction d’un ordre : inversion, piège, oubli et ordre libre reconnus");
        ok(await p.evaluate(() => { const D = AA.fix.orderDiag(["a", "b", "c", "d"], ["a", "c", "d"]); return D.missing === 1 && D.rows[1].yt[0] === "move" && D.rows[3].yt[0] === "empty" && D.rows[1].at[0] === "miss"; }),
          "correction d’un ordre : geste oublié, gestes décalés et case vide");
        const typed = await p.evaluate(() => { const G = AA.game, k = G.genKeys().find(k => AA.quiz.canType(G.gen(k))), q = G.gen(k); AA.quiz.start("place", [q], { title: "t" }); return q.c[q.a]; });
        await p.waitForTimeout(250); await p.evaluate(() => { AA.ctx.items[0].inp = true; AA.router.refresh(); }); await p.waitForTimeout(250);
        await p.fill("#numv", typed.replace(/\s*[^\d,.\s-].*$/, "")); await p.click("#numGo"); ok(await p.waitForSelector(".numres.good", { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.$(".feedback.ok"), "calcul à taper : bonne réponse acceptée (virgule, sans unité)");
        ok(await p.evaluate(() => { const q = { calc: true, c: ["12 min", "15 min", "9 min", "20 min"], a: 0 }; return AA.quiz.canType(q) && AA.quiz.numOf("12,0") === 12 && AA.quiz.numOf("1 234,5 L") === 1234.5 && AA.quiz.numTol(q) >= .5 && AA.quiz.numTol(q) < 1.5; }), "calcul à taper : tolérance et lecture des nombres");
        await ctx.close(); }
    }],
    ["Maîtrise exigeante et cohérente (2.7)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await ready(p);
        await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; AA.path.applyLevel("n1"); S.profile.goal = "n2"; AA.store.save(true); });
        await p.reload(); await ready(p);
        const r = await p.evaluate(() => { const C = AA.content, G = AA.game, T = AA.tutor;
          const n1 = T.levelSum("n1");
          C.questions.filter(q => C.byId[q.m].world === "n2").slice(0, 40).forEach((q, i) => G.record(q, i % 5 !== 0));
          const L = T.levelSum("n2"), mean = Math.round(100 * L.all.reduce((a, x) => a + (T.mastery(x.n.id) || 0), 0) / L.n);
          const sum = L.solid + L.proving + L.work + L.acq + L.untested + L.unread;
          const solidOk = L.all.filter(x => T.solid(x.n.id)).length === L.solid && L.all.every(x => T.solid(x.n.id) === (x.m >= T.RULE.solid));
          /* Une notion réussie 6 fois le même jour, dans un seul format : pas solide. */
          const nid = "archimede:poussee", q = T.qsOf(nid)[0]; AA.S.read.archimede = { e: AA.u.today() }; delete (AA.S.nstat || {})[nid];
          for (let i = 0; i < 6; i++) G.record(q, true);
          const sameDay = T.solid(nid), m1 = T.mastery(nid);
          const rec = AA.S.nstat[nid]; rec.dk = [AA.u.addDays(-6), AA.u.addDays(-3), AA.u.today()]; rec.f = ["quiz:module", "vraifaux"];
          const spaced = T.solid(nid), m2 = T.mastery(nid);
          G.record(q, false); const afterErr = T.solid(nid), m3 = T.mastery(nid);
          return { n1, pct: L.pct, mean, sum, n: L.n, solid: L.solid, solidOk, sameDay, m1, spaced, m2, afterErr, m3 }; });
        ok(r.n1.acq === r.n1.n && r.n1.pct === 50, "brevet obtenu : notions « à confirmer » à 50 %, pas 0 % (" + r.n1.pct + " %)");
        ok(r.pct < 25 && r.solid === 0, "quelques quiz sans lire le cours : maîtrise basse (" + r.pct + " %), aucune notion solide");
        ok(r.pct === r.mean && r.sum === r.n && r.solidOk, "le pourcentage et les compteurs disent la même chose");
        ok(!r.sameDay && r.m1 < .8, "6 bonnes réponses le même jour dans un seul format : pas encore solide (" + Math.round(r.m1 * 100) + " %)");
        ok(r.spaced && r.m2 >= .8, "réussites sur 3 jours et 2 formats : notion solide");
        ok(!r.afterErr && r.m3 < .8, "une erreur récente : la notion n’est plus solide");
        await p.evaluate(() => { location.hash = "#/diagnostic"; }); await p.waitForTimeout(400);
        const d = await p.evaluate(() => ({ crit: document.querySelectorAll(".mq-crit li").length, counts: document.querySelectorAll(".mq-counts .chip").length, rules: !!document.querySelector(".mq-rules") }));
        ok(d.crit > 0 && d.counts >= 2 && d.rules, "diagnostic : critères par notion, compteurs et règle de calcul affichés");
        await ctx.close(); }
    }],
    ["Jamais deux fois la même question dans une série (2.7.1)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p); await p.reload(); await ready(p);
        const r = await p.evaluate(() => {
          const Q = AA.quiz, C = AA.content, GM = AA.games, S = AA.S; S.unlockAll = true;
          C.questions.slice(0, 200).forEach(q => { S.seen[q.id] = 1; S.errors[q.id] = 2; }); 
          const dup = list => { const k = list.map(q => Q.key(q)), id = list.map(q => q.id); return k.length - new Set(k).size + id.length - new Set(id).size; };
          const grab = fn => { AA.ctx = {}; try { fn(); } catch (e) { return "ERR " + e.message; } const it = (AA.ctx.items || []).map(x => x.q); AA.ctx.items = null; return it; };
          const small = C.modules.filter(m => m.world === "n2").sort((a, b) => a.quiz.length - b.quiz.length)[0];
          const modes = {
            module: () => Q.module(u_pick(C.inWorld("n2"))), exam: () => Q.exam(false, "n2"), examFull: () => Q.exam(true, "n2"), place: () => AA.path.startPlacement("n2"),
            tutor: () => AA.tutor.session(), daily: () => Q.daily(), boss: () => Q.boss("n2"), duel: () => Q.duel("A", "B"), five: () => Q.five(), errors: () => Q.errors()
          };
          function u_pick(l) { return l[Math.floor(Math.random() * l.length)]; }
          const out = {};
          Object.entries(modes).forEach(([k, fn]) => { let worst = 0, n = 0; for (let i = 0; i < 15; i++) { const it = grab(fn); if (typeof it === "string") { out[k] = it; return; } n = Math.max(n, it.length); worst = Math.max(worst, dup(it)); location.hash = "#/home"; } out[k] = { worst, n }; });
          let bw = 0, bn = 0; for (let i = 0; i < 15; i++) { GM.begin(GM.mini(small.id)); const l = GM.qs(); bn = Math.max(bn, l.length); bw = Math.max(bw, dup(l)); GM.drop(); }
          out.gardien = { worst: bw, n: bn };
          /* Un doublon connu du contenu ne passe pas, et la série garde sa longueur. */
          const a = C.qById["pa20-0"], b2 = C.qById["n3-autonomie-1"]; const u1 = Q.uniq([a, b2, a].concat(C.byId.physio.quiz.slice(2, 8)), "module");
          out.known = { n: u1.length, dup: dup(u1) };
          return out; });
        Object.entries(r).filter(([k]) => k !== "known").forEach(([k, v]) => ok(typeof v === "object" && v.worst === 0 && v.n > 0, `${k} : aucune question répétée sur 15 tirages (${typeof v === "object" ? v.n + " questions" : v})`));
        ok(r.known.dup === 0 && r.known.n === 9, "doublon du contenu (même énoncé, deux identifiants) : écarté et remplacé, la série garde sa longueur");
        await ctx.close(); }
    }],
    ["Refresh x3 : XP identique, aucune popup, même avec une copie Drive périmée (2.69.1)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844, true); await p.goto(URL); await seed(p); await p.reload(); await ready(p);
        /* Premier défi de la semaine (le tirage change chaque semaine) fini et crédité une fois. */
        await p.evaluate(() => { const ch = AA.v19.weekChallenges()[0]; window.__ch = ch; AA.v19.bump(ch.k, ch.n); AA.game.autoClaim(); AA.store.save(true); }); await p.waitForTimeout(500);
        const xp0 = await p.evaluate(() => { window.__stale = JSON.parse(JSON.stringify(Object.assign({}, AA.S, { xp: AA.S.xp - 50, savedAt: Date.now() + 1e7, v19: Object.assign({}, AA.S.v19, { week: { id: AA.S.v19.week.id, c: { [window.__ch.k]: window.__ch.n }, got: {} } }), claimed: {} }))); return AA.S.xp; });
        /* La copie périmée du Drive (défi fini mais « réclamé » absent, plus récente) est fusionnée à chaque démarrage. */
        const r = await p.evaluate(() => { const stale = window.__stale, m = AA.store.merge(AA.S, stale); AA.S = m; AA.v19.resetTotals(); const got = AA.game.autoClaim(); return { got, xp: AA.S.xp, week: AA.S.v19.week.got, id: window.__ch.id }; });
        ok(r.got === 0 && r.xp === xp0 && r.week[r.id], "fusion avec une copie Drive sans « réclamé » : rien n'est recrédité (" + JSON.stringify(r) + ")");
        let toasts = 0;
        for (let i = 0; i < 3; i++) { await p.reload(); await ready(p); await p.waitForTimeout(700); toasts += await p.evaluate(() => document.querySelectorAll(".toast").length); }
        ok(toasts === 0 && await p.evaluate(x => AA.S.xp === x, xp0), "refresh x3 : XP identique, aucune popup");
        await ctx.close(); }
    }],
    ["Plongée du jour sans jumelles, XP créditée sans bouton (2.38.0)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844, true); await p.goto(URL); await seed(p); await p.reload(); await ready(p);
        const r = await p.evaluate(() => {
          const Q = AA.quiz, C = AA.content, G = AA.game, S = AA.S; S.unlockAll = true;
          C.modules.forEach(m => (S.read[m.id] = { e: AA.u.today() }));
          let worst = 0, vf = 0; const lens = new Set();
          for (let i = 0; i < 60; i++) { Q.daily(); const it = AA.ctx.items.map(x => x.q); lens.add(it.length); vf += it.filter(q => q.vf).length; worst = Math.max(worst, Q.twinsIn(it).length); location.hash = "#/home"; }
          /* Le cas vu par Geoffrey : un calcul tiré au hasard et la même question à d'autres chiffres. */
          let up = null; for (let i = 0; i < 60 && !up; i++) { const g = G.gen("n1vol"); if (/remonte/.test(g.q)) up = g; }
          const b1 = G.gen("ballon"), fill = C.byId.physio.quiz.slice(2, 8);
          const u1 = Q.uniq([b1, up].concat(fill), "daily");
          /* Une question devenue « Vrai ou faux » et sa jumelle du contenu (même énoncé, autre identifiant). */
          const u2 = Q.uniq([Q.toVf(C.qById["pa20-0"], true), C.qById["n3-autonomie-1"]].concat(fill), "daily");
          return { worst, vf, lens: [...lens], twinCalc: Q.twin(b1, up), u1: [u1.length, Q.twinsIn(u1).length], u2: [u2.length, Q.twinsIn(u2).length] };
        });
        ok(r.worst === 0 && r.vf > 0 && r.lens.length === 1 && r.lens[0] === 10, `plongée du jour : 60 tirages, 10 questions, aucune jumelle même en « Vrai ou faux » (${JSON.stringify(r.lens)}, ${r.vf} vrai/faux)`);
        ok(r.twinCalc && r.u1[0] === 8 && r.u1[1] === 0, "deux calculs de ballon à chiffres différents : un seul garde sa place, l’autre est remplacé");
        ok(r.u2[0] === 8 && r.u2[1] === 0, "une question en « Vrai ou faux » et sa jumelle du contenu ne sortent pas ensemble");
        /* XP directe : les quêtes du jour finies sont créditées une seule fois, sans bouton. */
        const q = await p.evaluate(() => {
          const G = AA.game, S = AA.S, d = AA.u.today(), dq = G.todayQuests(), met0 = G.met;
          dq.forEach(x => delete S.claimed[d + x.id]); delete S.claimed[d + "bonus"];
          G.met = c => dq.some(x => x.test === c) || met0(c);
          const x0 = S.xp, got = G.autoClaim(), x1 = S.xp, again = G.autoClaim();
          G.met = met0;
          return { got, gain: x1 - x0, again, all: dq.every(x => S.claimed[d + x.id]) && !!S.claimed[d + "bonus"] };
        });
        ok(q.got >= 90 && q.gain === q.got && q.again === 0 && q.all, `quêtes du jour finies : +${q.got} XP crédités tout de suite, rien la seconde fois`);
        /* Ancienne sauvegarde avec des défis de la semaine finis mais pas « récupérés » : crédités une fois au démarrage. */
        const xp0 = await p.evaluate(() => { const V = AA.v19, S = AA.S, w = V.week(); V.weekChallenges().forEach(ch => (w.c[ch.k] = 999)); S.days = Array.from({ length: 7 }, (_, i) => AA.u.addDays(-i)); w.got = {}; AA.store.save(true); return S.xp; });
        await p.reload(); await ready(p);
        await p.waitForFunction(() => AA.v19.weekChallenges().every(ch => AA.v19.weekVal(ch) < ch.n || AA.v19.week().got[ch.id]), null, { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(200);
        const m1 = await p.evaluate(() => { const V = AA.v19, w = V.week(), met = V.weekChallenges().filter(ch => V.weekVal(ch) >= ch.n); return { xp: AA.S.xp, n: met.length, each: met.every(ch => w.got[ch.id]), all: met.length < 3 || !!w.got.all }; });
        await p.reload(); await ready(p); await p.waitForTimeout(400);
        const xp2 = await p.evaluate(() => AA.S.xp);
        ok(m1.n >= 2 && m1.all && m1.each && m1.xp - xp0 >= 50 * m1.n + (m1.n === 3 ? 100 : 0) && xp2 === m1.xp, `défis finis d’une ancienne sauvegarde : +${m1.xp - xp0} XP au démarrage, une seule fois`);
        await p.goto(URL + "#/quests"); await p.waitForSelector(".wk-full", { state: "attached", timeout: 5000 });
        ok(!(await p.$("[data-claim],[data-wclaim],[data-evclaim]")) && !/récupérer/i.test(await p.textContent("#view")), "quêtes : plus aucun bouton « récupérer »");
        await ctx.close(); }
    }],
    ["Questions moins répétées, vrai ou faux (2.9.1)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p);
        const r = await p.evaluate(() => { const Q = AA.quiz, C = AA.content, m = C.byId.physio, S = AA.S; S.recentQ = [];
          const ids = () => AA.ctx.items.map(it => String(it.q.id).replace(/^vf:/, ""));
          Q.module(m); const a = ids(); location.hash = "#/home"; Q.module(m); const b2 = ids(); location.hash = "#/home";
          const overlap = b2.filter(id => a.includes(id)).length;
          window.AA_PLAIN = 0; let vfN = 0, vfOkAll = true; for (let i = 0; i < 6; i++) { Q.module(m); AA.ctx.items.forEach(it => { if (it.q.vf) { vfN++; const o = C.qById[it.q.vf]; vfOkAll = vfOkAll && it.q.c.length === 2 && it.order.join() === "0,1" && (it.q.a === 0) === (it.q.vfShown === o.a) && AA.vf.isStatement(it.q.q.replace(/^Vrai ou faux \? /, "")); } }); location.hash = "#/home"; }
          window.AA_PLAIN = 1;
          const q = C.qById["physio-7"], t1 = Q.toVf(q, true), t0 = Q.toVf(q, false);
          Q.exam(false, "n2"); const exVf = AA.ctx.items.some(it => it.q.vf); location.hash = "#/home";
          return { overlap, vfN, vfOkAll, t1: t1.a === 0 && t1.q.includes(q.c[q.a]), t0: t0.a === 1 && t0.vfShown !== q.a && AA.vf.isStatement(t0.q.replace(/^Vrai ou faux \? /, "")), neg: !Q.vfOk(C.qById["accidents-5"]), exVf, rec: S.recentQ.length > 0 && S.recentQ.length <= 150 }; });
        ok(r.overlap <= 5, `séries d’un même thème : ${r.overlap} question(s) sur 10 reprises de la série précédente (maxi 5)`);
        ok(r.rec, "mémoire des questions servies : bornée à 150");
        ok(r.vfN >= 6 && r.vfOkAll, `vrai ou faux dans les séries de thème (${r.vfN} sur 6 séries), réponse juste et ordre Vrai / Faux fixe`);
        ok(r.t1 && r.t0, "vrai ou faux : proposition vraie ou fausse correctement corrigée");
        ok(r.neg && !r.exVf, "vrai ou faux : jamais sur une question négative ni en brevet blanc");
        await ctx.close(); }
    }],
    ["Questions croisées et à plusieurs réponses", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p);
        const r = await p.evaluate(() => { const Q = AA.quiz, C = AA.content, T = AA.tutor; window.AA_PLAIN = 0;
          C.inWorld("n2").forEach(m => T.isRead(m.id) || (AA.S.read[m.id] = { e: AA.u.today() }));
          let mul = 0, cross = 0, crossOk = true;
          for (let i = 0; i < 4; i++) { Q.module(C.byId.dalton); AA.ctx.items.forEach(it => { if (it.q.type === "multi") mul++; if (it.q.mods) { cross++; crossOk = crossOk && it.q.mods.includes("dalton"); } }); location.hash = "#/home"; }
          const ex = Q.examPlan("n2", true), exMix = ex.filter(q => q.mods || q.type === "multi").length;
          const pool = Q.mixPool(C.inWorld("n2").map(m => m.id), false);
          /* Une croisée dont un cours n'est pas lu ne sort pas. */
          const x = C.mix.find(q => q.mods && q.mods.includes("pression")); const keep = AA.S.read.pression; delete AA.S.read.pression;
          const hidden = !Q.mixPlayable(x) && !Q.mixFor("dalton").concat(Q.mixFor("mariotte")).some(q => q.mods && q.mods.includes("pression")); AA.S.read.pression = keep;
          window.AA_PLAIN = 1; let plain = 0; Q.module(C.byId.dalton); AA.ctx.items.forEach(it => { if (it.q.mods || it.q.type === "multi") plain++; }); location.hash = "#/home";
          return { mul, cross, crossOk, exMix, pool: pool.length, poolQcm: pool.every(q => q.type !== "multi"), hidden, plain }; });
        ok(r.mul === 4 && r.cross >= 3 && r.crossOk, `série de thème : 1 question à plusieurs réponses et 1 croisée (3 séries sur 4 au moins, l’écart des questions jumelles en écarte parfois une) qui touche le thème (${r.mul}/4, ${r.cross}/4)`);
        ok(r.exMix >= 4, `brevet blanc complet : ${r.exMix} questions croisées ou à plusieurs réponses`);
        ok(r.pool >= 10 && r.poolQcm, `boss N2 : ${r.pool} questions croisées dans le tirage, toutes en QCM`);
        ok(r.hidden, "une question croisée ne sort pas tant qu’un de ses cours n’est pas lu");
        ok(r.plain === 0, "AA_PLAIN : aucune question croisée ni à plusieurs réponses injectée");
        /* Jouer une question à plusieurs réponses : sélection exacte = juste, sinon raté. */
        const play = async (good) => {
          await p.evaluate(() => { const Q = AA.quiz, q = AA.content.qById["mu-dalton-1"]; Q.start("drill", [q, AA.content.qById["dalton-1"]], { title: "Test", back: "home" }); });
          await p.waitForSelector("#mx .mx-o", { timeout: 5000 });
          const disabled = await p.evaluate(() => document.querySelector("#mxGo").disabled);
          await p.evaluate(g => { const q = AA.content.qById["mu-dalton-1"], want = g ? q.ok : q.ok.slice(0, 1); want.forEach(i => document.querySelector(`#mx .mx-o[data-mo="${i}"]`).click()); }, good);
          const sel = await p.evaluate(() => document.querySelectorAll("#mx .mx-o.sel").length);
          await p.click("#mxGo"); await p.waitForSelector(".feedback", { timeout: 5000 });
          return p.evaluate(() => ({ ok: !!document.querySelector(".feedback.ok"), miss: document.querySelectorAll(".mx-o.miss").length, chip: !!document.querySelector(".mx-chip"), list: document.querySelectorAll("#mx .mx-o .cx-tag").length === AA.content.qById["mu-dalton-1"].opts.length ? document.querySelectorAll("#mx .cx-tag.m-miss").length + 1 : 0, sel: AA.ctx.answers[0].sel.length }))
            .then(o => Object.assign(o, { disabled, selN: sel }));
        };
        const g = await play(true), w = await play(false);
        ok(g.disabled && g.chip && g.ok && g.miss === 0 && g.sel === g.selN, "plusieurs réponses : bouton inactif sans coche, bonne sélection = bonne réponse");
        ok(!w.ok && w.miss >= 1 && w.list >= 2, "plusieurs réponses : sélection incomplète = raté, oublis montrés et liste des bonnes réponses");
        await p.evaluate(() => { const C = AA.content; AA.quiz.start("drill", [C.mix.find(q => q.mods && q.type !== "multi"), C.qById["dalton-1"]], { title: "Test", back: "home" }); });
        await p.waitForSelector(".qcard .choice", { timeout: 5000 });
        ok(await p.evaluate(() => !!document.querySelector(".mx-cross") && document.querySelectorAll(".qtag .chip").length >= 3), "question croisée : étiquette et titres des cours concernés");
        await ctx.close(); }
    }],
  ];
};
