/**
 * 7 · WHAT THE BUILD DOWNLOADS
 *   fetch    the next build's real lines (lab r0): Processing 3 dependencies → button · cmake_utilities · idf
 *   tree     managed_components/ (the downloads) · dependencies.lock (the exact versions)
 *   receipt  a shopping list (idf_component.yml: 4.2.3 or newer) and a receipt (dependencies.lock: exactly 4.2.3)
 *   git      keep the list and the receipt · leave managed_components out · a change in there is lost ·
 *            copy a component into components/ to change it
 *   button   the button component's own CMakeLists.txt (simplified): REQUIRES for its header, PRIV_REQUIRES for its code
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C, FONT, hexA } from '../../theme/palette';
import { after, CodeLines, Def, fadeUp, FileCard, GREEN, mono, RED, Stage, SW, Term, Tree, Verdict } from './parts';
import { BUILD_DEPS, CMAKE_BUTTON, DOWNLOAD as D, FPS, sceneDur } from './timeline';

export const Download: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const V = D.views;
  return (
    <Stage
      t={t}
      frames={Math.round(sceneDur('download') * FPS)}
      kicker="What the build downloads"
      views={[
        { at: V.fetch, component: FetchView, label: 'the next build', accent: C.cyan, right: () => 'lab r0 · paths shortened' },
        { at: V.tree, component: TreeView, label: 'two new things in your project', accent: C.cyan },
        { at: V.receipt, component: ReceiptView, label: 'think of a shopping list and a receipt', accent: C.amber },
        { at: V.git, component: GitView, label: 'what to keep', accent: GREEN },
        { at: V.button, component: ButtonView, label: 'managed_components/espressif__button/CMakeLists.txt', accent: C.cyan, right: () => 'simplified' },
      ]}
      captions={D.captions}
    />
  );
};

const FetchView: React.FC<{ t: number }> = ({ t }) => {
  const three = after(t, D.three);
  const notes = [
    { i: 3, at: D.button, text: 'the button component' },
    { i: 4, at: D.small, text: 'a small one the button component needs' },
    { i: 5, at: D.idf, text: 'ESP-IDF itself' },
  ];
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ ...fadeUp(after(t, D.nothing)), fontSize: 30, color: C.ink, marginBottom: 20 }}>
        nothing is downloaded until the <b style={{ color: C.cyan }}>next build</b>
      </div>
      <div style={{ width: 1000 }}>
        <Term t={t} title="idf.py build" size={24} minLines={6} lines={BUILD_DEPS.map((text, i) => ({ text, at: D.fetches + i * 0.18, color: i >= 2 && three > 0 ? C.ink : undefined }))} />
      </div>
      {notes.map((n) => (
        <div key={n.i} style={{ position: 'absolute', left: 1060, top: 103 + 32 + n.i * 34.8, ...fadeUp(after(t, n.at)), fontSize: 24, color: C.amber, whiteSpace: 'nowrap' }}>
          ← {n.text}
        </div>
      ))}
    </div>
  );
};

const TreeView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0 }}>
    <div style={{ position: 'absolute', left: 40, top: 20 }}>
      <Tree
        t={t}
        size={28}
        rows={[
          { d: 0, name: 'button_project', dir: true },
          { d: 1, name: 'components', dir: true, color: C.muted },
          { d: 1, name: 'dependencies.lock', lit: D.lock, color: C.amber, note: 'new: the exact versions', noteAt: D.lock },
          { d: 1, name: 'main', dir: true, color: C.muted },
          { d: 1, name: 'managed_components', dir: true, lit: D.folder, note: 'new: the downloads', noteAt: D.folder },
          { d: 2, name: 'espressif__button', dir: true, at: D.folder + 0.3 },
          { d: 2, name: 'espressif__cmake_utilities', dir: true, at: D.folder + 0.5 },
        ]}
      />
    </div>
    <div style={{ position: 'absolute', left: 980, top: 40, width: 600, ...fadeUp(after(t, D.lock)) }}>
      <FileCard name="dependencies.lock · excerpt">
        <CodeLines lines={['dependencies:', '  espressif/button:', '    …', '    version: 4.2.3']} t={t} size={24} conf strong={['version: 4.2.3']} />
      </FileCard>
    </div>
  </div>
);

/** p: the paper and its title (on the first mention) · contentP: its lines and the file it stands for */
const Paper: React.FC<{ x: number; title: string; lines: string[]; file: string; p: number; contentP: number; stamp?: string; stampP?: number; color: string }> = ({ x, title, lines, file, p, contentP, stamp, stampP = 0, color }) => (
  <div style={{ position: 'absolute', left: x, top: 40, width: 520, ...fadeUp(p, 20) }}>
    <div style={{ position: 'relative', padding: '28px 30px', borderRadius: 10, background: '#f6f1e4', boxShadow: '0 20px 50px rgba(0,0,0,.5)', transform: 'rotate(-1.5deg)' }}>
      <div style={{ fontFamily: FONT.sans, fontSize: 30, fontWeight: 800, color: '#3a3320', marginBottom: 14 }}>{title}</div>
      {lines.map((l) => (
        <div key={l} style={{ fontFamily: FONT.sans, fontSize: 30, color: '#2b2540', padding: '6px 0', borderBottom: '1px dashed #c9bfa5' }}>
          <span style={{ opacity: contentP }}>{l}</span>
        </div>
      ))}
      {stamp && (
        <div style={{ position: 'absolute', right: 20, bottom: 20, opacity: stampP, transform: `rotate(-12deg) scale(${1.4 - 0.4 * stampP})`, padding: '6px 16px', border: `4px solid #2a8a4a`, borderRadius: 10, fontFamily: FONT.sans, fontSize: 30, fontWeight: 900, color: '#2a8a4a' }}>{stamp}</div>
      )}
    </div>
    <div style={{ marginTop: 26, textAlign: 'center', ...mono(30, color, { fontWeight: 800 }), ...fadeUp(contentP, 10) }}>{file}</div>
  </div>
);

const ReceiptView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0 }}>
    <Paper x={130} title="shopping list" lines={['button', '4.2.3 or newer']} file="idf_component.yml" p={after(t, D.shopping)} contentP={after(t, D.list - 0.6)} color={C.cyan} />
    <Paper x={900} title="receipt" lines={['button', 'exactly 4.2.3']} file="dependencies.lock" p={after(t, D.receipt0)} contentP={after(t, D.receipt - 0.6)} stamp="PAID" stampP={after(t, D.exactly)} color={C.amber} />
  </div>
);

const GitView: React.FC<{ t: number }> = ({ t }) => {
  const same = after(t, D.same);
  const out = after(t, D.out);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <Def term="git" def="a tool that saves every version of your code" p={after(t, D.saves)} size={30} color={C.cyan} />
      <div style={{ marginTop: 30, width: 1000, display: 'grid', gap: 16 }}>
        <Verdict ok p={after(t, D.git + 0.8)} size={28}>
          keep <span style={mono(28, C.cyan)}>main/idf_component.yml</span> · the list
        </Verdict>
        <Verdict ok p={after(t, D.git + 1.1)} size={28}>
          keep <span style={mono(28, C.amber)}>dependencies.lock</span> · the receipt
        </Verdict>
        <div style={{ ...fadeUp(same), fontSize: 26, color: C.muted, paddingLeft: 26 }}>→ every build gets the same versions</div>
        <Verdict ok={false} p={out} size={28}>
          leave out <span style={mono(28, C.ink)}>managed_components/</span> · the build downloads it again
        </Verdict>
      </div>
      <div style={{ position: 'absolute', left: 1080, top: 120, width: 520, ...fadeUp(after(t, D.lost)) }}>
        <div style={{ ...mono(24, C.muted) }}>managed_components/espressif__button/</div>
        <div style={{ ...mono(26, RED, { fontWeight: 700 }), marginTop: 10, textDecoration: 'line-through' }}>your change in here</div>
        <div style={{ fontSize: 24, color: RED, marginTop: 6 }}>✗ lost with the next download</div>
      </div>
      <div style={{ position: 'absolute', left: 1080, top: 360, width: 520, ...fadeUp(after(t, D.copy)) }}>
        <Verdict ok p={after(t, D.copy)} size={24}>
          to change one, copy it into <span style={mono(24, C.amber)}>components/</span>
        </Verdict>
      </div>
    </div>
  );
};

const ButtonView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0 }}>
    <div style={{ width: SW - 40 }}>
      <FileCard name="CMakeLists.txt · espressif/button 4.2.3">
        <CodeLines
          lines={CMAKE_BUTTON}
          t={t}
          size={30}
          conf
          marks={[
            { line: 2, at: D.req, label: 'its header includes driver/gpio.h' },
            { line: 3, at: D.priv, label: 'only its code uses a timer', color: C.cyan },
          ]}
        />
      </FileCard>
    </div>
    <div style={{ marginTop: 30, display: 'flex', gap: 30, alignItems: 'center', ...fadeUp(after(t, D.header)) }}>
      <FileCard name="include/button_gpio.h · line 9" width={640}>
        <CodeLines lines={['#include "driver/gpio.h"']} t={t} size={26} strong={['"driver/gpio.h"']} />
      </FileCard>
      <div style={{ fontSize: 28, color: C.ink }}>a component just like yours</div>
    </div>
  </div>
);
