/**
 * 6 · THE FLASH SIZE — the warning left (lab p0/w): the chip has 4096k, the project says 2048k; a new
 * project assumes 2 MB (chips-and-boards); Serial flasher config → Flash size → 4 MB (lab/screens:
 * flasher, flashsize, flash4); the run (lab f): no warning, SPI Flash Size : 4MB.
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C, FONT, hexA } from '../../theme/palette';
import { after, fadeUp, GREEN, MenuWalk, mono, Monitor, Stage, Verdict } from './parts';
import { APP_F, AROUND_P0, BOOT_SIZE_F, BOOT_SIZE_P0, FLASH as F, FPS, sceneDur } from './timeline';

export const Flash: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  return (
    <Stage
      t={t}
      frames={Math.round(sceneDur('flash') * FPS)}
      kicker="A setting you’ve met · the flash size"
      accent="magenta"
      views={[
        { at: F.views.warn, component: WarnView, label: 'the warning that’s left', accent: '#ffe36e', right: () => 'recorded in QEMU' },
        { at: F.views.menu, component: MenuView, label: 'idf.py menuconfig', accent: C.amber, right: () => 'esp-idf-kconfig 3.12 · drawn from the real screen' },
        { at: F.views.run, component: RunView, label: 'save, build, run', accent: GREEN, right: () => 'recorded in QEMU (ESP32 emulator)' },
      ]}
      captions={F.captions}
    />
  );
};

const Hl: React.FC<{ children: React.ReactNode; p: number; color: string }> = ({ children, p, color }) => (
  <span style={{ background: hexA(color, 0.25 * p), boxShadow: p > 0 ? `0 0 0 2px ${hexA(color, p)}` : undefined, borderRadius: 4 }}>{children}</span>
);

const WarnView: React.FC<{ t: number }> = ({ t }) => {
  const chip = after(t, F.more);
  const proj = after(t, F.says);
  return (
    <div style={{ position: 'absolute', inset: 0, paddingTop: 60 }}>
      <div style={{ fontFamily: FONT.mono, fontSize: 34, lineHeight: 1.5, color: '#ffe36e', ...fadeUp(after(t, F.views.warn)) }}>
        W (1504) spi_flash: Detected size(<Hl p={chip} color={C.magenta}>4096k</Hl>) larger than the size in the binary image header(<Hl p={proj} color={C.amber}>2048k</Hl>). Using the size in the binary image header.
      </div>
      <div style={{ display: 'flex', gap: 60, marginTop: 60 }}>
        <div style={{ ...fadeUp(chip), fontSize: 32, color: C.ink }}>
          <b style={mono(40, C.magenta)}>4096k = 4 MB</b>
          <div style={{ fontSize: 26, color: C.muted }}>the flash the chip really has</div>
        </div>
        <div style={{ ...fadeUp(proj), fontSize: 32, color: C.ink }}>
          <b style={mono(40, C.amber)}>2048k = 2 MB</b>
          <div style={{ fontSize: 26, color: C.muted }}>what the project says it has</div>
        </div>
      </div>
      <div style={{ marginTop: 40, display: 'grid', gap: 14, width: 1200 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, ...fadeUp(chip) }}>
          <span style={{ ...mono(22, C.muted), width: 150 }}>the chip</span>
          <div style={{ height: 40, width: 1000, borderRadius: 8, background: hexA(C.magenta, 0.3), border: `2px solid ${C.magenta}` }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, ...fadeUp(proj) }}>
          <span style={{ ...mono(22, C.muted), width: 150 }}>the project</span>
          <div style={{ height: 40, width: 500, borderRadius: 8, background: hexA(C.amber, 0.3), border: `2px solid ${C.amber}` }} />
          <span style={{ fontSize: 22, color: C.muted }}>half of it unused</span>
        </div>
      </div>
      <div style={{ marginTop: 30, fontSize: 24, color: C.muted, ...fadeUp(after(t, F.seen)) }}>you’ve met it before: a new project assumes 2 MB (chips and boards)</div>
    </div>
  );
};

const MenuView: React.FC<{ t: number }> = ({ t }) => {
  const steps = [
    { at: 0, screen: 'top0', sel: 0 },
    { at: F.serial, screen: 'top0', sel: 5 },
    { at: F.serial + 0.6, screen: 'flasher', sel: 1 },
    { at: F.size, screen: 'flasher', sel: 5 },
    { at: F.pick, screen: 'flashsize', sel: 2 },
    { at: F.four, screen: 'flashsize', sel: 3 },
    { at: F.four + 0.7, screen: 'flasher4', sel: 5 },
  ];
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <MenuWalk t={t} steps={steps} width={1240} height={600} size={23} rowMark={{ row: 5, p: t >= F.setting && t < F.pick ? after(t, F.size) : 0 }} />
      <div style={{ position: 'absolute', left: 1270, top: 30, width: 370, display: 'grid', gap: 22 }}>
        <div style={{ fontSize: 24, color: C.ink, ...fadeUp(after(t, F.two)) }}>
          a new project: <b style={mono(26, C.amber)}>2 MB</b>, whatever the board has
        </div>
        <div style={{ ...mono(24, C.cyan, { fontWeight: 700 }), ...fadeUp(after(t, F.serial)) }}>Serial flasher config → Flash size</div>
        <div style={{ fontSize: 24, color: C.ink, ...fadeUp(after(t, F.esptool)) }}>
          your board: the size <b style={mono(22, C.cyan)}>python -m esptool flash-id</b> found (chips and boards)
        </div>
        <div style={{ fontSize: 24, color: C.ink, ...fadeUp(after(t, F.qemu)) }}>
          QEMU, the emulator these runs come from: <b style={mono(26, C.magenta)}>4 MB</b>
        </div>
      </div>
    </div>
  );
};

const RunView: React.FC<{ t: number }> = ({ t }) => {
  const t0 = F.views.run + 0.6;
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
      <div>
        <div style={{ ...mono(22, C.muted, { fontWeight: 700 }), marginBottom: 8 }}>before · 2 MB</div>
        <Monitor
          t={t}
          size={17}
          minLines={9}
          lines={[{ at: F.views.run, text: BOOT_SIZE_P0 }, { at: F.views.run, text: '▸ … the rest of the start-up lines' }, ...AROUND_P0.map((text) => ({ at: F.views.run, text }))]}
          label="monitor · Flash size 2 MB"
        />
      </div>
      <div>
        <div style={{ ...mono(22, GREEN, { fontWeight: 700 }), marginBottom: 8 }}>now · 4 MB</div>
        <Monitor t={t} size={17} minLines={9} lines={[{ at: t0, text: BOOT_SIZE_F }, { at: t0 + 0.1, text: '▸ … the rest of the start-up lines' }, ...APP_F.map((text, i) => ({ at: t0 + 0.3 + 0.08 * i, text }))]} label="monitor · Flash size 4 MB" />
        <div style={{ display: 'grid', gap: 14, marginTop: 24 }}>
          <Verdict ok p={after(t, F.gone)} size={24}>
            no warning
          </Verdict>
          <Verdict ok p={after(t, F.fourMb)} size={24}>
            <span style={mono(22, C.ink)}>SPI Flash Size : 4MB</span>
          </Verdict>
        </div>
      </div>
    </div>
  );
};
