/**
 * 1 · THE PROBLEM
 * "Let's say you want your program to know when someone presses a button." (the want)
 * "In the GPIO output video, your code drove a pin: it pushed the wire high or low."
 * "This time, the pin listens instead: your code reads it … A pin that listens is called an input."
 * "The obvious first try is to wire the button from a pin to ground, and read the pin. Press it … reads zero."
 * "But when you let go, the pin is connected to nothing at all. It floats. …"
 * "So how do you give a pin a level when nothing is driving it?"
 *
 * v4: opens on the want (a button, a finger) and defines input / read with a picture of each
 * side (the output video's driving pin on the left, this video's listening pin on the right)
 * before the first try. The pin diagram has no pulls yet and no input switch (not introduced
 * yet). While pressed the pad is 0 V; released, it wanders through the undefined band
 * (floatV) and the reads flip.
 * FACTS: VIH/VIL, IIH/IIL ≤ 50 nA (datasheet Table 5-3); "floating" = physics.
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { CaptionLine } from '../../components/CodeToHardware';
import { GREEN, mono, RED } from '../../components/Explainer';
import { Panel } from '../../components/Panel';
import { Kicker, Scene } from '../../components/Type';
import { C, hexA } from '../../theme/palette';
import { PinDriver } from '../gpio/parts';
import { after, InputPin, Pill, pinState, Read, TactSwitch, VTrace } from './parts';
import { downAt, FPS, PROBLEM as P, readAt, sceneDur } from './timeline';

const WIN = 7;

export function problemV(s: number) {
  return pinState({ wpu: 0, wpd: 0, press: s >= P.press && s < P.letGo ? 1 : 0, s }).v;
}

export const Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const wantIn = after(t, P.want, 0.6) * (1 - after(t, P.diagram - 0.5, 0.5));
  const wantDown = downAt([P.wantPress], t);
  const drove = after(t, P.drove);
  const listens = after(t, P.listens);
  const input = after(t, P.input);
  const diagIn = after(t, P.diagram - 0.1, 0.6);
  const traceIn = after(t, P.press - 0.2, 0.5);
  const press = t >= P.press && t < P.letGo ? 1 : 0;
  const st = pinState({ wpu: 0, wpd: 0, press, s: t });
  const reads: Read[] = [];
  for (let s = P.press; s <= t; s += P.readEvery) reads.push({ s, val: readAt(problemV(s), Math.round(s * 10)) });
  const last = reads[reads.length - 1];
  const s0 = Math.max(P.press, t - WIN);
  const listenSt = pinState({ wpu: 1, wpd: 0, press: 0 });

  return (
    <Scene durationInFrames={Math.round(sceneDur('problem') * FPS)}>
      <AbsoluteFill>
        <div style={{ position: 'absolute', top: 40, width: '100%', display: 'grid', placeItems: 'center' }}>
          <Kicker delay={0.1} accent="amber">
            Let's say you want…
          </Kicker>
        </div>

        {/* the want: a button, a finger, a program that wants to know — then output vs input */}
        {wantIn > 0.01 && (
          <div style={{ position: 'absolute', top: 120, left: 160, width: 1600, opacity: wantIn, display: 'grid', gap: 26 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 60 }}>
              <svg width={220} height={200} style={{ overflow: 'visible' }}>
                <TactSwitch x={110} y={120} press={wantDown ? 1 : 0} size={140} />
                {/* the finger */}
                <rect x={88} y={wantDown ? 36 : 10} width={44} height={70} rx={20} fill={hexA(C.cyan, 0.9)} />
              </svg>
              <div style={{ fontSize: 44, color: C.ink, lineHeight: 1.3 }}>
                someone presses a button…
                <br />
                <span style={{ color: C.amber, fontWeight: 700 }}>does your program know?</span>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30, height: 440 }}>
              <div style={{ opacity: drove, transform: `translateY(${(1 - drove) * 16}px)` }}>
                <Panel label="the GPIO output video · the pin drives" accent={C.amber} right="output">
                  <div style={{ display: 'grid', justifyItems: 'center', gap: 8 }}>
                    <div style={{ width: 740, height: 283, overflow: 'visible' }}>
                      <div style={{ transform: 'scale(0.672)', transformOrigin: 'top left' }}>
                        <PinDriver enable={1} level={1} showInput={0} />
                      </div>
                    </div>
                    <Pill color={C.amber} size={22}>
                      your code pushes the wire high or low
                    </Pill>
                  </div>
                </Panel>
              </div>
              <div style={{ opacity: listens, transform: `translateY(${(1 - listens) * 16}px)` }}>
                <Panel label="this video · the pin listens" accent={C.pink} right="input">
                  <div style={{ display: 'grid', justifyItems: 'center', gap: 8 }}>
                    <InputPin ie={1} wpu={1} wpd={0} showUp={0} showDown={0} showGate={0} showButton={1} press={0} v={listenSt.v} reading={1} width={740} />
                    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                      <Pill color={C.pink} size={22}>
                        your code reads it → its level, 1 or 0
                      </Pill>
                      <span style={{ opacity: input, ...mono(24, C.pink, { fontWeight: 800 }) }}>= an input</span>
                    </div>
                  </div>
                </Panel>
              </div>
            </div>
          </div>
        )}

        {/* the first try: button to ground, nothing else */}
        <div style={{ position: 'absolute', left: 160, top: 112, width: 1600, display: 'grid', gap: 18, opacity: diagIn }}>
          <div style={{ height: 470 }}>
            <Panel label="the first try · GPIO 18 → button → GND" accent={C.pink} right="nothing else on the pin">
              <div style={{ display: 'grid', placeItems: 'center' }}>
                <InputPin ie={1} wpu={0} wpd={0} showUp={0} showDown={0} showGate={0} press={press} v={st.v} floating={st.floating} reading={last ? last.val : null} width={1040} />
              </div>
            </Panel>
          </div>
          <div style={{ height: 300, opacity: traceIn }}>
            <Panel
              label="the pin's voltage · and what your code reads"
              accent={C.magenta}
              right={
                t >= P.floats ? (
                  <span>
                    <span style={{ color: GREEN }}>pressed → 0 ✓</span>
                    <span style={{ color: C.muted }}>{'  ·  '}</span>
                    <span style={{ color: RED }}>released → floating ✗</span>
                  </span>
                ) : t >= P.readsZero ? (
                  <span style={{ color: GREEN }}>pressed → 0 ✓</span>
                ) : undefined
              }
            >
              <VTrace W={1544} H={230} s0={s0} s1={s0 + WIN} vAt={problemV} upTo={t} bands={after(t, P.floats, 0.6)} reads={reads} />
            </Panel>
          </div>
        </div>

        <div style={{ position: 'absolute', top: 944, width: '100%', display: 'grid', placeItems: 'center' }}>
          <CaptionLine
            captions={[
              { at: P.drove, text: 'output: your code drives the pin · input: the pin listens and your code reads its level' },
              { at: P.diagram, text: 'first try: button from GPIO 18 to GND, nothing else' },
              { at: P.floats, text: 'released → connected to nothing → the pin floats: 1 or 0, changing on its own' },
              { at: P.question, text: 'So how do you give a pin a level when nothing is driving it?' },
            ]}
            t={t}
            size={34}
          />
        </div>
      </AbsoluteFill>
    </Scene>
  );
};
