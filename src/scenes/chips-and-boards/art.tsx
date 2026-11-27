/**
 * chips-and-boards: the drawings. Every part is plain SVG in its own coordinate space; the
 * scenes place, scale and animate them from the timeline's cues.
 *
 *   DevBoard     a generic ESP32-S3 dev board, top view (1200 × 470): USB-C, USB-to-serial chip,
 *                BOOT / RST buttons, two pin headers, the WROOM-1 module with a lid that lifts
 *   ChipTile     a QFN chip with pins, its name on top
 *   ModuleTop    the WROOM-1 lid as printed (logo, name, QR), antenna or connector
 *   DocIcon      a datasheet page
 *   Room         desk / bookshelf / side table (RAM / flash / PSRAM)
 */
import React from 'react';
import { C, FONT, hexA } from '../../theme/palette';
import { clamp01, mono } from '../intro/kit';

export const RAM_C = C.cyan;
export const FLASH_C = C.magenta;
export const PSRAM_C = C.amber;

/** deterministic pseudo-random 0..1 */
export const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// ── small parts ────────────────────────────────────────────────────────────

/** A QFN chip body with pins on four sides, centred on (cx, cy). */
export const Qfn: React.FC<{ cx: number; cy: number; s: number; label?: string; sub?: string; glow?: number; pins?: number; color?: string; fontScale?: number }> = ({
  cx, cy, s, label, sub, glow = 0, pins = 10, color = C.cyan, fontScale = 1,
}) => {
  const half = s / 2;
  const pin = s / (pins * 2 + 1);
  const pl = s * 0.07;
  const sides = [0, 1, 2, 3];
  return (
    <g>
      {glow > 0 && <rect x={cx - half - 14} y={cy - half - 14} width={s + 28} height={s + 28} rx={16} fill="none" stroke={color} strokeWidth={4} opacity={glow} style={{ filter: `drop-shadow(0 0 18px ${hexA(color, 0.9)})` }} />}
      {sides.map((sd) =>
        Array.from({ length: pins }, (_, i) => {
          const o = -half + pin * (1.5 + i * 2);
          const [x, y, w, h] =
            sd === 0 ? [cx + o, cy - half - pl, pin, pl] : sd === 1 ? [cx + half, cy + o, pl, pin] : sd === 2 ? [cx + o, cy + half, pin, pl] : [cx - half - pl, cy + o, pl, pin];
          return <rect key={`${sd}-${i}`} x={x} y={y} width={w} height={h} fill="#c9ccd6" />;
        }),
      )}
      <rect x={cx - half} y={cy - half} width={s} height={s} rx={s * 0.05} fill="#15161c" stroke="#2a2c36" strokeWidth={2} />
      <circle cx={cx - half + s * 0.12} cy={cy - half + s * 0.12} r={s * 0.035} fill="#2c2e38" />
      {label && (
        <text x={cx} y={cy + (sub ? -s * 0.02 : s * 0.06)} textAnchor="middle" style={mono(s * 0.15 * fontScale, '#d9dbe6', { fontWeight: 700 })}>
          {label}
        </text>
      )}
      {sub && (
        <text x={cx} y={cy + s * 0.2} textAnchor="middle" style={mono(s * 0.1 * fontScale, '#8f93a6')}>
          {sub}
        </text>
      )}
    </g>
  );
};

/** An 8-pin flash chip (WSON / SOIC look), centred. */
export const FlashChip: React.FC<{ cx: number; cy: number; w: number; h: number; label?: string; glow?: number }> = ({ cx, cy, w, h, label, glow = 0 }) => (
  <g>
    {glow > 0 && <rect x={cx - w / 2 - 12} y={cy - h / 2 - 12} width={w + 24} height={h + 24} rx={12} fill="none" stroke={FLASH_C} strokeWidth={4} opacity={glow} style={{ filter: `drop-shadow(0 0 16px ${hexA(FLASH_C, 0.9)})` }} />}
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <rect x={cx - w / 2 - 9} y={cy - h / 2 + h * (0.14 + i * 0.22)} width={9} height={h * 0.1} fill="#c9ccd6" />
        <rect x={cx + w / 2} y={cy - h / 2 + h * (0.14 + i * 0.22)} width={9} height={h * 0.1} fill="#c9ccd6" />
      </g>
    ))}
    <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={5} fill="#17181f" stroke="#2c2e38" strokeWidth={2} />
    <circle cx={cx - w / 2 + 9} cy={cy - h / 2 + 9} r={3.5} fill="#33353f" />
    {label && (
      <text x={cx} y={cy + 7} textAnchor="middle" style={mono(Math.min(20, w * 0.2), '#c6c9d6', { fontWeight: 700 })}>
        {label}
      </text>
    )}
  </g>
);

/** The antenna meander printed on a module's end. */
export const Meander: React.FC<{ x: number; y: number; w: number; h: number; color?: string; glow?: number }> = ({ x, y, w, h, color = '#d6b25e', glow = 0 }) => {
  const n = 6;
  const step = h / n;
  let d = `M ${x + w * 0.15} ${y + h}`;
  for (let i = 0; i < n; i++) {
    const yy = y + h - step * (i + 0.5);
    d += ` L ${x + w * 0.15} ${yy} L ${x + w * 0.85} ${yy}`;
    if (i < n - 1) d += ` L ${x + w * 0.85} ${yy - step / 2} L ${x + w * 0.15} ${yy - step / 2}`;
  }
  return (
    <path d={d} fill="none" stroke={color} strokeWidth={Math.max(3, w * 0.06)} strokeLinejoin="round"
      style={glow > 0 ? { filter: `drop-shadow(0 0 ${12 * glow}px ${hexA('#ffd36b', glow)})` } : undefined} />
  );
};

/** A crystal (rounded metal can). */
export const Crystal: React.FC<{ cx: number; cy: number; w: number; h: number; glow?: number }> = ({ cx, cy, w, h, glow = 0 }) => (
  <g>
    {glow > 0 && <rect x={cx - w / 2 - 10} y={cy - h / 2 - 10} width={w + 20} height={h + 20} rx={14} fill="none" stroke={C.cyan} strokeWidth={4} opacity={glow} style={{ filter: `drop-shadow(0 0 14px ${hexA(C.cyan, 0.9)})` }} />}
    <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={h * 0.35} fill="url(#cabMetal)" stroke="#7d8394" strokeWidth={2} />
    <text x={cx} y={cy + 5} textAnchor="middle" style={mono(h * 0.32, '#3a3f4e', { fontWeight: 700 })}>40.000</text>
  </g>
);

/** A QR-code-like square (decorative). */
export const Qr: React.FC<{ x: number; y: number; s: number; seed?: number }> = ({ x, y, s, seed = 3 }) => {
  const n = 13;
  const c = s / n;
  const finder = (fx: number, fy: number) => (
    <g key={`${fx}-${fy}`}>
      <rect x={x + fx * c} y={y + fy * c} width={c * 4} height={c * 4} fill="#3a3e4c" />
      <rect x={x + fx * c + c * 0.7} y={y + fy * c + c * 0.7} width={c * 2.6} height={c * 2.6} fill="#c7cad3" />
      <rect x={x + fx * c + c * 1.3} y={y + fy * c + c * 1.3} width={c * 1.4} height={c * 1.4} fill="#3a3e4c" />
    </g>
  );
  const cells: React.ReactNode[] = [];
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const inF = (i < 5 && j < 5) || (i > n - 6 && j < 5) || (i < 5 && j > n - 6);
      if (!inF && rnd(i * 31 + j * 7 + seed) > 0.52) cells.push(<rect key={`${i}-${j}`} x={x + i * c} y={y + j * c} width={c} height={c} fill="#3a3e4c" />);
    }
  return (
    <g>
      {cells}
      {finder(0, 0)}
      {finder(n - 4, 0)}
      {finder(0, n - 4)}
    </g>
  );
};

/** The Espressif mark, simplified (three arcs in a circle). */
export const EspLogo: React.FC<{ cx: number; cy: number; r: number; color?: string }> = ({ cx, cy, r, color = '#3a3e4c' }) => (
  <g fill="none" stroke={color} strokeWidth={r * 0.18} strokeLinecap="round">
    <circle cx={cx} cy={cy} r={r} />
    <path d={`M ${cx - r * 0.55} ${cy + r * 0.45} A ${r * 0.9} ${r * 0.9} 0 0 1 ${cx + r * 0.45} ${cy - r * 0.55}`} />
    <path d={`M ${cx - r * 0.55} ${cy + r * 0.05} A ${r * 0.5} ${r * 0.5} 0 0 1 ${cx + r * 0.05} ${cy - r * 0.55}`} />
  </g>
);

export const Defs: React.FC = () => (
  <defs>
    <linearGradient id="cabMetal" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#eef0f5" />
      <stop offset="0.45" stopColor="#c3c8d4" />
      <stop offset="0.55" stopColor="#d9dde6" />
      <stop offset="1" stopColor="#9aa1b1" />
    </linearGradient>
    <linearGradient id="cabShield" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#f2f4f8" />
      <stop offset="0.35" stopColor="#cfd4de" />
      <stop offset="0.5" stopColor="#e6e9ef" />
      <stop offset="1" stopColor="#a9afbd" />
    </linearGradient>
    <linearGradient id="cabPcb" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#141a30" />
      <stop offset="1" stopColor="#0b0f1e" />
    </linearGradient>
    <linearGradient id="cabModPcb" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#1d2a2a" />
      <stop offset="1" stopColor="#122020" />
    </linearGradient>
    <pattern id="cabHatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="14" height="14" fill="transparent" />
      <line x1="0" y1="0" x2="0" y2="14" stroke={hexA(PSRAM_C, 0.55)} strokeWidth="5" />
    </pattern>
  </defs>
);

// ── the dev board ──────────────────────────────────────────────────────────

/** Board-space boxes of its parts, for callouts and the camera. */
export const BOARD = {
  w: 1200,
  h: 470,
  /** the USB-C wired to the USB-to-serial chip (bottom) and the one wired straight to the ESP32 (top) */
  usb: [0, 282, 92, 86] as const,
  usbNative: [0, 102, 92, 86] as const,
  uart: [150, 290, 70, 70] as const,
  boot: [282, 92, 58, 58] as const,
  rst: [282, 320, 58, 58] as const,
  pinsTop: [60, 14, 1080, 40] as const,
  pinsBot: [60, 416, 1080, 40] as const,
  module: [610, 92, 470, 286] as const,
  shield: [610, 92, 350, 286] as const,
  antenna: [960, 92, 120, 286] as const,
  chip: [700, 160, 150, 150] as const,
  flash: [880, 170, 56, 74] as const,
  crystal: [880, 280, 64, 34] as const,
};

/** The dev board. `lift` 0..1 takes the module's lid off; `hi` lights parts by name. */
export const DevBoard: React.FC<{
  lift?: number;
  hi?: Partial<Record<'usb' | 'usbNative' | 'uart' | 'buttons' | 'pins' | 'module' | 'crystal' | 'flash' | 'antenna' | 'chip', number>>;
  /** 0..1: light the path from each USB connector to the module */
  paths?: { serial?: number; native?: number };
  chipLabel?: string;
  chipSub?: string;
  flashLabel?: string;
}> = ({ lift = 0, hi = {}, paths = {}, chipLabel = 'ESP32-S3', chipSub, flashLabel = 'flash' }) => {
  const B = BOARD;
  const [mx, my, mw, mh] = B.module;
  const [sx, sy, sw, sh] = B.shield;
  const glow = (k: keyof typeof hi) => hi[k] ?? 0;
  const ring = (b: readonly number[], k: keyof typeof hi, color: string, r = 14) =>
    glow(k) > 0 ? (
      <rect x={b[0] - 10} y={b[1] - 10} width={b[2] + 20} height={b[3] + 20} rx={r} fill="none" stroke={color} strokeWidth={5} opacity={glow(k)}
        style={{ filter: `drop-shadow(0 0 16px ${hexA(color, 0.9)})` }} />
    ) : null;
  const pinRow = (y: number, k: string) => (
    <g key={k}>
      {Array.from({ length: 22 }, (_, i) => {
        const x = 80 + i * 49;
        return (
          <g key={i}>
            <rect x={x - 17} y={y - 17} width={34} height={34} rx={4} fill="#0a0c14" stroke="#2b3146" strokeWidth={2} />
            <circle cx={x} cy={y} r={9} fill="#d8b45a" />
            <circle cx={x} cy={y} r={4} fill="#6d5520" />
          </g>
        );
      })}
    </g>
  );
  const liftY = -lift * 330;
  const liftS = 1 + lift * 0.08;
  return (
    <g>
      {/* PCB */}
      <rect x={0} y={0} width={B.w} height={B.h} rx={22} fill="url(#cabPcb)" stroke={hexA(C.cyan, 0.35)} strokeWidth={2.5} />
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={i % 2 ? B.w - 26 : 26} cy={i < 2 ? 26 : B.h - 26} r={11} fill="#05070e" stroke="#384057" strokeWidth={3} />
      ))}
      {/* traces */}
      <g stroke={hexA('#3c5a8a', 0.5)} strokeWidth={3} fill="none">
        <path d="M 92 312 H 150" />
        <path d="M 92 338 H 150" />
        <path d="M 220 325 H 250 V 250 H 440 V 225 H 610" />
        <path d="M 92 132 H 240 V 190 H 610" />
        <path d="M 92 158 H 228 V 205 H 610" />
        <path d="M 340 121 H 470 V 150 H 610" />
        <path d="M 340 349 H 470 V 330 H 610" />
        <path d="M 260 360 V 390 H 560" />
      </g>
      {/* the two USB paths, lit */}
      {(paths.serial ?? 0) > 0 && (
        <path d="M 60 325 H 150 M 220 325 H 250 V 250 H 440 V 225 H 640" fill="none" stroke={C.cyan} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round"
          opacity={paths.serial} style={{ filter: `drop-shadow(0 0 10px ${hexA(C.cyan, 0.9)})` }} />
      )}
      {(paths.native ?? 0) > 0 && (
        <path d="M 60 145 H 234 V 198 H 640" fill="none" stroke={C.amber} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round"
          opacity={paths.native} style={{ filter: `drop-shadow(0 0 10px ${hexA(C.amber, 0.9)})` }} />
      )}
      {pinRow(34, 'top')}
      {pinRow(436, 'bot')}
      {ring(B.pinsTop, 'pins', C.pink, 10)}
      {ring(B.pinsBot, 'pins', C.pink, 10)}
      {/* two USB-C connectors */}
      {[B.usb, B.usbNative].map((u, i) => (
        <g key={i}>
          <rect x={-14} y={u[1] + 4} width={104} height={78} rx={18} fill="url(#cabMetal)" stroke="#6f7686" strokeWidth={2} />
          <rect x={6} y={u[1] + 26} width={60} height={34} rx={14} fill="#1b1d26" />
          <rect x={18} y={u[1] + 38} width={36} height={10} rx={5} fill="#5d6272" />
        </g>
      ))}
      {ring(B.usb, 'usb', C.cyan)}
      {ring(B.usbNative, 'usbNative', C.amber)}
      {/* USB-to-serial chip */}
      <Qfn cx={185} cy={325} s={62} pins={5} label="USB" sub="serial" fontScale={1.2} />
      {ring(B.uart, 'uart', C.cyan)}
      {/* regulator, LED, passives */}
      <rect x={232} y={398} width={44} height={22} rx={3} fill="#1a1b22" stroke="#33353f" />
      <rect x={180} y={232} width={22} height={12} rx={3} fill="#ff4b3a" opacity={0.9} style={{ filter: 'drop-shadow(0 0 8px rgba(255,75,58,.8))' }} />
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x={380 + (i % 5) * 34} y={i < 5 ? 248 : 286} width={18} height={9} rx={2} fill={i % 3 ? '#a77a4d' : '#6b6f7c'} />
      ))}
      {/* buttons */}
      {[B.boot, B.rst].map((b, i) => (
        <g key={i}>
          <rect x={b[0]} y={b[1]} width={b[2]} height={b[3]} rx={8} fill="url(#cabMetal)" stroke="#6f7686" strokeWidth={2} />
          <circle cx={b[0] + b[2] / 2} cy={b[1] + b[3] / 2} r={16} fill="#1b1d26" />
          <text x={b[0] + b[2] / 2} y={i ? b[1] + b[3] + 30 : b[1] - 14} textAnchor="middle" style={mono(20, '#cfd3e2', { fontWeight: 700 })}>
            {i ? 'RST' : 'BOOT'}
          </text>
        </g>
      ))}
      {ring([B.boot[0], B.boot[1] - 34, B.boot[2], B.rst[1] + B.rst[3] + 40 - (B.boot[1] - 34)], 'buttons', C.amber)}
      {/* module: its own PCB, the inside, the antenna end */}
      <rect x={mx} y={my} width={mw} height={mh} rx={8} fill="url(#cabModPcb)" stroke="#2f4a46" strokeWidth={2} />
      <g>
        {/* inside, under the lid */}
        <Qfn cx={B.chip[0] + B.chip[2] / 2} cy={B.chip[1] + B.chip[3] / 2} s={B.chip[2]} label={chipLabel} sub={chipSub} glow={glow('chip')} pins={11} />
        <FlashChip cx={B.flash[0] + B.flash[2] / 2} cy={B.flash[1] + B.flash[3] / 2} w={B.flash[2]} h={B.flash[3]} label={flashLabel} glow={glow('flash')} />
        <Crystal cx={B.crystal[0] + B.crystal[2] / 2} cy={B.crystal[1] + B.crystal[3] / 2} w={B.crystal[2]} h={B.crystal[3]} glow={glow('crystal')} />
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={640 + (i % 6) * 22} y={i < 6 ? 120 : 338} width={12} height={7} rx={1.5} fill={i % 2 ? '#a77a4d' : '#7c808c'} />
        ))}
        <path d={`M 850 235 H 880`} stroke="#c1a35a" strokeWidth={3} />
        <path d={`M 940 207 H 962`} stroke="#c1a35a" strokeWidth={3} />
      </g>
      <Meander x={B.antenna[0] + 6} y={B.antenna[1] + 20} w={B.antenna[2] - 12} h={B.antenna[3] - 40} glow={glow('antenna')} />
      {ring(B.antenna, 'antenna', '#ffd36b', 10)}
      {/* the lid */}
      <g transform={`translate(${sx + sw / 2} ${sy + sh / 2 + liftY}) scale(${liftS}) translate(${-(sx + sw / 2)} ${-(sy + sh / 2)})`} opacity={1 - clamp01((lift - 0.55) / 0.45)}>
        {lift > 0 && <rect x={sx + 6} y={sy + 16} width={sw} height={sh} rx={6} fill="rgba(0,0,0,.45)" style={{ filter: `blur(${6 + lift * 18}px)` }} />}
        <rect x={sx} y={sy} width={sw} height={sh} rx={6} fill="url(#cabShield)" stroke="#8d93a3" strokeWidth={2} />
        <rect x={sx + 8} y={sy + 8} width={sw - 16} height={sh - 16} rx={4} fill="none" stroke={hexA('#ffffff', 0.5)} strokeWidth={1.5} />
        <ModuleLidPrint x={sx} y={sy} w={sw} h={sh} />
      </g>
      {ring(B.module, 'module', C.cyan, 12)}
    </g>
  );
};

/** What's printed on a WROOM-1 lid: the logo, the name, a QR code (as in the datasheet's photo). */
export const ModuleLidPrint: React.FC<{ x: number; y: number; w: number; h: number; name?: string; nameGlow?: number }> = ({ x, y, w, h, name = 'ESP32-S3-WROOM-1', nameGlow = 0 }) => (
  <g>
    <EspLogo cx={x + w * 0.16} cy={y + h * 0.2} r={h * 0.055} />
    <text x={x + w * 0.24} y={y + h * 0.23} style={{ fontFamily: FONT.sans, fontSize: h * 0.085, fontWeight: 800, letterSpacing: '0.06em', fill: '#3a3e4c' }}>ESPRESSIF</text>
    {nameGlow > 0 && <rect x={x + w * 0.07} y={y + h * 0.31} width={w * 0.86} height={h * 0.14} rx={6} fill={hexA(C.cyan, 0.18 * nameGlow)} stroke={C.cyan} strokeWidth={3} opacity={nameGlow} />}
    <text x={x + w * 0.5} y={y + h * 0.41} textAnchor="middle" style={{ fontFamily: FONT.mono, fontSize: h * 0.075, fontWeight: 800, fill: '#3a3e4c' }}>{name}</text>
    <Qr x={x + w * 0.58} y={y + h * 0.52} s={h * 0.36} />
    {[0, 1].map((i) => (
      <rect key={i} x={x + w * 0.1} y={y + h * (0.6 + i * 0.1)} width={w * 0.38} height={h * 0.035} rx={3} fill="#9ca2b1" />
    ))}
  </g>
);

/** The module seen from the top, big: lid + antenna end (or a connector for the "U" version). */
export const ModuleTop: React.FC<{ w: number; connector?: number; nameGlow?: number; name?: string }> = ({ w, connector = 0, nameGlow = 0, name }) => {
  const h = w * (18 / 25.5);
  const lidW = w * 0.76;
  return (
    <svg width={w + 20} height={h + 20} viewBox={`-10 -10 ${w + 20} ${h + 20}`} style={{ overflow: 'visible' }}>
      <Defs />
      <rect x={0} y={0} width={w} height={h} rx={10} fill="url(#cabModPcb)" stroke="#2f4a46" strokeWidth={3} />
      <g opacity={1 - connector}>
        <Meander x={lidW + 8} y={18} w={w - lidW - 16} h={h - 36} />
      </g>
      <g opacity={connector}>
        <circle cx={lidW + (w - lidW) / 2} cy={h * 0.25} r={w * 0.045} fill="url(#cabMetal)" stroke="#6f7686" strokeWidth={3} />
        <circle cx={lidW + (w - lidW) / 2} cy={h * 0.25} r={w * 0.018} fill="#d8b45a" />
      </g>
      <rect x={0} y={0} width={lidW} height={h} rx={8} fill="url(#cabShield)" stroke="#8d93a3" strokeWidth={3} />
      <ModuleLidPrint x={0} y={0} w={lidW} h={h} nameGlow={nameGlow} name={name} />
    </svg>
  );
};

/** A chip tile for the family grid: a QFN with its name, centred in a w × w box. */
export const ChipTile: React.FC<{ w: number; name: string; lit?: number; color?: string }> = ({ w, name, lit = 0, color = C.cyan }) => (
  <svg width={w} height={w} viewBox={`0 0 ${w} ${w}`} style={{ overflow: 'visible' }}>
    <Qfn cx={w / 2} cy={w / 2} s={w * 0.7} pins={7} label={name.replace('ESP32-', '')} sub={name.startsWith('ESP32-') ? 'ESP32' : undefined} glow={lit} color={color} fontScale={name.length > 8 ? 0.8 : 1.15} />
  </svg>
);

/** A datasheet page: red bar, title, lines. */
export const DocIcon: React.FC<{ w: number; title?: string; color?: string }> = ({ w, title = 'Datasheet', color = '#e8231f' }) => {
  const h = w * 1.3;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <rect x={0} y={0} width={w} height={h} rx={w * 0.05} fill="#f4f5f8" stroke="#c9ccd6" strokeWidth={2} />
      <rect x={w * 0.1} y={w * 0.16} width={w * 0.05} height={w * 0.2} fill={color} />
      <text x={w * 0.2} y={w * 0.25} style={{ fontFamily: FONT.sans, fontSize: w * 0.09, fontWeight: 700, fill: '#1c1d24' }}>ESP32-S3</text>
      <text x={w * 0.2} y={w * 0.35} style={{ fontFamily: FONT.sans, fontSize: w * 0.075, fill: '#6b6f7c' }}>{title}</text>
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} x={w * 0.12} y={w * (0.52 + i * 0.1)} width={w * (i % 3 === 2 ? 0.5 : 0.76)} height={w * 0.035} rx={2} fill="#c9ccd6" />
      ))}
    </svg>
  );
};

// ── the memory room ────────────────────────────────────────────────────────

/** Book spines on a shelf row from x0 to x1, standing on y. */
const Books: React.FC<{ x0: number; x1: number; y: number; hue: string; seed: number; opacity?: number }> = ({ x0, x1, y, hue, seed, opacity = 1 }) => {
  const out: React.ReactNode[] = [];
  let x = x0;
  let i = 0;
  while (x < x1 - 14) {
    const bw = 16 + rnd(seed + i) * 14;
    const bh = 70 + rnd(seed + i * 3) * 34;
    out.push(<rect key={i} x={x} y={y - bh} width={bw - 3} height={bh} rx={3} fill={hexA(hue, 0.35 + rnd(seed + i * 7) * 0.5)} stroke={hexA(hue, 0.9)} strokeWidth={1.5} />);
    x += bw;
    i++;
  }
  return <g opacity={opacity}>{out}</g>;
};

/** A book lying flat, with a value written on it (a variable on the desk). */
export const FlatBook: React.FC<{ x: number; y: number; w: number; label: string; color?: string; opacity?: number }> = ({ x, y, w, label, color = RAM_C, opacity = 1 }) => (
  <g opacity={opacity}>
    <rect x={x} y={y} width={w} height={26} rx={4} fill={hexA(color, 0.3)} stroke={color} strokeWidth={2} />
    <text x={x + w / 2} y={y + 19} textAnchor="middle" style={mono(17, C.ink, { fontWeight: 700 })}>{label}</text>
  </g>
);

/** Bookshelf (flash), desk (RAM), side table (PSRAM). Each part fades in with its own 0..1. */
export const Room: React.FC<{ shelf: number; desk: number; table: number; deskBooks: number; tableBooks: number; dim?: number }> = ({ shelf, desk, table, deskBooks, tableBooks, dim = 0 }) => (
  <g>
    {/* floor */}
    <line x1={60} y1={760} x2={1860} y2={760} stroke={hexA(C.muted, 0.35)} strokeWidth={3} />
    {/* bookshelf (flash) */}
    <g opacity={shelf} transform={`translate(0 ${(1 - shelf) * 30})`}>
      <rect x={150} y={250} width={380} height={510} rx={10} fill={hexA(FLASH_C, 0.06)} stroke={FLASH_C} strokeWidth={4} style={{ filter: `drop-shadow(0 0 20px ${hexA(FLASH_C, 0.4)})` }} />
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <line x1={150} y1={370 + r * 120} x2={530} y2={370 + r * 120} stroke={FLASH_C} strokeWidth={4} />
          <Books x0={166} x1={514} y={368 + r * 120} hue={FLASH_C} seed={r * 17 + 3} />
        </g>
      ))}
    </g>
    {/* desk (RAM) */}
    <g opacity={desk * (1 - dim * 0.5)} transform={`translate(0 ${(1 - desk) * 30})`}>
      <rect x={740} y={560} width={360} height={22} rx={6} fill={hexA(RAM_C, 0.25)} stroke={RAM_C} strokeWidth={4} style={{ filter: `drop-shadow(0 0 18px ${hexA(RAM_C, 0.45)})` }} />
      <line x1={762} y1={582} x2={762} y2={760} stroke={RAM_C} strokeWidth={6} />
      <line x1={1078} y1={582} x2={1078} y2={760} stroke={RAM_C} strokeWidth={6} />
      <FlatBook x={770} y={534} w={120} label="count = 3" opacity={deskBooks} />
      <FlatBook x={790} y={508} w={96} label="temp" opacity={deskBooks} />
      <FlatBook x={930} y={534} w={140} label="led = on" opacity={deskBooks} />
    </g>
    {/* side table (PSRAM): bigger, further away */}
    <g opacity={table * (1 - dim * 0.5)} transform={`translate(0 ${(1 - table) * 30})`}>
      <rect x={1260} y={600} width={560} height={20} rx={6} fill={hexA(PSRAM_C, 0.2)} stroke={PSRAM_C} strokeWidth={4} style={{ filter: `drop-shadow(0 0 18px ${hexA(PSRAM_C, 0.4)})` }} />
      <line x1={1290} y1={620} x2={1290} y2={760} stroke={PSRAM_C} strokeWidth={6} />
      <line x1={1790} y1={620} x2={1790} y2={760} stroke={PSRAM_C} strokeWidth={6} />
      <g opacity={tableBooks}>
        {Array.from({ length: 9 }, (_, i) => (
          <rect key={i} x={1280 + (i % 5) * 104} y={i < 5 ? 572 : 544} width={92} height={26} rx={4} fill={hexA(PSRAM_C, 0.25 + rnd(i) * 0.3)} stroke={PSRAM_C} strokeWidth={2} />
        ))}
      </g>
    </g>
  </g>
);
