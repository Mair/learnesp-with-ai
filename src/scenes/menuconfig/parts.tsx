/**
 * Parts for the menuconfig video (copied from the components video's parts, plus):
 *
 *   Split       Kicker + a code panel on the left + a stage of crossfading views on the right + caption
 *   Stage       Kicker + one wide stage of crossfading views + caption (no code panel)
 *   CodeLines   highlightC per line, live sweep, dim, red, struck, marks, folded blocks ("▸ …"),
 *               and `conf` lines (CMake / YAML: a leading # is a comment)
 *   Tree        a project's folders and files, rows appearing / lighting on cues
 *   Term        a terminal: a command and its real output (errors red, NOTE lines muted)
 *   Monitor     the serial monitor, labelled "recorded in QEMU"
 *   Menu        the menuconfig screen (esp-idf-kconfig 3.12's Textual menu, recreated from lab/screens):
 *               title, orange path bar, rows, the blue highlight (it glides), footer keys, a dialog slot
 *   KconfigLines a Kconfig file, coloured (keywords purple, names blue, prompts beige)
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
import { MENU, MENU_FOOTER, MENU_TITLE, menuAt, type MenuScreen, type MenuStep } from './timeline';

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
  /** lines inside a C block comment (drawn muted italic) */
  commentLines?: number[];
}> = ({ lines, t, size = 22, lineHeight = 1.42, live = -1, liveSince = 0, dim = [], strong = [], red = [], green = [], struck = [], marks = [], conf = false, foldColor, show, commentLines = [] }) => (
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
            ) : commentLines.includes(i) ? (
              <span style={{ color: SYNTAX.comment, fontStyle: 'italic' }}>{l}</span>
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

/** a serial monitor panel; each line appears at its cue (real serial output is near-instant).
 *  A line starting with "▸" is a folded group of real lines, drawn as a muted chip. */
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
            {l.text.startsWith('▸') ? <FoldChip text={l.text} color={C.muted} size={size} /> : l.text}
          </div>
        );
      })}
    </div>
  </div>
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

// ── the menuconfig screen ──────────────────────────────────────────────────

/** esp-idf-kconfig 3.12's menuconfig colours (Textual's default theme, from the screenshot SVGs) */
export const MC = { bg: '#121212', list: '#272727', path: '#ffa62b', sel: '#0178d4', text: '#e0e0e0', key: '#ffa62b', footer: '#1f2125' };

/**
 * The menuconfig screen, recreated from the real screenshots (lab/screens/*.txt): a terminal window
 * titled "Espressif IoT Development Framework Configuration", the orange path bar, the rows in a blue
 * frame, the highlight (row `sel`, may be fractional while it glides), the footer keys.
 * `litKeys` glow in the footer; `rowMark` tints a row (amber) to point at it; `dialog` sits on top.
 */
export const Menu: React.FC<{
  path: string;
  rows: string[];
  sel: number;
  width: number;
  height: number;
  size?: number;
  title?: string;
  footer: [string, string][];
  litKeys?: string[];
  rowMark?: { row: number; p: number; color?: string };
  dim?: number;
  dialog?: React.ReactNode;
}> = ({ path, rows, sel, width, height, size = 22, title, footer, litKeys = [], rowMark, dim = 0, dialog }) => {
  const lh = size * 1.5;
  const titleH = 38;
  const pathH = lh;
  const footH = lh + 6;
  // the footer's keys fit the window's width (a narrow terminal shows them smaller)
  const footChars = footer.reduce((a, [k, l]) => a + k.length + 1 + l.length, 0);
  const footSize = Math.min(size * 0.82, (width - 40) / (0.62 * footChars + 1.6 * footer.length));
  return (
    <div style={{ position: 'relative', width, height, borderRadius: 14, overflow: 'hidden', background: MC.bg, border: '1px solid rgba(255,255,255,.14)', boxShadow: '0 20px 60px rgba(0,0,0,.6)' }}>
      {/* window title */}
      <div style={{ height: titleH, background: '#2b2b2b', display: 'flex', alignItems: 'center', position: 'relative' }}>
        {['#ff5f57', '#febc2e', '#28c840'].map((c, i) => (
          <div key={c} style={{ width: 13, height: 13, borderRadius: 7, background: c, marginLeft: i === 0 ? 16 : 8 }} />
        ))}
        <div style={{ position: 'absolute', left: 0, right: 0, textAlign: 'center', fontFamily: FONT.sans, fontSize: 16, fontWeight: 600, color: '#c5c8c6' }}>{title}</div>
      </div>
      {/* path bar */}
      <div style={{ height: pathH, background: MC.path, color: '#1a1205', fontFamily: FONT.mono, fontWeight: 800, fontSize: size, lineHeight: `${pathH}px`, padding: '0 10px', whiteSpace: 'pre' }}>{path}</div>
      {/* the list */}
      <div style={{ position: 'absolute', left: 10, right: 10, top: titleH + pathH + 6, height: rows.length * lh + 24, background: MC.list, borderLeft: `3px solid ${MC.sel}`, borderRight: `3px solid ${MC.sel}`, borderBottom: `2px solid ${MC.sel}` }}>
        <div style={{ position: 'absolute', left: 12, right: 12, top: 12 + sel * lh, height: lh, background: MC.sel }} />
        {rowMark && rowMark.p > 0 && (
          <div style={{ position: 'absolute', left: 6, right: 6, top: 12 + rowMark.row * lh - 2, height: lh + 4, border: `2.5px solid ${rowMark.color ?? C.amber}`, borderRadius: 6, opacity: rowMark.p, boxShadow: `0 0 18px ${hexA(rowMark.color ?? C.amber, 0.6)}` }} />
        )}
        {rows.map((r, i) => {
          const on = Math.abs(i - sel) < 0.5;
          return (
            <div key={i} style={{ position: 'absolute', left: 12, right: 12, top: 12 + i * lh, height: lh, lineHeight: `${lh}px`, fontFamily: FONT.mono, fontSize: size, whiteSpace: 'pre', color: on ? '#ffffff' : MC.text, fontWeight: on ? 800 : 400, overflow: 'hidden' }}>
              {r}
            </div>
          );
        })}
      </div>
      {/* footer */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: footH, background: MC.footer, display: 'flex', alignItems: 'center', gap: footSize * 1.1, padding: '0 12px', fontFamily: FONT.mono, fontSize: footSize, whiteSpace: 'pre' }}>
        {footer.map(([k, label]) => {
          const lit = litKeys.includes(k);
          return (
            <span key={k} style={{ borderRadius: 6, padding: '0 4px', background: lit ? hexA(MC.key, 0.25) : undefined, boxShadow: lit ? `0 0 0 2px ${MC.key}` : undefined }}>
              <b style={{ color: MC.key }}>{k}</b>
              <span style={{ color: MC.text }}> {label}</span>
            </span>
          );
        })}
      </div>
      {dim > 0 && <div style={{ position: 'absolute', left: 0, right: 0, top: titleH, bottom: 0, background: `rgba(0,0,0,${0.45 * dim})` }} />}
      {dialog}
    </div>
  );
};

/** the menu's dialog box (orange frame, as menuconfig draws its input / "Invalid value" boxes) */
export const MenuDialog: React.FC<{ p: number; width: number; size?: number; children: React.ReactNode; top?: number }> = ({ p, width, size = 22, children, top = 200 }) =>
  p <= 0.001 ? null : (
    <div style={{ position: 'absolute', left: '50%', top, width, transform: `translateX(-50%) scale(${0.96 + 0.04 * p})`, opacity: p, background: MC.bg, border: `6px solid ${MC.path}`, padding: `${size}px ${size * 1.2}px`, fontFamily: FONT.mono, fontSize: size, color: MC.text, boxSizing: 'border-box' }}>
      {children}
    </div>
  );

/** a toast in the menu's corner (Textual's notify) */
export const MenuToast: React.FC<{ p: number; text: string; size?: number }> = ({ p, text, size = 18 }) =>
  p <= 0.001 ? null : (
    <div style={{ position: 'absolute', right: 18, bottom: 64, opacity: p, transform: `translateY(${(1 - p) * 12}px)`, background: '#1f2a1f', borderLeft: `6px solid ${GREEN}`, padding: '12px 18px', fontFamily: FONT.mono, fontSize: size, color: MC.text, maxWidth: '70%' }}>
      {text}
    </div>
  );

// ── Kconfig ────────────────────────────────────────────────────────────────

const KW = new Set(['menu', 'endmenu', 'config', 'int', 'bool', 'range', 'default', 'help', 'choice', 'endchoice', 'prompt']);

/** one line of a Kconfig file, coloured: keywords purple, names blue, "prompts" beige, numbers lilac, help text muted */
export function highlightKconfig(line: string, opts: { help?: boolean; strong?: string[] } = {}): React.ReactNode {
  if (opts.help) return <span style={{ color: SYNTAX.comment, fontStyle: 'italic' }}>{line}</span>;
  const out: React.ReactNode[] = [];
  const re = /("(?:[^"\\]|\\.)*")|(\b\d+\b)|([A-Za-z_]\w*)|(\s+)|(.)/g;
  let m: RegExpExecArray | null;
  let k = 0;
  let first = true;
  while ((m = re.exec(line))) {
    const [all, str, num, id] = m;
    const strong = (opts.strong ?? []).includes(all);
    let color: string = SYNTAX.text;
    if (str) color = SYNTAX.string;
    else if (num) color = SYNTAX.number;
    else if (id) color = first && KW.has(id) ? SYNTAX.keyword : /^[A-Z][A-Z0-9_]*$/.test(id) ? SYNTAX.constant : SYNTAX.text;
    if (id || str || num) first = false;
    out.push(
      <span key={k++} style={strong ? { color: C.amber, fontWeight: 700, background: hexA(C.amber, 0.14), borderRadius: 4 } : { color }}>
        {all}
      </span>,
    );
  }
  return <>{out}</>;
}

export const KconfigLines: React.FC<{
  lines: string[];
  t: number;
  size?: number;
  lineHeight?: number;
  helpLines?: number[];
  marks?: CodeMark[];
  dim?: number[];
  strong?: string[];
  show?: (i: number) => number;
}> = ({ lines, t, size = 22, lineHeight = 1.42, helpLines = [], marks = [], dim = [], strong = [], show }) => (
  <pre style={{ margin: 0, fontFamily: FONT.mono, fontSize: size, lineHeight, color: C.ink }}>
    {lines.map((l, i) => {
      const mk = marks.filter((m) => m.line === i && t >= m.at).pop();
      const mp = mk ? after(t, mk.at, 0.4) : 0;
      const mc = mk?.color ?? C.amber;
      const vis = show ? show(i) : 1;
      return (
        <div key={i} style={{ position: 'relative', padding: '0 10px', minHeight: `${lineHeight}em`, whiteSpace: 'pre', opacity: (dim.includes(i) ? 0.3 : 1) * vis }}>
          {mk && (
            <div style={{ position: 'absolute', inset: 0, opacity: mp, background: `linear-gradient(90deg, ${hexA(mc, 0.2)}, transparent 85%)`, borderLeft: `3px solid ${mc}` }} />
          )}
          <span style={{ position: 'relative' }}>{highlightKconfig(l, { help: helpLines.includes(i), strong })}</span>
          {mk?.label && <span style={{ position: 'relative', marginLeft: 16, opacity: mp, ...mono(size * 0.72, mc, { fontWeight: 700 }) }}>← {mk.label}</span>}
        </div>
      );
    })}
  </pre>
);

// ── a board (the problem's two benches) ───────────────────────────────────

/** a small drawn board: the chip, an LED on its pin (lit or dark) and a button on its pin */
export const Board: React.FC<{ x: number; y: number; title: string; led: string; button: string; lit: number; p?: number; ledColor?: string; pinGlow?: number }> = ({ x, y, title, led, button, lit, p = 1, ledColor = C.amber, pinGlow = 0 }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: 380, opacity: p, transform: `translateY(${(1 - p) * 16}px)` }}>
    <div style={{ ...mono(22, C.ink, { fontWeight: 700 }), marginBottom: 10 }}>{title}</div>
    <svg width={380} height={210}>
      <rect x={10} y={10} width={360} height={190} rx={16} fill="#1b3a2a" stroke="#3f7a5a" strokeWidth={3} />
      <rect x={130} y={60} width={120} height={90} rx={8} fill="#2a2a33" stroke="#555" strokeWidth={2} />
      <text x={190} y={112} textAnchor="middle" style={mono(18, C.muted)}>ESP32</text>
      {/* LED */}
      <circle cx={60} cy={70} r={22} fill={lit > 0 ? hexA(ledColor, 0.25 + 0.75 * lit) : '#3a2a20'} stroke={ledColor} strokeWidth={3} style={{ filter: lit > 0.3 ? `drop-shadow(0 0 ${18 * lit}px ${ledColor})` : undefined }} />
      <path d="M 82 70 L 130 80" stroke={C.pink} strokeWidth={3} />
      {/* button */}
      <rect x={300} y={120} width={44} height={44} rx={8} fill="#333" stroke="#999" strokeWidth={2} />
      <circle cx={322} cy={142} r={13} fill="#555" />
      <path d="M 300 142 L 250 130" stroke={C.pink} strokeWidth={3} />
    </svg>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
      <span style={{ ...mono(19, C.pink, { fontWeight: 700 }), whiteSpace: 'nowrap', padding: '2px 8px', borderRadius: 8, boxShadow: pinGlow > 0 ? `0 0 0 2px ${hexA(C.amber, pinGlow)}` : undefined }}>LED · {led}</span>
      <span style={{ ...mono(19, C.pink, { fontWeight: 700 }), whiteSpace: 'nowrap', padding: '2px 8px', borderRadius: 8, boxShadow: pinGlow > 0 ? `0 0 0 2px ${hexA(C.amber, pinGlow)}` : undefined }}>button · {button}</span>
    </div>
  </div>
);

/** a menu walk: the screen and highlight from `steps` at time t (timeline `menuAt`) */
export const MenuWalk: React.FC<{
  t: number;
  steps: MenuStep[];
  width: number;
  height: number;
  size?: number;
  litKeys?: string[];
  rowMark?: { row: number; p: number; color?: string };
  dim?: number;
  dialog?: React.ReactNode;
  /** replace a screen's rows (e.g. a row being typed into) */
  override?: Record<string, MenuScreen>;
}> = ({ t, steps, width, height, size, litKeys, rowMark, dim, dialog, override = {} }) => {
  const { screen, sel } = menuAt(steps, t);
  const s = override[screen] ?? MENU[screen];
  return <Menu path={s.path} rows={s.rows} sel={sel} width={width} height={height} size={size} title={MENU_TITLE} footer={MENU_FOOTER} litKeys={litKeys} rowMark={rowMark} dim={dim} dialog={dialog} />;
};
