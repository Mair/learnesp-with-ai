/**
 * 2 · THE ANSWER — a garage calls you back; the same idea in code (the Core skills intro's
 * picture: your function flies into the button code, which runs it on a long press); the name.
 *   garage   you leave your number → the car gets fixed → the garage calls the number
 *   hand     the garage, mapped (small, left) · your function handed to the button code (right)
 *   name     callback: the other code calls you back
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C, GRAD_TEXT, hexA } from '../../theme/palette';
import { after, clamp01, Def, fadeUp, Garage, GREEN, LedGlyph, mono, Person, Phone, Slip, smooth, TactSwitch, Wide, WW } from './parts';
import { ANSWER as A, FPS, sceneDur } from './timeline';

export const Answer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const V = A.views;
  return (
    <Wide
      t={t}
      frames={Math.round(sceneDur('answer') * FPS)}
      kicker="The answer · a callback"
      views={[
        { at: V.garage, component: GarageView, label: 'think of a garage', accent: C.cyan },
        { at: V.hand, component: HandView, label: 'the same idea, in code', accent: C.amber },
        { at: V.name, component: NameView, label: 'the name', accent: C.amber },
      ]}
      captions={A.captions}
    />
  );
};

const GarageView: React.FC<{ t: number }> = ({ t }) => {
  const g = A.garage;
  const slip = smooth(clamp01((t - g.number) / 1.0));
  const sx = 330 + (1020 - 330) * slip;
  const sy = 420 - 160 * Math.sin(Math.PI * slip);
  const fixed = clamp01((t - g.back) / Math.max(0.5, g.ready - g.back));
  const ready = t >= g.ready ? 1 : 0;
  const call = clamp01((t - g.calls) / 0.8);
  const ring = t >= g.calls + 0.8 ? 1 : 0;
  return (
    <svg width={WW} height={730}>
      <Person x={260} y={560} label="you" s={1.3} />
      <Phone x={380} y={420} ring={ring} t={t} s={1.1} />
      <Garage x={980} y={560} fixed={fixed} ready={ready} />
      {/* the garage's desk phone */}
      <Phone x={1460} y={500} ring={0} t={t} s={0.9} />
      {/* the slip with your number: flies to the garage and stays on its desk */}
      {t >= g.number && <Slip x={sx} y={sy} text="your number: 555 0142" w={300} />}
      <g opacity={after(t, g.back, 0.4)}>
        <rect x={60} y={95} width={560} height={86} rx={20} fill={hexA(C.amber, 0.12)} stroke={C.amber} strokeWidth={2} />
        <text x={340} y={149} textAnchor="middle" style={mono(26, C.ink)}>
          "call me back when it's ready"
        </text>
      </g>
      <g opacity={after(t, g.know, 0.4)}>
        <text x={1190} y={700} textAnchor="middle" style={mono(24, C.muted)}>
          what you do next: not the garage's business
        </text>
      </g>
      {/* the call: a dotted line from the garage's phone to yours */}
      {call > 0 && (
        <g>
          {/* over the garage's roof, not through it */}
          <path d="M 1470 440 C 1600 100, 800 -60, 430 380" fill="none" stroke={GREEN} strokeWidth={4} pathLength={1} strokeDasharray={`${call} 1`} />
          <text x={1080} y={80} textAnchor="middle" opacity={call} style={mono(26, GREEN, { fontWeight: 700 })}>
            it calls the number
          </text>
        </g>
      )}
    </svg>
  );
};

/** the button code box (the intro's picture), in HandView's coordinates */
const OX = 1040;
const OY = 110;

const HandView: React.FC<{ t: number }> = ({ t }) => {
  const h = A.hand;
  const fnIn = after(t, h.fn - 0.3, 0.4);
  const hand = smooth(clamp01((t - h.over) / 1.0));
  const cx = 600 + (OX + 40 - 600) * hand;
  const cy = 300 + (OY + 100 - 300) * hand - 130 * Math.sin(Math.PI * hand);
  const pressOn = t >= h.happens && t < h.runs + 0.7;
  const hold = t >= h.happens ? clamp01((t - h.happens) / Math.max(0.3, h.runs - h.happens)) : 0;
  const runs = t >= h.runs;
  const blink = runs && t < h.runs + 0.4 ? 1 : 0;
  const carries = after(t, h.carries, 0.4);
  const map = [
    { k: 'you', v: 'your function', at: h.fn },
    { k: 'the garage', v: 'the button code', at: h.over },
    { k: 'the car is ready', v: 'a long press', at: h.happens },
  ];
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* the example, kept small on the left, with its mapping */}
      <svg width={520} height={300} style={{ position: 'absolute', left: 0, top: 10 }}>
        <g transform="scale(0.42)">
          <Person x={180} y={600} s={1.3} />
          <Garage x={420} y={600} fixed={1} ready={1} />
        </g>
      </svg>
      <div style={{ position: 'absolute', left: 10, top: 330, width: 520, display: 'grid', gap: 16 }}>
        {map.map((m) => (
          <div key={m.k} style={{ ...fadeUp(after(t, m.at, 0.4), 10), fontSize: 26, color: C.ink }}>
            <span style={{ color: C.muted }}>{m.k}</span> <span style={{ color: C.muted }}>→</span> <b style={{ color: m.k === 'the garage' ? C.cyan : C.amber }}>{m.v}</b>
          </div>
        ))}
      </div>
      {/* the other code */}
      <div style={{ position: 'absolute', left: OX, top: OY, width: 600, height: 470, boxSizing: 'border-box', borderRadius: 20, border: `2px solid ${hexA(C.cyan, 0.7)}`, background: hexA(C.cyan, 0.06), padding: '18px 24px', opacity: fnIn }}>
        <div style={mono(28, C.cyan, { fontWeight: 700 })}>other code · the button code</div>
        <div style={{ position: 'absolute', left: 40, top: 100, width: 340, height: 120, borderRadius: 14, border: `2px dashed ${hexA(C.muted, 0.6)}` }} />
        <div style={{ position: 'absolute', left: 44, top: 236, ...mono(20, C.muted) }}>runs it when something happens</div>
        <svg width={180} height={180} viewBox="-90 -90 180 180" style={{ position: 'absolute', right: 16, top: 70 }}>
          <TactSwitch x={0} y={0} press={pressOn ? 1 : 0} size={90} />
          {hold > 0 && <circle cx={0} cy={0} r={68} fill="none" stroke={hold >= 1 ? GREEN : C.amber} strokeWidth={6} pathLength={1} strokeDasharray={`${hold} 1`} transform="rotate(-90)" />}
        </svg>
        <svg width={160} height={150} style={{ position: 'absolute', left: 60, top: 290 }}>
          <LedGlyph x={80} y={60} on={blink} r={34} />
        </svg>
        <div style={{ position: 'absolute', left: 230, top: 330, width: 340, ...fadeUp(carries, 10), ...mono(22, GREEN, { fontWeight: 700 }) }}>↻ then carries on watching the button</div>
      </div>
      {/* your function */}
      <div
        style={{
          position: 'absolute',
          left: cx,
          top: cy,
          width: 340,
          height: 120,
          boxSizing: 'border-box',
          borderRadius: 14,
          padding: '14px 20px',
          background: hexA(C.amber, runs ? 0.3 : 0.14),
          border: `2px solid ${C.amber}`,
          boxShadow: runs ? `0 0 40px ${hexA(C.amber, 0.5)}` : 'none',
          opacity: fnIn,
        }}
      >
        <div style={mono(28, C.amber, { fontWeight: 800 })}>your function</div>
        <div style={{ fontSize: 24, color: C.ink, marginTop: 4 }}>{runs ? '▶ runs: blinks the LED' : 'blinks the LED'}</div>
      </div>
    </div>
  );
};

const NameView: React.FC<{ t: number }> = ({ t }) => {
  const n = A.name;
  const hit = after(t, n.callback, 0.5);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', alignContent: 'center', gap: 36 }}>
      <div style={{ ...GRAD_TEXT, fontSize: 150, fontWeight: 800, opacity: hit, transform: `scale(${0.92 + 0.08 * hit})` }}>callback</div>
      <div style={{ ...fadeUp(after(t, n.back, 0.4)), fontSize: 38, color: C.ink }}>
        the other code <b style={{ color: C.amber }}>calls you back</b>
      </div>
      <div style={{ maxWidth: 1300 }}>
        <Def term="callback" def="a function of yours, handed over, so other code can run it when something happens" p={after(t, n.def, 0.4)} size={32} color={C.amber} />
      </div>
    </div>
  );
};
