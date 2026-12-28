/* =====================================================================
   Abysse Academy 2.57 · raccourcis clavier (PC) et écran « Nouveautés »
   - Alt+1 à Alt+5 : les cinq onglets ; « ? » : liste des raccourcis ;
     « / » ou Ctrl+K (recherche) et A-D / 1-4 / Entrée (quiz, boss) existaient déjà.
   - « Nouveautés » : après une mise à jour, une carte sur l'accueil résume
     les changements (profile.seenVer). Un nouvel utilisateur ne la voit pas.
   Pour une nouvelle version : ajouter une entrée en TÊTE de NEWS.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, t = AA.t, ui = AA.ui, fx = AA.fx, V = AA.views, L = AA.L;
  const esc = s => u.esc(String(s == null ? "" : s));

  /* ---------- Nouveautés (les plus récentes en premier) ---------- */
  const NEWS = [
    { v: "2.78", fr: ["Questions « Trouve l'erreur » réécrites : consigne claire et une seule réponse juste."], en: ["“Find the mistake” questions rewritten: clear instructions and only one right answer."] },
    { v: "2.77", fr: ["Sécurité renforcée : sauvegardes importées, liens et connexion Google Drive mieux protégés.", "Cours « Anatomie et physiologie » (N2) : un schéma animé suit le trajet de l'O₂ et du CO₂."], en: ["Stronger security: imported backups, links and the Google Drive connection are better protected.", "“Anatomy and physiology” lesson (N2): an animated diagram follows the path of O₂ and CO₂."] },
    { v: "2.76", fr: ["Appli Android : le panneau réseau n'affiche plus « Hors ligne pas encore prêt » quand tout va bien.", "Synchro Drive : tu peux envoyer cet appareil vers Drive ou le remplacer par la copie Drive, avec comparaison et confirmation ; la copie écartée est toujours gardée."], en: ["Android app: the network panel no longer says “Offline not ready yet” when everything is fine.", "Drive sync: you can send this device to Drive or replace it with the Drive copy, with a comparison and confirmation; the discarded copy is always kept."] },
    { v: "2.75", fr: ["Synchro entre le téléphone et l'ordinateur refaite : profil, gardiens vaincus et notions maîtrisées sont réunis, et l'écran Sauvegarde explique les étapes.", "Appli Android : plus de faux « Hors ligne »."], en: ["Sync between phone and computer rebuilt: profile, defeated guardians and mastered topics are merged, and the Backup screen explains the steps.", "Android app: no more false “Offline”."] },
    { v: "2.74", fr: ["Écran de correction refait : le verdict, l'explication, pourquoi c'est faux et les repères sont plus lisibles, avec les actions bien rangées.", "Tables MN90 : la table s'affiche sous tes yeux dans les questions de méthode."], en: ["Redesigned correction screen: verdict, explanation, why it's wrong and key points are easier to read, with neatly arranged actions.", "MN90 tables: the table is shown right there in the method questions."] },
    { v: "2.73", fr: ["Questions d'ordre : réordonne les gestes par glisser-déposer, et la correction montre « Ton ordre » puis « Bon ordre ».", "Combats de boss plus clairs (un bandeau d'état, un effet à la fois, bilan des dégâts) et pastille « Je doute » chez les gardiens et les boss.", "Quiz express : « Recommencer » relance bien le défi, « Plusieurs réponses possibles » est indiqué.", "Cours Ordinateur et Matériel plus visuels, barre d'onglets en paysage, tuiles du Profil, calculatrice et croix de fermeture corrigées."], en: ["Ordering questions: reorder the steps by drag and drop, and the correction shows “Your order” then “Right order”.", "Clearer boss fights (one status banner, one effect at a time, damage summary) and an “I'm unsure” chip with guardians and bosses.", "Quick quiz: “Restart” now restarts the challenge, and “Several answers possible” is shown.", "More visual Dive computer and Equipment lessons, fixes for the landscape tab bar, Profile tiles, calculator and close buttons."] },
    { v: "2.72", fr: ["Signalements : un contrôle anti-robot invisible et une limite de 10 par heure protègent le service des abus.", "Le geste retour du téléphone revient à l'écran précédent au lieu de fermer l'appli.", "Cours de physiologie plus précis et plus visuel, quiz et schémas précisés suite à vos signalements."], en: ["Reports: an invisible anti-bot check and a limit of 10 per hour protect the service from abuse.", "The phone's back gesture returns to the previous screen instead of closing the app.", "More precise and more visual physiology lesson, quizzes and diagrams refined after your reports."] },
    { v: "2.71", fr: ["Le bouton retour du téléphone quitte la série en cours et te ramène à l'écran d'où tu venais, sans boucle.", "« Plus tard » sur l'accueil est mémorisé (Drive, export, positionnement, apnée) et retrouvable dans le Profil.", "Calculatrice : boutons du haut et touche = lisibles en thème clair."], en: ["The phone's back button leaves the current series and takes you back to where you came from, with no loop.", "“Later” on the home screen is remembered (Drive, export, placement, freediving) and can be found again in Profile.", "Calculator: the top buttons and the = key are readable in the light theme."] },
    { v: "2.70", fr: ["« Prochaine étape » alterne maintenant cours et quiz au lieu de t'enchaîner toujours sur un cours.", "Écran de question : la calculatrice est à côté de « Je doute » et l'énoncé n'est plus coupé.", "Synchro : une pastille discrète remplace le message qui restait affiché."], en: ["“Next step” now alternates lessons and quizzes instead of always sending you to a lesson.", "Question screen: the calculator sits next to “I'm unsure” and the question text is no longer cut off.", "Sync: a discreet badge replaces the message that used to stay on screen."] },
    { v: "2.69", fr: ["6 nouveaux thèmes clairs et sombres, et des voix de lecture plus naturelles avec choix de la voix.", "Moins de demandes de connexion Google : un bandeau « Synchro en pause » remplace les fenêtres surprises.", "Transition fluide entre plongée et apnée, poissons dans le bon sens et créatures légendaires très rares dans ton aquarium.", "Correctif : plus de +50 XP recrédités à chaque rafraîchissement ; cours à la même largeur partout."], en: ["6 new light and dark themes, and more natural read-aloud voices with a voice choice.", "Fewer Google sign-in prompts: a “Sync paused” banner replaces surprise pop-ups.", "Smooth switch between scuba and freediving, fish facing the right way and very rare legendary creatures in your aquarium.", "Fix: no more +50 XP re-credited on every refresh; lessons now share one column width."] },
    { v: "2.68", fr: ["Parcours : les étapes Lire, S'entraîner, Gardien et Ancrer sont cliquables, et une étape verrouillée ne se marque plus « Fait » par erreur.", "Faune et flore : 36 cartes en photo, regroupées (espèces protégées, celles qui piquent, à observer), cartes cliquables.", "Apnée : plus aucune bouteille sur le plongeur, dans les scènes et les aventures ; le tuteur ne propose plus de notions de bouteille en apnée.", "Synchro Drive plus fiable, schémas des cours plus lisibles, meilleur affichage sur iPhone."], en: ["Path: the Read, Practise, Guardian and Anchor steps are tappable, and a locked step can no longer be marked “Done” by mistake.", "Wildlife and plants: 36 photo cards, grouped (protected species, those that sting, to spot), tappable cards.", "Freediving: no more scuba tank on the diver, in scenes and adventures; the tutor no longer suggests scuba topics in freediving.", "More reliable Drive sync, clearer lesson diagrams, better display on iPhone."] },
    { v: "2.67", fr: ["Signalement sans réseau : il est enregistré et part tout seul dès que tu es reconnecté (au retour du réseau, à l'ouverture de l'appli, puis toutes les minutes). Tu vois son état dans « Mes signalements »."], en: ["Reporting offline: your report is saved and goes out by itself as soon as you are back online (when the network returns, when you open the app, then every minute). You can see its status in \"My reports\"."] },
    { v: "2.66", fr: ["« Mes signalements » se met à jour tout seul : dès qu'un signalement est traité, tu vois « Corrigé en x.y.z » (ou « Examiné »).", "Un signalement fondé et corrigé te rapporte 15 XP de remerciement (3 par jour au plus)."], en: ["\"My reports\" now updates by itself: as soon as a report is handled, you see \"Fixed in x.y.z\" (or \"Reviewed\").", "A valid report that gets fixed earns you 15 XP as a thank-you (3 per day at most)."] },
    { v: "2.65", fr: ["Nouvelle bannière « mise à jour disponible » : un appui et l'appli se recharge sur la dernière version.", "Signalements : envoi à l'équipe avec un état visible (envoi, envoyé, échec avec réessayer).", "Parcours plus fluide au défilement, lien « Voir tous les crédits » dans À propos, schéma de la remontée mieux lisible."], en: ["New “update available” banner: one tap and the app reloads on the latest version.", "Reports are now sent to the team with a visible status (sending, sent, failed with retry).", "Smoother scrolling on the Path, a “See all credits” link in About, a clearer ascent diagram."] },
    { v: "2.64", fr: ["Sous chaque cours, un petit « Ce cours était clair ? » : un appui sur 👍 ou 👎 suffit pour nous dire quels cours réécrire.", "Un signalement envoyé joint désormais les dernières erreurs de l'appli, ce qui aide à corriger plus vite."], en: ["Under every lesson, a small \"Was this lesson clear?\": one tap on 👍 or 👎 tells us which lessons to rewrite.", "A sent report now includes the app's latest errors, which helps us fix things faster."] },
    { v: "2.63", fr: ["22 questions « wahou » de plus avec 5 nouveaux schémas (remontée chronométrée, consommation, couleurs sous l'eau, profondeur des mélanges, tableau CO₂).", "Affichage plus soigné sur tous les écrans : marges entre les blocs, zones tactiles plus larges, texte plus confortable sur PC."], en: ["22 more “wow” questions with 5 new diagrams (timed ascent, air consumption, colours underwater, mix depth limits, CO₂ table).", "A more polished display on every screen: spacing between blocks, larger touch targets, more comfortable text on desktop."] },
    { v: "2.62", fr: ["109 nouvelles questions « wahou » en mise en situation (avec 13 schémas) : plongée bouteille de la découverte à E2, nitrox et RIFAP compris, et apnée de l'initiation à A4 et RIFAA. Des chiffres à calculer, des pièges et des réponses multiples."], en: ["109 new “wow” real-life scenario questions (with 13 diagrams): scuba from discovery to Level E2, nitrox and first aid included, and freediving from intro to A4 and RIFAA. Numbers to work out, traps and multiple answers."] },
    { v: "2.59", fr: ["Apnée : tu peux maintenant suivre de vrais cours d'apnée (A1 à A4 et RIFAA), séparés de la plongée bouteille : change de discipline dans « Mes disciplines » du Profil.", "32 nouvelles questions « wahou » en mise en situation, avec schémas, dans les quiz : plongée bouteille (tous les niveaux) et apnée. Elles portent l'étiquette « Mise en situation »."], en: ["Freediving: you can now follow real freediving courses (A1 to A4 and RIFAA), separate from scuba: switch discipline in “My disciplines” in Profile.", "32 new “wow” real-life scenario questions, with diagrams, in the quizzes: scuba (all levels) and freediving. They carry the “Real-life scenario” label."] },
    { v: "2.58", fr: ["Apnée : 7 aventures avec leurs mésaventures (hyperventilation, samba, oreille bloquée, lest de trop, mauvais binôme…) et une quête avant chaque boss.", "Combat de boss d'apnée : jauge de souffle au lieu de l'air, plongeurs sans bouteille."], en: ["Freediving: 7 adventures with their mishaps (hyperventilation, samba, blocked ear, too much weight, a bad buddy…) and a quest before each boss.", "Freediving boss fights: a breath gauge instead of air, divers without a tank."] },
    { v: "2.57", fr: ["Raccourcis clavier sur ordinateur : Alt+1 à 5 pour les onglets, « ? » pour la liste.", "Écran « Nouveautés » après chaque mise à jour."], en: ["Keyboard shortcuts on desktop: Alt+1 to 5 for the tabs, “?” for the list.", "A “What's new” screen after each update."] },
    { v: "2.56", fr: ["Dernière sauvegarde visible et tests de restauration.", "Outils d'apnée : tables CO₂/O₂ et lestage.", "L'apnée est disponible en anglais.", "Questions N2 : chaque mauvaise réponse explique pourquoi elle est fausse."], en: ["Last backup is now visible, with restore tests.", "Freediving tools: CO₂/O₂ tables and weighting.", "Freediving is available in English.", "N2 questions: every wrong answer explains why it is wrong."] },
    { v: "2.55", fr: ["Apnée : parcours A1 à A4 et RIFAA, séparé de la plongée bouteille (menu « Mes disciplines » dans le Profil).", "Trophées et quête d'apnée, mises en situation sans bouteille."], en: ["Freediving: A1 to A4 and RIFAA courses, separate from scuba (“My disciplines” in Profile).", "Freediving trophies and quest, scenes without a tank."] },
    { v: "2.54", fr: ["Combat de boss lisible sur téléphone : la scène reste en haut pendant les questions.", "Signalements suivis dans l'appli : relire, modifier ou supprimer ton message."], en: ["Boss fights readable on phones: the scene stays on top during questions.", "Reports tracked in the app: re-read, edit or delete your message."] },
    { v: "2.53", fr: ["Signes de plongée : dessins libres de droits pour presque tous les signes, avec crédits dans « À propos »."], en: ["Dive signals: freely licensed drawings for almost every signal, credited in “About”."] },
    { v: "2.52", fr: ["Signaler une erreur depuis n'importe quelle question, cours ou aventure.", "Aventure du jour et « Mets ça en pratique »."], en: ["Report a mistake from any question, lesson or adventure.", "Adventure of the day and “Put it into practice”."] },
    { v: "2.50", fr: ["Exercices spéciaux (briefing, problèmes, successions) directement dans le parcours."], en: ["Special exercises (briefing, problems, sequences) right inside the path."] }
  ];
  AA.NEWS = NEWS;
  /* Une entrée est « nouvelle » si sa version est plus récente que la dernière vue sur CET appareil :
     peu importe les versions sautées (pas toutes publiées sur Play, ou installation tardive). */
  const num = v => String(v || "0").split(".").map(x => parseInt(x, 10) || 0);
  const newer = (a, b) => { const x = num(a), y = num(b); return x[0] !== y[0] ? x[0] > y[0] : (x[1] || 0) > (y[1] || 0); };
  const isNew = (n, from) => !!from && newer(n.v, from) && !newer(n.v, AA.VERSION);
  const entry = (n, from) => `<section class="card" style="margin-top:var(--sp-3)"><h3>${L("Version", "Version")} ${esc(n.v)}${isNew(n, from) ? ` <span class="chip ok">${L("Nouveau", "New")}</span>` : ""}</h3><ul class="small" style="margin:6px 0 0;padding-left:1.2em">${L(n.fr, n.en).map(x => `<li>${esc(x)}</li>`).join("")}</ul></section>`;
  const seen = () => { AA.S.profile.seenVer = AA.VERSION; AA.store.save(); };

  AA.view("news", {
    tab: "profile", depth: 2,
    render(el) {
      const from = AA.S.profile.seenVer;
      el.innerHTML = `${ui.head(L("Nouveautés", "What's new"), "settings")}${NEWS.map(n => entry(n, from)).join("")}`;
      seen();
    }
  });

  /* Carte sur l'accueil : une fois par mise à jour, jamais pour un tout nouvel utilisateur. */
  if (V.home) {
    const r0 = V.home.render;
    V.home.render = function (el, args) {
      const out = r0.call(this, el, args);
      const S = AA.S, P = S.profile;
      if (!P.seenVer && (!S.xp || S.createdAt === u.today())) { seen(); return out; }
      const fresh = NEWS.filter(n => isNew(n, P.seenVer));
      if (P.seenVer && P.seenVer !== AA.VERSION && !fresh.length) seen(); /* mise à jour sans nouveauté à raconter */
      else if (P.seenVer && P.seenVer !== AA.VERSION && !u.$("#newscard", el)) {
        const h = u.$(".hello", el), lines = fresh.slice(0, 3).map(n => L(n.fr, n.en)[0]);
        const html = `<section class="card drive-card" id="newscard"><div class="drive-ic">${AA.icon("star")}</div><div class="stack" style="gap:6px">
          <b class="h4">${L("Quoi de neuf depuis ta dernière visite", "What's new since your last visit")}</b><ul class="small" style="margin:0;padding-left:1.2em">${lines.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
          <div class="row"><a class="btn sm" id="newsgo" href="#/news">${L("Tout voir", "See all")}</a><button class="btn ghost sm" id="newsok">${L("OK", "OK")}</button></div></div></section>`;
        if (h) h.insertAdjacentHTML("afterend", html); else el.insertAdjacentHTML("afterbegin", html);
        u.$("#newsok", el).onclick = () => { seen(); const c = u.$("#newscard"); if (c) c.remove(); };
      } else if (!P.seenVer) seen();
      return out;
    };
  }

  /* ---------- Raccourcis clavier ---------- */
  const rows = () => [
    [L("Onglets : Accueil, Cours, Entraîner, Progrès, Profil", "Tabs: Home, Courses, Train, Progress, Profile"), "Alt + 1…5"],
    [L("Recherche", "Search"), "/  ·  Ctrl + K"],
    [L("Cette liste", "This list"), "?"],
    [L("Fermer une fenêtre", "Close a window"), "Échap"],
    [L("Quiz : choisir une réponse", "Quiz: pick an answer"), "A  B  C  D"],
    [L("Combat de boss : choisir une réponse", "Boss fight: pick an answer"), "1  2  3  4"],
    [L("Quiz et boss : question suivante", "Quiz and boss: next question"), "Entrée"]
  ];
  const help = () => ui.sheet(`<div class="stack"><h3>${L("Raccourcis clavier", "Keyboard shortcuts")}</h3>
    <div class="tbl"><table>${rows().map(([a, k]) => `<tr><td>${esc(a)}</td><td><span class="kbd">${esc(k)}</span></td></tr>`).join("")}</table></div></div>`, L("Raccourcis clavier", "Keyboard shortcuts"));
  AA.shortcutsHelp = help;
  const TABS = () => (ui.TABS || [["home"], ["map"], ["train"], ["lab"], ["profile"]]).map(x => x[0]);
  document.addEventListener("keydown", e => {
    const tg = e.target;
    if (e.ctrlKey || e.metaKey || e.defaultPrevented || (tg && (/INPUT|TEXTAREA|SELECT/.test(tg.tagName) || tg.isContentEditable)) || u.$(".sheet-wrap")) return;
    if (e.altKey && !e.shiftKey && /^Digit[1-9]$/.test(e.code)) {
      const id = TABS()[+e.code.slice(5) - 1]; if (!id) return;
      e.preventDefault(); fx.sfx.tap(); AA.router.go(id); return;
    }
    if (!e.altKey && e.key === "?") { e.preventDefault(); help(); }
  });

  /* Lien dans « À propos » : utile surtout sur ordinateur. */
  if (V.about) {
    const r1 = V.about.render;
    V.about.render = function (el, args) {
      r1.call(this, el, args);
      const abv = u.$("#abv", el); if (!abv) return;
      abv.insertAdjacentHTML("beforeend", `<div class="row" style="margin-top:var(--sp-3)"><a class="btn ghost sm" href="#/news">${L("Nouveautés", "What's new")}</a><button class="btn ghost sm" id="kbdhelp">${L("Raccourcis clavier", "Keyboard shortcuts")}</button></div>`);
      u.$("#kbdhelp", el).onclick = help;
    };
  }
})();
