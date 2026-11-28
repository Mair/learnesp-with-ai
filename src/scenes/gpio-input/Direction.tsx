/**
 * 5 · gpio_set_direction(BUTTON, GPIO_MODE_INPUT) — making it an input.
 *   buffer   the input switch closes (listening on); the output stays off (never drives)
 *   forget   skip it → gpio_get_level is always 0 → "pressed" forever
 *   any      INPUT works on every GPIO, even 34–39: they can listen, but not drive
 *
 * v4: no mode bits, no header quote, no driver check on screen ("teach driving, not the
 * engine"); code is syntax-coloured. FACTS: gpio_types.h; gpio.c gpio_set_direction; driver/gpio.h.
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { Explainer, GREEN, mono, RED, VIEW_H as H } from '../../components/Explainer';
import { C, hexA } from '../../theme/palette';
import { after, clamp01, CodeBlock, InputPin, Pill, pinState, Verdict } from './parts';
import { DIRECTION as S, FPS, sceneDur } from './timeline';

const ARG_COLOR = [C.pink, C.amber];

export const Direction: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const V = S.views;
  const subs = [S.args[0].sub, t < S.buffer.on ? S.args[1].sub : 'listening on · driving off'];
  return (
    <Explainer
      t={t}
      frames={Math.round(sceneDur('direction') * FPS)}
      kicker="Making it an input · gpio_set_direction()"
      code={S.code}
      run={S.run}
      args={S.args.map((a, i) => ({ ...a, sub: subs[i], color: ARG_COLOR[i] }))}
      captions={S.captions}
      views={[
        { at: V.buffer, component: BufferView, active: [1], label: 'the mode · inside the pin', accent: C.cyan, right: () => 'GPIO_MODE_INPUT' },
        { at: V.forget, component: ForgetView, active: [1], label: 'forget this line', accent: RED, right: () => 'input off → always 0' },
        { at: V.any, component: AnyView, active: [0, 1], label: 'which pins can be inputs?', accent: GREEN, right: () => 'ESP32 · GPIO 34–39 are input only' },
      ]}
    />
  );
};

const BufferView: React.FC<{ t: number }> = ({ t }) => {
  const b = S.buffer;
  const ie = clamp01((t - b.on) / 0.35);
  const st = pinState({ wpu: 1, wpd: 0, press: 0 });
  const chip = (label: string, value: string, on: boolean, p: number) => (
    <div style={{ opacity: p, transform: `translateY(${(1 - p) * 12}px)`, display: 'grid', gridTemplateColumns: '1fr auto', gap: 16, alignItems: 'center', padding: '12px 18px', borderRadius: 12, border: `1.5px solid ${hexA(on ? GREEN : C.muted, 0.6)}`, background: hexA(on ? GREEN : C.muted, 0.08), ...mono(24, C.ink) }}>
      <span style={{ color: C.muted }}>{label}</span>
      <span style={{ color: on ? GREEN : C.ink, fontWeight: 800 }}>{value}</span>
    </div>
  );
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '940px 1fr', alignItems: 'center', gap: 24, paddingRight: 24 }}>
      <div style={{ height: H, display: 'grid', alignItems: 'center' }}>
        <InputPin ie={ie} wpu={1} wpd={0} press={0} v={st.v} reading={t >= b.on + 0.2 ? 1 : 0} showDriver={after(t, b.driverOff)} width={920} focus={t < b.driverOff ? 'ie' : 'driver'} />
      </div>
      <div style={{ display: 'grid', gap: 16 }}>
        {chip('input (listening)', 'on', true, after(t, b.buffer))}
        {chip('output (driving)', 'off', false, after(t, b.driverOff))}
        <div style={{ opacity: after(t, b.listens) }}>
          <Pill color={C.cyan} size={21} solid>
            listens to its wire, never drives it
          </Pill>
        </div>
      </div>
    </div>
  );
};

const CODE = ['gpio_reset_pin(BUTTON);', 'gpio_set_direction(BUTTON, GPIO_MODE_INPUT);', 'gpio_set_pull_mode(BUTTON, GPIO_PULLUP_ONLY);'];

const ForgetView: React.FC<{ t: number }> = ({ t }) => {
  const f = S.forget;
  const line = after(t, f.line);
  const zero = after(t, f.zero);
  const pressed = after(t, f.pressed);
  const forever = after(t, f.forever);
  const nReads = Math.max(0, Math.floor((t - f.zero) / 0.25));
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 50, alignItems: 'center', padding: '0 30px' }}>
      <div style={{ display: 'grid', gap: 22 }}>
        <CodeBlock lines={CODE} t={t} size={24} lineHeight={1.7} red={line > 0.5 ? [1] : []} struck={line > 0.5 ? [1] : []} />
        <div style={{ opacity: zero, fontSize: 22, color: C.muted, lineHeight: 1.4 }}>with the input switched off, gpio_get_level() always returns 0</div>
      </div>
      <div style={{ display: 'grid', gap: 20 }}>
        <div style={{ opacity: zero, ...mono(24, C.muted) }}>
          button: <b style={{ color: C.amber }}>released</b>
        </div>
        <div style={{ opacity: zero, ...mono(30, C.ink), minHeight: 46, letterSpacing: '.12em' }}>
          reads: <span style={{ color: RED, fontWeight: 800 }}>{Array.from({ length: Math.min(nReads, 10) }, () => '0').join(' ')}</span>
        </div>
        <div style={{ opacity: pressed, ...mono(30, C.ink) }}>
          0 → <b style={{ color: RED }}>"pressed"</b>
        </div>
        <Verdict ok={false} p={forever} size={26}>
          your program sees the button held down — forever
        </Verdict>
      </div>
    </div>
  );
};

const AnyView: React.FC<{ t: number }> = ({ t }) => {
  const a = S.any;
  const every = after(t, a.every);
  const g34 = after(t, a.gpio34);
  const out = after(t, a.outputs);
  const listen = after(t, a.listen);
  const row = (code: string, res: string, ok: boolean, p: number) => (
    <div
      style={{
        opacity: p,
        transform: `translateY(${(1 - p) * 14}px)`,
        display: 'grid',
        gridTemplateColumns: '860px 1fr',
        alignItems: 'center',
        padding: '10px 22px',
        borderRadius: 14,
        border: `1.5px solid ${hexA(ok ? GREEN : RED, 0.6)}`,
        background: hexA(ok ? GREEN : RED, 0.07),
      }}
    >
      <CodeBlock lines={[code]} t={t} size={26} lineHeight={1.4} red={ok ? [] : [0]} />
      <span style={{ ...mono(26, ok ? GREEN : RED, { fontWeight: 800 }) }}>{res}</span>
    </div>
  );
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'center', gap: 22, padding: '0 40px' }}>
      <div style={{ opacity: every, fontSize: 30, color: C.ink }}>
        <b style={{ color: GREEN }}>GPIO_MODE_INPUT</b> — any of the 34 GPIOs
      </div>
      {row('gpio_set_direction(GPIO_NUM_34, GPIO_MODE_INPUT);', '→ ESP_OK ✓', true, g34)}
      {row('gpio_set_direction(GPIO_NUM_34, GPIO_MODE_OUTPUT);', '→ ESP_ERR_INVALID_ARG', false, out)}
      <div style={{ opacity: listen, fontSize: 24, color: C.muted }}>
        GPIO 34–39 can <b style={{ color: GREEN }}>listen</b>, but they can't <b style={{ color: RED }}>drive</b>: only output modes are refused
      </div>
    </div>
  );
};
