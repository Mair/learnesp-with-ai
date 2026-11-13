/**
 * 3 · FLAG — try 1, run for real (lab v1): the lock built from a flag. First the run in real
 * time: the log lines, the warning LED dark for a whole second, the stopwatch stopping at
 * 1019 ms. Then the same run slowed down on the lanes: low takes the lock, medium takes the
 * CPU from low, high waits for the flag; low can't clear it until medium has run its whole
 * second → PRIORITY INVERSION. ✓ one task at a time ✗ 1019 ms, not 50 ✗ depends on medium.
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { mono } from '../../components/Explainer';
import { C } from '../../theme/palette';
import { after, Hero, Lanes, LANES_W, LedWatch, LOG_LINE_COLOR, LogPanel, RED, rise, Score, type ScoreRow, Shell, Snippet, WATCH_W, watchMs } from './parts';
import { FLAG as S, FLAG_PLAY, FPS, LOCKED_MS, playMs, realMs, RUN_FLAG, sceneDur } from './timeline';

export const FLAG_SCORE: ScoreRow[] = [
  { at: S.clears + 0.8, ok: true, text: 'one task in the buffer at a time' },
  { at: S.late, ok: false, text: `the LED waited ${RUN_FLAG.waited} ms, not ${LOCKED_MS}` },
  { at: S.cares, ok: false, text: 'the wait depends on the medium task' },
];
export const FLAG_TITLE = 'try 1 · a flag';
export const FLAG_LINES = ['static volatile bool busy = false;', '', 'while (busy) {', '    vTaskDelay(pdMS_TO_TICKS(10));', '}', 'busy = true;', 'work(50);         // use the buffer', 'busy = false;'];

/** where the pieces of a run scene sit */
export const TOP = 100;
export const LEFT = 70;
export const LEFT_W = 900;
export const WATCH_X = LEFT + LEFT_W + 30;
export const SCORE_X = WATCH_X + WATCH_W + 30;
export const SCORE_W = 1920 - LEFT - SCORE_X;
export const CHART_X = (1920 - LANES_W) / 2 + 20;
export const CHART_Y = 484;
export const HERO_Y = 828;

export const Flag: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const replay = t >= S.replay - 0.5;
  const play = replay ? playMs(t, FLAG_PLAY) : realMs(t, S.go);
  const logIn = after(t, S.flash - 0.2);
  const ms = watchMs(RUN_FLAG, play);
  const got = play >= RUN_FLAG.got;
  return (
    <Shell frames={Math.round(sceneDur('flag') * FPS)} kicker="Try 1 · a flag" captions={S.captions} t={t}>
      <div style={{ position: 'absolute', left: LEFT, top: TOP, ...rise(after(t, S.code - 0.2)), opacity: after(t, S.code - 0.2) * (1 - logIn) }}>
        <Snippet
          t={t}
          title="the lock, in low_task (high_task locks the same way)"
          color={C.cyan}
          size={25}
          w={LEFT_W}
          lines={FLAG_LINES}
          lit={[
            { line: 2, at: S.waits }, { line: 3, at: S.waits }, { line: 4, at: S.waits },
            { line: 5, at: S.sets },
            { line: 6, at: S.uses },
            { line: 7, at: S.clears },
          ]}
        />
      </div>
      <div style={{ position: 'absolute', left: LEFT, width: LEFT_W, top: TOP, ...rise(logIn) }}>
        <LogPanel
          t={t}
          rows={6}
          size={23}
          cps={4000}
          label="recorded in QEMU (ESP32 emulator) · the inv lines"
          right={<span style={mono(17, C.amber, { fontWeight: 700, letterSpacing: '.12em' })}>{t < S.replay - 0.5 ? 'REAL TIME' : ''}</span>}
          lines={RUN_FLAG.log.map((l, i) => ({ at: S.go + RUN_FLAG.logMs[i] / 1000, text: l, color: i === 5 ? RED : LOG_LINE_COLOR(l) }))}
        />
      </div>
      <div style={{ position: 'absolute', left: WATCH_X, top: TOP, ...rise(after(t, S.code + 0.4)) }}>
        <LedWatch on={got ? 1 : 0} ms={t < S.go ? null : ms} color={got ? RED : C.ink} note={got ? <>should be {LOCKED_MS} ms at most</> : t >= S.go && ms !== null ? 'the high task is waiting…' : 'off until the high task has the lock'} />
      </div>
      <div style={{ position: 'absolute', left: SCORE_X, top: TOP, ...rise(after(t, S.clears + 0.5)) }}>
        <Score t={t} w={SCORE_W} sections={[{ title: FLAG_TITLE, rows: FLAG_SCORE }]} />
      </div>
      <div style={{ position: 'absolute', left: CHART_X, top: CHART_Y, ...rise(after(t, S.flash - 0.2)), opacity: after(t, S.flash - 0.2) * (replay ? after(t, S.replay - 0.3) : 1) }}>
        <Lanes run={RUN_FLAG} play={play} verdict={RED} mode={replay ? 'slowed down' : t >= S.go ? 'real time' : undefined} />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: HERO_Y }}>
        <Hero size={84} p={after(t, S.name - 0.1, 0.6)}>PRIORITY INVERSION</Hero>
      </div>
    </Shell>
  );
};
