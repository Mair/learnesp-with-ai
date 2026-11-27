/**
 * 5 · gpio_set_direction(LED, GPIO_MODE_OUTPUT) — making it an output.
 *
 *   driver   the pin diagram: the output gate closes (not driving → driving)
 *   modes    GPIO_MODE_OUTPUT drives only (no longer listens); GPIO_MODE_INPUT_OUTPUT does both
 *   fail     GPIO 34: "io_num=34 can only be input" → ESP_ERR_INVALID_ARG (an argument was wrong);
 *            ESP_ERROR_CHECK checks the result for you → prints where, stops, the chip restarts
 *   start    nobody promises the starting level → gpio_set_level first; the pin remembers it
 *
 * FACTS: gpio.c gpio_set_direction; gpio_types.h; driver/gpio.h; esp_err.h / esp_err.c; TRM 6.1
 * (the register detail stays in FACTS.md — "teach driving, not the engine").
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { Explainer, GREEN, mono, RED } from '../../components/Explainer';
import { C, hexA } from '../../theme/palette';
import { after, CodeBlock, inOutLocal, PinDriver, Pill, Verdict } from './parts';
import { DIRECTION as S, FPS, LOG_CHECK, LOG_INPUT_ONLY, sceneDur } from './timeline';

const ARG_COLOR = [C.pink, C.amber];

export const Direction: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const V = S.views;
  const subs = [S.args[0].sub, t < S.driver.on ? S.args[1].sub : t < S.modes.outOnly ? 'output on · driving' : 'drives only · no longer listens'];
  return (
    <Explainer
      t={t}
      frames={Math.round(sceneDur('direction') * FPS)}
      kicker="Making it an output · gpio_set_direction()"
      code={S.code}
      run={S.run}
      args={S.args.map((a, i) => ({ ...a, sub: subs[i], color: ARG_COLOR[i] }))}
      captions={S.captions}
      views={[
        { at: V.driver, component: DriverView, active: [1], label: 'mode · inside the pin', accent: C.amber },
        { at: V.modes, component: ModesView, active: [1], label: 'output only · or both', accent: C.cyan },
        { at: V.fail, component: FailView, active: [0, 1], label: 'a pin that can only listen', accent: RED, right: () => 'recorded in QEMU' },
        { at: V.start, component: StartView, active: [0], label: 'the starting level', accent: C.cyan },
      ]}
    />
  );
};

// ── views ─────────────────────────────────────────────────────────────────

const DriverView: React.FC<{ t: number }> = ({ t }) => {
  const d = S.driver;
  const enable = inOutLocal((t - d.on) / 0.35);
  const level = inOutLocal((t - d.high) / 0.3) * (1 - inOutLocal((t - d.low) / 0.3));
  const before = t < d.drive;
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '1100px 1fr', alignItems: 'center' }}>
      <PinDriver enable={enable} level={level} H={420} showInput={0} />
      <div style={{ display: 'grid', gap: 22, justifyItems: 'start' }}>
        <div style={{ opacity: after(t, d.listening) * (before ? 1 : 0.35) }}>
          <Pill color={C.muted} size={26}>
            before: not driving
          </Pill>
        </div>
        <div style={{ opacity: after(t, d.drive) }}>
          <Pill color={C.cyan} size={26} solid>
            now: driving
          </Pill>
        </div>
        <div style={{ opacity: after(t, d.high), ...mono(24, C.amber) }}>high → 3.3 V</div>
        <div style={{ opacity: after(t, d.low), ...mono(24, C.muted) }}>low → 0 V</div>
      </div>
    </div>
  );
};

/** two modes, in the words the video uses: drives its wire · listens to its wire */
const ModesView: React.FC<{ t: number }> = ({ t }) => {
  const m = S.modes;
  const only = after(t, m.outOnly);
  const off = after(t, m.inputOff);
  const io = after(t, m.inout);
  const Row: React.FC<{ name: string; drives: boolean; listens: boolean; p: number; strong?: boolean; listenMark: number }> = ({ name, drives, listens, p, strong, listenMark }) => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '520px 260px 320px',
        alignItems: 'center',
        padding: '16px 22px',
        borderRadius: 12,
        opacity: 0.25 + 0.75 * p,
        border: `1.5px solid ${strong && p > 0.5 ? hexA(C.amber, 0.8) : 'rgba(255,255,255,.12)'}`,
        background: strong && p > 0.5 ? hexA(C.amber, 0.08) : 'transparent',
        ...mono(28, C.ink),
      }}
    >
      <span style={{ color: strong ? C.amber : C.cyan }}>{name}</span>
      <span style={{ textAlign: 'center', color: drives ? GREEN : C.muted, fontWeight: 700 }}>{drives ? '✓ drives' : '✗'}</span>
      <span style={{ textAlign: 'center', color: listens ? GREEN : listenMark > 0.5 ? RED : C.muted, fontWeight: 700 }}>{listens ? '✓ listens' : '✗ doesn\'t listen'}</span>
    </div>
  );
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'center', gap: 14, padding: '0 40px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '520px 260px 320px', padding: '0 22px', ...mono(18, C.muted, { letterSpacing: '.1em' }) }}>
        <span>MODE</span>
        <span style={{ textAlign: 'center' }}>DRIVES ITS WIRE</span>
        <span style={{ textAlign: 'center' }}>LISTENS TO IT</span>
      </div>
      <Row name="GPIO_MODE_OUTPUT" drives listens={false} p={only} strong listenMark={off} />
      <Row name="GPIO_MODE_INPUT_OUTPUT" drives listens p={io} listenMark={0} />
      <div style={{ opacity: off, fontSize: 24, color: C.ink, marginTop: 10 }}>
        output only: the pin <b style={{ color: GREEN }}>drives</b> its wire, but <b style={{ color: RED }}>no longer listens</b> to it
      </div>
      <div style={{ opacity: io }}>
        <Pill color={GREEN} size={22}>
          need both at once? → GPIO_MODE_INPUT_OUTPUT
        </Pill>
      </div>
    </div>
  );
};

const FAIL_LINE = 'gpio_set_direction(GPIO_NUM_34, GPIO_MODE_OUTPUT);';
const CHECK_LINES = ['ESP_ERROR_CHECK(', '    gpio_set_direction(GPIO_NUM_34, GPIO_MODE_OUTPUT));'];

const FailView: React.FC<{ t: number }> = ({ t }) => {
  const f = S.fail;
  const code = after(t, f.code);
  const log = after(t, f.log);
  const ret = after(t, f.ret);
  const wrong = after(t, f.wrong);
  const wrap = after(t, f.wrap);
  const checks = after(t, f.checks);
  const stops = after(t, f.stops);
  const box = (border: string): React.CSSProperties => ({ borderRadius: 14, border: `1px solid ${border}`, padding: '14px 18px', background: 'rgba(10,4,32,.6)' });
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 34, padding: '6px 20px' }}>
      <div style={{ display: 'grid', gap: 16, alignContent: 'start' }}>
        <div style={{ opacity: code, padding: '10px 6px', borderLeft: `4px solid ${RED}`, background: `linear-gradient(90deg, ${hexA(RED, 0.14)}, transparent)` }}>
          <CodeBlock lines={[FAIL_LINE]} t={t} red={[0]} size={24} lineHeight={1.3} />
        </div>
        <div style={{ ...box('rgba(255,255,255,.14)'), opacity: log }}>
          <div style={mono(15, C.muted, { letterSpacing: '.14em', marginBottom: 8 })}>THE LOG · RECORDED IN QEMU (ESP32 EMULATOR)</div>
          <div style={mono(22, RED)}>{LOG_INPUT_ONLY}</div>
        </div>
        <div style={{ opacity: ret, ...mono(26, C.ink) }}>
          returns <b style={{ color: RED }}>ESP_ERR_INVALID_ARG</b>
        </div>
        <div style={{ opacity: wrong, fontSize: 22, color: C.ink }}>
          = <b style={{ color: RED }}>one of the arguments was wrong</b> · the pin stays as it was
        </div>
      </div>
      <div style={{ display: 'grid', gap: 16, alignContent: 'start', opacity: wrap, transform: `translateY(${(1 - wrap) * 16}px)` }}>
        <div style={{ padding: '10px 6px', borderLeft: `4px solid ${C.cyan}`, background: `linear-gradient(90deg, ${hexA(C.cyan, 0.14)}, transparent)` }}>
          <CodeBlock lines={CHECK_LINES} t={t} strong={['ESP_ERROR_CHECK']} size={21} lineHeight={1.3} />
        </div>
        <div style={{ opacity: checks, fontSize: 22, color: C.ink }}>
          a wrapper around the call: it <b style={{ color: C.cyan }}>checks the result</b> for you
        </div>
        <div style={{ ...box(hexA(RED, 0.5)), opacity: stops }}>
          <div style={{ ...mono(19, RED), lineHeight: 1.5 }}>
            {LOG_CHECK}
            <br />
            <span style={{ color: C.muted }}>recorded in QEMU · then the program stops, and the chip restarts</span>
          </div>
        </div>
        <Verdict ok p={stops} size={24}>
          not ESP_OK → it prints where, and stops: nothing slips by
        </Verdict>
      </div>
    </div>
  );
};

const START_CODE = ['gpio_reset_pin(LED);', 'gpio_set_level(LED, 0);', 'gpio_set_direction(LED, GPIO_MODE_OUTPUT);'];

/** the starting level: unknown, unless you set it before the output switches on */
const StartView: React.FC<{ t: number }> = ({ t }) => {
  const s = S.start;
  const q = after(t, s.unknown);
  const first = after(t, s.first);
  const waits = after(t, s.waits);
  const on = after(t, s.on);
  const known = t >= s.waits;
  const live = on > 0.5 ? 2 : first > 0.5 ? 1 : -1;
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 50, alignItems: 'center', padding: '0 40px' }}>
      <div style={{ display: 'grid', gap: 18, opacity: q, justifyItems: 'start' }}>
        <div style={mono(22, C.muted, { letterSpacing: '.12em' })}>THE LEVEL WHEN THE OUTPUT SWITCHES ON</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <div
            style={{
              width: 120,
              height: 120,
              borderRadius: 16,
              display: 'grid',
              placeItems: 'center',
              border: `3px solid ${known ? GREEN : C.amber}`,
              background: hexA(known ? GREEN : C.amber, 0.12),
              boxShadow: known ? `0 0 ${20 * waits}px ${hexA(GREEN, 0.5)}` : undefined,
              ...mono(64, C.ink, { fontWeight: 700 }),
            }}
          >
            {known ? '0' : '?'}
          </div>
          <div style={{ fontSize: 24, color: C.ink, lineHeight: 1.4 }}>
            {known ? (
              <span style={{ color: GREEN }}>
                the pin <b>remembers</b> the level you set,
                <br />
                even while its output is still off
              </span>
            ) : (
              <>
                <b style={{ color: C.amber }}>nobody promises</b> high or low:
                <br />
                it could flash the LED for an instant
              </>
            )}
          </div>
        </div>
      </div>
      <div style={{ display: 'grid', gap: 14, opacity: first, transform: `translateY(${(1 - first) * 16}px)` }}>
        <CodeBlock lines={START_CODE} t={t} live={live} liveSince={live === 2 ? s.on : s.first} dim={[0]} strong={['0']} size={24} lineHeight={1.7} />
        <Verdict ok p={on} size={24}>
          the output switches on already LOW — no flash
        </Verdict>
      </div>
    </div>
  );
};
