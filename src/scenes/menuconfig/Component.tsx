/**
 * 9 · A COMPONENT'S SETTINGS — espressif/button's menu, Component config → IoT Button (lab/screens/iot.txt):
 * (1500) BUTTON LONG PRESS TIME (MS); your struct's 1000 wins; btn_cfg = { 0 } → the menu's 1500 (lab l0:
 * the long press 1.5 s into the hold); 1000 in the menu (lab l1: 1.0 s), the time out of your code.
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C, FONT, hexA } from '../../theme/palette';
import { after, BigCode, fadeUp, GREEN, MenuWalk, mono, Monitor, Stage, SW, Verdict } from './parts';
import { COMPONENT as K, FPS, HOLD, LONG_L0, LONG_L1, sceneDur } from './timeline';

export const Component: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  return (
    <Stage
      t={t}
      frames={Math.round(sceneDur('component') * FPS)}
      kicker="A component’s settings · IoT Button"
      accent="amber"
      views={[
        { at: K.views.menu, component: MenuView, label: 'idf.py menuconfig · Component config', accent: C.amber, right: () => 'drawn from the real screen' },
        { at: K.views.struct, component: StructView, label: 'the long press time', accent: C.amber },
        { at: K.views.zero, component: ZeroView, label: 'left out of the struct', accent: C.cyan, right: () => 'recorded in QEMU · presses simulated' },
        { at: K.views.menu1000, component: Menu1000View, label: '1000 in the menu', accent: GREEN, right: () => 'recorded in QEMU · presses simulated' },
      ]}
      captions={K.captions}
    />
  );
};

const MenuView: React.FC<{ t: number }> = ({ t }) => {
  const steps = [
    { at: 0, screen: 'top', sel: 0 },
    { at: K.under, screen: 'top', sel: 9 },
    { at: K.under + 0.6, screen: 'cc', sel: 1 },
    { at: K.iot - 0.4, screen: 'cc', sel: 13 },
    { at: K.iot + 0.4, screen: 'iot', sel: 1 },
  ];
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <MenuWalk t={t} steps={steps} width={1250} height={640} size={22} />
      <div style={{ position: 'absolute', left: 1280, top: 30, width: 360, display: 'grid', gap: 20 }}>
        <div style={{ fontSize: 26, color: C.ink, ...fadeUp(after(t, K.bring)) }}>components bring settings too</div>
        <div style={{ ...mono(24, C.cyan, { fontWeight: 700 }), ...fadeUp(after(t, K.under)) }}>Component config → IoT Button</div>
        <div style={{ fontSize: 22, color: C.muted, ...fadeUp(after(t, K.iot)) }}>espressif/button, from the components video</div>
      </div>
    </div>
  );
};

const StructView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0 }}>
    <MenuWalk t={t} steps={[{ at: 0, screen: 'iot', sel: 4 }]} width={1000} height={470} size={21} rowMark={{ row: 4, p: after(t, K.fifteen) }} />
    <div style={{ position: 'absolute', left: 1030, top: 20, width: 610, display: 'grid', gap: 18 }}>
      <div style={{ fontSize: 26, color: C.ink, ...fadeUp(after(t, K.fifteen)) }}>
        <b style={mono(28, C.amber)}>1500 ms</b>: when your code doesn’t say
      </div>
    </div>
    <div style={{ position: 'absolute', left: 0, top: 500, width: SW, ...fadeUp(after(t, K.struct)) }}>
      <BigCode line="button_config_t btn_cfg = { .long_press_time = 1000 };" size={34} strong={['1000']} />
      <div style={{ marginTop: 16 }}>
        <Verdict ok p={after(t, K.wins)} size={26}>
          your struct says 1000, so 1000 wins
        </Verdict>
      </div>
    </div>
  </div>
);

/** the hold on a time line (scheduler ms): the press 3000–5000, the long press `ms` into it */
const HoldChart: React.FC<{ t: number; at: number; delay: number; color: string; label: string }> = ({ t, at, delay, color, label }) => {
  const W = 1500;
  const x0 = 60;
  const from = 2600;
  const to = 5400;
  const X = (ms: number) => x0 + ((ms - from) / (to - from)) * W;
  const p = after(t, at, 0.6);
  const fire = HOLD.from + delay;
  const grow = Math.min(1, Math.max(0, (t - at) / 1.2));
  return (
    <svg width={SW} height={220}>
      <line x1={x0} y1={150} x2={x0 + W} y2={150} stroke={hexA(C.cyan, 0.6)} strokeWidth={2} />
      {[3000, 4000, 5000].map((ms) => (
        <g key={ms}>
          <line x1={X(ms)} y1={144} x2={X(ms)} y2={156} stroke={C.cyan} strokeWidth={2} />
          <text x={X(ms)} y={182} textAnchor="middle" style={mono(18, C.muted)}>
            {(ms - HOLD.from) / 1000} s
          </text>
        </g>
      ))}
      <rect x={X(HOLD.from)} y={100} width={(X(HOLD.to) - X(HOLD.from)) * grow} height={36} rx={6} fill={hexA(C.cyan, 0.25)} stroke={C.cyan} strokeWidth={2} />
      <text x={X(HOLD.from) + 12} y={124} style={mono(18, C.ink)}>
        button held (2 s)
      </text>
      <g opacity={p}>
        <line x1={X(fire)} y1={40} x2={X(fire)} y2={150} stroke={color} strokeWidth={4} />
        <circle cx={X(fire)} cy={118} r={9} fill={color} />
        <text x={X(fire) + 12} y={56} style={{ fontFamily: FONT.sans, fontSize: 24, fill: color, fontWeight: 700 }}>
          {label}
        </text>
      </g>
    </svg>
  );
};

const ZeroView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0, display: 'grid', gap: 22, alignContent: 'start', paddingTop: 10 }}>
    <div style={fadeUp(after(t, K.leave))}>
      <BigCode line="button_config_t btn_cfg = { 0 };" size={36} strong={['{ 0 }']} />
    </div>
    <div style={{ fontSize: 26, color: C.ink, ...fadeUp(after(t, K.zero)) }}>
      <b style={mono(26, C.amber)}>{'{ 0 }'}</b> = every field set to zero, so the time comes from the menu
    </div>
    <HoldChart t={t} at={K.waits} delay={LONG_L0.ms - LONG_L0.start - HOLD.from} color={C.amber} label={`long press: ${((LONG_L0.ms - LONG_L0.start - HOLD.from) / 1000).toFixed(1)} s into the hold`} />
    <Monitor t={t} lines={[{ at: K.waits + 0.6, text: LONG_L0.line }]} size={22} minLines={1} label="monitor · recorded in QEMU · presses simulated" />
  </div>
);

const Menu1000View: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0 }}>
    <div style={{ display: 'grid', gridTemplateColumns: '760px 1fr', gap: 30 }}>
      <MenuWalk t={t} steps={[{ at: 0, screen: 'iot', sel: 4 }, { at: K.set + 0.4, screen: 'iot1000', sel: 4 }]} width={760} height={420} size={17} rowMark={{ row: 4, p: after(t, K.set + 0.4) }} />
      <div style={{ display: 'grid', gap: 18, alignContent: 'start', paddingTop: 20 }}>
        <BigCode line="button_config_t btn_cfg = { 0 };" size={28} />
        <Verdict ok p={after(t, K.out)} size={24}>
          the time is out of your code: it’s a setting now
        </Verdict>
      </div>
    </div>
    <HoldChart t={t} at={K.second} delay={LONG_L1.ms - LONG_L1.start - HOLD.from} color={GREEN} label={`long press: ${((LONG_L1.ms - LONG_L1.start - HOLD.from) / 1000).toFixed(1)} s into the hold`} />
    <Monitor t={t} lines={[{ at: K.second + 0.6, text: LONG_L1.line }]} size={22} minLines={1} label="monitor · recorded in QEMU · presses simulated" />
  </div>
);
