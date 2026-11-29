/**
 * 10 · iot_button_register_cb(btn, BUTTON_SINGLE_CLICK, NULL, toggle, &led) — five cards.
 *   twice  two calls: a single click → toggle · the start of a long press → blink, both with &led
 *   sig    its callback type takes two arguments (which button, your arg) → toggle and blink get `void *button`
 *   err    left with one argument → incompatible pointer type (lab r3), as in the callbacks video
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { Explainer } from '../../components/Explainer';
import { C, hexA } from '../../theme/palette';
import { after, BigCode, fadeUp, GREEN, mono, RED, Term, Verdict } from './parts';
import { CALLBACKS as K, ERR_PTR, FPS, sceneDur, TOGGLE_NEW, TOGGLE_OLD } from './timeline';

export const Callbacks: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const V = K.views;
  return (
    <Explainer
      t={t}
      frames={Math.round(sceneDur('callbacks') * FPS)}
      kicker="Handing over your callbacks · iot_button_register_cb()"
      code={K.code}
      run={K.run}
      codeSize={40}
      cardW={300}
      cardGap={330}
      args={K.args.map((a, i) => ({ ...a, color: [C.cyan, C.magenta, C.muted, C.amber, C.amber][i] }))}
      captions={K.captions}
      views={[
        { at: V.twice, component: TwiceView, active: [1, 3, 4], label: 'called twice', accent: C.amber },
        { at: V.sig, component: SigView, active: [3], label: 'its callbacks take two arguments', accent: C.cyan, right: () => 'iot_button.h, line 16' },
        { at: V.err, component: ErrView, active: [3], label: 'mistake · one argument', accent: RED, right: () => 'lab r3' },
      ]}
    />
  );
};

const TwiceView: React.FC<{ t: number }> = ({ t }) => {
  const single = after(t, K.twice.single);
  const long = after(t, K.twice.long);
  const led = after(t, K.twice.led);
  const Row: React.FC<{ p: number; ev: string; fn: string; what: string }> = ({ p, ev, fn, what }) => (
    <div style={{ ...fadeUp(p), display: 'grid', gridTemplateColumns: '440px 60px 260px 1fr', alignItems: 'center', gap: 16, padding: '14px 20px', borderRadius: 14, border: `1.5px solid ${hexA(C.amber, 0.5)}`, background: hexA(C.amber, 0.05) }}>
      <span style={mono(26, C.magenta, { fontWeight: 700 })}>{ev}</span>
      <span style={mono(30, C.muted)}>→</span>
      <span style={mono(30, C.amber, { fontWeight: 800 })}>{fn}</span>
      <span style={{ fontSize: 24, color: C.ink }}>{what}</span>
    </div>
  );
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'start', gap: 20, paddingTop: 20 }}>
      <Row p={single} ev="BUTTON_SINGLE_CLICK" fn="toggle" what="a single click" />
      <Row p={long} ev="BUTTON_LONG_PRESS_START" fn="blink" what="the start of a long press" />
      <div style={{ ...fadeUp(led), fontSize: 26, color: C.ink, paddingLeft: 20 }}>
        both with <b style={mono(26, C.amber)}>&led</b>: the arg each callback gets back
      </div>
    </div>
  );
};

const SigView: React.FC<{ t: number }> = ({ t }) => {
  const param = after(t, K.sig.param);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'start', gap: 22, paddingTop: 10 }}>
      <BigCode line="typedef void (* button_cb_t)(void *button_handle, void *usr_data);" size={28} strong={t >= K.sig.first ? ['void *button_handle'] : []} />
      <div style={{ display: 'flex', gap: 60, fontSize: 24, color: C.ink, paddingLeft: 20 }}>
        <span style={fadeUp(after(t, K.sig.first))}>
          1st: <b style={{ color: C.cyan }}>which button</b>
        </span>
        <span style={fadeUp(after(t, K.sig.first + 0.8))}>
          2nd: <b style={{ color: C.amber }}>your arg</b>
        </span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 60px 1fr', alignItems: 'center', gap: 10, marginTop: 10 }}>
        <div style={{ opacity: 1 - 0.5 * param }}>
          {TOGGLE_OLD.map((l) => (
            <BigCode key={l} line={l} size={26} color={param > 0.5 ? RED : undefined} />
          ))}
        </div>
        <span style={{ ...mono(36, C.muted), opacity: param }}>→</span>
        <div style={fadeUp(param)}>
          {TOGGLE_NEW.map((l) => (
            <BigCode key={l} line={l} size={26} strong={['void *button']} accent={GREEN} />
          ))}
        </div>
      </div>
      <div style={{ ...fadeUp(after(t, K.sig.param + 1.2)), fontSize: 24, color: C.muted, paddingLeft: 20 }}>button: a new first parameter, not used</div>
    </div>
  );
};

const ErrView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'start', gap: 18 }}>
    <Term t={t} title="idf.py build" size={19} minLines={4} lines={ERR_PTR.map((text) => ({ text, at: K.err.stops }))} />
    <Verdict ok={false} p={after(t, K.err.mistake)} size={26}>
      incompatible pointer type: the mistake from the callbacks video
    </Verdict>
  </div>
);
