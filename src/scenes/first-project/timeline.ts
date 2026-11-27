/**
 * first-project: the timeline. Single source of truth for picture AND sound.
 *
 * One recorded take (capture/takes/first-project.ts → take.json + take.mp4):
 * VS Code on the empty esp32 folder → ESP-IDF: Create New Empty Project →
 * hello_world opens in a new window → one printf → target esp32 → build.
 * Then port → flash → monitor ("Hello world!") on the board (an ESP32-S3 here, BOARD=/dev/ttyACM2
 * TARGET=esp32s3; the VO says to choose the chip on your own board).
 *
 *   beat length = max(narration + tail, lead + take stretch ÷ maxRate)
 *   video       = holds its first frame until `lead`, plays (faster up to
 *                 maxRate where needed), then holds its last frame
 *
 *   node scripts/vo-plan.ts first-project   # re-time from the voice
 *   npm run first-project                   # soundtrack + render
 */
import take from './take.json' with { type: 'json' };

export const FPS = 30;
export const SECTION = '0-setup';
/** Position in its module (intro = 0); prefixes the files in out/<section>/. */
export const NUMBER = 2;
export const VOICE = 'chatterbox:mair';

// ── generated: VO plan (node scripts/vo-plan.ts first-project) — do not edit by hand ──
export const VO_AT: Record<string, number> = {"i1":0.8,"i2":8.66,"i3":15.42,"n0a":0.8,"n0b":4.92,"n2a":0.3,"n2b":4.62,"n2c":0.3,"n2d":0.3,"n1a":0.6,"n1b":8,"n1c":0.3,"n3a":0.3,"n3b":0.3,"n4":0.3,"n5a":0.3,"n5b":4.8,"n6":0.3,"t1":0.5,"t2":0.4,"t3":0.4,"t3b":6.42,"t4":14.62,"k1a":0.8,"k1b":3.52,"k2":0.4,"k3":0.4,"g1a":0.8,"g1b":5.74,"g2":0.3,"g3a":0.3,"g3b":2.9,"g4":0.3,"b1a":0.8,"b1b":6.18,"b2":0.3,"b3":0.3,"r1a":0.8,"r1b":6.08,"r2":0.3,"r3":0.3,"r4a":0.3,"r4b":3.06,"r5":0.3,"r6":0.3,"r7":0.3,"r8":0.5,"r9":0.3,"z1":0.6};
export const SCENE_DUR: Record<string, number> = {"intro":21.36,"way1":8.26,"act2":6.78,"act3":3.3,"adv":7.44,"new1":10.78,"new2":5.6,"askname":3.12,"name":3.88,"folder":7.84,"created":7.18,"win2":3.92,"tour1":8.98,"tour2":5.62,"tour3":22.98,"code1":6.36,"code2":8.68,"code3":3.2,"chip1":10.94,"chip2":12.64,"chip3":10.1,"chip5":6.32,"build1":9.14,"build2":10.34,"build3":7.2,"port1":13.66,"port2":12.96,"flash1":7.5,"flash2":7.44,"flash4":4.92,"mon1":6.12,"mon2":6.6,"mon3":7.34,"mon4":4.32,"outro":12.02};
export const VO_WORDS: Record<string, [string, number][]> = {
  i1: [["In",0],["the",0.24],["last",0.38],["video",0.64],["you",1.04],["installed",1.4],["ESP",1.84],["-IDF.",2.48],["Now",3.66],["it's",3.92],["time",4.18],["for",4.38],["your",4.54],["first",4.68],["program,",4.96],["one",5.94],["that",6],["prints",6.18],["Hello",6.44],["World!",6.96]],
  i2: [["You'll",0],["create",0.32],["the",0.58],["project,",0.76],["write",1.6],["one",1.72],["line",2],["of",2.18],["code,",2.36],["pick",3.1],["your",3.24],["chip,",3.42],["build",4.22],["it,",4.4],["and",4.92],["then",5.06],["run",5.2],["it",5.46],["on",5.66],["the",5.8],["board.",5.92]],
  i3: [["We'll",0],["start",0.38],["in",0.7],["VS",0.96],["Code,",1.24],["in",1.92],["the",2.04],["empty",2.2],["ESP32",2.56],["folder",3.6],["from",4.02],["last",4.3],["time.",4.54]],
  n0a: [["Step",0],["1",0.28],["is",0.6],["to",0.88],["create",1.04],["the",1.28],["project,",1.48],["and",2.12],["there",2.36],["are",2.48],["two",2.68],["ways",2.88],["to",3.2],["start.",3.42]],
  n0b: [["The",0],["first",0.14],["is",0.34],["the",0.54],["Espressif",0.74],["icon",1.3],["on",1.64],["the",1.8],["left.",1.92],["Click",2.64],["it.",2.76]],
  n2a: [["The",0],["folder",0.22],["is",0.5],["still",0.68],["empty,",0.8],["so",1.34],["VSCode",1.4],["asks",1.96],["whether",2.38],["it",2.62],["should",2.8],["turn",2.96],["the",3.2],["extension",3.36],["on.",3.76]],
  n2b: [["Click",0],["Activate",0.26],["anyway.",0.94]],
  n2c: [["The",0],["extension",0.22],["starts",0.6],["up",1.04],["and",1.34],["lists",1.74],["its",2.02],["commands.",2.2]],
  n2d: [["Under",0],["Advanced,",0.36],["there's",1.24],["the",1.42],["new",1.52],["project",1.68],["wizard.",2.02],["It",2.92],["starts",3.02],["a",3.44],["project",3.62],["from",3.94],["one",4.28],["of",4.44],["Espressif's",4.54],["templates",5.26],["or",5.66],["examples.",6.04]],
  n1a: [["For",0],["an",0.22],["empty",0.34],["project",0.56],["like",0.96],["this",1.16],["one",1.44],["use",1.7],["the",2.18],["second",2.38],["way,",2.68],["the",3.48],["command",3.56],["palette,",3.86],["a",4.62],["search",4.76],["box",5],["for",5.26],["every",5.52],["command",5.78],["in",6.2],["VS",6.46],["Code.",6.74]],
  n1b: [["Press",0],["Ctrl",0.28],["-Shift",0.74],["-P",1.12],["to",1.54],["open",1.94],["it.",2.24]],
  n1c: [["Then",0],["run",0.16],["the",0.32],["command",0.48],["ESPIDF",0.88],["CREATE",3.22],["NEW",3.84],["EMPTY",3.98],["PROJECT",4.46]],
  n3a: [["Next,",0],["it",0.92],["asks",1.02],["for",1.28],["a",1.5],["name",1.64],["for",1.86],["your",2.06],["project.",2.16]],
  n3b: [["Type",0],["hello",0.22],["underscore",0.58],["world",1.14],["and",1.6],["then",2.06],["press",2.16],["the",2.38],["enter",2.58],["key.",2.78]],
  n4: [["Then",0],["it",0.24],["asks",0.5],["where",0.86],["to",1.2],["put",1.38],["the",1.52],["project.",1.68],["It",2.3],["starts",2.54],["in",2.88],["your",3.06],["ESP32",3.22],["folder,",4.22],["which",4.78],["is",5.12],["what",5.26],["you",5.42],["want,",5.6],["so",6.28],["click",6.42],["OK.",6.66]],
  n5a: [["The",0],["extension",0.22],["creates",0.6],["the",1.16],["project",1.42],["and",1.82],["asks",2.36],["whether",2.72],["you",2.96],["want",3.14],["to",3.32],["open",3.5],["it.",3.72]],
  n5b: [["Click",0],["Open",0.34],["Hello",1.04],["World.",1.5]],
  n6: [["The",0],["project",0.16],["opens",0.52],["in",1.12],["a",1.56],["new",1.8],["VS",2.1],["Code",2.4],["window.",2.66]],
  t1: [["Every",0],["ESP",0.4],["-IDF",0.9],["project",1.52],["has",1.82],["the",2.1],["same",2.28],["shape.",2.5],["The",3.34],["CMakeLists",3.48],["file",4.1],["at",4.38],["the",4.56],["top",4.7],["tells",4.92],["ESP",5.42],["-IDF",5.94],["that",6.74],["this",6.9],["folder",7.08],["is",7.42],["a",7.6],["project.",7.8]],
  t2: [["Your",0],["code",0.18],["goes",0.5],["in",0.82],["the",1.06],["main",1.22],["folder,",1.42],["so",2.2],["open",2.26],["it",2.58],["and",2.78],["click",3.18],["main",3.5],[".c.",3.94]],
  t3: [["For",0],["now,",0.2],["the",1.1],["whole",1.32],["program",1.54],["is",1.94],["one",2.16],["include",2.34],["line",2.8],["and",3.22],["an",3.66],["empty",3.8],["function",4.08],["called",4.52],["appmain.",4.88]],
  t3b: [["A",0],["function",0.28],["is",0.58],["a",0.84],["named",1.02],["block",1.28],["of",1.6],["code.",1.86],["The",2.64],["include",2.82],["line",3.18],["brings",3.54],["in",3.96],["ready",4.18],["-made",4.44],["code,",4.76],["like",5.38],["printf,",5.46],["which",6.4],["you'll",6.58],["use",6.82],["in",7.08],["a",7.26],["moment.",7.36]],
  t4: [["AppMain",0],["is",0.52],["where",0.82],["your",1.02],["program",1.2],["starts.",1.56],["When",2.66],["the",2.76],["chip",2.9],["powers",3.06],["up,",3.38],["ESP",4.02],["-IDF",4.58],["sets",5.2],["everything",5.48],["up",5.86],["and",6.14],["then",6.54],["it",6.64],["calls",6.76],["AppMain.",7.06]],
  k1a: [["Step",0],["2",0.28],["is",0.6],["your",1.26],["one",1.4],["line",1.7],["of",1.94],["code.",2.12]],
  k1b: [["Inside",0],["AppMain,",0.48],["type",1.28],["this",1.38],["print",1.58],["IF.",1.86]],
  k2: [["Print",0],["f",0.3],["sends",0.86],["text",1.44],["down",1.94],["the",2.48],["USB",2.64],["cable",2.98],["to",3.38],["your",3.62],["computer",3.78],["and",4.16],["the",4.8],["backslash",4.94],["n",5.4],["at",5.72],["the",6.04],["end",6.2],["finishes",6.46],["the",7.18],["line.",7.4]],
  k3: [["Press",0],["Ctrl",0.28],["-S",0.74],["to",1.18],["save",1.54],["the",1.82],["file.",2]],
  g1a: [["Step",0],["3",0.28],["is",0.64],["to",1.28],["tell",1.44],["ESP",1.7],["-IDF",2.34],["which",3.16],["chip",3.48],["is",3.8],["on",4.06],["your",4.18],["board.",4.34]],
  g1b: [["Click",0],["the",0.28],["chip",0.48],["icon",0.7],["in",1.16],["the",1.4],["status",1.58],["bar.",1.84],["That",2.58],["is",2.8],["the",2.94],["strip",3.12],["along",3.4],["the",3.74],["bottom",4],["of",4.22],["the",4.42],["window.",4.52]],
  g2: [["Choose",0],["the",0.4],["chip",0.6],["on",0.76],["your",0.96],["board.",1.1],["The",1.94],["one",2.02],["I",2.16],["have",2.32],["here",2.5],["is",2.82],["an",3.04],["ESP32",3.18],["-S3,",4.62],["so",5.94],["I",6],["choose",6.14],["ESP32",6.5],["-S3.",8],["If",9.08],["your",9.28],["board",9.44],["has",9.64],["a",9.78],["different",9.96],["chip,",10.22],["choose",10.82],["that",11.04],["one",11.28],["instead.",11.44]],
  g3a: [["Next,",0],["it",0.84],["shows",0.92],["a",1.14],["second",1.4],["list.",1.66]],
  g3b: [["For",0],["now,",0.2],["choose",0.86],["the",1.02],["first",1.16],["entry,",1.4],["ESP32",1.98],["-S3",3.16],["chip",3.8],["via",4.12],["built",4.7],["-in",4.96],["USBJ",5.2],["tag.",6.34]],
  g4: [["A",0],["few",0.24],["seconds",0.38],["later",0.66],["it",1],["says",1.16],["target",1.46],["ESP32",2.12],["-S3,",3.34],["set",4.46],["successfully.",4.7]],
  b1a: [["Step",0],["four",0.26],["is",0.6],["to",0.84],["build",1.02],["the",1.28],["program",1.52],["which",1.92],["turns",2.44],["your",2.78],["code",2.94],["into",3.28],["something",3.6],["the",4.02],["chip",4.22],["can",4.48],["run.",4.82]],
  b1b: [["Click",0],["the",0.28],["wrench",0.44],["icon,",0.64],["which",1.38],["is",1.6],["Build",1.8],["Project.",2.12]],
  b2: [["The",0],["first",0.14],["build",0.32],["takes",0.56],["a",0.86],["while,",1.04],["about",1.42],["a",1.54],["minute",1.74],["on",1.9],["this",2.14],["computer,",2.28],["because",3],["it",3.38],["builds",3.54],["all",3.9],["of",4.28],["ESP",4.46],["-IDF",4.86],["along",5.68],["with",6.1],["your",6.34],["one",6.46],["line.",6.72],["After",7.52],["that",7.76],["it",7.94],["only",8.06],["rebuilds",8.28],["what",8.98],["you",9.08],["change.",9.22]],
  b3: [["When",0],["it",0.28],["finishes,",0.4],["it",1.24],["says",1.3],["build",1.64],["successful",2.04],["and",2.6],["the",3.14],["output",3.3],["shows",3.66],["how",4.12],["big",4.6],["the",4.94],["program",5.16],["is.",5.54]],
  r1a: [["Step",0],["5",0.26],["is",0.6],["to",0.82],["run",0.98],["it",1.12],["on",1.24],["your",1.36],["board.",1.52],["Plug",2.28],["the",2.5],["board",2.7],["into",2.86],["your",3.04],["computer",3.22],["with",3.58],["a",4.06],["USB",4.2],["cable.",4.54]],
  r1b: [["Then",0],["click",0.22],["the",0.48],["plug",0.72],["icon",0.9],["in",1.34],["the",1.58],["status",1.72],["bar.",1.96],["It",2.68],["picks",2.72],["the",2.96],["serial",3.18],["port,",3.5],["the",4.12],["connection",4.32],["your",4.66],["computer",4.86],["uses",5.2],["to",5.58],["talk",5.84],["to",6],["the",6.16],["board",6.28],["over",6.48],["the",6.76],["cable.",6.9]],
  r2: [["Choose",0],["your",0.4],["board's",0.62],["port.",1.04],["On",1.68],["Linux",1.8],["it's",2.06],["called",2.38],["slash",2.6],["div",2.98],["slash",3.32],["tty",3.96],["something,",4.62],["on",5.4],["Windows",5.6],["it's",6.02],["a",6.48],["COM",6.58],["port,",6.72],["and",7.28],["on",7.56],["a",7.7],["Mac",7.86],["the",8.04],["name",8.52],["starts",8.88],["with",9.32],["slash",9.56],["div",9.86],["slash",10.24],["cu.",11.1]],
  r3: [["Next,",0],["flash",0.78],["the",0.94],["program,",1.14],["which",1.94],["copies",2.18],["it",2.52],["into",2.7],["the",3.02],["board's",3.22],["memory.",3.52],["Click",4.42],["the",4.58],["lightning",4.8],["icon,",5.04],["which",5.78],["is",5.8],["flash",6.02],["device.",6.36]],
  r4a: [["The",0],["first",0.14],["time",0.34],["it",0.66],["asks",0.8],["how",1.12],["you",1.64],["want",1.78],["to",1.98],["flash.",2.12]],
  r4b: [["Choose",0],["UART,",0.38],["which",1.64],["flashes",1.9],["over",2.26],["the",2.58],["same",2.78],["USB",3.06],["cable.",3.48]],
  r5: [["A",0],["few",0.14],["seconds",0.3],["later",0.58],["it",0.92],["says",1.2],["flash",1.42],["done.",1.92],["Your",2.68],["program",2.8],["is",3.14],["now",3.3],["on",3.5],["the",3.66],["board.",3.76]],
  r6: [["The",0],["monitor",0.12],["shows",0.38],["you",0.7],["what",0.88],["the",1.02],["board",1.16],["prints.",1.34],["To",2.24],["open",2.34],["it,",2.72],["click",3.06],["the",3.34],["monitor",3.56],["icon,",3.88],["the",4.72],["little",4.82],["screen.",5]],
  r7: [["The",0],["board",0.14],["restarts,",0.34],["ESP",1.5],["-IDF",1.82],["starts",2.42],["up,",2.72],["and",3.4],["then",3.48],["app",3.62],["main",3.88],["runs",4.2],["and",4.52],["prints",4.76],["hello",5.04],["world.",5.54]],
  r8: [["Right",0],["after",0.2],["that",0.5],["AppMain",0.7],["returns",1.16],["and",1.62],["the",2.14],["log",2.26],["says",2.42],["so.",2.72],["That's",3.56],["fine,",3.82],["your",4.54],["program",4.66],["has",5.06],["done",5.26],["its",5.38],["one",5.56],["job.",5.76]],
  r9: [["To",0],["stop",0.16],["the",0.34],["monitor",0.5],["press",0.84],["Ctrl",1.28],["and",1.76],["the",2.16],["right",2.26],["square",2.44],["bracket.",2.7]],
  z1: [["That's",0],["your",0.24],["first",0.34],["ESP",0.62],["-IDF",1.26],["program,",1.94],["one",2.66],["line",2.78],["of",3],["code,",3.18],["built,",3.72],["flashed",4.14],["and",4.42],["running",4.76],["on",4.98],["a",5.12],["real",5.22],["board.",5.36],["Next",6.24],["up",6.38],["is",6.6],["working",6.82],["with",7.14],["an",7.36],["AI",7.5],["agent.",7.94]],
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

// ── the take ───────────────────────────────────────────────────────────────

export type Box = [x: number, y: number, w: number, h: number];
type Ev = { t: number; id: string; box?: number[]; text?: string };
const EVENTS = take.events as Ev[];
export const TAKE_SIZE = take.size as [number, number];
export const TAKE_SRC = 'first-project/take.mp4';
/** The take ran on a real board (port → flash → monitor are in it). */
export const BOARD = !!(take as { board?: string | null }).board;
export function ev(id: string): Ev {
  const e = EVENTS.find((x) => x.id === id);
  if (!e) throw new Error(`take.json has no event "${id}" (re-record: npm run first-project:take)`);
  return e;
}
export const tk = (id: string) => (id === 'BEGIN' ? 0 : id === 'END' ? take.duration - 0.05 : ev(id).t);
export const box = (id: string) => ev(id).box as Box;

// ── beats ──────────────────────────────────────────────────────────────────

/** `lead`: scene-relative time the stretch starts playing (holds its first frame until then). */
type Clip = { from: string; to: string; maxRate?: number; lead?: number };
/** Lead that lands take event `click` (played at 1×) on scene time `word`. */
const land = (word: number, from: string, click: string) => +(word - (tk(click) - tk(from))).toFixed(2);
const BEATS: { id: string; clip: Clip }[] = [
  { id: 'intro', clip: { from: 'BEGIN', to: 'icon' } },
  { id: 'way1', clip: { from: 'icon', to: 'activate', lead: land(w('n0b', 'click'), 'icon', 'icon-click') } },
  { id: 'act2', clip: { from: 'activate', to: 'activate-click', lead: land(w('n2b', 'activate'), 'activate', 'activate-click') } },
  { id: 'act3', clip: { from: 'activate-click', to: 'cmds', maxRate: 3 } },
  { id: 'adv', clip: { from: 'cmds', to: 'wizard', lead: land(w('n2d', 'advanced'), 'cmds', 'adv-click') } },
  // The palette opens and the title goes in at once (the full command list shows for ~0.5 s only).
  { id: 'new1', clip: { from: 'wizard', to: 'palette-row', lead: land(w('n1b', 'ctrl'), 'wizard', 'palette') } },
  { id: 'new2', clip: { from: 'palette-row', to: 'palette-enter' } },
  { id: 'askname', clip: { from: 'palette-enter', to: 'name' } },
  { id: 'name', clip: { from: 'name', to: 'name-enter', lead: land(w('n3b', 'type'), 'name', 'name-typing') } },
  { id: 'folder', clip: { from: 'name-enter', to: 'folder-click', lead: land(w('n4', 'ok'), 'name-enter', 'folder-click') } },
  { id: 'created', clip: { from: 'folder-click', to: 'open-click', lead: land(w('n5b', 'open'), 'folder-click', 'open-click') } },
  { id: 'win2', clip: { from: 'win2', to: 'cmake' } },
  { id: 'tour1', clip: { from: 'cmake', to: 'main-click' } },
  { id: 'tour2', clip: { from: 'main-click', to: 'editor', lead: land(w('t2', 'open'), 'main-click', 'main-click') } },
  { id: 'tour3', clip: { from: 'editor', to: 'type-start' } },
  { id: 'code1', clip: { from: 'type-start', to: 'typed', lead: w('k1b', 'type', 0, -0.1) } },
  { id: 'code2', clip: { from: 'typed', to: 'save' } },
  { id: 'code3', clip: { from: 'save', to: 'target-item', lead: w('k3', 'ctrl', 0, -0.1) } },
  { id: 'chip1', clip: { from: 'target-item', to: 'target-pick', lead: land(w('g1b', 'click'), 'target-item', 'target-click') } },
  { id: 'chip2', clip: { from: 'target-pick', to: 'ocd', lead: land(end('g2') - 0.2, 'target-pick', 'target-row-click') } },
  { id: 'chip3', clip: { from: 'ocd', to: 'ocd-click', lead: land(w('g3b', 'choose'), 'ocd', 'ocd-click') } },
  { id: 'chip4', clip: { from: 'ocd-click', to: 'target-done', maxRate: 6 } },
  { id: 'chip5', clip: { from: 'target-done', to: 'build-item', maxRate: 8, lead: end('g4') } }, // holds on the toast while it's read, then static
  { id: 'build1', clip: { from: 'build-item', to: 'build-click', lead: land(w('b1b', 'click'), 'build-item', 'build-click') } },
  { id: 'build2', clip: { from: 'build-click', to: 'build-done', maxRate: 8 } },
  { id: 'build3', clip: { from: 'build-done', to: 'port-item', maxRate: 6, lead: end('b3') } }, // holds on the toast and size line, then static
  { id: 'port1', clip: { from: 'port-item', to: 'port-pick', lead: land(w('r1b', 'click'), 'port-item', 'port-click') } },
  { id: 'port2', clip: { from: 'port-pick', to: 'port-done', lead: land(end('r2') - 0.2, 'port-pick', 'port-row-click') } },
  { id: 'flash1', clip: { from: 'port-done', to: 'method', lead: land(w('r3', 'click'), 'port-done', 'flash-click') } },
  { id: 'flash2', clip: { from: 'method', to: 'flashing', lead: land(w('r4b', 'choose'), 'method', 'method-click') } },
  { id: 'flash3', clip: { from: 'flashing', to: 'flash-done', maxRate: 2 } },
  { id: 'flash4', clip: { from: 'flash-done', to: 'monitor-item', maxRate: 12, lead: w('r5', 'your') } }, // holds on the toast, then static
  { id: 'mon1', clip: { from: 'monitor-item', to: 'monitor-click', lead: land(w('r6', 'click'), 'monitor-item', 'monitor-click') } },
  { id: 'mon2', clip: { from: 'monitor-click', to: 'hello', lead: w('r7', 'restarts', 0, -0.2) } },
  { id: 'mon3', clip: { from: 'hello', to: 'monitor-exit' } },
  { id: 'mon4', clip: { from: 'monitor-exit', to: 'end', lead: w('r9', 'ctrl', 0, -0.1) } },
  { id: 'outro', clip: { from: 'END', to: 'END' } },
];
export const TAIL: Record<string, number> = {
  intro: 1.0, way1: 0.4, act2: 0.4, act3: 0.4, adv: 0.6, new1: 0.3, new2: 0.4, askname: 0.3, name: 0.5, folder: 0.5, created: 0.4,
  win2: 0.6, tour1: 0.4, tour2: 0.6, tour3: 0.8, code1: 0.5, code2: 0.6, code3: 0.5,
  chip1: 0.4, chip2: 0.5, chip3: 0.4, chip4: 0.3, chip5: 0.8, build1: 0.4, build2: 0.4, build3: 1.0,
  port1: 0.4, port2: 0.6, flash1: 0.4, flash2: 0.4, flash3: 0.3, flash4: 0.6, mon1: 0.4, mon2: 0.4, mon3: 0.8, mon4: 1.0, outro: 3.0,
};

const span = (c: Clip) => tk(c.to) - tk(c.from);
export const SCENES = BEATS.map((b) => ({
  id: b.id,
  clip: b.clip,
  // Beats without narration (e.g. a sped-up wait) last as long as their video.
  dur: +Math.max(SCENE_DUR[b.id] ?? 0, (b.clip.lead ?? 0) + span(b.clip) / (b.clip.maxRate ?? 1)).toFixed(2),
}));
export type SceneId = (typeof BEATS)[number]['id'];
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
export const FIRST_FRAMES = Math.round(SECONDS * FPS);

/** Output time → take time: each beat holds, plays its stretch, then holds. */
export function takeTime(t: number): number {
  let t0 = 0;
  for (const s of SCENES) {
    if (t < t0 + s.dur || s === SCENES[SCENES.length - 1]) {
      const a = tk(s.clip.from);
      const len = span(s.clip);
      const lead = s.clip.lead ?? 0;
      const rate = Math.max(1, len / (s.dur - lead));
      return Math.min(a + len, a + Math.max(0, t - t0 - lead) * rate);
    }
    t0 += s.dur;
  }
  return 0;
}
/** Output time at which the video reaches take event `id`. */
export function whenTake(id: string): number {
  const t = tk(id);
  let t0 = 0;
  for (const s of SCENES) {
    const a = tk(s.clip.from);
    const len = span(s.clip);
    if (t >= a && t <= a + len && len > 0) {
      const lead = s.clip.lead ?? 0;
      const rate = Math.max(1, len / (s.dur - lead));
      return +(t0 + lead + (t - a) / rate).toFixed(2);
    }
    t0 += s.dur;
  }
  throw new Error(`take event ${id} is in no beat`);
}

// ── narration ──────────────────────────────────────────────────────────────

export type VoLine = { id: string; scene: SceneId; at: number; text: string; say?: string; pause?: number };
/** The voice reads "VS Code" as "versus Code"; spell it out everywhere. */
const voiced = (s: string) => s.replace(/VS Code/g, 'V S Code');
const L = (id: string, scene: SceneId, text: string, say?: string, pause?: number): VoLine => {
  const v = voiced(say ?? text);
  return { id, scene, at: at(id), text, say: v === text ? undefined : v, pause };
};

export const VO: VoLine[] = [
  L('i1', 'intro', "In the last video, you installed ESP-IDF. Now it's time for your first program: one that prints Hello world.", undefined, 0.8),
  L('i2', 'intro', "You'll create the project, write one line of code, pick your chip, build it, and then run it on the board."),
  L('i3', 'intro', "We'll start in VS Code, in the empty esp32 folder from last time.", "We'll start in V S Code, in the empty E S P 32 folder from last time."),

  L('n0a', 'way1', 'Step one is to create the project, and there are two ways to start.', undefined, 0.8),
  L('n0b', 'way1', 'The first is the Espressif icon on the left. Click it.', undefined, 0.4),
  L('n2a', 'act2', 'The folder is still empty, so VS Code asks whether it should turn the extension on.', undefined, 0.3),
  L('n2b', 'act2', 'Click Activate Anyway.', undefined, 0.3),
  L('n2c', 'act3', 'The extension starts up, and lists its commands.', undefined, 0.3),
  L('n2d', 'adv', "Under Advanced, there's the New Project Wizard. It starts a project from one of Espressif's templates or examples.", undefined, 0.3),
  L('n1a', 'new1', 'For an empty project like this one, use the second way: the command palette, a search box for every command in VS Code.', undefined, 0.6),
  L('n1b', 'new1', 'Press Ctrl+Shift+P to open it.', 'Press Control Shift P to open it.', 0.3),
  L('n1c', 'new2', 'Then run the command ESP-IDF: Create New Empty Project.', 'Then run the command: ESP-IDF, create new empty project.', 0.3),
  L('n3a', 'askname', 'Next, it asks for a name for your project.', undefined, 0.3),
  L('n3b', 'name', 'Type hello_world, and press Enter.', 'Type hello underscore world, and then press the Enter key.', 0.3),
  L('n4', 'folder', "Then it asks where to put the project. It starts in your esp32 folder, which is what you want, so click OK.", "Then it asks where to put the project. It starts in your E S P 32 folder, which is what you want, so click OK.", 0.3),
  L('n5a', 'created', 'The extension creates the project, and asks whether you want to open it.', undefined, 0.3),
  L('n5b', 'created', 'Click Open hello_world.', 'Click Open hello world.'),
  L('n6', 'win2', 'The project opens in a new VS Code window.', undefined, 0.3),

  L('t1', 'tour1', 'Every ESP-IDF project has the same shape. The CMakeLists file at the top tells ESP-IDF that this folder is a project.', 'Every ESP-IDF project has the same shape. The C make lists file at the top tells ESP-IDF that this folder is a project.', 0.5),
  L('t2', 'tour2', 'Your code goes in the main folder, so open it, and click main.c.', 'Your code goes in the main folder, so open it, and click main dot C.', 0.4),
  L('t3', 'tour3', 'For now, the whole program is one include line and an empty function called app_main.', 'For now, the whole program is one include line, and an empty function called app main.', 0.4),
  L('t3b', 'tour3', "A function is a named block of code. The include line brings in ready-made code, like printf, which you'll use in a moment.", "A function is a named block of code. The include line brings in ready-made code, like print F, which you'll use in a moment."),
  L('t4', 'tour3', 'app_main is where your program starts. When the chip powers up, ESP-IDF sets everything up, and then it calls app_main.', 'App main is where your program starts. When the chip powers up, ESP-IDF sets everything up, and then it calls app main.'),

  L('k1a', 'code1', 'Step two is your one line of code.', undefined, 0.8),
  L('k1b', 'code1', 'Inside app_main, type this printf.', 'Inside app main, type this print F.', 0.3),
  L('k2', 'code2', 'printf sends text down the USB cable to your computer, and the backslash n at the end finishes the line.', 'Print F sends text down the USB cable to your computer, and the backslash N at the end finishes the line.', 0.4),
  L('k3', 'code3', 'Press Ctrl+S to save the file.', 'Press Control S to save the file.', 0.4),

  L('g1a', 'chip1', 'Step three is to tell ESP-IDF which chip is on your board.', undefined, 0.8),
  L('g1b', 'chip1', 'Click the chip icon in the status bar, the strip along the bottom of the window.', 'Click the chip icon in the status bar. That is the strip along the bottom of the window.', 0.3),
  L('g2', 'chip2', 'Choose the chip on your board. The one I have here is an ESP32-S3, so I choose esp32s3. If your board has a different chip, choose that one instead.', 'Choose the chip on your board. The one I have here is an ESP32 S3, so I choose E S P 32 S3. If your board has a different chip, choose that one instead.', 0.3),
  L('g3a', 'chip3', 'Next, it shows a second list.', undefined, 0.3),
  L('g3b', 'chip3', 'For now, choose the first entry: ESP32-S3 chip, via built-in USB-JTAG.', 'For now, choose the first entry: ESP32 S3 chip, via built-in U S B J TAG.'),
  L('g4', 'chip5', 'A few seconds later, it says Target ESP32S3 Set Successfully.', 'A few seconds later, it says: target ESP32 S3... set successfully.', 0.3),

  L('b1a', 'build1', 'Step four is to build the program, which turns your code into something the chip can run.', undefined, 0.8),
  L('b1b', 'build1', 'Click the wrench icon, which is Build Project.', undefined, 0.3),
  L('b2', 'build2', 'The first build takes a while, about a minute on this computer, because it builds all of ESP-IDF along with your one line. After that, it only rebuilds what you change.', undefined, 0.3),
  L('b3', 'build3', 'When it finishes, it says Build Successful, and the output shows how big the program is.', undefined, 0.3),

  L('r1a', 'port1', 'Step five is to run it on your board. Plug the board into your computer with a USB cable.', undefined, 0.8),
  L('r1b', 'port1', 'Then click the plug icon in the status bar. It picks the serial port: the connection your computer uses to talk to the board over the cable.', undefined, 0.3),
  L('r2', 'port2', "Choose your board's port. On Linux, it's called slash dev slash tty something. On Windows, it's a COM port, and on a Mac, it starts with slash dev slash cu.", "Choose your board's port. On Linux, it's called slash dev, slash T.T.Y. something. On Windows, it's a com port. And on a Mac, the name starts with slash dev, slash, see, you.", 0.3),
  L('r3', 'flash1', "Next, flash the program, which copies it into the board's memory. Click the lightning icon, which is Flash Device.", undefined, 0.3),
  L('r4a', 'flash2', 'The first time, it asks how you want to flash.', undefined, 0.3),
  L('r4b', 'flash2', 'Choose UART, which flashes over the same USB cable.', 'Choose U.A.R.T., which flashes over the same USB cable.', 0.3),
  L('r5', 'flash4', 'A few seconds later, it says Flash Done. Your program is now on the board.', undefined, 0.3),
  L('r6', 'mon1', 'The monitor shows you what the board prints. To open it, click the monitor icon, the little screen.', undefined, 0.3),
  L('r7', 'mon2', 'The board restarts, ESP-IDF starts up, and then app_main runs and prints Hello world.', 'The board restarts, ESP-IDF starts up, and then app main runs, and prints: Hello world.', 0.3),
  L('r8', 'mon3', "Right after that, app_main returns, and the log says so. That's fine: your program has done its one job.", "Right after that, app main returns, and the log says so. That's fine. Your program has done its one job."),
  L('r9', 'mon4', 'To stop the monitor, press Ctrl and the right square bracket.', 'To stop the monitor, press Control, and the right square bracket.', 0.3),
  L('z1', 'outro', "That's your first ESP-IDF program: one line of code, built, flashed, and running on a real board. Next up is working with an AI agent.", "That's your first ESP-IDF program: one line of code, built, flashed, and running on a real board. Next up is working with an A I agent.", 0.6),
];

// ── cues (absolute seconds) ────────────────────────────────────────────────

const A = (scene: SceneId, t: number) => +(sceneStart(scene) + t).toFixed(2);

export const CUE = {
  steps: A('intro', w('i2', 'create')),
  stepsOut: A('intro', end('i2') + 0.6),
  folder: A('intro', w('i3', 'empty')),
  icon: A('way1', w('n0b', 'espressif')),
  activate: whenTake('activate'),
  activateBtn: A('act2', w('n2b', 'activate')),
  cmds: A('act3', w('n2c', 'lists')),
  adv: A('adv', w('n2d', 'advanced')),
  wizard: A('adv', w('n2d', 'new')),
  palette: A('new1', w('n1b', 'ctrl')),
  paletteRow: A('new2', w('n1c', 'create')),
  name: whenTake('name'),
  nameTyped: A('name', w('n3b', 'enter')),
  folderBox: whenTake('folder'),
  folderOk: A('folder', w('n4', 'ok')),
  created: whenTake('created'),
  openBtn: A('created', w('n5b', 'open')),
  win2: A('win2', 0),
  cmake: A('tour1', w('t1', 'cmake')),
  main: A('tour2', w('t2', 'main')),
  mainc: A('tour2', w('t2', 'click')),
  editor: whenTake('editor'),
  include: A('tour3', w('t3', 'include')),
  appMain: A('tour3', w('t3', 'app')),
  boots: A('tour3', w('t4', 'powers')),
  type: A('code1', w('k1b', 'type')),
  typed: whenTake('typed'),
  usb: A('code2', w('k2', 'usb')),
  newline: A('code2', w('k2', 'backslash')),
  save: A('code3', w('k3', 'ctrl')),
  saved: whenTake('saved'),
  chipIcon: A('chip1', w('g1b', 'chip')),
  targetPick: whenTake('target-pick'),
  targetRow: A('chip2', w('g2', 'choose', 1)),
  targetClick: A('chip2', end('g2') - 0.2),
  ocd: whenTake('ocd'),
  ocdRow: A('chip3', w('g3b', 'choose')),
  targetDone: A('chip5', w('g4', 'target')),
  buildIcon: A('build1', w('b1b', 'wrench')),
  building: whenTake('building'),
  buildDone: whenTake('build-done'),
  size: A('build3', w('b3', 'output')),
  plug: A('port1', w('r1b', 'plug')),
  portPick: whenTake('port-pick'),
  portRow: A('port2', w('r2', 'choose')),
  portClick: A('port2', end('r2') - 0.2),
  portDone: whenTake('port-done'),
  flashIcon: A('flash1', w('r3', 'lightning')),
  method: whenTake('method'),
  uart: A('flash2', w('r4b', 'choose')),
  flashDone: whenTake('flash-done'),
  monIcon: A('mon1', w('r6', 'monitor', 1)), // #0 is "The monitor shows"
  monitor: whenTake('monitor-click'),
  hello: A('mon2', w('r7', 'hello')),
  returned: A('mon3', w('r8', 'returns')),
  exit: A('mon4', w('r9', 'ctrl')),
  outro: A('outro', 0.2),
};

/** Step pills: [first beat, label]. Each lasts until the next one starts. */
const STEP_BEATS: [SceneId, string][] = [
  ['way1', 'Step 1 · Create the project'],
  ['code1', 'Step 2 · Write the code'],
  ['chip1', 'Step 3 · Pick the chip'],
  ['build1', 'Step 4 · Build'],
  ['port1', 'Step 5 · Run it on the board'],
];
/** Windows when the camera is zoomed on something at the top left (a list's title, the Commands
 *  view): the step pill would cover it, so it's hidden there. */
const PILL_HIDDEN: [number, number][] = [
  [CUE.cmds - 0.4, CUE.created - 0.3], // the Commands view, then the palette, name and folder inputs
  [CUE.targetPick - 0.3, sceneStart('chip4')], // the chip list, then the second list
  [CUE.portPick - 0.3, CUE.portDone - 0.2], // the port list
  [CUE.method - 0.3, sceneStart('flash3')], // the flash-method list
];
export const CHAPTERS = STEP_BEATS.flatMap(([b, text], i) => {
  const from = sceneStart(b);
  const to = i + 1 < STEP_BEATS.length ? sceneStart(STEP_BEATS[i + 1][0]) : sceneStart('outro');
  // cut the step's span around the hidden windows
  let parts: [number, number][] = [[from, to]];
  for (const [h0, h1] of PILL_HIDDEN)
    parts = parts.flatMap(([a, z]) => (h1 <= a || h0 >= z ? [[a, z]] : ([[a, h0], [h1, z]] as [number, number][]).filter(([x, y]) => y - x > 0.8)));
  return parts.map(([a, z]) => ({ from: +a.toFixed(2), to: +z.toFixed(2), text }));
});

/** SFX, cued from the same values as the visuals they belong to. */
export const SOUND: { t: number; kind: 'tick' | 'thump' | 'blip'; f?: number; amp?: number }[] = [
  ...[CUE.icon, CUE.wizard, CUE.paletteRow, CUE.activateBtn, CUE.folderOk, CUE.openBtn, CUE.cmake, CUE.mainc, CUE.appMain, CUE.chipIcon,
    CUE.targetRow, CUE.ocdRow, CUE.buildIcon, CUE.plug, CUE.portRow, CUE.flashIcon, CUE.uart, CUE.monIcon]
    .map((t) => ({ t, kind: 'tick' as const, f: 3100, amp: 0.05 })),
  { t: CUE.steps, kind: 'tick', f: 2000, amp: 0.09 },
  { t: CUE.typed, kind: 'thump', amp: 0.16 },
  { t: CUE.targetDone, kind: 'blip', amp: 0.06 },
  { t: CUE.buildDone, kind: 'blip', amp: 0.07 },
  { t: CUE.flashDone, kind: 'blip', amp: 0.07 },
  { t: CUE.hello, kind: 'thump', amp: 0.2 },
];
