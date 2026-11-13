/**
 * 4 · MUTEX — try 2, run for real (lab v0): the flag swapped for the mutex (the code changes
 * on screen). First the run in real time: the LED is on after 30 ms, and the low task prints
 * priority 3. Then why: the kitchen's VIP sticker (the staff meal counts as VIP while the VIP
 * order waits for the pan), with the same thing on the lanes underneath, in step: high waits → low's badge 1 → 3, medium can't interrupt, low gives, badge
 * back to 1, high gets it → PRIORITY INHERITANCE. The catch and the rule: high still waits for
 * the locked part, so the longest wait is the locked part (50 ms).
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { mono } from '../../components/Explainer';
import { C } from '../../theme/palette';
import { CHART_X, CHART_Y, FLAG_LINES, FLAG_SCORE, FLAG_TITLE, HERO_Y, LEFT, LEFT_W, SCORE_W, SCORE_X, TOP, WATCH_X } from './Flag';
import { col, glide, Kitchen, KITCHEN_W, type KitchenState, progressAt } from './graphics';
import { after, Callout, GREEN, Hero, Lanes, LedWatch, LOG_LINE_COLOR, LogPanel, rise, Score, type ScoreRow, Shell, Snippet, watchMs } from './parts';
import { FPS, LANE_COLOR, LOCKED_MS, MUTEX as S, MUTEX_PLAY, playMs, realMs, RUN_MUTEX, sceneDur } from './timeline';

/** the kitchen with inheritance: stuck (the VIP waits, the chef is on the big order); then the staff meal gets a VIP sticker and the chef goes back to it; it's finished, the pan goes to the VIP, the sticker comes off — in step with the lanes underneath */
const kitchenInherit = (t: number): KitchenState => {
  const free = S.gives + 0.3;
  const lowDone = free - 0.2;
  const lowP = 0.55 + progressAt(t, [[S.sticker + 0.9, lowDone, 0.45 / Math.max(0.5, lowDone - S.sticker - 0.9)]]);
  const medP = 0.3;
  const vipHasPan = t >= free;
  const stick = t < S.sticker ? 0 : t < S.drops ? Math.min(1, (t - S.sticker) / 0.35) : Math.max(0, 1 - (t - S.drops) / 0.35);
  const on = t >= S.sticker && t < S.drops;
  return {
    show: { low: 1, medium: 1, high: 1 },
    progress: { low: lowP, medium: medP, high: progressAt(t, [[free + 0.5, free + 7, 0.14]]) },
    status: {
      low: t >= lowDone ? 'done' : on ? 'cooking · VIP for now' : 'in the pan · paused',
      medium: t >= S.sticker ? 'paused' : 'cooking',
      high: vipHasPan ? 'has the pan · cooking' : 'needs the pan · waiting',
    },
    waiting: { low: t < S.sticker, medium: t >= S.sticker, high: !vipHasPan },
    done: { low: t >= lowDone, medium: false, high: false },
    chefX: glide(t, [[S.back, col('low')], [free, col('high')]], col('medium')),
    panX: glide(t, [[free, col('high')]], col('low')),
    sticker: stick,
  };
};

const MUTEX_SCORE: ScoreRow[] = [
  { at: S.result, ok: true, text: `the LED waited ${RUN_MUTEX.waited} ms` },
  { at: S.inherits, ok: true, text: "the medium task can't get in between" },
  { at: S.catch + 1.0, ok: false, text: 'the high task still waits for the locked part' },
];

export const MUTEX_LINES = ['lock = xSemaphoreCreateMutex();   // in app_main', '', '', 'xSemaphoreTake(lock, portMAX_DELAY);', '', '', 'work(50);         // use the buffer', 'xSemaphoreGive(lock);'];

export const Mutex: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  // the chart: real time, then paused at "the high task needs the mutex" while the kitchen shows the sticker, then stepped
  const stepped = t >= S.kitchen - 0.5;
  const play = stepped ? playMs(t, MUTEX_PLAY) : realMs(t, S.go);
  const logIn = after(t, S.flash - 0.2);
  const swapped = t >= S.take - 0.2;
  const lines = swapped ? MUTEX_LINES : FLAG_LINES;
  // the top row (code / log, LED, score) makes room for the kitchen, then comes back for the name
  const kitchenP = after(t, S.kitchen - 0.4) * (1 - after(t, S.name - 0.7));
  const topP = 1 - kitchenP;
  const ms = watchMs(RUN_MUTEX, play);
  const got = play >= RUN_MUTEX.got;
  const ruleP = after(t, S.longest - 0.3);
  const chartP = stepped ? (t < S.replay - 0.3 ? 0.5 * after(t, S.kitchen - 0.3) : 0.5 + 0.5 * after(t, S.replay - 0.3)) : 1;
  return (
    <Shell frames={Math.round(sceneDur('mutex') * FPS)} kicker="Try 2 · the mutex" captions={S.captions} t={t}>
      <div style={{ position: 'absolute', left: LEFT, top: TOP, ...rise(after(t, 0.2)), opacity: after(t, 0.2) * (1 - logIn) }}>
        <Snippet
          t={t}
          title="the lock, in low_task (high_task locks the same way)"
          color={C.cyan}
          size={25}
          w={LEFT_W}
          lines={lines.filter((l, i) => !swapped || (i !== 1 && i !== 2 && i !== 4 && i !== 5))}
          lit={swapped ? [{ line: 1, at: S.take }, { line: 3, at: S.give }] : []}
        />
      </div>
      <div style={{ position: 'absolute', left: LEFT, width: LEFT_W, top: TOP, ...rise(logIn), opacity: logIn * topP }}>
        <LogPanel
          t={t}
          rows={6}
          size={23}
          cps={4000}
          label="recorded in QEMU (ESP32 emulator) · the inv lines"
          right={<span style={mono(17, C.amber, { fontWeight: 700, letterSpacing: '.12em' })}>{t < S.kitchen ? 'REAL TIME' : ''}</span>}
          lines={RUN_MUTEX.log.map((l, i) => ({ at: S.go + RUN_MUTEX.logMs[i] / 1000, text: l, color: i === 4 ? GREEN : LOG_LINE_COLOR(l), tag: i === 3 ? '← 3, not 1' : undefined, tagAt: S.clue, tagColor: LANE_COLOR.high }))}
        />
      </div>
      <div style={{ position: 'absolute', left: WATCH_X, top: TOP, opacity: topP }}>
        <LedWatch on={got && t >= S.go ? 1 : 0} ms={t < S.go ? null : ms} color={got ? GREEN : C.ink} note={t < S.go ? 'off until the high task has the lock' : got ? <>within the {LOCKED_MS} ms you expected</> : 'the high task is waiting…'} />
      </div>
      <div style={{ position: 'absolute', left: SCORE_X, top: TOP, opacity: topP }}>
        <Score t={t} w={SCORE_W} sections={[{ title: FLAG_TITLE, rows: FLAG_SCORE.map((r) => ({ ...r, at: -10 })), dim: 1 }, { title: 'try 2 · the mutex', rows: MUTEX_SCORE, show: after(t, S.result - 0.3) }]} />
      </div>
      {/* the kitchen: the sticker, in step with the lanes underneath */}
      <div style={{ position: 'absolute', left: (1920 - KITCHEN_W) / 2, top: 96, opacity: kitchenP }}>
        <Kitchen s={kitchenInherit(t)} compact />
      </div>
      <div style={{ position: 'absolute', left: CHART_X, top: CHART_Y, ...rise(after(t, S.flash - 0.2)), opacity: after(t, S.flash - 0.2) * chartP }}>
        <Lanes run={RUN_MUTEX} play={play} verdict={GREEN} mode={stepped ? (t < S.replay - 0.3 ? 'paused' : t < S.name ? 'slowed down' : undefined) : t >= S.go ? 'real time' : undefined} lockGlow={ruleP} />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: HERO_Y }}>
        <Hero size={84} p={after(t, S.name - 0.1, 0.6) * (1 - after(t, S.catch - 0.3))}>PRIORITY INHERITANCE</Hero>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: HERO_Y + 12 }}>
        <Callout p={ruleP}>
          the locked part is <b style={{ color: C.cyan }}>{LOCKED_MS} ms</b> of work → the high task waits <b style={{ color: C.amber }}>{LOCKED_MS} ms at most</b>, however busy the medium task is
        </Callout>
      </div>
    </Shell>
  );
};
