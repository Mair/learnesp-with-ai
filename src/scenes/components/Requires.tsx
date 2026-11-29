/**
 * 5 · REQUIRES / PRIV_REQUIRES — what a component needs, and two real build errors.
 *   kinds     REQUIRES: your header's needs pass on to whoever includes it · PRIV_REQUIRES: only
 *             your .c files, kept inside · button_helper → REQUIRES esp_driver_gpio
 *   mistake1  REQUIRES left out → driver/gpio.h: No such file or directory (lab h2) → the fix
 *   mistake2  INCLUDE_DIRS left out → button_helper.h: No such file or directory (lab h3) → the fix
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C, hexA } from '../../theme/palette';
import { after, CodeLines, fadeUp, FileCard, GREEN, mono, RED, SH, Stage, SW, Term, Verdict } from './parts';
import { CMAKE_HELPER, ERR_GPIO_H, ERR_HELPER_H, FPS, REQUIRES as R, sceneDur } from './timeline';

export const Requires: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const V = R.views;
  return (
    <Stage
      t={t}
      frames={Math.round(sceneDur('requires') * FPS)}
      kicker="What a component needs · REQUIRES"
      views={[
        { at: V.kinds, component: KindsView, label: 'two ways to say what it needs', accent: C.amber },
        { at: V.mistake1, component: Mistake1, label: 'mistake · REQUIRES left out', accent: RED, right: () => 'lab h2' },
        { at: V.mistake2, component: Mistake2, label: 'mistake · INCLUDE_DIRS left out', accent: RED, right: () => 'lab h3' },
      ]}
      captions={R.captions}
    />
  );
};

const Box: React.FC<{ x: number; y: number; w: number; h: number; color: string; title: string; dashed?: boolean; p?: number }> = ({ x, y, w, h, color, title, dashed, p = 1 }) => (
  <g opacity={p}>
    <rect x={x} y={y} width={w} height={h} rx={14} fill={hexA(color, 0.08)} stroke={color} strokeWidth={2.5} strokeDasharray={dashed ? '10 8' : undefined} />
    <text x={x + 18} y={y + 34} style={mono(22, color, { fontWeight: 700 })}>
      {title}
    </text>
  </g>
);
const Chip: React.FC<{ x: number; y: number; text: string; color: string; p?: number }> = ({ x, y, text, color, p = 1 }) => (
  <g opacity={p}>
    <rect x={x} y={y} width={text.length * 12.5 + 28} height={40} rx={8} fill={hexA(color, 0.18)} stroke={color} strokeWidth={2} />
    <text x={x + 14} y={y + 27} style={mono(21, color, { fontWeight: 700 })}>
      {text}
    </text>
  </g>
);
const Arr: React.FC<{ d: string; color: string; p: number }> = ({ d, color, p }) => (
  <path d={d} fill="none" stroke={color} strokeWidth={3} pathLength={1} strokeDasharray={`${p} 1`} markerEnd="url(#arrowhead)" />
);

const KindsView: React.FC<{ t: number }> = ({ t }) => {
  const two = after(t, R.two);
  const req = after(t, R.req);
  const anyone = after(t, R.anyone, 0.8);
  const priv = after(t, R.priv);
  const inside = after(t, R.inside);
  const ours = after(t, R.ours);
  const half = SW / 2;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg width={SW} height={440}>
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={C.ink} />
          </marker>
        </defs>
        {/* REQUIRES */}
        <text x={20} y={34} style={mono(30, C.amber, { fontWeight: 800 })} opacity={Math.max(req, 0.45 * two)}>
          REQUIRES
        </text>
        <g opacity={req}>
          <text x={20} y={66} style={{ fontSize: 22, fill: C.ink }}>
            for what your header includes
          </text>
          <Box x={20} y={100} w={360} h={170} color={C.amber} title="your component" />
          <Chip x={44} y={150} text="your header" color={C.ink} />
          <Chip x={44} y={210} text="driver/gpio.h" color={C.pink} />
          <Box x={440} y={100} w={300} h={170} color={C.cyan} title="main" />
          <Chip x={464} y={150} text="#include it" color={C.ink} p={anyone} />
          <Chip x={464} y={210} text="gets gpio.h too" color={C.pink} p={anyone} />
          <Arr d="M 260 170 C 330 170, 380 170, 455 170" color={C.ink} p={anyone} />
        </g>
        {/* PRIV_REQUIRES */}
        <text x={half + 40} y={34} style={mono(30, C.cyan, { fontWeight: 800 })} opacity={Math.max(priv, 0.45 * two)}>
          PRIV_REQUIRES
        </text>
        <g opacity={priv} transform={`translate(${half + 20} 0)`}>
          <text x={20} y={66} style={{ fontSize: 22, fill: C.ink }}>
            private requires: for what only your .c files use
          </text>
          <Box x={20} y={100} w={420} h={170} color={C.cyan} title="your component" dashed />
          <Chip x={44} y={150} text="your .c files" color={C.ink} />
          <Chip x={44} y={210} text="another component" color={C.muted} />
          <Box x={500} y={100} w={280} h={170} color={C.muted} title="main" p={inside} />
          <text x={520} y={190} style={{ fontSize: 22, fill: C.muted }} opacity={inside}>
            doesn’t see it
          </text>
          <text x={44} y={300} style={{ fontSize: 22, fill: C.cyan }} opacity={inside}>
            stays inside your component
          </text>
        </g>
      </svg>
      <div style={{ position: 'absolute', left: 20, top: 450, width: 900, ...fadeUp(ours) }}>
        <FileCard name="components/button_helper/CMakeLists.txt">
          <CodeLines lines={CMAKE_HELPER} t={t} size={26} conf strong={['REQUIRES esp_driver_gpio']} />
        </FileCard>
      </div>
      <div style={{ position: 'absolute', left: 980, top: 500, width: 620, ...fadeUp(after(t, R.under)) }}>
        <Verdict ok p={after(t, R.under)} size={24}>
          the header includes driver/gpio.h → <span style={mono(24, C.amber)}>REQUIRES</span>
        </Verdict>
      </div>
    </div>
  );
};

const Mistake: React.FC<{ t: number; line: number; err: string[]; errAt: number; why: React.ReactNode; whyAt: number; fix: string; fixAt: number }> = ({ t, line, err, errAt, why, whyAt, fix, fixAt }) => {
  const fixP = after(t, fixAt);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 20, top: 0, width: 900 }}>
        <FileCard name="components/button_helper/CMakeLists.txt" accent={RED}>
          <CodeLines lines={CMAKE_HELPER} t={t} size={24} conf red={fixP < 0.5 ? [line] : []} green={fixP >= 0.5 ? [line] : []} struck={fixP < 0.5 ? [line] : []} />
        </FileCard>
      </div>
      <div style={{ position: 'absolute', left: 950, top: 20, width: 650, ...fadeUp(fixP) }}>
        <Verdict ok p={fixP} size={24}>
          the fix: <span style={mono(24, GREEN)}>{fix}</span>
        </Verdict>
      </div>
      <div style={{ position: 'absolute', left: 20, top: 220, width: SW - 40 }}>
        <Term t={t} title="idf.py build" size={20} minLines={5} lines={err.map((text) => ({ text, at: errAt }))} />
      </div>
      <div style={{ position: 'absolute', left: 20, top: SH - 130, width: SW - 40, ...fadeUp(after(t, whyAt)) }}>
        <Verdict ok={false} p={after(t, whyAt)} size={26}>
          {why}
        </Verdict>
      </div>
    </div>
  );
};

const Mistake1: React.FC<{ t: number }> = ({ t }) => (
  <Mistake t={t} line={2} err={ERR_GPIO_H} errAt={R.stops} why="a component only sees another component’s headers once it says it needs it" whyAt={R.sees} fix="REQUIRES esp_driver_gpio" fixAt={R.sees + 2.2} />
);
const Mistake2: React.FC<{ t: number }> = ({ t }) => (
  <Mistake t={t} line={1} err={ERR_HELPER_H} errAt={R.err2 - 0.4} why="nobody can find the header, not even button_helper.c" whyAt={R.nobody} fix='INCLUDE_DIRS "include"' fixAt={R.err2 + 2.2} />
);
