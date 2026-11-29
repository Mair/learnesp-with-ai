/**
 * 1 · THE PROBLEM — the press counter from GPIO input, with the counting moved into
 * count_press(int count). Run (lab v1, presses simulated): the log says 0, 0, 0.
 *   want   a button, the count going up; a function of its own; app_main stays short
 *   run    three presses → three log lines, all "presses: 0" → ✓ it runs · ✗ presses stays 0 → "why?"
 * The code panel starts as the GPIO input counter (presses++) and grows the function on its words.
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C, hexA } from '../../theme/palette';
import { TactSwitch } from '../gpio-input/parts';
import { after, CodeLines, fadeUp, GREEN, Monitor, mono, RED, RW, Split, Verdict } from './parts';
import { CODE_INLINE, CODE_TRY, FN_LINES, FPS, LINE, LOG_TRY, PROBLEM as P, sceneDur } from './timeline';

/** is a simulated press down at t? (0.25 s each) */
const downAt = (presses: number[], t: number) => presses.some((p) => t >= p && t < p + 0.25);
/** the last press at or before t, or -1 */
const lastPress = (presses: number[], t: number) => presses.filter((p) => t >= p).pop() ?? -1;

export const Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const code = t < P.call ? CODE_INLINE : CODE_TRY;
  const fnShow = after(t, P.tryFn - 0.2, 0.5);
  const lp = lastPress(P.presses, t);
  const live = lp >= 0 && t < lp + 0.7 ? LINE.call : -1;
  return (
    <Split
      t={t}
      frames={Math.round(sceneDur('problem') * FPS)}
      kicker="C primer · pointers and structs"
      accent="amber"
      codeLabel="main.c · the first try"
      code={
        <CodeLines
          lines={code}
          t={t}
          size={22}
          live={live}
          liveSince={lp}
          show={(i) => (FN_LINES.includes(i) ? fnShow : 1)}
          marks={[
            { line: LINE.fn, at: P.tryFn, label: 'a function of its own' },
            { line: LINE.add, at: P.adds, label: 'adds one' },
            { line: LINE.call, at: P.call, label: 'call it' },
            { line: LINE.log, at: P.log, color: C.cyan },
          ]}
          strong={t >= P.call ? ['count_press(presses)'] : []}
        />
      }
      views={[
        { at: P.want, component: WantView, label: "let's say you want…", accent: C.amber },
        { at: P.run, component: RunView, label: 'the first try · run', accent: C.amber, right: () => 'presses simulated' },
      ]}
      captions={P.captions}
    />
  );
};

const WantView: React.FC<{ t: number }> = ({ t }) => {
  const presses = [P.count + 0.1, P.count + 0.7, P.count + 1.3];
  const n = presses.filter((p) => t >= p).length;
  const fn = after(t, P.fn);
  const short = after(t, P.short);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg width={RW} height={300} style={{ position: 'absolute', left: 0, top: 30 }}>
        <TactSwitch x={150} y={140} press={downAt(presses, t) ? 1 : 0} size={150} />
        <text x={150} y={262} textAnchor="middle" style={mono(20, C.muted)}>
          button · GPIO 18
        </text>
        <path d="M 260 140 L 520 140" stroke={hexA(C.muted, 0.6)} strokeWidth={3} strokeDasharray="8 8" />
        <text x={560} y={130} style={mono(26, C.muted)}>
          presses
        </text>
        <text x={560} y={210} style={mono(90, C.amber, { fontWeight: 800 })}>
          {n}
        </text>
      </svg>
      <div style={{ position: 'absolute', left: 60, top: 370, width: 780, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30 }}>
        <div style={{ ...fadeUp(fn), padding: '20px 24px', borderRadius: 16, border: `2px solid ${C.cyan}`, background: hexA(C.cyan, 0.08) }}>
          <div style={mono(28, C.cyan, { fontWeight: 700 })}>count_press()</div>
          <div style={{ fontSize: 24, color: C.ink, marginTop: 8 }}>a function of its own: adds one to the count</div>
        </div>
        <div style={{ ...fadeUp(short), padding: '20px 24px', borderRadius: 16, border: `2px solid ${hexA(GREEN, 0.7)}`, background: hexA(GREEN, 0.06) }}>
          <div style={mono(28, C.ink, { fontWeight: 700 })}>app_main()</div>
          <div style={{ fontSize: 24, color: C.ink, marginTop: 8 }}>
            stays short <b style={{ color: GREEN }}>✓</b>
          </div>
        </div>
      </div>
    </div>
  );
};

const RunView: React.FC<{ t: number }> = ({ t }) => {
  const ran = P.presses.filter((p) => t >= p).length;
  const runs = after(t, P.runs);
  const zero = after(t, P.zero);
  const q = after(t, P.question, 0.5);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg width={300} height={250} style={{ position: 'absolute', left: 0, top: 10 }}>
        <TactSwitch x={140} y={110} press={downAt(P.presses, t) ? 1 : 0} size={130} />
        <text x={140} y={220} textAnchor="middle" style={mono(20, C.muted)}>
          {ran} of 3 presses
        </text>
      </svg>
      <div style={{ position: 'absolute', left: 300, top: 30, width: 590 }}>
        <Monitor t={t} lines={LOG_TRY.map((text, i) => ({ at: P.presses[i] + 0.05, text }))} size={24} label="monitor · recorded in QEMU · presses simulated" />
      </div>
      <div style={{ position: 'absolute', left: 30, top: 300, width: 840, display: 'grid', gap: 18 }}>
        <Verdict ok p={runs} size={28}>
          count_press runs on every press: <b style={mono(28, GREEN)}>{ran}×</b>
        </Verdict>
        <Verdict ok={false} p={zero} size={28}>
          the log says <b style={mono(28, RED)}>presses: 0</b>, every time
        </Verdict>
        <div style={{ ...fadeUp(after(t, P.never)), fontSize: 26, color: C.muted, paddingLeft: 30 }}>the count in app_main never moves</div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 590, textAlign: 'center', ...fadeUp(q, 14) }}>
        <span style={{ ...mono(64, C.amber, { fontWeight: 800 }) }}>?</span>
        <span style={{ fontSize: 32, color: C.ink, marginLeft: 20 }}>why doesn't the change reach app_main?</span>
      </div>
    </div>
  );
};
