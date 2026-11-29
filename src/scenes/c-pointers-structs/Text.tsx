/**
 * 8 · TEXT — const char *TAG.
 *   line   the TAG line from the logging video, at the top of the program
 *   boxes  "button" = 7 boxes: b u t t o n and a zero (real addresses, lab v9: in flash)
 *   ptr    TAG holds the address of the first character, the b · char = one character · const = only read
 *   log    ESP_LOGI follows TAG and prints characters until the zero
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C, hexA } from '../../theme/palette';
import { after, Arrow, BigCode, Boxes, clamp01, CodeLines, Def, fadeUp, Group, hexAddr, mono, RH, RW, Split } from './parts';
import { ADDR_TAG, CODE_FIX, FPS, LINE, LOG_FIX, sceneDur, TAG_LINE, TEXT as S } from './timeline';

const CHARS = ['b', 'u', 't', 't', 'o', 'n', '0'];
const X = 60;
const CELL = 100;
const Y = 170;

export const Text: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const live = t >= S.log.hand ? LINE.log : t >= S.line.tag ? LINE.tag : -1;
  return (
    <Split
      t={t}
      frames={Math.round(sceneDur('text') * FPS)}
      kicker="Text in C · const char *"
      codeLabel="main.c"
      code={<CodeLines lines={CODE_FIX} t={t} size={22} live={live} liveSince={live === LINE.log ? S.log.hand : S.line.tag} strong={['const char *TAG']} />}
      views={[
        { at: S.views.line, component: LineView, label: 'the TAG line', accent: C.cyan },
        { at: S.views.boxes, component: BoxesView, label: '"button" in memory', accent: C.cyan, right: () => 'addresses from a QEMU run' },
        { at: S.views.ptr, component: BoxesView, label: 'TAG · a pointer to the first character', accent: C.amber },
        { at: S.views.log, component: BoxesView, label: 'ESP_LOGI(TAG, …)', accent: C.cyan },
      ]}
      captions={S.captions}
    />
  );
};

const LineView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'center', gap: 30, padding: '0 20px' }}>
    <BigCode line={TAG_LINE} size={40} strong={t >= S.line.tag ? ['const char *'] : []} p={after(t, S.line.top)} />
    <div style={{ ...fadeUp(after(t, S.line.tag)), fontSize: 28, color: C.ink }}>from the logging video: the name on every log line · and a pointer</div>
  </div>
);

const BoxesView: React.FC<{ t: number }> = ({ t }) => {
  const b = S.boxes;
  const p = S.ptr;
  const l = S.log;
  const row = clamp01((t - b.row) / 1.0);
  const n = Math.ceil(row * CHARS.length);
  const zero = after(t, b.zero);
  const seven = after(t, b.seven);
  const tagP = after(t, p.first);
  const arrow = clamp01((t - p.b) / 0.6);
  // ESP_LOGI walks the boxes: one per 0.2 s from "follows", stopping at the zero
  const k = t >= l.follows ? Math.min(6, Math.floor((t - l.follows) / 0.22)) : -1;
  const printed = k < 0 ? '' : CHARS.slice(0, Math.min(k, 6)).join('');
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg width={RW} height={RH} style={{ position: 'absolute', left: 0, top: 0 }}>
        <Boxes
          x={X}
          y={Y}
          n={n}
          cell={CELL}
          h={84}
          addr={(i) => hexAddr(ADDR_TAG + i)}
          addrSize={14}
          text={(i) => (i === 6 ? '0' : CHARS[i])}
          textColor={(i) => (i === 6 ? C.cyan : '#d9c8a9')}
          textSize={40}
          lit={(i) => (i === k ? 1 : 0)}
          litColor={C.amber}
        />
        <g opacity={zero}>
          <text x={X + 6 * CELL + CELL / 2} y={Y + 84 + 34} textAnchor="middle" style={mono(20, C.cyan, { fontWeight: 700 })}>
            the end
          </text>
        </g>
        <g opacity={seven}>
          <path d={`M ${X + 4} ${Y + 84 + 60} L ${X + 4} ${Y + 84 + 70} L ${X + 7 * CELL - 4} ${Y + 84 + 70} L ${X + 7 * CELL - 4} ${Y + 84 + 60}`} fill="none" stroke={C.amber} strokeWidth={2.5} />
          <text x={X + 3.5 * CELL} y={Y + 84 + 104} textAnchor="middle" style={mono(26, C.amber, { fontWeight: 800 })}>
            7 boxes
          </text>
        </g>
        {/* TAG: four boxes holding the address of the b */}
        <g opacity={tagP}>
          <Boxes x={X} y={470} n={4} cell={CELL} h={70} />
          <Group x={X} y={470} cell={CELL} h={70} from={0} len={4} name="TAG" value={hexAddr(ADDR_TAG)} valueSize={28} valueColor={C.cyan} color={C.amber} />
        </g>
        <Arrow x1={X + 2 * CELL} y1={466} x2={X + CELL / 2} y2={Y + 90} p={arrow} bend={-30} />
      </svg>
      <div style={{ position: 'absolute', left: 480, top: 470, display: 'grid', gap: 10, width: 420 }}>
        <Def term="char" def="one character" p={after(t, p.char)} size={24} color={C.amber} />
        <Def term="const" def="the text is only read" p={after(t, p.const)} size={24} color={C.amber} />
      </div>
      {k >= 0 && (
        <div style={{ position: 'absolute', left: 60, top: 610, width: 800, ...fadeUp(after(t, l.follows)) }}>
          <div style={{ ...mono(26, '#7dffb0'), padding: '10px 16px', borderRadius: 10, background: 'rgba(6,3,18,.92)', border: `1px solid ${hexA(C.muted, 0.35)}` }}>
            {LOG_HEAD}
            {printed}
            {k >= 6 ? LOG_TAIL : <span style={{ opacity: 0.8 }}>▌</span>}
          </div>
        </div>
      )}
    </div>
  );
};

/** the real line (lab v2), split around the tag so the tag can be printed letter by letter */
const LOG_HEAD = LOG_FIX[0].slice(0, LOG_FIX[0].indexOf('button'));
const LOG_TAIL = LOG_FIX[0].slice(LOG_FIX[0].indexOf('button') + 'button'.length);
