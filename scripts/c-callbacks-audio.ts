/**
 * Build the callbacks video's soundtrack from the same timeline as the picture.
 *
 *   npm run c-callbacks:audio
 *
 * Layers (everything except the VO is synthesised, scripts/lib/audio.ts):
 *
 *   VO      one clip per line in the timeline's VOICE (the author's cloned voice, chatterbox:mair)
 *   SFX     the Explainer grammar (ticks / thumps / clacks / buzzes / blips); the button's
 *           simulated presses as clacks, at the same times the picture and the log use
 *   MUSIC   the house pad, ducked under VO, cut before the payoff, resolving to A major
 *
 * No sustained tones: nothing here is about pitch (SOUND.md).
 * Output: public/c-callbacks/mix.wav (−16 LUFS, −1.5 dBTP) + stems in
 * out/2-core-skills/3-c-callbacks-stems/ (out/<SECTION>/<NUMBER>-<slug>-stems/).
 */
import { join } from 'node:path';
import { biquad, level, master, pad, ROOT, sfx, talkingEnvelope, track, voiceover } from './lib/audio.ts';
import {
  ANSWER,
  ARG,
  ARG_PRESSES,
  CALL,
  CALL_PRESSES,
  ESPIDF,
  MISTAKES,
  NUMBER,
  PAYOFF,
  type Press,
  pressLogAt,
  PROBLEM,
  PROBLEM_PRESSES,
  PROGRAM,
  SCENES,
  SECTION,
  type SceneId,
  sceneDur,
  sceneStart,
  SECONDS,
  SLOW,
  TYPE,
  VO,
  VOICE,
} from '../src/scenes/c-callbacks/timeline.ts';

const PUBLIC = join(ROOT, 'public/c-callbacks');
const STEMS = join(ROOT, 'out', SECTION, `${NUMBER}-c-callbacks-stems`);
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

/** a run's presses: a clack down, a lighter one up; a soft tick when each log line appears */
function presses(scene: SceneId, ps: Press[], g = 0.14) {
  for (const p of ps) {
    clack(abs(scene, p.down), g);
    clack(abs(scene, p.up), g * 0.6);
    const at = pressLogAt(p);
    if (at !== null) tick(abs(scene, at + 0.02), 3400, 0.05);
  }
}
/** a view crossfades in */
const views = (scene: SceneId, v: Record<string, number>) => Object.values(v).forEach((x) => tick(abs(scene, x), 2000, 0.09));

// problem: the want, watch_button, the LED lines, held, the run, the catch
{
  const P = PROBLEM;
  const at = (x: number) => abs('problem', x);
  tick(at(P.want), 2000, 0.09);
  clack(at(P.short), 0.1);
  clack(at(P.short + 0.3), 0.06);
  clack(at(P.long), 0.1);
  blip(at(P.long + 1.0), 660, 990, 0.05);
  clack(at(P.long + 1.5), 0.06);
  tick(at(P.fn), 2600, 0.07);
  blip(at(P.once), 660, 990, 0.05);
  tick(at(P.ledLines), 2350, 0.12);
  tick(at(P.onLong), 3100, 0.05);
  tick(at(P.onShort), 3100, 0.05);
  tick(at(P.held), 2000, 0.09);
  clack(at(P.adds), 0.1);
  clack(at(P.adds + 0.6), 0.06);
  clack(at(P.thousand - 1.0), 0.1);
  blip(at(P.thousand), 660, 990, 0.05);
  tick(at(P.run), 2000, 0.09);
  presses('problem', PROBLEM_PRESSES);
  blip(at(P.works), 660, 990, 0.06);
  tick(at(P.full), 2000, 0.09);
  tick(at(P.copy), 2600, 0.07);
  buzz(at(P.different), 0.07);
  tick(at(P.someone), 2600, 0.07);
  buzz(at(P.cant), 0.07);
  thump(at(P.question), 0.2);
}

// answer: the slip, the call, the hand-over, the run, the name
{
  const A = ANSWER;
  const at = (x: number) => abs('answer', x);
  views('answer', A.views);
  tick(at(A.garage.number), 2600, 0.07);
  clack(at(A.garage.number + 1.0), 0.1);
  blip(at(A.garage.ready), 660, 990, 0.05);
  for (let k = 0; k < 3; k++) tick(at(A.garage.calls + 0.8 + 0.25 * k), 3000, 0.05); // the phone rings
  clack(at(A.hand.over + 1.0), 0.16); // the function drops into the slot
  clack(at(A.hand.happens), 0.1);
  blip(at(A.hand.runs), 660, 990, 0.06);
  thump(at(A.name.callback), 0.3);
}

// program: the LED lines leave, the calls arrive, your code appears
{
  const K = PROGRAM;
  const at = (x: number) => abs('program', x);
  buzz(at(K.lost), 0.06);
  clack(at(K.calls), 0.16);
  tick(at(K.newArgs), 3100, 0.05);
  tick(at(K.left), 2000, 0.09);
  tick(at(K.toggle), 2600, 0.07);
  tick(at(K.blink), 2800, 0.07);
  clack(at(K.hands), 0.14);
}

// the call: the Explainer grammar, the address, the call and the return, the run
{
  const K = CALL;
  const at = (x: number) => abs('call', x);
  tick(at(K.run));
  thump(at(K.run), 0.22);
  K.args.forEach((a, i) => tick(at(a.at), 2600 + 220 * i, 0.08));
  views('call', K.views);
  tick(at(K.address.start), 3100, 0.06);
  blip(at(K.brackets.runs), 660, 990, 0.05);
  tick(at(K.calls.keeps), 2600, 0.07);
  clack(at(K.calls.letGo - 0.5), 0.1);
  clack(at(K.calls.letGo), 0.06);
  tick(at(K.calls.onPress), 2350, 0.12);
  blip(at(K.calls.runs), 660, 990, 0.06);
  tick(at(K.calls.returns), 1800, 0.08);
  presses('call', CALL_PRESSES);
  blip(at(K.ran.single), 660, 990, 0.06);
}

// the type: the Explainer grammar, the words of the reading, the matches
{
  const K = TYPE;
  const at = (x: number) => abs('type', x);
  tick(at(K.run));
  thump(at(K.run), 0.2);
  K.args.forEach((a, i) => tick(at(a.at), 2600 + 220 * i, 0.08));
  views('type', K.views);
  [K.read.name, K.read.pointer, K.read.fn, K.read.takes, K.read.returns].forEach((x, i) => tick(at(x), 2400 + 100 * i, 0.06));
  tick(at(K.name.cb), 3100, 0.05);
  blip(at(K.match.both), 660, 990, 0.06);
}

// arg: the struct, the void pointer, the address handed back, the counter run
{
  const K = ARG;
  const at = (x: number) => abs('arg', x);
  views('arg', K.views);
  tick(at(K.need.pin), 2600, 0.06);
  tick(at(K.need.on), 2800, 0.06);
  buzz(at(K.voidp.know), 0.05);
  clack(at(K.voidp.voidp), 0.14);
  clack(at(K.back.keeps + 0.9), 0.12);
  clack(at(K.back.back + 0.9), 0.12);
  clack(at(K.back.every + 0.9), 0.12);
  clack(at(K.turn.struct), 0.14);
  tick(at(K.turn.arrow), 3100, 0.06);
  presses('arg', ARG_PRESSES);
  blip(at(K.same.change), 660, 990, 0.06);
}

// ESP-IDF: the Explainer grammar, the run (goodbye, restart)
{
  const K = ESPIDF;
  const at = (x: number) => abs('espidf', x);
  tick(at(K.run));
  thump(at(K.run), 0.22);
  K.args.forEach((a, i) => tick(at(a.at), 2600 + 220 * i, 0.08));
  views('espidf', K.views);
  tick(at(K.what.runs), 2600, 0.07);
  tick(at(K.what.restarts), 2800, 0.07);
  blip(at(K.type.returns + 0.8), 660, 990, 0.05);
  [K.program.noArgs, K.program.logs, K.program.hands, K.program.waits, K.program.restart].forEach((x) => tick(at(x), 2350, 0.1));
  tick(at(K.ran.run), 3400, 0.05);
  tick(at(K.ran.run + 3.0), 3400, 0.06);
  thump(at(K.ran.run + 3.1), 0.18);
  tick(at(K.limits.five), 2600, 0.07);
  buzz(at(K.limits.twice), 0.05);
  blip(at(K.limits.only), 660, 990, 0.05);
  buzz(at(K.limits.crash), 0.06);
}

// mistakes: the build errors, the fixes, the lost press
{
  const K = MISTAKES;
  const at = (x: number) => abs('mistakes', x);
  views('mistakes', K.views);
  buzz(at(K.brackets.adding), 0.06);
  buzz(at(K.brackets.stops), 0.08);
  blip(at(K.brackets.off), 660, 990, 0.06);
  buzz(at(K.sig.takes), 0.06);
  buzz(at(K.sig.stops), 0.08);
  blip(at(K.sig.fix), 660, 990, 0.06);
  tick(at(K.slow.five), 3100, 0.06);
  presses('mistakes', SLOW.presses);
  buzz(at(SLOW.presses.find((p) => p.lost)!.down + 0.2), 0.07);
  blip(at(K.slow.short), 660, 990, 0.06);
}

// payoff
PAYOFF.recap.forEach((r, i) => tick(abs('payoff', r.at), 1600 + 200 * i, 0.08));
[PAYOFF.name, PAYOFF.hand, PAYOFF.calls, PAYOFF.arg].forEach((x, i) => tick(abs('payoff', x), 1800 + 200 * i, 0.08));
thump(abs('payoff', PAYOFF.line), 0.45);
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
