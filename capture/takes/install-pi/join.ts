// Join install-pi's takes into the one the timeline reads:
//   A  take-a  pi.dev, install, packages, extension, sign in, model, first question
//   B  take-b  Pi changes main.c (used up to `restore-click`: B's own build/flash/monitor is
//              replaced by take C when C exists)
//   C  take-c  build, flash, monitor, the editor (no Pi; RUN_ONLY=1 install-pi-code.ts)
// → public/install-pi/take.mp4 + src/scenes/install-pi/take.json. Each part's events are shifted
// by the parts before it; ids must be distinct across the parts that are kept.
//
//   npm run install-pi:join
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

type Ev = { t: number; id: string };
type Take = { duration: number; prompt?: string; board?: string; mainc?: string; failed?: string; events: Ev[] };
const pub = 'public/install-pi';
const src = 'src/scenes/install-pi';
const load = (p: string): Take => JSON.parse(readFileSync(`${src}/${p}.json`, 'utf8'));
const len = (f: string) => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim();

const a = load('take-a');
const b = load('take-b');
const c = existsSync(`${src}/take-c.json`) ? load('take-c') : undefined;
if (a.failed) throw new Error(`take A failed: ${a.failed}`);
if (c?.failed) throw new Error(`take C failed: ${c.failed}`);
// B: whole, or up to restore-click when C carries on from there.
const cutB = c ? b.events.find((e) => e.id === 'restore-click')!.t : undefined;
if (!c && b.failed) throw new Error(`take B failed: ${b.failed}`);
const parts: { file: string; events: Ev[]; dur: number }[] = [{ file: `${pub}/take-a.mp4`, events: a.events, dur: len(`${pub}/take-a.mp4`) }];
if (cutB !== undefined) {
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', `${pub}/take-b.mp4`, '-t', String(cutB), '-c', 'copy', `${pub}/take-b-cut.mp4`]);
  parts.push({ file: `${pub}/take-b-cut.mp4`, events: b.events.filter((e) => e.t <= cutB), dur: len(`${pub}/take-b-cut.mp4`) });
  parts.push({ file: `${pub}/take-c.mp4`, events: c!.events, dur: len(`${pub}/take-c.mp4`) });
} else parts.push({ file: `${pub}/take-b.mp4`, events: b.events, dur: len(`${pub}/take-b.mp4`) });

const ids = new Set<string>();
const events: Ev[] = [];
let t0 = 0;
const starts: number[] = [];
for (const p of parts) {
  starts.push(+t0.toFixed(3));
  for (const e of p.events) {
    if (ids.has(e.id)) throw new Error(`event id ${e.id} is in two parts`);
    ids.add(e.id);
    events.push({ ...e, t: +(e.t + t0).toFixed(3) });
  }
  t0 += p.dur;
}
writeFileSync('capture/.run/join.txt', parts.map((p) => `file '${process.cwd()}/${p.file}'`).join('\n') + '\n');
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', 'capture/.run/join.txt', '-c', 'copy', '-movflags', '+faststart', `${pub}/take.mp4`]);
const take = {
  fps: 30,
  size: [3840, 2160],
  duration: +t0.toFixed(3),
  parts: parts.map((p, i) => ({ file: p.file, start: starts[i], duration: p.dur })),
  promptA: a.prompt,
  promptB: b.prompt,
  board: c?.board ?? b.board,
  mainc: c?.mainc ?? b.mainc,
  events,
};
writeFileSync(`${src}/take.json`, JSON.stringify(take, null, 2) + '\n');
console.log(`wrote ${pub}/take.mp4 (${take.duration.toFixed(1)} s: ${parts.map((p) => p.dur.toFixed(1)).join(' + ')}) + ${src}/take.json`);
