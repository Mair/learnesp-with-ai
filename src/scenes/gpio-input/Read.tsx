/**
 * 7 · gpio_get_level(BUTTON) — reading it.
 *   ret       int (a whole number), not a result code → nothing to check; ESP_ERROR_CHECK(1) would stop the program
 *   snap      a snapshot at the moment of the call: a press between two reads is missed
 *   compare   active low → pressed = (gpio_get_level(BUTTON) == 0)
 *
 * v4: code syntax-coloured; no header path on screen. FACTS: driver/gpio.h; gpio.c; esp_err.h.
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { Explainer, GREEN, mono, RED, VIEW_W as W } from '../../components/Explainer';
import { C, hexA } from '../../theme/palette';
import { after, CodeBlock, Pill, Read as R, Verdict, VTrace } from './parts';
import { FPS, READ as S, sceneDur, VDD } from './timeline';

const ARG_COLOR = [C.amber, C.pink];

export const Read: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const V = S.views;
  return (
    <Explainer
      t={t}
      frames={Math.round(sceneDur('read') * FPS)}
      kicker="Reading it · gpio_get_level()"
      code={S.code}
      run={S.run}
      args={S.args.map((a, i) => ({ ...a, color: ARG_COLOR[i] }))}
      captions={S.captions}
      views={[
        { at: V.ret, component: RetView, active: [0], label: 'what it returns', accent: C.amber, right: () => 'int gpio_get_level(gpio_num_t gpio_num);' },
        { at: V.snap, component: SnapView, active: [0], label: 'a snapshot · GPIO 18', accent: C.magenta, right: () => 'illustration · one read per call' },
        { at: V.compare, component: CompareView, active: [0, 1], label: 'the answer you mean', accent: C.cyan },
      ]}
    />
  );
};

const RetView: React.FC<{ t: number }> = ({ t }) => {
  const r = S.ret;
  const plain = after(t, r.plain);
  const notErr = after(t, r.notErr);
  const wrap = after(t, r.wrap);
  const fail = after(t, r.fail);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 50, alignItems: 'center', padding: '0 30px' }}>
      <div style={{ display: 'grid', gap: 18 }}>
        <div style={{ opacity: notErr, padding: '6px 4px' }}>
          <CodeBlock lines={['esp_err_t gpio_set_level(…);']} t={t} size={26} lineHeight={1.4} dim={[0]} />
          <div style={{ fontSize: 19, marginTop: 4, color: C.muted, paddingLeft: 10 }}>a result code: ESP_OK, or which error</div>
        </div>
        <div style={{ opacity: plain, padding: '6px 4px', borderLeft: `4px solid ${C.amber}`, background: `linear-gradient(90deg, ${hexA(C.amber, 0.14)}, transparent)` }}>
          <CodeBlock lines={['int gpio_get_level(…);']} t={t} size={26} lineHeight={1.4} strong={['int']} />
          <div style={{ fontSize: 19, marginTop: 4, color: C.ink, paddingLeft: 10 }}>a whole number: the level itself, 1 or 0 — nothing to check</div>
        </div>
      </div>
      <div style={{ display: 'grid', gap: 18, opacity: wrap, transform: `translateY(${(1 - wrap) * 14}px)` }}>
        <div style={{ padding: '6px 4px', borderLeft: `4px solid ${RED}`, background: `linear-gradient(90deg, ${hexA(RED, 0.12)}, transparent)` }}>
          <CodeBlock lines={['ESP_ERROR_CHECK(gpio_get_level(BUTTON));']} t={t} size={26} lineHeight={1.4} red={[0]} struck={[0]} />
        </div>
        <div style={{ opacity: fail, ...mono(24, C.ink), lineHeight: 1.6 }}>
          released → returns <b style={{ color: C.amber }}>1</b>
          <br />1 is not ESP_OK → <b style={{ color: RED }}>the program stops</b>
        </div>
        <Verdict ok={false} p={fail} size={22}>
          a released button would stop the program
        </Verdict>
      </div>
    </div>
  );
};

const SnapView: React.FC<{ t: number }> = ({ t }) => {
  const s = S.snap;
  const [a, b] = s.press;
  const s0 = S.views.snap;
  const s1 = s0 + 7.2;
  const vAt = (x: number) => (x >= a && x < b ? 0 : VDD);
  const reads: R[] = s.reads.map((x) => ({ s: x, val: 1 }));
  const L = 150;
  const xOf = (x: number) => L + ((x - s0) / (s1 - s0)) * (W - 20 - L);
  const missed = after(t, s.remember);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <VTrace W={W} H={380} s0={s0} s1={s1} vAt={vAt} upTo={t} bands={0.5} reads={reads} />
      {/* the press that slips between the reads */}
      {t >= a && (
        <div style={{ position: 'absolute', left: xOf(a) - 60, width: xOf(b) - xOf(a) + 120, top: 348, textAlign: 'center', ...mono(20, C.cyan, { fontWeight: 700 }) }}>
          a press
        </div>
      )}
      <div style={{ position: 'absolute', left: 150, top: 410, display: 'flex', gap: 30, alignItems: 'center' }}>
        <span style={{ opacity: after(t, s.moment), fontSize: 24, color: C.ink }}>
          each <span style={mono(24, C.amber)}>●</span> = one call: the level at that instant
        </span>
        <span style={{ opacity: after(t, s.wait) }}>
          <Pill color={C.muted} size={20}>
            doesn't wait for a press
          </Pill>
        </span>
        <span style={{ opacity: missed }}>
          <Pill color={RED} size={20}>
            doesn't remember one: 1 … 1 → missed
          </Pill>
        </span>
      </div>
    </div>
  );
};

const CompareView: React.FC<{ t: number }> = ({ t }) => {
  const c = S.compare;
  const zero = after(t, c.zero);
  const cmp = after(t, c.compare);
  const mean = after(t, c.mean);
  const active = after(t, c.active);
  const row = (state: string, lvl: number, res: boolean, p: number) => (
    <div style={{ opacity: p, display: 'grid', gridTemplateColumns: '220px 120px 300px 1fr', alignItems: 'center', ...mono(30, C.ink), padding: '10px 20px', borderRadius: 12, border: '1px solid rgba(255,255,255,.12)' }}>
      <span style={{ color: C.muted }}>{state}</span>
      <span style={{ color: lvl ? C.amber : C.cyan, fontWeight: 800 }}>→ {lvl}</span>
      <span>
        {lvl} == 0
      </span>
      <span style={{ color: res ? GREEN : C.muted, fontWeight: 800 }}>→ pressed = {res ? 'true' : 'false'}</span>
    </div>
  );
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'center', gap: 20, padding: '0 50px' }}>
      <div style={{ opacity: cmp, padding: '6px 8px', borderLeft: `4px solid ${C.cyan}`, background: `linear-gradient(90deg, ${hexA(C.cyan, 0.16)}, transparent)` }}>
        <CodeBlock lines={['bool pressed = (gpio_get_level(BUTTON) == 0);']} t={t} size={34} lineHeight={1.4} strong={['== 0']} />
      </div>
      {row('released', 1, false, zero)}
      {row('pressed', 0, true, zero)}
      <div style={{ opacity: Math.max(mean, active), fontSize: 24, color: C.muted }}>
        <span style={{ opacity: active, color: C.ink }}>
          <b style={{ color: C.cyan }}>active low</b>: pull-up + button to GND → 0 means pressed
        </span>
      </div>
    </div>
  );
};
