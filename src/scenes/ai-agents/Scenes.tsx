/**
 * ai-agents: the views, one per scene (the explainer graphics first made for install-pi):
 *
 *   intro   an AI agent: your words → the agent → reads files, writes code, runs commands
 *   model   the agent ⇄ a large language model on a company's computers · the companies ·
 *           subscription vs API key · mine: Anthropic, Opus 5.5
 *   lineup  Anthropic's four models: what each is for, capable vs fast
 *   why     price next to Opus: Sonnet ½, Fable 2× · small job / whole project / ESP32 code
 *   others  GPT and Grok (good options) · DeepSeek and Qwen (watch closely)
 *   agents  the model companies' own agents (Claude Code, Codex) vs Pi (models from almost all
 *           of them) · light, simple, extensions · the one I use, your choice
 *   go      next up: installing Pi
 *
 * Every animation is a pure function of the absolute time `t`; cues are EX in timeline.ts.
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { CaptionLine } from '../../components/CodeToHardware';
import type { Caption } from '../../components/pwm';
import { C, FONT, GRAD_TEXT, hexA } from '../../theme/palette';
import { after, clamp01, fadeUp, GREEN, mono, viewWeight } from '../intro/kit';
import { EX, sceneStart, VIEW_STARTS } from './timeline';

// ── parts ──────────────────────────────────────────────────────────────────

export const Panel: React.FC<{ color?: string; style?: React.CSSProperties; children: React.ReactNode; lit?: number }> = ({ color = C.cyan, style, children, lit = 1 }) => (
  <div
    style={{
      boxSizing: 'border-box',
      borderRadius: 22,
      background: hexA(C.bg1, 0.72),
      border: `2px solid ${hexA(color, 0.25 + 0.55 * lit)}`,
      boxShadow: `0 24px 70px rgba(0,0,0,.5), 0 0 ${40 * lit}px ${hexA(color, 0.25 * lit)}`,
      ...style,
    }}
  >
    {children}
  </div>
);

export const Title: React.FC<{ children: React.ReactNode; color?: string; t: number; at: number }> = ({ children, color = C.cyan, t, at }) => (
  <div
    style={{
      position: 'absolute',
      top: 52,
      width: '100%',
      textAlign: 'center',
      fontFamily: FONT.sans,
      fontSize: 24,
      letterSpacing: '.42em',
      textTransform: 'uppercase',
      fontWeight: 600,
      color,
      textShadow: `0 0 22px ${hexA(color, 0.75)}`,
      opacity: after(t, at, 0.5),
    }}
  >
    {children}
  </div>
);

/** The Pi logo as the installer draws it (block characters), as SVG squares. */
export const PiLogo: React.FC<{ size: number; color?: string }> = ({ size, color = C.ink }) => {
  const rows = ['██████', '██  ██', '████  ██', '██    ██'];
  const cell = size / 8;
  return (
    <svg width={size} height={cell * 2 * rows.length} viewBox={`0 0 ${size} ${cell * 2 * rows.length}`}>
      {rows.flatMap((r, y) =>
        [...r].map((ch, x) => (ch === '█' ? <rect key={`${x}-${y}`} x={x * cell} y={y * cell * 2} width={cell + 0.5} height={cell * 1.7} fill={color} /> : null)),
      )}
    </svg>
  );
};

export const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; p: number; color?: string; label?: string; above?: boolean }> = ({ x1, y1, x2, y2, p, color = C.cyan, label, above = true }) => {
  if (p <= 0) return null;
  const x = x1 + (x2 - x1) * p;
  const y = y1 + (y2 - y1) * p;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const h = 18;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x} y2={y} stroke={color} strokeWidth={5} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 8px ${hexA(color, 0.7)})` }} />
      <polygon
        points={`${x},${y} ${x - h * Math.cos(ang - 0.45)},${y - h * Math.sin(ang - 0.45)} ${x - h * Math.cos(ang + 0.45)},${y - h * Math.sin(ang + 0.45)}`}
        fill={color}
      />
      {label && (
        <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 + (above ? -22 : 44)} textAnchor="middle" style={{ ...mono(28, color), opacity: clamp01(p * 2 - 1) }}>
          {label}
        </text>
      )}
    </g>
  );
};

export const Chip: React.FC<{ children: React.ReactNode; color: string; p?: number; size?: number; style?: React.CSSProperties }> = ({ children, color, p = 1, size = 30, style }) => (
  <div
    style={{
      display: 'inline-block',
      padding: `${size * 0.32}px ${size * 0.75}px`,
      borderRadius: 999,
      border: `2px solid ${hexA(color, 0.7)}`,
      background: hexA(color, 0.12),
      color,
      fontFamily: FONT.sans,
      fontWeight: 650,
      fontSize: size,
      whiteSpace: 'nowrap',
      ...fadeUp(p, 18),
      ...style,
    }}
  >
    {children}
  </div>
);

/** A small terminal window with typed lines. */
export const Term: React.FC<{ t: number; lines: { at: number; text: string; out?: boolean }[]; w: number; title?: string }> = ({ t, lines, w, title = 'terminal' }) => (
  <div style={{ width: w, borderRadius: 16, background: '#0b0818', border: `2px solid ${hexA(C.cyan, 0.4)}`, boxShadow: '0 24px 70px rgba(0,0,0,.55)', overflow: 'hidden' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '12px 18px', background: hexA(C.cyan, 0.08) }}>
      {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
        <span key={c} style={{ width: 13, height: 13, borderRadius: 7, background: c, opacity: 0.8 }} />
      ))}
      <span style={{ ...mono(20, C.muted), marginLeft: 12 }}>{title}</span>
    </div>
    <div style={{ padding: '16px 24px 22px', minHeight: 150 }}>
      {lines.map((l, i) => {
        if (t < l.at) return null;
        const n = l.out ? l.text.length : Math.floor(clamp01((t - l.at) / 0.7) * l.text.length);
        return (
          <div key={i} style={mono(30, l.out ? C.muted : C.ink, { lineHeight: 1.55, whiteSpace: 'pre' })}>
            {!l.out && <span style={{ color: GREEN }}>$ </span>}
            {l.text.slice(0, n)}
          </div>
        );
      })}
    </div>
  </div>
);

/** crossfading sub-views */
export const Views: React.FC<{ t: number; starts: number[]; views: React.ReactNode[] }> = ({ t, starts, views }) => (
  <>
    {views.map((v, i) => {
      const op = viewWeight(t, starts, i);
      if (op <= 0.001) return null;
      return (
        <AbsoluteFill key={i} style={{ opacity: op }}>
          {v}
        </AbsoluteFill>
      );
    })}
  </>
);

// ── views ──────────────────────────────────────────────────────────────────

const IntroView: React.FC<{ t: number }> = ({ t }) => {
  const t0 = sceneStart('intro');
  const outs = [
    { at: EX.agentFiles, icon: '📄', text: 'reads your files' },
    { at: EX.agentCode, icon: '{ }', text: 'writes the code' },
    { at: EX.agentCmds, icon: '>_', text: 'runs commands' },
  ];
  const pa = after(t, EX.agent, 0.6);
  return (
    <AbsoluteFill>
      <Title t={t} at={t0 + 0.2}>
        Setup · AI agents
      </Title>
      <div style={{ position: 'absolute', top: 170, width: '100%', textAlign: 'center', ...fadeUp(after(t, t0 + 0.4, 0.6)) }}>
        <div style={{ ...GRAD_TEXT, fontSize: 88, fontWeight: 800, letterSpacing: '.02em' }}>Your AI agent</div>
      </div>
      <div style={{ position: 'absolute', left: 560, top: 400, opacity: after(t, t0 + 1.2, 0.5) * (1 - after(t, EX.agent - 0.8, 0.5)) }}>
        <div style={{ ...mono(26, C.muted), marginBottom: 14 }}>last video: your first program</div>
        <Term t={t} w={800} title="monitor" lines={[{ at: t0 + 1.2, text: 'Hello world!', out: true }]} />
        <div style={{ ...mono(30, C.cyan), marginTop: 30, textAlign: 'center', opacity: after(t, t0 + 4.6, 0.5) }}>first: what an agent is, and how it works</div>
      </div>
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <Arrow x1={640} y1={600} x2={790} y2={600} p={after(t, EX.agentPrompt + 0.4, 0.5)} />
        {outs.map((o, i) => (
          <Arrow key={i} x1={1130} y1={600} x2={1290} y2={470 + i * 130} p={after(t, o.at, 0.45)} color={C.amber} />
        ))}
      </svg>
      {/* your words */}
      <div style={{ position: 'absolute', left: 150, top: 520, width: 470, ...fadeUp(after(t, EX.agentPrompt, 0.5)) }}>
        <Panel color={C.amber} style={{ padding: '24px 30px', borderRadius: '28px 28px 28px 6px' }}>
          <div style={mono(22, C.muted)}>you type</div>
          <div style={{ fontFamily: FONT.sans, fontSize: 34, color: C.ink, marginTop: 8, lineHeight: 1.3 }}>“print Hello world every second”</div>
        </Panel>
      </div>
      {/* the agent */}
      <div style={{ position: 'absolute', left: 800, top: 480, width: 320, ...fadeUp(pa) }}>
        <Panel color={C.cyan} style={{ padding: '30px 24px', textAlign: 'center' }} lit={pa}>
          <div style={{ fontSize: 64 }}>🤖</div>
          <div style={{ fontFamily: FONT.sans, fontSize: 38, fontWeight: 700, color: C.ink, marginTop: 8 }}>AI agent</div>
          <div style={{ ...mono(22, C.muted), marginTop: 8 }}>a program that writes code from plain words</div>
        </Panel>
      </div>
      {outs.map((o, i) => (
        <div key={i} style={{ position: 'absolute', left: 1310, top: 430 + i * 130, ...fadeUp(after(t, o.at + 0.2, 0.45)) }}>
          <Panel color={C.amber} style={{ padding: '18px 30px', display: 'flex', alignItems: 'center', gap: 22, width: 470 }}>
            <span style={{ ...mono(34, C.amber, { fontWeight: 700 }), width: 60, textAlign: 'center' }}>{o.icon}</span>
            <span style={{ fontFamily: FONT.sans, fontSize: 36, color: C.ink }}>{o.text}</span>
          </Panel>
        </div>
      ))}
    </AbsoluteFill>
  );
};

const COMPANIES: [string, string, string][] = [
  ['Anthropic', 'Claude', C.amber],
  ['OpenAI', 'GPT', C.cyan],
  ['xAI', 'Grok', C.cyan],
  ['Google', 'Gemini', C.cyan],
  ['DeepSeek', 'DeepSeek', C.cyan],
  ['Alibaba', 'Qwen', C.cyan],
  ['Mistral', 'Mistral', C.cyan],
  ['Moonshot', 'Kimi', C.cyan],
];

const ModelView: React.FC<{ t: number }> = ({ t }) => {
  const t0 = sceneStart('model');
  const pc = after(t, EX.cloud, 0.6);
  const flow = (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <Arrow x1={780} y1={480} x2={1130} y2={480} p={after(t, EX.request, 0.6)} label="your request" />
        <Arrow x1={1130} y1={620} x2={780} y2={620} p={after(t, EX.answerBack, 0.6)} color={C.amber} label="the answer" above={false} />
      </svg>
      <div style={{ position: 'absolute', left: 170, top: 360, width: 600, ...fadeUp(after(t, t0 + 0.3, 0.5)) }}>
        <Panel style={{ padding: '30px', textAlign: 'center' }}>
          <div style={{ fontSize: 70 }}>💻</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, marginTop: 10 }}>
            <span style={{ fontFamily: FONT.sans, fontSize: 40, fontWeight: 700, color: C.ink, whiteSpace: 'nowrap' }}>the agent, on your computer</span>
          </div>
          <div style={{ ...mono(24, C.amber), marginTop: 18, opacity: after(t, EX.answerBack + 0.8, 0.5) }}>edits your files · runs the commands</div>
        </Panel>
      </div>
      <div style={{ position: 'absolute', left: 1160, top: 330, width: 560, ...fadeUp(pc) }}>
        <Panel color={C.magenta} lit={pc} style={{ padding: '30px', textAlign: 'center' }}>
          <div style={{ fontSize: 80 }}>☁️</div>
          <div style={{ fontFamily: FONT.sans, fontSize: 40, fontWeight: 700, color: C.ink, marginTop: 6 }}>large language model</div>
          <div style={{ ...mono(24, C.muted), marginTop: 12 }}>an AI on a company’s computers,</div>
          <div style={mono(24, C.muted)}>out on the internet: it does the thinking</div>
        </Panel>
      </div>
    </AbsoluteFill>
  );
  const companies = (
    <AbsoluteFill style={{ display: 'grid', placeItems: 'center' }}>
      <div style={{ width: 1500 }}>
        <div style={{ fontFamily: FONT.sans, fontSize: 46, fontWeight: 700, color: C.ink, textAlign: 'center', marginBottom: 40 }}>
          Lots of companies make models, each with its own names
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 26 }}>
          {COMPANIES.map(([co, model, col], i) => (
            <div key={co} style={fadeUp(after(t, EX.companies + i * 0.18, 0.4))}>
              <Panel color={col} style={{ padding: '22px 20px', textAlign: 'center' }} lit={0.5}>
                <div style={{ fontFamily: FONT.sans, fontSize: 34, fontWeight: 700, color: C.ink }}>{model}</div>
                <div style={mono(22, C.muted)}>{co}</div>
              </Panel>
            </div>
          ))}
        </div>
        <div style={{ ...mono(26, C.muted), textAlign: 'center', marginTop: 34, opacity: after(t, EX.companies + 2, 0.5) }}>
          … and more
        </div>
      </div>
    </AbsoluteFill>
  );
  const account = (
    <AbsoluteFill style={{ display: 'grid', placeItems: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontFamily: FONT.sans, fontSize: 46, fontWeight: 700, color: C.ink, marginBottom: 46, ...fadeUp(after(t, EX.account - 0.3, 0.5)) }}>
          You need an account with the company
        </div>
        <div style={{ display: 'flex', gap: 60, justifyContent: 'center' }}>
          <div style={fadeUp(after(t, EX.sub, 0.5))}>
            <Panel color={GREEN} style={{ padding: '36px 40px', width: 560 }}>
              <div style={{ fontSize: 76 }}>📅</div>
              <div style={{ fontFamily: FONT.sans, fontSize: 44, fontWeight: 800, color: C.ink, marginTop: 10 }}>subscription</div>
              <div style={{ ...mono(28, GREEN), marginTop: 14 }}>the same price every month</div>
            </Panel>
          </div>
          <div style={fadeUp(after(t, EX.key, 0.5))}>
            <Panel color={C.cyan} style={{ padding: '36px 40px', width: 560 }}>
              <div style={{ fontSize: 76 }}>🔑</div>
              <div style={{ fontFamily: FONT.sans, fontSize: 44, fontWeight: 800, color: C.ink, marginTop: 10 }}>API key</div>
              <div style={{ ...mono(28, C.cyan), marginTop: 14 }}>pay for exactly what you use</div>
            </Panel>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
  const po = after(t, EX.opus, 0.6);
  const mine = (
    <AbsoluteFill style={{ display: 'grid', placeItems: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ ...mono(30, C.muted), marginBottom: 24 }}>what I use</div>
        <div style={{ display: 'flex', gap: 30, justifyContent: 'center', alignItems: 'center' }}>
          <Chip color={C.amber} size={40}>Anthropic · Claude</Chip>
          <Chip color={GREEN} size={40}>subscription</Chip>
        </div>
        <div style={{ marginTop: 60, transform: `scale(${0.8 + 0.2 * po})`, opacity: po }}>
          <div style={{ ...GRAD_TEXT, fontSize: 150, fontWeight: 800, letterSpacing: '.02em' }}>Opus 5.5</div>
        </div>
      </div>
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill>
      <Title t={t} at={t0 + 0.2} color={C.magenta}>
        Who does the thinking · the model
      </Title>
      <Views t={t} starts={[t0, EX.companies - 0.3, EX.account - 0.5, EX.mine - 0.3]} views={[flow, companies, account, mine]} />
    </AbsoluteFill>
  );
};

const LINEUP = [
  { name: 'Haiku 5.5', job: 'small, simple jobs', cap: 0.3, speed: 1, cue: () => EX.haiku },
  { name: 'Sonnet 5.5', job: 'clear, well-defined jobs: fix one mistake', cap: 0.55, speed: 0.78, cue: () => EX.sonnet },
  { name: 'Opus 5.5', job: 'long coding sessions: a whole job on its own', cap: 0.8, speed: 0.5, cue: () => EX.opusCard },
  { name: 'Fable 5.2', job: 'the hardest problems, jobs that run for hours', cap: 1, speed: 0.5, cue: () => EX.fable },
];

const Bar: React.FC<{ label: string; v: number; color: string; p: number }> = ({ label, v, color, p }) => (
  <div style={{ marginTop: 14 }}>
    <div style={mono(20, C.muted)}>{label}</div>
    <div style={{ height: 14, borderRadius: 7, background: hexA(color, 0.15), marginTop: 6 }}>
      <div style={{ height: 14, borderRadius: 7, width: `${v * 100 * p}%`, background: color, boxShadow: `0 0 12px ${hexA(color, 0.6)}` }} />
    </div>
  </div>
);

const LineupView: React.FC<{ t: number }> = ({ t }) => {
  const t0 = sceneStart('lineup');
  const pb = after(t, EX.bars, 0.8);
  return (
    <AbsoluteFill>
      <Title t={t} at={t0 + 0.2} color={C.amber}>
        Anthropic’s four models
      </Title>
      <div style={{ position: 'absolute', top: 230, left: 110, display: 'flex', gap: 34 }}>
        {LINEUP.map((m, i) => {
          const lit = after(t, m.cue(), 0.4);
          const next = LINEUP[i + 1];
          const dim = next ? 1 - 0.45 * after(t, next.cue(), 0.4) : 1;
          return (
            <div key={m.name} style={{ width: 400, ...fadeUp(after(t, EX.four + i * 0.25, 0.45)), opacity: after(t, EX.four + i * 0.25, 0.45) * (lit > 0 ? 0.55 + 0.45 * dim : 0.7) }}>
              <Panel color={i === 2 ? C.amber : C.cyan} lit={lit * dim} style={{ padding: '30px 30px 34px', height: 520 }}>
                <div style={{ fontFamily: FONT.sans, fontSize: 46, fontWeight: 800, color: C.ink }}>{m.name}</div>
                <Bar label="capable" v={m.cap} color={C.magenta} p={pb} />
                <Bar label="fast" v={m.speed} color={C.cyan} p={pb} />
                <div style={{ fontFamily: FONT.sans, fontSize: 32, color: C.ink, marginTop: 34, lineHeight: 1.3, ...fadeUp(lit) }}>{m.job}</div>
                {i === 2 && (
                  <div style={{ marginTop: 26 }}>
                    <Chip color={C.amber} size={26} p={after(t, EX.start, 0.4)}>
                      Anthropic: start here
                    </Chip>
                  </div>
                )}
              </Panel>
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', top: 800, left: 110, width: 1700, display: 'flex', alignItems: 'center', gap: 20, opacity: pb }}>
        <span style={mono(26, C.cyan)}>faster, cheaper</span>
        <div style={{ flex: 1, height: 3, background: `linear-gradient(90deg, ${C.cyan}, ${C.magenta})` }} />
        <span style={mono(26, C.magenta)}>more capable, slower, costs more</span>
      </div>
    </AbsoluteFill>
  );
};

const WhyView: React.FC<{ t: number }> = ({ t }) => {
  const t0 = sceneStart('why');
  const rows = [
    { name: 'Sonnet 5.5', x: 0.5, label: '× ½', at: EX.half, note: 'small job: plenty', noteAt: EX.half + 0.6, col: C.cyan },
    { name: 'Opus 5.5', x: 1, label: '× 1', at: EX.why, note: 'a whole project: the better job', noteAt: EX.project, col: C.amber },
    { name: 'Fable 5.2', x: 2, label: '× 2', at: EX.twice, note: 'very hard problems', noteAt: EX.twice + 0.8, col: C.magenta },
  ];
  const UNIT = 380;
  return (
    <AbsoluteFill>
      <Title t={t} at={t0 + 0.2} color={C.amber}>
        Why Opus · the price next to Opus
      </Title>
      <div style={{ position: 'absolute', top: 300, left: 200 }}>
        <div style={{ ...mono(26, C.muted), marginBottom: 20 }}>price, next to Opus</div>
        {rows.map((r) => {
          const p = after(t, r.at, 0.7);
          return (
            <div key={r.name} style={{ display: 'flex', alignItems: 'center', height: 150, opacity: 0.25 + 0.75 * after(t, r.at - 0.3, 0.3) }}>
              <div style={{ width: 300, fontFamily: FONT.sans, fontSize: 44, fontWeight: 800, color: C.ink }}>{r.name}</div>
              <div style={{ width: UNIT * r.x * p, height: 64, borderRadius: 12, background: hexA(r.col, 0.75), boxShadow: `0 0 26px ${hexA(r.col, 0.5)}` }} />
              <div style={{ ...mono(44, r.col, { fontWeight: 800, whiteSpace: 'nowrap' }), marginLeft: 24, opacity: p }}>{r.label}</div>
              <div style={{ fontFamily: FONT.sans, fontSize: 36, color: C.ink, marginLeft: 44, whiteSpace: 'nowrap', ...fadeUp(after(t, r.noteAt, 0.5)) }}>{r.note}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', top: 820, width: '100%', textAlign: 'center', ...fadeUp(after(t, EX.plenty, 0.6)) }}>
        <Chip color={C.amber} size={40}>
          for ESP32 code, I find Opus is plenty
        </Chip>
      </div>
    </AbsoluteFill>
  );
};

const OthersView: React.FC<{ t: number }> = ({ t }) => {
  const t0 = sceneStart('others');
  const card = (name: string, co: string, at: number, col: string, verdict: string, vcol: string, vat: number) => (
    <div style={{ ...fadeUp(after(t, at, 0.5)) }}>
      <Panel color={col} style={{ padding: '28px 34px', width: 380, textAlign: 'center' }} lit={0.6}>
        <div style={{ fontFamily: FONT.sans, fontSize: 48, fontWeight: 800, color: C.ink }}>{name}</div>
        <div style={mono(24, C.muted)}>{co}</div>
        <div style={{ marginTop: 22 }}>
          <Chip color={vcol} size={26} p={after(t, vat, 0.4)}>
            {verdict}
          </Chip>
        </div>
      </Panel>
    </div>
  );
  return (
    <AbsoluteFill>
      <Title t={t} at={t0 + 0.2}>
        Other good choices
      </Title>
      <div style={{ position: 'absolute', top: 250, width: '100%', display: 'flex', justifyContent: 'center', gap: 50 }}>
        {card('GPT', 'OpenAI', EX.gpt, C.cyan, '✓ a good option', GREEN, EX.gpt + 0.5)}
        {card('Grok', 'xAI', EX.grok, C.cyan, '✓ a good option', GREEN, EX.grok + 0.5)}
      </div>
      <div style={{ position: 'absolute', top: 590, width: '100%', display: 'flex', justifyContent: 'center', gap: 50 }}>
        {card('DeepSeek', 'DeepSeek', EX.open, C.muted, '👁 watch it closely', C.amber, EX.watch)}
        {card('Qwen', 'Alibaba', EX.open + 0.4, C.muted, '👁 watch it closely', C.amber, EX.watch + 0.3)}
      </div>
    </AbsoluteFill>
  );
};

// ── agents: the model companies' own agents vs Pi ──────────────────────────

/** An agent card: name, maker, optional logo. */
const AgentCard: React.FC<{ name: string; by: string; color: string; p: number; lit?: number; logo?: boolean; w?: number }> = ({ name, by, color, p, lit = 0.5, logo, w = 380 }) => (
  <div style={{ width: w, ...fadeUp(p) }}>
    <Panel color={color} lit={lit} style={{ padding: '26px 28px', textAlign: 'center', display: 'grid', placeItems: 'center', gap: 10 }}>
      {logo ? <PiLogo size={90} /> : <div style={{ fontSize: 54 }}>🤖</div>}
      <div style={{ fontFamily: FONT.sans, fontSize: 46, fontWeight: 800, color: C.ink, whiteSpace: 'nowrap' }}>{name}</div>
      <div style={mono(24, C.muted)}>{by}</div>
    </Panel>
  </div>
);

const ModelChip: React.FC<{ name: string; co: string; color: string; p: number; lit?: number; w?: number }> = ({ name, co, color, p, lit = 0.4, w = 300 }) => (
  <div style={{ width: w, ...fadeUp(p) }}>
    <Panel color={color} lit={lit} style={{ padding: '16px 20px', textAlign: 'center' }}>
      <div style={{ fontFamily: FONT.sans, fontSize: 34, fontWeight: 700, color: C.ink }}>{name}</div>
      <div style={mono(20, C.muted)}>{co}</div>
    </Panel>
  </div>
);

const PI_MODELS: [string, string][] = [
  ['Claude', 'Anthropic'],
  ['GPT', 'OpenAI'],
  ['Grok', 'xAI'],
  ['Gemini', 'Google'],
  ['DeepSeek', 'DeepSeek'],
  ['Qwen', 'Alibaba'],
  ['Mistral', 'Mistral'],
  ['Kimi', 'Moonshot'],
];

const EXTENSIONS = ['search the web', 'sub-agents', 'MCP tools', 'voice', 'email', 'Claude subscription'];
const MORE = ['plan mode', 'themes', 'permission gates', 'SSH', 'prompt templates', 'sandbox'];

const AgentsView: React.FC<{ t: number }> = ({ t }) => {
  const t0 = sceneStart('agents');
  // 1. the model companies' own agents, each tied to its own models
  const vendor = (
    <AbsoluteFill>
      <div style={{ position: 'absolute', top: 150, width: '100%', textAlign: 'center', fontFamily: FONT.sans, fontSize: 46, fontWeight: 700, color: C.ink, ...fadeUp(after(t, EX.lots, 0.5)) }}>
        Lots of agents to choose from
      </div>
      <div style={{ position: 'absolute', top: 236, width: '100%', textAlign: 'center', ...mono(28, C.amber), ...fadeUp(after(t, EX.vendor, 0.5)) }}>
        some are made by the model companies themselves
      </div>
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <Arrow x1={790} y1={430} x2={1110} y2={430} p={after(t, EX.ownModels, 0.6)} color={C.amber} />
        <Arrow x1={790} y1={720} x2={1110} y2={720} p={after(t, EX.ownModels + 0.3, 0.6)} color={C.cyan} />
      </svg>
      <div style={{ position: 'absolute', left: 390, top: 310 }}>
        <AgentCard name="Claude Code" by="made by Anthropic" color={C.amber} p={after(t, EX.claudeCode, 0.5)} />
      </div>
      <div style={{ position: 'absolute', left: 390, top: 600 }}>
        <AgentCard name="Codex" by="made by OpenAI" color={C.cyan} p={after(t, EX.codex, 0.5)} />
      </div>
      <div style={{ position: 'absolute', left: 1140, top: 370 }}>
        <ModelChip name="Claude" co="Anthropic's models" color={C.amber} p={after(t, EX.ownModels + 0.3, 0.5)} w={360} />
      </div>
      <div style={{ position: 'absolute', left: 1140, top: 660 }}>
        <ModelChip name="GPT" co="OpenAI's models" color={C.cyan} p={after(t, EX.ownModels + 0.6, 0.5)} w={360} />
      </div>
      <div style={{ position: 'absolute', left: 1100, top: 520, width: 440, textAlign: 'center', ...mono(24, C.muted), opacity: after(t, EX.ownModels + 0.9, 0.5) }}>
        built around its own company’s models
      </div>
    </AbsoluteFill>
  );
  // 2. Pi: models from almost every company; switching keeps the agent
  const order = [0, 1, 2];
  const active = (i: number) => {
    if (t < EX.switch) return 0;
    const k = Math.min(order.length - 1, Math.floor((t - EX.switch) / 1.1));
    return order[k] === i ? 1 : 0;
  };
  const piAll = (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        {PI_MODELS.map((_, i) => {
          const x2 = 1010 + (i % 2) * 380;
          const y2 = 250 + Math.floor(i / 2) * 170;
          const a = active(i);
          return (
            <line
              key={i}
              x1={700}
              y1={540}
              x2={700 + (x2 - 700) * after(t, EX.piAll + i * 0.15, 0.4)}
              y2={540 + (y2 - 540) * after(t, EX.piAll + i * 0.15, 0.4)}
              stroke={a ? GREEN : hexA(C.cyan, 0.45)}
              strokeWidth={a ? 7 : 3}
              style={a ? { filter: `drop-shadow(0 0 10px ${hexA(GREEN, 0.8)})` } : undefined}
            />
          );
        })}
      </svg>
      <div style={{ position: 'absolute', left: 290, top: 360 }}>
        <AgentCard name="Pi" by="not made by a model company" color={GREEN} p={after(t, EX.pi, 0.5)} lit={0.9} logo w={420} />
      </div>
      {PI_MODELS.map(([name, co], i) => (
        <div key={name} style={{ position: 'absolute', left: 1010 + (i % 2) * 380, top: 250 + Math.floor(i / 2) * 170 - 46 }}>
          <ModelChip name={name} co={co} color={active(i) ? GREEN : C.cyan} lit={active(i) ? 0.9 : 0.3} p={after(t, EX.piAll + i * 0.15, 0.4)} w={330} />
        </div>
      ))}
      <div style={{ position: 'absolute', left: 230, top: 760, width: 540, textAlign: 'center', ...fadeUp(after(t, EX.keep, 0.5)) }}>
        <Chip color={GREEN} size={28}>
          switch the model, keep the agent
        </Chip>
      </div>
    </AbsoluteFill>
  );
  // 3. light, simple, extensions
  const pe = after(t, EX.ext, 0.6);
  const piExt = (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 230, top: 250, width: 560, textAlign: 'center' }}>
        <Panel color={GREEN} style={{ padding: '40px 30px 34px', display: 'grid', placeItems: 'center', gap: 20 }}>
          <PiLogo size={170} />
          <div style={{ fontFamily: FONT.sans, fontSize: 64, fontWeight: 800, color: C.ink }}>Pi</div>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
            {['light', 'simple'].map((s, i) => (
              <Chip key={s} color={GREEN} size={26} p={after(t, EX.light + i * 0.5, 0.4)}>
                {s}
              </Chip>
            ))}
          </div>
        </Panel>
      </div>
      <div style={{ position: 'absolute', left: 930, top: 250, width: 820, opacity: pe }}>
        <div style={{ ...mono(26, C.amber), marginBottom: 20 }}>extensions: small add-ons, each one a new skill</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18 }}>
          {EXTENSIONS.map((name, i) => (
            <Chip key={name} color={C.amber} size={32} p={after(t, EX.extTiles + i * 0.35, 0.4)}>
              + {name}
            </Chip>
          ))}
          {MORE.map((name, i) => (
            <Chip key={name} color={C.muted} size={28} p={after(t, EX.extMany + i * 0.2, 0.4)}>
              + {name}
            </Chip>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
  // 4. the one I use; your choice
  const choice = (
    <AbsoluteFill>
      <div style={{ position: 'absolute', top: 260, width: '100%', display: 'flex', justifyContent: 'center', gap: 60, alignItems: 'flex-end' }}>
        <div style={{ opacity: 0.6 }}>
          <AgentCard name="Claude Code" by="Anthropic" color={C.amber} p={1} lit={0.2} />
        </div>
        <div style={{ opacity: 0.6 }}>
          <AgentCard name="Codex" by="OpenAI" color={C.cyan} p={1} lit={0.2} />
        </div>
        <div style={{ display: 'grid', placeItems: 'center', gap: 20 }}>
          <Chip color={GREEN} size={28} p={after(t, EX.mineAgent + 0.3, 0.4)}>
            the one I use
          </Chip>
          <AgentCard name="Pi" by="almost any model" color={GREEN} p={1} lit={0.9} logo />
        </div>
      </div>
      <div style={{ position: 'absolute', top: 760, width: '100%', textAlign: 'center', ...fadeUp(after(t, EX.yours, 0.5)) }}>
        <Chip color={C.ink} size={36}>
          which agent you use is up to you
        </Chip>
      </div>
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill>
      <Title t={t} at={t0 + 0.2} color={GREEN}>
        Which agent?
      </Title>
      <Views t={t} starts={[t0, EX.pi - 0.4, EX.light - 0.6, EX.mineAgent - 0.4]} views={[vendor, piAll, piExt, choice]} />
    </AbsoluteFill>
  );
};

const GoView: React.FC<{ t: number }> = ({ t }) => {
  const p = after(t, EX.go - 0.2, 0.7);
  return (
    <AbsoluteFill style={{ display: 'grid', placeItems: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ ...mono(32, C.muted), marginBottom: 28, opacity: p }}>Next up</div>
        <div style={{ transform: `scale(${0.85 + 0.15 * p})`, opacity: p }}>
          <Panel color={GREEN} lit={p} style={{ padding: '50px 80px', display: 'grid', placeItems: 'center', gap: 26 }}>
            <PiLogo size={150} />
            <div style={{ ...GRAD_TEXT, fontSize: 96, fontWeight: 800 }}>Installing Pi</div>
            <div style={mono(28, C.muted)}>install it, sign in, and see how it works</div>
          </Panel>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── captions ───────────────────────────────────────────────────────────────

const CAPTIONS: Caption[] = [
  { at: EX.agent, text: 'AI agent: a program that writes code from plain words' },
  { at: EX.cloud, text: 'large language model: the AI that does the thinking, on a company’s computers' },
  { at: EX.companies, text: 'lots of companies make models, each with its own names' },
  { at: EX.sub, text: 'subscription: same price every month · API key: pay for what you use' },
  { at: EX.mine, text: 'mine: Anthropic’s Claude, with a subscription · Opus 5.5' },
  { at: EX.bars, text: 'bigger = more capable, but slower and more expensive' },
  { at: EX.start, text: 'Anthropic: if you’re not sure, start with Opus' },
  { at: EX.half, text: 'Sonnet costs half as much as Opus · Fable twice as much' },
  { at: EX.gpt, text: 'GPT (OpenAI) and Grok (xAI): good options too' },
  { at: EX.open, text: 'DeepSeek, Qwen: can work, but watch them closely' },
  { at: EX.claudeCode, text: 'Claude Code (Anthropic), Codex (OpenAI): built around their own company’s models' },
  { at: EX.piAll, text: 'Pi: works with models from almost every company' },
  { at: EX.ext, text: 'extension: a small add-on that gives Pi a new skill' },
  { at: EX.yours, text: 'which agent you use is up to you' },
  { at: EX.go - 0.2, text: 'next up: installing Pi' },
];

// ── the video ──────────────────────────────────────────────────────────────

const VIEWS = [IntroView, ModelView, LineupView, WhyView, OthersView, AgentsView, GoView];

export const AIAgentsScenes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ fontFamily: FONT.sans, color: C.ink }}>
      {VIEWS.map((V, i) => {
        const op = viewWeight(t, VIEW_STARTS, i);
        if (op <= 0.001) return null;
        return (
          <AbsoluteFill key={i} style={{ opacity: op }}>
            <V t={t} />
          </AbsoluteFill>
        );
      })}
      <div style={{ position: 'absolute', top: 960, width: '100%', display: 'grid', placeItems: 'center' }}>
        <CaptionLine captions={CAPTIONS} t={t} />
      </div>
    </AbsoluteFill>
  );
};
