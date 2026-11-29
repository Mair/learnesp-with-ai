/**
 * 6 · esp_chip_info(&info) — a call that fills in a struct.
 *   recall  a return hands back one value; with an address a call can fill in a whole struct ·
 *           the line from the code Pi wrote (installing Pi)
 *   fill    info's four fields fill in through the pointer (QEMU's values, lab v8)
 *   dot     info.cores → the log line (lab v3)
 *   forget  esp_chip_info(info) → the build error (lab v4) → the fix
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { Explainer, VIEW_H as H, VIEW_W as W } from '../../components/Explainer';
import { C, FONT, hexA } from '../../theme/palette';
import { after, Arrow, BigCode, clamp01, CodeLines, fadeUp, GREEN, Monitor, mono, RED } from './parts';
import { CHIP_FIELDS, CHIPINFO as S, CODE_CHIP, ERR_AMP, FPS, LOG_CORES, sceneDur } from './timeline';

export const ChipInfo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const V = S.views;
  return (
    <Explainer
      t={t}
      frames={Math.round(sceneDur('chipinfo') * FPS)}
      kicker="A call that fills in a struct · esp_chip_info(&info)"
      code={S.code}
      run={S.run}
      args={S.args.map((a) => ({ ...a, color: C.amber }))}
      captions={S.captions}
      views={[
        { at: V.recall, component: RecallView, active: [], label: 'more than one value back', accent: C.cyan },
        { at: V.fill, component: FillView, active: [0], label: 'the call fills in info', accent: C.cyan, right: () => 'values from a QEMU run' },
        { at: V.dot, component: DotView, active: [0], label: 'reading a field · info.cores', accent: C.amber },
        { at: V.forget, component: ForgetView, active: [0], label: 'forget the &', accent: RED, right: () => 'idf.py build · trimmed' },
      ]}
    />
  );
};

const RecallView: React.FC<{ t: number }> = ({ t }) => {
  const r = S.recall;
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center', padding: '0 30px' }}>
      <div style={{ display: 'grid', gap: 20, ...fadeUp(after(t, S.views.recall)) }}>
        <div style={{ padding: '18px 22px', borderRadius: 14, border: `1.5px solid ${hexA(C.muted, 0.5)}` }}>
          <div style={{ fontSize: 26, color: C.ink }}>a call returns one value</div>
          <div style={{ ...mono(24, C.muted), marginTop: 6 }}>esp_err_t → ESP_OK, or an error</div>
        </div>
        <div style={{ padding: '18px 22px', borderRadius: 14, border: `2px solid ${C.amber}`, background: hexA(C.amber, 0.08), ...fadeUp(after(t, r.more)) }}>
          <div style={{ fontSize: 26, color: C.ink }}>give it an address, and it can fill in a whole struct</div>
        </div>
      </div>
      <div style={{ ...fadeUp(after(t, r.pi)), padding: '22px 26px', borderRadius: 14, background: '#0b0818', border: `1px solid ${hexA(C.cyan, 0.35)}` }}>
        <div style={{ ...mono(16, C.muted, { letterSpacing: '.16em', textTransform: 'uppercase' }), marginBottom: 12 }}>the code Pi wrote · installing Pi</div>
        <CodeLines lines={['esp_chip_info_t info;', 'esp_chip_info(&info);']} t={t} size={30} live={after(t, r.asked) > 0.5 ? 1 : -1} liveSince={r.asked} />
        <div style={{ fontSize: 22, color: C.muted, marginTop: 10, opacity: after(t, r.asked) }}>asks the chip about itself</div>
      </div>
    </div>
  );
};

/** info's four fields as rows of a struct box */
const InfoBox: React.FC<{ t: number; fillAt: number[]; hi?: number; x: number; y: number }> = ({ t, fillAt, hi = -1, x, y }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: 640, padding: '14px 22px', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.cyan}`, background: hexA(C.cyan, 0.06) }}>
    <div style={{ ...mono(26, C.cyan, { fontWeight: 800 }), marginBottom: 6 }}>info · esp_chip_info_t</div>
    {CHIP_FIELDS.map(([k, v, note], i) => {
      const p = after(t, fillAt[i], 0.3);
      const lit = i === hi;
      return (
        <div
          key={k}
          style={{
            display: 'grid',
            gridTemplateColumns: '180px 110px 1fr',
            alignItems: 'center',
            ...mono(28, C.ink),
            lineHeight: 1.7,
            padding: '0 8px',
            borderRadius: 8,
            background: lit ? hexA(C.amber, 0.18) : undefined,
            outline: lit ? `2px solid ${C.amber}` : undefined,
          }}
        >
          <span style={{ color: C.muted }}>.{k}</span>
          <b style={{ color: C.amber }}>{p > 0.5 ? v : '?'}</b>
          <span style={{ fontSize: 20, color: C.muted, fontFamily: FONT.sans, opacity: p }}>{note}</span>
        </div>
      );
    })}
  </div>
);

const FillView: React.FC<{ t: number }> = ({ t }) => {
  const f = S.fill;
  const arrow = clamp01((t - S.args[0].at) / 0.7);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 20, top: 60 }}>
        <CodeLines lines={CODE_CHIP.slice(0, 2)} t={t} size={30} live={t >= f.fills ? 1 : 0} liveSince={t >= f.fills ? f.fills : f.make} />
        <div style={{ fontSize: 22, color: C.muted, padding: '8px 10px', ...fadeUp(after(t, f.make)) }}>info: made here, filled in by the call</div>
      </div>
      <svg width={W} height={H} style={{ position: 'absolute', left: 0, top: 0 }}>
        <Arrow x1={560} y1={120} x2={830} y2={100} p={arrow} bend={-50} />
      </svg>
      <InfoBox t={t} fillAt={f.fields} x={850} y={40} />
      <div style={{ position: 'absolute', left: 20, top: 400, ...fadeUp(after(t, f.fills)), fontSize: 28, color: C.ink, width: 760 }}>
        the call writes all four fields, through the address you gave it
      </div>
    </div>
  );
};

const DotView: React.FC<{ t: number }> = ({ t }) => {
  const d = S.dot;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 20, top: 50 }}>
        <CodeLines lines={CODE_CHIP} t={t} size={26} strong={['info.cores']} live={after(t, d.run) > 0.5 ? 2 : -1} liveSince={d.run} />
      </div>
      <InfoBox t={t} fillAt={[-10, -10, -10, -10]} hi={after(t, d.dot) > 0.5 ? 3 : -1} x={850} y={200} />
      <div style={{ position: 'absolute', left: 20, top: 230, width: 780, ...fadeUp(after(t, d.dot)), fontSize: 28, color: C.ink }}>
        <span style={mono(28, C.amber, { fontWeight: 700 })}>info.cores</span> = the field <span style={mono(28, C.ink)}>cores</span> of info
      </div>
      <div style={{ position: 'absolute', left: 20, top: 330, width: 780 }}>
        <Monitor t={t} lines={[{ at: d.run + 0.4, text: LOG_CORES }]} size={24} minLines={1} />
      </div>
    </div>
  );
};

const ForgetView: React.FC<{ t: number }> = ({ t }) => {
  const f = S.forget;
  const err = after(t, f.error);
  const fix = after(t, f.wanted);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'start', gap: 18, padding: '30px 20px 0' }}>
      <BigCode line="esp_chip_info(info);" size={36} color={RED} accent={RED} p={after(t, f.forget)} />
      <div style={{ ...fadeUp(err), borderRadius: 12, background: 'rgba(6,3,18,.92)', border: `1px solid ${hexA(RED, 0.5)}`, padding: '14px 18px' }}>
        {ERR_AMP.map((l, i) => (
          <div key={i} style={{ ...mono(22, l.startsWith('error') ? RED : l.startsWith('note') ? C.cyan : C.ink), whiteSpace: 'pre', lineHeight: 1.5 }}>
            {l}
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'center' }}>
        <div style={{ ...fadeUp(fix), fontSize: 26, color: C.ink }}>
          the call wants an address · <span style={{ color: RED }}>you gave it the whole struct</span>
        </div>
        <div style={{ ...fadeUp(after(t, f.whole + 0.6)) }}>
          <BigCode line="esp_chip_info(&info);" size={32} color={GREEN} accent={GREEN} />
        </div>
      </div>
    </div>
  );
};
