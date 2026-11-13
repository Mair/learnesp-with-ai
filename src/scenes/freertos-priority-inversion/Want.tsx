/**
 * 1 · WANT — "Let's say you want a warning LED that comes on the moment it's needed…": the
 * high task (3) reads a buffer it shares with the low task (1) behind a lock, then switches
 * the LED on. The low task holds the lock 50 ms at a time, so the LED should wait 50 ms at
 * most. (An illustration: no log. The medium task comes in with the kitchen.)
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { mono } from '../../components/Explainer';
import { Led } from '../../components/Gadgets';
import { C, hexA } from '../../theme/palette';
import { after, BufferBox, rise, Shell, TaskTag } from './parts';
import { FPS, LANE_COLOR, LOCKED_MS, sceneDur, WANT as S } from './timeline';

const CHIP_X = 190;
const CHIP_W = 330;
const CHIP_H = 80;
const HIGH_Y = 240;
const LOW_Y = 640;
const BUF_X = 990;
const BUF_Y = 440;
const BUF_W = 380;
const BUF_H = 140;
const LED_X = 1560; // the LED's centre

/** an elbow line from a chip's right edge to the buffer's left edge, drawn as `p` goes 0 → 1 */
const Elbow: React.FC<{ y0: number; y1: number; color: string; p: number }> = ({ y0, y1, color, p }) => {
  const x0 = CHIP_X + CHIP_W + 8;
  const xm = 610;
  const x1 = BUF_X - 10;
  const len = xm - x0 + Math.abs(y1 - y0) + (x1 - xm);
  return (
    <g opacity={Math.min(1, p * 3)}>
      <path d={`M ${x0} ${y0} H ${xm} V ${y1} H ${x1}`} fill="none" stroke={hexA(color, 0.85)} strokeWidth={4} strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
      {p > 0.97 && <path d={`M ${x1 - 16} ${y1 - 11} L ${x1} ${y1} L ${x1 - 16} ${y1 + 11}`} fill="none" stroke={color} strokeWidth={4} />}
    </g>
  );
};

export const Want: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const ledIn = after(t, S.led - 0.3);
  const flash = t >= S.moment && t < S.moment + 0.9 ? 1 : 0;
  const toLed = after(t, S.switches - 0.2, 0.6);
  const reads = after(t, S.reads, 0.7);
  const lowIn = after(t, S.low - 0.3);
  const lowLink = after(t, S.low + 0.2, 0.7);
  const lock = after(t, S.lock - 0.1);
  const fifty = after(t, S.fifty - 0.2);
  const expect = after(t, S.never - 0.2);
  const question = after(t, S.true - 0.2);
  return (
    <Shell frames={Math.round(sceneDur('want') * FPS)} kicker="Let's say you want…" captions={S.captions} t={t}>
      <svg width={1920} height={1080} style={{ position: 'absolute', left: 0, top: 0 }}>
        {/* high → LED */}
        <g opacity={toLed}>
          <line x1={CHIP_X + CHIP_W + 8} y1={HIGH_Y + 22} x2={CHIP_X + CHIP_W + 8 + (LED_X - 110 - CHIP_X - CHIP_W - 8) * toLed} y2={HIGH_Y + 22} stroke={hexA(C.amber, 0.85)} strokeWidth={4} strokeDasharray="12 9" />
          {toLed > 0.97 && <path d={`M ${LED_X - 126} ${HIGH_Y + 11} L ${LED_X - 110} ${HIGH_Y + 22} L ${LED_X - 126} ${HIGH_Y + 33}`} fill="none" stroke={C.amber} strokeWidth={4} />}
        </g>
        <Elbow y0={HIGH_Y + 58} y1={BUF_Y + 42} color={LANE_COLOR.high} p={reads} />
        <Elbow y0={LOW_Y + 40} y1={BUF_Y + BUF_H - 42} color={LANE_COLOR.low} p={lowLink} />
      </svg>
      {/* the LED */}
      <div style={{ position: 'absolute', left: LED_X - 100, top: HIGH_Y - 78, width: 200, display: 'grid', justifyItems: 'center', ...rise(ledIn) }}>
        <Led brightness={flash} size={200} />
        <div style={{ ...mono(26, C.amber, { fontWeight: 800 }), marginTop: -14, whiteSpace: 'nowrap' }}>warning LED</div>
        <div style={{ ...mono(21, C.pink, { fontWeight: 700 }), marginTop: 8, padding: '3px 14px', borderRadius: 999, border: `1px solid ${hexA(C.pink, 0.6)}`, background: hexA(C.pink, 0.1) }}>GPIO 2</div>
      </div>
      <div style={{ position: 'absolute', left: CHIP_X + CHIP_W + 40, width: LED_X - 150 - CHIP_X - CHIP_W - 40, top: HIGH_Y - 22, textAlign: 'center', ...mono(25, C.amber, { fontWeight: 700 }), opacity: toLed }}>2 · then switches the LED on</div>
      {/* the tasks */}
      <div style={{ position: 'absolute', left: CHIP_X, top: HIGH_Y, ...rise(after(t, S.task - 0.3)) }}>
        <TaskTag lane="high" w={CHIP_W} h={CHIP_H} size={32} label="the high task" glow={t >= S.three && t < S.three + 1.2 ? 1 : 0} />
        <div style={{ ...mono(24, LANE_COLOR.high), marginTop: 12, textAlign: 'center' }}>must react quickly</div>
      </div>
      <div style={{ position: 'absolute', left: CHIP_X, top: LOW_Y, ...rise(lowIn) }}>
        <TaskTag lane="low" w={CHIP_W} h={CHIP_H} size={32} label="the low task" />
        <div style={{ ...mono(24, '#8fb6ff'), marginTop: 12, textAlign: 'center' }}>slow, not urgent</div>
      </div>
      <div style={{ position: 'absolute', left: 640, top: BUF_Y + 42 - 44, whiteSpace: 'nowrap', ...mono(25, LANE_COLOR.high, { fontWeight: 700 }), opacity: reads }}>1 · reads the buffer</div>
      <div style={{ position: 'absolute', left: 640, top: BUF_Y + BUF_H - 42 + 12, whiteSpace: 'nowrap', ...mono(25, '#8fb6ff', { fontWeight: 700 }), opacity: lowLink }}>writes the buffer</div>
      <div style={{ position: 'absolute', left: 640, top: LOW_Y + 22, whiteSpace: 'nowrap', ...mono(25, '#8fb6ff', { fontWeight: 700 }), ...rise(fifty) }}>
        holds the lock for <span style={{ color: C.amber }}>{LOCKED_MS} ms</span>
      </div>
      {/* the buffer and its lock */}
      <div style={{ position: 'absolute', left: BUF_X, top: BUF_Y, ...rise(after(t, S.reads - 0.2)) }}>
        <BufferBox lock={lock} w={BUF_W} h={BUF_H} />
        <div style={{ position: 'absolute', left: -60, right: -60, top: BUF_H + 14, textAlign: 'center', ...mono(23, C.cyan), opacity: after(t, S.only - 0.2) }}>one task at a time</div>
      </div>
      {/* what you'd expect */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 778, textAlign: 'center', ...rise(expect) }}>
        <div style={{ fontSize: 40, fontWeight: 700, color: C.ink, lineHeight: 1.2 }}>
          the LED should wait <span style={{ ...mono(46, C.amber, { fontWeight: 800 }) }}>{LOCKED_MS} ms</span> at most
        </div>
        <div style={{ fontSize: 34, color: C.muted, marginTop: 6, opacity: question }}>is that true?</div>
      </div>
    </Shell>
  );
};
