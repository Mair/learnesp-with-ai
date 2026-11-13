/**
 * 5 · CODE — the whole program: low and medium on the left, high and app_main on the right.
 * Low and high take / give the one mutex; high switches the LED on as soon as it has it;
 * medium never touches the mutex; app_main sets up the LED pin, creates the mutex, then pins
 * all three to core 0 with priorities 1, 2, 3 (amber: the values that matter here).
 * Nothing extra for priority inheritance. (Exactly lab/main/main.c, variant 0.)
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { mono } from '../../components/Explainer';
import { C } from '../../theme/palette';
import { after, Callout, CodeCard, type CodeRow, rise, Shell } from './parts';
import { CODE as S, FPS, LANE_COLOR, sceneDur } from './timeline';

export const LOW = [
  'static void low_task(void *arg)',
  '{',
  '    xSemaphoreTake(lock, portMAX_DELAY);',
  '    ESP_LOGI(TAG, "low: took the lock");',
  '    work(50);                 // uses the buffer',
  '    ESP_LOGI(TAG, "low: priority %u, giving it back",',
  '             uxTaskPriorityGet(NULL));',
  '    xSemaphoreGive(lock);',
  '    vTaskDelete(NULL);',
  '}',
];
export const MEDIUM = [
  'static void medium_task(void *arg)',
  '{',
  '    vTaskDelay(pdMS_TO_TICKS(20));',
  '    ESP_LOGI(TAG, "medium: busy for 1000 ms");',
  '    work(1000);               // never touches the buffer',
  '    ESP_LOGI(TAG, "medium: done");',
  '    vTaskDelete(NULL);',
  '}',
];
export const HIGH = [
  'static void high_task(void *arg)',
  '{',
  '    vTaskDelay(pdMS_TO_TICKS(30));',
  '    ESP_LOGI(TAG, "high: needs the lock");',
  '    int64_t start = esp_timer_get_time();',
  '    xSemaphoreTake(lock, portMAX_DELAY);',
  '    gpio_set_level(LED, 1);   // it has the buffer: warning LED on',
  '    ESP_LOGI(TAG, "high: LED on after %lld ms",',
  '             (esp_timer_get_time() - start) / 1000);',
  '    xSemaphoreGive(lock);',
  '    vTaskDelete(NULL);',
  '}',
];
const create = (fn: string, name: string, prio: number, at: number): CodeRow => ({
  text: `    xTaskCreatePinnedToCore(${fn}, "${name}", 2048, NULL, ${prio}, NULL, 0);`,
  marks: [{ at, token: String(prio), strong: true }],
});
export const APP_MAIN: CodeRow[] = [
  '#define LED GPIO_NUM_2',
  '',
  'void app_main(void)',
  '{',
  '    gpio_reset_pin(LED);',
  '    gpio_set_direction(LED, GPIO_MODE_OUTPUT);',
  '    lock = xSemaphoreCreateMutex();',
  create('low_task', 'low', 1, S.one),
  create('medium_task', 'medium', 2, S.two),
  create('high_task', 'high', 3, S.three),
  '}',
];

const X_L = 45;
const W_L = 800;
const X_R = X_L + W_L + 20;
const W_R = 1010;
const TOP = 96;
const SIZE = 21;

export const Code: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const onMutex = t >= S.take && t < S.medium - 0.3;
  const onMedium = t >= S.medium - 0.3 && t < S.appMain - 0.3;
  const onMain = (t >= S.prios - 0.3 && t < S.take - 0.4) || (t >= S.appMain - 0.3 && t < S.noExtra - 0.3);
  const dim = (on: boolean) => (onMutex || onMedium || onMain ? (on ? 0 : 1) : 0);
  return (
    <Shell frames={Math.round(sceneDur('code') * FPS)} kicker="The whole program" captions={S.captions} t={t}>
      <div style={{ position: 'absolute', left: X_L, top: TOP, display: 'grid', gap: 16 }}>
        <div style={rise(after(t, 0.1))}>
          <CodeCard t={t} title="the low task · priority 1" color={LANE_COLOR.low} size={SIZE} w={W_L} lines={LOW} dim={dim(onMutex)} lit={[{ line: 2, at: S.take }, { line: 7, at: S.take + 0.4 }]} />
        </div>
        <div style={rise(after(t, 0.25))}>
          <CodeCard t={t} title="the medium task · priority 2" color={LANE_COLOR.medium} size={SIZE} w={W_L} lines={MEDIUM} dim={dim(onMedium)} lit={[{ line: 4, at: S.medium }]} />
        </div>
        <div style={{ ...mono(19, C.muted), lineHeight: 1.35, width: W_L }}>work(ms) keeps the CPU busy for that many milliseconds: the scheduler video's esp_timer_get_time loop</div>
      </div>
      <div style={{ position: 'absolute', left: X_R, top: TOP, display: 'grid', gap: 16 }}>
        <div style={rise(after(t, 0.4))}>
          <CodeCard t={t} title="the high task · priority 3" color={LANE_COLOR.high} size={SIZE} w={W_R} lines={HIGH} dim={dim(onMutex)} lit={[{ line: 5, at: S.take + 0.2 }, { line: 9, at: S.take + 0.6 }, { line: 6, at: S.led }]} />
        </div>
        <div style={rise(after(t, 0.55))}>
          <CodeCard
            t={t}
            title="app_main"
            color={C.cyan}
            size={SIZE}
            w={W_R}
            lines={APP_MAIN}
            dim={dim(onMain)}
            lit={[
              { line: 7, at: S.one }, { line: 8, at: S.two }, { line: 9, at: S.three },
              { line: 0, at: S.pinSetup }, { line: 4, at: S.pinSetup }, { line: 5, at: S.pinSetup },
              { line: 6, at: S.create },
            ]}
          />
        </div>
      </div>
      <div style={{ position: 'absolute', left: X_L, width: W_L, top: 836 }}>
        <Callout p={after(t, S.noExtra - 0.2)} size={25}>
          no extra call: <b style={{ color: C.cyan }}>a mutex does priority inheritance by itself</b>
        </Callout>
      </div>
    </Shell>
  );
};
