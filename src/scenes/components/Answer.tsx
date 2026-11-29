/**
 * 2 · THE ANSWER — components.
 *   box    a gadget in a box: the label (what's inside), the leaflet (how to use it), the side
 *          (what else it needs: batteries)
 *   map    the same three on a component: a folder, its CMakeLists.txt is the label
 *   main   main is a component: idf_component_register(SRCS "main.c" …) · button_helper.c isn't on its list
 *   idf    ESP-IDF is components: this build's list (lab h2), GPIO driver · log · freertos lit
 *   hero   "component" = a package of code that you add to your project
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C, FONT, GRAD_TEXT, hexA } from '../../theme/palette';
import { after, CodeLines, fadeUp, FileCard, Gadget, mono, RED, SH, Stage, SW, Tree, Verdict } from './parts';
import { ANSWER as A, CMAKE_MAIN, FPS, IDF_COMPONENTS, sceneDur } from './timeline';

export const Answer: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  return (
    <Stage
      t={t}
      frames={Math.round(sceneDur('answer') * FPS)}
      kicker="The answer · components"
      views={[
        { at: A.box, component: BoxView, label: 'think of a gadget in a box', accent: C.amber },
        { at: A.boxes, component: MapView, label: 'a component', accent: C.cyan },
        { at: A.mainIn, component: MainView, label: 'main is a component', accent: C.cyan },
        { at: A.idfIn, component: IdfView, label: 'ESP-IDF is built from components', accent: C.cyan, right: () => "this project's build · ESP-IDF v6.1" },
        { at: A.hero, component: HeroView, label: 'the answer', accent: C.amber },
      ]}
      captions={A.captions}
    />
  );
};

const Row: React.FC<{ p: number; k: string; v: string; color: string }> = ({ p, k, v, color }) => (
  <div style={{ ...fadeUp(p, 12), display: 'grid', gridTemplateColumns: '220px 1fr', alignItems: 'baseline', gap: 20, padding: '12px 0', borderBottom: `1px solid ${hexA(C.muted, 0.2)}` }}>
    <span style={{ fontSize: 34, fontWeight: 800, color }}>{k}</span>
    <span style={{ fontSize: 30, color: C.ink }}>{v}</span>
  </div>
);

const BoxView: React.FC<{ t: number }> = ({ t }) => {
  const label = after(t, A.label);
  const leaflet = after(t, A.leaflet);
  const side = after(t, A.side);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg width={760} height={SH} style={{ position: 'absolute', left: 30, top: 0 }}>
        <Gadget x={40} y={140} s={1.35} label={label} leaflet={leaflet} side={side} glow={after(t, A.box)} />
      </svg>
      <div style={{ position: 'absolute', left: 860, top: 170, width: 740 }}>
        <Row p={label} k="the label" v="what’s inside" color={C.cyan} />
        <Row p={leaflet} k="the leaflet" v="how to use it" color={C.ink} />
        <Row p={side} k="the side" v="what else you need: batteries" color={C.amber} />
      </div>
    </div>
  );
};

const MapView: React.FC<{ t: number }> = ({ t }) => {
  const comp = after(t, A.components);
  const folder = after(t, A.folder);
  const cm = after(t, A.cmake);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg width={560} height={SH} style={{ position: 'absolute', left: 20, top: 0 }}>
        <Gadget x={30} y={170} s={1} label={cm} leaflet={1} side={1} />
      </svg>
      <div style={{ position: 'absolute', left: 600, top: 40, ...fadeUp(comp) }}>
        <span style={{ ...GRAD_TEXT, fontSize: 72, fontWeight: 900, fontFamily: FONT.sans }}>component</span>
      </div>
      <div style={{ position: 'absolute', left: 610, top: 170, width: 900, ...fadeUp(folder) }}>
        <div style={{ fontSize: 30, color: C.ink, marginBottom: 18 }}>
          = a <b style={{ color: C.cyan }}>folder of code</b>, with a file called <b style={mono(30, C.cyan)}>CMakeLists.txt</b>
        </div>
        <Tree
          t={t}
          size={30}
          rows={[
            { d: 0, name: 'a_component', dir: true },
            { d: 1, name: 'CMakeLists.txt', lit: A.cmake, note: '← the label: what’s inside, what others may use, what else it needs', noteAt: A.cmake },
            { d: 1, name: 'the code (.c files)', color: C.ink },
            { d: 1, name: 'a header (.h)', color: C.ink, note: '← the leaflet', noteAt: A.cmake + 0.6 },
          ]}
        />
      </div>
    </div>
  );
};

const MainView: React.FC<{ t: number }> = ({ t }) => {
  const why = after(t, A.why);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 30, top: 30, width: 560 }}>
        <Tree
          t={t}
          size={32}
          rows={[
            { d: 0, name: 'main', dir: true, lit: A.already, note: 'a component', noteAt: A.already },
            { d: 1, name: 'CMakeLists.txt', lit: A.register },
            { d: 1, name: 'main.c', lit: A.only },
            { d: 1, name: 'button_helper.c', at: A.why, color: RED },
          ]}
        />
      </div>
      <div style={{ position: 'absolute', left: 640, top: 40, width: 960 }}>
        <FileCard name="main/CMakeLists.txt" p={after(t, A.register)}>
          <CodeLines lines={CMAKE_MAIN} t={t} size={34} conf strong={t >= A.srcs ? ['SRCS "main.c"'] : []} live={t >= A.register && t < A.srcs ? 0 : -1} liveSince={A.register} />
        </FileCard>
        <div style={{ marginTop: 26, display: 'grid', gap: 14 }}>
          <div style={{ ...fadeUp(after(t, A.register)), fontSize: 28, color: C.ink }}>
            <b style={mono(28, C.cyan)}>idf_component_register</b> = registers the folder as a component
          </div>
          <div style={{ ...fadeUp(after(t, A.srcs)), fontSize: 28, color: C.ink }}>
            <b style={mono(28, C.amber)}>SRCS</b> = its list of files to compile: only <b style={mono(28, C.amber)}>main.c</b>
          </div>
        </div>
        <div style={{ marginTop: 34 }}>
          <Verdict ok={false} p={why} size={28}>
            <span style={mono(28, RED)}>button_helper.c</span> sat in main’s folder, but not on main’s list
          </Verdict>
        </div>
      </div>
    </div>
  );
};

const LIT: Record<string, number> = { esp_driver_gpio: 0, log: 1, freertos: 2 };
const IdfView: React.FC<{ t: number }> = ({ t }) => {
  const cues = [A.gpio, A.logging, A.freertos];
  const names = IDF_COMPONENTS;
  const cols = 6;
  const cw = SW / cols;
  const reveal = (i: number) => after(t, A.idfIn + 0.15 + (i / names.length) * 1.4, 0.3);
  const count = after(t, A.hundred);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: SW, height: 590 }}>
        {names.map((n, i) => {
          const k = LIT[n];
          const lit = k !== undefined ? after(t, cues[k], 0.3) : 0;
          const isMain = n === 'main';
          const col = isMain ? C.amber : lit > 0 ? C.cyan : hexA(C.muted, 0.85);
          return (
            <div
              key={n}
              style={{
                position: 'absolute',
                left: (i % cols) * cw,
                top: Math.floor(i / cols) * 24,
                width: lit > 0 ? 'fit-content' : cw - 6,
                opacity: reveal(i),
                ...mono(15, col, { fontWeight: lit > 0 || isMain ? 800 : 400 }),
                background: lit > 0 ? hexA(C.cyan, 0.18 * lit) : undefined,
                borderRadius: 4,
                padding: '1px 4px',
                transform: lit > 0 ? `scale(${1 + 0.15 * lit})` : undefined,
                transformOrigin: 'left center',
                zIndex: lit > 0 ? 2 : 1,
                whiteSpace: 'nowrap',
                overflow: 'visible',
              }}
            >
              {n}
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 610, display: 'flex', gap: 40, justifyContent: 'center', alignItems: 'baseline', ...fadeUp(count) }}>
        <span style={{ ...mono(64, C.cyan, { fontWeight: 800 }) }}>143</span>
        <span style={{ fontSize: 30, color: C.ink }}>of ESP-IDF’s components in this build</span>
        <span style={{ fontSize: 30, color: C.muted }}>
          + <b style={{ color: C.amber }}>main</b>
        </span>
      </div>
    </div>
  );
};

const HeroView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', alignContent: 'center', gap: 30 }}>
    <div style={{ ...fadeUp(after(t, A.heroWord, 0.6), 20) }}>
      <span style={{ ...GRAD_TEXT, fontSize: 150, fontWeight: 900, fontFamily: FONT.sans }}>component</span>
    </div>
    <div style={{ ...fadeUp(after(t, A.package)), fontSize: 42, color: C.ink }}>a package of code that you add to your project</div>
  </div>
);
