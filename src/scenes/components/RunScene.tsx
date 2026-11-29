/**
 * 11 · THE RUN — static, then the real run with espressif/button (lab r1, presses simulated).
 *   bg      app_main returns; the component checks the button every 5 ms in the background
 *   static  led_t led → static led_t led: it stays alive after app_main returns
 *   run     the monitor in real time: version line, Returned from app_main(), the four presses
 *   timing  one press drawn on a time line: your helper's line on release, the component's ~0.19 s
 *           later; the long press at 1 s held for both
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C, FONT, hexA } from '../../theme/palette';
import { after, BigCode, CodeLines, Def, fadeUp, GREEN, mono, RED, RW, Split, Verdict } from './parts';
import { RunPanel } from './replay';
import { FPS, LOG_REGISTRY, PRESSES_MS, REG_FULL, REG_LED_PLAIN, REG_LINE as RL, RUN as N, RUN_START_REGISTRY, sceneDur } from './timeline';

export const Run: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const isStatic = t >= N.static;
  const lines = REG_FULL.map((l, i) => (i === RL.led && !isStatic ? REG_LED_PLAIN : l));
  return (
    <Split
      t={t}
      frames={Math.round(sceneDur('run') * FPS)}
      kicker="The run · espressif/button"
      codeLabel="main/main.c"
      code={
        <CodeLines
          lines={lines}
          t={t}
          size={15}
          lineHeight={1.36}
          foldColor={() => C.cyan}
          strong={isStatic ? ['static led_t'] : []}
          marks={[...(isStatic ? [{ line: RL.led, at: N.static, label: 'static', color: GREEN }] : [])]}
          dim={t >= N.run ? [] : []}
        />
      }
      views={[
        { at: 0.3, component: BgView, label: 'app_main returns now', accent: C.cyan },
        { at: N.still, component: StaticView, label: 'static', accent: GREEN },
        { at: N.run, component: RunView, label: 'run it · the same presses', accent: GREEN, right: () => 'real time' },
        { at: N.fifth - 0.3, component: TimingView, label: 'one press, two ways', accent: C.amber, right: () => 'from the two runs' },
      ]}
      captions={N.captions}
    />
  );
};

const BgView: React.FC<{ t: number }> = ({ t }) => {
  const ret = after(t, N.returns);
  const five = after(t, N.five);
  const W = RW - 20;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg width={W} height={380} style={{ marginTop: 40 }}>
        <text x={0} y={40} style={mono(24, C.cyan, { fontWeight: 700 })}>
          app_main
        </text>
        <rect x={200} y={16} width={160 * ret + 40} height={34} rx={8} fill={hexA(C.cyan, 0.3)} stroke={C.cyan} strokeWidth={2} />
        <text x={420} y={42} style={mono(22, GREEN)} opacity={ret}>
          returns ✓
        </text>
        <text x={0} y={170} style={mono(24, C.amber, { fontWeight: 700 })} opacity={five}>
          button
        </text>
        <text x={0} y={198} style={mono(18, C.muted)} opacity={five}>
          component
        </text>
        {Array.from({ length: 40 }, (_, i) => (
          <line key={i} x1={200 + i * 16} y1={150} x2={200 + i * 16} y2={186} stroke={C.amber} strokeWidth={3} opacity={five * after(t, N.five + i * 0.03, 0.2)} />
        ))}
        <text x={200} y={232} style={mono(20, C.amber)} opacity={five}>
          a check every 5 ms, in the background
        </text>
      </svg>
      <div style={{ marginTop: 10, ...fadeUp(after(t, N.background)) }}>
        <Verdict ok p={after(t, N.background)} size={24}>
          app_main isn’t stuck any more
        </Verdict>
      </div>
    </div>
  );
};

const StaticView: React.FC<{ t: number }> = ({ t }) => {
  const s = after(t, N.static);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'start', gap: 22, paddingTop: 30 }}>
      <div style={{ fontSize: 26, color: C.ink }}>
        toggle and blink use <b style={mono(26, C.amber)}>&led</b> after app_main has returned
      </div>
      <BigCode line={REG_LED_PLAIN.trim()} size={24} color={s > 0.5 ? RED : undefined} />
      <BigCode line={REG_FULL[RL.led].trim()} size={24} strong={['static']} accent={GREEN} p={s} />
      <Def term="static" def="keeps led alive after app_main has returned" p={after(t, N.alive)} size={26} color={GREEN} />
    </div>
  );
};

const RunView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0 }}>
    <RunPanel t={t} t0={N.t0} start={RUN_START_REGISTRY} logs={LOG_REGISTRY} size={17} minLines={6} />
    <div style={{ marginTop: 20, display: 'grid', gap: 12 }}>
      <Verdict ok p={after(t, N.straight)} size={22}>
        app_main returns straight away
      </Verdict>
      <Verdict ok p={after(t, N.long)} size={22}>
        the long press: after 1 s held
      </Verdict>
    </div>
  </div>
);

/** one press on a time line: 0 … 1.6 s after the press starts */
const TimingView: React.FC<{ t: number }> = ({ t }) => {
  const [a, b] = PRESSES_MS[0];
  const X0 = 40;
  const X1 = RW - 60;
  const ms = (m: number) => X0 + ((m - 800) / 900) * (X1 - X0);
  const helperAt = 1200; // lab h1: 2713 − 1513
  const compAt = 1390; // lab r1: 2914 − 1524
  const p1 = after(t, N.fifth - 0.2);
  const p2 = after(t, N.waits);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg width={RW} height={420} style={{ marginTop: 30 }}>
        <rect x={ms(a)} y={60} width={ms(b) - ms(a)} height={40} rx={6} fill={hexA(C.pink, 0.4)} stroke={C.pink} strokeWidth={2} />
        <text x={ms(a)} y={46} style={mono(20, C.pink)}>
          button down
        </text>
        <line x1={X0} y1={140} x2={X1} y2={140} stroke={hexA(C.muted, 0.6)} strokeWidth={2} />
        {[800, 1000, 1200, 1400, 1600].map((m) => (
          <g key={m}>
            <line x1={ms(m)} y1={134} x2={ms(m)} y2={146} stroke={C.muted} strokeWidth={2} />
            <text x={ms(m)} y={172} textAnchor="middle" style={mono(16, C.muted)}>
              {(m / 1000).toFixed(1)} s
            </text>
          </g>
        ))}
        <g opacity={p1}>
          <line x1={ms(helperAt)} y1={190} x2={ms(helperAt)} y2={240} stroke={C.cyan} strokeWidth={3} />
          <text x={ms(helperAt) - 10} y={262} textAnchor="end" style={mono(18, C.cyan)}>
            your helper: on release
          </text>
          <line x1={ms(compAt)} y1={190} x2={ms(compAt)} y2={300} stroke={C.amber} strokeWidth={3} />
          <text x={ms(compAt) + 10} y={322} style={mono(18, C.amber)}>
            the component: +0.19 s
          </text>
          <path d={`M ${ms(helperAt)} 205 L ${ms(compAt)} 205`} stroke={C.amber} strokeWidth={2} strokeDasharray="5 5" />
        </g>
      </svg>
      <div style={{ ...fadeUp(p2), fontSize: 24, color: C.ink, paddingLeft: 20, fontFamily: FONT.sans }}>
        it waits to see if a <b style={{ color: C.amber }}>second click</b> is coming (a double click)
      </div>
    </div>
  );
};
