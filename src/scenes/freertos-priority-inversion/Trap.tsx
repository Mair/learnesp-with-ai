/**
 * 7 · TRAP — run for real (lab v2): low sleeps (vTaskDelay 500 ms) while it holds the mutex.
 * It's lifted to 3, but asleep, so the LED is 470 ms late. The rule again: the longest wait is
 * the locked part, so keep it short. Then short locked parts for real (lab v3): the same 50 ms
 * of work in ten 5 ms turns; the high task arrives in the middle of one and waits 3 ms. Both
 * runs on the lanes (the second on a wider axis, so a 5 ms turn can be seen).
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C } from '../../theme/palette';
import { CHART_X, CHART_Y, HERO_Y, TOP } from './Flag';
import { after, Callout, CodeCard, type CodeRow, GREEN, Lanes, LedWatch, LOG_LINE_COLOR, LogPanel, RED, rise, Shell, WATCH_W, watchMs } from './parts';
import { AXIS_WIDE, FPS, playMs, RUN_SHORT, RUN_SLEEP, sceneDur, SHORT_PLAY, SLEEP_PLAY, TRAP as S } from './timeline';

const CODE_X = 60;
const CODE_W = 800;
const LOG_X = CODE_X + CODE_W + 20;
const WATCH_X = 1920 - 60 - WATCH_W;
const LOG_W = WATCH_X - 20 - LOG_X;
/** the short run's log lines land as the playhead reaches them (SHORT_PLAY) */
const SHORT_LOG_AT = [S.same, S.arrives - 0.4, S.arrives + 0.5, S.short - 0.6, S.short + 2.2, S.short + 2.4];

export const Trap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const trapped = t >= S.delay - 0.2;
  const fixed = t >= S.loop - 0.4;
  const fixP = after(t, S.loop - 0.4);
  const run = fixed ? RUN_SHORT : RUN_SLEEP;
  const play = fixed ? playMs(t, SHORT_PLAY) : playMs(t, SLEEP_PLAY);
  const got = play >= run.got;
  const lines: CodeRow[] = fixed
    ? [
        'for (int i = 0; i < 10; i++) {',
        '    xSemaphoreTake(lock, portMAX_DELAY);',
        { text: '    work(5);           // a short locked part', marks: [{ at: S.five, token: '5', strong: true }] },
        '    xSemaphoreGive(lock);',
        '}',
      ]
    : [
        'xSemaphoreTake(lock, portMAX_DELAY);',
        'ESP_LOGI(TAG, "low: took the lock");',
        trapped ? { text: 'vTaskDelay(pdMS_TO_TICKS(500));   // ✗ asleep', marks: [{ at: S.delay + 0.5, token: '500', strong: true }] } : 'work(50);                 // uses the buffer',
        'ESP_LOGI(TAG, "low: priority %u, …", …);',
        'xSemaphoreGive(lock);',
      ];
  const ruleP = after(t, S.rule - 0.2) * (1 - after(t, S.loop - 0.6));
  return (
    <Shell frames={Math.round(sceneDur('trap') * FPS)} kicker={fixed ? 'The fix · short locked parts' : 'The trap · waiting while you hold it'} captions={S.captions} t={t}>
      <div style={{ position: 'absolute', left: CODE_X, top: TOP, ...rise(after(t, 0.2)) }}>
        <CodeCard t={t} title={fixed ? 'the low task · 5 ms at a time' : 'the low task'} color={fixed ? GREEN : trapped ? RED : C.cyan} size={22} w={CODE_W} lines={lines} lit={fixed ? [{ line: 1, at: S.loop }, { line: 2, at: S.loop }, { line: 3, at: S.loop }] : trapped ? [{ line: 2, at: S.delay }] : []} />
      </div>
      <div style={{ position: 'absolute', left: LOG_X, width: LOG_W, top: TOP, ...rise(after(t, S.waited - 0.8)), opacity: after(t, S.waited - 0.8) * (1 - fixP) }}>
        <LogPanel t={t} rows={6} size={20} cps={4000} label="recorded in QEMU · the inv lines" lines={RUN_SLEEP.log.map((l, i) => ({ at: S.waited - 0.8 + i * 0.12, text: l.replace(' inv:', ''), color: i === 4 ? RED : LOG_LINE_COLOR(l) }))} />
      </div>
      <div style={{ position: 'absolute', left: LOG_X, width: LOG_W, top: TOP, ...rise(after(t, S.same - 0.3)) }}>
        <LogPanel t={t} rows={6} size={20} cps={4000} label="recorded in QEMU · 5 ms turns" lines={RUN_SHORT.log.map((l, i) => ({ at: SHORT_LOG_AT[i], text: l.replace(' inv:', ''), color: i === 3 ? GREEN : LOG_LINE_COLOR(l) }))} />
      </div>
      <div style={{ position: 'absolute', left: WATCH_X, top: TOP, ...rise(after(t, 0.4)) }}>
        <LedWatch on={got ? 1 : 0} ms={watchMs(run, play)} color={got ? (fixed ? GREEN : RED) : C.ink} note={got ? (fixed ? 'a 5 ms locked part: 5 ms at most' : 'the lock was held for 500 ms') : play >= run.needs ? 'the high task is waiting…' : 'off until the high task has the lock'} />
      </div>
      <div style={{ position: 'absolute', left: CHART_X, top: CHART_Y, ...rise(after(t, 0.5)), opacity: after(t, 0.5) * (1 - after(t, S.loop - 0.8)) }}>
        <Lanes run={RUN_SLEEP} play={playMs(t, SLEEP_PLAY)} verdict={RED} mode="slowed down" lockGlow={ruleP} />
      </div>
      <div style={{ position: 'absolute', left: CHART_X, top: CHART_Y, ...rise(fixP) }}>
        <Lanes run={RUN_SHORT} play={playMs(t, SHORT_PLAY)} verdict={GREEN} axis={AXIS_WIDE} mode="slowed down" />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: HERO_Y + 8 }}>
        <Callout p={ruleP} color={GREEN} size={34}>
          <b>
            Keep the locked part <span style={{ color: GREEN }}>short</span>
          </b>
          <span style={{ opacity: after(t, S.before - 0.2), fontSize: 28, color: C.muted }}>
            {' '}
            · wait and do slow work <b style={{ color: C.ink }}>before</b> the take or <b style={{ color: C.ink }}>after</b> the give
          </span>
        </Callout>
      </div>
    </Shell>
  );
};
