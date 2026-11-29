/**
 * 4 · THE LOG LEVEL — the intro's example, walked in the menu (lab/screens: top0 → cc → log → loglevel
 * → verbosity → afterwarn). Component config → Log → Log Level → Default log verbosity: (X) Info →
 * Warning; s saves ("Configuration saved to …", esp_menuconfig's notify).
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C } from '../../theme/palette';
import { after, fadeUp, MenuToast, MenuWalk, mono, Stage } from './parts';
import { FPS, LOGLEVEL as L, sceneDur } from './timeline';

export const LogLevel: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  return (
    <Stage
      t={t}
      frames={Math.round(sceneDur('loglevel') * FPS)}
      kicker="A setting you’ve met · the log level"
      accent="amber"
      views={[{ at: 0.3, component: WalkView, label: 'idf.py menuconfig', accent: C.amber, right: () => 'esp-idf-kconfig 3.12 · drawn from the real screen' }]}
      captions={L.captions}
    />
  );
};

const WalkView: React.FC<{ t: number }> = ({ t }) => {
  const steps = [
    { at: 0, screen: 'top0', sel: 0 },
    { at: L.component, screen: 'top0', sel: 8 },
    { at: L.component + 0.7, screen: 'cc', sel: 1 },
    { at: L.log, screen: 'cc', sel: 9 },
    { at: L.log + 0.5, screen: 'log', sel: 1 },
    { at: L.level, screen: 'log', sel: 2 },
    { at: L.level + 0.5, screen: 'loglevel', sel: 1 },
    { at: L.open, screen: 'verbosity', sel: 4 },
    { at: L.warning, screen: 'verbosity', sel: 3 },
    { at: L.warning + 0.7, screen: 'loglevelWarn', sel: 1 },
  ];
  const saved = after(t, L.save + 0.3, 0.3);
  const markInfo = t >= L.info && t < L.open ? after(t, L.info) : 0;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <MenuWalk
        t={t}
        steps={steps}
        width={1300}
        height={640}
        size={24}
        litKeys={t >= L.save ? ['s'] : []}
        rowMark={{ row: 1, p: markInfo }}
        dialog={<MenuToast p={saved} text="Configuration saved to '…/button_project/sdkconfig'" size={20} />}
      />
      <div style={{ position: 'absolute', left: 1330, top: 30, width: 310, display: 'grid', gap: 18 }}>
        {[
          { at: L.component, s: 'Component config' },
          { at: L.log, s: '→ Log' },
          { at: L.level, s: '→ Log Level' },
          { at: L.info, s: '→ Default log verbosity' },
        ].map((r) => (
          <div key={r.s} style={{ ...mono(24, C.cyan, { fontWeight: 700 }), ...fadeUp(after(t, r.at)) }}>{r.s}</div>
        ))}
        <div style={{ fontSize: 22, color: C.muted, ...fadeUp(after(t, L.logging)) }}>Info: the default, from the logging video</div>
        <div style={{ fontSize: 22, color: C.ink, ...fadeUp(after(t, L.six)) }}>(X) = the one picked</div>
        <div style={{ ...mono(26, C.amber, { fontWeight: 800 }), ...fadeUp(after(t, L.warning)) }}>pick: Warning</div>
        <div style={{ fontSize: 22, color: C.ink, ...fadeUp(after(t, L.save)) }}>
          <b style={mono(24, C.amber)}>s</b> saves
        </div>
      </div>
    </div>
  );
};
