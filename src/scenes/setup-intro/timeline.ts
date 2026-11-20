/**
 * Setup intro (the course's first video): the timeline. Single source of truth for picture AND sound.
 *
 *   welcome (title, a gadget idea, the tiny computer inside) → what (microcontroller, ESP32)
 *     → ai (agent, prompt, a wrong line, ESP-IDF in C) → method (modules, three parts)
 *     → map (Setup's four videos) → needs → go ("First up: installing ESP-IDF")
 *
 * Times are SCENE-RELATIVE. `node scripts/vo-plan.ts setup-intro` voices every line and writes
 * VO_AT / VO_WORDS / SCENE_DUR below; cues are `w(line, word)`. Import-free (type-only imports
 * are erased): Node runs it as-is.
 *
 *   node scripts/vo-plan.ts setup-intro   # re-time from the voice
 *   npm run setup-intro                   # soundtrack + render
 */
import type { Caption } from '../../components/pwm';

export const FPS = 30;
export const SECTION = '0-setup';
/** Position in its module (intro = 0); prefixes the files in out/<section>/. */
export const NUMBER = 0;

// ── generated: VO plan (node scripts/vo-plan.ts setup-intro) — do not edit by hand ──
export const VO_AT: Record<string, number> = {"w1":0.8,"w1b":3.46,"w2":6.52,"w3":14.48,"e1":0.6,"e2":3.78,"e3":10.52,"e4":16.32,"a1":0.6,"a2":5.78,"a3":11.26,"a4":14.78,"a5":20.72,"a6":29.04,"h1":0.6,"h2":5.86,"h3":13.54,"h4":19.12,"m1":0.6,"m2":4.58,"m3":12.88,"m4":18.08,"m5":21.46,"n1":0.6,"n2":5.3,"n3":11.66,"n4":16.1,"z1":0.6};
export const SCENE_DUR: Record<string, number> = {"welcome":20.4,"what":21.94,"ai":39.88,"method":25.46,"map":27.5,"needs":24.36,"go":8.26};
export const VO_WORDS: Record<string, [string, number][]> = {
  w1: [["Hi,",0],["my",0.76],["name",0.9],["is",1.12],["Mayor",1.3],["Swartz.",1.5]],
  w1b: [["Welcome",0],["to",0.46],["Learn",0.76],["ESP32.",0.96]],
  w2: [["Let's",0],["say",0.4],["you",0.5],["have",0.62],["an",0.78],["idea",0.9],["for",1.18],["a",1.4],["gadget,",1.56],["a",2.36],["plant",2.42],["pot",2.72],["with",3.02],["a",3.48],["light",3.66],["that",3.88],["comes",4.12],["on",4.4],["when",4.76],["the",5.34],["soil",5.56],["gets",5.86],["too",6.18],["dry.",6.4]],
  w3: [["Inside",0],["a",0.42],["gadget",0.58],["like",0.82],["that",1.04],["there's",1.34],["a",1.74],["tiny",1.9],["computer",2.08],["that",2.56],["reads",2.76],["the",2.96],["soil",3.18],["and",3.5],["switches",3.74],["the",4.04],["light.",4.3]],
  e1: [["That",0],["tiny",0.22],["computer",0.58],["is",1],["called",1.4],["a",1.62],["microcontroller.",1.82]],
  e2: [["It's",0],["a",0.26],["whole",0.34],["computer",0.56],["on",1],["one",1.2],["chip",1.38],["and",1.76],["it",2.22],["runs",2.36],["one",2.56],["program",2.86],["which",3.34],["controls",3.84],["the",4.24],["parts",4.48],["that",4.82],["are",4.96],["wired",5.06],["to",5.34],["it.",5.56]],
  e3: [["The",0],["ESP32",0.18],["is",1.14],["a",1.38],["family",1.54],["of",1.8],["microcontrollers",2.02],["made",2.88],["by",3.4],["a",3.6],["company",3.76],["called",4.04],["Espressif.",4.46]],
  e4: [["They're",0],["small",0.28],["and",0.62],["most",1.3],["of",1.52],["them",1.64],["have",1.76],["Wi",1.98],["-Fi",2.22],["and",2.5],["Bluetooth",2.7],["built",3.06],["in.",3.44]],
  a1: [["This",0],["course",0.22],["is",0.5],["about",0.7],["building",0.9],["ESP32",1.34],["projects",2.46],["with",3],["the",3.22],["help",3.34],["of",3.5],["an",3.66],["AI",3.8],["agent.",4.12]],
  a2: [["An",0],["AI",0.22],["agent",0.62],["is",1.04],["a",1.22],["program",1.42],["that",1.7],["writes",1.92],["code",2.26],["for",2.56],["you",2.82],["from",3.08],["what",3.54],["you",3.66],["ask",3.8],["it",4.04],["in",4.16],["plain",4.34],["words.",4.46]],
  a3: [["What",0],["you",0.24],["ask",0.42],["it",0.68],["to",0.82],["do",0.98],["is",1.22],["called",1.48],["a",1.86],["prompt.",2.1]],
  a4: [["But",0],["an",0.24],["agent",0.42],["can",0.72],["get",1.08],["things",1.26],["wrong,",1.54],["and",2.26],["if",2.48],["you",2.62],["can't",2.74],["read",3.06],["its",3.2],["code,",3.38],["you",4.32],["can't",4.44],["tell.",4.84]],
  a5: [["So",0],["these",0.24],["videos",0.5],["teach",0.84],["you",1.14],["how",1.36],["the",1.54],["ESP32",1.72],["works,",2.58],["one",3.62],["idea",3.76],["at",4.1],["a",4.32],["time,",4.46],["until",4.98],["you",5.26],["can",5.4],["read",5.58],["every",5.76],["line",6.1],["the",6.42],["agent",6.62],["writes.",6.9]],
  a6: [["The",0],["code",0.26],["is",0.52],["plain",0.68],["ESP",1.08],["-IDF,",1.68],["which",3],["is",3.1],["Espressif's",3.24],["own",3.9],["toolkit",4.06],["for",4.56],["writing",4.8],["ESP32",5.08],["programs,",6.08],["in",7.04],["the",7.3],["C",7.42],["programming",7.64],["language.",8.14]],
  h1: [["The",0],["course",0.26],["is",0.62],["split",0.92],["into",1.2],["modules",1.54],["and",1.98],["a",2.46],["module",2.58],["is",2.86],["a",3.06],["group",3.22],["of",3.32],["videos",3.52],["on",3.84],["one",4.12],["topic.",4.34]],
  h2: [["Each",0],["module",0.26],["is",0.64],["taught",0.86],["in",1.18],["three",1.58],["parts.",1.82],["First,",2.92],["short",3.42],["animated",3.66],["videos",4.1],["like",4.5],["this",4.7],["one",4.94],["explain",5.16],["each",5.64],["idea",5.92],["with",6.36],["pictures.",6.68]],
  h3: [["Then",0],["you",0.32],["watch",0.48],["an",0.7],["AI",0.84],["agent",1.26],["build",1.68],["a",2.08],["small",2.26],["app",2.54],["from",2.82],["a",3.02],["prompt",3.1],["using",3.52],["those",4.14],["ideas.",4.44]],
  h4: [["And",0],["when",0.22],["there's",0.34],["something",0.54],["to",0.76],["see,",0.94],["you",1.7],["see",1.76],["the",1.9],["real",2.06],["board",2.34],["do",2.66],["it",2.86],["on",3.14],["camera.",3.52]],
  m1: [["This",0],["first",0.22],["module",0.54],["gets",0.88],["your",1.14],["computer",1.34],["ready",1.68],["and",1.98],["it",2.44],["has",2.56],["four",2.72],["videos.",2.96]],
  m2: [["First,",0],["you",0.9],["install",1],["VS",1.42],["Code,",1.9],["which",2.78],["is",2.86],["the",3],["editor",3.18],["you",3.52],["write",3.8],["your",4.04],["code",4.2],["in,",4.42],["and",5.06],["then",5.22],["ESP",5.48],["-IDF",6.4],["itself.",7.26]],
  m3: [["Then",0],["you",0.3],["create",0.44],["your",0.76],["first",0.96],["project",1.24],["and",1.72],["run",2.28],["it",2.48],["on",2.64],["a",2.74],["board",2.9],["where",3.18],["it",3.42],["prints",3.54],["Hello",3.84],["World.",4.32]],
  m4: [["The",0],["third",0.2],["video",0.38],["shows",0.72],["you",1.06],["how",1.26],["to",1.38],["work",1.5],["with",1.7],["an",1.88],["AI",2.04],["agent.",2.36]],
  m5: [["And",0],["the",0.2],["last",0.32],["one",0.52],["is",0.7],["about",0.82],["the",1.04],["different",1.18],["ESP32",1.42],["chips",2.48],["and",2.94],["boards.",3.24]],
  n1: [["To",0],["follow",0.2],["along,",0.44],["you",1.06],["need",1.12],["a",1.26],["computer",1.42],["running",1.84],["Windows,",2.12],["Mac",2.98],["OS",3.16],["or",3.48],["Linux.",3.86]],
  n2: [["For",0],["the",0.22],["first",0.36],["project",0.6],["you",1.06],["also",1.46],["need",1.84],["an",2.1],["ESP32",2.26],["board",3.18],["and",3.64],["a",4.2],["USB",4.34],["cable",4.72],["to",5.1],["connect",5.3],["it.",5.6]],
  n3: [["If",0],["you",0.2],["already",0.34],["have",0.64],["an",1.04],["ESP32",1.18],["board,",2.02],["start",2.66],["with",2.98],["that",3.16],["one.",3.32]],
  n4: [["And",0],["you",0.18],["don't",0.3],["need",0.48],["any",0.6],["experience",0.78],["with",1.3],["microcontrollers,",1.56],["because",2.78],["every",3.1],["new",3.5],["word",3.78],["is",4.08],["explained",4.24],["the",4.66],["first",4.86],["time",5.18],["it",5.42],["comes",5.56],["up.",5.8]],
  z1: [["First",0],["up,",0.36],["installing",1.02],["ESP",1.52],["-IDF.",2.3]],
};
// ── end generated ──

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9.]/g, '').replace(/\.$/, '');
export const at = (id: string) => VO_AT[id] ?? 0;
export function w(id: string, word: string, n = 0, plus = 0): number {
  const ws = VO_WORDS[id];
  if (!ws) return at(id) + plus;
  const target = norm(word);
  let k = 0;
  for (const [x, s] of ws) if (norm(x).startsWith(target) && k++ === n) return +(at(id) + s + plus).toFixed(2);
  throw new Error(`cue: no "${word}" #${n} in VO line ${id}: ${ws.map((x) => x[0]).join(' ')}`);
}
export function end(id: string): number {
  const ws = VO_WORDS[id];
  return ws?.length ? +(at(id) + ws[ws.length - 1][1] + 0.4).toFixed(2) : at(id) + 3;
}

// ── scenes ─────────────────────────────────────────────────────────────────

export const TAIL: Record<string, number> = { welcome: 1.4, what: 1.8, ai: 2.2, method: 2.4, map: 2.4, needs: 2.2, go: 4.5 };
const dur = (id: string, fallback: number) => SCENE_DUR[id] ?? fallback;
export const SCENES = [
  { id: 'welcome', dur: dur('welcome', 18) },
  { id: 'what', dur: dur('what', 22) },
  { id: 'ai', dur: dur('ai', 36) },
  { id: 'method', dur: dur('method', 24) },
  { id: 'map', dur: dur('map', 24) },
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

// ── 1. welcome ─────────────────────────────────────────────────────────────

export const WELCOME = {
  title: at('w1'),
  name: w('w1', 'name'),
  course: w('w1b', 'Learn'),
  pot: at('w2'),
  // the soil dries while the sentence runs, and the light comes on at "dry"
  dry: w('w2', 'pot'),
  light: w('w2', 'dry'),
  inside: at('w3'),
  reads: w('w3', 'reads'),
  switches: w('w3', 'switches'),
  captions: [
    { at: at('w1'), text: 'Mair Swartz' },
    { at: at('w1b'), text: 'welcome to Learn ESP32' },
    { at: at('w2'), text: 'an idea: a plant pot that lights up when the soil is dry' },
    { at: at('w3'), text: 'inside: a tiny computer reads the soil and switches the light' },
  ] as Caption[],
};

// ── 2. what it is ──────────────────────────────────────────────────────────

export const WHAT = {
  views: [at('e1'), at('e3')],
  word: w('e1', 'microcontroller'),
  computer: w('e2', 'computer'),
  program: w('e2', 'program'),
  parts: w('e2', 'parts'),
  module: at('e3'),
  family: w('e3', 'family'),
  espressif: w('e3', 'Espressif'),
  wifi: w('e4', 'Wi'),
  bt: w('e4', 'Bluetooth'),
  captions: [
    { at: at('e1'), text: 'microcontroller = a tiny computer' },
    { at: at('e2'), text: 'a whole computer on one chip · it runs one program' },
    { at: at('e3'), text: 'ESP32: a family of microcontrollers made by Espressif' },
    { at: at('e4'), text: 'most ESP32 chips: Wi-Fi + Bluetooth built in' },
  ] as Caption[],
};

// ── 3. with an AI agent ────────────────────────────────────────────────────

/** the blink program the "agent" writes; `bad` is the line it gets wrong first */
export const CODE = [
  '#include "driver/gpio.h"',
  '#include "freertos/FreeRTOS.h"',
  '#include "freertos/task.h"',
  '',
  '#define LED GPIO_NUM_2',
  '',
  'void app_main(void)',
  '{',
  '    gpio_reset_pin(LED);',
  '    gpio_set_direction(LED, GPIO_MODE_OUTPUT);',
  '    while (1) {',
  '        gpio_set_level(LED, 1);',
  '        vTaskDelay(pdMS_TO_TICKS(500));',
  '        gpio_set_level(LED, 0);',
  '        vTaskDelay(pdMS_TO_TICKS(500));',
  '    }',
  '}',
];
export const BAD_LINE = 12;
export const BAD_TEXT = '        vTaskDelay(500);';
export const PROMPT = 'Make the LED on GPIO 2 blink once a second.';

export const AI = {
  in: at('a1'),
  type: w('a2', 'program'),
  agent: w('a2', 'writes'),
  code: w('a2', 'code'),
  label: w('a3', 'prompt'),
  wrong: w('a4', 'wrong'),
  tell: w('a4', 'tell'),
  fix: at('a5'),
  ticks: w('a5', 'read'),
  idf: w('a6', 'ESP'),
  c: w('a6', 'C', 1),
  captions: [
    { at: at('a1'), text: 'building ESP32 projects with an AI agent' },
    { at: at('a2'), text: 'AI agent: a program that writes code from plain words' },
    { at: at('a3'), text: 'what you ask = the prompt' },
    { at: at('a4'), text: 'agents get things wrong: 500 here waits 5 s, not half a second' },
    { at: at('a5'), text: 'these videos: how the ESP32 works, so you can read every line' },
    { at: at('a6'), text: 'ESP-IDF: Espressif’s toolkit · in the C language' },
  ] as Caption[],
};

// ── 4. how it's taught ─────────────────────────────────────────────────────

export const METHOD = {
  in: at('h1'),
  cards: [
    { title: 'Theory', slug: '', promise: 'short animated videos, one idea each', at: w('h2', 'First') },
    { title: 'Build', slug: '', promise: 'an AI agent builds a small app from a prompt', at: at('h3') },
    { title: 'On the bench', slug: '', promise: 'the real board, on camera', at: at('h4') },
  ],
  captions: [
    { at: at('h1'), text: 'a module = a group of videos on one topic' },
    { at: w('h2', 'First'), text: '1 · theory: animated videos explain each idea' },
    { at: at('h3'), text: '2 · build: an AI agent writes a small app from a prompt' },
    { at: at('h4'), text: '3 · on the bench: the real board, on camera' },
  ] as Caption[],
};

// ── 5. the map ─────────────────────────────────────────────────────────────

export const MAP = {
  in: at('m1'),
  cards: [
    { title: 'Install ESP-IDF', slug: 'install-esp-idf', promise: 'VS Code, the ESP-IDF extension and ESP-IDF', at: at('m2') },
    { title: 'Your first project', slug: 'first-project', promise: 'an empty project that prints Hello world!', at: at('m3') },
    { title: 'Working with an AI agent', slug: '', promise: '', at: at('m4') },
    { title: 'Chips and boards', slug: '', promise: '', at: at('m5') },
  ],
  captions: [
    { at: at('m1'), text: 'Setup: four videos that get your computer ready' },
    { at: at('m2'), text: '1 · install VS Code (the editor) and ESP-IDF' },
    { at: at('m3'), text: '2 · your first project: Hello world! on a board' },
    { at: at('m4'), text: '3 · working with an AI agent' },
    { at: at('m5'), text: '4 · ESP32 chips and boards' },
  ] as Caption[],
};

// ── 6. what you need ───────────────────────────────────────────────────────

export const NEEDS = {
  items: [
    { at: w('n1', 'computer'), kind: 'laptop', label: 'a computer', sub: 'Windows · macOS · Linux' },
    { at: w('n2', 'ESP32'), kind: 'board', label: 'an ESP32 board' },
    { at: w('n2', 'USB'), kind: 'usb', label: 'a USB cable' },
  ] as { at: number; kind: 'laptop' | 'board' | 'usb'; label: string; sub?: string }[],
  os: [w('n1', 'Windows'), w('n1', 'Mac'), w('n1', 'Linux')], // Whisper writes macOS as "Mac OS"
  yours: w('n3', 'start'),
  check: [
    { at: w('n4', 'experience'), label: 'a computer' },
    { at: w('n4', 'experience', 0, 0.35), label: 'an ESP32 board + USB cable' },
    { at: w('n4', 'word'), label: 'no experience needed' },
  ],
  captions: [
    { at: at('n1'), text: 'a computer: Windows, macOS or Linux' },
    { at: at('n2'), text: 'for the first project: an ESP32 board + a USB cable' },
    { at: at('n3'), text: 'already have an ESP32 board? start with that one' },
    { at: at('n4'), text: 'no experience needed: every new word is explained' },
  ] as Caption[],
};

// ── 7. go ──────────────────────────────────────────────────────────────────

export const GO = { line: at('z1'), card: 0, nextLabel: 'Install ESP-IDF' };

// ── sound (scripts/intro-audio.ts) ─────────────────────────────────────────

type Sound = { scene: SceneId; at: number; kind: 'tick' | 'thump' | 'clack' | 'buzz' | 'blip'; f?: number; amp?: number };
export const SOUND: Sound[] = [
  { scene: 'welcome', at: WELCOME.course, kind: 'thump', amp: 0.26 },
  { scene: 'welcome', at: WELCOME.pot, kind: 'tick', f: 2000, amp: 0.08 },
  { scene: 'welcome', at: WELCOME.light, kind: 'clack', amp: 0.14 },
  { scene: 'welcome', at: WELCOME.reads, kind: 'tick', f: 2600, amp: 0.08 },
  { scene: 'welcome', at: WELCOME.switches, kind: 'tick', f: 2900, amp: 0.08 },
  { scene: 'what', at: WHAT.word, kind: 'thump', amp: 0.24 },
  { scene: 'what', at: WHAT.program, kind: 'tick', f: 2400, amp: 0.08 },
  { scene: 'what', at: WHAT.parts, kind: 'clack', amp: 0.12 },
  { scene: 'what', at: WHAT.module, kind: 'tick', f: 2000, amp: 0.09 },
  ...[0, 1, 2, 3].map((i) => ({ scene: 'what' as SceneId, at: WHAT.family + 0.2 * i, kind: 'tick' as const, f: 2200 + 200 * i, amp: 0.07 })),
  { scene: 'what', at: WHAT.wifi, kind: 'blip', amp: 0.05 },
  { scene: 'what', at: WHAT.bt, kind: 'blip', amp: 0.05 },
  { scene: 'ai', at: AI.agent, kind: 'tick', f: 2600, amp: 0.08 },
  { scene: 'ai', at: AI.label, kind: 'tick', f: 3000, amp: 0.08 },
  { scene: 'ai', at: AI.wrong, kind: 'buzz', amp: 0.06 },
  { scene: 'ai', at: AI.fix, kind: 'clack', amp: 0.12 },
  { scene: 'ai', at: AI.idf, kind: 'thump', amp: 0.2 },
  { scene: 'method', at: METHOD.in, kind: 'tick', f: 2000, amp: 0.09 },
  ...METHOD.cards.map((c, i) => ({ scene: 'method' as SceneId, at: c.at, kind: 'tick' as const, f: 2600 + 250 * i, amp: 0.1 })),
  { scene: 'map', at: MAP.in, kind: 'tick', f: 2000, amp: 0.09 },
  ...MAP.cards.map((c, i) => ({ scene: 'map' as SceneId, at: c.at, kind: 'tick' as const, f: 2600 + 200 * i, amp: 0.1 })),
  ...NEEDS.items.map((x, i) => ({ scene: 'needs' as SceneId, at: x.at, kind: 'tick' as const, f: 2400 + 120 * i, amp: 0.07 })),
  { scene: 'needs', at: NEEDS.yours, kind: 'blip', amp: 0.05 },
  ...NEEDS.check.map((x) => ({ scene: 'needs' as SceneId, at: x.at, kind: 'blip' as const, amp: 0.05 })),
  { scene: 'go', at: GO.line, kind: 'thump', amp: 0.4 },
];

// ── voice-over ─────────────────────────────────────────────────────────────

export type VoLine = { id: string; scene: SceneId; at: number; text: string; say?: string; pause?: number; fixed?: boolean };
export const VOICE = 'chatterbox:mair';
const L = (id: string, scene: SceneId, text: string, say?: string, pause?: number): VoLine => ({ id, scene, at: at(id), text, say, pause });

export const VO: VoLine[] = [
  // the name and the course in one sentence came out garbled ("I'm S.W.A.R.T.", "loan ESP32"):
  // two short lines, and "my name is" as in the author's own recording
  L('w1', 'welcome', 'Hi, my name is Mair Swartz.', undefined, 0.8),
  L('w1b', 'welcome', 'Welcome to Learn ESP32.', undefined, 0.7),
  L('w2', 'welcome', "Let's say you have an idea for a gadget: a plant pot with a light that comes on when the soil gets too dry.", undefined, 1.0),
  L('w3', 'welcome', "Inside a gadget like that, there's a tiny computer that reads the soil and switches the light.", undefined, 1.2),
  L('e1', 'what', 'That tiny computer is called a microcontroller.', undefined, 0.6),
  L('e2', 'what', "It's a whole computer on one chip, and it runs one program, which controls the parts that are wired to it."),
  L('e3', 'what', 'The ESP32 is a family of microcontrollers, made by a company called Espressif.', undefined, 1.0),
  L('e4', 'what', "They're small, and most of them have Wi-Fi and Bluetooth built in."),
  L('a1', 'ai', 'This course is about building ESP32 projects with the help of an AI agent.', 'This course is about building ESP32 projects with the help of an A I agent.', 0.6),
  L('a2', 'ai', 'An AI agent is a program that writes code for you, from what you ask it in plain words.', 'An A I agent is a program that writes code for you, from what you ask it in plain words.'),
  L('a3', 'ai', 'What you ask it to do is called a prompt.'),
  L('a4', 'ai', "But an agent can get things wrong, and if you can't read its code, you can't tell.", undefined, 1.0),
  L('a5', 'ai', 'So these videos teach you how the ESP32 works, one idea at a time, until you can read every line the agent writes.', undefined, 0.9),
  L('a6', 'ai', "The code is plain ESP-IDF, which is Espressif's own toolkit for writing ESP32 programs, in the C programming language.", "The code is plain E S P I D F, which is Espressif's own toolkit for writing ESP32 programs, in the C programming language.", 1.0),
  L('h1', 'method', 'The course is split into modules, and a module is a group of videos on one topic.', undefined, 0.6),
  L('h2', 'method', 'Each module is taught in three parts. First, short animated videos like this one explain each idea, with pictures.'),
  L('h3', 'method', 'Then you watch an AI agent build a small app from a prompt, using those ideas.', 'Then you watch an A I agent build a small app from a prompt, using those ideas.'),
  L('h4', 'method', "And when there's something to see, you see the real board do it, on camera."),
  L('m1', 'map', 'This first module gets your computer ready, and it has four videos.', undefined, 0.6),
  L('m2', 'map', 'First, you install VS Code, which is the editor you write your code in, and then ESP-IDF itself.', 'First, you install V S Code, which is the editor you write your code in, and then E S P I D F itself.'),
  L('m3', 'map', 'Then you create your first project, and run it on a board, where it prints Hello World.'),
  L('m4', 'map', 'The third video shows you how to work with an AI agent.', 'The third video shows you how to work with an A I agent.'),
  L('m5', 'map', 'And the last one is about the different ESP32 chips and boards.'),
  L('n1', 'needs', 'To follow along, you need a computer running Windows, macOS or Linux.', 'To follow along, you need a computer running Windows, mac O S, or Linux.', 0.6),
  L('n2', 'needs', 'For the first project, you also need an ESP32 board, and a USB cable to connect it.'),
  L('n3', 'needs', 'If you already have an ESP32 board, start with that one.'),
  L('n4', 'needs', "And you don't need any experience with microcontrollers, because every new word is explained the first time it comes up.", undefined, 0.9),
  L('z1', 'go', 'First up: installing ESP-IDF.', 'First up: installing E S P I D F.', 0.6),
];
