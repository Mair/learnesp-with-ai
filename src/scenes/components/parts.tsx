/**
 * Parts for the components video (copied from the pointers-and-structs video's parts, plus):
 *
 *   Split       Kicker + a code panel on the left + a stage of crossfading views on the right + caption
 *   Stage       Kicker + one wide stage of crossfading views + caption (no code panel)
 *   CodeLines   highlightC per line, live sweep, dim, red, struck, marks, folded blocks ("▸ …"),
 *               and `conf` lines (CMake / YAML: a leading # is a comment)
 *   Tree        a project's folders and files, rows appearing / lighting on cues
 *   Term        a terminal: a command and its real output (errors red, NOTE lines muted)
 *   Monitor     the serial monitor, labelled "recorded in QEMU"
 *   Gadget      the real-world example: a boxed gadget with a label, a leaflet and "batteries required"
 *
 * Colour meanings (STYLE.md): structure, files, code = cyan; your value / the thing the scene is
 * about = amber; the pin = pink; ✓ green, ✗ red; ESP-IDF's own components = muted violet.
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { CaptionLine } from '../../components/CodeToHardware';
import { ease, GREEN, mono, RED } from '../../components/Explainer';
import { Panel } from '../../components/Panel';
import type { Caption } from '../../components/pwm';
import { highlightC, SYNTAX } from '../../components/syntax';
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
export const WIDE = { left: 110, top: TOP, width: 1700, height: H };
/** drawable area of a Split view (inside the Panel's padding) */
export const RW = RIGHT.width - 56;
export const RH = H - 66;
/** drawable area of a Stage view */
export const SW = WIDE.width - 56;
export const SH = H - 66;

// ── code ───────────────────────────────────────────────────────────────────

export type CodeMark = { line: number; at: number; label?: string; color?: string };

/** a CMake / YAML line: a leading # is a comment; the rest is coloured like C */
export function highlightConf(line: string, strong: string[] = []): React.ReactNode {
  const i = line.search(/(^|\s)#/);
  if (i >= 0 && line.slice(0, i).trim() === '') {
    return <span style={{ color: SYNTAX.comment, fontStyle: 'italic' }}>{line}</span>;
  }
  return highlightC(line, { strong });
}

/** a folded block ("▸ …"), drawn as a chip, as an editor folds code */
const FoldChip: React.FC<{ text: string; color: string; size: number }> = ({ text, color, size }) => (
  <span
    style={{
      display: 'inline-block',
      padding: `0 ${size * 0.5}px`,
      borderRadius: 8,
      border: `1.5px dashed ${hexA(color, 0.8)}`,
      background: hexA(color, 0.1),
      color,
      fontSize: size * 0.84,
      lineHeight: 1.3,
    }}
  >
    {text}
  </span>
);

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
  /** CMake / YAML instead of C */
  conf?: boolean;
  /** colour of a folded block's chip, by line */
  foldColor?: (i: number) => string;
  /** per line: 0..1 shown (lines that type in on a cue) */
  show?: (i: number) => number;
}> = ({ lines, t, size = 22, lineHeight = 1.42, live = -1, liveSince = 0, dim = [], strong = [], red = [], green = [], struck = [], marks = [], conf = false, foldColor, show }) => (
  <pre style={{ margin: 0, fontFamily: FONT.mono, fontSize: size, lineHeight, color: C.ink }}>
    {lines.map((l, i) => {
      const isLive = i === live;
      const sweep = isLive ? clamp01((t - liveSince) / 0.3) * 100 : 0;
      const mk = marks.filter((m) => m.line === i && t >= m.at).pop();
      const mp = mk ? after(t, mk.at, 0.4) : 0;
      const mc = mk?.color ?? C.amber;
      const vis = show ? show(i) : 1;
      if (vis <= 0.001) return <div key={i} style={{ minHeight: 0, height: 0 }} />;
      const fold = l.startsWith('▸');
      return (
        <div
          key={i}
          style={{
            position: 'relative',
            padding: '0 10px',
            minHeight: `${lineHeight}em`,
            whiteSpace: 'pre',
            opacity: (dim.includes(i) ? 0.3 : 1) * vis,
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
            {fold ? (
              <FoldChip text={l} color={foldColor ? foldColor(i) : C.muted} size={size} />
            ) : red.includes(i) ? (
              highlightC(l, { color: RED })
            ) : green.includes(i) ? (
              highlightC(l, { color: GREEN })
            ) : conf ? (
              highlightConf(l, strong)
            ) : (
              highlightC(l, { strong })
            )}
          </span>
          {mk?.label && <span style={{ position: 'relative', marginLeft: 16, opacity: mp, ...mono(size * 0.72, mc, { fontWeight: 700 }) }}>← {mk.label}</span>}
        </div>
      );
    })}
  </pre>
);

// ── Split: code left, views right · Stage: one wide view ───────────────────

export type SplitView = { at: number; component: React.FC<{ t: number }>; label: string; accent: string; right?: (t: number) => React.ReactNode };

const Views: React.FC<{ t: number; order: SplitView[]; w: number; h: number }> = ({ t, order, w, h }) => (
  <div style={{ position: 'relative', width: w, height: h }}>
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
);

const current = (views: SplitView[], t: number) => {
  const order = [...views].sort((a, b) => a.at - b.at);
  let cur = -1;
  order.forEach((v, i) => {
    if (t >= v.at) cur = i;
  });
  return { order, view: cur >= 0 ? order[cur] : null };
};

const Frame: React.FC<{ frames: number; kicker: string; accent: 'cyan' | 'amber' | 'magenta'; captions: Caption[]; t: number; children: React.ReactNode }> = ({ frames, kicker, accent, captions, t, children }) => (
  <Scene durationInFrames={frames}>
    <AbsoluteFill>
      <div style={{ position: 'absolute', top: 40, width: '100%', display: 'grid', placeItems: 'center' }}>
        <Kicker delay={0.1} accent={accent}>
          {kicker}
        </Kicker>
      </div>
      {children}
      <div style={{ position: 'absolute', top: 950, width: '100%', display: 'grid', placeItems: 'center' }}>
        <CaptionLine captions={captions} t={t} size={30} />
      </div>
    </AbsoluteFill>
  </Scene>
);

export const Split: React.FC<{
  t: number;
  frames: number;
  kicker: string;
  accent?: 'cyan' | 'amber' | 'magenta';
  code: React.ReactNode;
  codeLabel: React.ReactNode;
  codeIn?: number;
  views: SplitView[];
  captions: Caption[];
}> = ({ t, frames, kicker, accent = 'cyan', code, codeLabel, codeIn = 0, views, captions }) => {
  const { order, view } = current(views, t);
  const stageIn = ease((t - (order[0].at - 0.1)) / 0.6);
  const codeP = ease((t - codeIn) / 0.5);
  return (
    <Frame frames={frames} kicker={kicker} accent={accent} captions={captions} t={t}>
      <div style={{ position: 'absolute', ...LEFT, ...fadeUp(codeP, 24) }}>
        <Panel label={codeLabel} accent={C.cyan}>
          {code}
        </Panel>
      </div>
      {view && (
        <div style={{ position: 'absolute', ...RIGHT, ...fadeUp(stageIn, 30) }}>
          <Panel label={view.label} accent={view.accent} right={view.right?.(t)}>
            <Views t={t} order={order} w={RW} h={RH} />
          </Panel>
        </div>
      )}
    </Frame>
  );
};

export const Stage: React.FC<{
  t: number;
  frames: number;
  kicker: string;
  accent?: 'cyan' | 'amber' | 'magenta';
  views: SplitView[];
  captions: Caption[];
}> = ({ t, frames, kicker, accent = 'cyan', views, captions }) => {
  const { order, view } = current(views, t);
  const stageIn = ease((t - (order[0].at - 0.1)) / 0.6);
  return (
    <Frame frames={frames} kicker={kicker} accent={accent} captions={captions} t={t}>
      {view && (
        <div style={{ position: 'absolute', ...WIDE, ...fadeUp(stageIn, 30) }}>
          <Panel label={view.label} accent={view.accent} right={view.right?.(t)}>
            <Views t={t} order={order} w={SW} h={SH} />
          </Panel>
        </div>
      )}
    </Frame>
  );
};

// ── the project tree ───────────────────────────────────────────────────────

export type TreeRow = {
  /** indent level */
  d: number;
  name: string;
  dir?: boolean;
  /** scene time it appears (default: there from the start) */
  at?: number;
  /** scene time it lights (amber) */
  lit?: number;
  /** stops being lit */
  unlit?: number;
  color?: string;
  note?: string;
  noteAt?: number;
  /** scene time it fades out */
  gone?: number;
};

export const Tree: React.FC<{ t: number; rows: TreeRow[]; size?: number }> = ({ t, rows, size = 26 }) => (
  <div style={{ fontFamily: FONT.mono, fontSize: size, lineHeight: 1.6 }}>
    {rows.map((r, i) => {
      const show = r.at === undefined ? 1 : after(t, r.at, 0.4);
      const goneP = r.gone === undefined ? 0 : after(t, r.gone, 0.4);
      const vis = show * (1 - goneP);
      if (vis <= 0.001) return null;
      const lit = r.lit !== undefined && t >= r.lit && (r.unlit === undefined || t < r.unlit) ? after(t, r.lit, 0.3) : 0;
      const col = r.color ?? (r.dir ? C.cyan : C.ink);
      const np = r.note && r.noteAt !== undefined ? after(t, r.noteAt, 0.4) : r.note ? 1 : 0;
      return (
        <div key={i} style={{ ...fadeUp(vis, 10), paddingLeft: r.d * size * 1.4, display: 'flex', alignItems: 'center', gap: 12, whiteSpace: 'nowrap' }}>
          <span
            style={{
              color: col,
              padding: '0 8px',
              borderRadius: 6,
              background: hexA(C.amber, 0.2 * lit),
              boxShadow: lit > 0 ? `0 0 0 2px ${hexA(C.amber, 0.8 * lit)}` : undefined,
            }}
          >
            {r.dir ? '▾ ' : '  '}
            {r.name}
            {r.dir ? '/' : ''}
          </span>
          {r.note && <span style={{ opacity: np, fontFamily: FONT.sans, fontSize: size * 0.78, color: C.muted }}>{r.note}</span>}
        </div>
      );
    })}
  </div>
);

// ── terminal ───────────────────────────────────────────────────────────────

export type TermLine = { text: string; at: number; color?: string };
const termColor = (s: string) =>
  /error|undefined reference/.test(s) ? RED : /^NOTE|^Executing|^Done/.test(s) ? C.muted : /^\s+\d* *\|/.test(s) ? C.ink : C.ink;

/** a terminal panel: optional prompt line (the command), then output lines appearing on their cues */
export const Term: React.FC<{ t: number; title?: string; command?: string; commandAt?: number; lines: TermLine[]; size?: number; minLines?: number; wrap?: boolean }> = ({
  t,
  title = 'terminal',
  command,
  commandAt = 0,
  lines,
  size = 20,
  minLines = 3,
  wrap = true,
}) => {
  const typed = command ? Math.floor(clamp01((t - commandAt) / 0.9) * command.length) : 0;
  return (
    <div style={{ borderRadius: 14, background: 'rgba(6,3,18,.94)', border: `1px solid ${hexA(C.muted, 0.35)}`, padding: '12px 18px 14px', boxSizing: 'border-box' }}>
      <div style={{ ...mono(14, C.muted, { letterSpacing: '.14em', textTransform: 'uppercase' }), marginBottom: 8 }}>{title}</div>
      <div style={{ fontFamily: FONT.mono, fontSize: size, lineHeight: 1.45, minHeight: size * 1.45 * minLines, whiteSpace: wrap ? 'pre-wrap' : 'pre', wordBreak: 'break-word' }}>
        {command && t >= commandAt && (
          <div style={{ color: C.ink }}>
            <span style={{ color: GREEN }}>$ </span>
            {command.slice(0, typed)}
            {typed < command.length && <span style={{ color: C.cyan }}>▌</span>}
          </div>
        )}
        {lines.map((l, i) => {
          const p = after(t, l.at, 0.18);
          if (p <= 0) return null;
          return (
            <div key={i} style={{ color: l.color ?? termColor(l.text), opacity: p }}>
              {l.text}
            </div>
          );
        })}
      </div>
    </div>
  );
};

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

// ── the real-world example: a boxed gadget ─────────────────────────────────

/**
 * A gadget's box (SVG, top-left at x,y): the front with a lamp drawn on it, the label on top
 * ("CONTENTS: 1 lamp"), a leaflet beside it, and "batteries required" on the side.
 * `label`, `leaflet`, `side` are 0..1 (each part appears / glows on its cue).
 */
export const Gadget: React.FC<{ x: number; y: number; s?: number; label: number; leaflet: number; side: number; glow?: number }> = ({ x, y, s = 1, label, leaflet, side, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* box: front + side + top */}
    <path d="M 0 60 L 220 60 L 220 300 L 0 300 Z" fill="#c9965b" stroke="#8a5f2c" strokeWidth={3} />
    <path d="M 220 60 L 290 20 L 290 260 L 220 300 Z" fill="#a8783f" stroke="#8a5f2c" strokeWidth={3} />
    <path d="M 0 60 L 70 20 L 290 20 L 220 60 Z" fill="#dcae74" stroke="#8a5f2c" strokeWidth={3} />
    {/* a lamp printed on the front */}
    <g transform="translate(110 200)">
      <circle cx={0} cy={-40} r={34} fill={hexA(C.amber, 0.9)} style={{ filter: glow > 0 ? `drop-shadow(0 0 ${18 * glow}px ${C.amber})` : undefined }} />
      <rect x={-14} y={-8} width={28} height={30} rx={4} fill="#6b4a22" />
      <rect x={-34} y={26} width={68} height={12} rx={6} fill="#6b4a22" />
    </g>
    {/* the label */}
    <g opacity={0.35 + 0.65 * label} style={{ filter: label > 0.5 ? `drop-shadow(0 0 10px ${C.cyan})` : undefined }}>
      <rect x={20} y={74} width={180} height={50} rx={6} fill="#f6f1e4" stroke={label > 0.5 ? C.cyan : '#b9ad8d'} strokeWidth={3} />
      <text x={110} y={95} textAnchor="middle" style={{ fontFamily: FONT.sans, fontSize: 15, fill: '#3a3320', fontWeight: 800 }}>
        CONTENTS
      </text>
      <text x={110} y={115} textAnchor="middle" style={{ fontFamily: FONT.sans, fontSize: 15, fill: '#3a3320' }}>
        1 × lamp
      </text>
    </g>
    {/* the side: batteries required */}
    <g opacity={0.35 + 0.65 * side} transform="translate(255 150) skewY(-30)">
      <rect x={-28} y={-10} width={56} height={100} rx={5} fill="#f6f1e4" stroke={side > 0.5 ? C.amber : '#b9ad8d'} strokeWidth={3} />
      <text x={0} y={18} textAnchor="middle" style={{ fontFamily: FONT.sans, fontSize: 12, fill: '#3a3320', fontWeight: 800 }}>
        NEEDS
      </text>
      <rect x={-16} y={30} width={32} height={14} rx={3} fill="#3a3320" />
      <rect x={-16} y={52} width={32} height={14} rx={3} fill="#3a3320" />
      <text x={0} y={84} textAnchor="middle" style={{ fontFamily: FONT.sans, fontSize: 12, fill: '#3a3320', fontWeight: 700 }}>
        2 × AA
      </text>
    </g>
    {/* the leaflet, beside the box */}
    <g opacity={leaflet} transform={`translate(${320 + (1 - leaflet) * 20} 110) rotate(4)`}>
      <rect x={0} y={0} width={150} height={190} rx={6} fill="#ffffff" stroke={leaflet > 0.5 ? C.ink : '#ccc'} strokeWidth={2} />
      <text x={75} y={30} textAnchor="middle" style={{ fontFamily: FONT.sans, fontSize: 16, fill: '#2b2540', fontWeight: 800 }}>
        HOW TO USE
      </text>
      <text x={16} y={66} style={{ fontFamily: FONT.sans, fontSize: 14, fill: '#2b2540' }}>
        ● press: on / off
      </text>
      <text x={16} y={94} style={{ fontFamily: FONT.sans, fontSize: 14, fill: '#2b2540' }}>
        ● hold: dim
      </text>
      {[0, 1, 2].map((k) => (
        <line key={k} x1={16} y1={124 + k * 18} x2={134} y2={124 + k * 18} stroke="#d6d1e6" strokeWidth={3} />
      ))}
    </g>
  </g>
);

/** a definition chip: term = meaning */
export const Def: React.FC<{ term: string; def: string; p: number; color?: string; size?: number }> = ({ term, def, p, color = C.cyan, size = 26 }) => (
  <div style={{ ...fadeUp(p, 10), fontSize: size, color: C.ink, lineHeight: 1.35 }}>
    <b style={{ color, fontFamily: FONT.mono }}>{term}</b> = {def}
  </div>
);

/** one big line of code, syntax-coloured, in a tinted strip */
export const BigCode: React.FC<{ line: string; size?: number; strong?: string[]; color?: string; accent?: string; p?: number; conf?: boolean }> = ({
  line,
  size = 36,
  strong = [],
  color,
  accent = C.cyan,
  p = 1,
  conf = false,
}) => (
  <div
    style={{
      ...fadeUp(p, 12),
      fontFamily: FONT.mono,
      fontSize: size,
      whiteSpace: 'pre',
      padding: '8px 18px',
      borderLeft: `4px solid ${accent}`,
      background: `linear-gradient(90deg, ${hexA(accent, 0.16)}, transparent)`,
    }}
  >
    {color ? highlightC(line, { color }) : conf ? highlightConf(line, strong) : highlightC(line, { strong })}
  </div>
);

/** a file card: a file name tab and its lines (code panel inside a view) */
export const FileCard: React.FC<{ name: string; children: React.ReactNode; p?: number; accent?: string; width?: number | string; style?: React.CSSProperties }> = ({
  name,
  children,
  p = 1,
  accent = C.cyan,
  width = '100%',
  style,
}) => (
  <div style={{ ...fadeUp(p, 14), width, borderRadius: 14, border: `1px solid ${hexA(accent, 0.5)}`, background: 'rgba(8,4,26,.85)', overflow: 'hidden', ...style }}>
    <div style={{ padding: '6px 14px', background: hexA(accent, 0.14), ...mono(18, accent, { fontWeight: 700 }) }}>{name}</div>
    <div style={{ padding: '10px 6px' }}>{children}</div>
  </div>
);
