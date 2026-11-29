/**
 * Logging-video parts, reused across scenes:
 *
 *   Monitor     the monitor as IDF Monitor shows it: lines starting "I (", "W (", "E (" in
 *               green / yellow / red, everything else (printf, crash output) as it is
 *   LineParts   one log line with its four parts boxed: level letter · (time) · tag · message
 *   CodePanel   a program panel (syntax-coloured CodeBlock from the gpio video)
 *   Score       a ✓ / ✗ row that can flip from ✗ to ✓
 *   Def         "term = definition" card
 *
 * Colour meanings (STYLE.md): code/structure cyan, your value amber, works green, wrong red.
 * The monitor's own colours (green/yellow/red) are IDF Monitor's, as the learner sees them.
 */
import React from 'react';
import { GREEN, mono, RED } from '../../components/Explainer';
import { Panel } from '../../components/Panel';
import { C, FONT, hexA } from '../../theme/palette';
import { after, clamp01, CodeBlock } from '../gpio/parts';

export { after, clamp01, CodeBlock, GREEN, mono, RED };
export const YELLOW = '#ffe066';

export const levelColor = (line: string): string | null => {
  const m = /^([IWE]) \(/.exec(line);
  if (!m) return null;
  return m[1] === 'I' ? GREEN : m[1] === 'W' ? YELLOW : RED;
};

export const fadeUp = (p: number, dy = 16): React.CSSProperties => ({ opacity: p, transform: `translateY(${(1 - p) * dy}px)` });

// ── Monitor ────────────────────────────────────────────────────────────────

export type MonRow = { text: string; at: number };

/**
 * A monitor panel. Rows appear at their `at`. With `rows`, only the last `rows` visible lines
 * show (it scrolls). `mark(i, text)` may return a custom rendering for line i (boxes, highlights).
 * `dim(i)` returns an opacity for line i.
 */
export const Monitor: React.FC<{
  t: number;
  lines: MonRow[];
  width: number;
  size?: number;
  title?: string;
  footnote?: string;
  rows?: number;
  minRows?: number;
  mark?: (i: number, text: string) => React.ReactNode | null;
  dim?: (i: number) => number;
  style?: React.CSSProperties;
}> = ({ t, lines, width, size = 21, title = 'monitor · shows what the board prints', footnote, rows, minRows = 0, mark, dim, style }) => {
  const visible = lines.map((l, i) => ({ ...l, i })).filter((l) => t >= l.at);
  const shown = rows ? visible.slice(-rows) : visible;
  const lh = size * 1.6;
  return (
    <div style={{ width, ...style }}>
      <div
        style={{
          boxSizing: 'border-box',
          width,
          minHeight: 58 + Math.max(minRows, rows ?? 0) * lh,
          borderRadius: 14,
          background: '#0b0818',
          border: `1px solid ${hexA(C.cyan, 0.35)}`,
          boxShadow: '0 24px 70px rgba(0,0,0,.55)',
          padding: '14px 22px 16px',
          overflow: 'hidden',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
            <span key={c} style={{ width: 12, height: 12, borderRadius: 6, background: c, opacity: 0.8 }} />
          ))}
          <span style={{ ...mono(18, C.muted), marginLeft: 12 }}>{title}</span>
        </div>
        {shown.map((l) => {
          const p = after(t, l.at, 0.18);
          const col = levelColor(l.text) ?? C.ink;
          const custom = mark?.(l.i, l.text);
          return (
            <div key={l.i} style={{ ...mono(size, col), lineHeight: 1.6, whiteSpace: 'pre', opacity: p * (dim ? dim(l.i) : 1), overflow: 'hidden', textOverflow: 'clip' }}>
              {custom ?? l.text}
            </div>
          );
        })}
      </div>
      {footnote && <div style={{ ...mono(16, C.muted), marginTop: 8, textAlign: 'right' }}>{footnote}</div>}
    </div>
  );
};

/** a line split into level · (time) · tag: · message */
export function splitLine(line: string) {
  const m = /^([IWE]) (\(\d+\)) ([^:]+):( .*)$/.exec(line);
  if (!m) return null;
  return { letter: m[1], time: m[2], tag: m[3], msg: m[4] };
}

/** a log line with each part outlined by its own progress (0..1) */
export const LineParts: React.FC<{ line: string; p: [number, number, number, number?]; color?: string; boxColor?: string }> = ({ line, p, color, boxColor = C.amber }) => {
  const s = splitLine(line);
  if (!s) return <>{line}</>;
  const box = (q: number | undefined, txt: string) => (
    <span style={{ outline: `2px solid ${hexA(boxColor, q ?? 0)}`, outlineOffset: 3, borderRadius: 4, background: hexA(boxColor, 0.16 * (q ?? 0)) }}>{txt}</span>
  );
  return (
    <span style={color ? { color } : undefined}>
      {box(p[0], s.letter)} {box(p[1], s.time)} {box(p[2], s.tag)}:{box(p[3], s.msg)}
    </span>
  );
}

/** a line with one substring outlined */
export const Outline: React.FC<{ line: string; part: string; p: number; color?: string }> = ({ line, part, p, color = C.amber }) => {
  const i = line.indexOf(part);
  if (i < 0 || p <= 0) return <>{line}</>;
  return (
    <>
      {line.slice(0, i)}
      <span style={{ outline: `2px solid ${hexA(color, p)}`, outlineOffset: 3, borderRadius: 4, background: hexA(color, 0.18 * p) }}>{part}</span>
      {line.slice(i + part.length)}
    </>
  );
};

// ── CodePanel ──────────────────────────────────────────────────────────────

export const CodePanel: React.FC<{
  t: number;
  label: string;
  lines: string[];
  width: number;
  size?: number;
  lineHeight?: number;
  live?: number;
  liveSince?: number;
  dim?: number[];
  strong?: string[];
  red?: number[];
  accent?: string;
  right?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ t, label, lines, width, size = 20, lineHeight = 1.45, live, liveSince, dim, strong, red, accent = C.cyan, right, style }) => (
  <div style={{ width, ...style }}>
    <Panel label={label} accent={accent} right={right}>
      <CodeBlock lines={lines} t={t} live={live} liveSince={liveSince} dim={dim} strong={strong} red={red} size={size} lineHeight={lineHeight} />
    </Panel>
  </div>
);

// ── Score ──────────────────────────────────────────────────────────────────

/** a ✓/✗ row; `flip` (0..1) turns a ✗ row into its ✓ text */
export const Score: React.FC<{ p: number; ok: boolean; text: React.ReactNode; flip?: number; okText?: React.ReactNode; size?: number; style?: React.CSSProperties }> = ({
  p,
  ok,
  text,
  flip = 0,
  okText,
  size = 26,
  style,
}) => {
  const isOk = ok || flip > 0.5;
  const col = isOk ? GREEN : RED;
  return (
    <div
      style={{
        ...fadeUp(p, 14),
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '12px 22px',
        borderRadius: 14,
        border: `1.5px solid ${hexA(col, 0.65)}`,
        background: hexA(col, 0.08),
        boxShadow: `0 0 26px ${hexA(col, 0.15)}`,
        fontSize: size,
        color: C.ink,
        ...style,
      }}
    >
      <span style={{ color: col, fontWeight: 800, fontSize: size * 1.15, width: size * 1.1, textAlign: 'center' }}>{isOk ? '✓' : '✗'}</span>
      <span>{flip > 0.5 && okText ? okText : text}</span>
    </div>
  );
};

// ── Def ────────────────────────────────────────────────────────────────────

export const Def: React.FC<{ term: React.ReactNode; def: React.ReactNode; p: number; color?: string; size?: number; style?: React.CSSProperties }> = ({ term, def, p, color = C.cyan, size = 26, style }) => (
  <div style={{ ...fadeUp(p, 12), display: 'inline-flex', gap: 14, alignItems: 'baseline', padding: '10px 20px', borderRadius: 12, border: `1px solid ${hexA(color, 0.5)}`, background: hexA(color, 0.08), fontSize: size, color: C.ink, ...style }}>
    <b style={{ color, fontFamily: FONT.mono }}>{term}</b>
    <span style={{ color: C.muted }}>=</span>
    <span>{def}</span>
  </div>
);

/** a labelled arrow pointing down at something, for "this is the tag" style notes */
export const Note: React.FC<{ p: number; color?: string; children: React.ReactNode; size?: number; style?: React.CSSProperties }> = ({ p, color = C.amber, children, size = 22, style }) => (
  <div style={{ ...fadeUp(p, 10), ...mono(size, color, { fontWeight: 700 }), whiteSpace: 'nowrap', ...style }}>{children}</div>
);

export const clampT = clamp01;
