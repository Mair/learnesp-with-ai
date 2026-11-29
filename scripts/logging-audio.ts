/**
 * Build the Logging and esp_err_t video's soundtrack from the same timeline as the picture.
 *
 *   npm run logging:audio
 *
 * Scene times in the timeline are scene-relative; `abs()` converts.
 * Synthesis, VO, SFX and mastering live in ./lib/audio.ts (shared by every video).
 *
 * Layers (everything except the VO is synthesised):
 *
 *   VO      the author's cloned voice (chatterbox:mair), one clip per line, fit-checked
 *   SFX     ticks as monitor lines arrive / cards land / views change, clacks when a line is
 *           swapped, buzzes on the ✗ rows and the crashes, blips on the ✓ rows, thumps on the
 *           big moments ("logging", the restart, the payoff)
 *   MUSIC   the house pad (C3·E3·A3 over A2), ducked under VO, cut before the payoff, resolving to A major
 *
 * No sonification layer: nothing in this video has a signal to hear (SOUND.md: clicks only
 * where a pin or a signal is the subject).
 *
 * Output: public/logging/mix.wav (−16 LUFS, −1.5 dBTP) + stems in out/<SECTION>/<NUMBER>-logging-stems/.
 */
import { join } from 'node:path';
import { biquad, level, master, pad, ROOT, sfx, SR, talkingEnvelope, track, voiceover } from './lib/audio.ts';
import {
  ANSWER,
  CALL,
  CHECK,
  ERRT,
  LEVELS,
  LEVELSET,
  MISTAKES,
  NUMBER,
  PAYOFF,
  PROBLEM,
  SCENES,
  type SceneId,
  sceneDur,
  sceneStart,
  SECONDS,
  SECTION,
  VO,
  VOICE,
} from '../src/scenes/logging/timeline.ts';

void SR;
const PUBLIC = join(ROOT, 'public/logging');
const STEMS = join(ROOT, 'out', SECTION, `${NUMBER}-logging-stems`);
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

/** the Explainer grammar shared by every call scene */
function explainer(scene: SceneId, x: { run: number; args: { at: number }[]; views: Record<string, number> }) {
  const at = (u: number) => abs(scene, u);
  tick(at(x.run));
  thump(at(x.run), 0.22);
  x.args.forEach((a, i) => tick(at(a.at), 2600 + 220 * i, 0.08));
  Object.values(x.views).forEach((v) => tick(at(v), 2000, 0.09));
}
/** a monitor line arriving */
const line = (t: number) => tick(t, 3300, 0.035);

// problem: printf prints — and lacks everything
{
  const P = PROBLEM;
  const at = (x: number) => abs('problem', x);
  tick(at(P.bench), 2000, 0.09);
  tick(at(P.code), 2000, 0.09);
  tick(at(P.placeholder), 3100, 0.05);
  tick(at(P.swap), 2400, 0.07);
  P.lines.forEach((x) => line(at(x)));
  blip(at(P.prints), 660, 990, 0.06);
  for (const x of [P.letter, P.time, P.name]) tick(at(x), 3100, 0.05);
  for (const x of [P.noLevel, P.noName, P.noDown]) buzz(at(x), 0.06);
}

// answer: the lines are swapped, the same run comes out labelled; "logging"
{
  const A = ANSWER;
  const at = (x: number) => abs('answer', x);
  clack(at(A.swap), 0.18);
  clack(at(A.warn), 0.14);
  A.lines.forEach((x) => line(at(x)));
  for (const x of [A.letter, A.time, A.tag]) tick(at(x), 3100, 0.05);
  for (const x of [A.yellow, A.tag, A.down]) blip(at(x) + 0.05, 660, 990, 0.05);
  buzz(at(A.catch), 0.06);
  thump(at(A.name), 0.3);
}

// the call
{
  const S = CALL;
  const at = (x: number) => abs('call', x);
  tick(at(S.program), 2000, 0.09);
  tick(at(S.logLines), 3100, 0.05);
  tick(at(S.held), 2350, 0.1);
  tick(at(S.ignored), 2400, 0.07);
  tick(at(S.switches), 2400, 0.07);
  tick(at(S.include), 2350, 0.1);
  tick(at(S.tagLine), 2350, 0.1);
  explainer('call', S);
  for (const x of [S.tag.word, S.tag.string, S.tag.front]) tick(at(x), 3100, 0.05);
  [0, 1, 2].forEach((i) => line(at(S.tag.others + 0.5 + i * 0.5)));
  clack(at(S.text.first), 0.14);
  clack(at(S.text.second), 0.14);
  tick(at(S.text.s), 3100, 0.05);
  blip(at(S.text.ends), 660, 990, 0.05);
  for (const x of [S.line.letter, S.line.time, S.line.tag, S.line.msg]) tick(at(x), 2600, 0.06);
  for (const x of [S.line.green, S.line.yellow, S.line.red]) line(at(x));
}

// levels
{
  const L = LEVELS;
  const at = (x: number) => abs('levels', x);
  tick(at(L.ladder), 2000, 0.09);
  L.rows.forEach((x, i) => tick(at(x), 2400 + 120 * i, 0.07));
  tick(at(L.run), 2000, 0.09);
  tick(at(L.flash));
  [0, 1, 2].forEach((i) => line(at(L.flash + 0.6 + 0.35 * i)));
  thump(at(L.three), 0.2);
  tick(at(L.info), 3100, 0.05);
}

// esp_log_level_set
{
  const S = LEVELSET;
  const at = (x: number) => abs('levelset', x);
  explainer('levelset', S);
  [0, 1].forEach((i) => line(at(S.down.set + 0.5 + 0.3 * i)));
  buzz(at(S.down.gone), 0.05);
  blip(at(S.down.still), 660, 990, 0.05);
  tick(at(S.star.star), 3100, 0.05);
  [0, 1, 2].forEach((i) => line(at(S.up.verbose + 0.5 + 0.3 * i)));
  thump(at(S.up.three), 0.18);
  tick(at(S.up.menuconfig), 3100, 0.05);
}

// esp_err_t
{
  const E = ERRT;
  const at = (x: number) => abs('errt', x);
  Object.values(E.views).forEach((v) => tick(at(v), 2000, 0.09));
  tick(at(E.result.call), 2350, 0.1);
  clack(at(E.result.type), 0.16);
  blip(at(E.result.ok), 660, 990, 0.05);
  [0, 1, 2, 3].forEach((i) => tick(at(E.result.codes + 0.25 * i), 2400 + 100 * i, 0.06));
  tick(at(E.result.pin34), 3100, 0.05);
  for (const x of [E.check.variable, E.check.if, E.check.logErr, E.check.ret]) tick(at(x), 2350, 0.08);
  [0, 1].forEach((i) => line(at(E.check.num + 0.4 + 0.3 * i)));
  buzz(at(E.check.n258), 0.05);
  clack(at(E.check.toName), 0.16);
  [0, 1].forEach((i) => line(at(E.check.toName + 0.8 + 0.3 * i)));
  blip(at(E.check.says), 660, 990, 0.06);
  tick(at(E.check.gpio), 3100, 0.05);
}

// ESP_ERROR_CHECK
{
  const K = CHECK;
  const at = (x: number) => abs('check', x);
  explainer('check', K);
  for (const x of [K.fail.code - 0.6, K.fail.code, K.fail.file, K.fail.file + 0.3, K.fail.call]) line(at(x));
  thump(at(K.fail.stops), 0.22);
  buzz(at(K.fail.restarts), 0.07);
  tick(at(K.int.level), 3100, 0.05);
  tick(at(K.int.one), 2400, 0.07);
  buzz(at(K.int.stops), 0.07);
}

// three mistakes
{
  const M = MISTAKES;
  const at = (x: number) => abs('mistakes', x);
  Object.values(M.views).forEach((v) => tick(at(v), 2000, 0.09));
  tick(at(M.format.s), 3100, 0.05);
  line(at(M.format.noWarn - 0.6));
  thump(at(M.format.crash), 0.22);
  buzz(at(M.format.crash + 0.05), 0.08);
  blip(at(M.format.fix), 660, 990, 0.06);
  // the flood: a soft line tick per row as it scrolls
  for (let i = 0; i < 16; i++) tick(at(M.flood.line + 0.2 + i * 0.17), 3600, 0.022);
  buzz(at(M.flood.lost), 0.06);
  blip(at(M.flood.fix), 660, 990, 0.05);
  blip(at(M.flood.debug), 660, 990, 0.05);
  for (let i = 0; i < 9; i++) (i % 3 === 2 ? buzz(at(M.loop.wrap + 0.5 + i * 0.42), 0.05) : line(at(M.loop.wrap + 0.5 + i * 0.42)));
  blip(at(M.loop.fix), 660, 990, 0.06);
}

// payoff
tick(abs('payoff', PAYOFF.log), 1800, 0.08);
tick(abs('payoff', PAYOFF.check), 2100, 0.08);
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
console.log(`\n✓ ${out}  (${SECONDS}s, scenes: ${SCENES.map((s) => `${s.id} ${s.dur}`).join(' · ')})`);
console.log(`  stems → ${STEMS}`);
