/**
 * 8 · USING YOUR SETTINGS — main.c's two #defines become CONFIG_LED_GPIO / CONFIG_BUTTON_GPIO, and it
 * includes sdkconfig.h; the friend's menu: Button project → 4 and 19 (lab/screens: proj, led4, btn19);
 * 34 is refused (lab/screens/led34.txt); the run (lab k1) ✓, main.c unchanged; the pins live in their
 * sdkconfig.
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C } from '../../theme/palette';
import { after, Board, CodeLines, fadeUp, FileCard, GREEN, MenuDialog, MenuWalk, MC, mono, Monitor, RED, Split, Verdict } from './parts';
import { APP_K1, FPS, MAIN_CONFIG, MAIN_LINE, MAIN_YOURS, sceneDur, USE as U } from './timeline';

export const Use: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const cfg = t >= U.become;
  const code = cfg ? MAIN_CONFIG : MAIN_YOURS;
  const off = cfg ? 1 : 0;
  return (
    <Split
      t={t}
      frames={Math.round(sceneDur('use') * FPS)}
      kicker="Using your settings · CONFIG_LED_GPIO"
      accent="amber"
      codeLabel="main/main.c"
      code={
        <CodeLines
          lines={code}
          t={t}
          size={19}
          foldColor={(i) => (code[i].includes('btn_cfg') ? C.amber : C.cyan)}
          show={(i) => (cfg && i === 0 ? after(t, U.includes, 0.4) : 1)}
          strong={cfg ? ['CONFIG_LED_GPIO', 'CONFIG_BUTTON_GPIO'] : []}
          marks={
            cfg
              ? [
                  { line: MAIN_LINE.led + off, at: U.become, label: 'a setting' },
                  { line: MAIN_LINE.button + off, at: U.become, label: 'a setting' },
                  { line: 0, at: U.includes, label: 'where CONFIG_ names come from', color: GREEN },
                  ...(t >= U.changed ? [{ line: MAIN_LINE.led + off, at: U.changed, label: 'unchanged', color: GREEN }, { line: MAIN_LINE.button + off, at: U.changed, label: 'unchanged', color: GREEN }] : []),
                ]
              : []
          }
        />
      }
      views={[
        { at: U.views.code, component: CodeView, label: 'the pins become settings', accent: C.amber },
        { at: U.views.menu, component: MenuView, label: 'your friend · idf.py menuconfig', accent: C.amber, right: () => 'drawn from the real screen' },
        { at: U.views.bad, component: BadView, label: 'a mistake · 34', accent: RED, right: () => 'drawn from the real screen' },
        { at: U.views.run, component: RunView, label: 'your friend · save, build, run', accent: GREEN, right: () => 'recorded in QEMU' },
      ]}
      captions={U.captions}
    />
  );
};

const CodeView: React.FC<{ t: number }> = ({ t }) => {
  const sw = after(t, U.led);
  const sw2 = after(t, U.button);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gap: 26, alignContent: 'start', paddingTop: 30 }}>
      <FileCard name="before">
        <CodeLines lines={MAIN_YOURS.slice(7, 9)} t={t} size={26} red={[sw > 0.5 ? 0 : -1, sw2 > 0.5 ? 1 : -1]} struck={[sw > 0.5 ? 0 : -1, sw2 > 0.5 ? 1 : -1]} />
      </FileCard>
      <FileCard name="now · the settings" p={after(t, U.become)} accent={C.amber}>
        <CodeLines lines={MAIN_CONFIG.slice(8, 10)} t={t} size={26} strong={['CONFIG_LED_GPIO', 'CONFIG_BUTTON_GPIO']} show={(i) => (i === 0 ? sw : sw2)} />
      </FileCard>
      <FileCard name="at the top" p={after(t, U.come)} accent={GREEN}>
        <CodeLines lines={['#include "sdkconfig.h"']} t={t} size={26} />
      </FileCard>
      <div style={{ fontSize: 24, color: C.ink, ...fadeUp(after(t, U.come)) }}>
        the <b style={mono(24, C.cyan)}>CONFIG_</b> names come from <b style={mono(24, C.magenta)}>sdkconfig.h</b>, which the build writes
      </div>
    </div>
  );
};

const InputBox: React.FC<{ p: number; title: string; value: string }> = ({ p, title, value }) => (
  <MenuDialog p={p} width={680} size={21} top={140}>
    <div style={{ textAlign: 'center', fontWeight: 800, marginBottom: 12 }}>{title} (int)</div>
    <div>Range: from 0 to 33</div>
    <div style={{ marginTop: 8, padding: '8px 14px', background: MC.list, borderLeft: `3px solid ${MC.sel}`, borderBottom: `2px solid ${MC.sel}` }}>
      {value}
      <span style={{ background: '#ddd', color: '#ddd' }}>_</span>
    </div>
  </MenuDialog>
);

const win = (t: number, a: number, b: number) => after(t, a, 0.25) * (1 - after(t, b, 0.25));

const MenuView: React.FC<{ t: number }> = ({ t }) => {
  const steps = [
    { at: 0, screen: 'top', sel: 0 },
    { at: U.opens + 0.2, screen: 'top', sel: 7 },
    { at: U.goes, screen: 'proj', sel: 1 },
    { at: U.four + 0.5, screen: 'proj4', sel: 1 },
    { at: U.four + 0.8, screen: 'proj4', sel: 2 },
    { at: U.nineteen + 0.5, screen: 'proj419', sel: 2 },
  ];
  const b1 = win(t, U.four - 0.7, U.four + 0.45);
  const b2 = win(t, U.nineteen - 0.7, U.nineteen + 0.45);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <MenuWalk
        t={t}
        steps={steps}
        width={900}
        height={480}
        size={21}
        dim={Math.max(b1, b2)}
        dialog={
          <>
            <InputBox p={b1} title="LED GPIO number" value={t >= U.four - 0.2 ? '4' : ''} />
            <InputBox p={b2} title="Button GPIO number" value={t >= U.nineteen - 0.2 ? '19' : ''} />
          </>
        }
      />
      <div style={{ marginTop: 20, display: 'flex', gap: 30, ...fadeUp(after(t, U.nineteen + 0.6)) }}>
        <span style={{ fontSize: 24, color: C.ink }}>
          <b style={mono(26, C.amber)}>(4)</b> LED · <b style={mono(26, C.amber)}>(19)</b> button · no “(default value)”: their own choice
        </span>
      </div>
    </div>
  );
};

const BadView: React.FC<{ t: number }> = ({ t }) => {
  const typing = win(t, U.views.bad + 0.2, U.says);
  const bad = win(t, U.says, U.keeps);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <MenuWalk
        t={t}
        steps={[{ at: 0, screen: 'proj419', sel: 1 }]}
        width={900}
        height={480}
        size={21}
        dim={Math.max(typing, bad)}
        rowMark={{ row: 1, p: after(t, U.keeps), color: GREEN }}
        dialog={
          <>
            <InputBox p={typing} title="LED GPIO number" value={t >= U.mistake - 0.3 ? '34' : ''} />
            <MenuDialog p={bad} width={720} size={21} top={130}>
              <div style={{ textAlign: 'center', fontWeight: 800, marginBottom: 14 }}>Invalid value</div>
              <div>34 is outside the range 0 to 33</div>
              <div style={{ marginTop: 14 }}>Press any key to continue.</div>
            </MenuDialog>
          </>
        }
      />
      <div style={{ marginTop: 20 }}>
        <Verdict ok p={after(t, U.keeps)} size={24}>
          the old value stays: <span style={mono(24, C.amber)}>(4)</span>
        </Verdict>
      </div>
    </div>
  );
};

const RunView: React.FC<{ t: number }> = ({ t }) => {
  const t0 = U.line;
  const pressAt = (k: number) => t0 + 1.4 + k * 0.5;
  const lines = APP_K1.map((text, i) => ({ text, at: i < 3 ? t0 + i * 0.12 : pressAt(i - 3) }));
  const on = t >= pressAt(3) ? 1 : t >= pressAt(2) && t < pressAt(2) + 0.2 ? 1 : t >= pressAt(0) && t < pressAt(1) ? 1 : 0;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <Monitor t={t} lines={lines} size={20} minLines={7} label="monitor · your friend’s board · recorded in QEMU · presses simulated" />
      <Board x={20} y={330} title="your friend’s board" led="GPIO 4" button="GPIO 19" lit={on} />
      <div style={{ position: 'absolute', left: 450, top: 340, width: 450, display: 'grid', gap: 14 }}>
        <Verdict ok p={after(t, U.line)} size={22}>
          LED on GPIO 4, button on GPIO 19
        </Verdict>
        <Verdict ok p={after(t, U.changed)} size={22}>
          main.c hasn’t changed
        </Verdict>
        <Verdict ok p={after(t, U.live)} size={22}>
          the pins live in their sdkconfig
        </Verdict>
      </div>
    </div>
  );
};
