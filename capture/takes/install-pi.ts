// Take A of install-pi: a tour of pi.dev, install the Pi agent in VS Code's terminal,
// the package catalog, add the Anthropic auth extension, sign in with a Claude
// subscription, pick a model, ask a first question. Picks up where first-project
// left off (VS Code on /home/learner/esp32/hello_world, ESP-IDF installed), in a
// fresh copy of that home (capture/.devhome-pi).
//
// Writes public/install-pi/take-a.mp4 + src/scenes/install-pi/take-a.json. Take B
// (install-pi-code.ts) carries on from the home this take leaves (Pi signed in), and
// `npm run install-pi:join` joins the two into take.mp4 / take.json.
//
//   npm run install-pi:take                 (≈ 5 min; needs capture/.browser-claude signed in to claude.ai)
//   STOP_AT=login-url npm run install-pi:take   (dev: stop at that mark)
//
// Sign the take's browser in once (it keeps its profile):
//   npm run install-pi:browser-login
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { Page } from 'playwright-core';
import { startStage, W, H } from '../lib/stage.ts';
import { startBrowser, type Web } from '../lib/browser.ts';
import { startRecording } from '../lib/recorder.ts';
import { pause, screenBox, terminal, terminalRow, terminalText, textBox, typeHuman, unionBox, waitTerminal } from '../lib/actions.ts';
import { HOME, URL_FILE, stageOptions } from './install-pi/config.ts';

const SLUG = process.env.TAKE_SLUG ?? 'install-pi';
/** Output file names: take-a.mp4 / take-a.json (joined with take B later). */
const PART = process.env.TAKE_PART ?? 'take-a';
const FPS = 30;
const raw = 'capture/.run/take.mkv';
const STOP_AT = process.env.STOP_AT;
/** The prompt typed once a model is picked. */
// About the open project, so Pi reads a file before it answers. (A general ESP32 question got an
// answer that named Arduino, which this course never shows.)
const PROMPT = process.env.PI_PROMPT ?? 'What does this project do? Answer in one sentence.';
const MODEL_SEARCH = 'opus-5-5';
const MODEL_ID = 'claude-opus-5-5';

// A fresh copy of the learner's home from first-project (no Pi in it yet).
rmSync(HOME, { recursive: true, force: true });
execFileSync('cp', ['-a', '--reflink=always', 'capture/.devhome', HOME]);
rmSync(URL_FILE, { force: true });

const stage = await startStage(stageOptions);
/** Show the take's screen on the desktop (half size) so a person can click in it: x11vnc and the
 *  TigerVNC viewer from the distrobox container. Input works; the recording never draws the pointer. */
function startVnc() {
  const port = 5999;
  spawn('distrobox', ['enter', 'ubuntu', '--', 'env', '-u', 'WAYLAND_DISPLAY', 'XDG_SESSION_TYPE=x11', 'x11vnc', '-display', stage.display, '-localhost', '-rfbport', String(port), '-nopw',
    '-forever', '-shared', '-scale', '1/2', '-quiet'], { stdio: 'ignore', detached: true }).unref();
  setTimeout(() => spawn('distrobox', ['enter', 'ubuntu', '--', 'xtigervncviewer', `localhost::${port}`], { stdio: 'ignore', detached: true }).unref(), 3000);
  return () => {
    try { execFileSync('pkill', ['-f', `rfbport ${port}`]); } catch {}
    try { execFileSync('pkill', ['-f', `xtigervncviewer localhost::${port}`]); } catch {}
  };
}
// NO_VNC=1 for dev runs that stop before the Authorize click.
const stopVnc = process.env.NO_VNC ? () => {} : startVnc();
const page: Page = stage.page;
let web: Web | undefined;
let rec: Awaited<ReturnType<typeof startRecording>> | undefined;
let failure: Error | undefined;

class Stop extends Error {}
const mark = (id: string, extra: Parameters<NonNullable<typeof rec>['mark']>[1] = {}) => {
  rec!.mark(id, extra);
  if (STOP_AT === id) throw new Stop(id);
};
const status = (label: string) => page.locator(`.statusbar-item[aria-label*="${label}"]`).first();
const clearToasts = async () => {
  for (const c of await page.locator('.notification-toast .codicon-notifications-clear').all()) await c.click().catch(() => {});
};
const focusTerminal = () => page.locator('.terminal-wrapper.active .xterm').click({ force: true });
/** Box of the terminal rows from the newest one matching `last` back up to the nearest one
 *  above it matching `first`, every row in between included (the widest sets the width). */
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
const rowBox = (text: string | RegExp, pad = 6) => textBox(page, terminalRow(page, text), pad);
/** Wait until the terminal text stops changing for `quietS` seconds. */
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

/** The take's browser (Chromium, the profile signed in to claude.ai), raised over VS Code. */
async function openBrowser(url: string) {
  const w = await startBrowser({ display: stage.display, size: [W, H], profile: resolve('capture/.browser-claude'), keepProfile: true });
  stage.xwin('raise', 'Chrome');
  // The profile may restore tabs from earlier sessions: keep only one.
  for (const p of w.page.context().pages()) if (p !== w.page) await p.close().catch(() => {});
  await w.page.goto(url, { waitUntil: 'load' });
  await w.page.waitForLoadState('networkidle', { timeout: 8_000 }).catch(() => {});
  await w.page.locator('body').click({ position: { x: 5, y: 300 } }).catch(() => {}); // address bar unselected
  return w;
}
/** Close the browser and bring VS Code back; wait out VS Code's terminal size overlay. */
async function backToVSCode() {
  await web?.stop();
  web = undefined;
  stage.xwin('warp', W - 4, H - 4);
  stage.xwin('raise', 'Visual Studio Code');
  stage.xwin('nudge', 'Visual Studio Code');
  await pause(page, 2.5);
}
/** Scroll the page smoothly (wheel steps), like a person. */
async function scrollBy(w: Web, dy: number, steps = 12) {
  for (let i = 0; i < steps; i++) {
    await w.page.mouse.wheel(0, dy / steps);
    await pause(page, 0.05);
  }
  await pause(page, 0.6);
}

try {
  // ── pre-roll (not recorded): VS Code on hello_world, as first-project left it ──
  await status('ESP-IDF v6').waitFor({ timeout: 120_000 });
  await pause(page, 2);
  await clearToasts();
  if (await page.locator('.part.panel').isVisible().catch(() => false)) {
    await page.keyboard.press('Control+J');
    await pause(page, 0.8);
  }
  console.log('recording');
  rec = await startRecording({ display: stage.display, size: [W, H], out: raw, fps: FPS });
  await pause(page, 1);
  mark('begin', { box: await screenBox(page, page.locator('.part.sidebar')) });
  await pause(page, 2);

  // ── 0. the website: a short tour, then the install command ────────────────
  mark('web1-start');
  web = await openBrowser('https://pi.dev');
  await pause(page, 1.5);
  mark('site', { box: await web.urlBox() });
  mark('site-hero', { box: await web.box(web.page.locator('h1.hero-subtitle').first(), 14) });
  const navLinks = web.page.locator('a.sticky-nav-page-link');
  mark('site-menu', { box: unionBox(await web.box(navLinks.first(), 10), await web.box(navLinks.last(), 10)) });
  mark('site-packages-link', { box: await web.box(navLinks.filter({ hasText: /^packages$/i }).first(), 8) });
  await pause(page, 6);
  /** Scroll a section heading to ~32% down (below the sticky menu) the window; its box = heading + the text under it. */
  const section = async (title: string | RegExp, id: string, wait: number) => {
    const h = web!.page.locator('h2', { hasText: title }).first();
    const b = (await h.boundingBox())!;
    const vh = await web!.page.evaluate(() => innerHeight);
    mark(`${id}-scroll`);
    await scrollBy(web!, b.y - vh * 0.32, 16);
    await pause(page, 1.2); // the page fades its sections in
    mark(id, { box: await web!.box(h.locator('xpath=..'), 14) });
    await pause(page, wait);
  };
  await section(/Why Pi/, 'site-why', 5);
  await section(/providers, hundreds of models/, 'site-providers', 6);
  await section(/Primitives, not features/, 'site-prims', 6);
  mark('site-top');
  const installCode = web.page.locator('code', { hasText: 'install.sh' }).first();
  const tabsBox = installCode.locator('xpath=ancestor::*[.//button[normalize-space()="PowerShell"]][1]');
  {
    const b = (await installCode.boundingBox())!;
    const vh = await web.page.evaluate(() => innerHeight);
    await scrollBy(web, b.y - vh * 0.45, 24);
  }
  await pause(page, 1);
  mark('install-box', { box: await web.box(tabsBox, 10) });
  mark('curl-line', { box: await web.box(installCode, 10) });
  const psTab = web.page.locator('button', { hasText: /^PowerShell$/ }).first();
  const curlTab = web.page.locator('button', { hasText: /^curl$/ }).first();
  mark('curl-tab', { box: await web.box(curlTab, 6) });
  mark('ps-tab', { box: await web.box(psTab, 6) });
  await pause(page, 2.5);
  mark('ps-click');
  await psTab.click();
  await pause(page, 1);
  mark('ps-shown', { box: await web.box(web.page.locator('code', { hasText: 'install.ps1' }).first(), 10) });
  await pause(page, 2.5);
  mark('curl-click');
  await curlTab.click();
  await pause(page, 1);
  mark('curl-shown', { box: await web.box(installCode, 10) });
  await pause(page, 2);
  await backToVSCode();
  mark('back-vsc');
  await pause(page, 1);

  // ── 1. a terminal ────────────────────────────────────────────────────────
  mark('term-key');
  await page.keyboard.press('Control+Backquote');
  await terminal(page).waitFor({ timeout: 30_000 });
  await waitTerminal(page, /\$/, 20);
  await pause(page, 1);
  mark('term-open', { box: await screenBox(page, page.locator('.part.panel')) });
  const maxBtn = page.locator('.part.panel a[aria-label="Maximize Panel"]');
  mark('max-btn', { box: await screenBox(page, maxBtn, 6) });
  await pause(page, 1.2);
  mark('max-click');
  await maxBtn.click();
  await page.locator('.part.panel a[aria-label*="Restore Panel"]').waitFor({ timeout: 10_000 });
  await pause(page, 1);
  mark('maxed', { box: await screenBox(page, page.locator('.part.panel')) });
  await focusTerminal();
  await pause(page, 1.5);

  // ── 2. the installer ─────────────────────────────────────────────────────
  mark('cmd-typing');
  await typeHuman(page, 'curl -fsSL https://pi.dev/install.sh | sh', 12);
  await pause(page, 0.6);
  mark('cmd-typed', { box: await rowBox('pi.dev/install.sh') });
  await pause(page, 1.2);
  mark('cmd-enter');
  await page.keyboard.press('Enter');
  await waitTerminal(page, /Pi Installer/, 60);
  await pause(page, 0.5);
  mark('logo', { box: await rowsBox(/██████/, /harnesses/) });
  await waitTerminal(page, /Install them now with .*\[Y\/n\]/, 60);
  await pause(page, 1);
  mark('node-ask', { box: await rowBox(/Install them now/), text: (await terminalRow(page, /Install them now/).innerText()).trim() });
  await pause(page, 1.5);
  mark('node-y');
  await page.keyboard.type('y');
  await pause(page, 0.4);
  await page.keyboard.press('Enter');
  await waitTerminal(page, /Node\.js and npm install complete/, 300);
  await pause(page, 0.5);
  mark('node-done', { box: await rowBox(/Node\.js and npm install complete/) });
  await waitTerminal(page, /Do nothing/, 60);
  await pause(page, 1);
  mark('action', { box: await rowsBox(/^\s*Installation:/, /Do nothing/), text: (await terminalRow(page, /will install to/).innerText()).trim() });
  await pause(page, 1.5);
  mark('action-y');
  await page.keyboard.type('y'); // a single key, no Enter
  await waitTerminal(page, /install complete/, 300);
  await pause(page, 0.5);
  mark('installed', { box: await rowBox(/installed successfully/) });
  await waitTerminal(page, /to your PATH in .* now\? \[Y\/n\]/, 60);
  await pause(page, 1);
  mark('path-ask', { box: await rowsBox(/not using that install yet/, /to your PATH in/), text: (await terminalRow(page, /to your PATH in/).innerText()).trim() });
  await pause(page, 1.5);
  mark('path-y');
  await page.keyboard.type('y');
  await pause(page, 0.4);
  await page.keyboard.press('Enter');
  await waitTerminal(page, /Start pi now\? \[Y\/n\]/, 60);
  await pause(page, 1);
  mark('start-ask', { box: await rowBox(/Start pi now/) });
  await pause(page, 1.5);
  mark('start-n');
  await page.keyboard.type('n');
  await pause(page, 0.4);
  await page.keyboard.press('Enter');
  await pause(page, 1.5);

  // ── 3. a new terminal (it reads the PATH line the installer added) ───────
  mark('exit-typing');
  await typeHuman(page, 'exit', 8);
  await pause(page, 0.5);
  mark('exit-enter');
  await page.keyboard.press('Enter');
  await page.locator('.terminal-wrapper').first().waitFor({ state: 'detached', timeout: 10_000 }).catch(() => {});
  await pause(page, 1.5);
  mark('term2-key');
  await page.keyboard.press('Control+Backquote');
  await terminal(page).waitFor({ timeout: 30_000 });
  await waitTerminal(page, /\$/, 20);
  await focusTerminal();
  await pause(page, 1);
  mark('term2', { box: await screenBox(page, page.locator('.part.panel')) });
  await pause(page, 1);

  // ── 4a. the website again: the package catalog ──────────────────────────
  mark('web2-start');
  web = await openBrowser('https://pi.dev');
  await pause(page, 1);
  mark('site2', { box: await web.urlBox() });
  // The home page shows its menu once you scroll down a little.
  await scrollBy(web, 500);
  const pkgLink = web.page.locator('a', { hasText: /^Packages$/i }).first();
  await pkgLink.waitFor({ state: 'visible', timeout: 10_000 });
  await pause(page, 0.8);
  mark('pkg-link', { box: await web.box(pkgLink, 8) });
  await pause(page, 2);
  mark('pkg-click');
  await pkgLink.click();
  await web.page.waitForURL(/\/packages/, { timeout: 30_000 });
  await web.page.waitForLoadState('networkidle');
  await pause(page, 1);
  mark('pkgs', { box: await web.box(web.page.locator('h1').first(), 12) });
  await pause(page, 2.5);
  const filter = web.page.locator('input[placeholder*="Filter packages"]');
  {
    const b = (await filter.boundingBox())!;
    await scrollBy(web, b.y - 330);
  }
  const allHead = web.page.getByText(/^All packages$/i).first();
  const count = web.page.getByText(/^\s*\d+-\d+ \/ \d+/).first();
  const reset = web.page.locator('a, button', { hasText: /reset/i }).first().or(web.page.locator('button', { hasText: /^search$/i }).first()).first();
  mark('pkgs-all', { box: unionBox(await web.box(allHead, 12), await web.box(reset, 12)) });
  mark('pkgs-count', { box: await web.box(count, 8), text: (await count.innerText()).trim() });
  await pause(page, 3);
  mark('filter-click', { box: await web.box(filter, 6) });
  await filter.click();
  await pause(page, 0.5);
  mark('filter-typing');
  await typeHuman(web.page, 'anthropic auth', 10);
  await pause(page, 0.8);
  mark('filter-enter');
  await web.page.keyboard.press('Enter');
  await web.page.waitForURL(/name=anthropic/, { timeout: 30_000 });
  await web.page.waitForLoadState('networkidle');
  await pause(page, 0.5);
  const first = web.page.locator('h3', { hasText: '@gotgenes/pi-anthropic-auth' }).first();
  {
    const b = (await first.boundingBox())!;
    await scrollBy(web, b.y - 420, 10);
  }
  const card = (h: string) => web!.page.locator('h3', { hasText: h }).first().locator('xpath=ancestor::*[.//code][1]');
  mark('results', { box: await web.box(card('@gotgenes/pi-anthropic-auth'), 8) });
  mark('result-name', { box: await web.box(first, 8) });
  mark('result-other', { box: await web.box(web.page.locator('h3', { hasText: '@cortexkit/pi-anthropic-auth' }).first(), 8).catch(() => [0, 0, 1, 1] as [number, number, number, number]) });
  await pause(page, 4);
  mark('result-click');
  await first.locator('a').first().click();
  await web.page.waitForURL(/packages\/@gotgenes/, { timeout: 30_000 });
  await web.page.waitForLoadState('networkidle');
  await pause(page, 1);
  const cmdCode = web.page.locator('code', { hasText: '$ pi install npm:@gotgenes/pi-anthropic-auth' }).first();
  mark('pkg-page', { box: await web.box(web.page.locator('h1').first(), 12) });
  mark('pkg-cmd', { box: await web.box(cmdCode, 12) });

  await pause(page, 5);
  await backToVSCode();
  mark('back-vsc2');
  await focusTerminal();
  await pause(page, 1);

  // ── 4. the Anthropic auth extension ──────────────────────────────────────
  mark('ext-typing');
  await typeHuman(page, 'pi install npm:@gotgenes/pi-anthropic-auth', 12);
  await pause(page, 0.6);
  mark('ext-typed', { box: await rowBox('pi install npm:') });
  await pause(page, 1.2);
  mark('ext-enter');
  await page.keyboard.press('Enter');
  await waitTerminal(page, /Installed npm:@gotgenes\/pi-anthropic-auth/, 180);
  await pause(page, 0.5);
  mark('ext-done', { box: await rowBox(/Installed npm:/) });
  await pause(page, 2);

  // ── 5. start Pi ──────────────────────────────────────────────────────────
  mark('pi-typing');
  await typeHuman(page, 'pi', 6);
  await pause(page, 0.5);
  mark('pi-enter');
  await page.keyboard.press('Enter');
  await waitTerminal(page, /No models available/, 120);
  await pause(page, 1.5);
  mark('pi-up', { box: await screenBox(page, page.locator('.part.panel')) });
  mark('pi-ext', { box: await rowsBox(/\[Extensions\]/, /pi-anthropic-auth/) });
  mark('pi-nomodels', { box: await rowBox(/No models available/) });
  mark('pi-footer', { box: await rowsBox(/~\/esp32\/hello_world/, /\(auto\)/) });
  await pause(page, 2);

  // ── 6. /login ────────────────────────────────────────────────────────────
  mark('login-typing');
  await typeHuman(page, '/login', 8);
  await pause(page, 0.6);
  mark('login-enter');
  await page.keyboard.press('Enter');
  await waitTerminal(page, /Select authentication method/, 30);
  await pause(page, 1);
  mark('auth-method', { box: await rowsBox(/Select authentication method/, /Sign in with an API key/) });
  await pause(page, 1.5);
  mark('auth-method-enter');
  await page.keyboard.press('Enter');
  await waitTerminal(page, /Select provider to configure/, 30);
  await pause(page, 1);
  mark('providers', { box: await rowsBox(/Select provider to configure/, /\(\d+\/\d+\)/) });
  await pause(page, 1.5);
  mark('provider-typing');
  await typeHuman(page, 'anthropic', 8);
  await pause(page, 0.6);
  mark('provider-typed', { box: await rowsBox(/Select provider to configure/, /Anthropic/) });
  await pause(page, 1);
  mark('provider-enter');
  await page.keyboard.press('Enter');
  await waitTerminal(page, /Select Anthropic login method/, 30);
  await pause(page, 1);
  mark('browser-method', { box: await rowsBox(/Select Anthropic login method/, /Copy code login/) });
  await pause(page, 1.5);
  mark('browser-method-enter');
  await page.keyboard.press('Enter');
  for (let i = 0; i < 80 && !existsSync(URL_FILE); i++) await pause(page, 0.25);
  if (!existsSync(URL_FILE)) throw new Error('Pi never opened a browser (no xdg-open call)');
  const authUrl = readFileSync(URL_FILE, 'utf8').trim().split('\n').pop()!;
  await waitTerminal(page, /Complete login in your browser/, 20);
  mark('login-url', { box: await rowsBox(/Login to Anthropic/, /escape\/ctrl\+c to cancel/) });

  // ── 7. the browser: claude.ai asks to authorize ──────────────────────────
  web = await openBrowser(authUrl);
  const authorize = web.page.getByRole('button', { name: /^(Authorize|Allow|Approve)/i }).first();
  await authorize.waitFor({ timeout: 60_000 }).catch(async () => {
    await web!.page.screenshot({ path: 'capture/.run/fail-browser.png' }).catch(() => {});
    throw new Error(`no Authorize button on ${web!.page.url()} (is capture/.browser-claude signed in to claude.ai?)`);
  });
  // claude.ai shows a CAPTCHA when a script clicks Authorize, so a person clicks it: the take's
  // screen is shown in a VNC window on the desktop (see startVnc) and the take waits for the click.
  await pause(page, 2);
  const email = web.page.getByText(/Logged in as/).first();
  if (await email.count()) mark('auth-email', { box: await web.box(email, 12) });
  mark('auth-page', { box: await web.box(web.page.getByText(/would like to connect/).first().locator('xpath=ancestor::div[.//button][1]'), 16).catch(() => [0, 0, W, H] as [number, number, number, number]) });
  mark('auth-btn', { box: await web.box(authorize, 8) });
  console.log('\n>>> CLICK "Authorize" in the VNC window now (solve the CAPTCHA if one appears) <<<\n');
  try { execFileSync('notify-send', ['install-pi take', 'Click Authorize in the VNC window now']); } catch {}
  // Clicked = the page moved on, the button shows its spinner (no "Authorize" text, or disabled),
  // (a CAPTCHA, if one comes, follows the click)
  const clicked = async () => {
    if (!/oauth\/authorize/.test(web!.page.url())) return true;
    return web!.page.evaluate(() => {
      const btn = [...document.querySelectorAll('button')].find((x) => x.getBoundingClientRect().width > 300);
      return !btn || !/Authorize/.test(btn.textContent ?? '') || btn.disabled;
    }).catch(() => true);
  };
  for (let i = 0; !(await clicked()); i++) {
    if (i > 36000) throw new Error('nobody clicked Authorize in 60 minutes');
    await pause(page, 0.1);
  }
  mark('auth-click');
  await web.page.waitForURL(/localhost:\d+\/callback|127\.0\.0\.1/, { timeout: 600_000 });
  await web.page.waitForLoadState('domcontentloaded');
  await pause(page, 1);
  mark('auth-ok', { box: await web.box(web.page.locator('body'), 0), text: (await web.page.locator('body').innerText()).trim().slice(0, 200) });
  await pause(page, 2);
  await backToVSCode();

  // ── 8. signed in; pick the model ─────────────────────────────────────────
  await settle(2, 60);
  const shot = (await terminalText(page)).split('\n').filter((l) => l.trim()).slice(-25).join('\n');
  console.log('--- after login ---\n' + shot);
  mark('logged-in', { box: await screenBox(page, page.locator('.part.panel')) });
  await pause(page, 2);
  mark('model-typing');
  await typeHuman(page, '/model', 8);
  await pause(page, 0.6);
  mark('model-enter');
  await page.keyboard.press('Enter');
  await pause(page, 1.5);
  mark('models', { box: await screenBox(page, page.locator('.part.panel')) });
  await pause(page, 1.5);
  mark('model-search');
  await typeHuman(page, MODEL_SEARCH, 8);
  await pause(page, 1);
  mark('model-row', { box: await rowBox(new RegExp(MODEL_ID)) });
  await pause(page, 1.5);
  mark('model-pick');
  await page.keyboard.press('Enter');
  await pause(page, 1.5);
  await settle(1.5, 30);
  mark('model-set', { box: await rowBox(new RegExp(MODEL_ID)) });
  await pause(page, 2);

  // ── 9. a first prompt ────────────────────────────────────────────────────
  mark('prompt-typing');
  await typeHuman(page, PROMPT, 14);
  await pause(page, 0.8);
  mark('prompt-typed', { box: await rowBox(PROMPT.slice(0, 20)) });
  await pause(page, 1.2);
  mark('prompt-enter');
  await page.keyboard.press('Enter');
  await pause(page, 2);
  await settle(4, 180);
  mark('answer', { box: await screenBox(page, page.locator('.part.panel')) });
  if (/arduino/i.test(await terminalText(page))) throw new Error('the answer names Arduino: re-record');
  console.log('--- answer ---\n' + (await terminalText(page)).split('\n').filter((l) => l.trim()).slice(-20).join('\n'));
  await pause(page, 4);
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
  stopVnc();
  if (rec) {
    const dur = await rec.stop();
    mkdirSync(join('public', SLUG), { recursive: true });
    mkdirSync(join('src/scenes', SLUG), { recursive: true });
    console.log(`encoding ${PART}.mp4…`);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', raw, '-c:v', 'libx264', '-preset', 'medium', '-crf', '17',
      '-g', '60', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', join('public', SLUG, `${PART}.mp4`)]);
    const take = { fps: FPS, size: [W, H], duration: +dur.toFixed(3), prompt: PROMPT, events: rec.events, ...(failure ? { failed: failure.message } : {}) };
    writeFileSync(join('src/scenes', SLUG, `${PART}.json`), JSON.stringify(take, null, 2) + '\n');
    console.log(`wrote public/${SLUG}/${PART}.mp4 (${dur.toFixed(1)} s) + src/scenes/${SLUG}/${PART}.json`);
  }
  await stage.stop();
  // The take's Claude login (auth.json) stays in capture/.devhome-pi (gitignored) for take B,
  // which removes it when it's done. A failed take removes it now.
  if (failure || STOP_AT) rmSync(join(HOME, '.pi/agent/auth.json'), { force: true });
  else console.log(`Pi stays signed in in ${HOME} for take B: npm run install-pi:take-code (it removes the sign-in after)`);
}
if (failure) throw failure;
