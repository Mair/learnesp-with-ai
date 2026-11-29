/**
 * 10 · SDKCONFIG.DEFAULTS — sdkconfig belongs to one copy (delete it → every setting back at its default);
 * sdkconfig.defaults beside it; idf.py save-defconfig writes only what you changed (lab d, the real file);
 * a fresh copy starts from it (lab z: SPI Flash Size : 4MB, long press 1.0 s in); keep it in git.
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C } from '../../theme/palette';
import { after, CodeLines, fadeUp, FileCard, GREEN, mono, Monitor, RED, Stage, Term, Tree, Verdict } from './parts';
import { DEFAULTS, DEFAULTS_CUES as D, FPS, HOLD, LONG_Z, sceneDur } from './timeline';

export const Defaults: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  return (
    <Stage
      t={t}
      frames={Math.round(sceneDur('defaults') * FPS)}
      kicker="Settings to keep · sdkconfig.defaults"
      accent="cyan"
      views={[
        { at: D.views.lose, component: LoseView, label: 'sdkconfig belongs to one copy', accent: RED },
        { at: D.views.file, component: FileView, label: 'a second, short file', accent: C.amber },
        { at: D.views.save, component: SaveView, label: 'idf.py save-defconfig', accent: C.amber, right: () => 'ESP-IDF v6.1 · lab' },
        { at: D.views.fresh, component: FreshView, label: 'a fresh copy', accent: GREEN, right: () => 'recorded in QEMU' },
      ]}
      captions={D.captions}
    />
  );
};

const LoseView: React.FC<{ t: number }> = ({ t }) => {
  const del = after(t, D.del);
  const fresh = after(t, D.defaultAll);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, paddingTop: 30 }}>
      <div>
        <Tree
          t={t}
          size={28}
          rows={[
            { d: 0, name: 'button_project', dir: true },
            { d: 1, name: 'main', dir: true },
            { d: 1, name: 'CMakeLists.txt' },
            { d: 1, name: 'sdkconfig', lit: D.live, color: del > 0.5 ? RED : C.amber, note: del > 0.5 ? 'deleted' : 'your settings', noteAt: D.live },
          ]}
        />
        <div style={{ marginTop: 30, ...fadeUp(after(t, D.live)) }}>
          <FileCard name="sdkconfig · in this copy" accent={C.amber} style={{ opacity: 1 - 0.7 * del }}>
            <CodeLines lines={['CONFIG_ESPTOOLPY_FLASHSIZE_4MB=y', 'CONFIG_BUTTON_LONG_PRESS_TIME_MS=1000']} t={t} size={22} conf struck={del > 0.5 ? [0, 1] : []} />
          </FileCard>
        </div>
      </div>
      <div style={{ paddingTop: 140, ...fadeUp(fresh) }}>
        <FileCard name="sdkconfig · made by the next build" accent={RED}>
          <CodeLines lines={['# default:', 'CONFIG_ESPTOOLPY_FLASHSIZE_2MB=y', '# default:', 'CONFIG_BUTTON_LONG_PRESS_TIME_MS=1500']} t={t} size={22} conf />
        </FileCard>
        <div style={{ marginTop: 20 }}>
          <Verdict ok={false} p={fresh} size={24}>
            every setting back at its default
          </Verdict>
        </div>
      </div>
    </div>
  );
};

const FileView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0, paddingTop: 30 }}>
    <Tree
      t={t}
      size={30}
      rows={[
        { d: 0, name: 'button_project', dir: true },
        { d: 1, name: 'main', dir: true },
        { d: 1, name: 'CMakeLists.txt' },
        { d: 1, name: 'sdkconfig', note: 'every setting, this copy' },
        { d: 1, name: 'sdkconfig.defaults', at: D.second, lit: D.second, color: C.amber, note: 'what every copy starts with', noteAt: D.second },
      ]}
    />
    <div style={{ marginTop: 40, fontSize: 28, color: C.ink, ...fadeUp(after(t, D.start)) }}>
      a short file: only the settings you want every copy to start with
    </div>
  </div>
);

const SaveView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0, display: 'grid', gap: 24, alignContent: 'start' }}>
    <Term
      t={t}
      title="ESP-IDF terminal · button_project"
      command="idf.py save-defconfig"
      commandAt={D.run}
      size={22}
      minLines={3}
      lines={[
        { at: D.run + 1.0, text: 'Executing action: save-defconfig' },
        { at: D.run + 1.2, text: 'Running ninja in directory …/button_project/build' },
        { at: D.run + 1.4, text: 'Executing "ninja save-defconfig"...' },
      ]}
    />
    <FileCard name="sdkconfig.defaults · the file it wrote" p={after(t, D.only)} accent={C.amber}>
      <CodeLines
        lines={DEFAULTS}
        t={t}
        size={21}
        conf
        marks={[
          { line: 3, at: D.flash, label: 'the flash size' },
          { line: 4, at: D.long, label: 'the long press time' },
        ]}
      />
    </FileCard>
    <div style={{ fontSize: 24, color: C.ink, ...fadeUp(after(t, D.only)) }}>only the settings you changed</div>
  </div>
);

const FreshView: React.FC<{ t: number }> = ({ t }) => {
  const t0 = D.four - 0.3;
  const delay = LONG_Z.ms - LONG_Z.start - HOLD.from;
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30, alignContent: 'start' }}>
      <div style={{ display: 'grid', gap: 16, alignContent: 'start' }}>
        <div style={{ fontSize: 26, color: C.ink, ...fadeUp(after(t, D.noSdk)) }}>
          no <b style={mono(26, C.cyan)}>sdkconfig</b> → the build starts from <b style={mono(26, C.amber)}>sdkconfig.defaults</b>
        </div>
        <FileCard name="sdkconfig · the new one" p={after(t, D.noSdk + 0.5)} accent={GREEN}>
          <CodeLines lines={['CONFIG_ESPTOOLPY_FLASHSIZE_4MB=y', '…', 'CONFIG_BUTTON_LONG_PRESS_TIME_MS=1000']} t={t} size={21} conf />
        </FileCard>
        <div style={{ marginTop: 20 }}>
          <Verdict ok p={after(t, D.git)} size={24}>
            keep sdkconfig.defaults in git, with your code
          </Verdict>
        </div>
      </div>
      <div style={{ display: 'grid', gap: 16, alignContent: 'start' }}>
        <Monitor t={t} lines={[{ at: t0, text: LONG_Z.size }, { at: t0 + 0.1, text: '▸ …' }, { at: D.one, text: LONG_Z.line }]} size={18} minLines={3} label="monitor · a fresh copy · recorded in QEMU · presses simulated" />
        <Verdict ok p={after(t, D.four)} size={24}>
          4 MB of flash
        </Verdict>
        <Verdict ok p={after(t, D.one)} size={24}>
          long press {(delay / 1000).toFixed(1)} s into the hold
        </Verdict>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 520, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30, ...fadeUp(after(t, D.noSdk)) }}>
        <Box color={C.amber} title="sdkconfig.defaults" sub="in git, with your code" />
        <span style={{ fontSize: 44, color: C.muted }}>→</span>
        <Box color={C.magenta} title="idf.py build" sub="no sdkconfig there" />
        <span style={{ fontSize: 44, color: C.muted }}>→</span>
        <Box color={C.cyan} title="sdkconfig" sub="this copy: every setting" />
      </div>
    </div>
  );
};

const Box: React.FC<{ color: string; title: string; sub: string }> = ({ color, title, sub }) => (
  <div style={{ textAlign: 'center', padding: '18px 28px', borderRadius: 16, border: `2px solid ${color}` }}>
    <div style={mono(30, color, { fontWeight: 800 })}>{title}</div>
    <div style={{ fontSize: 22, color: C.muted, marginTop: 6 }}>{sub}</div>
  </div>
);
