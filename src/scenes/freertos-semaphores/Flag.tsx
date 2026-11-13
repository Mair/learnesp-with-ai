/**
 * 2 · FLAG — try 1, on the board (lab v1): setup sets `setup_done`; work checks it every
 * 100 ms. The LED came on 56.6 ms after setup was done; work checked 13 times.
 * ✓ work waits for setup ✗ 57 ms late ✗ 13 wake-ups for nothing.
 */
import React from 'react';
import { LedCard } from '../freertos-queues/parts';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { mono } from '../../components/Explainer';
import { C } from '../../theme/palette';
import { after, Chip, CHIP_W, FlagBox, LEFT_X, LogPanel, logColor, RED, rise, RIGHT_X, ScoreCard, type ScoreRow, Shell, SIDE_TOP, Strip } from './parts';
import { FLAG as S, FPS, LOG_FLAG, sceneDur, SIGNAL, TASK_COLOR } from './timeline';

export const FLAG_SCORE: ScoreRow[] = [
  { at: S.late - 0.6, ok: true, text: 'the work task waits' },
  { at: S.late + 0.4, ok: false, text: 'the LED came on 57 ms late' },
  { at: S.thirteen, ok: false, text: '13 wake-ups for nothing' },
];
export const SCORE_TITLES: [string, string] = ['try 1 · a flag', 'try 2 · a semaphore'];

/** the strip's playhead: setup's ~1.2 s plays over f2, then to the end on the flash */
export const playFlag = (t: number, from: number, to: number) => (t < from ? 0 : SIGNAL.start + Math.min(1, (t - from) / (to - from)) * (1650 - SIGNAL.start));

export const Flag: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const play = playFlag(t, S.checks, S.flash);
  return (
    <Shell frames={Math.round(sceneDur('flag') * FPS)} kicker="Try 1 · a flag" captions={S.captions} t={t}>
      <div style={{ position: 'absolute', left: LEFT_X, top: SIDE_TOP }}>
        <Chip name="setup" color={TASK_COLOR.setup} />
        <div style={{ ...mono(26, C.ink), marginTop: 14, width: 420, opacity: after(t, S.sets) }}>setup_done = true;</div>
      </div>
      <div style={{ position: 'absolute', left: RIGHT_X, top: SIDE_TOP }}>
        <Chip name="work" color={TASK_COLOR.work} />
        <div style={{ ...mono(21, C.ink), marginTop: 16, width: 900, marginLeft: -680, textAlign: 'right', whiteSpace: 'nowrap', opacity: after(t, S.checks) }}>while (!setup_done) vTaskDelay(pdMS_TO_TICKS(100));</div>
      </div>
      <div style={{ position: 'absolute', left: 960 - 65, top: SIDE_TOP - 10, ...rise(after(t, S.code)) }}>
        <FlagBox value={play >= SIGNAL.done ? 1 : 0} />
      </div>
      <div style={{ position: 'absolute', left: 1745, top: 334, ...rise(after(t, S.checks - 0.3)) }}>
        <LedCard pin={2} on={play >= SIGNAL.flagStart ? 1 : 0} size={120} />
      </div>
      <div style={{ position: 'absolute', left: 80, top: 390, ...rise(after(t, S.checks - 0.3)) }}>
        <Strip play={play} mode="flag" setupFrom={SIGNAL.start} setupTo={SIGNAL.done} startAt={SIGNAL.flagStart} checks={SIGNAL.checks} late="LED on 57 ms late · 13 checks" lateP={after(t, S.late)} />
      </div>
      <div style={{ position: 'absolute', left: 50, width: 1050, top: 650, ...rise(after(t, S.log - 0.3)) }}>
        <LogPanel t={t} rows={4} size={21} cps={3000} label="recorded on an ESP32-S3" lines={LOG_FLAG.map((l, i) => ({ at: S.log + i * 0.15, text: l, color: i === 3 ? RED : logColor(l) }))} />
      </div>
      <div style={{ position: 'absolute', left: 1120, top: 650, ...rise(after(t, S.late - 0.8)) }}>
        <ScoreCard t={t} flag={FLAG_SCORE} titles={SCORE_TITLES} />
      </div>
    </Shell>
  );
};
