/**
 * FreeRTOS semaphores parts:
 *
 *   SemBox     the semaphore: a cyan box with one slot per count it can hold, filled
 *              slots amber (a give waiting to be taken); `bounce` flashes RED (a lost give)
 *   FlagBox    the try-1 flag, `bool setup_done`, 0 / 1
 *   Strip      setup and work on a 0–1700 ms line: setup's work, work's checks (flag) or
 *              its sleep (semaphore), and the gap between "setup: done" and work starting
 *   Slot rows  for the counting scene: one badge per job, ✓ handled / ✗ lost
 *
 * Two sides, as in the queues and mutexes videos: the giver (setup / jobs, pink) on the left,
 * the taker (work, blue) on the right, the semaphore (cyan = structure) in the middle.
 * Shared from earlier FreeRTOS videos: Shell, LogPanel, Snippet, ScoreCard, Chip, Wire, rise …
 */
import React from 'react';
import { ease, mono } from '../../components/Explainer';
import { C, hexA } from '../../theme/palette';
import { TASK_COLOR } from './timeline';
import { clamp01, GREEN, RED } from '../freertos-queues/parts';

export { after, Chip, clamp01, GREEN, LogPanel, RED, rise, ScoreCard, Shell, Snippet, Wire } from '../freertos-queues/parts';
export type { ScoreRow } from '../freertos-queues/parts';
export { Hero } from '../freertos-priority-inversion/parts';
export { Key } from '../freertos-mutexes/parts';

export const LEFT_X = 150;
export const RIGHT_X = 1550;
export const SIDE_TOP = 130;
export const CHIP_W = 220;

export const logColor = (l: string) =>
  l.includes('failed') || l.startsWith('W ') ? RED : l.includes('work:') ? '#8fb6ff' : l.includes('setup:') || l.includes('jobs:') ? '#ff9fd8' : '#cfd6ff';

/** the semaphore: `n` slots, the first `filled` amber */
export const SemBox: React.FC<{ n: number; filled: number; label?: React.ReactNode; bounce?: number; slot?: number; show?: number; pulse?: number }> = ({ n, filled, label, bounce = 0, slot = 46, show = 1, pulse = 0 }) => (
  <div style={{ display: 'grid', justifyItems: 'center', gap: 10, opacity: show }}>
    <div
      style={{
        display: 'flex',
        gap: 8,
        padding: 12,
        borderRadius: 16,
        border: `2.5px solid ${bounce > 0 ? hexA(RED, 0.5 + 0.5 * bounce) : hexA(C.cyan, 0.75)}`,
        background: 'rgba(10,4,32,.72)',
        boxShadow: bounce > 0 ? `0 0 ${26 * bounce}px ${hexA(RED, 0.5 * bounce)}` : `0 0 ${14 + 20 * pulse}px ${hexA(C.cyan, 0.25 + 0.4 * pulse)}`,
      }}
    >
      {Array.from({ length: n }, (_, i) => (
        <div key={i} style={{ width: slot, height: slot, borderRadius: 10, border: `2px solid ${hexA(C.cyan, 0.4)}`, background: i < filled ? `radial-gradient(circle, ${C.amber} 0 40%, ${hexA(C.amber, 0.25)} 42%)` : 'rgba(255,255,255,.03)' }} />
      ))}
    </div>
    {label && <div style={mono(22, C.muted)}>{label}</div>}
  </div>
);

export const FlagBox: React.FC<{ value: number; show?: number }> = ({ value, show = 1 }) => (
  <div style={{ display: 'grid', justifyItems: 'center', gap: 10, opacity: show }}>
    <div style={{ width: 130, height: 100, borderRadius: 16, border: `2.5px solid ${hexA(C.cyan, 0.7)}`, display: 'grid', placeItems: 'center', background: 'rgba(10,4,32,.6)', ...mono(60, value ? C.amber : C.muted, { fontWeight: 800 }), boxShadow: value ? `0 0 26px ${hexA(C.amber, 0.45)}` : undefined }}>{value}</div>
    <div style={mono(22, C.muted)}>
      bool <span style={{ color: C.ink, fontWeight: 700 }}>setup_done</span>
    </div>
  </div>
);

// ── Strip ─────────────────────────────────────────────────────────────────

const STRIP_W = 1400;
const STRIP_MS = 1700;
const LABEL_W = 170;
const sx = (ms: number) => LABEL_W + (Math.min(ms, STRIP_MS) / STRIP_MS) * STRIP_W;
const hatch = (col: string) => `repeating-linear-gradient(135deg, ${hexA(col, 0.32)} 0 9px, ${hexA(col, 0.06)} 9px 18px)`;

/**
 * setup (top lane) and work (bottom lane) from 0 to 1700 ms. `play` = the playhead (ms).
 * mode 'flag': work wakes every 100 ms from 363 ms (checks) and starts at `startAt`;
 * mode 'sem': work is asleep until `startAt`.
 */
export const Strip: React.FC<{ play: number; mode: 'flag' | 'sem'; setupFrom: number; setupTo: number; startAt: number; checks?: number; late?: React.ReactNode; lateP?: number; show?: number }> = ({ play, mode, setupFrom, setupTo, startAt, checks = 0, late, lateP = 0, show = 1 }) => {
  const laneH = 56;
  const y = { setup: 0, work: laneH + 18 };
  const lane = (name: 'setup' | 'work') => (
    <>
      <div style={{ position: 'absolute', left: 0, top: y[name] + 12, width: LABEL_W - 16, textAlign: 'right', ...mono(24, TASK_COLOR[name], { fontWeight: 700 }) }}>{name}</div>
      <div style={{ position: 'absolute', left: LABEL_W, top: y[name], width: STRIP_W, height: laneH, borderRadius: 8, background: 'rgba(255,255,255,.035)' }} />
    </>
  );
  const bar = (name: 'setup' | 'work', from: number, to: number, bg: string, label = '', border?: string) => {
    if (play <= from) return null;
    const x0 = sx(from);
    const x1 = sx(Math.min(to, play));
    return <div style={{ position: 'absolute', left: x0, top: y[name] + 5, width: Math.max(3, x1 - x0), height: laneH - 10, borderRadius: 6, background: bg, border, boxSizing: 'border-box', overflow: 'hidden', whiteSpace: 'nowrap', paddingLeft: 10, display: 'flex', alignItems: 'center', ...mono(19, '#fff', { fontWeight: 700 }) }}>{x1 - x0 > 200 ? label : ''}</div>;
  };
  const ticks = mode === 'flag' ? Array.from({ length: checks }, (_, i) => setupFrom + 100 * (i + 1)) : [];
  return (
    <div style={{ position: 'relative', width: LABEL_W + STRIP_W + 30, height: 2 * laneH + 18 + 70, opacity: show }}>
      {lane('setup')}
      {lane('work')}
      {bar('setup', setupFrom, setupTo, `linear-gradient(${hexA(TASK_COLOR.setup, 0.95)}, ${hexA(TASK_COLOR.setup, 0.65)})`, 'getting things ready')}
      {mode === 'sem' && bar('work', setupFrom, startAt, hatch(TASK_COLOR.work), 'asleep, waiting', `2px dashed ${hexA(TASK_COLOR.work, 0.7)}`)}
      {mode === 'flag' && bar('work', setupFrom, startAt, hatch(C.muted), '', `1px dashed ${hexA(C.muted, 0.5)}`)}
      {ticks.map((m, i) =>
        play >= m ? (
          <div key={i} style={{ position: 'absolute', left: sx(m) - 5, top: y.work + 4, width: 10, height: laneH - 8, borderRadius: 4, background: m >= startAt ? GREEN : hexA(RED, 0.85), boxShadow: `0 0 10px ${hexA(m >= startAt ? GREEN : RED, 0.6)}` }} />
        ) : null,
      )}
      {bar('work', startAt, startAt + 130, `linear-gradient(${hexA(TASK_COLOR.work, 0.95)}, ${hexA(TASK_COLOR.work, 0.65)})`)}
      {/* setup done → work starts */}
      {play >= startAt && late && (
        <div style={{ position: 'absolute', left: sx(setupTo) - 120, width: Math.max(240, sx(startAt) - sx(setupTo) + 240), top: y.work + laneH + 8, textAlign: 'center', opacity: lateP }}>
          <span style={{ ...mono(22, mode === 'flag' ? RED : GREEN, { fontWeight: 800, whiteSpace: 'nowrap' }), padding: '2px 12px', borderRadius: 10, background: 'rgba(10,4,32,.85)', border: `1.5px solid ${hexA(mode === 'flag' ? RED : GREEN, 0.7)}` }}>{late}</span>
        </div>
      )}
      <div style={{ position: 'absolute', left: sx(play) - 1, top: -8, width: 2, height: 2 * laneH + 34, background: hexA('#ffffff', play > 0 && play < STRIP_MS ? 0.6 : 0) }} />
      {[0, 500, 1000, 1500].map((m) => (
        <div key={m} style={{ position: 'absolute', left: sx(m) - 40, width: 80, top: 2 * laneH + 30, textAlign: 'center', ...mono(17, C.muted), opacity: late && play >= startAt ? 0 : 1 }}>
          {m} ms
        </div>
      ))}
    </div>
  );
};

/** five job badges: ✓ handled / ✗ lost, each lit at its time */
export const JobRow: React.FC<{ t: number; jobs: { at: number; ok: boolean }[]; label: React.ReactNode }> = ({ t, jobs, label }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
    <div style={{ ...mono(22, C.muted), width: 120, textAlign: 'right' }}>{label}</div>
    {jobs.map((j, i) => {
      const p = ease((t - j.at) / 0.35);
      const col = j.ok ? GREEN : RED;
      return (
        <div key={i} style={{ width: 118, height: 70, borderRadius: 12, border: `2px solid ${hexA(p > 0 ? col : '#ffffff', p > 0 ? 0.8 : 0.15)}`, background: p > 0 ? hexA(col, 0.12) : 'rgba(255,255,255,.03)', display: 'grid', placeItems: 'center', ...mono(21, p > 0 ? col : C.muted, { fontWeight: 700 }), transform: `scale(${1 + 0.06 * (1 - clamp01(p)) * (p > 0 ? 1 : 0)})` }}>
          {p > 0 ? `${j.ok ? '✓' : '✗'} job ${i + 1}` : `job ${i + 1}`}
        </div>
      );
    })}
  </div>
);
