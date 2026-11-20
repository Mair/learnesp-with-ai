/**
 * Setup intro (the course's first video): every scene (STORYBOARD.md).
 *   Welcome  name + course title · a letterbox that lights up and messages your phone when a letter comes in ·
 *            the tiny computer inside
 *   What     microcontroller: a computer on one chip running one program · the ESP32 family · Wi-Fi + Bluetooth
 *   AI       prompt → agent → the letterbox program · it works · a wrong line (vTaskDelay(50)) · fixed,
 *            every line ticked · ESP-IDF, C
 *   Goal     the course trailer's Goal scene: what the agent knows vs what you're aiming for, flat in days
 *            on a battery, sleep until the flap opens
 *   Steer    your goal → the AI agent → you check it
 *   Method   modules: theory → build → on the bench
 *   Map      Setup's four videos
 *   Needs    a computer, a board and a cable, no experience
 *   Go       "First up: installing ESP-IDF"
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { Led } from '../../components/Gadgets';
import { C, FONT, GRAD_TEXT, hexA } from '../../theme/palette';
import { Wroom } from '../gpio/board';
import { highlightC } from '../../components/syntax';
import { CourseTitle, Goal as TrailerGoal, Steer, TrailerTimeline, type TrailerTL } from '../course-trailer/Scenes';
import { Gate, LetterboxFront, Phone, ReedSwitch } from '../intro/letterbox';
import { after, Checklist, Chip, clamp01, type Demo, fadeUp, GoCard, GREEN, IntroFrame, MapCards, mono, PartsList, viewWeight } from '../intro/kit';
import { AI, BAD_LINE, BAD_TEXT, CODE, FIX_STRONG, FPS, GO, GOAL, MAP, METHOD, NEEDS, PROMPT, sceneDur, type SceneId, STEER, WELCOME, WHAT } from './timeline';

const RED = '#ff5470';
const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};
const frames = (id: SceneId) => Math.round(sceneDur(id) * FPS);
const lerp = (a: number, b: number, u: number) => a + (b - a) * clamp01(u);
const mix = (c1: string, c2: string, u: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const [a, b] = [p(c1), p(c2)];
  return `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], u))).join(',')})`;
};
/** square wave: on for the first half of every `periodS` */
const sq = (t: number, periodS: number) => ((t % periodS) + periodS) % periodS < periodS / 2;

/** crossfading views: one AbsoluteFill per view, weighted by viewWeight */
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

// ── shared pictures ────────────────────────────────────────────────────────

/** a chip seen from above: a dark body, pins on all four sides; `inside` draws the blocks in it */
const MicroChip: React.FC<{ x: number; y: number; size: number; label?: string; inside?: number; pins?: number }> = ({ x, y, size, label, inside = 0, pins = 0 }) => {
  const n = 8;
  const step = size / (n + 1);
  const pinLen = size * 0.09;
  const pinW = size * 0.045;
  const pinFill = pins > 0.01 ? mix('#9aa3ad', C.pink, pins) : '#9aa3ad';
  const blocks: [string, number, number, number, number][] = [
    ['processor', 0.12, 0.14, 0.42, 0.34],
    ['memory', 0.58, 0.14, 0.3, 0.34],
  ];
  return (
    <g transform={`translate(${x - size / 2} ${y - size / 2})`}>
      {Array.from({ length: n }, (_, i) => {
        const o = step * (i + 1) - pinW / 2;
        return (
          <g key={i} fill={pinFill} style={pins > 0.5 ? { filter: `drop-shadow(0 0 6px ${C.pink})` } : undefined}>
            <rect x={o} y={-pinLen} width={pinW} height={pinLen} />
            <rect x={o} y={size} width={pinW} height={pinLen} />
            <rect x={-pinLen} y={o} width={pinLen} height={pinW} />
            <rect x={size} y={o} width={pinLen} height={pinW} />
          </g>
        );
      })}
      <rect width={size} height={size} rx={size * 0.05} fill="#17151f" stroke={hexA(C.ink, 0.25)} strokeWidth={2} />
      <circle cx={size * 0.1} cy={size * 0.1} r={size * 0.025} fill={hexA(C.ink, 0.3)} />
      {label && inside < 0.99 && (
        <text x={size / 2} y={size / 2 + size * 0.04} textAnchor="middle" style={mono(size * 0.11, hexA(C.ink, 0.75 * (1 - inside)), { fontWeight: 700 })}>
          {label}
        </text>
      )}
      {inside > 0.01 && (
        <g opacity={inside}>
          {blocks.map(([name, bx, by, bw, bh]) => (
            <g key={name}>
              <rect x={bx * size} y={by * size} width={bw * size} height={bh * size} rx={8} fill={hexA(C.cyan, 0.12)} stroke={hexA(C.cyan, 0.6)} strokeWidth={2} />
              <text x={(bx + bw / 2) * size} y={(by + bh / 2) * size + 8} textAnchor="middle" style={mono(size * 0.06, C.cyan, { fontWeight: 700 })}>
                {name}
              </text>
            </g>
          ))}
          <rect x={0.12 * size} y={0.58 * size} width={0.76 * size} height={0.28 * size} rx={8} fill={hexA(C.pink, 0.1)} stroke={hexA(C.pink, 0.6)} strokeWidth={2} />
          <text x={0.5 * size} y={0.72 * size + 8} textAnchor="middle" style={mono(size * 0.06, C.pink, { fontWeight: 700 })}>
            pins
          </text>
        </g>
      )}
    </g>
  );
};

// ── 1. welcome ─────────────────────────────────────────────────────────────

const Title: React.FC<{ t: number }> = ({ t }) => {
  const W = WELCOME;
  const name = after(t, W.name, 0.6);
  const course = after(t, W.course, 0.7);
  return (
    <AbsoluteFill style={{ display: 'grid', placeItems: 'center', alignContent: 'center', gap: 34 }}>
      <div style={{ fontFamily: FONT.sans, fontSize: 64, fontWeight: 600, color: C.ink, letterSpacing: '.02em', ...fadeUp(name, 18) }}>Mair Swartz</div>
      <div style={{ ...mono(26, C.muted, { letterSpacing: '.4em' }), opacity: course }}>WELCOME TO</div>
      <CourseTitle p={course} size={170} />
    </AbsoluteFill>
  );
};

/** w2: the letterbox by the gate; a letter comes in, the light comes on, the phone gets a message */
const Gadget: React.FC<{ t: number }> = ({ t }) => {
  const W = WELCOME;
  const letter = clamp01((t - W.letter) / 1.2);
  const arrived = W.letter + 1.2;
  const led = after(t, arrived, 0.2);
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: 'absolute' }}>
        <g transform="translate(150 900)" opacity={0.6}>
          <Gate />
        </g>
        <g transform="translate(560 230) scale(1.25)">
          <g opacity={after(t, W.box, 0.6)}>
            <LetterboxFront letter={letter} led={led} />
          </g>
        </g>
      </svg>
      <div style={{ position: 'absolute', left: 1080, top: 330, ...fadeUp(after(t, W.light, 0.4), 12) }}>
        <Chip color={C.amber} size={30}>
          light on
        </Chip>
      </div>
      <div style={{ position: 'absolute', left: 1370, top: 220, ...fadeUp(after(t, W.phone, 0.5), 20) }}>
        <Phone ping={after(t, arrived + 0.15, 0.4)} t={t} t0={arrived + 0.15} />
      </div>
    </AbsoluteFill>
  );
};

const Inside: React.FC<{ t: number }> = ({ t }) => {
  const W = WELCOME;
  const read = clamp01((t - W.flap) / 0.6);
  const sw = clamp01((t - W.switches) / 0.6);
  const lit = after(t, W.switches + 0.5, 0.3);
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: 'absolute' }}>
        <path d="M 520 470 H 830" stroke={read > 0 ? C.magenta : hexA(C.muted, 0.5)} strokeWidth={5} pathLength={1} strokeDasharray={read > 0 ? `${read} 1` : undefined} fill="none" style={read > 0 ? { filter: `drop-shadow(0 0 8px ${C.magenta})` } : undefined} />
        <path d="M 1090 470 H 1400" stroke={sw > 0 ? C.amber : hexA(C.muted, 0.5)} strokeWidth={5} pathLength={1} strokeDasharray={sw > 0 ? `${sw} 1` : undefined} fill="none" style={sw > 0 ? { filter: `drop-shadow(0 0 8px ${C.amber})` } : undefined} />
        <g transform="translate(360 470)">
          <ReedSwitch closed={read > 0 ? 0 : 1} s={0.48} />
        </g>
        <MicroChip x={960} y={470} size={220} label="?" />
      </svg>
      <div style={{ position: 'absolute', left: 1420, top: 370 }}>
        <Led brightness={lit} size={190} color={RED} />
      </div>
      <div style={{ position: 'absolute', top: 650, left: 0, width: '100%' }}>
        {[
          ['a switch on the flap', 360, 1],
          ['a tiny computer', 960, 1],
          ['the light', 1515, 1],
        ].map(([label, cx]) => (
          <div key={label as string} style={{ position: 'absolute', left: (cx as number) - 200, width: 400, textAlign: 'center', fontFamily: FONT.sans, fontSize: 30, fontWeight: 600, color: C.ink }}>
            {label}
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', top: 400, left: 560, width: 240, textAlign: 'center', ...mono(22, C.magenta), opacity: read }}>flap open</div>
      <div style={{ position: 'absolute', top: 400, left: 1130, width: 240, textAlign: 'center', ...mono(22, C.amber), opacity: sw }}>switches</div>
    </AbsoluteFill>
  );
};

export const Welcome: React.FC = () => {
  const t = useT();
  return (
    <IntroFrame frames={frames('welcome')} t={t} kicker="Learn ESP32 with AI" captions={WELCOME.captions}>
      <Views t={t} starts={[WELCOME.title, WELCOME.box, WELCOME.inside]} views={[Title, Gadget, Inside]} />
    </IntroFrame>
  );
};

// ── 2. what it is ──────────────────────────────────────────────────────────

const Micro: React.FC<{ t: number }> = ({ t }) => {
  const W = WHAT;
  const inside = after(t, W.computer, 0.6);
  const prog = clamp01((t - W.program) / 0.8);
  const parts = after(t, W.parts, 0.5);
  const blink = parts > 0.5 && sq(t - W.parts, 1);
  const fileX = lerp(150, 760, prog);
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: 'absolute' }}>
        <g opacity={parts}>
          <path d="M 1150 380 H 1380" stroke={C.amber} strokeWidth={5} fill="none" />
          <path d="M 1150 560 H 1300" stroke={C.magenta} strokeWidth={5} fill="none" />
          <g transform="translate(1405 560)">
            <ReedSwitch closed={1} s={0.3} />
          </g>
        </g>
        <MicroChip x={960} y={470} size={340} inside={inside} pins={parts} />
      </svg>
      <div style={{ position: 'absolute', left: 1400, top: 290, opacity: parts }}>
        <Led brightness={blink ? 1 : 0} size={150} color={RED} />
      </div>
      {/* the program */}
      <div
        style={{
          position: 'absolute',
          left: fileX,
          top: 260,
          opacity: after(t, W.program - 0.2, 0.3) * (1 - after(t, W.program + 0.9, 0.3)),
          ...mono(24, C.cyan, { fontWeight: 700 }),
          padding: '14px 22px',
          borderRadius: 12,
          border: `2px solid ${hexA(C.cyan, 0.7)}`,
          background: '#0b0818',
        }}
      >
        main.c
      </div>
      <div style={{ position: 'absolute', left: 790, top: 230, width: 340, textAlign: 'center', ...mono(22, C.cyan), opacity: after(t, W.program + 0.8, 0.4) }}>runs one program</div>
      <div style={{ position: 'absolute', top: 720, width: '100%', textAlign: 'center', ...GRAD_TEXT, fontSize: 96, fontWeight: 800, letterSpacing: '.03em', ...fadeUp(after(t, W.word, 0.5)) }}>microcontroller</div>
    </AbsoluteFill>
  );
};

const WifiIcon: React.FC<{ p: number }> = ({ p }) => (
  <svg width={90} height={70} viewBox="-45 -60 90 70" style={{ opacity: p }}>
    {[50, 34, 18].map((r) => (
      <path key={r} d={`M ${-r * 0.8} ${-r * 0.6} A ${r} ${r} 0 0 1 ${r * 0.8} ${-r * 0.6}`} fill="none" stroke={C.cyan} strokeWidth={7} strokeLinecap="round" />
    ))}
    <circle cx={0} cy={0} r={6} fill={C.cyan} />
  </svg>
);
const BtIcon: React.FC<{ p: number }> = ({ p }) => (
  <svg width={70} height={80} viewBox="-35 -40 70 80" style={{ opacity: p }}>
    <path d="M -16 -16 L 16 16 L 0 32 L 0 -32 L 16 -16 L -16 16" fill="none" stroke={C.cyan} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);

const Family: React.FC<{ t: number }> = ({ t }) => {
  const W = WHAT;
  const names = ['ESP32', 'ESP32-S3', 'ESP32-C3', 'ESP32-C6'];
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: 'absolute' }}>
        <g opacity={after(t, W.module, 0.6)}>
          <Wroom x={300} y={190} showNumbers={0} />
        </g>
      </svg>
      <div style={{ position: 'absolute', left: 820, top: 220, display: 'grid', gap: 26 }}>
        <div style={{ fontFamily: FONT.sans, fontSize: 64, fontWeight: 800, color: C.ink, ...fadeUp(after(t, W.module, 0.5)) }}>ESP32</div>
        <div style={{ ...mono(26, C.muted), opacity: after(t, W.family, 0.4) }}>a family of microcontrollers</div>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', width: 900 }}>
          {names.map((n, i) => (
            <div key={n} style={fadeUp(after(t, W.family + 0.2 * i, 0.35), 10)}>
              <Chip color={C.cyan} size={28}>
                {n}
              </Chip>
            </div>
          ))}
          <div style={{ ...mono(28, C.muted), alignSelf: 'center', opacity: after(t, W.family + 0.9, 0.4) }}>…</div>
        </div>
        <div style={{ fontFamily: FONT.sans, fontSize: 34, color: C.ink, ...fadeUp(after(t, W.espressif, 0.4)) }}>
          made by <b style={{ color: C.amber }}>Espressif</b>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 30, marginTop: 30 }}>
          <WifiIcon p={after(t, W.wifi, 0.4)} />
          <span style={{ fontFamily: FONT.sans, fontSize: 34, fontWeight: 600, color: C.ink, opacity: after(t, W.wifi, 0.4) }}>Wi-Fi</span>
          <BtIcon p={after(t, W.bt, 0.4)} />
          <span style={{ fontFamily: FONT.sans, fontSize: 34, fontWeight: 600, color: C.ink, opacity: after(t, W.bt, 0.4) }}>Bluetooth</span>
        </div>
        <div style={{ ...mono(22, C.muted), opacity: after(t, W.bt + 0.4, 0.4) }}>built into most ESP32 chips</div>
        <div style={{ ...fadeUp(after(t, W.phone, 0.4), 10), marginTop: 10 }}>
          <Chip color={C.cyan} size={28}>
            letterbox → Wi-Fi → your phone
          </Chip>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const What: React.FC = () => {
  const t = useT();
  return (
    <IntroFrame frames={frames('what')} t={t} kicker="What an ESP32 is" captions={WHAT.captions}>
      <Views t={t} starts={WHAT.views} views={[Micro, Family]} />
    </IntroFrame>
  );
};

// ── 3. with an AI agent ────────────────────────────────────────────────────

const Sparkle: React.FC<{ size: number; color: string; spin?: number }> = ({ size, color, spin = 0 }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100">
    <g transform={`rotate(${spin})`}>
      <path d="M 0 -42 C 6 -10, 10 -6, 42 0 C 10 6, 6 10, 0 42 C -6 10, -10 6, -42 0 C -10 -6, -6 -10, 0 -42 Z" fill={color} />
    </g>
  </svg>
);

export const Ai: React.FC = () => {
  const t = useT();
  const A = AI;
  const typed = Math.floor(clamp01((t - A.type) / 1.6) * PROMPT.length);
  const agent = after(t, A.agent, 0.4);
  const working = t >= A.agent && t < A.code + CODE.length * 0.12;
  const wrong = after(t, A.wrong, 0.35);
  const fixed = t >= A.fix;
  const LH = 34;
  return (
    <IntroFrame frames={frames('ai')} t={t} kicker="With an AI agent" captions={A.captions}>
      {/* the prompt */}
      <div style={{ position: 'absolute', left: 110, top: 160, width: 660, ...fadeUp(after(t, A.in, 0.5)) }}>
        <div style={{ ...mono(18, C.muted, { letterSpacing: '.2em' }), marginBottom: 10 }}>YOU</div>
        <div
          style={{
            boxSizing: 'border-box',
            minHeight: 170,
            borderRadius: 16,
            padding: '20px 24px',
            background: '#0b0818',
            border: `2px solid ${hexA(C.amber, 0.35 + 0.5 * after(t, A.label, 0.4))}`,
            fontFamily: FONT.sans,
            fontSize: 34,
            lineHeight: 1.35,
            color: C.ink,
          }}
        >
          {PROMPT.slice(0, typed)}
          {typed < PROMPT.length && t >= A.type && <span style={{ color: C.amber }}>▍</span>}
        </div>
        <div style={{ marginTop: 14, ...fadeUp(after(t, A.label, 0.4), 10) }}>
          <Chip color={C.amber} size={28} solid>
            prompt
          </Chip>
        </div>
      </div>
      {/* the agent */}
      <div style={{ position: 'absolute', left: 110, top: 520, display: 'flex', alignItems: 'center', gap: 20, opacity: agent }}>
        <div style={{ width: 96, height: 96, borderRadius: 48, display: 'grid', placeItems: 'center', background: hexA(C.purple, 0.3), border: `2px solid ${hexA(C.purple, 0.9)}`, boxShadow: working ? `0 0 40px ${hexA(C.purple, 0.8)}` : undefined }}>
          <Sparkle size={56} color="#e7d4ff" spin={working ? t * 90 : 0} />
        </div>
        <div style={{ display: 'grid', gap: 4 }}>
          <span style={{ fontFamily: FONT.sans, fontSize: 32, fontWeight: 700, color: C.ink }}>AI agent</span>
          <span style={mono(20, C.muted)}>{working ? 'writing main.c…' : 'writes the code'}</span>
        </div>
        <span style={{ ...mono(48, hexA(C.muted, 0.8)), marginLeft: 20 }}>→</span>
      </div>
      <div style={{ position: 'absolute', left: 110, top: 640, ...fadeUp(after(t, A.works, 0.4) * (1 - after(t, A.idf - 0.3, 0.4)), 10) }}>
        <Chip color={GREEN} size={28}>
          ✓ it works: flap opens → light on
        </Chip>
      </div>
      {/* ESP-IDF and C */}
      <div style={{ position: 'absolute', left: 110, top: 690, display: 'grid', gap: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, ...fadeUp(after(t, A.idf, 0.4), 10) }}>
          <Chip color={C.cyan} size={30} solid>
            ESP-IDF
          </Chip>
          <span style={{ fontFamily: FONT.sans, fontSize: 28, color: C.ink }}>Espressif’s toolkit</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, ...fadeUp(after(t, A.c, 0.4), 10) }}>
          <Chip color={C.cyan} size={30} solid>
            C
          </Chip>
          <span style={{ fontFamily: FONT.sans, fontSize: 28, color: C.ink }}>the programming language</span>
        </div>
      </div>
      {/* main.c */}
      <div
        style={{
          position: 'absolute',
          left: 860,
          top: 130,
          width: 960,
          boxSizing: 'border-box',
          borderRadius: 16,
          background: '#0b0818',
          border: `1px solid ${hexA(C.cyan, 0.35)}`,
          boxShadow: '0 24px 70px rgba(0,0,0,.55)',
          padding: '14px 0 18px',
          ...fadeUp(after(t, A.in, 0.5)),
        }}
      >
        <div style={{ ...mono(20, C.muted), padding: '0 24px 10px', borderBottom: '1px solid rgba(255,255,255,.08)', marginBottom: 10 }}>main.c</div>
        {CODE.map((line, i) => {
          const show = t >= A.code + i * 0.12;
          const bad = i === BAD_LINE && !fixed;
          const text = bad ? BAD_TEXT : line;
          const tick = line.trim() === '' ? 0 : after(t, A.ticks + 0.09 * i, 0.25);
          const isRed = bad && wrong > 0;
          const isFix = i === BAD_LINE && fixed;
          return (
            <div
              key={i}
              style={{
                position: 'relative',
                height: LH,
                display: 'flex',
                alignItems: 'center',
                padding: '0 24px 0 18px',
                opacity: show ? 1 : 0,
                background: isRed ? hexA(RED, 0.16 * wrong) : isFix ? hexA(GREEN, 0.1 * (1 - after(t, A.fix + 1.5, 0.6))) : undefined,
              }}
            >
              <span style={{ width: 34, ...mono(22, GREEN, { fontWeight: 800 }), opacity: tick }}>✓</span>
              <span style={mono(24, C.ink, { whiteSpace: 'pre' })}>{highlightC(text, isRed ? { color: RED } : isFix ? { strong: [FIX_STRONG] } : {})}</span>
              {isRed && (
                <span style={{ marginLeft: 26, ...mono(22, RED, { fontWeight: 700 }), opacity: wrong }}>← waits ½ s, not 50 ms</span>
              )}
            </div>
          );
        })}
      </div>
      {/* "you can't tell" */}
      <div style={{ position: 'absolute', left: 620, top: 520, ...GRAD_TEXT, fontSize: 120, fontWeight: 800, opacity: after(t, A.tell, 0.4) * (1 - after(t, A.fix, 0.4)) }}>?</div>
    </IntroFrame>
  );
};

// ── 3b. what you're aiming for: the course trailer's Goal scene, on this video's cues ──

const GOAL_TL = { GOAL, PROMPT, sceneDur } as unknown as TrailerTL;
export const GoalScene: React.FC = () => (
  <TrailerTimeline value={GOAL_TL}>
    <TrailerGoal />
  </TrailerTimeline>
);

// ── 3c. you steer: your goal → the agent → you check it ────────────────────

const STEER_TL = { WHY: STEER, sceneDur } as unknown as TrailerTL;
export const SteerScene: React.FC = () => {
  const t = useT();
  return (
    <IntroFrame frames={frames('steer')} t={t} kicker="Why learn how it works" captions={STEER.captions}>
      <TrailerTimeline value={STEER_TL}>
        <Steer t={t} />
      </TrailerTimeline>
    </IntroFrame>
  );
};

// ── 4. how it's taught ─────────────────────────────────────────────────────

/** theory: one call, one result: a level chip and an LED following it */
const TheoryDemo: Demo = ({ t, on }) => {
  const level = on > 0.5 && sq(t, 1.4) ? 1 : 0;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
      <Chip color={C.cyan} size={24}>
        level = {level}
      </Chip>
      <span style={mono(30, C.muted)}>→</span>
      <Led brightness={level} size={130} color={RED} />
    </div>
  );
};

/** build: a prompt line, then code lines appearing, on a loop */
const BuildDemo: Demo = ({ t, on }) => {
  const u = on > 0.5 ? ((t % 4) + 4) % 4 : 0;
  const widths = [0.7, 0.45, 0.8, 0.6, 0.75, 0.4];
  return (
    <div style={{ width: 400, borderRadius: 12, background: '#0b0818', border: `1px solid ${hexA(C.cyan, 0.3)}`, padding: '14px 18px', boxSizing: 'border-box' }}>
      <div style={{ ...mono(18, C.amber), marginBottom: 10 }}>&gt; blink the LED</div>
      {widths.map((wd, i) => (
        <div key={i} style={{ height: 12, width: `${wd * 100}%`, marginLeft: i > 1 && i < 5 ? 24 : 0, borderRadius: 6, background: hexA(C.cyan, 0.5), marginTop: 9, opacity: u > 0.6 + i * 0.3 ? 1 : 0.08 }} />
      ))}
    </div>
  );
};

/** on the bench: a camera frame on the real board's LED */
const BenchDemo: Demo = ({ t, on }) => {
  const live = on > 0.5;
  const corner = (r: number) => ({ position: 'absolute' as const, width: 34, height: 34, borderColor: C.ink, borderStyle: 'solid', borderWidth: 0, transform: `rotate(${r}deg)` });
  return (
    <div style={{ position: 'relative', width: 380, height: 230, display: 'grid', placeItems: 'center' }}>
      {[
        { left: 0, top: 0, r: 0 },
        { right: 0, top: 0, r: 90 },
        { right: 0, bottom: 0, r: 180 },
        { left: 0, bottom: 0, r: 270 },
      ].map(({ r, ...pos }, i) => (
        <div key={i} style={{ ...corner(r), ...pos, borderTopWidth: 4, borderLeftWidth: 4 }} />
      ))}
      <div style={{ position: 'absolute', left: 18, top: 14, display: 'flex', alignItems: 'center', gap: 8, ...mono(18, C.ink, { fontWeight: 700 }) }}>
        <span style={{ width: 14, height: 14, borderRadius: 7, background: RED, opacity: live && sq(t, 1.2) ? 1 : 0.25 }} />
        REC
      </div>
      <Led brightness={live && sq(t, 1) ? 1 : 0} size={120} color={RED} />
    </div>
  );
};

export const Method: React.FC = () => {
  const t = useT();
  return (
    <IntroFrame frames={frames('method')} t={t} kicker="How each module is taught" captions={METHOD.captions}>
      <MapCards t={t} cards={METHOD.cards} inAt={METHOD.in} cols={3} w={540} h={520} gap={40} top={220} demos={[TheoryDemo, BuildDemo, BenchDemo]} />
    </IntroFrame>
  );
};

// ── 5. the map ─────────────────────────────────────────────────────────────

/** install-esp-idf: the check at the end */
const IdfDemo: Demo = ({ t, on }) => {
  const live = on > 0.5;
  const cmd = '$ idf.py --version';
  const n = live ? Math.floor(clamp01(t / 1.2) * cmd.length) : 0;
  return (
    <div style={{ width: '100%', borderRadius: 12, background: '#0b0818', border: `1px solid ${hexA(C.cyan, 0.3)}`, padding: '14px 16px', boxSizing: 'border-box' }}>
      <div style={mono(20, C.ink, { whiteSpace: 'pre' })}>{cmd.slice(0, n)}</div>
      <div style={{ ...mono(20, GREEN, { fontWeight: 700 }), marginTop: 6, opacity: live && t > 1.5 ? 1 : 0 }}>ESP-IDF v6.1</div>
    </div>
  );
};

/** first-project: the monitor */
const HelloDemo: Demo = ({ t, on }) => {
  const live = on > 0.5;
  const lines: [string, string, number][] = [
    ['I (253) main_task: Calling app_main()', C.muted, 0.4],
    ['Hello world!', GREEN, 1.0],
  ];
  return (
    <div style={{ width: '100%', borderRadius: 12, background: '#0b0818', border: `1px solid ${hexA(C.cyan, 0.3)}`, padding: '14px 16px', boxSizing: 'border-box' }}>
      {lines.map(([s, c, at]) => (
        <div key={s} style={{ ...mono(s.startsWith('Hello') ? 26 : 15, c, { fontWeight: s.startsWith('Hello') ? 700 : 400, whiteSpace: 'nowrap' }), opacity: live && t > at ? 1 : 0, marginTop: 6 }}>
          {s}
        </div>
      ))}
    </div>
  );
};

const AgentDemo: Demo = ({ on }) => (
  <div style={{ opacity: 0.4 + 0.6 * on }}>
    <Sparkle size={110} color="#e7d4ff" />
  </div>
);

const ChipsDemo: Demo = ({ on }) => (
  <svg width={300} height={150} viewBox="0 0 300 150" style={{ opacity: 0.4 + 0.6 * on }}>
    <MicroChip x={70} y={75} size={80} />
    <MicroChip x={180} y={75} size={64} />
    <MicroChip x={262} y={75} size={48} />
  </svg>
);

const MAP_DEMOS: Demo[] = [IdfDemo, HelloDemo, AgentDemo, ChipsDemo];

export const Map: React.FC = () => {
  const t = useT();
  return (
    <IntroFrame frames={frames('map')} t={t} kicker="Setup · four videos" captions={MAP.captions}>
      <MapCards t={t} cards={MAP.cards} inAt={MAP.in} cols={4} w={395} h={470} gap={34} top={250} demos={MAP_DEMOS} />
    </IntroFrame>
  );
};

// ── 6. what you need ───────────────────────────────────────────────────────

export const Needs: React.FC = () => {
  const t = useT();
  const N = NEEDS;
  const osNames = ['Windows', 'macOS', 'Linux'];
  return (
    <IntroFrame frames={frames('needs')} t={t} kicker="What you need" captions={N.captions}>
      <PartsList t={t} items={N.items} top={150} w={330} cols={3} />
      <div style={{ position: 'absolute', top: 470, width: '100%', display: 'flex', justifyContent: 'center', gap: 18 }}>
        {osNames.map((o, i) => (
          <div key={o} style={fadeUp(after(t, N.os[i], 0.35), 10)}>
            <Chip color={C.cyan} size={28}>
              {o}
            </Chip>
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', top: 560, width: '100%', textAlign: 'center', ...fadeUp(after(t, N.yours, 0.4), 10) }}>
        <Chip color={GREEN} size={28}>
          ✓ already have an ESP32 board? start with that one
        </Chip>
      </div>
      <Checklist t={t} items={N.check} style={{ position: 'absolute', left: 700, top: 680 }} size={32} />
    </IntroFrame>
  );
};

// ── 7. go ──────────────────────────────────────────────────────────────────

export const Go: React.FC = () => {
  const t = useT();
  return (
    <IntroFrame frames={frames('go')} t={t}>
      <GoCard t={t} at={GO.line} n={GO.card + 1} card={MAP.cards[GO.card]} demo={MAP_DEMOS[GO.card]} nextLabel={GO.nextLabel} />
    </IntroFrame>
  );
};

export const SCENE_COMPONENTS: Record<SceneId, React.FC> = { welcome: Welcome, what: What, ai: Ai, goal: GoalScene, steer: SteerScene, method: Method, map: Map, needs: Needs, go: Go };
