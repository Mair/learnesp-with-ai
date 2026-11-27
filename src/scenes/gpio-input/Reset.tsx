/**
 * 4 · gpio_reset_pin(BUTTON) — the same first step, and its catch for inputs.
 *   state   a state card in plain words (setting · value), each row lit on its word, and the
 *           same part lit in the pin picture: plain GPIO · output (driving) off ·
 *           weak pull-up on · INPUT (listening) OFF
 *   read    so gpio_get_level returns 0 whatever the button does
 *
 * v4: the driver source that used to sit beside the card is gone ("teach driving, not the
 * engine"); the picture does that job. FACTS: gpio.c gpio_reset_pin; driver/gpio.h (@warning).
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { Explainer, mono, RED, VIEW_H as H } from '../../components/Explainer';
import { C, hexA } from '../../theme/palette';
import { after, CodeBlock, InputPin, pinState } from './parts';
import { downAt, FPS, RESET as S, sceneDur } from './timeline';

export const Reset: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const V = S.views;
  return (
    <Explainer
      t={t}
      frames={Math.round(sceneDur('reset') * FPS)}
      kicker="A known start · gpio_reset_pin()"
      code={S.code}
      run={S.run}
      args={S.args.map((a) => ({ ...a, color: C.pink }))}
      captions={S.captions}
      views={[
        { at: V.state, component: StateView, active: [0], label: 'what reset leaves the pin as', accent: C.cyan, right: () => 'a known state' },
        { at: V.read, component: ReadView, active: [0], label: 'after reset alone', accent: RED, right: () => 'input off → always 0' },
      ]}
    />
  );
};

const StateView: React.FC<{ t: number }> = ({ t }) => {
  const s = S.state;
  const rows = [
    { at: s.gpio, k: 'function', v: 'plain GPIO', c: C.cyan, focus: null },
    { at: s.output, k: 'output (driving)', v: 'off', c: C.muted, focus: 'driver' },
    { at: s.pullup, k: 'pull-up', v: 'on · weak, ~45 kΩ', c: C.amber, focus: 'wpu' },
    { at: s.pullup + 0.3, k: 'pull-down', v: 'off', c: C.muted, focus: 'wpd' },
    { at: s.input, k: 'input (listening)', v: 'OFF', c: RED, focus: 'ie' },
  ];
  const latest = rows.filter((r) => t >= r.at).slice(-1)[0];
  const st = pinState({ wpu: 1, wpd: 0, press: 0 });
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '560px 1fr', gap: 30, alignItems: 'center' }}>
      <div style={{ display: 'grid', gap: 12, opacity: after(t, s.known) }}>
        {rows.map((r) => {
          const p = after(t, r.at, 0.35);
          const strong = r.c === RED && p > 0.5;
          return (
            <div
              key={r.k}
              style={{
                display: 'grid',
                gridTemplateColumns: '250px 1fr',
                padding: '10px 16px',
                borderRadius: 10,
                opacity: 0.3 + 0.7 * p,
                border: `${strong ? 2.5 : 1}px solid ${p > 0.5 ? hexA(r.c, 0.75) : 'rgba(255,255,255,.1)'}`,
                background: p > 0.5 ? hexA(r.c, strong ? 0.16 : 0.1) : 'transparent',
                boxShadow: strong ? `0 0 26px ${hexA(RED, 0.35)}` : undefined,
                ...mono(24, C.ink),
              }}
            >
              <span style={{ color: C.muted }}>{r.k}</span>
              <span style={{ color: r.c === C.muted ? C.ink : r.c, fontWeight: 700 }}>{r.v}</span>
            </div>
          );
        })}
      </div>
      <div style={{ height: H, display: 'grid', alignItems: 'center', opacity: after(t, s.known) }}>
        <InputPin ie={0} wpu={t >= s.pullup ? 1 : 0} wpd={0} press={0} v={st.v} reading={null} showDriver={after(t, s.output)} showButton={0.5} width={940} focus={latest?.focus ?? null} />
      </div>
    </div>
  );
};

const ReadView: React.FC<{ t: number }> = ({ t }) => {
  const r = S.read;
  const down = downAt(r.presses, t);
  const st = pinState({ wpu: 1, wpd: 0, press: down ? 1 : 0 });
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '1000px 1fr', alignItems: 'center', gap: 20 }}>
      <div style={{ height: H, display: 'grid', alignItems: 'center' }}>
        <InputPin ie={0} wpu={1} wpd={0} press={down ? 1 : 0} v={st.v} reading={0} width={980} focus={t >= r.cant ? 'ie' : null} />
      </div>
      <div style={{ display: 'grid', gap: 20, opacity: after(t, r.cant) }}>
        <div style={mono(24, C.muted)}>button: {down ? <b style={{ color: C.cyan }}>pressed</b> : <b style={{ color: C.amber }}>released</b>}</div>
        <div style={{ opacity: after(t, r.zero) }}>
          <CodeBlock lines={['gpio_get_level(BUTTON)']} t={t} size={28} lineHeight={1.4} />
          <div style={{ ...mono(30, C.ink), paddingLeft: 10 }}>
            → <b style={{ color: RED, fontSize: 40 }}>0</b>
          </div>
        </div>
        <div style={{ opacity: after(t, r.zero + 0.4), fontSize: 22, color: C.muted, lineHeight: 1.4 }}>the input is switched off, so the pin's level never reaches your code</div>
      </div>
    </div>
  );
};
