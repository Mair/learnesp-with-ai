/**
 * 4 · The five levels — ESP_LOGE/W/I/D/V, what each is for; all five in a row → three lines
 *     (real v10 run); the default level is Info.
 * 5 · esp_log_level_set(tag, level) — turn "button" down to WARN (v11), "*" for every tag, it
 *     can't go above what was built in (VERBOSE → still three lines, v12); menuconfig named once.
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { Explainer } from '../../components/Explainer';
import { highlightC } from '../../components/syntax';
import { C, FONT, hexA } from '../../theme/palette';
import { BIG_H, BIG_W, ViewStage } from '../gpio/parts';
import { after, CodePanel, fadeUp, GREEN, Monitor, mono, RED, YELLOW } from './parts';
import { FPS, LEVELS as L, LEVELS_CODE, LEVELSET as S, LOG_LEVELS, LOG_VERBOSE, LOG_WARN, QEMU_LABEL, sceneDur } from './timeline';

const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};

export const LEVEL_ROWS = [
  { macro: 'ESP_LOGE', letter: 'E', name: 'error', col: RED, what: 'something fails: that part can\'t carry on', ex: 'LED setup failed' },
  { macro: 'ESP_LOGW', letter: 'W', name: 'warning', col: YELLOW, what: 'unexpected, but the program coped', ex: 'press of 20 ms is too short, ignored' },
  { macro: 'ESP_LOGI', letter: 'I', name: 'info', col: GREEN, what: 'the normal events', ex: 'press of 200 ms: LED 1' },
  { macro: 'ESP_LOGD', letter: 'D', name: 'debug', col: C.cyan, what: 'detail for hunting down a problem', ex: 'button level: 0' },
  { macro: 'ESP_LOGV', letter: 'V', name: 'verbose', col: C.purple, what: 'every last detail', ex: 'loop pass 412' },
];

/** the five levels as a ladder; `shown(i)` 0..1, `cut` 0..1 draws the default line under I */
export const Ladder: React.FC<{ shown: (i: number) => number; cut?: number; cutLabel?: string; out?: (i: number) => number; compact?: boolean }> = ({ shown, cut = 0, cutLabel = 'default: Info', out, compact }) => {
  const size = compact ? 22 : 26;
  return (
    <div style={{ position: 'relative', display: 'grid', gap: compact ? 6 : 12 }}>
      {LEVEL_ROWS.map((r, i) => {
        const p = shown(i);
        const o = out ? out(i) : 0;
        return (
          <React.Fragment key={r.letter}>
            <div
              style={{
                ...fadeUp(p, 10),
                display: 'grid',
                gridTemplateColumns: compact ? '150px 50px 140px' : '190px 60px 170px 560px 1fr',
                alignItems: 'center',
                padding: compact ? '4px 14px' : '10px 18px',
                borderRadius: 12,
                border: `1px solid ${hexA(r.col, 0.45)}`,
                background: hexA(r.col, 0.07),
                opacity: p * (1 - 0.6 * o),
                fontSize: size,
              }}
            >
              <span style={{ fontFamily: FONT.mono }}>{highlightC(r.macro)}</span>
              <span style={{ ...mono(size + 4, r.col, { fontWeight: 800 }) }}>{r.letter}</span>
              <span style={{ color: r.col, fontWeight: 700 }}>{r.name}</span>
              {!compact && <span style={{ color: C.ink }}>{r.what}</span>}
              {!compact && <span style={{ ...mono(20, C.muted), whiteSpace: 'nowrap', overflow: 'hidden' }}>"{r.ex}"</span>}
            </div>
            {i === 2 && cut > 0 && (
              <div style={{ position: 'relative', height: 0 }}>
                <div style={{ position: 'absolute', left: 0, right: 0, top: compact ? -3 : -6, borderTop: `3px dashed ${hexA(C.amber, cut)}` }} />
                <div style={{ position: 'absolute', right: 12, top: compact ? 4 : 6, ...mono(compact ? 17 : 20, C.amber, { fontWeight: 700 }), opacity: cut }}>{cutLabel}</div>
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

// ── 4. levels ──────────────────────────────────────────────────────────────

const LadderView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0, padding: '40px 20px', display: 'grid', gap: 26, alignContent: 'start' }}>
    <div style={{ ...fadeUp(after(t, L.serious, 0.4), 8), fontSize: 30, color: C.ink }}>
      <b style={{ color: C.amber }}>level</b> = how serious a message is
    </div>
    <Ladder shown={(i) => Math.max(0.0001, after(t, L.rows[i], 0.4))} />
  </div>
);

const RunView: React.FC<{ t: number }> = ({ t }) => {
  const cut = after(t, L.info, 0.4);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '760px 1fr', gap: 30, padding: '20px 10px', alignItems: 'start' }}>
      <div style={{ display: 'grid', gap: 26 }}>
        <CodePanel t={t} label="app_main · all five" lines={LEVELS_CODE} width={760} size={20} lineHeight={1.6} live={-1} dim={t >= L.dont ? [3, 4] : []} />
        <div style={{ ...fadeUp(cut, 10) }}>
          <Ladder compact shown={() => 1} cut={cut} out={(i) => (i >= 3 ? after(t, L.dont, 0.4) : 0)} />
        </div>
      </div>
      <div style={{ display: 'grid', gap: 20 }}>
        <Monitor t={t} width={720} size={19} lines={LOG_LEVELS.map((text, i) => ({ text, at: L.flash + 0.6 + 0.35 * i }))} minRows={5} footnote={QEMU_LABEL} />
        <div style={{ ...fadeUp(after(t, L.three, 0.4), 10), fontSize: 30, color: C.ink }}>
          five calls → <b style={{ color: C.amber }}>three</b> lines
        </div>
        <div style={{ ...fadeUp(after(t, L.dont, 0.4), 10), fontSize: 26, color: C.ink, lineHeight: 1.5 }}>
          <span style={{ color: GREEN }}>E · W · I print</span>
          <br />
          <span style={{ color: RED }}>D · V don't</span>
        </div>
      </div>
    </div>
  );
};

export const Levels: React.FC = () => {
  const t = useT();
  return (
    <ViewStage
      t={t}
      frames={Math.round(sceneDur('levels') * FPS)}
      kicker="The five levels · ESP_LOGE … ESP_LOGV"
      accent="cyan"
      captions={L.captions}
      views={[
        { at: L.ladder, component: LadderView, label: 'one call per level', accent: C.cyan },
        { at: L.run, component: RunView, label: 'all five in a row', accent: GREEN, right: () => 'recorded in QEMU (ESP32 emulator)' },
      ]}
    />
  );
};
void BIG_W;
void BIG_H;

// ── 5. esp_log_level_set ───────────────────────────────────────────────────

const setCode = (level: string) => [`esp_log_level_set("button", ${level});`, ...LEVELS_CODE];

const DownView: React.FC<{ t: number }> = ({ t }) => {
  const d = S.down;
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '800px 1fr', gap: 36, padding: '6px 10px', alignItems: 'start' }}>
      <CodePanel t={t} label="app_main" lines={setCode('ESP_LOG_WARN')} width={800} size={20} lineHeight={1.5} live={0} liveSince={d.set} strong={['ESP_LOG_WARN']} dim={t >= d.gone ? [3, 4, 5] : []} />
      <div style={{ display: 'grid', gap: 18 }}>
        <Monitor t={t} width={660} size={19} lines={LOG_WARN.map((text, i) => ({ text, at: d.set + 0.5 + 0.3 * i }))} minRows={3} footnote={QEMU_LABEL} />
        <div style={{ ...fadeUp(after(t, d.gone, 0.4), 10), fontSize: 28, color: C.ink }}>
          the info line: <b style={{ color: RED }}>gone</b>
        </div>
        <div style={{ ...fadeUp(after(t, d.still, 0.4), 10), fontSize: 28, color: GREEN }}>✓ the error and the warning still print</div>
      </div>
    </div>
  );
};

const StarView: React.FC<{ t: number }> = ({ t }) => {
  const s = S.star;
  const tags = ['button', 'gpio', 'main_task', 'boot …'];
  return (
    <div style={{ position: 'absolute', inset: 0, padding: '40px 40px', display: 'grid', gap: 34, alignContent: 'start' }}>
      <div style={{ ...fadeUp(after(t, s.quiet, 0.4), 10), fontSize: 30, color: C.ink }}>
        quiet a part of the program that says too much: <span style={{ fontFamily: FONT.mono }}>{highlightC('esp_log_level_set("gpio", ESP_LOG_ERROR);')}</span>
      </div>
      <div style={{ ...fadeUp(after(t, s.star, 0.4), 10), ...mono(40, C.ink), whiteSpace: 'pre' }}>{highlightC('esp_log_level_set("*", ESP_LOG_WARN);', { strong: ['"*"'] })}</div>
      <div style={{ display: 'flex', gap: 18, ...fadeUp(after(t, s.every, 0.4), 10) }}>
        <span style={{ fontSize: 28, color: C.amber, fontWeight: 700, alignSelf: 'center' }}>"*" = every tag at once →</span>
        {tags.map((x) => (
          <span key={x} style={{ ...mono(26, C.cyan), padding: '8px 16px', borderRadius: 10, border: `1px solid ${hexA(C.cyan, 0.5)}`, background: hexA(C.cyan, 0.08) }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
};

const UpView: React.FC<{ t: number }> = ({ t }) => {
  const u = S.up;
  const built = after(t, u.builtIn, 0.4);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '800px 1fr', gap: 36, padding: '6px 10px', alignItems: 'start' }}>
      <div style={{ display: 'grid', gap: 18 }}>
        <CodePanel t={t} label="app_main" lines={setCode('ESP_LOG_VERBOSE')} width={800} size={20} lineHeight={1.5} live={0} liveSince={u.verbose} strong={['ESP_LOG_VERBOSE']} dim={built > 0.5 ? [4, 5] : []} />
        <div style={{ ...fadeUp(built, 10), fontSize: 25, color: C.ink, lineHeight: 1.45 }}>
          <b style={{ color: RED }}>D and V are left out</b> when the program is built
          <br />
          <span style={{ ...fadeUp(after(t, u.menuconfig, 0.4), 6), display: 'inline-block', color: C.muted }}>
            unless a setting in <b style={{ color: C.cyan }}>menuconfig</b> (the menu of project settings) lets them in
          </span>
        </div>
      </div>
      <div style={{ display: 'grid', gap: 18 }}>
        <Monitor t={t} width={660} size={19} lines={LOG_VERBOSE.map((text, i) => ({ text, at: u.verbose + 0.5 + 0.3 * i }))} minRows={3} footnote={QEMU_LABEL} />
        <div style={{ ...fadeUp(after(t, u.three, 0.4), 10), fontSize: 28, color: C.ink }}>
          VERBOSE → still <b style={{ color: C.amber }}>three</b> lines
        </div>
        <div style={{ ...fadeUp(built, 10) }}>
          <Ladder compact shown={() => 1} cut={1} cutLabel="built in: E · W · I" out={(i) => (i >= 3 ? 1 : 0)} />
        </div>
      </div>
    </div>
  );
};

export const LevelSet: React.FC = () => {
  const t = useT();
  return (
    <Explainer
      t={t}
      frames={Math.round(sceneDur('levelset') * FPS)}
      kicker="Turning a tag down · esp_log_level_set()"
      code={S.code}
      run={S.run}
      args={S.args.map((a, i) => ({ ...a, color: [C.amber, C.cyan][i] }))}
      captions={S.captions}
      views={[
        { at: S.views.down, component: DownView, active: [0, 1], label: 'button → warning', accent: C.amber, right: () => 'recorded in QEMU (ESP32 emulator)' },
        { at: S.views.star, component: StarView, active: [0], label: 'one tag, or every tag', accent: C.cyan },
        { at: S.views.up, component: UpView, active: [1], label: 'up is limited', accent: RED, right: () => 'recorded in QEMU (ESP32 emulator)' },
      ]}
    />
  );
};
