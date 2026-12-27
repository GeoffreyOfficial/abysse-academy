/* e2e · sauvegardes, brevet blanc, révisions, examens
   Chaque section est [nom, fonction]. Lancer : node tests/e2e.test.js <mot du nom>.
   Outils fournis par tests/e2e/lib.js (b = navigateur, URL, ok, errs, newPage, ready, unfold, seed). */
"use strict";
module.exports = E => {
  const { b, URL, ok, errs, say, newPage, ready, unfold, seed, fs, path, ROOT, PORT } = E;
  return [
    ["Sauvegarde, récupération, brevet blanc, mises en situation (2.9)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await ready(p);
        await p.evaluate(() => { const S = AA.S; S.profile.onboarded = true; S.profile.name = "Test"; S.evoSeen = 9; S.profile.driveNag = "2099-01-01"; S.xp = 321; S.createdAt = "2026-01-01"; S.profile.backupAt = ""; AA.path.applyLevel("n1"); S.profile.goal = "n2"; AA.content.inWorld("n2").forEach(m => (S.read[m.id] = { e: AA.u.today() })); AA.store.save(true); });
        await p.reload(); await ready(p); await p.evaluate(() => { location.hash = "#/home"; }); ok(await p.waitForSelector("#expcard", { state: "attached", timeout: 5000 }).then(() => true, () => false), "rappel d’export : carte de la semaine sur l’accueil (Drive non lié, jamais exporté)");
        await p.click("#explater"); await p.waitForTimeout(200);
        ok(!(await p.$("#expcard")) && await p.evaluate(() => AA.later.is("export")), "rappel d’export : « plus tard » est mémorisé pour de bon (2.70.x)");
        /* Données locales abîmées, copie IndexedDB intacte : tout revient tout seul. */
        await p.evaluate(() => { AA.store.save(true); }); await p.waitForTimeout(400);
        await p.evaluate(() => localStorage.setItem(AA.store.KEY, "{abîmé")); await p.reload(); await ready(p); await p.waitForTimeout(900);
        ok(await p.evaluate(() => AA.S.xp === 321 && !localStorage.getItem("abysse-academy-corrupt") && !document.querySelector(".rec-sheet")), "récupération : données locales abîmées, la copie de l’appareil est restaurée sans rien perdre");
        /* Jeux : les 5 tuiles. */
        await p.evaluate(() => { location.hash = "#/jeux"; }); await p.waitForTimeout(300);
        ok((await p.$$(".g29-tile")).length === 5 && !(await p.$('#view a[href="#/aquarium"]')), "jeux : 5 mises en situation dans l’espace Jeux, plus d’aquarium");
        /* Simulateur de plongée (2.12) : moteur physique et ordinateur fictif. */
        const sim = await p.evaluate(() => { const M = AA.dive.model;
          /* pilote : vise une vitesse en réglant sa flottabilité, s'arrête aux paliers et au palier de sécurité */
          const pilot = (id, fast) => { const s = M.make(id), p0 = M.plan(s.L, s.d); let g = 0, down = s.d === 0;
            while (!s.done && g++ < 400000) { const st = M.plan(s.L, s.d).stops[0], goal = s.m.goal;
              if (down && (goal ? s.goalOk : s.t > 600)) down = false;
              const tg = down ? (goal ? goal.d : 20) : st ? st.d : s.maxD > 10 && s.safeT < 180 ? 5 : 0;
              const want = fast ? 20 : Math.max(down ? -15 : -9, Math.min(9, (s.d - tg) * 3)), v = want / 60, ld = Math.sign(v) * (300 * v * v + M.damp(s) * Math.abs(v)) / 9.81, lf = M.lift(s);
              M.step(s, 0.04, { inf: lf < ld - 0.15, pur: lf > ld + 0.15 }); }
            return { s, p0, d: M.debrief(s) }; };
          const ok = ["stab", "n2", "deep"].map(id => pilot(id)), rush = pilot("n2", true);
          /* sans rien toucher, un gilet un peu trop gonflé emballe la remontée (Mariotte) */
          const r = M.make("n2"); r.bcd += 6; for (let i = 0; i < 1500 && !r.done; i++) M.step(r, 0.04, {});
          /* apnée en remontant */
          const a = M.make("n2"); a.bcd += 3; for (let i = 0; i < 600; i++) M.step(a, 0.04, { hold: true });
          /* 2.12.2 : poumon ballast dans les deux sens, gonflage fin, aide à la stabilisation */
          const neutral = (id, dd) => { const s = M.make(id), P = M.P(dd); s.d = dd; s.v = 0; s.started = true; s.bcd = -(M.base(s.air) + M.SUIT / P) * P; return s; };
          const li = neutral("stab", 12), le = neutral("stab", 12); for (let i = 0; i < 150; i++) { M.step(li, 0.04, { hold: true }); M.step(le, 0.04, { ex: true }); }
          const tap = neutral("stab", 12), b0 = tap.bcd; for (let i = 0; i < 5; i++) M.step(tap, 0.04, { inf: true });
          const drift = neutral("stab", 12); drift.bcd += 0.3 * M.P(12); let dev = 0; for (let i = 0; i < 500; i++) { M.step(drift, 0.04, {}); dev = Math.max(dev, Math.abs(drift.d - 12)); }
          const lungs = li.d < 11.9 && le.d > 12.1 && !le.apnea.length && le.lung < -1, fine = (tap.bcd - b0) / M.P(12) < 0.2, easy = dev < 1;
          return { lungs, fine, easy, scores: ok.map(x => x.d.score), deco: ok[1].p0.stops.length > 0 && ok[2].p0.stops.length >= 2, noDeco: ok[0].p0.stops.length === 0,
            rush: rush.d.faults.map(f => f.k), runaway: r.vs > 12 || r.fast.length > 0, apnea: a.apnea.length > 0 }; });
        ok(sim.scores.every(x => x >= 90), `simulateur : une remontée propre (vitesse, paliers, sécurité) donne 90+ sur chaque mission (${sim.scores.join(", ")})`);
        ok(sim.deco && sim.noDeco, "simulateur : paliers obligatoires après 30 m et 40 m, aucun après la plongée à 12 m");
        ok(sim.rush.includes("skip") && sim.rush.includes("fast"), "simulateur : remonter d’un trait = palier sauté et remontée trop rapide au débrief");
        ok(sim.lungs && sim.fine && sim.easy, "simulateur : inspirer fait monter, expirer fait descendre (sans faute d’apnée), une touche de gonflage est fine, et la mission N1 dérive lentement");
        ok(sim.runaway && sim.apnea, "simulateur : le gilet se dilate et la remontée s’emballe ; respiration bloquée en remontant détectée");
        await p.evaluate(() => { location.hash = "#/palier"; }); await p.waitForSelector(".sx-mis", { state: "attached" });
        ok((await p.$$(".sx-mis")).length === 4 && /fictif/.test(await p.textContent(".sx-fict")), "simulateur : 4 missions et mention « modèle fictif »");
        await p.click('.sx-mis[data-m="stab"]'); await p.waitForSelector("#sxGo"); await p.click("#sxGo");
        ok(await p.waitForSelector(".sx-pc #sxD", { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.$(".sx-cv"), "simulateur : la mer en coupe et l’ordinateur de plongée");
        const stageTxt = await p.textContent(".sx-stage");
        ok(!/plafond|danger|trop vite|alarme/i.test(stageTxt) && !(await p.$(".sx-stage .warn, .sx-stage .bad")), "simulateur : pas d’alarme ni de zone rouge pendant la plongée");
        /* Machine chargée (GitHub, sections en parallèle) : la page peut perdre le focus (blur relâche les touches) ; on réessaie, la page au premier plan. */
        for (let tr = 0; tr < 3 && !(await p.evaluate(() => AA.dive.state().d > 1)); tr++) {
          await p.bringToFront(); await p.evaluate(() => { if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); });
          await p.keyboard.down("ArrowDown"); await p.waitForFunction(() => AA.dive.state().d > 1, null, { timeout: 8000 }).catch(() => {}); await p.keyboard.up("ArrowDown");
        }
        ok(await p.evaluate(() => AA.dive.state().d > 1), "simulateur : purger au clavier fait descendre le plongeur");
        const pb = await (await p.$('.sx-btn[data-k="inf"]')).boundingBox(), bcd0 = await p.evaluate(() => AA.dive.state().bcd);
        await p.mouse.move(pb.x + pb.width / 2, pb.y + pb.height / 2); await p.mouse.down(); await p.waitForFunction(b => AA.dive.state().bcd > b + 1, bcd0, { timeout: 5000 }).catch(() => {}); await p.mouse.up();
        ok(await p.evaluate(b => AA.dive.state().bcd > b + 1 && !AA.dive.run().k.inf, bcd0), "simulateur : bouton « Gonfler » maintenu puis relâché");
        await p.keyboard.down("e"); await p.waitForTimeout(400); const exOn = await p.evaluate(() => AA.dive.state().ex && !!document.querySelector('.sx-btn[data-k="ex"].on')); await p.keyboard.up("e");
        ok(exOn && await p.evaluate(() => !AA.dive.run().k.ex && /Tenu \d+ s sur 20/.test(document.querySelector("#sxGs").textContent)), "simulateur : bouton « Expirer » (touche E) et compteur de stabilisation");
        await p.evaluate(() => { const s = AA.dive.state(); s.maxD = 12; s.d = 0.3; s.v = -0.3; s.started = true; });
        ok(await p.waitForSelector(".sx-chart", { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.$(".sx-fault") && await p.evaluate(() => (AA.S.games.palier || {}).m.stab != null), "simulateur : débrief avec profil, erreurs expliquées, score enregistré");
        /* Chasse aux erreurs. */
        await p.evaluate(() => { location.hash = "#/chasse"; }); await p.waitForTimeout(300);
        const bad = await p.evaluate(() => AA.g29.state.chasse().items.map((x, k) => x.bad ? k : -1).filter(k => k >= 0));
        ok(bad.length >= 3 && bad.length <= 5 && (await p.$$(".ch-it")).length === 10 && !/\d \/ \d/.test(await p.textContent(".g29-scene")), "chasse aux erreurs : 10 observations, 3 à 5 erreurs, nombre exact caché");
        /* Partie ratée : valider trop tôt révèle les erreurs manquées. */
        await p.click(`.ch-it[data-k="${bad[0]}"]`); await p.waitForTimeout(350); await p.click("#chDone"); ok(await p.waitForSelector(".g29-end", { state: "attached", timeout: 5000 }).then(() => true, () => false) && (await p.$$(".rv.ch-missed")).length === bad.length - 1 && await p.$(".ch-okl"), "chasse aux erreurs : valider trop tôt = erreurs manquées montrées, leurres expliqués");
        await p.click("#chAgain"); await p.waitForTimeout(300);
        const bad2 = await p.evaluate(() => AA.g29.state.chasse().items.map((x, k) => x.bad ? k : -1).filter(k => k >= 0));
        for (const k of bad2) { await p.click(`.ch-it[data-k="${k}"]`); await p.waitForTimeout(300); }
        ok(!(await p.$(".g29-end")), "chasse aux erreurs : la partie ne s’arrête pas seule, c’est au joueur de valider");
        await p.click("#chDone"); ok(await p.waitForSelector(".g29-end", { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.evaluate(() => AA.S.games.chasse && AA.S.games.chasse.best >= 0), "chasse aux erreurs : victoire, temps enregistré, erreurs expliquées");
        /* Signes sous l'eau. */
        await p.evaluate(() => { location.hash = "#/signes"; }); await p.waitForTimeout(300); await p.click("#sgGo"); await p.waitForTimeout(200);
        for (let i = 0; i < 10; i++) { const j = await p.evaluate(() => { const s = AA.g29.state.signes(); return s.rounds[s.k].i; }); await p.click(`[data-j="${j}"]`); await p.waitForTimeout(650); }
        ok(await p.$(".g29-end") && await p.evaluate(() => AA.S.games.signes.best === 10), "signes sous l’eau : 10 signes, score parfait enregistré");
        /* Sauvetage chrono. */
        await p.evaluate(() => { location.hash = "#/sauvetage/proc-n2-air"; }); await p.waitForTimeout(300);
        ok(/Panne d’air/.test(await p.textContent(".g29-scene")), "sauvetage chrono : procédure choisie par lien");
        const ex = await p.evaluate(() => AA.g29.state.sauvetage().pool.findIndex(x => x.gi < 0)); await p.click(`.sv-it[data-k="${ex}"]`); await p.waitForTimeout(600);
        ok(await p.evaluate(() => AA.g29.state.sauvetage().pen === 8), "sauvetage chrono : un geste dangereux coûte 8 s");
        for (let i = 0; i < 12; i++) { const k = await p.evaluate(() => { const s = AA.g29.state.sauvetage(); if (s.done) return -1; return s.pool.findIndex(x => !x.used && x.gi === s.gi && s.left.includes(x.txt)); }); if (k < 0) break; await p.click(`.sv-it[data-k="${k}"]`); await p.waitForTimeout(120); }
        ok(await p.$(".g29-end") && await p.evaluate(() => AA.S.games.sauvetage.by["proc-n2-air"] > 0), "sauvetage chrono : procédure terminée, temps enregistré par situation");
        ok(await p.evaluate(() => document.querySelectorAll(".cx-live .cx-l.done").length >= 4 && !!document.querySelector(".cx-traps .cx-trapit")), "sauvetage chrono : correction avec les gestes faits et le piège touché");
        /* Incident en direct. */
        await p.evaluate(() => { location.hash = "#/incident/air"; }); await p.waitForTimeout(300); await p.click("#inGo"); await p.waitForTimeout(200);
        for (let i = 0; i < 5; i++) { const k = await p.evaluate(() => { const s = AA.g29.state.incident(); return s.inc.steps[s.k].c.findIndex(c => c.ok); }); await p.click(`[data-i="${k}"]`); await p.waitForTimeout(1450); }
        ok(/maîtrisé/.test(await p.textContent(".g29-end h2")) && await p.evaluate(() => AA.S.games.incident.best === 5), "incident en direct : 5 bonnes décisions, incident maîtrisé");
        /* Brevet blanc : salle d'examen et certificat. */
        await p.evaluate(() => { location.hash = "#/home"; }); await p.waitForTimeout(200);
        await p.evaluate(() => AA.quiz.exam(false, "n2")); ok(await p.waitForSelector(".ex-tbar", { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.$(".ex-hall") && await p.$(".ex-intro"), "brevet blanc : annonce, temps qui file et poissons");
        await p.evaluate(() => { const c = AA.ctx; c.items.forEach((it, i) => c.answers.push({ q: it.q, ok: i % 5 !== 0 })); c.done = true; AA.router.refresh(); }); ok(await p.waitForSelector(".cert", { state: "attached", timeout: 5000 }).then(() => true, () => false) && /Test/.test(await p.textContent(".cert")) && /16/.test(await p.textContent(".cert-score")) && /très bien/i.test(await p.textContent(".cert-m")), "brevet blanc : certificat au nom, note et mention");
        ok(await p.evaluate(() => /<html/.test(AA.cert.doc({ name: "A", score: 9, date: "2026-11-27", lv: "N2", full: true })) && AA.cert.mention(9) === "no"), "brevet blanc : certificat imprimable, attestation sous 10");
        /* Cursus en carte marine. */
        await p.evaluate(() => { location.hash = "#/cursus"; }); ok(await p.waitForSelector(".road.chart", { state: "attached", timeout: 5000 }).then(() => true, () => false) && (await p.$$(".rd-sound")).length >= 6, "cursus : carte marine avec la profondeur par niveau");
        ok(await p.evaluate(() => !!AA.content.storyById["n2-guidee"]), "aventure : la plongée guidée");
        await ctx.close(); }
      { /* Rien de lisible nulle part : on propose de choisir. */
        const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await ready(p); await p.waitForTimeout(500);
        await p.evaluate(() => localStorage.setItem(AA.store.KEY, "{abîmé")); await p.reload(); await ready(p); ok(await p.waitForSelector(".rec-sheet", { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.evaluate(() => localStorage.getItem("abysse-academy-corrupt") === "{abîmé"), "récupération : écran de choix, données abîmées gardées de côté");
        await p.click("#recfresh"); await p.waitForTimeout(200); await p.click(".sheet-wrap.cf [data-ok]"); await p.waitForTimeout(300);
        ok(!(await p.$(".rec-sheet")) && await p.evaluate(() => !localStorage.getItem("abysse-academy-corrupt")), "récupération : repartir de zéro ferme l’écran");
        await ctx.close(); }
    }],
    ["Sauvegardes", async () => {
      { const { ctx, p } = await newPage(b, 390, 844);
        /* Appareil qui n’a connu que l’Ardoise : on attend la fin du premier lancement puis on efface aussi la copie IndexedDB. */
        await p.goto(URL); await ready(p); await p.waitForTimeout(300); await p.evaluate(() => new Promise(r => { const d = indexedDB.deleteDatabase("abysse-academy"); d.onsuccess = d.onerror = d.onblocked = () => r(); setTimeout(r, 1500); }));
        await p.evaluate(() => { localStorage.clear(); localStorage.setItem("ardoise-n2-v1", JSON.stringify({ xp: 321, pseudo: "Ancien", themes: { pression: { best: 90, tries: 1 } }, stats: {}, days: [] })); });
        await p.reload(); await ready(p); await p.waitForTimeout(300);
        ok(await p.evaluate(() => AA.S.xp === 321 && AA.S.profile.name === "Ancien" && AA.S.schema === AA.store.SCHEMA), "reprise d’une sauvegarde Ardoise N2");
        await p.evaluate(() => { localStorage.setItem("abysse-academy", JSON.stringify({ schema: 2, xp: 777, profile: { name: "V1", onboarded: true }, themes: {}, stats: {} })); });
        await p.reload(); await ready(p); await p.waitForTimeout(300);
        ok(await p.evaluate(() => AA.S.xp === 777 && AA.S.schema === AA.store.SCHEMA && AA.S.aqua && AA.S.profile.textSize === 1 && AA.S.profile.level === "n1" && AA.S.certs.n1 && AA.S.profile.goal), "migration du schéma 2 vers 4 sans perte (profil existant : N1 obtenu)");
        const r = await p.evaluate(async () => {
          const code = await AA.store.toCodeAsync(), back = await AA.store.fromCodeAsync("https://x/#/import/" + code);
          const a = AA.store.parse(AA.store.exportText()); const b2 = AA.u.clone(a); b2.xp = 50; b2.themes = { dalton: { best: 100, tries: 3 } }; b2.savedAt = a.savedAt + 1000;
          const m = AA.store.merge(a, b2);
          return { code: code.startsWith("AA3.") || !AA.store.canCompress, round: back && back.xp === AA.S.xp, merge: m.xp === a.xp && m.themes.dalton && m.themes.dalton.best === 100 };
        });
        ok(r.code && r.round, "code de transfert compressé : aller-retour");
        ok(r.merge, "fusion : XP maximal et thèmes des deux côtés");
        /* 2.56 : « dernière sauvegarde », export/import et restauration d'une copie de secours. */
        const bk = await p.evaluate(async () => {
          const S = AA.S, T = AA.u.today(), back = n => { const d = new Date(T + "T00:00:00"); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); };
          S.profile.backupAt = ""; const never = AA.backupStatus(S, 0);
          S.profile.backupAt = T; const fresh = AA.backupStatus(S, 0);
          S.profile.backupAt = back(10); const mid = AA.backupStatus(S, 0);
          S.profile.backupAt = back(45); const old = AA.backupStatus(S, 0);
          const viaDrive = AA.backupStatus(S, Date.now() - 864e5);
          /* aller-retour fichier : exporter, abîmer, réimporter en remplaçant */
          S.xp = 4321; S.profile.name = "Aller-retour"; AA.store.save(true);
          const txt = AA.store.exportText(); S.xp = 1; AA.store.save(true);
          const bad = AA.store.importText("{pas du json", "replace");
          const okImp = AA.store.importText(txt, "replace");
          const xpBack = AA.S.xp, nameBack = AA.S.profile.name;
          /* copie de secours puis restauration */
          AA.S.xp = 4321; AA.store.save(true); await AA.store.snapshot("import"); const list = await AA.store.snapshots();
          AA.S.xp = 5; AA.store.save(true); const rest = await AA.store.restoreSnapshot(list[0].key);
          return { never: never.level + never.days, fresh: fresh.level + fresh.days, mid: mid.level, old: old.level, viaDrive: viaDrive.days, bad, okImp, xpBack, nameBack, listN: list.length, rest, xpRest: AA.S.xp };
        });
        ok(bk.never === "badnull" && bk.fresh === "ok0" && bk.mid === "warn" && bk.old === "bad" && bk.viaDrive === 1, "dernière sauvegarde : jamais / aujourd’hui / 10 j / 45 j, et le Drive compte aussi");
        ok(bk.bad === false && bk.okImp && bk.xpBack === 4321 && bk.nameBack === "Aller-retour", "export puis import : fichier abîmé refusé, progression identique après import");
        ok(bk.listN >= 1 && bk.rest && bk.xpRest === 4321, "copie de secours restaurée telle qu’enregistrée");
        await p.evaluate(() => { AA.S.profile.backupAt = ""; AA.router.go("backup", {}, true); }); await p.waitForSelector("#lastbk");
        ok(await p.evaluate(() => document.querySelector("#lastbk").dataset.level === "bad" && /jamais/.test(document.querySelector("#lastbk").textContent)), "écran Sauvegarde : « Dernière sauvegarde : jamais » en alerte");
        await p.evaluate(() => { const o = navigator.canShare; Object.defineProperty(navigator, "canShare", { value: () => false, configurable: true }); AA.pwa.saveFile = () => {}; document.querySelector("#sendfile").click(); });
        await p.waitForFunction(() => document.querySelector("#lastbk") && document.querySelector("#lastbk").dataset.level === "ok");
        ok(await p.evaluate(() => /aujourd/.test(document.querySelector("#lastbk").textContent)), "après l’envoi d’un fichier : « aujourd’hui », en vert");
        await ctx.close(); }
    }],
    ["Révisions, Explique-moi, hors ligne, carnet (1.7)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p); await p.reload(); await ready(p); await p.waitForTimeout(200);
        await p.goto(URL + "#/lesson/pression"); await p.waitForTimeout(300); await p.click("#dive"); await p.waitForTimeout(300);
        /* Les séries de cours mêlent des calculs générés : on passe ceux du début pour tomber sur une vraie question. */
        for (let k = 0; k < 6 && !(await p.evaluate(() => AA.content.questions.some(x => x.q === document.querySelector("#qtext").textContent))); k++) { await p.click('.choice[data-ci="0"]'); await p.waitForTimeout(150); await p.click("#nextq"); await p.waitForTimeout(200); }
        const wrongCi = await p.evaluate(() => { const q = document.querySelector("#qtext").textContent; const Q = AA.content.questions.find(x => x.q === q); return Q ? (Q.a + 1) % Q.c.length : 0; });
        await p.click(`.choice[data-ci="${wrongCi}"]`); ok(await p.waitForSelector("#qexp", { state: "attached", timeout: 5000 }).then(() => true, () => false), "erreur : bouton « Explique-moi »");
        await p.click("#qexp"); await p.waitForTimeout(300);
        ok((await p.$$(".exp-bars .exp-dot")).length >= 3 && await p.$(".exp-step"), "Explique-moi : mini-cours en étapes");
        { const e0 = await p.textContent(".exp-step .eyebrow"); await p.waitForTimeout(7000); ok((await p.textContent(".exp-step .eyebrow")) === e0, "Explique-moi : pas d’avance automatique"); }
        ok(await p.evaluate(() => { const q = AA.content.questions.find(x => x.q === document.querySelector("#qtext").textContent); return !!q && document.querySelector(".exp-step").textContent.includes(q.q); }), "Explique-moi : part de la question ratée");
        const s1 = await p.textContent(".exp-step .eyebrow"); await p.click("#expN"); await p.waitForTimeout(150); ok((await p.textContent(".exp-step .eyebrow")) !== s1, "Explique-moi : étape suivante");
        await p.click(".exp-end [data-no]"); await p.waitForTimeout(150);
        ok(await p.evaluate(() => Object.keys(AA.S.qsrs || {}).length >= 1 && Object.values(AA.S.qsrs)[0].b === 0), "erreur : la question revient demain (révisions espacées)");
        await p.evaluate(() => { const q = AA.content.byId.pression.quiz[1]; AA.S.qsrs[q.id] = { b: 2, due: "2000-01-01", t: 1 }; AA.store.save(true); });
        await p.goto(URL + "#/reviser"); await p.waitForTimeout(300); ok(/à revoir/.test(await p.textContent('.tile[data-t="srs"]')), "Entraîner : révisions espacées du jour");
        await p.click('.tile[data-t="srs"]'); ok(await p.waitForSelector(".qcard", { state: "attached", timeout: 5000 }).then(() => true, () => false), "révisions espacées : la série démarre");
        await p.goto(URL + "#/home"); await p.waitForTimeout(300); await p.click(".pill.net"); await p.waitForTimeout(400);
        ok((await p.$$(".net-row")).length >= 3, "indicateur hors ligne et sauvegarde");
        await p.keyboard.press("Escape");
        await p.goto(URL + "#/carnet"); await p.waitForTimeout(300); await p.click(".carnet-row [data-instr] >> nth=0"); await p.waitForTimeout(200);
        await p.fill("#iname", "Moniteur Test"); await p.click("#isave"); await p.waitForTimeout(300);
        ok(await p.evaluate(() => Object.keys(AA.S.instr).length === 1), "carnet : thème validé par un moniteur");
      
        await ctx.close(); }
    }],
    ["Examens, fiches, lecture (1.8)", async () => {
      { const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await seed(p); await p.reload(); await ready(p); await p.waitForTimeout(200);
        await p.goto(URL + "#/examen/n2/quick"); ok(await p.waitForSelector('.ex-fmt.on[data-ef="quick"]', { state: "attached", timeout: 5000 }).then(() => true, () => false) && await p.$(".ex-spec .ex-dl"), "examen : choix du format, barème et déroulement");
        await p.click('[data-ew="n3"]'); await p.waitForTimeout(150); ok(/Niveau 3|N3/.test(await p.textContent(".ex-spec h3")), "examen : choix du niveau");
        ok(/pas encore lus/.test(await p.textContent(".ex-spec")), "examen : indique les cours pas encore lus");
        await p.evaluate(() => AA.content.inWorld("n3").forEach(m => (AA.S.read[m.id] = { e: AA.u.today() })));
        await p.click('[data-ew="n3"]'); await p.waitForTimeout(150);
        await p.click("#exgo"); ok(await p.waitForSelector(".qcard", { state: "attached", timeout: 5000 }).then(() => true, () => false), "examen N3 : l’épreuve démarre");
        for (let i = 0; i < 30 && !(await p.$(".ex-report")); i++) { const c = await p.$(".choice:not([disabled])"); if (c) await c.click(); await p.waitForTimeout(60); const nx = await p.$("#nextq"); if (nx) await nx.click(); await p.waitForTimeout(60); }
        ok(await p.$(".ex-report .ex-th"), "examen : note par thème et thèmes à retravailler");
        ok(await p.evaluate(() => { const e = AA.S.exams[AA.S.exams.length - 1]; return e && e.world === "n3" && e.by && Object.keys(e.by).length >= 3; }), "examen : résultat enregistré par niveau et par thème");
        await p.goto(URL + "#/fiches/n2"); await p.waitForTimeout(300);
        ok((await p.$$(".fic-preview .fiche")).length >= 11 && await p.$(".fic-preview .f-memo dt"), "fiches : toutes les fiches du niveau");
        const [dl] = await Promise.all([p.waitForEvent("download", { timeout: 5000 }).catch(() => null), p.click("#fdl")]);
        ok(dl && /abysse-fiches-n2\.html/.test(dl.suggestedFilename()), "fiches : fichier à télécharger");
        await p.goto(URL + "#/lesson/pression/memo"); ok(await p.waitForSelector('.fic-link a[href="#/fiches/n2/pression"]', { state: "attached", timeout: 5000 }).then(() => true, () => false), "cours : imprimer la fiche du thème");
        const canSpeak = await p.evaluate(() => AA.a11y.canSpeak);
        if (canSpeak) { await p.click("[data-oral]"); ok(await p.waitForSelector(".oral-bar", { state: "attached", timeout: 5000 }).then(() => true, () => false), "lecture du cours : lecteur affiché"); await p.click("#orStop"); }
        else ok(true, "lecture du cours : synthèse vocale absente ici (bouton masqué)");
        await ctx.close(); }
    }],
  ["Sécurité : sauvegarde et adresse piégées", async () => {
    const { ctx, p } = await newPage(b, 390, 844); await p.goto(URL); await ready(p);
    const n = await p.evaluate(async () => {
      window.__x = 0; const bad = `"'><img src=x onerror="window.__x++">`, o = JSON.parse(AA.store.exportText());
      o.profile.onboarded = true; o.pcBest = bad; o.table = [{ k: bad, p: bad, t: bad, p6: 0, p3: 0, g: "A" }];
      AA.store.importText(JSON.stringify(o), "replace");
      for (const r of ["train", "tables", "flash/" + encodeURIComponent(bad)]) { AA.router.go(r); await new Promise(f => setTimeout(f, 300)); }
      return window.__x;
    });
    ok(n === 0, "aucun code exécuté depuis une sauvegarde ou une adresse piégée");
    const csp = await p.evaluate(() => (document.querySelector('meta[http-equiv="Content-Security-Policy"]') || {}).content || "");
    ok(/script-src 'self'/.test(csp) && !/unsafe-/.test(csp), "règle CSP posée, sans script libre dans la page");
    await ctx.close();
  }]
];
};
