/**
 * 5 · WHAT SAVING DOES — sdkconfig, CONFIG_ names, the `# default:` mark, CONFIG_FREERTOS_HZ; the build
 * makes sdkconfig.h; the run with Warning (lab w vs p0); esp_log_level_set can't silence start-up (lab s).
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C, FONT } from '../../theme/palette';
import { after, CodeLines, fadeUp, FileCard, GREEN, mono, Monitor, Pill, RED, Stage, Tree, Verdict } from './parts';
import { APP_P0, FPS, SDK_HEAD, SDK_HZ, SDK_LINES, SDK_LOG, SDKCONFIG as S, SDKH, sceneDur, STARTUP, STARTUP_S, TAIL_S, WARN_P0, WARN_W } from './timeline';

export const Sdkconfig: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  return (
    <Stage
      t={t}
      frames={Math.round(sceneDur('sdkconfig') * FPS)}
      kicker="What saving does · sdkconfig"
      accent="cyan"
      views={[
        { at: S.views.file, component: FileView, label: 'sdkconfig · every setting in the project', accent: C.cyan },
        { at: S.views.h, component: HView, label: 'the build · sdkconfig.h', accent: C.magenta },
        { at: S.views.run, component: RunView, label: 'the run · Info vs Warning', accent: GREEN, right: () => 'recorded in QEMU (ESP32 emulator) · presses simulated' },
        { at: S.views.radio, component: RadioView, label: 'esp_log_level_set("*", ESP_LOG_WARN) first in app_main', accent: RED, right: () => 'recorded in QEMU' },
      ]}
      captions={S.captions}
    />
  );
};

const FileView: React.FC<{ t: number }> = ({ t }) => {
  const defIdx = SDK_LOG.map((l, i) => (l === '# default:' ? i : -1)).filter((i) => i >= 0);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 620 }}>
        <Tree
          t={t}
          size={24}
          rows={[
            { d: 0, name: 'button_project', dir: true },
            { d: 1, name: 'main', dir: true },
            { d: 1, name: 'managed_components', dir: true },
            { d: 1, name: 'CMakeLists.txt' },
            { d: 1, name: 'dependencies.lock' },
            { d: 1, name: 'sdkconfig', lit: S.file, color: C.amber, note: 'every setting', noteAt: S.every },
          ]}
        />
        <div style={{ marginTop: 22 }}>
          <FileCard name="sdkconfig · the first lines" p={after(t, S.file + 0.3)}>
            <CodeLines lines={SDK_HEAD} t={t} size={14} conf />
          </FileCard>
        </div>
        <div style={{ marginTop: 16, ...fadeUp(after(t, S.thousand)) }}>
          <Pill color={C.cyan} size={24}>
            {SDK_LINES.toLocaleString('en-US')} lines
          </Pill>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 650, top: 0, width: 990 }}>
        <FileCard name="sdkconfig · the Log Level part, after saving" p={after(t, S.config)}>
          <CodeLines
            lines={SDK_LOG}
            t={t}
            size={21}
            conf
            strong={['CONFIG_LOG_DEFAULT_LEVEL_WARN=y']}
            marks={[
              { line: 5, at: S.yes, label: 'your pick: y = yes' },
              ...defIdx.map((i) => ({ line: i, at: S.defaultLine, label: 'still its default', color: C.muted })),
              { line: 5, at: S.changed, label: 'you changed it: no # default: line', color: GREEN },
            ]}
          />
        </FileCard>
        <div style={{ marginTop: 12, fontSize: 24, color: C.ink, ...fadeUp(after(t, S.config)) }}>
          every setting has a name that starts with <b style={mono(24, C.cyan)}>CONFIG_</b>
        </div>
        <div style={{ marginTop: 18 }}>
          <FileCard name="sdkconfig · further down" p={after(t, S.hundred)}>
            <CodeLines lines={SDK_HZ} t={t} size={21} conf strong={['CONFIG_FREERTOS_HZ=100']} marks={[{ line: 1, at: S.hz, label: '100 ticks a second (the GPIO video): 1 tick = 10 ms' }]} />
          </FileCard>
        </div>
      </div>
    </div>
  );
};

const HView: React.FC<{ t: number }> = ({ t }) => {
  const b = after(t, S.build);
  const h = after(t, S.header);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 20, top: 120, ...fadeUp(b) }}>
        <div style={{ padding: '22px 30px', borderRadius: 16, border: `2px solid ${C.cyan}`, ...mono(34, C.cyan, { fontWeight: 800 }) }}>sdkconfig</div>
      </div>
      <div style={{ position: 'absolute', left: 300, top: 120, textAlign: 'center', ...fadeUp(b) }}>
        <div style={{ ...mono(26, C.magenta, { fontWeight: 800 }) }}>idf.py build</div>
        <div style={{ fontSize: 50, color: C.magenta }}>⟶</div>
      </div>
      <div style={{ position: 'absolute', left: 560, top: 30, width: 1060 }}>
        <FileCard name="build/config/sdkconfig.h · a header, made by the build" p={h} accent={C.magenta}>
          <CodeLines lines={SDKH} t={t} size={22} commentLines={[0, 1, 2, 3]} strong={['CONFIG_LOG_DEFAULT_LEVEL 2']} marks={[{ line: 8, at: S.define, label: 'one #define per setting · Warning = level 2' }]} />
        </FileCard>
        <div style={{ marginTop: 18, fontSize: 26, color: C.ink, ...fadeUp(after(t, S.define)) }}>
          <b style={mono(26, C.cyan)}>#define</b> gives a name to a value
        </div>
        <div style={{ marginTop: 10, fontSize: 26, color: C.ink, ...fadeUp(after(t, S.code)) }}>
          and your code can use the name, like <b style={mono(26, C.amber)}>CONFIG_LOG_DEFAULT_LEVEL</b>
        </div>
      </div>
    </div>
  );
};

const BOOT_FOLD = '▸ 31 boot lines: the chip’s ROM, then the bootloader, which starts your program (it has its own log setting)';

const RunView: React.FC<{ t: number }> = ({ t }) => {
  const t0 = S.flash;
  const info = [{ at: t0, text: BOOT_FOLD }, ...STARTUP.map((text, i) => ({ at: t0 + 0.05 * i, text })), { at: t0 + 1.1, text: WARN_P0 }, ...APP_P0.map((text, i) => ({ at: t0 + 1.2 + 0.06 * i, text }))];
  const warn = [
    { at: S.monitor, text: BOOT_FOLD },
    { at: S.monitor + 0.3, text: WARN_W },
  ];
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
      <div style={fadeUp(after(t, t0))}>
        <div style={{ ...mono(22, C.muted, { fontWeight: 700 }), marginBottom: 8 }}>before · Info</div>
        <Monitor t={t} lines={info} size={12} minLines={34} label="monitor · Default log verbosity: Info" />
      </div>
      <div style={fadeUp(after(t, S.monitor))}>
        <div style={{ ...mono(22, C.amber, { fontWeight: 700 }), marginBottom: 8 }}>now · Warning</div>
        <Monitor t={t} lines={warn} size={14} minLines={4} label="monitor · Default log verbosity: Warning" />
        <div style={{ display: 'grid', gap: 14, marginTop: 24 }}>
          <Verdict ok p={after(t, S.gone)} size={22}>
            the program’s start-up lines: gone
          </Verdict>
          <Verdict ok={false} p={after(t, S.presses)} size={22}>
            your presses: gone too (they’re info lines)
          </Verdict>
          <div style={{ fontSize: 22, color: C.ink, paddingLeft: 10, ...fadeUp(after(t, S.warning)) }}>
            only one line left: a <b style={{ color: '#ffe36e' }}>warning</b>
          </div>
        </div>
      </div>
    </div>
  );
};

const RadioView: React.FC<{ t: number }> = ({ t }) => {
  const t0 = S.views.radio + 0.3;
  const lines = [{ at: t0, text: BOOT_FOLD }, ...STARTUP_S.map((text, i) => ({ at: t0 + 0.04 * i, text })), ...TAIL_S.map((text, i) => ({ at: t0 + 1.0 + 0.08 * i, text }))];
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '1fr 640px', gap: 30 }}>
      <Monitor t={t} lines={lines} size={13} minLines={26} label="monitor · esp_log_level_set(&quot;*&quot;, ESP_LOG_WARN) as the first line of app_main" />
      <div style={{ display: 'grid', gap: 20, alignContent: 'start', paddingTop: 20 }}>
        <div style={{ fontFamily: FONT.mono, fontSize: 22, color: C.ink, ...fadeUp(after(t, S.views.radio)) }}>
          <span style={{ color: C.cyan }}>esp_log_level_set</span>(<span style={{ color: '#d9c8a9' }}>"*"</span>, <span style={{ color: '#82aaff' }}>ESP_LOG_WARN</span>);
        </div>
        <Verdict ok={false} p={after(t, S.first)} size={22}>
          it starts once app_main runs: “Calling app_main()”
        </Verdict>
        <Verdict ok={false} p={after(t, S.after)} size={22}>
          the start-up lines have already printed
        </Verdict>
        <div style={{ fontSize: 22, color: C.muted, ...fadeUp(after(t, S.after + 0.6)) }}>the setting is built in, so it counts from the first line</div>
        <div style={{ marginTop: 20, ...fadeUp(after(t, S.back)) }}>
          <Pill color={GREEN} size={24}>
            Default log verbosity → Info (for now)
          </Pill>
        </div>
      </div>
    </div>
  );
};
