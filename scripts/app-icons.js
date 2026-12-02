#!/usr/bin/env node
/* Icônes de l'appli (masque de plongée + toque de diplômé), toutes tirées d'un seul dessin.
   Écrit : assets/icons/logo.svg, icon-192/512, icon-maskable-512, apple-touch-icon, favicon-32,
   store/icone-512x512.png, Android (mipmap-* : ic_launcher, ic_launcher_round,
   ic_launcher_foreground, ic_launcher_background ; drawable/splash_logo.png).
   Le logo de l'en-tête (AA.logo dans js/ui/icons.js) reprend logo.svg.
   Icône adaptative Android : le sujet tient dans la zone sûre de 66 dp sur 108 dp.
   Usage : node scripts/app-icons.js */
"use strict";
const path = require("path"), fs = require("fs"), { chromium } = require("playwright");
const ROOT = path.resolve(__dirname, "..");
const DEFS = `<radialGradient id="aaBg" cx="50%" cy="15%" r="95%"><stop offset="0" stop-color="#0E3A57"/><stop offset=".55" stop-color="#08223A"/><stop offset="1" stop-color="#050E1A"/></radialGradient><linearGradient id="aaMg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FF3E8"/><stop offset="1" stop-color="#1FA79C"/></linearGradient>`;
const RAYS = `<g opacity=".13" fill="#EAF6FB"><path d="M150 -10 L210 -10 L120 520 L20 520Z"/><path d="M260 -10 L300 -10 L330 520 L240 520Z"/><path d="M360 -10 L420 -10 L520 460 L470 520Z"/></g>`;
const SUBJECT = `<path d="M404 360 L404 196 Q404 170 428 170" stroke="#FF7A59" stroke-width="22" fill="none" stroke-linecap="round"/>
 <path d="M404 360 Q404 396 372 396 L352 396" stroke="#FF7A59" stroke-width="22" fill="none" stroke-linecap="round"/>
 <rect x="78" y="268" width="356" height="28" rx="14" fill="#0A6F8C"/>
 <path d="M112 262 Q112 222 152 222 L360 222 Q400 222 400 262 L400 318 Q400 352 366 356 L316 360 Q296 362 288 384 Q280 404 256 404 Q232 404 224 384 Q216 362 196 360 L146 356 Q112 352 112 318 Z" fill="url(#aaMg)"/>
 <path d="M140 258 Q140 246 152 246 L360 246 Q372 246 372 258 L372 312 Q372 330 352 332 L306 336 Q282 338 274 358 Q268 374 256 374 Q244 374 238 358 Q230 338 206 336 L160 332 Q140 330 140 312 Z" fill="#071A2C"/>
 <path d="M162 262 L200 262 L162 310 Z" fill="#EAF6FB" opacity=".55"/>
 <path d="M300 262 L320 262 L292 298 L282 298 Z" fill="#EAF6FB" opacity=".3"/>
 <path d="M256 70 L410 126 L256 182 L102 126 Z" fill="#FFC857"/>
 <path d="M176 154 L176 196 Q256 222 336 196 L336 154 L256 182 Z" fill="#E0A93A"/>
 <path d="M392 132 L392 186" stroke="#FF7A59" stroke-width="9" stroke-linecap="round"/>
 <circle cx="392" cy="194" r="13" fill="#FF7A59"/>
<circle cx="90" cy="190" r="14" fill="none" stroke="#EAF6FB" stroke-width="6"/><circle cx="70" cy="146" r="9" fill="none" stroke="#EAF6FB" stroke-width="6"/><circle cx="86" cy="110" r="6" fill="none" stroke="#EAF6FB" stroke-width="6"/>`;
const CY = 240; // centre vertical du sujet dans son dessin
/* bg : fond abyssal + rayons ; s : échelle du sujet ; rx : coins arrondis ; clip : "circle" */
function svg({ bg = true, subject = true, s = .86, rx = 0, clip = "" } = {}) {
  const shape = clip === "circle" ? `<circle cx="256" cy="256" r="256"/>` : `<rect width="512" height="512" rx="${rx}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512"><defs>${DEFS}<clipPath id="aaClip">${shape}</clipPath></defs><g clip-path="url(#aaClip)">`
    + (bg ? `<rect width="512" height="512" fill="url(#aaBg)"/>${RAYS}` : "")
    + (subject ? `<g transform="translate(256 256) scale(${s}) translate(-256 -${CY})">${SUBJECT}</g>` : "")
    + `</g></svg>`;
}
const RES = path.join(ROOT, "android/app/src/main/res");
const DPI = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
const jobs = [
  ["assets/icons/icon-512.png", 512, svg()],
  ["assets/icons/icon-192.png", 192, svg()],
  ["assets/icons/icon-maskable-512.png", 512, svg({ s: .8 })],
  ["assets/icons/apple-touch-icon.png", 180, svg()],
  ["assets/icons/favicon-32.png", 32, svg({ rx: 96, s: .95 })],
  ["store/icone-512x512.png", 512, svg()],
  ["android/app/src/main/res/drawable/splash_logo.png", 288, svg({ rx: 112 })],
];
for (const [d, k] of Object.entries(DPI)) {
  jobs.push([`android/app/src/main/res/mipmap-${d}/ic_launcher.png`, 48 * k, svg({ rx: 64 })]);
  jobs.push([`android/app/src/main/res/mipmap-${d}/ic_launcher_round.png`, 48 * k, svg({ clip: "circle", s: .8 })]);
  // 108 dp : zone sûre = cercle de 66 dp au centre → sujet réduit
  jobs.push([`android/app/src/main/res/mipmap-${d}/ic_launcher_foreground.png`, 108 * k, svg({ bg: false, s: .78 })]);
  jobs.push([`android/app/src/main/res/mipmap-${d}/ic_launcher_background.png`, 108 * k, svg({ subject: false })]);
}
(async () => {
  fs.writeFileSync(path.join(ROOT, "assets/icons/logo.svg"), svg({ rx: 112 }) + "\n");
  const b = await chromium.launch();
  for (const [f, size, src] of jobs) {
    const p = await b.newPage({ viewport: { width: size, height: size } });
    await p.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style>${src}`);
    const opaque = !/foreground|round|favicon|splash|mipmap-.*\/ic_launcher\.png/.test(f);
    await p.screenshot({ path: path.join(ROOT, f), omitBackground: !opaque }); await p.close();
    console.log("✓", f, size);
  }
  await b.close();
})();
