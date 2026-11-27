/**
 * 4 · gpio_reset_pin(LED) — a known starting point.
 *
 *   name     `#define LED GPIO_NUM_2`: LED is just our name for the pin
 *   module   GPIO number ≠ module pin number: the WROOM-32E, all 38 pins; IO2 = pin 24
 *   count    34 GPIO pins, 28 can be outputs (34–39 input only)
 *   state    what reset leaves the pin as, in plain words (state card) + the pull-up picture:
 *            a plain GPIO pin · not listening · not driving · weak pull-up on, so it isn't floating
 *
 * FACTS: WROOM-32E datasheet Table 3; soc_caps.h masks; gpio.c gpio_reset_pin (researched, not shown).
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { Explainer, GREEN, mono, RED, VIEW_H as H, VIEW_W as W } from '../../components/Explainer';
import { C, FONT, hexA } from '../../theme/palette';
import { Wroom, wroomPinXY } from './board';
import { after, CodeBlock } from './parts';
import { FPS, MODULE_PIN, RESET as S, sceneDur } from './timeline';

export const Reset: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const V = S.views;
  return (
    <Explainer
      t={t}
      frames={Math.round(sceneDur('reset') * FPS)}
      kicker="A known start · gpio_reset_pin()"
      code={S.code}
      run={S.run}
      args={S.args.map((a) => ({ ...a, sub: t < S.module.pin24 ? a.sub : 'module pin 24 · labelled IO2', color: C.pink }))}
      captions={S.captions}
      views={[
        { at: V.name, component: NameView, active: [0], label: 'LED is a name for the pin', accent: C.pink, right: () => 'main/main.c' },
        { at: V.module, component: ModuleView, active: [0], label: 'pin number vs GPIO number', accent: C.pink, right: () => 'ESP32-WROOM-32E · datasheet table 3' },
        { at: V.count, component: CountView, active: [0], label: 'how many GPIO pins', accent: C.pink, right: () => 'ESP32' },
        { at: V.state, component: StateView, active: [0], label: 'what reset leaves the pin as', accent: C.cyan },
      ]}
    />
  );
};

// ── views ─────────────────────────────────────────────────────────────────

const NAME_CODE = ['#define LED GPIO_NUM_2', '', 'void app_main(void)', '{', '    gpio_reset_pin(LED);'];

const NameView: React.FC<{ t: number }> = ({ t }) => {
  const n = S.name;
  const def = after(t, n.define);
  const num = after(t, n.num2);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '760px 1fr', gap: 40, alignItems: 'center', padding: '0 20px' }}>
      <CodeBlock lines={NAME_CODE} t={t} live={def > 0.5 ? 0 : 4} liveSince={def > 0.5 ? n.define : 0} size={30} />
      <div style={{ display: 'grid', gap: 18, justifyItems: 'start' }}>
        <div style={{ opacity: def, fontSize: 28, color: C.ink, lineHeight: 1.4 }}>
          <b style={{ color: C.pink }}>LED</b> is a name we made up for our pin.
        </div>
        <div style={{ opacity: num, display: 'grid', gap: 10 }}>
          <div style={{ fontSize: 28, color: C.ink }}>
            Wherever the code says <span style={{ ...mono(28, C.pink) }}>LED</span>, it means <span style={{ ...mono(28, C.pink) }}>GPIO_NUM_2</span>.
          </div>
          <div style={{ fontSize: 22, color: C.muted, lineHeight: 1.4 }}>Change the number here, and the whole program moves to that pin.</div>
        </div>
      </div>
    </div>
  );
};

const MX = 170;
const MY = 14;

const ModuleView: React.FC<{ t: number }> = ({ t }) => {
  const m = S.module;
  const gp = after(t, m.gpio);
  const pos = after(t, m.notPos);
  const hot = after(t, m.pin24);
  const io2 = after(t, m.io2);
  const [px, py] = wroomPinXY(MX, MY, MODULE_PIN);
  const tx = 760;
  return (
    <svg width={W} height={H} style={{ display: 'block', overflow: 'visible' }}>
      <Wroom x={MX} y={MY} hot={hot > 0.5 ? MODULE_PIN : -1} glow={hot} dimOthers={0.6 * hot} />
      {/* leader from pin 24 to the explanation */}
      {hot > 0 && (
        <path
          d={`M ${px + 14} ${py - 4} L ${tx - 30} ${py - 4} L ${tx - 30} 316`}
          fill="none"
          stroke={C.pink}
          strokeWidth={2.5}
          pathLength={1}
          strokeDasharray={`${hot} 1`}
          style={{ filter: `drop-shadow(0 0 6px ${C.pink})` }}
        />
      )}
      <g opacity={gp}>
        <text x={tx} y={70} style={{ fontFamily: FONT.sans, fontSize: 30, fontWeight: 700, fill: C.pink }}>
          GPIO number
        </text>
        <text x={tx} y={104} style={{ fontFamily: FONT.sans, fontSize: 24, fill: C.ink }}>
          what your code uses: <tspan style={mono(24, C.pink)}>GPIO_NUM_2</tspan>
        </text>
      </g>
      <g opacity={pos}>
        <text x={tx} y={170} style={{ fontFamily: FONT.sans, fontSize: 30, fontWeight: 700, fill: C.amber }}>
          pin number
        </text>
        <text x={tx} y={204} style={{ fontFamily: FONT.sans, fontSize: 24, fill: C.ink }}>
          where it sits on the module — a different numbering
        </text>
      </g>
      <g opacity={hot}>
        <text x={tx} y={300} style={mono(40, C.ink, { fontWeight: 700 })}>
          <tspan fill={C.amber}>pin 24</tspan>
          <tspan fill={C.muted}> = </tspan>
          <tspan fill={C.pink} opacity={io2}>IO2</tspan>
          <tspan fill={C.muted} opacity={io2}> = </tspan>
          <tspan fill={C.pink} opacity={io2}>GPIO 2</tspan>
        </text>
        <text x={tx} y={350} opacity={io2} style={{ fontFamily: FONT.sans, fontSize: 22, fill: C.muted }}>
          pins 17–22 are NC: GPIO 6–11 go to the module's flash, not to the edge
        </text>
      </g>
    </svg>
  );
};

const CountView: React.FC<{ t: number }> = ({ t }) => {
  const c = S.count;
  const c34 = after(t, c.has34);
  const c28 = after(t, c.out28);
  const cellW = (W - 140) / 34;
  const gpios = [...Array(20).keys(), 21, 22, 23, 25, 26, 27, 32, 33, 34, 35, 36, 37, 38, 39];
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'center', padding: '0 70px', opacity: c34 }}>
      <div style={{ ...mono(30, C.ink), marginBottom: 24 }}>
        <b>34</b> GPIO pins
        <span style={{ opacity: c28, color: GREEN }}> · 28 can be outputs</span>
        <span style={{ opacity: c28, color: RED }}> · 34–39 input only (listen, can't drive)</span>
      </div>
      <div style={{ display: 'flex' }}>
        {gpios.map((g, i) => {
          const show = after(t, c.has34 + i * 0.025, 0.25);
          const struck = g >= 34 ? c28 : 0;
          return (
            <div
              key={g}
              style={{
                width: cellW - 6,
                marginRight: 6,
                height: 90,
                borderRadius: 8,
                display: 'grid',
                placeItems: 'center',
                opacity: show,
                background: struck > 0 ? hexA(RED, 0.18 * struck) : hexA(GREEN, 0.1 * c28),
                border: `1.5px solid ${struck > 0.5 ? hexA(RED, 0.8) : g === 2 ? C.pink : hexA(C.ink, 0.25)}`,
                ...mono(20, struck > 0.5 ? '#ffc4cf' : C.ink, { fontWeight: 700 }),
                textDecoration: struck > 0.5 ? 'line-through' : undefined,
              }}
            >
              {g}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** the pin, held gently to 3.3 V by the pull-up — or floating when nothing holds it */
const PullUpPicture: React.FC<{ pullup: number; floating: number }> = ({ pullup, floating }) => {
  const W = 760;
  const H = 300;
  const xPin = 300;
  const yPin = 190;
  const on = pullup > 0.5;
  // a wandering trace: what a floating pin reads
  const wander = Array.from({ length: 40 }, (_, i) => {
    const x = xPin + 120 + i * 8;
    const y = yPin - 50 + 50 * (0.5 + 0.5 * Math.sin(i * 0.9) * Math.sin(i * 0.37 + 1.3));
    return `${i ? 'L' : 'M'} ${x} ${y}`;
  }).join(' ');
  return (
    <svg width={W} height={H} style={{ display: 'block', overflow: 'visible' }}>
      <rect x={20} y={10} width={xPin - 60} height={H - 20} rx={18} fill={hexA(C.purple, 0.06)} stroke={hexA(C.muted, 0.35)} strokeDasharray="8 8" />
      <text x={xPin - 60} y={H - 20} textAnchor="end" style={mono(15, C.muted, { letterSpacing: '.18em' })}>
        INSIDE THE ESP32
      </text>
      {/* 3.3 V rail → pull-up resistor → pin */}
      <g opacity={0.3 + 0.7 * pullup}>
        <line x1={60} y1={70} x2={xPin - 120} y2={70} stroke={C.amber} strokeWidth={4} />
        <text x={60} y={56} style={mono(20, C.amber, { fontWeight: 700 })}>
          3.3 V
        </text>
        <path d={`M ${xPin - 120} 70 L ${xPin - 120} 90 l 14 10 l -28 20 l 28 20 l -28 20 l 14 10 L ${xPin - 120} ${yPin}`} fill="none" stroke={on ? C.amber : C.muted} strokeWidth={4} strokeLinejoin="round" />
        <text x={xPin - 140} y={140} textAnchor="end" style={mono(18, on ? C.amber : C.muted)}>
          pull-up
        </text>
        <text x={xPin - 140} y={164} textAnchor="end" style={mono(15, C.muted)}>
          ~45 kΩ · weak
        </text>
        <line x1={xPin - 120} y1={yPin} x2={xPin - 14} y2={yPin} stroke={on ? C.amber : C.muted} strokeWidth={4} />
      </g>
      {/* the pad */}
      <rect x={xPin - 14} y={yPin - 30} width={60} height={60} rx={8} fill={hexA(C.pink, 0.25)} stroke={C.pink} strokeWidth={3} />
      <text x={xPin + 16} y={yPin - 46} textAnchor="middle" style={mono(20, C.pink, { fontWeight: 700 })}>
        GPIO 2
      </text>
      <line x1={xPin + 46} y1={yPin} x2={xPin + 120} y2={yPin} stroke={hexA(C.muted, 0.6)} strokeWidth={4} />
      {/* what the wire does: floating (wanders) vs held high */}
      <g opacity={floating * (1 - pullup)}>
        <path d={wander} fill="none" stroke={RED} strokeWidth={3} />
        <text x={xPin + 120} y={yPin + 70} style={mono(20, RED, { fontWeight: 700 })}>
          floating · drifts between high and low
        </text>
      </g>
      <g opacity={pullup}>
        <line x1={xPin + 120} y1={yPin - 50} x2={xPin + 440} y2={yPin - 50} stroke={C.amber} strokeWidth={4} style={{ filter: `drop-shadow(0 0 8px ${C.amber})` }} />
        <text x={xPin + 120} y={yPin + 70} style={mono(20, C.amber, { fontWeight: 700 })}>
          held gently high · not floating
        </text>
      </g>
      <line x1={xPin + 120} y1={yPin} x2={xPin + 440} y2={yPin} stroke={hexA(C.muted, 0.3)} strokeWidth={2} strokeDasharray="4 6" />
      <text x={xPin + 452} y={yPin - 44} style={mono(16, C.muted)}>
        HIGH
      </text>
      <text x={xPin + 452} y={yPin + 6} style={mono(16, C.muted)}>
        LOW
      </text>
    </svg>
  );
};

const StateView: React.FC<{ t: number }> = ({ t }) => {
  const s = S.state;
  const rows = [
    { at: s.gpio, k: 'what it is', v: 'a plain GPIO pin', c: C.cyan },
    { at: s.input, k: 'listening', v: 'off', c: C.muted },
    { at: s.output, k: 'driving', v: 'off', c: C.muted },
    { at: s.pullup, k: 'pull-up', v: 'on · weak', c: C.amber },
  ];
  const pullup = after(t, s.holds);
  const floating = after(t, s.known);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '620px 1fr', gap: 40, alignItems: 'center' }}>
      <div style={{ display: 'grid', gap: 12, opacity: after(t, s.known) }}>
        <div style={{ fontSize: 24, color: C.ink, marginBottom: 6 }}>
          a <b style={{ color: C.cyan }}>known starting point</b>, whatever the pin was doing before
        </div>
        {rows.map((r) => {
          const p = after(t, r.at, 0.35);
          return (
            <div
              key={r.k}
              style={{
                display: 'grid',
                gridTemplateColumns: '200px 1fr',
                padding: '12px 18px',
                borderRadius: 10,
                opacity: 0.3 + 0.7 * p,
                border: `1px solid ${p > 0.5 ? hexA(r.c, 0.7) : 'rgba(255,255,255,.1)'}`,
                background: p > 0.5 ? hexA(r.c, 0.1) : 'transparent',
                ...mono(26, C.ink),
              }}
            >
              <span style={{ color: C.muted }}>{r.k}</span>
              <span style={{ color: r.c === C.muted ? C.ink : r.c, fontWeight: 700 }}>{r.v}</span>
            </div>
          );
        })}
        <div style={{ opacity: after(t, s.pullup), fontSize: 22, color: C.amber, marginTop: 4, fontFamily: FONT.sans }}>
          pull-up = a large resistor inside the chip, from the pin up to 3.3 V
        </div>
      </div>
      <div style={{ display: 'grid', justifyItems: 'start', opacity: floating }}>
        <PullUpPicture pullup={pullup} floating={after(t, s.known)} />
      </div>
    </div>
  );
};
