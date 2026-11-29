/**
 * 6 · esp_err_t — most calls hand back a result (a whole number); ESP_OK = 0; named codes;
 *     GPIO 34 → ESP_ERR_INVALID_ARG; keep it, check it with if, log, return; %d → 258 (v3) vs
 *     esp_err_to_name + %s → the name (v2); the gpio driver's own line.
 * 7 · ESP_ERROR_CHECK — the wrapper: what it prints (v4), stops, restarts; not around
 *     gpio_get_level (an int: released = 1 → v9).
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { Explainer } from '../../components/Explainer';
import { highlightC } from '../../components/syntax';
import { C, FONT, hexA } from '../../theme/palette';
import { ViewStage } from '../gpio/parts';
import { after, CodeBlock, CodePanel, fadeUp, GREEN, Monitor, mono, Outline, RED } from './parts';
import { CHECK as K, ERR_CODE_NAME, ERR_CODE_NUM, ERR_CODES, ERRT as E, FPS, LOG_CHECK, LOG_ERR_NAME, LOG_ERR_NUM, LOG_INT, QEMU_LABEL, sceneDur } from './timeline';

const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};

// ── 6. esp_err_t ───────────────────────────────────────────────────────────

const ResultView: React.FC<{ t: number }> = ({ t }) => {
  const r = E.result;
  const call = after(t, r.call, 0.4);
  const type = after(t, r.type, 0.4);
  const num = after(t, r.number, 0.4);
  const pin34 = after(t, r.pin34, 0.4);
  // the result travels from the call to the box
  const fly = Math.min(1, Math.max(0, (t - r.call - 0.3) / 0.8));
  return (
    <div style={{ position: 'absolute', inset: 0, padding: '60px 30px 20px' }}>
      {/* call → result */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 30, height: 110 }}>
        <div style={{ ...fadeUp(call, 10), padding: '18px 26px', borderRadius: 14, border: `1px solid ${hexA(C.cyan, 0.6)}`, background: hexA(C.cyan, 0.08), fontSize: 28, color: C.ink }}>
          an ESP-IDF call
        </div>
        <div style={{ position: 'relative', width: 260, height: 40, opacity: call }}>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 19, borderTop: `3px solid ${hexA(C.muted, 0.6)}` }} />
          <div style={{ position: 'absolute', right: -6, top: 8, ...mono(26, C.muted) }}>▶</div>
          <div style={{ position: 'absolute', left: 260 * fly - 16, top: 6, width: 28, height: 28, borderRadius: 14, background: C.amber, boxShadow: `0 0 18px ${C.amber}`, opacity: fly > 0 && fly < 1 ? 1 : 0 }} />
          <div style={{ position: 'absolute', left: 60, top: -26, fontSize: 20, color: C.muted }}>hands back</div>
        </div>
        <div style={{ ...fadeUp(type, 10), padding: '18px 26px', borderRadius: 14, border: `2px solid ${hexA(C.amber, 0.8)}`, background: hexA(C.amber, 0.1), fontSize: 28, color: C.ink }}>
          a result: <span style={{ fontFamily: FONT.mono }}>{highlightC('esp_err_t')}</span>
          <span style={{ ...fadeUp(num, 6), display: 'inline-block', marginLeft: 14, color: C.amber }}>= a whole number</span>
        </div>
      </div>
      {/* the codes */}
      <div style={{ display: 'grid', gap: 8, marginTop: 24 }}>
        {ERR_CODES.map((c, i) => {
          const p = i === 0 ? after(t, r.ok, 0.4) : after(t, r.codes + 0.25 * (i - 1), 0.4);
          const hot = c.name === 'ESP_ERR_INVALID_ARG' && t >= r.pin34;
          const col = i === 0 ? GREEN : RED;
          return (
            <div
              key={c.name}
              style={{
                ...fadeUp(p, 8),
                display: 'grid',
                gridTemplateColumns: '440px 220px 1fr',
                alignItems: 'center',
                padding: '8px 18px',
                borderRadius: 10,
                border: `1px solid ${hexA(hot ? C.amber : col, hot ? 0.9 : 0.3)}`,
                background: hexA(hot ? C.amber : col, hot ? 0.12 : 0.05),
                fontSize: 26,
              }}
            >
              <span style={{ ...mono(26, col, { fontWeight: 700 }) }}>{c.name}</span>
              <span style={{ ...mono(24, C.ink) }}>{c.value}</span>
              <span style={{ color: C.ink }}>{c.means}</span>
            </div>
          );
        })}
      </div>
      <div style={{ ...fadeUp(pin34, 10), marginTop: 18, display: 'flex', alignItems: 'center', gap: 20, fontSize: 24, color: C.ink }}>
        <span style={{ fontFamily: FONT.mono }}>{highlightC('gpio_set_direction(GPIO_NUM_34, GPIO_MODE_OUTPUT)')}</span>
        <span style={{ color: C.muted }}>→</span>
        <b style={{ ...mono(24, RED) }}>ESP_ERR_INVALID_ARG</b>
        <span style={{ color: C.muted }}>(from the GPIO output video)</span>
      </div>
    </div>
  );
};

const CheckView: React.FC<{ t: number }> = ({ t }) => {
  const c = E.check;
  const named = t >= c.toName;
  const lines = named ? ERR_CODE_NAME : ERR_CODE_NUM;
  const live = t >= c.ret ? 3 : t >= c.logErr ? 2 : t >= c.if ? 1 : t >= c.variable ? 0 : -1;
  const liveSince = [c.variable, c.if, c.logErr, c.ret][live] ?? 0;
  const runNum = c.num;
  const runName = c.toName + 0.8;
  const rows = named ? LOG_ERR_NAME.map((text, i) => ({ text, at: runName + 0.3 * i })) : LOG_ERR_NUM.map((text, i) => ({ text, at: runNum + 0.4 + 0.3 * i }));
  const gpio = after(t, c.gpio, 0.4);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gap: 30, padding: '14px 20px', alignContent: 'center' }}>
      <CodePanel
        t={t}
        label="app_main · the LED on GPIO 34, by mistake"
        lines={lines}
        width={1200}
        size={24}
        lineHeight={1.5}
        live={named ? 2 : live}
        liveSince={named ? c.toName : liveSince}
        strong={named ? ['%s', 'esp_err_to_name(err)'] : t >= c.num ? ['%d'] : []}
      />
      <div style={{ display: 'grid', gridTemplateColumns: '1000px 1fr', gap: 30, alignItems: 'start', opacity: after(t, c.num, 0.4) }}>
        <Monitor
          t={t}
          width={1000}
          size={21}
          lines={rows}
          minRows={2}
          footnote={QEMU_LABEL}
          mark={(i, text) => (i === 1 ? <Outline line={text} part={named ? 'ESP_ERR_INVALID_ARG' : '258'} p={after(t, named ? c.says : c.n258, 0.3)} color={C.amber} /> : <Outline line={text} part="gpio" p={gpio} color={C.cyan} />)}
        />
        <div style={{ display: 'grid', gap: 12, fontSize: 24, color: C.ink }}>
          <span style={{ ...fadeUp(after(t, c.n258, 0.4), 8) }}>
            <b style={{ color: C.amber, fontFamily: FONT.mono }}>%d</b> → 258: <span style={{ color: RED }}>not much help</span>
          </span>
          <span style={{ ...fadeUp(after(t, c.says, 0.4), 8), color: GREEN }}>✓ the name, as text</span>
          <span style={{ ...fadeUp(gpio, 8), color: C.cyan }}>↖ the GPIO driver's own line</span>
        </div>
      </div>
    </div>
  );
};

export const ErrT: React.FC = () => {
  const t = useT();
  return (
    <ViewStage
      t={t}
      frames={Math.round(sceneDur('errt') * FPS)}
      kicker="Errors · esp_err_t"
      accent="amber"
      captions={E.captions}
      views={[
        { at: E.views.result, component: ResultView, label: 'a call hands back a result', accent: C.amber },
        { at: E.views.check, component: CheckView, label: 'check it with if · log it by name', accent: RED, right: () => 'recorded in QEMU (ESP32 emulator)' },
      ]}
    />
  );
};

// ── 7. ESP_ERROR_CHECK ─────────────────────────────────────────────────────

const FailView: React.FC<{ t: number }> = ({ t }) => {
  const f = K.fail;
  // lines: 0 gpio, 1 failed+code, 2 file, 3 func, 4 expression, 5 abort, 6 backtrace, 7 rebooting
  const at = [f.code - 0.6, f.code, f.file, f.file + 0.3, f.call, f.stops, f.stops + 0.25, f.restarts];
  const rows = LOG_CHECK.map((text, i) => ({ text, at: at[i] }));
  const notes = [
    { i: 1, p: after(t, f.code, 0.3), text: '← the code and its name' },
    { i: 2, p: after(t, f.file, 0.3), text: '← the file and the line' },
    { i: 4, p: after(t, f.call, 0.3), text: '← the call that failed' },
    { i: 5, p: after(t, f.stops, 0.3), text: '← the program stops' },
    { i: 7, p: after(t, f.restarts, 0.3), text: '← the chip restarts' },
  ];
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '1130px 1fr', gap: 20, padding: '0 6px' }}>
      <Monitor t={t} width={1130} size={19} lines={rows} minRows={8} mark={(i, text) => (i === 1 ? <Outline line={text} part="0x102 (ESP_ERR_INVALID_ARG)" p={after(t, f.code, 0.3)} color={C.amber} /> : null)} />
      <div style={{ position: 'relative', paddingTop: 56 }}>
        {notes.map((n) => (
          <div key={n.i} style={{ position: 'absolute', top: 50 + n.i * 30.4, left: 0, ...fadeUp(n.p, 6), ...mono(19, n.i >= 5 ? RED : C.amber, { fontWeight: 700 }), whiteSpace: 'nowrap' }}>
            {n.text}
          </div>
        ))}
      </div>
    </div>
  );
};

const IntView: React.FC<{ t: number }> = ({ t }) => {
  const g = K.int;
  const one = after(t, g.one, 0.4);
  const rows = LOG_INT.map((text, i) => ({ text, at: g.stops + 0.25 * i }));
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '760px 1fr', gap: 24, padding: '10px 10px', alignItems: 'start' }}>
      <div style={{ display: 'grid', gap: 18 }}>
        <div style={{ padding: '10px 6px', borderLeft: `4px solid ${RED}`, background: `linear-gradient(90deg, ${hexA(RED, 0.14)}, transparent)` }}>
          <CodeBlock lines={['ESP_ERROR_CHECK(gpio_get_level(BUTTON));']} t={t} size={26} lineHeight={1.3} red={t >= g.takes ? [0] : []} />
        </div>
        <div style={{ ...fadeUp(after(t, g.level, 0.4), 8), fontSize: 26, color: C.ink }}>
          <span style={{ fontFamily: FONT.mono }}>{highlightC('int gpio_get_level(…)')}</span> → the pin's <b>level</b>, not an esp_err_t
        </div>
        <div style={{ ...fadeUp(one, 8), fontSize: 26, color: C.ink }}>
          released button → <b style={{ ...mono(30, C.amber) }}>1</b>
          <span style={{ ...fadeUp(after(t, g.takes, 0.4), 6), display: 'inline-block', marginLeft: 14, color: RED }}>≠ ESP_OK → "an error"</span>
        </div>
        <div style={{ ...fadeUp(after(t, g.nothing, 0.4), 8), fontSize: 26, color: RED, fontWeight: 700 }}>✗ the program stops, though nothing went wrong</div>
      </div>
      <Monitor t={t} width={740} size={18} lines={rows} minRows={5} footnote={`${QEMU_LABEL} · the released button is simulated`} />
    </div>
  );
};

export const Check: React.FC = () => {
  const t = useT();
  return (
    <Explainer
      t={t}
      frames={Math.round(sceneDur('check') * FPS)}
      kicker="Calls that should never fail · ESP_ERROR_CHECK()"
      code={K.code}
      run={K.run}
      codeSize={42}
      args={K.args.map((a) => ({ ...a, color: C.cyan }))}
      captions={K.captions}
      views={[
        { at: K.views.fail, component: FailView, active: [0], label: 'when the result isn\'t ESP_OK', accent: RED, right: () => 'recorded in QEMU (ESP32 emulator) · the LED on GPIO 34' },
        { at: K.views.int, component: IntView, active: [0], label: 'only around an esp_err_t', accent: RED },
      ]}
    />
  );
};
