/**
 * 2 · THE ANSWER — on the problem's own picture.
 *
 *   "It takes two steps."
 *   "First, you make the pin an output, so it drives its wire…"   → gpio_set_direction appears, lit
 *   "Then you set its level: one for high, zero for low…"          → gpio_set_level lit
 *   "With a one, the pin goes high, and the LED lights."           → ✓ the LED lights
 *   "A pin that can do this is called a GPIO…"                      → G·P·I·O lands letter by letter
 *   "Output means it can drive its wire, input means it can listen to it, and general purpose
 *    means your code decides which."
 *
 * Same two panels as the problem (`ProblemPicture`), same program, one line added: the
 * difference is the only thing that changes (SCRIPT.md "The problem").
 */
import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { GREEN } from '../../components/Explainer';
import { Kicker, Scene } from '../../components/Type';
import { C, GRAD_TEXT } from '../../theme/palette';
import { after, clamp01, Pill } from './parts';
import { ProblemPicture } from './Problem';
import { ANSWER as A, ANSWER_CODE, ANSWER_IDX, FPS, sceneDur } from './timeline';

const WORDS = [
  { letter: 'G', rest: 'eneral', def: 'your code decides which', defAt: 'general' as const },
  { letter: 'P', rest: 'urpose', def: '', defAt: null },
  { letter: 'I', rest: 'nput /', def: 'listens to its wire', defAt: 'input' as const },
  { letter: 'O', rest: 'utput', def: 'drives its wire', defAt: 'output' as const },
];

export const Answer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const picIn = after(t, A.steps, 0.6);
  const step1 = after(t, A.output, 0.4);
  const drives = after(t, A.drives, 0.4);
  const step2 = after(t, A.level, 0.4);
  const levelDef = after(t, A.levelDef, 0.4);
  const lit = after(t, A.lights, 0.4);
  const shrink = after(t, A.letters[0] - 0.5, 0.7);

  // the code's live line follows the two steps
  const live = t >= A.level ? ANSWER_IDX.level : t >= A.output ? ANSWER_IDX.direction : -1;
  const liveSince = t >= A.level ? A.level : A.output;
  // before step 1, the new line isn't there yet
  const code = t >= A.output ? ANSWER_CODE : ANSWER_CODE.filter((_, i) => i !== ANSWER_IDX.direction).concat(['']);

  return (
    <Scene durationInFrames={Math.round(sceneDur('answer') * FPS)}>
      <AbsoluteFill>
        <div style={{ position: 'absolute', top: 70, width: '100%', display: 'grid', placeItems: 'center' }}>
          <Kicker delay={0.1} accent="cyan">
            The answer · two steps
          </Kicker>
        </div>

        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 1 - shrink,
            transform: `translateY(${-30 * shrink}px) scale(${1 - 0.06 * shrink})`,
            transformOrigin: 'top center',
          }}
        >
          <ProblemPicture
            t={t}
            code={code}
            live={live}
            liveSince={liveSince}
            codeIn={picIn}
            ledIn={picIn}
            ledOn={t >= A.lights}
            ledLabel="the same breadboard · GPIO 2 → 220 Ω → LED"
            codeSize={28}
            below={
              <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
                <div style={{ opacity: step1, display: 'grid', gap: 6 }}>
                  <Pill color={C.cyan} size={26}>
                    ① make the pin an output
                  </Pill>
                  <span style={{ opacity: drives, fontSize: 21, color: C.muted, paddingLeft: 8 }}>output = the pin drives its wire, instead of only listening to it</span>
                </div>
                <div style={{ opacity: step2, display: 'grid', gap: 6 }}>
                  <Pill color={C.amber} size={26}>
                    ② set its level: 1 = HIGH · 0 = LOW
                  </Pill>
                  <span style={{ opacity: levelDef, fontSize: 21, color: C.muted, paddingLeft: 8 }}>level = which of the two the pin is at</span>
                </div>
              </div>
            }
            ledNotes={[
              <div key="hi" style={{ opacity: lit }}>
                <Pill color={C.amber} size={26}>
                  GPIO 2 · driving · HIGH 3.3 V
                </Pill>
              </div>,
              <div key="ok" style={{ opacity: lit, fontSize: 30, fontWeight: 600, color: GREEN }}>
                ✓ the LED lights
              </div>,
            ]}
          />
        </div>

        <div style={{ position: 'absolute', top: 300, width: '100%', display: 'flex', justifyContent: 'center', gap: 80, opacity: shrink }}>
          {WORDS.map((w, i) => {
            const s = spring({ frame: frame - A.letters[i] * fps, fps, config: { damping: 11, mass: 0.6, stiffness: 140 } });
            const wordIn = after(t, A.words[i], 0.45);
            const defIn = w.defAt ? after(t, A.defs[w.defAt], 0.45) : 0;
            return (
              <div key={w.letter} style={{ display: 'grid', justifyItems: 'center', gap: 4, width: 360 }}>
                <div
                  style={{
                    ...GRAD_TEXT,
                    fontSize: 220,
                    fontWeight: 800,
                    lineHeight: 1,
                    opacity: clamp01(s * 3),
                    transform: `scale(${interpolate(s, [0, 1], [0.6, 1])})`,
                  }}
                >
                  {w.letter}
                </div>
                <div style={{ fontSize: 44, fontWeight: 600, color: C.ink, opacity: wordIn, transform: `translateY(${(1 - wordIn) * 16}px)` }}>
                  <span style={{ color: C.cyan }}>{w.letter}</span>
                  {w.rest}
                </div>
                <div style={{ fontSize: 26, color: C.amber, opacity: defIn, transform: `translateY(${(1 - defIn) * 12}px)`, textAlign: 'center', minHeight: 36 }}>{w.def}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </Scene>
  );
};
