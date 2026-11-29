/**
 * 6 · THE REGISTRY — someone else's component.
 *   limits     your helper: short ✓ long ✓ · double click ✗ · never returns ✗ → someone else's code
 *   catalogue  the ESP Component Registry, components.espressif.com (the intro's six tiles)
 *   page       espressif/button 4.2.3 and its add command (page fetched 29 Nov 2026)
 *   add        idf.py add-dependency "espressif/button^4.2.3" → its real output (lab r0)
 *   version    publisher / name / ^4.2.3 on a number line: 4.x ✓ · 5 ✗
 *   yml        main/idf_component.yml, its last line
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C, FONT, hexA } from '../../theme/palette';
import { after, CodeLines, Def, fadeUp, FileCard, GREEN, mono, RED, SH, Stage, SW, Term, Tree, Verdict } from './parts';
import { ADD_DEP, FPS, REGISTRY as G, sceneDur, YML } from './timeline';

const CMD = 'idf.py add-dependency "espressif/button^4.2.3"';

export const Registry: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const V = G.views;
  return (
    <Stage
      t={t}
      frames={Math.round(sceneDur('registry') * FPS)}
      kicker="The registry · someone else’s code"
      accent="amber"
      views={[
        { at: V.limits, component: LimitsView, label: 'your helper', accent: C.amber },
        { at: V.catalogue, component: CatalogueView, label: 'the ESP Component Registry', accent: C.cyan, right: () => 'components.espressif.com' },
        { at: V.page, component: PageView, label: 'components.espressif.com/components/espressif/button', accent: C.cyan, right: () => 'page fetched 29 Nov 2026' },
        { at: V.add, component: AddView, label: 'in your project folder', accent: C.cyan, right: () => 'lab r0 · path shortened' },
        { at: V.version, component: VersionView, label: 'what the name and the version mean', accent: C.amber },
        { at: V.yml, component: YmlView, label: 'the file it writes', accent: C.cyan },
      ]}
      captions={G.captions}
    />
  );
};

const LimitsView: React.FC<{ t: number }> = ({ t }) => {
  const written = after(t, G.written, 0.6);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 40, top: 40, width: 760, display: 'grid', gap: 18 }}>
        <div style={{ ...mono(34, C.amber, { fontWeight: 800 }) }}>watch_button()</div>
        <Verdict ok p={1} size={26}>
          short press · long press
        </Verdict>
        <Verdict ok={false} p={after(t, G.double)} size={26}>
          can’t spot a double click
        </Verdict>
        <Verdict ok={false} p={after(t, G.returns)} size={26}>
          never returns: app_main is stuck inside it
        </Verdict>
      </div>
      {/* app_main stuck: a loop arrow */}
      <svg width={300} height={200} style={{ position: 'absolute', left: 820, top: 300, opacity: after(t, G.stuck) }}>
        <path d="M 150 40 A 60 60 0 1 1 90 100" fill="none" stroke={RED} strokeWidth={4} />
        <path d="M 80 88 L 90 102 L 102 90" fill="none" stroke={RED} strokeWidth={4} />
        <text x={150} y={190} textAnchor="middle" style={mono(20, RED)}>
          app_main
        </text>
      </svg>
      <div style={{ position: 'absolute', left: 1120, top: 60, width: 460, padding: '24px 28px', borderRadius: 18, border: `2px solid ${hexA(C.cyan, 0.8)}`, background: hexA(C.cyan, 0.08), ...fadeUp(written, 20) }}>
        <div style={{ fontSize: 50 }}>📦</div>
        <div style={{ fontSize: 30, fontWeight: 800, color: C.ink }}>someone else’s code</div>
        <div style={{ fontSize: 24, color: C.muted, marginTop: 6 }}>tells presses apart well</div>
        <div style={{ fontSize: 24, color: C.cyan, marginTop: 14, ...fadeUp(after(t, G.download)) }}>a component you can download</div>
      </div>
    </div>
  );
};

const TILES = [
  { n: 'espressif/button', d: 'buttons: clicks and long presses' },
  { n: 'espressif/led_strip', d: '' },
  { n: 'espressif/knob', d: '' },
  { n: 'espressif/cjson', d: '' },
  { n: 'espressif/mdns', d: '' },
  { n: 'espressif/esp-dsp', d: '' },
];

const Browser: React.FC<{ url: string; children: React.ReactNode }> = ({ url, children }) => (
  <div style={{ borderRadius: 14, border: `1px solid ${hexA(C.muted, 0.5)}`, background: 'rgba(12,8,30,.95)', overflow: 'hidden' }}>
    <div style={{ padding: '10px 16px', background: hexA(C.muted, 0.14), display: 'flex', gap: 10, alignItems: 'center' }}>
      {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
        <span key={c} style={{ width: 12, height: 12, borderRadius: 6, background: c, display: 'inline-block' }} />
      ))}
      <span style={{ marginLeft: 16, padding: '4px 14px', borderRadius: 8, background: 'rgba(0,0,0,.4)', ...mono(18, C.ink) }}>{url}</span>
    </div>
    <div style={{ padding: 24 }}>{children}</div>
  </div>
);

const CatalogueView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0 }}>
    <div style={{ width: 1100 }}>
      <Browser url="components.espressif.com">
        <div style={{ fontSize: 34, fontWeight: 800, color: C.ink, marginBottom: 18 }}>ESP Component Registry</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
          {TILES.map((x, i) => (
            <div
              key={x.n}
              style={{
                ...fadeUp(after(t, G.catalogue + 0.15 * i)),
                padding: '18px 20px',
                borderRadius: 12,
                border: `1.5px solid ${hexA(i === 0 ? C.amber : C.cyan, 0.6)}`,
                background: hexA(i === 0 ? C.amber : C.cyan, 0.06),
                ...mono(22, i === 0 ? C.amber : C.ink, { fontWeight: 700 }),
              }}
            >
              {x.n}
            </div>
          ))}
        </div>
      </Browser>
    </div>
    <div style={{ position: 'absolute', left: 1160, top: 80, width: 460, display: 'grid', gap: 20 }}>
      <Def term="registry" def="Espressif’s online catalogue of components" p={after(t, G.registryWord)} size={30} color={C.cyan} />
      <div style={{ ...fadeUp(after(t, G.url)), ...mono(26, C.cyan) }}>components.espressif.com</div>
    </div>
  </div>
);

const PageView: React.FC<{ t: number }> = ({ t }) => {
  const cmd = after(t, G.command);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <Browser url="components.espressif.com/components/espressif/button">
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 24 }}>
          <span style={{ ...mono(44, C.ink, { fontWeight: 800 }) }}>espressif/button</span>
          <span style={{ padding: '4px 16px', borderRadius: 999, border: `2px solid ${C.amber}`, ...mono(30, C.amber, { fontWeight: 800 }), ...fadeUp(after(t, G.latest)) }}>4.2.3</span>
          <span style={{ fontSize: 24, color: C.muted, ...fadeUp(after(t, G.latest)) }}>Latest</span>
        </div>
        <div style={{ fontSize: 28, color: C.ink, marginTop: 12 }}>GPIO and ADC and Matrix button driver</div>
        <div style={{ fontSize: 22, color: C.muted, marginTop: 8 }}>Downloaded in total 2.6M times</div>
        <div style={{ marginTop: 40, padding: '20px 24px', borderRadius: 12, border: `2px solid ${hexA(C.cyan, 0.3 + 0.7 * cmd)}`, background: hexA(C.cyan, 0.05 + 0.1 * cmd), boxShadow: cmd > 0 ? `0 0 30px ${hexA(C.cyan, 0.3 * cmd)}` : undefined }}>
          <div style={{ fontSize: 22, color: C.muted, marginBottom: 10 }}>To add this component to your project, run:</div>
          <div style={mono(30, C.ink, { fontWeight: 700 })}>{CMD}</div>
        </div>
      </Browser>
    </div>
  );
};

const AddView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0 }}>
    <div style={{ width: SW - 40, marginTop: 40 }}>
      <Term t={t} title="ESP-IDF terminal · button_project" command={CMD} commandAt={G.run - 0.3} size={26} minLines={6} lines={ADD_DEP.map((text, i) => ({ text, at: G.caret + 0.6 + i * 0.15, color: i === 2 ? GREEN : undefined }))} />
    </div>
  </div>
);

const VersionView: React.FC<{ t: number }> = ({ t }) => {
  const pub = after(t, G.publishes);
  const name = after(t, G.name);
  const newer = after(t, G.newer);
  const never = after(t, G.never);
  const marks = [
    { v: '4.2.2', ok: false, x: 0.12, p: newer, note: 'older' },
    { v: '4.2.3', ok: true, x: 0.28, p: newer, note: 'this one' },
    { v: '4.3.0', ok: true, x: 0.46, p: newer },
    { v: '4.9.1', ok: true, x: 0.62, p: newer },
    { v: '5.0.0', ok: false, x: 0.86, p: never, note: 'never' },
  ];
  const X0 = 80;
  const X1 = SW - 80;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ textAlign: 'center', marginTop: 30, ...mono(56, C.ink, { fontWeight: 800 }) }}>
        <span style={{ color: C.cyan, background: hexA(C.cyan, 0.15 * pub), borderRadius: 8 }}>espressif</span>/
        <span style={{ color: C.ink, background: hexA(C.ink, 0.12 * name), borderRadius: 8 }}>button</span>
        <span style={{ color: C.amber, background: hexA(C.amber, 0.15 * newer), borderRadius: 8 }}>^4.2.3</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 120, marginTop: 10, fontSize: 24, color: C.muted }}>
        <span style={fadeUp(pub)}>who publishes it</span>
        <span style={fadeUp(name)}>its name</span>
        <span style={fadeUp(newer)}>which versions</span>
      </div>
      <svg width={SW} height={300} style={{ position: 'absolute', left: 0, top: 260 }}>
        <line x1={X0} y1={120} x2={X1} y2={120} stroke={hexA(C.muted, 0.6)} strokeWidth={3} />
        <rect x={X0 + 0.28 * (X1 - X0)} y={104} width={(0.74 - 0.28) * (X1 - X0)} height={32} rx={8} fill={hexA(GREEN, 0.2 * newer)} stroke={hexA(GREEN, 0.7 * newer)} strokeWidth={2} />
        {marks.map((m) => {
          const x = X0 + m.x * (X1 - X0);
          const col = m.ok ? GREEN : RED;
          return (
            <g key={m.v} opacity={m.p}>
              <circle cx={x} cy={120} r={10} fill={col} />
              <text x={x} y={84} textAnchor="middle" style={mono(28, col, { fontWeight: 800 })}>
                {m.v}
              </text>
              <text x={x} y={176} textAnchor="middle" style={mono(30, col, { fontWeight: 800 })}>
                {m.ok ? '✓' : '✗'}
              </text>
              {m.note && (
                <text x={x} y={210} textAnchor="middle" style={{ fontSize: 22, fill: C.muted, fontFamily: FONT.sans }}>
                  {m.note}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: SH - 120, textAlign: 'center', fontSize: 28, color: C.ink, ...fadeUp(after(t, G.change)) }}>
        a new first number (<b style={mono(28, RED)}>5</b>.0.0) can change how you call it
      </div>
    </div>
  );
};

const YmlView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0 }}>
    <div style={{ position: 'absolute', left: 30, top: 30, width: 460 }}>
      <Tree
        t={t}
        size={28}
        rows={[
          { d: 0, name: 'button_project', dir: true },
          { d: 1, name: 'components', dir: true, color: C.muted },
          { d: 1, name: 'main', dir: true },
          { d: 2, name: 'CMakeLists.txt', color: C.muted },
          { d: 2, name: 'idf_component.yml', lit: G.writes, color: C.amber, note: 'new', noteAt: G.writes },
          { d: 2, name: 'main.c', color: C.muted },
        ]}
      />
    </div>
    <div style={{ position: 'absolute', left: 560, top: 30, width: 1000 }}>
      <FileCard name="main/idf_component.yml" p={after(t, G.writes)}>
        <CodeLines lines={YML} t={t} size={26} conf strong={t >= G.last ? ['espressif/button: ^4.2.3'] : []} />
      </FileCard>
      <div style={{ marginTop: 22, ...fadeUp(after(t, G.list)) }}>
        <Def term="idf_component.yml" def="the list of components main needs" p={after(t, G.list)} size={28} color={C.cyan} />
      </div>
    </div>
  </div>
);
