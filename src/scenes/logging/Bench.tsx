/**
 * 1 · Problem and 2 · Answer — one picture (SCRIPT.md "The problem"): the Basic GPIO bench on the
 * left, the lines that print under it, the monitor on the right, the score under the monitor.
 *
 *   problem  printf: it prints ✓ · ESP-IDF's own line has a letter, a time, a name; yours don't ·
 *            ✗ no level · ✗ no name · ✗ can't turn them down
 *   answer   the same lines become ESP_LOGI / ESP_LOGW; the same presses (real v0 run) → a level
 *            letter, a time, a tag on every line, colours; ✓ ✓ ✓ and the catch ✗; "logging"
 *
 * The runs are paced to the VO (QEMU_SIM label); the lines are verbatim lab output.
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { CaptionLine } from '../../components/CodeToHardware';
import { Kicker, Scene } from '../../components/Type';
import { C, FONT, GRAD_TEXT, hexA } from '../../theme/palette';
import { Bench as BenchKit } from '../intro/kit';
import { after, CodeBlock, fadeUp, GREEN, LineParts, Monitor, mono, Outline, RED, Score } from './parts';
import { Panel } from '../../components/Panel';
import { ANSWER, FPS, LED_AFTER, LOG_LINES, LOG_PRINTF, LOG_RUN, PRESS_HOLD, PRINT_LINES, PROBLEM, QEMU_SIM, sceneDur } from './timeline';

const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};

const BX = 96;
const BY = 112;
const BS = 0.62;
const BTN = { x: BX + 530 * BS, y: BY + 330 * BS };

/** the bench while a run plays: presses end just before their line appears */
function benchState(t: number, lines: number[], demoPress?: number): { pressed: boolean; led: number; chip: string | null; chipP: number } {
  let pressed = false;
  let led = 0;
  let chip: string | null = null;
  let chipP = 0;
  if (demoPress !== undefined && t < lines[0]) {
    const up = demoPress + 0.45;
    pressed = t >= demoPress && t < up;
    led = t >= up ? 1 : 0;
    if (t >= up && t < up + 1.4) {
      chip = 'held 200 ms';
      chipP = after(t, up, 0.25) * (1 - after(t, up + 1.1, 0.3));
    }
    return { pressed, led, chip, chipP };
  }
  // lines[0] is ESP-IDF's own line, lines[1] "ready"; presses for lines 2…5
  for (let k = 2; k < lines.length; k++) {
    const upAt = lines[k] - 0.05;
    const down = upAt - PRESS_HOLD[k - 1];
    if (t >= down && t < upAt) pressed = true;
    if (t >= lines[k]) {
      led = LED_AFTER[k - 1];
      const ms = /press of (\d+) ms/.exec(LOG_RUN[k])?.[1];
      chip = `held ${ms} ms`;
      chipP = after(t, upAt, 0.2) * (1 - after(t, upAt + 0.55, 0.2));
    }
  }
  return { pressed, led, chip, chipP };
}

const Frame: React.FC<{ t: number; frames: number; kicker: string; captions: { at: number; text: string }[]; children: React.ReactNode }> = ({ t, frames, kicker, captions, children }) => (
  <Scene durationInFrames={frames}>
    <AbsoluteFill>
      <div style={{ position: 'absolute', top: 40, width: '100%', display: 'grid', placeItems: 'center' }}>
        <Kicker delay={0.1} accent="cyan">
          {kicker}
        </Kicker>
      </div>
      {children}
      <div style={{ position: 'absolute', top: 944, width: '100%', display: 'grid', placeItems: 'center' }}>
        <CaptionLine captions={captions} t={t} size={32} />
      </div>
    </AbsoluteFill>
  </Scene>
);

const BenchPart: React.FC<{ t: number; s: ReturnType<typeof benchState>; show: number }> = ({ t, s, show }) => (
  <>
    <BenchKit
      x={BX}
      y={BY}
      scale={BS}
      t={t}
      moduleIn={show}
      items={[
        { kind: 'led', pin: 24, gpio: 2, gx: 470, gy: 560, show, state: s.led, label: 'LED', resistor: true },
        { kind: 'button', pin: 30, gpio: 18, gx: 530, gy: 330, show, state: s.pressed ? 1 : 0, label: 'button' },
      ]}
    />
    {s.chip && (
      <div style={{ position: 'absolute', left: BTN.x + 64, top: BTN.y - 26, ...fadeUp(s.chipP, 8), ...mono(24, C.amber, { fontWeight: 700 }) }}>{s.chip}</div>
    )}
  </>
);

/** the three lines that print, in a code card */
const PrintCard: React.FC<{ t: number; lines: string[]; p: number; strong?: string[]; live?: number; liveSince?: number }> = ({ t, lines, p, strong, live, liveSince }) => (
  <div style={{ position: 'absolute', left: 70, top: 590, width: 860, ...fadeUp(p, 20) }}>
    <Panel label="main.c · the lines that print" accent={C.cyan}>
      <CodeBlock lines={lines} t={t} size={18} lineHeight={1.6} strong={strong} live={live} liveSince={liveSince} />
    </Panel>
  </div>
);

// ── 1. problem ─────────────────────────────────────────────────────────────

export const Problem: React.FC = () => {
  const t = useT();
  const P = PROBLEM;
  const s = benchState(t, P.lines, P.each);
  const q = after(t, P.question, 0.5);
  const ph = after(t, P.placeholder, 0.4);
  const swap = after(t, P.swap, 0.4);
  const rows = LOG_PRINTF.map((text, i) => ({ text, at: P.lines[i] }));
  const parts: [number, number, number] = [after(t, P.letter, 0.3), after(t, P.time, 0.3), after(t, P.name, 0.3)];
  const short = after(t, P.tooShort, 0.3) * (1 - after(t, P.noName, 0.3));
  return (
    <Frame t={t} frames={Math.round(sceneDur('problem') * FPS)} kicker="Logging and esp_err_t" captions={P.captions}>
      <AbsoluteFill style={{ opacity: 1 - 0.35 * q }}>
        <BenchPart t={t} s={s} show={after(t, P.bench, 0.6)} />
        <PrintCard t={t} lines={PRINT_LINES} p={after(t, P.code, 0.5)} />
        {/* %d → a whole number */}
        <div style={{ position: 'absolute', left: 90, top: 800, width: 840, display: 'grid', gap: 8, ...fadeUp(ph * (1 - after(t, P.above, 0.4)), 12) }}>
          <div style={{ ...mono(22, C.ink) }}>
            <span style={{ color: '#d9c8a9' }}>"press of </span>
            <span style={{ color: C.amber, fontWeight: 700 }}>%d</span>
            <span style={{ color: '#d9c8a9' }}> ms: LED </span>
            <span style={{ color: C.amber, fontWeight: 700 }}>%d</span>
            <span style={{ color: '#d9c8a9' }}>"</span>
            <span style={{ color: C.muted }}>{'  ←  held = 200, led = 1'}</span>
          </div>
          <div style={{ ...mono(22, C.ink), opacity: swap }}>
            {'→  press of '}
            <b style={{ color: C.amber }}>200</b>
            {' ms: LED '}
            <b style={{ color: C.amber }}>1</b>
          </div>
          <div style={{ fontSize: 24, color: C.ink, opacity: swap }}>
            <b style={{ color: C.amber, fontFamily: FONT.mono }}>%d</b> = a placeholder, for a whole number
          </div>
        </div>
        {/* the monitor */}
        <div style={{ position: 'absolute', left: 980, top: 120, ...fadeUp(after(t, P.code, 0.5), 20) }}>
          <Monitor
            t={t}
            width={860}
            lines={rows}
            minRows={6}
            footnote={QEMU_SIM}
            mark={(i, text) => (i === 0 ? <LineParts line={text} p={parts} /> : i === 4 ? <Outline line={text} part={text} p={short} color={RED} /> : null)}
          />
          <div style={{ position: 'absolute', left: -450, top: 96, width: 430, textAlign: 'right', lineHeight: 1.4, ...fadeUp(after(t, P.none, 0.4), 8), ...mono(22, RED, { fontWeight: 700 }) }}>your lines:<br />no letter · no time · no name →</div>
        </div>
        {/* the score */}
        <div style={{ position: 'absolute', left: 980, top: 470, width: 860, display: 'grid', gap: 12 }}>
          <Score p={after(t, P.prints, 0.4)} ok text="it prints" size={24} />
          <Score p={after(t, P.noLevel, 0.4)} ok={false} text={<>no level: the too-short press looks like the rest</>} size={24} />
          <Score p={after(t, P.noName, 0.4)} ok={false} text={<>no name: which part of the program printed it?</>} size={24} />
          <Score p={after(t, P.noDown, 0.4)} ok={false} text={<>can't turn them down: you'd {` `}<b style={{ color: RED }}>delete</b> them</>} size={24} />
        </div>
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: 980, width: 860, top: 800, textAlign: 'center', ...fadeUp(q, 16), fontSize: 46, fontWeight: 700, color: C.ink, textShadow: '0 0 30px rgba(0,0,0,.9)' }}>
        how serious? · where from?
      </div>
    </Frame>
  );
};

// ── 2. answer ──────────────────────────────────────────────────────────────

export const Answer: React.FC = () => {
  const t = useT();
  const A = ANSWER;
  const s = benchState(t, A.lines);
  const lines = [t >= A.swap ? LOG_LINES[0] : PRINT_LINES[0], t >= A.swap ? LOG_LINES[1] : PRINT_LINES[1], t >= A.warn ? LOG_LINES[2] : PRINT_LINES[2]];
  const rows = (t < A.lines[0] ? LOG_PRINTF : LOG_RUN).map((text, i) => ({ text, at: t < A.lines[0] ? -1 : A.lines[i] }));
  const parts: [number, number, number] = [after(t, A.letter, 0.3), after(t, A.time, 0.3), after(t, A.tag, 0.3)];
  const warn = after(t, A.yellow, 0.3) * (1 - after(t, A.down, 0.3));
  const name = after(t, A.name, 0.6);
  return (
    <Frame t={t} frames={Math.round(sceneDur('answer') * FPS)} kicker="Logging and esp_err_t" captions={A.captions}>
      <AbsoluteFill style={{ opacity: 1 - 0.93 * name }}>
        <BenchPart t={t} s={s} show={1} />
        <PrintCard t={t} lines={lines} p={1} strong={['ESP_LOGI', 'ESP_LOGW']} />
        <div style={{ position: 'absolute', left: 90, top: 800, ...fadeUp(after(t, A.swap + 0.3, 0.4), 10), ...mono(22, C.amber, { fontWeight: 700 }) }}>
          printf → ESP_LOGI · ESP_LOGW <span style={{ color: C.muted, fontWeight: 400, fontFamily: FONT.sans }}>· no \n at the end</span>
        </div>
        <div style={{ position: 'absolute', left: 980, top: 120 }}>
          <Monitor
            t={t}
            width={860}
            lines={rows}
            minRows={6}
            footnote={QEMU_SIM}
            mark={(i, text) => (t >= A.lines[0] && i === 1 ? <LineParts line={text} p={parts} /> : t >= A.lines[0] && i === 4 ? <Outline line={text} part={text} p={warn} color="#ffe066" /> : null)}
          />
        </div>
        <div style={{ position: 'absolute', left: 980, top: 470, width: 860, display: 'grid', gap: 12 }}>
          <Score p={1} ok text="it prints" size={24} />
          <Score p={1} ok={false} text="no level: the too-short press looks like the rest" flip={after(t, A.yellow, 0.2)} okText={<>a level: the warning stands out in <b style={{ color: '#ffe066' }}>yellow</b></>} size={24} />
          <Score p={1} ok={false} text="no name: which part of the program printed it?" flip={after(t, A.tag, 0.2)} okText={<>a tag on every line: <b style={{ color: C.amber }}>button</b></>} size={24} />
          <Score p={1} ok={false} text="can't turn them down: you'd delete them" flip={after(t, A.down, 0.2)} okText="a tag's messages can be turned down" size={24} />
          <Score p={after(t, A.catch, 0.4)} ok={false} text={<>the catch: ~11 000 characters a second → too much logging <b style={{ color: RED }}>drowns itself</b></>} size={24} />
        </div>
      </AbsoluteFill>
      {/* the name */}
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', alignContent: 'center', gap: 26, opacity: name }}>
        <div style={{ ...GRAD_TEXT, fontSize: 150, fontWeight: 800, letterSpacing: '.04em', transform: `scale(${0.92 + 0.08 * name})` }}>logging</div>
        <div style={{ ...fadeUp(after(t, A.def, 0.5), 12), fontSize: 36, color: C.ink, textAlign: 'center', lineHeight: 1.4 }}>
          your program writes <b style={{ color: C.amber }}>short messages</b> about what it's doing
          <br />
          <span style={{ color: C.muted }}>and you read them in the monitor</span>
        </div>
        <div style={{ display: 'flex', gap: 20, ...fadeUp(after(t, A.def + 1.2, 0.5), 10) }}>
          {LOG_RUN.slice(3, 5).map((l) => (
            <span key={l} style={{ ...mono(22, l.startsWith('W') ? '#ffe066' : GREEN), padding: '8px 16px', borderRadius: 10, background: '#0b0818', border: `1px solid ${hexA(C.cyan, 0.3)}` }}>
              {l}
            </span>
          ))}
        </div>
      </div>
    </Frame>
  );
};
