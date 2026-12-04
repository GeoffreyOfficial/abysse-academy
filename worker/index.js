/* Cloudflare Worker : reçoit les signalements de l'appli et crée une issue GitHub par signalement.
   Secrets à définir (wrangler secret put) : GITHUB_TOKEN (fine-grained, « Issues : lecture/écriture » sur le seul dépôt).
   Variables (wrangler.toml) : REPO = "geoffreyofficial/abysse-academy", ORIGINS = origines autorisées, séparées par des virgules. */
const MAX_REPORTS = 10, MAX_BODY = 20000;
const clip = (v, n) => String(v == null ? "" : v).slice(0, n);
/* Neutralise les @mentions et les liens de références pour qu'un signalement ne notifie personne. */
const safe = s => s.replace(/@/g, "@​").replace(/```/g, "'''");

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    const allowed = (env.ORIGINS || "").split(",").map(s => s.trim()).filter(Boolean);
    const cors = { "Access-Control-Allow-Origin": allowed.includes(origin) ? origin : (allowed[0] || ""), "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Vary": "Origin" };
    const out = (code, msg) => new Response(msg, { status: code, headers: cors });
    if (req.method === "OPTIONS") return out(204, null);
    if (req.method !== "POST") return out(405, "POST only");
    if (allowed.length && !allowed.includes(origin)) return out(403, "origin");
    const raw = await req.text();
    if (raw.length > MAX_BODY) return out(413, "too large");
    let j; try { j = JSON.parse(raw); } catch (e) { return out(400, "json"); }
    if (!j || j.app !== "abysse-academy" || !Array.isArray(j.reports) || !j.reports.length) return out(400, "format");
    for (const r of j.reports.slice(0, MAX_REPORTS)) {
      const id = clip(r.qid || r.ref, 80), kind = clip(r.kind, 20);
      const body = safe(["- Motif : " + kind, "- Référence : `" + id + "` (" + clip(r.type, 12) + ")", "- Version : " + clip(r.v, 12) + ", langue " + clip(r.lang, 4) + (r.mode ? ", mode " + clip(r.mode, 20) : ""),
        r.given ? "- Réponse donnée : " + clip(r.given, 200) : "", r.note ? "- Remarque : " + clip(r.note, 1500) : "", r.text ? "\n> " + clip(r.text, 200).replace(/\n/g, "\n> ") : "",
        "\n```json\n" + JSON.stringify(r).slice(0, 3000) + "\n```"].filter(Boolean).join("\n"));
      const res = await fetch("https://api.github.com/repos/" + env.REPO + "/issues", {
        method: "POST",
        headers: { Authorization: "Bearer " + env.GITHUB_TOKEN, Accept: "application/vnd.github+json", "User-Agent": "abysse-signalements", "Content-Type": "application/json" },
        body: JSON.stringify({ title: safe("[" + kind + "] " + id), body, labels: ["signalement"] })
      });
      if (!res.ok) return out(502, "github " + res.status);
    }
    return out(200, "ok");
  }
};
