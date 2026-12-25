/* Table MN90 : contrôle de cohérence de la recopie (node tests/table-mn90.test.js). */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const AA = { u: { num: (n, d) => n.toFixed(d) }, t: k => k };
const ctx = vm.createContext({ AA, document: { addEventListener() {} } });
["content/fr/table-mn90.js", "js/views/table-mn90.js"].forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx));
const M = AA.mn90, D = AA.MN90;
let n = 0, ko = 0;
const ok = (c, msg) => { n++; if (!c) { ko++; console.log("ÉCHEC " + msg); } };
const nums = s => s.split(" ").map(Number);
ok(M.depths().length === 23, "23 profondeurs");
M.depths().forEach(d => {
  const rows = M.rows(d);
  rows.forEach((r, i) => {
    const stops = Object.values(r.p).reduce((a, b) => a + b, 0), ascent = r.dtr - stops;
    /* La DTR = paliers + temps de remontée : quelques minutes, qui grandissent avec la profondeur. */
    ok(ascent >= Math.floor(d / 15) && ascent <= Math.ceil(d / 15) + 3, `${d} m ${r.t} min : DTR ${r.dtr} incohérente avec ${stops} min de paliers`);
    if (!i) return;
    const p = rows[i - 1];
    ok(r.t > p.t && r.dtr >= p.dtr, `${d} m ${r.t} min : durée ou DTR non croissante`);
    ok(r.gps === "*" || p.gps === "*" || r.gps >= p.gps, `${d} m ${r.t} min : GPS en recul`);
  });
});
const desc = a => a.every((v, i) => !i || v <= a[i - 1]);
Object.entries(D.azote).forEach(([g, s]) => ok(desc(nums(s)) && nums(s).length <= D.intervalles.length, "azote " + g));
Object.entries(D.majoration).forEach(([k, s]) => ok(desc(nums(s)) && nums(s).length === D.profondeurs.length, "majoration " + k));
/* Repères connus. */
const at = (d, t) => M.rowFor(d, t);
ok(at(19, 46).dtr === 6 && at(19, 46).p[3] === 4, "19 m / 46 min → ligne 20 m, 50 min");
ok(at(40, 20).p[6] === 1 && at(40, 20).p[3] === 9 && at(40, 20).gps === "H", "40 m / 20 min");
ok(at(20, 40).dtr === 2 && !at(20, 40).p[3], "20 m / 40 min sans palier");
ok(M.n2("H", 180) === 93 && M.maj(93, 20) === 17, "H après 3 h, 20 m : majoration 17 min");
console.log(`table-mn90 : ${n} vérifications, ${ko} échec(s).`);
process.exit(ko ? 1 : 0);
