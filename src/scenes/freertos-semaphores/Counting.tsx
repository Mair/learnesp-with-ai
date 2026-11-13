/**
 * 6 · COUNTING — five jobs done 20 ms apart, work needs 100 ms each (on the board, lab v2/v3).
 * Binary: give 1 wakes work, give 2 is remembered, gives 3–5 fail ("already given") → 2 of 5.
 * Counting (max 10, starts at 0): every give adds one, every take subtracts one → 5 of 5.
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { mono } from '../../components/Explainer';
import { C } from '../../theme/palette';
import { after, GREEN, JobRow, LogPanel, logColor, RED, rise, Shell } from './parts';
import { TicketRail, TokenBox } from './graphics';
import { COUNTING as S, FPS, LOG_JOBS_BINARY, LOG_JOBS_COUNTING, sceneDur, w } from './timeline';

export const Counting: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const phase2 = after(t, S.counting - 0.3);
  const counting = t >= S.make;
  const countBox = t >= S.counting - 0.2;
  const binJobs = [
    { at: w('n2', 'first'), ok: true },
    { at: w('n2', 'second'), ok: true },
    { at: w('n2', 'third'), ok: false },
    { at: w('n2', 'fourth'), ok: false },
    { at: w('n2', 'fifth'), ok: false },
  ];
  const cntJobs = [0, 1, 2, 3, 4].map((i) => ({ at: S.every + 0.4 + i * 0.35, ok: true }));
  // the count, phase 2: gives 1–5 come in, work takes one each 100 ms
  // n4: give, give, give (+1 each), then a take (−1); n6: the five jobs come in and are handled
  const demo = t < S.adds - 0.6 ? 0 : t < S.removes ? Math.min(3, Math.floor((t - S.adds + 0.6) / 0.5) + 1) : t < S.make ? 2 : 0;
  const cnt = t < S.every ? demo : Math.max(0, Math.min(4, Math.floor((t - S.every - 0.4) / 0.35)) - Math.floor((t - S.every - 0.4) / 0.9));
  const binFilled = t >= binJobs[1].at && t < binJobs[1].at + 3 ? 1 : 0;
  const bounce = binJobs.slice(2).some((j) => t >= j.at && t < j.at + 0.5) ? 1 : 0;
  return (
    <Shell frames={Math.round(sceneDur('counting') * FPS)} kicker="One give, or many?" captions={S.captions} t={t}>
      <div style={{ position: 'absolute', left: 110, top: 120, ...rise(after(t, 0.2)) }}>
        <div style={mono(34, C.cyan, { fontWeight: 700 })}>job_done = {counting ? 'xSemaphoreCreateCounting(10, 0);' : 'xSemaphoreCreateBinary();'}</div>
        <div style={{ ...mono(24, C.muted), marginTop: 8, opacity: counting ? after(t, S.ten - 0.2) : 0 }}>
          <span style={{ color: counting && t >= S.ten ? C.amber : C.muted }}>10</span> = the most it can count to · <span style={{ color: counting && t >= S.zero ? C.amber : C.muted }}>0</span> = where it starts
        </div>
      </div>
      <div style={{ position: 'absolute', left: 110, top: 240, ...rise(after(t, S.jobs + 1.2)) }}>
        {countBox ? <TokenBox cap={10} tokens={cnt} slot={46} label="counting semaphore" sub="its box holds up to 10 tokens" /> : <TokenBox cap={1} tokens={binFilled} bounce={bounce} slot={76} label="binary semaphore" sub={t >= S.pdfalse ? <span style={{ color: RED, fontWeight: 700 }}>box full → give returns pdFALSE: lost</span> : 'its box holds 1 token'} />}
      </div>
      <div style={{ position: 'absolute', left: 30, top: 450, display: 'grid', gap: 18 }}>
        <div style={rise(after(t, S.jobs + 1.8))}>
          <JobRow t={t} jobs={binJobs} label="binary" />
        </div>
        <div style={{ ...rise(phase2) }}>
          <JobRow t={t} jobs={cntJobs} label="counting" />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 150, top: 680, display: 'grid', gap: 12 }}>
        <div style={{ ...mono(36, RED, { fontWeight: 800 }), ...rise(after(t, S.two - 0.2)) }}>binary: the work task handled 2 of 5</div>
        <div style={{ ...mono(36, GREEN, { fontWeight: 800 }), ...rise(after(t, S.five - 0.2)) }}>counting: the work task handled 5 of 5</div>
      </div>
      <div style={{ position: 'absolute', left: 1000, width: 860, top: 300, textAlign: 'center', opacity: after(t, S.jobs + 2.4) * (1 - after(t, S.binary + 0.2)) }}>
        <div style={mono(44, C.ink, { fontWeight: 700 })}>5 jobs · <span style={{ color: C.amber }}>20 ms</span> apart</div>
        <div style={{ ...mono(36, C.muted), marginTop: 26, opacity: after(t, S.jobs + 5.2) }}>the work task needs <span style={{ color: C.amber }}>100 ms</span> for each</div>
      </div>
      <div style={{ position: 'absolute', left: 1000, width: 860, top: 230, ...rise(after(t, S.binary + 0.5)), opacity: after(t, S.binary + 0.5) * (1 - after(t, S.counting - 0.3)) }}>
        <LogPanel t={t} rows={8} size={20} cps={3000} label="recorded on an ESP32-S3 · binary" lines={LOG_JOBS_BINARY.map((l, i) => ({ at: S.binary + 0.5 + i * 0.12, text: l, color: logColor(l) }))} />
      </div>
      <div style={{ position: 'absolute', left: 1040, width: 800, top: 300, textAlign: 'center', opacity: after(t, S.counting) * (1 - after(t, S.tickets - 0.4)) }}>
        <div style={mono(34, C.ink, { fontWeight: 700 })}>give → <span style={{ color: GREEN }}>+1 token</span></div>
        <div style={{ ...mono(34, C.ink, { fontWeight: 700 }), marginTop: 20, opacity: after(t, S.removes - 0.2) }}>take → <span style={{ color: C.amber }}>−1 token</span></div>
        <div style={{ ...mono(22, C.muted), marginTop: 26 }}>the count = tokens in the box</div>
      </div>
      <div style={{ position: 'absolute', left: 1060, top: 250, opacity: after(t, S.tickets) * (1 - after(t, S.every - 0.4)) }}>
        <TicketRail n={Math.min(5, Math.max(0, Math.floor((t - S.rail + 0.4) / 0.35)))} taken={t < S.waiter ? 0 : Math.min(3, Math.floor((t - S.waiter) / 1.2) + 1)} />
        <div style={{ ...mono(22, C.cyan), textAlign: 'center', marginTop: 10, opacity: after(t, S.waiter + 1.5) }}>ticket = token · rail = the counting semaphore's box</div>
      </div>
      <div style={{ position: 'absolute', left: 1000, width: 860, top: 230, ...rise(after(t, S.every)) }}>
        <LogPanel t={t} rows={11} size={20} cps={3000} label="recorded on an ESP32-S3 · counting" lines={LOG_JOBS_COUNTING.map((l, i) => ({ at: S.every + i * 0.12, text: l, color: l.includes('handled 5') ? GREEN : logColor(l) }))} />
      </div>
    </Shell>
  );
};
