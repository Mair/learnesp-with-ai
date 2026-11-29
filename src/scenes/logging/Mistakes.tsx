/**
 * 8 · Three mistakes, each on real output:
 *   format  "%s" given held (an int): no warning when it builds, a crash at the first press (v7)
 *   flood   an info line on every pass: a hundred lines a second, the press scrolls away (v8)
 *   loop    ESP_ERROR_CHECK around a call that fails: restart, the same line, again (v4)
 * 9 · Payoff.
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { highlightC } from '../../components/syntax';
import { Scene } from '../../components/Type';
import { C, FONT, GRAD_TEXT, hexA } from '../../theme/palette';
import { ViewStage } from '../gpio/parts';
import { after, CodeBlock, fadeUp, Monitor, mono, Outline, RED, Score } from './parts';
import { FPS, LOG_CRASH, LOG_FLOOD, LOG_LOOP, MISTAKES as M, PAYOFF as P, QEMU_LABEL, QEMU_SIM, sceneDur } from './timeline';

const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};

const Bad: React.FC<{ t: number; lines: string[]; red: number[]; size?: number }> = ({ t, lines, red, size = 22 }) => (
  <div style={{ padding: '10px 6px', borderLeft: `4px solid ${RED}`, background: `linear-gradient(90deg, ${hexA(RED, 0.12)}, transparent)` }}>
    <CodeBlock lines={lines} t={t} size={size} lineHeight={1.45} red={red} />
  </div>
);

const Number: React.FC<{ n: number; p: number }> = ({ n, p }) => (
  <div style={{ ...fadeUp(p, 8), ...mono(20, C.muted, { letterSpacing: '.16em' }) }}>MISTAKE {n} OF 3</div>
);

const FormatView: React.FC<{ t: number }> = ({ t }) => {
  const f = M.format;
  const rows = LOG_CRASH.map((text, i) => ({ text, at: i === 0 ? f.noWarn - 0.6 : f.crash + 0.2 * (i - 1) }));
  const sP = after(t, f.s, 0.3);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gap: 24, padding: '6px 16px', alignContent: 'center' }}>
      <Number n={1} p={after(t, M.views.format, 0.4)} />
      <div style={{ ...mono(32, C.ink), whiteSpace: 'pre' }}>
        <span style={{ color: C.cyan }}>ESP_LOGI</span>(TAG, <span style={{ color: '#d9c8a9' }}>"press of </span>
        <span style={{ color: RED, fontWeight: 800, outline: `2px solid ${hexA(RED, sP)}`, outlineOffset: 3, borderRadius: 4 }}>%s</span>
        <span style={{ color: '#d9c8a9' }}> ms: LED %d"</span>, <span style={{ color: RED, opacity: 0.4 + 0.6 * after(t, f.held, 0.3), fontWeight: 700 }}>held</span>, led);
      </div>
      <div style={{ display: 'flex', gap: 34, fontSize: 24, color: C.ink }}>
        <span style={fadeUp(sP, 6)}>
          <b style={{ ...mono(24, RED) }}>%s</b> wants text
        </span>
        <span style={fadeUp(after(t, f.held, 0.3), 6)}>
          <b style={{ ...mono(24, RED) }}>held</b> is a whole number (200)
        </span>
        <span style={{ ...fadeUp(after(t, f.noWarn, 0.3), 6), color: C.amber, fontWeight: 700 }}>the build: no warning</span>
      </div>
      <Monitor
        t={t}
        width={1480}
        size={18}
        lines={rows}
        minRows={5}
        footnote={QEMU_SIM}
        mark={(i, text) => (i === 1 ? <Outline line={text} part={text} p={after(t, f.crash, 0.3)} color={RED} /> : null)}
      />
      <Score p={after(t, f.fix, 0.4)} ok text={<><b style={{ fontFamily: FONT.mono, color: C.amber }}>%d</b> for a whole number · <b style={{ fontFamily: FONT.mono, color: C.amber }}>%s</b> for text</>} size={24} style={{ width: 760 }} />
    </div>
  );
};

const FLOOD_CODE = ['while (1) {', '    ESP_LOGI(TAG, "held: %d ms", held);', '    if (gpio_get_level(BUTTON) == 0) {', '    …'];

const FloodView: React.FC<{ t: number }> = ({ t }) => {
  const f = M.flood;
  // the flood scrolls at ~6 lines a second (paced: the real run printed 100 a second)
  const start = f.line + 0.2;
  const rows = LOG_FLOOD.map((text, i) => ({ text, at: start + i * 0.17 }));
  const buried = LOG_FLOOD.findIndex((l) => l.includes('press of'));
  const lost = after(t, f.lost, 0.3);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '640px 1fr', gap: 30, padding: '6px 16px', alignItems: 'center' }}>
      <div style={{ display: 'grid', gap: 20 }}>
        <Number n={2} p={after(t, M.views.flood, 0.4)} />
        <Bad t={t} lines={FLOOD_CODE} red={[1]} />
        <div style={{ ...fadeUp(after(t, f.hundred, 0.3), 8), fontSize: 26, color: C.ink }}>
          a line every pass (10 ms) → <b style={{ color: RED }}>100 lines a second</b>
        </div>
        <Score p={after(t, f.fix, 0.4)} ok text="log events, like a press, not every pass" size={22} />
        <Score p={after(t, f.debug, 0.4)} ok text={<>or make the detail a <b style={{ fontFamily: FONT.mono }}>ESP_LOGD</b> line</>} size={22} />
      </div>
      <Monitor
        t={t}
        width={840}
        size={19}
        rows={11}
        lines={rows}
        footnote={`${QEMU_SIM} · slowed down`}
        mark={(i, text) => (i === buried ? <Outline line={text} part={text} p={lost} color={C.amber} /> : null)}
      />
    </div>
  );
};

const LOOP_CODE = ['ESP_ERROR_CHECK(gpio_set_direction(LED, GPIO_MODE_OUTPUT));'];

const LoopView: React.FC<{ t: number }> = ({ t }) => {
  const l = M.loop;
  const rows = LOG_LOOP.map((text, i) => ({ text, at: l.wrap + 0.5 + i * 0.42 }));
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '640px 1fr', gap: 30, padding: '6px 16px', alignItems: 'center' }}>
      <div style={{ display: 'grid', gap: 20 }}>
        <Number n={3} p={after(t, M.views.loop, 0.4)} />
        <Bad t={t} lines={LOOP_CODE} red={[0]} size={16} />
        <div style={{ ...fadeUp(after(t, l.again, 0.3), 8), fontSize: 26, color: C.ink }}>
          fails → restarts → the same line → fails <b style={{ color: RED }}>again</b>
        </div>
        <div style={{ ...fadeUp(after(t, l.never, 0.3), 8), fontSize: 26, color: RED, fontWeight: 700 }}>it never gets past it</div>
        <Score p={after(t, l.fix, 0.4)} ok text={<>ESP_ERROR_CHECK for calls that should never fail · the rest: <b style={{ fontFamily: FONT.mono }}>if</b>, and log</>} size={22} />
      </div>
      <Monitor t={t} width={840} size={17} lines={rows} minRows={9} footnote={`${QEMU_LABEL} · the LED on GPIO 34`} mark={(i, text) => (text === 'Rebooting...' ? <span style={{ color: RED, fontWeight: 700 }}>{text}</span> : null)} />
    </div>
  );
};

export const Mistakes: React.FC = () => {
  const t = useT();
  return (
    <ViewStage
      t={t}
      frames={Math.round(sceneDur('mistakes') * FPS)}
      kicker="Three mistakes people make"
      accent="magenta"
      captions={M.captions}
      views={[
        { at: M.views.format, component: FormatView, label: 'a placeholder that doesn\'t match', accent: RED, right: () => 'recorded in QEMU (ESP32 emulator)' },
        { at: M.views.flood, component: FloodView, label: 'logging inside a fast loop', accent: RED, right: () => 'recorded in QEMU · shown slowed down' },
        { at: M.views.loop, component: LoopView, label: 'ESP_ERROR_CHECK around a call that fails', accent: RED, right: () => 'recorded in QEMU (ESP32 emulator)' },
      ]}
    />
  );
};

// ── 9. payoff ──────────────────────────────────────────────────────────────

export const Payoff: React.FC = () => {
  const t = useT();
  const a = after(t, P.log, 0.4);
  const b = after(t, P.check, 0.4);
  const hit = after(t, P.line, 0.5);
  const next = after(t, P.next, 0.5);
  return (
    <Scene durationInFrames={Math.round(sceneDur('payoff') * FPS)}>
      <AbsoluteFill style={{ display: 'grid', placeItems: 'center', alignContent: 'center', gap: 34 }}>
        <div style={{ display: 'flex', gap: 36, fontSize: 44, fontWeight: 600, color: C.ink }}>
          <span style={fadeUp(a, 14)}>Log with a level and a tag,</span>
          <span style={fadeUp(b, 14)}>check what each call hands back.</span>
        </div>
        <div style={{ ...GRAD_TEXT, fontSize: 96, fontWeight: 800, letterSpacing: '.02em', opacity: hit, transform: `scale(${0.92 + 0.08 * hit})` }}>That's logging and esp_err_t.</div>
        <div style={{ display: 'grid', gap: 12 }}>
          {P.recap.map((r) => {
            const p = after(t, r.at, 0.5);
            return (
              <div key={r.k} style={{ display: 'grid', gridTemplateColumns: '640px 56px 640px', alignItems: 'center', fontSize: 28, opacity: p, transform: `translateX(${(1 - p) * -24}px)` }}>
                <span style={{ fontFamily: FONT.mono, textAlign: 'right', whiteSpace: 'pre' }}>{highlightC(r.k)}</span>
                <span style={{ color: C.muted, textAlign: 'center' }}>→</span>
                <span style={{ color: C.ink, textShadow: `0 0 18px ${hexA(C.amber, 0.35)}` }}>{r.v}</span>
              </div>
            );
          })}
        </div>
        <div style={{ ...fadeUp(next, 14), fontSize: 36, fontWeight: 600, color: C.ink, marginTop: 10 }}>
          Next up: <span style={{ color: C.amber }}>C primer: pointers and structs</span>
        </div>
      </AbsoluteFill>
    </Scene>
  );
};
