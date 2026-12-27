/* Worker des signalements : une issue par élément, commentaires pour les suivants, renvois ignorés, limite de débit.
   node tests/signalements-worker.test.mjs */
import W from "../worker/index.mjs";
let fails = 0; const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { fails++; console.error("  ✗ " + m); } };
const kv = new Map(), env = { REPO: "o/r", GITHUB_TOKEN: "x", ORIGINS: "https://a.io", LIMIT_PER_HOUR: "6", REPORTS: { get: async k => kv.get(k) ?? null, put: async (k, v) => { kv.set(k, v); } } };
const calls = []; globalThis.fetch = async (url, o) => { calls.push([o.method, url.replace("https://api.github.com/repos/o/r", ""), o.body ? JSON.parse(o.body) : null]); return new Response(JSON.stringify({ number: 7 }), { status: 200 }); };
const post = (reports, origin = "https://a.io", extra, ip = "1.1.1.1") => W.fetch(new Request("https://w/", { method: "POST", headers: { Origin: origin, "CF-Connecting-IP": ip }, body: JSON.stringify(Object.assign({ app: "abysse-academy", reports }, extra)) }), env);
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
await post([T("t1", "clair")]); ok(calls.length === 0, "👍 : compté sans issue");
await post([T("t2", "flou")]); ok(calls.length === 1 && calls[0][2].labels.includes("retour:flou"), "1er « pas clair » : issue retour:flou tout de suite");
calls.length = 0; await post([T("t3", "flou")]); ok(calls.length === 1 && calls[0][1] === "/issues/7/comments", "« pas clair » suivants : commentaire sur la même issue (pas de doublon)");
calls.length = 0; await post([T("t3", "flou")]); ok(calls.length === 0, "même vote renvoyé : ignoré")
calls.length = 0; await post([R("n1", { ref: "q-nom", qid: "q-nom", by: "Léa", lab: "Pourquoi le sable ?" }), R("n2", { ref: "q-anon", qid: "q-anon" })]);
ok(calls[0][2].title === "Question · q-nom — Pourquoi le sable ? · C’est faux (1)" && calls[0][2].body.includes("signalé par **Léa**") && calls[1][2].body.includes("signalé par **Anonyme**"), "titre lisible, nom du signalement ou « Anonyme »");
env.LIMIT_PER_HOUR = "6";
r = await post([R("c1"), R("c2"), R("c3")]); ok(r.status === 429, "limite de débit (6e signalement de l'heure refusé)");
r = await post([R("d1")], "https://evil.io"); ok(r.status === 403, "origine inconnue refusée");
/* Anti-spam : champ piège, limite par appareil (10/h par défaut), Turnstile */
calls.length = 0; env.LIMIT_PER_HOUR = "50"; r = await post([R("h1", { ref: "hp1", qid: "hp1" })], "https://a.io", { hp: "bot" }); ok(r.status === 200 && calls.length === 0, "champ piège rempli : rien n'est créé");
delete env.LIMIT_PER_HOUR; kv.clear(); calls.length = 0;
const many = (p, n) => Array.from({ length: n }, (_, i) => R(p + i, { ref: p + i, qid: p + i }));
r = await post(many("x", 10), "https://a.io", { dev: "device-aaaa-1111" }, "2.2.2.2"); ok(r.status === 200, "10 signalements dans l'heure : acceptés (limite par défaut)");
r = await post(many("y", 1), "https://a.io", { dev: "device-aaaa-1111" }, "2.2.2.2"); ok(r.status === 429, "11e dans l'heure : refusé");
r = await post(many("z", 1), "https://a.io", { dev: "device-aaaa-1111" }, "3.3.3.3"); ok(r.status === 429, "même appareil depuis une autre adresse : refusé");
r = await post(many("w", 1), "https://a.io", { dev: "device-bbbb-2222" }, "2.2.2.2"); ok(r.status === 429, "autre appareil sur la même adresse : refusé");
r = await post(many("v", 1), "https://a.io", { dev: "device-bbbb-2222" }, "4.4.4.4"); ok(r.status === 200, "autre appareil, autre adresse : accepté");
r = await W.fetch(new Request("https://w/config", { headers: { Origin: "https://a.io" } }), env); ok((await r.json()).sitekey === "", "GET /config : pas de clé tant que Turnstile n'est pas activé");
env.TURNSTILE_SECRET = "s"; env.TURNSTILE_SITEKEY = "0xKEY"; kv.clear();
const real = globalThis.fetch; let verdict = true, verifyCalls = 0;
globalThis.fetch = async (url, o) => { if (String(url).includes("siteverify")) { verifyCalls++; return new Response(JSON.stringify({ success: verdict && o.body.get("response") === "tok" }), { status: 200 }); } return real(url, o); };
r = await W.fetch(new Request("https://w/config", { headers: { Origin: "https://a.io" } }), env); ok((await r.json()).sitekey === "0xKEY", "GET /config : clé publique servie");
calls.length = 0; r = await post([R("k1")]); ok(r.status === 403 && calls.length === 0, "Turnstile actif, sans jeton : refusé");
r = await post([R("k1")], "https://a.io", { ts: "mauvais" }); ok(r.status === 403 && calls.length === 0, "jeton invalide : refusé");
r = await post([R("k1")], "https://a.io", { ts: "tok" }); ok(r.status === 200 && calls.length === 1, "jeton valide : issue créée");
globalThis.fetch = real; delete env.TURNSTILE_SECRET; env.LIMIT_PER_HOUR = "6"; kv.set("el:n2-12~wrong", '{"n":7,"c":1}'); kv.set("el:n2-12~idea", '{"n":8,"c":1}');
/* GET /status : état des issues connues */
globalThis.fetch = async (url, o) => new Response(JSON.stringify({ state: "closed", labels: [{ name: "fondé" }, { name: "corrigé:2.66.0" }] }), { status: 200 });
r = await W.fetch(new Request("https://w/status?refs=n2-12~wrong,n2-12~idea,inconnu,bad%20ref", { headers: { Origin: "https://a.io" } }), env); const sj = await r.json();
ok(r.status === 200 && sj["n2-12~wrong"] && sj["n2-12~wrong"].s === "closed" && sj["n2-12~wrong"].f === "2.66.0" && sj["n2-12~wrong"].q === 1 && sj["n2-12~idea"] && !sj.inconnu && !sj["bad ref"], "GET /status : fermée, fondée, corrigée en 2.66.0 ; inconnues ignorées");
/* Sécurité : contenu piégé et plafond du jour */
globalThis.fetch = real; kv.clear(); calls.length = 0; env.LIMIT_PER_HOUR = "50";
await post([R("s1", { ref: "sec1", qid: "sec1", note: '<img src=https://espion.example/x> ![a](https://espion.example) [clic](https://espion.example)' })]);
const sb = calls[0][2].body; ok(!sb.includes("<img") && !sb.includes("![") && !sb.includes("](") && !sb.includes("://"), "HTML, images et liens d'un signalement neutralisés");
env.LIMIT_PER_DAY = "2"; r = await post(many("j", 2), "https://a.io", {}, "8.8.8.8"); ok(r.status === 429, "plafond du jour atteint, même depuis une nouvelle adresse"); delete env.LIMIT_PER_DAY;
process.exitCode = fails ? 1 : 0; console.log(fails ? "\n" + fails + " échec(s)" : "\nTout est vert.");
