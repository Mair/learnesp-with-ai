// The chips-and-boards take: where the datasheets are (espressif.com → SoCs → the ESP32-S3 table →
// its datasheet → 1.1 Nomenclature / 1.2 Comparison; Modules → ESP32-S3-WROOM-1 → its PDF datasheet →
// Table 1-1), then which board is on the desk (VS Code → ESP-IDF terminal → python -m esptool
// flash-id on the course's ESP32-S3).
//
// Writes public/chips-and-boards/take.mp4 + src/scenes/chips-and-boards/take.json.
//
//   npm run chips-and-boards:take            (≈ 3 min; the ESP32-S3 board plugged in)
//   STOP_AT=back-vsc npm run chips-and-boards:take   (dev: stop at that mark)
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { Page } from 'playwright-core';
import { startStage, W, H } from '../lib/stage.ts';
import { startBrowser, type Web } from '../lib/browser.ts';
import { startRecording, type Box } from '../lib/recorder.ts';
import { pause, screenBox, terminal, terminalRow, textBox, typeHuman, unionBox, waitTerminal } from '../lib/actions.ts';
import { HOME, stageOptions } from './chips-and-boards/config.ts';

const SLUG = 'chips-and-boards';
const FPS = 30;
const raw = 'capture/.run/take.mkv';
const STOP_AT = process.env.STOP_AT;
/** The command typed in the ESP-IDF terminal. `esptool flash-id` works too, but in ESP-IDF v6.1's
 *  terminal `esptool` is a shell function that calls the old esptool.py wrapper, which prints a
 *  "DEPRECATED" warning first; `python -m esptool` (what that warning recommends) is clean. */
const CMD = 'python -m esptool flash-id';

// A fresh copy of the learner's home from first-project.
rmSync(HOME, { recursive: true, force: true });
execFileSync('cp', ['-a', '--reflink=always', 'capture/.devhome', HOME]);

const stage = await startStage(stageOptions);
const page: Page = stage.page;
let web: Web | undefined;
let rec: Awaited<ReturnType<typeof startRecording>> | undefined;
let failure: Error | undefined;

class Stop extends Error {}
const mark = (id: string, extra: Parameters<NonNullable<typeof rec>['mark']>[1] = {}) => {
  rec!.mark(id, extra);
  console.log(`  ${id}`);
  if (STOP_AT === id) throw new Stop(id);
};
const status = (label: string) => page.locator(`.statusbar-item[aria-label*="${label}"]`).first();
const clearToasts = async () => {
  for (const c of await page.locator('.notification-toast .codicon-notifications-clear').all()) await c.click().catch(() => {});
};
const rowBox = (text: string | RegExp, pad = 6) => textBox(page, terminalRow(page, text), pad);
/** Screen box from CSS px in the browser window (the browser runs at 2× and fills the screen). */
const css = (x: number, y: number, w: number, h: number): Box => [x * 2, y * 2, w * 2, h * 2];

/** Scroll the page smoothly (wheel steps), like a person. */
async function scrollBy(w: Web, dy: number, steps = 14) {
  for (let i = 0; i < steps; i++) {
    await w.page.mouse.wheel(0, dy / steps);
    await pause(page, 0.05);
  }
  await pause(page, 0.8);
}
/** Scroll so `loc` sits `top` CSS px from the top of the window. */
async function scrollTo(w: Web, loc: ReturnType<Page['locator']>, top: number, steps = 16) {
  const b = (await loc.boundingBox())!;
  await scrollBy(w, b.y - top, steps);
}
/** documentation.espressif.com may carry a dated maintenance notice across the top: hidden (it
 *  isn't part of the datasheet, and it's gone in a few days). */
const hideNotice = (p: Page) =>
  p.evaluate(() => {
    const els = [...document.querySelectorAll('div')].filter((d) => /^\s*CDP will be undergoing/.test(d.textContent ?? '') && (d.textContent ?? '').length < 400);
    let x = els[els.length - 1];
    if (!x) return;
    while (x.parentElement && x.parentElement.textContent?.trim() === x.textContent?.trim()) x = x.parentElement;
    x.style.display = 'none';
  }).catch(() => {});

try {
  // ── pre-roll (not recorded): VS Code on hello_world, as first-project left it ──
  await status('ESP-IDF v6').waitFor({ timeout: 120_000 });
  await pause(page, 2);
  await clearToasts();
  if (await page.locator('.part.panel').isVisible().catch(() => false)) {
    await page.keyboard.press('Control+J');
    await pause(page, 0.8);
  }
  // The browser opens before the recording starts (its start-up isn't shown).
  web = await startBrowser({ display: stage.display, size: [W, H], profile: resolve('capture/.run/browser-cab') });
  stage.xwin('raise', 'Chrome');
  await web.page.goto('https://www.espressif.com/en', { waitUntil: 'load' });
  await web.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
  await pause(page, 3);
  await web.page.locator('body').click({ position: { x: 5, y: 400 } }).catch(() => {}); // address bar unselected
  stage.xwin('warp', W - 4, H / 2);

  console.log('recording');
  rec = await startRecording({ display: stage.display, size: [W, H], out: raw, fps: FPS });
  await pause(page, 1);
  const w = web;
  mark('begin', { box: await w.urlBox() });
  await pause(page, 2);

  // ── 1. Hardware → SoCs ───────────────────────────────────────────────────
  const hw = w.page.getByText('Hardware', { exact: true }).first();
  mark('hw', { box: await w.box(hw, 10) });
  await pause(page, 1.5);
  mark('hw-hover');
  await hw.hover();
  await pause(page, 1.2);
  const socsLink = w.page.getByRole('link', { name: 'SoCs', exact: true }).first();
  await socsLink.waitFor({ state: 'visible', timeout: 10_000 });
  mark('socs-link', { box: await w.box(socsLink, 10) });
  await pause(page, 1.5);
  mark('socs-click');
  await socsLink.click();
  await w.page.mouse.move(1900, 700);
  await w.page.waitForURL(/products\/socs/, { timeout: 30_000 });
  await w.page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
  await pause(page, 1);
  mark('socs', { box: await w.urlBox() });
  await pause(page, 1.5);

  // ── 2. the ESP32-S3 table ────────────────────────────────────────────────
  const s3Head = w.page.locator('a', { hasText: /^ESP32-S3$/ }).first();
  mark('s3-scroll');
  await scrollTo(w, s3Head, 150);
  await pause(page, 0.8);
  const s3Table = s3Head.locator('xpath=ancestor::*[.//table][1]').locator('table').first();
  const th = (cls: string) => s3Table.locator(`th.${cls}`).first();
  const pnCell = (pn: string) => w.page.locator('td.chip-variants').filter({ hasText: new RegExp(`^\\s*${pn}\\s*$`) });
  const row = (pn: string) => s3Table.locator('tr', { has: pnCell(pn) }).first();
  const cell = (pn: string, cls: string) => row(pn).locator(`td.${cls}`).first();
  mark('s3-table', { box: await w.box(s3Table, 8) });
  mark('s3-title', { box: await w.box(s3Head.locator('xpath=..'), 10) });
  mark('mem-cols', { box: unionBox(await w.box(th('chip-ram'), 6), await w.box(th('chip-psram'), 6), await w.box(cell('ESP32-S3RH2', 'chip-psram'), 6)) });
  mark('ram-col', { box: unionBox(await w.box(th('chip-ram'), 6), await w.box(cell('ESP32-S3RH2', 'chip-ram'), 6)) });
  const rowBoxW = async (pn: string) => unionBox(await w.box(row(pn).locator('td.chip-variants').first(), 6), await w.box(cell(pn, 'chip-psram'), 6));
  mark('row-s3r8', { box: await rowBoxW('ESP32-S3R8') });
  mark('row-fn8', { box: await rowBoxW('ESP32-S3FN8') });
  mark('row-fh4r2', { box: await rowBoxW('ESP32-S3FH4R2') });
  const dsIcon = cell('ESP32-S3', 'chip-datasheet').locator('a').first();
  mark('ds-col', { box: unionBox(await w.box(th('chip-datasheet'), 6), await w.box(cell('ESP32-S3RH2', 'chip-datasheet'), 6)) });
  mark('ds-icon', { box: await w.box(dsIcon, 10) });
  await pause(page, 14);

  // ── 3. the chip's datasheet ──────────────────────────────────────────────
  mark('ds-click');
  const [ds] = await Promise.all([w.page.context().waitForEvent('page', { timeout: 15_000 }), dsIcon.click()]);
  await ds.waitForLoadState('load');
  await hideNotice(ds);
  const tocSeries = ds.getByText(/^1 ESP32-S3 Series Comparison/).first();
  await tocSeries.waitFor({ timeout: 30_000 });
  await hideNotice(ds);
  await pause(page, 1.5);
  mark('ds', { box: await w.urlBox() });
  await pause(page, 2.5);
  mark('toc1', { box: await w.box(tocSeries, 8) });
  await pause(page, 1);
  mark('toc1-click');
  await tocSeries.click();
  await ds.mouse.move(1900, 600);
  await pause(page, 1.2);
  const tocNom = ds.getByText('1.1 Nomenclature', { exact: true }).first();
  mark('toc-nom', { box: await w.box(tocNom, 8) });
  await pause(page, 1);
  mark('nom-click');
  await tocNom.click();
  await pause(page, 2.5);
  await ds.mouse.move(1900, 600); // no hover bubble on the link just clicked
  // The datasheet's text is pdf2htmlEX spans in a shadow root (no headings to find): boxes are
  // measured from its fixed layout after the table-of-contents jump (1920×1080 CSS px window).
  mark('nomen', { box: css(785, 238, 720, 482) });
  mark('nomen-codes', { box: css(830, 284, 472, 42) });
  mark('nomen-f', { box: css(918, 284, 52, 42) });
  mark('nomen-r', { box: css(1084, 284, 52, 42) });
  mark('nomen-sizes', { box: css(1340, 385, 120, 155) });
  await pause(page, 12);
  mark('compare', { box: css(790, 726, 745, 282) });
  await pause(page, 7);

  // ── 4. Modules → ESP32-S3-WROOM-1 → its datasheet ────────────────────────
  mark('ds-close');
  await ds.close();
  await w.page.bringToFront();
  await pause(page, 1.5);
  const modTab = w.page.getByRole('link', { name: 'Modules', exact: true }).first();
  mark('mod-tab', { box: await w.box(modTab, 10) });
  await pause(page, 1.5);
  mark('mod-click');
  await modTab.click();
  await w.page.mouse.move(1900, 700);
  await w.page.waitForURL(/products\/modules/, { timeout: 30_000 });
  await w.page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
  await pause(page, 1.5);
  mark('mods', { box: await w.urlBox() });
  const wroom = w.page.locator('tr', { hasText: 'ESP32-S3-WROOM-1' }).filter({ hasNotText: 'WROOM-1U' }).first();
  mark('wroom-scroll');
  await scrollTo(w, wroom, 470, 18);
  await pause(page, 1);
  const wroomName = wroom.getByText(/^ESP32-S3-\s*WROOM-1$/).first();
  mark('wroom-row', { box: await w.box(wroom, 6) });
  mark('wroom-name', { box: await w.box(wroomName, 8).catch(() => w.box(wroom.locator('td').first(), 6)) });
  const wroomDs = wroom.locator('a[class*="datasheet"]').first();
  mark('wroom-ds', { box: await w.box(wroomDs, 10) });
  await pause(page, 5);
  mark('wroom-ds-click');
  const [pdf] = await Promise.all([w.page.context().waitForEvent('page', { timeout: 15_000 }), wroomDs.click()]);
  await pdf.waitForLoadState('load');
  await pause(page, 4); // the PDF viewer draws
  mark('pdf', { box: css(706, 146, 793, 934) });
  await pause(page, 2.5);
  // Chromium's PDF viewer is out of reach of the page's DOM: a real click on the page-3 thumbnail,
  // and boxes measured from its fixed layout (100 %, 1920×1080 CSS px window).
  mark('thumb3', { box: css(101, 562, 119, 161) });
  await pause(page, 1);
  mark('thumb3-click');
  stage.xwin('click', String(160 * 2), 640 * 2);
  await pause(page, 2);
  stage.xwin('warp', W - 4, H / 2);
  mark('series', { box: css(781, 225, 643, 30) });
  mark('table11', { box: css(798, 520, 610, 306) });
  mark('row-n16r8', { box: css(798, 783, 610, 21) });
  await pause(page, 12);

  // ── 5. VS Code: an ESP-IDF terminal, esptool flash-id ────────────────────
  await web.stop();
  web = undefined;
  stage.xwin('raise', 'Visual Studio Code');
  stage.xwin('nudge', 'Visual Studio Code');
  await pause(page, 2.5);
  mark('back-vsc');
  await pause(page, 1.5);
  const termBtn = status('Open ESP-IDF Terminal');
  mark('term-btn', { box: await screenBox(page, termBtn, 6) });
  await pause(page, 2.5);
  mark('term-click');
  await termBtn.click();
  await terminal(page).waitFor({ timeout: 30_000 });
  await waitTerminal(page, /\$\s*$/, 60);
  await pause(page, 1);
  mark('term-open', { box: await screenBox(page, page.locator('.part.panel')) });
  const maxBtn = page.locator('.part.panel a[aria-label="Maximize Panel"]');
  await pause(page, 1.5);
  mark('max-click');
  await maxBtn.click();
  await page.locator('.part.panel a[aria-label*="Restore Panel"]').waitFor({ timeout: 10_000 });
  await pause(page, 1.2);
  mark('maxed', { box: await screenBox(page, page.locator('.part.panel')) });
  await page.locator('.terminal-wrapper.active .xterm').click({ force: true });
  await pause(page, 1.5);
  mark('cmd-typing');
  await typeHuman(page, CMD, 11);
  await pause(page, 0.6);
  mark('cmd-typed', { box: await rowBox(CMD) });
  await pause(page, 1.2);
  mark('cmd-enter');
  await page.keyboard.press('Enter');
  await waitTerminal(page, /Chip type:/, 60);
  await pause(page, 0.3);
  mark('chip', { box: await rowBox(/Chip type:/) });
  await waitTerminal(page, /Hard resetting/, 60);
  await pause(page, 0.5);
  mark('features', { box: await rowBox(/Features:/) });
  mark('psram', { box: await rowBox(/Features:/) });
  mark('flash', { box: await rowBox(/Detected flash size/) });
  mark('answer', { box: unionBox(await rowBox(/Chip type:/), await rowBox(/Detected flash size/), await rowBox(/Features:/)) });
  await pause(page, 12);
  mark('end');
  await pause(page, 0.5);
} catch (e) {
  if (e instanceof Stop) console.log(`stopped at ${e.message}`);
  else {
    failure = e as Error;
    console.error(`TAKE FAILED: ${failure.message}`);
    await page.screenshot({ path: 'capture/.run/fail.png' }).catch(() => {});
  }
} finally {
  await web?.stop();
  if (rec) {
    const dur = await rec.stop();
    mkdirSync(join('public', SLUG), { recursive: true });
    console.log('encoding take.mp4…');
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', raw, '-c:v', 'libx264', '-preset', 'medium', '-crf', '17',
      '-g', '60', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', join('public', SLUG, 'take.mp4')]);
    const take = { fps: FPS, size: [W, H], duration: +dur.toFixed(3), cmd: CMD, events: rec.events, ...(failure ? { failed: failure.message } : {}) };
    writeFileSync(join('src/scenes', SLUG, 'take.json'), JSON.stringify(take, null, 2) + '\n');
    console.log(`wrote public/${SLUG}/take.mp4 (${dur.toFixed(1)} s) + src/scenes/${SLUG}/take.json`);
  }
  await stage.stop();
}
if (failure) throw failure;
