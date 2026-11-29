/**
 * 3 · THE ANSWER — pass the address.
 *   notebook  tell your friend where the notebook is → they write on your own page ✓
 *   amp       &presses = the address of presses (the real address, lab v9)
 *   ptr       count holds that address: a pointer · int *count = a pointer to an int
 *   star      *count = the box it points at: read 0, add 1, write 1 into presses
 *   run       the fixed program (lab v2): 1, 2, 3 ✓ → "That's a pointer."
 * The code mutates on the words that explain each change: & in the call, * in the argument, * in the body.
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C, FONT, GRAD_TEXT, hexA } from '../../theme/palette';
import { TactSwitch } from '../gpio-input/parts';
import { M, addrOf, boxX, CountBoxes, RamRow } from './memory';
import { after, alongArrow, Arrow, BigCode, clamp01, CodeLines, Def, fadeUp, Friend, GREEN, hexAddr, mix, Monitor, mono, Notebook, RH, RW, Slip, smooth, Split, Verdict } from './parts';
import { CODE_FIX, CODE_TRY, FPS, LINE, LOG_FIX, POINTER as S, sceneDur } from './timeline';

const AMP_AT = S.amp.ampersand;
const STAR1_AT = S.ptr.star;
const STAR2_AT = S.star.box;

export const Pointer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const lines = CODE_TRY.map((l, i) => {
    if (i === LINE.call && t >= AMP_AT) return CODE_FIX[i];
    if (i === LINE.fn && t >= STAR1_AT) return CODE_FIX[i];
    if (i === LINE.add && t >= STAR2_AT) return CODE_FIX[i];
    return l;
  });
  const r = S.run;
  const lp = r.presses.filter((p) => t >= p).pop() ?? -1;
  const live = lp >= 0 && t < lp + 0.7 ? LINE.call : -1;
  return (
    <Split
      t={t}
      frames={Math.round(sceneDur('pointer') * FPS)}
      kicker="The answer · pass the address"
      codeLabel={t >= STAR2_AT ? 'main.c · the fix' : 'main.c'}
      code={
        <CodeLines
          lines={lines}
          t={t}
          live={live}
          liveSince={lp}
          strong={['&presses', '*count']}
          marks={[
            { line: LINE.call, at: AMP_AT, label: '&' },
            { line: LINE.fn, at: STAR1_AT, label: '*' },
            { line: LINE.add, at: STAR2_AT, label: '*' },
          ]}
        />
      }
      views={[
        { at: S.views.notebook, component: NotebookView, label: 'an everyday example · where it is', accent: C.amber },
        { at: S.views.amp, component: AmpView, label: '& · the address of', accent: C.cyan, right: () => 'address from a QEMU run' },
        { at: S.views.ptr, component: PtrView, label: 'a pointer', accent: C.cyan },
        { at: S.views.star, component: StarView, label: '* · the box it points at', accent: C.amber },
        { at: S.views.run, component: RunView, label: 'the fix · run', accent: GREEN, right: () => 'presses simulated' },
      ]}
      captions={S.captions}
    />
  );
};

const NotebookView: React.FC<{ t: number }> = ({ t }) => {
  const n = S.notebook;
  const slip = smooth((t - n.where) / 0.8);
  const walk = smooth((t - n.tell) / 1.4);
  const wrote = t >= n.own;
  const fx = mix(780, 400, walk);
  const sx = mix(250, fx - 60, slip);
  const sy = mix(480, 260, slip) - 50 * Math.sin(Math.PI * slip);
  return (
    <svg width={RW} height={RH}>
      <Notebook x={80} y={110} title="presses:" value={wrote ? '1' : '0'} struck={wrote ? '0' : null} label="your page" glow={wrote ? hexA(GREEN, 0.8) : null} />
      {t >= n.where - 0.1 && walk < 0.95 && <Slip x={sx} y={sy} text="my notebook: on the desk" />}
      <Friend x={fx} y={480} label="a friend" />
      <g opacity={after(t, n.own)}>
        <text x={195} y={540} textAnchor="middle" style={mono(26, GREEN, { fontWeight: 800 })}>
          ✓ your own page
        </text>
      </g>
      <g opacity={after(t, n.where)}>
        <text x={RW / 2} y={660} textAnchor="middle" style={{ fontFamily: FONT.sans, fontSize: 26, fill: C.ink }}>
          not a copy of the page: <tspan style={{ fill: C.amber, fontWeight: 700 }}>where it is</tspan>
        </text>
      </g>
    </svg>
  );
};

/** the address label for presses, drawn above its first box */
const AddrTag: React.FC<{ p: number }> = ({ p }) => (
  <g opacity={p}>
    <rect x={boxX(M.p0) + 2} y={M.y - 34} width={M.cell - 4} height={22} rx={5} fill={hexA(C.cyan, 0.25)} stroke={C.cyan} />
  </g>
);

const AmpView: React.FC<{ t: number }> = ({ t }) => {
  const a = S.amp;
  const tok = after(t, a.ampersand);
  const arrow = clamp01((t - a.address) / 0.7);
  const means = after(t, a.means);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg width={RW} height={RH} style={{ position: 'absolute', left: 0, top: 0 }}>
        <RamRow presses={{ value: '0', p: 1 }} text={(i) => (i >= M.p0 && i < M.p0 + 4 ? null : '·')} />
        <AddrTag p={arrow} />
        <Arrow x1={200} y1={112} x2={boxX(M.p0) + M.cell / 2} y2={M.y - 40} p={arrow} bend={10} color={C.cyan} />
      </svg>
      <div style={{ position: 'absolute', left: 30, top: 20, ...fadeUp(tok) }}>
        <span style={{ ...mono(64, C.ink, { fontWeight: 800 }) }}>
          <span style={{ color: C.amber }}>&</span>presses
        </span>
        <span style={{ ...mono(40, C.cyan, { fontWeight: 700 }), marginLeft: 30, opacity: arrow }}>= {hexAddr(addrOf(M.p0))}</span>
      </div>
      <div style={{ position: 'absolute', left: 30, top: 420, display: 'grid', gap: 12 }}>
        <Def term="&" def="in front of a variable: its address" p={means} color={C.amber} size={30} />
        <Def term="&presses" def="“the address of presses”" p={means} color={C.amber} size={30} />
      </div>
    </div>
  );
};

/** presses (top row) and count (second row) holding presses' address, with the pointer arrow */
const PointerPicture: React.FC<{ t: number; arrowAt: number; value: string; glow?: number; holdsAt: number }> = ({ t, arrowAt, value, glow = 0, holdsAt }) => {
  const arrow = clamp01((t - arrowAt) / 0.7);
  const holds = after(t, holdsAt);
  return (
    <g>
      <RamRow presses={{ value, p: 1, glow }} text={(i) => (i >= M.p0 && i < M.p0 + 4 ? null : '·')} />
      <text x={boxX(4) + 40} y={M.y2 + 110} style={mono(20, C.muted)} opacity={holds}>
        (count_press's own boxes)
      </text>
      <CountBoxes value={hexAddr(addrOf(M.p0))} p={holds} valueSize={24} valueColor={C.cyan} />
      <Arrow x1={boxX(2)} y1={M.y2 - 4} x2={boxX(M.p0) + 30} y2={M.y + M.h + 6} p={arrow} bend={-10} />
    </g>
  );
};

const PtrView: React.FC<{ t: number }> = ({ t }) => {
  const p = S.ptr;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg width={RW} height={RH} style={{ position: 'absolute', left: 0, top: 0 }}>
        <PointerPicture t={t} arrowAt={p.pointer} value="0" holdsAt={p.holds} />
        <g opacity={after(t, p.pointer)}>
          <text x={boxX(4) + 40} y={M.y2 + 20} style={mono(26, C.ink, { fontWeight: 700 })}>
            count → presses
          </text>
          <text x={boxX(4) + 40} y={M.y2 + 56} style={mono(20, C.muted)}>
            it holds where presses lives
          </text>
        </g>
      </svg>
      <div style={{ position: 'absolute', left: 12, top: 630, display: 'grid', gap: 10 }}>
        <Def term="pointer" def="a variable that holds an address" p={after(t, p.pointer)} size={28} color={C.ink} />
        <div style={{ ...fadeUp(after(t, p.star)), fontSize: 28, color: C.ink }}>
          <span style={{ fontFamily: FONT.mono, whiteSpace: 'pre' }}>
            int <b style={{ color: C.amber }}>*</b>count
          </span>{' '}
          = count is a pointer to an int
        </div>
      </div>
    </div>
  );
};

const StarView: React.FC<{ t: number }> = ({ t }) => {
  const s = S.star;
  const travel = clamp01((t - s.reads) / 0.7);
  const wrote = t >= s.writes;
  const [dx, dy] = alongArrow(boxX(2), M.y2 - 4, boxX(M.p0) + 30, M.y + M.h + 6, travel, -10);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg width={RW} height={RH} style={{ position: 'absolute', left: 0, top: 0 }}>
        <PointerPicture t={t} arrowAt={-10} value={wrote ? '1' : '0'} glow={wrote ? 1 : 0} holdsAt={-10} />
        {t >= s.reads && travel < 1 && <circle cx={dx} cy={dy} r={10} fill={C.amber} style={{ filter: `drop-shadow(0 0 10px ${C.amber})` }} />}
        <g opacity={after(t, s.reads + 0.6)}>
          <text x={boxX(M.p0 + 4) + 16} y={M.y + M.h + 44} style={mono(24, C.amber, { fontWeight: 700 })}>
            {wrote ? '← writes 1' : after(t, s.adds) > 0.5 ? '← reads 0, adds 1' : '← reads 0'}
          </text>
        </g>
      </svg>
      <div style={{ position: 'absolute', left: 12, top: 640, display: 'grid', gap: 14 }}>
        <BigCode line="*count = *count + 1;" size={38} strong={['*count']} accent={C.amber} p={after(t, s.line)} />
        <Def term="*count" def="the box count points at" p={after(t, s.box)} color={C.amber} size={26} />
      </div>
    </div>
  );
};

const RunView: React.FC<{ t: number }> = ({ t }) => {
  const r = S.run;
  const down = r.presses.some((p) => t >= p && t < p + 0.25);
  const ok = after(t, r.counts);
  const name = after(t, r.name, 0.5);
  const mem = after(t, r.memory, 0.5);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg width={300} height={250} style={{ position: 'absolute', left: 0, top: 10 }}>
        <TactSwitch x={140} y={110} press={down ? 1 : 0} size={130} />
      </svg>
      <div style={{ position: 'absolute', left: 300, top: 30, width: 590 }}>
        <Monitor t={t} lines={LOG_FIX.map((text, i) => ({ at: r.presses[i] + 0.05, text }))} size={24} label="monitor · recorded in QEMU · presses simulated" />
      </div>
      <div style={{ position: 'absolute', left: 30, top: 290, width: 840 }}>
        <Verdict ok p={ok} size={28}>
          1, 2, 3: the function changed the real <b style={mono(28, C.amber)}>presses</b>
        </Verdict>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 450, textAlign: 'center' }}>
        <div style={{ ...GRAD_TEXT, fontSize: 110, fontWeight: 800, ...fadeUp(name, 14) }}>pointer</div>
        <div style={{ fontSize: 32, color: C.ink, ...fadeUp(mem, 10) }}>it tells a call where to find something in memory</div>
      </div>
    </div>
  );
};
