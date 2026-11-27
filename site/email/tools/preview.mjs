// Preview a campaign the way Listmonk will send it: the body dropped into the template, the
// Listmonk tags swapped for plain links, images from the local site (so it works before a deploy).
// Writes site/email/preview/<name>.html plus desktop and mobile screenshots.
// Usage: node site/email/tools/preview.mjs [campaign-survey.html]
import { chromium } from '../../../node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = path.resolve(dir, '../pb_public');
const bodyFile = process.argv[2] || 'campaign-survey.html';
const name = path.basename(bodyFile, '.html');
const out = path.join(dir, 'preview');
fs.mkdirSync(out, { recursive: true });

const body = fs.readFileSync(path.join(dir, bodyFile), 'utf8');
let html = fs.readFileSync(path.join(dir, 'listmonk-template.html'), 'utf8')
  .replace('{{ template "content" . }}', body)
  .replace(/\{\{\s*TrackLink\s+"([^"]+)"\s*\}\}/g, '$1')
  .replace(/\{\{\s*(UnsubscribeURL|MessageURL)\s*\}\}/g, '#')
  .replace(/\{\{\s*TrackView\s*\}\}/g, '')
  .replace(/\{\{\s*\.Campaign\.Subject\s*\}\}/g, 'A new course: Learn ESP32 with AI')
  .replaceAll('https://survey.learnesp32.com/assets/', 'file://' + pub + '/assets/');
const left = html.match(/\{\{[^}]*\}\}/g);
if (left) console.warn('unreplaced Listmonk tags:', left);

const file = path.join(out, `${name}.html`);
fs.writeFileSync(file, html);

const exe = process.env.CHROME || [
  `${process.env.HOME}/.cache/ms-playwright/chromium-1226/chrome-linux64/chrome`,
].find((p) => fs.existsSync(p));
const browser = await chromium.launch(exe ? { executablePath: exe } : {});
for (const [tag, w, scale] of [['desktop', 720, 1], ['mobile', 390, 2]]) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: scale });
  await page.goto('file://' + file, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(out, `${name}-${tag}.png`), fullPage: true });
  await page.close();
}
await browser.close();
console.log('wrote', fs.readdirSync(out).join(', '));
