#!/usr/bin/env node
/* Image de présentation Google Play 1024×500 → store/image-presentation-1024x500.png */
"use strict";
const path = require("path"), { chromium } = require("playwright");
const ROOT = path.resolve(__dirname, "..");
const html = `<!doctype html><meta charset=utf-8><link rel=stylesheet href="file://${ROOT}/assets/fonts/fonts.css">
<style>html,body{margin:0}body{width:1024px;height:500px;overflow:hidden;color:#E6F4F6;font-family:Figtree,sans-serif;
background:radial-gradient(600px 400px at 85% 10%,#0E4A5C 0,transparent 70%),linear-gradient(180deg,#0A2A40,#050E1A 80%);position:relative}
.t{position:absolute;left:64px;top:120px;width:560px}h1{font:700 62px/1.05 Unbounded,sans-serif;margin:0 0 18px}
p{font-size:28px;line-height:1.3;margin:0;color:#9FE8E1}img.i{position:absolute;right:70px;top:90px;width:320px;height:320px;border-radius:72px;box-shadow:0 20px 60px #0008}
.b{position:absolute;border-radius:50%;border:3px solid #3EE6D855}</style>
<div class=b style="left:640px;top:40px;width:40px;height:40px"></div><div class=b style="left:700px;top:400px;width:24px;height:24px"></div><div class=b style="left:960px;top:60px;width:18px;height:18px"></div>
<div class=t><h1>Abysse Academy</h1><p>Apprends la plongée en jouant : N1, N2, RIFAP, E1…</p></div>
<img class=i src="file://${ROOT}/assets/icons/icon-512.png">`;
(async () => { const b = await chromium.launch({ args: ["--allow-file-access-from-files"] }), p = await b.newPage({ viewport: { width: 1024, height: 500 } });
  const f = path.join(require("os").tmpdir(), "aa-graphic.html"); require("fs").writeFileSync(f, html); await p.goto("file://" + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  await p.screenshot({ path: path.join(ROOT, "store", "image-presentation-1024x500.png") }); await b.close(); console.log("ok"); })();
