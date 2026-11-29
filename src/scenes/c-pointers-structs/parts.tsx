/**
 * Parts for the pointers-and-structs video:
 *
 *   Split       Kicker + the program on the left (syntax-coloured, live line, marks on changed
 *               lines) + a stage of crossfading views on the right + caption
 *   CodeLines   the code panel's body: highlightC per line, live sweep, dim, red, struck, marks
 *   Boxes       memory as a row of numbered boxes (one byte each), the address above each box
 *   Group       a variable laid over some boxes: its name below, its value across them
 *   Arrow       a pointer: a curved arrow that draws on
 *   Monitor     the serial monitor (lines appear with their cue), labelled "recorded in QEMU"
 *   Notebook, Friend, Slip, ParcelLabel   the real-world examples
 *
 * Colour meanings (STYLE.md): memory, addresses, structure = cyan; your value = amber;
 * the pin = pink; a pointer = white (as in the Core skills intro's map); ✓ green, ✗ red.
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { CaptionLine } from '../../components/CodeToHardware';
import { ease, GREEN, mono, RED } from '../../components/Explainer';
import { Panel } from '../../components/Panel';
import type { Caption } from '../../components/pwm';
import { highlightC } from '../../components/syntax';
import { Kicker, Scene } from '../../components/Type';
import { C, FONT, hexA } from '../../theme/palette';

export { GREEN, RED, mono };
export { Pill, Verdict } from '../gpio/parts';

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
/** eased 0..1 starting at `cue`, over `dur` seconds */
export const after = (t: number, cue: number, dur = 0.45) => ease((t - cue) / dur);
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const smooth = (u: number) => {
  const x = clamp01(u);
  return x * x * (3 - 2 * x);
};
/** fade in + rise */
export const fadeUp = (p: number, dy = 16): React.CSSProperties => ({ opacity: p, transform: `translateY(${(1 - p) * dy}px)` });

// ── layout ─────────────────────────────────────────────────────────────────

const TOP = 116;
const H = 800;
export const LEFT = { left: 70, top: TOP, width: 790, height: H };
export const RIGHT = { left: 890, top: TOP, width: 960, height: H };
/** drawable area of a Split view (inside the Panel's padding) */
export const RW = RIGHT.width - 56;
export const RH = H - 66;

// ── code ───────────────────────────────────────────────────────────────────

export type CodeMark = { line: number; at: number; label?: string; color?: string };

export const CodeLines: React.FC<{
  lines: string[];
  t: number;
  size?: number;
  lineHeight?: number;
  live?: number;
  liveSince?: number;
  dim?: number[];
  strong?: string[];
  red?: number[];
  green?: number[];
  struck?: number[];
  marks?: CodeMark[];
  /** per line: 0..1 shown (lines that type in on a cue) */
  show?: (i: number) => number;
}> = ({ lines, t, size = 22, lineHeight = 1.42, live = -1, liveSince = 0, dim = [], strong = [], red = [], green = [], struck = [], marks = [], show }) => (
  <pre style={{ margin: 0, fontFamily: FONT.mono, fontSize: size, lineHeight, color: C.ink }}>
    {lines.map((l, i) => {
      const isLive = i === live;
      const sweep = isLive ? clamp01((t - liveSince) / 0.3) * 100 : 0;
      const mk = marks.filter((m) => m.line === i && t >= m.at).pop();
      const mp = mk ? after(t, mk.at, 0.4) : 0;
      const mc = mk?.color ?? C.amber;
      const vis = show ? show(i) : 1;
      return (
        <div
          key={i}
          style={{
            position: 'relative',
            padding: '0 10px',
            minHeight: `${lineHeight}em`,
            whiteSpace: 'pre',
            opacity: (dim.includes(i) ? 0.32 : 1) * vis,
            transform: `translateX(${(1 - vis) * -14}px)`,
          }}
        >
          {isLive && (
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                width: `${sweep}%`,
                background: `linear-gradient(90deg, ${hexA(C.cyan, 0.22)}, transparent)`,
                borderLeft: `3px solid ${C.cyan}`,
              }}
            />
          )}
          {mk && (
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                right: 0,
                opacity: mp,
                background: `linear-gradient(90deg, ${hexA(mc, 0.2)}, transparent 85%)`,
                borderLeft: `3px solid ${mc}`,
              }}
            />
          )}
          <span
            style={{
              position: 'relative',
              textShadow: isLive ? `0 0 18px ${hexA(C.cyan, 0.6)}` : undefined,
              textDecoration: struck.includes(i) ? 'line-through' : undefined,
              textDecorationColor: RED,
              textDecorationThickness: 3,
            }}
          >
            {highlightC(l, red.includes(i) ? { color: RED } : green.includes(i) ? { color: GREEN } : { strong })}
          </span>
          {mk?.label && (
            <span style={{ position: 'relative', marginLeft: 16, opacity: mp, ...mono(size * 0.72, mc, { fontWeight: 700 }) }}>← {mk.label}</span>
          )}
        </div>
      );
    })}
  </pre>
);

// ── Split: code left, views right ──────────────────────────────────────────

export type SplitView = { at: number; component: React.FC<{ t: number }>; label: string; accent: string; right?: (t: number) => React.ReactNode };

export const Split: React.FC<{
  t: number;
  frames: number;
  kicker: string;
  accent?: 'cyan' | 'amber' | 'magenta';
  /** the code panel's body (usually <CodeLines/>) and its label; `codeIn` fades it in */
  code: React.ReactNode;
  codeLabel: string;
  codeIn?: number;
  views: SplitView[];
  captions: Caption[];
}> = ({ t, frames, kicker, accent = 'cyan', code, codeLabel, codeIn = 0, views, captions }) => {
  const order = [...views].sort((a, b) => a.at - b.at);
  let cur = -1;
  order.forEach((v, i) => {
    if (t >= v.at) cur = i;
  });
  const view = cur >= 0 ? order[cur] : null;
  const stageIn = ease((t - (order[0].at - 0.1)) / 0.6);
  const codeP = ease((t - codeIn) / 0.5);
  return (
    <Scene durationInFrames={frames}>
      <AbsoluteFill>
        <div style={{ position: 'absolute', top: 40, width: '100%', display: 'grid', placeItems: 'center' }}>
          <Kicker delay={0.1} accent={accent}>
            {kicker}
          </Kicker>
        </div>
        <div style={{ position: 'absolute', ...LEFT, ...fadeUp(codeP, 24) }}>
          <Panel label={codeLabel} accent={C.cyan}>
            {code}
          </Panel>
        </div>
        {view && (
          <div style={{ position: 'absolute', ...RIGHT, ...fadeUp(stageIn, 30) }}>
            <Panel label={view.label} accent={view.accent} right={view.right?.(t)}>
              <div style={{ position: 'relative', width: RW, height: RH }}>
                {order.map((v, i) => {
                  const next = order[i + 1]?.at ?? Infinity;
                  const a = ease((t - v.at) / 0.45) * (1 - clamp01((t - (next - 0.35)) / 0.35));
                  if (a <= 0.001) return null;
                  const V = v.component;
                  return (
                    <div key={i} style={{ position: 'absolute', inset: 0, opacity: a }}>
                      <V t={t} />
                    </div>
                  );
                })}
              </div>
            </Panel>
          </div>
        )}
        <div style={{ position: 'absolute', top: 950, width: '100%', display: 'grid', placeItems: 'center' }}>
          <CaptionLine captions={captions} t={t} size={30} />
        </div>
      </AbsoluteFill>
    </Scene>
  );
};

// ── memory ─────────────────────────────────────────────────────────────────

export const hexAddr = (n: number) => `0x${n.toString(16).padStart(8, '0')}`;

/**
 * A row of memory boxes (SVG). Box i sits at x + i·cell; `addr(i)` is printed above it
 * (`addrP` fades the addresses in), `text(i)` inside it. `lit(i)` tints a box cyan.
 */
export const Boxes: React.FC<{
  x: number;
  y: number;
  n: number;
  cell?: number;
  h?: number;
  p?: number;
  addr?: (i: number) => string | null;
  addrP?: number;
  addrSize?: number;
  text?: (i: number) => string | null;
  textColor?: (i: number) => string;
  textSize?: number;
  lit?: (i: number) => number;
  litColor?: string;
}> = ({ x, y, n, cell = 70, h = 70, p = 1, addr, addrP = 1, addrSize = 13, text, textColor, textSize = 26, lit, litColor = C.cyan }) => (
  <g opacity={p}>
    {Array.from({ length: n }, (_, i) => {
      const l = lit ? lit(i) : 0;
      const a = addr ? addr(i) : null;
      const s = text ? text(i) : null;
      return (
        <g key={i}>
          <rect
            x={x + i * cell + 3}
            y={y}
            width={cell - 6}
            height={h}
            rx={8}
            fill={l > 0 ? hexA(litColor, 0.08 + 0.22 * l) : hexA('#ffffff', 0.04)}
            stroke={l > 0 ? hexA(litColor, 0.4 + 0.6 * l) : hexA(C.muted, 0.4)}
            strokeWidth={1.5}
          />
          {a && (
            <text x={x + i * cell + cell / 2} y={y - 10} textAnchor="middle" opacity={addrP} style={mono(addrSize, C.cyan)}>
              {a}
            </text>
          )}
          {s && (
            <text x={x + i * cell + cell / 2} y={y + h / 2 + textSize * 0.36} textAnchor="middle" style={mono(textSize, textColor ? textColor(i) : C.ink, { fontWeight: 700 })}>
              {s}
            </text>
          )}
        </g>
      );
    })}
  </g>
);

/** a variable laid over boxes [from, from+len): a bracket + its name below, its value across the boxes */
export const Group: React.FC<{
  x: number;
  y: number;
  cell?: number;
  h?: number;
  from: number;
  len: number;
  name?: string;
  value?: string;
  valueColor?: string;
  valueSize?: number;
  color?: string;
  p?: number;
  glow?: number;
  nameSize?: number;
}> = ({ x, y, cell = 70, h = 70, from, len, name, value, valueColor = C.amber, valueSize = 34, color = C.cyan, p = 1, glow = 0, nameSize = 22 }) => {
  const x0 = x + from * cell + 3;
  const w = len * cell - 6;
  return (
    <g opacity={p}>
      <rect x={x0} y={y} width={w} height={h} rx={10} fill={hexA(color, 0.12)} stroke={color} strokeWidth={2.5} style={glow > 0 ? { filter: `drop-shadow(0 0 ${12 * glow}px ${valueColor})` } : undefined} />
      {value !== undefined && (
        <text x={x0 + w / 2} y={y + h / 2 + valueSize * 0.36} textAnchor="middle" style={mono(valueSize, valueColor, { fontWeight: 800 })}>
          {value}
        </text>
      )}
      {name && (
        <>
          <path d={`M ${x0} ${y + h + 10} L ${x0} ${y + h + 18} L ${x0 + w} ${y + h + 18} L ${x0 + w} ${y + h + 10}`} fill="none" stroke={hexA(color, 0.8)} strokeWidth={2} />
          <text x={x0 + w / 2} y={y + h + 18 + nameSize + 8} textAnchor="middle" style={mono(nameSize, color, { fontWeight: 700 })}>
            {name}
          </text>
        </>
      )}
    </g>
  );
};

/** a pointer: a curved arrow from (x1,y1) to (x2,y2) that draws on with p; `bend` lifts the curve */
export const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; p: number; color?: string; bend?: number; width?: number; dashed?: boolean }> = ({
  x1,
  y1,
  x2,
  y2,
  p,
  color = C.ink,
  bend = -80,
  width = 4,
  dashed = false,
}) => {
  if (p <= 0) return null;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + bend;
  const d = `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`;
  // arrowhead direction from the control point to the end
  const ang = Math.atan2(y2 - my, x2 - mx);
  const hx = (a: number) => x2 - 18 * Math.cos(ang + a);
  const hy = (a: number) => y2 - 18 * Math.sin(ang + a);
  return (
    <g style={{ filter: `drop-shadow(0 0 6px ${hexA(color, 0.7)})` }}>
      <path d={d} fill="none" stroke={color} strokeWidth={width} pathLength={1} strokeDasharray={dashed ? undefined : `${p} 1`} strokeLinecap="round" opacity={dashed ? p : 1} />
      {p >= 0.98 && <path d={`M ${hx(0.45)} ${hy(0.45)} L ${x2} ${y2} L ${hx(-0.45)} ${hy(-0.45)}`} fill="none" stroke={color} strokeWidth={width} strokeLinejoin="round" strokeLinecap="round" />}
    </g>
  );
};

/** a point along the same quadratic curve as <Arrow> (u = 0..1) */
export function alongArrow(x1: number, y1: number, x2: number, y2: number, u: number, bend = -80): [number, number] {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + bend;
  const a = (1 - u) * (1 - u);
  const b = 2 * (1 - u) * u;
  const c = u * u;
  return [a * x1 + b * mx + c * x2, a * y1 + b * my + c * y2];
}

// ── the monitor ────────────────────────────────────────────────────────────

export type MonLine = { at: number; text: string; color?: string };
const levelColor = (s: string) => (s.startsWith('E ') ? RED : s.startsWith('W ') ? '#ffe36e' : s.startsWith('I ') ? GREEN : C.ink);

/** a serial monitor panel; each line appears at its cue (real serial output is near-instant) */
export const Monitor: React.FC<{ t: number; lines: MonLine[]; size?: number; label?: string; minLines?: number; width?: number | string }> = ({
  t,
  lines,
  size = 22,
  label = 'monitor · recorded in QEMU (ESP32 emulator)',
  minLines = 3,
  width = '100%',
}) => (
  <div style={{ width, borderRadius: 14, background: 'rgba(6,3,18,.92)', border: `1px solid ${hexA(C.muted, 0.35)}`, padding: '12px 18px 14px', boxSizing: 'border-box' }}>
    <div style={{ ...mono(14, C.muted, { letterSpacing: '.14em', textTransform: 'uppercase' }), marginBottom: 8 }}>{label}</div>
    <div style={{ fontFamily: FONT.mono, fontSize: size, lineHeight: 1.5, minHeight: size * 1.5 * minLines, whiteSpace: 'pre-wrap' }}>
      {lines.map((l, i) => {
        const p = after(t, l.at, 0.18);
        if (p <= 0) return null;
        return (
          <div key={i} style={{ color: l.color ?? levelColor(l.text), opacity: p }}>
            {l.text}
          </div>
        );
      })}
    </div>
  </div>
);

// ── real-world examples ────────────────────────────────────────────────────

/** a notebook page (SVG, top-left at x,y): a heading and one value that can change */
export const Notebook: React.FC<{ x: number; y: number; w?: number; title: string; value: string; valueColor?: string; label?: string; glow?: string | null; struck?: string | null }> = ({
  x,
  y,
  w = 230,
  title,
  value,
  valueColor = C.amber,
  label,
  glow = null,
  struck = null,
}) => {
  const h = w * 1.3;
  return (
    <g style={glow ? { filter: `drop-shadow(0 0 16px ${glow})` } : undefined}>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="#f4f0e6" stroke="#cfc6b0" strokeWidth={2} />
      {Array.from({ length: 7 }, (_, i) => (
        <line key={i} x1={x + 16} y1={y + 70 + i * 34} x2={x + w - 16} y2={y + 70 + i * 34} stroke="#b9c7dd" strokeWidth={1.5} />
      ))}
      <line x1={x + 40} y1={y + 10} x2={x + 40} y2={y + h - 10} stroke="#e7a0a0" strokeWidth={1.5} />
      <text x={x + 52} y={y + 60} style={{ fontFamily: FONT.sans, fontSize: 28, fill: '#2b2540', fontWeight: 600 }}>
        {title}
      </text>
      {struck && (
        <g>
          <text x={x + 70} y={y + 130} style={{ fontFamily: FONT.sans, fontSize: 52, fill: '#6b6585', fontWeight: 700 }}>
            {struck}
          </text>
          <line x1={x + 62} y1={y + 112} x2={x + 110} y2={y + 112} stroke={RED} strokeWidth={4} />
        </g>
      )}
      <text x={x + (struck ? 130 : 70)} y={y + 130} style={{ fontFamily: FONT.sans, fontSize: 52, fill: valueColor === C.amber ? '#c46a00' : valueColor, fontWeight: 800 }}>
        {value}
      </text>
      {label && (
        <text x={x + w / 2} y={y + h + 34} textAnchor="middle" style={mono(20, C.ink, { fontWeight: 700 })}>
          {label}
        </text>
      )}
    </g>
  );
};

/** a person, standing (SVG, feet at x,y) */
export const Friend: React.FC<{ x: number; y: number; color?: string; label?: string; s?: number }> = ({ x, y, color = C.cyan, label, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-150} r={30} fill={hexA(color, 0.85)} />
    <path d="M -46 0 L -46 -70 Q -46 -110 0 -112 Q 46 -110 46 -70 L 46 0 Z" fill={hexA(color, 0.55)} />
    {label && (
      <text x={0} y={34} textAnchor="middle" style={mono(20, color, { fontWeight: 700 })}>
        {label}
      </text>
    )}
  </g>
);

/** a slip of paper with a few words on it (SVG, centred on x,y) */
export const Slip: React.FC<{ x: number; y: number; text: string; rot?: number }> = ({ x, y, text, rot = -4 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-110} y={-30} width={220} height={60} rx={6} fill="#fff7c9" stroke="#d8c46a" strokeWidth={2} />
    <text x={0} y={8} textAnchor="middle" style={{ fontFamily: FONT.sans, fontSize: 21, fill: '#3a3320', fontWeight: 700 }}>
      {text}
    </text>
  </g>
);

/** a parcel label: a named box for each answer, each filled in on its cue (HTML) */
export const ParcelLabel: React.FC<{ t: number; rows: { name: string; value: string; at: number }[]; p: number }> = ({ t, rows, p }) => (
  <div style={{ width: 460, padding: '22px 26px', borderRadius: 12, background: '#f4f0e6', border: '2px solid #cfc6b0', boxShadow: '0 20px 50px rgba(0,0,0,.5)', ...fadeUp(p, 16) }}>
    <div style={{ fontFamily: FONT.sans, fontSize: 22, letterSpacing: '.18em', color: '#6b6585', fontWeight: 700, marginBottom: 12 }}>PARCEL LABEL</div>
    {rows.map((r) => {
      const v = after(t, r.at, 0.3);
      const n = Math.floor(clamp01((t - r.at) / 0.6) * r.value.length);
      return (
        <div key={r.name} style={{ display: 'grid', gridTemplateColumns: '110px 1fr', alignItems: 'center', gap: 12, marginBottom: 10 }}>
          <span style={{ fontFamily: FONT.sans, fontSize: 22, color: '#5a5470', fontWeight: 700 }}>{r.name}</span>
          <span style={{ height: 44, borderRadius: 6, border: `2px solid ${v > 0 ? '#c46a00' : '#cfc6b0'}`, background: '#fffdf6', display: 'flex', alignItems: 'center', padding: '0 12px', fontFamily: FONT.sans, fontSize: 24, color: '#2b2540', fontWeight: 600 }}>
            {r.value.slice(0, n)}
          </span>
        </div>
      );
    })}
  </div>
);

/** a definition chip: term = meaning */
export const Def: React.FC<{ term: string; def: string; p: number; color?: string; size?: number }> = ({ term, def, p, color = C.cyan, size = 26 }) => (
  <div style={{ ...fadeUp(p, 10), fontSize: size, color: C.ink, lineHeight: 1.35 }}>
    <b style={{ color, fontFamily: FONT.mono }}>{term}</b> = {def}
  </div>
);

/** one big line of code, syntax-coloured, in a tinted strip */
export const BigCode: React.FC<{ line: string; size?: number; strong?: string[]; color?: string; accent?: string; p?: number; struck?: boolean }> = ({ line, size = 36, strong = [], color, accent = C.cyan, p = 1, struck = false }) => (
  <div
    style={{
      ...fadeUp(p, 12),
      fontFamily: FONT.mono,
      fontSize: size,
      whiteSpace: 'pre',
      padding: '8px 18px',
      borderLeft: `4px solid ${accent}`,
      background: `linear-gradient(90deg, ${hexA(accent, 0.16)}, transparent)`,
      textDecoration: struck ? 'line-through' : undefined,
      textDecorationColor: RED,
    }}
  >
    {highlightC(line, color ? { color } : { strong })}
  </div>
);
