// Screenshot the survey prototypes (QA + gallery thumbnails).
// Usage: node site/tools/shoot.mjs [outDir]   (serves site/pb_public itself on a free port)
// Set CHROME=/path/to/chrome if Playwright's bundled browser isn't installed.
import { chromium } from '../../node_modules/playwright-core/index.mjs';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// serves site/pb_public; the survey pages are under survey/
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'pb_public');
const out = path.resolve(process.argv[2] || '/tmp/survey-shots');
fs.mkdirSync(out, { recursive: true });

const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp4': 'video/mp4' };
const server = http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!p.startsWith(root) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
}).listen(0);
const base = `http://localhost:${server.address().port}/`;

const exe = process.env.CHROME || [
  `${process.env.HOME}/.cache/ms-playwright/chromium-1226/chrome-linux64/chrome`,
].find((p) => fs.existsSync(p));
const browser = await chromium.launch(exe ? { executablePath: exe } : {});
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function page(url, { w = 1440, h = 900, mobile = false } = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => console.error('PAGE ERROR', url, e.message));
  p.on('console', (m) => { if (m.type() === 'error') console.error('CONSOLE', url, m.text()); });
  await p.goto(base + url, { waitUntil: 'networkidle' });
  await wait(1200);
  return p;
}
async function revealAll(p) {
  await p.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
    window.scrollTo(0, 0);
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
  });
  await wait(900);
}

const only = process.env.ONLY;
const jobs = {
  async a() {
    const p = await page('survey/index.html');
    await p.screenshot({ path: `${out}/a-hero.png` });
    // fill some answers
    await p.click('#exp label:nth-child(2)');
    await p.click('#boards label:nth-child(3)');
    await p.click('#boards label:nth-child(1)');
    await p.fill('textarea[name=build]', '// a weather station on the balcony that logs to an SD card\n// and shows the temperature on a little display');
    const picks = { 'basic-gpio': 'nice', freertos: 'must', 'advanced-gpio': 'must', 'core-skills': 'nice', debugging: 'must', storage: 'nice', buses: 'must', ble: 'skip' };
    for (const [id, v] of Object.entries(picks)) await p.click(`.mod[data-id="${id}"] input[value="${v}"] >> xpath=..`);
    await p.click('.mod[data-id="buses"] .star');
    await revealAll(p);
    await p.screenshot({ path: `${out}/a-full.png`, fullPage: true });
    await p.locator('#topics').scrollIntoViewIfNeeded();
    await p.evaluate(() => window.scrollTo(0, document.querySelector('#topics').offsetTop - 70));
    await wait(700);
    await p.screenshot({ path: `${out}/a-topics.png` });
    await p.context().close();
    const m = await page('survey/index.html', { w: 390, h: 844, mobile: true });
    await m.screenshot({ path: `${out}/a-mobile.png` });
    await m.context().close();
  },
  async b() {
    const p = await page('survey/b-steps.html');
    const k = async (key, ms = 650) => { await p.keyboard.press(key); await wait(ms); };
    await p.screenshot({ path: `${out}/b-0.png` });
    await k('Enter'); await p.screenshot({ path: `${out}/b-1.png` });
    await k('2', 900);
    await p.click('.step.on .chip:nth-child(3)'); await p.click('.step.on .chip:nth-child(1)'); await wait(200);
    await p.screenshot({ path: `${out}/b-2.png` });
    await k('Enter');
    await p.fill('#build', '// a weather station that logs to an SD card');
    await p.screenshot({ path: `${out}/b-3.png` });
    await k('Control+Enter', 900);
    await p.screenshot({ path: `${out}/b-4.png` });
    for (const key of ['3', '2', '3', '3', '1']) await k(key, 500);
    await p.screenshot({ path: `${out}/b-4b.png` });
    for (let i = 0; i < 7; i++) await k(String(1 + (i % 3)), 500);
    await wait(700);
    await p.screenshot({ path: `${out}/b-5.png` });
    await k('1', 900);
    await p.click('.step.on .chip:nth-child(3)'); await p.click('.step.on .chip:nth-child(7)');
    console.log('step6', await p.evaluate(() => [location.hash, document.querySelectorAll('#extras input:checked').length]));
    await p.screenshot({ path: `${out}/b-6.png` });
    await k('Enter');
    await k('2', 200); await p.click('.fmt[data-id=theory] button[data-n="5"]'); await p.click('.fmt[data-id=build] button[data-n="3"]'); await p.mouse.move(0, 0); await wait(300);
    await p.screenshot({ path: `${out}/b-7.png` });
    await p.click('#next'); await wait(900);
    await p.screenshot({ path: `${out}/b-8.png` });
    await p.context().close();
    const m = await page('survey/b-steps.html', { w: 390, h: 844, mobile: true });
    await m.screenshot({ path: `${out}/b-mobile.png` });
    await m.click('[data-next]'); await wait(800);
    await m.screenshot({ path: `${out}/b-mobile-1.png` });
    await m.context().close();
  },
  async c() {
    const p = await page('survey/c-budget.html');
    await p.screenshot({ path: `${out}/c-0.png` });
    const plus = async (id, n) => { for (let i = 0; i < n; i++) await p.click(`.row[data-id="${id}"] .plus`); };
    await plus('advanced-gpio', 5); await plus('buses', 4); await plus('freertos', 3); await plus('connectivity', 4); await plus('storage', 2);
    await wait(600);
    await p.screenshot({ path: `${out}/c-1.png` });
    await plus('ble', 4); await wait(600);
    await p.screenshot({ path: `${out}/c-over.png` });
    await revealAll(p);
    await p.screenshot({ path: `${out}/c-full.png`, fullPage: true });
    await p.context().close();
    const m = await page('survey/c-budget.html', { w: 390, h: 844, mobile: true });
    await m.screenshot({ path: `${out}/c-mobile.png` });
    await m.context().close();
  },
  async thanks() {
    const p = await page('survey/index.html');
    await p.evaluate(() => localStorage.setItem('learnesp32-survey', JSON.stringify({
      experience: 'hobby', boards: ['ESP32-S3', 'ESP32'], ratings: { buses: 'must', freertos: 'must', 'advanced-gpio': 'must', storage: 'nice' },
      topPick: 'buses', extras: ['Camera', 'LoRa'], length: 'mid', formats: { theory: 5, build: 4, bench: 3 }, variant: 'index',
    })));
    await p.goto(base + 'survey/thanks.html', { waitUntil: 'networkidle' }); await wait(2500);
    await p.screenshot({ path: `${out}/thanks.png` });
    await p.context().close();
  },
  async prototypes() { // the prototypes gallery
    const p = await page('survey/prototypes.html');
    await revealAll(p);
    await p.screenshot({ path: `${out}/prototypes.png`, fullPage: true });
    await p.context().close();
  },
  async thumbs() { // gallery thumbnails for prototypes.html
    const dir = path.join(root, 'assets/shots');
    fs.mkdirSync(dir, { recursive: true });
    for (const [name, url, act] of [
      ['a', 'index.html', null],
      ['b', 'b-steps.html', async (p) => { await p.keyboard.press('Enter'); await wait(500); await p.keyboard.press('2'); await wait(800); await p.keyboard.press('Enter'); await wait(600); await p.keyboard.press('Control+Enter'); await wait(900); await p.keyboard.press('3'); await wait(900); }],
      ['c', 'c-budget.html', async (p) => { for (const [id, n] of [['advanced-gpio', 5], ['buses', 4], ['freertos', 3], ['connectivity', 3]]) for (let i = 0; i < n; i++) await p.click(`.row[data-id="${id}"] .plus`); await wait(700); }],
    ]) {
      const p = await page('survey/' + url, { w: 1440, h: 900 });
      if (act) await act(p);
      await p.screenshot({ path: `${dir}/${name}.jpg`, type: 'jpeg', quality: 80 });
      await p.context().close();
    }
  },
};

for (const [k, fn] of Object.entries(jobs)) {
  if (only ? only.split(',').includes(k) : k !== 'thumbs') {
    try { await fn(); console.log('shot', k); } catch (e) { console.error('FAILED', k, e.message); }
  }
}
await browser.close();
server.close();
