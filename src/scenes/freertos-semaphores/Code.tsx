/**
 * 4 · CODE — the signal program (lab v0): setup_task gives, work_task takes with
 * portMAX_DELAY, app_main makes the binary semaphore before the tasks.
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { mono } from '../../components/Explainer';
import { C } from '../../theme/palette';
import { after, rise, Shell, Snippet } from './parts';
import { CODE as S, FPS, sceneDur, TASK_COLOR } from './timeline';

const SETUP = [
  'static void setup_task(void *arg)',
  '{',
  '    ESP_LOGI(TAG, "setup: getting things ready");',
  '    work(1234);                 // takes a while',
  '    ESP_LOGI(TAG, "setup: done");',
  '    xSemaphoreGive(ready);',
  '    vTaskDelete(NULL);',
  '}',
];
const WORK = [
  'static void work_task(void *arg)',
  '{',
  '    ESP_LOGI(TAG, "work: waiting for setup");',
  '    xSemaphoreTake(ready, portMAX_DELAY);',
  '    gpio_set_level(LED, 1);     // ready: LED on',
  '    ESP_LOGI(TAG, "work: LED on");',
  '    vTaskDelete(NULL);',
  '}',
];
const APP = [
  '#define LED GPIO_NUM_2',
  'static SemaphoreHandle_t ready;',
  '',
  'void app_main(void)',
  '{',
  '    gpio_reset_pin(LED);',
  '    gpio_set_direction(LED, GPIO_MODE_OUTPUT);',
  '    ready = xSemaphoreCreateBinary();',
  '    xTaskCreate(work_task,  "work",  4096, NULL, 5, NULL);',
  '    xTaskCreate(setup_task, "setup", 4096, NULL, 5, NULL);',
  '}',
];

export const Code: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <Shell frames={Math.round(sceneDur('code') * FPS)} kicker="The code" captions={S.captions} t={t}>
      <div style={{ position: 'absolute', left: 75, top: 100, display: 'flex', gap: 30 }}>
        <div style={rise(after(t, 0.1))}>
          <Snippet t={t} title="the setup task · gives" color={TASK_COLOR.setup} size={24} w={870} lines={SETUP} lit={[{ line: 5, at: S.give }]} />
        </div>
        <div style={rise(after(t, 0.3))}>
          <Snippet t={t} title="the work task · takes" color={TASK_COLOR.work} size={24} w={870} lines={WORK} lit={[{ line: 3, at: S.take }, { line: 4, at: S.led }]} />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 75, top: 468, ...rise(after(t, S.pin - 1.0)) }}>
        <Snippet t={t} title="app_main" color={C.cyan} size={22} w={960} lines={APP} lit={[{ line: 0, at: S.pin }, { line: 5, at: S.pin }, { line: 6, at: S.pin }, { line: 7, at: S.create }, { line: 1, at: S.create + 0.4 }]} />
      </div>
      <div style={{ position: 'absolute', left: 1075, top: 520, width: 770 }}>
        <div style={{ ...mono(25, C.ink), lineHeight: 1.4, opacity: after(t, S.nul - 1.5) }}>xSemaphoreCreateBinary(): no arguments · returns a handle, or <span style={{ color: '#ff5a7a' }}>NULL</span> if there's no memory left</div>
        <div style={{ ...mono(21, C.muted), marginTop: 28, lineHeight: 1.4, opacity: after(t, 0.8) }}>work(ms): keeps the CPU busy for that long (the esp_timer_get_time loop from the scheduler video)</div>
      </div>
    </Shell>
  );
};
