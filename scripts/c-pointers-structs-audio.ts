/**
 * Build the pointers-and-structs video's soundtrack from the same timeline as the picture.
 *
 *   npm run c-pointers-structs:audio
 *
 * Layers (everything except the VO is synthesised, scripts/lib/audio.ts):
 *
 *   VO      one clip per line in the timeline's VOICE (the author's cloned voice, chatterbox:mair)
 *   SFX     the Explainer grammar (ticks / thumps / clacks / buzzes / blips); the button's
 *           simulated presses as clacks, the same press times the picture and the log use;
 *           a soft tick per box as memory rows appear and as ESP_LOGI walks the text
 *   MUSIC   the house pad, ducked under VO, cut before the payoff, resolving to A major
 *
 * No sustained tones: nothing here is about pitch (SOUND.md).
 * Output: public/c-pointers-structs/mix.wav (−16 LUFS, −1.5 dBTP) + stems in
 * out/2-core-skills/2-c-pointers-structs-stems/ (out/<SECTION>/<NUMBER>-<slug>-stems/).
 */
import { join } from 'node:path';
import { biquad, level, master, pad, ROOT, sfx, talkingEnvelope, track, voiceover } from './lib/audio.ts';
import {
  ARROW,
  CHIPINFO,
  CONFIG,
  COPY,
  NULLTRAP,
  NUMBER,
  PAYOFF,
  POINTER,
  PROBLEM,
  SCENES,
  SECTION,
  type SceneId,
  sceneDur,
  sceneStart,
  SECONDS,
  STRUCT,
  TEXT,
  VO,
  VOICE,
} from '../src/scenes/c-pointers-structs/timeline.ts';

const PUBLIC = join(ROOT, 'public/c-pointers-structs');
const STEMS = join(ROOT, 'out', SECTION, `${NUMBER}-c-pointers-structs-stems`);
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

/** the button: a firm clack going down, a lighter one coming up (0.25 s presses, as drawn) */
function presses(scene: SceneId, times: number[], g = 0.14) {
  for (const p of times) {
    clack(abs(scene, p), g);
    clack(abs(scene, p + 0.25), g * 0.6);
  }
}
/** a view crossfades in */
const views = (scene: SceneId, v: Record<string, number>) => Object.values(v).forEach((x) => tick(abs(scene, x), 2000, 0.09));

// problem: the want (three presses, the count), the function, the run: 0, 0, 0
{
  const P = PROBLEM;
  const at = (x: number) => abs('problem', x);
  tick(at(P.want), 2000, 0.09);
  presses('problem', [P.count + 0.1, P.count + 0.7, P.count + 1.3], 0.1);
  tick(at(P.fn), 2600, 0.07);
  blip(at(P.short), 660, 990, 0.05);
  tick(at(P.tryFn), 2350, 0.12);
  tick(at(P.adds), 3100, 0.05);
  clack(at(P.call), 0.14);
  tick(at(P.run), 2000, 0.09);
  presses('problem', P.presses);
  P.presses.forEach((p) => tick(at(p + 0.05), 3400, 0.05)); // the log line
  blip(at(P.runs), 660, 990, 0.05);
  buzz(at(P.zero), 0.08);
  thump(at(P.question), 0.2);
}

// copy: the photocopy, the boxes, the copy cleared away
{
  const K = COPY;
  const at = (x: number) => abs('copy', x);
  views('copy', K.views);
  tick(at(K.notebook.copy), 2600, 0.07);
  clack(at(K.notebook.copy + 0.9), 0.1);
  tick(at(K.notebook.write + 0.3), 3100, 0.06);
  buzz(at(K.notebook.never), 0.05);
  for (let i = 0; i < 11; i++) tick(at(K.memory.boxes + (i * 0.8) / 11), 2800 + 40 * i, 0.03);
  tick(at(K.memory.byte), 2400, 0.07);
  tick(at(K.memory.address), 2600, 0.07);
  clack(at(K.memory.variable), 0.14);
  tick(at(K.copy.boxes), 2600, 0.07);
  clack(at(K.copy.zero + 0.8), 0.14);
  tick(at(K.copy.adds + 0.3), 3100, 0.06);
  tick(at(K.copy.cleared), 1800, 0.08);
  buzz(at(K.copy.still), 0.08);
}

// pointer: the address slip, &, the pointer arrow, * reads and writes, the run: 1, 2, 3
{
  const K = POINTER;
  const at = (x: number) => abs('pointer', x);
  views('pointer', K.views);
  tick(at(K.notebook.where), 2600, 0.07);
  blip(at(K.notebook.own), 660, 990, 0.06);
  clack(at(K.amp.ampersand), 0.16); // the & lands in the code
  tick(at(K.amp.address), 3100, 0.06);
  tick(at(K.ptr.holds), 2600, 0.07);
  thump(at(K.ptr.pointer), 0.2);
  clack(at(K.ptr.star), 0.16);
  clack(at(K.star.box), 0.16);
  tick(at(K.star.reads), 3100, 0.06);
  tick(at(K.star.adds), 2600, 0.06);
  clack(at(K.star.writes), 0.18);
  presses('pointer', K.run.presses);
  K.run.presses.forEach((p) => tick(at(p + 0.05), 3400, 0.05));
  blip(at(K.run.counts), 660, 990, 0.07);
  thump(at(K.run.name), 0.3);
}

// struct: three settings, the form, the typedef rows, the struct lines, the mask, zeros, the trap
{
  const K = STRUCT;
  const at = (x: number) => abs('struct', x);
  views('struct', K.views);
  [K.three.pin, K.three.listens, K.three.pull].forEach((x, i) => tick(at(x), 2600 + 220 * i, 0.07));
  K.form.fields.forEach((x, i) => tick(at(x), 2600 + 200 * i, 0.06));
  clack(at(K.form.together), 0.16);
  tick(at(K.form.field), 3100, 0.05);
  K.typedef.rows.forEach((x, i) => tick(at(x), 2400 + 150 * i, 0.06));
  [K.fill.byName - 0.3, K.fill.byName, K.fill.dot, K.fill.dot + 0.5, K.fill.dot + 1.0].forEach((x) => tick(at(x), 2350, 0.08));
  clack(at(K.mask.on), 0.16);
  tick(at(K.zero.pulldown), 2600, 0.06);
  tick(at(K.zero.intr), 2800, 0.06);
  blip(at(K.zero.needs), 660, 990, 0.05);
  buzz(at(K.trap.mode), 0.06);
  buzz(at(K.trap.reads), 0.08);
}

// gpio_config: the Explainer grammar
{
  const K = CONFIG;
  const at = (x: number) => abs('config', x);
  tick(at(K.run));
  thump(at(K.run), 0.22);
  K.args.forEach((a, i) => tick(at(a.at), 2600 + 220 * i, 0.08));
  views('config', K.views);
  buzz(at(K.address.copy), 0.05);
  clack(at(K.three.job), 0.16);
  blip(at(K.three.job + 0.4), 660, 990, 0.05);
  tick(at(K.decl.const), 3100, 0.06);
  blip(at(K.decl.never), 660, 990, 0.05);
  tick(at(K.size.four), 2400, 0.07);
  tick(at(K.size.twentyFour), 2600, 0.07);
}

// esp_chip_info: fields fill in, the log line, the build error
{
  const K = CHIPINFO;
  const at = (x: number) => abs('chipinfo', x);
  tick(at(K.run));
  thump(at(K.run), 0.22);
  K.args.forEach((a, i) => tick(at(a.at), 2600 + 220 * i, 0.08));
  views('chipinfo', K.views);
  K.fill.fields.forEach((x, i) => tick(at(x), 2600 + 150 * i, 0.07));
  tick(at(K.dot.dot), 3100, 0.06);
  tick(at(K.dot.run + 0.4), 3400, 0.06);
  buzz(at(K.forget.error), 0.08);
  blip(at(K.forget.whole + 0.6), 660, 990, 0.06);
}

// ->: the arrow draws, the dot follows it, const stops the build
{
  const K = ARROW;
  const at = (x: number) => abs('arrow', x);
  views('arrow', K.views);
  tick(at(K.call.address), 2600, 0.07);
  [K.arrow.pointer, K.arrow.minus, K.arrow.cores].forEach((x, i) => tick(at(x), 2400 + 200 * i, 0.07));
  clack(at(K.follow.field), 0.16);
  tick(at(K.const.reads), 3100, 0.05);
  buzz(at(K.const.stop), 0.08);
}

// text: the boxes appear, TAG's arrow, ESP_LOGI walks the characters
{
  const K = TEXT;
  const at = (x: number) => abs('text', x);
  views('text', K.views);
  for (let i = 0; i < 7; i++) tick(at(K.boxes.row + (i * 1.0) / 7), 2800 + 50 * i, 0.035);
  tick(at(K.boxes.zero), 2400, 0.07);
  thump(at(K.ptr.b), 0.16);
  for (let i = 0; i <= 6; i++) tick(at(K.log.follows + i * 0.22), 3400, 0.035);
  blip(at(K.log.follows + 6 * 0.22), 660, 990, 0.05);
}

// NULL: the arrow to nowhere, the crash, the restart, the fix, the build error
{
  const K = NULLTRAP;
  const at = (x: number) => abs('nulltrap', x);
  views('nulltrap', K.views);
  buzz(at(K.nothing.nothing + 0.6), 0.06);
  thump(at(K.crash.guru), 0.28);
  buzz(at(K.crash.guru), 0.09);
  tick(at(K.crash.restarts), 1800, 0.08);
  clack(at(K.fix.point), 0.16);
  blip(at(K.fix.point + 0.3), 660, 990, 0.06);
  buzz(at(K.unset.error), 0.07);
}

// payoff
PAYOFF.recap.forEach((r, i) => tick(abs('payoff', r.at), 1600 + 200 * i, 0.08));
[PAYOFF.amp, PAYOFF.star, PAYOFF.struct, PAYOFF.arrow].forEach((x, i) => tick(abs('payoff', x), 1800 + 200 * i, 0.08));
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
