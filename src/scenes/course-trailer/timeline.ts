/**
 * Course trailer (a promo, not in the course order): the timeline. Single source of truth for
 * picture AND sound.
 *
 *   hook (plain words → an agent writes the program → the letterbox works)
 *     → goal (the agent doesn't know your goal: a battery by the gate; awake = flat in days;
 *       sleep until the flap opens = a different program)
 *     → why (Mair Swartz, Learn ESP32: tell the agent your goal and check what it builds)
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
export const VO_AT: Record<string, number> = {"k1":0.5,"k2":8.2,"g1":0.6,"g2":5.16,"g3":12.6,"y1":0.6,"y1b":3.22,"y2":6.6,"l1":0.5,"l2":4.04,"l3":9.78,"p1":0.4,"p2":3.32,"p3":6.06,"p4":9.64,"n1":0.5,"n2":5.3,"n3":11.82,"c1":0.6};
export const SCENE_DUR: Record<string, number> = {"hook":10.6,"goal":19.88,"why":14.48,"look":14.16,"parts":14.42,"plan":14.82,"cta":6.5};
export const VO_WORDS: Record<string, [string, number][]> = {
  k1: [["Describe",0],["what",0.48],["you",0.62],["want",0.76],["in",0.98],["plain",1.18],["words",1.36],["and",1.78],["an",2.18],["AI",2.4],["agent",2.86],["will",3.54],["write",3.78],["your",4.06],["ESP32",4.28],["program",5.32],["in",5.82],["seconds.",6.34]],
  k2: [["And",0],["it",0.34],["works.",0.5]],
  g1: [["But",0],["the",0.2],["agent",0.4],["only",0.68],["knows",1.04],["what",1.26],["you",1.48],["asked",1.64],["for,",1.84],["not",2.5],["what",2.64],["you're",2.86],["aiming",3.1],["for.",3.32]],
  g2: [["Your",0],["letterbox",0.28],["is",0.62],["out",0.8],["by",1],["the",1.18],["gate",1.32],["with",1.56],["no",1.78],["power",2.02],["socket,",2.36],["so",3.14],["it",3.36],["runs",3.48],["on",3.78],["a",3.96],["battery",4.08],["and",4.44],["this",4.94],["program",5.1],["drains",5.5],["it",5.92],["in",6.1],["days.",6.3]],
  g3: [["To",0],["last",0.16],["for",0.46],["months,",0.66],["the",1.46],["chip",1.52],["has",1.74],["to",2.02],["sleep",2.26],["until",2.52],["the",2.84],["flap",3.02],["opens.",3.28],["That's",4.16],["a",4.32],["whole",4.36],["different",4.54],["program.",5]],
  y1: [["Hi,",0],["my",0.9],["name",1.04],["is",1.24],["Matt",1.42],["Swartz.",1.6]],
  y1b: [["And",0],["that's",0.24],["why",0.48],["I",0.62],["made",0.82],["learned",1],["ESP32.",1.34]],
  y2: [["It",0],["shows",0.22],["you",0.52],["how",0.74],["the",0.9],["ESP32",1.04],["works,",1.88],["so",2.74],["you",2.98],["can",3.16],["tell",3.38],["the",3.58],["agent",3.78],["your",4.1],["goal",4.64],["and",5],["check",5.52],["what",5.78],["it",5.94],["builds.",6.08]],
  l1: [["Every",0],["idea",0.3],["is",0.74],["drawn",1],["and",1.28],["animated",1.46],["one",1.9],["step",2.24],["at",2.52],["a",2.64],["time.",2.74]],
  l2: [["The",0],["code",0.2],["is",0.56],["plain",0.86],["ESP",1.32],["-IDF,",2.1],["Espressif's",3.36],["own",4.1],["toolkit.",4.34]],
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

export const TAIL: Record<string, number> = { hook: 1.6, goal: 1.8, why: 1.4, look: 1.4, parts: 1.6, plan: 1.6, cta: 4.5 };
const dur = (id: string, fallback: number) => SCENE_DUR[id] ?? fallback;
export const SCENES = [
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
    { at: at('k1'), text: 'say what you want in plain words · an AI agent writes the program' },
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
  course: w('y1b', 'Learn'),
  row: at('y2'),
  goal: w('y2', 'goal'),
  agent: w('y2', 'agent'),
  check: w('y2', 'check'),
  captions: [
    { at: at('y1'), text: 'Mair Swartz' },
    { at: at('y1b'), text: 'that’s why I made Learn ESP32' },
    { at: at('y2'), text: 'learn how the ESP32 works: tell the agent your goal, check what it builds' },
  ] as Caption[],
};

// ── 4. the look ────────────────────────────────────────────────────────────

export const CLIPS = ['pwm-saw', 'queue', 'gpio-blink'] as const;
export const LOOK = {
  clips: [w('l1', 'drawn'), w('l1', 'animated'), w('l1', 'step')],
  idf: w('l2', 'ESP'),
  toolkit: w('l2', 'toolkit'),
  none: at('l3'),
  word: w('l3', 'word'),
  captions: [
    { at: at('l1'), text: 'every idea drawn and animated, one step at a time' },
    { at: at('l2'), text: 'plain ESP-IDF: Espressif’s own toolkit' },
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

export const CTA = { line: at('c1'), title: at('c1') + 0.2, url: at('c1') + 1.2 };

// ── sound (scripts/intro-audio.ts) ─────────────────────────────────────────

export const GO = { line: CTA.line, scene: 'cta' as SceneId };
type Sound = { scene: SceneId; at: number; kind: 'tick' | 'thump' | 'clack' | 'buzz' | 'blip'; f?: number; amp?: number };
export const SOUND: Sound[] = [
  { scene: 'hook', at: HOOK.agent, kind: 'tick', f: 2600, amp: 0.08 },
  { scene: 'hook', at: HOOK.open, kind: 'clack', amp: 0.14 },
  { scene: 'hook', at: HOOK.works + 0.3, kind: 'blip', amp: 0.06 },
  { scene: 'goal', at: GOAL.aiming, kind: 'tick', f: 2200, amp: 0.08 },
  { scene: 'goal', at: GOAL.days, kind: 'buzz', amp: 0.06 },
  { scene: 'goal', at: GOAL.sleep, kind: 'tick', f: 1800, amp: 0.08 },
  { scene: 'goal', at: GOAL.flap, kind: 'clack', amp: 0.12 },
  { scene: 'goal', at: GOAL.different, kind: 'blip', amp: 0.06 },
  { scene: 'why', at: WHY.course, kind: 'thump', amp: 0.28 },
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
const L = (id: string, scene: SceneId, text: string, opt: { say?: string; pause?: number } = {}): VoLine => ({ id, scene, at: at(id), text, ...opt });

export const VO: VoLine[] = [
  // "an AI agent writes the ESP32 program for you" came out as "tracks the ESP32 program"
  L('k1', 'hook', 'Describe what you want in plain words, and an AI agent will write your ESP32 program in seconds.', { say: 'Describe what you want in plain words, and an A I agent will write your ESP32 program, in seconds.', pause: 0.5 }),
  L('k2', 'hook', 'And it works.', { pause: 0.9 }),
  L('g1', 'goal', "But the agent only knows what you asked for, not what you're aiming for.", { pause: 0.6 }),
  L('g2', 'goal', 'Your letterbox is out by the gate, with no power socket, so it runs on a battery, and this program drains it in days.', { pause: 0.9 }),
  L('g3', 'goal', "To last for months, the chip has to sleep until the flap opens. That's a whole different program.", { pause: 0.8 }),
  L('y1', 'why', 'Hi, my name is Mair Swartz.', { pause: 0.6 }),
  L('y1b', 'why', "And that's why I made Learn ESP32.", { pause: 0.6 }),
  L('y2', 'why', 'It shows you how the ESP32 works, so you can tell the agent your goal, and check what it builds.', { pause: 0.8 }),
  L('l1', 'look', 'Every idea is drawn and animated, one step at a time.', { pause: 0.5 }),
  L('l2', 'look', "The code is plain ESP-IDF, Espressif's own toolkit.", { say: "The code is plain E S P I D F, Espressif's own toolkit.", pause: 0.5 }),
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
