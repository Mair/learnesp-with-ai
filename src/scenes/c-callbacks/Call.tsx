/**
 * 4 · THE CALL — watch_button(BUTTON, toggle, blink, &led); one card per argument.
 *   address   no brackets → a function's name is its address; its instructions in flash (lab v7)
 *   brackets  toggle(&led) runs now · toggle = its address, a number not dialled yet
 *   calls     the button code keeps both addresses; a short press → on_press(arg) → toggle runs
 *             → returns → the loop carries on (both sides at once)
 *   run       the same presses, the same log (lab v0) · no line about your LED in the button code
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { Explainer, VIEW_H as H, VIEW_W as W } from '../../components/Explainer';
import { C, hexA } from '../../theme/palette';
import { after, alongArrow, Arrow, BigCode, ButtonLed, clamp01, Def, fadeUp, GREEN, LedGlyph, Monitor, mono, Phone, Slip, TactSwitch, Verdict } from './parts';
import { ADDR_BLINK, ADDR_TOGGLE, CALL as S, CALL_PRESSES, FPS, hex, holdAt, isDown, ledAt, LOG_CB, pressLogAt, sceneDur } from './timeline';

export const Call: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const V = S.views;
  const colors = [C.pink, C.amber, C.amber, C.cyan];
  return (
    <Explainer
      t={t}
      frames={Math.round(sceneDur('call') * FPS)}
      kicker="Handing over a function · watch_button(…)"
      code={S.code}
      run={S.run}
      args={S.args.map((a, i) => ({ ...a, color: colors[i] }))}
      captions={S.captions}
      views={[
        { at: V.address, component: AddressView, active: [1, 2], label: 'a name without brackets', accent: C.amber, right: () => 'addresses from a QEMU run' },
        { at: V.brackets, component: BracketsView, active: [1], label: 'with brackets, or without', accent: C.amber },
        { at: V.calls, component: CallsView, active: [1], label: 'the call, and the return', accent: C.cyan },
        { at: V.run, component: RunView, active: [0, 1, 2, 3], label: 'run', accent: GREEN, right: () => 'presses simulated' },
      ]}
    />
  );
};

const AddressView: React.FC<{ t: number }> = ({ t }) => {
  const a = S.address;
  const name = after(t, a.name);
  const mem = after(t, a.memory);
  const flash = after(t, a.flash);
  const start = after(t, a.start);
  const X0 = 120;
  const TW = 640; // toggle: 40 bytes
  const BW = 520;
  const Y = 250;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 20, top: 10, display: 'flex', gap: 40, alignItems: 'center', ...fadeUp(after(t, a.brackets)) }}>
        <BigCode line="watch_button(BUTTON, toggle, blink, &led);" size={32} strong={['toggle', 'blink']} />
        <span style={mono(26, C.amber, { fontWeight: 700 })}>← no brackets</span>
      </div>
      <div style={{ position: 'absolute', left: 30, top: 96 }}>
        <Def term="toggle" def="a function's name on its own = its address" p={name} size={30} color={C.amber} />
      </div>
      <svg width={W} height={H} style={{ position: 'absolute', left: 0, top: 0 }}>
        <g opacity={mem}>
          <text x={X0} y={Y - 50} style={mono(22, C.cyan, { fontWeight: 700 })}>
            flash · where your program is stored
          </text>
          <rect x={X0} y={Y} width={TW} height={70} rx={10} fill={hexA(C.amber, 0.08 + 0.2 * flash)} stroke={C.amber} strokeWidth={2.5} />
          {Array.from({ length: 10 }, (_, i) => (
            <line key={i} x1={X0 + (i + 1) * (TW / 10)} y1={Y} x2={X0 + (i + 1) * (TW / 10)} y2={Y + 70} stroke={hexA(C.amber, 0.35)} strokeWidth={1} />
          ))}
          <text x={X0 + TW / 2} y={Y + 44} textAnchor="middle" style={mono(24, C.ink, { fontWeight: 700 })}>
            toggle's instructions · 40 bytes
          </text>
          <rect x={X0 + TW + 8} y={Y} width={BW} height={70} rx={10} fill={hexA(C.amber, 0.06)} stroke={hexA(C.amber, 0.6)} strokeWidth={2} />
          <text x={X0 + TW + 8 + BW / 2} y={Y + 44} textAnchor="middle" style={mono(24, C.muted, { fontWeight: 700 })}>
            blink's instructions …
          </text>
        </g>
        <g opacity={start}>
          <text x={X0} y={Y - 12} style={mono(20, C.cyan)}>
            {hex(ADDR_TOGGLE)}
          </text>
          <text x={X0 + TW + 8} y={Y - 12} style={mono(20, C.cyan)}>
            {hex(ADDR_BLINK)}
          </text>
          <Arrow x1={X0 + 70} y1={Y + 190} x2={X0 + 6} y2={Y + 76} p={clamp01((t - a.start) / 0.5)} color={C.ink} bend={30} />
          <text x={X0 + 90} y={Y + 200} style={mono(26, C.ink, { fontWeight: 700 })}>
            toggle = {hex(ADDR_TOGGLE)} · where its instructions start
          </text>
        </g>
      </svg>
    </div>
  );
};

const BracketsView: React.FC<{ t: number }> = ({ t }) => {
  const b = S.brackets;
  const runs = after(t, b.runs);
  const without = after(t, b.without);
  const phone = after(t, b.phone);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'center', gap: 50, padding: '0 40px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '420px 80px 1fr', alignItems: 'center', ...fadeUp(runs) }}>
        <BigCode line="toggle(&led);" size={44} />
        <span style={mono(44, C.muted)}>→</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <svg width={110} height={110}>
            <Phone x={55} y={55} ring={runs > 0.5 ? 1 : 0} t={t} s={0.9} />
          </svg>
          <span style={{ fontSize: 34, color: C.ink }}>
            <b style={{ color: GREEN }}>▶ runs right now</b> · a number dialled
          </span>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '420px 80px 1fr', alignItems: 'center', ...fadeUp(without) }}>
        <BigCode line="toggle" size={44} strong={['toggle']} />
        <span style={mono(44, C.muted)}>→</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <svg width={240} height={110} opacity={phone}>
            <Slip x={120} y={55} text={hex(ADDR_TOGGLE)} w={220} rot={-3} />
          </svg>
          <span style={{ fontSize: 34, color: C.ink }}>
            <b style={{ color: C.amber }}>its address</b> · a number, not dialled yet
          </span>
        </div>
      </div>
    </div>
  );
};

/** the call and the return, both sides at once */
const CallsView: React.FC<{ t: number }> = ({ t }) => {
  const c = S.calls;
  const keeps = after(t, c.keeps);
  const down = t >= c.letGo - 0.5 && t < c.letGo;
  const call = clamp01((t - c.onPress) / Math.max(0.4, c.runs - c.onPress));
  const ret = clamp01((t - c.returns) / 0.8);
  const running = t >= c.runs && t < c.returns + 0.2;
  const led = t >= c.runs ? 1 : 0;
  const carries = after(t, c.carries, 0.4);
  const LX = 40;
  const RX = 960;
  const ax1 = LX + 470;
  const ay = 200;
  const bx = RX + 10;
  const [dx, dy] = call > 0 && call < 1 ? alongArrow(ax1, ay, bx, ay, call, -70) : [0, 0];
  const [rx, ry] = ret > 0 && ret < 1 ? alongArrow(bx, ay + 90, ax1, ay + 90, ret, 70) : [0, 0];
  const slot = (y: number, name: string, addr: number, fn: string, lit: boolean) => (
    <div style={{ position: 'absolute', left: 24, top: y, width: 420, padding: '10px 16px', borderRadius: 12, border: `1.5px solid ${hexA(lit ? GREEN : C.amber, 0.7)}`, background: hexA(lit ? GREEN : C.amber, lit ? 0.16 : 0.06), ...fadeUp(keeps, 10) }}>
      <div style={mono(24, C.ink, { fontWeight: 700 })}>{name}</div>
      <div style={mono(20, C.amber)}>
        = {hex(addr)} <span style={{ color: C.muted }}>({fn})</span>
      </div>
    </div>
  );
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* the button code */}
      <div style={{ position: 'absolute', left: LX, top: 20, width: 470, height: 470, borderRadius: 18, border: `2px solid ${hexA(C.cyan, 0.7)}`, background: hexA(C.cyan, 0.05) }}>
        <div style={{ position: 'absolute', left: 24, top: 14, ...mono(24, C.cyan, { fontWeight: 700 }) }}>the button code · watch_button</div>
        {slot(66, 'on_press', ADDR_TOGGLE, 'toggle', call > 0 && ret < 1)}
        {slot(166, 'on_long_press', ADDR_BLINK, 'blink', false)}
        <svg width={140} height={140} viewBox="-70 -70 140 140" style={{ position: 'absolute', left: 20, top: 290 }}>
          <TactSwitch x={0} y={0} press={down ? 1 : 0} size={80} />
        </svg>
        <div style={{ position: 'absolute', left: 170, top: 310, ...mono(22, C.ink), opacity: after(t, c.letGo - 0.5) }}>short press, let go</div>
        <div style={{ position: 'absolute', left: 170, top: 350, ...mono(22, GREEN, { fontWeight: 700 }), opacity: after(t, c.onPress) }}>on_press(arg);</div>
        <div style={{ position: 'absolute', left: 170, top: 400, ...mono(22, GREEN, { fontWeight: 700 }), ...fadeUp(carries, 8) }}>↻ carries on with its loop</div>
      </div>
      {/* your code */}
      <div style={{ position: 'absolute', left: RX, top: 80, width: 520, height: 330, borderRadius: 18, border: `2px solid ${hexA(C.amber, 0.7)}`, background: hexA(C.amber, 0.05) }}>
        <div style={{ position: 'absolute', left: 24, top: 14, ...mono(24, C.amber, { fontWeight: 700 }) }}>your code</div>
        <div style={{ position: 'absolute', left: 24, top: 70, width: 300, padding: '14px 18px', borderRadius: 12, border: `2px solid ${C.amber}`, background: hexA(C.amber, running ? 0.32 : 0.1), boxShadow: running ? `0 0 34px ${hexA(C.amber, 0.5)}` : 'none' }}>
          <div style={mono(26, C.ink, { fontWeight: 800 })}>toggle(arg)</div>
          <div style={{ fontSize: 22, color: C.ink, marginTop: 4 }}>{running ? '▶ runs: LED on' : t >= c.returns ? '✓ returned' : 'switches the LED'}</div>
        </div>
        <div style={{ position: 'absolute', left: 24, top: 200, width: 300, padding: '12px 18px', borderRadius: 12, border: `1.5px solid ${hexA(C.amber, 0.5)}`, background: hexA(C.amber, 0.05) }}>
          <div style={mono(24, C.muted, { fontWeight: 700 })}>blink(arg)</div>
        </div>
        <svg width={140} height={160} style={{ position: 'absolute', right: 20, top: 80 }}>
          <LedGlyph x={70} y={60} on={led} r={34} />
        </svg>
      </div>
      <svg width={W} height={H} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
        {t >= c.onPress && <Arrow x1={ax1} y1={ay} x2={bx} y2={ay} p={Math.min(1, call * 1.2)} color={GREEN} bend={-70} />}
        {t >= c.onPress && (
          <text x={(ax1 + bx) / 2} y={ay - 50} textAnchor="middle" opacity={after(t, c.onPress)} style={mono(22, GREEN, { fontWeight: 700 })}>
            calls toggle
          </text>
        )}
        {call > 0 && call < 1 && <circle cx={dx} cy={dy} r={10} fill={GREEN} style={{ filter: `drop-shadow(0 0 8px ${GREEN})` }} />}
        {t >= c.returns && <Arrow x1={bx} y1={ay + 90} x2={ax1} y2={ay + 90} p={Math.min(1, ret * 1.2)} color={C.ink} bend={70} />}
        {t >= c.returns && (
          <text x={(ax1 + bx) / 2} y={ay + 175} textAnchor="middle" opacity={after(t, c.returns)} style={mono(22, C.ink, { fontWeight: 700 })}>
            returns
          </text>
        )}
        {ret > 0 && ret < 1 && <circle cx={rx} cy={ry} r={10} fill={C.ink} />}
      </svg>
    </div>
  );
};

const RunView: React.FC<{ t: number }> = ({ t }) => {
  const pr = CALL_PRESSES;
  const lastLog = pressLogAt(pr[3])!;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 10, top: 10 }}>
        <ButtonLed press={isDown(pr, t)} hold={holdAt(pr.filter((p) => p.long), t)} led={ledAt(pr, t)} w={440} h={240} size={110} />
      </div>
      <div style={{ position: 'absolute', left: 480, top: 10, width: 1040 }}>
        <Monitor t={t} lines={LOG_CB.map((text, i) => ({ at: pressLogAt(pr[i])!, text }))} size={26} minLines={4} label="monitor · recorded in QEMU · presses simulated" />
      </div>
      <div style={{ position: 'absolute', left: 10, top: 300, width: 1500, display: 'grid', gap: 16 }}>
        <Verdict ok p={after(t, Math.max(S.ran.log, lastLog + 0.2))} size={28}>
          the same log as the first try, line for line
        </Verdict>
        <Verdict ok p={after(t, S.ran.single)} size={28}>
          the button code doesn't contain a single line about your LED
        </Verdict>
      </div>
    </div>
  );
};
