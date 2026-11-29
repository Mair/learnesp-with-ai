/**
 * 7 · YOUR OWN SETTINGS — main/Kconfig.projbuild (lab), line by line.
 *   file   the file in main/ (tree)
 *   menu   menu … endmenu → "Button project  --->" at the top level (lab/screens/top.txt)
 *   name   config LED_GPIO → CONFIG_LED_GPIO=2 in sdkconfig → #define CONFIG_LED_GPIO 2 in sdkconfig.h
 *   row    int + prompt → the row "(2) LED GPIO number (default value)"; range → the input box's
 *          "Range: from 0 to 33"; default → (2)
 *   help   ? on the setting: Symbol information (lab/screens/infoled.txt); the button's block, default 18
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C, FONT } from '../../theme/palette';
import { after, CodeLines, fadeUp, FileCard, KconfigLines, Menu, MenuDialog, MenuWalk, MC, mono, Split, Tree } from './parts';
import { FPS, KCONFIG, KLINE as K, MENU_TITLE, OWN as O, sceneDur } from './timeline';

export const Own: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const kmarks = [
    { line: K.menu, at: O.menu, label: 'a menu' },
    { line: K.end, at: O.menu, label: 'its end' },
    { line: K.config, at: O.config, label: 'one setting: its name' },
    { line: K.int, at: O.int, label: 'a whole number · what the menu shows' },
    { line: K.range, at: O.range, label: 'only 0 … 33' },
    { line: K.def, at: O.def, label: 'until someone changes it' },
    { line: K.help, at: O.help, label: 'the text behind ?' },
    { line: K.button, at: O.button, label: 'the button: the same kind of block' },
    { line: K.button + 3, at: O.eighteen, label: 'default 18' },
  ];
  return (
    <Split
      t={t}
      frames={Math.round(sceneDur('own') * FPS)}
      kicker="Your own settings · Kconfig.projbuild"
      accent="amber"
      codeIn={O.called - 0.2}
      codeLabel="main/Kconfig.projbuild"
      code={<KconfigLines lines={KCONFIG} t={t} size={21} helpLines={[K.helpText, K.helpText + 7]} marks={kmarks} strong={t >= O.config && t < O.int ? ['LED_GPIO'] : []} />}
      views={[
        { at: O.views.file, component: FileView, label: 'one file in the main folder', accent: C.amber },
        { at: O.views.menu, component: MenuView, label: 'what it makes · the top level', accent: C.amber, right: () => 'drawn from the real screen' },
        { at: O.views.name, component: NameView, label: 'config LED_GPIO → CONFIG_LED_GPIO', accent: C.cyan },
        { at: O.views.row, component: RowView, label: 'what the menu shows', accent: C.amber, right: () => 'drawn from the real screen' },
        { at: O.views.help, component: HelpView, label: '? on a setting', accent: C.amber, right: () => 'drawn from the real screen' },
      ]}
      captions={O.captions}
    />
  );
};

const FileView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0, paddingTop: 30 }}>
    <Tree
      t={t}
      size={28}
      rows={[
        { d: 0, name: 'button_project', dir: true },
        { d: 1, name: 'main', dir: true, lit: O.main, unlit: O.called },
        { d: 2, name: 'CMakeLists.txt' },
        { d: 2, name: 'idf_component.yml' },
        { d: 2, name: 'main.c' },
        { d: 2, name: 'Kconfig.projbuild', at: O.file, lit: O.called, color: C.amber, note: 'new: your own settings', noteAt: O.called },
        { d: 1, name: 'sdkconfig' },
      ]}
    />
    <div style={{ marginTop: 40, fontSize: 28, color: C.ink, ...fadeUp(after(t, O.called)) }}>
      it adds settings of your own to the same menu
    </div>
  </div>
);

const MenuView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0 }}>
    <MenuWalk t={t} steps={[{ at: 0, screen: 'top', sel: 7 }]} width={RWIDTH} height={560} size={20} rowMark={{ row: 7, p: after(t, O.project) }} />
    <div style={{ marginTop: 18, fontSize: 26, color: C.ink, ...fadeUp(after(t, O.top)) }}>
      <b style={mono(26, C.amber)}>Button project</b>: a menu of its own, at the top level
    </div>
  </div>
);
const RWIDTH = 900;

const Chip: React.FC<{ p: number; title: string; children: React.ReactNode; accent: string }> = ({ p, title, children, accent }) => (
  <div style={fadeUp(p)}>
    <div style={{ ...mono(18, C.muted, { letterSpacing: '.1em', textTransform: 'uppercase' }), marginBottom: 6 }}>{title}</div>
    <FileCard name="" accent={accent}>
      {children}
    </FileCard>
  </div>
);

const NameView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0, display: 'grid', gap: 18, alignContent: 'start', paddingTop: 10 }}>
    <Chip p={after(t, O.config)} title="main/Kconfig.projbuild" accent={C.amber}>
      <KconfigLines lines={['    config LED_GPIO']} t={t} size={28} strong={['LED_GPIO']} />
    </Chip>
    <div style={{ fontSize: 30, color: C.muted, paddingLeft: 30, ...fadeUp(after(t, O.name)) }}>↓ its name, with CONFIG_ in front</div>
    <Chip p={after(t, O.name)} title="sdkconfig" accent={C.cyan}>
      <CodeLines lines={['# default:', 'CONFIG_LED_GPIO=2']} t={t} size={28} conf strong={['CONFIG_LED_GPIO']} />
    </Chip>
    <Chip p={after(t, O.becomes)} title="sdkconfig.h · what your code uses" accent={C.magenta}>
      <CodeLines lines={['#define CONFIG_LED_GPIO 2']} t={t} size={28} strong={['CONFIG_LED_GPIO']} />
    </Chip>
  </div>
);

const RowView: React.FC<{ t: number }> = ({ t }) => {
  const box = after(t, O.range) * (1 - after(t, O.def + 0.2));
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <MenuWalk
        t={t}
        steps={[{ at: 0, screen: 'proj', sel: 1 }]}
        width={RWIDTH}
        height={420}
        size={22}
        rowMark={{ row: 1, p: after(t, O.shows) * (1 - box) }}
        dim={box}
        dialog={
          <MenuDialog p={box} width={720} size={22} top={150}>
            <div style={{ textAlign: 'center', fontWeight: 800, marginBottom: 14 }}>LED GPIO number (int)</div>
            <div>Range: from 0 to 33</div>
            <div style={{ marginTop: 8, padding: '8px 14px', background: MC.list, borderLeft: `3px solid ${MC.sel}`, borderBottom: `2px solid ${MC.sel}` }}>2</div>
          </MenuDialog>
        }
      />
      <div style={{ marginTop: 22, display: 'grid', gap: 12 }}>
        <div style={{ fontSize: 24, color: C.ink, ...fadeUp(after(t, O.whole)) }}>
          <b style={mono(24, C.amber)}>int</b> = a whole number · <b style={mono(24, '#d9c8a9')}>"LED GPIO number"</b> = what the menu shows
        </div>
        <div style={{ fontSize: 24, color: C.ink, ...fadeUp(after(t, O.inputs)) }}>
          <b style={mono(24, C.amber)}>range 0 33</b>: GPIO 34–39 can only be inputs (and have no pull-up)
        </div>
        <div style={{ fontSize: 24, color: C.ink, ...fadeUp(after(t, O.def)) }}>
          <b style={mono(24, C.amber)}>default 2</b> → <span style={{ fontFamily: FONT.mono }}>(2) … (default value)</span> until someone changes it
        </div>
      </div>
    </div>
  );
};

const INFO_ROWS = ['', '  Name: LED_GPIO', '  Prompt: LED GPIO number', '  Type: int', "  Value: '2'", '', '  Help:', '', '    The GPIO pin your LED is wired to.', '', '  Default:', '    - 2'];

const HelpView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0 }}>
    <div style={fadeUp(after(t, O.question))}>
      <Menu path="Symbol information" rows={INFO_ROWS} sel={-10} width={RWIDTH} height={540} size={21} title={MENU_TITLE} footer={[['←', 'Return'], ['/', 'Search'], ['c', 'Copy']]} rowMark={{ row: 8, p: after(t, O.question + 0.5) }} />
    </div>
    <div style={{ marginTop: 18, fontSize: 24, color: C.ink, ...fadeUp(after(t, O.button)) }}>
      the button: the same kind of block, <b style={mono(24, C.amber)}>default 18</b>
    </div>
  </div>
);
