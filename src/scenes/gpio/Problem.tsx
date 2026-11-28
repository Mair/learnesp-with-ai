/**
 * 1 · THE PROBLEM — the want, and the obvious first try, run for real.
 *
 *   "Let's say you want your code to switch on an LED, which is a small light."
 *   "The LED is wired to one of the chip's pins… This one is called GPIO 2."
 *   "The obvious first try is a single line: gpio_set_level, with the pin, and a one for on."
 *   "Flash it onto the board, and the call returns ESP_OK…"  ✓ no error
 *   "…but the LED stays dark."                                 ✗ the LED stays dark
 *   "That's because at reset… every pin is only listening…"
 *   "So how do you make a pin switch something on?"
 *
 * The answer scene reuses this exact picture (`ProblemPicture`): code on the left, the LED on
 * the right, so the fix is the only thing that changes (SCRIPT.md "The problem").
 *
 * FACTS: pins are output-disabled at reset (datasheet); gpio_set_level never enables the
 * output and returns ESP_OK (gpio.c); the log lines are QEMU output (lab/logs/v1.log).
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { CaptionLine } from '../../components/CodeToHardware';
import { GREEN, RED } from '../../components/Explainer';
import { Led } from '../../components/Gadgets';
import { Panel } from '../../components/Panel';
import { Kicker, Scene } from '../../components/Type';
import { C, FONT, hexA } from '../../theme/palette';
import { after, CodeBlock, Pill } from './parts';
import { FIRST_TRY, FIRST_TRY_LIVE, FPS, LOG_FIRST_TRY, PROBLEM as P, sceneDur } from './timeline';

/** the two panels the problem and the answer share: code (left) and the LED on its pin (right) */
export const ProblemPicture: React.FC<{
  t: number;
  code: string[];
  live: number;
  liveSince: number;
  codeIn: number;
  ledIn: number;
  ledOn: boolean;
  /** inside the code panel, under the live line */
  codeBadge?: React.ReactNode;
  /** under the code panel */
  below?: React.ReactNode;
  /** stacked in the LED panel, top to bottom */
  ledNotes: React.ReactNode[];
  ledLabel?: string;
  codeSize?: number;
  /** the GPIO 2 pin and its wire fade in when the VO defines "pin" (0..1) */
  pinIn?: number;
}> = ({ t, code, live, liveSince, codeIn, ledIn, ledOn, codeBadge, below, ledNotes, ledLabel = 'the LED on GPIO 2', codeSize = 34, pinIn = 1 }) => (
  <div style={{ position: 'absolute', left: 160, top: 170, width: 1600, display: 'grid', gridTemplateColumns: '900px 1fr', gap: 40 }}>
    <div style={{ display: 'grid', gap: 26, alignContent: 'start', opacity: codeIn, transform: `translateY(${(1 - codeIn) * 24}px)` }}>
      <div style={{ height: 420, position: 'relative' }}>
        <Panel label="main/main.c" accent={C.cyan} right="ESP-IDF">
          <CodeBlock lines={code} t={t} live={live} liveSince={liveSince} size={codeSize} lineHeight={1.5} />
        </Panel>
        {codeBadge}
      </div>
      {below}
    </div>
    <div style={{ height: 650, opacity: ledIn, transform: `translateY(${(1 - ledIn) * 24}px)` }}>
      <Panel label={ledLabel} accent={C.amber}>
        <div style={{ display: 'grid', justifyItems: 'center', gap: 16, paddingTop: 10 }}>
          {/* the pin, its wire, the LED: resistor and ground wait for the circuit scene, where they're defined */}
          <div style={{ display: 'flex', alignItems: 'center', height: 280 }}>
            <div style={{ opacity: pinIn, display: 'grid', justifyItems: 'center', gap: 8 }}>
              <div style={{ fontFamily: FONT.mono, fontSize: 22, fontWeight: 700, color: C.pink }}>GPIO 2</div>
              <div style={{ width: 70, height: 70, borderRadius: 10, border: `3px solid ${C.pink}`, background: hexA(C.pink, 0.22), boxShadow: `0 0 18px ${hexA(C.pink, 0.5)}`, display: 'grid', placeItems: 'center', fontFamily: FONT.mono, fontSize: 20, fontWeight: 700, color: C.ink }}>IO2</div>
            </div>
            <div style={{ opacity: pinIn, width: 120, height: 5, borderRadius: 3, margin: '30px 12px 0', background: ledOn ? C.amber : hexA(C.muted, 0.7), boxShadow: ledOn ? `0 0 12px ${C.amber}` : 'none' }} />
            <Led brightness={ledOn ? 1 : 0} size={280} />
          </div>
          {ledNotes.map((n, i) => (
            <div key={i} style={{ minHeight: 40, display: 'grid', placeItems: 'center' }}>
              {n}
            </div>
          ))}
        </div>
      </Panel>
    </div>
  </div>
);

export const Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const codeIn = after(t, P.codeIn, 0.6);
  const ledIn = after(t, P.ledIn, 0.6);
  const pin = after(t, P.pinIn, 0.5);
  const gpio2 = after(t, P.gpio2, 0.4);
  const reset = after(t, P.reset, 0.4);
  const listen = after(t, P.listening, 0.4);
  const drive = after(t, P.drive, 0.4);
  const ok = after(t, P.espOk, 0.35);
  const result = after(t, P.result, 0.4);
  const dark = after(t, P.dark, 0.4);
  const boot = after(t, P.run - 0.25, 0.3);
  const running = t >= P.run;

  return (
    <Scene durationInFrames={Math.round(sceneDur('problem') * FPS)}>
      <AbsoluteFill>
        <div style={{ position: 'absolute', top: 70, width: '100%', display: 'grid', placeItems: 'center' }}>
          <Kicker delay={0.1} accent="amber">
            Let's say you want…
          </Kicker>
        </div>

        <ProblemPicture
          t={t}
          code={FIRST_TRY}
          live={running ? FIRST_TRY_LIVE : -1}
          liveSince={P.run}
          codeIn={codeIn}
          ledIn={ledIn}
          ledOn={false}
          pinIn={pin}
          codeBadge={
            ok > 0 && (
              <div style={{ position: 'absolute', right: 40, top: 316, opacity: ok, display: 'grid', gap: 8, justifyItems: 'end' }}>
                <Pill color={GREEN} size={24} solid>
                  → returns ESP_OK
                </Pill>
                <div style={{ opacity: result, fontSize: 21, color: C.ink, fontFamily: FONT.sans }}>
                  the <b style={{ color: GREEN }}>return value</b>: the result the call hands back · <b>ESP_OK</b> = nothing wrong
                </div>
              </div>
            )
          }
          below={
            <div style={{ height: 150 }}>
              <Panel label="recorded in QEMU (ESP32 emulator) · the return value printed" accent={C.muted}>
                <div style={{ fontFamily: FONT.mono, fontSize: 21, display: 'grid', gap: 8, paddingTop: 2 }}>
                  <span style={{ opacity: boot, color: C.ink }}>{LOG_FIRST_TRY[0]}</span>
                  <span style={{ opacity: ok, color: GREEN }}>{LOG_FIRST_TRY[1]}</span>
                  <span style={{ opacity: ok, color: hexA(C.ink, 0.7), fontStyle: 'italic' }}>✓ no error · no warning</span>
                </div>
              </Panel>
            </div>
          }
          ledNotes={[
            <div key="pin" style={{ opacity: pin, display: 'grid', gap: 6, justifyItems: 'center' }}>
              <Pill color={C.pink} size={24}>
                {gpio2 > 0.5 ? 'pin · GPIO 2' : 'a pin'}
              </Pill>
              <span style={{ fontSize: 20, color: C.muted }}>a metal leg of the chip · how code reaches the outside</span>
            </div>,
            <div key="dark" style={{ opacity: dark, fontSize: 30, fontWeight: 600, color: RED }}>
              ✗ the LED stays dark
            </div>,
            <div key="reset" style={{ opacity: reset }}>
              <Pill color={C.muted} size={22}>
                at reset (start-up) · every pin only listens
              </Pill>
            </div>,
            <div key="listen" style={{ opacity: listen, display: 'grid', gap: 6, justifyItems: 'center' }}>
              <Pill color={C.cyan} size={24}>
                listening · reads its wire
              </Pill>
              <span style={{ opacity: drive, fontSize: 20, color: C.amber }}>driving = pushing the wire high or low · not allowed yet</span>
            </div>,
          ]}
        />

        <div style={{ position: 'absolute', top: 870, width: '100%', display: 'grid', placeItems: 'center' }}>
          <CaptionLine captions={[{ at: P.question, text: 'So how do you make a pin switch something on?' }]} t={t} size={46} />
        </div>
      </AbsoluteFill>
    </Scene>
  );
};
