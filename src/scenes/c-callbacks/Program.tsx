/**
 * 3 · THE PROGRAM — both sides at once (SCRIPT.md: the code of both sides together before
 * pulling out each part). Right: the button code, which loses your LED lines and calls
 * on_long_press / on_press instead (code mutation from the first try). Left: your code, toggle
 * and blink, and app_main handing them over with &led.
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { CaptionLine } from '../../components/CodeToHardware';
import { Panel } from '../../components/Panel';
import { Kicker, Scene } from '../../components/Type';
import { C } from '../../theme/palette';
import { after, CodeLines, fadeUp, GREEN, RED } from './parts';
import { BTN, CODE_BTN, CODE_MINE, CODE_TRY, FPS, MINE, PROGRAM as P, sceneDur, TRY, TRY_LED } from './timeline';

const PANEL_L = { left: 60, top: 116, width: 880, height: 800 };
const PANEL_R = { left: 980, top: 116, width: 880, height: 800 };
const SIZE = 18;
const LH = 1.38;

export const Program: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const swap = after(t, P.calls - 0.2, 0.4);
  const leftIn = after(t, P.left - 0.2, 0.5);
  const lost = t >= P.lost;
  return (
    <Scene durationInFrames={Math.round(sceneDur('program') * FPS)}>
      <AbsoluteFill>
        <div style={{ position: 'absolute', top: 40, width: '100%', display: 'grid', placeItems: 'center' }}>
          <Kicker delay={0.1} accent="amber">
            The program with callbacks
          </Kicker>
        </div>
        {/* your code */}
        <div style={{ position: 'absolute', ...PANEL_L, ...fadeUp(leftIn, 24) }}>
          <Panel label="main.c · your code" accent={C.amber}>
            <CodeLines
              lines={CODE_MINE}
              t={t}
              size={SIZE}
              lineHeight={LH}
              dim={t >= P.left && t < P.holds ? MINE.struct : []}
              strong={t >= P.hands ? ['toggle, blink, &led'] : []}
              marks={[
                { line: MINE.toggle[0], at: P.toggle, label: 'a short press' },
                ...MINE.toggle.slice(1).map((line) => ({ line, at: P.toggle })),
                { line: MINE.blink[0], at: P.blink, label: 'a long press' },
                ...MINE.blink.slice(1).map((line) => ({ line, at: P.blink })),
                { line: MINE.call, at: P.hands, label: 'hands them over' },
                { line: MINE.struct[0], at: P.holds, label: "the LED's pin, and on or off", color: C.cyan },
                ...MINE.struct.slice(1).map((line) => ({ line, at: P.holds, color: C.cyan })),
                { line: MINE.led, at: P.led, color: C.cyan },
              ]}
            />
          </Panel>
        </div>
        {/* the button code: the first try, then the version with callbacks */}
        <div style={{ position: 'absolute', ...PANEL_R }}>
          <Panel label="main.c · the button code" accent={C.cyan}>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', inset: 0, opacity: 1 - swap }}>
                <CodeLines
                  lines={CODE_TRY}
                  t={t}
                  size={SIZE}
                  lineHeight={LH}
                  red={lost ? TRY_LED : []}
                  struck={lost ? TRY_LED : []}
                  marks={TRY_LED.map((line) => {
                    const first = line === TRY.ledLong[0] || line === TRY.ledShort[0];
                    return lost ? { line, at: 0, color: RED, label: first ? 'gone' : undefined } : { line, at: 0, label: first ? 'your LED code' : undefined };
                  })}
                />
              </div>
              <div style={{ position: 'absolute', inset: 0, opacity: swap }}>
                <CodeLines
                  lines={CODE_BTN}
                  t={t}
                  size={SIZE}
                  lineHeight={LH}
                  dim={t < P.left ? [BTN.typedef] : []}
                  strong={t >= P.newArgs ? ['on_press', 'on_long_press'] : []}
                  marks={[
                    { line: BTN.long, at: P.onLong, label: 'calls what it was handed', color: GREEN },
                    { line: BTN.short, at: P.onShort, label: 'calls what it was handed', color: GREEN },
                    { line: BTN.sig[0], at: P.newArgs, label: t >= P.hands ? 'toggle' : undefined },
                    { line: BTN.sig[1], at: P.newArgs, label: t >= P.hands ? 'blink, &led' : t >= P.arg ? 'and arg' : undefined },
                  ]}
                />
              </div>
            </div>
          </Panel>
        </div>
        <div style={{ position: 'absolute', top: 950, width: '100%', display: 'grid', placeItems: 'center' }}>
          <CaptionLine captions={P.captions} t={t} size={30} />
        </div>
      </AbsoluteFill>
    </Scene>
  );
};
