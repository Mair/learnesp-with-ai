/**
 * Chips and boards (Setup 5): the animated explainer scenes (Scenes.tsx) and the recorded take
 * (capture/takes/chips-and-boards.ts) in two stretches: the datasheets on espressif.com, and
 * esptool in VS Code. Picture and soundtrack are both driven by ./timeline.ts.
 */
import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScreenCapture, type Box, type Callout, type Shot, type Spot } from '../../components/ScreenCapture';
import { ChipsScenes } from './Scenes';
import { box, CHIPS_FRAMES, EX, FPS, sceneStart, TAKE_PARTS, TAKE_SIZE, TAKE_SRC, takeTime, whenTake } from './timeline';

export { CHIPS_FRAMES };

const S = (from: number, to: number, id: string): Spot => ({ from, to, box: box(id) });
const C_ = (from: number, to: number, b: Box, text: string, side: Callout['side'] = 'right'): Callout => ({ from, to, box: b, text, side });

// ── take part 1: where the datasheets are ──────────────────────────────────

const web = {
  shots: [
    { at: 0, box: null },
    { at: EX.hw - 0.5, box: box('hw'), pad: 4, maxZoom: 2 },
    { at: whenTake('socs-click') + 0.2, box: null, move: 0.6 },
    { at: EX.s3Table - 0.4, box: box('s3-table'), pad: 1.1 },
    { at: EX.memCols - 0.4, box: box('s3-table'), pad: 1.05 },
    { at: whenTake('ds-click') - 0.1, box: null, move: 0.5 },
    { at: whenTake('nom-click') + 0.4, box: box('nomen'), pad: 1.15 },
    { at: EX.compare - 0.4, box: box('compare'), pad: 1.2 },
    { at: whenTake('ds-close'), box: null, move: 0.6 },
    { at: EX.wroom - 0.4, box: box('wroom-row'), pad: 1.15 },
    { at: whenTake('wroom-ds-click'), box: null, move: 0.6 },
    { at: whenTake('series') + 0.2, box: box('table11'), pad: 1.15 },
    { at: EX.n16r8 - 0.4, box: box('row-n16r8'), pad: 2.2, maxZoom: 2.2 },
  ] as Shot[],
  spots: [
    S(EX.hw, whenTake('socs-click'), 'hw'),
    S(whenTake('socs-link') - 0.1, whenTake('socs-click') + 0.3, 'socs-link'),
    S(EX.memCols, EX.ram512, 'mem-cols'),
    S(EX.ram512, EX.rowR8 - 0.1, 'ram-col'),
    S(EX.rowR8, EX.rowFn8 - 0.1, 'row-s3r8'),
    S(EX.rowFn8, sceneStart('wDs'), 'row-fn8'),
    S(EX.dsIcon - 0.2, whenTake('ds-click') + 0.3, 'ds-icon'),
    S(whenTake('toc1') + 0.1, whenTake('toc1-click') + 0.4, 'toc1'),
    S(whenTake('toc-nom') + 0.1, whenTake('nom-click') + 0.4, 'toc-nom'),
    S(EX.nomF, EX.nomR - 0.1, 'nomen-f'),
    S(EX.nomR, EX.nomSize - 0.1, 'nomen-r'),
    S(EX.nomSize, EX.compare - 0.2, 'nomen-sizes'),
    S(EX.modTab - 0.3, whenTake('mod-click') + 0.4, 'mod-tab'),
    S(EX.wroomSoc, EX.pdfIcon - 0.2, 'wroom-row'),
    S(EX.pdfIcon, whenTake('wroom-ds-click') + 0.3, 'wroom-ds'),
    S(EX.page3, EX.page3 + 0.8, 'thumb3'),
    S(EX.n16r8, sceneStart('lid'), 'row-n16r8'),
  ] as Spot[],
  callouts: [
    C_(EX.socDef, whenTake('socs-click') + 0.4, box('socs-link'), 'SoC = system on a chip', 'right'),
    C_(EX.memCols + 0.3, EX.ram512, box('mem-cols'), 'RAM · flash · PSRAM', 'above'),
    C_(EX.ram512 + 0.2, EX.rowR8 - 0.1, box('ram-col'), '512 KB on every S3', 'right'),
    C_(EX.rowR8 + 0.2, EX.rowFn8 - 0.1, box('row-s3r8'), 'R8 = 8 MB PSRAM', 'right'),
    C_(EX.rowFn8 + 0.2, sceneStart('wDs'), box('row-fn8'), 'FN8 = 8 MB flash', 'right'),
    C_(EX.nomF + 0.2, EX.nomR - 0.1, box('nomen-f'), 'F = flash in the chip', 'below'),
    C_(EX.nomR + 0.2, EX.nomSize - 0.1, box('nomen-r'), 'R = PSRAM', 'below'),
    C_(EX.wroomSoc + 0.3, EX.pdfIcon - 0.2, box('wroom-row'), 'chips inside · flash · PSRAM sizes', 'below'),
    C_(EX.n16r8 + 0.4, sceneStart('lid'), box('row-n16r8'), '16 MB flash · 8 MB PSRAM', 'below'),
  ] as Callout[],
};

// ── take part 2: esptool ───────────────────────────────────────────────────

const term = {
  shots: [
    { at: 0, box: null },
    { at: EX.termBtn - 0.6, box: box('term-btn'), pad: 12, maxZoom: 2.2 },
    { at: whenTake('term-click') + 0.4, box: null, move: 0.6 },
    { at: EX.cmdType - 0.4, box: box('cmd-typed'), pad: 1.8 },
    { at: whenTake('cmd-enter') + 0.3, box: box('answer'), pad: 1.25 },
  ] as Shot[],
  spots: [
    S(EX.termBtn - 0.2, whenTake('term-click') + 0.4, 'term-btn'),
    S(whenTake('cmd-typed'), whenTake('cmd-enter'), 'cmd-typed'),
    S(EX.answer, EX.ansPsram - 0.1, 'chip'),
    S(EX.ansPsram, EX.ansFlash - 0.1, 'features'),
    S(EX.ansFlash, sceneStart('project'), 'flash'),
  ] as Spot[],
  callouts: [
    C_(EX.termBtn, whenTake('term-click') + 0.4, box('term-btn'), 'Open ESP-IDF Terminal', 'above'),
    C_(EX.answer + 0.3, EX.ansPsram - 0.1, box('chip'), 'ESP32-S3', 'right'),
    C_(EX.ansPsram + 0.2, EX.ansFlash - 0.1, box('features'), '8 MB PSRAM → R8', 'below'),
    C_(EX.ansFlash + 0.2, EX.ansMatch, box('flash'), '16 MB flash → N16', 'right'),
    C_(EX.ansMatch, sceneStart('project'), box('flash'), 'N16 + R8 = an N16R8 ✓', 'right'),
  ] as Callout[],
};

/** Shift every time of a take part to its Sequence's own clock. */
function rel<T extends { at?: number; from?: number; to?: number }>(xs: T[], t0: number): T[] {
  return xs.map((x) => ({
    ...x,
    ...(x.at !== undefined ? { at: Math.max(0, x.at - t0) } : {}),
    ...(x.from !== undefined ? { from: x.from - t0 } : {}),
    ...(x.to !== undefined ? { to: x.to - t0 } : {}),
  }));
}

const TakePart: React.FC<{ part: [number, number]; d: typeof web }> = ({ part, d }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const len = part[1] - part[0];
  const op = interpolate(t, [0, 0.5, len - 0.5, len], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ opacity: op }}>
      <ScreenCapture
        src={TAKE_SRC}
        size={TAKE_SIZE}
        shots={rel(d.shots, part[0])}
        spots={rel(d.spots, part[0])}
        callouts={rel(d.callouts, part[0])}
        remap={(x) => takeTime(x + part[0])}
      />
    </AbsoluteFill>
  );
};

const Animated: React.FC = () => {
  const frame = useCurrentFrame();
  return <ChipsScenes t={frame / FPS} />;
};

export const ChipsAndBoards: React.FC = () => (
  <AbsoluteFill>
    <Animated />
    {TAKE_PARTS.map((p, i) => (
      <Sequence key={i} from={Math.round(p[0] * FPS)} durationInFrames={Math.round((p[1] - p[0]) * FPS)}>
        <TakePart part={p} d={i === 0 ? web : term} />
      </Sequence>
    ))}
    <Audio src={staticFile('chips-and-boards/mix.wav')} />
  </AbsoluteFill>
);
