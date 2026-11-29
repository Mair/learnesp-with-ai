/**
 * Build the menuconfig video's soundtrack from the same timeline as the picture.
 *
 *   npm run menuconfig:audio
 *
 * Layers (everything except the VO is synthesised, scripts/lib/audio.ts):
 *
 *   VO      one clip per line in the timeline's VOICE (the author's cloned voice, chatterbox:mair)
 *   SFX     the house grammar: a tick per view, a soft tick per menu move, a clack when a menu opens or
 *           a value is committed (Enter, s), a buzz on every real error / refused value, a blip when a
 *           build or run works, clacks for the simulated presses in the runs
 *   MUSIC   the house pad, ducked under VO, cut before the payoff, resolving to A major
 *
 * No sustained tones: nothing here is about pitch (SOUND.md).
 * Output: public/menuconfig/mix.wav (−16 LUFS, −1.5 dBTP) + stems in out/2-core-skills/5-menuconfig-stems/.
 */
import { join } from 'node:path';
import { biquad, level, master, pad, ROOT, sfx, talkingEnvelope, track, voiceover } from './lib/audio.ts';
import {
  ANSWER,
  COMPONENT,
  DEFAULTS_CUES,
  FLASH,
  LOGLEVEL,
  MISTAKES,
  NUMBER,
  OPEN,
  OWN,
  PAYOFF,
  PROBLEM,
  SCENES,
  SDKCONFIG,
  SECTION,
  type SceneId,
  sceneDur,
  sceneStart,
  SECONDS,
  USE,
  VO,
  VOICE,
} from '../src/scenes/menuconfig/timeline.ts';

const PUBLIC = join(ROOT, 'public/menuconfig');
const STEMS = join(ROOT, 'out', SECTION, `${NUMBER}-menuconfig-stems`);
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
const views = (scene: SceneId, v: Record<string, number>) => Object.values(v).forEach((x) => tick(abs(scene, x), 2000, 0.09));
/** a menu move (the highlight steps) and an Enter (the menu opens) */
const move = (scene: SceneId, x: number) => tick(abs(scene, x), 3200, 0.045);
const enter = (scene: SceneId, x: number) => clack(abs(scene, x), 0.12);
/** the presses of a run shown paced to the VO: a soft clack per press line */
const presses = (scene: SceneId, at: number[]) => at.forEach((x) => clack(abs(scene, x), 0.1));

// 1 · problem
{
  const P = PROBLEM;
  const s: SceneId = 'problem';
  views(s, P.views);
  tick(abs(s, P.friend), 2600, 0.07);
  for (const x of [P.four, P.nineteen]) tick(abs(s, x), 3100, 0.05);
  tick(abs(s, P.logs), 2600, 0.06);
  clack(abs(s, P.change), 0.16);
  presses(s, [0, 1, 2, 3].map((i) => P.pressAt(i)));
  blip(abs(s, P.works), 660, 990, 0.06);
  buzz(abs(s, P.your), 0.06);
  clack(abs(s, P.next + 0.6), 0.14);
  buzz(abs(s, P.again), 0.07);
  thump(abs(s, P.views.question), 0.2);
}

// 2 · answer
{
  const A = ANSWER;
  const s: SceneId = 'answer';
  views(s, A.views);
  tick(abs(s, A.design), 2600, 0.07);
  for (const x of [A.ticks, A.colour]) tick(abs(s, x), 3100, 0.06);
  clack(abs(s, A.factory), 0.14);
  clack(abs(s, A.sheet + 0.6), 0.12);
  tick(abs(s, A.back), 2800, 0.06);
  tick(abs(s, A.radio), 2400, 0.06);
  for (const x of [A.code, A.setting, A.build, A.levelSet]) tick(abs(s, x), 2700, 0.06);
  thump(abs(s, A.menuWord), 0.3);
}

// 3 · open
{
  const O = OPEN;
  const s: SceneId = 'open';
  views(s, O.views);
  tick(abs(s, O.type), 2350, 0.1);
  tick(abs(s, O.command), 2350, 0.1);
  for (let k = 0; k < 5; k++) move(s, O.arrows + k * 0.06);
  enter(s, O.enter + 0.3);
  enter(s, O.escape + 0.2);
  for (const x of [O.save, O.quit, O.slash]) tick(abs(s, x), 2800, 0.06);
}

// 4 · loglevel (the walk: moves and Enters at the same cues as the picture)
{
  const L = LOGLEVEL;
  const s: SceneId = 'loglevel';
  move(s, L.component);
  enter(s, L.component + 0.7);
  move(s, L.log);
  enter(s, L.log + 0.5);
  move(s, L.level);
  enter(s, L.level + 0.5);
  enter(s, L.open);
  move(s, L.warning);
  clack(abs(s, L.warning + 0.7), 0.16);
  clack(abs(s, L.save), 0.16);
  blip(abs(s, L.save + 0.3), 660, 990, 0.05);
}

// 5 · sdkconfig
{
  const S = SDKCONFIG;
  const s: SceneId = 'sdkconfig';
  views(s, S.views);
  clack(abs(s, S.file), 0.14);
  tick(abs(s, S.thousand), 3100, 0.05);
  tick(abs(s, S.yes), 2700, 0.06);
  tick(abs(s, S.defaultLine), 3100, 0.05);
  tick(abs(s, S.changed), 3100, 0.05);
  tick(abs(s, S.hz), 3100, 0.05);
  tick(abs(s, S.build), 2350, 0.1);
  clack(abs(s, S.header), 0.14);
  for (let i = 0; i < 6; i++) tick(abs(s, S.flash + i * 0.2), 3200, 0.035);
  blip(abs(s, S.gone), 660, 990, 0.05);
  buzz(abs(s, S.presses), 0.05);
  buzz(abs(s, S.first), 0.06);
  clack(abs(s, S.back), 0.12);
}

// 6 · flash
{
  const F = FLASH;
  const s: SceneId = 'flash';
  views(s, F.views);
  for (const x of [F.more, F.says]) tick(abs(s, x), 3100, 0.05);
  move(s, F.serial);
  enter(s, F.serial + 0.6);
  move(s, F.size);
  enter(s, F.pick);
  move(s, F.four);
  clack(abs(s, F.four + 0.7), 0.16);
  blip(abs(s, F.gone), 660, 990, 0.06);
}

// 7 · own
{
  const O = OWN;
  const s: SceneId = 'own';
  views(s, O.views);
  clack(abs(s, O.file), 0.14);
  tick(abs(s, O.called), 2350, 0.1);
  tick(abs(s, O.project), 3100, 0.05);
  for (const x of [O.config, O.name, O.becomes]) tick(abs(s, x), 2700, 0.06);
  for (const x of [O.int, O.range, O.def, O.help]) tick(abs(s, x), 2600, 0.07);
  tick(abs(s, O.eighteen), 3100, 0.05);
}

// 8 · use
{
  const U = USE;
  const s: SceneId = 'use';
  views(s, U.views);
  for (const x of [U.led, U.button]) clack(abs(s, x), 0.14);
  clack(abs(s, U.includes), 0.12);
  move(s, U.opens + 0.2);
  enter(s, U.goes);
  for (const x of [U.four, U.nineteen]) clack(abs(s, x + 0.45), 0.14);
  buzz(abs(s, U.says), 0.08);
  blip(abs(s, U.keeps), 660, 990, 0.05);
  presses(s, [0, 1, 2, 3].map((i) => U.line + 1.4 + i * 0.5));
  blip(abs(s, U.line), 660, 990, 0.06);
  tick(abs(s, U.changed), 3100, 0.05);
}

// 9 · component
{
  const K = COMPONENT;
  const s: SceneId = 'component';
  views(s, K.views);
  move(s, K.under);
  enter(s, K.under + 0.6);
  move(s, K.iot - 0.4);
  enter(s, K.iot + 0.4);
  tick(abs(s, K.fifteen), 3100, 0.05);
  blip(abs(s, K.wins), 660, 990, 0.05);
  clack(abs(s, K.leave), 0.12);
  thump(abs(s, K.waits), 0.18);
  clack(abs(s, K.set + 0.4), 0.14);
  thump(abs(s, K.second), 0.18);
}

// 10 · defaults
{
  const D = DEFAULTS_CUES;
  const s: SceneId = 'defaults';
  views(s, D.views);
  buzz(abs(s, D.del), 0.06);
  clack(abs(s, D.second), 0.14);
  tick(abs(s, D.run), 2350, 0.1);
  clack(abs(s, D.only), 0.12);
  blip(abs(s, D.four), 660, 990, 0.05);
  blip(abs(s, D.git), 660, 990, 0.05);
}

// 11 · mistakes
{
  const M = MISTAKES;
  const s: SceneId = 'mistakes';
  views(s, M.views);
  clack(abs(s, M.change), 0.14);
  tick(abs(s, M.build), 2350, 0.1);
  buzz(abs(s, M.back), 0.08);
  blip(abs(s, M.menu), 660, 990, 0.05);
  buzz(abs(s, M.stops), 0.08);
  blip(abs(s, M.mean), 660, 990, 0.05);
  buzz(abs(s, M.sends + 0.5), 0.07);
  blip(abs(s, M.then), 660, 990, 0.06);
}

// 12 · payoff
for (const x of [PAYOFF.pick, PAYOFF.saved, PAYOFF.reads]) tick(abs('payoff', x), 2000, 0.08);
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
