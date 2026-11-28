/**
 * Basic GPIO intro: the timeline. Single source of truth for picture AND sound.
 *
 *   want (the letterbox from the Setup intro → a button and an LED on your desk)
 *     → what (pin, GPIO, output: level high/low, volts, 1/0 · input: reads the level · digital)
 *     → map (a module, three parts: theory gpio + gpio-input, the build, on the bench)
 *     → needs (parts, breadboard, resistor, ESP-IDF in VS Code: build, flash, monitor)
 *     → go ("First up: GPIO output")
 *
 * Times are SCENE-RELATIVE. `node scripts/vo-plan.ts basic-gpio-intro` voices
 * every line and writes VO_AT / VO_WORDS / SCENE_DUR below; cues are `w(line, word)`.
 * Import-free (type-only imports are erased): Node runs it as-is.
 *
 *   node scripts/vo-plan.ts basic-gpio-intro   # re-time from the voice
 *   npm run basic-gpio-intro                   # soundtrack + render
 */
import type { Caption } from '../../components/pwm';

export const FPS = 30;
export const SECTION = '1-basic-gpio';
/** Position in its module (intro = 0); prefixes the files in out/<section>/. */
export const NUMBER = 0;

// ── generated: VO plan (node scripts/vo-plan.ts basic-gpio-intro) — do not edit by hand ──
export const VO_AT: Record<string, number> = {"w1":0.8,"w2":8.48,"w3":14.76,"w4":19.4,"w5":25.48,"g1":0.6,"g1b":7.22,"g2":14.7,"g3":22.04,"g3b":27.32,"g3c":35.36,"g3d":38.22,"g4":42.68,"g4b":48.42,"g5":56.32,"m1":0.6,"m2":7.58,"m3":11.52,"m4":16.52,"m5":26.1,"m6":33.02,"n1":0.6,"n1b":8.08,"n2":15.34,"n2b":24.02,"n3":29.38,"n4":36.58,"n5":43.54,"z1":0.6};
export const SCENE_DUR: Record<string, number> = {"want":29.28,"what":62.56,"map":38.64,"needs":47.36,"go":7.88};
export const VO_WORDS: Record<string, [string, number][]> = {
  w1: [["Let's",0],["say",0.32],["you",0.4],["want",0.5],["to",0.58],["build",0.66],["the",0.82],["letterbox",1],["from",1.42],["the",1.62],["course's",1.76],["first",2.42],["video.",2.82],["When",3.74],["a",3.86],["letter",4],["pushes",4.24],["the",4.58],["flap",4.78],["open,",5.06],["a",5.92],["light",6],["comes",6.28],["on.",6.58]],
  w2: [["On",0],["your",0.22],["desk,",0.36],["the",1.26],["switch",1.36],["on",1.54],["the",1.7],["flap",1.8],["becomes",2.12],["a",2.5],["push",2.7],["button",2.88],["which",3.26],["connects",3.86],["two",4.24],["wires",4.66],["while",5.12],["you",5.26],["hold",5.36],["it",5.52],["down.",5.64]],
  w3: [["and",0],["the",0.24],["light",0.36],["becomes",0.6],["an",1.1],["LED",1.28],["which",1.86],["is",2.6],["a",2.7],["small",2.84],["electric",3.12],["light.",3.48]],
  w4: [["By",0],["the",0.24],["end",0.36],["of",0.46],["these",0.56],["videos,",0.7],["your",1.62],["code",1.68],["will",1.96],["switch",2.18],["that",2.5],["LED",2.72],["on",3.2],["and",3.52],["off,",3.7],["and",4.48],["read",4.6],["that",4.82],["button.",5.06]],
  w5: [["So",0],["how",0.28],["does",0.4],["your",0.5],["code",0.64],["reach",0.9],["a",1.18],["button",1.4],["in",1.64],["an",2.14],["LED?",2.28]],
  g1: [["The",0],["answer",0.26],["is,",0.54],["through",1.22],["its",1.34],["pins.",1.48],["A",2.44],["pin",2.56],["is",2.86],["a",3.12],["metal",3.3],["leg",3.56],["of",3.8],["the",3.92],["chip,",4.02],["and",4.8],["you",4.86],["wire",5],["your",5.32],["parts",5.5],["to",5.7],["it.",5.88]],
  g1b: [["Most",0],["of",0.3],["the",0.44],["pins",0.58],["are",0.84],["GPIO",1.22],["pins.",2.06],["GPIO",3.34],["is",3.94],["short",4.42],["for",4.68],["general",5],["purpose",5.24],["input",5.58],["and",6.04],["output.",6.3]],
  g2: [["They",0],["are",0.22],["called",0.34],["general",0.62],["purpose",1.14],["because",1.54],["your",1.9],["code",2.12],["decides",2.46],["what",3.02],["each",3.28],["pin",3.54],["does.",3.82],["It",4.72],["can",4.8],["be",4.86],["an",4.96],["output",5.1],["or",5.46],["an",6.14],["input.",6.24]],
  g3: [["Make",0],["a",0.26],["pin",0.38],["in",0.52],["output",0.64],["and",1.02],["your",1.6],["code",1.7],["sets",2.14],["its",2.54],["level,",2.72],["which",3.46],["is",3.62],["either",3.78],["high",4],["or",4.32],["low.",4.54]],
  g3b: [["High",0],["puts",0.26],["3",0.5],[".3",0.88],["volts",1.34],["on",1.58],["the",1.76],["pin,",1.88],["and",2.7],["the",2.78],["LED",2.9],["lights",3.22],["up,",3.54],["Low",4.26],["puts",4.44],["zero",4.72],["volts",5.08],["on",5.42],["it,",5.62],["and",6.18],["the",6.28],["LED",6.4],["goes",6.84],["dark.",7.26]],
  g3c: [["Both",0],["measure",0.28],["how",0.66],["hard",1.04],["the",1.42],["pin",1.6],["pushes.",1.84]],
  g3d: [["In",0],["your",0.22],["code,",0.34],["high",1.24],["is",1.34],["a",1.5],["one",1.62],["and",1.86],["low",2.46],["is",2.8],["a",3.24],["zero.",3.38]],
  g4: [["Make",0],["a",0.26],["pin",0.4],["an",0.5],["input",0.62],["and",1],["it",1.44],["works",1.58],["the",1.76],["other",1.94],["way",2.1],["around.",2.28],["Your",3.24],["code",3.36],["reads",3.64],["the",3.94],["level",4.18],["that",4.36],["the",4.54],["pin",4.7],["sees.",4.84]],
  g4b: [["Here,",0],["pressing",0.8],["the",1.02],["button",1.2],["pulls",1.44],["the",1.94],["pin",2.14],["low,",2.34],["so",3.04],["your",3.26],["code",3.38],["reads",3.76],["a",4.22],["zero.",4.38],["When",5.16],["you",5.3],["let",5.42],["go,",5.54],["it",6.4],["reads",6.5],["a",6.72],["one.",6.9]],
  g5: [["There",0],["are",0.26],["only",0.38],["two",0.6],["levels",0.94],["with",1.46],["nothing",1.98],["in",2.44],["between",2.66],["and",3],["that's",3.68],["what",3.92],["digital",4.02],["means.",4.3]],
  m1: [["These",0],["videos",0.34],["make",0.84],["up",1.12],["a",1.3],["module,",1.58],["which",2.32],["is",2.52],["a",2.6],["group",2.72],["of",2.92],["videos",3.1],["on",3.38],["one",3.58],["topic,",3.84],["and",4.86],["this",4.88],["one",5.1],["is",5.24],["taught",5.38],["in",5.56],["three",5.78],["parts.",5.96]],
  m2: [["The",0],["first",0.24],["part",0.42],["is",0.76],["theory,",1.04],["two",2.06],["short",2.2],["animated",2.56],["videos.",2.98]],
  m3: [["In",0],["GPEI",0.26],["O",1.16],["output,",1.5],["you",2.3],["make",2.34],["a",2.48],["pin",2.6],["in",2.68],["output",2.78],["and",3.12],["blink",3.58],["the",3.88],["LED.",4.1]],
  m4: [["In",0],["GPIO",0.28],["input,",1.14],["your",2.52],["code",2.6],["reads",3.02],["the",3.6],["button",3.82],["over",4.16],["and",4.64],["over,",4.88],["lights",5.84],["the",6.14],["LED",6.38],["while",6.86],["it's",7.18],["held,",7.4],["and",7.98],["counts",8.1],["the",8.32],["presses.",8.52]],
  m5: [["Then",0],["comes",0.3],["the",0.52],["build.",0.66],["You",1.52],["watch",1.58],["an",1.78],["AI",1.92],["agent",2.22],["write",2.7],["a",2.92],["small",3.08],["app",3.34],["that",3.64],["uses",3.84],["both",4.12],["and",4.58],["run",5.34],["it",5.5],["on",5.6],["the",5.66],["RAILBOARD.",5.78]],
  m6: [["And",0],["last,",0.28],["you",1.08],["see",1.14],["the",1.32],["real",1.48],["board",1.74],["do",2.06],["it",2.28],["on",2.48],["camera.",2.74]],
  n1: [["On",0],["the",0.24],["bench,",0.4],["you",1.3],["need",1.36],["your",1.54],["ESP32",1.68],["board",2.8],["and",3.2],["its",3.64],["USB",3.76],["cable,",4.26],["a",5.26],["breadboard",5.28],["and",5.76],["a",6.14],["few",6.22],["wires.",6.46]],
  n1b: [["A",0],["breadboard",0.22],["is",0.68],["a",0.94],["board",1.2],["full",1.54],["of",2],["little",2.22],["holes.",2.34],["You",3.32],["push",3.38],["the",3.6],["parts",3.74],["and",4.02],["wires",4.16],["in",4.52],["and",4.84],["the",5.18],["holes",5.3],["connect",5.58],["them",6],["underneath.",6.18]],
  n2: [["You",0],["also",0.2],["need",0.44],["an",0.62],["LED,",0.76],["a",2.02],["push",2.1],["button,",2.32],["and",3.18],["a",3.28],["resistor,",3.42],["which",4.44],["is",4.62],["a",4.7],["small",4.84],["part",5.08],["that",5.4],["holds",5.56],["back",5.82],["the",6.06],["electricity",6.24],["to",6.82],["protect",7.34],["the",7.7],["LED.",7.9]],
  n2b: [["Pick",0],["a",0.32],["220",0.56],["ohm",1.32],["one.",1.6],["Ohms",2.28],["measure",2.5],["how",2.8],["much",3.18],["a",3.42],["resistor",3.54],["holds",3.9],["back.",4.22]],
  n3: [["On",0],["your",0.24],["computer,",0.36],["you",1.38],["need",1.42],["ESPIDF",1.66],["in",3.46],["VS",3.76],["Code,",4.36],["which",5.08],["you",5.34],["installed",5.48],["in",5.92],["the",6.04],["Setup",6.18],["Module.",6.36]],
  n4: [["And",0],["you",0.26],["use",0.38],["it",0.58],["just",0.7],["like",0.82],["in",0.98],["your",1.06],["first",1.18],["project.",1.38],["Build",2.36],["the",2.5],["program,",2.68],["flash",3.48],["it",3.8],["onto",3.96],["the",4.1],["board,",4.26],["and",4.9],["watch",5.1],["what",5.36],["it",5.5],["prints",5.62],["in",5.86],["the",5.98],["monitor.",6.08]],
  n5: [["And",0],["that's",0.2],["everything",0.5],["you",0.86],["need.",1.06]],
  z1: [["First",0],["up,",0.38],["GPIO",1.08],["output.",1.88]],
};
// ── end generated ──

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9.]/g, '').replace(/\.$/, '');
export const at = (id: string) => VO_AT[id] ?? 0;
export function w(id: string, word: string, n = 0, plus = 0): number {
  const ws = VO_WORDS[id];
  if (!ws) return 0;
  const target = norm(word);
  let k = 0;
  for (const [x, s] of ws) if (norm(x).startsWith(target) && k++ === n) return +(at(id) + s + plus).toFixed(2);
  throw new Error(`cue: no "${word}" #${n} in VO line ${id}: ${ws.map((x) => x[0]).join(' ')}`);
}
export function end(id: string): number {
  const ws = VO_WORDS[id];
  return ws?.length ? +(at(id) + ws[ws.length - 1][1] + 0.4).toFixed(2) : at(id);
}

// ── scenes ─────────────────────────────────────────────────────────────────

export const TAIL: Record<string, number> = { want: 1.2, what: 1.5, map: 2.5, needs: 2.5, go: 4.5 };
const dur = (id: string, fallback: number) => SCENE_DUR[id] ?? fallback;
export const SCENES = [
  { id: 'want', dur: dur('want', 30) },
  { id: 'what', dur: dur('what', 50) },
  { id: 'map', dur: dur('map', 30) },
  { id: 'needs', dur: dur('needs', 40) },
  { id: 'go', dur: dur('go', 6) },
] as const;
export type SceneId = (typeof SCENES)[number]['id'];
export function sceneStart(id: SceneId): number {
  let t = 0;
  for (const s of SCENES) {
    if (s.id === id) return t;
    t += s.dur;
  }
  throw new Error(`no scene ${id}`);
}
export const sceneDur = (id: SceneId) => SCENES.find((s) => s.id === id)!.dur;
export const SECONDS = SCENES.reduce((a, s) => a + s.dur, 0);
export const INTRO_FRAMES = Math.round(SECONDS * FPS);

// ── 1. the want ────────────────────────────────────────────────────────────

export const WANT = {
  /** view A: the letterbox · view B: the bench */
  views: [0, at('w2')],
  box: 0.3,
  letter: w('w1', 'letter', 1), // #0 is "letterbox"
  flap: w('w1', 'flap'),
  light: w('w1', 'light'),
  board: at('w2'),
  button: w('w2', 'button'),
  led: w('w3', 'LED'),
  blink: w('w4', 'switch'),
  press: w('w4', 'read'),
  dim: at('w5'),
  pins: w('w5', 'reach'),
  captions: [
    { at: at('w1'), text: 'the letterbox: a letter pushes the flap open → the light comes on' },
    { at: at('w2'), text: 'the switch on the flap → a push button: connects two wires while held' },
    { at: at('w3'), text: 'the light → an LED: a small electric light' },
    { at: at('w4'), text: 'by the end: your code switches the LED and reads the button' },
    { at: at('w5'), text: 'how does your code reach them?' },
  ] as Caption[],
};

// ── 2. what it is ──────────────────────────────────────────────────────────

export const WHAT = {
  views: [at('g1'), at('g2'), at('g5')],
  sweep: w('g1', 'pins'),
  pinDef: w('g1', 'metal'),
  gpio: at('g1b'),
  spell: w('g1b', 'general'),
  pick: w('g2', 'decides'),
  out: at('g3'),
  level: w('g3', 'level'),
  high: w('g3b', 'high'),
  low: w('g3b', 'low'),
  volts: at('g3c'),
  digits: at('g3d'),
  in: at('g4'),
  reads: w('g4', 'reads'),
  press: w('g4b', 'pressing'),
  release: w('g4b', 'let'),
  wave: at('g5'),
  between: w('g5', 'nothing'),
  digital: w('g5', 'digital'),
  captions: [
    { at: at('g1'), text: 'a pin = a metal leg of the chip · you wire your parts to it' },
    { at: at('g1b'), text: 'GPIO = general-purpose input / output' },
    { at: at('g2'), text: 'your code decides what each pin does: output or input' },
    { at: at('g3'), text: 'output: your code sets its level · high or low' },
    { at: at('g3b'), text: 'high = 3.3 V → LED lights · low = 0 V → LED dark' },
    { at: at('g3c'), text: 'volts = how hard the pin pushes' },
    { at: at('g3d'), text: 'in your code: high = 1 · low = 0' },
    { at: at('g4'), text: 'input: your code reads the level the pin sees' },
    { at: at('g4b'), text: 'pressed → low → 0 · let go → high → 1' },
    { at: at('g5'), text: 'two levels, nothing in between: digital' },
  ] as Caption[],
};

// ── 3. the map ─────────────────────────────────────────────────────────────

export const MAP = {
  in: at('m1'),
  /** the three parts, labelled over the cards: theory (cards 1–2), build (3), on the bench (4) */
  parts: [
    { label: 'theory', at: at('m2'), from: 0, to: 1 },
    { label: 'build', at: at('m5'), from: 2, to: 2 },
    { label: 'on the bench', at: at('m6'), from: 3, to: 3 },
  ],
  cards: [
    { title: 'GPIO output', slug: 'gpio', promise: 'make a pin an output, and blink the LED', at: at('m3') },
    { title: 'GPIO input', slug: 'gpio-input', promise: 'read the button over and over: the LED follows it, the presses are counted', at: at('m4') },
    { title: 'Build', slug: '', promise: 'an AI agent writes a small app that uses both, on the real board', at: at('m5') },
    { title: 'On the bench', slug: '', promise: 'the real board, on camera', at: at('m6') },
  ],
  captions: [
    { at: at('m1'), text: 'a module = a group of videos on one topic · this one: three parts' },
    { at: at('m2'), text: '1 · theory: two short animated videos' },
    { at: at('m3'), text: 'GPIO output: make a pin an output, blink the LED' },
    { at: at('m4'), text: 'GPIO input: read the button over and over, count the presses' },
    { at: at('m5'), text: '2 · build: an AI agent writes an app that uses both' },
    { at: at('m6'), text: '3 · on the bench: the real board, on camera' },
  ] as Caption[],
};

// ── 4. what you need ───────────────────────────────────────────────────────

export const NEEDS = {
  items: [
    { at: w('n1', 'ESP32'), kind: 'board', label: 'ESP32 board' },
    { at: w('n1', 'USB'), kind: 'usb', label: 'USB cable' },
    { at: w('n1', 'breadboard'), kind: 'breadboard', label: 'breadboard' },
    { at: w('n1', 'wires'), kind: 'wires', label: 'jumper wires' },
    { at: w('n2', 'LED'), kind: 'led', label: 'an LED' },
    { at: w('n2', 'button'), kind: 'button', label: 'push button' },
    { at: w('n2', 'resistor'), kind: 'resistor', label: '220 Ω resistor', sub: 'red · red · brown · gold' },
  ] as { at: number; kind: 'board' | 'usb' | 'breadboard' | 'wires' | 'led' | 'resistor' | 'button'; label: string; sub?: string }[],
  /** the box under the parts: breadboard · resistor · ESP-IDF in VS Code · the checklist */
  views: [at('n1b'), at('n2'), at('n3'), at('n5')],
  push: w('n1b', 'push'),
  connect: w('n1b', 'connect'),
  holdsBack: w('n2', 'holds'),
  ohms: w('n2b', 'ohm'),
  vscode: at('n3'),
  steps: [w('n4', 'build'), w('n4', 'flash'), w('n4', 'monitor')],
  check: [
    { at: w('n5', 'everything'), label: 'board · USB cable · breadboard · wires' },
    { at: w('n5', 'everything', 0, 0.3), label: 'LED · 220 Ω resistor · push button' },
    { at: w('n5', 'everything', 0, 0.6), label: 'ESP-IDF in VS Code' },
  ],
  captions: [
    { at: at('n1'), text: 'on the bench: ESP32 board · USB cable · breadboard · wires' },
    { at: at('n1b'), text: 'a breadboard: push parts into the holes · the holes connect them underneath' },
    { at: at('n2'), text: 'an LED · a push button · a resistor: holds back the electricity to protect the LED' },
    { at: at('n2b'), text: '220 Ω · ohms = how much a resistor holds back' },
    { at: at('n3'), text: 'on your computer: ESP-IDF in VS Code (installed in the Setup module)' },
    { at: at('n4'), text: 'as in Your first project: build → flash → monitor' },
    { at: at('n5'), text: 'that’s everything' },
  ] as Caption[],
};

// ── 5. go ──────────────────────────────────────────────────────────────────

export const GO = {
  line: at('z1'),
  card: 0,
  nextLabel: 'GPIO output',
  captions: [{ at: at('z1'), text: 'first up: GPIO output' }] as Caption[],
};

// ── sound (scripts/intro-audio.ts) ─────────────────────────────────────────

type Sound = { scene: SceneId; at: number; kind: 'tick' | 'thump' | 'clack' | 'buzz' | 'blip'; f?: number; amp?: number };
export const SOUND: Sound[] = [
  { scene: 'want', at: WANT.box, kind: 'tick', f: 2000, amp: 0.08 },
  { scene: 'want', at: WANT.letter + 0.66, kind: 'clack', amp: 0.12 },
  { scene: 'want', at: WANT.light, kind: 'blip', amp: 0.05 },
  { scene: 'want', at: WANT.board, kind: 'tick', f: 2000, amp: 0.09 },
  { scene: 'want', at: WANT.button, kind: 'tick', f: 2850, amp: 0.08 },
  { scene: 'want', at: WANT.led, kind: 'tick', f: 2600, amp: 0.08 },
  { scene: 'want', at: WANT.blink, kind: 'clack', amp: 0.14 },
  { scene: 'want', at: WANT.blink + 1, kind: 'clack', amp: 0.12 },
  { scene: 'want', at: WANT.press + 0.2, kind: 'clack', amp: 0.14 },
  { scene: 'want', at: WANT.pins, kind: 'thump', amp: 0.2 },
  { scene: 'what', at: WHAT.pinDef, kind: 'tick', f: 3100, amp: 0.05 },
  { scene: 'what', at: WHAT.gpio, kind: 'thump', amp: 0.26 },
  ...[0, 1, 2, 3].map((i) => ({ scene: 'what' as SceneId, at: WHAT.spell + 0.18 * i, kind: 'tick' as const, f: 1800 + 250 * i, amp: 0.1 })),
  { scene: 'what', at: WHAT.views[1], kind: 'tick', f: 2000, amp: 0.09 },
  { scene: 'what', at: WHAT.pick, kind: 'tick', f: 3100, amp: 0.05 },
  { scene: 'what', at: WHAT.high, kind: 'clack', amp: 0.16 },
  { scene: 'what', at: WHAT.low, kind: 'clack', amp: 0.14 },
  { scene: 'what', at: WHAT.volts, kind: 'tick', f: 2600, amp: 0.07 },
  { scene: 'what', at: WHAT.digits, kind: 'tick', f: 2800, amp: 0.07 },
  { scene: 'what', at: WHAT.press, kind: 'clack', amp: 0.14 },
  { scene: 'what', at: WHAT.release, kind: 'clack', amp: 0.1 },
  { scene: 'what', at: WHAT.views[2], kind: 'tick', f: 2000, amp: 0.09 },
  { scene: 'what', at: WHAT.digital, kind: 'thump', amp: 0.22 },
  { scene: 'map', at: MAP.in, kind: 'tick', f: 2000, amp: 0.09 },
  ...MAP.parts.map((p) => ({ scene: 'map' as SceneId, at: p.at, kind: 'tick' as const, f: 3100, amp: 0.05 })),
  ...MAP.cards.map((c, i) => ({ scene: 'map' as SceneId, at: c.at + 0.05, kind: 'tick' as const, f: 2600 + 200 * i, amp: 0.1 })),
  ...NEEDS.items.map((x, i) => ({ scene: 'needs' as SceneId, at: x.at, kind: 'tick' as const, f: 2400 + 80 * i, amp: 0.07 })),
  { scene: 'needs', at: NEEDS.push, kind: 'clack', amp: 0.12 },
  { scene: 'needs', at: NEEDS.connect, kind: 'tick', f: 3100, amp: 0.05 },
  { scene: 'needs', at: NEEDS.ohms, kind: 'tick', f: 3100, amp: 0.05 },
  { scene: 'needs', at: NEEDS.vscode, kind: 'tick', f: 2000, amp: 0.09 },
  ...NEEDS.steps.map((s) => ({ scene: 'needs' as SceneId, at: s, kind: 'tick' as const, f: 2350, amp: 0.1 })),
  ...NEEDS.check.map((x) => ({ scene: 'needs' as SceneId, at: x.at, kind: 'blip' as const, amp: 0.05 })),
  { scene: 'go', at: GO.line, kind: 'thump', amp: 0.4 },
];

// ── voice-over ─────────────────────────────────────────────────────────────

export type VoLine = { id: string; scene: SceneId; at: number; text: string; say?: string; pause?: number; fixed?: boolean };
export const VOICE = 'chatterbox:mair';
const L = (id: string, scene: SceneId, text: string, say?: string, pause?: number): VoLine => ({ id, scene, at: at(id), text, say, pause });

export const VO: VoLine[] = [
  // 1 · the want
  L('w1', 'want', "Let's say you want to build the letterbox from the course's first video: when a letter pushes the flap open, a light comes on.", undefined, 0.8),
  L('w2', 'want', 'On your desk, the switch on the flap becomes a push button, which connects two wires while you hold it down.', undefined, 0.8),
  L('w3', 'want', 'And the light becomes an LED, which is a small electric light.', undefined, 0.4),
  L('w4', 'want', 'By the end of these videos, your code will switch that LED on and off, and read that button.', undefined, 0.8),
  L('w5', 'want', 'So how does your code reach a button and an LED?', undefined, 0.8),
  // 2 · what it is
  L('g1', 'what', 'The answer is: through its pins. A pin is a metal leg of the chip, and you wire your parts to it.', undefined, 0.6),
  L('g1b', 'what', 'Most of the pins are GPIO pins. GPIO is short for general-purpose input and output.', 'Most of the pins are G P I O pins. G P I O is short for general-purpose input and output.', 0.6),
  L('g2', 'what', "They're called general-purpose because your code decides what each pin does: it can be an output, or an input.", undefined, 0.8),
  L('g3', 'what', 'Make a pin an output, and your code sets its level, which is either high or low.', undefined, 0.8),
  L('g3b', 'what', 'High puts 3.3 volts on the pin, and the LED lights up. Low puts zero volts on it, and the LED goes dark.', 'High puts three point three volts on the pin, and the LED lights up. Low puts zero volts on it, and the LED goes dark.', 0.5),
  L('g3c', 'what', 'Volts measure how hard the pin pushes.', undefined, 0.4),
  L('g3d', 'what', 'In your code, high is a one, and low is a zero.', undefined, 0.6),
  L('g4', 'what', 'Make a pin an input, and it works the other way round: your code reads the level that the pin sees.', undefined, 0.8),
  L('g4b', 'what', 'Here, pressing the button pulls the pin low, so your code reads a zero. When you let go, it reads a one.', undefined, 0.5),
  L('g5', 'what', "There are only two levels, with nothing in between, and that's what digital means.", undefined, 0.8),
  // 3 · the map
  L('m1', 'map', 'These videos make up a module, which is a group of videos on one topic, and this one is taught in three parts.', undefined, 0.6),
  L('m2', 'map', 'The first part is theory: two short animated videos.', undefined, 0.6),
  L('m3', 'map', 'In GPIO output, you make a pin an output, and blink the LED.', 'In G P I O output, you make a pin an output, and blink the LED.', 0.5),
  L('m4', 'map', "In GPIO input, your code reads the button over and over, lights the LED while it's held, and counts the presses.", "In G P I O input, your code reads the button over and over, lights the LED while it's held, and counts the presses.", 0.5),
  L('m5', 'map', 'Then comes the build: you watch an AI agent write a small app that uses both, and run it on the real board.', 'Then comes the build: you watch an A I agent write a small app that uses both, and run it on the real board.', 0.8),
  L('m6', 'map', 'And last, you see the real board do it, on camera.', undefined, 0.6),
  // 4 · what you need
  L('n1', 'needs', 'On the bench, you need your ESP32 board and its USB cable, a breadboard, and a few wires.', undefined, 0.6),
  L('n1b', 'needs', 'A breadboard is a board full of little holes. You push the parts and wires in, and the holes connect them underneath.', undefined, 0.6),
  L('n2', 'needs', 'You also need an LED, a push button, and a resistor, which is a small part that holds back the electricity to protect the LED.', undefined, 0.8),
  L('n2b', 'needs', 'Pick a 220 ohm one. Ohms measure how much a resistor holds back.', 'Pick a two hundred and twenty ohm one. Ohms measure how much a resistor holds back.', 0.4),
  L('n3', 'needs', 'On your computer, you need ESP-IDF in VS Code, which you installed in the Setup module.', 'On your computer, you need ESP-IDF in V S Code, which you installed in the setup module.', 0.8),
  L('n4', 'needs', 'And you use it just like in Your first project: build the program, flash it onto the board, and watch what it prints in the monitor.', undefined, 0.5),
  L('n5', 'needs', "And that's everything you need.", undefined, 0.6),
  // 5 · go
  L('z1', 'go', 'First up: GPIO output.', 'First up: G P I O output.', 0.6),
];
