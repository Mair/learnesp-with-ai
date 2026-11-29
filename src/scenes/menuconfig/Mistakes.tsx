/**
 * 11 · MISTAKES PEOPLE MAKE
 *   hand   sdkconfig edited by hand (lab e2): CONFIG_LOG_DEFAULT_LEVEL=3 → 2, build: "Status: Finished
 *          successfully", and the line is 3 again; it follows the choice above it; DO NOT EDIT; use the menu
 *   typo   CONFIG_LED_GIPO → undeclared; did you mean 'CONFIG_LED_GPIO'? (lab k2)
 *   flash  saving isn't building: VS Code's Flash sends the last build (the old build's line, lab k0)
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C } from '../../theme/palette';
import { after, CodeLines, fadeUp, FileCard, GREEN, mono, Monitor, RED, Stage, Term, Verdict } from './parts';
import { FPS, HAND, MISTAKES as M, OLD_K0, sceneDur, TYPO } from './timeline';

export const Mistakes: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  return (
    <Stage
      t={t}
      frames={Math.round(sceneDur('mistakes') * FPS)}
      kicker="Mistakes people make"
      accent="magenta"
      views={[
        { at: M.views.hand, component: HandView, label: '1 · editing sdkconfig by hand', accent: RED, right: () => 'ESP-IDF v6.1 · lab' },
        { at: M.views.typo, component: TypoView, label: '2 · a typo in a CONFIG_ name', accent: RED, right: () => 'ESP-IDF v6.1 · lab' },
        { at: M.views.flash, component: FlashView, label: '3 · saving isn’t building', accent: RED },
      ]}
      captions={M.captions}
    />
  );
};

const HandView: React.FC<{ t: number }> = ({ t }) => {
  const edited = t >= M.change;
  const back = t >= M.back;
  const value = back ? HAND.after : edited ? HAND.edited : HAND.after;
  const lines = ['#', '# Log Level', '#', '…', '# default:', HAND.choice, '…', '# default:', value];
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36 }}>
      <div style={{ display: 'grid', gap: 16, alignContent: 'start' }}>
        <FileCard name="sdkconfig" accent={RED}>
          <CodeLines
            lines={['#', '# Automatically generated file. DO NOT EDIT.']}
            t={t}
            size={20}
            conf
            marks={[{ line: 1, at: M.edit, label: 'do not edit', color: RED }]}
          />
          <div style={{ height: 10 }} />
          <CodeLines
            lines={lines}
            t={t}
            size={22}
            conf
            strong={edited && !back ? [HAND.edited] : []}
            red={back ? [8] : []}
            marks={[
              ...(edited && !back ? [{ line: 8, at: M.change, label: 'edited by hand: 2' }] : []),
              ...(back ? [{ line: 8, at: M.back, label: 'put back: 3', color: RED }] : []),
              { line: 5, at: M.follows, label: 'the choice: Info', color: C.cyan },
            ]}
          />
        </FileCard>
        <div style={{ fontSize: 24, color: C.ink, ...fadeUp(after(t, M.follows)) }}>
          the number follows the choice above it: Info → 3
        </div>
      </div>
      <div style={{ display: 'grid', gap: 18, alignContent: 'start' }}>
        <Term t={t} title="idf.py build" lines={[{ at: M.build + 0.4, text: HAND.status, color: C.muted }]} size={22} minLines={2} />
        <Verdict ok={false} p={after(t, M.back)} size={24}>
          the build quietly put it back: no error, no warning
        </Verdict>
        <Verdict ok p={after(t, M.menu)} size={24}>
          change settings in the menu, not in the file
        </Verdict>
      </div>
    </div>
  );
};

const TypoView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0, display: 'grid', gap: 24, alignContent: 'start' }}>
    <FileCard name="main/main.c" p={after(t, M.write)} accent={RED}>
      <CodeLines lines={['#define LED    CONFIG_LED_GIPO']} t={t} size={30} red={[0]} />
    </FileCard>
    <Term t={t} title="idf.py build" lines={TYPO.map((text, i) => ({ text, at: M.stops + i * 0.1, color: i === 0 ? RED : C.ink }))} size={21} minLines={3} />
    <FileCard name="the fix" p={after(t, M.mean)} accent={GREEN}>
      <CodeLines lines={['#define LED    CONFIG_LED_GPIO']} t={t} size={30} green={[0]} />
    </FileCard>
  </div>
);

const Step: React.FC<{ p: number; label: string; color: string; sub?: string }> = ({ p, label, color, sub }) => (
  <div style={{ ...fadeUp(p), textAlign: 'center' }}>
    <div style={{ padding: '16px 26px', borderRadius: 14, border: `2px solid ${color}`, ...mono(28, color, { fontWeight: 800 }) }}>{label}</div>
    {sub && <div style={{ fontSize: 20, color: C.muted, marginTop: 8 }}>{sub}</div>}
  </div>
);

const FlashView: React.FC<{ t: number }> = ({ t }) => {
  const wrong = after(t, M.sends);
  const right = after(t, M.first);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gap: 70, alignContent: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30, ...fadeUp(after(t, M.saving)) }}>
        <Step p={1} label="s  save" color={C.amber} sub="sdkconfig changed" />
        <div style={{ fontSize: 40, color: RED, opacity: wrong }}>→</div>
        <Step p={wrong} label="Flash" color={RED} sub="sends the last build" />
        <div style={{ opacity: wrong, flex: 1 }}>
          <Monitor t={t} lines={[{ at: M.sends + 0.5, text: OLD_K0 }]} size={20} minLines={1} label="the board · still the old build · recorded in QEMU" />
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30, ...fadeUp(right) }}>
        <Step p={1} label="s  save" color={C.amber} />
        <div style={{ fontSize: 40, color: GREEN }}>→</div>
        <Step p={right} label="Build" color={GREEN} />
        <div style={{ fontSize: 40, color: GREEN }}>→</div>
        <Step p={after(t, M.then)} label="Flash" color={GREEN} />
        <div style={{ flex: 1 }}>
          <Verdict ok p={after(t, M.then)} size={24}>
            the new setting reaches the board
          </Verdict>
        </div>
      </div>
    </div>
  );
};
