/**
 * Core skills intro — every scene (STORYBOARD.md):
 *   Want   the button and LED from Basic GPIO: a short press switches the LED, a long press makes
 *          it blink; the board says what it saw in the monitor (real QEMU lines), names what
 *          went wrong (ESP_ERR_INVALID_ARG); someone else's long-press code; no new parts
 *   What   core skills = the everyday tools of ESP-IDF; a knife and a pan in a kitchen
 *   Map    a strip of six cards (five theory videos · the build) over a stage with one picture
 *          per skill: logging (level, tag) · esp_err_t · C primers · struct + pointer ·
 *          callback · component + registry · menuconfig (a setting) · the build
 *   Needs  no new parts, ESP-IDF in VS Code, what it builds on
 *   Go     "First up: logging and esp_err_t"
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { Led } from '../../components/Gadgets';
import { highlightC } from '../../components/syntax';
import { C, FONT, GRAD_TEXT, hexA } from '../../theme/palette';
import { TactSwitch } from '../gpio-input/parts';
import { after, Bench, Checklist, Chip, clamp01, fadeUp, GREEN, IntroFrame, mono, PartIcon, PartsList, RED_LED, viewWeight } from '../intro/kit';
import { FPS, GO, LOG_ERROR, LOG_RUN, LOG_WARN, type LogLine, MAP, NEEDS, QEMU_LABEL, sceneDur, type SceneId, WANT, WHAT } from './timeline';

const RED = '#ff5470';
const YELLOW = '#ffe066';
const LEVEL_COLOR: Record<LogLine['level'], string> = { I: GREEN, W: YELLOW, E: RED };

const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};
const frames = (id: SceneId) => Math.round(sceneDur(id) * FPS);

/** square wave: high for the first half of every `periodS` */
const sq = (t: number, periodS: number) => ((t % periodS) + periodS) % periodS < periodS / 2;
const lineText = (l: LogLine) => `${l.level} (${l.time}) ${l.tag}: ${l.msg}`;

/** crossfade a list of views by their start times */
const Views: React.FC<{ t: number; starts: number[]; views: React.FC<{ t: number }>[] }> = ({ t, starts, views }) => (
  <>
    {views.map((V, i) => {
      const op = viewWeight(t, starts, i);
      if (op <= 0.001) return null;
      return (
        <AbsoluteFill key={i} style={{ opacity: op }}>
          <V t={t} />
        </AbsoluteFill>
      );
    })}
  </>
);

// ── shared: the monitor panel ──────────────────────────────────────────────

type Row = { line: LogLine; at: number } | { note: string; at: number };

/** the monitor, as VS Code shows it: each line in its level's colour; rows appear at their `at` */
const Monitor: React.FC<{ t: number; rows: Row[]; width: number; size?: number; title?: string; footnote?: string; mark?: (l: LogLine) => React.ReactNode; minRows?: number }> = ({
  t,
  rows,
  width,
  size = 22,
  title = 'monitor · shows what the board prints',
  footnote,
  mark,
  minRows = 0,
}) => (
  <div style={{ width }}>
    <div style={{ minHeight: minRows ? 62 + minRows * size * 1.6 : undefined, boxSizing: 'border-box', width, borderRadius: 14, background: '#0b0818', border: `1px solid ${hexA(C.cyan, 0.35)}`, boxShadow: '0 24px 70px rgba(0,0,0,.55)', padding: '14px 24px 18px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
        {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
          <span key={c} style={{ width: 12, height: 12, borderRadius: 6, background: c, opacity: 0.8 }} />
        ))}
        <span style={{ ...mono(19, C.muted), marginLeft: 12 }}>{title}</span>
      </div>
      {rows.map((r, i) => {
        const p = after(t, r.at, 0.2);
        if (p <= 0) return null;
        if ('note' in r)
          return (
            <div key={i} style={{ ...mono(size * 0.85, C.muted, { fontStyle: 'italic' }), lineHeight: 1.7, opacity: p, borderTop: `1px dashed ${hexA(C.muted, 0.35)}`, marginTop: 6, paddingTop: 4 }}>
              {r.note}
            </div>
          );
        return (
          <div key={i} style={{ ...mono(size, LEVEL_COLOR[r.line.level]), lineHeight: 1.6, whiteSpace: 'pre', opacity: p }}>
            {mark ? mark(r.line) : lineText(r.line)}
          </div>
        );
      })}
    </div>
    {footnote && <div style={{ ...mono(17, C.muted), marginTop: 8, textAlign: 'right' }}>{footnote}</div>}
  </div>
);

// ── 1. want ────────────────────────────────────────────────────────────────

const BX = 110;
const BY = 170;
const BS = 0.95;
const BTN = { x: BX + 530 * BS, y: BY + 330 * BS };
const LEDXY = { x: BX + 470 * BS, y: BY + 560 * BS };

/** the button and the LED, from the timeline's presses */
function benchState(t: number): { pressed: boolean; led: number; hold: number } {
  const W = WANT;
  if (t >= W.error) return { pressed: false, led: 0, hold: 0 };
  if (t >= W.monitor) {
    const L = W.lines;
    const presses: [number, number][] = [
      [L[1] - 0.35, L[1]],
      [L[2] - 0.35, L[2]],
      [L[3] - 0.1, L[3] - 0.04],
      [W.longDown, L[4] + 0.3],
    ];
    const pressed = presses.some(([a, b]) => t >= a && t < b);
    const hold = t >= W.longDown && t < L[4] + 0.3 ? clamp01((t - W.longDown) / (L[4] - W.longDown)) : 0;
    let led = 0;
    if (t >= L[4]) led = sq(t - L[4], 0.5) ? 1 : 0;
    else if (t >= L[1] && t < L[2]) led = 1;
    return { pressed, led, hold };
  }
  const longUp = W.long + 1.7;
  const pressed = (t >= W.short && t < W.short + 0.3) || (t >= W.long && t < longUp);
  const hold = t >= W.long && t < longUp ? clamp01((t - W.long) / 1.5) : 0;
  let led = 0;
  if (t >= W.long + 1.5) led = sq(t - W.long - 1.5, 0.5) ? 1 : 0;
  else if (t >= W.short + 0.3) led = 1;
  return { pressed, led, hold };
}

/** a ring around the button that fills while it is held */
const HoldRing: React.FC<{ hold: number }> = ({ hold }) =>
  hold > 0 ? (
    <svg width={1920} height={1080} style={{ position: 'absolute', left: 0, top: 0 }}>
      <circle cx={BTN.x} cy={BTN.y} r={58} fill="none" stroke={hexA(C.muted, 0.3)} strokeWidth={6} />
      <circle cx={BTN.x} cy={BTN.y} r={58} fill="none" stroke={hold >= 1 ? GREEN : C.amber} strokeWidth={6} pathLength={1} strokeDasharray={`${hold} 1`} transform={`rotate(-90 ${BTN.x} ${BTN.y})`} />
    </svg>
  ) : null;

export const Want: React.FC = () => {
  const t = useT();
  const W = WANT;
  const s = benchState(t);
  const inW1 = 1 - after(t, W.monitor, 0.4);
  const dimAll = after(t, W.skills, 0.6);
  const mon = after(t, W.monitor, 0.5) * (1 - 0.65 * after(t, W.ready, 0.5));
  const err = 1 - after(t, W.ready, 0.4);
  const darkChip = after(t, W.dark, 0.4) * err;
  const pkg = after(t, W.ready, 0.7);
  const rows: Row[] = [
    ...LOG_RUN.map((line, i) => ({ line, at: W.lines[i] })),
    { note: 'another run · the LED set up on GPIO 34 by mistake', at: W.error },
    ...LOG_ERROR.map((line, i) => ({ line, at: W.errLines[i] })),
  ];
  const nameBox = after(t, W.errLines[1] + 0.4, 0.4) * err;
  return (
    <IntroFrame frames={frames('want')} t={t} kicker="Core skills" captions={W.captions}>
      <AbsoluteFill style={{ opacity: 1 - 0.55 * dimAll }}>
        <Bench
          x={BX}
          y={BY}
          scale={BS}
          t={t}
          moduleIn={after(t, W.bench, 0.6)}
          items={[
            { kind: 'led', pin: 24, gpio: 2, gx: 470, gy: 560, show: after(t, W.bench + 0.3, 0.6), state: s.led, label: 'LED', resistor: true },
            { kind: 'button', pin: 30, gpio: 18, gx: 530, gy: 330, show: after(t, W.bench + 0.3, 0.6), state: s.pressed ? 1 : 0, label: 'button' },
          ]}
        />
        <HoldRing hold={s.hold} />
        {/* w1: what each press does */}
        <div style={{ position: 'absolute', left: BTN.x + 80, top: BTN.y - 90, ...fadeUp(after(t, W.short, 0.4) * inW1, 12) }}>
          <Chip color={C.amber} size={28}>
            short press → LED on / off
          </Chip>
        </div>
        <div style={{ position: 'absolute', left: BTN.x + 80, top: BTN.y - 20, ...fadeUp(after(t, W.long, 0.4) * inW1, 12) }}>
          <Chip color={C.amber} size={28}>
            long press → it blinks
          </Chip>
        </div>
        {/* w3: the LED stays dark */}
        <div style={{ position: 'absolute', left: LEDXY.x + 70, top: LEDXY.y - 40, ...fadeUp(darkChip, 12) }}>
          <Chip color={RED} size={28}>
            ✗ LED dark
          </Chip>
        </div>
        {/* w5: no new parts */}
        <div style={{ position: 'absolute', left: BX + 20, top: BY - 50, ...fadeUp(after(t, W.noParts, 0.4), 12) }}>
          <Chip color={GREEN} size={28}>
            ✓ no new parts
          </Chip>
        </div>
        {/* the monitor */}
        <div style={{ position: 'absolute', left: 980, top: 150, ...fadeUp(mon, 20) }}>
          <Monitor
            t={t}
            width={860}
            rows={rows}
            footnote={QEMU_LABEL}
            mark={(l) => {
              const name = 'ESP_ERR_INVALID_ARG';
              const txt = lineText(l);
              if (!txt.includes(name)) return txt;
              const i = txt.indexOf(name);
              return (
                <>
                  {txt.slice(0, i)}
                  <span style={{ outline: `2px solid ${hexA(RED, nameBox)}`, outlineOffset: 3, borderRadius: 3, background: hexA(RED, 0.18 * nameBox) }}>{name}</span>
                </>
              );
            }}
          />
          <div style={{ position: 'absolute', right: 0, top: 404, ...fadeUp(nameBox, 10) }}>
            <Chip color={RED} size={26}>
              ↑ the problem, by name
            </Chip>
          </div>
        </div>
        {/* w4: someone else's code */}
        <div style={{ position: 'absolute', left: 980, top: 640, width: 860, opacity: pkg, transform: `translateX(${(1 - pkg) * 260}px)` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 26, padding: '20px 26px', borderRadius: 18, background: hexA(C.purple, 0.16), border: `1px solid ${hexA(C.cyan, 0.4)}` }}>
            <svg width={96} height={86} viewBox="-48 -43 96 86">
              <path d="M 0 -36 L 38 -18 L 38 22 L 0 40 L -38 22 L -38 -18 Z" fill={hexA(C.amber, 0.18)} stroke={C.amber} strokeWidth={3} strokeLinejoin="round" />
              <path d="M -38 -18 L 0 0 L 38 -18 M 0 0 L 0 40" fill="none" stroke={C.amber} strokeWidth={3} />
            </svg>
            <div style={{ display: 'grid', gap: 6 }}>
              <span style={{ fontSize: 34, fontWeight: 700, color: C.ink }}>someone else’s code</span>
              <span style={{ fontSize: 26, color: '#cfd6ff' }}>tells a short press from a long one</span>
            </div>
            <div style={{ marginLeft: 'auto', ...fadeUp(after(t, W.readyTick, 0.4), 10) }}>
              <Chip color={GREEN} size={28}>
                ✓ use theirs
              </Chip>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </IntroFrame>
  );
};

// ── 2. what it is ──────────────────────────────────────────────────────────

/** the five skills as small icons (also used on the map's stage) */
const ToolIcon: React.FC<{ i: number; size?: number }> = ({ i, size = 1 }) => (
  <svg width={120 * size} height={90 * size} viewBox="-60 -45 120 90">
    {i === 0 && (
      <g>
        {[
          ['I', GREEN, 70],
          ['W', YELLOW, 50],
          ['E', RED, 62],
        ].map(([l, c, wd], k) => (
          <g key={k} transform={`translate(-46 ${-26 + k * 26})`}>
            <text x={0} y={8} style={mono(20, c as string, { fontWeight: 800 })}>
              {l as string}
            </text>
            <rect x={20} y={-3} width={wd as number} height={8} rx={4} fill={hexA(c as string, 0.7)} />
          </g>
        ))}
      </g>
    )}
    {i === 1 && (
      <g>
        <rect x={-6} y={-34} width={58} height={68} rx={6} fill={hexA(C.cyan, 0.12)} stroke={C.cyan} strokeWidth={3} />
        {[-18, 0, 18].map((y) => (
          <rect key={y} x={4} y={y - 4} width={38} height={8} rx={3} fill={hexA(C.cyan, 0.6)} />
        ))}
        <path d="M -52 0 L -14 0" stroke={C.ink} strokeWidth={4} />
        <path d="M -22 -8 L -12 0 L -22 8" fill="none" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
      </g>
    )}
    {i === 2 && (
      <g>
        <rect x={-48} y={-24} width={56} height={48} rx={6} fill={hexA(C.amber, 0.16)} stroke={C.amber} strokeWidth={3} />
        <text x={-20} y={8} textAnchor="middle" style={mono(20, C.amber, { fontWeight: 800 })}>
          f()
        </text>
        <path d="M 14 -18 C 54 -30, 54 30, 14 18" fill="none" stroke={C.ink} strokeWidth={4} />
        <path d="M 22 10 L 12 18 L 22 26" fill="none" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
      </g>
    )}
    {i === 3 && (
      <g>
        <path d="M 0 -38 L 40 -20 L 40 20 L 0 38 L -40 20 L -40 -20 Z" fill={hexA(C.amber, 0.14)} stroke={C.amber} strokeWidth={3} strokeLinejoin="round" />
        <path d="M -40 -20 L 0 -2 L 40 -20 M 0 -2 L 0 38" fill="none" stroke={C.amber} strokeWidth={3} />
      </g>
    )}
    {i === 4 && (
      <g>
        {[-22, 0, 22].map((y, k) => (
          <g key={y}>
            <line x1={-44} y1={y} x2={44} y2={y} stroke={hexA(C.muted, 0.8)} strokeWidth={4} strokeLinecap="round" />
            <circle cx={[-16, 22, -30][k]} cy={y} r={9} fill={C.cyan} />
          </g>
        ))}
      </g>
    )}
  </svg>
);
const TOOL_LABELS = ['logging & error codes', 'structs & pointers', 'callbacks', 'components', 'settings'];

/** a chef's knife and a pan */
const KnifePan: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <g transform="translate(-40 0) rotate(-35)">
      <path d="M -6 -60 L 6 -60 L 8 20 L -8 20 Z" fill="#d6dbe4" stroke="#8a919c" strokeWidth={2} />
      <rect x={-7} y={20} width={14} height={36} rx={4} fill="#5a3a22" />
    </g>
    <g transform="translate(40 6)">
      <ellipse cx={0} cy={0} rx={38} ry={30} fill="#2b2f36" stroke="#6b717c" strokeWidth={3} />
      <ellipse cx={0} cy={-2} rx={28} ry={21} fill="#1b1e23" />
      <rect x={34} y={-6} width={50} height={12} rx={5} fill="#3a3f48" transform="rotate(-20 34 0)" />
    </g>
  </g>
);

export const What: React.FC = () => {
  const t = useT();
  const W = WHAT;
  const TW = 300;
  const TG = 30;
  const TX0 = (1920 - (5 * TW + 4 * TG)) / 2;
  const recipes = ['soup', 'omelette', 'stir-fry'];
  const RX = [820, 1150, 1480];
  const KX = 330;
  const KY = 760;
  return (
    <IntroFrame frames={frames('what')} t={t} kicker="What core skills are" captions={W.captions}>
      <div style={{ position: 'absolute', top: 130, width: '100%', textAlign: 'center', ...GRAD_TEXT, fontSize: 112, fontWeight: 800, letterSpacing: '.03em', ...fadeUp(after(t, W.title, 0.6), 20) }}>core skills</div>
      <div style={{ position: 'absolute', top: 272, width: '100%', textAlign: 'center', fontSize: 40, color: C.ink, ...fadeUp(after(t, W.sub, 0.5), 12) }}>the everyday tools of ESP-IDF</div>
      {W.tools.map((at, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: TX0 + i * (TW + TG),
            top: 360,
            width: TW,
            height: 190,
            boxSizing: 'border-box',
            borderRadius: 18,
            background: hexA(C.purple, 0.14),
            border: `1px solid ${hexA(C.cyan, 0.3)}`,
            display: 'grid',
            justifyItems: 'center',
            alignContent: 'center',
            gap: 10,
            ...fadeUp(after(t, at, 0.4), 20),
          }}
        >
          <ToolIcon i={i} />
          <span style={{ fontSize: 26, fontWeight: 600, color: C.ink }}>{TOOL_LABELS[i]}</span>
        </div>
      ))}
      {/* the kitchen: the knife and pan go into every recipe */}
      <svg width={1920} height={1080} style={{ position: 'absolute', left: 0, top: 0 }}>
        <g opacity={after(t, W.knife, 0.5)}>
          <g transform={`translate(${KX} ${KY})`}>
            <KnifePan scale={1.3} />
          </g>
          <text x={KX} y={KY + 110} textAnchor="middle" style={mono(26, C.ink, { fontWeight: 700 })}>
            kitchen basics
          </text>
          {recipes.map((r, i) => (
            <g key={r} opacity={after(t, W.learn + 0.2 * i, 0.4)}>
              <rect x={RX[i] - 140} y={KY - 110} width={280} height={240} rx={16} fill={hexA('#fff', 0.06)} stroke={hexA(C.muted, 0.5)} />
              <text x={RX[i]} y={KY - 64} textAnchor="middle" style={mono(28, C.ink, { fontWeight: 700 })}>
                {r}
              </text>
              {[0, 1, 2].map((k) => (
                <rect key={k} x={RX[i] - 110} y={KY + 70 + k * 16} width={[200, 150, 180][k]} height={6} rx={3} fill={hexA(C.muted, 0.35)} />
              ))}
            </g>
          ))}
          {recipes.map((r, i) => {
            const u = clamp01((t - W.recipes[i]) / 0.5);
            if (u <= 0) return null;
            const e = 1 - (1 - u) ** 3;
            const x = KX + (RX[i] - KX) * e;
            const y = KY - 140 * Math.sin(Math.PI * e) + 10 * e;
            return (
              <g key={`f${r}`} transform={`translate(${x} ${y})`}>
                <KnifePan scale={0.6} />
              </g>
            );
          })}
        </g>
      </svg>
    </IntroFrame>
  );
};

// ── 3. map ─────────────────────────────────────────────────────────────────

const SW = 280;
const SG = 20;
const SX0 = (1920 - (6 * SW + 5 * SG)) / 2;
const STOP = 150;

/** the module's six cards in a strip, with the two parts bracketed above */
const Strip: React.FC<{ t: number }> = ({ t }) => {
  const M = MAP;
  let cur = -1;
  M.cards.forEach((c, i) => {
    if (t >= c.at) cur = i;
  });
  const primers = t >= M.views[3] && t < M.views[4];
  const parts = [
    { label: '1 · theory', from: 0, to: 4, at: M.theory },
    { label: '2 · build', from: 5, to: 5, at: M.cards[5].at },
  ];
  return (
    <>
      {parts.map((p) => {
        const x0 = SX0 + p.from * (SW + SG);
        const x1 = SX0 + p.to * (SW + SG) + SW;
        const on = after(t, p.at, 0.4);
        const col = on > 0.5 ? C.cyan : C.muted;
        return (
          <div key={p.label} style={{ position: 'absolute', left: x0, width: x1 - x0, top: STOP - 50, opacity: (0.35 + 0.65 * on) * after(t, M.in, 0.4) }}>
            <div style={{ ...mono(22, col, { fontWeight: 700, letterSpacing: '.18em' }), textAlign: 'center', textTransform: 'uppercase' }}>{p.label}</div>
            <div style={{ marginTop: 6, height: 10, borderTop: `2px solid ${hexA(col, 0.7)}`, borderLeft: `2px solid ${hexA(col, 0.7)}`, borderRight: `2px solid ${hexA(col, 0.7)}`, borderRadius: '6px 6px 0 0' }} />
          </div>
        );
      })}
      {M.cards.map((c, i) => {
        const appear = after(t, M.in + 0.08 * i, 0.4);
        const lit = after(t, c.at, 0.4);
        const glow = (i === cur && !primers) || (primers && (i === 1 || i === 2)) ? 1 : 0;
        const [pre, rest] = c.title.startsWith('C primer: ') ? ['C primer: ', c.title.slice(10)] : ['', c.title];
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: SX0 + i * (SW + SG),
              top: STOP,
              width: SW,
              height: 104,
              boxSizing: 'border-box',
              padding: '10px 14px',
              borderRadius: 14,
              background: `linear-gradient(165deg, ${hexA(C.purple, 0.1 + 0.14 * lit)}, ${hexA('#0a0420', 0.85)})`,
              border: `${glow ? 2 : 1}px solid ${glow ? hexA(C.cyan, 0.9) : `rgba(255,255,255,${0.08 + 0.1 * lit})`}`,
              boxShadow: glow ? `0 0 34px ${hexA(C.cyan, 0.35)}` : 'none',
              opacity: (0.4 + 0.6 * Math.max(lit, glow)) * appear,
              transform: `translateY(${(1 - appear) * 16}px)`,
              display: 'flex',
              gap: 10,
            }}
          >
            <span style={mono(16, hexA(C.amber, 0.9), { fontWeight: 700 })}>{String(i + 1).padStart(2, '0')}</span>
            <span style={{ fontSize: 22, fontWeight: 700, color: C.ink, lineHeight: 1.2 }}>
              {pre && <span style={{ color: primers ? C.cyan : C.muted }}>{pre}</span>}
              {rest}
            </span>
          </div>
        );
      })}
    </>
  );
};

const Def: React.FC<{ term: string; def: string; p: number; color?: string; size?: number; style?: React.CSSProperties }> = ({ term, def, p, color = C.cyan, size = 32, style }) => (
  <div style={{ ...fadeUp(p, 12), ...style }}>
    <span style={mono(size, color, { fontWeight: 800 })}>{term}</span>
    <span style={{ fontSize: size, color: C.ink }}> = {def}</span>
  </div>
);

/** stage 0: a module in two parts */
const Overview: React.FC<{ t: number }> = ({ t }) => {
  const M = MAP;
  const th = after(t, M.theory, 0.4);
  const block = (on: number): React.CSSProperties => ({
    position: 'absolute',
    top: 450,
    height: 330,
    boxSizing: 'border-box',
    borderRadius: 22,
    padding: '28px 34px',
    background: `linear-gradient(165deg, ${hexA(C.purple, 0.1 + 0.15 * on)}, ${hexA('#0a0420', 0.85)})`,
    border: `${on > 0.5 ? 2 : 1}px solid ${on > 0.5 ? hexA(C.cyan, 0.8) : 'rgba(255,255,255,.1)'}`,
    opacity: 0.4 + 0.6 * on,
    display: 'grid',
    alignContent: 'start',
    gap: 18,
  });
  return (
    <AbsoluteFill>
      <Def term="module" def="a group of videos on one topic" p={after(t, M.in, 0.5)} style={{ position: 'absolute', top: 340, width: '100%', textAlign: 'center' }} />
      <div style={{ ...block(th), left: 230, width: 960 }}>
        <span style={mono(26, C.cyan, { fontWeight: 700, letterSpacing: '.18em' })}>1 · THEORY</span>
        <span style={{ fontSize: 36, color: C.ink, fontWeight: 600 }}>five short animated videos, one skill each</span>
        <div style={{ display: 'flex', gap: 20, marginTop: 10 }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} style={{ width: 160, height: 110, borderRadius: 12, background: hexA('#000', 0.35), border: `1px solid ${hexA(C.cyan, 0.3)}`, display: 'grid', placeItems: 'center', ...fadeUp(after(t, M.theory + 0.15 * i, 0.35), 10) }}>
              <ToolIcon i={i} size={0.9} />
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...block(0), left: 1230, width: 460 }}>
        <span style={mono(26, C.muted, { fontWeight: 700, letterSpacing: '.18em' })}>2 · BUILD</span>
        <span style={{ fontSize: 32, color: C.ink, fontWeight: 600 }}>an AI agent writes an app with these skills</span>
      </div>
    </AbsoluteFill>
  );
};

/** stage 1: logging: messages in the monitor, a level and a tag */
const Logging: React.FC<{ t: number }> = ({ t }) => {
  const M = MAP;
  const lv = after(t, M.level, 0.4);
  const tg = after(t, M.tag, 0.4);
  const big = LOG_RUN[1];
  const box = (p: number, c: string): React.CSSProperties => ({ outline: `3px solid ${hexA(c, p)}`, outlineOffset: 4, borderRadius: 4 });
  return (
    <AbsoluteFill>
      <Def term="logging" def="your program writes short messages · you see them in the monitor" p={after(t, M.views[1], 0.5)} size={30} style={{ position: 'absolute', top: 300, width: '100%', textAlign: 'center' }} />
      <div style={{ position: 'absolute', left: 260, top: 360 }}>
        <Monitor t={t} width={1400} size={25} rows={LOG_RUN.map((line, i) => ({ line, at: M.logLines[i] }))} footnote={QEMU_LABEL} />
      </div>
      {/* one line, pulled apart */}
      <div style={{ position: 'absolute', top: 700, width: '100%', display: 'grid', justifyItems: 'center', opacity: lv }}>
        <div style={{ ...mono(44, LEVEL_COLOR[big.level], { fontWeight: 600 }), whiteSpace: 'pre' }}>
          <span style={box(lv, C.ink)}>{big.level}</span> <span style={{ color: hexA(LEVEL_COLOR.I, 0.6) }}>({big.time})</span> <span style={box(tg, C.ink)}>{big.tag}</span>: {big.msg}
        </div>
        <div style={{ display: 'flex', gap: 60, marginTop: 22 }}>
          <span style={{ fontSize: 28, color: C.ink, ...fadeUp(lv, 8) }}>
            <b style={{ color: GREEN }}>I</b> = the level: how serious it is
          </span>
          <span style={{ ...mono(22, C.muted), alignSelf: 'center', ...fadeUp(lv, 8) }}>(2801) = ms since start</span>
          <span style={{ fontSize: 28, color: C.ink, ...fadeUp(tg, 8) }}>
            <b style={{ color: C.cyan }}>button</b> = the tag: which part wrote it
          </span>
        </div>
        <div style={{ display: 'flex', gap: 28, marginTop: 22, ...fadeUp(after(t, M.serious, 0.4), 8) }}>
          {(
            [
              ['E', 'error', RED],
              ['W', 'warning', YELLOW],
              ['I', 'info', GREEN],
            ] as const
          ).map(([l, n, c]) => (
            <Chip key={l} color={c} size={26}>
              {l} · {n}
            </Chip>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** stage 2: esp_err_t: the result a call hands back */
const ErrT: React.FC<{ t: number }> = ({ t }) => {
  const M = MAP;
  const res = after(t, M.result, 0.5);
  const ok = after(t, M.ok, 0.4);
  const bad = after(t, M.errName, 0.4);
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: 'absolute', left: 0, top: 0 }}>
        <rect x={180} y={420} width={420} height={150} rx={18} fill={hexA(C.cyan, 0.1)} stroke={C.cyan} strokeWidth={2} />
        <text x={390} y={505} textAnchor="middle" style={mono(32, C.ink, { fontWeight: 700 })}>
          an ESP-IDF call
        </text>
        <g opacity={res}>
          <line x1={600} y1={495} x2={600 + 200 * res} y2={495} stroke={C.ink} strokeWidth={4} />
          <path d="M 790 483 L 806 495 L 790 507" fill="none" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
          <text x={700} y={470} textAnchor="middle" style={mono(24, C.muted)}>
            hands back
          </text>
        </g>
      </svg>
      <div style={{ position: 'absolute', left: 830, top: 360, width: 900, display: 'grid', gap: 22, ...fadeUp(res, 14) }}>
        <div style={{ ...mono(34, C.ink, { fontWeight: 700 }), whiteSpace: 'pre' }}>
          a result: {highlightC('esp_err_t')}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22, ...fadeUp(ok, 10) }}>
          <Chip color={GREEN} size={34}>
            ESP_OK
          </Chip>
          <span style={{ fontSize: 30, color: C.ink }}>✓ nothing went wrong</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22, ...fadeUp(bad, 10) }}>
          <Chip color={RED} size={34}>
            ESP_ERR_INVALID_ARG
          </Chip>
          <span style={{ fontSize: 30, color: C.ink }}>an error code with a name</span>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 260, top: 660, ...fadeUp(after(t, M.errName + 0.5, 0.4), 12) }}>
        <Monitor t={t} width={1400} size={25} rows={LOG_ERROR.map((line) => ({ line, at: M.errName + 0.5 }))} footnote="recorded in QEMU (ESP32 emulator) · the LED set up on GPIO 34 by mistake" />
      </div>
    </AbsoluteFill>
  );
};

/** stage 3: the C primers */
const Primers: React.FC<{ t: number }> = ({ t }) => {
  const M = MAP;
  const code = ['void app_main(void)', '{', '    printf("Hello world!\\n");', '}'];
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 300, top: 360, ...GRAD_TEXT, fontSize: 300, fontWeight: 800, lineHeight: 1, ...fadeUp(after(t, M.views[3], 0.5), 20) }}>C</div>
      <div style={{ position: 'absolute', left: 620, top: 400, display: 'grid', gap: 26 }}>
        <Def term="C primer" def="a short lesson on C" p={after(t, M.primers, 0.4)} size={40} />
        <div style={{ fontSize: 32, color: C.ink, ...fadeUp(after(t, M.lesson, 0.4), 10) }}>C = the language ESP-IDF code is written in</div>
        <div style={{ ...fadeUp(after(t, M.lesson + 0.6, 0.4), 10), padding: '18px 26px', borderRadius: 14, background: '#0b0818', border: `1px solid ${hexA(C.cyan, 0.3)}` }}>
          {code.map((l) => (
            <div key={l} style={{ ...mono(30, C.ink), whiteSpace: 'pre', lineHeight: 1.5 }}>
              {highlightC(l)}
            </div>
          ))}
          <div style={{ ...mono(18, C.muted), marginTop: 6 }}>C you have already seen · Your first project</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** stage 4: a struct keeps settings together; a pointer says where it is in memory */
const StructPointer: React.FC<{ t: number }> = ({ t }) => {
  const M = MAP;
  const rows = [
    ['pin', '18'],
    ['pressed', '0 (low)'],
    ['long press', '1500 ms'],
  ];
  const wrap = after(t, M.together, 0.4);
  const named = after(t, M.structName, 0.4);
  const ptr = clamp01((t - M.pointer) / 0.7);
  const mem = after(t, M.memory, 0.5);
  // the struct box sits over memory cells 5–7
  const CELL = 92;
  const CX0 = 260;
  const SXL = CX0 + 5 * CELL;
  return (
    <AbsoluteFill>
      {/* the call */}
      <div style={{ position: 'absolute', left: 180, top: 400, width: 330, padding: '24px 20px', boxSizing: 'border-box', borderRadius: 18, background: hexA(C.cyan, 0.1), border: `2px solid ${C.cyan}`, textAlign: 'center', ...fadeUp(after(t, M.views[4], 0.4), 10) }}>
        <div style={mono(28, C.ink, { fontWeight: 700 })}>a call</div>
        <div style={{ fontSize: 24, color: '#cfd6ff', marginTop: 6 }}>sets up the button</div>
      </div>
      {/* the struct */}
      <div
        style={{
          position: 'absolute',
          left: SXL,
          top: 340,
          width: 3 * CELL + 200,
          boxSizing: 'border-box',
          padding: '16px 22px',
          borderRadius: 16,
          border: `3px solid ${hexA(C.cyan, 0.15 + 0.85 * wrap)}`,
          background: hexA(C.cyan, 0.06 * wrap),
        }}
      >
        <div style={{ ...mono(26, C.cyan, { fontWeight: 800 }), height: 36, opacity: named }}>button settings</div>
        {rows.map(([k, v], i) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', ...mono(30, C.ink), lineHeight: 1.6, ...fadeUp(after(t, M.struct + 0.25 * i, 0.35), 8) }}>
            <span style={{ color: C.muted }}>{k}</span>
            <b style={{ color: C.amber }}>{v}</b>
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', left: SXL + 3 * CELL + 230, top: 380, width: 520, display: 'grid', gap: 20 }}>
        <Def term="struct" def="settings kept together under one name" p={wrap} size={28} />
        <Def term="pointer" def="where it is in memory" p={after(t, M.pointer + 0.4, 0.4)} size={28} />
      </div>
      {/* memory */}
      <svg width={1920} height={1080} style={{ position: 'absolute', left: 0, top: 0 }}>
        <g opacity={mem}>
          {Array.from({ length: 14 }, (_, i) => (
            <rect key={i} x={CX0 + i * CELL} y={720} width={CELL - 8} height={70} rx={8} fill={i >= 5 && i < 8 ? hexA(C.cyan, 0.35) : hexA('#fff', 0.05)} stroke={i >= 5 && i < 8 ? C.cyan : hexA(C.muted, 0.4)} />
          ))}
          <text x={CX0} y={830} style={mono(26, C.muted)}>
            memory
          </text>
          <path d={`M ${SXL} 562 L ${SXL} 716 M ${SXL + 3 * CELL + 200} 562 L ${SXL + 3 * CELL - 8} 716`} fill="none" stroke={hexA(C.cyan, 0.6)} strokeWidth={2} strokeDasharray="6 6" />
        </g>
        {/* the pointer: an arrow from the call to the struct */}
        {ptr > 0 && (
          <g>
            <path d={`M 510 470 C 600 470, ${SXL - 80} 470, ${SXL - 8} 470`} fill="none" stroke={C.ink} strokeWidth={5} pathLength={1} strokeDasharray={`${ptr} 1`} />
            {ptr >= 1 && <path d={`M ${SXL - 24} 456 L ${SXL - 6} 470 L ${SXL - 24} 484`} fill="none" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />}
            <text x={(510 + SXL) / 2} y={450} textAnchor="middle" style={mono(24, C.ink, { fontWeight: 700 })} opacity={ptr}>
              pointer
            </text>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

/** stage 5: a callback: your function, handed over, run when something happens */
const Callback: React.FC<{ t: number }> = ({ t }) => {
  const M = MAP;
  const fnIn = after(t, M.views[5], 0.4);
  const hand = clamp01((t - M.handOver) / 0.9);
  const e = hand * hand * (3 - 2 * hand);
  const pressOn = t >= M.happens && t < M.longPress + 0.6;
  const hold = t >= M.happens ? clamp01((t - M.happens) / Math.max(0.3, M.longPress - M.happens)) : 0;
  const runs = t >= M.longPress;
  const OX = 1100;
  const OY = 360;
  // the card travels from the left into the slot in the other code's box
  const cx = 230 + (OX + 40 - 230) * e;
  const cy = 420 + (OY + 100 - 420) * e - 120 * Math.sin(Math.PI * e);
  return (
    <AbsoluteFill>
      {/* the other code */}
      <div style={{ position: 'absolute', left: OX, top: OY, width: 560, height: 420, boxSizing: 'border-box', borderRadius: 20, border: `2px solid ${hexA(C.cyan, 0.7)}`, background: hexA(C.cyan, 0.06), padding: '18px 24px', ...fadeUp(fnIn, 10) }}>
        <div style={mono(26, C.cyan, { fontWeight: 700 })}>other code · the button code</div>
        <div style={{ position: 'absolute', left: 40, top: 100, width: 330, height: 120, borderRadius: 14, border: `2px dashed ${hexA(C.muted, 0.6)}` }} />
        <div style={{ position: 'absolute', left: 50, top: 240, ...mono(20, C.muted) }}>calls it when something happens</div>
        <svg width={160} height={160} viewBox="-80 -80 160 160" style={{ position: 'absolute', right: 20, top: 260 }}>
          <TactSwitch x={0} y={0} press={pressOn ? 1 : 0} size={80} />
          {hold > 0 && <circle cx={0} cy={0} r={62} fill="none" stroke={hold >= 1 ? GREEN : C.amber} strokeWidth={6} pathLength={1} strokeDasharray={`${hold} 1`} transform="rotate(-90)" />}
        </svg>
      </div>
      {/* your function */}
      <div
        style={{
          position: 'absolute',
          left: cx,
          top: cy,
          width: 330,
          height: 120,
          boxSizing: 'border-box',
          borderRadius: 14,
          padding: '14px 20px',
          background: hexA(C.amber, runs ? 0.3 : 0.14),
          border: `2px solid ${C.amber}`,
          boxShadow: runs ? `0 0 40px ${hexA(C.amber, 0.5)}` : 'none',
          opacity: fnIn,
        }}
      >
        <div style={mono(26, C.amber, { fontWeight: 800 })}>your function</div>
        <div style={{ fontSize: 24, color: C.ink, marginTop: 4 }}>{runs ? '▶ runs: blinks the LED' : 'blinks the LED'}</div>
      </div>
      <div style={{ position: 'absolute', left: OX + 60, top: OY + 285, opacity: (runs ? 1 : 0.3) * fnIn }}>
        <Led brightness={runs && sq(t - M.longPress, 0.5) ? 1 : 0} size={110} color={RED_LED} />
      </div>
      <div style={{ position: 'absolute', left: 200, top: 640, width: 820, display: 'grid', gap: 18 }}>
        <Def term="function" def="a named block of code" p={after(t, M.fn, 0.4)} size={28} color={C.amber} />
        <Def term="callback" def="your function, handed over, run for you when something happens" p={after(t, M.handOver + 0.6, 0.4)} size={28} color={C.amber} />
      </div>
    </AbsoluteFill>
  );
};

/** stage 6: a component from the registry, added to your project */
const Component: React.FC<{ t: number }> = ({ t }) => {
  const M = MAP;
  const names = ['espressif/button', 'espressif/led_strip', 'espressif/knob', 'espressif/cjson', 'espressif/mdns', 'espressif/esp-dsp'];
  const pk = after(t, M.pkg, 0.4);
  const fly = clamp01((t - M.add) / 0.9);
  const e = fly * fly * (3 - 2 * fly);
  const reg = after(t, M.registry, 0.4);
  const GX = 184;
  const GY = 410;
  const TW = 236;
  const TH = 120;
  const from = { x: GX, y: GY };
  const to = { x: 1160, y: 480 };
  return (
    <AbsoluteFill>
      {/* the registry */}
      <div style={{ position: 'absolute', left: 160, top: 320, width: 820, height: 420, boxSizing: 'border-box', borderRadius: 18, background: '#0b0818', border: `${reg > 0.5 ? 2 : 1}px solid ${hexA(C.cyan, 0.35 + 0.55 * reg)}`, boxShadow: reg > 0.5 ? `0 0 40px ${hexA(C.cyan, 0.3)}` : 'none', ...fadeUp(after(t, M.views[6], 0.4), 10) }}>
        <div style={{ padding: '14px 24px', borderBottom: `1px solid ${hexA(C.cyan, 0.25)}`, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ fontSize: 28, fontWeight: 700, color: C.ink }}>ESP Component Registry</span>
          <span style={mono(20, C.cyan)}>components.espressif.com</span>
        </div>
      </div>
      {names.map((n, i) => {
        const x = GX + (i % 3) * (TW + 16);
        const y = GY + Math.floor(i / 3) * (TH + 16);
        const hot = i === 0 ? pk : 0;
        return (
          <div key={n} style={{ position: 'absolute', left: x, top: y, width: TW, height: TH, boxSizing: 'border-box', borderRadius: 12, padding: '12px 14px', background: hexA(hot ? C.amber : C.purple, hot ? 0.18 : 0.12), border: `${hot > 0.5 ? 2 : 1}px solid ${hot > 0.5 ? C.amber : 'rgba(255,255,255,.1)'}`, opacity: after(t, M.views[6] + 0.1 * i, 0.3) }}>
            <div style={mono(19, C.ink, { fontWeight: 700 })}>{n}</div>
            {i === 0 && <div style={{ fontSize: 19, color: '#cfd6ff', marginTop: 8, opacity: pk }}>short and long presses</div>}
          </div>
        );
      })}
      {/* your project */}
      <div style={{ position: 'absolute', left: 1130, top: 320, width: 620, height: 420, boxSizing: 'border-box', borderRadius: 18, background: hexA(C.purple, 0.12), border: '1px solid rgba(255,255,255,.12)', padding: '16px 24px', ...fadeUp(after(t, M.views[6] + 0.3, 0.4), 10) }}>
        <div style={{ fontSize: 28, fontWeight: 700, color: C.ink }}>your project</div>
        <div style={{ ...mono(24, C.ink), marginTop: 20, padding: '12px 16px', borderRadius: 10, background: hexA('#000', 0.3), width: 340 }}>
          main/ <span style={{ color: C.muted }}>· your code</span>
        </div>
        <div style={{ ...mono(20, GREEN), position: 'absolute', left: 30, bottom: 24, opacity: fly >= 1 ? 1 : 0 }}>✓ added: ready-made code</div>
      </div>
      {fly > 0 && (
        <div style={{ position: 'absolute', left: from.x + (to.x - from.x) * e, top: from.y + (to.y - from.y) * e - 90 * Math.sin(Math.PI * e), width: TW + 60 * e, height: TH - 30 * e, boxSizing: 'border-box', borderRadius: 12, padding: '12px 14px', background: hexA(C.amber, 0.2), border: `2px solid ${C.amber}`, boxShadow: `0 10px 30px rgba(0,0,0,.5)` }}>
          <div style={mono(19, C.ink, { fontWeight: 700 })}>espressif/button</div>
        </div>
      )}
      <div style={{ position: 'absolute', left: 160, top: 770, width: 1600, display: 'flex', justifyContent: 'space-between' }}>
        <Def term="component" def="ready-made code you add to your project" p={after(t, M.pkg + 0.3, 0.4)} size={28} color={C.amber} />
        <Def term="registry" def="Espressif’s online catalogue of them" p={reg} size={28} />
      </div>
    </AbsoluteFill>
  );
};

/** stage 7: menuconfig: change a setting in a menu, not in your code */
const Menuconfig: React.FC<{ t: number }> = ({ t }) => {
  const M = MAP;
  const opts = ['No output', 'Error', 'Warning', 'Info', 'Debug', 'Verbose'];
  const glide = clamp01((t - M.choose) / 0.5);
  const sel = 3 - glide; // Info → Warning
  const ROW = 50;
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 150, top: 310, width: 640, boxSizing: 'border-box', borderRadius: 18, background: '#0d1230', border: `1px solid ${hexA(C.cyan, 0.4)}`, padding: '18px 26px', ...fadeUp(after(t, M.menu, 0.4), 12) }}>
        <div style={mono(26, C.cyan, { fontWeight: 800 })}>menuconfig</div>
        <div style={{ ...mono(18, C.muted), marginTop: 4 }}>Component config → Log → Log Level</div>
        <div style={{ fontSize: 28, fontWeight: 700, color: C.ink, margin: '16px 0 10px' }}>Default log verbosity</div>
        <div style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', left: -8, right: -8, top: sel * ROW, height: ROW - 6, borderRadius: 10, background: hexA(C.amber, 0.2), border: `2px solid ${C.amber}` }} />
          {opts.map((o, i) => (
            <div key={o} style={{ position: 'relative', height: ROW, display: 'flex', alignItems: 'center', gap: 16, ...mono(26, C.ink) }}>
              <span style={{ color: Math.round(sel) === i ? C.amber : C.muted }}>{Math.round(sel) === i ? '(●)' : '( )'}</span>
              {o}
              {o === 'Info' && <span style={{ ...mono(18, C.muted) }}>the default</span>}
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 840, top: 310 }}>
        <div style={{ position: 'relative', height: 250 }}>
          <div style={{ position: 'absolute', opacity: 1 - after(t, M.choose + 0.5, 0.4) }}>
            <Monitor t={t} width={960} size={22} rows={LOG_RUN.map((line) => ({ line, at: M.views[7] + 0.3 }))} title="monitor · with Info" minRows={5} />
          </div>
          <div style={{ position: 'absolute', opacity: after(t, M.choose + 0.5, 0.4) }}>
            <Monitor t={t} width={960} size={22} rows={LOG_WARN.map((line) => ({ line, at: M.choose + 0.5 }))} title="monitor · with Warning: the info lines are gone" minRows={5} />
          </div>
        </div>
        <div style={{ ...mono(17, C.muted), textAlign: 'right' }}>{QEMU_LABEL}</div>
        <div style={{ display: 'flex', gap: 20, alignItems: 'center', marginTop: 26, ...fadeUp(after(t, M.untouched, 0.4), 10) }}>
          <Chip color={C.cyan} size={26}>
            main.c
          </Chip>
          <span style={{ fontSize: 28, color: GREEN }}>✓ your code: not touched</span>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 150, top: 820, width: 1620 }}>
        <Def term="setting" def="a choice that gets built into your program" p={after(t, M.setting, 0.4)} size={30} />
      </div>
    </AbsoluteFill>
  );
};

/** stage 8: the build: prompt → AI agent → code → the real board */
const BuildStage: React.FC<{ t: number }> = ({ t }) => {
  const M = MAP;
  const p0 = after(t, M.views[8], 0.4);
  const ag = after(t, M.agent, 0.4);
  const code = clamp01((t - M.agent - 0.4) / 1.4);
  const bd = after(t, M.board, 0.4);
  const panel: React.CSSProperties = { position: 'absolute', top: 400, height: 260, boxSizing: 'border-box', borderRadius: 16, background: '#0b0818', border: `1px solid ${hexA(C.cyan, 0.35)}`, padding: '16px 20px' };
  const arrow = (x: number, p: number) => (
    <div key={x} style={{ position: 'absolute', left: x, top: 500, ...mono(48, C.muted), opacity: p }}>
      →
    </div>
  );
  return (
    <AbsoluteFill>
      <div style={{ ...panel, left: 170, width: 380, opacity: p0 }}>
        <div style={mono(22, C.amber, { fontWeight: 700 })}>prompt</div>
        {[0.9, 0.7, 0.8].map((wd, i) => (
          <div key={i} style={{ height: 14, width: `${wd * 100}%`, borderRadius: 7, background: hexA(C.amber, 0.5), marginTop: 18 }} />
        ))}
      </div>
      {arrow(575, ag)}
      <div style={{ position: 'absolute', left: 650, top: 440, width: 240, height: 180, borderRadius: 90, display: 'grid', placeItems: 'center', background: hexA(C.purple, 0.25), border: `2px solid ${C.purple}`, ...fadeUp(ag, 10) }}>
        <span style={{ fontSize: 34, fontWeight: 700, color: C.ink }}>AI agent</span>
      </div>
      {arrow(915, ag)}
      <div style={{ ...panel, left: 990, width: 400, opacity: ag }}>
        <div style={mono(22, C.cyan, { fontWeight: 700 })}>main.c</div>
        {[0.7, 0.5, 0.85, 0.6, 0.75, 0.4].map((wd, i) => (
          <div key={i} style={{ height: 12, width: `${wd * 100}%`, marginLeft: i > 0 && i < 5 ? 24 : 0, borderRadius: 6, background: hexA(C.cyan, 0.5), marginTop: 18, opacity: code > i / 6 ? 1 : 0.08 }} />
        ))}
      </div>
      {arrow(1415, bd)}
      <div style={{ position: 'absolute', left: 1480, top: 420, display: 'grid', justifyItems: 'center', gap: 10, ...fadeUp(bd, 10) }}>
        <PartIcon kind="board" />
        <Led brightness={bd > 0.5 && sq(t - M.board, 0.6) ? 1 : 0} size={110} color={RED_LED} />
        <span style={{ fontSize: 26, color: C.ink, fontWeight: 600 }}>the real board</span>
      </div>
      <Def term="build" def="you watch an AI agent write a small app from a prompt, then run it" p={after(t, M.agent, 0.4)} size={30} style={{ position: 'absolute', top: 780, width: '100%', textAlign: 'center' }} />
    </AbsoluteFill>
  );
};

export const Map: React.FC = () => {
  const t = useT();
  return (
    <IntroFrame frames={frames('map')} t={t} kicker="Core skills · the module" captions={MAP.captions}>
      <Strip t={t} />
      <Views t={t} starts={MAP.views} views={[Overview, Logging, ErrT, Primers, StructPointer, Callback, Component, Menuconfig, BuildStage]} />
    </IntroFrame>
  );
};

// ── 4. needs ───────────────────────────────────────────────────────────────

/** box view A: ESP-IDF in VS Code, and the three steps from Your first project */
const Tools: React.FC<{ t: number }> = ({ t }) => {
  const steps = [
    ['build', 'your code → a program'],
    ['flash', 'copied onto the board'],
    ['monitor', 'shows what it prints'],
  ];
  return (
    <div style={{ width: 900, display: 'grid', gap: 18 }}>
      <div style={mono(28, C.ink, { fontWeight: 700 })}>
        ESP-IDF in VS Code <span style={{ color: C.muted, fontWeight: 400 }}>· installed in the Setup module</span>
      </div>
      <div style={{ display: 'flex', gap: 18 }}>
        {steps.map(([n, s], i) => (
          <div key={n} style={{ width: 280, padding: '16px 12px', boxSizing: 'border-box', borderRadius: 14, display: 'grid', justifyItems: 'center', gap: 6, background: hexA(C.purple, 0.2), border: `2px solid ${hexA(C.cyan, 0.7)}`, ...fadeUp(after(t, NEEDS.vscode + 0.3 + 0.25 * i, 0.35), 10) }}>
            <span style={mono(30, C.ink, { fontWeight: 700 })}>{n}</span>
            <span style={{ fontSize: 22, color: '#cfd6ff' }}>{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/** box view B: what this module builds on */
const BuildsOn: React.FC<{ t: number }> = ({ t }) => <Checklist t={t} items={NEEDS.check} size={36} />;

const centred =
  (V: React.FC<{ t: number }>): React.FC<{ t: number }> =>
  ({ t }) => (
    <div style={{ width: '100%', height: '100%', display: 'grid', placeItems: 'center' }}>
      <V t={t} />
    </div>
  );
const NEEDS_VIEWS = [Tools, BuildsOn].map(centred);

export const Needs: React.FC = () => {
  const t = useT();
  const N = NEEDS;
  return (
    <IntroFrame frames={frames('needs')} t={t} kicker="What you need" captions={N.captions}>
      <PartsList t={t} items={N.items} top={150} w={200} cols={7} />
      <div style={{ position: 'absolute', top: 440, width: '100%', display: 'flex', justifyContent: 'center', gap: 24 }}>
        <div style={fadeUp(after(t, N.noNew, 0.4), 10)}>
          <Chip color={GREEN} size={30}>
            ✓ no new parts
          </Chip>
        </div>
        <div style={fadeUp(after(t, N.sameBench, 0.4), 10)}>
          <Chip color={C.cyan} size={30}>
            the bench from Basic GPIO
          </Chip>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 460, top: 540, width: 1000, height: 360 }}>
        <Views t={t} starts={[N.vscode, N.check[0].at - 0.6]} views={NEEDS_VIEWS} />
      </div>
    </IntroFrame>
  );
};

// ── 5. go ──────────────────────────────────────────────────────────────────

export const Go: React.FC = () => {
  const t = useT();
  const at = GO.line;
  const p = after(t, at, 0.7);
  const s = 0.55 + 0.45 * p;
  const card = MAP.cards[GO.card];
  const lines: (LogLine | null)[] = [LOG_RUN[1], LOG_RUN[3], null, LOG_ERROR[1]];
  return (
    <IntroFrame frames={frames('go')} t={t} captions={GO.captions}>
      <AbsoluteFill style={{ display: 'grid', placeItems: 'center', alignContent: 'center', gap: 36 }}>
        <div style={{ ...GRAD_TEXT, fontSize: 96, fontWeight: 800, letterSpacing: '.03em', ...fadeUp(after(t, at - 0.3, 0.5)) }}>First up</div>
        <div
          style={{
            transform: `scale(${s})`,
            opacity: 0.4 + 0.6 * p,
            width: 1100,
            boxSizing: 'border-box',
            borderRadius: 20,
            padding: '26px 30px',
            background: `linear-gradient(165deg, ${hexA(C.purple, 0.22)}, ${hexA('#0a0420', 0.85)})`,
            border: `2px solid ${hexA(C.cyan, 0.9)}`,
            boxShadow: `0 0 ${40 * p}px ${hexA(C.cyan, 0.35 * p)}, 0 20px 60px rgba(0,0,0,.5)`,
            display: 'grid',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
            <span style={mono(20, hexA(C.amber, 0.9), { fontWeight: 700 })}>01</span>
            <span style={{ fontSize: 40, fontWeight: 700, color: C.ink }}>{card.title}</span>
          </div>
          <div style={{ fontSize: 28, color: '#cfd6ff' }}>{GO.promise}</div>
          <div style={{ padding: '14px 20px', borderRadius: 12, background: '#0b0818', border: `1px solid ${hexA(C.cyan, 0.3)}` }}>
            {lines.map((l, i) =>
              l ? (
                <div key={i} style={{ ...mono(24, LEVEL_COLOR[l.level]), whiteSpace: 'pre', lineHeight: 1.6, opacity: after(t, at - 0.2 + 0.3 * i, 0.3) }}>
                  {lineText(l)}
                </div>
              ) : (
                <div key={i} style={{ ...mono(18, C.muted, { fontStyle: 'italic' }), borderTop: `1px dashed ${hexA(C.muted, 0.35)}`, margin: '4px 0', paddingTop: 2, opacity: after(t, at - 0.2 + 0.3 * i, 0.3) }}>
                  another run · the LED set up on GPIO 34 by mistake
                </div>
              ),
            )}
            <div style={{ ...mono(15, C.muted), textAlign: 'right', marginTop: 4 }}>recorded in QEMU (ESP32 emulator)</div>
          </div>
        </div>
        <div style={{ ...mono(26, C.muted), opacity: after(t, at + 0.9, 0.5) }}>
          next: <span style={{ color: C.ink }}>{GO.nextLabel}</span>
        </div>
      </AbsoluteFill>
    </IntroFrame>
  );
};

export const SCENE_COMPONENTS: Record<SceneId, React.FC> = { want: Want, what: What, map: Map, needs: Needs, go: Go };
