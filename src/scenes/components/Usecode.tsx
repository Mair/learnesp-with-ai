/**
 * 8 · main.c WITH THE COMPONENT — the includes and two settings structs.
 *   left     main.c changes on cue: your header's include → iot_button.h + button_gpio.h; the two
 *            struct lines type in
 *   headers  the two headers, from managed_components/espressif__button/include
 *   structs  button_config_t (.long_press_time = 1000; short left out → 0 → the default) and
 *            button_gpio_config_t (.gpio_num = BUTTON, .active_level = 0)
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C, hexA } from '../../theme/palette';
import { after, CodeLines, fadeUp, GREEN, mono, RED, Split } from './parts';
import { FOLD_MINE, FPS, REG_FULL, REG_LED_PLAIN, REG_LINE as RL, sceneDur, USECODE as U } from './timeline';

export const Usecode: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const oldInc = t < U.headers + 0.8;
  // the code as it stands at t: lines 0..22 of the final main.c, plus the closing brace
  const lines: string[] = [];
  const show: number[] = [];
  const kind: ('old' | 'iot' | 'gpio' | 'cfg' | 'gcfg' | '')[] = [];
  const push = (l: string, k: (typeof kind)[number] = '') => {
    lines.push(l);
    kind.push(k);
  };
  REG_FULL.slice(0, 4).forEach((l) => push(l));
  if (oldInc) push('#include "button_helper.h"', 'old');
  push(REG_FULL[RL.incIot], 'iot');
  push(REG_FULL[RL.incGpio], 'gpio');
  REG_FULL.slice(6, RL.fold).forEach((l) => push(l));
  push(FOLD_MINE);
  REG_FULL.slice(RL.fold + 1, RL.led).forEach((l) => push(l));
  push(REG_LED_PLAIN);
  REG_FULL.slice(RL.led + 1, RL.cfg).forEach((l) => push(l));
  push(REG_FULL[RL.cfg], 'cfg');
  push(REG_FULL[RL.gpioCfg], 'gcfg');
  push(REG_FULL[RL.gpioCfg2], 'gcfg');
  push('}');
  const cue = { iot: U.iot, gpio: U.gpioH, cfg: U.long, gcfg: U.pin } as Record<string, number>;
  const showAt = (i: number) => (kind[i] && kind[i] !== 'old' ? after(t, cue[kind[i]] - 0.2, 0.4) : 1);
  const oldI = kind.indexOf('old');
  const cfgI = kind.indexOf('cfg');
  const gI = kind.indexOf('gcfg');
  return (
    <Split
      t={t}
      frames={Math.round(sceneDur('usecode') * FPS)}
      kicker="Using espressif/button"
      codeLabel="main/main.c"
      code={
        <CodeLines
          lines={lines}
          t={t}
          size={17}
          lineHeight={1.38}
          show={showAt}
          foldColor={() => C.cyan}
          red={oldI >= 0 && t >= U.headers ? [oldI] : []}
          struck={oldI >= 0 && t >= U.headers ? [oldI] : []}
          strong={t >= U.thousand ? ['1000', ...(t >= U.active ? ['.active_level = 0'] : [])] : []}
          marks={[
            { line: kind.indexOf('iot'), at: U.iot, color: C.cyan },
            { line: kind.indexOf('gpio'), at: U.gpioH, color: C.cyan },
            ...(cfgI >= 0 ? [{ line: cfgI, at: U.long }] : []),
            ...(gI >= 0 ? [{ line: gI, at: U.pin, color: C.pink }, { line: gI + 1, at: U.active, color: C.pink }] : []),
          ]}
        />
      }
      views={[
        { at: 0.3, component: HeadersView, label: 'the button component’s headers', accent: C.cyan },
        { at: U.views.structs, component: StructsView, label: 'its settings · two structs', accent: C.amber },
      ]}
      captions={U.captions}
    />
  );
};

const HeadersView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'start', gap: 24, paddingTop: 30 }}>
    <div style={{ ...fadeUp(after(t, U.headers)), fontSize: 26, color: C.ink }}>
      instead of <span style={mono(26, RED, { textDecoration: 'line-through' })}>button_helper.h</span>, two of the component’s:
    </div>
    {[
      { at: U.iot, f: 'iot_button.h', d: 'the button calls' },
      { at: U.gpioH, f: 'button_gpio.h', d: 'a button on a GPIO pin' },
    ].map((h) => (
      <div key={h.f} style={{ ...fadeUp(after(t, h.at)), padding: '20px 24px', borderRadius: 16, border: `2px solid ${hexA(C.cyan, 0.7)}`, background: hexA(C.cyan, 0.07) }}>
        <div style={mono(30, C.cyan, { fontWeight: 800 })}>{h.f}</div>
        <div style={{ fontSize: 24, color: C.ink, marginTop: 4 }}>{h.d}</div>
      </div>
    ))}
    <div style={{ ...fadeUp(after(t, U.gpioH + 0.6)), ...mono(20, C.muted) }}>in managed_components/espressif__button/include/</div>
  </div>
);

const Field: React.FC<{ t: number; at: number; name: string; value: string; note: string; color?: string; dim?: boolean }> = ({ t, at, name, value, note, color = C.amber, dim }) => (
  <div style={{ ...fadeUp(after(t, at)), display: 'grid', gridTemplateColumns: '260px 150px 1fr', alignItems: 'baseline', gap: 12, padding: '10px 0', borderBottom: `1px solid ${hexA(C.muted, 0.2)}`, opacity: after(t, at) * (dim ? 0.75 : 1) }}>
    <span style={mono(22, C.ink)}>.{name}</span>
    <span style={mono(26, color, { fontWeight: 800 })}>{value}</span>
    <span style={{ fontSize: 21, color: C.muted }}>{note}</span>
  </div>
);

const StructsView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0 }}>
    <div style={{ ...fadeUp(after(t, U.name)), fontSize: 22, color: C.muted, marginBottom: 16 }}>filled in by name, like gpio_config_t in the pointers video</div>
    <div style={{ padding: '16px 22px', borderRadius: 16, border: `2px solid ${hexA(C.amber, 0.7)}`, background: hexA(C.amber, 0.05), ...fadeUp(after(t, U.structs)) }}>
      <div style={mono(26, C.cyan, { fontWeight: 800 })}>button_config_t btn_cfg</div>
      <Field t={t} at={U.thousand} name="long_press_time" value="1000" note="ms = 1 s, like your helper" />
      <Field t={t} at={U.short} name="short_press_time" value="0" note="left out → 0 → the default (180 ms)" color={C.muted} dim />
    </div>
    <div style={{ marginTop: 24, padding: '16px 22px', borderRadius: 16, border: `2px solid ${hexA(C.pink, 0.7)}`, background: hexA(C.pink, 0.05), ...fadeUp(after(t, U.pin - 0.3)) }}>
      <div style={mono(26, C.cyan, { fontWeight: 800 })}>button_gpio_config_t gpio_cfg</div>
      <Field t={t} at={U.pin} name="gpio_num" value="BUTTON" note="GPIO 18" color={C.pink} />
      <Field t={t} at={U.active} name="active_level" value="0" note="the level when pressed" color={C.pink} />
      <div style={{ ...fadeUp(after(t, U.reads)), marginTop: 10, fontSize: 22, color: GREEN }}>✓ pressed reads 0 (active low, from GPIO input)</div>
    </div>
  </div>
);
