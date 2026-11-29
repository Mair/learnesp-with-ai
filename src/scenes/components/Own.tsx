/**
 * 3 · YOUR OWN COMPONENT — components/button_helper/.
 *   left    the project tree grows: components/ → button_helper/ → its three files
 *   three   the three files ↔ the box: the code (what's inside), the header (the leaflet), CMakeLists.txt (the label)
 *   c       button_helper.c: the button code unchanged + its includes
 *   h       button_helper.h: the declaration (name · what it takes · what it gives back), the
 *           typedef, driver/gpio.h for gpio_num_t, #pragma once
 *   main    main.c: one #include instead of 24 lines
 *   vscode  ESP-IDF: Create New ESP-IDF Component
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C, hexA } from '../../theme/palette';
import { after, CodeLines, fadeUp, FileCard, GREEN, mono, RW, Split, Tree, Verdict } from './parts';
import { BTN_LINES, FPS, HELPER_C, HELPER_H, MAIN_FINAL, OWN as O, sceneDur } from './timeline';

export const Own: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  return (
    <Split
      t={t}
      frames={Math.round(sceneDur('own') * FPS)}
      kicker="Your own component · button_helper"
      codeLabel="your project folder"
      code={
        <div style={{ padding: '10px 6px' }}>
          <Tree
            t={t}
            size={26}
            rows={[
              { d: 0, name: 'button_project', dir: true },
              { d: 1, name: 'CMakeLists.txt', color: C.muted },
              { d: 1, name: 'components', dir: true, at: O.components - 0.2, lit: O.components, unlit: O.helper },
              { d: 2, name: 'button_helper', dir: true, at: O.helper - 0.2, lit: O.helper, unlit: O.three, color: C.amber },
              { d: 3, name: 'CMakeLists.txt', at: O.cmake - 0.1, lit: O.cmake, unlit: O.cFile },
              { d: 3, name: 'button_helper.c', at: O.code - 0.1, lit: O.cFile, unlit: O.hFile },
              { d: 3, name: 'include', dir: true, at: O.header - 0.1 },
              { d: 4, name: 'button_helper.h', at: O.header - 0.1, lit: O.hFile, unlit: O.mainC },
              { d: 1, name: 'main', dir: true },
              { d: 2, name: 'CMakeLists.txt', color: C.muted },
              { d: 2, name: 'main.c', lit: O.mainC, unlit: O.vscode },
            ]}
          />
        </div>
      }
      views={[
        { at: O.tree, component: ThreeView, label: 'a component of your own', accent: C.amber },
        { at: O.cFile, component: CView, label: 'components/button_helper/button_helper.c', accent: C.cyan },
        { at: O.hFile, component: HView, label: 'components/button_helper/include/button_helper.h', accent: C.cyan },
        { at: O.mainC, component: MainView, label: 'main/main.c', accent: C.cyan },
        { at: O.vscode, component: VsView, label: 'VS Code · the ESP-IDF extension', accent: C.cyan },
      ]}
      captions={O.captions}
    />
  );
};

const Card: React.FC<{ p: number; file: string; is: string; box: string; color: string }> = ({ p, file, is, box, color }) => (
  <div style={{ ...fadeUp(p, 14), padding: '18px 22px', borderRadius: 16, border: `2px solid ${hexA(color, 0.8)}`, background: hexA(color, 0.08), display: 'grid', gap: 6 }}>
    <div style={mono(26, color, { fontWeight: 800 })}>{file}</div>
    <div style={{ fontSize: 24, color: C.ink }}>{is}</div>
    <div style={{ fontSize: 20, color: C.muted }}>on the box: {box}</div>
  </div>
);

const ThreeView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0 }}>
    <div style={{ ...fadeUp(after(t, O.components)), fontSize: 28, color: C.ink }}>
      <b style={mono(28, C.cyan)}>components/</b> · your own components live here
    </div>
    <div style={{ ...fadeUp(after(t, O.helper)), fontSize: 28, color: C.ink, marginTop: 12 }}>
      <b style={mono(28, C.amber)}>button_helper/</b> · the folder’s name is the component’s name
    </div>
    <div style={{ marginTop: 40, display: 'grid', gap: 18 }}>
      <Card p={after(t, O.code)} file="button_helper.c" is="the code" box="what’s inside" color={C.cyan} />
      <Card p={after(t, O.header)} file="include/button_helper.h" is="a header" box="the leaflet" color={C.ink} />
      <Card p={after(t, O.cmake)} file="CMakeLists.txt" is="its own label" box="the label" color={C.amber} />
    </div>
  </div>
);

const CView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0 }}>
    <FileCard name="button_helper.c">
      <CodeLines
        lines={HELPER_C}
        t={t}
        size={17}
        lineHeight={1.33}
        marks={[
          { line: 0, at: O.includes, label: 'its own header' },
          { line: 1, at: O.includes + 0.9, label: 'for vTaskDelay', color: C.cyan },
          { line: 2, at: O.includes + 0.9, color: C.cyan },
        ]}
      />
    </FileCard>
    <div style={{ position: 'absolute', right: 10, top: 200, ...fadeUp(after(t, O.unchanged)) }}>
      <Verdict ok p={after(t, O.unchanged)} size={22}>
        the button code, unchanged
      </Verdict>
    </div>
  </div>
);

const HView: React.FC<{ t: number }> = ({ t }) => {
  const decl = after(t, O.decl);
  const strong = t >= O.numT ? ['gpio_num_t'] : t >= O.semicolon && t < O.typedef ? ['void *arg);'] : [];
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ ...fadeUp(after(t, O.leaflet)), fontSize: 24, color: C.ink, marginBottom: 14 }}>
        a <b style={{ color: C.cyan }}>header</b> = the file you include to use something <span style={{ color: C.muted }}>(the pointers video)</span>
      </div>
      <FileCard name="button_helper.h">
        <CodeLines
          lines={HELPER_H}
          t={t}
          size={20}
          strong={strong}
          marks={[
            { line: 5, at: O.decl, label: 'the declaration' },
            { line: 6, at: O.decl },
            { line: 3, at: O.typedef, label: 'from the callbacks video', color: C.cyan },
            { line: 1, at: O.gpioInc, label: 'for gpio_num_t', color: C.pink },
            { line: 0, at: O.pragma, label: 'read only once', color: GREEN },
          ]}
        />
      </FileCard>
      <div style={{ marginTop: 24, opacity: decl * (1 - 0.6 * after(t, O.typedef)) }}>
        <div style={{ fontSize: 24, color: C.ink, marginBottom: 12 }}>
          <b style={{ color: C.amber }}>declaration</b> = the first line, with <b style={mono(24, C.amber)}>;</b> instead of the body
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
          {[
            { at: O.name, k: 'watch_button', v: 'its name' },
            { at: O.takes, k: '(gpio_num_t pin, …)', v: 'what it takes' },
            { at: O.back, k: 'void', v: 'what it gives back: nothing' },
          ].map((r) => (
            <div key={r.k} style={{ ...fadeUp(after(t, r.at)), padding: '10px 14px', borderRadius: 12, border: `1.5px solid ${hexA(C.amber, 0.6)}`, background: hexA(C.amber, 0.06) }}>
              <div style={mono(20, C.cyan, { fontWeight: 700 })}>{r.k}</div>
              <div style={{ fontSize: 20, color: C.ink }}>{r.v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const MainView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0 }}>
    <FileCard name="main.c">
      <CodeLines lines={MAIN_FINAL} t={t} size={19} foldColor={() => C.cyan} marks={[{ line: 4, at: O.oneLine, label: `instead of ${BTN_LINES} lines`, color: GREEN }]} />
    </FileCard>
  </div>
);

const VsView: React.FC<{ t: number }> = ({ t }) => {
  const cmd = 'ESP-IDF: Create New ESP-IDF Component';
  const typed = Math.floor(Math.min(1, Math.max(0, (t - O.command) / 1.2)) * cmd.length);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ width: RW - 40, margin: '20px auto 0', borderRadius: 12, border: `1px solid ${hexA(C.cyan, 0.6)}`, background: 'rgba(20,14,40,.95)', boxShadow: '0 20px 50px rgba(0,0,0,.5)' }}>
        <div style={{ padding: '14px 18px', borderBottom: `1px solid ${hexA(C.muted, 0.3)}`, ...mono(24, C.ink) }}>
          <span style={{ color: C.muted }}>&gt; </span>
          {cmd.slice(0, typed)}
          {typed < cmd.length && <span style={{ color: C.cyan }}>▌</span>}
        </div>
        <div style={{ padding: '12px 18px', background: hexA(C.cyan, 0.16 * after(t, O.command + 1.3)), ...mono(22, C.cyan) }}>ESP-IDF: Create New ESP-IDF Component</div>
      </div>
      <div style={{ marginTop: 40, marginLeft: 40, ...fadeUp(after(t, O.command + 1.8)) }}>
        <div style={{ fontSize: 24, color: C.muted, marginBottom: 10 }}>it makes a component folder from the extension’s template, ready to fill in:</div>
        <FileCard name="new_component/CMakeLists.txt">
          <CodeLines lines={['idf_component_register(SRCS "new_component.c"', '                       INCLUDE_DIRS "include")']} t={t} size={22} conf />
        </FileCard>
        <div style={{ marginTop: 14, fontSize: 22, color: C.ink }}>a .c file · an include/ folder · CMakeLists.txt <span style={{ color: C.muted }}>(the template’s, as it starts)</span></div>
      </div>
    </div>
  );
};
