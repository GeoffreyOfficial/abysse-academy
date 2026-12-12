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
      const t = AA.t;
      const photos = (C.faune || []).slice().sort((a, b) => a.n.localeCompare(b.n, AA.i18n.locale));
      el.innerHTML = `${ui.head(t("about.title"), "settings")}
        <section class="card" id="abv">
          <h3>Abysse Academy</h3>
          <p class="small">${t("about.version")} <b>${esc(AA.VERSION)}</b>${AA.native ? t("about.android") : ""}</p>
          <p class="small muted">${t("about.tagline")}</p>
        </section>
        ${sec(t("about.pubT"), `<p class="small">${t("about.rights")}</p>
          <p class="small">${t("about.contact", { mail: `<a href="mailto:${MAIL}">${MAIL}</a>` })}</p>`)}
        ${sec(t("about.warnT"), `<p class="small">${t("about.warn1")}</p>
          <p class="small">${t("about.warn2")}</p>`)}
        ${sec(t("about.dataT"), `<p class="small">${t("about.data1")}</p>
          <p class="small">${ext(PRIVACY, t("about.privacy"))} ${t("about.privacyOpen")}</p>`)}
        ${sec(t("about.photosT"), `<p class="small">${t("about.photos1", { site: ext("https://www.inaturalist.org", "iNaturalist") })}</p>
          <details style="margin-top:8px"><summary class="small"><b>${t("about.photosList", { n: photos.length })}</b></summary>
            <ul class="small" style="padding-left:1.1em;margin:8px 0 0">${photos.map(s => `<li><b>${esc(s.n)}</b> : ${esc(s.by || "—")}, ${esc(s.lic || "")} · ${ext(s.url, t("about.source"))}</li>`).join("")}</ul></details>`)}
        ${sec(t("about.signsT"), `<p class="small">${t("about.signs1", { site: ext("https://commons.wikimedia.org/wiki/Category:Dive_hand_signals", "Wikimedia Commons"), lic: ext("https://creativecommons.org/licenses/by-sa/3.0/deed.fr", "CC BY-SA 3.0") })}</p>`)}
        ${sec(t("about.fontsT"), `<p class="small">${t("about.fonts1")}</p>
          <p class="small">${t("about.fonts2")}</p>`)}
        <p class="xs muted" style="margin-top:var(--sp-4)">${ext("https://github.com/GeoffreyOfficial/abysse-academy/blob/main/THIRD-PARTY.md", t("about.third"))}</p>`;
    }
  });
})();
