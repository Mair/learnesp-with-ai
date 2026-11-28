/**
 * 2 · THE ANSWER
 * "Think of a lever held up by a weak spring. Left alone, it rests up. Push it down, and your
 *  hand easily beats the spring. Let go, and the spring lifts it back up."   (real-world example)
 * "The fix works the same way. A weak resistor … holds the pin high, as long as nothing stronger is in charge."
 * "When you press the button, its direct path to ground is far stronger … the pin drops to zero."
 * "So released reads one, and pressed reads zero. That weak resistor is called a pull-up …"
 *
 * The lever plays first, alone and large; on a1 it shrinks to the left and the pin diagram
 * (the problem's, now with the pull-up) comes in beside it, with the mapping under the lever
 * (spring = the pull-up, hand = the button). Then PULL-UP lands.
 */
import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Kicker, Scene } from '../../components/Type';
import { C, GRAD_TEXT } from '../../theme/palette';
import { after, clamp01, inOutLocal, InputPin, Pill, pinState, SpringLever } from './parts';
import { ANSWER as A, FPS, readAt, sceneDur } from './timeline';

const PRESSES: [number, number][] = [
  [A.press, A.release],
  [A.pressed, A.pressed + 1.3],
];
const down = (t: number) => PRESSES.some(([a, b]) => t >= a && t < b);

export const Answer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const leverIn = after(t, A.lever, 0.6);
  // the hand pushes the lever down between "Push" and "Let go", then with every button press
  const [lp0, lp1] = A.leverPress;
  const leverTarget = (t >= lp0 && t < lp1) || (t >= A.diagramIn && down(t)) ? 1 : 0;
  const leverEdge = t >= lp1 ? lp1 : lp0;
  const leverPress = t < lp0 ? 0 : t < A.diagramIn ? (leverTarget ? inOutLocal((t - lp0) / 0.35) : 1 - inOutLocal((t - leverEdge) / 0.35)) : leverTarget;
  const split = inOutLocal((t - (A.diagramIn - 0.2)) / 0.7);
  const diagIn = after(t, A.diagramIn, 0.7);
  const wpu = clamp01((t - A.resistor) / 0.35);
  const press = down(t) ? 1 : 0;
  const st = pinState({ wpu: t >= A.resistor ? 1 : 0, wpd: 0, press, s: t });
  const reading = readAt(st.v, Math.round(t * 2));
  const shrink = after(t, A.word - 0.5, 0.7);
  const s = spring({ frame: frame - A.word * fps, fps, config: { damping: 11, mass: 0.6, stiffness: 140 } });
  // lever: centred and large while alone, then left and smaller
  const leverW = 520 + (1 - split) * 180;
  const leverLeft = 160 + (1 - split) * (960 - 160 - leverW / 2);

  return (
    <Scene durationInFrames={Math.round(sceneDur('answer') * FPS)}>
      <AbsoluteFill>
        <div style={{ position: 'absolute', top: 40, width: '100%', display: 'grid', placeItems: 'center' }}>
          <Kicker delay={0.1} accent="cyan">
            The answer
          </Kicker>
        </div>

        <div style={{ position: 'absolute', inset: 0, transform: `scale(${1 - 0.22 * shrink})`, transformOrigin: '50% 130px' }}>
          {/* the real-world example */}
          <div style={{ position: 'absolute', left: leverLeft, top: 150, opacity: leverIn }}>
            <SpringLever press={leverPress} showSpring={after(t, A.spring)} mapping={after(t, A.resistor)} width={leverW} />
          </div>

          {/* the pin, now with the pull-up */}
          <div style={{ position: 'absolute', left: 720, top: 130, width: 1100, display: 'grid', justifyItems: 'center', gap: 14, opacity: diagIn, transform: `translateY(${(1 - diagIn) * 24}px)` }}>
            <div style={{ display: 'flex', gap: 24, height: 50 }}>
              <div style={{ opacity: after(t, A.high) }}>
                <Pill color={C.amber} size={24}>
                  nothing pressing → held HIGH
                </Pill>
              </div>
              <div style={{ opacity: after(t, A.takes) }}>
                <Pill color={C.cyan} size={24}>
                  button → its direct path to GND wins
                </Pill>
              </div>
            </div>
            <InputPin ie={1} wpu={wpu} wpd={0} showUp={after(t, A.resistor - 0.3, 0.5)} showDown={0} showGate={0} press={press} v={st.v} floating={st.floating} reading={reading} width={1060} />
            <div style={{ display: 'flex', gap: 40, height: 60, fontFamily: 'JetBrains Mono, monospace', fontSize: 40, fontWeight: 700 }}>
              <span style={{ opacity: after(t, A.released), color: C.amber }}>released → 1</span>
              <span style={{ opacity: after(t, A.pressed), color: C.cyan }}>pressed → 0</span>
            </div>
          </div>
        </div>

        <div style={{ position: 'absolute', top: 690, width: '100%', display: 'grid', justifyItems: 'center' }}>
          <div
            style={{
              ...GRAD_TEXT,
              fontSize: 200,
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: '.04em',
              opacity: clamp01(s * 3),
              transform: `scale(${interpolate(s, [0, 1], [0.6, 1])})`,
            }}
          >
            PULL-UP
          </div>
        </div>
      </AbsoluteFill>
    </Scene>
  );
};
