/**
 * FreeRTOS semaphores: the real-world pictures and the token box.
 *
 *   Restaurant  the kitchen (left), you at a table (right), the buzzer between: a binary
 *               semaphore is that buzzer (setup = kitchen, work = you)
 *   TokenBox    a semaphore as a box of tokens: give puts one in, take takes one out; an
 *               empty box makes take wait; a full box turns a give away (RED)
 *   TicketRail  order tickets on a rail: one per finished order (a counting semaphore)
 *   CarPark     two spaces, a gate, cars A–D: a counting semaphore that starts full
 *
 * Colours: the giver pink, the taker blue (as on the two sides), the semaphore / box cyan,
 * tokens amber (your data: "something happened"), a mutex's key cyan, lost RED.
 */
import React from 'react';
import { ease, mono } from '../../components/Explainer';
import { C, hexA } from '../../theme/palette';
import { clamp01, GREEN, Key, RED } from './parts';
import { TASK_COLOR } from './timeline';

const PINK = TASK_COLOR.setup;
const BLUE = TASK_COLOR.work;

/** a person: head + shoulders */
const Person: React.FC<{ color: string; size?: number }> = ({ color, size = 120 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx={50} cy={30} r={18} fill={hexA(color, 0.25)} stroke={color} strokeWidth={4} />
    <path d="M 18 92 Q 18 56 50 56 Q 82 56 82 92 Z" fill={hexA(color, 0.25)} stroke={color} strokeWidth={4} />
  </svg>
);

/** the buzzer: a round puck; `buzz` 0..1 lights it and draws rings */
export const Buzzer: React.FC<{ buzz: number; size?: number; t?: number }> = ({ buzz, size = 150, t = 0 }) => {
  const ring = (k: number) => {
    const u = ((t * 1.6 + k / 3) % 1) * buzz;
    return <circle key={k} cx={50} cy={50} r={30 + 20 * u} fill="none" stroke={C.cyan} strokeWidth={3} opacity={buzz * (1 - u)} />;
  };
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: 'visible' }}>
      {buzz > 0 && [0, 1, 2].map(ring)}
      <circle cx={50} cy={50} r={28} fill={buzz > 0 ? hexA(C.cyan, 0.35 + 0.4 * buzz) : 'rgba(10,4,32,.8)'} stroke={C.cyan} strokeWidth={4} />
      <circle cx={50} cy={50} r={10} fill={buzz > 0 ? '#fff' : hexA(C.cyan, 0.3)} />
    </svg>
  );
};

/** kitchen → buzzer → you. `buzz` 0..1; `sleep` you relax (z z); `map` 0..1 shows the mapping */
export const Restaurant: React.FC<{ t: number; buzz: number; sleep: number; map: number; show?: number; caption?: React.ReactNode }> = ({ t, buzz, sleep, map, show = 1, caption }) => (
  <div style={{ position: 'relative', width: 1500, height: 430, opacity: show }}>
    {/* kitchen */}
    <div style={{ position: 'absolute', left: 0, top: 60, width: 360, height: 250, borderRadius: 22, border: `2.5px solid ${hexA(PINK, 0.8)}`, background: `linear-gradient(${hexA(PINK, 0.18)}, ${hexA(PINK, 0.05)})` }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 22, textAlign: 'center', ...mono(30, PINK, { fontWeight: 800, letterSpacing: '.08em' }) }}>KITCHEN</div>
      <div style={{ position: 'absolute', left: 30, top: 80 }}>
        <Person color={PINK} size={110} />
      </div>
      {/* the counter */}
      <div style={{ position: 'absolute', left: 150, right: 24, top: 150, height: 22, borderRadius: 6, background: hexA(PINK, 0.5) }} />
      <div style={{ position: 'absolute', left: 170, top: 104, width: 64, height: 40, borderRadius: '0 0 32px 32px', background: hexA(C.amber, 0.8), opacity: buzz > 0 ? 1 : 0.25 }} />
      <div style={{ position: 'absolute', left: 150, right: 10, top: 186, textAlign: 'center', ...mono(20, C.ink), opacity: buzz > 0 ? 1 : 0.4 }}>{buzz > 0 ? 'food ready!' : 'cooking…'}</div>
    </div>
    {/* buzzer */}
    <div style={{ position: 'absolute', left: 750 - 75, top: 100 }}>
      <Buzzer buzz={buzz} t={t} />
    </div>
    <div style={{ position: 'absolute', left: 750 - 160, width: 320, top: 260, textAlign: 'center', ...mono(26, C.cyan, { fontWeight: 800 }) }}>BUZZER</div>
    <svg width={1500} height={60} style={{ position: 'absolute', left: 0, top: 145, overflow: 'visible' }}>
      <line x1={370} y1={30} x2={660} y2={30} stroke={hexA(PINK, 0.7)} strokeWidth={3} strokeDasharray="10 8" />
      <line x1={840} y1={30} x2={1130} y2={30} stroke={hexA(BLUE, 0.7)} strokeWidth={3} strokeDasharray="10 8" />
    </svg>
    <div style={{ position: 'absolute', left: 380, width: 280, top: 118, textAlign: 'center', ...mono(20, PINK, { fontWeight: 700 }) }}>makes it go off</div>
    <div style={{ position: 'absolute', left: 850, width: 280, top: 118, textAlign: 'center', ...mono(20, BLUE, { fontWeight: 700 }) }}>waits for it</div>
    {/* you, at a table */}
    <div style={{ position: 'absolute', left: 1140, top: 60, width: 360, height: 250, borderRadius: 22, border: `2.5px solid ${hexA(BLUE, 0.8)}`, background: `linear-gradient(${hexA(BLUE, 0.18)}, ${hexA(BLUE, 0.05)})` }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 22, textAlign: 'center', ...mono(30, BLUE, { fontWeight: 800, letterSpacing: '.08em' }) }}>YOU</div>
      <div style={{ position: 'absolute', left: 125, top: 80, opacity: 1 - 0.35 * sleep }}>
        <Person color={BLUE} size={110} />
      </div>
      <div style={{ position: 'absolute', left: 40, right: 40, top: 180, height: 18, borderRadius: 6, background: hexA(BLUE, 0.5) }} />
      <div style={{ position: 'absolute', right: 40, top: 76, ...mono(28, C.muted, { fontWeight: 700 }), opacity: sleep }}>z z</div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 206, textAlign: 'center', ...mono(20, C.ink) }}>{sleep > 0.5 ? 'relaxing, not asking' : buzz > 0 ? 'off to get it!' : ''}</div>
    </div>
    {/* the mapping */}
    {[
      { x: 180, text: 'setup', col: PINK },
      { x: 750, text: 'the semaphore', col: C.cyan },
      { x: 1320, text: 'work', col: BLUE },
    ].map((m) => (
      <div key={m.text} style={{ position: 'absolute', left: m.x - 160, width: 320, top: 330, textAlign: 'center', opacity: map, transform: `translateY(${(1 - map) * 14}px)` }}>
        <div style={mono(20, C.muted)}>in the program:</div>
        <div style={mono(32, m.col, { fontWeight: 800 })}>{m.text}</div>
      </div>
    ))}
    {caption && <div style={{ position: 'absolute', left: 0, right: 0, top: 0, textAlign: 'center' }}>{caption}</div>}
  </div>
);

// ── TokenBox ──────────────────────────────────────────────────────────────

/** an amber token (or the mutex's key) */
export const Token: React.FC<{ size?: number; keyToken?: boolean; color?: string }> = ({ size = 58, keyToken, color = C.amber }) =>
  keyToken ? (
    <div style={{ width: size, height: size, display: 'grid', placeItems: 'center' }}>
      <Key size={size} />
    </div>
  ) : (
    <div style={{ width: size, height: size, borderRadius: '50%', background: `radial-gradient(circle at 35% 35%, #ffe2a8, ${color} 60%, ${hexA(color, 0.6)})`, boxShadow: `0 0 18px ${hexA(color, 0.6)}` }} />
  );

/**
 * The box: `cap` places, `tokens` filled (keyToken: the mutex's key). `incoming` / `outgoing`
 * (0..1) fly one token in from the left / out to the right; `bounce` (0..1) a token hits the
 * full box and drops away RED.
 */
export const TokenBox: React.FC<{ cap: number; tokens: number; keyToken?: boolean; incoming?: number; outgoing?: number; bounce?: number; label?: React.ReactNode; sub?: React.ReactNode; show?: number; slot?: number }> = ({
  cap,
  tokens,
  keyToken,
  incoming = 0,
  outgoing = 0,
  bounce = 0,
  label,
  sub,
  show = 1,
  slot = 70,
}) => {
  const w = cap * (slot + 14) + 26;
  const tok = slot - 12;
  const fly = (u: number, from: number, to: number) => from + (to - from) * ease(u);
  return (
    <div style={{ position: 'relative', display: 'grid', justifyItems: 'center', gap: 12, opacity: show }}>
      {label && <div style={mono(26, C.ink, { fontWeight: 700 })}>{label}</div>}
      <div style={{ position: 'relative', width: w, height: slot + 26, borderRadius: 18, border: `3px solid ${bounce > 0 ? hexA(RED, 0.5 + 0.5 * bounce) : hexA(C.cyan, 0.8)}`, background: 'rgba(10,4,32,.75)', boxShadow: bounce > 0 ? `0 0 ${26 * bounce}px ${hexA(RED, 0.5 * bounce)}` : `0 0 22px ${hexA(C.cyan, 0.25)}` }}>
        {Array.from({ length: cap }, (_, i) => (
          <div key={i} style={{ position: 'absolute', left: 13 + i * (slot + 14), top: 13, width: slot, height: slot, borderRadius: 12, border: `2px dashed ${hexA(C.cyan, 0.3)}`, display: 'grid', placeItems: 'center' }}>
            {i < tokens && <Token size={tok} keyToken={keyToken} />}
          </div>
        ))}
        {incoming > 0 && incoming < 1 && (
          <div style={{ position: 'absolute', left: fly(incoming, -260, 13 + Math.min(tokens, cap - 1) * (slot + 14) + 6), top: 19, opacity: clamp01(incoming * 4) }}>
            <Token size={tok} keyToken={keyToken} />
          </div>
        )}
        {outgoing > 0 && outgoing < 1 && (
          <div style={{ position: 'absolute', left: fly(outgoing, 19, w + 200), top: 19, opacity: clamp01((1 - outgoing) * 4) }}>
            <Token size={tok} keyToken={keyToken} />
          </div>
        )}
        {bounce > 0 && (
          <div style={{ position: 'absolute', left: -90 + 40 * (1 - bounce), top: 19 + 120 * (1 - bounce) * (1 - bounce) - 10, opacity: bounce }}>
            <Token size={tok} color={RED} />
          </div>
        )}
      </div>
      {sub && <div style={{ ...mono(24, C.muted), textAlign: 'center', lineHeight: 1.45 }}>{sub}</div>}
    </div>
  );
};

// ── TicketRail ────────────────────────────────────────────────────────────

/** order tickets on a rail: `n` tickets hung (one per finished order), `taken` gone */
export const TicketRail: React.FC<{ n: number; taken: number; show?: number }> = ({ n, taken, show = 1 }) => (
  <div style={{ position: 'relative', width: 760, height: 270, opacity: show }}>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 30, height: 10, borderRadius: 5, background: hexA(C.cyan, 0.7) }} />
    <div style={{ position: 'absolute', left: 0, top: 0, ...mono(20, C.cyan, { fontWeight: 700, letterSpacing: '.1em' }) }}>THE TICKET RAIL</div>
    {Array.from({ length: 5 }, (_, i) => {
      const on = i < n && i >= taken;
      return (
        <div key={i} style={{ position: 'absolute', left: 30 + i * 145, top: 44, width: 118, height: 150, borderRadius: '4px 4px 10px 10px', background: on ? '#fff7e6' : 'transparent', border: on ? 'none' : `2px dashed ${hexA('#ffffff', 0.12)}`, boxShadow: on ? `0 6px 18px ${hexA(C.amber, 0.35)}` : undefined, transform: `rotate(${on ? (i % 2 ? 2 : -2) : 0}deg)` }}>
          {on && (
            <div style={{ padding: '14px 10px', ...mono(18, '#3a2a10', { fontWeight: 700 }), lineHeight: 1.5 }}>
              ORDER {i + 1}
              <div style={{ height: 3, background: '#d9c9a8', margin: '8px 0' }} />
              <div style={{ height: 3, background: '#d9c9a8', margin: '8px 0', width: '70%' }} />
              <div style={{ height: 3, background: '#d9c9a8', margin: '8px 0', width: '85%' }} />
            </div>
          )}
        </div>
      );
    })}
    <div style={{ position: 'absolute', left: 0, right: 0, top: 214, textAlign: 'center', ...mono(22, C.ink) }}>
      {n - taken} waiting · {taken} taken by the waiter
    </div>
  </div>
);

// ── CarPark ───────────────────────────────────────────────────────────────

export type Pt = { x: number; y: number };
/** a move along waypoints, from t0 to t1 (eased); before t0 the car sits at the first point */
export type Move = { t0: number; t1: number; path: Pt[] };
export type CarTrack = { name: string; color: string; moves: Move[]; start: Pt; show?: number };

const lerp = (a: Pt, b: Pt, u: number): Pt => ({ x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u });
/** position along a polyline at fraction u (by length) */
const along = (path: Pt[], u: number): Pt => {
  const segs = path.slice(1).map((p, i) => Math.hypot(p.x - path[i].x, p.y - path[i].y));
  const total = segs.reduce((a, b) => a + b, 0) || 1;
  let d = u * total;
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i]) return lerp(path[i], path[i + 1], segs[i] ? d / segs[i] : 1);
    d -= segs[i];
  }
  return path[path.length - 1];
};
export const carAt = (c: CarTrack, t: number): Pt => {
  let p = c.start;
  for (const m of c.moves) {
    if (t < m.t0) break;
    p = along(m.path, ease(Math.min(1, (t - m.t0) / (m.t1 - m.t0))));
  }
  return p;
};
/** is any car between the gate's two sides right now (the barrier lifts) */
const GATE_X = 600;

export const PARK = {
  queue: (i: number): Pt => ({ x: 430 - i * 150, y: 250 }),
  road: (x: number): Pt => ({ x, y: 250 }),
  bay: (i: number): Pt => ({ x: [760, 1000][i], y: 40 }),
  exit: { x: 1500, y: 250 } as Pt,
};
/** the paths: queue → bay, bay → off to the right */
export const enterPath = (from: Pt, bay: number): Pt[] => [from, PARK.road(GATE_X), PARK.road(PARK.bay(bay).x), PARK.bay(bay)];
export const leavePath = (bay: number): Pt[] => [PARK.bay(bay), { x: PARK.bay(bay).x + 60, y: 250 }, PARK.exit];

export const CarPark: React.FC<{ t: number; cars: CarTrack[]; free: number; show?: number }> = ({ t, cars, free, show = 1 }) => {
  const bayX = [760, 1000];
  const atGate = cars.some((c) => {
    const p = carAt(c, t);
    return (c.show ?? 1) > 0 && p.x > GATE_X - 170 && p.x < GATE_X + 60 && Math.abs(p.y - 250) < 5 && c.moves.some((m) => t >= m.t0 && t <= m.t1);
  });
  const lift = atGate ? 1 : 0;
  return (
    <div style={{ position: 'relative', width: 1400, height: 420, opacity: show, overflow: 'hidden' }}>
      {/* road */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 262, height: 120, background: 'rgba(255,255,255,.035)', borderTop: '2px dashed rgba(255,255,255,.12)', borderBottom: '2px dashed rgba(255,255,255,.12)' }} />
      {/* lot */}
      <div style={{ position: 'absolute', left: 700, top: 0, width: 560, height: 220, borderRadius: 18, border: `2.5px solid ${hexA(C.cyan, 0.6)}`, background: 'rgba(10,4,32,.6)' }} />
      {bayX.map((x, i) => (
        <div key={i} style={{ position: 'absolute', left: x - 10, top: 20, width: 180, height: 180, borderLeft: `3px solid ${hexA('#ffffff', 0.35)}`, borderRight: `3px solid ${hexA('#ffffff', 0.35)}` }}>
          <div style={{ position: 'absolute', bottom: 6, left: 0, right: 0, textAlign: 'center', ...mono(18, C.muted) }}>space {i + 1}</div>
        </div>
      ))}
      {/* gate */}
      <div style={{ position: 'absolute', left: GATE_X - 20, top: 230, width: 12, height: 80, borderRadius: 4, background: hexA(C.cyan, 0.8) }} />
      <div style={{ position: 'absolute', left: GATE_X - 8, top: 236, width: 150, height: 10, borderRadius: 5, background: lift ? GREEN : RED, transformOrigin: 'left center', transform: `rotate(${-75 * lift}deg)` }} />
      <div style={{ position: 'absolute', left: GATE_X - 90, top: 388, width: 140, textAlign: 'center', ...mono(18, C.muted) }}>gate</div>
      {/* sign */}
      <div style={{ position: 'absolute', left: 1280, top: 30, width: 110, padding: '10px 0', borderRadius: 12, border: `2px solid ${hexA(C.amber, 0.8)}`, textAlign: 'center', background: 'rgba(10,4,32,.8)' }}>
        <div style={mono(16, C.muted)}>FREE</div>
        <div style={mono(48, free > 0 ? GREEN : RED, { fontWeight: 800 })}>{free}</div>
      </div>
      {cars.map((c) => {
        const p = carAt(c, t);
        return (
          <div key={c.name} style={{ position: 'absolute', left: p.x, top: p.y, width: 150, height: 130, opacity: c.show ?? 1 }}>
            <div style={{ position: 'absolute', left: 10, top: 20, width: 130, height: 80, borderRadius: 20, background: `linear-gradient(${hexA(c.color, 0.9)}, ${hexA(c.color, 0.6)})`, border: `2px solid ${c.color}`, display: 'grid', placeItems: 'center', ...mono(34, '#fff', { fontWeight: 800 }) }}>{c.name.startsWith('_') ? '' : c.name}</div>
            <div style={{ position: 'absolute', left: 26, top: 92, width: 26, height: 26, borderRadius: '50%', background: '#222', border: '3px solid #555' }} />
            <div style={{ position: 'absolute', left: 98, top: 92, width: 26, height: 26, borderRadius: '50%', background: '#222', border: '3px solid #555' }} />
          </div>
        );
      })}
    </div>
  );
};
