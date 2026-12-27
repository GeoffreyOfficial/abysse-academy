/* Cloudflare Worker : reçoit les signalements de l'appli et les range dans GitHub, UNE issue par question/cours/écran ET par motif
   (une remarque « visuel/idée » et une remarque « c'est faux » sur le même cours donnent deux issues, suivies séparément).
   Un nouveau signalement du même motif sur un élément déjà signalé s'ajoute en commentaire de l'issue existante (compteur « (N) » dans le titre,
   issue rouverte si elle avait été fermée). Étiquettes : signalement, motif:<kind>, type:<type>.
   Secrets : GITHUB_TOKEN (fine-grained, Issues lecture/écriture sur le seul dépôt). KV : REPORTS (correspondance élément → issue,
   anti-doublon, limite de débit). Variables : REPO, ORIGINS, LIMIT_PER_HOUR (défaut 10, par adresse ET par appareil), TURNSTILE_SITEKEY (publique, servie
   par GET /config). Secret facultatif : TURNSTILE_SECRET (Cloudflare Turnstile : s'il est posé, chaque envoi doit porter un jeton valide « ts »).
   Anti-spam : Turnstile, limite 10/h, champ piège « hp » (doit rester vide), taille du corps limitée. */
const MAX_REPORTS = 10, MAX_BODY = 20000, THUMB_ALERT = 1, DEV_OK = /^[\w-]{8,48}$/;
const KINDS = ["wrong", "unclear", "hard", "disputed", "typo", "other", "source", "idea", "clair", "flou"], TYPES = ["question", "lesson", "step"];
const ID_OK = /^[\w:./\-]{1,80}$/, REF_OK = /^[\w:./\-]{1,80}(~[a-z]{1,20})?$/;   /* « id~motif » : réf. d'une issue (GET /status) */   /* identifiants d'éléments : lettres, chiffres, : . / - _ seulement */
const clip = (v, n) => String(v == null ? "" : v).slice(0, n);
/* Neutralise les @mentions et les blocs de code pour qu'un signalement ne notifie personne. */
const safe = s => s.replace(/@/g, "@​").replace(/```/g, "'''")
  /* Ni HTML (images espionnes), ni image ou lien cliquable vers un site piégé dans une fiche : le texte reste lisible. */
  .replace(/<(?!\/?(details|summary)>)/g, "&lt;").replace(/!\[/g, "!\\[").replace(/\]\(/g, "]\\(").replace(/:\/\//g, ":​//").replace(/\bwww\./gi, "www​.");

/* IPv6 : un particulier dispose de milliards d'adresses dans le même préfixe /64, on compte le préfixe. */
const net = ip => ip.includes(":") ? ip.split("::")[0].split(":").slice(0, 4).join(":") : ip;
/* GET /status : réponse de GitHub gardée 5 min en mémoire, pour qu'on ne puisse pas épuiser le quota du jeton en boucle. */
const SEEN = new Map();
const univOf = r => (r.univers === "apnee" ? "apnee" : "bouteille");
const TYPE_FR = { question: "Question", lesson: "Cours", step: "Aventure" };
const KIND_FR = { wrong: "C’est faux", unclear: "Pas clair", hard: "Trop compliqué", disputed: "Réponse discutable", typo: "Faute ou coquille", other: "Autre", source: "Source à vérifier", idea: "Idée" };
const oneLine = (v, n) => clip(v, n).replace(/\s+/g, " ").trim();
/* Titre lisible : « Question · e2-enseigner20-13 — Pourquoi choisir un fond de sable… (2) ». Le « (N) » final est lu par scripts/signalement.js. */
const titleOf = (r, id, count) => safe(TYPE_FR[clip(r.type, 12)] + " · " + id + (r.lab ? " — " + oneLine(r.lab, 70) + (String(r.lab).length > 70 ? "…" : "") : "") + " · " + (KIND_FR[clip(r.kind, 20)] || clip(r.kind, 20)) + " (" + count + ")");
/* Corps en sections courtes : qui, quoi, où, détail. Sans nom renseigné : « Anonyme ». */
const bodyOf = r => {
  const who = oneLine(r.by, 40) || "Anonyme", id = clip(r.qid || r.ref, 80);
  const head = ["**" + (KIND_FR[clip(r.kind, 20)] || clip(r.kind, 20)) + "** · signalé par **" + who + "**", "",
    "| | |", "|---|---|", "| Élément | " + TYPE_FR[clip(r.type, 12)] + " `" + id + "` |",
    "| Discipline | " + (univOf(r) === "apnee" ? "Apnée" : "Plongée bouteille") + " |",
    "| Appli | v" + clip(r.v, 12) + " · " + clip(r.lang, 4).toUpperCase() + (r.mode ? " · mode " + clip(r.mode, 20) : "") + " · " + clip(r.d, 10) + " |"];
  if (r.sec) head.push("| Section | " + oneLine(r.sec, 80) + " |");
  const parts = [head.join("\n")];
  if (r.note) parts.push("### Remarque\n" + clip(r.note, 1500).replace(/\n/g, "\n> ").replace(/^/, "> "));
  if (r.quote) parts.push("### Passage signalé\n> " + clip(r.quote, 300).replace(/\n/g, "\n> "));
  if (r.given) parts.push("### Réponse donnée\n" + oneLine(r.given, 200));
  if (r.text) parts.push("### Texte de l’écran\n> " + clip(r.text, 200).replace(/\n/g, "\n> "));
  if (Array.isArray(r.errs) && r.errs.length) parts.push("<details><summary>Erreurs récentes de l’appli</summary>\n\n" + r.errs.slice(0, 5).map(e => "- " + clip(e && e.m, 160) + (e && e.w ? " (" + clip(e.w, 40) + ")" : "")).join("\n") + "\n</details>");
  return safe(parts.join("\n\n"));
};

/* GET /status?refs=a,b,c (20 max) : où en sont les signalements ? Réponse { ref: { s: "open"|"closed", f: "2.65.1", q: 1 } }.
   f = version de correction (étiquette « corrigé:X.Y.Z »), q = 1 si l'issue est étiquetée « fondé ». Seules les issues connues
   du Worker sont interrogées (aucune lecture libre de GitHub). Mise en cache 5 min. */
async function status(req, env, cors) {
  const refs = (new URL(req.url).searchParams.get("refs") || "").split(",").map(x => x.trim()).filter(x => REF_OK.test(x)).slice(0, 20), res = {};
  for (const id of refs) {
    /* « id~motif » → issue de ce motif ; à défaut (anciennes issues regroupées par élément) → issue de l'élément. */
    const known = await env.REPORTS.get("el:" + id) || await env.REPORTS.get("el:" + id.split("~")[0]); if (!known) continue;
    const n = JSON.parse(known).n, ck = env.REPO + "#" + n, hit = SEEN.get(ck);
    if (hit && hit.until > Date.now() && hit.env === env.REPORTS) { res[id] = hit.v; continue; }
    const g = await fetch("https://api.github.com/repos/" + env.REPO + "/issues/" + n, { headers: { Authorization: "Bearer " + env.GITHUB_TOKEN, Accept: "application/vnd.github+json", "User-Agent": "abysse-signalements" } });
    if (!g.ok) continue;
    const j = await g.json(), names = (j.labels || []).map(l => l.name), fix = names.find(n => n.startsWith("corrigé:"));
    res[id] = { s: j.state === "closed" ? "closed" : "open", f: fix ? fix.slice(8) : "", q: names.includes("fondé") ? 1 : 0 };
    if (SEEN.size > 500) SEEN.clear();
    SEEN.set(ck, { v: res[id], until: Date.now() + 300000, env: env.REPORTS });
  }
  return new Response(JSON.stringify(res), { status: 200, headers: Object.assign({ "Content-Type": "application/json", "Cache-Control": "public, max-age=300" }, cors) });
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    const allowed = (env.ORIGINS || "").split(",").map(s => s.trim()).filter(Boolean);
    const cors = { "Access-Control-Allow-Origin": allowed.includes(origin) ? origin : (allowed[0] || ""), "Access-Control-Allow-Methods": "GET, POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Vary": "Origin" };
    const out = (code, msg) => new Response(msg, { status: code, headers: cors });
    if (req.method === "OPTIONS") return out(204, null);
    if (req.method === "GET" && new URL(req.url).pathname === "/status") return status(req, env, cors);
    if (req.method === "GET" && new URL(req.url).pathname === "/config") return new Response(JSON.stringify({ sitekey: env.TURNSTILE_SECRET ? (env.TURNSTILE_SITEKEY || "") : "" }), { status: 200, headers: Object.assign({ "Content-Type": "application/json", "Cache-Control": "public, max-age=300" }, cors) });
    if (req.method !== "POST") return out(405, "POST only");
    if (allowed.length && !allowed.includes(origin)) return out(403, "origin");
    const raw = await req.text();
    if (raw.length > MAX_BODY) return out(413, "too large");
    let j; try { j = JSON.parse(raw); } catch (e) { return out(400, "json"); }
    if (!j || j.app !== "abysse-academy" || !Array.isArray(j.reports) || !j.reports.length) return out(400, "format");
    if (j.hp) return out(200, "ok");                                    /* champ piège rempli : robot, on fait semblant d'accepter */
    const list = j.reports.slice(0, MAX_REPORTS), ip = req.headers.get("CF-Connecting-IP") || "?";
    /* Turnstile : si le secret est posé, le jeton à usage unique « ts » est vérifié auprès de Cloudflare avant toute écriture. */
    if (env.TURNSTILE_SECRET) {
      const fd = new FormData(); fd.append("secret", env.TURNSTILE_SECRET); fd.append("response", clip(j.ts, 2048)); if (ip !== "?") fd.append("remoteip", ip);
      let v = null; try { v = await (await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: fd })).json(); } catch (e) { return out(502, "captcha"); }
      if (!j.ts || !v || !v.success) return out(403, "captcha");
    }
    /* Limite de débit : LIMIT_PER_HOUR signalements par heure, par adresse ET par appareil (identifiant « dev » tiré au hasard par l'appli). */
    const bucket = Math.floor(Date.now() / 3600000), limit = parseInt(env.LIMIT_PER_HOUR || "10", 10), keys = ["rl:" + net(ip) + ":" + bucket];
    if (j.dev && DEV_OK.test(String(j.dev))) keys.push("rd:" + j.dev + ":" + bucket);
    /* Plafond global par jour : même en changeant d'adresse et d'appareil, on ne peut pas inonder le dépôt. */
    keys.push("rg:" + Math.floor(Date.now() / 86400000));
    const used = [];
    for (const k of keys) { const u = parseInt(await env.REPORTS.get(k) || "0", 10); if (u + list.length > (k.startsWith("rg:") ? parseInt(env.LIMIT_PER_DAY || "150", 10) : limit)) return out(429, "rate"); used.push(u); }
    for (let i = 0; i < keys.length; i++) await env.REPORTS.put(keys[i], String(used[i] + list.length), { expirationTtl: keys[i].startsWith("rg:") ? 172800 : 7200 });
    const gh = (path, method, body) => fetch("https://api.github.com/repos/" + env.REPO + path, {
      method, headers: { Authorization: "Bearer " + env.GITHUB_TOKEN, Accept: "application/vnd.github+json", "User-Agent": "abysse-signalements", "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
    let res;
    for (const r of list) {
      const id = clip(r.qid || r.ref, 80), kind = clip(r.kind, 20), rid = clip(r.id, 40);
      if (!id || !rid || !ID_OK.test(id) || !ID_OK.test(rid) || !KINDS.includes(kind) || !TYPES.includes(clip(r.type, 12))) continue;   /* champs hors format : ignorés */
      if (kind === "clair" || kind === "flou") {
        /* 👍/👎 sur un cours : compteurs seulement ; une issue « retour:flou » s'ouvre quand THUMB_ALERT personnes jugent le cours flou. */
        if (await env.REPORTS.get("seen:" + rid)) continue;
        const tk = "th:" + id, th = JSON.parse(await env.REPORTS.get(tk) || '{"up":0,"down":0}');
        th[kind === "clair" ? "up" : "down"]++;
        if (kind === "flou" && th.down >= THUMB_ALERT && !th.n) {
          res = await gh("/issues", "POST", { title: safe("[cours] " + id + " : jugé pas clair"), body: safe("Retours 👍/👎 : " + th.up + " clair, " + th.down + " pas clair (pour ce cours `" + id + "`). À relire et réécrire."), labels: ["retour:flou", "type:lesson"] });
          if (!res.ok) return out(502, "github " + res.status);
          th.n = (await res.json()).number;
        } else if (kind === "flou" && th.n) {
          res = await gh("/issues/" + th.n + "/comments", "POST", { body: safe("Nouveau retour « pas clair » : " + th.down + " au total, " + th.up + " clair.") });
          if (!res.ok) return out(502, "github " + res.status);
        }
        await env.REPORTS.put(tk, JSON.stringify(th));
        await env.REPORTS.put("seen:" + rid, "1", { expirationTtl: 604800 });
        continue;
      }
      if (await env.REPORTS.get("seen:" + rid)) continue;               /* renvoi du même signalement : ignoré */
      const key = "el:" + id + "~" + kind, known = await env.REPORTS.get(key);
      let issue = known ? JSON.parse(known) : null;
      if (issue) {
        res = await gh("/issues/" + issue.n + "/comments", "POST", { body: bodyOf(r) });
        if (!res.ok) return out(502, "github " + res.status);
        issue.c++;
        res = await gh("/issues/" + issue.n, "PATCH", { state: "open", title: titleOf(r, id, issue.c) });
        if (!res.ok) return out(502, "github " + res.status);
      } else {
        res = await gh("/issues", "POST", { title: titleOf(r, id, 1), body: bodyOf(r), labels: ["signalement", "motif:" + kind, "type:" + clip(r.type, 12), "discipline:" + univOf(r)] });
        if (!res.ok) return out(502, "github " + res.status);
        issue = { n: (await res.json()).number, c: 1 };
      }
      await env.REPORTS.put(key, JSON.stringify(issue));
      await env.REPORTS.put("seen:" + rid, "1", { expirationTtl: 604800 });
    }
    return out(200, "ok");
  }
};
