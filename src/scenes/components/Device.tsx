/**
 * 9 · iot_button_new_gpio_device(&btn_cfg, &gpio_cfg, &btn)
 *   addr    both structs by their address (arrows into app_main's two structs)
 *   handle  the address of btn: the call writes a handle there, a name for your button that the other calls take
 *   pin     it sets the pin up itself (input, pull-up on) · returns esp_err_t → ESP_ERROR_CHECK
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { Explainer, VIEW_H as H, VIEW_W as W } from '../../components/Explainer';
import { C, hexA } from '../../theme/palette';
import { after, BigCode, clamp01, Def, fadeUp, GREEN, mono, Verdict } from './parts';
import { DEVICE as D, FPS, sceneDur } from './timeline';

export const Device: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const V = D.views;
  return (
    <Explainer
      t={t}
      frames={Math.round(sceneDur('device') * FPS)}
      kicker="Making the button · iot_button_new_gpio_device()"
      code={D.code}
      run={D.run}
      codeSize={44}
      args={D.args.map((a, i) => ({ ...a, color: [C.amber, C.pink, C.cyan][i] }))}
      captions={D.captions}
      views={[
        { at: V.addr, component: AddrView, active: [0, 1], label: 'both structs, by their address', accent: C.amber },
        { at: V.handle, component: HandleView, active: [2], label: 'the handle', accent: C.cyan },
        { at: V.pin, component: PinView, active: [0, 1, 2], label: 'what the call does for you', accent: GREEN },
      ]}
    />
  );
};

const StructBox: React.FC<{ x: number; y: number; w: number; title: string; rows: string[]; color: string; p?: number }> = ({ x, y, w, title, rows, color, p = 1 }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, opacity: p, padding: '14px 18px', borderRadius: 14, border: `2px solid ${color}`, background: hexA(color, 0.08) }}>
    <div style={mono(24, color, { fontWeight: 800 })}>{title}</div>
    {rows.map((r) => (
      <div key={r} style={{ ...mono(20, C.ink), marginTop: 6 }}>
        {r}
      </div>
    ))}
  </div>
);

const AddrView: React.FC<{ t: number }> = ({ t }) => {
  const a1 = clamp01((t - D.args[0].at) / 0.7);
  const a2 = clamp01((t - D.args[1].at) / 0.7);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 20, top: 150, padding: '18px 22px', borderRadius: 14, border: `2px solid ${C.cyan}`, background: hexA(C.cyan, 0.1), ...mono(26, C.cyan, { fontWeight: 700 }) }}>iot_button_new_gpio_device</div>
      <StructBox x={760} y={20} w={560} title="btn_cfg" rows={['.long_press_time = 1000']} color={C.amber} />
      <StructBox x={760} y={250} w={560} title="gpio_cfg" rows={['.gpio_num = BUTTON', '.active_level = 0']} color={C.pink} />
      <div style={{ position: 'absolute', left: 1340, top: 60, ...mono(20, C.muted) }}>in app_main</div>
      <svg width={W} height={H} style={{ position: 'absolute', left: 0, top: 0 }}>
        <path d="M 440 180 C 600 180, 620 75, 755 75" fill="none" stroke={C.amber} strokeWidth={4} pathLength={1} strokeDasharray={`${a1} 1`} />
        <path d="M 440 195 C 600 195, 620 320, 755 320" fill="none" stroke={C.pink} strokeWidth={4} pathLength={1} strokeDasharray={`${a2} 1`} />
      </svg>
      <div style={{ position: 'absolute', left: 20, top: 420, ...fadeUp(after(t, D.args[1].at)), fontSize: 26, color: C.ink }}>
        the call reads your settings where they are, as <span style={mono(26, C.cyan)}>gpio_config(&io_conf)</span> did in the pointers video
      </div>
    </div>
  );
};

const HandleView: React.FC<{ t: number }> = ({ t }) => {
  const writes = after(t, D.handle.writes, 0.6);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <BigCode line="button_handle_t btn = NULL;" size={30} p={1} />
      <div style={{ position: 'absolute', left: 40, top: 110, display: 'flex', gap: 30, alignItems: 'center' }}>
        <div style={{ padding: '16px 22px', borderRadius: 14, border: `2px solid ${C.cyan}`, background: hexA(C.cyan, 0.08), minWidth: 260 }}>
          <div style={mono(22, C.cyan, { fontWeight: 800 })}>btn</div>
          <div style={{ ...mono(26, writes > 0.5 ? C.amber : C.muted, { fontWeight: 800 }), marginTop: 6 }}>{writes > 0.5 ? 'your button' : 'NULL'}</div>
        </div>
        <div style={{ fontSize: 26, color: C.ink, ...fadeUp(writes) }}>← the call writes the handle here</div>
      </div>
      <div style={{ position: 'absolute', left: 40, top: 260 }}>
        <Def term="handle" def="a name for your button, which the other button calls take" p={after(t, D.handle.name)} size={30} color={C.cyan} />
      </div>
      <div style={{ position: 'absolute', left: 40, top: 340, ...fadeUp(after(t, D.handle.other)) }}>
        <BigCode line="iot_button_register_cb(btn, …);" size={28} strong={['btn']} />
      </div>
    </div>
  );
};

const PinView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, padding: '20px 20px' }}>
    <div style={{ display: 'grid', gap: 18, alignContent: 'start' }}>
      <div style={{ ...mono(26, C.pink, { fontWeight: 800 }) }}>GPIO 18 · the button</div>
      <Verdict ok p={after(t, D.pin.input)} size={26}>
        set up as an input
      </Verdict>
      <Verdict ok p={after(t, D.pin.pull)} size={26}>
        with the pull-up on (active level 0)
      </Verdict>
      <div style={{ ...fadeUp(after(t, D.pin.input)), fontSize: 22, color: C.muted }}>no gpio_reset_pin / gpio_set_direction / gpio_set_pull_mode of your own</div>
    </div>
    <div style={{ display: 'grid', gap: 18, alignContent: 'start' }}>
      <div style={{ ...fadeUp(after(t, D.pin.err)), fontSize: 26, color: C.ink }}>
        it returns an <span style={mono(26, C.cyan)}>esp_err_t</span>
      </div>
      <BigCode line="ESP_ERROR_CHECK(iot_button_new_gpio_device(…));" size={24} p={after(t, D.pin.check)} strong={['ESP_ERROR_CHECK']} />
    </div>
  </div>
);
