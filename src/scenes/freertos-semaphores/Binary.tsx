/**
 * 3 · BINARY — try 2, on the board (lab v0): setup gives a semaphore, work takes it (asleep
 * until then). The LED came on 39 µs after setup was done, no wake-ups before → BINARY
 * SEMAPHORE. ✓ straight away ✓ asleep, no checking ✗ remembers only one give.
 */
import React from 'react';
import { LedCard } from '../freertos-queues/parts';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { mono } from '../../components/Explainer';
import { C } from '../../theme/palette';
import { FLAG_SCORE, playFlag, SCORE_TITLES } from './Flag';
import { after, Chip, GREEN, Hero, LEFT_X, LogPanel, logColor, rise, RIGHT_X, ScoreCard, type ScoreRow, SemBox, Shell, SIDE_TOP, Strip } from './parts';
import { BINARY as S, FPS, LOG_BINARY, sceneDur, SIGNAL, TASK_COLOR } from './timeline';
import { Restaurant } from './graphics';

const SEM_SCORE: ScoreRow[] = [
  { at: S.fifteen, ok: true, text: 'the LED came on 39 µs after' },
  { at: S.once, ok: true, text: 'asleep, no checking' },
  { at: S.catch + 0.4, ok: false, text: 'remembers one give' },
];

export const Binary: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const play = playFlag(t, S.log, S.fifteen - 0.2);
  // phase A: the restaurant buzzer (b2–b4); phase B: the real run (from the flash)
  const run = after(t, S.flash - 0.3);
  const buzz = (t >= S.off && t < S.off + 2.2) || (t >= S.gives && t < S.gives + 1.6) ? 1 : 0;
  const sleepy = (t >= S.relax && t < S.off) || (t >= S.takes && t < S.flash) ? 1 : 0;
  const given = play >= SIGNAL.done && play < SIGNAL.done + 40 ? 1 : 0;
  const nameP = after(t, S.name - 0.2, 0.6);
  return (
    <Shell frames={Math.round(sceneDur('binary') * FPS)} kicker="Try 2 · a semaphore" captions={S.captions} t={t}>
      <div style={{ opacity: after(t, S.want + 0.2) * (1 - after(t, S.restaurant - 0.4)) }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', ...mono(42, C.ink, { fontWeight: 700 }) }}>
          the work task sleeps until the setup task says go
          <div style={{ marginTop: 14 }}>
            and wakes up <span style={{ color: C.cyan }}>the moment it does</span>
          </div>
        </div>
        <div style={{ position: 'absolute', left: 60, top: 520 }}>
          <Strip play={1650} mode="sem" setupFrom={SIGNAL.start} setupTo={SIGNAL.done} startAt={SIGNAL.done} late="no checking · no waiting around" lateP={after(t, S.want + 3)} />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 75, top: 190, transform: 'scale(1.18)', transformOrigin: 'top left', opacity: after(t, S.restaurant) * (1 - run) }}>
        <Restaurant t={t} buzz={buzz} sleep={sleepy} map={after(t, S.kitchen - 0.2)} />
      </div>
      <div style={{ opacity: run }}>
      <div style={{ position: 'absolute', left: LEFT_X, top: SIDE_TOP }}>
        <Chip name="setup" color={TASK_COLOR.setup} glow={given} />
        <div style={{ ...mono(26, C.ink), marginTop: 14, width: 460, opacity: run }}>xSemaphoreGive(ready);</div>
      </div>
      <div style={{ position: 'absolute', left: RIGHT_X, top: SIDE_TOP }}>
        <Chip name="work" color={TASK_COLOR.work} sleep={play > SIGNAL.start && play < SIGNAL.done ? 1 : 0} />
        <div style={{ ...mono(26, C.ink), marginTop: 14, width: 900, marginLeft: -680, textAlign: 'right', opacity: run }}>xSemaphoreTake(ready, portMAX_DELAY);</div>
      </div>
      <div style={{ position: 'absolute', left: 960 - 40, top: SIDE_TOP + 4 }}>
        <SemBox n={1} filled={given} label="ready (the buzzer)" />
      </div>
      <div style={{ position: 'absolute', left: 1745, top: 334, opacity: after(t, S.log - 0.3) * (1 - nameP) }}>
        <LedCard pin={2} on={play >= SIGNAL.done ? 1 : 0} size={120} />
      </div>
      <div style={{ position: 'absolute', left: 80, top: 390, opacity: after(t, S.log - 0.3) * (1 - nameP) }}>
        <Strip play={play} mode="sem" setupFrom={SIGNAL.start} setupTo={SIGNAL.done} startAt={SIGNAL.done} late="LED on 39 µs later · no wake-ups" lateP={after(t, S.fifteen)} />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 420, opacity: nameP }}>
        <Hero p={nameP}>BINARY SEMAPHORE</Hero>
        <div style={{ textAlign: 'center', ...mono(34, C.muted), marginTop: 10, opacity: after(t, S.states) }}>given · or not given</div>
      </div>
      </div>
      <div style={{ position: 'absolute', left: 50, width: 1050, top: 650, ...rise(after(t, S.log - 0.3)) }}>
        <LogPanel t={t} rows={4} size={21} cps={3000} label="recorded on an ESP32-S3" lines={LOG_BINARY.map((l, i) => ({ at: S.log + i * 0.15, text: l, color: i === 3 ? GREEN : logColor(l) }))} />
      </div>
      <div style={{ position: 'absolute', left: 1120, top: 650, ...rise(after(t, S.fifteen - 0.3)) }}>
        <ScoreCard t={t} flag={FLAG_SCORE.map((r) => ({ ...r, at: -10 }))} queue={SEM_SCORE} dimFlag={1} queueShow={1} titles={SCORE_TITLES} />
      </div>
    </Shell>
  );
};
