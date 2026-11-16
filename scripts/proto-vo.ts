/**
 * PROTOTYPE: the three narration lines of the visual prototype, as one track, timed from the voice.
 *   node scripts/proto-vo.ts edge            → public/proto-visual/vo-edge.wav (the house voice)
 *   node scripts/proto-vo.ts chatterbox:mair → public/proto-visual/vo-mair.wav (a cloned voice, voices/mair/)
 *   node scripts/proto-vo.ts <dir-of-wavs>   → public/proto-visual/vo-<name>.wav from p1.wav, p2.wav, p3.wav
 *
 * Each line starts at the previous line's end + its `pause` (the first at `pause` from 0), so a
 * longer take never runs into the next line. Word timings come from faster-whisper; the line
 * starts and words go to src/scenes/proto-visual/vo-<name>.json, which the picture cues from
 * ("gives", "wakes", "LED", "39"), so the picture follows whichever voice is playing.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { ensureClip, ensureClips, ROOT, run } from './lib/audio.ts';

export const LINES = [
  // the setup task works on screen for a while before line 2: keep that gap
  { id: 'p1', pause: 0.6, text: 'The setup task gets things ready, while the work task sleeps on the semaphore.' },
  { id: 'p2', pause: 2.4, text: 'The moment setup is done, it gives the semaphore. The work task wakes up, and the LED comes on.' },
  // the reveal: a beat before it
  { id: 'p3', pause: 0.8, text: 'That took thirty-nine microseconds.' },
];
const SECONDS = 18;
const src = process.argv[2] ?? 'edge';
if (src === 'lines') {
  console.log(JSON.stringify(LINES));
  process.exit(0);
}
const voice = src === 'edge' ? 'en-US-AndrewMultilingualNeural' : src.startsWith('chatterbox:') ? src : null;
const name = src === 'edge' ? 'edge' : src.startsWith('chatterbox:') ? src.slice(11) : basename(src);
if (voice) ensureClips(voice, LINES.map((l) => ({ id: `proto-${l.id}`, say: l.text })));
const clips = voice ? LINES.map((l) => ensureClip(voice, `proto-${l.id}`, l.text)) : LINES.map((l) => join(src, `${l.id}.wav`));

// word timings, cached beside each clip (same cache format as scripts/vo-plan.ts)
const wordsPath = (clip: string) => clip.replace(/\.(mp3|wav)$/, '.words.json');
const missing = clips.filter((c) => !existsSync(wordsPath(c)));
if (missing.length) {
  console.error(`transcribing ${missing.length} clip(s) with faster-whisper…`);
  const py = join(ROOT, '.cache/vo/_words.py');
  writeFileSync(
    py,
    [
      'import json, re, sys',
      'from faster_whisper import WhisperModel',
      'm = WhisperModel("small.en", device="cpu", compute_type="int8")',
      'for p in sys.argv[1:]:',
      '    segs, _ = m.transcribe(p, word_timestamps=True)',
      '    ws = [[w.word.strip(), round(w.start, 2), round(w.end, 2)] for s in segs for w in s.words]',
      '    json.dump(ws, open(re.sub(r"\\.(mp3|wav)$", ".words.json", p), "w"))',
    ].join('\n'),
  );
  run('uv', ['run', '--quiet', '--with', 'faster-whisper', 'python', py, ...missing]);
}
const words = clips.map((c) => JSON.parse(readFileSync(wordsPath(c), 'utf8')) as [string, number, number][]);

// lay the lines out
const at: Record<string, number> = {};
let end = 0;
LINES.forEach((l, i) => {
  at[l.id] = +(end + l.pause).toFixed(2);
  end = at[l.id] + words[i][words[i].length - 1][2];
  console.log(`${l.id}  at ${at[l.id].toFixed(2)}  ends ${end.toFixed(2)}`);
});
if (end > SECONDS - 1) throw new Error(`the narration ends at ${end.toFixed(2)} s; the shot is ${SECONDS} s`);
const cues = { at, words: Object.fromEntries(LINES.map((l, i) => [l.id, words[i].map(([w, s]) => [w, s])])) };
writeFileSync(join(ROOT, 'src/scenes/proto-visual', `vo-${name}.json`), JSON.stringify(cues) + '\n');

const out = join(ROOT, 'public/proto-visual', `vo-${name}.wav`);
const filters = LINES.map((l, i) => `[${i}]loudnorm=I=-18:TP=-2,adelay=${Math.round(at[l.id] * 1000)}:all=1[a${i}]`).join(';');
const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...clips.flatMap((c) => ['-i', c]), '-filter_complex', `${filters};${LINES.map((_, i) => `[a${i}]`).join('')}amix=inputs=${LINES.length}:normalize=0,apad=whole_dur=${SECONDS}`, '-ar', '48000', '-ac', '2', out], { stdio: 'inherit' });
console.log(r.status === 0 ? `✓ ${out}` : 'ffmpeg failed');
