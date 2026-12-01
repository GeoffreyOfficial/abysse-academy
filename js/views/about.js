/* =====================================================================
   Abysse Academy · écran « À propos et crédits » (2.30)
   Version, éditeur et contact, droits, mentions, crédits des photos
   (iNaturalist), polices, bibliothèques, confidentialité. Tout est dans
   l'appli : lisible hors ligne. Textes : MENTIONS-LEGALES.md et THIRD-PARTY.md.
   Accès : Réglages > « À propos et crédits », route #/about.
   ===================================================================== */
(function () {
  "use strict";
  const AA = window.AA, u = AA.u, C = AA.content, ui = AA.ui, esc = u.esc;
  const MAIL = "hibou.du.95@gmail.com";
  const PRIVACY = "https://geoffreyofficial.github.io/abysse-academy/confidentialite.html";
  const ext = (href, label) => `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(label)}</a>`;
  const sec = (title, body) => `<section class="card" style="margin-top:var(--sp-4)"><h3>${title}</h3>${body}</section>`;

  AA.view("about", {
    tab: "profile", depth: 2,
    render(el) {
      const photos = (C.faune || []).slice().sort((a, b) => a.n.localeCompare(b.n, "fr"));
      el.innerHTML = `${ui.head("À propos et crédits", "settings")}
        <section class="card" id="abv">
          <h3>Abysse Academy</h3>
          <p class="small">Version <b>${esc(AA.VERSION)}</b>${AA.native ? " · appli Android" : ""}</p>
          <p class="small muted">Apprendre la plongée en jouant : cours, quiz, aventures et révisions, du niveau 1 à l’E2. Fonctionne sans connexion.</p>
        </section>
        ${sec("Éditeur et contact", `<p class="small">Abysse Academy © 2026 Geoffrey. Tous droits réservés.</p>
          <p class="small">Une question, une erreur dans un cours, une idée ? Écris à <a href="mailto:${MAIL}">${MAIL}</a>.</p>`)}
        ${sec("À savoir avant de plonger", `<p class="small">Abysse Academy est un outil de révision. Elle ne remplace ni un moniteur, ni une formation encadrée, ni tes tables ou ton ordinateur de plongée. La plongée est une activité à risque : les contenus sont pédagogiques, sans garantie d’exactitude pour tes décisions en immersion. Plonge toujours avec un moniteur ou une structure agréée.</p>
          <p class="small">Abysse Academy n’est affiliée à aucune fédération et n’est ni approuvée ni soutenue par la FFESSM, l’ANMP, la CMAS, PADI ou tout autre organisme. Ces noms appartiennent à leurs propriétaires et ne servent qu’à décrire les formations.</p>`)}
        ${sec("Données personnelles", `<p class="small">Aucune donnée n’est collectée par l’éditeur : ta progression reste sur ton appareil. Pas de compte, pas de publicité, pas de mesure d’audience.</p>
          <p class="small">${ext(PRIVACY, "Politique de confidentialité complète")} (ouvre ton navigateur)</p>`)}
        ${sec("Photos de faune et de flore", `<p class="small">Photos tirées d’observations publiées sur ${ext("https://www.inaturalist.org", "iNaturalist")} par leurs auteurs, sous licence Creative Commons (CC0, CC BY ou CC BY-NC selon la photo). Elles ont été redimensionnées. Ces licences ne concernent que les photos.</p>
          <details style="margin-top:8px"><summary class="small"><b>Auteurs et licences (${photos.length} photos)</b></summary>
            <ul class="small" style="padding-left:1.1em;margin:8px 0 0">${photos.map(s => `<li><b>${esc(s.n)}</b> : ${esc(s.by || "—")}, ${esc(s.lic || "")} · ${ext(s.url, "source")}</li>`).join("")}</ul></details>`)}
        ${sec("Polices et bibliothèques", `<p class="small">Polices Figtree, Unbounded et JetBrains Mono, sous licence SIL Open Font License 1.1.</p>
          <p class="small">Version Android : Capacitor (licence MIT) et composants AndroidX (licence Apache 2.0).</p>`)}
        <p class="xs muted" style="margin-top:var(--sp-4)">Liste complète des éléments de tiers : fichier THIRD-PARTY.md du projet.</p>`;
    }
  });
})();
