/**
 * Course trailer: every scene (STORYBOARD.md).
 *   Hook   a prompt → the agent → main.c; the letterbox flap opens and the LED lights
 *   Goal   what the agent knows vs your goal; by the gate on a battery: awake = flat in days;
 *          sleep until the flap opens = lasts months, a different program
 *   Why    Mair Swartz · Learn ESP32 · your goal → the agent → built the right way
 *   Look   real clips from the course · plain ESP-IDF · no experience needed
 *   Parts  theory → build → on the bench
 *   Plan   the 13 modules, the plan so far · your idea?
 *   Cta    Learn ESP32 · learnesp32.com
 */
import React from 'react';
import { AbsoluteFill, Img, Loop, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Led } from '../../components/Gadgets';
import { C, FONT, GRAD_TEXT, hexA } from '../../theme/palette';
import { after, Chip, clamp01, type Demo, ease, fadeUp, GREEN, IntroFrame, MapCards, mono, viewWeight } from '../intro/kit';
import { CLIPS, CODE, CODE_STEP, CTA, GOAL, HOOK, LOOK, MODULES, PARTS, PLAN, PROMPT, sceneDur, type SceneId, WHY, FPS } from './timeline';

const RED = '#ff5470';
const LED_RED = '#ff4b3a';
const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};
const frames = (id: SceneId) => Math.round(sceneDur(id) * FPS);
const lerp = (a: number, b: number, u: number) => a + (b - a) * clamp01(u);
const sq = (t: number, periodS: number) => ((t % periodS) + periodS) % periodS < periodS / 2;

/** crossfading views */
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

const Sparkle: React.FC<{ size: number; color: string; spin?: number }> = ({ size, color, spin = 0 }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100">
    <g transform={`rotate(${spin})`}>
      <path d="M 0 -42 C 6 -10, 10 -6, 42 0 C 10 6, 6 10, 0 42 C -6 10, -10 6, -42 0 C -10 -6, -6 -10, 0 -42 Z" fill={color} />
    </g>
  </svg>
);

/** the agent's badge: a purple disc with a sparkle that spins while it works */
const AgentBadge: React.FC<{ size?: number; working?: boolean; t: number }> = ({ size = 96, working, t }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size / 2,
      display: 'grid',
      placeItems: 'center',
      background: hexA(C.purple, 0.3),
      border: `2px solid ${hexA(C.purple, 0.9)}`,
      boxShadow: working ? `0 0 40px ${hexA(C.purple, 0.8)}` : undefined,
    }}
  >
    <Sparkle size={size * 0.58} color="#e7d4ff" spin={working ? t * 90 : 0} />
  </div>
);

// ── the letterbox ──────────────────────────────────────────────────────────

/**
 * A wall letterbox seen from the side, cut away. The slot is in the front (right) wall; the flap
 * hangs from its top edge and swings in. A magnet on the flap sits next to a reed switch on the
 * frame; when the flap opens the magnet leaves, the switch opens, and the LED on the front lights.
 *   open 0..1 · led 0..1 · letter 0..1 (an envelope sliding in) · battery 0..1 (shows a battery
 *   inside, its fill level = `charge`) · labels 0..1
 */
const Letterbox: React.FC<{ open: number; led: number; letter?: number; battery?: number; charge?: number; labels?: number; awake?: number; asleep?: number; t: number }> = ({
  open,
  led,
  letter = 0,
  battery = 0,
  charge = 1,
  labels = 0,
  awake = 0,
  asleep = 0,
  t,
}) => {
  const W = 380;
  const H = 440;
  const hingeY = 70;
  const flapLen = 74;
  const ang = 72 * ease(open);
  const closed = open < 0.12;
  const metal = '#3a3456';
  const chargeCol = charge > 0.5 ? GREEN : charge > 0.2 ? C.amber : RED;
  return (
    <g>
      {/* body, cut away */}
      <path d={`M 0 40 L ${W / 2} 0 L ${W + 20} 40 L ${W + 20} 56 L 0 56 Z`} fill="#4a4370" stroke={hexA(C.ink, 0.35)} strokeWidth={2} />
      <rect x={0} y={56} width={W} height={H} rx={6} fill="#120d26" stroke={metal} strokeWidth={10} />
      {/* the slot opening in the front wall */}
      <rect x={W - 6} y={hingeY} width={14} height={flapLen + 6} fill="#120d26" />
      {/* the flap, hinged at the top of the slot */}
      <g transform={`rotate(${ang} ${W} ${hingeY})`}>
        <rect x={W - 4} y={hingeY} width={10} height={flapLen} rx={3} fill="#8b84b8" />
        {/* magnet on the inside face */}
        <rect x={W - 22} y={hingeY + flapLen - 22} width={18} height={20} rx={3} fill={RED} />
        <rect x={W - 22} y={hingeY + flapLen - 12} width={18} height={10} rx={2} fill="#4b6cff" />
      </g>
      <circle cx={W} cy={hingeY} r={5} fill={C.ink} />
      {/* reed switch on the frame, just under the slot */}
      <g transform={`translate(${W - 70} ${hingeY + flapLen + 18})`}>
        <rect x={-34} y={-11} width={68} height={22} rx={11} fill={hexA('#bfe8ff', 0.18)} stroke={hexA('#bfe8ff', 0.7)} strokeWidth={2} />
        <path d={`M -40 0 H -6 L ${closed ? 2 : -2} ${closed ? 0 : -6}`} stroke="#d8c08a" strokeWidth={3} fill="none" />
        <path d={`M 40 0 H 6`} stroke="#d8c08a" strokeWidth={3} fill="none" />
      </g>
      {/* wires to the board */}
      <path d={`M ${W - 110} ${hingeY + flapLen + 18} C ${W - 160} ${hingeY + 140}, 150 260, 150 ${H - 60}`} stroke={hexA(C.magenta, 0.8)} strokeWidth={3} fill="none" />
      <path d={`M ${W - 30} ${hingeY + flapLen + 18} C ${W - 20} 260, ${W - 60} ${H - 110}, 270 ${H - 60}`} stroke={hexA(C.muted, 0.6)} strokeWidth={3} fill="none" />
      <path d={`M 250 ${H - 40} C 300 ${H - 70}, ${W - 30} 300, ${W + 2} 300`} stroke={hexA(C.amber, 0.8)} strokeWidth={3} fill="none" />
      {/* the board */}
      <g transform={`translate(70 ${H - 60})`}>
        <rect x={0} y={0} width={220} height={70} rx={8} fill="#1d3b6a" stroke="#3f6fb5" strokeWidth={2} />
        <rect x={70} y={14} width={80} height={42} rx={4} fill="#17151f" stroke={hexA(C.ink, 0.3)} strokeWidth={1.5} />
        <text x={110} y={41} textAnchor="middle" style={mono(16, hexA(C.ink, 0.8), { fontWeight: 700 })}>
          ESP32
        </text>
        {awake > 0.01 && (
          <circle cx={110} cy={35} r={44} fill="none" stroke={C.cyan} strokeWidth={3} strokeDasharray="60 220" transform={`rotate(${(t * 360) % 360} 110 35)`} opacity={awake} />
        )}
        {asleep > 0.01 && (
          <text x={180} y={-8} style={{ fontFamily: FONT.sans, fontSize: 30, fill: C.cyan, opacity: asleep }}>
            z
          </text>
        )}
      </g>
      {/* battery inside the box */}
      {battery > 0.01 && (
        <g transform={`translate(40 ${H - 190})`} opacity={battery}>
          <rect x={0} y={0} width={110} height={56} rx={8} fill="#0b0818" stroke={charge < 0.12 ? RED : hexA(C.ink, 0.6)} strokeWidth={3} />
          <rect x={110} y={18} width={10} height={20} rx={2} fill={hexA(C.ink, 0.6)} />
          <rect x={6} y={6} width={98 * clamp01(charge)} height={44} rx={4} fill={chargeCol} />
        </g>
      )}
      {/* LED on the front */}
      <g transform={`translate(${W + 16} 300)`}>
        <rect x={-10} y={-14} width={14} height={28} fill={metal} />
        <circle cx={12} cy={0} r={46 * Math.max(led, 0.001)} fill={LED_RED} opacity={0.35 * led} style={{ filter: 'blur(10px)' }} />
        <circle cx={12} cy={0} r={13} fill={led > 0.05 ? '#ff8a7a' : '#5a1a24'} stroke={LED_RED} strokeWidth={2} style={led > 0.05 ? { filter: `drop-shadow(0 0 ${14 * led}px ${LED_RED})` } : undefined} />
      </g>
      {/* an envelope coming in through the slot */}
      {letter > 0.01 && letter < 0.999 && (
        <g transform={`translate(${lerp(W + 140, W - 150, Math.min(1, letter * 1.6))} ${hingeY + 20 + 200 * Math.max(0, letter - 0.6) ** 2 * 6}) rotate(${letter > 0.6 ? (letter - 0.6) * 120 : 0})`}>
          <rect x={-60} y={-18} width={120} height={36} rx={3} fill="#f4efe1" />
          <path d="M -60 -18 L 0 6 L 60 -18" stroke="#b9b09a" strokeWidth={2} fill="none" />
        </g>
      )}
      {/* labels */}
      {labels > 0.01 && (
        <g opacity={labels} style={{ pointerEvents: 'none' }}>
          <text x={W + 40} y={hingeY + 30} style={mono(20, C.muted)}>
            flap + magnet
          </text>
          <text x={W - 70} y={hingeY + flapLen + 58} textAnchor="middle" style={mono(20, C.muted)}>
            switch
          </text>
          <text x={W + 70} y={306} style={mono(20, C.muted)}>
            LED
          </text>
        </g>
      )}
    </g>
  );
};

// ── 1. hook ────────────────────────────────────────────────────────────────

const flapAt = (t: number, t0: number) => {
  // open for ~1.4 s, then close
  const u = t - t0;
  return clamp01(u / 0.35) * (1 - clamp01((u - 1.6) / 0.5));
};

export const Hook: React.FC = () => {
  const t = useT();
  const H = HOOK;
  const typed = Math.floor(clamp01((t - H.type) / H.typeDur) * PROMPT.length);
  const working = t >= H.agent && t < H.code + CODE.length * CODE_STEP;
  const open = flapAt(t, H.open);
  const lit = after(t, H.open + 0.2, 0.15) * (1 - after(t, H.open + 1.75, 0.15));
  return (
    <IntroFrame frames={frames('hook')} t={t} captions={H.captions}>
      {/* the letterbox */}
      <svg width={1920} height={1080} style={{ position: 'absolute', ...fadeUp(after(t, H.in, 0.6)) }}>
        <g transform="translate(150 230) scale(1.18)">
          <Letterbox open={open} led={lit} letter={clamp01((t - H.open) / 1.4)} labels={after(t, H.works, 0.5)} t={t} />
        </g>
      </svg>
      <div style={{ position: 'absolute', left: 300, top: 860, ...fadeUp(after(t, H.works + 0.3, 0.4), 10) }}>
        <Chip color={GREEN} size={34}>
          ✓ works
        </Chip>
      </div>
      {/* the prompt */}
      <div style={{ position: 'absolute', left: 900, top: 110, width: 900, ...fadeUp(after(t, H.in, 0.5)) }}>
        <div style={{ ...mono(18, C.amber, { letterSpacing: '.2em' }), marginBottom: 10 }}>YOU ASK</div>
        <div
          style={{
            boxSizing: 'border-box',
            minHeight: 96,
            borderRadius: 16,
            padding: '20px 26px',
            background: '#0b0818',
            border: `2px solid ${hexA(C.amber, 0.7)}`,
            fontFamily: FONT.sans,
            fontSize: 36,
            lineHeight: 1.3,
            color: C.ink,
          }}
        >
          {PROMPT.slice(0, typed)}
          {typed < PROMPT.length && t >= H.type && <span style={{ color: C.amber }}>▍</span>}
        </div>
      </div>
      {/* the agent */}
      <div style={{ position: 'absolute', left: 900, top: 290, display: 'flex', alignItems: 'center', gap: 18, opacity: after(t, H.agent, 0.4) }}>
        <AgentBadge size={64} working={working} t={t} />
        <span style={{ fontFamily: FONT.sans, fontSize: 28, fontWeight: 700, color: C.ink }}>AI agent</span>
        <span style={mono(20, C.muted)}>{working ? 'writing main.c…' : 'wrote main.c'}</span>
      </div>
      {/* main.c */}
      <div
        style={{
          position: 'absolute',
          left: 900,
          top: 380,
          width: 900,
          boxSizing: 'border-box',
          borderRadius: 16,
          background: '#0b0818',
          border: `1px solid ${hexA(C.cyan, 0.35)}`,
          boxShadow: '0 24px 70px rgba(0,0,0,.55)',
          padding: '12px 0 14px',
          opacity: after(t, H.code - 0.2, 0.4),
        }}
      >
        <div style={{ ...mono(18, C.muted), padding: '0 24px 8px', borderBottom: '1px solid rgba(255,255,255,.08)', marginBottom: 8 }}>main.c</div>
        {CODE.map((line, i) => (
          <div key={i} style={{ height: 25, padding: '0 24px', ...mono(19, C.ink, { whiteSpace: 'pre' }), opacity: t >= H.code + i * CODE_STEP ? 1 : 0 }}>
            {line}
          </div>
        ))}
      </div>
    </IntroFrame>
  );
};

// ── 2. the goal ────────────────────────────────────────────────────────────

/** a simple gate and fence, and the letterbox on a post */
const Gate: React.FC = () => (
  <g stroke={hexA(C.muted, 0.55)} strokeWidth={6} fill="none" strokeLinecap="round">
    <path d="M 0 0 H 520" stroke={hexA(C.muted, 0.35)} />
    {[20, 80, 140].map((x) => (
      <path key={x} d={`M ${x} 0 V -170`} />
    ))}
    <path d="M 0 -60 H 160 M 0 -130 H 160" />
    {/* the gate */}
    <rect x={190} y={-190} width={170} height={190} rx={6} />
    <path d="M 190 -190 L 360 0 M 225 -190 V 0 M 260 -190 V 0 M 295 -190 V 0 M 330 -190 V 0" stroke={hexA(C.muted, 0.35)} />
    {[400, 460].map((x) => (
      <path key={x} d={`M ${x} 0 V -170`} />
    ))}
    <path d="M 380 -60 H 520 M 380 -130 H 520" />
  </g>
);

const PlugCrossed: React.FC<{ p: number }> = ({ p }) => (
  <g opacity={p}>
    <rect x={-34} y={-30} width={68} height={60} rx={10} fill="#0b0818" stroke={hexA(C.ink, 0.6)} strokeWidth={3} />
    <circle cx={-12} cy={0} r={6} fill={hexA(C.ink, 0.6)} />
    <circle cx={12} cy={0} r={6} fill={hexA(C.ink, 0.6)} />
    <path d="M -44 -40 L 44 40" stroke={RED} strokeWidth={7} strokeLinecap="round" />
  </g>
);

/** the program as a picture: steps in a cycle (cyan), one lit at a time */
const Cycle: React.FC<{ steps: { label: string; icon?: string }[]; t: number; p: number; r?: number; speed?: number; color?: string }> = ({ steps, t, p, r = 170, speed = 0.9, color = C.cyan }) => {
  const n = steps.length;
  const cur = Math.floor((t * speed) % n);
  return (
    <div style={{ position: 'relative', width: 2 * r + 260, height: 2 * r + 120, opacity: p }}>
      <svg width={2 * r + 260} height={2 * r + 120} style={{ position: 'absolute' }}>
        <circle cx={r + 130} cy={r + 60} r={r} fill="none" stroke={hexA(color, 0.35)} strokeWidth={3} strokeDasharray="10 10" />
        {/* arrow heads between steps */}
        {steps.map((_, i) => {
          const a = ((i + 0.5) / n) * 2 * Math.PI - Math.PI / 2;
          const x = r + 130 + r * Math.cos(a);
          const y = r + 60 + r * Math.sin(a);
          const deg = (a * 180) / Math.PI + 90;
          return <path key={i} d="M -9 -8 L 7 0 L -9 8" transform={`translate(${x} ${y}) rotate(${deg})`} fill="none" stroke={hexA(color, 0.8)} strokeWidth={3} />;
        })}
      </svg>
      {steps.map((s, i) => {
        const a = (i / n) * 2 * Math.PI - Math.PI / 2;
        const x = r + 130 + r * Math.cos(a);
        const y = r + 60 + r * Math.sin(a);
        const on = i === cur;
        return (
          <div
            key={s.label}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              transform: 'translate(-50%, -50%)',
              padding: '10px 20px',
              borderRadius: 999,
              whiteSpace: 'nowrap',
              background: on ? hexA(color, 0.22) : '#0b0818',
              border: `2px solid ${hexA(color, on ? 1 : 0.45)}`,
              boxShadow: on ? `0 0 26px ${hexA(color, 0.6)}` : undefined,
              ...mono(24, on ? C.ink : hexA(C.ink, 0.75), { fontWeight: 700 }),
            }}
          >
            {s.icon ? `${s.icon} ` : ''}
            {s.label}
          </div>
        );
      })}
    </div>
  );
};

/** g1: what the agent knows (the prompt) vs your goal (not in the prompt) */
const Knows: React.FC<{ t: number }> = ({ t }) => {
  const G = GOAL;
  const goal = after(t, G.aiming, 0.6);
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 900, top: 200, width: 900, display: 'grid', gap: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <AgentBadge size={56} t={t} />
          <span style={mono(20, C.muted, { letterSpacing: '.2em' })}>WHAT THE AGENT KNOWS</span>
        </div>
        <div style={{ borderRadius: 16, padding: '20px 26px', background: '#0b0818', border: `2px solid ${hexA(C.amber, 0.7)}`, fontFamily: FONT.sans, fontSize: 36, color: C.ink }}>{PROMPT}</div>
      </div>
      <div style={{ position: 'absolute', left: 900, top: 520, width: 900, display: 'grid', gap: 18, ...fadeUp(goal, 20) }}>
        <span style={mono(20, C.amber, { letterSpacing: '.2em' })}>WHAT YOU’RE AIMING FOR</span>
        <div style={{ borderRadius: 16, padding: '20px 26px', border: `3px dashed ${hexA(C.amber, 0.9)}`, background: hexA(C.amber, 0.06), fontFamily: FONT.sans, fontSize: 40, fontWeight: 700, color: C.ink }}>
          runs on a battery for months
        </div>
        <span style={mono(20, C.muted)}>not in the prompt</span>
      </div>
    </AbsoluteFill>
  );
};

/** g2: awake all day, checking the flap: the battery is flat in days */
const Drains: React.FC<{ t: number }> = ({ t }) => {
  const G = GOAL;
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 980, top: 170, display: 'grid', justifyItems: 'center', gap: 10 }}>
        <span style={mono(20, C.muted, { letterSpacing: '.2em' })}>THE AGENT’S PROGRAM</span>
        <Cycle steps={[{ label: 'check the flap' }, { label: 'set the LED' }, { label: 'wait 50 ms' }]} t={t - G.battery} p={after(t, G.battery, 0.5)} r={150} speed={2.2} />
        <div style={{ ...mono(24, C.cyan, { fontWeight: 700 }), opacity: after(t, G.battery + 0.4, 0.4) }}>awake all day</div>
      </div>
    </AbsoluteFill>
  );
};

/** g3: sleep until the flap opens */
const Sleeps: React.FC<{ t: number }> = ({ t }) => {
  const G = GOAL;
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 930, top: 150, display: 'grid', justifyItems: 'center', gap: 10 }}>
        <span style={mono(20, C.muted, { letterSpacing: '.2em' })}>A DIFFERENT PROGRAM</span>
        <Cycle steps={[{ label: 'sleep', icon: '☾' }, { label: 'flap opens' }, { label: 'wake' }, { label: 'light the LED' }]} t={t - G.sleep} p={after(t, G.sleep, 0.5)} r={180} speed={0.8} />
      </div>
    </AbsoluteFill>
  );
};

export const Goal: React.FC = () => {
  const t = useT();
  const G = GOAL;
  // the battery: full until "drains", flat by "days"; refilled for the new program, barely moving
  const newProg = t >= G.sleep;
  const charge = newProg ? 1 - 0.04 * clamp01((t - G.sleep) / 6) : 1 - clamp01((t - G.drains) / Math.max(0.6, G.days - G.drains + 0.6));
  const batteryOn = after(t, G.battery, 0.4);
  const scene2 = after(t, G.gate, 0.6);
  const flat = !newProg && t >= G.days;
  return (
    <IntroFrame frames={frames('goal')} t={t} captions={G.captions}>
      {/* the letterbox, by the gate from g2 on */}
      <svg width={1920} height={1080} style={{ position: 'absolute' }}>
        <g transform={`translate(${lerp(150, 120, scene2)} ${lerp(230, 250, scene2)}) scale(${lerp(1.18, 0.95, scene2)})`}>
          <Letterbox open={0} led={0} battery={batteryOn} charge={charge} awake={!newProg ? after(t, G.battery, 0.4) : 0} asleep={newProg ? after(t, G.sleep, 0.4) : 0} t={t} />
        </g>
        <g opacity={scene2}>
          {/* the post */}
          <rect x={290} y={690} width={36} height={190} fill="#4a4370" />
          <g transform="translate(400 880)">
            <Gate />
          </g>
          <g transform="translate(700 560)">
            <PlugCrossed p={after(t, G.socket, 0.4)} />
          </g>
        </g>
      </svg>
      <div style={{ position: 'absolute', left: 640, top: 610, width: 120, textAlign: 'center', ...mono(18, RED), opacity: after(t, G.socket, 0.4) }}>no socket</div>
      {/* battery verdict */}
      <div style={{ position: 'absolute', left: 140, top: 160, ...fadeUp(after(t, G.days, 0.4), 10), opacity: flat ? 1 : 0 }}>
        <Chip color={RED} size={34}>
          ✗ flat in days
        </Chip>
      </div>
      <div style={{ position: 'absolute', left: 140, top: 160, ...fadeUp(after(t, G.months + 0.2, 0.4), 10), opacity: newProg ? after(t, G.sleep + 0.6, 0.4) : 0 }}>
        <Chip color={GREEN} size={34}>
          ✓ lasts months
        </Chip>
      </div>
      <Views t={t} starts={[0, G.battery, G.sleep]} views={[Knows, Drains, Sleeps]} />
    </IntroFrame>
  );
};

// ── 3. why ─────────────────────────────────────────────────────────────────

const TitleCard: React.FC<{ t: number }> = ({ t }) => {
  const W = WHY;
  const name = after(t, W.name, 0.6);
  const course = after(t, W.course, 0.7);
  return (
    <AbsoluteFill style={{ display: 'grid', placeItems: 'center', alignContent: 'center', gap: 40 }}>
      <div style={{ fontFamily: FONT.sans, fontSize: 64, fontWeight: 600, color: C.ink, letterSpacing: '.02em', ...fadeUp(name, 18) }}>Mair Swartz</div>
      <div style={{ ...GRAD_TEXT, fontSize: 200, fontWeight: 800, letterSpacing: '.03em', lineHeight: 1, opacity: course, transform: `scale(${0.92 + 0.08 * course})` }}>Learn ESP32</div>
    </AbsoluteFill>
  );
};

const Steer: React.FC<{ t: number }> = ({ t }) => {
  const W = WHY;
  const a = after(t, W.goal, 0.45);
  const b = after(t, W.agent, 0.45);
  const c = after(t, W.check, 0.45);
  const box = (color: string, p: number): React.CSSProperties => ({
    ...fadeUp(p, 20),
    display: 'grid',
    justifyItems: 'center',
    gap: 18,
    width: 420,
    padding: '34px 20px',
    borderRadius: 22,
    border: `2px solid ${hexA(color, 0.75)}`,
    background: hexA(color, 0.07),
    boxShadow: `0 0 40px ${hexA(color, 0.18 * p)}`,
  });
  const arrow = (p: number) => <span style={{ ...mono(60, hexA(C.muted, 0.8)), opacity: p }}>→</span>;
  return (
    <AbsoluteFill style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 34, paddingBottom: 60 }}>
      <div style={box(C.amber, a)}>
        <span style={{ fontSize: 80, lineHeight: 1, color: C.amber }}>◎</span>
        <span style={{ fontFamily: FONT.sans, fontSize: 40, fontWeight: 700, color: C.ink }}>your goal</span>
      </div>
      {arrow(b)}
      <div style={box(C.purple, b)}>
        <AgentBadge size={84} t={t} />
        <span style={{ fontFamily: FONT.sans, fontSize: 40, fontWeight: 700, color: C.ink }}>the AI agent</span>
      </div>
      {arrow(c)}
      <div style={box(GREEN, c)}>
        <span style={{ fontSize: 80, lineHeight: 1, color: GREEN, fontWeight: 800 }}>✓</span>
        <span style={{ fontFamily: FONT.sans, fontSize: 40, fontWeight: 700, color: C.ink }}>you check it</span>
      </div>
    </AbsoluteFill>
  );
};

export const Why: React.FC = () => {
  const t = useT();
  return (
    <IntroFrame frames={frames('why')} t={t} captions={WHY.captions}>
      <Views t={t} starts={[0, WHY.row]} views={[TitleCard, Steer]} />
    </IntroFrame>
  );
};

// ── 4. the look ────────────────────────────────────────────────────────────

/** a looping, muted clip from the course in a glass frame */
const Clip: React.FC<{ name: string; w: number; style?: React.CSSProperties }> = ({ name, w, style }) => (
  <div
    style={{
      width: w,
      height: (w * 9) / 16,
      borderRadius: 18,
      overflow: 'hidden',
      border: `1px solid ${hexA(C.cyan, 0.35)}`,
      boxShadow: '0 30px 80px rgba(0,0,0,.6)',
      background: '#0b0818',
      ...style,
    }}
  >
    <Loop durationInFrames={6 * FPS}>
      <OffthreadVideo src={staticFile(`course-trailer/${name}.mp4`)} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
    </Loop>
  </div>
);

export const Look: React.FC = () => {
  const t = useT();
  const L = LOOK;
  const back = after(t, L.idf, 0.6);
  const pos = [
    { x: 90, y: 330, r: -4 },
    { x: 660, y: 270, r: 0 },
    { x: 1230, y: 330, r: 4 },
  ];
  return (
    <IntroFrame frames={frames('look')} t={t} kicker="What it’s like" captions={L.captions}>
      {CLIPS.map((c, i) => {
        const p = after(t, L.clips[i], 0.6);
        return (
          <div
            key={c}
            style={{
              position: 'absolute',
              zIndex: i === 1 ? 2 : 1,
              left: pos[i].x,
              top: pos[i].y + (1 - p) * 40 - back * 40,
              opacity: p * (1 - 0.8 * back),
              transform: `rotate(${pos[i].r}deg) scale(${1 - 0.08 * back})`,
              filter: back > 0.01 ? `blur(${3 * back}px)` : undefined,
            }}
          >
            <Clip name={c} w={600} />
          </div>
        );
      })}
      {/* ESP-IDF */}
      <div style={{ position: 'absolute', zIndex: 3, top: 360, width: '100%', display: 'grid', justifyItems: 'center', gap: 26, opacity: after(t, L.idf, 0.5) * (1 - after(t, L.none, 0.5)) }}>
        <div style={{ ...fadeUp(after(t, L.idf, 0.5), 20) }}>
          <Chip color={C.cyan} size={84} solid>
            ESP-IDF
          </Chip>
        </div>
        <div style={{ fontFamily: FONT.sans, fontSize: 44, color: C.ink, ...fadeUp(after(t, L.toolkit, 0.5), 12) }}>Espressif’s own toolkit · in C</div>
      </div>
      {/* no experience */}
      <div style={{ position: 'absolute', zIndex: 3, top: 330, width: '100%', display: 'grid', justifyItems: 'center', gap: 20, ...fadeUp(after(t, L.none, 0.5), 20) }}>
        <div style={{ fontSize: 150, lineHeight: 1, color: GREEN, fontWeight: 800, textShadow: `0 0 50px ${hexA(GREEN, 0.5)}` }}>✓</div>
        <div style={{ fontFamily: FONT.sans, fontSize: 60, fontWeight: 800, color: C.ink }}>no experience needed</div>
        <div style={{ ...mono(28, C.muted), opacity: after(t, L.word, 0.4) }}>every new word explained</div>
      </div>
    </IntroFrame>
  );
};

// ── 5. three parts ─────────────────────────────────────────────────────────

const TheoryDemo: Demo = () => <Clip name="pwm-saw" w={460} style={{ boxShadow: 'none' }} />;
const BuildDemo: Demo = ({ t, on }) => {
  const u = on > 0.5 ? ((t % 4) + 4) % 4 : 0;
  const widths = [0.7, 0.45, 0.8, 0.6, 0.75, 0.5, 0.4];
  return (
    <div style={{ width: 440, borderRadius: 14, background: '#0b0818', border: `1px solid ${hexA(C.cyan, 0.3)}`, padding: '18px 22px', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
        <AgentBadge size={34} working={u > 0.4 && u < 2.8} t={t} />
        <span style={mono(20, C.amber)}>&gt; light the LED when…</span>
      </div>
      {widths.map((wd, i) => (
        <div key={i} style={{ height: 13, width: `${wd * 100}%`, marginLeft: i > 1 && i < 6 ? 26 : 0, borderRadius: 6, background: hexA(C.cyan, 0.5), marginTop: 10, opacity: u > 0.6 + i * 0.3 ? 1 : 0.08 }} />
      ))}
    </div>
  );
};
const BenchDemo: Demo = ({ t, on }) => {
  const live = on > 0.5;
  const corner = (r: number) => ({ position: 'absolute' as const, width: 34, height: 34, borderColor: C.ink, borderStyle: 'solid', borderWidth: 0, transform: `rotate(${r}deg)` });
  return (
    <div style={{ position: 'relative', width: 400, height: 230, display: 'grid', placeItems: 'center' }}>
      {[
        { left: 0, top: 0, r: 0 },
        { right: 0, top: 0, r: 90 },
        { right: 0, bottom: 0, r: 180 },
        { left: 0, bottom: 0, r: 270 },
      ].map(({ r, ...p }, i) => (
        <div key={i} style={{ ...corner(r), ...p, borderTopWidth: 4, borderLeftWidth: 4 }} />
      ))}
      <div style={{ position: 'absolute', left: 18, top: 14, display: 'flex', alignItems: 'center', gap: 8, ...mono(18, C.ink, { fontWeight: 700 }) }}>
        <span style={{ width: 14, height: 14, borderRadius: 7, background: RED, opacity: live && sq(t, 1.2) ? 1 : 0.25 }} />
        REC
      </div>
      <Led brightness={live && sq(t, 1) ? 1 : 0} size={120} color={LED_RED} />
    </div>
  );
};

export const Parts: React.FC = () => {
  const t = useT();
  return (
    <IntroFrame frames={frames('parts')} t={t} kicker="Three parts" captions={PARTS.captions}>
      <MapCards t={t} cards={PARTS.cards} inAt={PARTS.in} cols={3} w={540} h={480} gap={40} top={240} demos={[TheoryDemo, BuildDemo, BenchDemo]} />
    </IntroFrame>
  );
};

// ── 6. the plan ────────────────────────────────────────────────────────────

const TILE_W = 226;
const TILE_GAP = 20;

const Tile: React.FC<{ n: number; title: string; img: string; appear: number; glow: number }> = ({ n, title, img, appear, glow }) => (
  <div
    style={{
      width: TILE_W,
      boxSizing: 'border-box',
      borderRadius: 16,
      overflow: 'hidden',
      background: `linear-gradient(165deg, ${hexA(C.purple, 0.12 + 0.12 * glow)}, ${hexA('#0a0420', 0.88)})`,
      border: `${glow > 0.5 ? 2 : 1}px solid ${glow > 0.01 ? hexA(C.amber, 0.4 + 0.5 * glow) : 'rgba(255,255,255,.12)'}`,
      boxShadow: glow > 0.01 ? `0 0 ${36 * glow}px ${hexA(C.amber, 0.35 * glow)}` : '0 16px 40px rgba(0,0,0,.45)',
      ...fadeUp(appear, 24),
      opacity: appear * (0.75 + 0.25 * glow),
    }}
  >
    <Img src={staticFile(`course-trailer/${img}`)} style={{ display: 'block', width: '100%', height: TILE_W / 2, objectFit: 'cover' }} />
    <div style={{ padding: '10px 14px 14px', display: 'grid', gap: 4, minHeight: 78, boxSizing: 'border-box' }}>
      <span style={mono(16, hexA(C.amber, 0.9), { fontWeight: 700 })}>{String(n).padStart(2, '0')}</span>
      <span style={{ fontFamily: FONT.sans, fontSize: 23, fontWeight: 700, color: C.ink, lineHeight: 1.15 }}>{title}</span>
    </div>
  </div>
);

export const Plan: React.FC = () => {
  const t = useT();
  const P = PLAN;
  const rows = [MODULES.slice(0, 7), MODULES.slice(7)];
  const glowOf = (i: number) => {
    const hit = P.named.find(([k]) => k === i);
    return hit ? after(t, hit[1], 0.4) : 0;
  };
  const yours = after(t, P.yours, 0.5);
  return (
    <IntroFrame frames={frames('plan')} t={t} kicker="The course" captions={P.captions}>
      <div style={{ position: 'absolute', top: 175, width: '100%', display: 'grid', justifyItems: 'center', ...fadeUp(after(t, P.label, 0.4), 10) }}>
        <Chip color={C.cyan} size={26}>
          the plan so far · 13 modules
        </Chip>
      </div>
      <div style={{ position: 'absolute', top: 275, width: '100%', display: 'grid', justifyContent: 'center', gap: 28 }}>
        {rows.map((row, r) => (
          <div key={r} style={{ display: 'flex', gap: TILE_GAP, justifyContent: 'center', alignItems: 'stretch' }}>
            {row.map((m) => (
              <Tile key={m.n} n={m.n} title={m.title} img={m.img} appear={after(t, P.in + 0.09 * m.n, 0.45)} glow={glowOf(m.n)} />
            ))}
            {r === 1 && (
              <div
                style={{
                  width: TILE_W,
                  boxSizing: 'border-box',
                  borderRadius: 16,
                  border: `3px dashed ${hexA(C.amber, 0.9)}`,
                  background: hexA(C.amber, 0.06),
                  display: 'grid',
                  placeItems: 'center',
                  alignContent: 'center',
                  gap: 8,
                  boxShadow: `0 0 ${40 * yours}px ${hexA(C.amber, 0.3 * yours)}`,
                  ...fadeUp(yours, 24),
                }}
              >
                <span style={{ fontSize: 64, lineHeight: 1, color: C.amber, fontWeight: 300 }}>+</span>
                <span style={{ fontFamily: FONT.sans, fontSize: 26, fontWeight: 700, color: C.ink }}>your idea?</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </IntroFrame>
  );
};

// ── 7. come build ──────────────────────────────────────────────────────────

export const Cta: React.FC = () => {
  const t = useT();
  const title = after(t, CTA.title, 0.8);
  const url = after(t, CTA.url, 0.6);
  return (
    <IntroFrame frames={frames('cta')} t={t}>
      <AbsoluteFill style={{ display: 'grid', placeItems: 'center', alignContent: 'center', gap: 36 }}>
        <div style={{ ...GRAD_TEXT, fontSize: 210, fontWeight: 800, letterSpacing: '.03em', lineHeight: 1, opacity: title, transform: `scale(${0.92 + 0.08 * title})` }}>Learn ESP32</div>
        <div style={{ ...mono(52, C.cyan, { fontWeight: 700, letterSpacing: '.04em' }), ...fadeUp(url, 14) }}>learnesp32.com</div>
        <div style={{ fontFamily: FONT.sans, fontSize: 32, color: C.muted, ...fadeUp(after(t, CTA.url + 0.5, 0.6), 10) }}>Mair Swartz</div>
      </AbsoluteFill>
    </IntroFrame>
  );
};

export const SCENE_COMPONENTS: Record<SceneId, React.FC> = { hook: Hook, goal: Goal, why: Why, look: Look, parts: Parts, plan: Plan, cta: Cta };
