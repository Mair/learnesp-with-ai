// Take: the Basic GPIO build. Pi writes a demo app from a prompt in a new empty project
// (esp32/button_led): first the LED on GPIO 2 lights while the button on GPIO 18 is held, then a
// second prompt changes it so each press switches the LED on or off and prints it. After each
// prompt: main.c in the editor (the walk through the code), build, flash; after the second, the
// monitor while a person presses the button on the bench (the take waits for the presses).
// Modelled on install-pi-code.ts (Pi, build/flash/monitor on the S3) and first-project.ts
// (BOARD, TARGET, the UART flash prompt).
//
//   BOARD=/dev/ttyACM0 npm run basic-gpio-build:take              (≈ 8 min; a person presses the button)
//   STOP_AT=p1-done BOARD=… npm run basic-gpio-build:take         (dev: stop at that mark)
//   PI_AUTH=~/.pi/agent/auth.json BOARD=… npm run …               (sign Pi in from that file)
//
// Needs install-pi's home (capture/.devhome-pi: ESP-IDF, the extension, Pi, esp32/hello_world built
// for TARGET) and a Pi sign-in: SOURCE_HOME/.pi/agent/auth.json, or PI_AUTH=<auth.json>.
// Writes public/<slug>/take.mp4 + src/scenes/<slug>/take.json (both prompts, both main.c versions,
// the presses), then removes the sign-in from the take's home.
//
// Nothing here has run yet: it was written on a Mac without Xvfb, VS Code or the board. Every
// selector or step not already proven by install-pi-code.ts / first-project.ts is a TODO(linux).
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Page } from 'playwright-core';
import { startStage, W, H } from '../lib/stage.ts';
import { startRecording } from '../lib/recorder.ts';
import { editorLine, pause, screenBox, terminal, terminalRow, terminalText, textBox, typeHuman, unionBox, waitTerminal } from '../lib/actions.ts';
import type { Box } from '../lib/recorder.ts';
import { HOME, PROJECT, PROJECT_DIR, SOURCE_HOME, stageOptions } from './basic-gpio-build/config.ts';

// TAKE_SLUG: write the take somewhere else (a trial run) instead of over the real one.
const SLUG = process.env.TAKE_SLUG ?? 'basic-gpio-build';
const FPS = 30;
const raw = 'capture/.run/take.mkv';
const STOP_AT = process.env.STOP_AT;
const BOARD = process.env.BOARD;
if (!BOARD) throw new Error('BOARD=/dev/ttyACM… (the ESP32-S3 the take flashes)');
// The chip on the board: the S3 of first-project and install-pi. TARGET=esp32 etc. for another board
// (SOURCE_HOME's hello_world must have been built for it: its sdkconfig is copied).
const TARGET = process.env.TARGET ?? 'esp32s3';
/** How many presses the person makes during the monitor (each prints one line). */
const PRESSES = Number(process.env.PRESSES ?? 4);
/** Pi's footer shows the model once it's up (install-pi take: claude-opus-5-5). */
const MODEL_RE = new RegExp(process.env.PI_MODEL_RE ?? 'claude-opus');
/** ALLOW_UNTAUGHT=1: carry on when Pi's code uses calls the course hasn't taught (dev runs only). */
const ALLOW_UNTAUGHT = !!process.env.ALLOW_UNTAUGHT;

/** The prompts: read out word for word in the VO (STORYBOARD.md p1b / q1b). */
const PROMPT1 = process.env.PI_PROMPT1 ??
  'Change main.c so the LED on GPIO 2 lights while the button on GPIO 18 is held down. The button connects the pin to ground. ' +
  'Set the pins up with gpio_reset_pin, gpio_set_direction and gpio_set_pull_mode, check the button every 10 milliseconds, ' +
  "and keep the code simple. Don't build it, I'll build and flash it myself.";
const PROMPT2 = process.env.PI_PROMPT2 ??
  "Now make each press of the button switch the LED on or off, instead of only while it's held. " +
  'Checking every 10 milliseconds is enough to debounce it. Use printf to print LED on or LED off at each press. ' +
  "Don't build it.";

/** The empty project, as `ESP-IDF: Create New Empty Project` makes it (extension 2.3.0 templates/template-app). */
const TEMPLATE_MAIN_C = '#include <stdio.h>\n\nvoid app_main(void)\n{\n\n}\n';
const TEMPLATE_MAIN_CMAKE = 'idf_component_register(SRCS "main.c" INCLUDE_DIRS ".")\n';

// ── the take's home and project (before the stage starts) ──────────────────
const authSrc = process.env.PI_AUTH ?? join(SOURCE_HOME, '.pi/agent/auth.json');
if (!existsSync(join(SOURCE_HOME, `esp32/hello_world/CMakeLists.txt`))) throw new Error(`${SOURCE_HOME} has no esp32/hello_world: run the install-pi takes first`);
if (!existsSync(authSrc)) throw new Error(`no Pi sign-in at ${authSrc}: sign Pi in (TODO(linux): see the report) or pass PI_AUTH=<auth.json>`);
rmSync(HOME, { recursive: true, force: true });
mkdirSync('capture/.run', { recursive: true });
execFileSync('cp', ['-a', '--reflink=auto', SOURCE_HOME, HOME]);
mkdirSync(join(HOME, '.pi/agent'), { recursive: true });
copyFileSync(authSrc, join(HOME, '.pi/agent/auth.json'));
// Pi's earlier sessions (install-pi) stay out of this take: `pi` starts a new one anyway.
// TODO(linux): check that a fresh `pi` in a new folder starts straight into the prompt (no trust question).
const proj = join(HOME, PROJECT_DIR);
{
  // hello_world was created with the same command, its chip and port picked (first-project): copy it,
  // minus the build, and put the empty template back. Its sdkconfig carries the chip (CONFIG_IDF_TARGET).
  rmSync(proj, { recursive: true, force: true });
  execFileSync('cp', ['-a', '--reflink=auto', join(HOME, 'esp32/hello_world'), proj]);
  rmSync(join(proj, 'build'), { recursive: true, force: true });
  rmSync(join(proj, 'sdkconfig.old'), { force: true });
  const cm = join(proj, 'CMakeLists.txt');
  writeFileSync(cm, readFileSync(cm, 'utf8').replace(/project\(hello_world\)/, `project(${PROJECT})`));
  writeFileSync(join(proj, 'main/main.c'), TEMPLATE_MAIN_C);
  writeFileSync(join(proj, 'main/CMakeLists.txt'), TEMPLATE_MAIN_CMAKE);
  const sdk = existsSync(join(proj, 'sdkconfig')) ? readFileSync(join(proj, 'sdkconfig'), 'utf8') : '';
  if (!sdk.includes(`CONFIG_IDF_TARGET="${TARGET}"`)) throw new Error(`hello_world's sdkconfig is not for ${TARGET}`);
  // The port, as the learner picked it in first-project. TODO(linux): check the copied
  // .vscode/settings.json also keeps the flash method (idf.flashType) and the target shown in the
  // status bar; the take answers the UART question if it comes up anyway.
  const f = join(proj, '.vscode/settings.json');
  const s = existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : {};
  s['idf.port'] = BOARD;
  mkdirSync(join(proj, '.vscode'), { recursive: true });
  writeFileSync(f, JSON.stringify(s, null, 2) + '\n');
}

const stage = await startStage(stageOptions);
const page: Page = stage.page;
let rec: Awaited<ReturnType<typeof startRecording>> | undefined;
let failure: Error | undefined;
const mainc: { step1?: string; step2?: string } = {};
const presses: string[] = [];

class Stop extends Error {}
const mark = (id: string, extra: Parameters<NonNullable<typeof rec>['mark']>[1] = {}) => {
  rec!.mark(id, extra);
  if (STOP_AT === id) throw new Stop(id);
};
const status = (label: string) => page.locator(`.statusbar-item[aria-label*="${label}"]`).first();
const toast = (text: string | RegExp) => page.locator('.notification-toast', { hasText: text }).last();
const row = (text: string | RegExp) => page.locator('.quick-input-list .monaco-list-row', { hasText: text }).first();
const quickInput = () => page.locator('.quick-input-widget');
const clearToasts = async () => {
  for (const c of await page.locator('.notification-toast .codicon-notifications-clear').all()) await c.click({ timeout: 1000 }).catch(() => {});
};
const panel = () => page.locator('.part.panel');
const maximize = () => page.locator('.part.panel a[aria-label="Maximize Panel"]');
const restore = () => page.locator('.part.panel a[aria-label*="Restore Panel"]');
const focusTerminal = () => page.locator('.terminal-wrapper.active .xterm').click({ force: true });
const rowBox = (text: string | RegExp, pad = 6) => textBox(page, terminalRow(page, text), pad);
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** The last word of a prompt, as the end of its last wrapped row. */
const endOf = (p: string) => new RegExp(`${escapeRe(p.trim().split(/\s+/).pop()!)}\\s*$`);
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
/** A box around every visible terminal row that matches. */
async function allRowsBox(re: RegExp, pad = 6) {
  const boxes: Box[] = [];
  for (const r of await terminal(page).locator(':scope > div').all())
    if (re.test((await r.innerText()).replace(/\u00a0/g, ' '))) boxes.push(await textBox(page, r, pad));
  if (!boxes.length) throw new Error(`no rows ${re}`);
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
/** The terminal's visible rows, for take.json. */
const screenText = async () => (await terminalText(page)).split('\n').filter((l) => l.trim()).slice(-60).join('\n');

/** Pi's code must stay inside what Basic GPIO (and Setup) taught: STORYBOARD.md "What Pi may write". */
const UNTAUGHT = /gpio_config|gpio_install_isr_service|gpio_isr_handler_add|gpio_set_intr_type|xTaskCreate|xQueue|xSemaphore|ESP_LOG|esp_timer|xTaskGetTickCount|esp_rom_delay|ets_delay|arduino|digitalWrite|digitalRead|pinMode|delay\(|millis\(|Serial\./i;
function checkCode(step: 1 | 2, code: string) {
  const need = ['gpio_reset_pin', 'gpio_set_direction', 'gpio_set_pull_mode', 'gpio_get_level', 'gpio_set_level', 'vTaskDelay', 'pdMS_TO_TICKS', 'GPIO_NUM_2', 'GPIO_NUM_18', ...(step === 2 ? ['printf'] : [])];
  const missing = need.filter((n) => !code.includes(n));
  const bad = code.match(UNTAUGHT)?.[0];
  if (/ESP_ERROR_CHECK/.test(code)) console.warn(`step ${step}: main.c uses ESP_ERROR_CHECK (taught in gpio s5, but the walk's VO must say so)`);
  if (missing.length || bad) {
    const msg = `step ${step}: Pi's main.c ${missing.length ? `lacks ${missing.join(', ')}` : ''}${missing.length && bad ? '; ' : ''}${bad ? `uses ${bad}` : ''}: re-record`;
    if (ALLOW_UNTAUGHT) console.warn(msg);
    else throw new Error(msg);
  }
}
/** Pi changed main/CMakeLists.txt? The walk then needs a line for it (as install-pi c3c). */
const mainCmake = () => readFileSync(join(proj, 'main/CMakeLists.txt'), 'utf8');

/** A Pi prompt: type it, Enter, wait for Pi to finish; marks `<id>-typing/-typed/-enter/-done`. */
async function prompt(id: string, text: string) {
  mark(`${id}-typing`);
  await typeHuman(page, text, 16);
  await pause(page, 0.8);
  mark(`${id}-typed`, { box: await rowsBox(text.slice(0, 18), endOf(text)).catch(() => rowsBox(text.slice(0, 18), text.slice(0, 18))) });
  await pause(page, 1.2);
  mark(`${id}-enter`);
  await page.keyboard.press('Enter');
  await pause(page, 2);
  await settle(5, 300);
  mark(`${id}-done`, { box: await screenBox(page, panel()), text: await screenText() });
  if (/arduino/i.test(await terminalText(page))) throw new Error("Pi's answer names Arduino: re-record");
  await pause(page, 3);
}

/** Restore the maximized panel, then close it, so the editor shows main.c (both resizes are cut). */
// TODO(linux): check that VS Code has reloaded main.c from disk after Pi's edit (the file was open
// and not dirty) by the time of `<id>-editor`, and that Ctrl+J hides the panel rather than focusing it.
async function toEditor(id: string) {
  mark(`${id}-restore-click`);
  await restore().click();
  await maximize().waitFor({ timeout: 10_000 });
  await pause(page, 1.5);
  mark(`${id}-close`);
  await page.keyboard.press('Control+J');
  await panel().waitFor({ state: 'hidden', timeout: 10_000 });
  await pause(page, 1.5);
  mark(`${id}-editor`, { box: await screenBox(page, page.locator('.editor-group-container.active .monaco-editor .view-lines')) });
}

/** A box around the editor lines holding each of `texts` (marked only if every one is on screen). */
// TODO(linux): check `editorLine` matches lines with runs of spaces (`#define LED    GPIO_NUM_2`)
// as Monaco renders them, and that the whole 37-line main.c fits the editor (no scrolling needed).
async function hl(id: string, ...texts: string[]) {
  const boxes: Box[] = [];
  for (const t of texts) {
    if (!(await editorLine(page, t).count())) {
      console.warn(`skip ${id}: no line with ${JSON.stringify(t)} (narrate the code Pi wrote)`);
      return;
    }
    boxes.push(await textBox(page, editorLine(page, t), 6));
  }
  mark(id, { box: unionBox(...boxes), text: texts.join(' | ') });
}

/** Build (wrench) and flash (lightning) as first-project / install-pi taught; marks `<id>-…`. */
async function buildAndFlash(id: string) {
  const build = status('Build Project');
  mark(`${id}-build-item`, { box: await screenBox(page, build, 6) });
  await pause(page, 1.2);
  mark(`${id}-build-click`);
  await build.click();
  await panel().waitFor({ timeout: 30_000 });
  await pause(page, 2);
  mark(`${id}-building`, { box: await screenBox(page, panel()) });
  const built = toast(/Build Successful/);
  for (let i = 0; ; i++) {
    if (await built.isVisible().catch(() => false)) break;
    if (await toast(/Build failed|error/i).isVisible().catch(() => false)) throw new Error(`build failed: ${await toast(/Build failed|error/i).innerText()}`);
    if (i > 1200) throw new Error('build never finished');
    await pause(page, 0.5);
  }
  await pause(page, 0.8);
  mark(`${id}-build-done`, { box: await screenBox(page, built, 4), text: (await built.innerText()).replace(/\s+/g, ' ') });
  await pause(page, 2);
  await clearToasts();

  const flash = status('Flash Device');
  mark(`${id}-flash-item`, { box: await screenBox(page, flash, 6) });
  await pause(page, 1.2);
  mark(`${id}-flash-click`);
  await flash.click();
  // A new project may ask how to flash once (first-project): UART, over the USB cable.
  const uart = row(/^UART/);
  if (await uart.waitFor({ timeout: 8_000 }).then(() => true, () => false)) {
    await pause(page, 1);
    mark(`${id}-method`, { box: await screenBox(page, quickInput(), 4) });
    mark(`${id}-method-row`, { box: await screenBox(page, uart, 2) });
    await pause(page, 1.2);
    mark(`${id}-method-click`);
    await uart.click();
  }
  const flashed = toast(/Flash Done/);
  await flashed.waitFor({ timeout: 180_000 });
  await pause(page, 0.8);
  mark(`${id}-flash-done`, { box: await screenBox(page, flashed, 4), text: (await flashed.innerText()).replace(/\s+/g, ' ') });
  await pause(page, 2);
  await clearToasts();
}

try {
  // ── pre-roll (not recorded): button_led open, main.c (empty) in the editor ─
  await status('ESP-IDF v6').waitFor({ timeout: 120_000 });
  await pause(page, 2);
  await clearToasts();
  if (await panel().isVisible().catch(() => false)) {
    await page.keyboard.press('Control+J'); // the extension's start-up output (first-project)
    await pause(page, 0.8);
  }
  const explorerRow = (name: string | RegExp) => page.locator('.explorer-folders-view .monaco-list-row', { hasText: name }).first();
  await explorerRow(/^main$/).click();
  await explorerRow('main.c').waitFor();
  await explorerRow('main.c').click();
  await editorLine(page, 'app_main').waitFor({ timeout: 15_000 });
  // TODO(linux): the status bar should show the chip (esp32s3) and the port (BOARD) picked "as in
  // first-project"; check on the first frame (`begin`) that nothing else (a toast, the Output panel) shows.
  await pause(page, 2);
  await clearToasts();
  console.log('recording');
  rec = await startRecording({ display: stage.display, size: [W, H], out: raw, fps: FPS });
  await pause(page, 1);
  mark('begin', { box: await screenBox(page, page.locator('.part.sidebar')) });
  mark('empty', { box: unionBox(await textBox(page, editorLine(page, '#include'), 6), await textBox(page, editorLine(page, 'void app_main'), 6)) });
  // The status bar items the VO names ("chosen the chip and its port").
  mark('chip-port', { box: unionBox(await screenBox(page, status('Set Espressif Device Target'), 6), await screenBox(page, status('Select Port to Use'), 6)) });
  await pause(page, 3);

  // ── 1. a terminal with Pi (as install-pi taught) ─────────────────────────
  mark('term-key');
  await page.keyboard.press('Control+Backquote');
  await terminal(page).waitFor({ timeout: 30_000 });
  await waitTerminal(page, /\$/, 20);
  await pause(page, 1);
  mark('term', { box: await screenBox(page, panel()) });
  await pause(page, 1);
  mark('max-click', { box: await screenBox(page, maximize(), 6) });
  await maximize().click();
  await restore().waitFor({ timeout: 10_000 });
  await pause(page, 2.5); // VS Code's size overlay ("206 x 49") is gone: cut from max-click to maxed
  await focusTerminal();
  mark('maxed');
  await pause(page, 0.8);
  mark('pi-typing');
  await typeHuman(page, 'pi', 10);
  await pause(page, 0.4);
  mark('pi-enter');
  await page.keyboard.press('Enter');
  await waitTerminal(page, MODEL_RE, 60);
  await settle(3, 60);
  mark('pi-up', { box: await screenBox(page, panel()), text: await screenText() });
  await pause(page, 2);

  // ── 2. the first prompt: the LED follows the button ──────────────────────
  await prompt('p1', PROMPT1);
  mainc.step1 = readFileSync(join(proj, 'main/main.c'), 'utf8');
  console.log('--- main.c after prompt 1 ---\n' + mainc.step1);
  if (mainc.step1 === TEMPLATE_MAIN_C) throw new Error('Pi did not change main.c');
  checkCode(1, mainc.step1);
  if (mainCmake() !== TEMPLATE_MAIN_CMAKE) console.warn(`Pi changed main/CMakeLists.txt:\n${mainCmake()}`);

  // ── 3. read it: main.c in the editor (VS Code reloads the file Pi wrote) ─
  await toEditor('ed1');
  await hl('ed1-defines', '#define LED', '#define BUTTON');
  await hl('ed1-led', 'gpio_reset_pin(LED', 'gpio_set_direction(LED');
  await hl('ed1-button', 'gpio_reset_pin(BUTTON', 'gpio_set_direction(BUTTON', 'gpio_set_pull_mode(BUTTON');
  await hl('ed1-read', 'gpio_get_level(BUTTON');
  await hl('ed1-write', 'gpio_set_level(LED');
  await hl('ed1-delay', 'vTaskDelay(');
  await pause(page, 4);

  // ── 4. build and flash it; the bench shows the LED following the button ──
  await buildAndFlash('r1');
  mark('bench1'); // the timeline holds here while the bench clip plays (STORYBOARD.md beat 9)
  await pause(page, 2);

  // ── 5. the second prompt: each press switches the LED ────────────────────
  // Back to Pi: its terminal is the first one in the panel's terminal list (the build and flash
  // added their own). TODO(linux): the selector for that list entry, and what it is called
  // (`pi`, `node` or `bash`): the VO names it.
  const piTab = page.locator('.part.panel .terminal-tabs-entry').first();
  await piTab.waitFor({ timeout: 10_000 });
  mark('pi-tab', { box: await screenBox(page, piTab, 4) });
  await pause(page, 1.2);
  mark('pi-tab-click');
  await piTab.click();
  await pause(page, 1);
  mark('max2-click', { box: await screenBox(page, maximize(), 6) });
  await maximize().click();
  await restore().waitFor({ timeout: 10_000 });
  await pause(page, 2.5);
  await focusTerminal();
  mark('maxed2', { box: await screenBox(page, panel()) });
  await pause(page, 0.8);
  await prompt('p2', PROMPT2);
  mainc.step2 = readFileSync(join(proj, 'main/main.c'), 'utf8');
  console.log('--- main.c after prompt 2 ---\n' + mainc.step2);
  if (mainc.step2 === mainc.step1) throw new Error('Pi did not change main.c');
  checkCode(2, mainc.step2);

  // ── 6. what changed ──────────────────────────────────────────────────────
  await toEditor('ed2');
  await hl('ed2-setup', 'gpio_reset_pin(LED', 'gpio_set_pull_mode(BUTTON');
  await hl('ed2-state', 'led_on = false', 'last = 1');
  await hl('ed2-read', 'level = gpio_get_level(BUTTON');
  await hl('ed2-drop', 'last == 1 && level == 0');
  await hl('ed2-toggle', 'led_on = !led_on');
  await hl('ed2-write', 'gpio_set_level(LED, led_on');
  await hl('ed2-print', 'printf("LED on', 'printf("LED off');
  await hl('ed2-last', 'last = level');
  await pause(page, 4);

  // ── 7. build, flash, and the monitor while the button is pressed ─────────
  await buildAndFlash('r2');
  const monitor = status('Monitor Device');
  mark('monitor-item', { box: await screenBox(page, monitor, 6) });
  await pause(page, 1.2);
  mark('monitor-click');
  await monitor.click();
  await waitTerminal(page, /Calling app_main\(\)/, 60);
  await pause(page, 1);
  mark('mon-app', { box: await rowBox('Calling app_main()'), text: await screenText() });
  // A person presses the button PRESSES times (the bench camera may film the LED at the same time:
  // press-1 is the first LED-on, for lining the clip up).
  console.log(`\n>>> Press the button on the board ${PRESSES} times, about two seconds apart. <<<\n`);
  // TODO(linux): check the monitor rows read as plain `LED on` / `LED off` (no colour codes or prefix).
  const ledLines = async () => (await terminalText(page)).split('\n').map((l) => l.trim()).filter((l) => /^LED (on|off)$/.test(l));
  const end = Date.now() + 10 * 60_000;
  while (presses.length < PRESSES) {
    if (Date.now() > end) throw new Error(`only ${presses.length} of ${PRESSES} presses in 10 minutes`);
    const lines = await ledLines();
    // The DOM renderer only holds the visible rows: a count that shrinks means the rows scrolled.
    while (lines.length > presses.length) {
      presses.push(lines[presses.length]);
      mark(`press-${presses.length}`, { box: await rowBox(/^\s*LED (on|off)\s*$/), text: presses[presses.length - 1] });
    }
    await pause(page, 0.1);
  }
  await pause(page, 2);
  mark('mon-presses', { box: await allRowsBox(/^\s*LED (on|off)\s*$/), text: await screenText() });
  // One line per press is the claim in s6: the bench clip must show the same number of presses.
  await pause(page, 3);
  mark('monitor-exit');
  await page.keyboard.press('Control+]');
  await pause(page, 1.5);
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
  if (rec) {
    const dur = await rec.stop();
    mkdirSync(join('public', SLUG), { recursive: true });
    mkdirSync(join('src/scenes', SLUG), { recursive: true });
    console.log('encoding take.mp4…');
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', raw, '-c:v', 'libx264', '-preset', 'medium', '-crf', '17',
      '-g', '60', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', join('public', SLUG, 'take.mp4')]);
    let cmake = '';
    try { cmake = mainCmake(); } catch {}
    const take = {
      fps: FPS, size: [W, H], duration: +dur.toFixed(3), board: BOARD, target: TARGET,
      prompt1: PROMPT1, prompt2: PROMPT2, mainc1: mainc.step1 ?? '', mainc2: mainc.step2 ?? '', mainCmake: cmake, presses,
      events: rec.events, ...(failure ? { failed: failure.message } : {}),
    };
    writeFileSync(join('src/scenes', SLUG, 'take.json'), JSON.stringify(take, null, 2) + '\n');
    console.log(`wrote public/${SLUG}/take.mp4 (${dur.toFixed(1)} s) + src/scenes/${SLUG}/take.json`);
  }
  await stage.stop();
  // The sign-in only lives for the take. Pi may have refreshed its token in this copy (the old one is
  // then void): carry it back to where it came from, then remove it from the take's home.
  const auth = join(HOME, '.pi/agent/auth.json');
  if (existsSync(auth)) {
    if (readFileSync(auth, 'utf8') !== readFileSync(authSrc, 'utf8')) copyFileSync(auth, authSrc);
    rmSync(auth, { force: true });
  }
}
if (failure) throw failure;
