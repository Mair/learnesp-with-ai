/**
 * 4 · STRUCT — settings kept together under one name.
 *   three    the button's set-up from GPIO input: pin 18 · listens · pull-up, told to three calls
 *   form     a parcel label (a named box per answer, filled in by name) → the button's settings as a struct
 *   typedef  gpio_config_t in driver/gpio.h: five fields, each in plain words
 *   fill     filled in by name: .field = value,
 *   mask     1ULL << BUTTON = pin 18 and no other (one switch per pin)
 *   zero     left out → 0: pull-down off, interrupt off ✓
 *   trap     leave out .mode → 0 = disabled → reads 0 ✗
 * The code panel grows the struct under the three calls on "fill it in".
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { highlightC } from '../../components/syntax';
import { C, FONT, hexA } from '../../theme/palette';
import { after, CodeLines, Def, fadeUp, mono, ParcelLabel, RED, RW, Split, Verdict } from './parts';
import { CODE_CONF, CODE_THREE, CODE_TYPEDEF, FPS, sceneDur, STRUCT as S } from './timeline';

const LINES = ['// GPIO input: three calls', ...CODE_THREE, '', '// one struct, filled in by name', ...CODE_CONF.slice(0, 5)];
const CONF0 = 5; // index of the comment above the struct

export const Struct: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const f = S.fill;
  const lineAt = [f.byName - 0.3, f.byName, f.dot, f.dot + 0.5, f.dot + 1.0, f.value];
  const trap = t >= S.trap.mode;
  return (
    <Split
      t={t}
      frames={Math.round(sceneDur('struct') * FPS)}
      kicker="Settings kept together · struct"
      codeLabel="main.c · setting up the button"
      code={
        <CodeLines
          lines={LINES}
          t={t}
          size={22}
          show={(i) => (i >= CONF0 ? after(t, lineAt[i - CONF0], 0.35) : 1)}
          dim={t >= f.byName ? [0, 1, 2, 3] : []}
          strong={t < S.views.form ? ['BUTTON', 'GPIO_MODE_INPUT', 'GPIO_PULLUP_ONLY'] : t >= S.mask.odd && t < S.views.zero ? ['1ULL << BUTTON'] : []}
          red={trap ? [8] : []}
          struck={trap ? [8] : []}
          marks={trap ? [{ line: 8, at: S.trap.mode, label: 'left out?', color: RED }] : []}
        />
      }
      views={[
        { at: S.views.three, component: ThreeView, label: "the button's settings", accent: C.pink },
        { at: S.views.form, component: FormView, label: 'an everyday example · a form', accent: C.amber },
        { at: S.views.typedef, component: TypedefView, label: 'gpio_config_t · in driver/gpio.h', accent: C.cyan, right: () => 'ESP-IDF v6.0.2' },
        { at: S.views.fill, component: FillView, label: 'filled in by name', accent: C.cyan },
        { at: S.views.mask, component: MaskView, label: '.pin_bit_mask · which pins', accent: C.pink },
        { at: S.views.zero, component: ZeroView, label: 'a field you leave out is zero', accent: C.cyan },
        { at: S.views.trap, component: ZeroView, label: 'leave out the mode…', accent: RED },
      ]}
      captions={S.captions}
    />
  );
};

const Card: React.FC<{ title: string; value: string; sub: string; color: string; p: number }> = ({ title, value, sub, color, p }) => (
  <div style={{ ...fadeUp(p), padding: '18px 22px', borderRadius: 16, border: `2px solid ${hexA(color, 0.85)}`, background: `linear-gradient(165deg, ${hexA(color, 0.14)}, rgba(10,4,32,.8))` }}>
    <div style={mono(16, color, { letterSpacing: '.24em', textTransform: 'uppercase' })}>{title}</div>
    <div style={{ fontSize: 40, fontWeight: 700, color: C.ink, margin: '6px 0' }}>{value}</div>
    <div style={{ fontSize: 22, color: C.muted }}>{sub}</div>
  </div>
);

const ThreeView: React.FC<{ t: number }> = ({ t }) => {
  const s = S.three;
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'center', gap: 30, padding: '0 30px' }}>
      <div style={{ ...fadeUp(after(t, s.group)), fontSize: 32, color: C.ink }}>a whole group of values, for one button</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 22 }}>
        <Card title="pin" value="18" sub="gpio_reset_pin(BUTTON)" color={C.pink} p={after(t, s.pin)} />
        <Card title="it listens" value="input" sub="gpio_set_direction" color={C.cyan} p={after(t, s.listens)} />
        <Card title="pull-up" value="on" sub="gpio_set_pull_mode" color={C.amber} p={after(t, s.pull)} />
      </div>
      <div style={{ ...fadeUp(after(t, s.pull + 0.6)), fontSize: 24, color: C.muted }}>three calls, one setting each</div>
    </div>
  );
};

const FormView: React.FC<{ t: number }> = ({ t }) => {
  const f = S.form;
  const card = after(t, f.struct);
  const wrap = after(t, f.together);
  const field = after(t, f.field);
  const rows: [string, string, string][] = [
    ['pin', '18', C.pink],
    ['mode', 'input', C.ink],
    ['pull-up', 'on', C.amber],
  ];
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 10, top: 30 }}>
        <ParcelLabel
          t={t}
          p={after(t, f.label)}
          rows={[
            { name: 'Name', value: 'Sam Lee', at: f.fields[0] },
            { name: 'Street', value: '4 Park Road', at: f.fields[1] },
            { name: 'Town', value: 'Bristol', at: f.fields[2] },
          ]}
        />
        <div style={{ ...fadeUp(after(t, f.named)), fontSize: 22, color: C.muted, marginTop: 14 }}>a named box for each answer · filled in by its name</div>
      </div>
      {/* the struct: the same idea for the button */}
      <div
        style={{
          position: 'absolute',
          left: 520,
          top: 40,
          width: 370,
          boxSizing: 'border-box',
          padding: '16px 22px',
          borderRadius: 16,
          border: `3px solid ${hexA(C.cyan, 0.15 + 0.85 * wrap)}`,
          background: hexA(C.cyan, 0.07 * wrap),
          ...fadeUp(card),
        }}
      >
        <div style={{ ...mono(26, C.cyan, { fontWeight: 800 }), height: 38 }}>button settings</div>
        {rows.map(([k, v, col], i) => (
          <div
            key={k}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              ...mono(30, C.ink),
              lineHeight: 1.7,
              padding: '0 8px',
              borderRadius: 8,
              background: i === 1 && field > 0 ? hexA(C.amber, 0.18 * field) : undefined,
              outline: i === 1 && field > 0.5 ? `2px solid ${hexA(C.amber, 0.8)}` : undefined,
            }}
          >
            <span style={{ color: C.muted }}>{k}</span>
            <b style={{ color: col }}>{v}</b>
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', left: 10, top: 470, display: 'grid', gap: 16 }}>
        <Def term="struct" def="settings kept together under one name" p={wrap} size={30} />
        <Def term="field" def="one named setting in it" p={field} size={30} color={C.amber} />
      </div>
    </div>
  );
};

const PLAIN = ['which pins', 'input or output', 'pull-up on or off', 'pull-down on or off', 'interrupt · not used'];

const TypedefView: React.FC<{ t: number }> = ({ t }) => {
  const d = S.typedef;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 0, top: 30 }}>
        <CodeLines lines={CODE_TYPEDEF} t={t} size={25} lineHeight={1.6} strong={t >= d.name && t < d.lists ? ['gpio_config_t'] : []} marks={d.rows.map((at, i) => ({ line: i + 1, at, color: i === 4 ? C.muted : C.cyan }))} />
      </div>
      {PLAIN.map((s, i) => (
        <div key={s} style={{ position: 'absolute', left: 600, top: 30 + (i + 1) * 25 * 1.6 + 4, ...fadeUp(after(t, d.rows[i]), 6), ...mono(21, i === 4 ? C.muted : C.ink) }}>
          ← {s}
        </div>
      ))}
      <div style={{ position: 'absolute', left: 10, top: 420, display: 'grid', gap: 14 }}>
        <Def term="gpio_config_t" def="ESP-IDF's struct for setting up pins" p={after(t, d.name)} size={26} />
        <Def term="driver/gpio.h" def="its header: the file you include to use it" p={after(t, d.header)} size={26} />
        <div style={{ ...fadeUp(after(t, d.five)), fontSize: 26, color: C.ink }}>
          <b style={{ color: C.amber }}>5</b> fields
        </div>
      </div>
    </div>
  );
};

const FillView: React.FC<{ t: number }> = ({ t }) => {
  const f = S.fill;
  const line = '    .mode = GPIO_MODE_INPUT,';
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'center', padding: '0 30px', gap: 30 }}>
      <div style={{ ...mono(46, C.ink), whiteSpace: 'pre', ...fadeUp(after(t, f.byName)) }}>{highlightC(line.trim(), { strong: [] })}</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 18 }}>
        <Def term=".mode" def="a dot and the field's name" p={after(t, f.dot)} size={26} color={C.amber} />
        <Def term="=" def="an equals sign" p={after(t, f.dot + 1.2)} size={26} color={C.ink} />
        <Def term="GPIO_MODE_INPUT," def="the value" p={after(t, f.value)} size={26} color={C.cyan} />
      </div>
      <div style={{ ...fadeUp(after(t, f.byName + 0.4)), fontSize: 26, color: C.muted }}>like the form: each box filled in by its name, in any order</div>
    </div>
  );
};

const MaskView: React.FC<{ t: number }> = ({ t }) => {
  const m = S.mask;
  const on = after(t, m.on, 0.3);
  const sw = after(t, m.switch);
  const W = 40;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 20, top: 40, ...fadeUp(after(t, m.odd)) }}>
        <span style={{ ...mono(46, C.ink), whiteSpace: 'pre' }}>{highlightC('.pin_bit_mask = 1ULL << BUTTON,', { strong: ['1ULL << BUTTON'] })}</span>
      </div>
      <div style={{ position: 'absolute', left: 20, top: 130, ...fadeUp(after(t, m.eighteen)), fontSize: 32, color: C.ink }}>
        = <b style={{ color: C.pink }}>pin 18</b>, and no other
      </div>
      <svg width={RW} height={300} style={{ position: 'absolute', left: 0, top: 230, opacity: sw }}>
        {Array.from({ length: 40 }, (_, i) => {
          const row = Math.floor(i / 20);
          const x = 20 + (i % 20) * (W + 4);
          const y = 30 + row * 120;
          const lit = i === 18 ? on : 0;
          return (
            <g key={i}>
              <rect x={x} y={y} width={W} height={60} rx={8} fill={lit > 0 ? hexA(C.pink, 0.2 + 0.5 * lit) : hexA('#fff', 0.04)} stroke={lit > 0 ? C.pink : hexA(C.muted, 0.4)} strokeWidth={lit > 0 ? 3 : 1.5} />
              <circle cx={x + W / 2} cy={y + (lit > 0.5 ? 18 : 42)} r={9} fill={lit > 0.5 ? C.pink : hexA(C.muted, 0.6)} />
              <text x={x + W / 2} y={y + 86} textAnchor="middle" style={mono(15, i === 18 ? C.pink : C.muted, { fontWeight: i === 18 ? 800 : 400 })}>
                {i}
              </text>
            </g>
          );
        })}
      </svg>
      <div style={{ position: 'absolute', left: 20, top: 560, ...fadeUp(sw), fontSize: 26, color: C.muted }}>one switch for each pin · this value turns on switch 18 only</div>
    </div>
  );
};

const ZeroView: React.FC<{ t: number }> = ({ t }) => {
  const z = S.zero;
  const tr = S.trap;
  const trap = t >= tr.mode;
  const rows: { k: string; v: string; m: string; at: number; left?: boolean; bad?: boolean }[] = [
    { k: '.pin_bit_mask', v: '1ULL << BUTTON', m: 'pin 18', at: -10 },
    trap ? { k: '.mode', v: '0', m: 'GPIO_MODE_DISABLE: switched off', at: tr.mode, left: true, bad: true } : { k: '.mode', v: 'GPIO_MODE_INPUT', m: 'listens', at: -10 },
    { k: '.pull_up_en', v: 'GPIO_PULLUP_ENABLE', m: 'pull-up on', at: -10 },
    { k: '.pull_down_en', v: '0', m: 'GPIO_PULLDOWN_DISABLE: off', at: z.pulldown, left: true },
    { k: '.intr_type', v: '0', m: 'GPIO_INTR_DISABLE: off', at: z.intr, left: true },
  ];
  return (
    <div style={{ position: 'absolute', inset: 0, padding: '30px 10px 0', display: 'grid', alignContent: 'start', gap: 12 }}>
      {rows.map((r) => {
        const p = r.at < 0 ? 1 : after(t, r.at);
        const col = r.bad ? RED : r.left ? C.muted : C.ink;
        return (
          <div
            key={r.k}
            style={{
              ...fadeUp(p, 8),
              display: 'grid',
              gridTemplateColumns: '220px 290px 1fr',
              alignItems: 'center',
              padding: '10px 14px',
              borderRadius: 12,
              border: `1px ${r.left ? 'dashed' : 'solid'} ${r.bad ? RED : hexA(C.muted, 0.35)}`,
              background: r.bad ? hexA(RED, 0.1) : undefined,
            }}
          >
            <span style={mono(22, r.left ? C.muted : C.cyan)}>{r.k}</span>
            <span style={mono(22, r.left ? C.amber : C.ink, { fontWeight: r.left ? 800 : 400 })}>{r.left ? `left out → ${r.v}` : r.v}</span>
            <span style={{ fontSize: 21, color: col }}>{r.m}</span>
          </div>
        );
      })}
      {!trap ? (
        <div style={{ marginTop: 18 }}>
          <Verdict ok p={after(t, z.needs)} size={26}>
            zero = off: just what the button needs
          </Verdict>
        </div>
      ) : (
        <div style={{ marginTop: 18, display: 'grid', gap: 12 }}>
          <Verdict ok={false} p={after(t, tr.reads)} size={26}>
            the pin is switched off and reads 0
          </Verdict>
          <div style={{ ...fadeUp(after(t, tr.missing)), fontSize: 24, color: C.muted, fontFamily: FONT.sans }}>
            like the missing <span style={mono(24, C.cyan)}>gpio_set_direction</span> in GPIO input
          </div>
        </div>
      )}
    </div>
  );
};
