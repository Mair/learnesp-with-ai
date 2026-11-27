// Renders the email's images into site/pb_public/assets/email/ (served at
// https://survey.learnesp32.com/assets/email/… once deployed).
//   trailer.jpg  the trailer poster with the site's amber play button, caption band removed
//   brand.png    the top bar's logo + "learnesp32 with AI" (Gmail and Outlook don't show SVG)
//   avatar.png   Mair's "MS" disc, as on the homepage
//   banner.jpg   the template's masthead: the ESP32-WROOM-32E module from the videos
//                (src/scenes/gpio/board.tsx, via tools/wroom-svg.tsx) over the site's backdrop
// Usage: node site/email/tools/make-images.mjs
import { chromium } from '../../../node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import os from 'node:os';

const here = path.dirname(fileURLToPath(import.meta.url));
const pub = path.resolve(here, '../../pb_public');
const out = path.join(pub, 'assets/email');
fs.mkdirSync(out, { recursive: true });

const exe = process.env.CHROME || [
  `${process.env.HOME}/.cache/ms-playwright/chromium-1226/chrome-linux64/chrome`,
].find((p) => fs.existsSync(p));
const browser = await chromium.launch(exe ? { executablePath: exe } : {});
const url = (p) => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(pub, p)).toString('base64');

async function shot(html, w, h, file, opts = {}) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: opts.scale || 1 });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(out, file), type: file.endsWith('.jpg') ? 'jpeg' : 'png', quality: file.endsWith('.jpg') ? 84 : undefined, omitBackground: !!opts.transparent });
  await page.close();
}

const fonts = `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@800&family=JetBrains+Mono:wght@500;700&display=swap">`;

// 1200×675 hero: the poster, its burnt-in caption covered by a copy of the empty band above it
await shot(`<!doctype html>${fonts}<style>
  body{margin:0;width:1200px;height:675px;position:relative;overflow:hidden;background:#0d0527}
  .p{position:absolute;inset:0;background:url('${url('assets/video/course-trailer.jpg')}') 0 0/1200px 675px}
  .patch{position:absolute;left:0;right:0;top:580px;height:95px;background:url('${url('assets/video/course-trailer.jpg')}') 0 -470px/1200px 675px}
  .shade{position:absolute;inset:0;background:linear-gradient(to top,rgba(7,3,26,.55),transparent 45%)}
  .play{position:absolute;left:600px;top:540px;transform:translate(-50%,-50%);width:104px;height:104px;border-radius:50%;
    display:grid;place-items:center;background:radial-gradient(circle at 40% 35%,#fff6d8,#ffb02e 45%,#b86d00 90%);
    box-shadow:0 0 50px 12px rgba(255,176,46,.5)}
  .play i{display:block;width:0;height:0;margin-left:9px;border-style:solid;border-width:20px 0 20px 34px;border-color:transparent transparent transparent #12041f}
  .len{position:absolute;right:20px;top:18px;font:500 17px 'JetBrains Mono',monospace;letter-spacing:.1em;color:#eef2ff;padding:7px 12px;border-radius:8px;background:rgba(7,3,26,.75)}
</style><div class="p"></div><div class="patch"></div><div class="shade"></div><div class="play"><i></i></div><div class="len">2:23 · captions on</div>`,
1200, 675, 'trailer.jpg');

const svg = fs.readFileSync(path.join(pub, 'assets/favicon.svg'), 'utf8');

// 192×192 avatar (shown at 64 px)
await shot(`<!doctype html>${fonts}<style>body{margin:0;background:transparent}
  div{width:192px;height:192px;border-radius:50%;display:grid;place-items:center;font:800 68px Inter,sans-serif;color:#12041f;
  background:radial-gradient(circle at 35% 30%,#fff6d8,#ffb02e 40%,#ff2bd1 100%)}</style><div>MS</div>`,
192, 192, 'avatar.png', { transparent: true });

// brand bar "learnesp32 with AI" (shown at 28 px high; rendered 2×). An image, so the inbox
// preview text starts with the campaign's preheader, not the brand.
{
  const page = await browser.newPage({ deviceScaleFactor: 2 });
  await page.setContent(`<!doctype html>${fonts}<style>body{margin:0;background:transparent}
    .b{display:inline-flex;align-items:center;gap:10px;padding:0;font:700 16px/28px 'JetBrains Mono',monospace;color:#eef2ff}
    .b svg{width:28px;height:28px}.b b{color:#00e5ff}.w{color:#a89fd0;font-weight:500;margin-left:.35em}.w b{color:#ff2bd1!important}</style>
    <span class="b">${svg}<span>learn<b>esp32</b><span class="w">with <b>AI</b></span></span></span>`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const el = await page.$('.b');
  const box = await el.boundingBox();
  await el.screenshot({ path: path.join(out, 'brand.png'), omitBackground: true });
  console.log('brand.png at 1x:', Math.round(box.width), 'x', Math.round(box.height));
  await page.close();
}

// 1200×400 banner (shown 600×200 at the top of the card), the accent bar baked into its top edge
{
  const repo = path.resolve(here, '../../..');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'wroom-'));
  execFileSync(path.join(repo, 'node_modules/.bin/esbuild'), [path.join(here, 'wroom-svg.tsx'), '--bundle', '--platform=node',
    '--format=cjs', '--jsx=automatic', `--outfile=${tmp}/w.cjs`, '--log-level=warning'], { cwd: repo });
  const wroom = execFileSync('node', [`${tmp}/w.cjs`]).toString();
  fs.rmSync(tmp, { recursive: true });

  // the module: SVG viewBox -30 -10 380 500, drawn at scale s, centred
  const W = 1200, H = 400, s = 0.7;
  const bx = (W - 380 * s) / 2, by = 30;
  const X = (vx) => bx + (vx + 30) * s, Y = (vy) => by + (vy + 10) * s;
  const pinY = (i) => Y(108 + i * 21);           // row i of the side pins
  const L = X(-6), R = X(326);                    // outer ends of the side pads
  // traces: [side, row, colour, bend in px (− up / + down)]
  const traces = [
    // GPIO pins only: left IO34, IO32, IO25, IO14; right IO23, IO21, IO18, IO16
    ['L', 5, '#00e5ff', -70], ['L', 7, '#ff2bd1', -26], ['L', 9, '#ff2bd1', 30], ['L', 12, '#ffb02e', 60],
    ['R', 1, '#ff2bd1', -64], ['R', 5, '#00e5ff', -18], ['R', 8, '#ffb02e', 26], ['R', 11, '#ff2bd1', 70],
  ];
  const path_ = ([side, i, , bend]) => {
    const y = pinY(i), d = side === 'L' ? -1 : 1, x0 = side === 'L' ? L : R;
    const x1 = x0 + d * (36 + Math.abs(bend) * 0.2), x2 = x1 + d * Math.abs(bend), xe = side === 'L' ? -10 : W + 10;
    return `M ${x0} ${y} H ${x1} L ${x2} ${y + bend} H ${xe}`;
  };
  const svgTraces = traces.map((t) => `
    <path d="${path_(t)}" stroke="${t[2]}" stroke-width="3" fill="none" opacity=".9" filter="url(#glow)" mask="url(#fade)"/>
    <circle cx="${t[0] === 'L' ? L : R}" cy="${pinY(t[1])}" r="5" fill="${t[2]}" filter="url(#glow)"/>`).join('');
  await shot(`<!doctype html>${fonts}<style>
    body{margin:0;width:${W}px;height:${H}px;position:relative;overflow:hidden;
      background:radial-gradient(120% 120% at 50% 0%,#1d0f45 0%,#120833 55%,#0c0526 100%)}
    .bar{position:absolute;left:0;right:0;top:0;height:6px;background:linear-gradient(90deg,#00e5ff,#ff2bd1 60%,#ffb02e);box-shadow:0 0 30px #ff2bd1}
    .sun{position:absolute;left:50%;top:40px;width:640px;height:640px;margin-left:-320px;border-radius:50%;
      background:radial-gradient(circle,rgba(255,43,209,.30),rgba(157,78,221,.12) 45%,transparent 70%);filter:blur(20px)}
    .floor{position:absolute;left:0;right:0;bottom:0;height:150px;overflow:hidden;perspective:300px;perspective-origin:50% 0%;
      -webkit-mask-image:linear-gradient(to bottom,transparent,#000 45%)}
    .floor::before{content:'';position:absolute;inset:-40% -60% -140% -60%;transform:rotateX(74deg);
      background-image:linear-gradient(to right,rgba(0,229,255,.32) 2px,transparent 2px),linear-gradient(to bottom,rgba(255,43,209,.36) 2px,transparent 2px);background-size:80px 80px}
    .horizon{position:absolute;left:0;right:0;bottom:150px;height:2px;opacity:.75;
      background:linear-gradient(90deg,transparent,#ffb02e,#ff2bd1,#ffb02e,transparent);box-shadow:0 0 36px 8px rgba(255,43,209,.28)}
    .scan{position:absolute;inset:0;opacity:.10;background:repeating-linear-gradient(to bottom,rgba(255,255,255,.14) 0 1px,transparent 1px 3px)}
    svg{position:absolute;left:0;top:0}
    .melt{position:absolute;left:0;right:0;bottom:0;height:90px;background:linear-gradient(to top,#1b0d42,rgba(27,13,66,0))}
    .board{position:absolute;left:${bx}px;top:${by}px;width:${380 * s}px;height:${500 * s}px;filter:drop-shadow(0 18px 40px rgba(0,0,0,.6)) drop-shadow(0 0 40px rgba(125,255,176,.12))}
    .board svg{position:static;width:100%;height:100%}
  </style>
  <div class="sun"></div><div class="floor"></div><div class="horizon"></div>
  <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <defs>
      <filter id="glow" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <linearGradient id="fg" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".22" stop-color="#fff"/><stop offset=".78" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <mask id="fade" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="url(#fg)"/></mask>
    </defs>${svgTraces}
  </svg>
  <div class="board">${wroom}</div>
  <div class="scan"></div><div class="melt"></div><div class="bar"></div>`,
  W, H, 'banner.jpg');
}

await browser.close();
console.log('wrote', fs.readdirSync(out).join(', '), 'to', out);
