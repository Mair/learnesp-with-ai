/**
 * 8 · PAYOFF — the two runs side by side while the line is said: on the left the flag run
 * (the high task waiting behind the medium one) → "priority inversion"; on the right the mutex
 * run (the low task at the borrowed priority) → "priority inheritance". Then the recap; next:
 * semaphores.
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { mono } from '../../components/Explainer';
import { Scene } from '../../components/Type';
import { C, FONT, GRAD_TEXT, hexA } from '../../theme/palette';
import { after, GREEN, Lanes, LANES_W, RED } from './parts';
import { FPS, PAYOFF as P, playMs, RUN_FLAG, RUN_MUTEX, sceneDur } from './timeline';

const SCALE = 0.575;
const W = LANES_W * SCALE;
const GAP = 30;
const X0 = (1920 - 2 * W - GAP) / 2;

const Mini: React.FC<{ x: number; title: string; color: string; show: number; children: React.ReactNode; name: string; nameP: number }> = ({ x, title, color, show, children, name, nameP }) => (
  <div style={{ position: 'absolute', left: x, top: 130, width: W, opacity: show, transform: `translateY(${(1 - show) * 20}px)` }}>
    <div style={{ ...mono(24, color, { fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase' }), marginBottom: 46 }}>{title}</div>
    <div style={{ height: 200 }}>
      <div style={{ transform: `scale(${SCALE})`, transformOrigin: 'top left', width: LANES_W }}>{children}</div>
    </div>
    <div style={{ ...GRAD_TEXT, fontSize: 70, fontWeight: 800, textAlign: 'center', opacity: nameP, transform: `scale(${0.92 + 0.08 * nameP})` }}>{name}</div>
  </div>
);

export const Payoff: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <Scene durationInFrames={Math.round(sceneDur('payoff') * FPS)}>
      <AbsoluteFill>
        <Mini x={X0} title={`a flag · the LED waited ${RUN_FLAG.waited} ms`} color={RED} show={after(t, P.left - 0.3)} name="priority inversion" nameP={after(t, P.word - 0.3, 0.5)}>
          <Lanes run={RUN_FLAG} play={playMs(t, P.flagPlay)} verdict={RED} bare />
        </Mini>
        <Mini x={X0 + W + GAP} title={`a mutex · the LED waited ${RUN_MUTEX.waited} ms`} color={GREEN} show={after(t, P.right - 0.3)} name="priority inheritance" nameP={after(t, P.word2 - 0.3, 0.5)}>
          <Lanes run={RUN_MUTEX} play={playMs(t, P.mutexPlay)} verdict={GREEN} bare />
        </Mini>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 620, display: 'grid', justifyContent: 'center', gap: 16 }}>
          {P.recap.map((r) => {
            const p = after(t, r.at, 0.5);
            return (
              <div key={r.k} style={{ display: 'grid', gridTemplateColumns: '560px 60px 900px', alignItems: 'center', fontSize: 36, opacity: p, transform: `translateX(${(1 - p) * -24}px)` }}>
                <span style={{ fontFamily: FONT.mono, color: C.cyan, textAlign: 'right' }}>{r.k}</span>
                <span style={{ color: C.muted, textAlign: 'center' }}>→</span>
                <span style={{ color: C.ink, textShadow: `0 0 18px ${hexA(C.amber, 0.35)}` }}>{r.v}</span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </Scene>
  );
};
