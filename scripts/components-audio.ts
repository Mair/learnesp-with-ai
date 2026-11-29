/**
 * Build the components video's soundtrack from the same timeline as the picture.
 *
 *   npm run components:audio
 *
 * Layers (everything except the VO is synthesised, scripts/lib/audio.ts):
 *
 *   VO      one clip per line in the timeline's VOICE (the author's cloned voice, chatterbox:mair)
 *   SFX     the Explainer grammar (ticks / thumps / clacks / buzzes / blips); a clack per
 *           simulated press in the two runs (from the same press script the picture uses), a
 *           buzz on every real build error, a blip when a build or run works
 *   MUSIC   the house pad, ducked under VO, cut before the payoff, resolving to A major
 *
 * No sustained tones: nothing here is about pitch (SOUND.md).
 * Output: public/components/mix.wav (−16 LUFS, −1.5 dBTP) + stems in out/2-core-skills/4-components-stems/.
 */
import { join } from 'node:path';
import { biquad, level, master, pad, ROOT, sfx, talkingEnvelope, track, voiceover } from './lib/audio.ts';
import {
  ANSWER,
  CALLBACKS,
  DEVICE,
  DOWNLOAD,
  NUMBER,
  OWN,
  PAYOFF,
  PRESSES_MS,
  PROBLEM,
  REG_RUN_T0,
  REGISTER,
  REGISTRY,
  REQUIRES,
  RUN,
  SCENES,
  SECTION,
  type SceneId,
  sceneDur,
  sceneStart,
  SECONDS,
  USECODE,
  VO,
  VOICE,
} from '../src/scenes/components/timeline.ts';

const PUBLIC = join(ROOT, 'public/components');
const STEMS = join(ROOT, 'out', SECTION, `${NUMBER}-components-stems`);
const T = track(SECONDS);
const N = T.N;
const abs = (scene: SceneId, t: number) => sceneStart(scene) + t;

// ── 1. VO ──────────────────────────────────────────────────────────────────

const { vo, speech } = voiceover(
  VO.map((l) => ({ ...l, t0: abs(l.scene, l.at), sceneEnd: abs(l.scene, sceneDur(l.scene)) })),
  VOICE,
  T,
);
const talking = talkingEnvelope(speech, T);

// ── 2. SFX ─────────────────────────────────────────────────────────────────

console.log('── sfx ──');
const { buf: sfxBuf, tick, thump, clack, buzz, blip } = sfx(T);

/** the simulated presses of a run (scene time of the scheduler's start = t0) */
function presses(scene: SceneId, t0: number, g = 0.12) {
  for (const [a, b] of PRESSES_MS) {
    if (t0 + a / 1000 > sceneDur(scene)) continue;
    clack(abs(scene, t0 + a / 1000), g);
    clack(abs(scene, t0 + b / 1000), g * 0.6);
  }
}

/** the Explainer grammar shared by every call scene */
function explainer(scene: SceneId, x: { run: number; args: { at: number }[]; views: Record<string, number> }) {
  const at = (u: number) => abs(scene, u);
  tick(at(x.run));
  thump(at(x.run), 0.22);
  x.args.forEach((a, i) => tick(at(a.at), 2600 + 220 * i, 0.08));
  Object.values(x.views).forEach((v) => tick(at(v), 2000, 0.09));
}

// 1 · problem
{
  const P = PROBLEM;
  const at = (x: number) => abs('problem', x);
  tick(at(P.want), 2000, 0.09);
  clack(at(P.own), 0.14); // the block slides out
  tick(at(P.yours), 2600, 0.07);
  tick(at(P.piece), 3100, 0.05);
  clack(at(P.next + 0.5), 0.12);
  tick(at(P.tryIn), 2000, 0.09);
  clack(at(P.cut), 0.16);
  clack(at(P.paste), 0.16);
  tick(at(P.newFile), 3100, 0.05);
  blip(at(P.shorter), 660, 990, 0.05);
  tick(at(P.build), 2350, 0.12);
  buzz(at(P.implicit - 0.6), 0.08);
  tick(at(P.joins), 2600, 0.06);
  buzz(at(P.undefined - 0.5), 0.08);
  thump(at(P.question), 0.2);
}

// 2 · answer
{
  const A = ANSWER;
  const at = (x: number) => abs('answer', x);
  tick(at(A.box), 2000, 0.09);
  for (const x of [A.label, A.leaflet, A.side]) tick(at(x), 2600, 0.07);
  tick(at(A.boxes), 2000, 0.09);
  thump(at(A.components), 0.2);
  tick(at(A.cmake), 3100, 0.05);
  tick(at(A.mainIn), 2000, 0.09);
  tick(at(A.register), 2350, 0.1);
  tick(at(A.only), 3100, 0.05);
  buzz(at(A.why), 0.07);
  tick(at(A.idfIn), 2000, 0.09);
  for (const x of [A.gpio, A.logging, A.freertos]) tick(at(x), 2800, 0.06);
  clack(at(A.hundred), 0.14);
  thump(at(A.heroWord), 0.3);
}

// 3 · own
{
  const O = OWN;
  const at = (x: number) => abs('own', x);
  for (const x of [O.components, O.helper]) clack(at(x), 0.12);
  for (const x of [O.code, O.header, O.cmake]) tick(at(x), 2600, 0.07);
  for (const x of [O.cFile, O.hFile, O.mainC, O.vscode]) tick(at(x), 2000, 0.09);
  blip(at(O.unchanged), 660, 990, 0.05);
  tick(at(O.includes), 3100, 0.05);
  thump(at(O.decl), 0.18);
  for (const x of [O.name, O.takes, O.back]) tick(at(x), 2700, 0.06);
  for (const x of [O.typedef, O.gpioInc, O.pragma]) tick(at(x), 3100, 0.05);
  clack(at(O.oneLine), 0.16);
  tick(at(O.command), 2400, 0.06);
}

// 4 · register (+ the run: one clack per simulated press, a tick per log line)
{
  const R = REGISTER;
  const at = (x: number) => abs('register', x);
  explainer('register', R);
  blip(at(R.srcs.missing), 660, 990, 0.05);
  tick(at(R.inc.other), 3100, 0.05);
  tick(at(R.req.batteries), 2600, 0.06);
  clack(at(R.req.gpio), 0.14);
  tick(at(R.main.every), 2800, 0.06);
  blip(at(R.runv.build), 660, 990, 0.05);
  presses('register', REG_RUN_T0());
  blip(at(R.runv.same), 660, 990, 0.06);
}

// 5 · requires
{
  const R = REQUIRES;
  const at = (x: number) => abs('requires', x);
  Object.values(R.views).forEach((v) => tick(at(v), 2000, 0.09));
  tick(at(R.req), 2600, 0.07);
  clack(at(R.anyone), 0.12);
  tick(at(R.priv), 2800, 0.07);
  tick(at(R.inside), 3100, 0.05);
  blip(at(R.under), 660, 990, 0.05);
  buzz(at(R.stops), 0.08);
  blip(at(R.sees + 2.2), 660, 990, 0.05);
  buzz(at(R.err2 - 0.4), 0.08);
  blip(at(R.err2 + 2.2), 660, 990, 0.05);
}

// 6 · registry
{
  const G = REGISTRY;
  const at = (x: number) => abs('registry', x);
  Object.values(G.views).forEach((v) => tick(at(v), 2000, 0.09));
  buzz(at(G.double), 0.05);
  buzz(at(G.returns), 0.05);
  clack(at(G.written), 0.12);
  thump(at(G.registryWord), 0.18);
  tick(at(G.latest), 2600, 0.06);
  tick(at(G.command), 3100, 0.05);
  tick(at(G.run), 2350, 0.12);
  blip(at(G.caret + 0.9), 660, 990, 0.05);
  for (const x of [G.publishes, G.name, G.newer]) tick(at(x), 2700, 0.06);
  buzz(at(G.never), 0.05);
  clack(at(G.writes), 0.14);
}

// 7 · download
{
  const D = DOWNLOAD;
  const at = (x: number) => abs('download', x);
  Object.values(D.views).forEach((v) => tick(at(v), 2000, 0.09));
  for (let i = 0; i < 6; i++) tick(at(D.fetches + i * 0.18), 3200, 0.04);
  for (const x of [D.button, D.small, D.idf]) tick(at(x), 2700, 0.06);
  clack(at(D.folder), 0.14);
  clack(at(D.lock), 0.14);
  clack(at(D.exactly), 0.18); // the stamp
  blip(at(D.same), 660, 990, 0.05);
  buzz(at(D.out), 0.05);
  buzz(at(D.lost), 0.06);
  blip(at(D.copy), 660, 990, 0.05);
  tick(at(D.req), 3100, 0.05);
  tick(at(D.priv), 3100, 0.05);
}

// 8 · usecode
{
  const U = USECODE;
  const at = (x: number) => abs('usecode', x);
  buzz(at(U.headers), 0.04);
  for (const x of [U.iot, U.gpioH]) clack(at(x), 0.12);
  tick(at(U.structs), 2000, 0.09);
  for (const x of [U.thousand, U.short, U.pin, U.active]) tick(at(x), 2700, 0.06);
  blip(at(U.reads), 660, 990, 0.05);
}

// 9 · device
{
  const D = DEVICE;
  const at = (x: number) => abs('device', x);
  explainer('device', D);
  clack(at(D.handle.writes + 0.3), 0.14);
  tick(at(D.handle.name), 2800, 0.06);
  for (const x of [D.pin.input, D.pin.pull]) blip(at(x), 660, 990, 0.05);
  tick(at(D.pin.check), 2350, 0.1);
}

// 10 · callbacks
{
  const K = CALLBACKS;
  const at = (x: number) => abs('callbacks', x);
  explainer('callbacks', K);
  for (const x of [K.twice.single, K.twice.long]) clack(at(x), 0.12);
  tick(at(K.sig.first), 2800, 0.06);
  clack(at(K.sig.param), 0.14);
  buzz(at(K.err.stops), 0.08);
}

// 11 · run
{
  const R = RUN;
  const at = (x: number) => abs('run', x);
  blip(at(R.returns), 660, 990, 0.05);
  for (let k = 0; k < 12; k++) tick(at(R.five + k * 0.08), 4200, 0.015);
  clack(at(R.static), 0.16);
  tick(at(R.run), 2000, 0.09);
  presses('run', R.t0);
  tick(at(R.fifth - 0.3), 2000, 0.09);
}

// 12 · payoff
for (const x of [PAYOFF.compile, PAYOFF.share, PAYOFF.needs]) tick(abs('payoff', x), 2000, 0.08);
thump(abs('payoff', PAYOFF.line), 0.45);
PAYOFF.recap.forEach((r, i) => tick(abs('payoff', r.at), 1600 + 200 * i, 0.08));
tick(abs('payoff', PAYOFF.next), 2400, 0.08);

// ── 3. music ───────────────────────────────────────────────────────────────

console.log('── music ──');
const music = new Float32Array(N);
const MUSIC_CUT = abs('payoff', 0) - 0.15;
{
  pad(music, [130.81, 164.81, 220.0], 0, MUSIC_CUT, 1, 3, 0.08);
  pad(music, [110.0, 164.81, 220.0, 277.18], abs('payoff', PAYOFF.line), SECONDS, 1.15, 0.35, 2.5);
  biquad(music, 'lp', 1400, 0.6);
  level(music, -30, 3, 6);
  for (let i = 0; i < N; i++) music[i] *= 1 - 0.6 * talking[i];
}

// ── 4. mix ─────────────────────────────────────────────────────────────────

const out = join(PUBLIC, 'mix.wav');
master({ vo, sfx: sfxBuf, music }, T, { stems: STEMS, out });
console.log(`\n✓ ${out}  (${SECONDS.toFixed(1)}s, scenes: ${SCENES.map((s) => `${s.id} ${s.dur}`).join(' · ')})`);
console.log(`  stems → ${STEMS}`);
