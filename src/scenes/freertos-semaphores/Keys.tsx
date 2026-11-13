/**
 * 7 · KEYS — a counting semaphore that starts full shares a few slots: like a car park with
 * two spaces (drive in when a space is free, else wait at the gate). p2 plays that out with
 * three grey cars; then the box starts with two tokens, one per free space (take = drive in,
 * give = drive out), and cars A–D replay the board run (lab v4): A, B in; C, D wait asleep at
 * the gate, then drive in as A, B drive out. uxSemaphoreGetCount: tokens in the box now.
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { mono } from '../../components/Explainer';
import { C } from '../../theme/palette';
import { type CarTrack, CarPark, enterPath, leavePath, PARK, type Pt, TokenBox } from './graphics';
import { after, LogPanel, logColor, rise, Shell } from './parts';
import { FPS, KEYS as S, LOG_KEYS, sceneDur, TASK_COLOR, w } from './timeline';

const shift = (t0: number, a: Pt, b: Pt) => ({ t0, t1: t0 + 0.6, path: [a, b] });
const enter = (t0: number, from: Pt, bay: number) => ({ t0, t1: t0 + 1.6, path: enterPath(from, bay) });
const leave = (t0: number, bay: number) => ({ t0, t1: t0 + 1.4, path: leavePath(bay) });
const q = PARK.queue;
/** free spaces from [time, ±1] steps */
const count = (t: number, start: number, steps: [number, number][]) => steps.reduce((n, [at, d]) => (t >= at ? n + d : n), start);

export const Keys: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  // ── p2: the idea, with three grey cars
  const d1 = w('p2', 'drive');
  const d2 = d1 + 1.2;
  const dLeave = w('p2', 'leaves');
  const grey = '#8a8fb0';
  const demoShow = after(t, S.carpark - 0.3) * (1 - after(t, S.full - 0.6));
  const demo: CarTrack[] = [
    { name: '_1', color: grey, start: q(0), moves: [enter(d1, q(0), 0), leave(dLeave, 0)], show: demoShow },
    { name: '_2', color: grey, start: q(1), moves: [shift(d1 + 0.3, q(1), q(0)), enter(d2, q(0), 1)], show: demoShow },
    { name: '_3', color: grey, start: q(2), moves: [shift(d1 + 0.3, q(2), q(1)), shift(d2 + 0.3, q(1), q(0)), enter(dLeave + 1.1, q(0), 0)], show: demoShow },
  ];
  const demoFree = count(t, 2, [[d1 + 1.5, -1], [d2 + 1.5, -1], [dLeave + 0.7, +1], [dLeave + 2.6, -1]]);
  // ── p4–p5: the board run, cars A–D
  const a = S.ab;
  const b = S.back;
  const runShow = after(t, S.full - 0.2);
  const run: CarTrack[] = [
    { name: 'A', color: TASK_COLOR.A, start: q(0), moves: [enter(a, q(0), 0), leave(b, 0)], show: runShow },
    { name: 'B', color: TASK_COLOR.B, start: q(1), moves: [shift(a + 0.3, q(1), q(0)), enter(a + 0.9, q(0), 1), leave(b + 0.3, 1)], show: runShow },
    { name: 'C', color: TASK_COLOR.C, start: q(2), moves: [shift(a + 0.3, q(2), q(1)), shift(a + 1.2, q(1), q(0)), enter(b + 1.0, q(0), 0)], show: runShow },
    { name: 'D', color: TASK_COLOR.D, start: q(3), moves: [shift(a + 0.3, q(3), q(2)), shift(a + 1.2, q(2), q(1)), shift(b + 1.0, q(1), q(0)), enter(b + 1.7, q(0), 1)], show: runShow },
  ];
  const runFree = count(t, 2, [[a + 0.6, -1], [a + 1.5, -1], [b + 0.6, +1], [b + 0.9, +1], [b + 1.6, -1], [b + 2.3, -1]]);
  const demoPhase = t < S.full - 0.4;
  const free = demoPhase ? demoFree : runFree;
  const out = (at: number) => (t >= at && t < at + 0.7 ? (t - at) / 0.7 : 0);
  const outgoing = demoPhase ? 0 : Math.max(out(a), out(a + 0.9), out(b + 1.0), out(b + 1.7));
  const incoming = demoPhase ? 0 : Math.max(out(b), out(b + 0.3));
  return (
    <Shell frames={Math.round(sceneDur('keys') * FPS)} kicker="A few slots to share" captions={S.captions} t={t}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', ...mono(38, C.ink, { fontWeight: 700 }), opacity: after(t, 0.3) * (1 - after(t, S.full - 0.4)) }}>
        two slots · four tasks
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', ...rise(after(t, S.full - 0.2)) }}>
        <div style={mono(32, C.cyan, { fontWeight: 700 })}>slots = xSemaphoreCreateCounting(2, 2);</div>
        <div style={{ ...mono(24, C.muted), marginTop: 6 }}>holds up to 2 tokens · starts with 2: the box starts full</div>
      </div>
      <div style={{ position: 'absolute', left: 60, top: 220, ...rise(after(t, 0.5)) }}>
        <CarPark t={t} cars={[...demo, ...run]} free={free} />
      </div>
      <div style={{ position: 'absolute', left: 1480, top: 470, ...rise(after(t, S.full)) }}>
        <TokenBox cap={2} tokens={free} outgoing={outgoing} incoming={incoming} slot={64} label="the box" sub={<><div>1 token = 1 free space</div><div style={{ opacity: after(t, S.driveIn - 0.2) }}>take = drive in</div><div style={{ opacity: after(t, S.driveIn + 1.5) }}>give = drive out</div></>} />
      </div>
      <div style={{ position: 'absolute', left: 90, top: 690, width: 880, ...mono(27, C.amber, { fontWeight: 700 }), opacity: after(t, S.count) }}>
        uxSemaphoreGetCount(slots) = tokens in the box now
        <div style={{ ...mono(26, C.ink), marginTop: 10 }}>
          <span style={{ opacity: after(t, S.one - 0.3) }}>after task A got in → 1</span>
          <span style={{ opacity: after(t, S.none - 0.3) }}> · after task B got in → 0</span>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 990, width: 480, top: 610, ...rise(after(t, S.ab + 0.3)) }}>
        <LogPanel t={t} rows={8} size={18} cps={3000} label="recorded on an ESP32-S3" lines={LOG_KEYS.map((l, i) => ({ at: (i < 2 ? S.ab + 0.6 : S.back + 0.6) + (i % 4) * 0.25, text: l, color: t >= S.count && i < 2 ? C.amber : logColor(l) }))} />
      </div>
    </Shell>
  );
};
