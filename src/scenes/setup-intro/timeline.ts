/**
 * Setup intro (the course's first video): the timeline. Single source of truth for picture AND sound.
 *
 *   welcome (title, a gadget idea: the letterbox, the tiny computer inside) → what (microcontroller, ESP32)
 *     → ai (agent, prompt, the letterbox program, a wrong line, ESP-IDF in C)
 *     → goal (the agent knows what you asked, not what you're aiming for: on a battery the program
 *       is flat in days; sleeping until the flap opens is a different program)
 *     → steer (your goal → the agent → you check it) → method (modules, three parts)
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
export const VO_AT: Record<string, number> = {"w1":0.8,"w1b":3.52,"w2":7.14,"w3":17.5,"e1":0.6,"e2":3.88,"e3":10.9,"e4":16.44,"a1":0.6,"a2":8.3,"a3":14.76,"a3b":18.08,"a4":22.58,"a5":27.82,"a6":36.6,"g1":0.6,"g2":6.32,"g3":13.76,"g3b":20.54,"s1":0.6,"h1":0.6,"h2":5.78,"h3":13.86,"h4":19.02,"m1":0.6,"m2":4.3,"m3":12.32,"m4":16.98,"m5":20.88,"n1":0.6,"n2":5.08,"n3":11.08,"n4":15.4,"z1":0.6};
export const SCENE_DUR: Record<string, number> = {"welcome":24.74,"what":25.02,"ai":48.06,"goal":24.62,"steer":8.72,"method":25.38,"map":26.98,"needs":23.22,"go":7.72};
export const VO_WORDS: Record<string, [string, number][]> = {
  w1: [["Hi,",0],["my",0.9],["name",1.04],["is",1.24],["Matt",1.42],["Swartz.",1.6]],
  w1b: [["Welcome",0],["to",0.36],["learn",0.6],["ESP32",0.76],["with",1.86],["AI.",2.14]],
  w2: [["Let's",0],["say",0.36],["you",0.52],["have",0.68],["an",0.84],["idea",0.98],["for",1.34],["a",1.62],["gadget,",1.8],["a",2.58],["letterbox",2.68],["that",3.1],["switches",3.42],["on",3.76],["a",4],["light",4.16],["and",4.42],["sends",4.94],["a",5.28],["message",5.48],["to",5.72],["your",6.04],["phone",6.22],["when",6.6],["a",7.22],["letter",7.36],["comes",7.6],["in.",7.9]],
  w3: [["Inside",0],["a",0.42],["gadget",0.58],["like",0.9],["that",1.18],["there's",1.52],["a",1.9],["tiny",2.1],["computer",2.4],["that",2.84],["notices",3.04],["when",3.42],["the",3.66],["flap",3.8],["opens",4],["and",4.42],["switches",4.92],["on",5.22],["the",5.44],["light.",5.54]],
  e1: [["That",0],["tiny",0.2],["computer",0.48],["is",0.94],["called",1.44],["a",1.68],["microcontroller.",1.86]],
  e2: [["It's",0],["a",0.28],["whole",0.36],["computer",0.54],["on",1.06],["one",1.26],["chip",1.44],["and",1.78],["it",2.16],["runs",2.3],["one",2.54],["program",2.88],["which",3.4],["controls",3.92],["the",4.4],["parts",4.68],["that",5.02],["are",5.2],["wired",5.3],["to",5.62],["it.",5.88]],
  e3: [["The",0],["ESP32",0.16],["is",1.1],["a",1.32],["family",1.48],["of",1.72],["microcontrollers",1.98],["made",2.72],["by",3.42],["a",3.68],["company",3.84],["called",4.12],["Espressif.",4.44]],
  e4: [["They're",0],["small",0.24],["and",0.54],["most",1.28],["of",1.5],["them",1.64],["have",1.76],["Wi",2.02],["-Fi",2.3],["and",2.54],["Bluetooth",2.8],["built",3.12],["in",3.5],["so",3.8],["a",4.18],["letterbox",4.38],["like",4.76],["that",5.06],["can",5.3],["send",5.52],["a",5.76],["message",5.9],["to",6.12],["your",6.36],["phone.",6.5]],
  a1: [["Today,",0],["more",0.84],["and",0.92],["more",1.06],["code",1.22],["is",1.52],["written",1.68],["by",1.9],["AI,",2.14],["and",3],["this",3.06],["course",3.22],["is",3.44],["about",3.64],["building",3.86],["ESP32",4.18],["projects",5.2],["with",5.7],["the",5.9],["help",5.98],["of",6.14],["an",6.3],["AI",6.44],["agent.",6.78]],
  a2: [["An",0],["AI",0.28],["agent",0.68],["is",1.14],["a",1.4],["program",1.6],["that",1.9],["writes",2.18],["code",2.54],["for",2.84],["you",3.1],["from",3.38],["what",3.9],["you",4.06],["ask",4.22],["it",4.5],["in",4.74],["plain",5.04],["words.",5.34]],
  a3: [["What",0],["you",0.24],["ask",0.46],["it",0.76],["to",0.96],["do",1.12],["is",1.38],["called",1.82],["a",2.1],["prompt.",2.22]],
  a3b: [["and",0],["the",0.24],["program",0.38],["works,",0.68],["open",1.66],["the",1.86],["flap",2],["and",2.28],["the",2.7],["light",2.84],["comes",2.98],["on.",3.26]],
  a4: [["But",0],["an",0.16],["agent",0.32],["can",0.6],["get",0.98],["a",1.1],["line",1.28],["wrong,",1.44],["and",2.08],["if",2.16],["you",2.28],["can't",2.4],["read",2.66],["its",2.78],["code,",2.96],["you",3.72],["can't",3.8],["tell.",4.16]],
  a5: [["So,",0],["these",0.94],["videos",1],["teach",1.38],["you",1.7],["how",1.9],["the",2.08],["ESP32",2.26],["works,",3.08],["one",3.9],["idea",4.2],["at",4.54],["a",4.74],["time,",4.9],["until",5.52],["you",5.82],["can",5.96],["read",6.12],["every",6.3],["line",6.58],["the",6.86],["agent",7.06],["writes.",7.36]],
  a6: [["The",0],["code",0.24],["is",0.5],["plain",0.68],["ESP",1.12],["-IDF,",2.14],["which",3.38],["is",3.44],["Espressif's",3.64],["own",4.4],["toolkit",4.58],["for",5.06],["writing",5.26],["ESP32",5.56],["programs",6.7],["in",7.34],["the",7.9],["C",8.06],["programming",8.28],["language.",8.8]],
  g1: [["There's",0],["a",0.32],["second",0.44],["reason.",0.68],["The",1.46],["agent",1.68],["only",1.94],["knows",2.28],["what",2.58],["you",2.8],["ask",2.98],["for,",3.28],["not",3.8],["what",3.9],["you're",4.06],["aiming",4.26],["for.",4.48]],
  g2: [["Your",0],["letterbox",0.28],["is",0.62],["out",0.8],["by",1],["the",1.18],["gate",1.32],["with",1.56],["no",1.78],["power",2.02],["socket,",2.36],["so",3.14],["it",3.36],["runs",3.48],["on",3.78],["a",3.96],["battery",4.08],["and",4.44],["this",4.94],["program",5.1],["drains",5.5],["it",5.92],["in",6.1],["days.",6.3]],
  g3: [["To",0],["last",0.16],["for",0.46],["months,",0.66],["the",1.46],["chip",1.52],["has",1.7],["to",1.88],["sleep,",2.08],["with",2.78],["almost",2.92],["everything",3.16],["in",3.64],["it",3.8],["switched",3.96],["off,",4.16],["until",4.82],["the",5.12],["flap",5.28],["swings",5.56],["open.",5.9]],
  g3b: [["And",0],["that's",0.28],["a",0.62],["whole",0.78],["different",1.06],["program.",1.54]],
  s1: [["When",0],["you",0.2],["know",0.34],["how",0.52],["the",0.68],["ESP32",0.82],["works,",1.7],["you",2.68],["can",2.74],["tell",2.9],["the",3.08],["agent",3.28],["your",3.56],["goal,",3.82],["and",4.52],["check",4.82],["what",5],["it",5.2],["builds.",5.34]],
  h1: [["The",0],["course",0.24],["is",0.48],["split",0.66],["into",0.9],["modules,",1.2],["and",2.1],["a",2.14],["module",2.3],["is",2.6],["a",2.9],["group",3.08],["of",3.24],["videos",3.48],["on",3.78],["one",4.04],["topic.",4.22]],
  h2: [["Each",0],["module",0.32],["is",0.72],["taught",1.02],["in",1.24],["three",1.48],["parts.",1.76],["First,",2.92],["short",3.52],["animated",3.76],["videos",4.2],["like",4.62],["this",4.82],["one",5.08],["explain",5.36],["each",5.94],["idea",6.26],["with",6.72],["pictures.",7.06]],
  h3: [["Then",0],["you",0.16],["watch",0.3],["an",0.5],["AI",0.68],["agent",1.06],["build",1.44],["a",1.74],["small",1.92],["app",2.2],["from",2.44],["a",2.64],["prompt",2.74],["using",3.16],["those",3.74],["ideas.",4.06]],
  h4: [["And",0],["when",0.24],["there's",0.34],["something",0.56],["to",0.74],["see,",0.94],["you",1.74],["see",1.84],["the",2.08],["real",2.28],["board",2.48],["do",2.8],["it",3.02],["on",3.24],["camera.",3.58]],
  m1: [["This",0],["first",0.22],["module",0.44],["gets",0.76],["your",1],["computer",1.18],["ready",1.48],["and",1.74],["it",2.12],["has",2.22],["four",2.38],["videos.",2.66]],
  m2: [["First,",0],["you",1.04],["install",1.1],["VS",1.5],["Code,",1.9],["which",2.5],["is",2.68],["the",2.84],["editor",3.02],["you",3.34],["write",3.6],["your",3.88],["code",4.08],["in,",4.34],["and",4.74],["then",5.08],["ESP",5.32],["-ID",6.18],["F",6.68],["itself.",7.02]],
  m3: [["Then",0],["you",0.16],["create",0.28],["your",0.56],["first",0.74],["project",0.94],["and",1.38],["run",1.78],["it",1.98],["on",2.1],["a",2.22],["board",2.36],["where",2.66],["it",2.94],["prints",3.08],["hello",3.34],["world.",3.74]],
  m4: [["The",0],["third",0.16],["video",0.32],["shows",0.66],["you",1.28],["how",1.52],["to",1.68],["work",1.86],["with",2.04],["an",2.2],["AI",2.36],["agent.",2.78]],
  m5: [["And",0],["the",0.24],["last",0.36],["one",0.58],["is",0.76],["about",0.9],["the",1.1],["different",1.24],["ESP32",1.48],["chips",2.6],["and",3.18],["boards.",3.38]],
  n1: [["To",0],["follow",0.16],["along,",0.36],["you",0.94],["need",0.96],["a",1.1],["computer",1.24],["running",1.66],["Windows,",2.16],["Mac,",2.78],["OS",3.04],["or",3.3],["Linux.",3.62]],
  n2: [["For",0],["the",0.12],["first",0.22],["project,",0.42],["you",1.32],["also",1.4],["need",1.64],["an",1.84],["ESP32",1.98],["board",2.96],["and",3.38],["the",3.88],["USB",4],["cable",4.36],["to",4.72],["connect",4.92],["it.",5.2]],
  n3: [["If",0],["you",0.24],["already",0.36],["have",0.64],["an",0.9],["ESP32",1.02],["board,",1.86],["start",2.56],["with",2.86],["that",3.04],["one.",3.2]],
  n4: [["And",0],["you",0.22],["don't",0.32],["need",0.54],["any",0.72],["experience",0.96],["with",1.5],["microcontrollers",1.74],["because",2.5],["every",2.86],["new",3.2],["word",3.44],["is",3.78],["explained",3.96],["the",4.38],["first",4.56],["time",4.82],["it",5.1],["comes",5.22],["up.",5.4]],
  z1: [["First",0],["up",0.26],["installing",0.52],["ESP",1.16],["-IDF.",1.82]],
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

export const TAIL: Record<string, number> = { welcome: 1.4, what: 1.8, ai: 2.2, goal: 2.0, steer: 2.4, method: 2.4, map: 2.4, needs: 2.2, go: 4.5 };
const dur = (id: string, fallback: number) => SCENE_DUR[id] ?? fallback;
export const SCENES = [
  { id: 'welcome', dur: dur('welcome', 18) },
  { id: 'what', dur: dur('what', 22) },
  { id: 'ai', dur: dur('ai', 36) },
  { id: 'goal', dur: dur('goal', 24) },
  { id: 'steer', dur: dur('steer', 10) },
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
  box: at('w2'),
  light: w('w2', 'light'),
  phone: w('w2', 'phone'),
  // the envelope drops in on "letter" (#0 is "letterbox"); the light and the phone follow
  letter: w('w2', 'letter', 1),
  inside: at('w3'),
  flap: w('w3', 'flap'),
  switches: w('w3', 'switches'),
  captions: [
    { at: at('w1'), text: 'Mair Swartz' },
    { at: at('w1b'), text: 'welcome to Learn ESP32 with AI' },
    { at: at('w2'), text: 'an idea: a letterbox that lights up and messages your phone when a letter comes in' },
    { at: at('w3'), text: 'inside: a tiny computer notices the flap open and switches on the light' },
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
  phone: w('e4', 'phone'),
  captions: [
    { at: at('e1'), text: 'microcontroller = a tiny computer' },
    { at: at('e2'), text: 'a whole computer on one chip · it runs one program' },
    { at: at('e3'), text: 'ESP32: a family of microcontrollers made by Espressif' },
    { at: at('e4'), text: 'most ESP32 chips: Wi-Fi + Bluetooth built in · so the letterbox can message your phone' },
  ] as Caption[],
};

// ── 3. with an AI agent ────────────────────────────────────────────────────

/** the agent's letterbox program: the course trailer's (course-trailer/lab/main/main.c, comment
 *  lines left out); `BAD_TEXT` is the line it gets wrong first */
export const CODE = [
  '#include "driver/gpio.h"',
  '#include "freertos/FreeRTOS.h"',
  '#include "freertos/task.h"',
  '',
  '#define FLAP GPIO_NUM_4',
  '#define LED  GPIO_NUM_2',
  '',
  'void app_main(void)',
  '{',
  '    gpio_reset_pin(FLAP);',
  '    gpio_set_direction(FLAP, GPIO_MODE_INPUT);',
  '    gpio_set_pull_mode(FLAP, GPIO_PULLUP_ONLY);',
  '    gpio_reset_pin(LED);',
  '    gpio_set_direction(LED, GPIO_MODE_OUTPUT);',
  '    while (1) {',
  '        int open = gpio_get_level(FLAP);',
  '        gpio_set_level(LED, open);',
  '        vTaskDelay(pdMS_TO_TICKS(50));',
  '    }',
  '}',
];
export const BAD_LINE = 17;
export const BAD_TEXT = '        vTaskDelay(50);';
/** the fixed line's value, drawn in amber */
export const FIX_STRONG = 'pdMS_TO_TICKS(50)';
export const PROMPT = 'Light the LED when the letterbox flap opens.';

export const AI = {
  in: at('a1'),
  type: w('a2', 'program'),
  agent: w('a2', 'writes'),
  code: w('a2', 'code'),
  label: w('a3', 'prompt'),
  works: w('a3b', 'works'),
  wrong: w('a4', 'wrong'),
  tell: w('a4', 'tell'),
  fix: at('a5'),
  ticks: w('a5', 'read'),
  idf: w('a6', 'ESP'),
  c: w('a6', 'C', 1),
  captions: [
    { at: at('a1'), text: 'more and more code is written by AI · this course: ESP32 projects with an AI agent' },
    { at: at('a2'), text: 'AI agent: a program that writes code from plain words' },
    { at: at('a3'), text: 'what you ask = the prompt' },
    { at: at('a3b'), text: 'it works: open the flap → the light comes on' },
    { at: at('a4'), text: 'agents get lines wrong: 50 here waits half a second, not 50 ms' },
    { at: at('a5'), text: 'these videos: how the ESP32 works, so you can read every line' },
    { at: at('a6'), text: 'ESP-IDF: Espressif’s toolkit · in the C language' },
  ] as Caption[],
};

// ── 3b. what you're aiming for (the course trailer's Goal scene, these cues) ──

export const GOAL = {
  knows: at('g1'),
  aiming: w('g1', 'aiming'),
  gate: w('g2', 'gate'),
  socket: w('g2', 'socket'),
  battery: w('g2', 'battery'),
  drains: w('g2', 'drains'),
  days: w('g2', 'days'),
  months: w('g3', 'months'),
  sleep: w('g3', 'sleep'),
  flap: w('g3', 'flap'),
  different: w('g3b', 'different'),
  captions: [
    { at: at('g1'), text: 'the agent only knows what you asked for, not what you’re aiming for' },
    { at: at('g2'), text: 'by the gate: no socket, a battery · awake all the time = flat in days' },
    { at: at('g3'), text: 'to last months: sleep, almost everything switched off, until the flap swings open' },
    { at: at('g3b'), text: 'a whole different program' },
  ] as Caption[],
};

// ── 3c. you steer (the course trailer's Steer view) ────────────────────────

export const STEER = {
  goal: w('s1', 'goal'),
  agent: w('s1', 'agent'),
  check: w('s1', 'check'),
  captions: [{ at: at('s1'), text: 'know how the ESP32 works: tell the agent your goal, check what it builds' }] as Caption[],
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
  { scene: 'welcome', at: WELCOME.box, kind: 'tick', f: 2000, amp: 0.08 },
  { scene: 'welcome', at: WELCOME.letter + 0.6, kind: 'clack', amp: 0.12 },
  { scene: 'welcome', at: WELCOME.letter + 0.8, kind: 'buzz', amp: 0.05 },
  { scene: 'welcome', at: WELCOME.flap, kind: 'tick', f: 2600, amp: 0.08 },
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
  { scene: 'ai', at: AI.works, kind: 'blip', amp: 0.05 },
  { scene: 'ai', at: AI.wrong, kind: 'buzz', amp: 0.06 },
  { scene: 'ai', at: AI.fix, kind: 'clack', amp: 0.12 },
  { scene: 'ai', at: AI.idf, kind: 'thump', amp: 0.2 },
  { scene: 'goal', at: GOAL.aiming, kind: 'tick', f: 2400, amp: 0.08 },
  { scene: 'goal', at: GOAL.socket, kind: 'buzz', amp: 0.05 },
  { scene: 'goal', at: GOAL.days, kind: 'buzz', amp: 0.06 },
  { scene: 'goal', at: GOAL.sleep, kind: 'clack', amp: 0.1 },
  { scene: 'goal', at: GOAL.different, kind: 'thump', amp: 0.18 },
  { scene: 'steer', at: STEER.goal, kind: 'tick', f: 2600, amp: 0.09 },
  { scene: 'steer', at: STEER.agent, kind: 'tick', f: 2900, amp: 0.09 },
  { scene: 'steer', at: STEER.check, kind: 'blip', amp: 0.06 },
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
  L('w1b', 'welcome', 'Welcome to Learn ESP32 with AI.', 'Welcome to Learn ESP32 with A I.', 0.7),
  L('w2', 'welcome', "Let's say you have an idea for a gadget: a letterbox that switches on a light, and sends a message to your phone, when a letter comes in.", undefined, 1.0),
  L('w3', 'welcome', "Inside a gadget like that, there's a tiny computer that notices when the flap opens, and switches on the light.", undefined, 2.2),
  L('e1', 'what', 'That tiny computer is called a microcontroller.', undefined, 0.6),
  L('e2', 'what', "It's a whole computer on one chip, and it runs one program, which controls the parts that are wired to it."),
  L('e3', 'what', 'The ESP32 is a family of microcontrollers, made by a company called Espressif.', undefined, 1.0),
  L('e4', 'what', "They're small, and most of them have Wi-Fi and Bluetooth built in, so a letterbox like that can send a message to your phone."),
  L('a1', 'ai', 'Today, more and more code is written by AI, and this course is about building ESP32 projects with the help of an AI agent.', 'Today, more and more code is written by A I, and this course is about building ESP32 projects with the help of an A I agent.', 0.6),
  L('a2', 'ai', 'An AI agent is a program that writes code for you, from what you ask it in plain words.', 'An A I agent is a program that writes code for you, from what you ask it in plain words.'),
  L('a3', 'ai', 'What you ask it to do is called a prompt.'),
  L('a3b', 'ai', 'And the program works: open the flap, and the light comes on.', undefined, 0.8),
  L('a4', 'ai', "But an agent can get a line wrong, and if you can't read its code, you can't tell.", undefined, 1.0),
  L('a5', 'ai', 'So these videos teach you how the ESP32 works, one idea at a time, until you can read every line the agent writes.', undefined, 0.9),
  L('a6', 'ai', "The code is plain ESP-IDF, which is Espressif's own toolkit for writing ESP32 programs, in the C programming language.", "The code is plain E S P I D F, which is Espressif's own toolkit for writing ESP32 programs, in the C programming language.", 1.0),
  L('g1', 'goal', "There's a second reason. The agent only knows what you asked for, not what you're aiming for.", undefined, 0.6),
  L('g2', 'goal', 'Your letterbox is out by the gate, with no power socket, so it runs on a battery, and this program drains it in days.', undefined, 0.9),
  L('g3', 'goal', 'To last for months, the chip has to sleep, with almost everything in it switched off, until the flap swings open.', undefined, 0.8),
  L('g3b', 'goal', "And that's a whole different program.", undefined, 0.6),
  L('s1', 'steer', 'When you know how the ESP32 works, you can tell the agent your goal, and check what it builds.', undefined, 0.6),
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
