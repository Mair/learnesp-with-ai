/**
 * 6 · ARG — the void pointer that carries your data.
 *   need    toggle needs led's pin and state; led is a struct in app_main (address from lab v7)
 *   voidp   watch_button can't know led_t → void pointer = an address with no type attached
 *   back    &led goes into watch_button's arg; it hands the same address back on every call
 *   turn    led_t *led = arg; → a pointer to your struct again · led->on
 *   count   the same watch_button, another program: count_press / reset_count / &presses (lab v2)
 *   same    watch_button unchanged · ESP-IDF calls that take a callback often take a void pointer
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C, FONT, hexA } from '../../theme/palette';
import { after, alongArrow, Arrow, BigCode, clamp01, CodeLines, Def, fadeUp, GREEN, Monitor, mono, RED, RW, Slip, Split, TactSwitch, Verdict } from './parts';
import { ADDR_LED, ARG as S, ARG_PRESSES, CODE_COUNT, CODE_MINE, FPS, hex, holdAt, isDown, LOG_COUNT, MINE, pressLogAt, sceneDur } from './timeline';

export const Arg: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const V = S.views;
  const counter = t >= S.count.counter;
  return (
    <Split
      t={t}
      frames={Math.round(sceneDur('arg') * FPS)}
      kicker="Your data · void *arg"
      accent="cyan"
      codeLabel={counter ? 'main.c · another program, the same button code' : 'main.c · your code'}
      code={
        counter ? (
          <CodeLines
            lines={CODE_COUNT}
            t={t}
            size={19}
            lineHeight={1.38}
            strong={['count_press, reset_count, &presses']}
            marks={[
              { line: 0, at: S.count.counts, label: 'a short press' },
              { line: 7, at: S.count.resets, label: 'a long press' },
              { line: 2, at: S.count.presses, label: 'arg → an int pointer', color: C.cyan },
              { line: 9, at: S.count.presses, color: C.cyan },
              // no label: the line is too long for one, and the panel's label says it
              { line: 17, at: S.count.counter },
            ]}
          />
        ) : (
          <CodeLines
            lines={CODE_MINE}
            t={t}
            size={18}
            lineHeight={1.38}
            strong={t >= S.need.led ? ['&led'] : []}
            marks={[
              { line: MINE.led, at: S.need.led, label: 'led, in app_main', color: C.cyan },
              ...MINE.struct.map((line) => ({ line, at: S.need.led, color: C.cyan })),
              { line: MINE.back, at: S.turn.line, label: 'arg → your struct' },
              { line: MINE.on, at: S.turn.arrow, label: 'led->on' },
            ]}
          />
        )
      }
      views={[
        { at: V.need, component: NeedView, label: 'what toggle needs', accent: C.cyan, right: () => 'address from a QEMU run' },
        { at: V.voidp, component: VoidView, label: 'a void pointer', accent: C.cyan },
        { at: V.back, component: BackView, label: 'handed back on every call', accent: C.cyan },
        { at: V.turn, component: TurnView, label: 'turned back into your pointer', accent: C.amber },
        { at: V.count, component: CountView, label: 'another program · run', accent: GREEN, right: () => 'presses simulated' },
        { at: V.same, component: SameView, label: 'the button code didn\'t change', accent: GREEN },
      ]}
      captions={S.captions}
    />
  );
};

/** led's struct box (SVG, top-left x,y): the address above, .pin and .on inside */
const LedBox: React.FC<{ x: number; y: number; t: number; pinLit?: number; onLit?: number; frame?: number; on?: string }> = ({ x, y, pinLit = 0, onLit = 0, frame = 1, on = '0' }) => (
  <g>
    <text x={x} y={y - 14} style={mono(20, C.cyan)}>
      {hex(ADDR_LED)}
    </text>
    <rect x={x} y={y} width={360} height={170} rx={14} fill={hexA(C.cyan, 0.08)} stroke={C.cyan} strokeWidth={1.5 + 1.5 * frame} />
    <text x={x + 20} y={y + 40} style={mono(24, C.cyan, { fontWeight: 700 })}>
      led · a led_t
    </text>
    <rect x={x + 14} y={y + 60} width={332} height={44} rx={8} fill={hexA(C.pink, 0.1 + 0.2 * pinLit)} stroke={hexA(C.pink, 0.3 + 0.7 * pinLit)} />
    <text x={x + 28} y={y + 90} style={mono(24, C.ink)}>
      .pin = <tspan style={{ fill: C.pink, fontWeight: 700 }}>GPIO_NUM_2</tspan>
    </text>
    <rect x={x + 14} y={y + 112} width={332} height={44} rx={8} fill={hexA(C.amber, 0.1 + 0.2 * onLit)} stroke={hexA(C.amber, 0.3 + 0.7 * onLit)} />
    <text x={x + 28} y={y + 142} style={mono(24, C.ink)}>
      .on = <tspan style={{ fill: C.amber, fontWeight: 700 }}>{on}</tspan>
      <tspan style={{ fill: C.muted }}> (off)</tspan>
    </text>
  </g>
);

const NeedView: React.FC<{ t: number }> = ({ t }) => {
  const n = S.need;
  return (
    <svg width={RW} height={700}>
      <g opacity={after(t, n.pin - 0.6)}>
        <rect x={530} y={70} width={340} height={110} rx={14} fill={hexA(C.amber, 0.1)} stroke={C.amber} strokeWidth={2} />
        <text x={550} y={115} style={mono(28, C.amber, { fontWeight: 800 })}>
          toggle(arg)
        </text>
        <text x={550} y={155} style={mono(20, C.ink)}>
          switches the LED
        </text>
      </g>
      <g opacity={after(t, n.pin)}>
        <text x={540} y={250} style={mono(26, C.ink)}>
          which pin? <tspan style={{ fill: C.pink }}>?</tspan>
        </text>
      </g>
      <g opacity={after(t, n.on)}>
        <text x={540} y={300} style={mono(26, C.ink)}>
          on or off right now? <tspan style={{ fill: C.amber }}>?</tspan>
        </text>
      </g>
      <g opacity={after(t, n.led - 0.3)}>
        <text x={20} y={60} style={mono(22, C.muted)}>
          in app_main
        </text>
        <LedBox x={20} y={120} t={t} pinLit={after(t, n.pin)} onLit={after(t, n.on)} frame={after(t, n.led)} />
      </g>
      <g opacity={after(t, n.led)}>
        <text x={20} y={360} style={mono(26, C.ink)}>
          the answers live in <tspan style={{ fill: C.cyan, fontWeight: 700 }}>led</tspan>, a struct in app_main
        </text>
      </g>
    </svg>
  );
};

const VoidView: React.FC<{ t: number }> = ({ t }) => {
  const v = S.voidp;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 20, top: 20, width: 420, padding: '20px 24px', borderRadius: 16, border: `2px solid ${C.cyan}`, background: hexA(C.cyan, 0.06), ...fadeUp(after(t, v.once - 0.4)) }}>
        <div style={mono(26, C.cyan, { fontWeight: 700 })}>watch_button</div>
        <div style={{ fontSize: 22, color: C.ink, marginTop: 8 }}>written once, for any program</div>
        <div style={{ marginTop: 16, ...mono(24, RED, { fontWeight: 700 }), opacity: after(t, v.know) }}>✗ led_t? it can't know it</div>
      </div>
      <div style={{ position: 'absolute', left: 480, top: 40, ...fadeUp(after(t, v.voidp)) }}>
        <BigCode line="void *arg" size={56} strong={['void *']} />
      </div>
      <svg width={RW} height={300} style={{ position: 'absolute', left: 0, top: 250 }} opacity={after(t, v.noType)}>
        <Slip x={250} y={70} text={hex(ADDR_LED)} w={260} rot={-2} />
        <text x={420} y={60} style={mono(24, C.ink)}>
          an address
        </text>
        <text x={420} y={96} style={mono(24, C.muted)}>
          type: <tspan style={{ fill: RED }}>none attached</tspan>
        </text>
      </svg>
      <div style={{ position: 'absolute', left: 20, top: 430, width: 860 }}>
        <Def term="void pointer" def="an address with no type attached: it can point at anything" p={after(t, v.noType)} size={30} color={C.cyan} />
      </div>
    </div>
  );
};

const BackView: React.FC<{ t: number }> = ({ t }) => {
  const b = S.back;
  const into = clamp01((t - b.keeps) / 0.9);
  const out1 = clamp01((t - b.back) / 0.9);
  const out2 = clamp01((t - b.every) / 0.9);
  const AX = 80;
  const AY = 120;
  const WX = 440;
  const WY = 300;
  const T1 = { x: 140, y: 560 };
  const T2 = { x: 640, y: 560 };
  const mv = (u: number, x1: number, y1: number, x2: number, y2: number, bend: number) => alongArrow(x1, y1, x2, y2, u, bend);
  const [ix, iy] = mv(into, AX + 120, AY + 40, WX + 140, WY + 70, -60);
  const [o1x, o1y] = mv(out1, WX + 140, WY + 100, T1.x + 120, T1.y + 20, 40);
  const [o2x, o2y] = mv(out2, WX + 140, WY + 100, T2.x + 120, T2.y + 20, 40);
  const chip = (x: number, y: number, op = 1) => (
    <g transform={`translate(${x} ${y})`} opacity={op}>
      <rect x={-90} y={-20} width={180} height={40} rx={8} fill="#fff7c9" stroke="#d8c46a" strokeWidth={2} />
      <text x={0} y={8} textAnchor="middle" style={{ fontFamily: FONT.mono, fontSize: 20, fill: '#3a3320', fontWeight: 700 }}>
        {hex(ADDR_LED)}
      </text>
    </g>
  );
  return (
    <svg width={RW} height={720}>
      {/* app_main: &led */}
      <rect x={AX} y={AY - 50} width={300} height={130} rx={14} fill={hexA(C.amber, 0.06)} stroke={hexA(C.amber, 0.6)} strokeWidth={2} />
      <text x={AX + 20} y={AY - 14} style={mono(22, C.amber, { fontWeight: 700 })}>
        app_main
      </text>
      <text x={AX + 20} y={AY + 26} style={mono(24, C.ink)}>
        &led
      </text>
      {/* watch_button: keeps it in arg */}
      <rect x={WX} y={WY - 40} width={420} height={170} rx={14} fill={hexA(C.cyan, 0.06)} stroke={C.cyan} strokeWidth={2} />
      <text x={WX + 20} y={WY} style={mono(22, C.cyan, { fontWeight: 700 })}>
        watch_button
      </text>
      <text x={WX + 20} y={WY + 76} style={mono(24, C.ink)}>
        arg =
      </text>
      {into >= 1 && chip(WX + 210, WY + 70)}
      <text x={WX + 20} y={WY + 116} opacity={after(t, b.looks)} style={mono(18, C.muted)}>
        never looks inside
      </text>
      {into > 0 && into < 1 && chip(ix, iy)}
      {/* your functions get it back */}
      {[
        { p: T1, name: 'toggle(arg)', u: out1, xy: [o1x, o1y] },
        { p: T2, name: 'blink(arg)', u: out2, xy: [o2x, o2y] },
      ].map((f) => (
        <g key={f.name} opacity={after(t, b.back - 0.4)}>
          <rect x={f.p.x} y={f.p.y - 40} width={240} height={110} rx={12} fill={hexA(C.amber, f.u >= 1 ? 0.18 : 0.06)} stroke={C.amber} strokeWidth={2} />
          <text x={f.p.x + 20} y={f.p.y - 6} style={mono(24, C.amber, { fontWeight: 800 })}>
            {f.name}
          </text>
          {f.u >= 1 && chip(f.p.x + 120, f.p.y + 40)}
          {f.u > 0 && f.u < 1 && chip(f.xy[0], f.xy[1])}
        </g>
      ))}
      <text x={20} y={700} opacity={after(t, b.every)} style={mono(24, GREEN, { fontWeight: 700 })}>
        the same address, handed back on every call
      </text>
    </svg>
  );
};

const TurnView: React.FC<{ t: number }> = ({ t }) => {
  const u = S.turn;
  const arrowP = clamp01((t - u.struct) / 0.6);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 20, top: 10, ...fadeUp(after(t, u.line - 0.3)) }}>
        <BigCode line="led_t *led = arg;" size={50} strong={['led_t *led']} />
      </div>
      <div style={{ position: 'absolute', left: 20, top: 110, display: 'grid', gap: 10, width: 870 }}>
        <Def term="arg" def={`a void pointer: ${hex(ADDR_LED)}, no type`} p={after(t, u.line)} size={25} color={C.cyan} />
        <Def term="led_t *led" def="the same address, as a pointer to your led_t" p={after(t, u.struct)} size={25} color={C.amber} />
      </div>
      <svg width={RW} height={420} style={{ position: 'absolute', left: 0, top: 230 }}>
        <g opacity={after(t, u.struct - 0.2)}>
          <rect x={20} y={110} width={200} height={70} rx={10} fill={hexA(C.amber, 0.12)} stroke={C.amber} strokeWidth={2} />
          <text x={120} y={153} textAnchor="middle" style={mono(26, C.amber, { fontWeight: 800 })}>
            led
          </text>
          <text x={120} y={210} textAnchor="middle" style={mono(18, C.muted)}>
            in toggle
          </text>
        </g>
        <Arrow x1={222} y1={140} x2={440} y2={110} p={arrowP} bend={-40} />
        <LedBox x={450} y={50} t={t} onLit={after(t, u.arrow)} />
        <g opacity={after(t, u.arrow)}>
          <text x={20} y={280} style={mono(28, C.ink, { fontWeight: 700 })}>
            led<tspan style={{ fill: C.amber }}>-&gt;on</tspan> = the LED's state
          </text>
          <text x={20} y={318} style={mono(20, C.muted)}>
            -&gt; reaches a field through a pointer, as in the pointers video
          </text>
        </g>
        <g opacity={after(t, u.state)}>
          <text x={20} y={380} style={mono(20, C.muted)}>
            you'll also see it written (led_t *)arg:
          </text>
          <text x={20} y={410} style={mono(20, C.muted)}>
            the type in brackets, a cast · it does the same
          </text>
        </g>
      </svg>
    </div>
  );
};

const CountView: React.FC<{ t: number }> = ({ t }) => {
  const pr = ARG_PRESSES;
  const logs = pr.slice(0, 4).map((p) => pressLogAt(p)!);
  // the count: +1 per short press, 0 on the long press
  let n = 0;
  pr.slice(0, 4).forEach((p, i) => {
    if (t >= logs[i]) n = p.long ? 0 : n + 1;
  });
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg width={300} height={250} style={{ position: 'absolute', left: 10, top: 10 }}>
        <TactSwitch x={130} y={115} press={isDown(pr, t) ? 1 : 0} size={120} />
        {holdAt(pr.filter((p) => p.long), t) > 0 && (
          <circle cx={130} cy={115} r={86} fill="none" stroke={holdAt(pr.filter((p) => p.long), t) >= 1 ? GREEN : C.amber} strokeWidth={6} pathLength={1} strokeDasharray={`${holdAt(pr.filter((p) => p.long), t)} 1`} transform="rotate(-90 130 115)" />
        )}
        <text x={130} y={236} textAnchor="middle" style={mono(18, C.muted)}>
          button · GPIO 18
        </text>
      </svg>
      <div style={{ position: 'absolute', left: 330, top: 30 }}>
        <div style={mono(26, C.muted)}>presses</div>
        <div style={mono(100, C.amber, { fontWeight: 800 })}>{n}</div>
      </div>
      <div style={{ position: 'absolute', left: 560, top: 40, width: 330, ...fadeUp(after(t, S.count.presses)) }}>
        <div style={{ fontSize: 24, color: C.ink, lineHeight: 1.4 }}>
          arg = <b style={{ color: C.cyan, fontFamily: FONT.mono }}>&amp;presses</b>
          <br />
          <span style={{ color: C.muted }}>the address of an int</span>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 20, top: 280, width: 860 }}>
        <Monitor t={t} lines={LOG_COUNT.map((text, i) => ({ at: logs[i], text }))} size={24} minLines={4} label="monitor · recorded in QEMU · presses simulated" />
      </div>
    </div>
  );
};

const SameView: React.FC<{ t: number }> = ({ t }) => {
  const s = S.same;
  const feeder = (x: number, title: string, line: string, col: string) => (
    <div style={{ position: 'absolute', left: x, top: 20, width: 420, padding: '16px 20px', borderRadius: 14, border: `1.5px solid ${hexA(col, 0.7)}`, background: hexA(col, 0.07) }}>
      <div style={mono(20, col, { fontWeight: 700 })}>{title}</div>
      <div style={{ ...mono(19, C.ink), marginTop: 8 }}>{line}</div>
    </div>
  );
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {feeder(0, 'the LED program', 'toggle, blink, &led', C.amber)}
      {feeder(460, 'the counter program', 'count_press, reset_count, &presses', '#ff9e6e')}
      <svg width={RW} height={300} style={{ position: 'absolute', left: 0, top: 0 }}>
        <Arrow x1={210} y1={130} x2={400} y2={235} p={1} color={hexA(C.ink, 0.7)} bend={10} width={3} />
        <Arrow x1={670} y1={130} x2={500} y2={235} p={1} color={hexA(C.ink, 0.7)} bend={10} width={3} />
      </svg>
      <div style={{ position: 'absolute', left: 230, top: 240, width: 440, padding: '20px 24px', borderRadius: 16, border: `2px solid ${C.cyan}`, background: hexA(C.cyan, 0.08), textAlign: 'center' }}>
        <div style={mono(30, C.cyan, { fontWeight: 700 })}>watch_button</div>
        <div style={{ fontSize: 22, color: C.ink, marginTop: 6 }}>the same lines, for both</div>
      </div>
      <div style={{ position: 'absolute', left: 20, top: 400, width: 860, display: 'grid', gap: 18 }}>
        <Verdict ok p={after(t, s.change)} size={26}>
          watch_button didn't change at all
        </Verdict>
        <div style={{ ...fadeUp(after(t, s.espidf)), fontSize: 26, color: C.ink, lineHeight: 1.4 }}>
          ESP-IDF calls that take a callback often take a <b style={{ color: C.cyan, fontFamily: FONT.mono }}>void *</b> as well
        </div>
        <div style={{ ...fadeUp(after(t, s.carries)), fontSize: 26, color: C.muted }}>it carries your data to your function</div>
      </div>
    </div>
  );
};
