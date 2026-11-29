/**
 * Logging and esp_err_t — the timeline. Single source of truth for picture AND sound.
 * PURE ESP-IDF: app_main, ESP_LOGx, esp_log_level_set, esp_err_t, esp_err_to_name, ESP_ERROR_CHECK.
 *
 *   problem (printf) → answer (ESP_LOGx, "logging") → the call (ESP_LOGI: tag, text, values; the line)
 *     → levels (E W I D V, default Info) → esp_log_level_set → esp_err_t (if, esp_err_to_name)
 *     → ESP_ERROR_CHECK → three mistakes → payoff
 *
 * Module 2 (Core skills), video 1. Every scene time is SCENE-RELATIVE; the audio script converts
 * with `sceneStart()`. Every cue is `w(line, word)` from the generated block below
 * (`node scripts/vo-plan.ts logging`), so a wording change re-times the picture. Every log line
 * on screen is real QEMU output (./lab, ./FACTS.md "Lab").
 *
 * Import-free on purpose (type-only imports are erased): Node runs it as-is.
 *
 *   node scripts/vo-plan.ts logging   # re-time from the voice
 *   npm run logging:audio             # regenerate soundtrack
 *   npm run logging                   # audio + render
 */
import type { Caption } from '../../components/pwm';

export const FPS = 30;
export const SECTION = '2-core-skills';
/** Position in its module (intro = 0); prefixes the files in out/<section>/. */
export const NUMBER = 1;

// ── generated: VO plan (node scripts/vo-plan.ts logging) — do not edit by hand ──
export const VO_AT: Record<string, number> = {"p1":0.6,"p2":10.9,"p2b":16.6,"p3":27.54,"p4":37.2,"p5":46.04,"p6":52.62,"p7":57.3,"p8":62.7,"a1":0.5,"a2":8.98,"a3":19.04,"a4":22.54,"a5":28.04,"a6":38.9,"c1":0.5,"c1b":7.86,"c2":19.7,"e1":28.26,"e2":35.44,"e3":44.82,"e3b":52.62,"e4":60.7,"e4b":68.38,"e5":73.88,"e6":81.08,"e7":92.28,"l1":0.5,"l2":6,"l3":11.66,"l4":18.92,"l5":24.24,"l5b":29.98,"l6":37.16,"l7":42.26,"s1":0.5,"s2":9.4,"s3":15.42,"s4":24.6,"s5":30.76,"r1":0.5,"r2":11.76,"r2b":19.84,"r3":30.88,"r4":42.36,"r5":47.72,"r6":56.46,"k1":0.5,"k2":13.28,"k3":21.02,"k4":24.88,"k5":34.14,"m1":0.5,"m2":10.18,"m3":15.62,"m4":22.4,"m5":31.8,"m6":40.52,"m7":49.82,"x1":0.5,"x2":9.48};
export const SCENE_DUR: Record<string, number> = {"problem":70.04,"answer":48.12,"call":98.46,"levels":51.42,"levelset":40.42,"errt":65.76,"check":41.42,"mistakes":59.74,"payoff":17.46};
export const VO_WORDS: Record<string, [string, number][]> = {
  p1: [["Let's",0],["say",0.34],["you",0.46],["want",0.6],["the",0.8],["button",0.96],["and",1.3],["LED",1.7],["from",2.16],["basic",2.62],["GPIO",3.16],["to",4.04],["tell",5],["you",5.2],["what's",5.36],["going",5.62],["on,",5.82],["each",6.28],["press,",6.5],["how",7.2],["long",7.38],["it",7.58],["lasted",7.7],["and",8.08],["what",8.48],["the",8.66],["LED",8.82],["did.",9.16]],
  p2: [["The",0],["obvious",0.16],["first",0.46],["try",0.78],["is",1.08],["print",1.34],["F,",1.6],["which",2.32],["you",2.54],["used",2.68],["in",3],["your",3.14],["first",3.32],["project",3.54],["to",3.98],["print",4.3],["Hello",4.54],["World.",4.84]],
  p2b: [["Print",0],["F",0.3],["can",0.74],["fill",1.14],["in",1.42],["numbers",1.64],["too.",1.94],["Each",3.12],["percent",3.34],["D",3.72],["in",4.12],["the",4.34],["text",4.52],["is",4.74],["a",4.94],["placeholder.",5.12],["Print",6.06],["F",6.2],["swaps",6.54],["it",6.92],["for",7.12],["the",7.3],["next",7.5],["value",7.7],["after",8.08],["the",8.64],["text",8.88],["as",9.18],["a",9.54],["whole",9.68],["number.",9.82]],
  p3: [["Flash",0],["it,",0.22],["press",0.86],["the",1.02],["button",1.2],["a",1.4],["few",1.54],["times,",1.68],["and",2.36],["every",2.48],["press",2.7],["shows",3.04],["up",3.38],["in",3.58],["the",3.7],["monitor,",3.82],["where",4.56],["you",4.78],["see",4.92],["what",5.18],["the",5.44],["board",5.62],["prints.",5.82],["So",6.7],["the",6.8],["first",6.94],["part",7.18],["works,",7.46],["it",8.36],["prints.",8.4]],
  p4: [["But",0],["look",0.18],["at",0.32],["the",0.46],["line",0.58],["above",0.74],["yours",0.98],["which",1.34],["ESPIDF",1.66],["printed",3.06],["itself.",3.38],["It",4.36],["starts",4.48],["with",4.88],["a",5.08],["letter,",5.2],["a",5.58],["time,",5.66],["and",6.1],["a",6.22],["name.",6.34],["Your",7.02],["lines",7.18],["have",7.46],["none",7.66],["of",7.9],["that.",8.06]],
  p5: [["With",0],["no",0.2],["level",0.46],["which",0.82],["says",1.08],["how",1.36],["serious",1.56],["a",1.98],["line",2.2],["is,",2.38],["the",2.98],["press",3.06],["that",3.26],["was",3.44],["too",3.64],["short",3.9],["looks",4.32],["just",4.8],["like",5.08],["the",5.32],["normal",5.48],["ones.",5.72]],
  p6: [["With",0],["no",0.22],["name,",0.46],["you",1.3],["can't",1.44],["tell",1.82],["which",1.98],["part",2.22],["of",2.48],["a",2.62],["bigger",2.74],["program",2.94],["printed",3.42],["a",3.76],["line.",3.96]],
  p7: [["And",0],["you",0.2],["can't",0.3],["turn",0.62],["them",0.76],["down.",0.9],["To",1.46],["quiet",1.54],["these",1.78],["lines,",1.98],["you'd",2.92],["have",3.06],["to",3.18],["delete",3.38],["them",3.64],["from",3.84],["your",4.06],["code.",4.22]],
  p8: [["So,",0],["how",0.86],["do",0.96],["you",1.08],["print",1.18],["messages",1.46],["that",1.9],["say",2.18],["how",2.46],["serious",2.68],["they",3.14],["are",3.38],["and",3.58],["where",4.18],["they",4.44],["came",4.6],["from?",4.84]],
  a1: [["You",0],["swap",0.18],["printf",0.46],["for",1.06],["esp",1.58],["-log",2.02],["-i,",2.3],["the",3.06],["esp",3.16],["-idf",3.66],["call",4.28],["for",4.56],["an",4.82],["info",4.94],["message,",5.16],["and",6.02],["esp",6.1],["-log",6.58],["-w",6.86],["for",7.1],["the",7.44],["warning.",7.58]],
  a2: [["Same",0],["program,",0.3],["same",1.1],["presses.",1.3],["Now",2.2],["every",2.32],["line",2.7],["starts",3.02],["with",3.42],["a",3.62],["level",3.8],["letter,",3.98],["a",4.66],["time",4.8],["and",5.14],["a",5.6],["tag",5.82],["button",6.08],["which",6.78],["names",7.28],["the",7.7],["part",7.98],["of",8.22],["the",8.38],["program",8.54],["that",8.92],["wrote",9.12],["it.",9.34]],
  a3: [["The",0],["warning",0.22],["stands",0.46],["out",0.9],["in",1.14],["yellow",1.3],["and",1.58],["the",1.92],["normal",2.06],["lines",2.26],["are",2.58],["green.",2.74]],
  a4: [["And",0],["one",0.22],["more",0.42],["call",0.62],["can",0.96],["turn",1.18],["a",1.38],["tag's",1.56],["messages",1.94],["down,",2.26],["without",3.1],["deleting",3.44],["a",3.86],["single",4.08],["line.",4.36]],
  a5: [["There's",0],["one",0.3],["catch",0.44],["though.",0.76],["The",1.42],["cable",1.52],["to",1.8],["the",2],["monitor",2.14],["only",2.42],["carries",2.8],["about",3.24],["11",3.64],[",000",4.08],["characters",4.64],["a",5.1],["second,",5.4],["so",6.14],["a",6.48],["program",6.78],["that",7.14],["logs",7.4],["too",7.72],["much",8],["drowns",8.32],["its",9.1],["own",9.22],["messages.",9.5]],
  a6: [["Writing",0],["messages",0.3],["like",0.8],["these",1.06],["is",1.3],["called",1.46],["logging.",1.76],["Your",2.56],["program",2.7],["writes",3.06],["short",3.38],["messages",3.74],["about",4.2],["what",4.54],["it's",4.78],["doing,",5.04],["and",5.5],["you",5.74],["read",5.86],["them",6.06],["in",6.24],["the",6.36],["monitor.",6.48]],
  c1: [["Here's",0],["the",0.3],["whole",0.4],["program.",0.56],["It's",1.4],["the",1.72],["button",1.84],["and",2.1],["LED",2.42],["from",2.84],["basic",3.32],["GPIO",3.82],["with",4.54],["three",5.42],["logging",5.74],["calls",6.06],["in",6.42],["it.",6.58]],
  c1b: [["The",0],["variable",0.18],["held",0.52],["counts",0.82],["how",1.26],["long",1.76],["the",2.04],["button",2.2],["is",2.38],["down,",2.56],["10",3.46],["milliseconds",3.64],["for",4.06],["every",4.34],["pass",4.58],["of",4.92],["the",5.08],["loop.",5.24],["When",5.98],["you",6.12],["let",6.28],["go,",6.44],["a",7.12],["press",7.26],["under",7.46],["50",7.8],["milliseconds",8.16],["is",8.54],["ignored",8.8],["and",9.18],["a",9.68],["longer",9.84],["one",10.12],["switches",10.42],["the",10.7],["LED.",10.92]],
  c2: [["At",0],["the",0.18],["top",0.32],["there",0.56],["is",0.78],["a",0.88],["new",1.06],["include,",1.24],["esp",2.22],["-log",2.64],[".h,",2.94],["which",3.84],["brings",4.04],["in",4.32],["the",4.5],["calls",4.62],["for",4.88],["logging,",5.06],["and",5.7],["a",5.88],["new",6.04],["line",6.26],["that",6.54],["names",6.72],["the",7.14],["tag.",7.32]],
  e1: [["ESP",0],["log",0.46],["i",0.8],["takes",1.34],["three",1.66],["things,",2.06],["the",2.72],["tag,",2.8],["then",3.6],["the",3.72],["text,",3.9],["then",4.5],["the",4.72],["values",4.9],["that",5.16],["go",5.46],["into",5.62],["the",5.8],["text.",5.96]],
  e2: [["The",0],["tag",0.2],["is",0.52],["a",0.74],["name",1],["for",1.2],["this",1.46],["file's",1.62],["messages.",2.1],["Here,",3.16],["tag",3.68],["holds",3.86],["the",4.22],["word",4.44],["button",4.66],["in",5.18],["double",5.68],["quotes.",5.9],["A",6.7],["piece",6.84],["of",6.96],["text",7.16],["like",7.46],["that",7.7],["is",7.92],["called",8.08],["a",8.4],["string.",8.62]],
  e3: [["The",0],["words",0.18],["in",0.44],["front",0.6],["of",0.74],["tag",0.96],["are",1.18],["how",1.38],["C",1.62],["writes",2.02],["a",2.58],["fixed",2.8],["piece",3.06],["of",3.36],["text.",3.6],["For",4.5],["now,",4.62],["copy",5.24],["that",5.42],["line",5.6],["exactly",5.88],["as",6.52],["it",6.78],["is.",6.9]],
  e3b: [["ESB",0.12],["-IDF's",0.64],["own",1.16],["parts",1.26],["have",1.68],["tags",1.86],["of",2.2],["their",2.36],["own",2.46],["like",2.7],["Main",2.98],["Task",3.24],["and",3.62],["GPIO,",4.16],["so",5.28],["every",5.52],["line",5.76],["says",6.02],["who",6.34],["wrote",6.76],["it.",6.96]],
  e4: [["The",0],["text",0.2],["works",0.48],["just",0.74],["like",1.02],["print",1.24],["F's.",1.48],["Each",2.36],["percent",2.56],["D",3.06],["is",3.54],["replaced",3.94],["by",4.3],["the",4.52],["next",4.68],["value,",4.9],["first",5.56],["held,",5.84],["then",6.58],["LED.",6.7]],
  e4b: [["For",0],["a",0.22],["value",0.42],["that",0.62],["is",0.82],["itself",1.06],["text,",1.52],["there's",2.44],["%s,",2.66],["which",3.84],["you'll",3.98],["need",4.2],["in",4.42],["a",4.56],["moment.",4.66]],
  e5: [["And",0],["unlike",0.2],["printf,",0.42],["you",1.34],["don't",1.46],["end",1.78],["the",1.98],["text",2.14],["with",2.42],["backslash",2.66],["n.",3.26],["ESP",4.14],["log",4.48],["i",4.84],["ends",5.08],["the",5.38],["line",5.56],["for",5.8],["you.",6.06]],
  e6: [["Here's",0],["what",0.3],["comes",0.38],["out.",0.6],["First",1.42],["comes",1.62],["the",1.92],["level",2.14],["letter,",2.28],["I,",2.96],["for",3.42],["info,",3.56],["then,",4.56],["in",4.96],["brackets,",5.04],["the",5.82],["time",5.88],["in",6.24],["milliseconds",6.52],["since",7],["the",7.4],["board",7.6],["started,",7.76],["then",8.8],["the",8.98],["tag,",9.16],["and",9.82],["then",10],["your",10.14],["message.",10.3]],
  e7: [["In",0],["the",0.2],["monitor,",0.32],["info",0.9],["lines",1.16],["are",1.48],["green,",1.64],["warnings",2.26],["are",2.5],["yellow,",2.68],["and",3.14],["errors",3.26],["are",3.66],["red.",3.94]],
  l1: [["There",0],["are",0.18],["five",0.36],["logging",0.68],["calls,",0.96],["one",1.64],["for",1.76],["each",1.92],["level,",2.06],["and",2.7],["the",2.92],["level",3.04],["says",3.2],["how",3.5],["serious",3.7],["a",4.16],["message",4.36],["is.",4.56]],
  l2: [["ESB",0.12],["log",0.6],["E",0.76],["is",1.1],["for",1.26],["errors.",1.44],["Something",2.22],["fails",2.42],["and",2.86],["that",3.34],["part",3.48],["of",3.72],["the",3.86],["program",3.98],["can't",4.3],["carry",4.74],["on.",4.9]],
  l3: [["ESB",0.1],["loved",0.58],["Ws",0.74],["for",1.26],["warnings,",1.42],["something",2.3],["unexpected",2.48],["happened,",3.02],["but",3.7],["the",3.92],["program",4.06],["coped,",4.4],["like",5.22],["the",5.34],["press",5.5],["that",5.74],["was",5.98],["too",6.24],["short.",6.46]],
  l4: [["ESP",0],["log",0.46],["I",0.74],["is",1.12],["for",1.36],["info,",1.58],["the",2.24],["normal",2.34],["events,",2.58],["like",3.34],["a",3.5],["press",3.68],["that",3.88],["switched",4.08],["the",4.34],["LED.",4.54]],
  l5: [["esblobd",0.5],["is",0.96],["for",1.12],["debug,",1.32],["detail",2.14],["you",2.4],["only",2.6],["want",2.78],["while",3.02],["you",3.2],["hunt",3.32],["down",3.6],["a",3.82],["problem",3.96],["like",4.24],["the",4.66],["buttons",4.82],["level.",5.08]],
  l5b: [["An",0],["ESP,",0.28],["LOBV,",1.4],["verbose",2.26],["is",2.76],["for",3.22],["every",3.42],["last",3.68],["detail,",4.02],["like",4.54],["each",5.04],["pass",5.3],["of",5.72],["the",5.98],["loop.",6.12]],
  l6: [["Hear",0],["all",0.2],["five",0.56],["in",0.92],["a",1.06],["row,",1.2],["flash",1.84],["it,",2.14],["and",2.74],["only",2.86],["three",3.08],["lines",3.4],["come",3.8],["out.",4.04]],
  l7: [["That's",0],["because",0.3],["the",0.5],["default",0.76],["level",1.1],["is",1.44],["info.",1.8],["Info",2.86],["warnings",3.16],["and",3.6],["errors",3.84],["print,",4.14],["but",4.96],["debug",5.04],["and",5.5],["verbose",5.78],["lines",6.24],["don't.",6.54]],
  s1: [["To",0],["change",0.2],["a",0.52],["tag's",0.7],["level",1.04],["while",1.24],["the",1.56],["program",1.76],["runs",2],["you",2.38],["call",2.78],["ESPLogLevelSet",3],["with",4.38],["the",4.88],["tag",5.12],["and",5.36],["the",5.82],["most",5.94],["detailed",6.14],["level",6.56],["you",6.88],["still",7.1],["want",7.38],["to",7.58],["see.",7.74]],
  s2: [["Set",0],["button",0.26],["to",0.6],["warning",0.88],["and",1.14],["its",1.58],["info",1.76],["line",2.06],["is",2.3],["gone.",2.5],["The",3.38],["error",3.52],["and",3.72],["the",4.3],["warning",4.48],["still",4.72],["print.",5.1]],
  s3: [["That's",0],["how",0.36],["you",0.5],["quiet",0.76],["a",1.18],["part",1.68],["of",1.96],["the",2.12],["program",2.26],["that",2.58],["says",2.84],["too",3.06],["much.",3.36],["An",4.34],["asterisk",4.46],["in",5.06],["place",5.5],["of",5.78],["the",5.94],["tag",6.1],["sets",6.42],["every",6.9],["tag",7.3],["at",7.72],["once.",7.96]],
  s4: [["but",0],["it",0.2],["can't",0.32],["go",0.68],["above",0.8],["what",1.12],["was",1.34],["built",1.56],["in.",1.84],["Set",2.42],["button",2.76],["to",3.02],["verbose,",3.24],["and",3.96],["you",4.16],["still",4.26],["get",4.46],["just",4.64],["three",4.88],["lines.",5.14]],
  s5: [["Debug",0],["and",0.42],["verbose",0.82],["lines",1.22],["are",1.52],["left",1.74],["out",2.02],["of",2.34],["the",2.5],["program",2.64],["when",2.94],["it's",3.14],["built,",3.38],["unless",3.88],["you",4.24],["change",4.48],["a",4.84],["setting",5.04],["in",5.28],["menu",5.56],["config,",5.8],["the",6.58],["menu",6.7],["of",6.86],["project",7.08],["settings.",7.32]],
  r1: [["Now",0],["for",0.24],["the",0.46],["second",0.56],["half,",0.8],["errors.",1.46],["Most",2.46],["ESP",2.74],["-IDF",3.48],["calls",4.44],["hand",4.76],["back",5.16],["a",5.4],["result",5.56],["when",5.86],["they're",6.14],["done",6.38],["and",6.58],["its",7.1],["type",7.28],["is",7.58],["ESP",7.74],["error",8.42],["T,",8.76],["which",9.44],["is",9.68],["just",9.8],["a",10],["whole",10.14],["number.",10.32]],
  r2: [["ESPOK,",0.88],["which",1.48],["is",1.6],["zero,",1.76],["means",2.56],["nothing",2.66],["went",2.98],["wrong.",3.2],["Any",4],["other",4.2],["value",4.44],["is",4.82],["an",5.04],["error",5.26],["code",5.48],["and",5.86],["each",6.32],["code",6.58],["has",6.92],["a",7.16],["name.",7.34]],
  r2b: [["In",0],["the",0.2],["GPIO",0.34],["output",0.9],["video",1.48],["GPIO",1.98],["set",2.84],["direction",3.5],["on",3.98],["pin",4.52],["34",4.84],["handed",5.42],["back",5.86],["ESP",6.24],["error,",6.86],["invalid",7.52],["ARG,",7.84],["which",8.54],["means",8.82],["an",9.1],["argument",9.28],["was",9.66],["wrong.",9.9]],
  r3: [["To",0],["act",0.2],["on",0.44],["the",0.58],["result,",0.68],["keep",1.18],["it",1.28],["in",1.42],["a",1.54],["variable",1.7],["and",2.04],["check",2.52],["it",2.8],["with",3],["if",3.2],["if",3.56],["it",4.16],["isn't",4.28],["ESP.",4.66],["Okay,",6.28],["log",7.2],["an",7.36],["error",7.56],["and",7.76],["return,",8.26],["which",9.12],["leaves",9.2],["AppMain",9.64],["early.",10.28]],
  r4: [["Print",0],["the",0.2],["code",0.38],["with",0.62],["%d",0.82],["and",1.56],["you",2.08],["get",2.22],["258,",2.42],["which",3.76],["doesn't",3.88],["tell",4.16],["you",4.3],["much.",4.46]],
  r5: [["ESP",0],["error",0.46],["to",0.74],["name",0.96],["turns",1.12],["the",1.46],["code",1.64],["into",1.86],["its",2.06],["name",2.26],["as",2.56],["text",3.06],["so",3.38],["you",3.74],["print",3.84],["it",4.08],["with",4.24],["percent",4.36],["s.",4.66],["Now",5.62],["the",5.84],["log",5.98],["says",6.26],["ESP",6.54],["error",7.1],["in",7.44],["valid",7.72],["arg.",7.98]],
  r6: [["And",0],["the",0.22],["line",0.4],["above",0.56],["it",0.82],["comes",1],["from",1.3],["the",1.56],["GPIO",1.74],["driver,",2.34],["under",3.38],["its",3.74],["own",3.94],["tag",4.2],["GPIO,",4.58],["saying",5.92],["what",6.1],["was",6.34],["wrong",6.54],["with",6.76],["the",6.96],["pin.",7.12]],
  k1: [["When",0],["a",0.5],["call",0.64],["should",0.78],["never",0.96],["fail,",1.16],["there",1.88],["is",2.1],["a",2.24],["shorter",2.46],["way",3.04],["ESP",3.38],["error",3.96],["check,",4.28],["the",5.02],["wrapper",5.16],["from",5.44],["the",5.96],["GPIO",6.14],["output",6.82],["video.",7.66],["You",8.74],["put",8.88],["it",9.08],["around",9.18],["the",9.42],["call",9.62],["and",9.94],["it",10.42],["checks",10.56],["the",10.84],["result",11.02],["for",11.34],["you.",11.62]],
  k2: [["If",0],["the",0.22],["result",0.38],["isn't",0.7],["ESP",1.26],["OK,",1.78],["it",2.66],["prints",2.88],["the",3.14],["code",3.36],["and",3.64],["its",3.9],["name,",4.08],["the",4.76],["file",4.84],["and",5.18],["the",5.54],["line,",5.7],["and",6.16],["the",6.38],["call",6.52],["that",6.74],["failed.",6.92]],
  k3: [["Then",0],["it",0.22],["stops",0.36],["the",0.68],["program",0.92],["and",1.26],["the",1.82],["chip",2.02],["restarts.",2.22]],
  k4: [["OnlyRep",0],["calls",0.54],["that",0.88],["hand",1.08],["back",1.44],["an",1.76],["ESP",1.96],["error",2.4],["TGPIO,",2.66],["getLevel",4.84],["returns",5.28],["the",5.78],["pins",6],["level",6.26],["instead,",6.52],["and",7.36],["a",7.46],["released",7.6],["button",7.86],["reads",8.18],["1.",8.54]],
  k5: [["ESP",0],["Error",0.48],["Check",0.78],["takes",1.06],["that",1.46],["one",1.64],["for",1.8],["an",1.96],["error",2.14],["and",2.32],["stops",2.82],["the",3.14],["program,",3.36],["even",4.04],["though",4.3],["nothing",4.46],["went",4.78],["wrong.",4.98]],
  m1: [["Here",0],["are",0.18],["three",0.32],["mistakes",0.52],["people",0.96],["make.",1.26],["The",2.02],["first",2.06],["is",2.38],["a",2.74],["placeholder",2.94],["that",3.4],["doesn't",3.7],["match",4.06],["its",4.28],["value.",4.46],["Here",5.3],["percent",5.38],["s",5.94],["for",6.38],["text",6.6],["gets",6.9],["held,",7.42],["which",7.88],["is",8.18],["a",8.28],["whole",8.44],["number.",8.6]],
  m2: [["The",0],["build",0.2],["gives",0.4],["no",0.62],["warning,",0.82],["but",1.66],["at",1.88],["the",1.98],["first",2.08],["press",2.34],["the",2.7],["board",3.14],["crashes",3.38],["and",3.82],["restarts.",4.24]],
  m3: [["So,",0],["check",0.46],["every",0.6],["placeholder",0.88],["against",1.42],["its",1.84],["value,",2.02],["%d",2.84],["for",3.4],["a",3.64],["whole",3.76],["number,",3.96],["%s",4.56],["for",5.2],["text.",5.5]],
  m4: [["The",0],["second",0.22],["is",0.46],["logging",0.66],["inside",0.96],["a",1.32],["fast",1.52],["loop.",1.82],["One",2.74],["info",2.9],["line",3.2],["on",3.48],["every",3.66],["pass",3.88],["makes",4.22],["a",4.52],["hundred",4.66],["lines",4.9],["a",5.22],["second",5.38],["and",5.72],["the",6.22],["press",6.38],["you",6.6],["wanted",6.76],["to",7.02],["see",7.22],["scrolls",7.46],["away",7.9],["in",8.28],["the",8.44],["flood.",8.56]],
  m5: [["So",0],["log",0.22],["the",0.48],["events,",0.68],["like",1.4],["a",1.52],["press,",1.76],["not",2.38],["every",2.6],["pass,",2.9],["or",3.86],["make",4.06],["the",4.24],["detail",4.42],["a",4.82],["debug",5.06],["line,",5.34],["which",6.12],["stays",6.3],["out",6.58],["until",6.88],["you",7.16],["need",7.32],["it.",7.5]],
  m6: [["The",0],["third",0.18],["is",0.48],["ESP",0.72],["error",1.5],["check",1.86],["around",2.24],["a",2.74],["call",2.9],["that",3.16],["fails.",3.34],["When",4.4],["it",4.5],["fails,",4.62],["the",5.24],["board",5.32],["restarts,",5.54],["runs",6.58],["the",6.78],["same",6.98],["line,",7.24],["and",7.94],["fails",8.04],["again.",8.34]],
  m7: [["The",0],["board",0.2],["never",0.5],["gets",0.78],["past",1.06],["it,",1.38],["so",1.7],["keep",1.74],["ESP",2.04],["error",2.64],["check",2.98],["for",3.3],["calls",3.9],["that",4.26],["should",4.44],["never",4.58],["fail,",4.82],["and",5.68],["check",5.74],["the",5.98],["rest",6.16],["with",6.4],["if",6.6],["and",6.9],["log",7.28],["them.",7.52]],
  x1: [["So,",0],["log",0.94],["with",1.06],["a",1.3],["level",1.44],["and",1.64],["a",1.82],["tag,",2.04],["and",2.72],["check",2.78],["what",3],["each",3.14],["call",3.34],["hands",3.66],["back.",4.12],["That's",5.32],["logging",5.64],["and",5.9],["ESP",6.4],["error",7.06],["T.",7.44]],
  x2: [["Next",0],["up,",0.24],["see",0.7],["primer,",0.78],["pointers",1.56],["and",1.86],["structs.",2.34]],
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

export const TAIL: Record<string, number> = { problem: 2.2, answer: 2.4, call: 2.0, levels: 2.2, levelset: 2.0, errt: 2.0, check: 2.0, mistakes: 2.2, payoff: 5.0 };
const dur = (id: string, fallback: number) => SCENE_DUR[id] ?? fallback;
export const SCENES = [
  { id: 'problem', dur: dur('problem', 60) },
  { id: 'answer', dur: dur('answer', 45) },
  { id: 'call', dur: dur('call', 90) },
  { id: 'levels', dur: dur('levels', 50) },
  { id: 'levelset', dur: dur('levelset', 45) },
  { id: 'errt', dur: dur('errt', 60) },
  { id: 'check', dur: dur('check', 45) },
  { id: 'mistakes', dur: dur('mistakes', 70) },
  { id: 'payoff', dur: dur('payoff', 14) },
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
export const LOGGING_FRAMES = Math.round(SECONDS * FPS);

// ── real output (QEMU, lab/logs/*.log; FACTS.md "Lab") ─────────────────────

export const QEMU_LABEL = 'recorded in QEMU (ESP32 emulator)';
export const QEMU_SIM = 'recorded in QEMU (ESP32 emulator) · the presses are simulated';

/** v1.log l.56–61: the first try, printf */
export const LOG_PRINTF = [
  'I (1607) main_task: Calling app_main()',
  'ready: LED on GPIO 2, button on GPIO 18',
  'press of 200 ms: LED 1',
  'press of 150 ms: LED 0',
  'press of 20 ms is too short, ignored',
  'press of 400 ms: LED 1',
];
/** v0.log l.56–61: the program, ESP_LOGx */
export const LOG_RUN = [
  'I (1604) main_task: Calling app_main()',
  'I (1604) button: ready: LED on GPIO 2, button on GPIO 18',
  'I (2804) button: press of 200 ms: LED 1',
  'I (3754) button: press of 150 ms: LED 0',
  'W (4224) button: press of 20 ms is too short, ignored',
  'I (5004) button: press of 400 ms: LED 1',
];
/** the LED after each of LOG_RUN's lines 1…5 (ready, 200 ms → on, 150 ms → off, 20 ms ignored, 400 ms → on) */
export const LED_AFTER = [0, 1, 0, 0, 1];
/** how long each press is held, as drawn on the bench (s): the 20 ms press is a tap */
export const PRESS_HOLD = [0, 0.45, 0.38, 0.08, 0.6];

/** v10.log l.56–60: the five levels, default Info */
export const LOG_LEVELS = ['E (1544) button: LED setup failed', 'W (1544) button: press of 20 ms is too short, ignored', 'I (1544) button: press of 200 ms: LED 1'];
/** v11.log: after esp_log_level_set("button", ESP_LOG_WARN) */
export const LOG_WARN = ['E (1577) button: LED setup failed', 'W (1577) button: press of 20 ms is too short, ignored'];
/** v12.log: after esp_log_level_set("button", ESP_LOG_VERBOSE) */
export const LOG_VERBOSE = ['E (1590) button: LED setup failed', 'W (1590) button: press of 20 ms is too short, ignored', 'I (1590) button: press of 200 ms: LED 1'];

/** v3.log l.57–58: the result printed with %d */
export const LOG_ERR_NUM = ['E (1587) gpio: io_num=34 can only be input', 'E (1587) button: LED setup failed: 258'];
/** v2.log l.57–58: the result printed with esp_err_to_name */
export const LOG_ERR_NAME = ['E (1591) gpio: io_num=34 can only be input', 'E (1591) button: LED setup failed: ESP_ERR_INVALID_ARG'];

/** v4.log l.57–65: ESP_ERROR_CHECK on GPIO 34 (the backtrace line is shortened on screen) */
export const LOG_CHECK = [
  'E (1605) gpio: io_num=34 can only be input',
  'ESP_ERROR_CHECK failed: esp_err_t 0x102 (ESP_ERR_INVALID_ARG) at 0x400d6077',
  'file: "./main/main.c" line 95',
  'func: app_main',
  'expression: gpio_set_direction(LED, GPIO_MODE_OUTPUT)',
  'abort() was called at PC 0x40085c67 on core 0',
  'Backtrace: 0x40085d0d:0x3ffb4730 0x40085cd5:0x3ffb4750 …',
  'Rebooting...',
];
/** v4.log: the restart loop (each boot's app_main line, then the failure again) */
export const LOG_LOOP = [
  'I (1605) main_task: Calling app_main()',
  'ESP_ERROR_CHECK failed: esp_err_t 0x102 (ESP_ERR_INVALID_ARG) at 0x400d6077',
  'Rebooting...',
  'I (7440) main_task: Calling app_main()',
  'ESP_ERROR_CHECK failed: esp_err_t 0x102 (ESP_ERR_INVALID_ARG) at 0x400d6077',
  'Rebooting...',
  'I (3349) main_task: Calling app_main()',
  'ESP_ERROR_CHECK failed: esp_err_t 0x102 (ESP_ERR_INVALID_ARG) at 0x400d6077',
  'Rebooting...',
];
/** v9.log l.57–60: ESP_ERROR_CHECK around gpio_get_level, button released */
export const LOG_INT = ['ESP_ERROR_CHECK failed: esp_err_t 0x1 (ERROR) at 0x400d6092', 'file: "./main/main.c" line 103', 'func: app_main', 'expression: gpio_get_level(BUTTON)', 'Rebooting...'];
/** v7.log l.57–68: "%s" given an int */
export const LOG_CRASH = [
  'I (1600) button: ready: LED on GPIO 2, button on GPIO 18',
  "Guru Meditation Error: Core  0 panic'ed (LoadProhibited). Exception was unhandled.",
  'Core  0 register dump:',
  'PC      : 0x4000c63c  PS      : 0x00060e30  A0      : 0x800d9e08 …',
  'Rebooting...',
];
/** v8.log l.170–185: an info line on every pass; the press line is buried */
export const LOG_FLOOD = [
  'I (2731) button: held: 120 ms',
  'I (2741) button: held: 130 ms',
  'I (2751) button: held: 140 ms',
  'I (2761) button: held: 150 ms',
  'I (2771) button: held: 160 ms',
  'I (2781) button: held: 170 ms',
  'I (2791) button: held: 180 ms',
  'I (2801) button: held: 190 ms',
  'I (2811) button: held: 200 ms',
  'I (2811) button: press of 200 ms: LED 1',
  'I (2821) button: held: 0 ms',
  'I (2831) button: held: 0 ms',
  'I (2841) button: held: 0 ms',
  'I (2851) button: held: 0 ms',
  'I (2861) button: held: 0 ms',
  'I (2871) button: held: 0 ms',
];

// ── code on screen (= lab/main/main.c, variant 0) ──────────────────────────

/** the three lines that print: the first try … */
export const PRINT_LINES = [
  'printf("ready: LED on GPIO %d, button on GPIO %d\\n", LED, BUTTON);',
  'printf("press of %d ms: LED %d\\n", held, led);',
  'printf("press of %d ms is too short, ignored\\n", held);',
];
/** … and the answer */
export const LOG_LINES = [
  'ESP_LOGI(TAG, "ready: LED on GPIO %d, button on GPIO %d", LED, BUTTON);',
  'ESP_LOGI(TAG, "press of %d ms: LED %d", held, led);',
  'ESP_LOGW(TAG, "press of %d ms is too short, ignored", held);',
];

/** the whole program in two columns: the top of main.c, and the loop inside app_main */
export const PROGRAM_TOP = [
  '#include "driver/gpio.h"',
  '#include "esp_log.h"',
  '#include "freertos/FreeRTOS.h"',
  '#include "freertos/task.h"',
  '',
  '#define LED    GPIO_NUM_2',
  '#define BUTTON GPIO_NUM_18',
  '',
  'static const char *TAG = "button";',
  '',
  'void app_main(void)',
  '{',
  '    gpio_reset_pin(LED);',
  '    gpio_set_direction(LED, GPIO_MODE_OUTPUT);',
  '    gpio_reset_pin(BUTTON);',
  '    gpio_set_direction(BUTTON, GPIO_MODE_INPUT);',
  '    gpio_set_pull_mode(BUTTON, GPIO_PULLUP_ONLY);',
  '    ESP_LOGI(TAG, "ready: LED on GPIO %d, button on GPIO %d", LED, BUTTON);',
];
export const PROGRAM_LOOP = [
  '    int held = 0, led = 0;',
  '    while (1) {',
  '        if (gpio_get_level(BUTTON) == 0) {',
  '            held = held + 10;',
  '        } else if (held > 0) {',
  '            if (held < 50) {',
  '                ESP_LOGW(TAG, "press of %d ms is too short, ignored", held);',
  '            } else {',
  '                led = 1 - led;',
  '                gpio_set_level(LED, led);',
  '                ESP_LOGI(TAG, "press of %d ms: LED %d", held, led);',
  '            }',
  '            held = 0;',
  '        }',
  '        vTaskDelay(pdMS_TO_TICKS(10));',
  '    }',
  '}',
];
export const TOP_IDX = { include: 1, tag: 8, ready: 17 };
export const LOOP_IDX = { held: 3, short: 5, warn: 6, info: 10 };

// ── 1. the problem: printf ─────────────────────────────────────────────────

/** paced run: each monitor line `gap` s after the previous (paced to the VO, not real time) */
const run = (start: number, n: number, gap: number) => Array.from({ length: n }, (_, i) => +(start + i * gap).toFixed(2));

const P_RUN = w('p3', 'press', 0, 0.2);
export const PROBLEM = {
  bench: at('p1'),
  each: w('p1', 'each'),
  code: w('p2', 'print'),
  placeholder: w('p2b', 'placeholder'),
  swap: w('p2b', 'swaps'),
  /** monitor: the ESP-IDF line first, then the five printf lines */
  lines: [w('p3', 'Flash'), ...run(P_RUN, 5, 0.75)],
  prints: w('p3', 'prints'),
  above: w('p4', 'above'),
  letter: w('p4', 'letter'),
  time: w('p4', 'time'),
  name: w('p4', 'name'),
  none: w('p4', 'none'),
  noLevel: at('p5'),
  tooShort: w('p5', 'short'),
  noName: at('p6'),
  noDown: at('p7'),
  delete: w('p7', 'delete'),
  question: at('p8'),
  captions: [
    { at: at('p1'), text: 'the want: the board tells you each press, how long it lasted, what the LED did' },
    { at: at('p2'), text: 'first try: printf, from your first project' },
    { at: at('p2b'), text: '%d = a placeholder → replaced by the next value, as a whole number' },
    { at: at('p3'), text: 'it prints ✓' },
    { at: at('p4'), text: "ESP-IDF's own line: a letter, a time, a name · yours: none of that" },
    { at: at('p5'), text: '✗ no level (how serious) → the too-short press looks like the rest' },
    { at: at('p6'), text: '✗ no name → which part of the program printed it?' },
    { at: at('p7'), text: "✗ can't turn them down → you'd have to delete them" },
    { at: at('p8'), text: 'how serious? where from?' },
  ] as Caption[],
};

// ── 2. the answer: ESP_LOGx ────────────────────────────────────────────────

const A_RUN = w('a2', 'presses', 0, 0.3);
export const ANSWER = {
  swap: w('a1', 'ESP'),
  warn: w('a1', 'warning'),
  lines: [w('a2', 'Same'), ...run(A_RUN, 5, 0.6)],
  letter: w('a2', 'letter'),
  time: w('a2', 'time'),
  tag: w('a2', 'tag'),
  names: w('a2', 'names'),
  yellow: w('a3', 'yellow'),
  green: w('a3', 'green'),
  down: w('a4', 'down'),
  catch: w('a5', 'catch'),
  chars: w('a5', '11'),
  drowns: w('a5', 'drowns'),
  name: w('a6', 'logging'),
  def: w('a6', 'short'),
  captions: [
    { at: at('a1'), text: 'printf → ESP_LOGI (info) · ESP_LOGW (warning)' },
    { at: at('a2'), text: 'same program, same presses → a level letter, a time, a tag on every line' },
    { at: at('a3'), text: '✓ the warning stands out (yellow) · info is green' },
    { at: at('a4'), text: "✓ a tag's messages can be turned down, without deleting a line" },
    { at: at('a5'), text: '✗ the catch: ~11 000 characters a second to the monitor → too much logging drowns itself' },
    { at: at('a6'), text: 'logging = your program writes short messages about what it is doing · you read them in the monitor' },
  ] as Caption[],
};

// ── 3. the call: ESP_LOGI(TAG, "…", held, led) ─────────────────────────────

export const CALL = {
  code: 'ESP_LOGI(TAG, "press of %d ms: LED %d", held, led);',
  /** context: the whole program first */
  program: at('c1'),
  logLines: w('c1', 'three'),
  held: w('c1b', 'counts', 0, -0.4),
  ten: w('c1b', '10'),
  ignored: w('c1b', 'ignored'),
  switches: w('c1b', 'switches'),
  include: w('c2', 'include'),
  tagLine: w('c2', 'tag'),
  /** the call line takes over */
  codeIn: at('e1'),
  run: w('e1', 'takes'),
  args: [
    { token: 'TAG', at: w('e1', 'tag'), title: 'tag', value: '"button"', sub: 'which part wrote it' },
    { token: '"press of %d ms: LED %d"', at: w('e1', 'text'), title: 'text', value: 'your message', sub: 'with placeholders' },
    { token: 'held, led', at: w('e1', 'values'), title: 'values', value: 'held, led', sub: 'fill the placeholders' },
  ],
  views: {
    tag: at('e2'),
    text: at('e4'),
    line: at('e6'),
  },
  tag: {
    word: w('e2', 'button'),
    string: w('e2', 'string'),
    front: at('e3'),
    copy: w('e3', 'copy'),
    others: at('e3b'),
  },
  text: {
    first: w('e4', 'held'),
    second: w('e4', 'led'),
    s: w('e4b', 'text'),
    noN: at('e5'),
    ends: w('e5', 'ends'),
  },
  line: {
    letter: w('e6', 'letter'),
    time: w('e6', 'time'),
    tag: w('e6', 'tag'),
    msg: w('e6', 'message'),
    colours: at('e7'),
    green: w('e7', 'green'),
    yellow: w('e7', 'yellow'),
    red: w('e7', 'red'),
  },
  captions: [
    { at: at('c1'), text: 'the button and LED from Basic GPIO, with three logging calls' },
    { at: at('c1b'), text: 'held += 10 ms each pass · on release: < 50 ms → ignored · longer → the LED switches' },
    { at: at('c2'), text: '#include "esp_log.h" brings in the logging calls · one line names the tag' },
    { at: at('e1'), text: 'ESP_LOGI(tag, text, values…)' },
    { at: at('e2'), text: 'tag = a name for this file\'s messages · "button" = a string, a piece of text' },
    { at: at('e3'), text: 'static const char * = how C writes a fixed piece of text · copy the line as it is' },
    { at: at('e3b'), text: "ESP-IDF's own parts have their own tags: main_task, gpio, …" },
    { at: at('e4'), text: 'like printf: each %d → the next value (held, then led)' },
    { at: at('e4b'), text: '%s → a value that is itself text' },
    { at: at('e5'), text: 'no \\n at the end: ESP_LOGI ends the line for you' },
    { at: at('e6'), text: 'level letter · (ms since start) · tag: · your message' },
    { at: at('e7'), text: 'in the monitor: I green · W yellow · E red' },
  ] as Caption[],
};

// ── 4. the five levels ─────────────────────────────────────────────────────

export const LEVELS_CODE = [
  'ESP_LOGE(TAG, "LED setup failed");',
  'ESP_LOGW(TAG, "press of 20 ms is too short, ignored");',
  'ESP_LOGI(TAG, "press of 200 ms: LED 1");',
  'ESP_LOGD(TAG, "button level: 0");',
  'ESP_LOGV(TAG, "loop pass 412");',
];
export const LEVELS = {
  ladder: at('l1'),
  serious: w('l1', 'serious'),
  rows: [at('l2'), at('l3'), at('l4'), at('l5'), at('l5b')],
  run: at('l6'),
  flash: w('l6', 'Flash'),
  three: w('l6', 'three'),
  def: at('l7'),
  info: w('l7', 'info'),
  dont: w('l7', 'debug'),
  captions: [
    { at: at('l1'), text: 'five logging calls, one per level · level = how serious a message is' },
    { at: at('l2'), text: 'E · error: something fails, that part can\'t carry on' },
    { at: at('l3'), text: 'W · warning: unexpected, but the program coped' },
    { at: at('l4'), text: 'I · info: the normal events' },
    { at: at('l5'), text: 'D · debug: detail for hunting down a problem' },
    { at: at('l5b'), text: 'V · verbose: every last detail' },
    { at: at('l6'), text: 'all five in a row → three lines come out' },
    { at: at('l7'), text: 'the default level is Info: E, W, I print · D and V don\'t' },
  ] as Caption[],
};

// ── 5. esp_log_level_set ───────────────────────────────────────────────────

export const LEVELSET = {
  code: 'esp_log_level_set("button", ESP_LOG_WARN);',
  run: w('s1', 'call'),
  args: [
    { token: '"button"', at: w('s1', 'tag'), title: 'tag', value: '"button"', sub: 'whose messages' },
    { token: 'ESP_LOG_WARN', at: w('s1', 'detailed'), title: 'level', value: 'ESP_LOG_WARN', sub: 'the most detail you still see' },
  ],
  views: {
    down: at('s2'),
    star: at('s3'),
    up: at('s4'),
  },
  down: {
    set: w('s2', 'warning'),
    gone: w('s2', 'gone'),
    still: w('s2', 'still'),
  },
  star: {
    quiet: w('s3', 'quiet'),
    star: w('s3', 'asterisk'),
    every: w('s3', 'every'),
  },
  up: {
    verbose: w('s4', 'verbose'),
    three: w('s4', 'three'),
    builtIn: at('s5'),
    menuconfig: w('s5', 'menu'),
  },
  captions: [
    { at: at('s1'), text: 'esp_log_level_set(tag, level) · while the program runs' },
    { at: at('s2'), text: '"button" → ESP_LOG_WARN: its info line is gone · E and W still print' },
    { at: at('s3'), text: 'quiet a chatty part · "*" = every tag at once' },
    { at: at('s4'), text: "it can't go above what was built in: VERBOSE → still three lines" },
    { at: at('s5'), text: 'D and V are left out when the program is built · a menuconfig setting can let them in' },
  ] as Caption[],
};

// ── 6. esp_err_t ───────────────────────────────────────────────────────────

/** the check, as the learner types it; the last line changes on r5 (%d → %s + esp_err_to_name) */
export const ERR_CODE_NUM = [
  'esp_err_t err = gpio_set_direction(LED, GPIO_MODE_OUTPUT);',
  'if (err != ESP_OK) {',
  '    ESP_LOGE(TAG, "LED setup failed: %d", err);',
  '    return;',
  '}',
];
export const ERR_CODE_NAME = [
  'esp_err_t err = gpio_set_direction(LED, GPIO_MODE_OUTPUT);',
  'if (err != ESP_OK) {',
  '    ESP_LOGE(TAG, "LED setup failed: %s", esp_err_to_name(err));',
  '    return;',
  '}',
];
/** esp_err.h: a few named codes */
export const ERR_CODES: { name: string; value: string; means: string }[] = [
  { name: 'ESP_OK', value: '0', means: 'nothing went wrong' },
  { name: 'ESP_FAIL', value: '-1', means: 'it failed (no detail)' },
  { name: 'ESP_ERR_NO_MEM', value: '0x101', means: 'out of memory' },
  { name: 'ESP_ERR_INVALID_ARG', value: '0x102 = 258', means: 'an argument was wrong' },
  { name: 'ESP_ERR_TIMEOUT', value: '0x107', means: 'it took too long' },
];
export const ERRT = {
  views: {
    result: at('r1'),
    check: at('r3'),
  },
  result: {
    call: w('r1', 'calls'),
    type: w('r1', 'type'),
    number: w('r1', 'number'),
    ok: w('r2', 'zero'),
    codes: w('r2', 'error'),
    named: w('r2', 'name'),
    pin34: at('r2b'),
    arg: w('r2b', 'argument'),
  },
  check: {
    variable: w('r3', 'variable'),
    if: w('r3', 'if', 1),
    logErr: w('r3', 'log'),
    ret: w('r3', 'return'),
    num: at('r4'),
    n258: w('r4', '258'),
    toName: at('r5'),
    s: w('r5', 'percent', 0),
    says: w('r5', 'says'),
    gpio: at('r6'),
    tag: w('r6', 'tag'),
  },
  captions: [
    { at: at('r1'), text: 'most ESP-IDF calls hand back a result · type esp_err_t = a whole number' },
    { at: at('r2'), text: 'ESP_OK = 0 → nothing went wrong · anything else = an error code, with a name' },
    { at: at('r2b'), text: 'gpio_set_direction on GPIO 34 → ESP_ERR_INVALID_ARG: an argument was wrong' },
    { at: at('r3'), text: 'keep the result, check it with if · not ESP_OK → log an error, return (leave app_main)' },
    { at: at('r4'), text: '%d → 258: true, but not much help' },
    { at: at('r5'), text: 'esp_err_to_name(err) → the name, as text → %s' },
    { at: at('r6'), text: 'the line above: the GPIO driver, under its own tag, gpio' },
  ] as Caption[],
};

// ── 7. ESP_ERROR_CHECK ─────────────────────────────────────────────────────

export const CHECK = {
  code: 'ESP_ERROR_CHECK(gpio_set_direction(LED, GPIO_MODE_OUTPUT));',
  run: w('k1', 'ESP'),
  args: [{ token: 'gpio_set_direction(LED, GPIO_MODE_OUTPUT)', at: w('k1', 'around'), title: 'the call it wraps', value: 'its result, checked', sub: 'not ESP_OK → print, stop, restart' }],
  views: {
    fail: at('k2'),
    int: at('k4'),
  },
  fail: {
    code: w('k2', 'code'),
    file: w('k2', 'file'),
    call: w('k2', 'call'),
    stops: w('k3', 'stops'),
    restarts: w('k3', 'restarts'),
  },
  int: {
    level: w('k4', 'level'),
    one: w('k4', 'reads'),
    takes: at('k5'),
    stops: w('k5', 'stops'),
    nothing: w('k5', 'nothing'),
  },
  captions: [
    { at: at('k1'), text: 'ESP_ERROR_CHECK(call) — for calls that should never fail: it checks the result for you' },
    { at: at('k2'), text: 'not ESP_OK → it prints: the code + name · file and line · the call' },
    { at: at('k3'), text: '… then it stops the program, and the chip restarts' },
    { at: at('k4'), text: 'only around calls that return esp_err_t · gpio_get_level returns the level: released = 1' },
    { at: at('k5'), text: '1 ≠ ESP_OK → it stops the program, though nothing went wrong' },
  ] as Caption[],
};

// ── 8. three mistakes ──────────────────────────────────────────────────────

export const MISTAKES = {
  views: {
    format: at('m1'),
    flood: at('m4'),
    loop: at('m6'),
  },
  format: {
    s: w('m1', 'for', 0, -0.7),
    held: w('m1', 'held'),
    noWarn: w('m2', 'warning'),
    crash: w('m2', 'crashes'),
    restarts: w('m2', 'restarts'),
    fix: at('m3'),
  },
  flood: {
    line: w('m4', 'info'),
    hundred: w('m4', 'hundred'),
    lost: w('m4', 'scrolls'),
    fix: at('m5'),
    debug: w('m5', 'debug'),
  },
  loop: {
    wrap: w('m6', 'ESP'),
    again: w('m6', 'again'),
    never: at('m7'),
    fix: w('m7', 'keep'),
  },
  captions: [
    { at: at('m1'), text: 'mistake 1: a placeholder that doesn\'t match: %s (text) gets held (a whole number)' },
    { at: at('m2'), text: 'no warning when it builds → at the first press it crashes and restarts' },
    { at: at('m3'), text: '✓ %d for a whole number · %s for text' },
    { at: at('m4'), text: 'mistake 2: an info line on every pass → 100 lines a second → the press scrolls away' },
    { at: at('m5'), text: '✓ log events, not every pass · or make it a debug line' },
    { at: at('m6'), text: 'mistake 3: ESP_ERROR_CHECK around a call that fails → restart → the same line → again' },
    { at: at('m7'), text: '✓ ESP_ERROR_CHECK for calls that should never fail · the rest: check with if, and log' },
  ] as Caption[],
};

// ── 9. payoff ──────────────────────────────────────────────────────────────

const PAY_LINE = w('x1', 'That');
export const PAYOFF = {
  log: w('x1', 'log'),
  check: w('x1', 'check'),
  line: PAY_LINE,
  recap: [
    { at: PAY_LINE + 0.9, k: 'ESP_LOGI(TAG, "…%d…", value);', v: 'a level, a time, a tag, your message' },
    { at: PAY_LINE + 1.25, k: 'E · W · I · D · V', v: 'default Info: D and V stay out' },
    { at: PAY_LINE + 1.6, k: 'esp_log_level_set(tag, level);', v: 'turn a tag down while it runs' },
    { at: PAY_LINE + 1.95, k: 'if (err != ESP_OK) { … }', v: 'esp_err_to_name(err) → the name' },
    { at: PAY_LINE + 2.3, k: 'ESP_ERROR_CHECK(call);', v: 'never fails → else print, stop, restart' },
  ],
  next: w('x2', 'Next'),
};

// ── voiceover ──────────────────────────────────────────────────────────────

/** `text` is the script as written; `say` is what the TTS reads, if different; `pause` the silence before it */
export type VoLine = { id: string; scene: SceneId; at: number; text: string; say?: string; pause?: number };
export const VOICE = 'chatterbox:mair';
const L = (id: string, scene: SceneId, text: string, o: { say?: string; pause?: number } = {}): VoLine => ({ id, scene, at: at(id), text, ...o });

export const VO: VoLine[] = [
  // 1 · problem: the want, and printf
  L('p1', 'problem', "Let's say you want the button and LED from Basic GPIO to tell you what's going on: each press, how long it lasted, and what the LED did.", { say: "Let's say you want the button and LED from Basic G P I O to tell you what's going on: each press, how long it lasted, and what the LED did.", pause: 0.6 }),
  L('p2', 'problem', 'The obvious first try is printf, which you used in your first project to print Hello world.', { say: 'The obvious first try is print F, which you used in your first project to print Hello world.', pause: 0.8 }),
  L('p2b', 'problem', 'printf can fill in numbers, too. Each %d in the text is a placeholder: printf swaps it for the next value after the text, as a whole number.', { say: 'Print F can fill in numbers, too. Each percent D in the text is a placeholder: print F swaps it for the next value after the text, as a whole number.', pause: 0.5 }),
  L('p3', 'problem', 'Flash it, press the button a few times, and every press shows up in the monitor, where you see what the board prints. So the first part works: it prints.', { pause: 0.8 }),
  L('p4', 'problem', 'But look at the line above yours, which ESP-IDF printed itself. It starts with a letter, a time, and a name. Your lines have none of that.', { pause: 0.9 }),
  L('p5', 'problem', 'With no level, which says how serious a line is, the press that was too short looks just like the normal ones.', { pause: 0.6 }),
  L('p6', 'problem', "With no name, you can't tell which part of a bigger program printed a line.", { pause: 0.5 }),
  L('p7', 'problem', "And you can't turn them down. To quiet these lines, you'd have to delete them from your code.", { pause: 0.5 }),
  L('p8', 'problem', 'So how do you print messages that say how serious they are, and where they came from?', { pause: 0.8 }),
  // 2 · answer, on the same picture
  L('a1', 'answer', 'You swap printf for ESP_LOGI, the ESP-IDF call for an info message, and ESP_LOGW for the warning.', { say: 'You swap print F for E S P log I, the ESP-IDF call for an info message, and E S P log W for the warning.' }),
  L('a2', 'answer', 'Same program, same presses. Now every line starts with a level letter, a time, and a tag, button, which names the part of the program that wrote it.', { pause: 0.7 }),
  L('a3', 'answer', 'The warning stands out in yellow, and the normal lines are green.', { pause: 0.5 }),
  L('a4', 'answer', "And one more call can turn a tag's messages down, without deleting a single line.", { pause: 0.5 }),
  L('a5', 'answer', "There's one catch, though: the cable to the monitor only carries about eleven thousand characters a second, so a program that logs too much drowns its own messages.", { pause: 0.8 }),
  L('a6', 'answer', "Writing messages like these is called logging: your program writes short messages about what it's doing, and you read them in the monitor.", { pause: 0.9 }),
  // 3 · the call
  L('c1', 'call', "Here's the whole program. It's the button and LED from Basic GPIO, with three logging calls in it.", { say: "Here's the whole program. It's the button and LED from Basic G P I O, with three logging calls in it." }),
  L('c1b', 'call', 'The variable held counts how long the button is down: ten milliseconds for every pass of the loop. When you let go, a press under fifty milliseconds is ignored, and a longer one switches the LED.', { say: 'The variable held counts how long the button is down: ten milliseconds for every pass of the loop. When you let go, a press under fifty milliseconds is ignored, and a longer one switches the LED.', pause: 0.6 }),
  L('c2', 'call', 'At the top, there is a new include, esp_log.h, which brings in the calls for logging, and a new line that names the tag.', { say: 'At the top, there is a new include, E S P log dot H, which brings in the calls for logging, and a new line that names the tag.', pause: 0.6 }),
  L('e1', 'call', 'ESP_LOGI takes three things: the tag, then the text, then the values that go into the text.', { say: 'E S P log I takes three things: the tag, then the text, then the values that go into the text.', pause: 0.9 }),
  L('e2', 'call', "The tag is a name for this file's messages. Here, TAG holds the word button, in double quotes. A piece of text like that is called a string.", { say: "The tag is a name for this file's messages. Here, tag holds the word button, in double quotes. A piece of text like that is called a string.", pause: 0.9 }),
  L('e3', 'call', 'The words in front of TAG are how C writes a fixed piece of text. For now, copy that line exactly as it is.', { say: 'The words in front of tag are how C writes a fixed piece of text. For now, copy that line exactly as it is.', pause: 0.5 }),
  L('e3b', 'call', "ESP-IDF's own parts have tags of their own, like main_task and gpio, so every line says who wrote it.", { say: "ESP-IDF's own parts have tags of their own, like main task, and G P I O, so every line says who wrote it.", pause: 0.6 }),
  L('e4', 'call', "The text works just like printf's. Each %d is replaced by the next value: first held, then led.", { say: "The text works just like print F's. Each percent D is replaced by the next value: first held, then LED.", pause: 0.9 }),
  L('e4b', 'call', "For a value that is itself text, there's %s, which you'll need in a moment.", { say: "For a value that is itself text, there's percent S, which you'll need in a moment.", pause: 0.5 }),
  L('e5', 'call', 'And unlike printf, you don\'t end the text with backslash n. ESP_LOGI ends the line for you.', { say: "And unlike print F, you don't end the text with backslash N. E S P log I ends the line for you.", pause: 0.6 }),
  L('e6', 'call', "Here's what comes out. First comes the level letter, I for info. Then, in brackets, the time, in milliseconds since the board started. Then the tag, and then your message.", { pause: 0.9 }),
  L('e7', 'call', 'In the monitor, info lines are green, warnings are yellow, and errors are red.', { pause: 0.6 }),
  // 4 · the five levels
  L('l1', 'levels', 'There are five logging calls, one for each level, and the level says how serious a message is.'),
  L('l2', 'levels', "ESP_LOGE is for errors: something fails, and that part of the program can't carry on.", { say: "E S P log E is for errors: something failed, and that part of the program can't carry on.", pause: 0.6 }),
  L('l3', 'levels', 'ESP_LOGW is for warnings: something unexpected happened, but the program coped, like the press that was too short.', { say: 'E S P log W is for warnings: something unexpected happened, but the program coped, like the press that was too short.', pause: 0.5 }),
  L('l4', 'levels', 'ESP_LOGI is for info: the normal events, like a press that switched the LED.', { say: 'E S P log I is for info: the normal events, like a press that switched the LED.', pause: 0.5 }),
  L('l5', 'levels', "ESP_LOGD is for debug: detail you only want while you hunt down a problem, like the button's level.", { say: "E S P log D is for debug: detail you only want while you hunt down a problem, like the button's level.", pause: 0.5 }),
  L('l5b', 'levels', 'And ESP_LOGV, verbose, is for every last detail, like each pass of the loop.', { say: 'And E S P log V, verbose, is for every last detail, like each pass of the loop.', pause: 0.4 }),
  L('l6', 'levels', 'Here are all five in a row. Flash it, and only three lines come out.', { pause: 0.9 }),
  L('l7', 'levels', "That's because the default level is info. Info, warnings and errors print, but debug and verbose lines don't.", { pause: 0.8 }),
  // 5 · esp_log_level_set
  L('s1', 'levelset', 'To change a tag\'s level while the program runs, you call esp_log_level_set, with the tag, and the most detailed level you still want to see.', { say: "To change a tag's level while the program runs, you call E S P log level set, with the tag, and the most detailed level you still want to see." }),
  L('s2', 'levelset', 'Set button to warning, and its info line is gone. The error and the warning still print.', { pause: 0.9 }),
  L('s3', 'levelset', "That's how you quiet a part of the program that says too much. An asterisk, in place of the tag, sets every tag at once.", { pause: 0.6 }),
  L('s4', 'levelset', "But it can't go above what was built in. Set button to verbose, and you still get just three lines.", { pause: 0.9 }),
  L('s5', 'levelset', "Debug and verbose lines are left out of the program when it's built, unless you change a setting in menuconfig, the menu of project settings.", { say: "Debug and verbose lines are left out of the program when it's built, unless you change a setting in menu config, the menu of project settings.", pause: 0.6 }),
  // 6 · esp_err_t
  L('r1', 'errt', "Now for the second half: errors. Most ESP-IDF calls hand back a result when they're done, and its type is esp_err_t, which is just a whole number.", { say: "Now for the second half: errors. Most ESP-IDF calls hand back a result when they're done, and its type is E S P error T, which is just a whole number." }),
  L('r2', 'errt', 'ESP_OK, which is zero, means nothing went wrong. Any other value is an error code, and each code has a name.', { say: 'E S P OK, which is zero, means nothing went wrong. Any other value is an error code, and each code has a name.', pause: 0.6 }),
  L('r2b', 'errt', 'In the GPIO output video, gpio_set_direction on pin thirty-four handed back ESP_ERR_INVALID_ARG, which means an argument was wrong.', { say: 'In the G P I O output video, G P I O set direction on pin thirty-four handed back E S P error invalid arg, which means an argument was wrong.', pause: 0.5 }),
  L('r3', 'errt', "To act on the result, keep it in a variable, and check it with if. If it isn't ESP_OK, log an error, and return, which leaves app_main early.", { say: "To act on the result, keep it in a variable, and check it with if. If it isn't E S P OK, log an error, and return, which leaves app main early.", pause: 0.9 }),
  L('r4', 'errt', "Print the code with %d, and you get two hundred and fifty-eight, which doesn't tell you much.", { say: "Print the code with percent D, and you get two hundred and fifty-eight, which doesn't tell you much.", pause: 0.7 }),
  L('r5', 'errt', 'esp_err_to_name turns the code into its name, as text, so you print it with %s. Now the log says ESP_ERR_INVALID_ARG.', { say: 'E S P error to name turns the code into its name, as text, so you print it with percent S. Now the log says E S P error invalid arg.', pause: 0.7 }),
  L('r6', 'errt', 'And the line above it comes from the GPIO driver, under its own tag, gpio, saying what was wrong with the pin.', { say: 'And the line above it comes from the G P I O driver, under its own tag, G P I O, saying what was wrong with the pin.', pause: 0.5 }),
  // 7 · ESP_ERROR_CHECK
  L('k1', 'check', 'When a call should never fail, there is a shorter way: ESP_ERROR_CHECK, the wrapper from the GPIO output video. You put it around the call, and it checks the result for you.', { say: 'When a call should never fail, there is a shorter way: E S P error check, the wrapper from the G P I O output video. You put it around the call, and it checks the result for you.' }),
  L('k2', 'check', "If the result isn't ESP_OK, it prints the code and its name, the file and the line, and the call that failed.", { say: "If the result isn't E S P OK, it prints the code and its name, the file and the line, and the call that failed.", pause: 0.9 }),
  L('k3', 'check', 'Then it stops the program, and the chip restarts.', { pause: 0.5 }),
  L('k4', 'check', "Only wrap calls that hand back an esp_err_t. gpio_get_level returns the pin's level instead, and a released button reads one.", { say: "Only wrap calls that hand back an E S P error T. G P I O get level returns the pin's level instead, and a released button reads one.", pause: 0.9 }),
  L('k5', 'check', 'ESP_ERROR_CHECK takes that one for an error, and stops the program, even though nothing went wrong.', { say: 'E S P error check takes that one for an error, and stops the program, even though nothing went wrong.', pause: 0.5 }),
  // 8 · three mistakes
  L('m1', 'mistakes', 'Here are three mistakes people make. The first is a placeholder that doesn\'t match its value: here, %s, for text, gets held, which is a whole number.', { say: "Here are three mistakes people make. The first is a placeholder that doesn't match its value: here, percent S, for text, gets held, which is a whole number." }),
  L('m2', 'mistakes', 'The build gives no warning. But at the first press, the board crashes, and restarts.', { pause: 0.7 }),
  L('m3', 'mistakes', 'So check every placeholder against its value: %d for a whole number, %s for text.', { say: 'So check every placeholder against its value: percent D for a whole number, percent S for text.', pause: 0.6 }),
  L('m4', 'mistakes', 'The second is logging inside a fast loop. One info line on every pass makes a hundred lines a second, and the press you wanted to see scrolls away in the flood.', { pause: 1.0 }),
  L('m5', 'mistakes', 'So log the events, like a press, not every pass. Or make the detail a debug line, which stays out until you need it.', { pause: 0.6 }),
  L('m6', 'mistakes', 'The third is ESP_ERROR_CHECK around a call that fails. When it fails, the board restarts, runs the same line, and fails again.', { say: 'The third is E S P error check around a call that fails. When it fails, the board restarts, runs the same line, and fails again.', pause: 1.0 }),
  L('m7', 'mistakes', 'The board never gets past it. So keep ESP_ERROR_CHECK for calls that should never fail, and check the rest with if, and log them.', { say: 'The board never gets past it. So keep E S P error check for calls that should never fail, and check the rest with if, and log them.', pause: 0.6 }),
  // 9 · payoff
  L('x1', 'payoff', "So: log with a level and a tag, and check what each call hands back. That's logging and esp_err_t.", { say: "So, log with a level and a tag, and check what each call hands back. That's logging, and E S P error T." }),
  L('x2', 'payoff', 'Next up: C primer: pointers and structs.', { say: 'Next up: C primer. Pointers, and structs.', pause: 1.2 }),
];
