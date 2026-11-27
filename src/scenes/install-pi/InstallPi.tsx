/**
 * Installing the Pi agent: the recorded takes (capture/takes/install-pi.ts + install-pi-code.ts,
 * joined) cut to narration, with two graphic overlays (Overlay.tsx: the intro map, dictation).
 * Every time comes from timeline.ts; boxes come from the take, except the few below measured off
 * its frames (re-measure them whenever the take is re-recorded).
 */
import React from 'react';
import { AbsoluteFill, Audio, staticFile } from 'remotion';
import { ScreenCapture, type Box, type Callout, type Card, type Mask, type Shot, type Spot } from '../../components/ScreenCapture';
import { Overlay } from './Overlay';
import { CHAPTERS, CUE, INSTALL_PI_FRAMES, TAKE_SIZE, TAKE_SRC, box, has, sceneStart, takeTime } from './timeline';
import { M } from './measured';

export { INSTALL_PI_FRAMES };

const optBox = (id: string): Box | null => (has(id) ? box(id) : null);

const shots: Shot[] = ([
  { at: 0, box: null },
  // pi.dev
  { at: CUE.why - 0.5, box: box('site-why'), pad: 1.12 },
  { at: CUE.prov - 0.5, box: box('site-providers'), pad: 1.5 },
  { at: CUE.prims - 0.5, box: box('site-prims'), pad: 1.08 },
  { at: sceneStart('top'), box: null },
  { at: CUE.installBox - 0.3, box: box('install-box'), pad: 1.35 },
  { at: sceneStart('leave'), box: null, move: 0.5 },
  // install
  { at: sceneStart('max'), box: box('max-btn'), pad: 10, maxZoom: 2.2 },
  { at: sceneStart('cmd'), box: null, move: 0.6 },
  { at: CUE.type - 0.4, box: box('cmd-typed'), pad: 1.6 },
  { at: CUE.logo - 0.2, box: M.LEFT_TOP, pad: 1.05 },
  { at: CUE.nodeAsk - 0.3, box: box('node-ask'), pad: 1.4 },
  { at: CUE.action - 0.4, box: box('action'), pad: 1.6 },
  { at: CUE.pathAsk - 0.3, box: box('path-ask'), pad: 1.3 },
  { at: CUE.startAsk - 0.4, box: box('start-ask'), pad: 3, maxZoom: 2.4 },
  { at: sceneStart('exit') + 0.2, box: [453, 1450, 2000, 700], pad: 1.05 },
  { at: CUE.term2Key - 0.4, box: null },
  // packages
  { at: CUE.pkgsAll - 0.3, box: box('pkgs-all'), pad: 1.4 },
  { at: CUE.results - 0.3, box: box('results'), pad: 1.3 },
  { at: CUE.pkgPage - 0.2, box: null },
  { at: CUE.pkgCmd - 0.4, box: box('pkg-cmd'), pad: 1.8 },
  { at: sceneStart('leave2'), box: null, move: 0.5 },
  // extension, Pi
  { at: CUE.extType - 0.4, box: box('ext-typed'), pad: 1.6 },
  { at: CUE.piUp - 0.2, box: null },
  { at: CUE.piExt - 0.4, box: box('pi-ext'), pad: 2.2 },
  { at: CUE.piBox - 0.4, box: box('pi-footer'), pad: 1.1 },
  { at: CUE.piWarn - 0.4, box: box('pi-nomodels'), pad: 1.3 },
  // sign in
  { at: CUE.login - 0.4, box: [453, 1500, 2000, 640], pad: 1.1 },
  { at: CUE.authMethod - 0.2, box: box('auth-method'), pad: 2.2 },
  { at: CUE.authMethodEnter, box: [453, 1300, 2000, 840], pad: 1.05, move: 0.5 },
  { at: CUE.providers - 0.2, box: box('providers'), pad: 1.5 },
  { at: CUE.browserMethod - 0.2, box: box('browser-method'), pad: 2.2 },
  { at: sceneStart('web'), box: box('login-url'), pad: 1.1 },
  { at: CUE.authPage - 0.3, box: box('auth-page'), pad: 1.25 },
  { at: CUE.authOk - 0.2, box: M.AUTHOK, pad: 1.6 },
  { at: sceneStart('loggedIn') + 0.2, box: null },
  { at: CUE.loggedIn - 0.4, box: M.LOGGED, pad: 1.15 },
  { at: CUE.billing - 0.4, box: M.WARN, pad: 1.1 },
  // model
  { at: CUE.modelCmd - 0.4, box: null },
  { at: CUE.models - 0.2, box: M.MODELS, pad: 1.4 },
  { at: CUE.picked, box: null, move: 0.7 },
  { at: CUE.modelSet - 0.4, box: M.FOOTMODEL, pad: 4, maxZoom: 2.4 },
  // try it
  { at: CUE.prompt - 0.4, box: [453, 1500, 2000, 640], pad: 1.05 },
  { at: sceneStart('answer'), box: M.ANSWER_AREA, pad: 1.1 },
  // change the code (take B)
  { at: sceneStart('code'), box: null },
  { at: CUE.codeType - 0.4, box: box('code-typed'), pad: 1.3 },
  { at: CUE.codeEnter, box: null, move: 0.6 },
  ...M.SHOTS,
  { at: CUE.outro, box: null, move: 1.4 },
] as Shot[]).sort((a, b) => a.at - b.at);

const S = (from: number, to: number, id: string): Spot => ({ from, to, box: box(id) });
const B = (from: number, to: number, b: Box): Spot => ({ from, to, box: b });
const spots: Spot[] = [
  // pi.dev
  S(CUE.hero, sceneStart('menu'), 'site-hero'),
  S(CUE.menu, CUE.packagesLink - 0.1, 'site-menu'),
  S(CUE.packagesLink, sceneStart('why'), 'site-packages-link'),
  S(CUE.curlTab, CUE.psClick - 0.6, 'curl-tab'),
  S(CUE.psClick - 0.6, CUE.psShown, 'ps-tab'),
  S(CUE.psShown + 0.2, sceneStart('curl'), 'ps-shown'),
  S(CUE.curlShown, sceneStart('leave'), 'curl-shown'),
  // install
  S(CUE.maxBtn, sceneStart('cmd'), 'max-btn'),
  S(CUE.typed, CUE.enter, 'cmd-typed'),
  S(CUE.nodeAsk + 0.3, sceneStart('action'), 'node-ask'),
  S(CUE.action + 0.2, sceneStart('install'), 'action'),
  S(CUE.pathAsk + 0.3, sceneStart('start'), 'path-ask'),
  S(CUE.startAsk, sceneStart('exit'), 'start-ask'),
  // packages
  S(CUE.pkgLink, CUE.pkgClick, 'pkg-link'),
  S(CUE.pkgsCount, sceneStart('filter'), 'pkgs-count'),
  S(CUE.filterType - 0.4, CUE.results - 0.3, 'filter-click'),
  S(CUE.resultName, sceneStart('pkgPage'), 'result-name'),
  S(CUE.pkgCmd, sceneStart('leave2'), 'pkg-cmd'),
  // extension, Pi
  S(CUE.extTyped, CUE.extDone - 0.2, 'ext-typed'),
  S(CUE.extDone, sceneStart('piStart'), 'ext-done'),
  S(CUE.piExt, CUE.piBox - 0.2, 'pi-ext'),
  S(CUE.piBox, CUE.piWarn - 0.2, 'pi-footer'),
  S(CUE.piWarn, sceneStart('login'), 'pi-nomodels'),
  // sign in
  S(CUE.account - 0.3, CUE.authMethodEnter, 'auth-method'),
  S(CUE.provType, CUE.providerEnter, 'provider-typed'),
  S(CUE.browserPick - 0.3, CUE.browserEnter, 'browser-method'),
  S(CUE.authorize - 0.4, sceneStart('authOk'), 'auth-btn'),
  B(CUE.loggedIn, CUE.billing - 0.2, M.LOGGED),
  B(CUE.billing, sceneStart('modelCmd'), M.WARN),
  // model, try it
  B(CUE.models + 0.3, CUE.picked, M.MODELS),
  B(CUE.modelSet, sceneStart('prompt'), M.FOOTMODEL),
  B(CUE.answerSay - 2.2, CUE.answerSay - 0.2, M.TOOLCMD),
  B(CUE.answerSay, sceneStart('dict'), M.ANSWER),
  // change the code
  S(CUE.codeTyped, CUE.codeEnter, 'code-typed'),
  S(CUE.buildItem - 0.3, CUE.buildDone - 0.2, 'build-item'),
  S(CUE.buildDone, sceneStart('flash'), 'build-done'),
  S(CUE.flashItem - 0.3, CUE.flashDone - 0.2, 'flash-item'),
  S(CUE.flashDone, sceneStart('mon'), 'flash-done'),
  S(CUE.max2 - 0.3, sceneStart('mon'), 'max-btn'), // take C marked no box: same place as take A's
  S(CUE.monItem - 0.3, CUE.monOut - 0.2, 'monitor-item'),
  ...M.WALK.map(([from, to, b]) => B(from, to, b)),
];

const C_ = (from: number, to: number, b: Box, text: string, side: Callout['side'] = 'right'): Callout => ({ from, to, box: b, text, side });
const callouts: Callout[] = [
  C_(CUE.harness, sceneStart('menu'), box('site-hero'), 'harness = an agent like Pi', 'below'),
  C_(CUE.provider, sceneStart('prims'), box('site-providers'), 'provider: a company that lets you use its models', 'below'),
  C_(CUE.curlTab, CUE.psClick - 0.6, box('curl-tab'), 'Linux and Mac', 'above'),
  C_(CUE.psClick - 0.6, CUE.psShown + 1.5, box('ps-tab'), 'Windows', 'above'),
  C_(CUE.termKey + 0.3, CUE.termOpen + 1.5, [453, 1817, 3379, 286], 'Ctrl + `  (Mac too)', 'above'),
  C_(CUE.termDef, sceneStart('max'), [453, 1817, 3379, 286], 'terminal: you type a command, the computer answers', 'above'),
  C_(CUE.maxBtn + 0.3, sceneStart('cmd'), box('max-btn'), 'Maximize Panel', 'left'),
  C_(CUE.typed + 0.2, CUE.win - 0.2, box('cmd-typed'), 'Linux and Mac', 'right'),
  C_(CUE.nodeY + 0.2, sceneStart('action'), box('node-ask'), 'y + Enter', 'below'),
  C_(CUE.actionY - 0.4, sceneStart('install'), box('action'), 'press y', 'right'),
  C_(CUE.pathDef, sceneStart('start'), box('path-ask'), 'PATH: where the terminal looks for commands', 'below'),
  C_(CUE.startN, sceneStart('exit'), box('start-ask'), 'n for now', 'right'),
  C_(CUE.pkgsCount + 0.2, sceneStart('filter'), box('pkgs-count'), 'more than 5,000 packages', 'left'),
  C_(CUE.resultName + 0.2, sceneStart('pkgPage'), box('result-name'), 'the one I use', 'right'),
  C_(CUE.extType + 0.3, CUE.extDone - 0.2, box('ext-typed'), 'pi install npm:@gotgenes/pi-anthropic-auth', 'below'),
  C_(CUE.trust, sceneStart('piStart'), box('ext-done'), 'only install extensions you trust', 'right'),
  C_(CUE.login + 0.2, sceneStart('method'), [453, 1500, 2000, 640], '/ = a command for Pi itself', 'above'),
  C_(CUE.account, CUE.authMethodEnter, box('auth-method'), 'account = subscription', 'right'),
  C_(CUE.authorize, sceneStart('authOk'), box('auth-btn'), 'Authorize', 'right'),
  C_(CUE.usage, sceneStart('modelCmd'), M.WARN, 'check claude.ai/settings/usage', 'below'),
  C_(CUE.modelSet + 0.3, sceneStart('prompt'), M.FOOTMODEL, 'the model in use', 'above'),
  C_(CUE.answerSay - 2.2, CUE.answerSay - 0.2, M.TOOLCMD, 'Pi reads your files', 'below'),
  C_(CUE.buildItem, CUE.buildDone - 0.2, box('build-item'), 'Build Project', 'above'),
  C_(CUE.flashItem, CUE.flashDone - 0.2, box('flash-item'), 'Flash Device', 'above'),
  C_(CUE.max2, sceneStart('mon'), box('max-btn'), 'Maximize Panel', 'left'),
  C_(CUE.monItem, CUE.monOut - 0.2, box('monitor-item'), 'Monitor Device', 'above'),
  ...M.CALLOUTS.map(([from, to, b, text, side]) => C_(from, to, b, text, side)),
];

const masks: Mask[] = [
  // "Logged in as <email>" under the authorize card: from the browser opening until it closes.
  ...(optBox('auth-email') ? [{ from: sceneStart('web'), to: sceneStart('authOk'), box: box('auth-email') }] : []),
];

const cards: Card[] = [
  {
    from: CUE.win, to: CUE.winOut, title: 'Install Pi: the command from pi.dev',
    lines: ['Linux, Mac:', '  curl -fsSL https://pi.dev/install.sh | sh', '', 'Windows (PowerShell):', '  powershell -c "irm https://pi.dev/install.ps1 | iex"'],
  },
];

export const InstallPi: React.FC = () => (
  <AbsoluteFill>
    <ScreenCapture
      src={TAKE_SRC}
      size={TAKE_SIZE}
      shots={shots}
      spots={spots}
      callouts={callouts}
      cards={cards}
      chapters={CHAPTERS}
      masks={masks}
      remap={takeTime}
    />
    <Overlay />
    <Audio src={staticFile('install-pi/mix.wav')} />
  </AbsoluteFill>
);
