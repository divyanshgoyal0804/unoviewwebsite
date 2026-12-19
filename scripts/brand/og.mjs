/**
 * Renders src/app/opengraph-image.png (1200x630) from the three hero scenes.
 * Usage: node scripts/brand/og.mjs
 * Uses public/images/{showroom,loading-dock,store-entrance}.jpg when they exist, drawn stand-in tones otherwise.
 */
import { chromium } from "playwright";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const sharp = require("sharp");
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const IMAGES = path.join(root, "public/images");
const OUT = path.join(root, "src/app/opengraph-image.png");
const fontFile = path.join(root, "node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2");

const SCENES = [
  { id: "showroom", tone: "#2b3d63" },
  { id: "loading-dock", tone: "#2a3550" },
  { id: "store-entrance", tone: "#33456b" },
];
const CORNER = "M-12 -72 H-43 Q-72 -72 -72 -43 V-12 L-51 -33 V-43 Q-51 -51 -43 -51 H-33 Z";
const mark = (n) =>
  [0, 90, 180, 270].map((r) => `<path d="${CORNER}" transform="rotate(${r})" fill="${r % 180 ? "#5488FF" : n}"/>`).join("") +
  `<path fill-rule="evenodd" fill="#5488FF" transform="rotate(45)" d="M-15 -25H15A10 10 0 0 1 25 -15V15A10 10 0 0 1 15 25H-15A10 10 0 0 1 -25 15V-15A10 10 0 0 1 -15 -25ZM0 -11A11 11 0 1 0 0 11A11 11 0 1 0 0 -11Z"/>`;

const have = SCENES.map((s) => fs.existsSync(path.join(IMAGES, `${s.id}.jpg`)));
console.log("scenes present:", SCENES.map((s, i) => `${s.id}=${have[i]}`).join(" "));

// Panorama: three views side by side, each shifted a few px vertically? No: one shared horizon, so aligned.
const PX = 60, PY = 56, PW = 1080, PH = 300;
const cell = PW / 3;
const imgs = await Promise.all(
  SCENES.map(async (s, i) =>
    have[i]
      ? "data:image/jpeg;base64," +
        (await sharp(path.join(IMAGES, `${s.id}.jpg`)).resize(Math.round(cell * 2), PH * 2, { fit: "cover" }).jpeg({ quality: 82 }).toBuffer()).toString("base64")
      : null,
  ),
);
const cs = 0.62, o = 72 * cs; // brand corner scale and offset
const c = (x, y, r, blue) => `<path d="${CORNER}" transform="translate(${x} ${y}) rotate(${r}) scale(${cs})" fill="${blue ? "#5488FF" : "#F5F7FF"}"/>`;
const x0 = PX - 14, y0 = PY - 14, x1 = PX + PW + 14, y1 = PY + PH + 14;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:A;src:url(file://${fontFile}) format("woff2");font-weight:100 900;font-stretch:62% 125%}
*{box-sizing:border-box}html,body{margin:0;background:#080D19}
body{width:1200px;height:630px;position:relative;overflow:hidden;font-family:A,Arial,sans-serif;color:#F5F7FF}
.pano{position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;display:flex;gap:2px;background:#080D19}
.pano div{flex:1;background-size:cover;background-position:center}
svg.fr{position:absolute;inset:0}
h1{position:absolute;left:${PX}px;top:400px;margin:0;font-weight:600;font-stretch:112%;font-size:41px;line-height:1.1;letter-spacing:-0.03em;width:1080px}
.logo{position:absolute;left:${PX}px;bottom:34px;display:flex;align-items:center;gap:14px;font-size:34px;letter-spacing:-0.04em;font-stretch:104%}
</style></head><body>
<div class="pano">${SCENES.map((s, i) => `<div style="background-color:${s.tone};${imgs[i] ? `background-image:url(${imgs[i]})` : ""}"></div>`).join("")}</div>
<svg class="fr" viewBox="0 0 1200 630" width="1200" height="630">${c(x0 + o, y0 + o, 0, false)}${c(x1 - o, y0 + o, 90, true)}${c(x1 - o, y1 - o, 180, false)}${c(x0 + o, y1 - o, 270, true)}</svg>
<h1>One video management system<br>for every branch.</h1>
<div class="logo"><svg width="44" height="44" viewBox="-76 -76 152 152">${mark("#F5F7FF")}</svg><span><b style="font-weight:700">UNO</b><span style="color:#5488FF;font-weight:400">view</span></span></div>
</body></html>`;

const tmp = path.join(root, "scripts/brand/.og.html");
fs.writeFileSync(tmp, html);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto("file://" + tmp);
await p.evaluate(() => document.fonts.ready);
const raw = await p.screenshot({ type: "png" });
await b.close();
fs.unlinkSync(tmp);
let out = await sharp(raw).png({ palette: true, quality: 85, colors: 192, effort: 10 }).toBuffer();
if (out.length > 600 * 1024) out = await sharp(raw).png({ palette: true, quality: 70, colors: 96, effort: 10 }).toBuffer();
fs.writeFileSync(OUT, out);
console.log("opengraph-image.png", Math.round(out.length / 1024) + " KB");
