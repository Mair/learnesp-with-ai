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
export const VO_AT: Record<string, number> = {"w1":0.8,"w2":8.28,"w3":14.02,"w4":18.26,"w5":24.32,"g1":0.6,"g1b":6.56,"g2":14.48,"g3":20.94,"g3b":26.3,"g3c":35,"g3d":38.2,"g4":42.2,"g4b":48.34,"g5":56.16,"m1":0.6,"m2":6.68,"m3":10.46,"m4":15.46,"m5":23.44,"m6":30.5,"n1":0.6,"n1b":7.56,"n2":14.4,"n2b":23.22,"n3":28.94,"n4":35.26,"n5":42.76,"z1":0.6};
export const SCENE_DUR: Record<string, number> = {"want":28.72,"what":61.36,"map":36.32,"needs":46.5,"go":7.18};
export const VO_WORDS: Record<string, [string, number][]> = {
  w1: [["Let's",0],["say",0.34],["you",0.44],["want",0.58],["to",0.7],["build",0.86],["a",1.04],["letterbox",1.2],["from",1.56],["the",1.8],["course's",2],["first",2.58],["video.",2.74],["When",3.76],["a",3.9],["letter",4.04],["pushes",4.24],["the",4.52],["flap",4.72],["open,",4.96],["a",5.82],["light",5.9],["comes",6.14],["on.",6.46]],
  w2: [["On",0],["your",0.18],["desk,",0.36],["the",1.14],["switch",1.26],["on",1.46],["the",1.62],["flap",1.7],["becomes",1.96],["a",2.32],["push",2.5],["button,",2.64],["which",3.28],["connects",3.5],["two",3.78],["wires",4.08],["while",4.42],["you",4.64],["hold",4.76],["it",4.98],["down.",5.1]],
  w3: [["and",0],["the",0.2],["light",0.32],["becomes",0.48],["an",0.82],["LED",1.02],["which",1.4],["is",1.94],["a",2.06],["small",2.24],["electric",2.68],["light.",3.14]],
  w4: [["By",0],["the",0.16],["end",0.28],["of",0.36],["these",0.48],["videos",0.66],["your",1.1],["code",1.46],["will",1.72],["switch",1.92],["that",2.28],["LED",2.52],["on",2.94],["and",3.4],["off",3.68],["and",3.98],["read",4.52],["that",4.76],["button.",4.98]],
  w5: [["So,",0],["how",0.9],["does",0.96],["your",1.12],["code",1.26],["reach",1.6],["a",1.88],["button",2.12],["and",2.36],["an",2.78],["LED?",2.92]],
  g1: [["The",0],["answer",0.16],["is",0.46],["through",0.74],["its",1.16],["pins.",1.34],["A",2.24],["pin",2.34],["is",2.52],["a",2.62],["metal",2.76],["leg",2.94],["of",3.12],["the",3.26],["chip",3.38],["and",3.62],["you",4.06],["wire",4.18],["your",4.5],["parts",4.74],["to",5.02],["it.",5.2]],
  g1b: [["Most",0],["of",0.26],["the",0.44],["pins",0.56],["are",0.78],["GPIO",1.06],["pins.",1.7],["GPIO",2.96],["is",3.58],["short",4.34],["for",4.68],["general",5.04],["purpose",5.36],["input",5.84],["and",6.34],["output.",6.72]],
  g2: [["They're",0],["called",0.3],["general",0.42],["purpose",0.7],["because",1.04],["your",1.4],["code",1.68],["decides",1.98],["what",2.44],["each",2.64],["pin",2.86],["does.",3.12],["It",3.9],["can",3.96],["be",4.1],["an",4.24],["output",4.44],["or",4.78],["an",5.3],["input.",5.42]],
  g3: [["Make",0],["a",0.22],["pin",0.36],["in",0.52],["output,",0.64],["and",1.46],["your",1.52],["code",1.66],["sets",1.98],["its",2.32],["level,",2.52],["which",3.1],["is",3.32],["either",3.5],["high",3.74],["or",4.12],["low.",4.58]],
  g3b: [["High",0],["puts",0.24],["3",0.54],[".3",0.96],["volts",1.4],["on",1.62],["the",1.86],["pin",2.04],["and",2.24],["the",2.84],["LED",3],["lights",3.44],["up.",3.78],["Low",4.74],["puts",4.96],["zero",5.5],["volts",5.84],["on",6.18],["it",6.4],["and",6.58],["the",7],["LED",7.16],["goes",7.52],["dark.",7.9]],
  g3c: [["Volts",0],["measure",0.44],["how",0.82],["hard",1.38],["the",1.76],["pin",1.96],["pushes.",2.2]],
  g3d: [["In",0],["your",0.2],["code,",0.38],["high",1.06],["is",1.2],["a",1.44],["1",1.56],["and",1.76],["low",2.3],["is",2.54],["a",2.76],["0.",2.88]],
  g4: [["Make",0],["a",0.22],["pin",0.36],["an",0.5],["input",0.64],["and",0.94],["it",1.4],["works",1.5],["the",1.68],["other",2.06],["way",2.24],["around.",2.44],["Your",3.16],["code",3.3],["reads",3.64],["the",4.02],["level",4.28],["that",4.54],["the",4.86],["pin",5],["sees.",5.18]],
  g4b: [["Here",0],["pressing",0.24],["the",0.6],["button",0.78],["pulls",0.98],["the",1.42],["pin",1.68],["low",2],["so",2.44],["your",2.96],["code",3.12],["reads",3.46],["a",3.86],["zero.",4.04],["When",5.4],["you",5.56],["let",5.72],["go",5.86],["it",6.1],["reads",6.32],["a",6.62],["one.",6.76]],
  g5: [["There",0],["are",0.18],["only",0.32],["two",0.5],["levels",0.76],["with",1.1],["nothing",1.34],["in",1.64],["between,",1.84],["and",2.3],["that's",2.6],["what",2.88],["digital",3],["means.",3.3]],
  m1: [["These",0],["videos",0.26],["make",0.7],["up",1.02],["a",1.2],["module",1.36],["which",1.72],["is",2.02],["a",2.16],["group",2.3],["of",2.46],["videos",2.68],["on",2.98],["one",3.24],["topic",3.4],["and",3.72],["this",4.14],["one",4.28],["is",4.42],["taught",4.54],["in",4.72],["three",4.9],["parts.",5.06]],
  m2: [["The",0],["first",0.22],["part",0.46],["is",0.8],["theory,",0.98],["two",1.78],["short",1.94],["animated",2.28],["videos.",2.78]],
  m3: [["In",0],["GPIO",0.26],["output,",0.82],["you",1.82],["make",1.9],["a",2.08],["pin",2.2],["and",2.52],["output,",2.74],["and",3.6],["blink",3.66],["the",3.96],["LED.",4.16]],
  m4: [["In",0],["GPIO",0.24],["Input,",0.84],["your",1.86],["code",1.98],["reads",2.34],["the",2.7],["button",2.88],["over",3.2],["and",3.56],["over,",3.74],["lights",4.36],["the",4.64],["LED",4.84],["while",5.2],["it's",5.44],["held,",5.72],["and",6.24],["counts",6.36],["the",6.7],["presses.",6.92]],
  m5: [["Then",0],["comes",0.24],["the",0.54],["build.",0.7],["You",1.54],["watch",1.62],["an",1.84],["AI",2.04],["agent",2.32],["write",2.7],["a",2.9],["small",3.06],["app",3.36],["that",3.62],["uses",3.96],["both",4.24],["and",4.62],["run",5.2],["it",5.42],["on",5.58],["the",5.76],["real",5.9],["board.",6.08]],
  m6: [["And",0],["last,",0.22],["you",0.96],["see",1.02],["the",1.22],["real",1.42],["board",1.66],["do",1.98],["it",2.22],["on",2.48],["camera.",2.9]],
  n1: [["On",0],["the",0.22],["bench,",0.38],["you",1.18],["need",1.24],["your",1.46],["ESP32",1.62],["board",2.56],["and",3.02],["its",3.36],["USB",3.52],["cable,",3.96],["a",4.8],["breadboard",4.88],["and",5.38],["a",5.76],["few",5.86],["wires.",5.98]],
  n1b: [["A",0],["breadboard",0.18],["is",0.58],["a",0.76],["board",0.96],["full",1.18],["of",1.48],["little",1.7],["holes.",1.9],["You",2.92],["push",2.98],["the",3.22],["parts",3.38],["and",3.72],["wires",3.84],["in",4.08],["and",4.42],["the",4.88],["holes",5.02],["connect",5.24],["them",5.56],["underneath.",5.74]],
  n2: [["You",0],["also",0.16],["need",0.46],["an",0.78],["LED,",1],["a",2.02],["push",2.08],["button",2.28],["and",2.58],["a",3.04],["resistor,",3.18],["which",3.98],["is",4.32],["a",4.42],["small",4.56],["part",4.86],["that",5.18],["holds",5.4],["back",5.82],["the",6.06],["electricity",6.3],["to",6.9],["protect",7.5],["the",7.86],["LED.",8.08]],
  n2b: [["Pick",0],["a",0.18],["220",0.34],["ohm,",0.82],["1.",1.78],["Ohms",2.76],["measure",3.16],["how",3.42],["much",3.64],["a",3.84],["resistor",3.94],["holds",4.28],["back.",4.58]],
  n3: [["On",0],["your",0.18],["computer",0.38],["you",0.8],["need",1.02],["ESP",1.24],["-IDF",1.98],["in",2.92],["VS",3.1],["Code",3.42],["which",3.82],["you",4.38],["installed",4.52],["in",4.9],["the",5.1],["setup",5.26],["module.",5.44]],
  n4: [["And",0],["you",0.22],["use",0.38],["it",0.64],["just",0.9],["like",1.16],["in",1.4],["your",1.54],["first",1.72],["project.",1.96],["Build",2.9],["the",3.12],["program,",3.34],["flash",4],["it",4.28],["onto",4.42],["the",4.6],["board,",4.8],["and",5.18],["watch",5.56],["what",5.8],["it",5.96],["prints",6.1],["in",6.36],["the",6.52],["monitor.",6.64]],
  n5: [["And",0],["that's",0.24],["everything",0.52],["you",0.8],["need.",1]],
  z1: [["First",0],["up,",0.26],["GPIO",0.94],["output.",1.46]],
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
