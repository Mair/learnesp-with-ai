/**
 * 7 · -> — a field through a pointer.
 *   call    log_chip(&info): chip holds info's address (an arrow into the struct)
 *   arrow   chip->cores: a pointer · an arrow (minus + greater-than) · the field
 *   follow  the arrow follows the pointer to the struct, then takes the field → 2
 *   const   const: log_chip only reads it · chip->cores = 4; stops the build (lab v7)
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { highlightC } from '../../components/syntax';
import { C, FONT, hexA } from '../../theme/palette';
import { after, alongArrow, Arrow, BigCode, clamp01, CodeLines, Def, fadeUp, mono, RED, RH, RW, Split } from './parts';
import { ARROW as S, CHIP_FIELDS, CODE_ARROW, ERR_CONST, FPS, sceneDur } from './timeline';

export const ArrowScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const c = S.call;
  const live = t >= c.address && t < S.views.arrow ? 8 : t >= S.views.arrow && t < S.views.const ? 2 : -1;
  return (
    <Split
      t={t}
      frames={Math.round(sceneDur('arrow') * FPS)}
      kicker="A field through a pointer · ->"
      codeLabel="main.c · log_chip"
      code={<CodeLines lines={CODE_ARROW} t={t} size={21} live={live} liveSince={live === 8 ? c.address : S.views.arrow} strong={['chip->cores', '&info', 'const']} />}
      views={[
        { at: S.views.call, component: CallView, label: 'log_chip(&info)', accent: C.cyan },
        { at: S.views.arrow, component: ArrowView, label: 'chip->cores', accent: C.amber },
        { at: S.views.follow, component: CallView, label: 'follow the pointer, take the field', accent: C.amber },
        { at: S.views.const, component: ConstView, label: 'const · only reads', accent: RED, right: () => 'idf.py build · trimmed' },
      ]}
      captions={S.captions}
    />
  );
};

const BX = 420;
const BY = 140;
const ROW = 52;

const CallView: React.FC<{ t: number }> = ({ t }) => {
  const c = S.call;
  const f = S.follow;
  const arrow = clamp01((t - c.address) / 0.7);
  const travel = clamp01((t - f.follows) / 0.9);
  const got = t >= f.field;
  const [dx, dy] = alongArrow(250, 260, BX - 6, BY + 40, travel, -90);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* log_chip and its pointer */}
      <div style={{ position: 'absolute', left: 10, top: 200, width: 240, padding: '14px 16px', boxSizing: 'border-box', borderRadius: 14, border: `2px solid ${C.cyan}`, background: hexA(C.cyan, 0.08), ...fadeUp(after(t, c.own)) }}>
        <div style={mono(24, C.ink, { fontWeight: 700 })}>log_chip</div>
        <div style={{ ...mono(20, C.muted), marginTop: 6 }}>chip = &info</div>
      </div>
      {/* info, in app_main */}
      <div style={{ position: 'absolute', left: BX, top: BY, width: 460, padding: '12px 18px', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.cyan}`, background: hexA(C.cyan, 0.06) }}>
        <div style={{ ...mono(24, C.cyan, { fontWeight: 800 }), marginBottom: 4 }}>info · in app_main</div>
        {CHIP_FIELDS.map(([k, v], i) => {
          const lit = i === 3 && got;
          return (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', height: ROW, alignItems: 'center', padding: '0 10px', borderRadius: 8, ...mono(26, C.ink), background: lit ? hexA(C.amber, 0.2) : undefined, outline: lit ? `2px solid ${C.amber}` : undefined }}>
              <span style={{ color: C.muted }}>.{k}</span>
              <b style={{ color: C.amber }}>{v}</b>
            </div>
          );
        })}
      </div>
      <svg width={RW} height={RH} style={{ position: 'absolute', left: 0, top: 0 }}>
        <Arrow x1={250} y1={260} x2={BX - 6} y2={BY + 40} p={arrow} bend={-90} />
        {t >= f.follows && travel < 1 && <circle cx={dx} cy={dy} r={11} fill={C.amber} style={{ filter: `drop-shadow(0 0 10px ${C.amber})` }} />}
      </svg>
      <div style={{ position: 'absolute', left: 10, top: 480, display: 'grid', gap: 12 }}>
        <Def term="chip" def="a pointer to info: it holds info's address" p={after(t, c.takes)} size={26} />
        {t >= f.follows && (
          <div style={{ ...fadeUp(after(t, f.field)), fontSize: 28, color: C.ink }}>
            <span style={mono(28, C.amber, { fontWeight: 700 })}>chip-&gt;cores</span> → follow the pointer → take <span style={mono(28, C.ink)}>.cores</span> → <b style={mono(28, C.amber)}>2</b>
          </div>
        )}
      </div>
    </div>
  );
};

const ArrowView: React.FC<{ t: number }> = ({ t }) => {
  const a = S.arrow;
  const parts: [string, string, string, number][] = [
    ['chip', 'a pointer, not the struct', C.cyan, a.pointer],
    ['->', 'an arrow: a minus and a greater-than', C.amber, a.minus],
    ['cores', 'the field', C.ink, a.cores],
  ];
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'center', justifyItems: 'center', gap: 40 }}>
      <div style={{ ...mono(110, C.ink, { fontWeight: 800 }), whiteSpace: 'pre', ...fadeUp(after(t, a.reach)) }}>
        <span style={{ color: C.cyan }}>chip</span>
        <span style={{ color: C.amber }}>-&gt;</span>
        <span>cores</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20, width: '100%' }}>
        {parts.map(([k, v, col, at]) => (
          <div key={k} style={{ ...fadeUp(after(t, at)), textAlign: 'center', padding: '12px 10px', borderRadius: 12, border: `1.5px solid ${hexA(col, 0.6)}` }}>
            <div style={mono(34, col, { fontWeight: 800 })}>{k}</div>
            <div style={{ fontSize: 22, color: C.ink, marginTop: 6, fontFamily: FONT.sans }}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ConstView: React.FC<{ t: number }> = ({ t }) => {
  const c = S.const;
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'start', gap: 22, padding: '40px 10px 0' }}>
      <div style={{ ...mono(30, C.ink), whiteSpace: 'pre', ...fadeUp(after(t, c.const)) }}>{highlightC('void log_chip(const esp_chip_info_t *chip)', { strong: ['const'] })}</div>
      <Def term="const" def="log_chip only reads the chip info" p={after(t, c.reads)} size={28} color={C.amber} />
      <BigCode line="chip->cores = 4;" size={34} color={RED} accent={RED} p={after(t, c.change)} />
      <div style={{ ...fadeUp(after(t, c.stop)), borderRadius: 12, background: 'rgba(6,3,18,.92)', border: `1px solid ${hexA(RED, 0.5)}`, padding: '14px 18px' }}>
        {ERR_CONST.map((l, i) => (
          <div key={i} style={{ ...mono(21, l.startsWith('error') ? RED : C.ink), whiteSpace: 'pre', lineHeight: 1.5 }}>
            {l}
          </div>
        ))}
      </div>
    </div>
  );
};
