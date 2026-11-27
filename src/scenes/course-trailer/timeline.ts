/**
 * Course trailer (a promo, not in the course order): the timeline. Single source of truth for
 * picture AND sound.
 *
 *   problem (a letterbox that tells you when a letter comes in: a reed switch, a magnet on the
 *     flap, an ESP32)
 *     → hook (plain words → an agent writes the program → the letterbox works)
 *     → goal (the agent doesn't know your goal: a battery by the gate; awake = flat in days;
 *       sleep until the flap opens = a different program)
 *     → why (Mair Swartz, creator of Learn ESP32; code is written by AI now; the new course,
 *       Learn ESP32 with AI: tell the agent your goal and check what it builds)
 *     → look (animated, plain ESP-IDF, no experience) → parts (theory, build, bench)
 *     → plan (13 modules, the plan so far, help shape it) → cta
 *
 * Times are SCENE-RELATIVE. `node scripts/vo-plan.ts course-trailer` voices every line and
 * writes VO_AT / VO_WORDS / SCENE_DUR below; cues are `w(line, word)`. Import-free (type-only
 * imports are erased): Node runs it as-is.
 *
 *   node scripts/vo-plan.ts course-trailer   # re-time from the voice
 *   npm run course-trailer                   # soundtrack + render
 */
import type { Caption } from '../../components/pwm';

export const FPS = 30;
export const SECTION = 'promo';

// ── generated: VO plan (node scripts/vo-plan.ts course-trailer) — do not edit by hand ──
export const VO_AT: Record<string, number> = {"q1":0.6,"q2":8.3,"q3":13.96,"q4":19.7,"k1":0.5,"k2":6.32,"g1":0.6,"g2":5.16,"g3":12.6,"y1":0.6,"y2":3.22,"y3":14.22,"y4":22.3,"y5":26.22,"y6":30.12,"l1":0.5,"l2":4.04,"l3":8.08,"p1":0.4,"p2":3.32,"p3":6.06,"p4":9.64,"n1":0.5,"n2":5.3,"n3":11.82,"c1":0.6};
export const SCENE_DUR: Record<string, number> = {"problem":29.04,"hook":8.72,"goal":19.88,"why":37.46,"look":12.46,"parts":14.42,"plan":14.82,"cta":6.5};
export const VO_WORDS: Record<string, [string, number][]> = {
  q1: [["Let's",0],["say",0.38],["you",0.5],["have",0.68],["a",0.8],["letterbox",0.94],["and",1.42],["you",1.94],["want",2.04],["an",2.18],["LED",2.32],["to",2.6],["light",2.86],["up",3.04],["or",3.56],["your",4],["phone",4.14],["to",4.5],["get",4.8],["a",4.9],["notification",5.04],["when",5.62],["a",6.32],["letter",6.46],["comes",6.66],["in.",6.9]],
  q2: [["To",0],["do",0.14],["this,",0.34],["you",0.76],["need",0.84],["a",0.94],["small",1.12],["read",1.42],["switch,",1.74],["a",2.76],["switch",2.88],["that",3.14],["closes",3.38],["when",3.82],["a",4.08],["magnet",4.2],["is",4.48],["near",4.66],["it.",4.86]],
  q3: [["The",0],["magnet",0.12],["goes",0.4],["on",0.7],["the",0.84],["flap",0.96],["and",1.18],["the",1.34],["switch",1.48],["on",1.66],["the",1.86],["frame,",2],["so",2.8],["opening",2.88],["the",3.22],["flap",3.44],["opens",3.72],["the",4.4],["switch.",4.62]],
  q4: [["And",0],["you",0.24],["need",0.4],["an",0.7],["ESP32",0.86],["microcontroller,",2.12],["a",3.48],["tiny",3.6],["computer",3.9],["on",4.42],["one",4.7],["chip",4.96],["which",5.34],["reads",5.84],["the",6.16],["switch",6.4],["and",6.66],["lights",7.14],["the",7.44],["LED.",7.64]],
  k1: [["Describe",0],["that",0.44],["in",0.64],["plain",0.96],["words,",1.18],["and",1.86],["an",2.16],["AI",2.3],["agent",2.54],["will",2.9],["write",3.22],["the",3.44],["program",3.62],["for",3.96],["you",4.24],["in",4.4],["seconds.",4.6]],
  k2: [["And",0],["it",0.34],["works.",0.5]],
  g1: [["But",0],["the",0.2],["agent",0.4],["only",0.68],["knows",1.04],["what",1.26],["you",1.48],["asked",1.64],["for,",1.84],["not",2.5],["what",2.64],["you're",2.86],["aiming",3.1],["for.",3.32]],
  g2: [["Your",0],["letterbox",0.28],["is",0.62],["out",0.8],["by",1],["the",1.18],["gate",1.32],["with",1.56],["no",1.78],["power",2.02],["socket,",2.36],["so",3.14],["it",3.36],["runs",3.48],["on",3.78],["a",3.96],["battery",4.08],["and",4.44],["this",4.94],["program",5.1],["drains",5.5],["it",5.92],["in",6.1],["days.",6.3]],
  g3: [["To",0],["last",0.16],["for",0.46],["months,",0.66],["the",1.46],["chip",1.52],["has",1.74],["to",2.02],["sleep",2.26],["until",2.52],["the",2.84],["flap",3.02],["opens.",3.28],["That's",4.16],["a",4.32],["whole",4.36],["different",4.54],["program.",5]],
  y1: [["Hi,",0],["my",0.9],["name",1.04],["is",1.24],["Matt",1.42],["Swartz.",1.6]],
  y2: [["and",0],["the",0.24],["creator",0.34],["of",0.74],["Learn",0.98],["ESP32,",1.22],["a",3.08],["course",3.16],["that",3.34],["has",3.54],["taught",3.68],["thousands",3.92],["of",4.4],["people",4.66],["to",4.86],["program",5.04],["the",5.46],["ESP32",5.68],["with",6.6],["ESP",7.16],["-IDF,",7.76],["Espressif's",8.84],["own",9.58],["toolkit.",9.78]],
  y3: [["Today,",0],["more",0.82],["and",1.14],["more",1.28],["of",1.52],["that",1.74],["code",1.88],["is",2.18],["written",2.4],["by",2.74],["AI,",3.12],["and",4.2],["as",4.3],["you've",4.42],["just",4.72],["seen,",4.86],["AI",5.92],["can",6.18],["build",6.4],["the",6.64],["wrong",6.88],["thing.",7.06]],
  y4: [["So",0],["I've",0.26],["made",0.44],["a",0.54],["new",0.68],["course,",0.84],["Learn",1.68],["ESP32",1.84],["with",2.86],["AI.",3.14]],
  y5: [["It",0],["brings",0.22],["AI",0.48],["into",0.88],["the",1.24],["exciting",1.4],["world",1.72],["of",2.06],["microcontrollers.",2.4]],
  y6: [["and",0],["it",0.24],["shows",0.38],["you",0.64],["how",0.86],["the",1.08],["ESP32",1.26],["works",2.2],["so",2.68],["you",2.94],["can",3.1],["tell",3.3],["the",3.48],["agent",3.68],["your",3.96],["goal",4.2],["and",4.54],["check",5.02],["what",5.26],["it",5.42],["builds.",5.56]],
  l1: [["Every",0],["idea",0.3],["is",0.74],["drawn",1],["and",1.28],["animated",1.46],["one",1.9],["step",2.24],["at",2.52],["a",2.64],["time.",2.74]],
  l2: [["and",0],["the",0.24],["code",0.34],["is",0.64],["plain",0.82],["ESP",1.26],["-IDF",1.96],["NC",2.84]],
  l3: [["And",0],["you",0.22],["don't",0.32],["need",0.62],["any",0.78],["experience.",1.06],["Every",1.74],["new",1.94],["word",2.16],["is",2.36],["explained.",2.52]],
  p1: [["Every",0],["topic",0.34],["is",0.7],["taught",1],["in",1.28],["three",1.7],["parts.",1.9]],
  p2: [["Animated",0],["videos",0.48],["explain",1.02],["the",1.56],["ideas.",1.74]],
  p3: [["An",0],["AI",0.28],["agent",0.62],["builds",1.16],["a",1.64],["real",1.9],["app",2.1],["with",2.42],["them.",2.62]],
  p4: [["And",0],["when",0.24],["there's",0.34],["something",0.56],["to",0.74],["see,",0.92],["the",1.56],["real",1.64],["board",1.78],["does",2.1],["it",2.32],["on",2.6],["camera.",2.84]],
  n1: [["The",0],["plan",0.1],["so",0.34],["far",0.56],["has",0.76],["13",1],["modules,",1.38],["each",2.3],["a",2.54],["group",2.68],["of",2.82],["videos",3.02],["on",3.32],["one",3.62],["topic.",3.84]],
  n2: [["It",0],["starts",0.24],["with",0.58],["your",0.78],["first",0.92],["blinking",1.22],["LED",1.62],["and",2.1],["runs",2.76],["all",3.02],["the",3.32],["way",3.46],["to",3.58],["Wi",3.82],["-Fi,",3.98],["Bluetooth",4.48],["and",4.74],["battery",5.08],["power.",5.4]],
  n3: [["and",0],["you",0.28],["can",0.42],["help",0.58],["shape",0.82],["it.",1.12]],
  c1: [["Come",0],["and",0.32],["build",0.62],["with",0.94],["me.",1.14]],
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

export const TAIL: Record<string, number> = { problem: 1.4, hook: 1.6, goal: 1.8, why: 1.4, look: 1.4, parts: 1.6, plan: 1.6, cta: 4.5 };
const dur = (id: string, fallback: number) => SCENE_DUR[id] ?? fallback;
export const SCENES = [
  { id: 'problem', dur: dur('problem', 24) },
  { id: 'hook', dur: dur('hook', 10) },
  { id: 'goal', dur: dur('goal', 20) },
  { id: 'why', dur: dur('why', 12) },
  { id: 'look', dur: dur('look', 12) },
  { id: 'parts', dur: dur('parts', 12) },
  { id: 'plan', dur: dur('plan', 14) },
  { id: 'cta', dur: dur('cta', 6) },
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
export const TRAILER_FRAMES = Math.round(SECONDS * FPS);

// ── 0. the problem ─────────────────────────────────────────────────────────

export const PROBLEM = {
  box: 0.2,
  led: w('q1', 'LED'),
  phone: w('q1', 'phone'),
  letter: w('q1', 'letter', 1), // #0 is "letterbox"
  reed: at('q2'),
  magnet: w('q2', 'magnet'),
  flapView: at('q3'),
  opening: w('q3', 'opening'),
  esp: at('q4'),
  chip: w('q4', 'chip'),
  reads: w('q4', 'reads'),
  lights: w('q4', 'lights'),
  captions: [
    { at: at('q1'), text: 'a letter comes in → an LED lights up, or your phone gets a notification' },
    { at: at('q2'), text: 'a reed switch: it closes when a magnet is near it' },
    { at: at('q3'), text: 'magnet on the flap, switch on the frame: the flap opens → the switch opens' },
    { at: at('q4'), text: 'an ESP32 microcontroller: a tiny computer on one chip' },
  ] as Caption[],
};

// ── 1. hook ────────────────────────────────────────────────────────────────

export const PROMPT = 'Light the LED when the letterbox flap opens.';
/** the agent's program (lab/main/main.c, the comment lines left out) */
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
/** the lines that make the loop (highlighted when the goal scene blames them) */
export const LOOP_LINES = [14, 15, 16, 17, 18];
export const CODE_STEP = 0.1; // s per line as the agent writes it

export const HOOK = {
  in: 0.2,
  type: w('k1', 'Describe'),
  typeDur: 1.8,
  agent: w('k1', 'agent'),
  code: w('k1', 'write'),
  works: at('k2'),
  open: at('k2') - 0.1,
  captions: [
    { at: at('k1'), text: 'describe it in plain words · an AI agent writes the program' },
    { at: at('k2'), text: 'flap opens → the LED lights' },
  ] as Caption[],
};

// ── 2. the goal ────────────────────────────────────────────────────────────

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
  different: w('g3', 'different'),
  captions: [
    { at: at('g1'), text: 'the agent only knows what you asked for' },
    { at: at('g2'), text: 'by the gate: no socket, a battery · awake all day = flat in days' },
    { at: at('g3'), text: 'to last months: sleep until the flap opens · a different program' },
  ] as Caption[],
};

// ── 3. why ─────────────────────────────────────────────────────────────────

export const WHY = {
  name: w('y1', 'name'),
  original: w('y2', 'creator'),
  thousands: w('y2', 'thousands'),
  idf: w('y2', 'toolkit'),
  today: at('y3'),
  ai: w('y3', 'AI'),
  wrong: w('y3', 'wrong'),
  newCourse: at('y4'),
  title: w('y4', 'Learn'),
  brings: w('y5', 'AI'),
  micro: w('y5', 'microcontrollers'),
  row: at('y6'),
  goal: w('y6', 'goal'),
  agent: w('y6', 'agent'),
  check: w('y6', 'check'),
  captions: [
    { at: at('y1'), text: 'Mair Swartz' },
    { at: at('y2'), text: 'creator of Learn ESP32: thousands taught to program the ESP32 with ESP-IDF' },
    { at: at('y3'), text: 'today, more and more code is written by AI, and AI can build the wrong thing' },
    { at: at('y4'), text: 'a new course: Learn ESP32 with AI' },
    { at: at('y5'), text: 'AI, in the world of microcontrollers' },
    { at: at('y6'), text: 'learn how the ESP32 works: tell the agent your goal, check what it builds' },
  ] as Caption[],
};

// ── 4. the look ────────────────────────────────────────────────────────────

export const CLIPS = ['pwm-saw', 'queue', 'gpio-blink'] as const;
export const LOOK = {
  clips: [w('l1', 'drawn'), w('l1', 'animated'), w('l1', 'step')],
  idf: w('l2', 'ESP'),
  c: w('l2', 'IDF', 0, 0.9), // Whisper writes "in C" as "NC"
  none: at('l3'),
  word: w('l3', 'word'),
  captions: [
    { at: at('l1'), text: 'every idea drawn and animated, one step at a time' },
    { at: at('l2'), text: 'plain ESP-IDF, in C' },
    { at: at('l3'), text: 'no experience needed: every new word explained' },
  ] as Caption[],
};

// ── 5. three parts ─────────────────────────────────────────────────────────

export const PARTS = {
  in: at('p1'),
  cards: [
    { title: 'Theory', slug: '', promise: 'animated videos explain the ideas', at: at('p2') },
    { title: 'Build', slug: '', promise: 'an AI agent builds a real app', at: at('p3') },
    { title: 'On the bench', slug: '', promise: 'the real board, on camera', at: at('p4') },
  ],
  captions: [
    { at: at('p1'), text: 'every topic, three parts' },
    { at: at('p2'), text: '1 · theory: animated videos' },
    { at: at('p3'), text: '2 · build: an AI agent builds a real app' },
    { at: at('p4'), text: '3 · on the bench: the real board, on camera' },
  ] as Caption[],
};

// ── 6. the plan ────────────────────────────────────────────────────────────

/** the 13 modules as they stand (AGENTS.md "Course order"); img in public/course-trailer/ */
export const MODULES: { n: number; title: string; img: string }[] = [
  { n: 0, title: 'Setup', img: 'vscode-hello.jpg' },
  { n: 1, title: 'Basic GPIO', img: 'gpio-blink.jpg' },
  { n: 2, title: 'Core skills', img: 'core-skills.svg' },
  { n: 3, title: 'FreeRTOS essentials', img: 'freertos-scheduler.jpg' },
  { n: 4, title: 'Advanced GPIO', img: 'pwm-saw.jpg' },
  { n: 5, title: 'Debugging & memory', img: 'debugging.svg' },
  { n: 6, title: 'Storage', img: 'storage.svg' },
  { n: 7, title: 'Buses', img: 'buses.svg' },
  { n: 8, title: 'Advanced FreeRTOS', img: 'adv-freertos.svg' },
  { n: 9, title: 'Wi-Fi & the internet', img: 'connectivity.svg' },
  { n: 10, title: 'Bluetooth LE', img: 'ble.svg' },
  { n: 11, title: 'Low power', img: 'low-power.svg' },
  { n: 12, title: 'Shipping', img: 'shipping.svg' },
];
export const PLAN = {
  in: at('n1'),
  label: w('n1', 'plan'),
  /** module index → when the VO names it */
  named: [
    [1, w('n2', 'LED')],
    [9, w('n2', 'Wi')],
    [10, w('n2', 'Bluetooth')],
    [11, w('n2', 'battery')],
  ] as [number, number][],
  yours: w('n3', 'shape'),
  captions: [
    { at: at('n1'), text: 'the plan so far: 13 modules, each a group of videos on one topic' },
    { at: at('n2'), text: 'from your first blinking LED to Wi-Fi, Bluetooth and battery power' },
    { at: at('n3'), text: 'and you can help shape it' },
  ] as Caption[],
};

// ── 7. come build ──────────────────────────────────────────────────────────

/** `link`: when the survey address shows under the name (never in the full trailer); `url`: the address */
export const CTA = { line: at('c1'), title: at('c1') + 0.2, name: at('c1') + 1.2, link: 1e6, url: '' };

// ── sound (scripts/intro-audio.ts) ─────────────────────────────────────────

export const GO = { line: CTA.line, scene: 'cta' as SceneId };
type Sound = { scene: SceneId; at: number; kind: 'tick' | 'thump' | 'clack' | 'buzz' | 'blip'; f?: number; amp?: number };
export const SOUND: Sound[] = [
  { scene: 'problem', at: PROBLEM.led, kind: 'tick', f: 2400, amp: 0.07 },
  { scene: 'problem', at: PROBLEM.phone, kind: 'tick', f: 2700, amp: 0.07 },
  { scene: 'problem', at: PROBLEM.letter + 0.6, kind: 'clack', amp: 0.12 },
  { scene: 'problem', at: PROBLEM.letter + 0.8, kind: 'buzz', amp: 0.05 },
  { scene: 'problem', at: PROBLEM.magnet + 0.4, kind: 'clack', amp: 0.1 },
  { scene: 'problem', at: PROBLEM.opening, kind: 'clack', amp: 0.1 },
  { scene: 'problem', at: PROBLEM.chip, kind: 'thump', amp: 0.2 },
  { scene: 'problem', at: PROBLEM.reads, kind: 'tick', f: 2600, amp: 0.07 },
  { scene: 'problem', at: PROBLEM.lights, kind: 'blip', amp: 0.06 },
  { scene: 'hook', at: HOOK.agent, kind: 'tick', f: 2600, amp: 0.08 },
  { scene: 'hook', at: HOOK.open, kind: 'clack', amp: 0.14 },
  { scene: 'hook', at: HOOK.works + 0.3, kind: 'blip', amp: 0.06 },
  { scene: 'goal', at: GOAL.aiming, kind: 'tick', f: 2200, amp: 0.08 },
  { scene: 'goal', at: GOAL.days, kind: 'buzz', amp: 0.06 },
  { scene: 'goal', at: GOAL.sleep, kind: 'tick', f: 1800, amp: 0.08 },
  { scene: 'goal', at: GOAL.flap, kind: 'clack', amp: 0.12 },
  { scene: 'goal', at: GOAL.different, kind: 'blip', amp: 0.06 },
  { scene: 'why', at: WHY.original, kind: 'tick', f: 2200, amp: 0.08 },
  { scene: 'why', at: WHY.wrong, kind: 'buzz', amp: 0.05 },
  { scene: 'why', at: WHY.title, kind: 'thump', amp: 0.3 },
  { scene: 'why', at: WHY.goal, kind: 'tick', f: 2400, amp: 0.08 },
  { scene: 'why', at: WHY.agent, kind: 'tick', f: 2700, amp: 0.08 },
  { scene: 'why', at: WHY.check, kind: 'blip', amp: 0.06 },
  ...LOOK.clips.map((c, i) => ({ scene: 'look' as SceneId, at: c, kind: 'tick' as const, f: 2300 + 250 * i, amp: 0.08 })),
  { scene: 'look', at: LOOK.idf, kind: 'thump', amp: 0.2 },
  { scene: 'look', at: LOOK.word, kind: 'blip', amp: 0.06 },
  { scene: 'parts', at: PARTS.in, kind: 'tick', f: 2000, amp: 0.09 },
  ...PARTS.cards.map((c, i) => ({ scene: 'parts' as SceneId, at: c.at, kind: 'tick' as const, f: 2600 + 250 * i, amp: 0.1 })),
  ...PLAN.named.map(([, a], i) => ({ scene: 'plan' as SceneId, at: a, kind: 'tick' as const, f: 2400 + 200 * i, amp: 0.08 })),
  { scene: 'plan', at: PLAN.yours, kind: 'blip', amp: 0.07 },
  { scene: 'cta', at: GO.line, kind: 'thump', amp: 0.4 },
];

// ── voice-over ─────────────────────────────────────────────────────────────

export type VoLine = { id: string; scene: SceneId; at: number; text: string; say?: string; pause?: number; fixed?: boolean };
export const VOICE = 'chatterbox:mair';
/** spellings from the voice test (out/voice-test/k1/, 18 Nov 2026): the "..." gives "and an AI
 *  agent" its own beat. The name stays "Mair": the author preferred it to "Maya" by ear */
const K1_SAY = 'Describe that in plain words... and an A.I. agent will write the program for you, in seconds.';
const NAME_SAY = 'Hi, my name is Mair Swartz.';
const TITLE_SAY = "So I've made a new course: Learn ESP32 with A I.";
const L = (id: string, scene: SceneId, text: string, opt: { say?: string; pause?: number } = {}): VoLine => ({ id, scene, at: at(id), text, ...opt });

export const VO: VoLine[] = [
  L('q1', 'problem', 'Let’s say you have a letterbox, and you want an LED to light up, or your phone to get a notification, when a letter comes in.', { pause: 0.6 }),
  L('q2', 'problem', 'To do this, you need a small reed switch: a switch that closes when a magnet is near it.', { pause: 0.6 }),
  L('q3', 'problem', 'The magnet goes on the flap and the switch on the frame, so opening the flap opens the switch.', { pause: 0.6 }),
  L('q4', 'problem', 'And you need an ESP32 microcontroller: a tiny computer on one chip, which reads the switch and lights the LED.', { pause: 0.8 }),
  L('k1', 'hook', 'Describe that in plain words, and an AI agent will write the program for you, in seconds.', { say: K1_SAY, pause: 0.5 }),
  L('k2', 'hook', 'And it works.', { pause: 0.9 }),
  L('g1', 'goal', "But the agent only knows what you asked for, not what you're aiming for.", { pause: 0.6 }),
  L('g2', 'goal', 'Your letterbox is out by the gate, with no power socket, so it runs on a battery, and this program drains it in days.', { pause: 0.9 }),
  L('g3', 'goal', "To last for months, the chip has to sleep until the flap opens. That's a whole different program.", { pause: 0.8 }),
  L('y1', 'why', 'Hi, my name is Mair Swartz.', { say: NAME_SAY, pause: 0.6 }),
  L('y2', 'why', "I'm the creator of Learn ESP32, a course that has taught thousands of people to program the ESP32 with ESP-IDF, Espressif's own toolkit.", { say: "I'm the creator of Learn ESP32, a course that has taught thousands of people to program the ESP32 with E S P I D F, Espressif's own toolkit.", pause: 0.6 }),
  L('y3', 'why', "Today, more and more of that code is written by AI, and as you've just seen, AI can build the wrong thing.", { say: "Today, more and more of that code is written by A I, and as you've just seen, A I can build the wrong thing.", pause: 0.7 }),
  L('y4', 'why', "So I've made a new course: Learn ESP32 with AI.", { say: TITLE_SAY, pause: 0.6 }),
  L('y5', 'why', 'It brings AI into the exciting world of microcontrollers.', { say: 'It brings A.I. into the exciting world of microcontrollers.', pause: 0.5 }),
  L('y6', 'why', 'And it shows you how the ESP32 works, so you can tell the agent your goal, and check what it builds.', { pause: 0.8 }),
  L('l1', 'look', 'Every idea is drawn and animated, one step at a time.', { pause: 0.5 }),
  L('l2', 'look', 'And the code is plain ESP-IDF, in C.', { say: 'And the code is plain E S P I D F, in C.', pause: 0.5 }),
  L('l3', 'look', "And you don't need any experience: every new word is explained.", { pause: 0.8 }),
  L('p1', 'parts', 'Every topic is taught in three parts.', { pause: 0.4 }),
  L('p2', 'parts', 'Animated videos explain the ideas.'),
  L('p3', 'parts', 'An AI agent builds a real app with them.', { say: 'An A I agent builds a real app with them.' }),
  L('p4', 'parts', "And when there's something to see, the real board does it, on camera.", { pause: 0.8 }),
  L('n1', 'plan', 'The plan so far has thirteen modules, each a group of videos on one topic.', { pause: 0.5 }),
  L('n2', 'plan', 'It starts with your first blinking LED, and runs all the way to Wi-Fi, Bluetooth and battery power.', { pause: 0.6 }),
  L('n3', 'plan', 'And you can help shape it.', { pause: 0.8 }),
  L('c1', 'cta', 'Come and build with me.', { pause: 0.6 }),
];
