/**
 * FreeRTOS priority inversion: the kitchen. One chef (the CPU) always cooks the most urgent
 * order first; the kitchen has one big pan (the lock). Orders: the staff meal (priority 1,
 * low, blue), a big ordinary order (2, medium, purple), a VIP order (3, high, magenta).
 *
 * Everything is a pure function of the scene time and a list of keyframes, so the chef walks
 * between the orders, progress bars fill while the chef cooks, and the pan slides to the order
 * that holds it. A "VIP" sticker on the staff meal (its badge reads 3 while it's on) =
 * priority inheritance. `map` fades in what each part is in the program: a task chip over
 * each order, "= the CPU" under the chef, "= the lock" beside the pan.
 *
 * `compact` is the same kitchen in less height (no chip row, shorter cards, a smaller chef),
 * for when it shares the screen with the lanes chart.
 */
import React from 'react';
import { ease, mono } from '../../components/Explainer';
import { C, hexA } from '../../theme/palette';
import { GREEN, RED, TaskTag } from './parts';
import { LANE_COLOR, type Lane } from './timeline';

export type Order = Lane; // 'high' | 'medium' | 'low'
const ORDER: Record<Order, { title: string; prio: number }> = {
  high: { title: 'VIP order', prio: 3 },
  medium: { title: 'big order', prio: 2 },
  low: { title: 'staff meal', prio: 1 },
};
const COL_X: Record<Order, number> = { low: 80, medium: 600, high: 1120 };
const CARD_W = 400;
export const KITCHEN_W = 1600;
export const KITCHEN_H = 590;
export const KITCHEN_COMPACT_H = 356;

/** keyframed value: [t, v][] → the latest v at time t (steps) */
export const stepAt = <T,>(t: number, keys: [number, T][], start: T): T => keys.reduce((v, [at, x]) => (t >= at ? x : v), start);
/** progress 0..1 that grows while `cooking(t)` at `rate` per second, from `from` */
export const progressAt = (t: number, spans: [number, number, number][]) => spans.reduce((p, [a, b, rate]) => p + Math.max(0, Math.min(t, b) - a) * rate, 0);
/** an x that glides to each new target over 0.8 s */
export const glide = (t: number, keys: [number, number][], start: number) => {
  let x = start;
  let prev = start;
  for (const [at, v] of keys) {
    if (t < at) break;
    prev = x;
    x = v;
    const u = ease((t - at) / 0.8);
    if (u < 1) return prev + (v - prev) * u;
  }
  return x;
};

const Chef: React.FC<{ x: number; y: number; scale?: number; map?: number }> = ({ x, y, scale = 1, map = 0 }) => (
  <div style={{ position: 'absolute', left: x - 170, top: y, width: 340, textAlign: 'center' }}>
    <svg width={110 * scale} height={120 * scale} viewBox="0 0 100 110">
      {/* hat */}
      <path d="M 30 26 Q 22 6 40 8 Q 50 -4 60 8 Q 78 6 70 26 Z" fill="#fff" stroke="#ddd" strokeWidth={2} />
      <rect x={32} y={24} width={36} height={8} fill="#fff" stroke="#ddd" strokeWidth={2} />
      <circle cx={50} cy={46} r={14} fill={hexA(C.amber, 0.35)} stroke={C.amber} strokeWidth={3} />
      <path d="M 20 108 Q 20 66 50 66 Q 80 66 80 108 Z" fill={hexA('#ffffff', 0.85)} stroke="#ccc" strokeWidth={3} />
    </svg>
    <div style={{ ...mono(24, C.amber, { fontWeight: 800 }), whiteSpace: 'nowrap' }}>
      the chef
      {map > 0 && <span style={{ color: C.ink, opacity: map }}> = the CPU (core 0)</span>}
    </div>
  </div>
);

const Pan: React.FC<{ x: number; y: number; map?: number }> = ({ x, y, map = 0 }) => (
  <div style={{ position: 'absolute', left: x - 200, top: y, width: 400, textAlign: 'center' }}>
    <svg width={160} height={56} viewBox="0 0 160 56">
      <ellipse cx={62} cy={26} rx={56} ry={20} fill={hexA(C.cyan, 0.25)} stroke={C.cyan} strokeWidth={4} />
      <rect x={116} y={20} width={44} height={10} rx={5} fill={C.cyan} />
    </svg>
    <div style={{ ...mono(22, C.cyan, { fontWeight: 700 }), marginTop: 12, whiteSpace: 'nowrap' }}>
      the big pan
      {map > 0 && <span style={{ color: C.ink, opacity: map }}> = the lock</span>}
    </div>
  </div>
);

export type KitchenState = {
  show: Record<Order, number>;
  progress: Record<Order, number>;
  status: Record<Order, string>;
  waiting: Record<Order, boolean>;
  chefX: number; // centre x of the chef
  panX: number; // centre x of the pan
  sticker: number; // 0..1: the VIP sticker on the staff meal
  done: Record<Order, boolean>;
  /** what each part is in the program, 0..1 each */
  map?: Partial<Record<Order | 'chef' | 'pan', number>>;
};

export const col = (o: Order) => COL_X[o] + CARD_W / 2;

export const Kitchen: React.FC<{ s: KitchenState; compact?: boolean }> = ({ s, compact = false }) => {
  const cardY = compact ? 0 : 84;
  const cardH = compact ? 150 : 180;
  const panY = cardY + cardH + 14;
  const stoveY = panY + 56;
  const chefY = stoveY + (compact ? 52 : 62);
  const map = s.map ?? {};
  return (
    <div style={{ position: 'relative', width: KITCHEN_W, height: compact ? KITCHEN_COMPACT_H : KITCHEN_H }}>
      {(['low', 'medium', 'high'] as Order[]).map((o) => {
        const c = LANE_COLOR[o];
        const p = Math.min(1, s.progress[o]);
        const vip = o === 'low' && s.sticker > 0.5;
        const badge = vip ? LANE_COLOR.high : c;
        const m = map[o] ?? 0;
        return (
          <div key={o} style={{ position: 'absolute', left: COL_X[o], top: 0, width: CARD_W, opacity: s.show[o], transform: `translateY(${(1 - s.show[o]) * -30}px)` }}>
            {!compact && m > 0 && (
              <div style={{ position: 'absolute', left: 0, top: 0, opacity: m, transform: `translateY(${(1 - m) * 18}px)` }}>
                <TaskTag lane={o} w={CARD_W} h={64} size={30} label={`the ${o} task`} glow={m < 1 ? 1 : 0.35} />
                <div style={{ position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center', ...mono(24, C.muted, { fontWeight: 800 }) }}>=</div>
              </div>
            )}
            <div style={{ position: 'absolute', left: 0, right: 0, top: cardY, boxSizing: 'border-box', height: cardH, borderRadius: 18, border: `2.5px ${s.waiting[o] ? 'dashed' : 'solid'} ${hexA(c, 0.85)}`, background: s.waiting[o] ? `repeating-linear-gradient(135deg, ${hexA(c, 0.22)} 0 12px, ${hexA(c, 0.05)} 12px 24px)` : `linear-gradient(${hexA(c, 0.22)}, ${hexA(c, 0.06)})`, padding: compact ? '12px 20px' : '18px 22px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={mono(30, '#fff', { fontWeight: 800 })}>{ORDER[o].title}</span>
                <span style={{ ...mono(vip ? 30 : 26, vip ? '#fff' : badge, { fontWeight: 800 }), padding: '2px 13px', borderRadius: 999, border: `1.5px solid ${hexA(badge, vip ? 1 : 0.7)}`, background: vip ? hexA(badge, 0.85) : 'rgba(10,4,32,.6)', boxShadow: vip ? `0 0 22px ${hexA(badge, 0.9)}` : undefined }}>{vip ? 3 : ORDER[o].prio}</span>
              </div>
              <div style={{ marginTop: compact ? 16 : 24, height: 18, borderRadius: 9, background: 'rgba(255,255,255,.08)', overflow: 'hidden' }}>
                <div style={{ width: `${p * 100}%`, height: '100%', background: s.done[o] ? GREEN : c }} />
              </div>
              <div style={{ ...mono(23, s.waiting[o] ? RED : s.done[o] ? GREEN : C.ink, { fontWeight: 700 }), marginTop: compact ? 12 : 18, whiteSpace: 'nowrap' }}>{s.status[o]}</div>
              {o === 'low' && s.sticker > 0 && (
                <div style={{ position: 'absolute', left: CARD_W - 176, top: -60, width: 92, height: 92, borderRadius: '50%', background: LANE_COLOR.high, display: 'grid', placeItems: 'center', transform: `scale(${s.sticker}) rotate(-14deg)`, boxShadow: `0 0 26px ${hexA(LANE_COLOR.high, 0.85)}`, ...mono(30, '#fff', { fontWeight: 800 }) }}>VIP</div>
              )}
            </div>
          </div>
        );
      })}
      {/* the stove */}
      <div style={{ position: 'absolute', left: 40, right: 40, top: stoveY, height: 14, borderRadius: 7, background: 'rgba(255,255,255,.12)' }} />
      <Pan x={s.panX} y={panY} map={map.pan ?? 0} />
      <Chef x={s.chefX} y={chefY} scale={compact ? 0.72 : 1} map={map.chef ?? 0} />
    </div>
  );
};
