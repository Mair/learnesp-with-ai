/**
 * Course trailer, short cut (45–60 s, for social feeds): the timeline. It reuses the full
 * trailer's scenes (../course-trailer/Scenes.tsx) through <TrailerTimeline>, with its own VO and
 * cue tables in the same shapes. Scenes left out: look, parts, plan.
 *
 *   problem (a letterbox that tells you when a letter comes in; a reed switch and an ESP32)
 *     → hook (an AI agent writes it; it works) → goal (not what you're aiming for: a battery,
 *     flat in days; sleep until the flap opens) → why (Mair Swartz, creator of Learn ESP32; the
 *     new course, Learn ESP32 with AI) → cta
 *
 * Lines with the full trailer's exact id and wording (k1, k2, g1, g3, y1, y6, c1) reuse its
 * cached clips. Import-free: Node runs it as-is.
 *
 *   node scripts/vo-plan.ts course-trailer-short   # re-time from the voice
 *   npm run course-trailer-short                   # soundtrack + render
 */
import type { Caption } from '../../components/pwm';

export const FPS = 30;
export const SECTION = 'promo';

// ── generated: VO plan (node scripts/vo-plan.ts course-trailer-short) — do not edit by hand ──
export const VO_AT: Record<string, number> = {"q1":0.5,"s2":8,"k1":0.4,"k2":5.92,"g1":0.4,"g2s":4.66,"g3":8.7,"y1":0.5,"y2s":2.92,"y4s":7.18,"y6":11.2,"c1":0.5};
export const SCENE_DUR: Record<string, number> = {"problem":13.8,"hook":7.62,"goal":15.38,"why":18.14,"cta":4.9};
export const VO_WORDS: Record<string, [string, number][]> = {
  q1: [["Let's",0],["say",0.38],["you",0.5],["have",0.68],["a",0.8],["letterbox",0.94],["and",1.42],["you",1.94],["want",2.04],["an",2.18],["LED",2.32],["to",2.6],["light",2.86],["up",3.04],["or",3.56],["your",4],["phone",4.14],["to",4.5],["get",4.8],["a",4.9],["notification",5.04],["when",5.62],["a",6.32],["letter",6.46],["comes",6.66],["in.",6.9]],
  s2: [["All",0],["you",0.28],["need",0.44],["is",0.64],["a",0.8],["read",0.94],["switch",1.1],["which",1.48],["closes",1.92],["near",2.34],["a",2.58],["magnet",2.72],["and",3],["an",3.46],["ESP32.",3.6]],
  k1: [["Describe",0],["that",0.44],["in",0.64],["plain",0.96],["words,",1.18],["and",1.86],["an",2.16],["AI",2.3],["agent",2.54],["will",2.9],["write",3.22],["the",3.44],["program",3.62],["for",3.96],["you",4.24],["in",4.4],["seconds.",4.6]],
  k2: [["And",0],["it",0.34],["works.",0.5]],
  g1: [["But",0],["the",0.2],["agent",0.4],["only",0.68],["knows",1.04],["what",1.26],["you",1.48],["asked",1.64],["for,",1.84],["not",2.5],["what",2.64],["you're",2.86],["aiming",3.1],["for.",3.32]],
  g2s: [["Out",0],["by",0.3],["the",0.5],["gate",0.66],["on",0.9],["a",1.1],["battery,",1.22],["this",1.92],["program's",2.02],["flat",2.58],["in",2.84],["days.",3.12]],
  g3: [["To",0],["last",0.16],["for",0.46],["months,",0.66],["the",1.46],["chip",1.52],["has",1.74],["to",2.02],["sleep",2.26],["until",2.52],["the",2.84],["flap",3.02],["opens.",3.28],["That's",4.16],["a",4.32],["whole",4.36],["different",4.54],["program.",5]],
  y1: [["Hi,",0],["my",0.9],["name",1.04],["is",1.24],["Matt",1.42],["Swartz.",1.6]],
  y2s: [["and",0],["the",0.24],["creator",0.34],["of",0.74],["Learn",0.98],["ESP32,",1.16],["which",2.82],["has",2.88],["taught",3.02],["thousands.",3.28]],
  y4s: [["Now",0],["I've",0.24],["made",0.44],["a",0.54],["new",0.68],["course",0.84],["Learn",1.2],["ESP32",1.54],["with",2.58],["AI.",2.94]],
  y6: [["and",0],["it",0.24],["shows",0.38],["you",0.64],["how",0.86],["the",1.08],["ESP32",1.26],["works",2.2],["so",2.68],["you",2.94],["can",3.1],["tell",3.3],["the",3.48],["agent",3.68],["your",3.96],["goal",4.2],["and",4.54],["check",5.02],["what",5.26],["it",5.42],["builds.",5.56]],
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

export const TAIL: Record<string, number> = { problem: 1.3, hook: 0.9, goal: 1.2, why: 1.0, cta: 3.0 };
const dur = (id: string, fallback: number) => SCENE_DUR[id] ?? fallback;
export const SCENES = [
  { id: 'problem', dur: dur('problem', 12) },
  { id: 'hook', dur: dur('hook', 8) },
  { id: 'goal', dur: dur('goal', 15) },
  { id: 'why', dur: dur('why', 18) },
  { id: 'cta', dur: dur('cta', 5) },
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
export const SHORT_FRAMES = Math.round(SECONDS * FPS);

// ── cue tables (same shapes as ../course-trailer/timeline.ts) ─────────────

export const PROBLEM = {
  box: 0.2,
  led: w('q1', 'LED'),
  phone: w('q1', 'phone'),
  // the next line starts sooner than in the full trailer: post the letter on "when a letter", and
  // hold the cut to the reed switch until the VO names it, so the LED and the phone both show
  letter: w('q1', 'when', 0, -0.2), // #0 of "letter" is "letterbox"
  reed: w('s2', 'read'), // Whisper writes "reed" as "read"
  magnet: w('s2', 'closes', 0, -0.3), // the magnet slides in as the VO says what it does
  // no separate "magnet on the flap" view in the cut: it starts and ends with the ESP32 view
  flapView: w('s2', 'ESP32'),
  opening: w('s2', 'ESP32'),
  esp: w('s2', 'ESP32'),
  chip: w('s2', 'ESP32', 0, 0.6),
  reads: w('s2', 'ESP32', 0, 1.3),
  lights: w('s2', 'ESP32', 0, 2.0),
  captions: [
    { at: at('q1'), text: 'a letter comes in → an LED lights up, or your phone gets a notification' },
    { at: at('s2'), text: 'a reed switch (it closes near a magnet) and an ESP32, a tiny computer on one chip' },
  ] as Caption[],
};

export const PROMPT = 'Light the LED when the letterbox flap opens.';
/** the agent's program (../course-trailer/lab/main/main.c) */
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
export const CODE_STEP = 0.08;

export const HOOK = {
  in: 0.2,
  type: w('k1', 'Describe'),
  typeDur: 1.6,
  agent: w('k1', 'agent'),
  code: w('k1', 'write'),
  works: at('k2'),
  open: at('k2') - 0.1,
  captions: [
    { at: at('k1'), text: 'describe it in plain words · an AI agent writes the program' },
    { at: at('k2'), text: 'flap opens → the LED lights' },
  ] as Caption[],
};

export const GOAL = {
  knows: at('g1'),
  aiming: w('g1', 'aiming'),
  gate: w('g2s', 'gate'),
  socket: w('g2s', 'gate', 0, 0.4),
  battery: w('g2s', 'battery'),
  drains: w('g2s', 'program'),
  days: w('g2s', 'days'),
  months: w('g3', 'months'),
  sleep: w('g3', 'sleep'),
  flap: w('g3', 'flap'),
  different: w('g3', 'different'),
  captions: [
    { at: at('g1'), text: 'the agent only knows what you asked for' },
    { at: at('g2s'), text: 'by the gate, on a battery: this program is flat in days' },
    { at: at('g3'), text: 'to last months: sleep until the flap opens · a different program' },
  ] as Caption[],
};

export const WHY = {
  name: w('y1', 'name'),
  original: w('y2s', 'creator'),
  thousands: w('y2s', 'thousands'),
  idf: 1e6, // not in the cut (ESP-IDF isn't named)
  today: at('y4s'), // the "written by AI" view is left out
  ai: at('y4s'),
  wrong: 1e6,
  newCourse: at('y4s'),
  title: w('y4s', 'Learn'),
  brings: w('y4s', 'AI', 0, 0.7),
  micro: w('y4s', 'AI', 0, 1.1),
  row: at('y6'),
  goal: w('y6', 'goal'),
  agent: w('y6', 'agent'),
  check: w('y6', 'check'),
  captions: [
    { at: at('y1'), text: 'Mair Swartz' },
    { at: at('y2s'), text: 'creator of Learn ESP32: thousands taught' },
    { at: at('y4s'), text: 'a new course: Learn ESP32 with AI' },
    { at: at('y6'), text: 'learn how the ESP32 works: tell the agent your goal, check what it builds' },
  ] as Caption[],
};

/** the survey address shows under the name from just after "me." to the end (about 3 s) */
export const CTA = { line: at('c1'), title: at('c1') + 0.2, name: at('c1') + 1.2, link: at('c1') + 1.5, url: 'survey.learnesp32.com' };

// ── sound (scripts/intro-audio.ts) ─────────────────────────────────────────

export const GO = { line: CTA.line, scene: 'cta' as SceneId };
type Sound = { scene: SceneId; at: number; kind: 'tick' | 'thump' | 'clack' | 'buzz' | 'blip'; f?: number; amp?: number };
export const SOUND: Sound[] = [
  { scene: 'problem', at: PROBLEM.led, kind: 'tick', f: 2400, amp: 0.07 },
  { scene: 'problem', at: PROBLEM.phone, kind: 'tick', f: 2700, amp: 0.07 },
  { scene: 'problem', at: PROBLEM.letter + 0.6, kind: 'clack', amp: 0.12 },
  { scene: 'problem', at: PROBLEM.letter + 0.8, kind: 'buzz', amp: 0.05 },
  { scene: 'problem', at: PROBLEM.magnet + 0.4, kind: 'clack', amp: 0.1 },
  { scene: 'problem', at: PROBLEM.chip, kind: 'thump', amp: 0.2 },
  { scene: 'problem', at: PROBLEM.lights, kind: 'blip', amp: 0.06 },
  { scene: 'hook', at: HOOK.agent, kind: 'tick', f: 2600, amp: 0.08 },
  { scene: 'hook', at: HOOK.open, kind: 'clack', amp: 0.14 },
  { scene: 'hook', at: HOOK.works + 0.3, kind: 'blip', amp: 0.06 },
  { scene: 'goal', at: GOAL.aiming, kind: 'tick', f: 2200, amp: 0.08 },
  { scene: 'goal', at: GOAL.days, kind: 'buzz', amp: 0.06 },
  { scene: 'goal', at: GOAL.sleep, kind: 'tick', f: 1800, amp: 0.08 },
  { scene: 'goal', at: GOAL.different, kind: 'blip', amp: 0.06 },
  { scene: 'why', at: WHY.original, kind: 'tick', f: 2200, amp: 0.08 },
  { scene: 'why', at: WHY.title, kind: 'thump', amp: 0.3 },
  { scene: 'why', at: WHY.goal, kind: 'tick', f: 2400, amp: 0.08 },
  { scene: 'why', at: WHY.agent, kind: 'tick', f: 2700, amp: 0.08 },
  { scene: 'why', at: WHY.check, kind: 'blip', amp: 0.06 },
  { scene: 'cta', at: GO.line, kind: 'thump', amp: 0.4 },
];

// ── voice-over ─────────────────────────────────────────────────────────────

export type VoLine = { id: string; scene: SceneId; at: number; text: string; say?: string; pause?: number; fixed?: boolean };
export const VOICE = 'chatterbox:mair';
const L = (id: string, scene: SceneId, text: string, opt: { say?: string; pause?: number } = {}): VoLine => ({ id, scene, at: at(id), text, ...opt });

export const VO: VoLine[] = [
  // the full trailer's q1 (cached): a shorter "Say you want your letterbox…" came out as "litter box"
  L('q1', 'problem', 'Let’s say you have a letterbox, and you want an LED to light up, or your phone to get a notification, when a letter comes in.', { pause: 0.5 }),
  L('s2', 'problem', 'All you need is a reed switch, which closes near a magnet, and an ESP32.', { pause: 0.4 }),
  // k1, k2, g1, g3, y1, y6, c1: the full trailer's exact lines (cached clips)
  L('k1', 'hook', 'Describe that in plain words, and an AI agent will write the program for you, in seconds.', { say: 'Describe that in plain words... and an A.I. agent will write the program for you, in seconds.', pause: 0.4 }),
  L('k2', 'hook', 'And it works.', { pause: 0.6 }),
  L('g1', 'goal', "But the agent only knows what you asked for, not what you're aiming for.", { pause: 0.4 }),
  L('g2s', 'goal', 'Out by the gate, on a battery, this program is flat in days.', { pause: 0.6 }),
  L('g3', 'goal', "To last for months, the chip has to sleep until the flap opens. That's a whole different program.", { pause: 0.6 }),
  L('y1', 'why', 'Hi, my name is Mair Swartz.', { pause: 0.5 }),
  L('y2s', 'why', "I'm the creator of Learn ESP32, which has taught thousands.", { pause: 0.4 }),
  L('y4s', 'why', "Now I've made a new course: Learn ESP32 with AI.", { say: "Now I've made a new course: Learn ESP32 with A I.", pause: 0.5 }),
  L('y6', 'why', 'And it shows you how the ESP32 works, so you can tell the agent your goal, and check what it builds.', { pause: 0.6 }),
  L('c1', 'cta', 'Come and build with me.', { pause: 0.5 }),
];
