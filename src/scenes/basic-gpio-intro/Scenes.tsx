/**
 * Basic GPIO intro — every scene (STORYBOARD.md):
 *   Want   the letterbox from the Setup intro → a push button and an LED on the bench;
 *          by the end your code switches one and reads the other
 *   What   pin · GPIO = general-purpose input/output · output sets the level (high 3.3 V / low 0 V,
 *          volts, 1 / 0) · input reads the level (pressed → 0) · two levels = digital
 *   Map    a module in three parts: theory (gpio, gpio-input) · build · on the bench
 *   Needs  the parts, a breadboard, a resistor, ESP-IDF in VS Code (build · flash · monitor)
 *   Go     "First up: GPIO output"
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { Led } from '../../components/Gadgets';
import { C, FONT, GRAD_TEXT, hexA } from '../../theme/palette';
import { TactSwitch } from '../gpio-input/parts';
import { after, Bench, Checklist, Chip, clamp01, type Demo, fadeUp, GoCard, GREEN, IntroFrame, MapCards, mono, PartsList, RED_LED, viewWeight } from '../intro/kit';
import { LetterboxFront } from '../intro/letterbox';
import { BlinkLed } from '../intro/vignettes';
import { FPS, GO, MAP, NEEDS, sceneDur, type SceneId, WANT, WHAT } from './timeline';

const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};
const frames = (id: SceneId) => Math.round(sceneDur(id) * FPS);

/** square wave: high for the first half of every `periodS` */
const sq = (t: number, periodS: number) => ((t % periodS) + periodS) % periodS < periodS / 2;

/** crossfade a list of views by their start times */
const Views: React.FC<{ t: number; starts: number[]; views: React.FC<{ t: number }>[] }> = ({ t, starts, views }) => (
  <>
    {views.map((V, i) => {
      const op = viewWeight(t, starts, i);
      if (op <= 0.001) return null;
      return (
        <AbsoluteFill key={i} style={{ opacity: op }}>
          <V t={t} />
        </AbsoluteFill>
      );
    })}
  </>
);

// ── 1. want ────────────────────────────────────────────────────────────────

/** view A: the letterbox; a letter pushes the flap open, the light comes on */
const Letterbox: React.FC<{ t: number }> = ({ t }) => {
  const W = WANT;
  const letter = clamp01((t - W.letter) / 1.2);
  const led = after(t, W.light, 0.25);
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: 'absolute' }}>
        <g transform="translate(762 160) scale(1.1)">
          <g opacity={after(t, W.box, 0.6)}>
            <LetterboxFront letter={letter} led={led} />
          </g>
        </g>
      </svg>
      <div style={{ position: 'absolute', right: 1920 - 740, top: 272, ...fadeUp(after(t, W.flap, 0.4), 12) }}>
        <Chip color={C.magenta} size={32}>
          flap opens →
        </Chip>
      </div>
      <div style={{ position: 'absolute', left: 1180, top: 272, ...fadeUp(after(t, W.light, 0.4), 12) }}>
        <Chip color={C.amber} size={32}>
          ← light on
        </Chip>
      </div>
    </AbsoluteFill>
  );
};

/** view B: the bench; the button and the LED come in, the LED blinks, the button is pressed */
const Desk: React.FC<{ t: number }> = ({ t }) => {
  const W = WANT;
  const blinkOn = (t >= W.blink && t < W.blink + 0.5) || (t >= W.blink + 1 && t < W.blink + 1.5);
  const pressed = t >= W.press + 0.2 && t < W.press + 1.4;
  const seen = after(t, W.press + 0.2, 0.3) * (1 - after(t, W.press + 2.2, 0.4));
  const dim = after(t, W.dim, 0.6);
  const BX = 600;
  const BY = 150;
  const S = 1.05;
  const keep = 1 - dim;
  return (
    <AbsoluteFill>
      <Bench
        x={BX}
        y={BY}
        scale={S}
        t={t}
        moduleIn={after(t, W.board, 0.6)}
        dim={dim}
        sweep={clamp01((t - W.pins) / 1.4)}
        items={[
          { kind: 'led', pin: 24, gpio: 2, gx: 470, gy: 560, show: after(t, W.led, 0.6), state: blinkOn ? 1 : 0, label: 'LED', resistor: true },
          { kind: 'button', pin: 30, gpio: 18, gx: 530, gy: 330, show: after(t, W.button, 0.6), state: pressed ? 1 : 0, label: 'button' },
        ]}
      />
      {/* what each part stands for in the letterbox */}
      <div style={{ position: 'absolute', left: BX + 610 * S, top: BY + 215 * S, ...fadeUp(after(t, W.button + 0.3, 0.4) * keep, 12) }}>
        <Chip color={C.magenta} size={28}>
          the switch on the flap
        </Chip>
      </div>
      <div style={{ position: 'absolute', left: BX + 560 * S, top: BY + 520 * S, ...fadeUp(after(t, W.led + 0.3, 0.4) * keep, 12) }}>
        <Chip color={C.amber} size={28}>
          the light
        </Chip>
      </div>
      {/* the read */}
      <div style={{ position: 'absolute', left: BX + 610 * S, top: BY + 300 * S, ...fadeUp(seen * keep) }}>
        <Chip color={GREEN} size={28}>
          your code: pressed
        </Chip>
      </div>
    </AbsoluteFill>
  );
};

export const Want: React.FC = () => {
  const t = useT();
  return (
    <IntroFrame frames={frames('want')} t={t} kicker="Basic GPIO" captions={WANT.captions}>
      <Views t={t} starts={WANT.views} views={[Letterbox, Desk]} />
    </IntroFrame>
  );
};

// ── 2. what it is ──────────────────────────────────────────────────────────

/** view A: the pins, then GPIO spelled out */
const Spelled: React.FC<{ t: number }> = ({ t }) => {
  const W = WHAT;
  const pin = after(t, W.pinDef, 0.5);
  const g = after(t, W.gpio, 0.6);
  const sp = after(t, W.spell, 0.5);
  const words: [string, string][] = [
    ['G', 'eneral-'],
    ['P', 'urpose '],
    ['I', 'nput / '],
    ['O', 'utput'],
  ];
  return (
    <AbsoluteFill>
      <Bench x={250} y={190} scale={1.05} t={t} items={[]} sweep={clamp01((t - W.sweep) / 1.6)} />
      <div style={{ position: 'absolute', left: 880, top: 210, display: 'grid', gap: 14, ...fadeUp(pin, 12) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <span style={{ width: 34, height: 12, borderRadius: 3, background: C.pink, boxShadow: `0 0 12px ${C.pink}` }} />
          <span style={mono(40, C.pink, { fontWeight: 800 })}>a pin</span>
        </div>
        <div style={{ fontFamily: FONT.sans, fontSize: 36, color: C.ink, lineHeight: 1.3 }}>
          a metal leg of the chip:
          <br />
          you wire your parts to it
        </div>
      </div>
      <div style={{ position: 'absolute', left: 880, top: 440, display: 'grid', gap: 22 }}>
        <div style={{ ...GRAD_TEXT, fontSize: 170, fontWeight: 800, letterSpacing: '.06em', lineHeight: 1, ...fadeUp(g, 20) }}>GPIO</div>
        <div style={{ fontSize: 48, fontWeight: 600, color: C.ink, ...fadeUp(sp, 12) }}>
          {words.map(([a, b], i) => {
            const p = after(t, W.spell + 0.18 * i, 0.3);
            return (
              <span key={a} style={{ opacity: 0.25 + 0.75 * p }}>
                <span style={{ color: C.cyan, fontWeight: 800 }}>{a}</span>
                {b}
              </span>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** view B: one pin, two modes */
const Modes: React.FC<{ t: number }> = ({ t }) => {
  const W = WHAT;
  const outOn = after(t, W.out, 0.4);
  const inOn = after(t, W.in, 0.4);
  const mode = t >= W.in ? 'input' : t >= W.out ? 'output' : null;
  // output: dark until "high", lit until "low", dark until "one/zero", then a slow 1 s toggle
  let level = 0;
  if (t >= W.high && t < W.low) level = 1;
  else if (t >= W.digits + 0.6) level = Math.floor(t - W.digits - 0.6) % 2 === 0 ? 1 : 0;
  const digits = t >= W.digits;
  // input: released until "pressing", pressed until "let go", released, then a press every 2 s
  const u = t - W.release - 1.2;
  const pressed = (t >= W.press && t < W.release) || (u >= 0 && u % 2 > 0.6 && u % 2 < 1.4);
  const inLive = inOn > 0.5 && pressed;
  const panel = (on: number, active: boolean): React.CSSProperties => ({
    position: 'absolute',
    top: 400,
    width: 740,
    height: 480,
    boxSizing: 'border-box',
    borderRadius: 20,
    padding: '26px 30px',
    background: `linear-gradient(165deg, ${hexA(C.purple, 0.1 + 0.12 * on)}, ${hexA('#0a0420', 0.85)})`,
    border: `${active ? 2 : 1}px solid ${active ? hexA(C.cyan, 0.8) : 'rgba(255,255,255,.1)'}`,
    opacity: 0.35 + 0.65 * on,
  });
  const label = mono(24, C.muted);
  return (
    <AbsoluteFill>
      {/* the pin + its mode switch */}
      <div style={{ position: 'absolute', top: 140, width: '100%', display: 'grid', justifyItems: 'center', gap: 22 }}>
        <div style={{ ...mono(36, C.pink, { fontWeight: 800 }), padding: '14px 34px', borderRadius: 14, border: `2px solid ${C.pink}`, background: hexA(C.pink, 0.12), boxShadow: `0 0 30px ${hexA(C.pink, 0.4)}` }}>
          a GPIO pin
        </div>
        <div style={{ display: 'flex', gap: 0, borderRadius: 12, overflow: 'hidden', border: `1px solid ${hexA(C.cyan, 0.5)}`, opacity: after(t, W.pick, 0.4) }}>
          {(['output', 'input'] as const).map((m) => (
            <span key={m} style={{ ...mono(30, mode === m ? '#0a0420' : C.cyan, { fontWeight: 700 }), padding: '10px 36px', background: mode === m ? C.cyan : 'transparent' }}>
              {m}
            </span>
          ))}
        </div>
      </div>
      {/* output */}
      <div style={{ ...panel(outOn, mode === 'output'), left: 180 }}>
        <div style={mono(20, C.cyan, { letterSpacing: '.2em' })}>OUTPUT · YOUR CODE SETS THE LEVEL</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, marginTop: 34, whiteSpace: 'nowrap' }}>
          <div style={{ display: 'grid', gap: 12, justifyItems: 'center' }}>
            <span style={label}>your code</span>
            <Chip color={C.amber} size={32} p={0.4 + 0.6 * after(t, W.level, 0.3)}>
              {digits ? (level ? '1' : '0') : level ? 'high' : 'low'}
            </Chip>
          </div>
          <span style={mono(36, C.muted)}>→</span>
          <div style={{ display: 'grid', gap: 12, justifyItems: 'center' }}>
            <span style={label}>the pin</span>
            <span style={mono(44, level ? C.amber : C.muted, { fontWeight: 800 })}>{level ? '3.3 V' : '0 V'}</span>
          </div>
          <span style={mono(36, C.muted)}>→</span>
          <Led brightness={outOn > 0.5 ? level : 0} size={170} />
        </div>
        <div style={{ display: 'grid', gap: 12, justifyItems: 'center', marginTop: 22 }}>
          <div style={{ ...mono(28, C.ink), opacity: after(t, W.high, 0.4) }}>
            high = <b style={{ color: C.amber }}>3.3 V</b> · low = <b style={{ color: C.amber }}>0 V</b>
          </div>
          <div style={{ ...mono(26, C.muted), opacity: after(t, W.volts, 0.4) }}>
            volts = <span style={{ color: C.ink }}>how hard the pin pushes</span>
          </div>
          <div style={{ ...mono(28, C.ink), opacity: after(t, W.digits, 0.4) }}>
            in your code: high = <b style={{ color: C.amber }}>1</b> · low = <b style={{ color: C.amber }}>0</b>
          </div>
        </div>
      </div>
      {/* input */}
      <div style={{ ...panel(inOn, mode === 'input'), left: 1000 }}>
        <div style={mono(20, C.cyan, { letterSpacing: '.2em' })}>INPUT · YOUR CODE READS THE LEVEL</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, marginTop: 50, whiteSpace: 'nowrap' }}>
          <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
            <svg width={130} height={130} viewBox="-65 -65 130 130">
              <TactSwitch x={0} y={0} press={inLive ? 1 : 0} size={96} />
            </svg>
            <span style={mono(24, inLive ? C.ink : C.muted)}>{inLive ? 'pressed' : 'let go'}</span>
          </div>
          <span style={mono(36, C.muted)}>→</span>
          <div style={{ display: 'grid', gap: 12, justifyItems: 'center' }}>
            <span style={label}>the pin</span>
            <span style={mono(44, C.ink, { fontWeight: 800 })}>{inLive ? 'low' : 'high'}</span>
          </div>
          <span style={mono(36, C.muted)}>→</span>
          <div style={{ display: 'grid', gap: 12, justifyItems: 'center' }}>
            <span style={label}>your code</span>
            <Chip color={GREEN} size={32} p={0.4 + 0.6 * after(t, W.reads, 0.3)}>
              {inLive ? '0' : '1'}
            </Chip>
          </div>
        </div>
        <div style={{ ...mono(28, C.ink), textAlign: 'center', marginTop: 60, opacity: after(t, W.press, 0.4) }}>
          pressed → <b style={{ color: GREEN }}>0</b> · let go → <b style={{ color: GREEN }}>1</b>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** view C: two levels, nothing in between */
const TwoLevels: React.FC<{ t: number }> = ({ t }) => {
  const W = WHAT;
  const draw = clamp01((t - W.wave) / 1.6);
  const nb = after(t, W.between, 0.4);
  const dg = after(t, W.digital, 0.5);
  const X0 = 400;
  const X1 = 1560;
  const HI = 330;
  const LO = 650;
  const pts: string[] = [];
  const edges = [0, 0.14, 0.3, 0.38, 0.56, 0.7, 0.84, 1];
  let y = HI;
  pts.push(`M ${X0} ${y}`);
  for (let i = 1; i < edges.length; i++) {
    const x = X0 + (X1 - X0) * edges[i];
    pts.push(`H ${x}`);
    if (i < edges.length - 1) {
      y = y === HI ? LO : HI;
      pts.push(`V ${y}`);
    }
  }
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: 'absolute' }}>
        {[
          [HI, '3.3 V · high · 1'],
          [LO, '0 V · low · 0'],
        ].map(([yy, l]) => (
          <g key={l as string}>
            <line x1={X0 - 20} y1={yy as number} x2={X1 + 20} y2={yy as number} stroke={hexA(C.muted, 0.3)} strokeDasharray="6 8" />
            <text x={X0 - 36} y={(yy as number) + 10} textAnchor="end" style={mono(30, C.ink, { fontWeight: 700 })}>
              {l}
            </text>
          </g>
        ))}
        <path d={pts.join(' ')} fill="none" stroke={C.magenta} strokeWidth={6} pathLength={1} strokeDasharray={`${draw} 1`} style={{ filter: `drop-shadow(0 0 10px ${C.magenta})` }} />
        <g opacity={nb}>
          <rect x={X0} y={HI + 70} width={X1 - X0} height={LO - HI - 140} fill={hexA('#ff5470', 0.08)} stroke={hexA('#ff5470', 0.5)} strokeDasharray="8 8" />
          <rect x={(X0 + X1) / 2 - 230} y={(HI + LO) / 2 - 34} width={460} height={68} rx={12} fill="#1a0b2a" stroke={hexA('#ff5470', 0.6)} />
          <text x={(X0 + X1) / 2} y={(HI + LO) / 2 + 12} textAnchor="middle" style={mono(36, '#ff5470', { fontWeight: 700 })}>
            nothing in between
          </text>
        </g>
      </svg>
      <div style={{ position: 'absolute', top: 760, width: '100%', textAlign: 'center', ...GRAD_TEXT, fontSize: 110, fontWeight: 800, letterSpacing: '.05em', opacity: dg, transform: `scale(${0.94 + 0.06 * dg})` }}>
        digital
      </div>
    </AbsoluteFill>
  );
};

export const What: React.FC = () => {
  const t = useT();
  return (
    <IntroFrame frames={frames('what')} t={t} kicker="What GPIO is" captions={WHAT.captions}>
      <Views t={t} starts={WHAT.views} views={[Spelled, Modes, TwoLevels]} />
    </IntroFrame>
  );
};

// ── 3. map ─────────────────────────────────────────────────────────────────

/** gpio-input: the LED follows the button, and the program prints the count (printf, as in that video) */
const ButtonCount: Demo = ({ t, on }) => {
  const live = on > 0.5;
  const ph = ((t % 1.6) + 1.6) % 1.6;
  const pressed = live && ph > 0.6 && ph < 1.2;
  const presses = live ? Math.max(0, Math.floor((t - 0.6) / 1.6) + 1) : 0;
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <svg width={100} height={100} viewBox="-50 -50 100 100">
          <TactSwitch x={0} y={0} press={pressed ? 1 : 0} size={72} />
        </svg>
        <span style={mono(30, C.muted)}>→</span>
        <Led brightness={pressed ? 1 : 0} size={120} color={RED_LED} />
      </div>
      <div style={{ ...mono(24, C.ink), padding: '8px 16px', borderRadius: 8, background: '#0b0818', border: `1px solid ${hexA(C.cyan, 0.3)}` }}>presses: {Math.min(presses, 99)}</div>
    </div>
  );
};

/** build: a prompt line, then code lines appearing, on a loop */
const BuildDemo: Demo = ({ t, on }) => {
  const u = on > 0.5 ? ((t % 4) + 4) % 4 : 0;
  const widths = [0.7, 0.45, 0.8, 0.6, 0.75, 0.4];
  return (
    <div style={{ width: 345, borderRadius: 12, background: '#0b0818', border: `1px solid ${hexA(C.cyan, 0.3)}`, padding: '14px 16px', boxSizing: 'border-box' }}>
      <div style={{ ...mono(19, C.amber), marginBottom: 10, whiteSpace: 'nowrap' }}>&gt; use the button + the LED</div>
      {widths.map((wd, i) => (
        <div key={i} style={{ height: 12, width: `${wd * 100}%`, marginLeft: i > 1 && i < 5 ? 24 : 0, borderRadius: 6, background: hexA(C.cyan, 0.5), marginTop: 9, opacity: u > 0.6 + i * 0.3 ? 1 : 0.08 }} />
      ))}
    </div>
  );
};

/** on the bench: a camera frame on the real board's LED */
const BenchDemo: Demo = ({ t, on }) => {
  const live = on > 0.5;
  const corner = (r: number) => ({ position: 'absolute' as const, width: 34, height: 34, borderColor: C.ink, borderStyle: 'solid', borderWidth: 0, transform: `rotate(${r}deg)` });
  return (
    <div style={{ position: 'relative', width: 330, height: 220, display: 'grid', placeItems: 'center' }}>
      {[
        { left: 0, top: 0, r: 0 },
        { right: 0, top: 0, r: 90 },
        { right: 0, bottom: 0, r: 180 },
        { left: 0, bottom: 0, r: 270 },
      ].map(({ r, ...pos }, i) => (
        <div key={i} style={{ ...corner(r), ...pos, borderTopWidth: 4, borderLeftWidth: 4 }} />
      ))}
      <div style={{ position: 'absolute', left: 18, top: 14, display: 'flex', alignItems: 'center', gap: 8, ...mono(20, C.ink, { fontWeight: 700 }) }}>
        <span style={{ width: 14, height: 14, borderRadius: 7, background: RED_LED, opacity: live && sq(t, 1.2) ? 1 : 0.25 }} />
        REC
      </div>
      <Led brightness={live && sq(t, 1) ? 1 : 0} size={120} color={RED_LED} />
    </div>
  );
};

const MAP_DEMOS: Demo[] = [BlinkLed, ButtonCount, BuildDemo, BenchDemo];
// card geometry (MapCards: 4 in a row, centred)
const CARD_W = 395;
const CARD_GAP = 34;
const CARDS_X0 = (1920 - (4 * CARD_W + 3 * CARD_GAP)) / 2;
const CARDS_TOP = 280;

/** the three parts, as labelled brackets over the cards */
const PartLabels: React.FC<{ t: number }> = ({ t }) => (
  <>
    {MAP.parts.map((p, i) => {
      const x0 = CARDS_X0 + p.from * (CARD_W + CARD_GAP);
      const x1 = CARDS_X0 + p.to * (CARD_W + CARD_GAP) + CARD_W;
      const on = after(t, p.at, 0.4);
      return (
        <div key={p.label} style={{ position: 'absolute', left: x0, width: x1 - x0, top: CARDS_TOP - 76, opacity: 0.25 + 0.75 * on, ...fadeUp(after(t, MAP.in, 0.4), 10) }}>
          <div style={{ ...mono(26, on > 0.5 ? C.cyan : C.muted, { fontWeight: 700, letterSpacing: '.18em' }), textAlign: 'center', textTransform: 'uppercase' }}>
            {i + 1} · {p.label}
          </div>
          <div style={{ marginTop: 10, height: 14, borderTop: `2px solid ${hexA(on > 0.5 ? C.cyan : C.muted, 0.7)}`, borderLeft: `2px solid ${hexA(on > 0.5 ? C.cyan : C.muted, 0.7)}`, borderRight: `2px solid ${hexA(on > 0.5 ? C.cyan : C.muted, 0.7)}`, borderRadius: '6px 6px 0 0' }} />
        </div>
      );
    })}
  </>
);

export const Map: React.FC = () => {
  const t = useT();
  return (
    <IntroFrame frames={frames('map')} t={t} kicker="Basic GPIO · the module" captions={MAP.captions}>
      <PartLabels t={t} />
      <MapCards t={t} cards={MAP.cards} inAt={MAP.in} cols={4} w={CARD_W} h={540} gap={CARD_GAP} top={CARDS_TOP} demos={MAP_DEMOS} />
    </IntroFrame>
  );
};

// ── 4. needs ───────────────────────────────────────────────────────────────

/** box view A: a breadboard; an LED and two wires go in, the strips under them light up */
const Breadboard: React.FC<{ t: number }> = ({ t }) => {
  const N = NEEDS;
  const push = after(t, N.push, 0.5);
  const lit = after(t, N.connect, 0.4);
  const cols = 28;
  const hx = (i: number) => 40 + i * 26;
  const hy = (r: number) => 70 + r * 26;
  const strips = [10, 13, 16];
  const legX = [hx(13), hx(16)];
  return (
    <svg width={820} height={260} viewBox="0 0 820 260" style={{ overflow: 'visible' }}>
      <rect x={10} y={30} width={780} height={200} rx={10} fill="#ece9e2" />
      {strips.map((c) => (
        <rect key={c} x={hx(c) - 10} y={hy(0) - 10} width={20} height={4 * 26 + 20} rx={8} fill={hexA(C.cyan, 0.55 * lit)} stroke={hexA(C.cyan, lit)} strokeWidth={2} />
      ))}
      {Array.from({ length: cols }, (_, i) => [0, 1, 2, 3, 4].map((r) => <rect key={`${i}-${r}`} x={hx(i) - 4} y={hy(r) - 4} width={8} height={8} rx={1} fill="#6b665e" />))}
      {/* the parts drop in */}
      <g transform={`translate(0 ${-70 * (1 - push)})`} opacity={push}>
        {/* LED: legs in columns 13 and 16 */}
        <line x1={legX[0]} y1={hy(0)} x2={legX[0]} y2={hy(0) - 40} stroke="#c9ced6" strokeWidth={4} />
        <line x1={legX[1]} y1={hy(0)} x2={legX[1]} y2={hy(0) - 40} stroke="#c9ced6" strokeWidth={4} />
        <path d={`M ${legX[0] - 8} ${hy(0) - 40} L ${legX[0] - 8} ${hy(0) - 70} A ${(legX[1] - legX[0]) / 2 + 8} ${(legX[1] - legX[0]) / 2 + 8} 0 0 1 ${legX[1] + 8} ${hy(0) - 70} L ${legX[1] + 8} ${hy(0) - 40} Z`} fill={hexA(RED_LED, 0.55)} stroke={RED_LED} strokeWidth={2} />
        {/* wires into the same columns, further down */}
        <path d={`M ${hx(4)} -30 C ${hx(4)} ${hy(2)}, ${hx(10)} ${hy(1)}, ${hx(10)} ${hy(3)}`} fill="none" stroke="#e33" strokeWidth={6} strokeLinecap="round" />
        <path d={`M ${hx(10)} ${hy(1)} Q ${(hx(10) + hx(13)) / 2} ${hy(1) - 40} ${hx(13)} ${hy(2)}`} fill="none" stroke="#2a8" strokeWidth={6} strokeLinecap="round" />
        <path d={`M ${hx(22)} -30 C ${hx(22)} ${hy(2)}, ${hx(16)} ${hy(1)}, ${hx(16)} ${hy(3)}`} fill="none" stroke="#36c" strokeWidth={6} strokeLinecap="round" />
      </g>
      <text x={400} y={252} textAnchor="middle" style={mono(24, C.cyan, { fontWeight: 700 })} opacity={lit}>
        each column of holes is connected underneath
      </text>
    </svg>
  );
};

/** box view B: the resistor holds back the electricity flowing into the LED */
const Resist: React.FC<{ t: number }> = ({ t }) => {
  const N = NEEDS;
  const hold = after(t, N.holdsBack, 0.4);
  const ohm = after(t, N.ohms, 0.4);
  // dots flow along the wire; once the resistor holds back, only every other dot gets past it
  const dots = Array.from({ length: 14 }, (_, i) => (((t * 1.2 + i / 14) % 1) + 1) % 1);
  const y = 120;
  const Ax = 40;
  const Rx0 = 300;
  const Rx1 = 440;
  const Lx = 700;
  return (
    <svg width={820} height={260} viewBox="0 0 820 260" style={{ overflow: 'visible' }}>
      <line x1={Ax} y1={y} x2={Lx - 30} y2={y} stroke={hexA(C.muted, 0.8)} strokeWidth={5} />
      <text x={Ax} y={y - 24} style={mono(24, C.muted)}>
        electricity
      </text>
      {dots.map((u, i) => {
        const x = Ax + u * (Lx - 30 - Ax);
        if (x > Rx1 && hold > 0.5 && i % 2 === 1) return null;
        return <circle key={i} cx={x} cy={y} r={6} fill={C.amber} opacity={x > Rx0 && x < Rx1 ? 0.3 : 0.9} />;
      })}
      <g transform={`translate(${(Rx0 + Rx1) / 2} ${y}) scale(2.2)`}>
        <rect x={-30} y={-11} width={60} height={22} rx={10} fill="#e6cc96" stroke="#8a7346" />
        {[
          [-16, '#d42a2a'],
          [-7, '#d42a2a'],
          [2, '#7a4a1e'],
          [18, '#d6b24a'],
        ].map(([bx, c], i) => (
          <rect key={i} x={(bx as number) - 3} y={-11} width={6} height={22} fill={c as string} />
        ))}
      </g>
      <foreignObject x={Lx - 70} y={y - 95} width={160} height={190}>
        <Led brightness={0.75} size={150} color={RED_LED} />
      </foreignObject>
      <text x={(Rx0 + Rx1) / 2} y={y + 70} textAnchor="middle" style={mono(26, C.ink, { fontWeight: 700 })} opacity={hold}>
        holds back the electricity
      </text>
      <text x={(Rx0 + Rx1) / 2} y={y + 108} textAnchor="middle" style={mono(26, C.amber, { fontWeight: 700 })} opacity={ohm}>
        220 Ω · ohms = how much it holds back
      </text>
    </svg>
  );
};

/** box view C: ESP-IDF in VS Code, and the three steps from Your first project */
const Steps: React.FC<{ t: number }> = ({ t }) => {
  const N = NEEDS;
  const icon = (i: number, color: string) => {
    if (i === 0)
      return (
        <g transform="rotate(45)">
          <rect x={-5} y={-4} width={10} height={34} rx={4} fill={color} />
          <circle cx={0} cy={-14} r={14} fill={color} />
          <rect x={-5} y={-31} width={10} height={17} rx={2} fill="#1c1236" />
        </g>
      );
    if (i === 1) return <path d="M 6 -28 L -16 4 L 0 4 L -6 28 L 18 -6 L 2 -6 Z" fill={hexA(color, 0.25)} stroke={color} strokeWidth={4} strokeLinejoin="round" />;
    return (
      <g fill="none" stroke={color} strokeWidth={4} strokeLinejoin="round">
        <rect x={-26} y={-22} width={52} height={36} rx={4} />
        <path d="M -8 24 H 8 M 0 14 V 24" />
      </g>
    );
  };
  const steps = [
    ['build', 'your code → a program'],
    ['flash', 'copied onto the board'],
    ['monitor', 'shows what it prints'],
  ];
  return (
    <div style={{ width: 900, display: 'grid', gap: 18 }}>
      <div style={{ ...mono(26, C.ink, { fontWeight: 700 }) }}>
        ESP-IDF in VS Code <span style={{ color: C.muted, fontWeight: 400 }}>· installed in the Setup module</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'stretch', gap: 14 }}>
        {steps.map(([name, sub], i) => {
          const on = after(t, N.steps[i], 0.35);
          const color = on > 0.5 ? C.cyan : C.muted;
          return (
            <React.Fragment key={name}>
              {i > 0 && <span style={{ ...mono(30, hexA(C.muted, 0.4 + 0.6 * on)), alignSelf: 'center' }}>→</span>}
              <div
                style={{
                  width: 260,
                  boxSizing: 'border-box',
                  padding: '16px 10px',
                  borderRadius: 14,
                  display: 'grid',
                  justifyItems: 'center',
                  gap: 8,
                  background: hexA(C.purple, 0.1 + 0.15 * on),
                  border: `${on > 0.5 ? 2 : 1}px solid ${on > 0.5 ? hexA(C.cyan, 0.8) : 'rgba(255,255,255,.1)'}`,
                  opacity: 0.45 + 0.55 * on,
                }}
              >
                <svg width={70} height={64} viewBox="-35 -32 70 64">
                  {icon(i, color)}
                </svg>
                <span style={mono(28, C.ink, { fontWeight: 700 })}>{name}</span>
                <span style={{ fontFamily: FONT.sans, fontSize: 21, color: '#cfd6ff', textAlign: 'center' }}>{sub}</span>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

/** box view D: the checklist */
const Ticks: React.FC<{ t: number }> = ({ t }) => <Checklist t={t} items={NEEDS.check} size={34} />;

const centred =
  (V: React.FC<{ t: number }>): React.FC<{ t: number }> =>
  ({ t }) => (
    <div style={{ width: '100%', height: '100%', display: 'grid', placeItems: 'center' }}>
      <V t={t} />
    </div>
  );
const NEEDS_VIEWS = [Breadboard, Resist, Steps, Ticks].map(centred);

export const Needs: React.FC = () => {
  const t = useT();
  const N = NEEDS;
  return (
    <IntroFrame frames={frames('needs')} t={t} kicker="What you need" captions={N.captions}>
      <PartsList t={t} items={N.items} top={130} w={230} />
      <div style={{ position: 'absolute', left: 460, top: 600, width: 1000, height: 330 }}>
        <Views t={t} starts={N.views} views={NEEDS_VIEWS} />
      </div>
    </IntroFrame>
  );
};

// ── 5. go ──────────────────────────────────────────────────────────────────

export const Go: React.FC = () => {
  const t = useT();
  const card = MAP.cards[GO.card];
  return (
    <IntroFrame frames={frames('go')} t={t} captions={GO.captions}>
      <GoCard t={t} at={GO.line} n={GO.card + 1} card={card} demo={MAP_DEMOS[GO.card]} nextLabel={GO.nextLabel} />
    </IntroFrame>
  );
};

export const SCENE_COMPONENTS: Record<SceneId, React.FC> = { want: Want, what: What, map: Map, needs: Needs, go: Go };
