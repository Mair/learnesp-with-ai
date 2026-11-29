/**
 * 1 · THE PROBLEM — a short press switches the LED, a long press blinks it; the code that tells
 * them apart in a function of its own (watch_button). First try: the LED lines inside it.
 *   want     the button and the LED; short → on/off, long (ring fills) → a blink; watch_button()
 *   held     held + 10 every 10 ms; 1000 = 1 s = a long press
 *   run      four presses (lab v1, simulated) → the real log lines → ✓ it works
 *   copies   ✗ the button code is full of your LED code: a copy per program · ✗ someone else's code
 *   question how can the button code run your code, without your code inside it?
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C, hexA } from '../../theme/palette';
import { after, ButtonLed, CodeLines, fadeUp, GREEN, Monitor, mono, RED, RW, Split, Verdict } from './parts';
import { CODE_TRY, FPS, holdAt, isDown, ledAt, LOG_TRY, PROBLEM as P, PROBLEM_PRESSES, pressLogAt, sceneDur, TRY, TRY_LED } from './timeline';
import type { Press } from './timeline';

export const Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const ledIn = after(t, P.ledLines - 0.1, 0.5);
  // during the run, the line that ran lights
  const ran = PROBLEM_PRESSES.filter((p) => t >= (pressLogAt(p) ?? Infinity)).pop();
  const ranAt = ran ? pressLogAt(ran)! : -1;
  const live = ran && t < ranAt + 0.8 ? (ran.long ? TRY.ledLong[0] : TRY.ledShort[0]) : -1;
  return (
    <Split
      t={t}
      frames={Math.round(sceneDur('problem') * FPS)}
      kicker="C primer · callbacks"
      accent="amber"
      codeLabel={t < P.fn ? 'main.c · the top' : 'main.c · the button code · first try'}
      code={
        t < P.fn ? (
          <CodeLines lines={PREAMBLE} t={t} size={22} marks={[{ line: 0, at: P.short, label: 'the LED', color: C.pink }, { line: 1, at: P.short, label: 'the button', color: C.pink }]} />
        ) : (
        <CodeLines
          lines={CODE_TRY}
          t={t}
          size={19}
          lineHeight={1.38}
          live={live}
          liveSince={ranAt}
          show={(i) => (TRY_LED.includes(i) ? ledIn : 1)}
          marks={[
            { line: TRY.ledLong[0], at: P.onLong, label: 'your LED code' },
            ...TRY.ledLong.slice(1).map((line) => ({ line, at: P.onLong })),
            { line: TRY.ledShort[0], at: P.onShort, label: 'your LED code' },
            ...TRY.ledShort.slice(1).map((line) => ({ line, at: P.onShort })),
            { line: TRY.add, at: P.adds, label: '+10 every 10 ms', color: C.cyan },
            { line: TRY.long, at: P.thousand, label: '1000 = 1 s', color: C.cyan },
          ]}
        />
        )
      }
      views={[
        { at: P.want, component: WantView, label: "let's say you want…", accent: C.amber },
        { at: P.held, component: HeldView, label: 'held: how long the button is down', accent: C.cyan },
        { at: P.run, component: RunView, label: 'the first try · run', accent: C.amber, right: () => 'presses simulated' },
        { at: P.full, component: CopyView, label: 'the catch', accent: RED },
        { at: P.question, component: QuestionView, label: 'the question', accent: C.amber },
      ]}
      captions={P.captions}
    />
  );
};

/** the top of main.c, as in Basic GPIO and the logging video */
const PREAMBLE = ['#define LED    GPIO_NUM_2', '#define BUTTON GPIO_NUM_18', '', 'static const char *TAG = "button";'];

/** the want: one short press, one long press */
const WANT_PRESSES: Press[] = [
  { down: P.short, up: P.short + 0.3 },
  { down: P.long, up: P.long + 1.5, long: true },
];

const WantView: React.FC<{ t: number }> = ({ t }) => {
  const fn = after(t, P.fn);
  const once = after(t, P.once);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 40, top: 20 }}>
        <ButtonLed press={isDown(WANT_PRESSES, t)} hold={holdAt(WANT_PRESSES.slice(1), t)} led={ledAt(WANT_PRESSES, t, 0.35)} w={520} h={280} size={130} />
      </div>
      <div style={{ position: 'absolute', left: 600, top: 60, display: 'grid', gap: 20 }}>
        <div style={{ ...fadeUp(after(t, P.short)), ...mono(26, C.amber, { fontWeight: 700 }) }}>short press → LED on / off</div>
        <div style={{ ...fadeUp(after(t, P.long)), ...mono(26, C.amber, { fontWeight: 700 }) }}>long press → a blink</div>
      </div>
      <div style={{ position: 'absolute', left: 40, top: 360, width: 820, ...fadeUp(fn) }}>
        <div style={{ padding: '22px 26px', borderRadius: 16, border: `2px solid ${C.cyan}`, background: hexA(C.cyan, 0.08) }}>
          <div style={mono(32, C.cyan, { fontWeight: 700 })}>watch_button()</div>
          <div style={{ fontSize: 26, color: C.ink, marginTop: 8 }}>a function of its own: tells a short press from a long one</div>
        </div>
        <div style={{ marginTop: 22, ...fadeUp(once) }}>
          <Verdict ok p={once} size={26}>
            written once
          </Verdict>
        </div>
      </div>
    </div>
  );
};

const HeldView: React.FC<{ t: number }> = ({ t }) => {
  const a: Press = { down: P.adds, up: P.adds + 0.6 };
  const b: Press = { down: P.thousand - 1.0, up: P.second + 0.9 };
  const cur = [a, b].find((p) => t >= p.down && t < p.up);
  const held = cur ? Math.floor((t - cur.down) * 100) * 10 : 0;
  // both results stay up once they've happened: a let go under 1000, b reaching 1000
  const shortP = after(t, a.up, 0.4);
  const longP = after(t, b.down + 1.0, 0.4);
  const BX = 60;
  const BW = 740;
  const fill = Math.min(1, held / 1000);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 30, top: 10 }}>
        <ButtonLed press={!!cur} hold={cur ? Math.min(1, held / 1000) : 0} led={0} w={260} h={250} size={120} labels={false} showLed={false} />
      </div>
      <div style={{ position: 'absolute', left: 330, top: 60 }}>
        <div style={mono(28, C.muted)}>held =</div>
        <div style={mono(110, C.cyan, { fontWeight: 800, fontVariantNumeric: 'tabular-nums' })}>{String(held).padStart(4, '\u2007')}</div>
      </div>
      <svg width={RW} height={200} style={{ position: 'absolute', left: 0, top: 300 }}>
        <rect x={BX} y={40} width={BW} height={36} rx={10} fill={hexA(C.muted, 0.15)} stroke={hexA(C.muted, 0.4)} />
        <rect x={BX} y={40} width={BW * fill} height={36} rx={10} fill={held >= 1000 ? GREEN : C.cyan} opacity={0.8} />
        <line x1={BX + BW} y1={20} x2={BX + BW} y2={96} stroke={C.amber} strokeWidth={4} />
        <text x={BX} y={124} style={mono(22, C.muted)}>
          0
        </text>
        <text x={BX + BW} y={124} textAnchor="end" style={mono(22, C.amber, { fontWeight: 700 })}>
          1000 ms = 1 s
        </text>
        <text x={BX} y={170} style={mono(22, C.muted)}>
          + 10 on every pass of the loop, while the button is down
        </text>
      </svg>
      <div style={{ position: 'absolute', left: 60, top: 500, fontSize: 32, fontWeight: 700, display: 'grid', gap: 14 }}>
        <span style={{ color: C.amber, ...fadeUp(shortP) }}>let go under 1000 → a short press</span>
        <span style={{ color: GREEN, ...fadeUp(longP) }}>held reaches 1000 → a long press</span>
      </div>
    </div>
  );
};

const RunView: React.FC<{ t: number }> = ({ t }) => {
  const pr = PROBLEM_PRESSES;
  const works = after(t, P.works);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 30, top: 0 }}>
        <ButtonLed press={isDown(pr, t)} hold={holdAt(pr.filter((p) => p.long), t)} led={ledAt(pr, t)} w={460} h={250} size={120} />
      </div>
      <div style={{ position: 'absolute', left: 20, top: 270, width: 860 }}>
        <Monitor t={t} lines={LOG_TRY.map((text, i) => ({ at: pressLogAt(pr[i])!, text }))} size={24} minLines={4} label="monitor · recorded in QEMU · presses simulated" />
      </div>
      <div style={{ position: 'absolute', left: 20, top: 520, width: 860, display: 'grid', gap: 16 }}>
        <Verdict ok p={works} size={27}>
          it works: short presses switch the LED, the long press blinks it
        </Verdict>
      </div>
    </div>
  );
};

/** a thumbnail of watch_button: grey rows = the button code, amber rows = the lines inside it that belong to one program */
const Thumb: React.FC<{ x: number; title: string; sub: string; mine: string; p: number; color?: string; locked?: number }> = ({ x, title, sub, mine, p, color = C.amber, locked = 0 }) => {
  const rows = [0.7, 0.5, 0.62, 0.45, 0.55, 0.8, 0.8, 0.6, 0.4, 0.66, 0.66, 0.5, 0.35];
  const own = [5, 6, 9, 10];
  return (
    <div style={{ position: 'absolute', left: x, top: 20, width: 270, ...fadeUp(p, 20) }}>
      <div style={{ ...mono(20, C.cyan, { fontWeight: 700 }), marginBottom: 4 }}>{title}</div>
      <div style={{ fontSize: 18, color: C.muted, marginBottom: 10 }}>{sub}</div>
      <div style={{ position: 'relative', padding: 16, borderRadius: 12, border: `1.5px solid ${hexA(C.cyan, 0.6)}`, background: 'rgba(6,3,18,.7)' }}>
        {rows.map((wd, i) => (
          <div key={i} style={{ height: 12, width: `${wd * 100}%`, marginBottom: 9, marginLeft: own.includes(i) ? 40 : i > 1 ? 20 : 0, borderRadius: 4, background: own.includes(i) ? color : hexA(C.muted, 0.45) }} />
        ))}
        {locked > 0 && (
          <div style={{ position: 'absolute', inset: 0, borderRadius: 12, background: hexA('#000000', 0.45 * locked), display: 'grid', placeItems: 'center', opacity: locked }}>
            <svg width={90} height={110} viewBox="-45 -60 90 110">
              <path d="M -24 -10 L -24 -30 A 24 24 0 0 1 24 -30 L 24 -10" fill="none" stroke={C.ink} strokeWidth={8} />
              <rect x={-36} y={-12} width={72} height={58} rx={8} fill={C.muted} stroke={C.ink} strokeWidth={3} />
              <circle cx={0} cy={14} r={7} fill="#1a1c20" />
            </svg>
          </div>
        )}
      </div>
      <div style={{ ...mono(17, color), marginTop: 8 }}>■ {mine}</div>
    </div>
  );
};

const CopyView: React.FC<{ t: number }> = ({ t }) => {
  const copy = after(t, P.copy);
  const diff = after(t, P.different);
  const some = after(t, P.someone);
  const cant = after(t, P.cant);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <Thumb x={10} title="watch_button" sub="this program" mine="your LED lines" p={after(t, P.full - 0.2)} />
      <Thumb x={310} title="watch_button (a copy)" sub="a program that counts" mine="different lines" p={copy} color="#ff9e6e" />
      <Thumb x={610} title="watch_button" sub="written by someone else" mine="their code" p={some} color={hexA(C.muted, 0.45)} locked={cant} />
      <div style={{ position: 'absolute', left: 10, top: 470, width: 880, display: 'grid', gap: 16 }}>
        <Verdict ok={false} p={diff} size={25}>
          a copy of the button code for every program
        </Verdict>
        <Verdict ok={false} p={cant} size={25}>
          code someone else wrote: you can't put your lines in it
        </Verdict>
      </div>
    </div>
  );
};

const QuestionView: React.FC<{ t: number }> = ({ t }) => {
  const q = after(t, P.question, 0.5);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', alignContent: 'center', gap: 24, ...fadeUp(q, 14) }}>
      <span style={mono(140, C.amber, { fontWeight: 800 })}>?</span>
      <div style={{ fontSize: 34, color: C.ink, textAlign: 'center', lineHeight: 1.4, maxWidth: 780 }}>
        how can the button code run <b style={{ color: C.amber }}>your code</b>, without your code inside it?
      </div>
    </div>
  );
};
