/**
 * Core skills intro: the timeline. Single source of truth for picture AND sound.
 *
 *   want (the button and LED from Basic GPIO: short press → on/off, long press → blink;
 *         the board says what it saw, names what went wrong; someone else's long-press code)
 *     → what (core skills = the everyday tools of ESP-IDF; a knife and a pan in a kitchen)
 *     → map (a module in two parts: five theory videos · the build; one picture per skill)
 *     → needs (no new parts, ESP-IDF in VS Code, what it builds on)
 *     → go ("First up: logging and esp_err_t")
 *
 * Times are SCENE-RELATIVE. `node scripts/vo-plan.ts core-skills-intro` voices
 * every line and writes VO_AT / VO_WORDS / SCENE_DUR below; cues are `w(line, word)`.
 * Import-free (type-only imports are erased): Node runs it as-is.
 *
 *   node scripts/vo-plan.ts core-skills-intro   # re-time from the voice
 *   npm run core-skills-intro                   # soundtrack + render
 */
import type { Caption } from '../../components/pwm';

export const FPS = 30;
export const SECTION = '2-core-skills';
/** Position in its module (intro = 0); prefixes the files in out/<section>/. */
export const NUMBER = 0;

// ── generated: VO plan (node scripts/vo-plan.ts core-skills-intro) — do not edit by hand ──
export const VO_AT: Record<string, number> = {"w1":0.8,"w2":11.62,"w3":17.54,"w4":23.48,"w5":30.6,"c1":0.6,"c2":4.64,"m1":0.6,"m2":6.58,"m3":11.88,"m3b":20.44,"m3c":28.12,"m4":40.36,"m5":47.06,"m6":56.2,"m7":66.84,"m8":76.68,"m9":88.78,"n1":0.6,"n2":10.9,"n3":17.32,"z1":0.6};
export const SCENE_DUR: Record<string, number> = {"want":38.66,"what":12.72,"map":98.18,"needs":25.36,"go":7.98};
export const VO_WORDS: Record<string, [string, number][]> = {
  w1: [["Let's",0],["say",0.34],["you",0.46],["want",0.62],["more",0.78],["from",1.08],["the",1.32],["button",1.48],["and",1.7],["the",1.94],["LED",2.1],["you",2.44],["wired",2.68],["up",2.84],["in",3.04],["basic",3.26],["GPIO.",3.68],["A",5.28],["short",5.68],["press",5.9],["switches",6.26],["the",6.62],["LED",6.88],["on",7.2],["or",7.56],["off,",7.78],["and",8.5],["a",8.62],["long",8.76],["press",8.92],["makes",9.24],["it",9.64],["blink.",9.78]],
  w2: [["And",0],["while",0.22],["it",0.44],["runs,",0.58],["you",1.26],["want",1.32],["the",1.48],["board",1.64],["to",1.82],["tell",2.02],["you",2.14],["what",2.28],["it",2.4],["saw,",2.58],["in",3.1],["the",3.36],["monitor,",3.5],["where",4.18],["you",4.36],["see",4.46],["what",4.7],["it",4.9],["prints.",5.04]],
  w3: [["If",0],["something",0.18],["goes",0.48],["wrong,",0.72],["you",1.42],["want",1.58],["the",1.74],["board",1.9],["to",2.04],["name",2.22],["the",2.48],["problem,",2.66],["instead",3.42],["of",3.74],["just",3.9],["leaving",4.04],["the",4.3],["LED",4.48],["dark.",4.78]],
  w4: [["Telling",0],["a",0.34],["short",0.54],["press",0.74],["from",1.02],["a",1.26],["long",1.4],["one",1.54],["takes",1.78],["careful",2.36],["code,",2.82],["but",3.54],["someone",3.66],["has",3.92],["already",4.1],["written",4.42],["it,",4.68],["so",5.14],["you'd",5.32],["rather",5.52],["use",5.7],["theirs.",6.06]],
  w5: [["None",0],["of",0.2],["that",0.36],["needs",0.5],["a",0.8],["new",0.96],["part",1.14],["on",1.48],["the",1.74],["bench.",1.88],["It",2.54],["needs",2.7],["a",3.02],["few",3.22],["skills",3.38],["that",3.88],["almost",4.14],["every",4.44],["ESP",4.92],["-IDF",5.42],["program",6.08],["uses.",6.4]],
  c1: [["These",0],["are",0.22],["the",0.34],["core",0.42],["skills,",0.64],["the",1.46],["everyday",1.56],["tools",1.86],["of",2.3],["ESP",2.5],["-IDF.",2.88]],
  c2: [["They're",0],["like",0.3],["the",0.44],["knife",0.62],["and",0.9],["the",1.22],["pan",1.32],["in",1.62],["a",1.78],["kitchen.",1.9],["You",2.68],["learn",2.74],["to",2.94],["use",3.12],["them",3.3],["once",3.46],["and",3.78],["then",4.3],["you",4.44],["use",4.6],["them",4.84],["in",5.02],["almost",5.18],["every",5.42],["recipe.",5.98]],
  m1: [["These",0],["videos",0.26],["make",0.7],["up",1.02],["a",1.2],["module",1.36],["which",1.72],["is",2.02],["a",2.16],["group",2.3],["of",2.46],["videos",2.68],["on",2.98],["one",3.24],["topic",3.42],["and",3.72],["this",4.14],["one",4.28],["is",4.42],["taught",4.56],["in",4.74],["two",4.94],["parts.",5.1]],
  m2: [["The",0],["first",0.2],["part",0.46],["is",0.8],["theory,",1.02],["five",1.88],["short",2.1],["animated",2.5],["videos,",2.94],["one",3.7],["skill",3.84],["each.",4.16]],
  m3: [["In",0],["logging",0.2],["and",0.56],["ESP",1.12],["error",1.66],["T,",1.92],["logging",2.7],["means",3],["your",3.32],["program",3.52],["writes",3.98],["short",4.3],["messages",4.7],["about",5.16],["what",5.64],["it's",5.88],["doing",6.12],["and",6.36],["you",6.8],["see",6.96],["them",7.22],["in",7.42],["the",7.62],["monitor.",7.74]],
  m3b: [["Each",0],["message",0.28],["has",0.62],["a",0.9],["level,",1.08],["which",1.54],["says",1.82],["how",2.16],["serious",2.48],["it",2.84],["is,",3.06],["and",3.72],["a",3.82],["tag,",3.96],["which",4.7],["says",4.86],["which",5.22],["part",5.62],["of",5.88],["the",6.04],["program",6.16],["wrote",6.54],["it.",6.82]],
  m3c: [["And",0],["most",0.22],["ESP",0.48],["-IDF",1.22],["calls",1.9],["handback,",2.2],["a",3.16],["result",3.28],["called",3.68],["an",4.24],["ESP",4.38],["-ERROR",4.92],["-T,",5.14],["ESP",5.9],["-OK",6.24],["when",6.62],["nothing",6.84],["went",7.14],["wrong,",7.32],["or",7.84],["an",8.1],["error",8.26],["code",8.44],["with",8.72],["a",8.88],["name,",9.04],["like",9.6],["ESP",9.7],["-ERROR",10.22],["-INVALID",10.5],["-ARG.",11.12]],
  m4: [["Then",0],["come",0.24],["two",0.5],["C",0.82],["primers,",1.1],["which",1.64],["are",1.74],["short",1.86],["lessons",2.14],["on",2.52],["the",2.72],["C",2.84],["language",3.06],["that",3.48],["ESP",3.96],["-IDF",4.56],["code",5.26],["is",5.52],["written",5.72],["in.",5.98]],
  m5: [["In",0],["pointers",0.22],["and",0.66],["structs,",1.04],["a",2],["struct",2.08],["keeps",2.42],["a",2.76],["group",2.9],["of",3.04],["settings",3.28],["together",3.6],["under",4.02],["one",4.52],["name",4.78],["and",5.14],["a",5.52],["pointer",5.72],["tells",6.02],["a",6.3],["call",6.46],["where",6.8],["in",7.16],["memory",7.4],["to",7.66],["find",7.9],["them.",8.16]],
  m6: [["In",0],["callbacks,",0.24],["a",1.08],["callback",1.18],["is",1.54],["a",1.88],["function",2.06],["of",2.3],["yours,",2.52],["a",3.22],["named",3.34],["block",3.7],["of",4.06],["code",4.36],["that",4.64],["you",5.04],["hand",5.22],["over,",5.52],["so",6.2],["other",6.38],["code",6.66],["can",7],["run",7.28],["it",7.52],["when",7.7],["something",7.88],["happens,",8.28],["like",8.92],["a",9.18],["long",9.34],["press.",9.52]],
  m7: [["In",0],["components",0.22],["and",0.68],["the",0.98],["registry,",1.1],["a",2.08],["component",2.18],["is",2.56],["a",2.8],["package",3.02],["of",3.28],["ready",3.52],["-made",3.72],["code",3.98],["that",4.34],["you",4.84],["add",5.02],["to",5.2],["your",5.36],["project",5.52],["and",5.9],["the",6.38],["registry",6.54],["is",6.94],["Espressif's",7.16],["online",7.9],["catalog",8.24],["of",8.6],["them.",8.88]],
  m8: [["In",0],["Menu",0.22],["Config,",0.54],["you",1.34],["change",1.5],["your",1.88],["project",2.14],["settings",2.44],["in",2.9],["a",3.16],["menu",3.36],["without",3.64],["touching",4.32],["your",4.78],["code.",5.02],["A",5.96],["setting",6.12],["is",6.34],["a",6.52],["choice",6.76],["that",7],["gets",7.24],["built",7.44],["into",7.76],["your",8.08],["program,",8.28],["like",9.22],["how",9.44],["many",9.64],["messages",9.86],["the",10.28],["monitor",10.54],["shows.",10.86]],
  m9: [["Then",0],["comes",0.26],["the",0.58],["build.",0.74],["You",1.64],["watch",1.72],["an",1.9],["AI",2.08],["agent",2.44],["write",2.9],["a",3.2],["small",3.36],["app",3.64],["from",3.92],["a",4.14],["prompt",4.24],["that",4.54],["uses",4.8],["these",5.14],["skills",5.42],["and",5.78],["run",6.32],["it",6.5],["on",6.62],["the",6.76],["real",6.9],["board.",7.08]],
  n1: [["For",0],["this",0.18],["module,",0.34],["you",1.26],["don't",1.34],["need",1.56],["any",1.78],["new",2.06],["parts,",2.28],["just",3.16],["your",3.38],["board",3.58],["and",3.86],["its",4.14],["USB",4.32],["cable,",4.78],["and",5.54],["the",5.72],["button",5.82],["and",6.1],["LED",6.48],["from",6.9],["BasicGPIO",7.32],["on",8.48],["the",9.02],["breadboard.",9.14]],
  n2: [["On",0],["your",0.18],["computer",0.38],["you",0.8],["need",1.02],["ESP",1.24],["-IDF",1.98],["in",2.92],["VS",3.1],["Code",3.42],["which",3.82],["you",4.38],["installed",4.52],["in",4.9],["the",5.1],["setup",5.26],["module.",5.44]],
  n3: [["And",0],["it",0.2],["builds",0.32],["on",0.58],["what",0.72],["you've",0.84],["done",1.04],["so",1.14],["far,",1.36],["making",2.02],["a",2.2],["pin",2.38],["an",2.52],["output,",2.68],["reading",3.48],["a",3.66],["button,",3.84],["and",4.44],["printing",4.66],["with",4.98],["printf.",5.2]],
  z1: [["First",0],["up,",0.26],["logging",0.82],["and",1.06],["ESP",1.54],["Error",2.08],["T.",2.46]],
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

export const TAIL: Record<string, number> = { want: 1.2, what: 1.5, map: 2.0, needs: 2.5, go: 4.5 };
const dur = (id: string, fallback: number) => SCENE_DUR[id] ?? fallback;
export const SCENES = [
  { id: 'want', dur: dur('want', 34) },
  { id: 'what', dur: dur('what', 14) },
  { id: 'map', dur: dur('map', 80) },
  { id: 'needs', dur: dur('needs', 22) },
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

// ── the real log lines (lab/logs, recorded in QEMU; FACTS.md "Lab") ─────────

export type LogLine = { level: 'I' | 'W' | 'E'; time: string; tag: string; msg: string };
/** lab/logs/v0.log l.57–61: the button program, presses simulated */
export const LOG_RUN: LogLine[] = [
  { level: 'I', time: '1601', tag: 'button', msg: 'ready: LED on GPIO 2, button on GPIO 18' },
  { level: 'I', time: '2801', tag: 'button', msg: 'short press: LED on' },
  { level: 'I', time: '3751', tag: 'button', msg: 'short press: LED off' },
  { level: 'W', time: '4221', tag: 'button', msg: 'press of 20 ms is too short, ignored' },
  { level: 'I', time: '6101', tag: 'button', msg: 'long press: LED blinking' },
];
/** lab/logs/v1.log l.57–58: the LED set up on GPIO 34 by mistake */
export const LOG_ERROR: LogLine[] = [
  { level: 'E', time: '1523', tag: 'gpio', msg: 'io_num=34 can only be input' },
  { level: 'E', time: '1523', tag: 'button', msg: 'LED setup failed: ESP_ERR_INVALID_ARG' },
];
/** lab/logs/warn.log l.34: the same program with Default log verbosity = Warning */
export const LOG_WARN: LogLine[] = [{ level: 'W', time: '6740', tag: 'button', msg: 'press of 20 ms is too short, ignored' }];
export const QEMU_LABEL = 'recorded in QEMU (ESP32 emulator) · the presses are simulated';

// ── 1. the want ────────────────────────────────────────────────────────────

/** the monitor replay in w2: one line every ~0.7 s from "tell", the long press held 1.3 s before its line */
const replay0 = () => w('w2', 'tell');
export const WANT = {
  bench: 0.3,
  short: w('w1', 'short'),
  long: w('w1', 'long'),
  /** the board, the button and the LED reset; the monitor comes in */
  monitor: at('w2'),
  lines: [0, 0.7, 1.4, 2.0, 3.6].map((d) => +(replay0() + d).toFixed(2)),
  /** the long press in the replay: held from here to lines[4] */
  longDown: +(replay0() + 2.3).toFixed(2),
  error: at('w3'),
  errLines: [w('w3', 'wrong'), w('w3', 'name')],
  dark: w('w3', 'dark'),
  ready: at('w4'),
  readyTick: w('w4', 'theirs'),
  noParts: w('w5', 'part'),
  skills: w('w5', 'skills'),
  captions: [
    { at: at('w1'), text: 'short press → LED on / off · long press → it blinks' },
    { at: at('w2'), text: 'the board says what it saw, in the monitor' },
    { at: at('w3'), text: 'something goes wrong → it names the problem' },
    { at: at('w4'), text: 'the long-press code: someone has already written it' },
    { at: at('w5'), text: 'no new parts · a few skills almost every ESP-IDF program uses' },
  ] as Caption[],
};

// ── 2. what it is ──────────────────────────────────────────────────────────

export const WHAT = {
  title: w('c1', 'core'),
  sub: w('c1', 'everyday'),
  /** the five tool tiles, one after another from "tools" */
  tools: [0, 1, 2, 3, 4].map((i) => +(w('c1', 'tools') + 0.22 * i).toFixed(2)),
  knife: w('c2', 'knife'),
  learn: w('c2', 'learn'),
  /** the knife and pan fly into each recipe card */
  recipes: [0, 1, 2].map((i) => +(w('c2', 'recipe') - 0.6 + 0.35 * i).toFixed(2)),
  captions: [
    { at: at('c1'), text: 'core skills = the everyday tools of ESP-IDF' },
    { at: at('c2'), text: 'like a knife and a pan: learn them once, use them in almost every recipe' },
  ] as Caption[],
};

// ── 3. the map ─────────────────────────────────────────────────────────────

export type StripCard = { title: string; part: 'theory' | 'build'; at: number };
export const MAP = {
  in: at('m1'),
  theory: w('m2', 'theory'),
  /** the six cards in the strip; each lights when the VO names it */
  cards: [
    { title: 'Logging and esp_err_t', part: 'theory', at: at('m3') },
    { title: 'C primer: pointers and structs', part: 'theory', at: at('m5') },
    { title: 'C primer: callbacks', part: 'theory', at: at('m6') },
    { title: 'Components and the registry', part: 'theory', at: at('m7') },
    { title: 'menuconfig', part: 'theory', at: at('m8') },
    { title: 'Build', part: 'build', at: at('m9') },
  ] as StripCard[],
  /** the stage under the strip: overview · logging · esp_err_t · C primers · struct · callback · component · menuconfig · build */
  views: [at('m1'), at('m3'), at('m3c'), at('m4'), at('m5'), at('m6'), at('m7'), at('m8'), at('m9')],
  // logging
  logLines: [0, 1, 2, 3, 4].map((i) => +(w('m3', 'messages') + 0.3 * i).toFixed(2)),
  level: w('m3b', 'level'),
  serious: w('m3b', 'serious'),
  tag: w('m3b', 'tag'),
  // esp_err_t
  result: w('m3c', 'result'),
  ok: w('m3c', 'nothing'),
  errName: w('m3c', 'name'),
  // C primers
  primers: w('m4', 'primers'),
  lesson: w('m4', 'lessons'),
  // struct and pointer
  struct: w('m5', 'struct', 1), // #0 is "structs" in the title
  together: w('m5', 'together'),
  structName: w('m5', 'name'),
  pointer: w('m5', 'pointer'),
  memory: w('m5', 'memory'),
  // callback
  fn: w('m6', 'function'),
  handOver: w('m6', 'hand'),
  happens: w('m6', 'happens'),
  longPress: w('m6', 'long'),
  // component and registry
  pkg: w('m7', 'package'),
  add: w('m7', 'add'),
  registry: w('m7', 'registry', 1),
  // menuconfig
  menu: w('m8', 'menu', 1), // #0 is "menuconfig"
  untouched: w('m8', 'touching'),
  setting: w('m8', 'setting', 1), // #0 is "settings"
  choose: w('m8', 'many'),
  // build
  agent: w('m9', 'agent'),
  board: w('m9', 'board'),
  captions: [
    { at: at('m1'), text: 'a module = a group of videos on one topic · this one: two parts' },
    { at: at('m2'), text: '1 · theory: five short animated videos, one skill each' },
    { at: at('m3'), text: 'logging: your program writes short messages · you see them in the monitor' },
    { at: at('m3b'), text: 'level = how serious it is · tag = which part of the program wrote it' },
    { at: at('m3c'), text: 'esp_err_t = the result a call hands back: ESP_OK, or an error code with a name' },
    { at: at('m4'), text: 'C primer = a short lesson on C, the language ESP-IDF code is written in' },
    { at: at('m5'), text: 'struct = settings kept together under one name · pointer = where it is in memory' },
    { at: at('m6'), text: 'callback = your function, handed over, run when something happens' },
    { at: at('m7'), text: 'component = ready-made code you add · registry = Espressif’s online catalogue' },
    { at: at('m8'), text: 'menuconfig: change settings in a menu, not in your code · setting = a choice built into your program' },
    { at: at('m9'), text: '2 · build: an AI agent writes an app that uses these skills, on the real board' },
  ] as Caption[],
};

// ── 4. what you need ───────────────────────────────────────────────────────

export const NEEDS = {
  items: [
    { at: w('n1', 'board'), kind: 'board', label: 'ESP32 board' },
    { at: w('n1', 'USB'), kind: 'usb', label: 'USB cable' },
    { at: w('n1', 'button'), kind: 'button', label: 'push button' },
    { at: w('n1', 'LED'), kind: 'led', label: 'LED' },
    { at: w('n1', 'LED', 0, 0.2), kind: 'resistor', label: '220 Ω resistor' },
    { at: w('n1', 'breadboard'), kind: 'breadboard', label: 'breadboard' },
    { at: w('n1', 'breadboard', 0, 0.2), kind: 'wires', label: 'wires' },
  ] as { at: number; kind: 'board' | 'usb' | 'breadboard' | 'wires' | 'led' | 'resistor' | 'button'; label: string }[],
  noNew: w('n1', 'new'),
  sameBench: w('n1', 'Basic'),
  vscode: at('n2'),
  check: [
    { at: w('n3', 'output'), label: 'make a pin an output', sub: 'GPIO output' },
    { at: w('n3', 'reading'), label: 'read a button', sub: 'GPIO input' },
    { at: w('n3', 'printing'), label: 'print with printf', sub: 'Your first project' },
  ],
  captions: [
    { at: at('n1'), text: 'no new parts: your board, USB cable, and the Basic GPIO bench' },
    { at: at('n2'), text: 'on your computer: ESP-IDF in VS Code (installed in the Setup module)' },
    { at: at('n3'), text: 'builds on: a pin as an output · reading a button · printf' },
  ] as Caption[],
};

// ── 5. go ──────────────────────────────────────────────────────────────────

export const GO = {
  line: at('z1'),
  card: 0,
  nextLabel: 'Logging and esp_err_t',
  promise: 'messages with a level and a tag in the monitor · errors with a name',
  captions: [{ at: at('z1'), text: 'first up: logging and esp_err_t' }] as Caption[],
};

// ── sound (scripts/intro-audio.ts) ─────────────────────────────────────────

type Sound = { scene: SceneId; at: number; kind: 'tick' | 'thump' | 'clack' | 'buzz' | 'blip'; f?: number; amp?: number };
export const SOUND: Sound[] = [
  { scene: 'want', at: WANT.bench, kind: 'tick', f: 2000, amp: 0.08 },
  { scene: 'want', at: WANT.short, kind: 'clack', amp: 0.14 },
  { scene: 'want', at: WANT.long, kind: 'clack', amp: 0.14 },
  { scene: 'want', at: WANT.monitor, kind: 'tick', f: 2000, amp: 0.09 },
  ...WANT.lines.map((t, i) => ({ scene: 'want' as SceneId, at: t, kind: 'tick' as const, f: 2400 + 80 * i, amp: 0.07 })),
  { scene: 'want', at: WANT.errLines[0], kind: 'tick', f: 2400, amp: 0.07 },
  { scene: 'want', at: WANT.errLines[1], kind: 'buzz', amp: 0.07 },
  { scene: 'want', at: WANT.ready, kind: 'tick', f: 2000, amp: 0.09 },
  { scene: 'want', at: WANT.readyTick, kind: 'blip', amp: 0.05 },
  { scene: 'want', at: WANT.skills, kind: 'thump', amp: 0.2 },
  { scene: 'what', at: WHAT.title, kind: 'thump', amp: 0.24 },
  ...WHAT.tools.map((t, i) => ({ scene: 'what' as SceneId, at: t, kind: 'tick' as const, f: 2600 + 200 * i, amp: 0.08 })),
  { scene: 'what', at: WHAT.knife, kind: 'tick', f: 2000, amp: 0.09 },
  ...WHAT.recipes.map((t) => ({ scene: 'what' as SceneId, at: t + 0.5, kind: 'clack' as const, amp: 0.1 })),
  { scene: 'map', at: MAP.in, kind: 'tick', f: 2000, amp: 0.09 },
  ...MAP.cards.map((c, i) => ({ scene: 'map' as SceneId, at: c.at + 0.05, kind: 'tick' as const, f: 2600 + 150 * i, amp: 0.1 })),
  ...MAP.logLines.map((t) => ({ scene: 'map' as SceneId, at: t, kind: 'tick' as const, f: 2400, amp: 0.05 })),
  { scene: 'map', at: MAP.level, kind: 'tick', f: 3100, amp: 0.05 },
  { scene: 'map', at: MAP.tag, kind: 'tick', f: 3100, amp: 0.05 },
  { scene: 'map', at: MAP.ok, kind: 'blip', amp: 0.05 },
  { scene: 'map', at: MAP.errName, kind: 'buzz', amp: 0.06 },
  { scene: 'map', at: MAP.pointer, kind: 'tick', f: 3100, amp: 0.06 },
  { scene: 'map', at: MAP.handOver, kind: 'clack', amp: 0.12 },
  { scene: 'map', at: MAP.longPress, kind: 'clack', amp: 0.12 },
  { scene: 'map', at: MAP.add, kind: 'clack', amp: 0.14 },
  { scene: 'map', at: MAP.choose, kind: 'clack', amp: 0.12 },
  { scene: 'map', at: MAP.board, kind: 'blip', amp: 0.05 },
  ...NEEDS.items.map((x, i) => ({ scene: 'needs' as SceneId, at: x.at, kind: 'tick' as const, f: 2400 + 80 * i, amp: 0.07 })),
  { scene: 'needs', at: NEEDS.vscode, kind: 'tick', f: 2000, amp: 0.09 },
  ...NEEDS.check.map((x) => ({ scene: 'needs' as SceneId, at: x.at, kind: 'blip' as const, amp: 0.05 })),
  { scene: 'go', at: GO.line, kind: 'thump', amp: 0.4 },
];

// ── voice-over ─────────────────────────────────────────────────────────────

export type VoLine = { id: string; scene: SceneId; at: number; text: string; say?: string; pause?: number; fixed?: boolean };
export const VOICE = 'chatterbox:mair';
const L = (id: string, scene: SceneId, text: string, say?: string, pause?: number): VoLine => ({ id, scene, at: at(id), text, say, pause });

export const VO: VoLine[] = [
  // 1 · the want
  L('w1', 'want', "Let's say you want more from the button and the LED you wired up in Basic GPIO: a short press switches the LED on or off, and a long press makes it blink.", "Let's say you want more from the button and the LED you wired up in Basic G P I O. A short press switches the LED on or off, and a long press makes it blink.", 0.8),
  L('w2', 'want', 'And while it runs, you want the board to tell you what it saw, in the monitor, where you see what it prints.', undefined, 0.8),
  L('w3', 'want', 'If something goes wrong, you want the board to name the problem, instead of just leaving the LED dark.', undefined, 0.6),
  L('w4', 'want', "Telling a short press from a long one takes careful code, but someone has already written it, so you'd rather use theirs.", undefined, 0.8),
  L('w5', 'want', 'None of that needs a new part on the bench. It needs a few skills that almost every ESP-IDF program uses.', undefined, 0.8),
  // 2 · what it is
  L('c1', 'what', 'These are the core skills: the everyday tools of ESP-IDF.', undefined, 0.6),
  L('c2', 'what', "They're like the knife and the pan in a kitchen: you learn to use them once, and then you use them in almost every recipe.", undefined, 0.5),
  // 3 · the map
  L('m1', 'map', 'These videos make up a module, which is a group of videos on one topic, and this one is taught in two parts.', undefined, 0.6),
  L('m2', 'map', 'The first part is theory: five short animated videos, one skill each.', undefined, 0.5),
  L('m3', 'map', "In Logging and esp_err_t, logging means your program writes short messages about what it's doing, and you see them in the monitor.", "In Logging, and E S P error T, logging means your program writes short messages about what it's doing, and you see them in the monitor.", 0.8),
  L('m3b', 'map', 'Each message has a level, which says how serious it is, and a tag, which says which part of the program wrote it.', undefined, 0.5),
  L('m3c', 'map', 'And most ESP-IDF calls hand back a result, called an esp_err_t: ESP_OK when nothing went wrong, or an error code with a name, like ESP_ERR_INVALID_ARG.', 'And most ESP-IDF calls hand back a result, called an E S P error T. E S P OK when nothing went wrong, or an error code with a name, like E S P error invalid arg.', 0.6),
  L('m4', 'map', 'Then come two C primers, which are short lessons on the C language that ESP-IDF code is written in.', undefined, 0.8),
  L('m5', 'map', 'In Pointers and structs, a struct keeps a group of settings together, under one name, and a pointer tells a call where in memory to find them.', undefined, 0.5),
  L('m6', 'map', 'In Callbacks, a callback is a function of yours, a named block of code, that you hand over, so other code can run it when something happens, like a long press.', undefined, 0.8),
  L('m7', 'map', "In Components and the registry, a component is a package of ready-made code that you add to your project, and the registry is Espressif's online catalogue of them.", "In Components, and the registry, a component is a package of ready-made code that you add to your project, and the registry is Espressif's online catalogue of them.", 0.8),
  L('m8', 'map', "In menuconfig, you change your project settings in a menu, without touching your code. A setting is a choice that gets built into your program, like how many messages the monitor shows.", "In menu config, you change your project's settings in a menu, without touching your code. A setting is a choice that gets built into your program, like how many messages the monitor shows.", 0.8),
  L('m9', 'map', 'Then comes the build: you watch an AI agent write a small app from a prompt that uses these skills, and run it on the real board.', 'Then comes the build. You watch an A I agent write a small app from a prompt that uses these skills, and run it on the real board.', 0.8),
  // 4 · what you need
  L('n1', 'needs', "For this module, you don't need any new parts: just your board and its USB cable, and the button and LED from Basic GPIO, on the breadboard.", "For this module, you don't need any new parts. Just your board and its USB cable, and the button and LED from Basic G P I O, on the breadboard.", 0.6),
  L('n2', 'needs', 'On your computer, you need ESP-IDF in VS Code, which you installed in the Setup module.', 'On your computer, you need ESP-IDF in V S Code, which you installed in the setup module.', 0.8),
  L('n3', 'needs', "And it builds on what you've done so far: making a pin an output, reading a button, and printing with printf.", "And it builds on what you've done so far: making a pin an output, reading a button, and printing with print F.", 0.6),
  // 5 · go
  L('z1', 'go', 'First up: logging and esp_err_t.', 'First up: logging, and E S P error T.', 0.6),
];
