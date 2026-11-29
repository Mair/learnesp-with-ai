/**
 * 9 · PAYOFF — "So: a function's name is its address, you hand it over, and the other code calls
 * it back when something happens, with your data in arg. That's a callback."
 * + the recap, then "Next up: Components and the registry." (the next video; nothing promised about it).
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { highlightC } from '../../components/syntax';
import { Scene } from '../../components/Type';
import { C, FONT, GRAD_TEXT, hexA } from '../../theme/palette';
import { after } from './parts';
import { FPS, PAYOFF as P, sceneDur } from './timeline';

export const Payoff: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const hit = after(t, P.line, 0.5);
  const next = after(t, P.next, 0.5);
  const words = [
    { at: P.name, s: 'a name is an address,' },
    { at: P.hand, s: 'you hand it over,' },
    { at: P.calls, s: 'it calls you back,' },
    { at: P.arg, s: 'arg carries your data.' },
  ];
  return (
    <Scene durationInFrames={Math.round(sceneDur('payoff') * FPS)}>
      <AbsoluteFill style={{ display: 'grid', placeItems: 'center', alignContent: 'center', gap: 34 }}>
        <div style={{ display: 'flex', gap: 28, fontSize: 40, fontWeight: 600, color: C.ink }}>
          {words.map((w) => {
            const p = after(t, w.at, 0.4);
            return (
              <span key={w.s} style={{ opacity: p, transform: `translateY(${(1 - p) * 14}px)` }}>
                {w.s}
              </span>
            );
          })}
        </div>
        <div style={{ ...GRAD_TEXT, fontSize: 116, fontWeight: 800, letterSpacing: '.02em', opacity: hit, transform: `scale(${0.92 + 0.08 * hit})` }}>
          That's a callback.
        </div>
        <div style={{ display: 'grid', gap: 12 }}>
          {P.recap.map((r) => {
            const p = after(t, r.at, 0.5);
            return (
              <div key={r.k} style={{ display: 'grid', gridTemplateColumns: '780px 56px 560px', alignItems: 'center', fontSize: 28, opacity: p, transform: `translateX(${(1 - p) * -24}px)` }}>
                <span style={{ fontFamily: FONT.mono, textAlign: 'right', whiteSpace: 'pre' }}>{highlightC(r.k)}</span>
                <span style={{ color: C.muted, textAlign: 'center' }}>→</span>
                <span style={{ color: C.ink, textShadow: `0 0 18px ${hexA(C.amber, 0.35)}` }}>{r.v}</span>
              </div>
            );
          })}
        </div>
        <div style={{ opacity: next, transform: `translateY(${(1 - next) * 14}px)`, fontSize: 36, fontWeight: 600, color: C.ink, marginTop: 10 }}>
          Next up: <span style={{ color: C.amber }}>Components and the registry</span>
        </div>
      </AbsoluteFill>
    </Scene>
  );
};
