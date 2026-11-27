// Take B of install-pi: Pi changes the code. Carries on from the home take A left
// (capture/.devhome-pi: Pi installed and signed in), in a copy of it
// (capture/.devhome-pi-code): Pi's session continued (`pi -c`), a prompt that
// asks Pi to print the chip's serial number, type and features, Pi's edit, then
// build, flash and monitor on a real board (as first-project taught), then main.c
// in the editor for a short walk through the new code.
//
//   BOARD=/dev/ttyACM0 npm run install-pi:take-code        (≈ 3 min; needs take A's sign-in)
//   STOP_AT=code-done BOARD=… npm run install-pi:take-code  (dev: stop at that mark)
//
// Writes public/install-pi/take-b.mp4 + src/scenes/install-pi/take-b.json, then removes the
// Claude sign-in from both homes. `npm run install-pi:join` joins take A and take B.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Page } from 'playwright-core';
import { startStage, W, H } from '../lib/stage.ts';
import { startRecording } from '../lib/recorder.ts';
import { editorLine, pause, screenBox, terminal, terminalRow, terminalText, textBox, typeHuman, unionBox, waitTerminal } from '../lib/actions.ts';
import { HOME as HOME_A, stageOptions as optsA } from './install-pi/config.ts';

const SLUG = process.env.TAKE_SLUG ?? 'install-pi';
/** RUN_ONLY=1: take C, no Pi: build, flash, monitor and the editor, on the main.c take B's Pi wrote
 *  (capture/.devhome-pi-code), with the build folder from before the change (an incremental build). */
const RUN_ONLY = !!process.env.RUN_ONLY;
const PART = process.env.TAKE_PART ?? (RUN_ONLY ? 'take-c' : 'take-b');
const FPS = 30;
const raw = 'capture/.run/take.mkv';
const STOP_AT = process.env.STOP_AT;
const BOARD = process.env.BOARD;
if (!BOARD) throw new Error('BOARD=/dev/ttyACM… (the ESP32-S3 the take flashes)');
const HOME = RUN_ONLY ? 'capture/.devhome-pi-run' : 'capture/.devhome-pi-code';
/** The prompt: the course author's words (review of 25 Nov 2026). */
const PROMPT = process.env.PI_PROMPT ??
  "Update main.c so it also prints the chip's unique serial number, the type of chip it is, and its capabilities. Don't build it, I'll build and flash it myself.";

if (!RUN_ONLY && !existsSync(join(HOME_A, '.pi/agent/auth.json'))) throw new Error(`${HOME_A} has no Pi sign-in: run take A first (npm run install-pi:take)`);
rmSync(HOME, { recursive: true, force: true });
if (RUN_ONLY) {
  execFileSync('cp', ['-a', '--reflink=always', 'capture/.devhome-pi-code', HOME]);
  rmSync(join(HOME, 'esp32/hello_world/build'), { recursive: true, force: true });
  execFileSync('cp', ['-a', '--reflink=always', join(HOME_A, 'esp32/hello_world/build'), join(HOME, 'esp32/hello_world/build')]);
} else execFileSync('cp', ['-a', '--reflink=always', HOME_A, HOME]);
// The board's port, as the learner picked it in first-project.
{
  const f = join(HOME, 'esp32/hello_world/.vscode/settings.json');
  const s = JSON.parse(readFileSync(f, 'utf8'));
  s['idf.port'] = BOARD;
  writeFileSync(f, JSON.stringify(s, null, 2) + '\n');
}

const stage = await startStage({ ...optsA, home: HOME, serialPorts: [BOARD] });
const page: Page = stage.page;
let rec: Awaited<ReturnType<typeof startRecording>> | undefined;
let failure: Error | undefined;

class Stop extends Error {}
const mark = (id: string, extra: Parameters<NonNullable<typeof rec>['mark']>[1] = {}) => {
  rec!.mark(id, extra);
  if (STOP_AT === id) throw new Stop(id);
};
const status = (label: string) => page.locator(`.statusbar-item[aria-label*="${label}"]`).first();
const toast = (text: string | RegExp) => page.locator('.notification-toast', { hasText: text }).last();
const clearToasts = async () => {
  for (const c of await page.locator('.notification-toast .codicon-notifications-clear').all()) await c.click({ timeout: 1000 }).catch(() => {});
};
const focusTerminal = () => page.locator('.terminal-wrapper.active .xterm').click({ force: true });
const rowBox = (text: string | RegExp, pad = 6) => textBox(page, terminalRow(page, text), pad);
async function rowsBox(first: string | RegExp, last: string | RegExp, pad = 6) {
  const rows = await terminal(page).locator(':scope > div').all();
  const texts = (await Promise.all(rows.map((r) => r.innerText()))).map((s) => s.replace(/\u00a0/g, ' '));
  const hit = (s: string, m: string | RegExp) => (typeof m === 'string' ? s.includes(m) : m.test(s));
  let z = texts.length - 1;
  while (z >= 0 && !hit(texts[z], last)) z--;
  let a = z;
  while (a >= 0 && !hit(texts[a], first)) a--;
  if (z < 0 || a < 0) throw new Error(`no rows ${first} … ${last}`);
  const boxes = [];
  for (let i = a; i <= z; i++) if (texts[i].trim()) boxes.push(await textBox(page, rows[i], pad));
  return unionBox(...boxes);
}
async function settle(quietS = 3, timeoutS = 180) {
  const end = Date.now() + timeoutS * 1000;
  let last = '';
  let since = Date.now();
  while (Date.now() < end) {
    const t = await terminalText(page);
    if (t !== last) {
      last = t;
      since = Date.now();
    } else if (Date.now() - since > quietS * 1000) return;
    await pause(page, 0.25);
  }
  throw new Error('terminal never settled');
}
/** The terminal's visible rows, for take.json (boxes the VO needs are measured off the frames). */
const screenText = async () => (await terminalText(page)).split('\n').filter((l) => l.trim()).slice(-60).join('\n');

try {
  // ── pre-roll (not recorded): the terminal with Pi, as take A left it ─────
  await status('ESP-IDF v6').waitFor({ timeout: 120_000 });
  await pause(page, 2);
  await clearToasts();
  if (await page.locator('.part.panel').isVisible().catch(() => false)) {
    await page.keyboard.press('Control+J');
    await pause(page, 0.8);
  }
  if (!RUN_ONLY) {
    await page.keyboard.press('Control+Backquote');
    await terminal(page).waitFor({ timeout: 30_000 });
    await waitTerminal(page, /\$/, 20);
    await page.locator('.part.panel a[aria-label="Maximize Panel"]').click();
    await page.locator('.part.panel a[aria-label*="Restore Panel"]').waitFor({ timeout: 10_000 });
    await focusTerminal();
    await typeHuman(page, 'pi -c', 20);
    await page.keyboard.press('Enter');
    await waitTerminal(page, /claude-opus-5-5/, 60);
    await settle(3, 60);
    await pause(page, 2.5); // VS Code's size overlay is gone
    console.log('recording');
    rec = await startRecording({ display: stage.display, size: [W, H], out: raw, fps: FPS });
    await pause(page, 1);
    mark('code-begin', { box: await screenBox(page, page.locator('.part.panel')), text: await screenText() });
    await pause(page, 2);

    // ── 1. the prompt ────────────────────────────────────────────────────────
    mark('code-typing');
    await typeHuman(page, PROMPT, 16);
    await pause(page, 0.8);
    mark('code-typed', { box: await rowsBox(PROMPT.slice(0, 18), /myself\.?\s*$/).catch(() => rowsBox(PROMPT.slice(0, 18), PROMPT.slice(0, 18))) });
    await pause(page, 1.2);
    mark('code-enter');
    await page.keyboard.press('Enter');
    await pause(page, 2);
    await settle(5, 300);
    mark('code-done', { box: await screenBox(page, page.locator('.part.panel')), text: await screenText() });
    if (/arduino/i.test(await terminalText(page))) throw new Error('the answer names Arduino: re-record');
    const code = readFileSync(join(HOME, 'esp32/hello_world/main/main.c'), 'utf8');
    if (!/esp_chip_info/.test(code)) throw new Error('Pi did not change main.c as asked');
    if (/arduino|delay\(|Serial\./i.test(code)) throw new Error('main.c has Arduino calls: re-record');
    console.log('--- main.c ---\n' + code);
    await pause(page, 3);
  } else {
    console.log('recording');
    rec = await startRecording({ display: stage.display, size: [W, H], out: raw, fps: FPS });
    await pause(page, 1);
    mark('run-begin', { box: await screenBox(page, page.locator('.part.sidebar')) });
    await pause(page, 1);
  }

  // ── 2. build, flash, monitor (as first-project taught) ───────────────────
  if (!RUN_ONLY) {
    mark('restore-click');
    await page.locator('.part.panel a[aria-label*="Restore Panel"]').click();
    await page.locator('.part.panel a[aria-label="Maximize Panel"]').waitFor({ timeout: 10_000 });
    await pause(page, 2.5);
    await clearToasts();
    mark('restored', { box: await screenBox(page, page.locator('.part.panel')) });
  } else mark('restored', { box: await screenBox(page, page.locator('.part.editor')) });
  const build = status('Build Project');
  mark('build-item', { box: await screenBox(page, build, 6) });
  await pause(page, 1.2);
  mark('build-click');
  await build.click();
  const built = toast(/Build Successful/);
  for (let i = 0; ; i++) {
    if (await built.isVisible().catch(() => false)) break;
    if (await toast(/Build failed|error/i).isVisible().catch(() => false)) throw new Error(`build failed: ${await toast(/Build failed|error/i).innerText()}`);
    if (i > 1200) throw new Error('build never finished');
    await pause(page, 0.5);
  }
  await pause(page, 0.8);
  mark('build-done', { box: await screenBox(page, built, 4), text: (await built.innerText()).replace(/\s+/g, ' ') });
  await pause(page, 2);
  await clearToasts();

  const flash = status('Flash Device');
  mark('flash-item', { box: await screenBox(page, flash, 6) });
  await pause(page, 1.2);
  mark('flash-click');
  await flash.click();
  const flashed = toast(/Flash Done/);
  await flashed.waitFor({ timeout: 180_000 });
  await pause(page, 0.8);
  mark('flash-done', { box: await screenBox(page, flashed, 4), text: (await flashed.innerText()).replace(/\s+/g, ' ') });
  await pause(page, 2);
  await clearToasts();

  // Room for the whole output: maximize the panel first (its resize is cut from the video).
  if (await page.locator('.part.panel a[aria-label="Maximize Panel"]').isVisible().catch(() => false)) {
    mark('max2-click');
    await page.locator('.part.panel a[aria-label="Maximize Panel"]').click();
    await page.locator('.part.panel a[aria-label*="Restore Panel"]').waitFor({ timeout: 10_000 });
    await pause(page, 2.5);
    mark('maxed2');
  }
  const monitor = status('Monitor Device');
  mark('monitor-item', { box: await screenBox(page, monitor, 6) });
  await pause(page, 1.2);
  mark('monitor-click');
  await monitor.click();
  await waitTerminal(page, /Returned from app_main/, 60);
  await pause(page, 1);
  mark('mon-out', { box: await rowsBox('Hello world!', /Returned from app_main/), text: await screenText() });
  mark('mon-hello', { box: await rowBox('Hello world!') });
  mark('monitor', { box: await screenBox(page, page.locator('.part.panel')) });
  await pause(page, 5);
  mark('monitor-exit');
  await page.keyboard.press('Control+]');
  await pause(page, 1.5);

  // ── 3. the new code, in the editor ───────────────────────────────────────
  mark('panel-close');
  await page.keyboard.press('Control+J');
  await pause(page, 1);
  const explorerRow = (name: string | RegExp) => page.locator('.explorer-folders-view .monaco-list-row', { hasText: name }).first();
  mark('main-click', { box: await screenBox(page, explorerRow(/^main$/), 2) });
  await explorerRow(/^main$/).click();
  await explorerRow('main.c').waitFor();
  await pause(page, 0.8);
  mark('mainc-click', { box: await screenBox(page, explorerRow('main.c'), 2) });
  await explorerRow('main.c').click();
  await editorLine(page, 'app_main').waitFor({ timeout: 15_000 });
  await pause(page, 1.5);
  mark('editor', { box: await screenBox(page, page.locator('.editor-group-container.active .monaco-editor .view-lines')) });
  // Each highlight the walk-through points at (lines found by what they call).
  const hl = async (id: string, text: string) => {
    if (await editorLine(page, text).count()) mark(id, { box: await textBox(page, editorLine(page, text), 6), text });
  };
  await hl('ed-include', '#include "esp_chip_info.h"');
  await hl('ed-chipinfo', 'esp_chip_info(&');
  await hl('ed-features', '.features');
  await hl('ed-flash', 'esp_flash_get_size');
  await hl('ed-mac', 'mac_get_default');
  await hl('ed-readmac', 'esp_read_mac');
  await hl('ed-printmac', '%02X');
  await pause(page, 6);
  // Scroll down, for code below the first screen.
  await page.locator('.editor-group-container.active .monaco-editor').hover();
  mark('ed-scroll');
  for (let i = 0; i < 10; i++) {
    await page.mouse.wheel(0, 120);
    await pause(page, 0.05);
  }
  await pause(page, 1.5);
  mark('editor2', { box: await screenBox(page, page.locator('.editor-group-container.active .monaco-editor .view-lines')) });
  await hl('ed2-flash', 'esp_flash_get_size');
  await hl('ed2-mac', 'mac_get_default');
  await hl('ed2-readmac', 'esp_read_mac');
  await hl('ed2-printmac', '%02X');
  await pause(page, 5);
  mark('code-end');
  await pause(page, 0.5);
} catch (e) {
  if (e instanceof Stop) console.log(`stopped at ${e.message}`);
  else {
    failure = e as Error;
    console.error(`TAKE FAILED: ${failure.message}`);
    await page.screenshot({ path: 'capture/.run/fail.png' }).catch(() => {});
  }
} finally {
  if (rec) {
    const dur = await rec.stop();
    mkdirSync(join('public', SLUG), { recursive: true });
    console.log(`encoding ${PART}.mp4…`);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', raw, '-c:v', 'libx264', '-preset', 'medium', '-crf', '17',
      '-g', '60', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', join('public', SLUG, `${PART}.mp4`)]);
    let mainc = '';
    try { mainc = readFileSync(join(HOME, 'esp32/hello_world/main/main.c'), 'utf8'); } catch {}
    const take = { fps: FPS, size: [W, H], duration: +dur.toFixed(3), prompt: PROMPT, board: BOARD, mainc, events: rec.events, ...(failure ? { failed: failure.message } : {}) };
    writeFileSync(join('src/scenes', SLUG, `${PART}.json`), JSON.stringify(take, null, 2) + '\n');
    console.log(`wrote public/${SLUG}/${PART}.mp4 (${dur.toFixed(1)} s) + src/scenes/${SLUG}/${PART}.json`);
  }
  await stage.stop();
  // The Claude sign-in only lived for the two takes: remove it from both homes (unless this was a
  // dev run that will be repeated: KEEP_AUTH=1).
  // Pi may have refreshed its token in this copy (the old one is then void): carry it back.
  if (RUN_ONLY) {} // no sign-in in take C
  else if (!process.env.KEEP_AUTH && !failure) for (const h of [HOME, HOME_A]) rmSync(join(h, '.pi/agent/auth.json'), { force: true });
  else if (existsSync(join(HOME, '.pi/agent/auth.json'))) execFileSync('cp', [join(HOME, '.pi/agent/auth.json'), join(HOME_A, '.pi/agent/auth.json')]);
}
if (failure) throw failure;
