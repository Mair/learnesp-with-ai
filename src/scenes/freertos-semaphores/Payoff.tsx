/**
 * 9 · PAYOFF — "…That's a semaphore." + the recap; next: task notifications.
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { Scene } from '../../components/Type';
import { C, FONT, GRAD_TEXT, hexA } from '../../theme/palette';
import { mono } from '../../components/Explainer';
import { TokenBox } from './graphics';
import { after } from './parts';
import { FPS, PAYOFF as P, sceneDur } from './timeline';

const Pic: React.FC<{ p: number; children: React.ReactNode; note: React.ReactNode }> = ({ p, children, note }) => (
  <div style={{ display: 'grid', justifyItems: 'center', alignContent: 'start', gap: 8, width: 450, opacity: p, transform: `translateY(${(1 - p) * 18}px)` }}>
    {children}
    <div style={{ ...mono(22, C.ink), textAlign: 'center', lineHeight: 1.35 }}>{note}</div>
  </div>
);

export const Payoff: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const hit = after(t, P.word - 0.3, 0.5);
  // the first box: a token goes in on "give", comes out on "take"
  const inP = Math.min(1, Math.max(0, (t - P.give) / 0.8));
  const outP = Math.min(1, Math.max(0, (t - P.take) / 0.8));
  const tokens = t >= P.give + 0.8 && t < P.take ? 2 : 1;
  return (
    <Scene durationInFrames={Math.round(sceneDur('payoff') * FPS)}>
      <AbsoluteFill>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 130, display: 'flex', justifyContent: 'center', gap: 30, transform: 'scale(1.3)', transformOrigin: 'top center' }}>
          <Pic p={after(t, P.box - 0.4)} note={<>give: one in · take: one out<br />(take waits while it's empty)</>}>
            <TokenBox cap={3} tokens={tokens} incoming={inP} outgoing={outP} slot={84} label="a box of tokens" />
          </Pic>
          <Pic p={after(t, P.binary - 0.3)} note={<>1 token at most, starts empty<br /><span style={{ color: C.cyan, fontWeight: 700 }}>a signal</span></>}>
            <TokenBox cap={1} tokens={0} slot={84} label={<span style={{ color: C.cyan }}>binary</span>} />
          </Pic>
          <Pic p={after(t, P.counting - 0.3)} note={<>many tokens<br /><span style={{ color: C.amber, fontWeight: 700 }}>count</span><span style={{ opacity: after(t, P.slots - 0.2) }}>, or <span style={{ color: C.amber, fontWeight: 700 }}>share a few slots</span></span></>}>
            <TokenBox cap={5} tokens={3} slot={64} label={<span style={{ color: C.amber }}>counting</span>} />
          </Pic>
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 500, display: 'grid', justifyItems: 'center', gap: 16 }}>
          <div style={{ ...GRAD_TEXT, fontSize: 104, fontWeight: 800, letterSpacing: '.01em', opacity: hit, transform: `scale(${0.92 + 0.08 * hit})` }}>That's a semaphore.</div>
          <div style={{ display: 'grid', gap: 12, marginTop: 6 }}>
            {P.recap.map((r) => {
              const p = after(t, r.at, 0.5);
              return (
                <div key={r.k} style={{ display: 'grid', gridTemplateColumns: '760px 56px 760px', alignItems: 'center', fontSize: 32, opacity: p, transform: `translateX(${(1 - p) * -24}px)` }}>
                  <span style={{ fontFamily: FONT.mono, color: C.cyan, textAlign: 'right' }}>{r.k}</span>
                  <span style={{ color: C.muted, textAlign: 'center' }}>→</span>
                  <span style={{ color: C.ink, textShadow: `0 0 18px ${hexA(C.amber, 0.35)}` }}>{r.v}</span>
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
    </Scene>
  );
};
