/**
 * 5 · THE TYPE — typedef void (*press_cb_t)(void *arg); read in plain words.
 *   context  the top of the button code: press_cb_t names the type of on_press and on_long_press
 *   read     from the name outwards: a pointer · to a function · takes one void pointer · returns nothing
 *   name     typedef gives a type a name (like gpio_config_t) · cb = callback · _t = a type
 *   match    toggle and blink match: return nothing, take one void pointer
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { Explainer } from '../../components/Explainer';
import { highlightC } from '../../components/syntax';
import { C, FONT, hexA } from '../../theme/palette';
import { after, CodeLines, Def, fadeUp, GREEN, mono } from './parts';
import { CODE_BTN, FPS, sceneDur, TYPE as S } from './timeline';

export const Type: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const V = S.views;
  return (
    <Explainer
      t={t}
      frames={Math.round(sceneDur('type') * FPS)}
      kicker="The kind of function · typedef"
      code={S.code}
      run={S.run}
      args={S.args.map((a, i) => ({ ...a, color: [C.muted, C.amber, C.cyan][i] }))}
      captions={S.captions}
      views={[
        { at: V.context, component: ContextView, active: [1], label: 'the top of the button code', accent: C.cyan },
        { at: V.read, component: ReadView, active: [0, 1, 2], label: 'read it from the name outwards', accent: C.amber },
        { at: V.name, component: NameView, active: [1], label: 'typedef: a name for a type', accent: C.cyan },
        { at: V.match, component: MatchView, active: [0, 2], label: 'every function you hand over must match', accent: GREEN },
      ]}
    />
  );
};

const ContextView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'center', padding: '0 40px', gap: 24 }}>
    <CodeLines lines={CODE_BTN.slice(0, 4)} t={t} size={32} strong={['press_cb_t']} marks={[{ line: 0, at: S.context.line, label: 'says what kind of function' }]} />
    <div style={{ ...fadeUp(after(t, S.context.line + 0.6)), fontSize: 28, color: C.muted, paddingLeft: 10 }}>
      on_press and on_long_press are both a <b style={{ color: C.amber, fontFamily: FONT.mono }}>press_cb_t</b>
    </div>
  </div>
);

/** the typedef in pieces, each underlined in its colour on its word */
const PIECES: { s: string; at: (r: typeof S.read) => number; color: string }[] = [
  { s: 'typedef ', at: () => -1, color: C.muted },
  { s: 'void', at: (r) => r.returns, color: GREEN },
  { s: ' (', at: () => -1, color: C.muted },
  { s: '*', at: (r) => r.pointer, color: C.ink },
  { s: 'press_cb_t', at: (r) => r.name, color: C.amber },
  { s: ')', at: () => -1, color: C.muted },
  { s: '(void *arg)', at: (r) => r.takes, color: C.cyan },
  { s: ';', at: () => -1, color: C.muted },
];

const ReadView: React.FC<{ t: number }> = ({ t }) => {
  const r = S.read;
  const words = [
    { at: r.name, n: '1', s: 'press_cb_t', c: C.amber },
    { at: r.pointer, n: '2', s: 'is a pointer', c: C.ink },
    { at: r.fn, n: '3', s: 'to a function', c: C.ink },
    { at: r.takes, n: '4', s: 'that takes one void pointer, arg,', c: C.cyan },
    { at: r.returns, n: '5', s: 'and returns nothing', c: GREEN },
  ];
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'center', justifyItems: 'center', gap: 60 }}>
      <div style={{ fontFamily: FONT.mono, fontSize: 60, whiteSpace: 'pre' }}>
        {PIECES.map((p, i) => {
          const at = p.at(r);
          const lit = at >= 0 ? after(t, at, 0.3) : 0;
          return (
            <span key={i} style={{ position: 'relative', color: at >= 0 && lit > 0 ? p.color : hexA(C.ink, 0.75) }}>
              {p.s}
              {at >= 0 && <span style={{ position: 'absolute', left: 0, right: 0, bottom: -6, height: 5, borderRadius: 3, background: p.color, transform: `scaleX(${lit})`, transformOrigin: 'left' }} />}
            </span>
          );
        })}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 18px', justifyContent: 'center', maxWidth: 1450 }}>
        {words.map((w) => (
          <span key={w.n} style={{ ...fadeUp(after(t, w.at, 0.35), 10), fontSize: 38, color: w.c, fontWeight: 600 }}>
            <span style={{ ...mono(20, C.muted), verticalAlign: 'super', marginRight: 4 }}>{w.n}</span>
            {w.s}
          </span>
        ))}
      </div>
    </div>
  );
};

const NameView: React.FC<{ t: number }> = ({ t }) => {
  const n = S.name;
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'center', gap: 34, padding: '0 60px' }}>
      <Def term="typedef" def="gives a type a name" p={after(t, n.typedef)} size={34} color={C.cyan} />
      <div style={{ display: 'grid', gap: 14, ...fadeUp(after(t, n.config)) }}>
        <div style={{ fontFamily: FONT.mono, fontSize: 30, whiteSpace: 'pre' }}>
          {highlightC('typedef struct { … } gpio_config_t;', { strong: ['gpio_config_t'] })}
          <span style={{ ...mono(22, C.muted), marginLeft: 24 }}>← from the pointers video</span>
        </div>
        <div style={{ fontFamily: FONT.mono, fontSize: 30, whiteSpace: 'pre' }}>{highlightC('typedef void (*press_cb_t)(void *arg);', { strong: ['press_cb_t'] })}</div>
      </div>
      <div style={{ display: 'flex', gap: 50, alignItems: 'baseline', marginTop: 10 }}>
        <span style={{ ...mono(64, C.ink, { fontWeight: 700 }), ...fadeUp(after(t, n.cb)) }}>
          press<span style={{ color: C.amber }}>_cb</span>
          <span style={{ color: C.cyan, opacity: after(t, n.t) }}>_t</span>
        </span>
        <span style={{ fontSize: 32, color: C.ink, ...fadeUp(after(t, n.cb)) }}>
          <b style={{ color: C.amber }}>cb</b> = callback
        </span>
        <span style={{ fontSize: 32, color: C.ink, ...fadeUp(after(t, n.t)) }}>
          <b style={{ color: C.cyan }}>_t</b> = a type
        </span>
      </div>
    </div>
  );
};

const MatchView: React.FC<{ t: number }> = ({ t }) => {
  const m = S.match;
  const rows = [
    { cells: ['void', '(*press_cb_t)', '(void *arg)'], at: m.match, ok: null as boolean | null },
    { cells: ['void', 'toggle', '(void *arg)'], at: m.both - 0.3, ok: true },
    { cells: ['void', 'blink', '(void *arg)'], at: m.both + 0.1, ok: true },
  ];
  const head = (s: string, c: string, at: number) => <div style={{ ...mono(18, c, { letterSpacing: '.2em', textTransform: 'uppercase' }), opacity: after(t, at) }}>{s}</div>;
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'center', padding: '0 120px', gap: 20 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '200px 380px 360px 100px', gap: 20 }}>
        {head('returns', GREEN, m.nothing)}
        <div />
        {head('takes', C.cyan, m.one)}
        <div />
      </div>
      {rows.map((r, i) => (
        <div key={i} style={{ display: 'grid', gridTemplateColumns: '200px 380px 360px 100px', gap: 20, alignItems: 'center', fontFamily: FONT.mono, fontSize: 40, ...fadeUp(after(t, r.at), 12) }}>
          <span style={{ color: t >= m.nothing ? GREEN : C.ink, background: t >= m.nothing ? hexA(GREEN, 0.1) : 'none', borderRadius: 6, padding: '2px 8px' }}>{r.cells[0]}</span>
          <span style={{ color: i === 0 ? C.amber : C.ink, whiteSpace: 'pre' }}>{i === 0 ? r.cells[1] : r.cells[1]}</span>
          <span style={{ color: t >= m.one ? C.cyan : C.ink, background: t >= m.one ? hexA(C.cyan, 0.1) : 'none', borderRadius: 6, padding: '2px 8px' }}>{r.cells[2]}</span>
          <span style={{ color: GREEN, fontWeight: 800, fontSize: 48 }}>{r.ok ? '✓' : ''}</span>
        </div>
      ))}
    </div>
  );
};
