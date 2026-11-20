/**
 * install-esp-idf: the timeline. Single source of truth for picture AND sound.
 *
 * One recorded take (capture/takes/install-esp-idf.ts → take.json + take.mp4):
 * the VS Code download page, a fresh VS Code installing the ESP-IDF
 * extension, the EIM prerequisites page, EIM installing ESP-IDF (sped up),
 * selecting the version and checking it in an ESP-IDF terminal.
 *
 *   beat length = max(narration + tail, lead + take stretch ÷ maxRate)
 *   video       = holds its first frame until `lead`, plays (faster up to
 *                 maxRate where needed), then holds its last frame
 *
 * Cues come from spoken words (`w(line, word)`) or from when the video
 * reaches a take event (`whenTake(event)`); boxes come from the take.
 *
 *   node scripts/vo-plan.ts install-esp-idf   # re-time from the voice
 *   npm run install-esp-idf                   # soundtrack + render
 */
import take from './take.json' with { type: 'json' };

export const FPS = 30;
export const SECTION = '0-setup';
/** Position in its module (intro = 0); prefixes the files in out/<section>/. */
export const NUMBER = 1;
export const VOICE = 'chatterbox:mair';

// ── generated: VO plan (node scripts/vo-plan.ts install-esp-idf) — do not edit by hand ──
export const VO_AT: Record<string, number> = {"i1":0.8,"i2":11.3,"i3":17.58,"v1":0.4,"v2":7.06,"v3":10.42,"v4":16.18,"v5":23.64,"v6":0.5,"e1":0.3,"e2":0.3,"e3":0.3,"e4":0.3,"e5a":0.3,"e5b":6.74,"e6":0.3,"p1":0.4,"p2":0.3,"p3":0.3,"p4":0.3,"p5":8.06,"p6":12.2,"s1a":0.4,"s1b":0.3,"s1c":0.3,"s2a":0.3,"s2b":0.3,"s3a":0.3,"s3b":0.3,"s4a":0.3,"s4b":0.3,"s5a":0.3,"s5b":0.3,"s6":0.3,"s6b":0.3,"s7":0.3,"s8":7.6,"s9":14.4,"s10a":0.3,"s10b":5.06,"s11":0.4,"c1a":0.4,"c1b":5.66,"c2":0.3,"c3":0.3,"k1a":0.4,"k1b":3.3,"k2":0.3,"k3":0.3,"l1":0.5,"l2":4.52,"l3":14.44,"z1":0.5};
export const SCENE_DUR: Record<string, number> = {"intro":21.5,"vsc":30.12,"open":8.5,"ext1":8.46,"ext2":2.62,"ext3":3.98,"ext4":1.78,"ext5":9.42,"ext6":5.18,"pre1":6.04,"pre2":5.82,"pre3":11.48,"pre4":16.06,"eim1":4.7,"eim2":3.38,"eim3":6.58,"eim4":5.96,"eim5":2.34,"eim6":4.16,"eim6b":3.08,"eim7":2.86,"eim7b":5.2,"eim8":4.48,"eim9":3.34,"eim10":2.6,"eim10b":4.72,"eim11":16.72,"eim12":9.52,"eim13":4.52,"sel1":13.38,"sel2":3.12,"sel3":7.68,"chk1":8.38,"chk2":5.14,"chk3":7.36,"serial":26.7,"outro":16.8};
export const VO_WORDS: Record<string, [string, number][]> = {
  i1: [["Before",0],["you",0.34],["can",0.52],["program",0.7],["an",1.02],["ESP32,",1.24],["you",2.9],["need",2.98],["three",3.16],["things",3.46],["on",3.78],["your",3.98],["computer.",4.14],["VS",5.18],["Code,",5.6],["the",6.38],["ESP",6.48],["-IDF",6.96],["extension,",7.5],["and",8.42],["ESP",8.46],["-IDF",8.94],["itself.",9.5]],
  i2: [["I'm",0],["using",0.26],["Linux",0.5],["in",0.76],["this",1.02],["video,",1.18],["and",2.06],["whenever",2.12],["Windows",2.42],["or",2.84],["a",3.04],["Mac",3.18],["does",3.32],["something",3.6],["differently,",3.92],["I'll",4.96],["tell",5.22],["you.",5.4]],
  i3: [["There",0],["are",0.18],["seven",0.34],["steps",0.58],["and",1.08],["we'll",1.68],["go",1.88],["through",2.02],["them",2.24],["one",2.42],["at",2.58],["a",2.72],["time.",2.84]],
  v1: [["Zip1",0],["is",0.38],["VS",0.56],["Code",0.84],["itself.",1.1],["You",2.14],["can",2.2],["download",2.36],["it",2.72],["from",2.9],["code",3.06],[".visualstudio",3.42],[".com",4.42],["slash",5.04],["download",5.56]],
  v2: [["If",0],["you're",0.2],["on",0.38],["Windows,",0.52],["run",1.3],["the",1.48],["installer",1.64],["that",2.02],["you",2.2],["downloaded.",2.36]],
  v3: [["On",0],["a",0.18],["Mac,",0.34],["open",1.06],["the",1.34],["download",1.54],["and",1.86],["drag",2.46],["VS",2.84],["Code",3.24],["into",3.54],["your",3.96],["applications",4.14],["folder.",4.64]],
  v4: [["On",0],["Linux,",0.34],["choose",1.34],["the",1.46],[".deb",1.74],["package",2.42],["for",3],["Ubuntu",3.26],["or",3.62],["Debian,",3.98],["or",4.88],["the",5.16],[".rpm",5.3],["package",5.96],["for",6.36],["Fedora.",6.56]],
  v5: [["Don't",0],["use",0.4],["the",0.6],["snap",0.82],["version",1.12],["though,",1.56],["because",2.22],["it",2.5],["can't",2.62],["open",3.1],["the",3.32],["installer",3.48],["window",3.94],["that",4.3],["you'll",4.58],["need",4.82],["later",4.98],["on.",5.32]],
  v6: [["Once",0],["it's",0.26],["installed,",0.52],["open",1.32],["VS",1.52],["Code",1.8],["and",2.12],["then",2.66],["open",2.78],["an",3.06],["empty",3.22],["folder",3.5],["for",3.9],["your",4.08],["projects.",4.26],["Mine",5.3],["is",5.48],["called",5.7],["ESP32.",5.98]],
  e1: [["Step",0],["2",0.28],["is",0.62],["the",0.94],["ESP",1.1],["-IDF",1.64],["extension.",2.44],["To",3.56],["find",3.66],["it,",3.92],["press",4.3],["Ctrl",4.46],["-Shift",4.84],["-X,",5.18],["which",5.94],["opens",6.28],["the",6.68],["extensions",6.86],["view.",7.32]],
  e2: [["Then",0],["search",0.26],["for",0.54],["ESP",0.74],["-IDF.",1.2]],
  e3: [["Pick",0],["the",0.22],["extension",0.42],["that's",0.82],["published",1.16],["by",1.5],["Espressif",1.82],["Systems.",2.78]],
  e4: [["Then",0],["click",0.24],["install.",0.54]],
  e5a: [["Because",0],["this",0.32],["is",0.66],["your",0.92],["first",1.06],["extension",1.4],["from",1.94],["Espressif,",2.24],["VS",3.36],["Code",3.6],["asks",3.84],["whether",4.36],["you",4.78],["trust",4.94],["the",5.22],["publisher.",5.44]],
  e5b: [["Click",0],["Trust",0.28],["Publisher",0.58],["and",1.1],["install.",1.7]],
  e6: [["When",0],["the",0.24],["install",0.38],["finishes,",0.74],["the",1.8],["Espressif",1.82],["icon",2.4],["appears",2.68],["in",3.06],["the",3.24],["bar",3.38],["on",3.52],["the",3.7],["left.",3.82]],
  p1: [["Step",0],["3",0.1],["is",0.36],["a",0.68],["set",0.82],["of",1.02],["tools",1.2],["that",1.52],["ESP",1.78],["-IDF",2.32],["needs",3],["and",3.38],["they're",3.9],["listed",4.06],["on",4.28],["this",4.6],["page.",4.76]],
  p2: [["If",0],["you're",0.2],["on",0.38],["Windows",0.52],["you",0.84],["can",1.36],["skip",1.52],["this",1.76],["step",2],["because",2.36],["the",2.94],["installer",3.12],["adds",3.5],["anything",3.86],["that's",4.34],["missing.",4.72]],
  p3: [["On",0],["a",0.26],["Mac,",0.42],["first",1],["install",1.16],["Homebrew",1.56],["from",2.06],["brew",2.3],[".sh",2.6],["and",3.24],["then",3.82],["run",3.98],["this",4.24],["one",4.44],["command.",4.72]],
  p4: [["On",0],["Ubuntu",0.26],["or",0.7],["Debian",1.12],["this",1.52],["command",1.92],["installs",2.28],["everything",2.76],["you",3.24],["need.",3.44]],
  p5: [["On",0],["other",0.16],["Linux",0.38],["systems,",0.62],["install",1.44],["the",1.82],["packages",2.02],["that",2.48],["are",2.78],["listed",2.9],["here.",3.16]],
  p6: [["This",0],["machine",0.28],["already",0.68],["has",1.16],["them,",1.48],["so",2.18],["let's",2.3],["move",2.58],["on.",2.72]],
  s1a: [["Step",0],["4",0.28],["is",0.6],["the",0.76],["big",0.88],["one,",1.02],["installing",1.62],["ESP",1.94],["-IDF",2.68],["itself.",3.38]],
  s1b: [["Press",0],["Ctrl",0.26],["-Shift",0.68],["-P",1.04],["to",1.38],["open",1.62],["the",1.96],["command",2.12],["palette.",2.42]],
  s1c: [["Then",0],["run",0.22],["the",0.42],["command",0.56],["ESP",1.04],["-IDF,",1.94],["open",3.36],["ESP",3.6],["-IDF",4.14],["installation",4.94],["manager.",5.54]],
  s2a: [["Because",0],["the",0.28],["folder",0.52],["is",0.82],["still",1.04],["empty,",1.22],["VS",2.2],["Code",2.36],["asks",2.62],["whether",3.14],["it",3.44],["should",3.64],["turn",3.78],["the",4.02],["extension",4.16],["on",4.56],["anyway.",4.82]],
  s2b: [["Click",0],["Activate",0.28],["anyway.",0.86]],
  s3a: [["The",0],["extension",0.18],["takes",0.6],["a",0.9],["moment",1.06],["to",1.22],["start",1.4],["and",1.76],["it",2.22],["opens",2.36],["its",2.64],["own",2.86],["guide.",3.04]],
  s3b: [["Now",0],["that",0.22],["it's",0.38],["running,",0.6],["run",1.2],["the",1.28],["same",1.44],["command",1.68],["again.",2.08]],
  s4a: [["This",0],["time",0.2],["it",0.42],["asks",0.54],["where",0.7],["to",0.94],["download",1.1],["the",1.38],["installer",1.58],["from.",1.94]],
  s4b: [["Pick",0],["GitHub,",0.28],["unless",1.22],["you're",1.44],["in",1.62],["China,",1.74],["where",2.44],["the",2.6],["expressive",2.74],["mirror",3.2],["is",3.66],["faster.",3.94]],
  s5a: [["A",0],["moment",0.18],["later",0.42],["the",0.84],["ESP",1.16],["-IDF",1.68],["installation",2.36],["manager",2.94],["opens.",3.36]],
  s5b: [["In",0],["the",0.2],["installer,",0.32],["click",1.2],["Start",1.42],["installation.",1.96]],
  s6: [["Then",0],["click",0.24],["Start",0.52],["Easy",0.9],["Installation.",1.28]],
  s6b: [["Before",0],["it",0.34],["begins,",0.56],["the",1.46],["installer",1.52],["checks",1.9],["that",2.24],["your",2.48],["system",2.6],["has",2.9],["everything",3.16],["it",3.58],["needs.",3.76]],
  s7: [["Leave",0],["the",0.26],["version",0.46],["set",0.72],["to",1.12],["the",1.28],["newest",1.38],["one,",1.58],["which",2.22],["is",2.24],["version",2.42],["6",2.72],[".1.",3.08],["This",4.32],["course",4.58],["needs",4.92],["version",5.22],["6",5.66],["or",6.12],["later.",6.38]],
  s8: [["ESP",0],["-IDF",0.62],["goes",1.4],["into",1.64],["a",1.86],["folder",2.04],["inside",2.32],["your",2.76],["home",2.98],["folder",3.22],["and",3.6],["the",4.1],["install",4.2],["takes",4.54],["10",4.88],["to",5.16],["45",5.3],["minutes.",5.78]],
  s9: [["When",0],["you're",0.18],["ready,",0.38],["click",0.82],["Start",1.1],["Installation.",1.4]],
  s10a: [["The",0],["installer",0.2],["downloads",0.62],["about",1.08],["2",1.34],[".35",1.58],["gigabytes",2.34],["and",2.98],["then",3.22],["unpacks",3.36],["it.",3.9]],
  s10b: [["On",0],["Windows,",0.2],["if",1.14],["it",1.24],["asks",1.36],["to",1.52],["install",1.7],["Git",2.06],["or",2.42],["Python,",2.64],["say",3.4],["yes.",3.54]],
  s11: [["When",0],["you",0.2],["see",0.32],["installation",0.52],["complete,",1.08],["you",2.1],["can",2.16],["close",2.38],["the",2.72],["installer.",2.88]],
  c1a: [["Step",0],["five",0.28],["is",0.7],["to",0.9],["tell",1.06],["VS",1.26],["Code",1.62],["which",1.98],["ESP",2.36],["-IDF",3.18],["to",4.02],["use.",4.3]],
  c1b: [["Open",0],["the",0.4],["command",0.6],["palette",0.84],["again",1.14],["and",1.6],["run",2.1],["the",2.3],["command",2.44],["ESP",2.94],["-IDF",3.8],["SELECT",4.84],["CURRENT",5.26],["ESP",5.72],["-IDF",6.18],["VERSION",6.82]],
  c2: [["Pick",0],["version",0.26],["6",0.66],[".1",0.96],["from",1.62],["the",1.86],["list.",2.02]],
  c3: [["The",0],["status",0.3],["bar",0.56],["now",0.84],["shows",1.06],["ESP",1.42],["-ID",2.04],["F",2.46],["version",2.92],["6",3.28],[".1,",3.68],["so",4.58],["VS",4.7],["Code",4.98],["knows",5.24],["which",5.5],["version",5.74],["to",6.06],["use.",6.26]],
  k1a: [["Step",0],["6",0.3],["is",0.68],["to",0.98],["check",1.16],["that",1.34],["everything",1.54],["works.",1.84]],
  k1b: [["Click",0],["the",0.22],["terminal",0.46],["icon",0.76],["in",1.1],["the",1.28],["status",1.42],["bar,",1.7],["which",2.32],["opens",2.6],["the",3],["ESP",3.18],["-IDF",3.58],["terminal.",4.3]],
  k2: [["In",0],["the",0.2],["terminal,",0.4],["type",0.96],["id",1.24],["f",2],[".py...version",2.36]],
  k3: [["It",0],["prints",0.18],["ESP",0.5],["-IDF",1.08],["version",1.76],["6",2],[".1,",2.3],["which",3.18],["means",3.4],["ESP",3.66],["-IDF",4.12],["is",4.7],["installed",5.14],["and",5.54],["working.",5.76]],
  l1: [["Step",0],["7",0.38],["is",0.78],["one",1.26],["last",1.46],["thing",1.7],["to",1.9],["do",2.06],["before",2.34],["you",2.66],["plug",2.84],["in",3.04],["a",3.18],["board.",3.32]],
  l2: [["On",0],["Linux",0.24],["give",0.54],["yourself",0.84],["access",1.22],["to",1.78],["the",2.12],["USB",2.26],["serial",2.64],["port",3.08],["with",3.44],["this",3.62],["command",3.78],["and",4.12],["then",4.68],["log",4.82],["out",5],["and",5.24],["back",5.42],["in.",5.64]],
  l3: [["On",0],["Windows",0.3],["and",0.66],["on",1],["a",1.14],["Mac,",1.3],["the",1.84],["USB",1.92],["driver",2.24],["usually",2.66],["installs",3.08],["itself,",3.54],["but",4.38],["if",4.52],["your",4.66],["board",4.84],["doesn't",5.08],["show",5.44],["up,",5.66],["get",6.26],["the",6.4],["CP210",6.56],["driver",7.54],["or",8.34],["the",8.86],["FTDI",8.96],["driver",9.66],["from",10.1],["these",10.48],["pages.",10.64]],
  z1: [["That's",0],["it!",0.46],["You",1.08],["now",1.28],["have",1.52],["VS",1.78],["Code,",2.08],["the",2.84],["ESP",2.92],["-IDF",3.42],["extension,",4.2],["and",5.32],["ESP",5.36],["-IDF",5.88],["version",6.9],["6",7.24],[".1",7.54],["ready",8.18],["to",8.72],["go.",8.9],["Next",10.16],["you'll",10.36],["create",10.6],["an",10.82],["empty",11.02],["project",11.28],["that",11.8],["prints",12.22],["Hello",12.56],["World.",13]],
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
export const TAKE_SRC = 'install-esp-idf/take.mp4';
export function ev(id: string): Ev {
  const e = EVENTS.find((x) => x.id === id);
  if (!e) throw new Error(`take.json has no event "${id}" (re-record: npm run install-esp-idf:take)`);
  return e;
}
export const tk = (id: string) => (id === 'BEGIN' ? 0 : id === 'END' ? take.duration - 0.05 : ev(id).t);
export const box = (id: string) => ev(id).box as Box;

// The narration names the version the take installed; fail loudly if a new take differs.
export const IDF = 'v6.1';
if (!ev('version').text?.includes(`ESP-IDF ${IDF}`)) throw new Error(`take installed ${ev('version').text}, VO says ${IDF}`);

// ── beats ──────────────────────────────────────────────────────────────────

/** `lead`: scene-relative time the stretch starts playing (holds its first frame until then). */
type Clip = { from: string; to: string; maxRate?: number; lead?: number };
/** Lead that lands take event `click` (played at 1×) on scene time `word`. */
const land = (word: number, from: string, click: string) => +(word - (tk(click) - tk(from))).toFixed(2);
const BEATS: { id: string; clip: Clip }[] = [
  { id: 'intro', clip: { from: 'BEGIN', to: 'vsc-page' } },
  { id: 'vsc', clip: { from: 'vsc-page', to: 'card-linux' } },
  { id: 'open', clip: { from: 'vscode-window', to: 'ext-open' } },
  { id: 'ext1', clip: { from: 'ext-open', to: 'ext-typing', lead: w('e1', 'press', 0, -0.1) } },
  { id: 'ext2', clip: { from: 'ext-typing', to: 'ext-row', lead: w('e2', 'search', 0, -0.1) } },
  { id: 'ext3', clip: { from: 'ext-row', to: 'ext-install', lead: land(w('e3', 'pick'), 'ext-row', 'row-click') } },
  { id: 'ext4', clip: { from: 'ext-install', to: 'trust', lead: land(w('e4', 'install'), 'ext-install', 'install-click') } },
  { id: 'ext5', clip: { from: 'trust', to: 'trust-click', lead: land(w('e5b', 'install'), 'trust', 'trust-click') } },
  { id: 'ext5b', clip: { from: 'trust-click', to: 'ext-done', maxRate: 4 } },
  { id: 'ext6', clip: { from: 'ext-done', to: 'to-browser' } },
  { id: 'pre1', clip: { from: 'to-browser', to: 'pre-scroll-win' } },
  { id: 'pre2', clip: { from: 'pre-scroll-win', to: 'pre-scroll-mac', lead: w('p2', 'windows', 0, -0.3) } },
  { id: 'pre3', clip: { from: 'pre-scroll-mac', to: 'pre-scroll-linux', lead: w('p3', 'mac', 0, -0.3) } },
  { id: 'pre4', clip: { from: 'pre-scroll-linux', to: 'to-vscode-2', lead: w('p4', 'ubuntu', 0, -0.3) } },
  { id: 'eim1', clip: { from: 'vscode-ready-2', to: 'palette' } },
  { id: 'eim2', clip: { from: 'palette', to: 'palette-typing', lead: w('s1b', 'ctrl', 0, -0.1) } },
  { id: 'eim3', clip: { from: 'palette-typing', to: 'palette-row', lead: w('s1c', 'run', 0, -0.1) } },
  { id: 'eim4', clip: { from: 'palette-row', to: 'activate' } },
  { id: 'eim5', clip: { from: 'activate', to: 'activate-click', lead: land(w('s2b', 'activate'), 'activate', 'activate-click') } },
  { id: 'eim6', clip: { from: 'activate-click', to: 'palette2', maxRate: 12 } },
  { id: 'eim6b', clip: { from: 'palette2', to: 'palette2-row', lead: w('s3b', 'run', 1, -0.1) } },
  { id: 'eim7', clip: { from: 'palette2-row', to: 'mirror' } },
  { id: 'eim7b', clip: { from: 'mirror', to: 'mirror-click', lead: land(w('s4b', 'github'), 'mirror', 'mirror-click') } },
  { id: 'eim8', clip: { from: 'mirror-click', to: 'eim-open', maxRate: 8 } },
  { id: 'eim9', clip: { from: 'eim-open', to: 'eim-easy', lead: land(w('s5b', 'start'), 'eim-open', 'eim-start-click') } },
  { id: 'eim10', clip: { from: 'eim-easy', to: 'eim-easy-click', lead: land(w('s6', 'easy'), 'eim-easy', 'eim-easy-click') } },
  { id: 'eim10b', clip: { from: 'eim-easy-click', to: 'eim-ready', maxRate: 2 } },
  { id: 'eim11', clip: { from: 'eim-ready', to: 'eim-installing', lead: land(w('s9', 'start'), 'eim-ready', 'eim-go-click') } },
  { id: 'eim12', clip: { from: 'eim-installing', to: 'eim-done', maxRate: 120 } },
  { id: 'eim13', clip: { from: 'eim-done', to: 'eim-close' } },
  { id: 'sel1', clip: { from: 'to-vscode-3', to: 'sel-palette-row', lead: land(w('c1b', 'open'), 'to-vscode-3', 'sel-palette') } },
  { id: 'sel2', clip: { from: 'sel-palette-row', to: 'sel-click', lead: land(w('c2', 'pick'), 'sel-palette-row', 'sel-click') } },
  { id: 'sel2b', clip: { from: 'sel-click', to: 'sel-done', maxRate: 2 } },
  { id: 'sel3', clip: { from: 'sel-done', to: 'term-icon' } },
  { id: 'chk1', clip: { from: 'term-icon', to: 'term-click', lead: land(w('k1b', 'icon'), 'term-icon', 'term-click') } },
  { id: 'chk1b', clip: { from: 'term-click', to: 'term-open', maxRate: 3 } },
  { id: 'chk2', clip: { from: 'cmd-start', to: 'cmd-enter', lead: w('k2', 'type', 0, -0.1) } },
  { id: 'chk2b', clip: { from: 'cmd-enter', to: 'version', maxRate: 4 } },
  { id: 'chk3', clip: { from: 'version', to: 'end' } },
  { id: 'serial', clip: { from: 'end', to: 'END' } },
  { id: 'outro', clip: { from: 'END', to: 'END' } },
];
export const TAIL: Record<string, number> = {
  intro: 0.8, vsc: 0.8, open: 0.6, ext1: 0.4, ext2: 0.3, ext3: 0.5, ext4: 0.4, ext5: 0.5, ext6: 0.8,
  pre1: 0.5, pre2: 0.5, pre3: 6.0, pre4: 0.8, eim1: 0.5, eim2: 0.3, eim3: 0.3, eim4: 0.5, eim5: 0.5,
  eim6: 0.4, eim6b: 0.3, eim7: 0.3, eim7b: 0.5, eim8: 0.4, eim9: 0.4, eim10: 0.4, eim10b: 0.3, eim11: 0.4,
  eim12: 0.6, eim13: 0.8, sel1: 0.4, sel2: 0.5, sel3: 0.8, chk1: 0.4, chk2: 0.3, chk3: 1.0, serial: 1.2, outro: 3.0,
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
export const INSTALL_FRAMES = Math.round(SECONDS * FPS);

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
  L('i1', 'intro', 'Before you can program an ESP32, you need three things on your computer: VS Code, the ESP-IDF extension, and ESP-IDF itself.', undefined, 0.8),
  L('i2', 'intro', "I'm using Linux in this video, and whenever Windows or a Mac does something differently, I'll tell you."),
  L('i3', 'intro', "There are seven steps, and we'll go through them one at a time."),

  L('v1', 'vsc', 'Step one is VS Code itself. You can download it from code.visualstudio.com/download.', 'Step one is VS Code itself. You can download it from code dot visual studio dot com, slash download.', 0.4),
  L('v2', 'vsc', "If you're on Windows, run the installer that you downloaded.", undefined, 0.6),
  L('v3', 'vsc', 'On a Mac, open the download, and drag VS Code into your Applications folder.'),
  L('v4', 'vsc', 'On Linux, choose the .deb package for Ubuntu or Debian, or the .rpm package for Fedora.', 'On Linux, choose the dot D E B package for Ubuntu or Debian, or the dot R P M package for Fedora.'),
  L('v5', 'vsc', "Don't use the Snap version, though, because it can't open the installer window that you'll need later on."),
  L('v6', 'open', "Once it's installed, open VS Code, and then open an empty folder for your projects. Mine is called esp32.", "Once it's installed, open VS Code, and then open an empty folder for your projects. Mine is called E S P 32.", 0.5),

  L('e1', 'ext1', 'Step two is the ESP-IDF extension. To find it, press Ctrl+Shift+X, which opens the Extensions view.', 'Step two is the ESP-IDF extension. To find it, press Control Shift X, which opens the Extensions view.', 0.3),
  L('e2', 'ext2', 'Then search for ESP-IDF.', undefined, 0.3),
  L('e3', 'ext3', "Pick the extension that's published by Espressif Systems.", undefined, 0.3),
  L('e4', 'ext4', 'Then click Install.', undefined, 0.3),
  L('e5a', 'ext5', 'Because this is your first extension from Espressif, VS Code asks whether you trust the publisher.', undefined, 0.3),
  L('e5b', 'ext5', 'Click Trust Publisher and Install.'),
  L('e6', 'ext6', 'When the install finishes, the Espressif icon appears in the bar on the left.', undefined, 0.3),

  L('p1', 'pre1', "Step three is a set of tools that ESP-IDF needs, and they're listed on this page.", undefined, 0.4),
  L('p2', 'pre2', "If you're on Windows, you can skip this step, because the installer adds anything that's missing.", undefined, 0.3),
  L('p3', 'pre3', 'On a Mac, first install Homebrew from brew.sh, and then run this one command.', 'On a Mac, first install Homebrew from brew dot S H, and then run this one command.', 0.3),
  L('p4', 'pre4', 'On Ubuntu or Debian, this command installs everything you need.', undefined, 0.3),
  L('p5', 'pre4', 'On other Linux systems, install the packages that are listed here.', undefined, 4.0), // the apt card stays up ≥ 6 s (time to pause)
  L('p6', 'pre4', "This machine already has them, so let's move on."),

  L('s1a', 'eim1', 'Step four is the big one: installing ESP-IDF itself.', undefined, 0.4),
  L('s1b', 'eim2', 'Press Ctrl+Shift+P to open the command palette.', 'Press Control Shift P to open the command palette.', 0.3),
  L('s1c', 'eim3', 'Then run the command ESP-IDF: Open ESP-IDF Installation Manager.', 'Then run the command: ESP-IDF, open ESP-IDF Installation Manager.', 0.3),
  L('s2a', 'eim4', 'Because the folder is still empty, VS Code asks whether it should turn the extension on anyway.', undefined, 0.3),
  L('s2b', 'eim5', 'Click Activate Anyway.', undefined, 0.3),
  L('s3a', 'eim6', 'The extension takes a moment to start, and it opens its own guide.', undefined, 0.3),
  L('s3b', 'eim6b', "Now that it's running, run the same command again.", undefined, 0.3),
  L('s4a', 'eim7', 'This time, it asks where to download the installer from.', undefined, 0.3),
  L('s4b', 'eim7b', "Pick GitHub, unless you're in China, where the Espressif mirror is faster.", undefined, 0.3),
  L('s5a', 'eim8', 'A moment later, the ESP-IDF Installation Manager opens.', undefined, 0.3),
  L('s5b', 'eim9', 'In the installer, click Start Installation.', undefined, 0.3),
  L('s6', 'eim10', 'Then click Start Easy Installation.', undefined, 0.3),
  L('s6b', 'eim10b', 'Before it begins, the installer checks that your system has everything it needs.', undefined, 0.3),
  L('s7', 'eim11', 'Leave the version set to the newest one, which is v6.1. This course needs version 6 or later.', 'Leave the version set to the newest one, which is version six point one. This course needs version six or later.', 0.3),
  L('s8', 'eim11', 'ESP-IDF goes into a folder inside your home folder, and the install takes 10 to 45 minutes.', 'ESP-IDF goes into a folder inside your home folder, and the install takes ten to forty-five minutes.'),
  L('s9', 'eim11', "When you're ready, click Start Installation."),
  L('s10a', 'eim12', 'The installer downloads about 2.35 gigabytes, and then unpacks it.', 'The installer downloads about two point three five gigabytes, and then unpacks it.', 0.3),
  L('s10b', 'eim12', 'On Windows, if it asks to install Git or Python, say yes.'),
  L('s11', 'eim13', 'When you see Installation Complete, you can close the installer.', undefined, 0.4),

  L('c1a', 'sel1', 'Step five is to tell VS Code which ESP-IDF to use.', undefined, 0.4),
  L('c1b', 'sel1', 'Open the command palette again, and run the command ESP-IDF: Select Current ESP-IDF Version.', 'Open the command palette again, and run the command: ESP-IDF, select current ESP-IDF version.'),
  L('c2', 'sel2', 'Pick version 6.1 from the list.', 'Pick version six point one from the list.', 0.3),
  L('c3', 'sel3', 'The status bar now shows ESP-IDF v6.1, so VS Code knows which version to use.', 'The status bar now shows ESP-IDF version six point one, so VS Code knows which version to use.', 0.3),

  L('k1a', 'chk1', 'Step six is to check that everything works.', undefined, 0.4),
  L('k1b', 'chk1', 'Click the terminal icon in the status bar, which opens the ESP-IDF terminal.'),
  L('k2', 'chk2', 'In the terminal, type idf.py --version.', 'In the terminal, type: I D F dot P Y, dash dash version.', 0.3),
  L('k3', 'chk3', 'It prints ESP-IDF v6.1, which means ESP-IDF is installed and working.', 'It prints ESP-IDF version six point one, which means ESP-IDF is installed and working.', 0.3),

  L('l1', 'serial', 'Step seven is one last thing to do before you plug in a board.', undefined, 0.5),
  L('l2', 'serial', 'On Linux, give yourself access to the USB serial port with this command, and then log out and back in.', undefined, 0.5),
  L('l3', 'serial', "On Windows and on a Mac, the USB driver usually installs itself, but if your board doesn't show up, get the CP210x or FTDI driver from these pages.", "On Windows and on a Mac, the USB driver usually installs itself, but if your board doesn't show up, get the C P 2 1 0 x driver, or the F T D I driver, from these pages.", 4.0), // the usermod card stays up ≥ 6 s

  L('z1', 'outro', "That's it. You now have VS Code, the ESP-IDF extension, and ESP-IDF v6.1, ready to go. Next, you'll create an empty project that prints Hello World.", "That's it. You now have VS Code, the ESP-IDF extension, and ESP-IDF version six point one, ready to go. Next, you'll create an empty project that prints Hello World.", 0.5),
];

// ── cues (absolute seconds) ────────────────────────────────────────────────

const A = (scene: SceneId, t: number) => +(sceneStart(scene) + t).toFixed(2);

export const CUE = {
  three: A('intro', w('i1', 'three')),
  threeOut: A('intro', end('i1') + 0.8),
  url: A('vsc', w('v1', 'download')),
  win: A('vsc', w('v2', 'windows')),
  mac: A('vsc', w('v3', 'mac')),
  linux: A('vsc', w('v4', 'linux')),
  snap: A('vsc', w('v5', 'snap')),
  folder: A('open', w('v6', 'mine')),
  extView: A('ext1', w('e1', 'press')),
  extSearch: A('ext2', w('e2', 'search')),
  extRow: A('ext3', w('e3', 'systems')),
  extInstall: A('ext4', w('e4', 'install')),
  trust: A('ext5', w('e5a', 'trust')),
  trustBtn: A('ext5', w('e5b', 'trust')),
  icon: A('ext6', w('e6', 'icon')),
  extDone: whenTake('ext-done'),
  preUrl: A('pre1', w('p1', 'listed')),
  preWin: whenTake('pre-win'),
  preMac: whenTake('pre-mac'),
  brew: A('pre3', w('p3', 'command', 0, -0.4)),
  brewOut: A('pre3', sceneDur('pre3') - 0.2), // pre3's tail keeps it up ≥ 6 s
  preLinux: whenTake('pre-linux'),
  apt: A('pre4', w('p4', 'command', 0, -0.6)),
  aptOut: A('pre4', at('p5') - 0.3),
  linuxList: A('pre4', w('p5', 'packages')),
  vscode2: whenTake('palette'),
  palette: A('eim2', w('s1b', 'ctrl')),
  paletteRow: A('eim3', w('s1c', 'open')),
  activate: whenTake('activate'),
  activateBtn: A('eim5', w('s2b', 'activate')),
  starting: A('eim6', 0.3),
  palette2: A('eim6b', w('s3b', 'run', 1)),
  mirror: whenTake('mirror'),
  mirrorRow: A('eim7b', w('s4b', 'github')),
  eimOpen: whenTake('eim-open'),
  eimStart: A('eim9', w('s5b', 'start')),
  eimEasy: whenTake('eim-easy'),
  eimEasyBtn: A('eim10', w('s6', 'easy')),
  eimReady: whenTake('eim-ready'),
  eimVersion: A('eim11', w('s7', 'newest')),
  eimLocation: A('eim11', w('s8', 'home')),
  eimTime: A('eim11', w('s8', 'takes')),
  eimGo: A('eim11', w('s9', 'start')),
  installing: whenTake('eim-installing'),
  eimDone: whenTake('eim-done'),
  vscode3: whenTake('to-vscode-3'),
  selPalette: A('sel1', w('c1b', 'run')),
  selPick: whenTake('sel-pick'),
  selRow: A('sel2', w('c2', 'pick')),
  selDone: whenTake('sel-done'),
  status: A('sel3', w('c3', 'status')),
  termIcon: A('chk1', w('k1b', 'terminal')),
  termOpen: whenTake('term-open'),
  typed: A('chk2', w('k2', 'type')),
  version: whenTake('version'),
  serial: A('serial', w('l2', 'command', 0, -0.4)),
  serialOut: A('serial', at('l3') - 0.3),
  drivers: A('serial', w('l3', 'board')),
  outro: A('outro', 0.2),
};

/** Step pills: [first beat, label]. Each lasts until the next one starts. */
const STEP_BEATS: [SceneId, string][] = [
  ['vsc', 'Step 1 of 7 · VS Code'],
  ['ext1', 'Step 2 of 7 · The ESP-IDF extension'],
  ['pre1', 'Step 3 of 7 · Prerequisites (Linux, Mac)'],
  ['eim1', 'Step 4 of 7 · Install ESP-IDF'],
  ['sel1', 'Step 5 of 7 · Select the version'],
  ['chk1', 'Step 6 of 7 · Check it works'],
  ['serial', 'Step 7 of 7 · Before you plug in a board'],
];
export const CHAPTERS = STEP_BEATS.map(([b, text], i) => ({
  from: sceneStart(b),
  to: i + 1 < STEP_BEATS.length ? sceneStart(STEP_BEATS[i + 1][0]) : sceneStart('outro'),
  text,
}));

/** SFX, cued from the same values as the visuals they belong to. */
export const SOUND: { t: number; kind: 'tick' | 'thump' | 'blip'; f?: number; amp?: number }[] = [
  ...[CUE.url, CUE.win, CUE.mac, CUE.linux, CUE.extRow, CUE.icon, CUE.preWin, CUE.preMac, CUE.linuxList,
    CUE.activateBtn, CUE.mirrorRow, CUE.eimStart, CUE.eimEasyBtn, CUE.eimVersion, CUE.eimGo, CUE.selRow]
    .map((t) => ({ t, kind: 'tick' as const, f: 3100, amp: 0.05 })),
  ...[CUE.three, CUE.brew, CUE.apt, CUE.serial].map((t) => ({ t, kind: 'tick' as const, f: 2000, amp: 0.09 })),
  { t: CUE.eimDone, kind: 'blip', amp: 0.07 },
  { t: CUE.status, kind: 'thump', amp: 0.2 },
  { t: CUE.version, kind: 'blip', amp: 0.07 },
];
