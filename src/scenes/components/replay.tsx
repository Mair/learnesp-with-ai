/**
 * A real run, replayed in real time: the simulated presses on a button, the LED, and the monitor
 * lines at QEMU's times (lab h1 / r1). `t0` = the scene time of the scheduler's start (press
 * times are ms after it); a log line at `I (ms)` appears at t0 + (ms − start), where `start` is
 * the run's app_main time.
 */
import React from 'react';
import { Led } from '../../components/Gadgets';
import { C } from '../../theme/palette';
import { TactSwitch } from '../gpio-input/parts';
import { Monitor, mono } from './parts';
import { PRESSES_MS } from './timeline';

export type RunLog = { t: number; text: string };

/** the LED's level at scene time t, from the log lines seen so far (blink = 200 ms the other way) */
function ledAt(t: number, t0: number, start: number, logs: RunLog[]) {
  let on = 0;
  let blinkAt = -1;
  for (const l of logs) {
    const at = t0 + (l.t - start);
    if (t < at) break;
    const m = / LED (\d)$/.exec(l.text);
    if (m) on = +m[1];
    if (l.text.endsWith('blink')) blinkAt = at;
  }
  return blinkAt >= 0 && t - blinkAt < 0.2 ? 1 - on : on;
}

export const RunPanel: React.FC<{ t: number; t0: number; start: number; logs: RunLog[]; label?: string; size?: number; minLines?: number }> = ({
  t,
  t0,
  start,
  logs,
  label = 'monitor · recorded in QEMU (ESP32 emulator) · presses simulated',
  size = 20,
  minLines = 4,
}) => {
  const down = PRESSES_MS.some(([a, b]) => t >= t0 + a / 1000 && t < t0 + b / 1000);
  const led = ledAt(t, t0, start, logs);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '170px 1fr', gap: 18, alignItems: 'start' }}>
      <div style={{ display: 'grid', justifyItems: 'center', gap: 8 }}>
        <svg width={160} height={140}>
          <TactSwitch x={80} y={70} press={down ? 1 : 0} size={100} />
        </svg>
        <div style={mono(16, C.muted)}>button · GPIO 18</div>
        <Led brightness={led} size={120} />
        <div style={mono(16, C.muted)}>LED · GPIO 2</div>
      </div>
      <Monitor t={t} lines={logs.map((l) => ({ at: t0 + (l.t - start), text: l.text }))} size={size} label={label} minLines={minLines} />
    </div>
  );
};
