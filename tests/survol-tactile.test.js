#!/usr/bin/env node
/* Abysse Academy · contour collant des réponses sur Safari tactile (2.43.3)
   Sur iOS, :hover reste « collé » sous le doigt : le bouton de même position de la question
   suivante apparaissait entouré. Les survols des boutons de réponse doivent donc être dans
   @media (hover:hover), et draw() doit retirer le focus d'un bouton de la question précédente.
   node tests/survol-tactile.test.js */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const SEL = /\.(choice|opt|ord-it|ch-it)\b[^{]*:hover|:hover[^{]*\.(choice|opt|ord-it|ch-it)\b/;
let ko = 0;
for (const f of fs.readdirSync(path.join(ROOT, "css")).filter(x => x.endsWith(".css"))) {
  const src = fs.readFileSync(path.join(ROOT, "css", f), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  let i = 0, depth = 0, start = 0; const stack = [];
  for (; i < src.length; i++) {
    const ch = src[i];
    if (ch === "{") { stack.push(src.slice(start, i).trim()); start = i + 1; }
    else if (ch === "}") { stack.pop(); start = i + 1; }
    else if (ch === ";" && stack.length === 0) start = i + 1;
    if (ch === "{" ) {
      const sel = stack[stack.length - 1];
      if (!sel.startsWith("@") && SEL.test(sel) && !stack.some(s => /^@media[^{]*hover:\s*hover/.test(s))) { ko++; console.log("  ✗ " + f + " : survol hors @media (hover:hover) : " + sel.slice(0, 80)); }
    }
  }
}
const q = fs.readFileSync(path.join(ROOT, "js/views/quiz.js"), "utf8");
if (!/ae\.blur\(\)/.test(q)) { ko++; console.log("  ✗ quiz.js : draw() ne retire pas le focus"); }
console.log(ko ? "ÉCHEC" : "  ✓ survols réservés aux appareils à survol, focus retiré au redessin");
process.exit(ko ? 1 : 0);
