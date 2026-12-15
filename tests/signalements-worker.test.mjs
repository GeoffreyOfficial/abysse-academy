/* Worker des signalements : une issue par élément, commentaires pour les suivants, renvois ignorés, limite de débit.
   node tests/signalements-worker.test.mjs */
import W from "../worker/index.mjs";
let fails = 0; const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { fails++; console.error("  ✗ " + m); } };
const kv = new Map(), env = { REPO: "o/r", GITHUB_TOKEN: "x", ORIGINS: "https://a.io", LIMIT_PER_HOUR: "6", REPORTS: { get: async k => kv.get(k) ?? null, put: async (k, v) => { kv.set(k, v); } } };
const calls = []; globalThis.fetch = async (url, o) => { calls.push([o.method, url.replace("https://api.github.com/repos/o/r", ""), o.body ? JSON.parse(o.body) : null]); return new Response(JSON.stringify({ number: 7 }), { status: 200 }); };
const post = (reports, origin = "https://a.io") => W.fetch(new Request("https://w/", { method: "POST", headers: { Origin: origin, "CF-Connecting-IP": "1.1.1.1" }, body: JSON.stringify({ app: "abysse-academy", reports }) }), env);
const R = (id, extra) => Object.assign({ id, d: "2026-12-04", v: "2.54.2", kind: "wrong", type: "question", ref: "n2-12", qid: "n2-12", note: "@bob ```x```" }, extra);
let r = await post([R("a1")]);
ok(r.status === 200 && calls.length === 1 && calls[0][0] === "POST" && calls[0][1] === "/issues", "1er signalement : issue créée");
ok(calls[0][2].labels.includes("motif:wrong") && calls[0][2].title === "Question · n2-12 · C’est faux (1)", "étiquettes et titre avec compteur");
ok(!/@bob/.test(calls[0][2].body) && !/```/.test(calls[0][2].body), "mentions et blocs de code neutralisés");
calls.length = 0; r = await post([R("a2", { note: "autre" })]);
ok(calls.length === 2 && calls[0][1] === "/issues/7/comments" && calls[1][2].title.endsWith("(2)") && calls[1][2].state === "open", "2e signalement du même élément : commentaire + compteur + réouverture");
calls.length = 0; await post([R("a3", { kind: "idea" })]);
ok(calls.length === 1 && calls[0][1] === "/issues" && calls[0][2].labels.includes("motif:idea"), "autre motif sur le même élément : issue distincte");
calls.length = 0; await post([R("a2")]); ok(calls.length === 0, "renvoi du même signalement ignoré");
calls.length = 0; await post([R("b1", { qid: "", ref: "m1/essentiel", type: "lesson", quote: "un passage", sec: "Titre" })]);
ok(calls[0][2].body.includes("> un passage") && calls[0][2].body.includes("| Section | Titre |"), "cours : passage cité et section");
calls.length = 0; await post([R("e1", { qid: "", ref: "m9", type: "lesson", errs: [{ m: "boom", w: "x.js:3" }] })]);
ok(calls[0][2].body.includes("Erreurs récentes") && calls[0][2].body.includes("boom"), "erreurs récentes jointes à l'issue");
calls.length = 0; await post([R("f1", { ref: "bad ref!", qid: "bad ref!" }), R("f2", { kind: "zzz" })]); ok(calls.length === 0, "identifiant ou motif hors format ignorés");
calls.length = 0; env.LIMIT_PER_HOUR = "50"; const T = (id, kind) => R(id, { qid: "", ref: "n2-1", type: "lesson", kind });
await post([T("t1", "clair"), T("t2", "flou"), T("t3", "flou")]); ok(calls.length === 0, "👍/👎 : comptés sans issue sous le seuil");
await post([T("t4", "flou")]); ok(calls.length === 1 && calls[0][2].labels.includes("retour:flou"), "3e « pas clair » : issue retour:flou");
calls.length = 0; await post([T("t5", "flou")]); ok(calls.length === 1 && calls[0][1] === "/issues/7/comments", "« pas clair » suivants : commentaire");
calls.length = 0; await post([R("n1", { ref: "q-nom", qid: "q-nom", by: "Léa", lab: "Pourquoi le sable ?" }), R("n2", { ref: "q-anon", qid: "q-anon" })]);
ok(calls[0][2].title === "Question · q-nom — Pourquoi le sable ? · C’est faux (1)" && calls[0][2].body.includes("signalé par **Léa**") && calls[1][2].body.includes("signalé par **Anonyme**"), "titre lisible, nom du signalement ou « Anonyme »");
env.LIMIT_PER_HOUR = "6";
r = await post([R("c1"), R("c2"), R("c3")]); ok(r.status === 429, "limite de débit (6e signalement de l'heure refusé)");
r = await post([R("d1")], "https://evil.io"); ok(r.status === 403, "origine inconnue refusée");
/* GET /status : état des issues connues */
globalThis.fetch = async (url, o) => new Response(JSON.stringify({ state: "closed", labels: [{ name: "fondé" }, { name: "corrigé:2.66.0" }] }), { status: 200 });
r = await W.fetch(new Request("https://w/status?refs=n2-12~wrong,n2-12~idea,inconnu,bad%20ref", { headers: { Origin: "https://a.io" } }), env); const sj = await r.json();
ok(r.status === 200 && sj["n2-12~wrong"] && sj["n2-12~wrong"].s === "closed" && sj["n2-12~wrong"].f === "2.66.0" && sj["n2-12~wrong"].q === 1 && sj["n2-12~idea"] && !sj.inconnu && !sj["bad ref"], "GET /status : fermée, fondée, corrigée en 2.66.0 ; inconnues ignorées");
process.exitCode = fails ? 1 : 0; console.log(fails ? "\n" + fails + " échec(s)" : "\nTout est vert.");
