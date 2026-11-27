/**
 * install-pi: the two graphic overlays, each on an opaque backdrop of its own over a held frame
 * of the take, fading in and out:
 *
 *   intro  "Installing Pi": the steps of this video, lit as the VO names them
 *   dict   dictation: say the prompt, software types it · depends on your operating system ·
 *          mine: VoxType + Parakeet on Linux · lots of options · ask Pi which one
 *
 * Every animation is a pure function of the absolute time `t`; cues are OV in timeline.ts.
 */
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { Backdrop } from '../../components/Backdrop';
import { CaptionLine } from '../../components/CodeToHardware';
import type { Caption } from '../../components/pwm';
import { C, FONT, GRAD_TEXT, hexA } from '../../theme/palette';
import { after, clamp01, fadeUp, GREEN, mono } from '../intro/kit';
import { Arrow, Chip, Panel, PiLogo, Title, Views } from '../ai-agents/Scenes';
import { OV } from './timeline';

const STEPS = ["look around Pi's website", 'install Pi', 'add an extension', 'sign in', 'ask a question', 'change your code'];

const IntroView: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill>
    <Title t={t} at={0.2}>
      Setup · installing Pi
    </Title>
    <div style={{ position: 'absolute', top: 170, width: '100%', display: 'grid', placeItems: 'center', gap: 26, ...fadeUp(after(t, 0.3, 0.6)) }}>
      <PiLogo size={130} />
      <div style={{ ...GRAD_TEXT, fontSize: 96, fontWeight: 800 }}>Installing Pi</div>
    </div>
    <div style={{ position: 'absolute', top: 560, left: 160, width: 1600, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
      {STEPS.map((s, i) => {
        const p = after(t, OV.steps[i], 0.45);
        return (
          <div key={s} style={fadeUp(p)}>
            <Panel color={i === 5 ? C.amber : C.cyan} lit={p * 0.6} style={{ padding: '20px 26px', display: 'flex', alignItems: 'center', gap: 20 }}>
              <span style={{ ...mono(34, i === 5 ? C.amber : C.cyan, { fontWeight: 800 }), width: 44 }}>{i + 1}</span>
              <span style={{ fontFamily: FONT.sans, fontSize: 36, color: C.ink }}>{s}</span>
            </Panel>
          </div>
        );
      })}
    </div>
  </AbsoluteFill>
);

/** A microphone with sound waves while you speak. */
const Mic: React.FC<{ t: number; on: number }> = ({ t, on }) => (
  <svg width={260} height={260} viewBox="0 0 260 260">
    {[0, 1, 2].map((k) => {
      const ph = ((t * 1.4 + k / 3) % 1) * on;
      return <circle key={k} cx={130} cy={110} r={60 + ph * 70} fill="none" stroke={hexA(GREEN, 0.6 * (1 - ph) * on)} strokeWidth={4} />;
    })}
    <rect x={100} y={40} width={60} height={110} rx={30} fill={hexA(C.ink, 0.92)} />
    <path d="M 78 110 Q 78 175 130 175 Q 182 175 182 110" fill="none" stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
    <line x1={130} y1={175} x2={130} y2={215} stroke={C.ink} strokeWidth={8} />
    <line x1={95} y1={218} x2={165} y2={218} stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
  </svg>
);

/** Pi's typing box, with text appearing as if typed. */
const PiBox: React.FC<{ t: number; at: number; text: string; w: number; cps?: number; label?: string }> = ({ t, at, text, w, cps = 28, label = 'Pi' }) => {
  const n = Math.floor(clamp01((t - at) / (text.length / cps)) * text.length);
  return (
    <div style={{ width: w, borderRadius: 16, background: '#0b0818', border: `2px solid ${hexA(C.cyan, 0.45)}`, boxShadow: '0 24px 70px rgba(0,0,0,.55)', overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 18px', background: hexA(C.cyan, 0.08) }}>
        <PiLogo size={34} />
        <span style={mono(22, C.muted)}>{label}</span>
      </div>
      <div style={{ padding: '22px 26px', minHeight: 70, ...mono(32, C.ink, { lineHeight: 1.45 }) }}>
        {t >= at ? text.slice(0, n) : ''}
        <span style={{ opacity: Math.floor(t * 2) % 2 ? 1 : 0.2, color: GREEN }}>▌</span>
      </div>
    </div>
  );
};

const OS = [
  { name: 'Linux', note: 'mine: VoxType + Parakeet', col: GREEN },
  { name: 'Windows', note: 'lots of options', col: C.cyan },
  { name: 'macOS', note: 'lots of options', col: C.cyan },
];
const QUESTION = 'What free dictation software will work best on my machine?';

const DictView: React.FC<{ t: number }> = ({ t }) => {
  // 1. say it, the software types it
  const speak = clamp01((t - OV.say) / 0.5) * (1 - clamp01((t - OV.type - 4) / 0.6));
  const flow = (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <Arrow x1={470} y1={470} x2={620} y2={470} p={after(t, OV.say + 0.6, 0.5)} color={GREEN} />
        <Arrow x1={1060} y1={470} x2={1200} y2={470} p={after(t, OV.type, 0.5)} color={GREEN} />
      </svg>
      <div style={{ position: 'absolute', left: 200, top: 330, ...fadeUp(after(t, OV.say - 0.3, 0.5)) }}>
        <Mic t={t} on={speak} />
        <div style={{ ...mono(26, C.muted), textAlign: 'center', marginTop: 4 }}>you say it</div>
      </div>
      <div style={{ position: 'absolute', left: 650, top: 380, width: 390, ...fadeUp(after(t, OV.say + 0.8, 0.5)) }}>
        <Panel color={GREEN} lit={0.6} style={{ padding: '26px 24px', textAlign: 'center' }}>
          <div style={{ fontFamily: FONT.sans, fontSize: 38, fontWeight: 700, color: C.ink }}>dictation software</div>
          <div style={{ ...mono(22, C.muted), marginTop: 10 }}>turns what you say into typing</div>
        </Panel>
      </div>
      <div style={{ position: 'absolute', left: 1220, top: 380, ...fadeUp(after(t, OV.type, 0.5)) }}>
        <PiBox t={t} at={OV.type + 0.3} text="what does this project do" w={560} />
      </div>
    </AbsoluteFill>
  );
  // 2. it depends on your operating system; mine; lots of options
  const os = (
    <AbsoluteFill>
      <div style={{ position: 'absolute', top: 190, width: '100%', textAlign: 'center', fontFamily: FONT.sans, fontSize: 46, fontWeight: 700, color: C.ink, ...fadeUp(after(t, OV.ways, 0.5)) }}>
        The best one depends on your operating system
      </div>
      <div style={{ position: 'absolute', top: 330, width: '100%', display: 'flex', justifyContent: 'center', gap: 50 }}>
        {OS.map((o, i) => {
          const lit = i === 0 ? after(t, OV.linux, 0.4) : after(t, OV.options + 0.3 * (i - 1), 0.4);
          return (
            <div key={o.name} style={{ width: 460, ...fadeUp(after(t, OV.os + 0.25 * i, 0.45)) }}>
              <Panel color={o.col} lit={lit * 0.8} style={{ padding: '30px 30px', textAlign: 'center', height: 330 }}>
                <div style={{ fontFamily: FONT.sans, fontSize: 52, fontWeight: 800, color: C.ink }}>{o.name}</div>
                {i === 0 ? (
                  <div style={{ marginTop: 26, display: 'grid', gap: 16, justifyItems: 'center' }}>
                    <Chip color={GREEN} size={30} p={after(t, OV.voxtype, 0.4)}>
                      VoxType
                    </Chip>
                    <Chip color={C.amber} size={26} p={after(t, OV.parakeet, 0.4)}>
                      + Parakeet speech model
                    </Chip>
                    <div style={{ ...mono(22, C.muted), opacity: after(t, OV.local, 0.4) }}>runs on your own computer</div>
                  </div>
                ) : (
                  <div style={{ marginTop: 40, ...mono(28, C.cyan), opacity: lit }}>{o.note}</div>
                )}
              </Panel>
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', top: 690, left: 220, width: 460, textAlign: 'center', ...fadeUp(after(t, OV.linux + 0.4, 0.5)) }}>
        <span style={mono(28, C.muted)}>what I use</span>
      </div>
    </AbsoluteFill>
  );
  // 3. ask Pi which one
  const ask = (
    <AbsoluteFill>
      <div style={{ position: 'absolute', top: 210, width: '100%', textAlign: 'center', fontFamily: FONT.sans, fontSize: 46, fontWeight: 700, color: C.ink, ...fadeUp(after(t, OV.ask - 0.2, 0.5)) }}>
        Not sure which one? Ask Pi.
      </div>
      <div style={{ position: 'absolute', top: 360, width: '100%', display: 'grid', placeItems: 'center' }}>
        <PiBox t={t} at={OV.question} text={QUESTION} w={1300} cps={24} />
      </div>
      <div style={{ position: 'absolute', top: 640, width: '100%', textAlign: 'center', ...fadeUp(after(t, OV.follow, 0.5)) }}>
        <Chip color={GREEN} size={34}>
          then follow its instructions
        </Chip>
      </div>
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill>
      <Title t={t} at={OV.dictIn + 0.2} color={GREEN}>
        Talk instead of typing · dictation
      </Title>
      <Views t={t} starts={[OV.dictIn, OV.ways - 0.4, OV.ask - 0.5]} views={[flow, os, ask]} />
    </AbsoluteFill>
  );
};

const CAPTIONS: Caption[] = [
  { at: OV.map, text: "this video: Pi's website → install → extension → sign in → a question → change the code" },
  { at: OV.introOut + 0.1, text: '' },
  { at: OV.say, text: 'dictation: software that types what you say' },
  { at: OV.os, text: 'the best one depends on your operating system' },
  { at: OV.parakeet, text: 'speech model: an AI that turns speech into text, on your own computer' },
  { at: OV.options, text: 'lots of options for every operating system' },
  { at: OV.ask, text: 'ask Pi: “What free dictation software will work best on my machine?”' },
  { at: OV.dictOut, text: '' },
];

/** One overlay window: fades in at `a`, out over the last 0.8 s before `b`. */
const win = (t: number, a: number, b: number) =>
  interpolate(t, [a - 0.01, a + (a === 0 ? 0 : 0.6), b - 0.8, b], [a === 0 ? 1 : 0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

export const Overlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const inIntro = t <= OV.introOut + 0.05;
  const inDict = t >= OV.dictIn - 0.05 && t <= OV.dictOut + 0.05;
  if (!inIntro && !inDict) return null;
  const op = inIntro ? win(t, OV.introIn, OV.introOut) : win(t, OV.dictIn, OV.dictOut);
  return (
    <AbsoluteFill style={{ opacity: op, zIndex: 20 }}>
      <AbsoluteFill style={{ isolation: 'isolate', background: '#000' }}>
        <Backdrop floor={false} />
      </AbsoluteFill>
      <AbsoluteFill style={{ fontFamily: FONT.sans, color: C.ink }}>
        {inIntro ? <IntroView t={t} /> : <DictView t={t} />}
        <div style={{ position: 'absolute', top: 960, width: '100%', display: 'grid', placeItems: 'center' }}>
          <CaptionLine captions={CAPTIONS} t={t} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
