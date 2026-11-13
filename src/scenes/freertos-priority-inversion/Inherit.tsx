/**
 * 6 · INHERIT — the one line that shows the borrowed priority: uxTaskPriorityGet(NULL) inside
 * low_task (NULL = the task that calls it; the priority right now, borrowed or not), with the
 * two real log lines it printed (flag → 1, mutex → 3). Then: only a mutex lends priorities.
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { mono } from '../../components/Explainer';
import { C, hexA } from '../../theme/palette';
import { after, CodeCard, GREEN, RED, rise, Shell } from './parts';
import { FPS, INHERIT as S, LANE_COLOR, RUN_FLAG, RUN_MUTEX, sceneDur } from './timeline';

const W = 1240;
const X = (1920 - W) / 2;
const ROWS_W = 1560;

export const Inherit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const part2 = after(t, S.only - 0.4);
  const rows = [
    { at: S.flag1 - 0.9, k: 'try 1 · the flag', line: RUN_FLAG.log[4], col: RED, note: 'its own priority' },
    { at: S.mutex3 - 0.9, k: 'try 2 · the mutex', line: RUN_MUTEX.log[3], col: GREEN, note: "borrowed from high" },
  ];
  return (
    <Shell frames={Math.round(sceneDur('inherit') * FPS)} kicker={t < S.only - 0.4 ? 'Watching the borrowed priority' : 'Who lends priorities?'} captions={S.captions} t={t}>
      <div style={{ position: 'absolute', left: X, top: 140, width: W, opacity: 1 - part2 }}>
        <div style={rise(after(t, 0.15))}>
          <CodeCard
            t={t}
            title="the low task"
            color={LANE_COLOR.low}
            size={30}
            w={W}
            lines={[
              '    xSemaphoreTake(lock, portMAX_DELAY);',
              '    work(50);                 // uses the buffer',
              '    ESP_LOGI(TAG, "low: priority %u, giving it back",',
              {
                text: '             uxTaskPriorityGet(NULL));',
                marks: [
                  { at: S.get, token: 'uxTaskPriorityGet', label: "a task's priority", strong: true },
                  { at: S.null, token: 'NULL', label: '= the task that calls it, right now' },
                ],
              },
              '',
              '    xSemaphoreGive(lock);',
            ]}
            lit={[{ line: 2, at: S.line }, { line: 3, at: S.line }]}
          />
        </div>
      </div>
      {/* what that line printed, in each try (the rows wait, dim, until the VO gets to them) */}
      <div style={{ position: 'absolute', left: (1920 - ROWS_W) / 2, top: 540, width: ROWS_W, opacity: 1 - part2 }}>
        <div style={{ ...mono(24, C.muted, { letterSpacing: '.14em', textTransform: 'uppercase' }), marginBottom: 16, opacity: after(t, S.line + 0.6) }}>what that line printed</div>
        <div style={{ display: 'grid', gap: 18 }}>
          {rows.map((r) => {
            const on = after(t, r.at);
            return (
              <div key={r.k} style={{ display: 'grid', gridTemplateColumns: '290px max-content 1fr', alignItems: 'center', gap: 22, opacity: after(t, S.line + 0.8) * (0.3 + 0.7 * on) }}>
                <div style={mono(27, C.muted)}>{r.k}</div>
                <div style={{ ...mono(28, on > 0.5 ? r.col : C.muted, { fontWeight: 700 }), padding: '14px 22px', borderRadius: 12, background: 'rgba(10,4,32,.8)', border: `1.5px solid ${hexA(on > 0.5 ? r.col : C.muted, 0.6)}`, whiteSpace: 'nowrap' }}>{r.line}</div>
                <div style={{ ...mono(25, r.col, { fontWeight: 700 }), opacity: on, whiteSpace: 'nowrap' }}>← {r.note}</div>
              </div>
            );
          })}
        </div>
        <div style={{ ...mono(20, C.muted), marginTop: 16, opacity: after(t, S.line + 0.8) }}>both lines recorded in QEMU (ESP32 emulator)</div>
      </div>
      <div style={{ position: 'absolute', left: 310, top: 190, width: 1300, ...rise(part2) }}>
        {[
          { at: S.only, k: 'a mutex', v: '✓ priority inheritance', ok: true },
          { at: S.flag, k: 'a flag (bool busy)', v: '✗ none', ok: false },
          { at: S.semaphores, k: 'a semaphore (next video)', v: '✗ none', ok: false },
        ].map((r) => (
          <div key={r.k} style={{ display: 'flex', justifyContent: 'space-between', padding: '24px 38px', marginBottom: 20, borderRadius: 16, border: `2px solid ${hexA(r.ok ? GREEN : RED, 0.55)}`, background: 'rgba(10,4,32,.72)', ...mono(40, C.ink, { fontWeight: 600 }), ...rise(after(t, r.at - 0.2)) }}>
            <span>{r.k}</span>
            <span style={{ color: r.ok ? GREEN : RED, fontWeight: 800 }}>{r.v}</span>
          </div>
        ))}
        <div style={{ fontSize: 40, fontWeight: 700, color: C.ink, textAlign: 'center', marginTop: 44, ...rise(after(t, S.use - 0.2)) }}>
          tasks with different priorities share something → <span style={{ color: C.cyan }}>use a mutex</span>
        </div>
      </div>
    </Shell>
  );
};
