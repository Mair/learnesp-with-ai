/**
 * 3 · OPENING IT — two ways in, then the menu itself (recreated from lab/screens/top0.txt, flasher.txt).
 *   ways   ESP-IDF terminal: idf.py menuconfig · VS Code: ESP-IDF: SDK Configuration Editor (Menuconfig)
 *   menu   every setting in the project; ↑↓ move, Enter opens (Serial flasher config), Esc back;
 *          ---> = a menu inside; the footer: s saves, q quits, / searches
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C, FONT, hexA } from '../../theme/palette';
import { after, fadeUp, GREEN, MenuWalk, mono, Stage, Term } from './parts';
import { FPS, OPEN as O, sceneDur } from './timeline';

export const Open: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  return (
    <Stage
      t={t}
      frames={Math.round(sceneDur('open') * FPS)}
      kicker="Opening menuconfig"
      accent="cyan"
      views={[
        { at: O.views.ways, component: WaysView, label: 'two ways to open it', accent: C.cyan },
        { at: O.views.menu, component: MenuView, label: 'idf.py menuconfig · the menu', accent: C.amber, right: () => 'esp-idf-kconfig 3.12 · drawn from the real screen' },
      ]}
      captions={O.captions}
    />
  );
};

const WaysView: React.FC<{ t: number }> = ({ t }) => {
  const one = after(t, O.views.ways);
  const two = after(t, O.vscode);
  const cmd = 'ESP-IDF: SDK Configuration Editor (Menuconfig)';
  const typed = Math.floor(Math.min(1, Math.max(0, (t - O.command) / 1.0)) * cmd.length);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 50, paddingTop: 150 }}>
      <div style={fadeUp(one)}>
        <div style={{ ...mono(30, C.cyan, { fontWeight: 800 }), marginBottom: 16 }}>1 · in a terminal</div>
        <Term t={t} title="ESP-IDF terminal · button_project" command="idf.py menuconfig" commandAt={O.type} lines={[]} size={30} minLines={2} />
        <div style={{ fontSize: 24, color: C.muted, marginTop: 16, ...fadeUp(after(t, O.terminal)) }}>the ESP-IDF terminal, opened in your project folder</div>
      </div>
      <div style={fadeUp(two)}>
        <div style={{ ...mono(30, C.cyan, { fontWeight: 800 }), marginBottom: 16 }}>2 · in VS Code</div>
        <div style={{ borderRadius: 12, background: '#1e1e2a', border: `1px solid ${hexA(C.muted, 0.4)}`, padding: 18 }}>
          <div style={{ fontFamily: FONT.mono, fontSize: 24, color: C.ink, padding: '10px 14px', borderRadius: 8, border: `2px solid ${hexA(C.cyan, 0.7)}`, background: '#14141c', whiteSpace: 'pre' }}>
            <span style={{ color: C.muted }}>&gt; </span>
            {cmd.slice(0, typed)}
            {typed < cmd.length && <span style={{ color: C.cyan }}>▌</span>}
          </div>
          <div style={{ marginTop: 10, padding: '10px 14px', borderRadius: 8, background: typed >= cmd.length ? hexA(C.cyan, 0.18) : 'transparent', fontFamily: FONT.mono, fontSize: 22, color: C.ink, opacity: typed >= cmd.length ? 1 : 0 }}>
            ESP-IDF: SDK Configuration Editor (Menuconfig)
          </div>
        </div>
        <div style={{ fontSize: 24, color: C.ink, marginTop: 16, ...fadeUp(after(t, O.same)) }}>the same settings, in a page of its own</div>
      </div>
    </div>
  );
};

const MenuView: React.FC<{ t: number }> = ({ t }) => {
  const steps = [
    { at: 0, screen: 'top0', sel: 0 },
    { at: O.arrows, screen: 'top0', sel: 5 },
    { at: O.enter + 0.3, screen: 'flasher', sel: 0 },
    { at: O.escape + 0.2, screen: 'top0', sel: 5 },
  ];
  const own = after(t, O.own);
  const markP = after(t, O.arrowAfter) * (1 - after(t, O.bottom));
  const lit = [t >= O.save ? 's' : '', t >= O.quit ? 'q' : '', t >= O.slash ? '/' : ''].filter(Boolean);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 0, top: 0 }}>
        <MenuWalk t={t} steps={steps} width={1180} height={640} size={23} litKeys={lit} rowMark={{ row: 5, p: markP }} />
      </div>
      <div style={{ position: 'absolute', left: 1210, top: 40, width: 420, display: 'grid', gap: 20 }}>
        <div style={{ fontSize: 26, color: C.ink, ...fadeUp(after(t, O.every)) }}>every setting in the project:</div>
        <div style={{ fontSize: 24, color: C.cyan, ...fadeUp(after(t, O.every + 0.3)) }}>● ESP-IDF’s own</div>
        <div style={{ fontSize: 24, color: C.amber, ...fadeUp(own) }}>● your components’ (in Component config)</div>
        <div style={{ height: 10 }} />
        {[
          { at: O.arrows, k: '↑ ↓', v: 'move the highlight' },
          { at: O.enter, k: 'Enter', v: 'opens a menu' },
          { at: O.escape, k: 'Esc', v: 'goes back' },
          { at: O.arrowAfter, k: '--->', v: 'a menu inside' },
        ].map((r) => (
          <div key={r.k} style={{ display: 'flex', gap: 14, alignItems: 'baseline', ...fadeUp(after(t, r.at)) }}>
            <b style={{ ...mono(26, C.amber), minWidth: 90 }}>{r.k}</b>
            <span style={{ fontSize: 24, color: C.ink }}>{r.v}</span>
          </div>
        ))}
        <div style={{ height: 6 }} />
        {[
          { at: O.save, k: 's', v: 'saves' },
          { at: O.quit, k: 'q', v: 'quits (asks if unsaved)' },
          { at: O.slash, k: '/', v: 'searches for a setting' },
        ].map((r) => (
          <div key={r.k} style={{ display: 'flex', gap: 14, alignItems: 'baseline', ...fadeUp(after(t, r.at)) }}>
            <b style={{ ...mono(26, GREEN), minWidth: 90 }}>{r.k}</b>
            <span style={{ fontSize: 24, color: C.ink }}>{r.v}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
