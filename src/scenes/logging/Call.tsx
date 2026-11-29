/**
 * 3 · The call — ESP_LOGI(TAG, "press of %d ms: LED %d", held, led);
 *
 *   context  the whole program first, in two panels (the top of main.c · the loop), the three
 *            logging lines lit; held explained; the new include and the tag line
 *   tag      static const char *TAG = "button"; — a name for this file's messages, a string;
 *            "copy that line as it is"; ESP-IDF's own tags (main_task, gpio)
 *   text     like printf: each %d → the next value; %s for text; no \n at the end
 *   line     what comes out: level letter · (ms since start) · tag · message; the monitor's colours
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { Explainer } from '../../components/Explainer';
import { C, FONT, hexA } from '../../theme/palette';
import { after, CodeBlock, CodePanel, fadeUp, GREEN, LineParts, mono, RED, YELLOW } from './parts';
import { CALL as S, FPS, LOG_ERR_NAME, LOG_RUN, LOOP_IDX, PROGRAM_LOOP, PROGRAM_TOP, sceneDur, TOP_IDX } from './timeline';

const ARG_COLOR = [C.amber, C.cyan, C.pink];

export const Call: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const ctx = 1 - after(t, S.codeIn - 0.2, 0.5);
  return (
    <>
      <Explainer
        t={t}
        frames={Math.round(sceneDur('call') * FPS)}
        kicker="Writing a message · ESP_LOGI()"
        code={S.code}
        run={S.run}
        codeIn={S.codeIn}
        codeSize={46}
        args={S.args.map((a, i) => ({ ...a, color: ARG_COLOR[i] }))}
        captions={S.captions}
        views={[
          { at: S.views.tag, component: TagView, active: [0], label: 'the tag · a name for this file\'s messages', accent: C.amber },
          { at: S.views.text, component: TextView, active: [1, 2], label: 'the text · placeholders and values', accent: C.cyan },
          { at: S.views.line, component: LineView, active: [0, 1, 2], label: 'what comes out', accent: GREEN, right: () => 'recorded in QEMU (ESP32 emulator)' },
        ]}
      />
      {ctx > 0.001 && <Context t={t} p={ctx} />}
    </>
  );
};

/** the whole program, before the call is lifted out */
const Context: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const inP = after(t, S.program - 0.3, 0.6);
  const lit = t >= S.logLines;
  const heldOn = t >= S.held && t < S.include;
  const topLive = t >= S.tagLine ? TOP_IDX.tag : t >= S.include ? TOP_IDX.include : lit && t < S.held ? TOP_IDX.ready : -1;
  const loopLive = heldOn ? (t >= S.switches ? LOOP_IDX.info : t >= S.ignored ? LOOP_IDX.warn : LOOP_IDX.held) : lit && t < S.held ? LOOP_IDX.info : -1;
  const dimTop = t >= S.include ? PROGRAM_TOP.map((_, i) => i).filter((i) => i !== TOP_IDX.include && i !== TOP_IDX.tag) : [];
  return (
    <AbsoluteFill style={{ zIndex: 11, opacity: p * inP, fontFamily: FONT.sans }}>
      <div style={{ position: 'absolute', left: 40, top: 120, display: 'flex', gap: 24 }}>
        <CodePanel
          t={t}
          label="main.c · the top"
          lines={PROGRAM_TOP}
          width={918}
          size={18}
          lineHeight={1.42}
          live={topLive}
          liveSince={topLive === TOP_IDX.tag ? S.tagLine : topLive === TOP_IDX.include ? S.include : S.logLines}
          dim={dimTop}
          strong={lit ? ['ESP_LOGI', 'ESP_LOGW'] : []}
        />
        <CodePanel
          t={t}
          label="main.c · the loop, inside app_main"
          lines={PROGRAM_LOOP}
          width={918}
          size={18}
          lineHeight={1.42}
          live={loopLive}
          liveSince={loopLive === LOOP_IDX.held ? S.held : loopLive === LOOP_IDX.warn ? S.ignored : loopLive === LOOP_IDX.info && heldOn ? S.switches : S.logLines}
          dim={t >= S.include ? PROGRAM_LOOP.map((_, i) => i) : []}
          strong={lit ? ['ESP_LOGI', 'ESP_LOGW', heldOn ? 'held' : ''] : []}
        />
      </div>
      {/* what held does */}
      <div style={{ position: 'absolute', left: 1000, top: 760, width: 880, display: 'grid', gap: 10 }}>
        <div style={{ ...fadeUp(after(t, S.ten, 0.4) * (heldOn ? 1 : 0), 10), fontSize: 26, color: C.ink }}>
          <b style={{ color: C.amber, fontFamily: FONT.mono }}>held</b> + 10 ms on every pass while the button is down
        </div>
        <div style={{ ...fadeUp(after(t, S.ignored, 0.4) * (heldOn ? 1 : 0), 10), fontSize: 26, color: C.ink }}>
          let go: under 50 ms → <b style={{ color: YELLOW }}>ignored</b> · longer → <b style={{ color: GREEN }}>the LED switches</b>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 60, top: 760, width: 880, display: 'grid', gap: 10 }}>
        <div style={{ ...fadeUp(after(t, S.include + 0.4, 0.4), 10), fontSize: 26, color: C.ink }}>
          <span style={{ fontFamily: FONT.mono, color: '#d9c8a9' }}>"esp_log.h"</span> brings in the logging calls
        </div>
        <div style={{ ...fadeUp(after(t, S.tagLine, 0.4), 10), fontSize: 26, color: C.ink }}>
          one line names the <b style={{ color: C.amber }}>tag</b>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── views ─────────────────────────────────────────────────────────────────

const TAG_LINE = 'static const char *TAG = "button";';

const TagView: React.FC<{ t: number }> = ({ t }) => {
  const g = S.tag;
  const str = after(t, g.word, 0.35);
  const def = after(t, g.string, 0.4);
  const front = after(t, g.front, 0.4);
  const copy = after(t, g.copy, 0.4);
  const others = after(t, g.others, 0.5);
  const CH = 40 * 0.6;
  const x0 = 60;
  const iStr = TAG_LINE.indexOf('"button"');
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: x0, top: 40, ...mono(40, C.ink), whiteSpace: 'pre' }}>
        <CodeBlock lines={[TAG_LINE]} t={t} size={40} lineHeight={1.3} strong={['"button"']} />
      </div>
      {/* the front words */}
      <div style={{ position: 'absolute', left: x0 + 10, top: 34, width: 19 * CH, height: 62, borderRadius: 8, border: `2px dashed ${hexA(C.muted, front)}` }} />
      <div style={{ position: 'absolute', left: x0 + 10, top: 112, ...fadeUp(front, 8), fontSize: 24, color: C.ink, width: 560 }}>
        how C writes a <b>fixed piece of text</b>
        <div style={{ ...fadeUp(copy, 6), color: C.amber, fontWeight: 700, marginTop: 6 }}>for now: copy the line exactly as it is</div>
      </div>
      {/* the string */}
      <div style={{ position: 'absolute', left: x0 + 10 + iStr * CH - 6, top: 34, width: 8 * CH + 12, height: 62, borderRadius: 8, border: `2px solid ${hexA(C.amber, str)}`, boxShadow: `0 0 ${18 * str}px ${hexA(C.amber, 0.5)}` }} />
      <div style={{ position: 'absolute', left: x0 + iStr * CH - 40, top: 112, ...fadeUp(str, 8), fontSize: 24, color: C.ink, width: 520 }}>
        the tag: the word <b style={{ color: C.amber }}>button</b>, in double quotes
        <div style={{ ...fadeUp(def, 6), marginTop: 6 }}>
          <b style={{ color: C.cyan }}>string</b> = a piece of text
        </div>
      </div>
      {/* every part has its own tag */}
      <div style={{ position: 'absolute', left: 60, right: 60, top: 270, ...fadeUp(others, 14), display: 'grid', gap: 12 }}>
        <div style={{ ...mono(18, C.muted, { letterSpacing: '.14em' }) }}>EVERY LINE SAYS WHO WROTE IT</div>
        {[
          { line: LOG_RUN[2], who: 'your code', col: C.amber, tag: 'button' },
          { line: LOG_RUN[0], who: 'ESP-IDF: starts app_main', col: C.cyan, tag: 'main_task' },
          { line: LOG_ERR_NAME[0], who: 'ESP-IDF: the GPIO driver', col: C.cyan, tag: 'gpio' },
        ].map((r, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '880px 1fr', alignItems: 'center', ...fadeUp(after(t, g.others + 0.5 + i * 0.5, 0.4), 8) }}>
            <span style={{ ...mono(24, r.line.startsWith('E') ? RED : GREEN), whiteSpace: 'pre' }}>
              <LineParts line={r.line} p={[0, 0, 1]} boxColor={r.col} />
            </span>
            <span style={{ fontSize: 24, color: r.col }}>← {r.who}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const FMT = '"press of %d ms: LED %d", held, led';

const TextView: React.FC<{ t: number }> = ({ t }) => {
  const x = S.text;
  const a = after(t, x.first, 0.4);
  const b = after(t, x.second, 0.4);
  const sP = after(t, x.s, 0.4);
  const noN = after(t, x.noN, 0.4);
  const ends = after(t, x.ends, 0.4);
  return (
    <div style={{ position: 'absolute', inset: 0, padding: '20px 50px', display: 'grid', gap: 22, alignContent: 'start' }}>
      <div style={{ ...mono(38, C.ink), whiteSpace: 'pre' }}>
        <span style={{ color: '#d9c8a9' }}>"press of </span>
        <span style={{ color: C.amber, fontWeight: 700, outline: `2px solid ${hexA(C.amber, a)}`, outlineOffset: 3, borderRadius: 4 }}>%d</span>
        <span style={{ color: '#d9c8a9' }}> ms: LED </span>
        <span style={{ color: C.amber, fontWeight: 700, outline: `2px solid ${hexA(C.amber, b)}`, outlineOffset: 3, borderRadius: 4 }}>%d</span>
        <span style={{ color: '#d9c8a9' }}>"</span>
        <span>, </span>
        <span style={{ color: C.pink, opacity: 0.4 + 0.6 * a }}>held</span>
        <span>, </span>
        <span style={{ color: C.pink, opacity: 0.4 + 0.6 * b }}>led</span>
      </div>
      <div style={{ display: 'flex', gap: 40, ...mono(30, C.ink) }}>
        <span style={fadeUp(a, 8)}>
          1st <b style={{ color: C.amber }}>%d</b> ← held = <b style={{ color: C.amber }}>200</b>
        </span>
        <span style={fadeUp(b, 8)}>
          2nd <b style={{ color: C.amber }}>%d</b> ← led = <b style={{ color: C.amber }}>1</b>
        </span>
      </div>
      <div style={{ ...fadeUp(b, 10), ...mono(32, GREEN) }}>
        → press of <b style={{ color: C.amber }}>200</b> ms: LED <b style={{ color: C.amber }}>1</b>
      </div>
      <div style={{ display: 'flex', gap: 30, alignItems: 'center', marginTop: 10 }}>
        <div style={{ ...fadeUp(sP, 10), padding: '12px 20px', borderRadius: 12, border: `1px solid ${hexA(C.cyan, 0.5)}`, background: hexA(C.cyan, 0.08), fontSize: 26, color: C.ink }}>
          <b style={{ color: C.amber, fontFamily: FONT.mono }}>%d</b> → a whole number · <b style={{ color: C.amber, fontFamily: FONT.mono }}>%s</b> → a value that is itself text
        </div>
      </div>
      <div style={{ display: 'flex', gap: 34, alignItems: 'center', ...fadeUp(noN, 10) }}>
        <span style={{ ...mono(26, C.ink), whiteSpace: 'pre' }}>
          <span style={{ color: C.cyan }}>printf</span>(<span style={{ color: '#d9c8a9' }}>"…</span>
          <span style={{ color: '#d9c8a9', textDecoration: `line-through ${RED}`, textDecorationThickness: 3 }}>\n</span>
          <span style={{ color: '#d9c8a9' }}>"</span>)
        </span>
        <span style={{ color: C.muted, fontSize: 28 }}>→</span>
        <span style={{ ...mono(26, C.ink), whiteSpace: 'pre' }}>
          <span style={{ color: C.cyan }}>ESP_LOGI</span>(TAG, <span style={{ color: '#d9c8a9' }}>"…"</span>, …)
        </span>
        <span style={{ ...fadeUp(ends, 6), fontSize: 26, color: GREEN, fontWeight: 700 }}>✓ ends the line for you</span>
      </div>
    </div>
  );
};

const LineView: React.FC<{ t: number }> = ({ t }) => {
  const l = S.line;
  const p: [number, number, number, number] = [after(t, l.letter, 0.3), after(t, l.time, 0.3), after(t, l.tag, 0.3), after(t, l.msg, 0.3)];
  const col = after(t, l.colours, 0.4);
  const LINE = LOG_RUN[2];
  // part positions at 46 px mono (0.6 em a character): I · (2804) · button · message
  const CH = 46 * 0.6;
  const labels = [
    { p: p[0], x: 0, y: 0, text: 'level letter', sub: 'I = info' },
    { p: p[1], x: 2 * CH, y: 70, text: 'the time', sub: 'ms since the board started' },
    { p: p[2], x: 9 * CH, y: 0, text: 'the tag', sub: 'who wrote it' },
    { p: p[3], x: 17 * CH, y: 70, text: 'your message', sub: 'the text, filled in' },
  ];
  return (
    <div style={{ position: 'absolute', inset: 0, padding: '30px 60px' }}>
      <div style={{ ...mono(46, GREEN), whiteSpace: 'pre', opacity: 1 - 0.55 * col }}>
        <LineParts line={LINE} p={p} />
      </div>
      <div style={{ position: 'relative', height: 150, marginTop: 14, opacity: 1 - 0.55 * col }}>
        {labels.map((x) => (
          <div key={x.text} style={{ position: 'absolute', left: x.x, top: x.y, ...fadeUp(x.p, 8) }}>
            <div style={{ ...mono(24, C.amber, { fontWeight: 700 }) }}>↑ {x.text}</div>
            <div style={{ fontSize: 22, color: C.muted, marginTop: 4 }}>{x.sub}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeUp(p[1], 6), fontSize: 20, color: C.muted, marginTop: 4, opacity: p[1] * (1 - col) }}>QEMU's clock: a board prints different times · the gaps between lines are real</div>
      <div style={{ display: 'grid', gap: 10, marginTop: 20, ...fadeUp(col, 12) }}>
        {[
          { line: LOG_RUN[2], c: GREEN, w: 'info · green', at: l.green },
          { line: LOG_RUN[4], c: YELLOW, w: 'warning · yellow', at: l.yellow },
          { line: LOG_ERR_NAME[1], c: RED, w: 'error · red', at: l.red },
        ].map((r) => (
          <div key={r.w} style={{ display: 'grid', gridTemplateColumns: '1010px 1fr', alignItems: 'center', padding: '6px 18px', borderRadius: 10, background: '#0b0818', ...fadeUp(after(t, r.at, 0.3), 8) }}>
            <span style={{ ...mono(25, r.c), whiteSpace: 'pre' }}>{r.line}</span>
            <span style={{ ...mono(22, r.c, { fontWeight: 700 }) }}>{r.w}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export { FMT };
