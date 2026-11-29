/**
 * 12 · PAYOFF — "So, a setting is a choice that's built into your program. You pick it in menuconfig,
 * it's saved in sdkconfig, and your code reads it as a CONFIG name, after a build. That's menuconfig."
 * + the recap, then "Next up: FreeRTOS essentials." (module 3's intro; nothing promised about it).
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { highlightC } from '../../components/syntax';
import { Scene } from '../../components/Type';
import { C, FONT, GRAD_TEXT, hexA } from '../../theme/palette';
import { after } from './parts';
import { FPS, PAYOFF as P, sceneDur } from './timeline';

export const Payoff: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const hit = after(t, P.line, 0.5);
  const next = after(t, P.next, 0.5);
  const words = [
    { at: P.pick, s: 'pick it in menuconfig,' },
    { at: P.saved, s: 'saved in sdkconfig,' },
    { at: P.reads, s: 'read as CONFIG_…, after a build.' },
  ];
  return (
    <Scene durationInFrames={Math.round(sceneDur('payoff') * FPS)}>
      <AbsoluteFill style={{ display: 'grid', placeItems: 'center', alignContent: 'center', gap: 32 }}>
        <div style={{ display: 'flex', gap: 24, fontSize: 38, fontWeight: 600, color: C.ink }}>
          <span style={{ opacity: after(t, P.pick - 2.5, 0.4) }}>a setting:</span>
          {words.map((w) => {
            const p = after(t, w.at, 0.4);
            return (
              <span key={w.s} style={{ opacity: p, transform: `translateY(${(1 - p) * 14}px)` }}>
                {w.s}
              </span>
            );
          })}
        </div>
        <div style={{ ...GRAD_TEXT, fontSize: 110, fontWeight: 800, letterSpacing: '.02em', opacity: hit, transform: `scale(${0.92 + 0.08 * hit})` }}>That's menuconfig.</div>
        <div style={{ display: 'grid', gap: 12 }}>
          {P.recap.map((r) => {
            const p = after(t, r.at, 0.5);
            return (
              <div key={r.k} style={{ display: 'grid', gridTemplateColumns: '640px 56px 720px', alignItems: 'center', fontSize: 28, opacity: p, transform: `translateX(${(1 - p) * -24}px)` }}>
                <span style={{ fontFamily: FONT.mono, textAlign: 'right', whiteSpace: 'pre' }}>{highlightC(r.k)}</span>
                <span style={{ color: C.muted, textAlign: 'center' }}>→</span>
                <span style={{ color: C.ink, textShadow: `0 0 18px ${hexA(C.amber, 0.35)}` }}>{r.v}</span>
              </div>
            );
          })}
        </div>
        <div style={{ opacity: next, transform: `translateY(${(1 - next) * 14}px)`, fontSize: 36, fontWeight: 600, color: C.ink, marginTop: 10 }}>
          Next up: <span style={{ color: C.amber }}>FreeRTOS essentials</span>
        </div>
      </AbsoluteFill>
    </Scene>
  );
};
