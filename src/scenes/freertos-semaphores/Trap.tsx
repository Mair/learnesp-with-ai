/**
 * 8 · TRAP — a semaphore as a lock. The priority inversion program, run on this ESP32-S3
 * twice (lab v7 with the mutex, v5 with a binary semaphore given once first), drawn as the
 * priority inversion video's lanes: mutex → low raised to 3, high waited 23 ms; binary →
 * nobody raises low, medium runs its second, high waited 1004 ms. No first give (v6): the box
 * stays empty, low waits for a token that never comes. Rule: guard → mutex; signal / count →
 * semaphore.
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { mono } from '../../components/Explainer';
import { C, hexA } from '../../theme/palette';
import { Lanes, LANES_H, LANES_W } from '../freertos-priority-inversion/parts';
import type { Run } from '../freertos-priority-inversion/timeline';
import { TokenBox } from './graphics';
import { after, Chip, GREEN, LogPanel, RED, rise, Shell } from './parts';
import { FPS, LOG_EMPTY, RUN_LOCK_BINARY, RUN_LOCK_MUTEX, sceneDur, TRAP as S } from './timeline';

/** playhead: 0 → 100 ms over 3 s from `a`, then to 1100 ms over 2.5 s */
const playFrom = (t: number, a: number) => (t < a ? 0 : t < a + 3 ? ((t - a) / 3) * 100 : Math.min(1100, 100 + ((t - a - 3) / 2.5) * 1000));

const SC = 0.78;
const Chart: React.FC<{ title: React.ReactNode; run: Run; play: number; verdict: string; show: number }> = ({ title, run, play, verdict, show }) => (
  <div style={{ opacity: show }}>
    <div style={{ ...mono(29, C.ink, { fontWeight: 700 }), marginBottom: 46, marginLeft: 6, whiteSpace: 'nowrap' }}>{title}</div>
    <div style={{ width: LANES_W * SC, height: (LANES_H + 80) * SC }}>
      <div style={{ transform: `scale(${SC})`, transformOrigin: 'top left', width: LANES_W }}>
        <Lanes run={run} play={play} verdict={verdict} note="bar times from the log (10 ms steps)" />
      </div>
    </div>
  </div>
);

export const Trap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const forgetP = after(t, S.forget - 0.3);
  const ruleP = after(t, S.rule - 0.2);
  const intro = after(t, 0.3) * (1 - after(t, S.bug - 0.4));
  const charts = after(t, S.bug - 0.2) * (1 - forgetP);
  return (
    <Shell frames={Math.round(sceneDur('trap') * FPS)} kicker="The trap · a semaphore as a lock" captions={S.captions} t={t}>
      {/* x1: they look alike (the same take and give), but they are not the same thing */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 230, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 110, opacity: intro }}>
        <TokenBox cap={1} tokens={0} slot={150} label={<span style={{ ...mono(34, C.cyan, { fontWeight: 800 }) }}>binary semaphore</span>} sub="a signal" />
        <div style={{ ...mono(120, RED, { fontWeight: 800 }), opacity: after(t, S.lock - 0.2) }}>≠</div>
        <TokenBox cap={1} tokens={1} keyToken slot={150} label={<span style={{ ...mono(34, GREEN, { fontWeight: 800 }) }}>mutex</span>} sub="a lock" />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 660, textAlign: 'center', ...mono(34, C.ink), opacity: intro * after(t, S.lock - 0.2) }}>the same take and give · not the same thing</div>
      <div style={{ position: 'absolute', left: 60, top: 104, opacity: charts }}>
        <Chart title={<>with <span style={{ color: GREEN }}>the mutex</span>: <span style={{ color: C.muted, fontWeight: 400 }}>the low task is raised to 3 while the high task waits</span></>} run={RUN_LOCK_MUTEX} play={playFrom(t, S.mutex + 0.2)} verdict={GREEN} show={after(t, S.twice - 1.5)} />
      </div>
      <div style={{ position: 'absolute', left: 60, top: 480, opacity: charts }}>
        <Chart title={<>with <span style={{ color: RED }}>a binary semaphore</span>: <span style={{ color: C.muted, fontWeight: 400 }}>nobody raises the low task</span></>} run={RUN_LOCK_BINARY} play={playFrom(t, S.binary + 0.2)} verdict={RED} show={after(t, S.twice)} />
      </div>
      <div style={{ position: 'absolute', left: 1330, top: 250, width: 530, display: 'grid', gap: 30, opacity: charts }}>
        <div style={{ ...mono(28, C.ink), padding: '18px 22px', borderRadius: 14, border: `1.5px solid ${hexA(GREEN, 0.5)}`, background: 'rgba(10,4,32,.7)', ...rise(after(t, S.got23 - 0.3)) }}>
          mutex → the high task waited <b style={{ color: GREEN }}>23 ms</b>
        </div>
        <div style={{ ...mono(28, C.ink), padding: '18px 22px', borderRadius: 14, border: `1.5px solid ${hexA(RED, 0.5)}`, background: 'rgba(10,4,32,.7)', marginTop: 250, ...rise(after(t, S.thousand - 0.3)) }}>
          binary semaphore → the high task waited <b style={{ color: RED }}>1004 ms</b>
          <div style={{ ...mono(22, C.muted), marginTop: 10, opacity: after(t, S.lend - 0.2) }}>a semaphore doesn't lend its priority</div>
        </div>
        <div style={{ ...mono(19, C.muted) }}>both recorded on an ESP32-S3</div>
      </div>
      {/* no first give */}
      <div style={{ opacity: forgetP * (1 - ruleP) }}>
        <div style={{ position: 'absolute', left: 330, top: 200 }}>
          <TokenBox cap={1} tokens={0} slot={150} label="binary semaphore, no first give" sub={<span style={{ color: RED }}>the box stays empty</span>} />
        </div>
        <div style={{ position: 'absolute', left: 980, top: 250 }}>
          <Chip name="low" color="#4d8dff" sleep={1} w={220} />
          <div style={{ ...mono(30, C.ink), marginTop: 18, width: 620, lineHeight: 1.35 }}>take → waits for a token<br />that never comes</div>
        </div>
        <div style={{ position: 'absolute', left: 300, width: 1320, top: 560, ...rise(after(t, S.forget + 1.5)) }}>
          <LogPanel t={t} rows={2} size={24} cps={3000} label="recorded on an ESP32-S3 · no first give" lines={LOG_EMPTY.map((l, i) => ({ at: S.forget + 1.6 + i * 2.2, text: l, color: i ? RED : '#8fb6ff' }))} />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 340, display: 'grid', justifyItems: 'center', gap: 34, opacity: ruleP }}>
        <div style={{ fontSize: 58, fontWeight: 800, color: C.ink }}>guard something shared → <span style={{ color: GREEN }}>a mutex</span></div>
        <div style={{ fontSize: 58, fontWeight: 800, color: C.ink, opacity: after(t, S.signal - 0.3) }}>signal, or count → <span style={{ color: C.cyan }}>a semaphore</span></div>
      </div>
    </Shell>
  );
};
