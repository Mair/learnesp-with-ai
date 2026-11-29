/**
 * 2 · THE ANSWER — ordering a car, then the same picture mapped onto ESP-IDF.
 *   car    one design for everyone; two order sheets (colour: red / blue) ticked; the factory builds
 *          each car with its sheet (two cars roll out); to change an option → back through the factory;
 *          the radio, turned while you drive
 *   map    design → your code · option on the sheet → a setting (the intro's words) · factory → the build
 *          · radio → esp_log_level_set
 *   menu   menuconfig = the order sheet (hero)
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { highlightC } from '../../components/syntax';
import { C, FONT, GRAD_TEXT, hexA } from '../../theme/palette';
import { after, clamp01, Def, fadeUp, mono, Stage, SW } from './parts';
import { ANSWER as A, FPS, sceneDur } from './timeline';

export const Answer: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  return (
    <Stage
      t={t}
      frames={Math.round(sceneDur('answer') * FPS)}
      kicker="The answer · settings"
      accent="amber"
      views={[
        { at: A.views.car, component: CarView, label: 'think of ordering a car', accent: C.amber },
        { at: A.views.map, component: MapView, label: 'ESP-IDF works the same way', accent: C.cyan },
        { at: A.views.menu, component: MenuView, label: 'menuconfig', accent: C.amber },
      ]}
      captions={A.captions}
    />
  );
};

const RED_CAR = '#ff5470';
const BLUE_CAR = '#4aa8ff';

/** a side-view car */
export const Car: React.FC<{ x: number; y: number; color: string; s?: number; p?: number }> = ({ x, y, color, s = 1, p = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={p}>
    <path d="M 10 60 L 30 60 L 55 25 Q 60 18 70 18 L 140 18 Q 150 18 158 26 L 185 55 L 215 60 Q 228 62 228 75 L 228 92 L 10 92 Z" fill={color} stroke="#140818" strokeWidth={3} />
    <path d="M 64 28 L 102 28 L 102 55 L 44 55 Z" fill="#cfe8ff" opacity={0.85} />
    <path d="M 110 28 L 146 28 L 170 55 L 110 55 Z" fill="#cfe8ff" opacity={0.85} />
    <circle cx={58} cy={94} r={18} fill="#222" stroke="#888" strokeWidth={4} />
    <circle cx={180} cy={94} r={18} fill="#222" stroke="#888" strokeWidth={4} />
  </g>
);

/** an order sheet with one ticked option (colour) */
const Sheet: React.FC<{ x: number; y: number; who: string; colour: string; swatch: string; tick: number; p: number }> = ({ x, y, who, colour, swatch, tick, p }) => (
  <g transform={`translate(${x} ${y})`} opacity={p}>
    <rect x={0} y={0} width={200} height={170} rx={6} fill="#f6f1e4" stroke="#b9ad8d" strokeWidth={2} />
    <text x={100} y={30} textAnchor="middle" style={{ fontFamily: FONT.sans, fontSize: 17, fill: '#3a3320', fontWeight: 800 }}>
      ORDER SHEET
    </text>
    <text x={100} y={54} textAnchor="middle" style={{ fontFamily: FONT.sans, fontSize: 15, fill: '#5a5340' }}>
      {who}
    </text>
    <text x={18} y={94} style={{ fontFamily: FONT.sans, fontSize: 16, fill: '#3a3320', fontWeight: 700 }}>
      colour:
    </text>
    <rect x={86} y={78} width={22} height={22} rx={3} fill="#fff" stroke="#3a3320" strokeWidth={2} />
    <path d="M 89 89 L 96 97 L 110 76" fill="none" stroke="#1a8a3a" strokeWidth={4} opacity={tick} />
    <rect x={116} y={80} width={18} height={18} rx={3} fill={swatch} />
    <text x={140} y={95} style={{ fontFamily: FONT.sans, fontSize: 16, fill: '#3a3320' }}>
      {colour}
    </text>
    {[0, 1].map((k) => (
      <line key={k} x1={18} y1={124 + k * 20} x2={182} y2={124 + k * 20} stroke="#d8d0bb" strokeWidth={3} />
    ))}
  </g>
);

const CarView: React.FC<{ t: number }> = ({ t }) => {
  const design = after(t, A.design);
  const tick = after(t, A.ticks);
  const colour = after(t, A.colour);
  const fac = after(t, A.factory, 0.6);
  const into = clamp01((t - A.factory - 0.3) / 1.0);
  const roll = clamp01((t - A.sheet) / 1.4);
  const back = after(t, A.back);
  const radio = after(t, A.radio);
  const knob = t >= A.drive ? Math.sin((t - A.drive) * 2.2) * 50 : 0;
  const sheetX = 430 + into * 400;
  const sheetP = (a: number) => a * (1 - into);
  return (
    <svg width={SW} height={734} style={{ position: 'absolute', left: 0, top: 0 }}>
      {/* the design (blueprint) */}
      <g opacity={design} transform="translate(30 190)">
        <rect x={0} y={0} width={300} height={180} rx={8} fill="#123a7a" stroke="#6aa8ff" strokeWidth={2} />
        <path d="M 30 115 L 50 115 L 75 80 Q 80 73 90 73 L 170 73 Q 180 73 188 81 L 215 110 L 255 115 Q 268 117 268 130 L 268 147 L 30 147 Z" fill="none" stroke="#cfe8ff" strokeWidth={2} strokeDasharray="6 4" />
        <circle cx={80} cy={149} r={16} fill="none" stroke="#cfe8ff" strokeWidth={2} />
        <circle cx={215} cy={149} r={16} fill="none" stroke="#cfe8ff" strokeWidth={2} />
        <text x={150} y={34} textAnchor="middle" style={mono(20, '#cfe8ff', { fontWeight: 700 })}>
          THE DESIGN
        </text>
        <text x={150} y={216} textAnchor="middle" style={{ fontFamily: FONT.sans, fontSize: 24, fill: C.ink }}>
          the same for everyone
        </text>
      </g>
      {/* the order sheets, one per buyer */}
      <Sheet x={sheetX} y={50} who="yours" colour="red" swatch={RED_CAR} tick={tick} p={sheetP(after(t, A.ticks - 0.3))} />
      <Sheet x={sheetX} y={320} who="your friend’s" colour="blue" swatch={BLUE_CAR} tick={colour} p={sheetP(after(t, A.ticks - 0.1))} />
      {/* the design goes into the factory too */}
      <path d="M 330 280 L 800 280" stroke="#6aa8ff" strokeWidth={3} strokeDasharray="10 8" opacity={fac * (1 - roll * 0.6)} />
      {/* the factory */}
      <g opacity={fac} transform="translate(800 140)">
        <path d="M 0 230 L 0 100 L 65 55 L 65 100 L 130 55 L 130 100 L 195 55 L 195 100 L 260 55 L 260 230 Z" fill="#3a2a5a" stroke={C.muted} strokeWidth={3} />
        <rect x={205} y={0} width={32} height={70} fill="#3a2a5a" stroke={C.muted} strokeWidth={3} />
        <rect x={90} y={150} width={80} height={80} fill="#140818" stroke={C.muted} strokeWidth={2} />
        <text x={130} y={272} textAnchor="middle" style={{ fontFamily: FONT.sans, fontSize: 26, fill: C.ink }}>
          the factory
        </text>
      </g>
      {/* each car rolls out with its sheet's colour */}
      <Car x={1110 + roll * 230} y={70} color={RED_CAR} s={1.05} p={roll > 0.02 ? 1 : 0} />
      <Car x={1110 + roll * 230} y={340} color={BLUE_CAR} s={1.05} p={roll > 0.3 ? 1 : 0} />
      <text x={1460} y={210} textAnchor="middle" opacity={roll} style={{ fontFamily: FONT.sans, fontSize: 22, fill: C.muted }}>
        yours
      </text>
      <text x={1460} y={480} textAnchor="middle" opacity={roll} style={{ fontFamily: FONT.sans, fontSize: 22, fill: C.muted }}>
        your friend’s
      </text>
      {/* to change an option: back through the factory */}
      <g opacity={back}>
        <path d="M 1460 500 C 1460 590, 930 590, 930 430" fill="none" stroke={C.amber} strokeWidth={4} strokeDasharray="10 8" />
        <path d="M 916 446 L 930 426 L 944 446" fill="none" stroke={C.amber} strokeWidth={4} />
        <text x={1195} y={620} textAnchor="middle" style={{ fontFamily: FONT.sans, fontSize: 26, fill: C.amber, fontWeight: 700 }}>
          change an option → back through the factory
        </text>
      </g>
      {/* the radio */}
      <g opacity={radio} transform="translate(40 520)">
        <rect x={0} y={0} width={420} height={150} rx={20} fill="#1e1a2e" stroke={C.muted} strokeWidth={2} />
        <rect x={28} y={42} width={200} height={60} rx={8} fill="#0b2a1e" stroke="#3f7a5a" strokeWidth={2} />
        <text x={128} y={82} textAnchor="middle" style={mono(26, GREEN_LCD)}>
          FM 98.5
        </text>
        <g transform={`translate(325 75) rotate(${knob})`}>
          <circle cx={0} cy={0} r={46} fill="#333" stroke="#aaa" strokeWidth={4} />
          <line x1={0} y1={0} x2={0} y2={-36} stroke={C.amber} strokeWidth={6} strokeLinecap="round" />
        </g>
        <text x={450} y={70} style={{ fontFamily: FONT.sans, fontSize: 26, fill: C.ink }}>
          the radio:
        </text>
        <text x={450} y={104} style={{ fontFamily: FONT.sans, fontSize: 26, fill: C.ink }}>
          turned while you drive
        </text>
      </g>
    </svg>
  );
};
const GREEN_LCD = '#7dffb0';

const Row: React.FC<{ p: number; left: React.ReactNode; right: React.ReactNode; accent: string }> = ({ p, left, right, accent }) => (
  <div style={{ ...fadeUp(p, 12), display: 'grid', gridTemplateColumns: '520px 60px 1fr', alignItems: 'center', padding: '16px 22px', borderRadius: 14, border: `1.5px solid ${hexA(accent, 0.55)}`, background: hexA(accent, 0.07) }}>
    <div style={{ fontSize: 28, color: C.ink }}>{left}</div>
    <div style={{ fontSize: 30, color: C.muted, textAlign: 'center' }}>→</div>
    <div style={{ fontSize: 28, color: C.ink }}>{right}</div>
  </div>
);

const MapView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0, display: 'grid', gap: 22, alignContent: 'center' }}>
    <Row p={after(t, A.code)} accent={C.cyan} left="the design, the same for everyone" right={<b style={mono(30, C.cyan)}>your code · main.c</b>} />
    <Row p={after(t, A.setting)} accent={C.amber} left="an option on the order sheet" right={<b style={{ color: C.amber }}>a setting</b>} />
    <div style={{ paddingLeft: 600, marginTop: -8 }}>
      <Def term="setting" def="a choice that gets built into your program" p={after(t, A.built)} color={C.amber} size={28} />
    </div>
    <Row p={after(t, A.build)} accent={C.magenta} left="the factory" right={<span><b style={{ color: C.magenta }}>the build</b> · a new setting needs a new build</span>} />
    <Row
      p={after(t, A.levelSet)}
      accent={C.muted}
      left="the radio, turned while you drive"
      right={
        <span>
          <span style={{ fontFamily: FONT.mono, fontSize: 26 }}>{highlightC('esp_log_level_set()')}</span>
          <div style={{ fontSize: 22, color: C.muted, marginTop: 4, ...fadeUp(after(t, A.runs)) }}>changes a level while the program runs</div>
        </span>
      }
    />
  </div>
);

const MenuView: React.FC<{ t: number }> = ({ t }) => {
  const hero = after(t, A.menuWord, 0.6);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', alignContent: 'center', gap: 30 }}>
      <div style={{ ...GRAD_TEXT, fontSize: 150, fontWeight: 800, fontFamily: FONT.mono, opacity: hero, transform: `scale(${0.92 + 0.08 * hero})` }}>menuconfig</div>
      <div style={{ fontSize: 34, color: C.ink, ...fadeUp(after(t, A.sheetWord)) }}>
        = the order sheet: you change your project’s settings in a menu,
      </div>
      <div style={{ fontSize: 34, color: C.amber, fontWeight: 700, ...fadeUp(after(t, A.touching)) }}>without touching your code</div>
    </div>
  );
};
