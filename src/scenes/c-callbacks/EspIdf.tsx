/**
 * 7 · ESP-IDF TAKES CALLBACKS TOO — ESP_ERROR_CHECK(esp_register_shutdown_handler(say_goodbye));
 *   what     esp_restart() → ESP-IDF runs say_goodbye → the chip restarts
 *   type     typedef void (*shutdown_handler_t)(void); (esp_system.h, v6.0.2) beside yours
 *   program  say_goodbye logs; app_main hands it over, waits 3 s, calls esp_restart (lab v3)
 *   run      the real lines: restarting in 3 s · goodbye · SW_CPU_RESET (real time)
 *   limits   esp_err_t: room for 5, not the same one twice · only on esp_restart, not after a crash
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { Explainer, VIEW_W as W } from '../../components/Explainer';
import { highlightC } from '../../components/syntax';
import { C, FONT, hexA } from '../../theme/palette';
import { after, CodeLines, fadeUp, GREEN, Monitor, mono, RED, Verdict } from './parts';
import { BYE, CODE_BYE, ESPIDF as S, FPS, LOG_BYE, sceneDur } from './timeline';

export const EspIdf: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const V = S.views;
  return (
    <Explainer
      t={t}
      frames={Math.round(sceneDur('espidf') * FPS)}
      kicker="ESP-IDF calls you back too · esp_register_shutdown_handler"
      code={S.code}
      codeSize={40}
      run={S.run}
      args={S.args.map((a) => ({ ...a, color: C.amber }))}
      captions={S.captions}
      views={[
        { at: V.what, component: WhatView, active: [0], label: 'what it does', accent: C.amber },
        { at: V.type, component: TypeView, active: [0], label: 'its type · esp_system.h', accent: C.cyan, right: () => 'ESP-IDF v6.0.2' },
        { at: V.program, component: ProgramView, active: [0], label: 'a program that uses it', accent: C.cyan },
        { at: V.run, component: RunView, active: [0], label: 'run', accent: GREEN, right: () => 'real time · recorded in QEMU' },
        { at: V.limits, component: LimitsView, active: [0], label: 'what to know', accent: C.amber },
      ]}
    />
  );
};

const WhatView: React.FC<{ t: number }> = ({ t }) => {
  const w = S.what;
  const steps = [
    { at: S.views.what, k: 'your code calls', v: 'esp_restart()', c: C.cyan },
    { at: w.runs, k: 'ESP-IDF runs', v: 'say_goodbye', c: C.amber },
    { at: w.restarts, k: 'then', v: 'the chip restarts', c: C.ink },
  ];
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26 }}>
      {steps.map((s, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span style={{ ...mono(50, C.muted), opacity: after(t, s.at) }}>→</span>}
          <div style={{ width: 400, padding: '26px 28px', borderRadius: 18, border: `2px solid ${hexA(s.c, 0.8)}`, background: hexA(s.c, 0.08), ...fadeUp(after(t, s.at), 14) }}>
            <div style={{ fontSize: 26, color: C.muted }}>{s.k}</div>
            <div style={{ ...mono(34, s.c, { fontWeight: 800 }), marginTop: 6 }}>{s.v}</div>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
};

const TypeView: React.FC<{ t: number }> = ({ t }) => {
  const y = S.type;
  const nothing = after(t, y.nothing);
  const ret = after(t, y.returns);
  const row = (line: string, note: string, p: number) => (
    <div style={{ display: 'grid', gridTemplateColumns: '950px 1fr', alignItems: 'center', ...fadeUp(p, 10) }}>
      <div style={{ fontFamily: FONT.mono, fontSize: 36, whiteSpace: 'pre' }}>{highlightC(line)}</div>
      <div style={{ ...mono(22, C.muted) }}>{note}</div>
    </div>
  );
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'center', gap: 24, padding: '0 30px' }}>
      {row('typedef void (*shutdown_handler_t)(void);', '← ESP-IDF\'s, in esp_system.h', after(t, y.header))}
      {row('typedef void (*press_cb_t)(void *arg);', '← yours, in the button code', after(t, y.reads))}
      <div style={{ display: 'flex', gap: 40, marginTop: 20 }}>
        <span style={{ ...fadeUp(nothing), fontSize: 32, color: C.ink }}>
          <b style={{ color: C.cyan, fontFamily: FONT.mono }}>(void)</b> = takes nothing
        </span>
        <span style={{ ...fadeUp(ret), fontSize: 32, color: C.ink }}>
          <b style={{ color: GREEN, fontFamily: FONT.mono }}>void</b> in front = returns nothing
        </span>
      </div>
      <div style={{ ...fadeUp(after(t, y.returns + 0.8)), display: 'flex', gap: 24, alignItems: 'center', marginTop: 10 }}>
        <span style={{ fontFamily: FONT.mono, fontSize: 36, whiteSpace: 'pre' }}>{highlightC('void say_goodbye(void)')}</span>
        <span style={{ color: GREEN, fontSize: 34, fontWeight: 800 }}>✓ matches</span>
      </div>
    </div>
  );
};

const ProgramView: React.FC<{ t: number }> = ({ t }) => {
  const p = S.program;
  const steps: [number, number][] = [
    [p.noArgs, BYE.fn],
    [p.logs, BYE.log],
    [p.hands, BYE.reg],
    [p.waits, BYE.wait],
    [p.restart, BYE.restart],
  ];
  const cur = steps.filter(([a]) => t >= a).pop();
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'center', padding: '0 40px' }}>
      <CodeLines lines={CODE_BYE} t={t} size={28} lineHeight={1.32} live={cur ? cur[1] : -1} liveSince={cur ? cur[0] : 0} strong={['say_goodbye']} />
    </div>
  );
};

const RunView: React.FC<{ t: number }> = ({ t }) => {
  const r = S.ran;
  const at = [r.run, r.run + 3.0, r.run + 3.05, r.run + 3.1];
  const again = after(t, r.run + 3.6);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '1040px 1fr', gap: 30, alignItems: 'start', paddingTop: 20 }}>
      <div>
        <Monitor t={t} lines={LOG_BYE.map((text, i) => ({ at: at[i], text }))} size={25} minLines={5} label="monitor · recorded in QEMU (ESP32 emulator)" />
        <div style={{ ...mono(22, C.muted), marginTop: 14, opacity: again }}>… the chip starts again, and the program runs from the top</div>
      </div>
      <div style={{ display: 'grid', gap: 26, paddingTop: 70 }}>
        <div style={{ ...fadeUp(after(t, at[1])), ...mono(24, C.amber, { fontWeight: 700 }) }}>← say_goodbye ran</div>
        <div style={{ ...fadeUp(after(t, at[3] + 0.4)), fontSize: 24, color: C.ink, lineHeight: 1.4 }}>
          <b style={{ fontFamily: FONT.mono, color: C.cyan }}>SW_CPU_RESET</b>
          <br />
          restarted by software: your esp_restart()
        </div>
      </div>
    </div>
  );
};

const LimitsView: React.FC<{ t: number }> = ({ t }) => {
  const l = S.limits;
  const five = after(t, l.five);
  const twice = after(t, l.twice);
  const only = after(t, l.only);
  const crash = after(t, l.crash);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* the list fades out as the two verdicts take its place (they'd sit on top of it) */}
      <div style={{ position: 'absolute', inset: 0, opacity: 1 - only }}>
        <div style={{ position: 'absolute', left: 30, top: 10, fontSize: 28, color: C.ink, ...fadeUp(after(t, l.check)) }}>
          it returns an <b style={{ fontFamily: FONT.mono, color: C.cyan }}>esp_err_t</b> → <b style={{ fontFamily: FONT.mono, color: C.cyan }}>ESP_ERROR_CHECK</b> checks it
        </div>
        <svg width={W} height={200} style={{ position: 'absolute', left: 0, top: 70 }} opacity={five}>
          <text x={30} y={40} style={mono(22, C.muted)}>
            ESP-IDF's list of these functions: room for 5
          </text>
          {Array.from({ length: 5 }, (_, i) => (
            <g key={i}>
              <rect x={30 + i * 230} y={60} width={210} height={70} rx={12} fill={i === 0 ? hexA(C.amber, 0.18) : hexA('#ffffff', 0.04)} stroke={i === 0 ? C.amber : hexA(C.muted, 0.5)} strokeWidth={2} />
              <text x={30 + i * 230 + 105} y={104} textAnchor="middle" style={mono(22, i === 0 ? C.amber : C.muted, { fontWeight: 700 })}>
                {i === 0 ? 'say_goodbye' : 'empty'}
              </text>
            </g>
          ))}
        </svg>
        <div style={{ position: 'absolute', left: 30, top: 230, width: 1480, display: 'grid', gap: 12, ...fadeUp(twice) }}>
          <div style={{ fontFamily: FONT.mono, fontSize: 24, color: C.ink }}>
            <span style={{ color: GREEN }}>ESP_OK</span> · handed over
          </div>
          <div style={{ fontFamily: FONT.mono, fontSize: 24, color: C.ink }}>
            <span style={{ color: RED }}>ESP_ERR_INVALID_STATE</span> · the same function, a second time
          </div>
          <div style={{ fontFamily: FONT.mono, fontSize: 24, color: C.ink }}>
            <span style={{ color: RED }}>ESP_ERR_NO_MEM</span> · all five places taken
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 30, top: 60, width: 1480, display: 'grid', gap: 22, opacity: only }}>
        <Verdict ok p={only} size={30}>
          your code calls <b style={{ fontFamily: FONT.mono, color: C.cyan }}>esp_restart()</b> → say_goodbye runs first
        </Verdict>
        <Verdict ok={false} p={crash} size={30}>
          a crash → the chip restarts without running them
        </Verdict>
      </div>
    </div>
  );
};

