/**
 * The letterbox gadget, shared by the course trailer and the setup intro: the letterbox on its
 * post (front view), the phone that gets the notification, the gate it stands by, and the reed
 * switch close up.
 */
import React from 'react';
import { C, FONT, hexA } from '../../theme/palette';
import { clamp01, ease } from './kit';

export const LED_RED = '#ff4b3a';
const lerp = (a: number, b: number, u: number) => a + (b - a) * clamp01(u);

/**
 * A wall-style letterbox on a post, front view: an arched steel body, a slot with a hinged flap,
 * a brass nameplate, a door with a lock, and a small LED. `letter` 0..1 posts an envelope through
 * the slot (the flap tips in as it passes); `led` 0..1 lights the LED.
 */
export const LetterboxFront: React.FC<{ letter: number; led: number }> = ({ letter, led }) => {
  const toSlot = ease(clamp01(letter / 0.55));
  const into = ease(clamp01((letter - 0.55) / 0.45));
  const tip = Math.sin(Math.PI * clamp01((letter - 0.5) / 0.5));
  const ex = lerp(520, 180, toSlot);
  const ey = lerp(-170, 112 - 46, toSlot);
  return (
    <g>
      <defs>
        <linearGradient id="lbBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1d3f35" />
          <stop offset="0.35" stopColor="#2f6553" />
          <stop offset="0.6" stopColor="#285847" />
          <stop offset="1" stopColor="#173329" />
        </linearGradient>
        <linearGradient id="lbFlap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9dde4" />
          <stop offset="1" stopColor="#8e95a2" />
        </linearGradient>
        <linearGradient id="lbBrass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0d48a" />
          <stop offset="1" stopColor="#a8823a" />
        </linearGradient>
        <linearGradient id="lbPost" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4a3424" />
          <stop offset="0.5" stopColor="#6e4f36" />
          <stop offset="1" stopColor="#3e2b1e" />
        </linearGradient>
        <clipPath id="lbSlot">
          <rect x={-400} y={-400} width={1200} height={400 + 112} />
        </clipPath>
      </defs>
      <ellipse cx={180} cy={640} rx={150} ry={16} fill="rgba(0,0,0,.45)" />
      <rect x={150} y={290} width={60} height={350} fill="url(#lbPost)" />
      <path d="M 0 300 V 95 Q 0 0 180 0 Q 360 0 360 95 V 300 Z" fill="url(#lbBody)" stroke="#0f241d" strokeWidth={4} />
      <path d="M 18 290 V 98 Q 18 18 180 18" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth={4} />
      <rect x={-8} y={290} width={376} height={18} rx={4} fill="#173329" />
      {/* nameplate */}
      <rect x={125} y={52} width={110} height={30} rx={5} fill="url(#lbBrass)" />
      <text x={180} y={74} textAnchor="middle" style={{ fontFamily: FONT.sans, fontSize: 19, fontWeight: 800, letterSpacing: '.18em', fill: '#4a3410' }}>
        POST
      </text>
      {/* slot + flap */}
      <rect x={76} y={108} width={208} height={40} rx={6} fill="#07070b" stroke="#0f241d" strokeWidth={3} />
      <rect x={82} y={112} width={196} height={32 * (1 - 0.75 * tip)} rx={3} fill="url(#lbFlap)" opacity={1 - 0.3 * tip} />
      <circle cx={92} cy={113} r={3} fill="#5a606b" />
      <circle cx={268} cy={113} r={3} fill="#5a606b" />
      {/* door + lock */}
      <rect x={70} y={172} width={220} height={104} rx={8} fill="none" stroke="rgba(0,0,0,.35)" strokeWidth={3} />
      <rect x={72} y={174} width={216} height={100} rx={7} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth={2} />
      <circle cx={258} cy={224} r={12} fill="url(#lbBrass)" />
      <rect x={256} y={218} width={4} height={12} rx={2} fill="#4a3410" />
      {/* LED */}
      <g transform="translate(318 128)">
        <circle r={60 * Math.max(led, 0.001)} fill={LED_RED} opacity={0.35 * led} style={{ filter: 'blur(12px)' }} />
        <circle r={14} fill="#1a1a1f" />
        <circle r={10} fill={led > 0.05 ? '#ff8a7a' : '#5a1a24'} stroke={LED_RED} strokeWidth={2} style={led > 0.05 ? { filter: `drop-shadow(0 0 ${14 * led}px ${LED_RED})` } : undefined} />
      </g>
      {/* the envelope: flies to the slot, then slides in (clipped at the slot's lower edge) */}
      {letter > 0.01 && into < 0.999 && (
        <g clipPath={into > 0 ? 'url(#lbSlot)' : undefined}>
          <g transform={`translate(${ex} ${ey + 100 * into}) rotate(${lerp(-18, 0, toSlot)}) scale(${lerp(1.15, 0.92, toSlot)})`}>
            <rect x={-80} y={-50} width={160} height={100} rx={4} fill="#f4efe1" stroke="#cfc6b0" strokeWidth={2} />
            <path d="M -80 -50 L 0 8 L 80 -50" fill="none" stroke="#b9b09a" strokeWidth={2.5} />
            <rect x={44} y={-38} width={24} height={28} rx={2} fill={hexA(C.magenta, 0.7)} />
          </g>
        </g>
      )}
    </g>
  );
};

/** a phone with a notification that slides down at `ping` (0..1) and buzzes */
export const Phone: React.FC<{ ping: number; t: number; t0: number }> = ({ ping, t, t0 }) => {
  const buzz = t > t0 && t < t0 + 0.7 ? Math.sin((t - t0) * 70) * 3 * (1 - (t - t0) / 0.7) : 0;
  return (
    <div style={{ position: 'relative', width: 250, height: 500, borderRadius: 40, background: '#0d0b14', border: '3px solid #3a3550', boxShadow: '0 30px 80px rgba(0,0,0,.6)', transform: `rotate(${buzz}deg)` }}>
      <div style={{ position: 'absolute', inset: 12, borderRadius: 30, background: 'linear-gradient(170deg, #241a4a, #0b0818)', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 10, left: '50%', transform: 'translateX(-50%)', width: 70, height: 18, borderRadius: 9, background: '#000' }} />
        <div style={{ position: 'absolute', top: 60, width: '100%', textAlign: 'center', fontFamily: FONT.sans, fontSize: 52, fontWeight: 300, color: hexA(C.ink, 0.85) }}>7:42</div>
        <div
          style={{
            position: 'absolute',
            left: 10,
            right: 10,
            top: 150 - 40 * (1 - ping),
            opacity: ping,
            borderRadius: 16,
            padding: '12px 14px',
            background: 'rgba(255,255,255,.14)',
            display: 'flex',
            gap: 10,
            alignItems: 'center',
          }}
        >
          <svg width={34} height={26} viewBox="0 0 34 26">
            <rect x={1} y={1} width={32} height={24} rx={3} fill="#f4efe1" />
            <path d="M 1 1 L 17 14 L 33 1" fill="none" stroke="#b9b09a" strokeWidth={2} />
          </svg>
          <div style={{ display: 'grid', gap: 2 }}>
            <span style={{ fontFamily: FONT.sans, fontSize: 15, fontWeight: 700, color: C.ink }}>Letterbox</span>
            <span style={{ fontFamily: FONT.sans, fontSize: 14, color: hexA(C.ink, 0.8) }}>A letter just arrived</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/** a reed switch, close up: two metal reeds in a glass tube; `closed` 0..1 brings their tips together */
export const ReedSwitch: React.FC<{ closed: number; s?: number }> = ({ closed, s = 1 }) => {
  const gap = 10 * (1 - closed);
  return (
    <g transform={`scale(${s})`}>
      <path d="M -330 0 H -205" stroke="#c9a96a" strokeWidth={7} strokeLinecap="round" />
      <path d="M 205 0 H 330" stroke="#c9a96a" strokeWidth={7} strokeLinecap="round" />
      <rect x={-215} y={-42} width={430} height={84} rx={42} fill="rgba(191,232,255,.10)" stroke="rgba(191,232,255,.75)" strokeWidth={3} />
      <path d="M -190 -24 H 170" stroke="rgba(255,255,255,.35)" strokeWidth={4} strokeLinecap="round" />
      <path d={`M -205 0 H -60 L 26 ${-gap}`} stroke="#d8c08a" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M 205 0 H 60 L -26 ${gap}`} stroke="#d8c08a" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

/** a simple gate and fence, and the letterbox on a post */
export const Gate: React.FC = () => (
  <g stroke={hexA(C.muted, 0.55)} strokeWidth={6} fill="none" strokeLinecap="round">
    <path d="M 0 0 H 520" stroke={hexA(C.muted, 0.35)} />
    {[20, 80, 140].map((x) => (
      <path key={x} d={`M ${x} 0 V -170`} />
    ))}
    <path d="M 0 -60 H 160 M 0 -130 H 160" />
    {/* the gate */}
    <rect x={190} y={-190} width={170} height={190} rx={6} />
    <path d="M 190 -190 L 360 0 M 225 -190 V 0 M 260 -190 V 0 M 295 -190 V 0 M 330 -190 V 0" stroke={hexA(C.muted, 0.35)} />
    {[400, 460].map((x) => (
      <path key={x} d={`M ${x} 0 V -170`} />
    ))}
    <path d="M 380 -60 H 520 M 380 -130 H 520" />
  </g>
);
