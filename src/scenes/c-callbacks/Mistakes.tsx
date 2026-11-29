/**
 * 8 · MISTAKES — three traps, each on real output.
 *   brackets  say_goodbye() hands over nothing → "invalid use of void expression" (lab v4) → no brackets
 *   sig       toggle(led_t *led) doesn't match press_cb_t → "incompatible pointer type" (lab v5)
 *   slow      blink waits 5000 ms → the press during it is lost (lab v6) → keep a callback short
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { highlightC } from '../../components/syntax';
import { C, FONT, hexA } from '../../theme/palette';
import { after, BigCode, BuildLog, ButtonLed, clamp01, CodeLines, fadeUp, GREEN, Monitor, mono, RED, RW, Split, Verdict } from './parts';
import { BYE, CODE_BYE, CODE_FIXED_SIG, CODE_SLOW_BLINK, CODE_WRONG_SIG, ERR_BRACKETS, ERR_SIG, FPS, holdAt, isDown, ledAt, LOG_SLOW, MISTAKES as S, pressLogAt, sceneDur, SLOW } from './timeline';

const BAD_REG = '    ESP_ERROR_CHECK(esp_register_shutdown_handler(say_goodbye()));';

export const Mistakes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const V = S.views;
  const b = S.brackets;
  let code: React.ReactNode;
  let label: string;
  if (t < V.sig) {
    const bad = t >= b.adding && t < b.off;
    const lines = bad ? CODE_BYE.map((l, i) => (i === BYE.reg ? BAD_REG : l)) : CODE_BYE;
    label = 'main.c · mistake 1 of 3';
    code = <CodeLines lines={lines} t={t} size={18} lineHeight={1.38} red={bad ? [BYE.reg] : []} green={t >= b.off ? [BYE.reg] : []} marks={[{ line: BYE.reg, at: b.adding, color: bad ? RED : GREEN }]} />;
  } else if (t < V.slow) {
    const fixed = t >= S.sig.fix;
    label = 'main.c · mistake 2 of 3';
    code = fixed ? (
      <CodeLines lines={CODE_FIXED_SIG} t={t} size={19} lineHeight={1.38} green={[0, 2]} marks={[{ line: 0, at: S.sig.fix, label: 'matches', color: GREEN }]} />
    ) : (
      <CodeLines lines={CODE_WRONG_SIG} t={t} size={19} lineHeight={1.38} red={t >= S.sig.takes ? [0] : []} marks={[{ line: 0, at: S.sig.takes, label: "doesn't match", color: RED }, { line: 8, at: S.sig.stops, label: 'the build stops here', color: RED }]} />
    );
  } else {
    label = 'main.c · mistake 3 of 3';
    const live = t >= SLOW.fire && t < SLOW.fire + SLOW.blinkFor ? 5 : -1;
    code = <CodeLines lines={CODE_SLOW_BLINK} t={t} size={20} lineHeight={1.4} strong={t >= S.slow.five ? ['5000'] : []} live={live} liveSince={SLOW.fire} marks={[{ line: 5, at: S.slow.five, label: '5 s, not 0.2 s' }]} />;
  }
  return (
    <Split
      t={t}
      frames={Math.round(sceneDur('mistakes') * FPS)}
      kicker="Three mistakes people make"
      accent="magenta"
      codeLabel={label}
      code={code}
      views={[
        { at: V.brackets, component: BracketsView, label: 'mistake 1 · brackets', accent: RED },
        { at: V.sig, component: SigView, label: 'mistake 2 · a function that doesn\'t match', accent: RED },
        { at: V.slow, component: SlowView, label: 'mistake 3 · a callback that blocks', accent: RED, right: () => 'presses simulated' },
      ]}
      captions={S.captions}
    />
  );
};

const BracketsView: React.FC<{ t: number }> = ({ t }) => {
  const b = S.brackets;
  const errOn = t >= b.stops;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 10, top: 10, width: 880, opacity: 1 - 0.75 * after(t, b.stops - 0.3) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, ...fadeUp(after(t, b.adding)) }}>
          <BigCode line="say_goodbye()" size={40} color={RED} accent={RED} />
          <span style={{ fontSize: 26, color: C.ink }}>
            → <b style={{ color: RED }}>runs right there</b>
          </span>
        </div>
        <div style={{ marginTop: 18, fontSize: 26, color: C.ink, ...fadeUp(after(t, b.nothing)) }}>
          → hands over what it returns: <b style={{ fontFamily: FONT.mono, color: RED }}>void</b>, nothing
        </div>
      </div>
      {errOn && (
        <div style={{ position: 'absolute', left: 0, top: 170, width: RW }}>
          <BuildLog t={t} lines={ERR_BRACKETS} at={b.stops} size={15} />
        </div>
      )}
      <div style={{ position: 'absolute', left: 10, top: 420, width: 880, display: 'grid', gap: 14, ...fadeUp(after(t, b.off)) }}>
        <div style={{ fontFamily: FONT.mono, fontSize: 25, whiteSpace: 'pre', color: GREEN, padding: '8px 14px', borderLeft: `4px solid ${GREEN}`, background: hexA(GREEN, 0.08) }}>esp_register_shutdown_handler(say_goodbye)</div>
        <Verdict ok p={after(t, b.itself)} size={26}>
          no brackets: you hand over the function itself
        </Verdict>
      </div>
    </div>
  );
};

const SigView: React.FC<{ t: number }> = ({ t }) => {
  const s = S.sig;
  const cmp = (line: string, ok: boolean | null, p: number) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, ...fadeUp(p, 10) }}>
      <span style={{ fontFamily: FONT.mono, fontSize: 28, whiteSpace: 'pre' }}>{highlightC(line, ok === false ? { strong: ['led_t *led'] } : { strong: ['void *arg'] })}</span>
      {ok !== null && <span style={{ color: ok ? GREEN : RED, fontWeight: 800, fontSize: 32 }}>{ok ? '✓' : '✗'}</span>}
    </div>
  );
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 10, top: 10, display: 'grid', gap: 14, opacity: 1 - 0.7 * after(t, s.stops - 0.3) }}>
        {cmp('typedef void (*press_cb_t)(void *arg);', null, after(t, s.match))}
        {cmp('void toggle(led_t *led)', false, after(t, s.takes))}
        <div style={{ fontSize: 24, color: C.muted, ...fadeUp(after(t, s.takes + 0.6)) }}>takes a led_t pointer, not a void pointer</div>
      </div>
      {t >= s.stops && (
        <div style={{ position: 'absolute', left: 0, top: 170, width: RW }}>
          <BuildLog t={t} lines={ERR_SIG} at={s.stops} size={15} />
        </div>
      )}
      <div style={{ position: 'absolute', left: 10, top: 480, width: 880, display: 'grid', gap: 12, ...fadeUp(after(t, s.fix)) }}>
        {cmp('void toggle(void *arg)', true, 1)}
        <div style={{ fontSize: 24, color: C.ink }}>
          then turn it back inside: <span style={{ fontFamily: FONT.mono, whiteSpace: 'pre' }}>{highlightC('led_t *led = arg;')}</span>
        </div>
      </div>
    </div>
  );
};

const SlowView: React.FC<{ t: number }> = ({ t }) => {
  const s = S.slow;
  const pr = SLOW.presses;
  const lost = pr.find((p) => p.lost)!;
  const logged = pr.filter((p) => !p.lost);
  const wait = clamp01((t - SLOW.fire) / SLOW.blinkFor);
  const stuck = t >= SLOW.fire && t < SLOW.fire + SLOW.blinkFor;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 10, top: 0 }}>
        <ButtonLed press={isDown(pr, t)} hold={holdAt(pr.filter((p) => p.long), t)} led={ledAt(pr, t, SLOW.blinkFor)} w={430} h={230} size={110} />
      </div>
      {t >= lost.down && (
        <div style={{ position: 'absolute', left: 470, top: 160, ...mono(24, RED, { fontWeight: 800 }), opacity: after(t, lost.down) }}>✗ this press is lost</div>
      )}
      <div style={{ position: 'absolute', left: 470, top: 20, width: 420, ...fadeUp(after(t, SLOW.fire)) }}>
        <div style={{ ...mono(20, stuck ? C.amber : C.muted, { fontWeight: 700 }) }}>{stuck ? 'inside blink: waiting 5000 ms' : t >= SLOW.fire + SLOW.blinkFor ? 'blink returned' : ''}</div>
        <div style={{ marginTop: 10, height: 22, borderRadius: 11, background: hexA(C.muted, 0.2) }}>
          <div style={{ height: 22, width: `${wait * 100}%`, borderRadius: 11, background: stuck ? C.amber : GREEN }} />
        </div>
        <div style={{ ...mono(18, C.muted), marginTop: 10, opacity: stuck ? 1 : 0.4 }}>the button code can't read the button meanwhile</div>
      </div>
      <div style={{ position: 'absolute', left: 10, top: 260, width: 880 }}>
        <Monitor t={t} lines={LOG_SLOW.map((text, i) => ({ at: pressLogAt(logged[i])!, text }))} size={23} minLines={4} label="monitor · recorded in QEMU · presses simulated" />
      </div>
      <div style={{ position: 'absolute', left: 10, top: 500, width: 880, display: 'grid', gap: 14 }}>
        <Verdict ok={false} p={after(t, s.lost)} size={25}>
          stuck inside blink: the press during the wait is lost
        </Verdict>
        <Verdict ok p={after(t, s.short)} size={25}>
          keep a callback short: do the quick part, and return
        </Verdict>
      </div>
    </div>
  );
};
