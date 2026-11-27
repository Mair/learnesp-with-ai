/**
 * ai-agents: the timeline. Single source of truth for picture AND sound.
 *
 * Setup's theory video about AI agents (split out of install-pi, 25 Nov 2026):
 *   intro   an AI agent: your words → the agent → reads files, writes code, runs commands
 *   model   the agent ⇄ a large language model on a company's computers · the companies ·
 *           subscription vs API key · mine: Anthropic, Opus 5.5
 *   lineup  Anthropic's four models
 *   why     price next to Opus: Sonnet ½, Fable 2×
 *   others  GPT and Grok (good options) · DeepSeek and Qwen (watch closely)
 *   agents  lots of agents: the model companies' own (Claude Code, Codex) vs Pi (works with
 *           almost all of them) · light, simple, extensions · the one I use, your choice
 *   go      next up: installing Pi
 *
 * Times are SCENE-RELATIVE in VO; the cues below (EX) are absolute. Import-free (type-only
 * imports are erased): Node runs it as-is.
 *
 *   node scripts/vo-plan.ts ai-agents    # re-time from the voice
 *   npm run ai-agents                    # soundtrack + render
 */

export const FPS = 30;
export const SECTION = '0-setup';
/** Position in its module (intro = 0); prefixes the files in out/<section>/. */
export const NUMBER = 3;
export const VOICE = 'chatterbox:mair';

// ── generated: VO plan (node scripts/vo-plan.ts ai-agents) — do not edit by hand ──
export const VO_AT: Record<string, number> = {"a1":0.8,"a2":11.26,"m1":1,"m2":10.88,"m3":17.68,"m4":22.86,"m4b":26.1,"m5":34.58,"l1":1,"l2":7.2,"l3":11.84,"l4":19.2,"l5":28,"y1":1,"y1b":7.82,"y2":13.92,"o1":1,"o2":10.22,"g1":1,"g2":6.54,"g3":14.44,"g4":18.4,"g5":25.54,"g6":32.02,"g7":37.6,"g8":49.1,"z1":0.8};
export const SCENE_DUR: Record<string, number> = {"intro":21.94,"model":43.64,"lineup":34.2,"why":22.64,"others":20.58,"agents":54.48,"go":7.94};
export const VO_WORDS: Record<string, [string, number][]> = {
  a1: [["In",0],["the",0.24],["last",0.36],["video,",0.56],["your",1.32],["first",1.42],["program",1.7],["printed",2.1],["Hello",2.52],["World.",3.12],["Before",4.2],["you",4.4],["install",4.6],["an",4.92],["AI",5.12],["agent",5.4],["to",5.8],["help",6.04],["you",6.16],["write",6.28],["code,",6.46],["let's",7.36],["look",7.56],["at",7.7],["what",7.84],["an",7.96],["agent",8.14],["is",8.38],["and",8.78],["how",9.2],["it",9.4],["works.",9.54]],
  a2: [["As",0],["a",0.26],["reminder,",0.38],["an",1.24],["AI",1.34],["agent",1.62],["is",1.96],["a",2.16],["program",2.36],["that",2.62],["writes",2.84],["code",3.14],["from",3.42],["plain",3.62],["words.",3.88],["You",4.66],["type",4.72],["what",4.98],["you",5.14],["want",5.26],["and",5.48],["the",5.9],["agent",6.06],["reads",6.4],["your",6.78],["files,",6.96],["writes",7.58],["the",7.8],["code,",7.98],["and",8.52],["runs",8.76],["commands",9.02],["for",9.46],["you.",9.7]],
  m1: [["But",0],["the",0.16],["agent",0.34],["doesn't",0.66],["do",1.24],["the",1.38],["thinking",1.56],["itself.",1.84],["The",2.88],["thinking",2.98],["is",3.28],["done",3.48],["by",3.74],["a",3.96],["large",4.12],["language",4.36],["model,",4.78],["an",5.62],["AI",5.7],["that",6.04],["runs",6.52],["on",6.78],["a",6.94],["company's",7.06],["computers,",7.56],["out",8.64],["on",8.78],["the",8.94],["Internet.",9.08]],
  m2: [["The",0],["agent",0.16],["sends",0.48],["a",0.74],["request",0.88],["to",1.24],["the",1.42],["model,",1.56],["and",2.12],["then",2.16],["it",2.26],["carries",2.4],["out",2.68],["the",2.92],["answer.",3.1],["It",3.86],["edits",3.88],["your",4.18],["files,",4.36],["and",4.98],["it",5.02],["runs",5.14],["the",5.44],["commands.",5.64]],
  m3: [["Lots",0],["of",0.28],["different",0.44],["companies",0.64],["make",1.04],["these",1.3],["models,",1.52],["and",2.32],["each",2.38],["company",2.58],["has",2.98],["its",3.22],["own",3.36],["names",3.6],["for",3.92],["them.",4.2]],
  m4: [["To",0],["use",0.12],["one,",0.38],["you",0.9],["need",0.98],["an",1.14],["account",1.3],["with",1.58],["the",1.8],["company",1.96],["that",2.26],["makes",2.48],["it.",2.74]],
  m4b: [["That",0],["can",0.18],["be",0.46],["a",0.64],["subscription",0.8],["where",1.28],["you",1.8],["pay",1.92],["the",2.14],["same",2.32],["price",2.56],["every",2.92],["month,",3.18],["or",3.62],["an",4.32],["API",4.42],["key",5],["where",5.4],["you",5.92],["pay",6.04],["for",6.26],["exactly",6.48],["what",6.94],["you",7.16],["use.",7.32]],
  m5: [["The",0],["models",0.1],["from",0.42],["Anthropic",0.64],["are",1.24],["called",1.4],["Claude.",1.68],["I",2.82],["use",3.04],["them",3.32],["with",3.46],["a",3.6],["subscription",3.74],["and",4.2],["the",4.74],["model",4.88],["I",5.08],["use",5.26],["is",5.6],["Opus",6.06],["5",6.86],[".5.",7.38]],
  l1: [["Antropic",0.24],["makes",0.68],["four",0.92],["models.",1.14],["The",2.12],["bigger",2.22],["ones",2.38],["are",2.64],["more",2.82],["capable,",3],["but",3.82],["they",3.9],["are",4.12],["slower",4.28],["and",4.6],["they",4.98],["cost",5.12],["more.",5.32]],
  l2: [["Haiku",0],["is",0.44],["the",0.62],["fastest",0.76],["and",1.18],["the",1.48],["cheapest.",1.66],["It's",2.44],["made",2.58],["for",2.68],["small,",2.9],["simple",3.4],["jobs.",3.62]],
  l3: [["Sonnet",0],["is",0.5],["fast",0.74],["as",1.06],["well",1.28],["and",1.56],["it",1.96],["does",2.12],["well",2.28],["on",2.56],["clear,",2.9],["well",3.44],["-defined",3.56],["jobs,",3.92],["like",4.76],["fixing",5],["one",5.38],["mistake",5.66],["in",6.06],["your",6.3],["code.",6.42]],
  l4: [["Opus",0],["is",0.42],["built",0.58],["for",0.76],["long",0.98],["coding",1.28],["sessions",1.66],["where",2.14],["the",2.58],["agent",2.78],["works",3.1],["through",3.5],["a",3.76],["whole",3.94],["job",4.22],["on",4.6],["its",4.98],["own.",5.14],["It's",6.08],["the",6.22],["one",6.34],["that",6.52],["Antropic",6.7],["says",7.26],["to",7.48],["start",7.68],["with.",7.96]],
  l5: [["And",0],["Fable",0.26],["is",0.6],["the",0.78],["most",0.9],["capable",1.08],["of",1.54],["the",1.76],["four.",1.86],["It",2.68],["is",2.74],["for",2.86],["the",3],["hardest",3.2],["problems",3.46],["and",3.96],["for",4.22],["jobs",4.38],["that",4.66],["run",4.88],["for",5.02],["hours.",5.26]],
  y1: [["So,",0],["why",0.88],["Opus?",1.02],["Well,",2.28],["Sonnet",2.72],["costs",2.92],["half",3.22],["as",3.46],["much,",3.62],["and",4.44],["for",4.58],["a",4.72],["small",4.84],["job,",5.06],["it",5.8],["is",5.84],["plenty.",6.08]],
  y1b: [["But",0],["for",0.26],["a",0.54],["whole",0.62],["project,",0.8],["with",1.68],["lots",1.78],["of",1.98],["decisions",2.14],["along",2.52],["the",2.82],["way,",2.98],["Opus",3.78],["does",4.08],["the",4.4],["better",4.8],["job.",5]],
  y2: [["Fable",0],["costs",0.32],["twice",0.76],["as",1.14],["much",1.36],["as",1.5],["Opus.",1.72],["It",2.32],["is",2.44],["worth",2.64],["it",2.82],["for",3],["very",3.16],["hard",3.42],["problems,",3.66],["but",4.34],["for",4.6],["ESP32",4.8],["code",5.68],["I",6.04],["find",6.44],["that",6.72],["Opus",6.9],["is",7.26],["plenty.",7.54]],
  o1: [["Anthropic",0],["isn't",0.64],["the",0.94],["only",1.1],["good",1.32],["choice",1.52],["though.",1.88],["The",2.7],["GPT",2.78],["models",3.32],["from",3.78],["OpenEye",4.08],["are",4.72],["a",5.14],["good",5.26],["option",5.4],["too,",5.68],["and",6.58],["so",6.68],["is",6.86],["Grok",7.02],["from",7.38],["XAI.",7.82]],
  o2: [["Other",0],["models",0.32],["like",0.76],["DeepSeq",1.18],["and",1.8],["Quen",2],["can",2.26],["work",2.86],["in",3.12],["a",3.38],["lot",3.52],["of",3.7],["situations,",3.94],["but",5.08],["if",5.38],["you",5.58],["use",5.72],["one",5.98],["of",6.16],["them",6.28],["you",6.46],["will",6.82],["have",6.96],["to",7.12],["watch",7.38],["what",7.62],["it",7.88],["does",8.04],["very",8.48],["closely.",9.06]],
  g1: [["So",0],["that's",0.16],["the",0.42],["model.",0.52],["Now,",1.54],["which",1.88],["agent",2.02],["should",2.44],["you",2.7],["use?",2.86],["There",3.46],["are",3.56],["lots",3.74],["of",3.96],["them",4.16],["to",4.26],["choose",4.46],["from.",4.7]],
  g2: [["Some",0],["agents",0.3],["are",0.64],["made",0.82],["by",1],["the",1.26],["model",1.42],["companies",1.7],["themselves.",2.18],["Claude",3.4],["Code",3.56],["is",3.9],["Anthropic's",4.24],["agent,",4.92],["and",5.68],["Codex",5.74],["is",6.08],["OpenAI's.",6.64]],
  g3: [["Each",0],["of",0.22],["those",0.38],["agents",0.6],["is",0.94],["built",1.18],["around",1.36],["its",1.78],["own",2.04],["company's",2.26],["models.",2.86]],
  g4: [["The",0],["one",0.12],["I",0.28],["use",0.46],["is",0.72],["called",0.92],["Pi.",1.26],["Pi",2.26],["isn't",2.66],["made",3],["by",3.2],["a",3.42],["model",3.56],["company",3.74],["and",4.16],["it",4.64],["works",4.76],["with",4.98],["models",5.18],["from",5.52],["almost",5.8],["all",6.12],["of",6.46],["them.",6.56]],
  g5: [["So",0],["you",0.24],["can",0.36],["switch",0.54],["to",0.78],["a",1.02],["different",1.2],["model,",1.44],["or",2.18],["even",2.4],["a",2.56],["different",2.74],["company,",2.98],["and",3.8],["keep",4.04],["the",4.24],["agent",4.48],["you",4.8],["already",5.04],["know.",5.36]],
  g6: [["Pi",0],["is",0.26],["also",0.44],["light",0.82],["and",1.22],["simple.",1.52],["It",2.38],["does",2.62],["a",2.8],["handful",3],["of",3.32],["things,",3.56],["and",4.18],["it",4.28],["does",4.4],["them",4.56],["well.",4.74]],
  g7: [["When",0],["you",0.26],["want",0.38],["it",0.56],["to",0.66],["do",0.8],["more,",0.94],["you",1.6],["add",1.7],["extensions.",1.9],["An",3.12],["extension",3.24],["is",3.72],["a",4.04],["small",4.32],["add",4.7],["-on",4.96],["that",5.1],["gives",5.3],["Pi",5.52],["a",5.84],["new",6.1],["skill,",6.3],["and",7.08],["there",7.3],["are",7.42],["extensions",7.54],["for",8.02],["almost",8.44],["anything",8.74],["that",9.32],["other",9.56],["agents",9.82],["can",10.18],["do.",10.44]],
  g8: [["That's",0],["why",0.3],["Pi",0.42],["is",0.66],["the",0.84],["one",0.94],["I",1.06],["use,",1.26],["but",2.02],["which",2.16],["agent",2.36],["you",2.78],["use",3.02],["is",3.36],["up",3.86],["to",3.98],["you.",4.16]],
  z1: [["Next",0],["up",0.34],["is",0.58],["installing",0.8],["Pi",1.16],["and",1.64],["seeing",2.22],["how",2.44],["it",2.62],["works.",2.78]],
};
// ── end generated ──

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9.]/g, '').replace(/\.$/, '');
export const at = (id: string) => VO_AT[id] ?? 0;
/** Scene-relative time of the n-th word starting with `word` in line `id`. */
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

export const TAIL: Record<string, number> = { intro: 0.8, model: 0.8, lineup: 0.6, why: 0.8, others: 0.8, agents: 1.0, go: 4.0 };
const dur = (id: string, fallback: number) => SCENE_DUR[id] ?? fallback;
export const SCENES = [
  { id: 'intro', dur: dur('intro', 20) },
  { id: 'model', dur: dur('model', 45) },
  { id: 'lineup', dur: dur('lineup', 34) },
  { id: 'why', dur: dur('why', 22) },
  { id: 'others', dur: dur('others', 20) },
  { id: 'agents', dur: dur('agents', 50) },
  { id: 'go', dur: dur('go', 8) },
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
export const AI_AGENTS_FRAMES = Math.round(SECONDS * FPS);

// ── narration ──────────────────────────────────────────────────────────────

export type VoLine = { id: string; scene: SceneId; at: number; text: string; say?: string; pause?: number };
/** "Pi" is said like "pie" (the voice read it as the letter P); "VS Code" as letters. */
export const voiced = (s: string) => s.replace(/VS Code/g, 'V S Code').replace(/\bPi\b/g, 'Pie');
const L = (id: string, scene: SceneId, text: string, say?: string, pause?: number): VoLine => {
  const v = voiced(say ?? text);
  return { id, scene, at: at(id), text, say: v === text ? undefined : v, pause };
};

export const VO: VoLine[] = [
  L('a1', 'intro', "In the last video, your first program printed Hello world. Before you install an AI agent to help you write code, let's look at what an agent is, and how it works.", undefined, 0.8),
  L('a2', 'intro', 'As a reminder, an AI agent is a program that writes code from plain words. You type what you want, and the agent reads your files, writes the code, and runs commands for you.', undefined, 0.6),

  L('m1', 'model', "But the agent doesn't do the thinking itself. The thinking is done by a large language model: an AI that runs on a company's computers, out on the internet.", undefined, 1.0),
  L('m2', 'model', 'The agent sends your request to the model, and then it carries out the answer. It edits your files, and it runs the commands.', undefined, 0.5),
  L('m3', 'model', 'Lots of different companies make these models, and each company has its own names for them.', undefined, 0.8),
  L('m4', 'model', 'To use one, you need an account with the company that makes it.', undefined, 0.8),
  L('m4b', 'model', 'That can be a subscription, where you pay the same price every month, or an API key, where you pay for exactly what you use.', 'That can be a subscription, where you pay the same price every month. Or an A P I key, where you pay for exactly what you use.', 0.3),
  L('m5', 'model', 'The models from Anthropic are called Claude. I use them with a subscription, and the model I use is Opus 5.5.', 'The models from Anthropic are called Claude. I use them with a subscription, and the model I use is... Opus five point five.', 0.8),

  L('l1', 'lineup', 'Anthropic makes four models. The bigger ones are more capable, but they are slower, and they cost more.', undefined, 1.0),
  L('l2', 'lineup', "Haiku is the fastest and the cheapest. It's made for small, simple jobs.", undefined, 0.6),
  L('l3', 'lineup', 'Sonnet is fast as well, and it does well on clear, well-defined jobs, like fixing one mistake in your code.', undefined, 0.6),
  L('l4', 'lineup', "Opus is built for long coding sessions, where the agent works through a whole job on its own. It's the one that Anthropic says to start with.", undefined, 0.6),
  L('l5', 'lineup', 'And Fable is the most capable of the four. It is for the hardest problems, and for jobs that run for hours.', undefined, 0.6),

  L('y1', 'why', 'So why Opus? Well, Sonnet costs half as much, and for a small job, it is plenty.', undefined, 1.0),
  L('y1b', 'why', 'But for a whole project, with lots of decisions along the way, Opus does the better job.', undefined, 0.4),
  L('y2', 'why', 'Fable costs twice as much as Opus. It is worth it for very hard problems, but for ESP32 code, I find that Opus is plenty.', undefined, 0.8),

  L('o1', 'others', "Anthropic isn't the only good choice, though. The GPT models from OpenAI are a good option too, and so is Grok, from xAI.", "Anthropic isn't the only good choice, though. The G P T models from Open A I are a good option too, and so is Grok, from X A I.", 1.0),
  L('o2', 'others', 'Other models, like DeepSeek and Qwen, can work in a lot of situations. But if you use one of them, you will have to watch what it does very closely.', 'Other models, like Deep Seek and Qwen, can work in a lot of situations. But if you use one of them, you will have to watch what it does very closely.', 0.8),

  L('g1', 'agents', "So that's the model. Now, which agent should you use? There are lots of them to choose from.", undefined, 1.0),
  L('g2', 'agents', "Some agents are made by the model companies themselves. Claude Code is Anthropic's agent, and Codex is OpenAI's.", undefined, 0.6),
  L('g3', 'agents', "Each of those agents is built around its own company's models.", undefined, 0.4),
  L('g4', 'agents', "The one I use is called Pi. Pi isn't made by a model company, and it works with models from almost all of them.", undefined, 0.8),
  L('g5', 'agents', 'So you can switch to a different model, or even a different company, and keep the agent you already know.', undefined, 0.4),
  L('g6', 'agents', "Pi is also light and simple. It does a handful of things, and it does them well.", undefined, 0.8),
  L('g7', 'agents', 'When you want it to do more, you add extensions. An extension is a small add-on that gives Pi a new skill, and there are extensions for almost anything that other agents can do.', undefined, 0.6),
  L('g8', 'agents', "That's why Pi is the one I use. But which agent you use is up to you.", undefined, 0.8),

  L('z1', 'go', 'Next up is installing Pi, and seeing how it works.', undefined, 0.8),
];

// ── cues (absolute seconds) ────────────────────────────────────────────────

const A = (scene: SceneId, t: number) => +(sceneStart(scene) + t).toFixed(2);

export const EX = {
  // intro
  agent: A('intro', w('a2', 'program')),
  agentPrompt: A('intro', w('a2', 'type')),
  agentFiles: A('intro', w('a2', 'reads')),
  agentCode: A('intro', w('a2', 'writes', 1)),
  agentCmds: A('intro', w('a2', 'runs')),
  // model
  cloud: A('model', w('m1', 'large')),
  request: A('model', w('m2', 'sends')),
  answerBack: A('model', w('m2', 'carries')),
  companies: A('model', w('m3', 'companies')),
  account: A('model', w('m4', 'account')),
  sub: A('model', w('m4b', 'subscription')),
  key: A('model', w('m4b', 'api')),
  mine: A('model', w('m5', 'anthropic')),
  opus: A('model', w('m5', 'opus')),
  // lineup
  four: A('lineup', w('l1', 'four')),
  bars: A('lineup', w('l1', 'bigger')),
  haiku: A('lineup', at('l2')),
  sonnet: A('lineup', at('l3')),
  opusCard: A('lineup', at('l4')),
  start: A('lineup', w('l4', 'start')),
  fable: A('lineup', at('l5')),
  // why
  why: A('why', at('y1')),
  half: A('why', w('y1', 'half')),
  project: A('why', w('y1b', 'whole')),
  twice: A('why', w('y2', 'twice')),
  plenty: A('why', w('y2', 'plenty')),
  // others
  gpt: A('others', w('o1', 'gpt')),
  grok: A('others', w('o1', 'grok')),
  open: A('others', w('o2', 'deep')),
  watch: A('others', w('o2', 'watch')),
  // agents
  agents: A('agents', w('g1', 'agent')),
  lots: A('agents', w('g1', 'lots')),
  vendor: A('agents', w('g2', 'model')),
  claudeCode: A('agents', w('g2', 'claude')),
  codex: A('agents', w('g2', 'codex')),
  ownModels: A('agents', w('g3', 'own')),
  pi: A('agents', w('g4', 'pi')),
  piAll: A('agents', w('g4', 'works')),
  switch: A('agents', w('g5', 'switch')),
  keep: A('agents', w('g5', 'keep')),
  light: A('agents', w('g6', 'light')),
  ext: A('agents', w('g7', 'extensions')),
  extTiles: A('agents', w('g7', 'small')),
  extMany: A('agents', w('g7', 'almost')),
  mineAgent: A('agents', at('g8')),
  yours: A('agents', w('g8', 'up')),
  // go
  go: A('go', at('z1')),
};

/** Where each view starts (crossfades). */
export const VIEW_STARTS = SCENES.map((s) => sceneStart(s.id));

// ── sound (scripts/intro-audio.ts) ─────────────────────────────────────────

type Sound = { scene: SceneId; at: number; kind: 'tick' | 'thump' | 'clack' | 'buzz' | 'blip'; f?: number; amp?: number };
const S = (t: number, kind: Sound['kind'], f?: number, amp?: number): Sound => {
  // convert an absolute cue back to its scene
  let id: SceneId = SCENES[0].id;
  for (const s of SCENES) if (t >= sceneStart(s.id) - 1e-6) id = s.id;
  return { scene: id, at: +(t - sceneStart(id)).toFixed(3), kind, f, amp };
};
export const SOUND: Sound[] = [
  ...[EX.agentPrompt, EX.agentFiles, EX.agentCode, EX.agentCmds, EX.request, EX.answerBack, EX.sub, EX.key,
    EX.haiku, EX.sonnet, EX.opusCard, EX.fable, EX.half, EX.twice, EX.gpt, EX.grok, EX.open,
    EX.claudeCode, EX.codex, EX.extTiles].map((t) => S(t, 'tick', 2400, 0.06)),
  S(EX.opus, 'blip', undefined, 0.06),
  S(EX.start, 'blip', undefined, 0.05),
  S(EX.pi, 'thump', undefined, 0.16),
  S(EX.switch, 'blip', undefined, 0.05),
  S(EX.yours, 'blip', undefined, 0.05),
  S(EX.go, 'thump', undefined, 0.3),
];
/** The music resolves on the "Next up" line. */
export const GO = { line: at('z1') };
