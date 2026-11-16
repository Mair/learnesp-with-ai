/**
 * PROTOTYPE: a task with a body, drawn in code (no designer, no Rive file).
 *
 * One small robot per task, in the task's colour. Its state is what the timeline says, and every
 * movement is a pure function of the time `t` (seconds), so it renders the same on every run:
 *
 *   asleep   eyes shut, slumped, breathing slowly, "z z z" drifting up, colours dimmed
 *   working  eyes open, bobbing, arms pumping, antenna lit, sparks
 *   waiting  eyes open and glancing sideways, one foot tapping, a "…" above its head
 *   idle     eyes open, standing still (done, or nothing to do), blinks now and then
 */
import React from 'react';
import { hexA } from '../../theme/palette';

export type BotState = 'asleep' | 'working' | 'waiting' | 'idle';

export const TaskBot: React.FC<{ color: string; state: BotState; t: number; size?: number; holding?: React.ReactNode }> = ({ color, state, t, size = 220, holding }) => {
  const asleep = state === 'asleep';
  const working = state === 'working';
  const waiting = state === 'waiting';
  // body: bob while working, breathe while asleep
  const bob = working ? Math.sin(t * 9) * 5 : 0;
  const breathe = asleep ? 1 + Math.sin(t * 1.6) * 0.025 : 1;
  const slump = asleep ? 8 : 0;
  const tilt = asleep ? -5 : waiting ? Math.sin(t * 1.3) * 2 : 0;
  // eyes: shut when asleep; a blink every ~3.1 s otherwise; a sideways glance while waiting
  const blink = !asleep && (t % 3.1) < 0.12;
  const glance = waiting ? Math.sin(t * 1.3) * 5 : 0;
  // arms and feet
  const arm = working ? Math.sin(t * 9) * 32 : asleep ? 12 : 0;
  const tap = waiting ? Math.max(0, Math.sin(t * 7)) * 8 : 0;
  const lit = working ? 0.6 + 0.4 * Math.sin(t * 12) : 0;
  const dim = asleep ? 0.55 : 1;
  const eye = (x: number) =>
    asleep || blink ? (
      <path d={`M ${x - 9} 58 Q ${x} ${asleep ? 65 : 60} ${x + 9} 58`} fill="none" stroke="#dff6ff" strokeWidth={3.5} strokeLinecap="round" />
    ) : (
      <g>
        <circle cx={x + glance} cy={57} r={working ? 9 : 8} fill="#eafcff" />
        <circle cx={x + glance * 1.3} cy={57} r={3.4} fill="#150a33" />
      </g>
    );
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" style={{ overflow: 'visible' }}>
      <defs>
        <linearGradient id={`bot-${color.slice(1)}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity={0.95 * dim} />
          <stop offset="1" stopColor={color} stopOpacity={0.55 * dim} />
        </linearGradient>
      </defs>
      {/* shadow */}
      <ellipse cx={100} cy={186} rx={52 - bob} ry={8} fill="rgba(0,0,0,.45)" />
      {/* feet */}
      <rect x={66} y={166 - tap} width={26} height={16} rx={7} fill={hexA(color, 0.75 * dim)} />
      <rect x={108} y={166} width={26} height={16} rx={7} fill={hexA(color, 0.75 * dim)} />
      <g transform={`translate(0 ${bob + slump}) rotate(${tilt} 100 170) scale(1 ${breathe})`} style={{ transformOrigin: '100px 170px' }}>
        {/* arms */}
        <g transform={`rotate(${arm} 48 108)`}>
          <rect x={30} y={102} width={24} height={46} rx={11} fill={hexA(color, 0.8 * dim)} />
        </g>
        <g transform={`rotate(${-arm} 152 108)`}>
          <rect x={146} y={102} width={24} height={46} rx={11} fill={hexA(color, 0.8 * dim)} />
          {holding && <g transform="translate(158 150)">{holding}</g>}
        </g>
        {/* antenna */}
        <line x1={100} y1={30} x2={100} y2={12} stroke={hexA(color, dim)} strokeWidth={4} strokeLinecap="round" />
        <circle cx={100} cy={9} r={7} fill={working ? '#fff7d6' : hexA(color, 0.7 * dim)} style={{ filter: working ? `drop-shadow(0 0 ${6 + 10 * lit}px ${color})` : undefined }} />
        {/* body */}
        <rect x={46} y={30} width={108} height={136} rx={26} fill={`url(#bot-${color.slice(1)})`} stroke={hexA(color, dim)} strokeWidth={3} style={{ filter: working ? `drop-shadow(0 0 14px ${hexA(color, 0.7)})` : undefined }} />
        {/* visor and eyes */}
        <rect x={60} y={40} width={80} height={36} rx={16} fill="#150a33" stroke="rgba(255,255,255,.18)" strokeWidth={1.5} />
        {eye(84)}
        {eye(116)}
        {/* mouth: a small status light */}
        <rect x={86} y={90} width={28} height={7} rx={3.5} fill={working ? '#7dffb0' : waiting ? '#ffb02e' : 'rgba(255,255,255,.3)'} opacity={asleep ? 0.4 : 1} />
        {/* chest panel */}
        <rect x={72} y={110} width={56} height={36} rx={9} fill="rgba(10,4,32,.5)" stroke="rgba(255,255,255,.14)" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={80 + i * 15} y={132 - (working ? 6 + 8 * Math.abs(Math.sin(t * 8 + i * 1.3)) : 3)} width={9} height={working ? 6 + 8 * Math.abs(Math.sin(t * 8 + i * 1.3)) : 3} rx={2} fill={working ? '#7dffb0' : 'rgba(255,255,255,.35)'} />
        ))}
      </g>
      {/* asleep: z z z drifting up */}
      {asleep &&
        [0, 1, 2].map((i) => {
          const u = (t * 0.45 + i / 3) % 1;
          return (
            <text key={i} x={150 + u * 26} y={36 - u * 44} fontFamily="JetBrains Mono, monospace" fontWeight={800} fontSize={16 + u * 14} fill="#cfd6ff" opacity={Math.sin(u * Math.PI) * 0.9}>
              z
            </text>
          );
        })}
      {/* waiting: … */}
      {waiting &&
        [0, 1, 2].map((i) => (
          <circle key={i} cx={148 + i * 13} cy={14} r={4.5} fill="#ffb02e" opacity={0.35 + 0.65 * Math.max(0, Math.sin(t * 5 - i * 0.9))} />
        ))}
      {/* working: sparks */}
      {working &&
        [0, 1, 2, 3].map((i) => {
          const u = (t * 1.8 + i / 4) % 1;
          const a = (i * 2.1 + 0.6) % 6.28;
          return <circle key={i} cx={100 + Math.cos(a) * (70 + u * 26)} cy={86 + Math.sin(a) * (62 + u * 22)} r={3.2 * (1 - u)} fill="#fff7d6" opacity={1 - u} />;
        })}
    </svg>
  );
};
