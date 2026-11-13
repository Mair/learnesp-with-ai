/**
 * 1 · WANT — "Let's say you want one task to wait until another one tells it to go": setup
 * (left) gets things ready (~1.2 s); work (right) must not start before, and should start
 * straight after. (An illustration: no log.)
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { mono } from '../../components/Explainer';
import { C } from '../../theme/palette';
import { LedCard } from '../freertos-queues/parts';
import { after, Chip, CHIP_W, rise, Shell, Strip, Wire } from './parts';
import { FPS, sceneDur, SIGNAL, TASK_COLOR, WANT as S } from './timeline';

export const Want: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  // the picture of what you want: setup's bar grows over w2–w3, and work starts the moment it ends
  const u = Math.min(1, Math.max(0, (t - S.second) / Math.max(1, S.straight - S.second)));
  const play = t < S.second ? 0 : t < S.straight ? SIGNAL.start + u * (SIGNAL.done - SIGNAL.start) : Math.min(1650, SIGNAL.done + (t - S.straight) * 150);
  return (
    <Shell frames={Math.round(sceneDur('want') * FPS)} kicker="Let's say you want…" captions={S.captions} t={t}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, transform: 'scale(1.3)', transformOrigin: '960px 0' }}>
        <div style={{ position: 'absolute', left: 400, top: 0, ...rise(after(t, 0.6)) }}>
          <Chip name="setup" color={TASK_COLOR.setup} glow={t >= S.setup && t < S.second + 0.6 ? 0.7 : 0} />
          <div style={{ ...mono(22, TASK_COLOR.setup), marginTop: 14, width: CHIP_W + 240, marginLeft: -120, textAlign: 'center', whiteSpace: 'nowrap', opacity: after(t, S.setup) }}>gets things ready · ~1.2 s</div>
        </div>
        <div style={{ position: 'absolute', left: 1300, top: 0, ...rise(after(t, 0.9)) }}>
          <Chip name="work" color={TASK_COLOR.work} sleep={t >= S.work + 2.5 && t < S.straight ? 1 : 0} />
          <div style={{ ...mono(22, TASK_COLOR.work), marginTop: 14, width: CHIP_W + 120, marginLeft: -60, textAlign: 'center', whiteSpace: 'nowrap', opacity: after(t, S.led) }}>{t < S.work + 2.5 || t >= S.straight ? 'switches the LED on' : 'waits for the setup task'}</div>
        </div>
        <Wire x1={400 + CHIP_W + 20} x2={1300 - 20} y={42} p={after(t, S.straight - 0.4, 0.8)} color={C.cyan} label="go!" />
      </div>
      <div style={{ position: 'absolute', left: 1725, top: 425, ...rise(after(t, S.led - 0.3)) }}>
        <LedCard pin={2} on={(t >= S.ready - 0.1 && t < S.ready + 0.9) || t >= S.straight + 0.3 ? 1 : 0} size={130} label="ready" />
      </div>
      <div style={{ position: 'absolute', left: 60, top: 520, ...rise(after(t, S.second - 0.4)) }}>
        <Strip play={play} mode="sem" setupFrom={SIGNAL.start} setupTo={SIGNAL.done} startAt={SIGNAL.done} late="LED on the moment setup is done" lateP={after(t, S.straight + 0.5)} />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', ...mono(38, C.ink, { fontWeight: 700 }), ...rise(after(t, S.straight)) }}>
        not before the setup task is done · <span style={{ color: C.cyan }}>straight away after</span>
      </div>
    </Shell>
  );
};
