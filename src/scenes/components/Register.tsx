/**
 * 4 · idf_component_register — button_helper's label, one card per part.
 *   srcs   SRCS: the files to compile → button_helper.c joins main.c in one program (the missing step)
 *   inc    INCLUDE_DIRS: include/ is shared, main.c's #include finds the header there
 *   req    REQUIRES: the batteries — the header includes driver/gpio.h → esp_driver_gpio
 *   main   main can use every component in the build (its CMakeLists unchanged)
 *   run    built and run (lab h1, presses simulated): the same four lines as the callbacks video
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { Explainer, VIEW_H as H, VIEW_W as W } from '../../components/Explainer';
import { C, hexA } from '../../theme/palette';
import { after, CodeLines, fadeUp, FileCard, GREEN, mono, Tree, Verdict } from './parts';
import { RunPanel } from './replay';
import { CMAKE_MAIN, FPS, LOG_HELPER, REG_RUN_T0, REGISTER as R, RUN_START_HELPER, sceneDur } from './timeline';

export const Register: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const V = R.views;
  return (
    <Explainer
      t={t}
      frames={Math.round(sceneDur('register') * FPS)}
      kicker="The label · idf_component_register()"
      code={R.code}
      run={R.run}
      codeSize={30}
      args={R.args.map((a, i) => ({ ...a, color: [C.cyan, C.ink, C.amber][i] }))}
      captions={R.captions}
      views={[
        { at: V.srcs, component: SrcsView, active: [0], label: 'SRCS · what’s inside', accent: C.cyan },
        { at: V.inc, component: IncView, active: [1], label: 'INCLUDE_DIRS · the leaflet, shared', accent: C.ink },
        { at: V.req, component: ReqView, active: [2], label: 'REQUIRES · what else it needs', accent: C.amber },
        { at: V.main, component: MainView, active: [], label: 'main needs no list', accent: C.cyan },
        { at: V.run, component: RunView, active: [0, 1, 2], label: 'build it and run it', accent: GREEN, right: () => 'real time' },
      ]}
    />
  );
};

const Piece: React.FC<{ x: number; y: number; name: string; color: string; p?: number }> = ({ x, y, name, color, p = 1 }) => (
  <div style={{ position: 'absolute', left: x, top: y, opacity: p, padding: '14px 22px', borderRadius: 12, border: `2px solid ${color}`, background: hexA(color, 0.12), ...mono(26, color, { fontWeight: 700 }) }}>{name}</div>
);

const SrcsView: React.FC<{ t: number }> = ({ t }) => {
  const c = after(t, R.srcs.compile, 0.6);
  const join = after(t, R.srcs.compile + 1.0, 0.8);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <Piece x={80} y={60} name="main.c" color={C.cyan} />
      <Piece x={80} y={200} name="button_helper.c" color={C.amber} p={c} />
      <div style={{ position: 'absolute', left: 430, top: 40, fontSize: 24, color: C.muted, ...fadeUp(c) }}>compiled</div>
      <Piece x={430 + join * 680} y={60 + join * 70} name="main.c.obj" color={C.cyan} p={c} />
      <Piece x={430 + join * 680} y={200} name="button_helper.c.obj" color={C.amber} p={c} />
      <div style={{ position: 'absolute', left: 1080, top: 60, width: 460, height: 230, borderRadius: 18, border: `2px solid ${hexA(GREEN, 0.8 * join)}`, opacity: join }}>
        <div style={{ position: 'absolute', left: 20, top: 12, ...mono(26, GREEN, { fontWeight: 800 }) }}>one program</div>
      </div>
      <div style={{ position: 'absolute', left: 80, top: 360 }}>
        <Verdict ok p={after(t, R.srcs.missing)} size={28}>
          the step the first try was missing
        </Verdict>
      </div>
    </div>
  );
};

const IncView: React.FC<{ t: number }> = ({ t }) => {
  const other = after(t, R.inc.other);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 40, top: 20 }}>
        <Tree
          t={t}
          size={28}
          rows={[
            { d: 0, name: 'button_helper', dir: true, color: C.amber },
            { d: 1, name: 'CMakeLists.txt' },
            { d: 1, name: 'button_helper.c' },
            { d: 1, name: 'include', dir: true, lit: R.inc.holds, note: '← shared', noteAt: R.inc.folder },
            { d: 2, name: 'button_helper.h', lit: R.inc.holds },
          ]}
        />
      </div>
      <div style={{ position: 'absolute', left: 820, top: 60, width: 640, ...fadeUp(other) }}>
        <FileCard name="main/main.c">
          <CodeLines lines={['#include "button_helper.h"']} t={t} size={26} strong={['"button_helper.h"']} />
        </FileCard>
        <div style={{ marginTop: 20, fontSize: 26, color: C.ink }}>
          other components, like <b style={mono(26, C.cyan)}>main</b>, find the header in <b style={mono(26, C.amber)}>include/</b>
        </div>
      </div>
      <svg width={W} height={H} style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}>
        <path d="M 820 110 C 700 110, 640 200, 560 222" fill="none" stroke={C.amber} strokeWidth={3} strokeDasharray="8 8" opacity={other} />
      </svg>
    </div>
  );
};

const Battery: React.FC<{ p: number; glow?: number }> = ({ p, glow = 0 }) => (
  <svg width={120} height={70} style={{ opacity: p, filter: glow > 0 ? `drop-shadow(0 0 ${14 * glow}px ${C.amber})` : undefined }}>
    <rect x={4} y={10} width={100} height={50} rx={8} fill={hexA(C.amber, 0.25)} stroke={C.amber} strokeWidth={3} />
    <rect x={104} y={26} width={10} height={18} rx={3} fill={C.amber} />
    <text x={54} y={44} textAnchor="middle" style={mono(20, C.amber, { fontWeight: 800 })}>
      AA
    </text>
  </svg>
);

const ReqView: React.FC<{ t: number }> = ({ t }) => {
  const bat = after(t, R.req.batteries);
  const hdr = after(t, R.req.header);
  const gpio = after(t, R.req.gpio);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 60, top: 30, display: 'flex', gap: 20, alignItems: 'center', ...fadeUp(bat) }}>
        <Battery p={bat} />
        <Battery p={bat} />
        <span style={{ fontSize: 26, color: C.muted }}>like the batteries on the box</span>
      </div>
      <div style={{ position: 'absolute', left: 60, top: 160, width: 700, ...fadeUp(hdr) }}>
        <FileCard name="include/button_helper.h">
          <CodeLines lines={['#include "driver/gpio.h"']} t={t} size={26} strong={['"driver/gpio.h"']} />
        </FileCard>
        <div style={{ marginTop: 14, fontSize: 24, color: C.ink }}>
          the header uses <b style={mono(24, C.pink)}>gpio_num_t</b>, from the GPIO driver
        </div>
      </div>
      <div style={{ position: 'absolute', left: 860, top: 170, width: 620, padding: '22px 26px', borderRadius: 16, border: `2px solid ${hexA(C.amber, 0.9)}`, background: hexA(C.amber, 0.08), ...fadeUp(gpio) }}>
        <div style={mono(34, C.amber, { fontWeight: 800 })}>esp_driver_gpio</div>
        <div style={{ fontSize: 24, color: C.ink, marginTop: 6 }}>ESP-IDF’s GPIO driver: a component</div>
      </div>
      <svg width={W} height={H} style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}>
        <path d="M 770 215 L 850 215" stroke={C.amber} strokeWidth={4} opacity={gpio} markerEnd="" />
        <path d="M 838 205 L 852 215 L 838 225" fill="none" stroke={C.amber} strokeWidth={4} opacity={gpio} />
      </svg>
    </div>
  );
};

const MainView: React.FC<{ t: number }> = ({ t }) => {
  const every = after(t, R.main.every, 0.6);
  const targets = ['button_helper', 'esp_driver_gpio', 'log', 'freertos', '… every other one'];
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 40, top: 40, width: 640 }}>
        <FileCard name="main/CMakeLists.txt · unchanged">
          <CodeLines lines={CMAKE_MAIN} t={t} size={26} conf />
        </FileCard>
        <div style={{ marginTop: 18, fontSize: 26, color: C.ink, ...fadeUp(after(t, R.main.list)) }}>
          no line for <b style={mono(26, C.amber)}>button_helper</b>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 760, top: 160, ...mono(36, C.cyan, { fontWeight: 800 }) }}>main</div>
      {targets.map((n, i) => (
        <div key={n} style={{ position: 'absolute', left: 1060, top: 30 + i * 84, ...fadeUp(after(t, R.main.every + i * 0.12)), ...mono(26, i === 0 ? C.amber : C.muted, { fontWeight: 700 }) }}>
          {n}
        </div>
      ))}
      <svg width={W} height={H} style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}>
        {targets.map((_, i) => (
          <path key={i} d={`M 880 180 C 960 180, 980 ${48 + i * 84}, 1050 ${48 + i * 84}`} fill="none" stroke={i === 0 ? C.amber : C.cyan} strokeWidth={2.5} opacity={every} />
        ))}
      </svg>
    </div>
  );
};

const RunView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '1fr 520px', gap: 30 }}>
    <RunPanel t={t} t0={REG_RUN_T0()} start={RUN_START_HELPER} logs={LOG_HELPER} size={22} />
    <div style={{ display: 'grid', gap: 18, alignContent: 'start', paddingTop: 30 }}>
      <Verdict ok p={after(t, R.runv.build, 0.3)} size={24}>
        it builds
      </Verdict>
      <Verdict ok p={after(t, R.runv.same)} size={24}>
        the same log as the callbacks video
      </Verdict>
      <div style={{ ...fadeUp(after(t, R.runv.home)), fontSize: 24, color: C.ink, paddingLeft: 10 }}>
        the button code now lives in <b style={mono(24, C.amber)}>components/button_helper</b>
      </div>
    </div>
  </div>
);
