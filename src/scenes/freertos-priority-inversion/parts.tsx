/**
 * FreeRTOS priority inversion parts:
 *
 *   TaskTag     a task's name + priority badge, in its lane colour; a borrowed priority shows
 *               in the lender's colour (magenta) with a glow
 *   BufferBox   the shared buffer (amber = your data) with its lock (cyan = structure)
 *   Lanes       one lane per task over time (ms): who runs, who waits for the lock, who
 *               runs with a borrowed priority (boost), who sleeps; a cyan line under low's
 *               lane while it holds the lock; a playhead; low's badge goes 1 → 3 → 1 with the
 *               boost; a broken axis (0–100 ms | the long middle | 1000–1100 ms) so the first
 *               100 ms are readable and the whole second still fits
 *   LedWatch    the warning LED with a stopwatch: how long it waited after the high task
 *               needed the lock
 *   Score       ✓ / ✗ rows for each try, stacked
 *   CodeCard    a code card whose lines can light and whose tokens can be marked (amber)
 *
 * Shared from earlier FreeRTOS videos: Shell, LogPanel, Snippet, rise, after …
 * Colours: high magenta, medium purple, low blue (lane colours); waiting = hatched in the
 * waiter's colour; a borrowed priority = the lender's colour; the lock cyan; the LED amber;
 * RED / GREEN for the wait each run measured.
 */
import React from 'react';
import { CodeLine } from '../../components/CodeLine';
import { ease, mono } from '../../components/Explainer';
import { Led } from '../../components/Gadgets';
import type { Mark } from '../../components/pwm';
import { C, FONT, hexA } from '../../theme/palette';
import { AXIS, type Axis, CHART_W, LANE_COLOR, LANES, PRIO, type Lane, type Run, xOf } from './timeline';

export { after, clamp01, GREEN, LogPanel, RED, rise, Shell, Snippet } from '../freertos-queues/parts';
import { clamp01, GREEN, RED } from '../freertos-queues/parts';

export const TaskTag: React.FC<{ lane: Lane; prio?: number; w?: number; h?: number; glow?: number; size?: number; label?: string }> = ({ lane, prio = PRIO[lane], w = 230, h = 64, glow = 0, size = 28, label = lane }) => {
  const col = LANE_COLOR[lane];
  const borrowed = prio !== PRIO[lane];
  const badge = borrowed ? LANE_COLOR.high : col;
  return (
    <div
      style={{
        width: w,
        boxSizing: 'border-box',
        height: h,
        borderRadius: 14,
        border: `2px solid ${hexA(col, 0.85)}`,
        background: `linear-gradient(${hexA(col, 0.24)}, ${hexA(col, 0.1)}), #150a33`,
        boxShadow: glow > 0 ? `0 0 ${28 * glow}px ${hexA(col, 0.7 * glow)}` : undefined,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 14px 0 18px',
        ...mono(size, '#fff', { fontWeight: 700 }),
      }}
    >
      <span>{label}</span>
      <span
        style={{
          ...mono(size * (borrowed ? 0.95 : 0.8), borrowed ? '#fff' : badge, { fontWeight: 800 }),
          padding: borrowed ? '2px 11px' : '2px 10px',
          borderRadius: 999,
          border: `1.5px solid ${hexA(badge, borrowed ? 1 : 0.7)}`,
          background: borrowed ? hexA(badge, 0.85) : 'rgba(10,4,32,.6)',
          boxShadow: borrowed ? `0 0 22px ${hexA(badge, 0.9)}` : undefined,
        }}
      >
        {prio}
      </span>
    </div>
  );
};

/** a padlock, cyan */
export const Lock: React.FC<{ size?: number; open?: number; color?: string }> = ({ size = 34, open = 0, color = C.cyan }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={{ overflow: 'visible' }}>
    <path d={`M 12 18 V 12 A 8 8 0 0 1 28 12 V ${18 - 6 * open}`} fill="none" stroke={color} strokeWidth={4} transform={open ? `translate(0 ${-4 * open})` : undefined} />
    <rect x={7} y={18} width={26} height={18} rx={4} fill={hexA(color, 0.25)} stroke={color} strokeWidth={3} />
  </svg>
);

export const BufferBox: React.FC<{ lock?: number; pulse?: number; label?: string; w?: number; h?: number }> = ({ lock = 1, pulse = 0, label = 'shared buffer', w = 360, h = 130 }) => (
  <div style={{ position: 'relative', width: w, height: h }}>
    <div
      style={{
        width: w,
        height: h,
        boxSizing: 'border-box',
        borderRadius: 18,
        border: `2.5px solid ${hexA(C.amber, 0.8)}`,
        background: 'rgba(10,4,32,.7)',
        boxShadow: `0 0 ${18 + 24 * pulse}px ${hexA(C.amber, 0.25 + 0.4 * pulse)}`,
        display: 'grid',
        placeItems: 'center',
        ...mono(36, C.amber, { fontWeight: 800 }),
      }}
    >
      {label}
    </div>
    <div style={{ position: 'absolute', left: w / 2 - 34, top: -78, opacity: lock, transform: `translateY(${(1 - lock) * -16}px)`, display: 'grid', justifyItems: 'center' }}>
      <Lock size={68} />
    </div>
    <div style={{ position: 'absolute', left: w / 2 + 48, top: -62, whiteSpace: 'nowrap', opacity: lock, ...mono(26, C.cyan, { fontWeight: 700 }) }}>the lock</div>
  </div>
);

// ── Lanes ─────────────────────────────────────────────────────────────────

export const LANE_H = 78;
export const LANE_GAP = 14;
export const LABEL_W = 250;
export const LANES_W = LABEL_W + CHART_W + 40;
export const LANES_H = LANES.length * (LANE_H + LANE_GAP) - LANE_GAP;
const hatch = (col: string) => `repeating-linear-gradient(135deg, ${hexA(col, 0.38)} 0 10px, ${hexA(col, 0.08)} 10px 20px)`;

export const Lanes: React.FC<{
  run: Run;
  play: number;
  /** waiting annotation colour (RED for a long wait, GREEN for a short one) */
  verdict?: string;
  show?: number;
  axis?: Axis;
  /** how the playhead is moving, shown top right: 'real time', 'slowed down' … */
  mode?: string;
  /** the note under the axis: true = "times measured in the run (QEMU)", or your own text */
  note?: boolean | string;
  /** glow on the low task's locked part (the rule: the longest wait is the locked part) */
  lockGlow?: number;
  /** a thumbnail: no axis text (it would be too small to read) */
  bare?: boolean;
}> = ({ run, play, verdict = RED, show = 1, axis = AXIS, mode, note = true, lockGlow = 0, bare = false }) => {
  const laneY = (l: Lane) => LANES.indexOf(l) * (LANE_H + LANE_GAP);
  const px = (ms: number) => LABEL_W + xOf(ms, axis);
  const waitSeg = run.segs.find((s) => s.lane === 'high' && s.kind === 'wait');
  const boosted = run.segs.some((s) => s.kind === 'boost' && play > s.from && play < s.to);
  const holding = run.holds.find(([a, b]) => play > a && play < b);
  const waitMid = waitSeg ? (px(waitSeg.from) + px(run.got)) / 2 : 0;
  return (
    <div style={{ position: 'relative', width: LANES_W, height: LANES_H + 90, opacity: show }}>
      {LANES.map((l) => (
        <div key={l} style={{ position: 'absolute', left: 0, top: laneY(l) + (LANE_H - 66) / 2 }}>
          <TaskTag lane={l} w={214} h={66} size={28} prio={l === 'low' && boosted ? 3 : PRIO[l]} glow={l === 'low' && boosted ? 1 : 0} />
        </div>
      ))}
      {boosted && <div style={{ position: 'absolute', left: 0, width: 214, top: laneY('low') + LANE_H - 2, textAlign: 'center', ...mono(19, LANE_COLOR.high, { fontWeight: 700 }) }}>borrowed</div>}
      {/* lane tracks */}
      {LANES.map((l) => (
        <div key={l} style={{ position: 'absolute', left: LABEL_W, top: laneY(l), width: CHART_W, height: LANE_H, borderRadius: 8, background: 'rgba(255,255,255,.035)', borderTop: '1px solid rgba(255,255,255,.06)' }} />
      ))}
      {/* the squeezed middle */}
      <div style={{ position: 'absolute', left: px(100), top: -8, width: px(1000) - px(100), height: LANES_H + 16, background: 'repeating-linear-gradient(90deg, rgba(255,255,255,.05) 0 2px, transparent 2px 14px)', borderLeft: '2px dashed rgba(255,255,255,.18)', borderRight: '2px dashed rgba(255,255,255,.18)' }} />
      {/* segments */}
      {run.segs.map((s, i) => {
        if (play <= s.from) return null;
        const x0 = px(s.from);
        const x1 = px(Math.min(s.to, play));
        const col = s.kind === 'boost' ? LANE_COLOR.high : LANE_COLOR[s.lane];
        const solid = s.kind === 'run' || s.kind === 'boost';
        const bg = solid ? `linear-gradient(${hexA(col, 0.95)}, ${hexA(col, 0.7)})` : s.kind === 'wait' ? hatch(col) : hatch(C.muted);
        const wide = x1 - x0;
        const label = s.kind === 'wait' ? (wide > 290 ? 'waiting for the lock' : '') : s.kind === 'sleep' ? (wide > 330 ? 'asleep, holding the lock' : '') : s.kind === 'boost' ? (wide > 150 ? 'priority 3' : wide > 30 ? '3' : '') : '';
        const lit = lockGlow > 0 && s.lane === 'low' && solid;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x0,
              top: laneY(s.lane) + 6,
              width: Math.max(2, wide),
              height: LANE_H - 12,
              borderRadius: 6,
              background: bg,
              border: solid ? `1px solid ${hexA(col, 0.9)}` : `2px dashed ${hexA(col, 0.8)}`,
              boxShadow: lit ? `0 0 ${26 * lockGlow}px ${hexA(C.cyan, 0.8 * lockGlow)}` : undefined,
              boxSizing: 'border-box',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: s.kind === 'boost' && wide <= 150 ? 'center' : undefined,
              paddingLeft: s.kind === 'boost' && wide <= 150 ? 0 : 12,
              whiteSpace: 'nowrap',
              ...mono(22, solid ? '#fff' : col, { fontWeight: 700 }),
            }}
          >
            {label}
          </div>
        );
      })}
      {/* low holds the lock */}
      {run.holds.map(([a, b], i) => {
        if (play <= a) return null;
        const x0 = px(a);
        const x1 = px(Math.min(b, play));
        return <div key={i} style={{ position: 'absolute', left: x0, top: laneY('low') + LANE_H + 4, width: Math.max(2, x1 - x0 - 3), height: 7, borderRadius: 3, background: C.cyan, boxShadow: `0 0 ${12 + 14 * lockGlow}px ${hexA(C.cyan, 0.6 + 0.4 * lockGlow)}` }} />;
      })}
      {holding && (
        <div style={{ position: 'absolute', left: px(play) - 17, top: laneY('low') + LANE_H - 32 }}>
          <Lock size={32} />
        </div>
      )}
      {/* high has it */}
      {play >= run.got && (
        <div style={{ position: 'absolute', left: px(run.got) - 16, top: laneY('high') - 38 }}>
          <Lock size={32} open={1} />
        </div>
      )}
      {/* the wait, measured */}
      {waitSeg && play >= run.got && (
        <div style={{ position: 'absolute', left: Math.max(LABEL_W + 150, waitMid), top: laneY('high') - 46, transform: 'translateX(-50%)', opacity: ease((play - run.got) / 20), marginLeft: px(run.got) - px(waitSeg.from) < 330 ? 36 + (330 - (px(run.got) - px(waitSeg.from))) / 2 : 0 }}>
          <div style={{ ...mono(25, verdict, { fontWeight: 800 }), whiteSpace: 'nowrap', padding: '2px 14px', borderRadius: 10, background: 'rgba(10,4,32,.85)', border: `1.5px solid ${hexA(verdict, 0.7)}` }}>high waited {run.waited} ms</div>
        </div>
      )}
      {/* playhead */}
      <div style={{ position: 'absolute', left: px(play) - 1, top: -10, width: 2, height: LANES_H + 20, background: hexA('#ffffff', play > 0 && play < 1099 ? 0.65 : 0) }} />
      {/* axis */}
      {!bare && [0, 50, 100, 1000, 1050, 1100].map((m) => (
        <div key={m} style={{ position: 'absolute', left: px(m) - 50, width: 100, top: LANES_H + 12, textAlign: 'center', ...mono(21, C.muted) }}>
          {m} ms
        </div>
      ))}
      {!bare && <div style={{ position: 'absolute', left: px(100) - 80, width: px(1000) - px(100) + 160, top: LANES_H + 44, textAlign: 'center', ...mono(19, C.muted, { fontStyle: 'italic' }) }}>⟵ 900 ms squeezed ⟶</div>}
      {note && !bare && <div style={{ position: 'absolute', left: LABEL_W, top: LANES_H + 46, ...mono(19, C.muted) }}>{typeof note === 'string' ? note : 'times measured in the run (QEMU)'}</div>}
      {mode && <div style={{ position: 'absolute', right: 40, top: LANES_H + 46, ...mono(19, C.amber, { fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase' }) }}>{mode}</div>}
    </div>
  );
};

/** a big two-word name landing (gradient), e.g. PRIORITY INVERSION */
export const Hero: React.FC<{ p: number; children: React.ReactNode; size?: number }> = ({ p, children, size = 92 }) => (
  <div
    style={{
      backgroundImage: `linear-gradient(100deg, ${C.cyan}, #fff 38%, ${C.magenta} 72%, ${C.amber})`,
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      color: 'transparent',
      fontSize: size,
      fontWeight: 800,
      letterSpacing: '.04em',
      textAlign: 'center',
      opacity: clamp01(p),
      transform: `scale(${0.92 + 0.08 * clamp01(p)})`,
    }}
  >
    {children}
  </div>
);

// ── the warning LED and its stopwatch ─────────────────────────────────────

export const WATCH_W = 330;
/** the LED, and how long it has been waiting since the high task asked for the lock */
export const LedWatch: React.FC<{ on: number; ms: number | null; color?: string; note?: React.ReactNode; h?: number }> = ({ on, ms, color = C.ink, note, h = 286 }) => (
  <div style={{ width: WATCH_W, height: h, boxSizing: 'border-box', borderRadius: 18, border: `1px solid ${hexA(C.amber, 0.4)}`, background: 'rgba(10,4,32,.72)', padding: '12px 14px', display: 'grid', justifyItems: 'center', alignContent: 'start' }}>
    <div style={mono(17, C.amber, { letterSpacing: '.18em', textTransform: 'uppercase' })}>warning LED · GPIO 2</div>
    <div style={{ marginTop: -6 }}>
      <Led brightness={on} size={132} />
    </div>
    <div style={{ ...mono(46, color, { fontWeight: 800 }), marginTop: -14, fontVariantNumeric: 'tabular-nums', whiteSpace: 'pre' }}>{ms === null ? ' ' : `${String(Math.round(ms)).padStart(4, '\u2007')} ms`}</div>
    <div style={{ ...mono(18, C.muted), textAlign: 'center', marginTop: 2, lineHeight: 1.3 }}>{note}</div>
  </div>
);

/** the stopwatch value for a run at playhead `play`: null before the high task asks, counting while it waits, then the printed wait */
export const watchMs = (run: Run, play: number): number | null => (play <= run.needs ? null : play >= run.got ? run.waited : Math.min(run.waited, play - run.needs));

// ── score ─────────────────────────────────────────────────────────────────

export type ScoreRow = { at: number; ok: boolean; text: string };
export const Score: React.FC<{ t: number; sections: { title: string; rows: ScoreRow[]; dim?: number; show?: number }[]; w?: number; h?: number }> = ({ t, sections, w = 470, h = 286 }) => (
  <div style={{ boxSizing: 'border-box', width: w, height: h, borderRadius: 18, border: '1px solid rgba(255,255,255,.1)', background: `linear-gradient(165deg, ${hexA(C.purple, 0.15)}, rgba(10,4,32,.8))`, padding: '14px 20px', display: 'grid', alignContent: 'start', gap: 7 }}>
    {sections.map((s) => (
      <div key={s.title} style={{ display: 'grid', gap: 5, opacity: (s.show ?? 1) * (1 - 0.5 * (s.dim ?? 0)) }}>
        <div style={mono(16, C.muted, { letterSpacing: '.2em', textTransform: 'uppercase' })}>{s.title}</div>
        {s.rows.map((r) => (
          <div key={r.text} style={{ ...mono(sections.length > 1 ? 19 : 22, r.ok ? GREEN : RED, { fontWeight: 600 }), lineHeight: 1.25, opacity: ease((t - r.at) / 0.4), transform: `translateX(${(1 - ease((t - r.at) / 0.4)) * -14}px)` }}>
            {r.ok ? '✓' : '✗'} <span style={{ color: C.ink }}>{r.text}</span>
          </div>
        ))}
      </div>
    ))}
  </div>
);

// ── code ──────────────────────────────────────────────────────────────────

export type CodeRow = string | { text: string; marks?: Mark[] };
/** a code card: `lit` lines glow from their cue, `marks` colour single tokens (strong = amber, the value that matters) */
export const CodeCard: React.FC<{ t: number; title: string; color: string; lines: CodeRow[]; lit?: { line: number; at: number; until?: number }[]; size?: number; w?: number; dim?: number }> = ({ t, title, color, lines, lit = [], size = 22, w = 440, dim = 0 }) => (
  <div style={{ width: w, boxSizing: 'border-box', borderRadius: 14, border: `1px solid ${hexA(color, 0.5)}`, background: 'rgba(10,4,32,.72)', padding: '12px 16px 14px', opacity: 1 - 0.6 * dim }}>
    <div style={{ ...mono(Math.max(15, size * 0.72), color, { letterSpacing: '.2em', textTransform: 'uppercase' }), marginBottom: 6 }}>{title}</div>
    <pre style={{ margin: 0, fontFamily: FONT.mono, fontSize: size, lineHeight: 1.42, color: '#cfd6ff' }}>
      {lines.map((row, i) => {
        const text = typeof row === 'string' ? row : row.text;
        const marks = typeof row === 'string' ? [] : (row.marks ?? []);
        const on = lit.find((x) => x.line === i && t >= x.at && (x.until === undefined || t < x.until));
        return (
          <div key={i} style={{ minHeight: '1.42em' }}>
            <CodeLine text={text} t={t} litAt={on ? on.at : null} live={!!on} accent={color} marks={marks} />
          </div>
        );
      })}
    </pre>
  </div>
);

/** a pill with one sentence in it (a rule, a note) */
export const Callout: React.FC<{ p: number; color?: string; children: React.ReactNode; size?: number }> = ({ p, color = C.cyan, children, size = 32 }) => (
  <div style={{ display: 'grid', placeItems: 'center', opacity: clamp01(p), transform: `translateY(${(1 - clamp01(p)) * 20}px)` }}>
    <div style={{ padding: '14px 30px', borderRadius: 18, border: `2px solid ${hexA(color, 0.7)}`, background: 'rgba(10,4,32,.88)', boxShadow: `0 0 30px ${hexA(color, 0.25)}`, fontSize: size, color: C.ink, textAlign: 'center', lineHeight: 1.35 }}>{children}</div>
  </div>
);

export const LOG_LINE_COLOR = (l: string) => (l.includes('high:') ? LANE_COLOR.high : l.includes('medium:') ? '#c9a2f2' : l.includes('low:') ? '#8fb6ff' : '#cfd6ff');
export { GREEN as OK };
