/**
 * 2 · WHY IT STAYS ZERO — a call gets copies.
 *   notebook  a page in your notebook; a photocopy goes to a friend; they write on the copy; your page stays
 *   memory    RAM (the workbench) as a row of numbered boxes: one byte each, the number = its address;
 *             presses = 4 boxes (an int), real addresses (lab v9)
 *   copy      the call: count gets 4 boxes of its own with a copy of 0 → 1 → cleared away; presses still 0
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C, FONT, hexA } from '../../theme/palette';
import { M, boxX, CountBoxes, RamRow } from './memory';
import { after, clamp01, CodeLines, Def, fadeUp, Friend, mix, mono, Notebook, RED, RH, RW, smooth, Split } from './parts';
import { CODE_TRY, COPY as S, FPS, LINE, sceneDur } from './timeline';

export const Copy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const k = S.copy;
  const live = t >= k.calls && t < k.adds ? LINE.call : t >= k.adds && t < k.cleared ? LINE.add : -1;
  return (
    <Split
      t={t}
      frames={Math.round(sceneDur('copy') * FPS)}
      kicker="Why it stays zero · a call gets copies"
      codeLabel="main.c · the first try"
      code={
        <CodeLines
          lines={CODE_TRY}
          t={t}
          live={live}
          liveSince={live === LINE.call ? k.calls : k.adds}
        />
      }
      views={[
        { at: S.views.notebook, component: NotebookView, label: 'an everyday example · a photocopy', accent: C.amber },
        { at: S.views.memory, component: MemoryView, label: 'RAM · the workbench, up close', accent: C.cyan, right: () => 'addresses from a QEMU run' },
        { at: S.views.copy, component: CallView, label: 'the call · count_press(presses)', accent: C.cyan },
      ]}
      captions={S.captions}
    />
  );
};

const NotebookView: React.FC<{ t: number }> = ({ t }) => {
  const n = S.notebook;
  const page = after(t, n.page);
  const fly = smooth((t - n.copy) / 0.9);
  const wrote = t >= n.write + 0.3;
  const same = after(t, n.same);
  const map = after(t, n.call);
  const map2 = after(t, n.gets);
  const never = after(t, n.never);
  const cx = mix(80, 520, fly);
  const cy = mix(110, 150, fly) - 60 * Math.sin(Math.PI * fly);
  return (
    <svg width={RW} height={RH}>
      <g opacity={page}>
        <Notebook x={80} y={110} title="presses:" value="0" label="your page" glow={same > 0.5 ? hexA(C.amber, 0.7) : null} />
      </g>
      {t >= n.copy && <Notebook x={cx} y={cy} title="presses:" value={wrote ? '1' : '0'} struck={wrote ? '0' : null} label={fly >= 1 ? 'the photocopy' : undefined} />}
      <g opacity={after(t, n.copy - 0.3)}>
        <Friend x={820} y={480} label="a friend" />
      </g>
      <g opacity={same}>
        <text x={195} y={500} textAnchor="middle" style={mono(24, C.amber, { fontWeight: 700 })}>
          still 0
        </text>
      </g>
      <g opacity={map}>
        <text x={195} y={590} textAnchor="middle" style={{ fontFamily: FONT.sans, fontSize: 24, fill: C.ink }}>
          your page = <tspan style={mono(24, C.amber, { fontWeight: 700 })}>presses</tspan>, in app_main
        </text>
      </g>
      <g opacity={map2}>
        <text x={640} y={590} textAnchor="middle" style={{ fontFamily: FONT.sans, fontSize: 24, fill: C.ink }}>
          the copy = <tspan style={mono(24, C.cyan, { fontWeight: 700 })}>count</tspan>, in count_press
        </text>
      </g>
      <g opacity={never}>
        <text x={RW / 2} y={670} textAnchor="middle" style={{ fontFamily: FONT.sans, fontSize: 26, fill: C.ink }}>
          a function gets a <tspan style={{ fill: C.amber, fontWeight: 700 }}>copy</tspan> of each argument · <tspan style={{ fill: RED, fontWeight: 700 }}>never the variable itself</tspan>
        </text>
      </g>
    </svg>
  );
};

const MemoryView: React.FC<{ t: number }> = ({ t }) => {
  const m = S.memory;
  const ram = after(t, m.ram);
  const boxes = clamp01((t - m.boxes) / 0.8);
  const byte = after(t, m.byte);
  const addr = after(t, m.address);
  const variable = after(t, m.variable);
  const four = after(t, m.four);
  const shown = Math.ceil(boxes * M.n);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 12, top: 30, ...fadeUp(ram), fontSize: 30, color: C.ink }}>
        <b style={{ color: C.cyan }}>RAM</b>: the chip's working memory, a long row of numbered boxes
      </div>
      <svg width={RW} height={RH} style={{ position: 'absolute', left: 0, top: 0 }}>
        <g>
          {/* boxes appear left to right on "boxes" */}
          <clipPath id="memclip">
            <rect x={0} y={0} width={M.x + shown * M.cell} height={RH} />
          </clipPath>
          <g clipPath="url(#memclip)" opacity={boxes > 0 ? 1 : 0}>
            <RamRow addrP={0.35 + 0.65 * addr} presses={{ value: '0', p: variable }} text={(i) => (i >= M.p0 && i < M.p0 + 4 ? null : '·')} />
          </g>
        </g>
        {/* one box = one byte */}
        <g opacity={byte}>
          <path d={`M ${boxX(9) + M.cell / 2} ${M.y + M.h + 6} L ${boxX(9) + M.cell / 2} ${M.y + M.h + 70}`} stroke={C.cyan} strokeWidth={2} />
          <text x={boxX(9) + M.cell / 2} y={M.y + M.h + 100} textAnchor="middle" style={mono(24, C.cyan, { fontWeight: 700 })}>
            1 box = 1 byte
          </text>
          <text x={boxX(9) + M.cell / 2} y={M.y + M.h + 134} textAnchor="middle" style={mono(22, C.ink)}>
            a number 0 … 255
          </text>
        </g>
        <g opacity={addr}>
          <path d={`M ${boxX(1) + M.cell / 2} ${M.y - 34} L ${boxX(1) + M.cell / 2} ${M.y - 80}`} stroke={C.cyan} strokeWidth={2} />
          <text x={boxX(1) + 4} y={M.y - 92} style={mono(24, C.cyan, { fontWeight: 700 })}>
            the box's number = its address
          </text>
        </g>
        <g opacity={four}>
          <text x={boxX(M.p0) + 2 * M.cell} y={M.y + M.h + 100} textAnchor="middle" style={mono(24, C.amber, { fontWeight: 700 })}>
            an int: 4 boxes
          </text>
        </g>
      </svg>
      <div style={{ position: 'absolute', left: 12, top: 560, display: 'grid', gap: 12 }}>
        <Def term="byte" def="what one box holds: a number from 0 to 255" p={byte} />
        <Def term="address" def="the number on a box" p={addr} />
        <Def term="variable" def="a name for a few boxes · presses: an int, a whole number" p={variable} color={C.amber} />
      </div>
    </div>
  );
};

const CallView: React.FC<{ t: number }> = ({ t }) => {
  const k = S.copy;
  const boxes = after(t, k.boxes);
  const fly = smooth((t - k.zero) / 0.8);
  const added = t >= k.adds + 0.3;
  const gone = 1 - after(t, k.cleared, 0.8);
  const still = after(t, k.still);
  // the copied 0 flies from presses down into count
  const x0 = boxX(M.p0) + 2 * M.cell;
  const x1 = boxX(0) + 2 * M.cell;
  const fx = mix(x0, x1, fly);
  const fy = mix(M.y + M.h / 2 + 12, M.y2 + M.h / 2 + 12, fly);
  return (
    <svg width={RW} height={RH}>
      <text x={12} y={70} style={mono(24, C.ink)}>
        app_main's variable
      </text>
      <RamRow presses={{ value: '0', p: 1, glow: still, color: C.amber }} text={(i) => (i >= M.p0 && i < M.p0 + 4 ? null : '·')} />
      <g opacity={boxes * gone}>
        <text x={12} y={M.y2 - 30} style={mono(24, C.cyan)}>
          count_press's own boxes
        </text>
        <CountBoxes value={fly >= 1 ? (added ? '1' : '0') : ''} p={1} />
        {added && (
          <text x={boxX(4) + 30} y={M.y2 + M.h / 2 + 10} style={mono(26, C.amber, { fontWeight: 700 })}>
            ← count = count + 1
          </text>
        )}
      </g>
      {t >= k.zero && fly < 1 && (
        <text x={fx} y={fy} textAnchor="middle" style={mono(34, C.amber, { fontWeight: 800 })}>
          0
        </text>
      )}
      <g opacity={after(t, k.zero + 0.2) * gone}>
        <text x={x0 + 70} y={(M.y + M.y2) / 2 + 30} style={mono(22, C.amber)}>
          a copy of the 0
        </text>
      </g>
      <g opacity={after(t, k.cleared) * (1 - gone > 0.3 ? 1 : 0)}>
        <text x={12} y={M.y2 + 40} style={mono(26, C.muted, { fontStyle: 'italic' })}>
          the function ended · its boxes are cleared away
        </text>
      </g>
      <g opacity={still}>
        <text x={boxX(M.p0) + 2 * M.cell} y={M.y + M.h + 92} textAnchor="middle" style={mono(28, RED, { fontWeight: 800 })}>
          ✗ still 0
        </text>
      </g>
    </svg>
  );
};
