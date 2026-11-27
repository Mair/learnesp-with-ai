/**
 * chips-and-boards: the animated views, one per explainer scene. The take scenes are drawn by
 * ChipsAndBoards.tsx (ScreenCapture); here they're gaps.
 *
 * Every animation is a pure function of the absolute time `t`; cues are EX in timeline.ts.
 */
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { RED } from '../../components/Explainer';
import { C, FONT, GRAD_TEXT, hexA } from '../../theme/palette';
import { after, clamp01, fadeUp, GREEN, mono, viewWeight } from '../intro/kit';
import { BOARD, ChipTile, Defs, DevBoard, DocIcon, FLASH_C, FlashChip, ModuleTop, PSRAM_C, Qfn, RAM_C, Room } from './art';
import { EX, sceneEnd, sceneStart, TAKE_PARTS } from './timeline';

// ── parts ──────────────────────────────────────────────────────────────────

const Title: React.FC<{ children: React.ReactNode; color?: string; t: number; at: number }> = ({ children, color = C.cyan, t, at }) => (
  <div
    style={{
      position: 'absolute', top: 50, width: '100%', textAlign: 'center', fontFamily: FONT.sans, fontSize: 24,
      letterSpacing: '.42em', textTransform: 'uppercase', fontWeight: 600, color, textShadow: `0 0 22px ${hexA(color, 0.75)}`,
      opacity: after(t, at, 0.5),
    }}
  >
    {children}
  </div>
);

const Panel: React.FC<{ color?: string; style?: React.CSSProperties; children: React.ReactNode; lit?: number }> = ({ color = C.cyan, style, children, lit = 1 }) => (
  <div
    style={{
      boxSizing: 'border-box', borderRadius: 22, background: hexA(C.bg1, 0.78), border: `2px solid ${hexA(color, 0.25 + 0.55 * lit)}`,
      boxShadow: `0 24px 70px rgba(0,0,0,.5), 0 0 ${40 * lit}px ${hexA(color, 0.25 * lit)}`, ...style,
    }}
  >
    {children}
  </div>
);

const Pill: React.FC<{ children: React.ReactNode; color: string; size?: number; style?: React.CSSProperties }> = ({ children, color, size = 28, style }) => (
  <span
    style={{
      display: 'inline-block', padding: `${size * 0.3}px ${size * 0.7}px`, borderRadius: 999, border: `2px solid ${hexA(color, 0.75)}`,
      background: hexA(color, 0.13), color, fontFamily: FONT.sans, fontWeight: 650, fontSize: size, whiteSpace: 'nowrap', ...style,
    }}
  >
    {children}
  </span>
);

/** One weight per sub-view from its start times (crossfades), relative to absolute t. */
const Sub: React.FC<{ t: number; starts: number[]; i: number; children: React.ReactNode }> = ({ t, starts, i, children }) => {
  const op = viewWeight(t, starts, i, 0.5);
  if (op <= 0.001) return null;
  return <AbsoluteFill style={{ opacity: op }}>{children}</AbsoluteFill>;
};

/** The part number, segment by segment. `lit` (0..1 per segment) lifts and colours it. */
const SEGS = [
  { text: 'ESP32-S3', color: C.cyan },
  { text: '-WROOM', color: C.ink },
  { text: '-1', color: C.ink },
  { text: '-N16', color: FLASH_C },
  { text: 'R8', color: PSRAM_C },
];
const PartNumber: React.FC<{ size: number; lit?: number[]; dim?: number; colored?: number }> = ({ size, lit = [], dim = 0, colored = 1 }) => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', fontFamily: FONT.mono, fontWeight: 800, fontSize: size, letterSpacing: '0.01em' }}>
    {SEGS.map((s, i) => {
      const l = lit[i] ?? 0;
      const col = colored > 0 ? s.color : C.ink;
      return (
        <span
          key={i}
          style={{
            color: col,
            opacity: 1 - dim * (1 - l) * 0.75,
            transform: `translateY(${-l * size * 0.12}px)`,
            textShadow: l > 0 ? `0 0 ${30 * l}px ${hexA(col, 0.8)}` : undefined,
            display: 'inline-block',
          }}
        >
          {s.text}
        </span>
      );
    })}
  </div>
);

/** A label with a leader line to a point, in screen space. */
const Leader: React.FC<{ x: number; y: number; lx: number; ly: number; p: number; color: string; text: string; sub?: string; align?: 'left' | 'right' | 'center' }> = ({
  x, y, lx, ly, p, color, text, sub, align = 'left',
}) => {
  if (p <= 0) return null;
  const tx = align === 'right' ? lx - 640 : align === 'center' ? lx - 320 : lx;
  return (
    <>
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        <line x1={x} y1={y} x2={x + (lx - x) * p} y2={y + (ly - y) * p} stroke={color} strokeWidth={3} strokeDasharray="2 0" style={{ filter: `drop-shadow(0 0 6px ${hexA(color, 0.8)})` }} />
        <circle cx={x} cy={y} r={7} fill={color} opacity={p} />
      </svg>
      <div style={{ position: 'absolute', left: tx, top: ly - 26, width: 640, textAlign: align, ...fadeUp(clamp01(p * 2 - 1), 10) }}>
        <div style={{ fontFamily: FONT.sans, fontSize: 36, fontWeight: 700, color, textShadow: '0 2px 16px rgba(0,0,0,.9)' }}>{text}</div>
        {sub && <div style={{ ...mono(24, C.ink), marginTop: 4, textShadow: '0 2px 12px rgba(0,0,0,.9)' }}>{sub}</div>}
      </div>
    </>
  );
};

const Check: React.FC<{ ok: boolean; size?: number }> = ({ ok, size = 40 }) => (
  <span style={{ fontFamily: FONT.sans, fontWeight: 800, fontSize: size, color: ok ? GREEN : RED, textShadow: `0 0 18px ${hexA(ok ? GREEN : RED, 0.8)}` }}>{ok ? '✓' : '✗'}</span>
);

/** A row of memory blocks (size bar). */
const Blocks: React.FC<{ n: number; total?: number; color: string; size?: number; gap?: number; p?: number; hatch?: boolean }> = ({ n, total, color, size = 34, gap = 6, p = 1, hatch = false }) => (
  <div style={{ display: 'flex', gap, flexWrap: 'nowrap' }}>
    {Array.from({ length: total ?? n }, (_, i) => {
      const on = i < n;
      const show = clamp01(p * (total ?? n) - i);
      return (
        <div
          key={i}
          style={{
            width: size, height: size, borderRadius: 6, boxSizing: 'border-box',
            border: `2px solid ${hexA(color, on ? 0.95 : 0.35)}`,
            background: on ? (hatch ? `repeating-linear-gradient(45deg, ${hexA(color, 0.5)} 0 5px, transparent 5px 11px)` : hexA(color, 0.45)) : 'transparent',
            boxShadow: on && !hatch ? `0 0 14px ${hexA(color, 0.45)}` : undefined,
            opacity: show, transform: `scale(${0.6 + 0.4 * show})`,
          }}
        />
      );
    })}
  </div>
);

// ── want ───────────────────────────────────────────────────────────────────

const WantView: React.FC<{ t: number }> = ({ t }) => {
  const t0 = sceneStart('want');
  const typed = clamp01((t - EX.pn) / 1.6);
  const title = 'ESP32-S3-WROOM-1-N16R8';
  const tags = [
    { at: EX.chipIcon, x: 640, text: 'which chip', color: C.cyan },
    { at: EX.memIcon, x: 1390, text: 'how much memory', color: FLASH_C },
    { at: EX.antIcon, x: 1050, text: 'what antenna', color: C.ink },
  ];
  const goals = [
    { at: EX.goalRead, text: 'read every part' },
    { at: EX.goalFind, text: 'find its datasheet' },
    { at: EX.goalCheck, text: 'check which one you have' },
  ];
  const outTags = after(t, EX.goalRead - 0.4, 0.4);
  return (
    <AbsoluteFill>
      <Title t={t} at={t0 + 0.2}>Setup · Chips and boards</Title>
      <Sub t={t} starts={[t0, EX.datasheet - 0.3]} i={0}>
        {/* the listing */}
        <div style={{ position: 'absolute', left: 330, top: 140, width: 1260, ...fadeUp(after(t, EX.listing, 0.6)) }}>
          <Panel color={C.cyan} style={{ padding: '28px 36px', display: 'flex', alignItems: 'center', gap: 40 }} lit={0.4}>
            <svg width={430} height={170} viewBox="-20 -10 1240 490">
              <Defs />
              <DevBoard />
            </svg>
            <div>
              <div style={{ ...mono(22, C.muted), letterSpacing: '.12em', textTransform: 'uppercase' }}>shop listing</div>
              <div style={{ fontFamily: FONT.mono, fontSize: 40, fontWeight: 800, color: C.ink, marginTop: 10, whiteSpace: 'nowrap' }}>
                {title.slice(0, Math.round(typed * title.length))}
                <span style={{ opacity: typed < 1 ? 1 : 0, color: C.cyan }}>▌</span>
              </div>
              <div style={{ fontFamily: FONT.sans, fontSize: 30, color: C.muted, marginTop: 8, opacity: after(t, EX.pn + 1.6, 0.5) }}>Development Board · USB-C · Wi-Fi · Bluetooth</div>
            </div>
          </Panel>
        </div>
        {/* the part number, big */}
        <div style={{ position: 'absolute', top: 470, width: '100%', ...fadeUp(after(t, EX.chipIcon - 0.6, 0.6)) }}>
          <PartNumber size={92} colored={after(t, EX.chipIcon, 0.5)} />
        </div>
        {tags.map((g, i) => {
          const p = after(t, g.at, 0.45) * (1 - outTags);
          const xs = [520, 1120, 1395];
          return (
            <React.Fragment key={i}>
              <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
                <line x1={xs[i]} y1={590} x2={xs[i]} y2={590 + 90 * p} stroke={g.color} strokeWidth={3} opacity={p} />
              </svg>
              <div style={{ position: 'absolute', left: xs[i] - 200, top: 690, width: 400, textAlign: 'center', ...fadeUp(p) }}>
                <Pill color={g.color} size={30}>{g.text}</Pill>
              </div>
            </React.Fragment>
          );
        })}
        <div style={{ position: 'absolute', top: 690, width: '100%', display: 'flex', justifyContent: 'center', gap: 36 }}>
          {goals.map((g, i) => (
            <div key={i} style={fadeUp(after(t, g.at, 0.45))}>
              <Panel color={GREEN} style={{ padding: '18px 30px', display: 'flex', alignItems: 'center', gap: 16 }} lit={0.5}>
                <span style={{ ...mono(30, GREEN, { fontWeight: 800 }) }}>{i + 1}</span>
                <span style={{ fontFamily: FONT.sans, fontSize: 34, color: C.ink }}>{g.text}</span>
              </Panel>
            </div>
          ))}
        </div>
      </Sub>
      <Sub t={t} starts={[t0, EX.datasheet - 0.3]} i={1}>
        <div style={{ position: 'absolute', left: 420, top: 250, display: 'flex', alignItems: 'center', gap: 70 }}>
          <div style={{ ...fadeUp(after(t, EX.datasheet, 0.6), 30), filter: 'drop-shadow(0 20px 50px rgba(0,0,0,.6))' }}>
            <DocIcon w={300} />
          </div>
          <div style={{ width: 760, ...fadeUp(after(t, EX.datasheet + 0.5, 0.6)) }}>
            <div style={{ ...GRAD_TEXT, fontFamily: FONT.sans, fontSize: 84, fontWeight: 800 }}>datasheet</div>
            <div style={{ fontFamily: FONT.sans, fontSize: 40, color: C.ink, marginTop: 18, lineHeight: 1.35 }}>the maker’s official document for a part:</div>
            <div style={{ fontFamily: FONT.sans, fontSize: 40, color: C.cyan, marginTop: 10, lineHeight: 1.35 }}>what’s inside it, and all of its numbers</div>
          </div>
        </div>
      </Sub>
    </AbsoluteFill>
  );
};

// ── parts: board → module → chip ───────────────────────────────────────────

type Cam = { at: number; cx: number; cy: number; z: number };
const BASE = 1.1;
function camAt(t: number, keys: Cam[]): Cam {
  let cur = keys[0];
  for (const k of keys.slice(1)) {
    if (t <= k.at) break;
    const u = clamp01((t - k.at) / 1.0);
    const e = u * u * (3 - 2 * u);
    cur = { at: k.at, cx: cur.cx + (k.cx - cur.cx) * e, cy: cur.cy + (k.cy - cur.cy) * e, z: Math.exp(Math.log(cur.z) + (Math.log(k.z) - Math.log(cur.z)) * e) };
  }
  return cur;
}

const PartsView: React.FC<{ t: number }> = ({ t }) => {
  const t0 = sceneStart('parts');
  const B = BOARD;
  const mid = (b: readonly number[]) => [b[0] + b[2] / 2, b[1] + b[3] / 2];
  const [mcx, mcy] = mid(B.module);
  const [ccx, ccy] = mid(B.chip);
  const cam = camAt(t, [
    { at: t0, cx: 600, cy: 235, z: 1 },
    { at: EX.module - 0.4, cx: mcx, cy: mcy, z: 2.15 },
    { at: EX.chip - 0.4, cx: ccx, cy: ccy, z: 3.4 },
    { at: EX.nest - 0.3, cx: 600, cy: 235, z: 1 },
  ]);
  const s = BASE * cam.z;
  const X = (bx: number) => 960 + (bx - cam.cx) * s;
  const Y = (by: number) => 560 + (by - cam.cy) * s;
  const lift = after(t, EX.lid, 1.3);
  const until = (a: number, b: number, d = 0.4) => after(t, a, d) * (1 - after(t, b, d));
  const hi = {
    usb: Math.max(until(EX.usb, EX.ways - 0.2), until(EX.waySerial, EX.both - 0.3)),
    usbNative: until(EX.wayNative, EX.both - 0.3),
    uart: Math.max(until(EX.uart, EX.ways - 0.2), until(EX.waySerial, EX.both - 0.3)),
    buttons: until(EX.buttons, EX.ways - 0.2),
    pins: until(EX.pins, EX.ways - 0.2),
    module: until(EX.module, EX.lid),
    crystal: until(EX.crystal, EX.chip - 0.4),
    flash: until(EX.flashChip, EX.chip - 0.4),
    antenna: until(EX.antenna, EX.chip - 0.4),
    chip: until(EX.chip, EX.nest + 3),
  };
  const zone1 = until(t0, EX.ways - 0.3, 0.3);
  const zoneWays = until(EX.ways, EX.both - 0.3, 0.3);
  const photo = until(EX.both - 0.2, EX.module - 0.6, 0.5);
  const paths = { serial: until(EX.waySerial, EX.both - 0.3), native: until(EX.wayNative, EX.both - 0.3) };
  const zone2 = until(EX.lid + 0.6, EX.chip - 0.5, 0.3);
  const soc = until(EX.soc - 0.2, EX.nest - 0.4);
  const nest = after(t, EX.nest + 0.6, 0.6);
  const blocks = [
    { x: 150, y: 300, text: 'processor', sub: 'two cores', color: C.cyan },
    { x: 150, y: 620, text: 'memory', sub: 'RAM', color: RAM_C },
    { x: 1360, y: 300, text: 'radio', sub: 'Wi-Fi · Bluetooth', color: C.magenta },
    { x: 1360, y: 620, text: 'peripherals', sub: 'timers, pins, …', color: C.amber },
  ];
  return (
    <AbsoluteFill>
      <Title t={t} at={t0 + 0.2}>Chip · module · board</Title>
      <div style={{ position: 'absolute', top: 120, width: '100%', display: 'flex', justifyContent: 'center', gap: 28, opacity: until(EX.words - 0.3, EX.board + 1.5) }}>
        {['chip', 'module', 'board'].map((x, i) => (
          <div key={x} style={fadeUp(after(t, EX.words + i * 0.55, 0.4))}>
            <Pill color={C.cyan} size={34}>{x}</Pill>
          </div>
        ))}
      </div>
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, opacity: after(t, t0 + 0.2, 0.6) }}>
        <Defs />
        <g transform={`translate(${960 - cam.cx * s} ${560 - cam.cy * s}) scale(${s})`}>
          <DevBoard lift={lift} hi={hi} paths={paths} />
        </g>
        {soc > 0 && (
          <>
            <mask id="cabSocHole">
              <rect x={0} y={0} width={1920} height={1080} fill="white" />
              <rect x={X(B.chip[0] - 16)} y={Y(B.chip[1] - 16)} width={(B.chip[2] + 32) * s} height={(B.chip[3] + 32) * s} rx={20} fill="black" />
            </mask>
            <rect x={0} y={0} width={1920} height={1080} fill={hexA(C.bg0, 0.72 * soc)} mask="url(#cabSocHole)" />
          </>
        )}
        {/* nested outlines */}
        {nest > 0 && (
          <g opacity={nest} fill="none" strokeWidth={4}>
            <rect x={X(-16)} y={Y(-16)} width={(B.w + 32) * s} height={(B.h + 32) * s} rx={28} stroke={C.ink} strokeDasharray="14 10" />
            <rect x={X(B.module[0] - 8)} y={Y(B.module[1] - 8)} width={(B.module[2] + 16) * s} height={(B.module[3] + 16) * s} rx={14} stroke={C.cyan} strokeDasharray="12 8" />
            <rect x={X(B.chip[0] - 14)} y={Y(B.chip[1] - 14)} width={(B.chip[2] + 28) * s} height={(B.chip[3] + 28) * s} rx={12} stroke={C.amber} />
          </g>
        )}
      </svg>
      {/* board callouts */}
      <AbsoluteFill style={{ opacity: zone1 }}>
        <Leader x={X(40)} y={Y(278)} lx={110} ly={900} p={after(t, EX.usb, 0.5)} color={C.cyan} text="USB connector" />
        <Leader x={X(185)} y={Y(200)} lx={110} ly={210} p={after(t, EX.uart, 0.5)} color={C.cyan} text="USB-to-serial chip" sub="the link the monitor uses" />
        <Leader x={X(311)} y={Y(92)} lx={760} ly={210} p={after(t, EX.buttons, 0.5)} color={C.amber} text="two buttons" sub="BOOT and RST" />
        <Leader x={X(1100)} y={Y(436)} lx={1810} ly={900} p={after(t, EX.pins, 0.5)} color={C.pink} text="two rows of pins" align="right" />
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: until(EX.module - 0.2, EX.lid + 0.5, 0.3) }}>
        <Leader x={X(845)} y={Y(92)} lx={1810} ly={210} p={after(t, EX.module, 0.5)} color={C.cyan} text="the module" sub="a silver box with a metal lid" align="right" />
      </AbsoluteFill>
      {/* two ways to wire the USB */}
      <AbsoluteFill style={{ opacity: zoneWays }}>
        <Leader x={X(40)} y={Y(368)} lx={110} ly={900} p={after(t, EX.waySerial, 0.5)} color={C.cyan} text="through a USB-to-serial chip" sub="the CH343 on my board" />
        <Leader x={X(40)} y={Y(102)} lx={110} ly={210} p={after(t, EX.wayNative, 0.5)} color={C.amber} text="straight to the ESP32" sub="chips like the S3 have USB built in" />
        <div style={{ position: 'absolute', right: 110, top: 870, ...fadeUp(after(t, EX.noUsb, 0.5)) }}>
          <Pill color={C.muted} size={26}>the original ESP32 has no USB built in → always the serial chip</Pill>
        </div>
      </AbsoluteFill>
      {/* my board: both */}
      <AbsoluteFill style={{ opacity: photo, background: hexA(C.bg0, 0.85 * photo) }}>
        <div style={{ position: 'absolute', left: 285, top: 200, width: 1350, height: 600, borderRadius: 20, overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,.7)', transform: `scale(${0.96 + 0.04 * photo})` }}>
          <Img src={staticFile('chips-and-boards/board.jpg')} style={{ width: 1350, height: 600, display: 'block' }} />
          <svg width={1350} height={600} style={{ position: 'absolute', inset: 0 }}>
            {[
              { b: [8, 92, 200, 182], c: C.amber, at: EX.bothTwo },
              { b: [4, 328, 200, 180], c: C.cyan, at: EX.bothTwo + 0.6 },
              { b: [262, 418, 92, 84], c: C.cyan, at: EX.bothTwo + 0.9 },
            ].map((r, i) => (
              <rect key={i} x={r.b[0]} y={r.b[1]} width={r.b[2]} height={r.b[3]} rx={16} fill="none" stroke={r.c} strokeWidth={5}
                opacity={after(t, r.at, 0.4)} style={{ filter: `drop-shadow(0 0 12px ${hexA(r.c, 0.9)})` }} />
            ))}
          </svg>
        </div>
        <div style={{ position: 'absolute', left: 285, top: 130, ...fadeUp(after(t, EX.both + 0.2, 0.5)) }}>
          <Pill color={C.ink} size={28}>my board: both</Pill>
        </div>
        <div style={{ position: 'absolute', left: 285, top: 830, display: 'flex', gap: 24 }}>
          <div style={fadeUp(after(t, EX.bothTwo, 0.45))}><Pill color={C.amber} size={28}>top: straight to the ESP32</Pill></div>
          <div style={fadeUp(after(t, EX.bothTwo + 0.6, 0.45))}><Pill color={C.cyan} size={28}>bottom: through the CH343</Pill></div>
          <div style={fadeUp(after(t, EX.either, 0.45))}><Pill color={GREEN} size={28}>either one: flash + monitor</Pill></div>
        </div>
      </AbsoluteFill>
      {/* module callouts */}
      <AbsoluteFill style={{ opacity: zone2 }}>
        <Leader x={X(944)} y={Y(297)} lx={1560} ly={760} p={after(t, EX.crystal, 0.5)} color={C.cyan} text="crystal" sub="keeps time" />
        <Leader x={X(936)} y={Y(190)} lx={1560} ly={420} p={after(t, EX.flashChip, 0.5)} color={FLASH_C} text="flash chip" />
        <Leader x={X(1030)} y={Y(110)} lx={1560} ly={160} p={after(t, EX.antenna, 0.5)} color={'#ffd36b'} text="antenna" sub="the wavy line" />
      </AbsoluteFill>
      {/* the chip: a system on a chip */}
      <AbsoluteFill style={{ opacity: soc }}>
        {blocks.map((b, i) => (
          <div key={i} style={{ position: 'absolute', left: b.x, top: b.y, width: 420, ...fadeUp(after(t, EX.soc + i * 0.55, 0.45)) }}>
            <Panel color={b.color} style={{ padding: '22px 28px' }} lit={0.7}>
              <div style={{ fontFamily: FONT.sans, fontSize: 40, fontWeight: 750, color: b.color }}>{b.text}</div>
              <div style={{ ...mono(26, C.ink), marginTop: 6 }}>{b.sub}</div>
            </Panel>
          </div>
        ))}
        <div style={{ position: 'absolute', top: 905, width: '100%', textAlign: 'center', ...fadeUp(after(t, EX.socName, 0.5)) }}>
          <span style={{ ...GRAD_TEXT, fontFamily: FONT.sans, fontSize: 64, fontWeight: 800 }}>a system on a chip</span>
        </div>
      </AbsoluteFill>
      {/* nest labels */}
      <AbsoluteFill style={{ opacity: nest }}>
        <div style={{ position: 'absolute', left: 120, top: 150, ...fadeUp(after(t, EX.nest + 0.8, 0.5)) }}>
          <Pill color={C.amber} size={30}>chip: the ESP32 itself</Pill>
        </div>
        <div style={{ position: 'absolute', left: 700, top: 150, ...fadeUp(after(t, EX.nest + 1.6, 0.5)) }}>
          <Pill color={C.cyan} size={30}>module: chip + what it needs · tested, certified</Pill>
        </div>
        <div style={{ position: 'absolute', top: 900, width: '100%', textAlign: 'center', ...fadeUp(after(t, EX.nestBoard, 0.5)) }}>
          <Pill color={C.ink} size={30}>board: module + what you need to use it from your computer</Pill>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ── family ─────────────────────────────────────────────────────────────────

const GROUPS: { key: string; chips: string[]; at: keyof typeof EX }[] = [
  { key: 'ESP32', chips: ['ESP32'], at: 'esp32' },
  { key: 'S', chips: ['ESP32-S2', 'ESP32-S3'], at: 's' },
  { key: 'C', chips: ['ESP32-C2', 'ESP32-C3', 'ESP32-C5', 'ESP32-C6', 'ESP32-C61'], at: 'c' },
  { key: 'H', chips: ['ESP32-H2'], at: 'h' },
  { key: 'P', chips: ['ESP32-P4'], at: 'p' },
];
const TW = 140;
const FamilyView: React.FC<{ t: number }> = ({ t }) => {
  const t0 = sceneStart('family');
  // layout
  const xs: { g: number; x: number; name: string }[] = [];
  let x = 0;
  GROUPS.forEach((g, gi) => {
    g.chips.forEach((c, ci) => {
      xs.push({ g: gi, x, name: c });
      x += TW + (ci < g.chips.length - 1 ? 16 : 0);
    });
    x += 64;
  });
  const total = x - 64;
  const x0 = (1920 - total) / 2;
  const groupAt = GROUPS.map((g) => EX[g.at]);
  const active = (gi: number) => {
    if (t < EX.esp32 - 0.2 || t >= EX.sheets - 0.2) return 1;
    if (t >= EX.letters - 0.2 && t < EX.s - 0.2) return gi === 0 ? 0.25 : 1;
    let cur = -1;
    for (let i = 0; i < groupAt.length; i++) if (t >= groupAt[i] - 0.2) cur = i;
    return gi === cur ? 1 : 0.25;
  };
  const panels: { at: number; color: string; title: string; lines: string[] }[] = [
    { at: EX.esp32, color: C.cyan, title: 'ESP32 · the first one', lines: ['two cores · Wi-Fi', 'Bluetooth: classic + Low Energy'] },
    { at: EX.letters, color: C.ink, title: 'ESP32-S3 · ESP32-C6 · …', lines: ['the letter after the dash', 'tells you what the chip is for'] },
    { at: EX.s, color: C.cyan, title: 'S · the powerful ones', lines: ['the most features', 'S3 (my board): two cores · Wi-Fi · Bluetooth LE'] },
    { at: EX.c, color: C.cyan, title: 'C · made to cost less', lines: ['a RISC-V processor', 'C5, C6, C61: Wi-Fi 6 · C5, C6: Thread and Zigbee'] },
    { at: EX.h, color: C.cyan, title: 'H · no Wi-Fi', lines: ['Bluetooth LE, Thread and Zigbee'] },
    { at: EX.p, color: C.cyan, title: 'P4 · no radio', lines: ['two fast cores', 'made for screens and cameras'] },
    { at: EX.sheets, color: C.amber, title: 'one datasheet per chip', lines: ['each starts with the same section:', 'how its names work'] },
  ];
  const pStarts = [t0, ...panels.map((p) => p.at - 0.25)];
  return (
    <AbsoluteFill>
      <Title t={t} at={t0 + 0.2}>The ESP32 family</Title>
      <div style={{ position: 'absolute', top: 120, width: '100%', textAlign: 'center', ...fadeUp(after(t, EX.ten, 0.5)) }}>
        <span style={{ fontFamily: FONT.sans, fontSize: 36, color: C.muted }}>
          ESP-IDF v6.0 supports <b style={{ color: C.ink, fontSize: 44 }}>10</b> of them
        </span>
      </div>
      {GROUPS.map((g, gi) => {
        const items = xs.filter((i) => i.g === gi);
        const gx = x0 + items[0].x;
        const gw = items[items.length - 1].x + TW - items[0].x;
        const glowL = gi > 0 ? after(t, EX.letters, 0.5) * (1 - after(t, EX.s - 0.2, 0.5)) : 0;
        return (
          <div key={g.key} style={{ position: 'absolute', left: gx, top: 210, width: gw, textAlign: 'center', opacity: after(t, EX.family + gi * 0.2, 0.5) * (0.35 + 0.65 * active(gi)) }}>
            <div style={{ fontFamily: FONT.sans, fontWeight: 800, fontSize: gi === 0 ? 40 : 58, color: C.ink, textShadow: glowL > 0 ? `0 0 ${30 * glowL}px ${hexA(C.amber, 0.9)}` : undefined, transform: `scale(${1 + 0.15 * glowL})` }}>
              {g.key}
            </div>
            <div style={{ height: 3, background: hexA(C.cyan, 0.5), marginTop: 6, borderRadius: 2 }} />
          </div>
        );
      })}
      {xs.map((it, i) => {
        const p = after(t, EX.family + 0.15 * i, 0.45);
        const a = active(it.g);
        const mine = it.name === 'ESP32-S3' ? after(t, EX.s3, 0.5) : 0;
        const sheet = after(t, EX.sheets + 0.12 * i, 0.4);
        return (
          <div key={it.name} style={{ position: 'absolute', left: x0 + it.x, top: 300, opacity: p * (0.3 + 0.7 * a), transform: `translateY(${(1 - p) * 30}px)` }}>
            <ChipTile w={TW} name={it.name} lit={Math.max(mine, a > 0.9 && t >= EX.esp32 - 0.2 && t < EX.sheets - 0.2 ? 0.5 : 0)} color={mine > 0 ? C.amber : C.cyan} />
            {mine > 0 && (
              <div style={{ position: 'absolute', top: TW + 6, width: TW, textAlign: 'center', ...fadeUp(mine) }}>
                <Pill color={C.amber} size={20}>my board</Pill>
              </div>
            )}
            {sheet > 0 && (
              <div style={{ position: 'absolute', left: TW * 0.55, top: -TW * 0.25, ...fadeUp(sheet, 20), filter: 'drop-shadow(0 8px 16px rgba(0,0,0,.6))' }}>
                <DocIcon w={56} />
              </div>
            )}
          </div>
        );
      })}
      {panels.map((pn, i) => (
        <Sub key={i} t={t} starts={pStarts} i={i + 1}>
          <div style={{ position: 'absolute', top: 560, width: '100%', display: 'flex', justifyContent: 'center' }}>
            <Panel color={pn.color} style={{ padding: '30px 48px', minWidth: 900, textAlign: 'center' }} lit={0.6}>
              <div style={{ fontFamily: FONT.sans, fontSize: 50, fontWeight: 800, color: pn.color }}>{pn.title}</div>
              {pn.lines.map((l, j) => (
                <div key={j} style={{ fontFamily: FONT.sans, fontSize: 36, color: C.ink, marginTop: 12 }}>{l}</div>
              ))}
            </Panel>
          </div>
        </Sub>
      ))}
    </AbsoluteFill>
  );
};

// ── memory ─────────────────────────────────────────────────────────────────

const MemoryView: React.FC<{ t: number }> = ({ t }) => {
  const t0 = sceneStart('memory');
  const off = after(t, EX.powerOff, 0.4) * (1 - after(t, EX.shelf - 0.3, 0.4));
  const deskBooks = after(t, EX.ram, 0.5) * (1 - after(t, EX.powerOff + 0.2, 0.5)) + after(t, EX.shelf + 0.3, 0.5);
  const tableBooks = after(t, EX.psram, 0.5);
  const roomEnd = EX.sizes - 0.3;
  const lab = (at: number, x: number, y: number, color: string, title: string, sub: string[], align: 'left' | 'center' = 'center') => (
    <div style={{ position: 'absolute', left: x - 260, top: y, width: 520, textAlign: align, ...fadeUp(after(t, at, 0.5)) }}>
      <div style={{ fontFamily: FONT.sans, fontSize: 44, fontWeight: 800, color, textShadow: `0 0 20px ${hexA(color, 0.6)}` }}>{title}</div>
      {sub.map((s, i) => (
        <div key={i} style={{ fontFamily: FONT.sans, fontSize: 28, color: C.ink, marginTop: 6 }}>{s}</div>
      ))}
    </div>
  );
  return (
    <AbsoluteFill>
      <Title t={t} at={t0 + 0.2}>Three kinds of memory</Title>
      <Sub t={t} starts={[t0, roomEnd]} i={0}>
        <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
          <Room shelf={after(t, EX.shelf, 0.6)} desk={after(t, EX.desk, 0.6)} table={after(t, EX.table, 0.6)} deskBooks={clamp01(deskBooks)} tableBooks={tableBooks} dim={off} />
          {/* flashing writes the shelf */}
          {after(t, EX.flashWrite, 0.4) > 0 && (
            <g opacity={after(t, EX.flashWrite, 0.4) * (1 - after(t, EX.table - 0.3, 0.4))}>
              <path d="M 640 300 L 600 360 L 630 360 L 590 430" fill="none" stroke={FLASH_C} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 12px ${hexA(FLASH_C, 0.9)})` }} />
              <text x={660} y={330} style={mono(26, FLASH_C, { fontWeight: 700 })}>flashing writes here</text>
            </g>
          )}
        </svg>
        {/* the power switch */}
        <div style={{ position: 'absolute', right: 120, top: 150, opacity: after(t, EX.powerOff - 0.8, 0.4) * (1 - after(t, EX.shelf + 1.5, 0.5)), display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ fontFamily: FONT.sans, fontSize: 30, color: off > 0.5 ? RED : GREEN }}>{off > 0.5 ? 'power off' : 'power on'}</span>
          <div style={{ width: 92, height: 46, borderRadius: 23, background: off > 0.5 ? hexA(RED, 0.3) : hexA(GREEN, 0.3), border: `2px solid ${off > 0.5 ? RED : GREEN}`, position: 'relative' }}>
            <div style={{ position: 'absolute', top: 5, left: 5 + (1 - off) * 46, width: 32, height: 32, borderRadius: 16, background: C.ink }} />
          </div>
        </div>
        {lab(EX.ram, 920, 300, RAM_C, 'RAM', ['working memory · fast', 'inside the chip'])}
        <div style={{ position: 'absolute', left: 660, top: 450, width: 520, textAlign: 'center', ...fadeUp(after(t, EX.forgets, 0.4)), opacity: after(t, EX.forgets, 0.4) * (1 - after(t, EX.shelf + 1.5, 0.4)) }}>
          <Pill color={RED} size={28}>power off → RAM forgets</Pill>
        </div>
        {lab(EX.shelf, 340, 150, FLASH_C, 'flash', ['your program · kept with the power off'])}
        {lab(EX.psram, 1540, 330, PSRAM_C, 'PSRAM', ['extra working memory · much bigger', 'a step away, so slower'])}
        {/* what PSRAM stands for */}
        <div style={{ position: 'absolute', left: 700, top: 96, width: 1120, opacity: after(t, EX.psDef, 0.5) * (1 - after(t, EX.sizes - 0.4, 0.4)), transform: `translateY(${(1 - after(t, EX.psDef, 0.5)) * 16}px)` }}>
          <Panel color={PSRAM_C} style={{ padding: '20px 34px' }} lit={0.6}>
            <div style={{ fontFamily: FONT.sans, fontSize: 46, fontWeight: 800, color: C.ink }}>
              <span style={{ color: PSRAM_C }}>P</span>seudo-<span style={{ color: PSRAM_C }}>S</span>tatic <span style={{ color: PSRAM_C }}>RAM</span>
            </div>
            <div style={{ fontFamily: FONT.sans, fontSize: 28, color: C.ink, marginTop: 8, opacity: after(t, EX.psRefresh, 0.5) }}>
              a cheaper kind of memory that keeps refreshing itself, on its own
            </div>
            <div style={{ fontFamily: FONT.sans, fontSize: 28, color: GREEN, marginTop: 4, opacity: after(t, EX.psRefresh + 2.5, 0.5) }}>
              to your program, it works just like ordinary RAM
            </div>
            <div style={{ fontFamily: FONT.sans, fontSize: 24, color: C.muted, marginTop: 10, opacity: after(t, EX.later, 0.5) }}>
              more on RAM, PSRAM and memory later in the course
            </div>
          </Panel>
        </div>
        <div style={{ position: 'absolute', left: 1280, top: 470, width: 520, textAlign: 'center', ...fadeUp(after(t, EX.cleared, 0.4)) }}>
          <Pill color={RED} size={26}>power off → forgets too</Pill>
        </div>
        <div style={{ position: 'absolute', top: 820, width: '100%', display: 'flex', justifyContent: 'center', gap: 60, ...fadeUp(after(t, EX.desk, 0.5)) }}>
          {[
            { at: EX.desk, c: RAM_C, a: 'workbench', b: 'RAM' },
            { at: EX.shelf, c: FLASH_C, a: 'bookshelf', b: 'flash' },
            { at: EX.table, c: PSRAM_C, a: 'side table', b: 'PSRAM' },
          ].map((m, i) => (
            <div key={i} style={{ ...fadeUp(after(t, m.at, 0.5)), fontFamily: FONT.sans, fontSize: 32, color: C.muted }}>
              {m.a} = <b style={{ color: m.c }}>{m.b}</b>
            </div>
          ))}
        </div>
      </Sub>
      <Sub t={t} starts={[t0, roomEnd]} i={1}>
        <div style={{ position: 'absolute', left: 230, top: 200, width: 1460 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 30, ...fadeUp(after(t, EX.sizes, 0.5)) }}>
            <div style={{ width: 300, fontFamily: FONT.sans, fontSize: 40, fontWeight: 800, color: RAM_C }}>RAM</div>
            <Blocks n={1} color={RAM_C} size={22} />
            <div style={{ ...mono(36, C.ink, { fontWeight: 700 }), opacity: after(t, EX.kb512, 0.4) }}>512 KB</div>
            <div style={{ fontFamily: FONT.sans, fontSize: 28, color: C.muted, opacity: after(t, EX.kb512 + 0.5, 0.4) }}>the same on every ESP32-S3</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 30, marginTop: 50, ...fadeUp(after(t, EX.change, 0.5)) }}>
            <div style={{ width: 300, fontFamily: FONT.sans, fontSize: 40, fontWeight: 800, color: FLASH_C }}>flash</div>
            <Blocks n={32} color={FLASH_C} size={22} gap={3} p={after(t, EX.x32 - 1.2, 1.4)} />
            <div style={{ ...mono(36, C.ink, { fontWeight: 700 }) }}>16 MB</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 30, marginTop: 50, ...fadeUp(after(t, EX.change + 0.6, 0.5)) }}>
            <div style={{ width: 300, fontFamily: FONT.sans, fontSize: 40, fontWeight: 800, color: PSRAM_C }}>PSRAM</div>
            <Blocks n={16} color={PSRAM_C} size={22} gap={3} p={after(t, EX.change + 0.6, 1.0)} />
            <div style={{ ...mono(36, C.ink, { fontWeight: 700 }) }}>8 MB</div>
          </div>
          <div style={{ position: 'absolute', right: 40, top: -40, ...fadeUp(after(t, EX.x32, 0.5), 30) }}>
            <span style={{ ...GRAD_TEXT, fontFamily: FONT.sans, fontSize: 130, fontWeight: 900 }}>×32</span>
          </div>
          <div style={{ marginTop: 50, fontFamily: FONT.sans, fontSize: 30, color: C.muted, ...fadeUp(after(t, EX.change + 1.2, 0.5)) }}>
            ■ = 512 KB · flash and PSRAM change from board to board (shown: an N16R8)
          </div>
        </div>
        <div style={{ position: 'absolute', top: 760, width: '100%', ...fadeUp(after(t, EX.inName, 0.5)) }}>
          <PartNumber size={72} lit={[0, 0, 0, after(t, EX.inName + 0.6, 0.4), after(t, EX.inName + 0.9, 0.4)]} dim={1} />
          <div style={{ display: 'flex', justifyContent: 'center', gap: 50, marginTop: 26 }}>
            <span style={{ fontFamily: FONT.sans, fontSize: 30, color: C.muted, opacity: after(t, EX.inName + 0.2, 0.4) }}>
              RAM: not in the name <Check ok={false} size={30} />
            </span>
            <span style={{ fontFamily: FONT.sans, fontSize: 30, color: C.ink, opacity: after(t, EX.inName + 0.8, 0.4) }}>
              flash <b style={{ color: FLASH_C }}>N16</b> and PSRAM <b style={{ color: PSRAM_C }}>R8</b> are <Check ok size={30} />
            </span>
          </div>
        </div>
      </Sub>
    </AbsoluteFill>
  );
};

// ── decode ─────────────────────────────────────────────────────────────────

const ModInside: React.FC<{ w: number; t: number }> = ({ w, t }) => {
  const h = w * (18 / 25.5);
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <Defs />
      <rect x={0} y={0} width={w} height={h} rx={12} fill="url(#cabModPcb)" stroke="#2f4a46" strokeWidth={3} />
      <Qfn cx={w * 0.33} cy={h * 0.5} s={h * 0.52} label="S3R8" sub="ESP32" pins={11} glow={after(t, EX.s3r8, 0.5)} color={PSRAM_C} fontScale={1.1} />
      <FlashChip cx={w * 0.7} cy={h * 0.45} w={h * 0.32} h={h * 0.4} label="16MB" glow={after(t, EX.sepFlash, 0.5)} />
    </svg>
  );
};

const DecodeView: React.FC<{ t: number }> = ({ t }) => {
  const t0 = sceneStart('decode');
  const starts = [t0, EX.segFamily - 0.2, EX.segWroom - 0.2, EX.segVer - 0.2, EX.segN - 0.2, EX.segR - 0.2, EX.n4 - 0.2, EX.inside - 0.2, EX.trap - 0.2];
  const segLit = (i: number) => {
    const ranges: [number, number][] = [
      [EX.segFamily, EX.segWroom],
      [EX.segWroom, EX.segVer],
      [EX.segVer, EX.segN],
      [EX.segN, EX.segR],
      [EX.segR, EX.n4],
    ];
    const [a, b] = ranges[i];
    const lit = after(t, a - 0.2, 0.35) * (1 - after(t, b - 0.2, 0.35));
    const late = i >= 3 ? after(t, EX.inside - 0.2, 0.35) * (1 - after(t, EX.trap - 0.2, 0.35)) : 0;
    const trap = i === 4 ? after(t, EX.trap - 0.2, 0.35) : 0;
    return Math.max(lit, late, trap);
  };
  const reading = t >= EX.segFamily - 0.2;
  const pins = ['IO4', 'IO5', 'IO6', 'IO35', 'IO36', 'IO37', 'IO38', 'IO7'];
  const trapHot = after(t, EX.pins3, 0.4);
  const cross = after(t, EX.cant, 0.4);
  const fixOk = after(t, EX.fix + 1.0, 0.4);
  const rows = [
    { name: 'N4', flash: 4, psram: 0, at: EX.n4 },
    { name: 'N8R2', flash: 8, psram: 2, at: EX.n8r2 },
    { name: 'N16R8', flash: 16, psram: 8, at: EX.n8r2 + 2.2 },
  ];
  return (
    <AbsoluteFill>
      <Title t={t} at={t0 + 0.2}>Reading the name</Title>
      <div style={{ position: 'absolute', top: 150, width: '100%', ...fadeUp(after(t, t0 + 0.3, 0.6)) }}>
        <PartNumber size={100} lit={[0, 1, 2, 3, 4].map(segLit)} dim={reading ? 1 : 0} />
      </div>
      {/* 1 family */}
      <Sub t={t} starts={starts} i={1}>
        <div style={{ position: 'absolute', top: 400, width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 60 }}>
          <ChipTile w={260} name="ESP32-S3" lit={0.6} />
          <div>
            <div style={{ fontFamily: FONT.sans, fontSize: 60, fontWeight: 800, color: C.cyan }}>the chip family</div>
            <div style={{ fontFamily: FONT.sans, fontSize: 36, color: C.ink, marginTop: 12 }}>this module has an S3 inside</div>
          </div>
        </div>
      </Sub>
      {/* 2 WROOM vs MINI */}
      <Sub t={t} starts={starts} i={2}>
        <div style={{ position: 'absolute', top: 380, width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 120 }}>
          <div style={{ textAlign: 'center' }}>
            <ModuleTop w={380} />
            <div style={{ fontFamily: FONT.sans, fontSize: 44, fontWeight: 800, color: C.ink, marginTop: 16 }}>WROOM</div>
            <div style={{ fontFamily: FONT.sans, fontSize: 30, color: C.muted }}>larger · room for extra memory</div>
          </div>
          <div style={{ textAlign: 'center', ...fadeUp(after(t, EX.mini, 0.5)) }}>
            <ModuleTop w={240} name="ESP32-S3-MINI-1" />
            <div style={{ fontFamily: FONT.sans, fontSize: 44, fontWeight: 800, color: C.ink, marginTop: 16 }}>MINI</div>
            <div style={{ fontFamily: FONT.sans, fontSize: 30, color: C.muted }}>small</div>
          </div>
        </div>
      </Sub>
      {/* 3 version, U */}
      <Sub t={t} starts={starts} i={3}>
        <div style={{ position: 'absolute', top: 390, width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 80 }}>
          <ModuleTop w={480} connector={after(t, EX.u + 1.2, 0.6)} name={t >= EX.u + 1.5 ? 'ESP32-S3-WROOM-1U' : 'ESP32-S3-WROOM-1'} />
          <div style={{ width: 640 }}>
            <div style={{ fontFamily: FONT.sans, fontSize: 52, fontWeight: 800, color: C.ink }}>1 = the module’s version</div>
            <div style={{ fontFamily: FONT.sans, fontSize: 34, color: C.muted, marginTop: 16 }}>antenna printed on the module</div>
            <div style={{ ...fadeUp(after(t, EX.u, 0.5)), marginTop: 36 }}>
              <div style={{ fontFamily: FONT.sans, fontSize: 52, fontWeight: 800, color: C.amber }}>1U</div>
              <div style={{ fontFamily: FONT.sans, fontSize: 34, color: C.ink, marginTop: 6 }}>a connector for an outside antenna</div>
            </div>
          </div>
        </div>
      </Sub>
      {/* 4 N16 */}
      <Sub t={t} starts={starts} i={4}>
        <div style={{ position: 'absolute', left: 260, top: 400, width: 1400 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 30 }}>
            <span style={{ ...mono(90, FLASH_C, { fontWeight: 800 }) }}>N16</span>
            <span style={{ fontFamily: FONT.sans, fontSize: 56, fontWeight: 800, color: C.ink }}>= 16 MB of flash</span>
          </div>
          <div style={{ marginTop: 24 }}>
            <Blocks n={16} color={FLASH_C} size={46} gap={8} p={after(t, EX.segN + 0.8, 1)} />
            <div style={{ ...mono(22, C.muted), marginTop: 8 }}>■ = 1 MB</div>
          </div>
          <div style={{ display: 'flex', gap: 40, marginTop: 44 }}>
            <div style={fadeUp(after(t, EX.nNormal, 0.5))}>
              <Pill color={GREEN} size={30}>N = normal temperatures · up to 85 °C</Pill>
            </div>
            <div style={fadeUp(after(t, EX.hHigh, 0.5))}>
              <Pill color={C.amber} size={30}>H = high · up to 105 °C</Pill>
            </div>
          </div>
        </div>
      </Sub>
      {/* 5 R8 */}
      <Sub t={t} starts={starts} i={5}>
        <div style={{ position: 'absolute', left: 260, top: 400, width: 1400 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 30 }}>
            <span style={{ ...mono(90, PSRAM_C, { fontWeight: 800 }) }}>R8</span>
            <span style={{ fontFamily: FONT.sans, fontSize: 56, fontWeight: 800, color: C.ink }}>= 8 MB of PSRAM</span>
          </div>
          <div style={{ marginTop: 24 }}>
            <Blocks n={8} color={PSRAM_C} size={46} gap={8} p={after(t, EX.segR + 0.6, 0.8)} />
            <div style={{ ...mono(22, C.muted), marginTop: 8 }}>■ = 1 MB</div>
          </div>
          <div style={{ marginTop: 44, ...fadeUp(after(t, EX.noR, 0.5)) }}>
            <Pill color={C.muted} size={30}>no R = no PSRAM</Pill>
          </div>
        </div>
      </Sub>
      {/* 6 examples */}
      <Sub t={t} starts={starts} i={6}>
        <div style={{ position: 'absolute', left: 300, top: 380, width: 1400 }}>
          {rows.map((r, i) => (
            <div key={r.name} style={{ display: 'flex', alignItems: 'center', gap: 30, marginTop: i ? 34 : 0, ...fadeUp(after(t, r.at, 0.5)) }}>
              <span style={{ ...mono(52, C.ink, { fontWeight: 800 }), width: 230 }}>{r.name}</span>
              <div style={{ width: 620 }}>
                <Blocks n={r.flash} color={FLASH_C} size={30} gap={5} />
                {r.psram > 0 ? (
                  <div style={{ marginTop: 8 }}>
                    <Blocks n={r.psram} color={PSRAM_C} size={30} gap={5} />
                  </div>
                ) : (
                  <div style={{ fontFamily: FONT.sans, fontSize: 24, color: C.muted, marginTop: 8, height: 30 }}>no PSRAM</div>
                )}
              </div>
              <span style={{ fontFamily: FONT.sans, fontSize: 30, color: C.ink }}>
                <b style={{ color: FLASH_C }}>{r.flash} MB</b> flash{r.psram ? <> · <b style={{ color: PSRAM_C }}>{r.psram} MB</b> PSRAM</> : null}
              </span>
            </div>
          ))}
        </div>
      </Sub>
      {/* 7 inside: S3R8 + flash */}
      <Sub t={t} starts={starts} i={7}>
        <div style={{ position: 'absolute', top: 360, width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 70 }}>
          <div style={{ filter: 'drop-shadow(0 20px 50px rgba(0,0,0,.6))' }}>
            <ModInside w={620} t={t} />
          </div>
          <div style={{ width: 700 }}>
            <div style={{ ...fadeUp(after(t, EX.s3r8, 0.5)) }}>
              <div style={{ ...mono(54, PSRAM_C, { fontWeight: 800 }) }}>ESP32-S3R8</div>
              <div style={{ fontFamily: FONT.sans, fontSize: 34, color: C.ink, marginTop: 8 }}>an S3 with 8 MB of PSRAM inside the chip</div>
            </div>
            <div style={{ marginTop: 44, ...fadeUp(after(t, EX.sepFlash, 0.5)) }}>
              <div style={{ ...mono(54, FLASH_C, { fontWeight: 800 }) }}>16 MB flash</div>
              <div style={{ fontFamily: FONT.sans, fontSize: 34, color: C.ink, marginTop: 8 }}>a separate chip on the module</div>
            </div>
          </div>
        </div>
      </Sub>
      {/* 8 the trap */}
      <Sub t={t} starts={starts} i={8}>
        <div style={{ position: 'absolute', top: 380, width: '100%', textAlign: 'center' }}>
          <div style={{ fontFamily: FONT.sans, fontSize: 46, fontWeight: 800, color: C.pink, ...fadeUp(after(t, EX.trap, 0.5)) }}>R8 and your wiring</div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 22, marginTop: 50 }}>
            {pins.map((p, i) => {
              const bad = i >= 3 && i <= 5;
              const hot = bad ? trapHot : 0;
              const ok = !bad ? fixOk : 0;
              const col = bad ? (cross > 0.5 ? RED : C.pink) : ok > 0.5 ? GREEN : C.muted;
              return (
                <div key={p} style={{ width: 150, ...fadeUp(after(t, EX.trap + 0.3 + i * 0.08, 0.4)) }}>
                  <div style={{ height: 120, borderRadius: 14, border: `3px solid ${hexA(col, 0.4 + 0.6 * Math.max(hot, ok))}`, background: hexA(col, 0.08 + 0.18 * Math.max(hot, ok)), display: 'grid', placeItems: 'center', position: 'relative', boxShadow: hot ? `0 0 ${30 * hot}px ${hexA(col, 0.6)}` : undefined }}>
                    <div style={{ width: 34, height: 34, borderRadius: 17, background: '#d8b45a', boxShadow: 'inset 0 0 0 9px #6d5520' }} />
                    {bad && cross > 0 && <div style={{ position: 'absolute', fontFamily: FONT.sans, fontSize: 110, fontWeight: 800, color: RED, opacity: cross, textShadow: `0 0 20px ${hexA(RED, 0.8)}` }}>✗</div>}
                  </div>
                  <div style={{ ...mono(32, col, { fontWeight: 700 }), marginTop: 12 }}>{p}</div>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 40, display: 'flex', justifyContent: 'center', gap: 40 }}>
            <div style={fadeUp(after(t, EX.pins3 + 1.2, 0.5))}>
              <Pill color={RED} size={30}>35, 36, 37: wired to the PSRAM inside</Pill>
            </div>
            <div style={fadeUp(fixOk)}>
              <Pill color={GREEN} size={30}>use other pins for LEDs and buttons</Pill>
            </div>
          </div>
        </div>
      </Sub>
    </AbsoluteFill>
  );
};

// ── which one is yours: the lid ────────────────────────────────────────────

const LidView: React.FC<{ t: number }> = ({ t }) => {
  const t0 = sceneStart('lid');
  const ring = (x: number, y: number, w: number, h: number, c: string, at: number) => (
    <rect x={x} y={y} width={w} height={h} rx={12} fill={hexA(c, 0.12 * after(t, at, 0.4))} stroke={c} strokeWidth={5} opacity={after(t, at, 0.4)} style={{ filter: `drop-shadow(0 0 12px ${hexA(c, 0.9)})` }} />
  );
  return (
    <AbsoluteFill>
      <Title t={t} at={t0 + 0.2}>Which one is yours?</Title>
      <div style={{ position: 'absolute', left: 285, top: 150, width: 1350, height: 600, borderRadius: 20, overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,.7)', ...fadeUp(after(t, t0 + 0.3, 0.6), 30) }}>
        <Img src={staticFile('chips-and-boards/board.jpg')} style={{ width: 1350, height: 600, display: 'block' }} />
        <svg width={1350} height={600} style={{ position: 'absolute', inset: 0 }}>
          {ring(1078, 170, 90, 350, C.cyan, EX.lidName)}
          {ring(824, 218, 52, 124, C.amber, EX.lidCode)}
        </svg>
      </div>
      <div style={{ position: 'absolute', top: 790, width: '100%', display: 'flex', justifyContent: 'center', gap: 30 }}>
        <div style={fadeUp(after(t, EX.lidName, 0.5))}><Pill color={C.cyan} size={30}>ESP32-S3-WROOM-1: the module’s name</Pill></div>
        <div style={fadeUp(after(t, EX.lidCode, 0.5))}><Pill color={C.amber} size={30}>N16R8: the memory code</Pill></div>
      </div>
      <div style={{ position: 'absolute', top: 880, width: '100%', textAlign: 'center', ...fadeUp(after(t, EX.ask, 0.5)) }}>
        <span style={{ fontFamily: FONT.sans, fontSize: 34, color: C.ink }}>to be sure: <b style={{ color: C.amber }}>ask the board itself</b></span>
      </div>
    </AbsoluteFill>
  );
};

// ── what a new project uses ────────────────────────────────────────────────

const ProjectView: React.FC<{ t: number }> = ({ t }) => {
  const t0 = sceneStart('project');
  return (
    <AbsoluteFill>
      <Title t={t} at={t0 + 0.2}>What a new project uses</Title>
      <div style={{ position: 'absolute', left: 260, top: 220, width: 1400 }}>
        <div style={{ fontFamily: FONT.sans, fontSize: 34, color: C.muted, ...fadeUp(after(t, t0 + 0.4, 0.5)) }}>on this board (N16R8)</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 30, marginTop: 24, ...fadeUp(after(t, t0 + 0.6, 0.5)) }}>
          <div style={{ width: 200, fontFamily: FONT.sans, fontSize: 40, fontWeight: 800, color: FLASH_C }}>flash</div>
          <div style={{ position: 'relative' }}>
            <Blocks n={16} color={FLASH_C} size={50} gap={8} />
            <div style={{ position: 'absolute', inset: 0, opacity: after(t, EX.proj2, 0.5) }}>
              <Blocks n={2} total={16} color={C.amber} size={50} gap={8} />
            </div>
          </div>
          <span style={{ ...mono(36, C.ink, { fontWeight: 700 }) }}>16 MB</span>
        </div>
        <div style={{ marginLeft: 230, marginTop: 14, ...fadeUp(after(t, EX.proj2, 0.5)) }}>
          <Pill color={C.amber} size={30}>a new project uses 2 MB</Pill>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 30, marginTop: 50, ...fadeUp(after(t, t0 + 0.8, 0.5)) }}>
          <div style={{ width: 200, fontFamily: FONT.sans, fontSize: 40, fontWeight: 800, color: PSRAM_C }}>PSRAM</div>
          <Blocks n={8} color={PSRAM_C} size={50} gap={8} hatch={t >= EX.projNone} />
          <span style={{ ...mono(36, C.ink, { fontWeight: 700 }) }}>8 MB</span>
        </div>
        <div style={{ marginLeft: 230, marginTop: 14, ...fadeUp(after(t, EX.projNone, 0.5)) }}>
          <Pill color={C.muted} size={30}>a new project doesn’t use it</Pill>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 260, top: 720, width: 1400, ...fadeUp(after(t, EX.warn, 0.5)) }}>
        <div style={{ ...mono(22, C.muted), marginBottom: 10 }}>the warning from the last video</div>
        <div style={{ background: '#0b0818', border: `2px solid ${hexA(C.amber, 0.5)}`, borderRadius: 14, padding: '18px 24px', ...mono(21, '#e6d36a'), whiteSpace: 'nowrap', overflow: 'hidden' }}>
          W (228) spi_flash: Detected size(16384k) larger than the size in the binary image header(2048k).
        </div>
      </div>
      <div style={{ position: 'absolute', top: 905, width: '100%', textAlign: 'center', ...fadeUp(after(t, EX.setting, 0.5)) }}>
        <Pill color={C.cyan} size={32}>⚙ how much a program uses: a setting in each project</Pill>
      </div>
    </AbsoluteFill>
  );
};

// ── outro ──────────────────────────────────────────────────────────────────

const OutroView: React.FC<{ t: number }> = ({ t }) => {
  const t0 = sceneStart('outro');
  const rows = [
    { at: EX.rFamily, k: 'ESP32-S3', v: 'the family: the letter after ESP32', c: C.cyan },
    { at: EX.rFlash, k: 'N16', v: '16 MB of flash', c: FLASH_C },
    { at: EX.rPsram, k: 'R8', v: '8 MB of PSRAM', c: PSRAM_C },
    { at: EX.rSheet, k: 'datasheet §1', v: 'how the names work · every variant', c: C.ink },
  ];
  const go = after(t, EX.go, 0.6);
  return (
    <AbsoluteFill>
      <Title t={t} at={t0 + 0.2}>Chips and boards</Title>
      <div style={{ opacity: 1 - go }}>
        <div style={{ position: 'absolute', top: 160, width: '100%', ...fadeUp(after(t, t0 + 0.3, 0.6)) }}>
          <PartNumber size={84} />
        </div>
        <div style={{ position: 'absolute', left: 400, top: 360, width: 1120 }}>
          {rows.map((r, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 30, marginTop: i ? 26 : 0, ...fadeUp(after(t, r.at, 0.5)) }}>
              <span style={{ ...mono(44, r.c, { fontWeight: 800 }), width: 330, textAlign: 'right' }}>{r.k}</span>
              <span style={{ fontFamily: FONT.sans, fontSize: 40, color: C.ink }}>→ {r.v}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: 'absolute', top: 380, width: '100%', textAlign: 'center', opacity: go, transform: `scale(${0.9 + 0.1 * go})` }}>
        <div style={{ ...mono(30, C.muted), letterSpacing: '.3em', textTransform: 'uppercase' }}>next up</div>
        <div style={{ ...GRAD_TEXT, fontFamily: FONT.sans, fontSize: 120, fontWeight: 900, marginTop: 10 }}>Basic GPIO</div>
      </div>
    </AbsoluteFill>
  );
};

// ── all views ──────────────────────────────────────────────────────────────

/** Where each animated view starts; null = the take is on screen (drawn elsewhere). */
const VIEWS: [number, React.FC<{ t: number }> | null][] = [
  [sceneStart('want'), WantView],
  [sceneStart('parts'), PartsView],
  [sceneStart('family'), FamilyView],
  [sceneStart('memory'), MemoryView],
  [sceneStart('decode'), DecodeView],
  [TAKE_PARTS[0][0], null],
  [sceneStart('lid'), LidView],
  [TAKE_PARTS[1][0], null],
  [sceneStart('project'), ProjectView],
  [sceneStart('outro'), OutroView],
];
const STARTS = VIEWS.map((v) => v[0]);

export const ChipsScenes: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill>
    {VIEWS.map(([, V], i) => {
      if (!V) return null;
      const op = viewWeight(t, STARTS, i, 0.5);
      if (op <= 0.001) return null;
      return (
        <AbsoluteFill key={i} style={{ opacity: op }}>
          <V t={t} />
        </AbsoluteFill>
      );
    })}
  </AbsoluteFill>
);

export { sceneEnd };
