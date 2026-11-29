/**
 * menuconfig — the timeline. Single source of truth for picture AND sound.
 * PURE ESP-IDF: app_main, idf.py menuconfig, sdkconfig, Kconfig.projbuild, CONFIG_ names,
 * sdkconfig.defaults, espressif/button 4.2.3. No Arduino.
 *
 *   problem → answer (the car's order sheet) → open (the menu) → loglevel → sdkconfig (+ two runs)
 *     → flash → own (Kconfig.projbuild) → use (CONFIG_LED_GPIO, the friend's run) → component
 *     (IoT Button) → defaults (sdkconfig.defaults) → mistakes → payoff
 *
 * Every time below is SCENE-RELATIVE. Every cue is `w(line, word)` from the generated block
 * (`node scripts/vo-plan.ts menuconfig`). Every menu screen, file excerpt, build error and log line
 * is from ./lab (FACTS.md "Lab"); the presses are simulated in QEMU.
 *
 * Import-free on purpose (type-only imports are erased): Node runs it as-is.
 * Every claim on screen or in the VO is sourced in ./FACTS.md.
 */
import type { Caption } from '../../components/pwm';

export type SceneId =
  | 'problem'
  | 'answer'
  | 'open'
  | 'loglevel'
  | 'sdkconfig'
  | 'flash'
  | 'own'
  | 'use'
  | 'component'
  | 'defaults'
  | 'mistakes'
  | 'payoff';

export const FPS = 30;
export const SECTION = '2-core-skills';
/** Position in its module (intro = 0); prefixes the files in out/<section>/. */
export const NUMBER = 5;

// ── generated: VO plan (node scripts/vo-plan.ts menuconfig) — do not edit by hand ──
export const VO_AT: Record<string, number> = {"p1":0.8,"p2":13.34,"p3":19.06,"p4":26.04,"p5":35.04,"p6":46.6,"a1":0.6,"a2":8.72,"a3":16.1,"a4":20.92,"a5":29.56,"a6":33.56,"a7":40.96,"o1":0.6,"o2":9.46,"o3":19.88,"o4":26.7,"o5":34.96,"l1":0.8,"l2":9.02,"l3":16.64,"s1":0.8,"s2":9.78,"s3":18.4,"s4":27.5,"s5":35.48,"s6":45.52,"s7":49.8,"s8":58.94,"s9":67.4,"f1":0.8,"f2":6.88,"f3":18,"f4":28.74,"k1":1,"k2":9.66,"k3":15.96,"k4":24.68,"k5":32.68,"k6":41.84,"u1":0.8,"u2":10.58,"u3":16.66,"u4":24.38,"u5":32.72,"u6":44.24,"c1":1,"c2":9.34,"c3":18.18,"c4":24,"d1":1,"d2":10.5,"d3":19.3,"d4":32.52,"m1":1,"m2":13.02,"m3":22.82,"m4":35.32,"x1":0.8,"x2":13,"x3":15.2};
export const SCENE_DUR: Record<string, number> = {"problem":52.64,"answer":48.98,"open":46.86,"loglevel":20.94,"sdkconfig":73.12,"flash":38.46,"own":51.6,"use":53.24,"component":32.78,"defaults":45.64,"mistakes":46.42,"payoff":22.78};
export const VO_WORDS: Record<string, [string, number][]> = {
  p1: [["Let's",0],["say",0.36],["a",0.5],["friend",0.7],["wants",1.16],["to",1.74],["run",1.98],["your",2.26],["button",2.66],["program",2.92],["from",3.52],["the",4.1],["components",4.26],["video,",4.72],["but",5.34],["on",5.96],["their",6.14],["board",6.28],["the",6.62],["LED",7.1],["is",7.42],["on",7.76],["GPIO4",7.92],["and",9.36],["the",9.84],["button",9.98],["is",10.2],["on",10.42],["GPIO",10.58],["19.",11.22]],
  p2: [["To",0],["show",0.2],["which",0.44],["pins",0.74],["it",1.04],["uses,",1.2],["the",2],["program",2.1],["now",2.4],["logs",2.58],["them,",2.88],["as",3.34],["the",3.54],["first",3.7],["line",3.98],["of",4.24],["AppMain.",4.44]],
  p3: [["The",0],["obvious",0.18],["first",0.48],["try",0.8],["is",1.06],["for",1.2],["your",1.36],["friend",1.46],["to",1.7],["open",1.94],["main",2.2],[".c",2.54],["and",3.12],["change",3.56],["the",3.88],["two",4.06],["pin",4.26],["numbers",4.46],["to",4.78],["4",5.2],["and",5.52],["19.",5.78]],
  p4: [["on",0],["their",0.2],["board",0.34],["that",0.64],["works.",1.04],["The",2.06],["first",2.14],["line",2.36],["says",2.62],["LED",2.92],["on",3.52],["GPIO4",3.76],["button",4.74],["on",5.12],["GPIO",5.28],["19",5.76],["and",6.56],["the",7.22],["presses",7.36],["arrive.",7.6]],
  p5: [["But",0],["they",0.2],["had",0.44],["to",0.6],["change",0.98],["your",1.48],["code,",1.74],["and",2.42],["when",2.72],["you",2.84],["send",2.98],["them",3.2],["your",3.36],["next",3.5],["version,",3.72],["its",4.32],["main",4.38],[".c",4.64],["says",5.1],["2",5.4],["and",5.8],["18",6.12],["again,",6.48],["so",7.32],["their",7.52],["LED",7.74],["stays",8.08],["dark",8.52],["until",8.94],["they",9.3],["make",9.5],["the",9.68],["same",9.86],["edit",10.14],["again.",10.4]],
  p6: [["So",0],["how",0.2],["can",0.4],["each",0.56],["board",0.7],["choose",0.94],["its",1.32],["own",1.54],["pins",1.68],["without",2.04],["anyone",2.56],["touching",2.96],["main",3.32],[".c?",3.58]],
  a1: [["Think",0],["of",0.24],["ordering",0.42],["a",0.7],["car.",0.98],["Everyone",1.76],["gets",2.04],["the",2.34],["same",2.52],["design,",2.78],["but",3.5],["each",3.78],["buyer",4.02],["ticks",4.42],["their",4.76],["own",5.02],["options",5.28],["on",5.76],["an",5.94],["order",6.14],["sheet",6.34],["like",6.64],["the",7.1],["color.",7.28]],
  a2: [["The",0],["factory",0.2],["builds",0.52],["each",0.84],["car",1.14],["with",1.5],["the",1.72],["options",1.92],["on",2.24],["its",2.42],["sheet.",2.58],["To",3.46],["change",3.56],["an",3.88],["option,",4.04],["the",4.76],["car",4.84],["has",5.06],["to",5.22],["go",5.4],["back",5.56],["through",5.86],["the",6.2],["factory.",6.42]],
  a3: [["The",0],["radio",0.2],["is",0.52],["different.",0.8],["You",1.58],["turn",1.62],["it",1.86],["up",2],["or",2.2],["down",2.84],["while",3.12],["you",3.36],["drive.",3.52]],
  a4: [["ESP",0.18],["-IDF",0.58],["works",0.98],["the",1.18],["same",1.34],["way.",1.52],["Your",2.2],["code",2.38],["is",2.72],["the",3.18],["design,",3.34],["and",4.14],["a",4.2],["setting",4.36],["is",4.6],["a",5.08],["choice",5.26],["that",5.5],["gets",5.72],["built",5.86],["into",6.14],["your",6.32],["program,",6.5],["like",7.08],["an",7.3],["option",7.44],["on",7.68],["the",7.84],["sheet.",7.96]],
  a5: [["The",0],["build",0.2],["is",0.4],["the",0.54],["factory,",0.68],["so",1.42],["a",1.52],["new",1.66],["setting",1.84],["needs",2.12],["a",2.48],["new",2.7],["build.",2.88]],
  a6: [["ESP",0],["log",0.46],["level",0.78],["set",1.06],["from",1.38],["the",1.8],["logging",1.96],["video",2.2],["is",2.66],["like",3.18],["the",3.42],["radio.",3.6],["It",4.26],["changes",4.28],["a",4.7],["level",4.9],["while",5.18],["the",5.6],["program",5.78],["runs.",6.14]],
  a7: [["And",0],["menu",0.26],["config",0.48],["is",0.84],["the",1.2],["order",1.38],["sheet.",1.56],["You",2.36],["change",2.46],["your",2.8],["project",2.98],["settings",3.26],["in",3.68],["a",3.88],["menu",4],["without",4.32],["touching",4.82],["your",5.26],["code.",5.46]],
  o1: [["There",0],["are",0.2],["two",0.3],["ways",0.44],["to",0.68],["open",0.86],["it.",1.14],["In",1.64],["an",1.82],["ESP",2],["-IDF",2.42],["terminal,",3],["in",3.82],["your",3.96],["project",4.1],["folder,",4.42],["you",5.06],["type",5.12],["idf",5.42],[".py",6.24],["menuconfig",7.04]],
  o2: [["Or,",0],["in",0.56],["VS",0.64],["Code,",0.88],["you",1.42],["run",1.46],["the",1.64],["command",1.78],["ESPIDF",2.22],["SDK",4.4],["configuration",5.16],["editor,",6.04],["which",6.8],["shows",7.08],["the",7.3],["same",7.52],["settings",7.76],["in",8.24],["a",8.62],["page",8.76],["of",8.96],["its",9.12],["own.",9.28]],
  o3: [["Either",0],["way,",0.28],["you",0.86],["get",1.02],["a",1.16],["menu",1.28],["of",1.5],["every",1.74],["setting",2.02],["in",2.38],["the",2.6],["project,",2.74],["ESP",3.58],["-IDF's",4.12],["own",4.98],["and",5.18],["your",5.66],["components.",5.84]],
  o4: [["The",0],["arrow",0.2],["keys",0.36],["move",0.64],["the",0.9],["highlight,",1.1],["Enter",2.12],["opens",2.2],["a",2.58],["menu,",2.74],["and",3.46],["Escape",3.54],["goes",3.8],["back.",4.1],["An",4.92],["arrow",5.1],["after",5.36],["a",5.72],["name",5.92],["means",6.18],["there's",6.6],["a",6.8],["menu",6.94],["inside.",7.16]],
  o5: [["Along",0],["the",0.3],["bottom",0.5],["are",0.76],["the",1.04],["other",1.2],["keys.",1.34],["The",2.3],["S",2.4],["key",2.62],["saves,",2.84],["the",3.68],["Q",3.72],["key",3.96],["quits,",4.18],["and",4.9],["asks",4.98],["first",5.32],["if",5.68],["there's",6.14],["anything",6.4],["unsaved,",6.72],["and",7.8],["slash",7.96],["searches",8.3],["for",8.7],["a",9],["setting",9.16],["by",9.38],["name.",9.56]],
  l1: [["Let's",0],["change",0.4],["a",0.58],["setting",0.74],["you've",0.98],["already",1.22],["met,",1.44],["how",2],["many",2.24],["messages",2.42],["the",2.86],["monitor",3.08],["shows.",3.34],["Open",4.42],["component",4.64],["config,",5.08],["then",5.86],["log,",5.98],["then",6.7],["log",6.84],["level.",7.18]],
  l2: [["default",0],["log",0.38],["verbosity",0.66],["says",1.18],["info",1.48],["the",2.06],["default",2.58],["from",2.84],["the",3.04],["logging",3.2],["video",3.38],["open",3.8],["it",4.42],["and",4.6],["the",4.8],["six",4.94],["levels",5.16],["are",5.46],["there",5.68],["with",5.94],["info",6.24],["picked",6.58]],
  l3: [["Pick",0],["warning",0.28],["and",0.66],["press",1.14],["S",1.4],["to",1.54],["save.",1.74]],
  s1: [["Saving",0],["writes",0.4],["one",1],["file",1.26],["in",1.54],["your",1.7],["project",1.82],["folder",2.12],["called",2.52],["SDK",2.92],["config.",3.6],["It",4.62],["holds",4.82],["every",5.12],["setting",5.42],["in",5.76],["the",5.9],["project,",6.04],["almost",6.8],["4",7.14],[",000",7.44],["lines",7.84],["of",8.08],["them.",8.24]],
  s2: [["Each",0],["setting",0.28],["has",0.6],["a",0.82],["name",1.02],["that",1.22],["starts",1.4],["with",1.76],["config.",2],["The",2.72],["one",2.92],["you",3.04],["picked",3.2],["is",3.48],["now",3.96],["config",4.3],["log",5.04],["default",5.36],["level",5.76],["worn",6.08],["set",6.48],["to",6.88],["Y",7.12],["for",7.38],["yes.",7.74]],
  s3: [["A",0],["line",0.22],["that",0.44],["says",0.68],["default",0.96],["above",1.56],["a",2.22],["setting",2.44],["means",2.78],["it",3.4],["still",3.64],["has",3.98],["its",4.28],["default",4.48],["value.",4.82],["The",5.98],["settings",6.14],["you",6.44],["changed",6.6],["have",7.08],["no",7.4],["such",7.68],["line.",7.96]],
  s4: [["The",0],["100",0.2],["ticks",0.36],["a",0.6],["second",0.74],["from",0.96],["the",1.16],["GPIO",1.32],["video",1.76],["are",2.34],["in",2.68],["here",2.84],["too,",3.04],["as",3.82],["config",3.98],["free",4.38],["are",4.84],["T,",5.48],["O,",5.78],["S,",6.02],["H,",6.76],["Z.",6.96]],
  s5: [["When",0],["you",0.2],["build,",0.32],["ESP",1.18],["-IDF",1.52],["turns",2.1],["sdk",2.54],["-config",3.18],["into",3.38],["a",3.8],["header,",3.94],["sdk",4.68],["-config",5.28],[".h,",5.6],["with",6.46],["one",6.62],["define",6.86],["per",7.2],["setting",7.4],["which",7.74],["your",8.24],["code",8.4],["can",8.7],["use.",8.92]],
  s6: [["So,",0],["let's",0.68],["build,",0.94],["flash,",1.54],["and",2.38],["look",2.46],["at",2.58],["the",2.68],["monitor.",2.78]],
  s7: [["With",0],["warning,",0.22],["the",1],["program's",1.18],["startup",1.7],["lines",1.96],["are",2.32],["gone,",2.5],["and",3.22],["so",3.34],["are",3.52],["your",3.7],["presses,",3.82],["because",4.78],["they're",4.98],["info",5.32],["lines.",5.46],["Only",6.54],["one",6.8],["warning",7.22],["is",7.56],["left.",7.8]],
  s8: [["ESP",0],["log",0.46],["level",0.76],["set",1.06],["can't",1.34],["do",1.84],["that.",1.98],["Called",2.6],["first",2.76],["thing",3.02],["in",3.2],["AppMain,",3.32],["it",3.98],["only",4.12],["starts",4.34],["once",4.7],["AppMain",4.98],["runs,",5.44],["after",6.24],["the",6.44],["startup",6.66],["lines",6.86],["are",7.18],["printed.",7.3]],
  s9: [["So",0],["put",0.28],["the",0.56],["level",0.74],["back",0.9],["to",1.1],["Info",1.3],["for",1.6],["now",1.88],["to",2.16],["see",2.58],["your",2.74],["presses",2.88],["again.",3.14]],
  f1: [["The",0],["warning",0.22],["that's",0.46],["left",0.78],["is",1.06],["one",1.44],["you've",1.62],["seen",1.9],["before.",2.06],["The",3],["chip",3.16],["has",3.34],["more",3.56],["flash",3.78],["than",4.1],["the",4.32],["project",4.48],["says",4.78],["it",5.04],["has.",5.22]],
  f2: [["As",0],["in",0.24],["chips",0.46],["and",0.8],["boards,",1.04],["a",1.66],["new",1.72],["project",1.9],["assumes",2.22],["two",2.76],["megabytes",3.08],["of",3.62],["flash,",3.78],["whatever",4.6],["the",4.86],["board",5.04],["has.",5.22],["The",6.28],["size",6.46],["is",6.7],["a",6.88],["setting,",7.08],["under",7.76],["serial",8.02],["flasher",8.42],["config,",8.84],["flash",9.84],["size.",10.12]],
  f3: [["Pick",0],["the",0.16],["size",0.38],["your",0.62],["board",0.82],["has,",1.02],["which",1.74],["Espitool",1.84],["Flash",2.36],["ID",2.66],["told",3.14],["you",3.5],["in",3.72],["chips",3.9],["and",4.16],["boards.",4.42],["In",5.38],["QEMU,",5.5],["the",6.7],["emulator",6.94],["these",7.36],["runs",7.66],["come",7.92],["from,",8.2],["the",8.8],["Flash",8.84],["is",9.08],["4MB.",9.34]],
  f4: [["Save,",0],["build",0.72],["and",1.04],["run",1.5],["again.",1.7],["The",2.52],["warning",2.6],["is",2.8],["gone",3.02],["and",3.3],["the",3.56],["start",3.72],["of",3.98],["the",4.12],["log",4.28],["now",4.48],["says",4.96],["the",5.28],["flash",5.48],["size",5.78],["is",6.22],["four",6.5],["megabytes.",6.78]],
  k1: [["Now,",0],["your",0.62],["friends",0.74],["pins.",1.04],["You",1.88],["can",2.08],["add",2.2],["settings",2.4],["of",2.74],["your",2.92],["own",3.04],["to",3.34],["the",3.52],["same",3.7],["menu",3.92],["with",4.26],["one",4.72],["file",4.96],["in",5.28],["the",5.4],["main",5.52],["folder",5.68],["called",6.1],["kconfig",6.56],[".projbuild.",7.1]],
  k2: [["Menu",0],["and",0.42],["End",1],["menu",1.36],["make",1.64],["a",2.28],["menu",2.48],["called",2.66],["button",2.94],["project",3.26],["at",3.72],["the",4.32],["top",4.46],["level",4.64],["of",4.88],["menu",5.1],["config.",5.3]],
  k3: [["Each",0],["config",0.3],["line",0.7],["adds",0.98],["one",1.38],["setting.",1.68],["LEDGPIO",3.04],["is",3.78],["its",4.1],["name",4.26],["and",4.52],["in",4.68],["your",4.78],["code",4.94],["it",5.34],["becomes",5.78],["config",6.14],["LEDGPIO.",6.52]],
  k4: [["INT",0],["means",0.3],["a",0.7],["whole",0.94],["number,",1.12],["and",2.06],["the",2.1],["words",2.24],["after",2.42],["it",2.82],["are",3.04],["what",3.24],["the",3.42],["menu",3.62],["shows,",3.86],["LED,",4.86],["GPIO",5.78],["number.",6.66]],
  k5: [["Range",0],["only",0.3],["allows",0.64],["0",1],["to",1.3],["33,",1.56],["because",2.52],["pins",2.68],["34",3.08],["and",3.58],["up",3.82],["can",3.98],["only",4.2],["be",4.46],["inputs,",4.7],["and",5.8],["default",5.88],["is",6.18],["the",6.54],["value",6.74],["until",7.02],["someone",7.36],["changes",7.68],["it",8.06],["too.",8.3]],
  k6: [["Help",0],["is",0.22],["the",0.42],["text",0.6],["you",0.88],["see",1.08],["when",1.36],["you",1.68],["press",1.84],["the",2],["question",2.16],["mark",2.48],["on",2.78],["a",3],["setting.",3.16],["The",4.04],["button",4.18],["gets",4.44],["the",4.8],["same",4.98],["kind",5.22],["of",5.52],["block,",5.64],["with",6.36],["a",6.46],["default",6.58],["of",7],["18.",7.3]],
  u1: [["In",0],["main",0.24],[".c,",0.46],["the",1.38],["two",1.5],["pin",1.74],["numbers",1.92],["become",2.16],["the",2.48],["two",2.66],["settings.",2.86],["LED",3.88],["is",4.2],["config",4.6],["LED",4.94],["GPIO",5.38],["and",6.64],["button",7.1],["is",7.32],["config",7.5],["button",7.92],["GPIO.",8.26]],
  u2: [["The",0],["settings",0.18],["come",0.5],["from",0.78],["sdkconfig",1.06],[".h,",2.28],["so",3.34],["main",3.38],[".c",3.68],["includes",4.12],["it",4.6],["at",4.72],["the",4.84],["top.",4.96]],
  u3: [["Now",0],["your",0.2],["friend",0.36],["opens",0.56],["Menu",0.92],["Config,",1.26],["goes",2.22],["into",2.42],["Button",2.68],["Project,",2.98],["and",3.84],["types",3.92],["4",4.16],["for",4.54],["the",4.76],["LED,",4.88],["and",5.74],["19",5.84],["for",6.28],["the",6.56],["button.",6.68]],
  u4: [["If",0],["they",0.18],["type",0.32],["34",0.6],["by",0.96],["mistake,",1.18],["the",1.98],["menu",2.04],["says",2.3],["34",2.62],["is",3.12],["outside",3.38],["the",3.82],["range",4.06],["0",4.32],["to",4.88],["33",5.28],["and",5.84],["keeps",6.42],["the",6.76],["old",6.98],["value.",7.2]],
  u5: [["They",0],["save,",0.22],["build",0.8],["and",1.04],["run",1.34],["and",1.7],["the",2.28],["first",2.42],["line",2.66],["says",2.92],["LED",3.34],["on",4.02],["GPIO4,",4.34],["button",5.96],["on",6.38],["GPIO19,",6.66],["main",8.8],[".c",8.96],["hasn't",9.52],["changed",9.96],["at",10.34],["all.",10.54]],
  u6: [["And",0],["your",0.22],["next",0.38],["version",0.62],["can't",1.02],["undo",1.56],["it,",1.88],["because",2.42],["the",2.74],["pins",2.92],["live",3.24],["in",3.44],["their",3.6],["SDK",3.74],["config,",4.4],["not",5.42],["in",5.54],["main",5.74],[".c.",5.98]],
  c1: [["Components",0],["brings",0.48],["settings",0.86],["too.",1.28],["Under",2.18],["component",2.34],["config,",2.8],["the",3.72],["button",3.82],["component",4.02],["from",4.5],["the",4.7],["last",4.82],["video",5.04],["has",5.38],["a",5.62],["menu",5.8],["called",6.06],["IoT",6.68],["button.",7.36]],
  c2: [["Its",0],["long",0.22],["press",0.48],["time",0.76],["is",1.12],["1500",1.44],["milliseconds,",1.98],["unless",3.16],["your",3.38],["code",3.6],["says",3.88],["otherwise.",4.16],["Your",5.42],["struct",5.56],["says",5.86],["1000,",6.24],["so",7.16],["1000",7.26],["wins.",7.7]],
  c3: [["Leave",0],["it",0.22],["out",0.38],["of",0.52],["the",0.62],["struct",0.72],["with",0.98],["every",1.3],["field",1.56],["set",1.94],["to",2.18],["zero,",2.4],["and",2.98],["the",3.18],["long",3.3],["press",3.46],["waits",3.76],["for",4],["the",4.2],["menu's",4.3],["1500.",4.7]],
  c4: [["Set",0],["it",0.22],["to",0.38],["1000",0.7],["in",1.3],["the",1.54],["menu",1.68],["instead",1.86],["and",2.26],["the",2.76],["long",2.9],["press",3.08],["is",3.36],["back",3.58],["to",3.82],["1",4.04],["second,",4.24],["with",4.84],["the",5],["time",5.16],["kept",5.42],["out",5.68],["of",5.88],["your",5.98],["code.",6.08]],
  d1: [["Your",0],["settings",0.18],["live",0.56],["in",0.78],["SDK",1.02],["config",1.58],["in",2.1],["this",2.64],["one",2.76],["copy",3],["of",3.34],["the",3.5],["project.",3.62],["Delete",4.56],["it",4.72],["and",5],["the",5.36],["next",5.48],["build",5.66],["makes",5.98],["a",6.3],["new",6.48],["one",6.62],["with",6.88],["every",7.2],["setting",7.5],["back",7.88],["at",8.12],["its",8.36],["default.",8.54]],
  d2: [["For",0],["the",0.2],["settings",0.42],["every",0.74],["copy",0.98],["should",1.34],["start",1.58],["with,",2],["there",2.78],["is",2.9],["a",3.16],["second",3.36],["short",3.74],["file",4.3],["next",4.64],["to",4.86],["it",5.08],["called",5.2],["SDKConfig",5.6],[".defaults",7.12]],
  d3: [["You",0],["don't",0.16],["have",0.44],["to",0.58],["write",0.78],["it",0.94],["yourself.",1.08],["Run",2.28],["IDF",2.48],[".py,",3.3],["save",4.72],["diffconfig",4.92],["and",5.6],["it",6.18],["writes",6.34],["only",6.6],["the",6.84],["settings",7.06],["you",7.34],["changed.",7.52],["Here,",9.4],["that's",9.84],["the",10.04],["flash",10.16],["size",10.44],["and",10.9],["the",11.36],["long",11.52],["press",11.74],["time.",12.06]],
  d4: [["When",0],["there's",0.2],["no",0.4],["SDK",0.54],["config",1.12],["file,",1.46],["the",2.26],["build",2.38],["starts",2.62],["from",2.98],["these",3.24],["lines,",3.5],["so",4.34],["a",4.44],["fresh",4.6],["copy",4.78],["gets",5.12],["four",5.36],["megabytes",5.64],["in",6.16],["one",6.42],["second.",6.66],["That's",7.58],["the",7.84],["file",7.96],["to",8.26],["keep",8.44],["in",8.78],["Git",9.2],["along",9.5],["with",10],["your",10.24],["code.",10.38]],
  m1: [["Three",0],["mistakes",0.32],["people",0.8],["make.",1.12],["First,",2],["editing",2.88],["SDK",3.16],["config",3.92],["by",4.36],["hand.",4.66],["Change",5.56],["the",5.9],["level's",6.16],["number",6.58],["from",6.76],["3",7.06],["to",7.44],["2",7.7],["and",8.02],["build.",8.4],["The",9.26],["build",9.52],["quietly",9.78],["puts",10.3],["it",10.64],["back",10.8],["to",10.96],["3.",11.16]],
  m2: [["That",0],["number",0.26],["follows",0.64],["the",1.14],["choice",1.4],["above",1.7],["it.",2.02],["That's",2.82],["why",3.1],["the",3.26],["file's",3.48],["first",3.88],["line",4.08],["says",4.34],["do",4.68],["not",5.12],["edit.",5.44],["Change",6.4],["settings",6.66],["in",7.04],["the",7.42],["menu,",7.56],["not",8.06],["in",8.22],["the",8.36],["file.",8.5]],
  m3: [["Second,",0],["a",0.74],["typo",0.9],["in",1.22],["a",1.52],["settings",1.7],["name.",2],["Write",2.84],["config",2.96],["-led",3.5],["-gipo",4.04],["and",5.34],["the",5.74],["build",5.9],["stops,",6.1],["undeclared.",7.06],["Did",8.62],["you",8.72],["mean",8.82],["config",9.08],["-led",9.84],["-gpio?",10.32]],
  m4: [["And",0],["third,",0.26],["saving",0.98],["isn't",1.22],["building.",1.66],["In",2.54],["VS",2.66],["Code,",2.88],["the",3.4],["Flash",3.48],["button",3.72],["sends",4.02],["your",4.32],["last",4.52],["build,",4.8],["so",5.52],["after",5.74],["you",6.02],["change",6.18],["a",6.42],["setting,",6.6],["build",7.18],["first,",7.34],["and",8.08],["then",8.2],["Flash.",8.34]],
  x1: [["So,",0],["a",0.86],["setting",0.92],["is",1.2],["a",1.44],["choice",1.66],["that's",1.92],["built",2.48],["into",2.62],["your",2.9],["program.",3.08],["You",4.36],["pick",4.5],["it",4.68],["in",4.8],["menu",5.04],["config,",5.28],["it's",6.18],["saved",6.46],["in",6.7],["SDK",6.92],["config",7.38],["and",7.8],["your",8.36],["code",8.5],["reads",8.82],["it",9.12],["as",9.28],["a",9.44],["config",9.66],["name",9.94],["after",10.36],["a",11.14],["build.",11.32]],
  x2: [["That's",0],["menu",0.4],["config.",0.62]],
  x3: [["Next",0],["up,",0.26],["FreeRTOS",0.96],["Essentials.",1.62]],
};
// ── end generated ──

/** Whisper writes a spoken number as a word or a digit ("one" / "1"), run to run: cues compare both the same way */
const DIGITS: Record<string, string> = { zero: '0', one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10' };
const norm = (s: string) => {
  const x = s.toLowerCase().replace(/[^a-z0-9.]/g, '').replace(/\.$/, '');
  return DIGITS[x] ?? x;
};
export const at = (id: string) => VO_AT[id] ?? 0;
export function w(id: string, word: string, n = 0, plus = 0): number {
  const ws = VO_WORDS[id];
  if (!ws) return 0;
  const target = norm(word);
  let k = 0;
  for (const [x, s] of ws) if (norm(x).startsWith(target) && k++ === n) return +(at(id) + s + plus).toFixed(2);
  const msg = `cue: no "${word}" #${n} in VO line ${id}: ${ws.map((x) => x[0]).join(' ')}`;
  // CUE_CHECK=1 lists every missing cue word at once instead of stopping at the first
  if (typeof process !== 'undefined' && process.env?.CUE_CHECK) {
    console.log(msg);
    return at(id);
  }
  throw new Error(msg);
}
/** the end of a line (its last word + 0.4 s) */
export function end(id: string): number {
  const ws = VO_WORDS[id];
  if (!ws || !ws.length) return at(id) + 3;
  return +(at(id) + ws[ws.length - 1][1] + 0.4).toFixed(2);
}

// ── scenes ─────────────────────────────────────────────────────────────────

export const TAIL: Record<string, number> = {
  problem: 2.0,
  answer: 2.2,
  open: 2.0,
  loglevel: 2.2,
  sdkconfig: 2.2,
  flash: 2.4,
  own: 2.0,
  use: 2.4,
  component: 2.4,
  defaults: 2.4,
  mistakes: 2.4,
  payoff: 5.4,
};
const dur = (id: string, fallback: number) => SCENE_DUR[id] ?? fallback;
export const SCENES: { id: SceneId; dur: number }[] = (
  [
    ['problem', 50],
    ['answer', 50],
    ['open', 40],
    ['loglevel', 30],
    ['sdkconfig', 75],
    ['flash', 40],
    ['own', 55],
    ['use', 55],
    ['component', 40],
    ['defaults', 45],
    ['mistakes', 45],
    ['payoff', 20],
  ] as [SceneId, number][]
).map(([id, f]) => ({ id, dur: dur(id, f) }));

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
export const MENUCONFIG_FRAMES = Math.round(SECONDS * FPS);

// ── code on screen (lab/main/main.c; the components video's program, plus the line that logs the pins) ──

/** A line starting with "▸" is a folded block (as an editor folds code): drawn as a chip. */
export const FOLD_MINE = '▸ typedef … led_t;  void toggle(…) { … }  void blink(…) { … }';
export const FOLD_BTN = '▸ the button: btn_cfg, gpio_cfg, iot_button_… (the components video)';

const mainWith = (led: string, button: string, inc: boolean) => [
  ...(inc ? ['#include "sdkconfig.h"'] : []),
  '#include "driver/gpio.h"',
  '#include "esp_log.h"',
  '#include "freertos/FreeRTOS.h"',
  '#include "freertos/task.h"',
  '#include "iot_button.h"',
  '#include "button_gpio.h"',
  '',
  `#define LED    ${led}`,
  `#define BUTTON ${button}`,
  '',
  'static const char *TAG = "button";',
  '',
  FOLD_MINE,
  '',
  'void app_main(void)',
  '{',
  '    ESP_LOGI(TAG, "LED on GPIO %d, button on GPIO %d",',
  '             LED, BUTTON);',
  '    static led_t led = { .pin = LED, .on = 0 };',
  '    gpio_reset_pin(LED);',
  '    gpio_set_direction(LED, GPIO_MODE_OUTPUT);',
  FOLD_BTN,
  '}',
];
/** your version (lab p0) */
export const MAIN_YOURS = mainWith('GPIO_NUM_2', 'GPIO_NUM_18', false);
/** your friend's edit, the first try (lab p1) */
export const MAIN_FRIEND = mainWith('GPIO_NUM_4', 'GPIO_NUM_19', false);
/** with your own settings (lab k0 / k1) */
export const MAIN_CONFIG = mainWith('CONFIG_LED_GPIO', 'CONFIG_BUTTON_GPIO', true);
/** line indices in MAIN_YOURS / MAIN_FRIEND */
export const MAIN_LINE = { led: 7, button: 8, log: 16 };

/** main/Kconfig.projbuild (lab), exactly */
export const KCONFIG = [
  'menu "Button project"',
  '',
  '    config LED_GPIO',
  '        int "LED GPIO number"',
  '        range 0 33',
  '        default 2',
  '        help',
  '            The GPIO pin your LED is wired to.',
  '',
  '    config BUTTON_GPIO',
  '        int "Button GPIO number"',
  '        range 0 33',
  '        default 18',
  '        help',
  '            The GPIO pin your button is wired to.',
  '',
  'endmenu',
];
export const KLINE = { menu: 0, config: 2, int: 3, range: 4, def: 5, help: 6, helpText: 7, button: 9, end: 16 };

// ── the menu (esp-idf-kconfig 3.12 menuconfig, rows exactly as in lab/screens/*.txt) ──

export type MenuScreen = { path: string; rows: string[] };
const BACK = ' <-- Back';
export const MENU: Record<string, MenuScreen> = {
  top0: {
    path: '(Top)',
    rows: [
      '     Build type  --->',
      '     App Update config  ----',
      '     Bootloader config  --->',
      '     Security features  --->',
      '     Application manager  --->',
      '     Serial flasher config  --->',
      '     Partition Table  --->',
      '     Compiler options  --->',
      '     Component config  --->',
      ' [ ] Make experimental features visible (default value)',
    ],
  },
  top: {
    path: '(Top)',
    rows: [
      '     Build type  --->',
      '     App Update config  ----',
      '     Bootloader config  --->',
      '     Security features  --->',
      '     Application manager  --->',
      '     Serial flasher config  --->',
      '     Partition Table  --->',
      '     Button project  --->',
      '     Compiler options  --->',
      '     Component config  --->',
      ' [ ] Make experimental features visible (default value)',
    ],
  },
  /** Component config: the 75 menus, first rows and the rows around Log / IoT Button (lab/screens/cc.txt) */
  cc: {
    path: '(Top) > Component config',
    rows: [
      BACK,
      '     Bluetooth  --->',
      '     Console Library  --->',
      '     Legacy Driver Configurations  --->',
      '     eFuse Bit Manager  --->',
      '     …  (54 more menus)',
      '     FreeRTOS  --->',
      '     Hardware Abstraction Layer (HAL) and Low Level (LL)  --->',
      '     Heap memory debugging  --->',
      '     Log  --->',
      '     LWIP  --->',
      '     mbedTLS  --->',
      '     …  (12 more menus)',
      '     IoT Button  --->',
      '     CMake Utilities  --->',
    ],
  },
  log: {
    path: '(Top) > Component config > Log',
    rows: [BACK, '     Log version (V1) (default value)  --->', '     Log Level  --->', '     Format  --->', '     Settings  --->'],
  },
  loglevel: {
    path: '(Top) > Component config > Log > Log Level',
    rows: [BACK, '     Default log verbosity (Info) (default value)  --->', '     Maximum log verbosity (Same as default) (default value)  --->', '     Level Settings  --->'],
  },
  verbosity: {
    path: '(Top) > Component config > Log > Log Level > Default log verbosity',
    rows: [BACK, ' ( ) No output', ' ( ) Error', ' ( ) Warning', ' (X) Info (default selection)', ' ( ) Debug', ' ( ) Verbose'],
  },
  loglevelWarn: {
    path: '(Top) > Component config > Log > Log Level',
    rows: [BACK, '     Default log verbosity (Warning)  --->', '     Maximum log verbosity (Same as default) (default value)  --->', '     Level Settings  --->'],
  },
  flasher: {
    path: '(Top) > Serial flasher config',
    rows: [
      BACK,
      ' [ ] Disable download stub (default value)',
      '     Flash SPI mode (DIO) (default value)  --->',
      '     Flash Sampling Mode (STR Mode) (default value)  --->',
      '     Flash SPI speed (40 MHz) (default value)  --->',
      '     Flash size (2 MB) (default value)  --->',
      ' [ ] Detect flash size when flashing bootloader (default value)',
      '     Before flashing (Reset to bootloader) (default value)  --->',
      '     After flashing (Reset after flashing) (default value)  --->',
    ],
  },
  flashsize: {
    path: '(Top) > Serial flasher config > Flash size',
    rows: [BACK, ' ( ) 1 MB', ' (X) 2 MB (default selection)', ' ( ) 4 MB', ' ( ) 8 MB', ' ( ) 16 MB', ' ( ) 32 MB', ' ( ) 64 MB', ' ( ) 128 MB'],
  },
  flasher4: {
    path: '(Top) > Serial flasher config',
    rows: [
      BACK,
      ' [ ] Disable download stub (default value)',
      '     Flash SPI mode (DIO) (default value)  --->',
      '     Flash Sampling Mode (STR Mode) (default value)  --->',
      '     Flash SPI speed (40 MHz) (default value)  --->',
      '     Flash size (4 MB)  --->',
      ' [ ] Detect flash size when flashing bootloader (default value)',
      '     Before flashing (Reset to bootloader) (default value)  --->',
      '     After flashing (Reset after flashing) (default value)  --->',
    ],
  },
  proj: { path: '(Top) > Button project', rows: [BACK, ' (2) LED GPIO number (default value)', ' (18) Button GPIO number (default value)'] },
  proj4: { path: '(Top) > Button project', rows: [BACK, ' (4) LED GPIO number', ' (18) Button GPIO number (default value)'] },
  proj419: { path: '(Top) > Button project', rows: [BACK, ' (4) LED GPIO number', ' (19) Button GPIO number'] },
  iot: {
    path: '(Top) > Component config > IoT Button',
    rows: [
      BACK,
      ' (5) BUTTON PERIOD TIME (MS) (default value)',
      ' (2) BUTTON DEBOUNCE TICKS (default value)',
      ' (180) BUTTON SHORT PRESS TIME (MS) (default value)',
      ' (1500) BUTTON LONG PRESS TIME (MS) (default value)',
      ' (20) BUTTON LONG_PRESS_HOLD SERIAL TIME (MS) (default value)',
      ' (3) ADC BUTTON MAX CHANNEL (default value)',
      ' (8) ADC BUTTON MAX BUTTON PER CHANNEL (default value)',
      ' (1) ADC BUTTON SAMPLE TIMES (default value)',
    ],
  },
  iot1000: {
    path: '(Top) > Component config > IoT Button',
    rows: [
      BACK,
      ' (5) BUTTON PERIOD TIME (MS) (default value)',
      ' (2) BUTTON DEBOUNCE TICKS (default value)',
      ' (180) BUTTON SHORT PRESS TIME (MS) (default value)',
      ' (1000) BUTTON LONG PRESS TIME (MS)',
      ' (20) BUTTON LONG_PRESS_HOLD SERIAL TIME (MS) (default value)',
      ' (3) ADC BUTTON MAX CHANNEL (default value)',
      ' (8) ADC BUTTON MAX BUTTON PER CHANNEL (default value)',
      ' (1) ADC BUTTON SAMPLE TIMES (default value)',
    ],
  },
};
export const MENU_TITLE = 'Espressif IoT Development Framework Configuration';
export const MENU_FOOTER: [string, string][] = [
  ['q', 'Quit'],
  ['s', 'Save'],
  ['o', 'Load'],
  ['d', 'Save min'],
  ['/', 'Search'],
  ['?', 'Info'],
  ['f', 'Help'],
  ['c', 'Name'],
  ['a', 'All'],
  ['r', 'Reset'],
  ['p', 'Palette'],
];

/** one step of a menu walk: from `at`, show `screen` with the highlight on row `sel` */
export type MenuStep = { at: number; screen: string; sel: number };
/** the screen and the (gliding) highlight row at time t */
export function menuAt(steps: MenuStep[], t: number): { screen: string; sel: number } {
  let i = 0;
  steps.forEach((s, k) => {
    if (t >= s.at) i = k;
  });
  const cur = steps[i];
  const prev = steps[i - 1];
  if (prev && prev.screen === cur.screen && prev.sel !== cur.sel) {
    const u = Math.min(1, Math.max(0, (t - cur.at) / 0.28));
    const e = u * u * (3 - 2 * u);
    return { screen: cur.screen, sel: prev.sel + (cur.sel - prev.sel) * e };
  }
  return { screen: cur.screen, sel: cur.sel };
}

// ── log lines (lab/logs/*.log; recorded in QEMU) ──────────────────────────

/** the start-up lines of the program before app_main (p0 l.33–53), as printed */
export const STARTUP = [
  'I (918) cpu_start: Multicore app',
  'I (1509) cpu_start: GPIO 3 and 1 are used as console UART I/O pins',
  'I (1512) cpu_start: Pro cpu start user code',
  'I (1512) cpu_start: cpu freq: 160000000 Hz',
  'I (1512) app_init: Application information:',
  'I (1513) app_init: Project name:     button_project',
  'I (1513) app_init: App version:      1',
  'I (1513) app_init: Compile time:     Nov 29 2026 14:50:48',
  'I (1513) app_init: ELF file SHA256:  7cc642230...',
  'I (1514) app_init: ESP-IDF:          v6.1',
  'I (1514) efuse_init: Min chip rev:     v0.0',
  'I (1514) efuse_init: Max chip rev:     v3.99',
  'I (1514) efuse_init: Chip rev:         v0.0',
  'I (1515) heap_init: Initializing. RAM available for dynamic allocation:',
  'I (1516) heap_init: At 3FFAE6E0 len 00001920 (6 KiB): DRAM',
  'I (1516) heap_init: At 3FFB35C8 len 0002CA38 (178 KiB): DRAM',
  'I (1517) heap_init: At 3FFE0440 len 00003AE0 (14 KiB): D/IRAM',
  'I (1517) heap_init: At 3FFE4350 len 0001BCB0 (111 KiB): D/IRAM',
  'I (1517) heap_init: At 4008B3F8 len 00014C08 (83 KiB): IRAM',
  'I (1535) spi_flash: detected chip: gd',
  'I (1540) spi_flash: flash io: dio',
];
export const WARN_P0 = 'W (1543) spi_flash: Detected size(4096k) larger than the size in the binary image header(2048k). Using the size in the binary image header.';
export const WARN_W = 'W (1504) spi_flash: Detected size(4096k) larger than the size in the binary image header(2048k). Using the size in the binary image header.';
/** p0 from main_task on (your version) */
export const APP_P0 = [
  'I (1552) main_task: Started on CPU0',
  'I (1552) main_task: Calling app_main()',
  'I (1552) button: LED on GPIO 2, button on GPIO 18',
  'I (1552) button: IoT Button Version: 4.2.3',
  'I (1552) main_task: Returned from app_main()',
  'I (2942) button: short press: LED 1',
  'I (3882) button: short press: LED 0',
  'I (5562) button: long press: blink',
  'I (7542) button: short press: LED 1',
];
/** p1: the friend's edit (the first try) */
export const APP_P1 = [
  'I (1526) button: LED on GPIO 4, button on GPIO 19',
  'I (1526) button: IoT Button Version: 4.2.3',
  'I (1526) main_task: Returned from app_main()',
  'I (2916) button: short press: LED 1',
  'I (3866) button: short press: LED 0',
  'I (5526) button: long press: blink',
  'I (7516) button: short press: LED 1',
];
/** s: esp_log_level_set("*", ESP_LOG_WARN) first in app_main — its start-up lines (lab s l.33–53) */
export const STARTUP_S = [
  'I (909) cpu_start: Multicore app',
  'I (1488) cpu_start: GPIO 3 and 1 are used as console UART I/O pins',
  'I (1491) cpu_start: Pro cpu start user code',
  'I (1492) cpu_start: cpu freq: 160000000 Hz',
  'I (1492) app_init: Application information:',
  'I (1492) app_init: Project name:     button_project',
  'I (1492) app_init: App version:      1',
  'I (1493) app_init: Compile time:     Nov 29 2026 14:53:12',
  'I (1493) app_init: ELF file SHA256:  14c83935d...',
  'I (1493) app_init: ESP-IDF:          v6.1',
  'I (1493) efuse_init: Min chip rev:     v0.0',
  'I (1494) efuse_init: Max chip rev:     v3.99',
  'I (1494) efuse_init: Chip rev:         v0.0',
  'I (1495) heap_init: Initializing. RAM available for dynamic allocation:',
  'I (1496) heap_init: At 3FFAE6E0 len 00001920 (6 KiB): DRAM',
  'I (1496) heap_init: At 3FFB35C8 len 0002CA38 (178 KiB): DRAM',
  'I (1496) heap_init: At 3FFE0440 len 00003AE0 (14 KiB): D/IRAM',
  'I (1497) heap_init: At 3FFE4350 len 0001BCB0 (111 KiB): D/IRAM',
  'I (1497) heap_init: At 4008B3F8 len 00014C08 (83 KiB): IRAM',
  'I (1515) spi_flash: detected chip: gd',
  'I (1518) spi_flash: flash io: dio',
];
/** s: the last lines it prints */
export const TAIL_S = [
  'W (1524) spi_flash: Detected size(4096k) larger than the size in the binary image header(2048k). Using the size in the binary image header.',
  'I (1533) main_task: Started on CPU0',
  'I (1533) main_task: Calling app_main()',
];
/** f: Flash size 4 MB */
export const BOOT_SIZE_P0 = 'I (741) boot.esp32: SPI Flash Size : 2MB';
export const BOOT_SIZE_F = 'I (729) boot.esp32: SPI Flash Size : 4MB';
export const APP_F = ['I (1527) spi_flash: detected chip: gd', 'I (1530) spi_flash: flash io: dio', 'I (1545) main_task: Started on CPU0', 'I (1545) main_task: Calling app_main()', 'I (1545) button: LED on GPIO 2, button on GPIO 18'];
/** p0 around the warning, for the before / after */
export const AROUND_P0 = ['I (1535) spi_flash: detected chip: gd', 'I (1540) spi_flash: flash io: dio', WARN_P0, 'I (1552) main_task: Started on CPU0', 'I (1552) main_task: Calling app_main()', 'I (1552) button: LED on GPIO 2, button on GPIO 18'];
/** k1: CONFIG_ pins with the friend's settings */
export const APP_K1 = [
  'I (1504) button: LED on GPIO 4, button on GPIO 19',
  'I (1504) button: IoT Button Version: 4.2.3',
  'I (1504) main_task: Returned from app_main()',
  'I (2894) button: short press: LED 1',
  'I (3844) button: short press: LED 0',
  'I (5504) button: long press: blink',
  'I (7484) button: short press: LED 1',
];
/** the build before the friend's change (k0): what an old build prints */
export const OLD_K0 = 'I (1541) button: LED on GPIO 2, button on GPIO 18';
/** the long press runs: [app start ms, long press line] — the hold starts 3000 ms after the scheduler */
export const LONG_L0 = { start: 1525, line: 'I (6025) button: long press: blink', ms: 6025 };
export const LONG_L1 = { start: 1536, line: 'I (5536) button: long press: blink', ms: 5536 };
export const LONG_Z = { start: 1568, line: 'I (5568) button: long press: blink', ms: 5568, size: 'I (735) boot.esp32: SPI Flash Size : 4MB' };
export const HOLD = { from: 3000, to: 5000 };

// ── files (lab) ────────────────────────────────────────────────────────────

/** sdkconfig after saving Warning (the screenshot run's work copy, l.2410–2424; "…" = two lines left out) */
export const SDK_LOG = [
  '#',
  '# Log Level',
  '#',
  '# CONFIG_LOG_DEFAULT_LEVEL_NONE is not set',
  '# CONFIG_LOG_DEFAULT_LEVEL_ERROR is not set',
  'CONFIG_LOG_DEFAULT_LEVEL_WARN=y',
  '# CONFIG_LOG_DEFAULT_LEVEL_INFO is not set',
  '# CONFIG_LOG_DEFAULT_LEVEL_DEBUG is not set',
  '# CONFIG_LOG_DEFAULT_LEVEL_VERBOSE is not set',
  '…',
  '# default:',
  'CONFIG_LOG_MAXIMUM_EQUALS_DEFAULT=y',
];
export const SDK_HEAD = ['#', '# Automatically generated file. DO NOT EDIT.', '# Espressif IoT Development Framework (ESP-IDF) 6.1.0 Project Configuration', '#', '# default:', 'CONFIG_SOC_CAPS_ECO_VER_MAX=301', '# default:', 'CONFIG_SOC_ADC_SUPPORTED=y', '…'];
export const SDK_LINES = 3774;
export const SDK_HZ = ['# default:', 'CONFIG_FREERTOS_HZ=100'];
export const SDKH = ['/*', ' * Automatically generated file. DO NOT EDIT.', ' * Espressif IoT Development Framework (ESP-IDF) 6.1.0 Configuration Header', ' */', '#pragma once', '…', '#define CONFIG_FREERTOS_HZ 100', '…', '#define CONFIG_LOG_DEFAULT_LEVEL 2', '…'];
/** the real file idf.py save-defconfig wrote (lab/sdkconfig.defaults) */
export const DEFAULTS = [
  '# This file was generated using idf.py save-defconfig or menuconfig [D] key. It can be edited manually.',
  '# Espressif IoT Development Framework (ESP-IDF) 6.1.0 Project Minimal Configuration',
  '#',
  'CONFIG_ESPTOOLPY_FLASHSIZE_4MB=y',
  'CONFIG_BUTTON_LONG_PRESS_TIME_MS=1000',
];
/** mistake 1 (lab e2): the level's number edited by hand, then built */
export const HAND = { choice: 'CONFIG_LOG_DEFAULT_LEVEL_INFO=y', edited: 'CONFIG_LOG_DEFAULT_LEVEL=2', after: 'CONFIG_LOG_DEFAULT_LEVEL=3', status: 'NOTE: Status: Finished successfully' };
/** mistake 2 (lab k2) */
export const TYPO = [
  "…/main/main.c:9:16: error: 'CONFIG_LED_GIPO' undeclared (first use in this function); did you mean 'CONFIG_LED_GPIO'?",
  '    9 | #define LED    CONFIG_LED_GIPO',
  '      |                ^~~~~~~~~~~~~~~',
];

// ── 1. the problem ────────────────────────────────────────────────────────

export const PROBLEM = {
  views: { want: at('p1'), first: at('p3'), run: w('p4', 'works'), next: at('p5'), question: at('p6') },
  friend: w('p1', 'friend'),
  theirs: w('p1', 'board'),
  four: w('p1', 'GPIO', 0),
  nineteen: w('p1', 'GPIO', 1),
  logs: w('p2', 'logs'),
  first: w('p2', 'first'),
  open: w('p3', 'open'),
  change: w('p3', 'change'),
  numbers: w('p3', 'four'),
  works: w('p4', 'works'),
  line: w('p4', 'first'),
  presses: w('p4', 'presses'),
  /** the presses in the first try's run, paced to the VO (the monitor and the sound both use it) */
  pressAt: (k: number) => +(w('p4', 'first') + 1.8 + k * 0.9).toFixed(2),
  your: w('p5', 'your'),
  next: w('p5', 'next'),
  again: w('p5', 'again'),
  dark: w('p5', 'dark'),
  edit: w('p5', 'edit'),
  captions: [
    { at: at('p1'), text: 'your friend’s board: LED on GPIO 4 · button on GPIO 19 (yours: 2 and 18)' },
    { at: at('p2'), text: 'new: the program logs its pins first' },
    { at: at('p3'), text: 'first try: your friend edits the two pin numbers in main.c' },
    { at: at('p4'), text: '✓ it works on their board' },
    { at: at('p5'), text: '✗ your next version brings 2 and 18 back · their LED stays dark' },
  ] as Caption[],
};

// ── 2. the answer ─────────────────────────────────────────────────────────

export const ANSWER = {
  views: { car: at('a1'), map: at('a4'), menu: at('a7') },
  car: w('a1', 'car'),
  design: w('a1', 'design'),
  ticks: w('a1', 'ticks'),
  colour: w('a1', 'color'),
  factory: w('a2', 'factory'),
  sheet: w('a2', 'sheet'),
  back: w('a2', 'back'),
  radio: w('a3', 'radio'),
  drive: w('a3', 'drive'),
  code: w('a4', 'code'),
  setting: w('a4', 'setting'),
  built: w('a4', 'built'),
  option: w('a4', 'option'),
  build: w('a5', 'build'),
  newBuild: w('a5', 'needs'),
  levelSet: at('a6'),
  runs: w('a6', 'runs'),
  menuWord: w('a7', 'menu'),
  sheetWord: w('a7', 'order'),
  touching: w('a7', 'touching'),
  captions: [
    { at: at('a1'), text: 'one design for everyone · each buyer ticks options on an order sheet' },
    { at: at('a2'), text: 'the factory builds each car with its sheet · to change an option → back through the factory' },
    { at: at('a3'), text: 'the radio: changed while you drive' },
    { at: at('a4'), text: 'setting = a choice that gets built into your program' },
    { at: at('a5'), text: 'the build is the factory → a new setting needs a new build' },
    { at: at('a6'), text: 'esp_log_level_set = the radio: changes a level while the program runs' },
    { at: at('a7'), text: 'menuconfig = change your project’s settings in a menu, without touching your code' },
  ] as Caption[],
};

// ── 3. opening it ─────────────────────────────────────────────────────────

export const OPEN = {
  views: { ways: at('o1'), menu: at('o3') },
  terminal: w('o1', 'terminal'),
  type: w('o1', 'type'),
  vscode: w('o2', 'code'),
  command: w('o2', 'command'),
  same: w('o2', 'same'),
  every: w('o3', 'every'),
  own: w('o3', 'own'),
  arrows: w('o4', 'arrow'),
  enter: w('o4', 'enter'),
  escape: w('o4', 'escape'),
  arrowAfter: w('o4', 'arrow', 1),
  bottom: w('o5', 'bottom'),
  save: w('o5', 'saves'),
  quit: w('o5', 'quits'),
  slash: w('o5', 'slash'),
  captions: [
    { at: at('o1'), text: 'ESP-IDF terminal, in your project folder: idf.py menuconfig' },
    { at: at('o2'), text: 'VS Code: ESP-IDF: SDK Configuration Editor (Menuconfig) · the same settings' },
    { at: at('o3'), text: 'every setting in the project: ESP-IDF’s and your components’' },
    { at: at('o4'), text: '↑ ↓ move · Enter opens · Esc goes back · ---> = a menu inside' },
    { at: at('o5'), text: 'the S key saves · the Q key quits (asks if unsaved) · / searches' },
  ] as Caption[],
};

// ── 4. the log level ──────────────────────────────────────────────────────

export const LOGLEVEL = {
  met: w('l1', 'met'),
  component: w('l1', 'component'),
  log: w('l1', 'log'),
  level: w('l1', 'level'),
  info: w('l2', 'info'),
  logging: w('l2', 'logging'),
  open: w('l2', 'open'),
  six: w('l2', 'six'),
  warning: w('l3', 'warning'),
  save: w('l3', 'save'),
  captions: [
    { at: at('l1'), text: 'Component config → Log → Log Level' },
    { at: at('l2'), text: 'Default log verbosity: Info (the default, from the logging video)' },
    { at: at('l3'), text: 'pick Warning · s saves' },
  ] as Caption[],
};

// ── 5. what saving writes, what the build makes, the run ──────────────────

export const SDKCONFIG = {
  views: { file: at('s1'), h: at('s5'), run: at('s6'), radio: at('s8') },
  file: w('s1', 'file'),
  every: w('s1', 'every'),
  thousand: w('s1', 'almost'),
  config: w('s2', 'config'),
  picked: w('s2', 'picked'),
  yes: w('s2', 'yes'),
  defaultLine: w('s3', 'default'),
  changed: w('s3', 'changed'),
  hundred: w('s4', '100'),
  hz: w('s4', 'too'),
  build: w('s5', 'build'),
  header: w('s5', 'header'),
  define: w('s5', 'define'),
  code: w('s5', 'code'),
  flash: w('s6', 'flash'),
  monitor: w('s6', 'monitor'),
  gone: w('s7', 'gone'),
  presses: w('s7', 'presses'),
  info: w('s7', 'info'),
  warning: w('s7', 'warning'),
  cant: w('s8', 'that'),
  first: w('s8', 'first'),
  after: w('s8', 'after'),
  back: w('s9', 'back'),
  captions: [
    { at: at('s1'), text: 'saving writes sdkconfig: every setting in the project (3,774 lines)' },
    { at: at('s2'), text: 'each setting has a CONFIG_ name · your pick: CONFIG_LOG_DEFAULT_LEVEL_WARN=y' },
    { at: at('s3'), text: '# default: → still its default value · your changes have no such line' },
    { at: at('s4'), text: 'CONFIG_FREERTOS_HZ=100: the 100 ticks a second from the GPIO video' },
    { at: at('s5'), text: 'the build turns sdkconfig into sdkconfig.h: one #define per setting' },
    { at: at('s7'), text: 'Warning: the start-up lines and your info lines are gone · one warning left' },
    { at: at('s8'), text: 'esp_log_level_set in app_main starts after the start-up lines' },
    { at: at('s9'), text: 'back to Info for now' },
  ] as Caption[],
};

// ── 6. the flash size ─────────────────────────────────────────────────────

export const FLASH = {
  views: { warn: at('f1'), menu: at('f2'), run: at('f4') },
  seen: w('f1', 'seen'),
  more: w('f1', 'more'),
  says: w('f1', 'says'),
  two: w('f2', 'two'),
  whatever: w('f2', 'whatever'),
  setting: w('f2', 'setting'),
  serial: w('f2', 'serial'),
  size: w('f2', 'size', 1),
  pick: w('f3', 'pick'),
  esptool: w('f3', 'told'),
  qemu: w('f3', 'emulator'),
  four: w('f3', 'four'),
  save: w('f4', 'save'),
  gone: w('f4', 'gone'),
  fourMb: w('f4', 'four'),
  captions: [
    { at: at('f1'), text: 'the warning left: the chip has more flash than the project says' },
    { at: at('f2'), text: 'a new project assumes 2 MB · Serial flasher config → Flash size' },
    { at: at('f3'), text: 'pick your board’s size (esptool flash-id, chips and boards) · QEMU: 4 MB' },
    { at: at('f4'), text: '✓ no warning · SPI Flash Size : 4MB' },
  ] as Caption[],
};

// ── 7. your own settings: Kconfig.projbuild ───────────────────────────────

export const OWN = {
  views: { file: at('k1'), menu: at('k2'), name: at('k3'), row: at('k4'), help: at('k6') },
  pins: w('k1', 'pins'),
  file: w('k1', 'file'),
  main: w('k1', 'main'),
  called: w('k1', 'called'),
  menu: w('k2', 'menu'),
  project: w('k2', 'project'),
  top: w('k2', 'top'),
  config: w('k3', 'config'),
  name: w('k3', 'name'),
  becomes: w('k3', 'becomes'),
  int: at('k4'),
  whole: w('k4', 'whole'),
  shows: w('k4', 'shows'),
  range: at('k5'),
  inputs: w('k5', 'inputs'),
  def: w('k5', 'default'),
  two: w('k5', 'changes'),
  help: at('k6'),
  question: w('k6', 'question'),
  button: w('k6', 'button'),
  eighteen: w('k6', '18'),
  captions: [
    { at: at('k1'), text: 'your own settings: main/Kconfig.projbuild' },
    { at: at('k2'), text: 'menu … endmenu → a menu called Button project, at the top level' },
    { at: at('k3'), text: 'config LED_GPIO → CONFIG_LED_GPIO in your code' },
    { at: at('k4'), text: 'int = a whole number · the words = what the menu shows' },
    { at: at('k5'), text: 'range 0 33 (34–39 are input only) · default 2' },
    { at: at('k6'), text: 'help = the text behind ? · the button: the same, default 18' },
  ] as Caption[],
};

// ── 8. using them: CONFIG_LED_GPIO; the friend's menu and run ─────────────

export const USE = {
  views: { code: at('u1'), menu: at('u3'), bad: at('u4'), run: at('u5') },
  become: w('u1', 'become'),
  led: w('u1', 'LED', 1),
  button: w('u1', 'button', 1),
  come: w('u2', 'come'),
  includes: w('u2', 'includes'),
  opens: w('u3', 'opens'),
  goes: w('u3', 'goes'),
  four: w('u3', 'four'),
  nineteen: w('u3', '19'),
  mistake: w('u4', 'mistake'),
  says: w('u4', 'says'),
  keeps: w('u4', 'keeps'),
  save: w('u5', 'save'),
  run: w('u5', 'run'),
  line: w('u5', 'first'),
  changed: w('u5', 'changed'),
  next: w('u6', 'next'),
  live: w('u6', 'live'),
  captions: [
    { at: at('u1'), text: '#define LED CONFIG_LED_GPIO · #define BUTTON CONFIG_BUTTON_GPIO' },
    { at: at('u2'), text: 'the CONFIG_ names come from sdkconfig.h' },
    { at: at('u3'), text: 'your friend: menuconfig → Button project → 4 and 19' },
    { at: at('u4'), text: '34 → “34 is outside the range 0 to 33” · the old value stays' },
    { at: at('u5'), text: '✓ LED on GPIO 4, button on GPIO 19 · main.c unchanged' },
    { at: at('u6'), text: 'the pins live in their sdkconfig, not in main.c' },
  ] as Caption[],
};

// ── 9. a component's settings: IoT Button ─────────────────────────────────

export const COMPONENT = {
  views: { menu: at('c1'), struct: at('c2'), zero: at('c3'), menu1000: at('c4') },
  bring: w('c1', 'bring'),
  under: w('c1', 'component'),
  iot: w('c1', 'button', 1),
  long: w('c2', 'long'),
  fifteen: w('c2', '1500'),
  struct: w('c2', 'struct'),
  wins: w('c2', 'wins'),
  leave: w('c3', 'leave'),
  zero: w('c3', 'zero'),
  waits: w('c3', 'waits'),
  set: w('c4', 'set'),
  second: w('c4', 'second'),
  out: w('c4', 'out'),
  captions: [
    { at: at('c1'), text: 'Component config → IoT Button: the button component’s own settings' },
    { at: at('c2'), text: 'long press 1500 ms by default · your struct’s 1000 wins' },
    { at: at('c3'), text: 'btn_cfg = { 0 } → every field 0 → the menu’s 1500 ms' },
    { at: at('c4'), text: '1000 in the menu → 1 s again, and the time is out of your code' },
  ] as Caption[],
};

// ── 10. sdkconfig.defaults ────────────────────────────────────────────────

export const DEFAULTS_CUES = {
  views: { lose: at('d1'), file: at('d2'), save: at('d3'), fresh: at('d4') },
  live: w('d1', 'live'),
  del: w('d1', 'delete'),
  defaultAll: w('d1', 'default'),
  start: w('d2', 'start'),
  second: w('d2', 'second'),
  run: w('d3', 'run'),
  only: w('d3', 'only'),
  flash: w('d3', 'flash'),
  long: w('d3', 'long'),
  noSdk: w('d4', 'starts'),
  four: w('d4', 'four'),
  one: w('d4', 'one'),
  git: w('d4', 'git'),
  captions: [
    { at: at('d1'), text: 'sdkconfig belongs to one copy · delete it → every setting back to its default' },
    { at: at('d2'), text: 'sdkconfig.defaults: the settings every copy starts with' },
    { at: at('d3'), text: 'idf.py save-defconfig writes only what you changed' },
    { at: at('d4'), text: 'no sdkconfig → the build starts from sdkconfig.defaults · keep it in git' },
  ] as Caption[],
};

// ── 11. mistakes ──────────────────────────────────────────────────────────

export const MISTAKES = {
  views: { hand: at('m1'), typo: at('m3'), flash: at('m4') },
  three: w('m1', 'three'),
  hand: w('m1', 'hand'),
  change: w('m1', 'change'),
  build: w('m1', 'build'),
  back: w('m1', 'back'),
  follows: w('m2', 'follows'),
  edit: w('m2', 'edit'),
  menu: w('m2', 'menu'),
  typo: w('m3', 'typo'),
  write: w('m3', 'write'),
  stops: w('m3', 'stops'),
  mean: w('m3', 'mean'),
  saving: w('m4', 'saving'),
  sends: w('m4', 'sends'),
  first: w('m4', 'first'),
  then: w('m4', 'flash', 1),
  captions: [
    { at: at('m1'), text: '✗ sdkconfig edited by hand: the build puts the level back to 3, with no warning' },
    { at: at('m2'), text: 'the number follows the choice above it → change settings in the menu' },
    { at: at('m3'), text: '✗ CONFIG_LED_GIPO → undeclared; did you mean CONFIG_LED_GPIO?' },
    { at: at('m4'), text: 'saving isn’t building: VS Code’s Flash sends the last build → build, then flash' },
  ] as Caption[],
};

// ── 12. payoff ────────────────────────────────────────────────────────────

const PAY_LINE = at('x2');
export const PAYOFF = {
  pick: w('x1', 'pick'),
  saved: w('x1', 'saved'),
  reads: w('x1', 'reads'),
  line: PAY_LINE,
  recap: [
    { at: PAY_LINE + 1.0, k: 'idf.py menuconfig', v: 'the menu · s saves' },
    { at: PAY_LINE + 1.35, k: 'sdkconfig', v: 'every setting · change it in the menu' },
    { at: PAY_LINE + 1.7, k: 'main/Kconfig.projbuild', v: 'your own settings' },
    { at: PAY_LINE + 2.05, k: '#define LED CONFIG_LED_GPIO', v: 'a setting in your code, after a build' },
    { at: PAY_LINE + 2.4, k: 'sdkconfig.defaults', v: 'what every copy starts with · keep it in git' },
  ],
  next: w('x3', 'Next'),
};

// ── voiceover ─────────────────────────────────────────────────────────────

/** `text` is the script as written; `say` is what the TTS reads, if different (the clone's
 *  spellings, as in the earlier Core skills videos: "G P I O", "main dot C", "menu config",
 *  "S D K config"); `pause` the silence before it */
export type VoLine = { id: string; scene: SceneId; at: number; text: string; say?: string; pause?: number };
export const VOICE = 'chatterbox:mair';
const L = (id: string, scene: SceneId, text: string, o: { say?: string; pause?: number } = {}): VoLine => ({ id, scene, at: at(id), text, ...o });

export const VO: VoLine[] = [
  // 1 · problem: the friend's pins, the first try (edit main.c), the next version undoes it
  L('p1', 'problem', "Let's say a friend wants to run your button program from the components video. But on their board, the LED is on GPIO 4, and the button is on GPIO 19.", { say: "Let's say a friend wants to run your button program from the components video. But on their board, the LED is on G P I O four, and the button is on G P I O nineteen.", pause: 0.8 }),
  L('p2', 'problem', 'To show which pins it uses, the program now logs them, as the first line of app_main.', { say: 'To show which pins it uses, the program now logs them, as the first line of app main.', pause: 0.6 }),
  L('p3', 'problem', 'The obvious first try is for your friend to open main.c, and change the two pin numbers, to four and nineteen.', { say: 'The obvious first try is for your friend to open main dot C, and change the two pin numbers, to four and nineteen.', pause: 0.9 }),
  L('p4', 'problem', 'On their board, that works. The first line says LED on GPIO 4, button on GPIO 19, and the presses arrive.', { say: 'On their board, that works. The first line says, LED on G P I O four, button on G P I O, nineteen. And the presses arrive.', pause: 0.8 }),
  L('p5', 'problem', 'But they had to change your code. And when you send them your next version, its main.c says two and eighteen again. So their LED stays dark, until they make the same edit again.', { say: 'But they had to change your code. And when you send them your next version, its main dot C says two and eighteen again. So their LED stays dark, until they make the same edit again.', pause: 1.0 }),
  L('p6', 'problem', 'So how can each board choose its own pins, without anyone touching main.c?', { say: 'So how can each board choose its own pins, without anyone touching main dot C?', pause: 0.8 }),
  // 2 · answer: a car's order sheet, the factory, the radio → setting, build, esp_log_level_set, menuconfig
  L('a1', 'answer', 'Think of ordering a car. Everyone gets the same design, but each buyer ticks their own options on an order sheet, like the colour.', { pause: 0.6 }),
  L('a2', 'answer', 'The factory builds each car with the options on its sheet. To change an option, the car has to go back through the factory.', { pause: 0.6 }),
  L('a3', 'answer', 'The radio is different: you turn it up or down while you drive.', { pause: 0.6 }),
  L('a4', 'answer', 'ESP-IDF works the same way. Your code is the design, and a setting is a choice that gets built into your program, like an option on the sheet.', { say: 'ESP-IDF works the same way. Your code, is the design. And a setting, is a choice that gets built into your program, like an option on the sheet.', pause: 1.0 }),
  L('a5', 'answer', 'The build is the factory, so a new setting needs a new build.', { pause: 0.5 }),
  L('a6', 'answer', 'esp_log_level_set, from the logging video, is like the radio. It changes a level while the program runs.', { say: 'E S P log level set, from the logging video, is like the radio: it changes a level, while the program runs.', pause: 0.8 }),
  L('a7', 'answer', "And menuconfig is the order sheet. You change your project's settings in a menu, without touching your code.", { say: "And menu config is the order sheet. You change your project's settings in a menu, without touching your code.", pause: 0.8 }),
  // 3 · open: two ways in, the menu, the keys
  L('o1', 'open', 'There are two ways to open it. In an ESP-IDF terminal, in your project folder, you type idf.py menuconfig.', { say: 'There are two ways to open it. In an ESP-IDF terminal, in your project folder, you type I D F dot P Y, menu config.', pause: 0.6 }),
  L('o2', 'open', 'Or, in VS Code, you run the command ESP-IDF: SDK Configuration Editor, which shows the same settings in a page of its own.', { say: 'Or, in VS Code, you run the command, ESP-IDF, S D K Configuration Editor, which shows the same settings in a page of its own.', pause: 0.6 }),
  L('o3', 'open', "Either way, you get a menu of every setting in the project: ESP-IDF's own, and your components'.", { pause: 0.9 }),
  L('o4', 'open', "The arrow keys move the highlight, Enter opens a menu, and Escape goes back. An arrow after a name means there's a menu inside.", { pause: 0.6 }),
  L('o5', 'open', "Along the bottom are the other keys. The S key saves. The Q key quits, and asks first if there's anything unsaved. And slash searches for a setting by name.", { pause: 0.6 }),
  // 4 · loglevel: the intro's example, Info → Warning
  L('l1', 'loglevel', "Let's change a setting you've already met: how many messages the monitor shows. Open Component config, then Log, then Log Level.", { pause: 0.8 }),
  L('l2', 'loglevel', 'Default log verbosity says Info, the default from the logging video. Open it, and the six levels are there, with Info picked.', { pause: 0.6 }),
  L('l3', 'loglevel', 'Pick Warning, and press S to save.', { pause: 0.6 }),
  // 5 · sdkconfig: the file, CONFIG names, the default mark, the header, the run, the radio's limit
  L('s1', 'sdkconfig', 'Saving writes one file in your project folder, called sdkconfig. It holds every setting in the project, almost four thousand lines of them.', { say: 'Saving writes one file in your project folder, called S D K config. It holds every setting in the project, almost four thousand lines of them.', pause: 0.8 }),
  L('s2', 'sdkconfig', "Each setting has a name that starts with CONFIG. The one you picked is now CONFIG_LOG_DEFAULT_LEVEL_WARN, set to y, for yes.", { say: "Each setting has a name that starts with config. The one you picked is now, config log default level warn, set to Y, for yes.", pause: 0.6 }),
  L('s3', 'sdkconfig', 'A line that says default, above a setting, means it still has its default value. The settings you changed have no such line.', { say: 'A line that says, default, above a setting, means it still has its default value. The settings you changed have no such line.', pause: 0.6 }),
  L('s4', 'sdkconfig', 'The hundred ticks a second from the GPIO video are in here too, as CONFIG_FREERTOS_HZ.', { say: 'The hundred ticks a second from the G P I O video are in here too, as config free R-T-O-S H Z.', pause: 0.8 }),
  L('s5', 'sdkconfig', 'When you build, ESP-IDF turns sdkconfig into a header, sdkconfig.h, with one define per setting, which your code can use.', { say: 'When you build, ESP-IDF turns S D K config into a header, S D K config dot H, with one define per setting, which your code can use.', pause: 0.9 }),
  L('s6', 'sdkconfig', "So let's build, flash, and look at the monitor.", { pause: 0.8 }),
  L('s7', 'sdkconfig', "With Warning, the program's start-up lines are gone, and so are your presses, because they're info lines. Only one warning is left.", { pause: 1.2 }),
  L('s8', 'sdkconfig', "esp_log_level_set can't do that. Called first thing in app_main, it only starts once app_main runs, after the start-up lines are printed.", { say: "E S P log level set can't do that. Called first thing in app main, it only starts once app main runs, after the start-up lines have printed.", pause: 1.0 }),
  L('s9', 'sdkconfig', 'So put the level back to Info for now, to see your presses again.', { pause: 0.8 }),
  // 6 · flash: the warning left, 2 MB, Flash size → 4 MB, the run
  L('f1', 'flash', "The warning that's left is one you've seen before: the chip has more flash than the project says it has.", { pause: 0.8 }),
  L('f2', 'flash', 'As in chips and boards, a new project assumes two megabytes of flash, whatever the board has. The size is a setting, under Serial flasher config, Flash size.', { pause: 0.6 }),
  L('f3', 'flash', 'Pick the size your board has, which esptool flash-id told you in chips and boards. In QEMU, the emulator these runs come from, the flash is four megabytes.', { say: 'Pick the size your board has, which esptool flash I D told you in chips and boards. In Q E M U, the emulator these runs come from, the flash is four megabytes.', pause: 0.6 }),
  L('f4', 'flash', 'Save, build, and run again. The warning is gone, and the start of the log now says the flash size is four megabytes.', { pause: 0.8 }),
  // 7 · own: Kconfig.projbuild, line by line
  L('k1', 'own', "Now, your friend's pins. You can add settings of your own to the same menu, with one file in the main folder, called Kconfig.projbuild.", { say: "Now, your friend's pins. You can add settings of your own to the same menu, with one file in the main folder, called K config dot proj build.", pause: 1.0 }),
  L('k2', 'own', 'menu and endmenu make a menu called Button project, at the top level of menuconfig.', { say: 'Menu, and end menu, make a menu called Button project, at the top level of menu config.', pause: 0.6 }),
  L('k3', 'own', 'Each config line adds one setting. LED_GPIO is its name, and in your code, it becomes CONFIG_LED_GPIO.', { say: 'Each config line adds one setting. LED G P I O is its name, and in your code, it becomes config LED G P I O.', pause: 0.6 }),
  L('k4', 'own', 'int means a whole number, and the words after it are what the menu shows: LED GPIO number.', { say: 'Int means a whole number, and the words after it are what the menu shows: LED G P I O number.', pause: 0.6 }),
  L('k5', 'own', 'range only allows zero to thirty-three, because pins thirty-four and up can only be inputs. And default is the value until someone changes it: two.', { say: 'Range only allows zero to thirty-three, because pins thirty-four and up can only be inputs. And default is the value until someone changes it: two.', pause: 0.6 }),
  L('k6', 'own', 'help is the text you see when you press the question mark on a setting. The button gets the same kind of block, with a default of eighteen.', { say: 'Help is the text you see when you press the question mark on a setting. The button gets the same kind of block, with a default of eighteen.', pause: 0.6 }),
  // 8 · use: CONFIG_ in main.c, the friend's menu, the run
  L('u1', 'use', 'In main.c, the two pin numbers become the two settings. LED is CONFIG_LED_GPIO, and BUTTON is CONFIG_BUTTON_GPIO.', { say: 'In main dot C, the two pin numbers become the two settings. LED is config LED G P I O, and button is config button G P I O.', pause: 0.8 }),
  L('u2', 'use', 'The settings come from sdkconfig.h, so main.c includes it at the top.', { say: 'The settings come from S D K config dot H, so main dot C includes it at the top.', pause: 0.6 }),
  L('u3', 'use', 'Now your friend opens menuconfig, goes into Button project, and types four for the LED, and nineteen for the button.', { say: 'Now your friend opens menu config, goes into Button project, and types four for the LED, and nineteen for the button.', pause: 0.9 }),
  L('u4', 'use', 'If they type thirty-four by mistake, the menu says thirty-four is outside the range zero to thirty-three, and keeps the old value.', { pause: 0.8 }),
  L('u5', 'use', "They save, build and run, and the first line says LED on GPIO 4, button on GPIO 19. main.c hasn't changed at all.", { say: "They save, build and run, and the first line says, LED on G P I O four, button on G P I O nineteen. Main dot C hasn't changed at all.", pause: 0.8 }),
  L('u6', 'use', "And your next version can't undo it, because the pins live in their sdkconfig, not in main.c.", { say: "And your next version can't undo it, because the pins live in their S D K config, not in main dot C.", pause: 0.6 }),
  // 9 · component: IoT Button's long press
  L('c1', 'component', 'Components bring settings too. Under Component config, the button component from the last video has a menu called IoT Button.', { say: 'Components bring settings too. Under Component config, the button component from the last video has a menu, called I O T Button.', pause: 1.0 }),
  L('c2', 'component', 'Its long press time is fifteen hundred milliseconds, unless your code says otherwise. Your struct says a thousand, so a thousand wins.', { pause: 0.6 }),
  L('c3', 'component', "Leave it out of the struct, with every field set to zero, and the long press waits for the menu's fifteen hundred.", { pause: 0.8 }),
  L('c4', 'component', 'Set it to a thousand in the menu instead, and the long press is back to one second, with the time kept out of your code.', { pause: 0.8 }),
  // 10 · defaults: sdkconfig belongs to one copy; sdkconfig.defaults; save-defconfig; a fresh copy
  L('d1', 'defaults', 'Your settings live in sdkconfig, in this one copy of the project. Delete it, and the next build makes a new one, with every setting back at its default.', { say: 'Your settings live in S D K config, in this one copy of the project. Delete it, and the next build makes a new one, with every setting back at its default.', pause: 1.0 }),
  L('d2', 'defaults', 'For the settings every copy should start with, there is a second, short file next to it, called sdkconfig.defaults.', { say: 'For the settings every copy should start with, there is a second, short file next to it, called, S D K config dot defaults.', pause: 0.6 }),
  L('d3', 'defaults', "You don't have to write it yourself. Run idf.py save-defconfig, and it writes only the settings you changed. Here, that's the flash size and the long press time.", { say: "You don't have to write it yourself. Run I D F dot P Y, save def config, and it writes only the settings you changed. Here, that's the flash size, and the long press time.", pause: 0.6 }),
  L('d4', 'defaults', "When there's no sdkconfig, the build starts from these lines. So a fresh copy gets four megabytes, and one second. That's the file to keep in git, along with your code.", { say: "When there's no S D K config file, the build starts from these lines. So a fresh copy gets four megabytes, and one second. That's the file to keep, in git, along with your code.", pause: 0.8 }),
  // 11 · mistakes
  L('m1', 'mistakes', "Three mistakes people make. First, editing sdkconfig by hand. Change the level's number from three to two, and build. The build quietly puts it back to three.", { say: "Three mistakes people make. First, editing S D K config by hand. Change the level's number from three to two, and build. The build quietly puts it back to three.", pause: 1.0 }),
  L('m2', 'mistakes', "That number follows the choice above it. That's why the file's first line says do not edit. Change settings in the menu, not in the file.", { say: "That number follows the choice above it. That's why the file's first line says, do not edit. Change settings in the menu, not in the file.", pause: 0.6 }),
  L('m3', 'mistakes', 'Second, a typo in a setting’s name. Write CONFIG_LED_GIPO, and the build stops: undeclared, did you mean CONFIG_LED_GPIO?', { say: "Second, a typo in a setting's name. Write config LED G I P O, and the build stops. Undeclared. Did you mean, config LED G P I O?", pause: 1.0 }),
  L('m4', 'mistakes', "And third, saving isn't building. In VS Code, the Flash button sends your last build. So after you change a setting, build first, and then flash.", { pause: 1.0 }),
  // 12 · payoff
  L('x1', 'payoff', "So, a setting is a choice that's built into your program. You pick it in menuconfig, it's saved in sdkconfig, and your code reads it as a CONFIG name, after a build.", { say: "So, a setting is a choice that's built into your program. You pick it in menu config, it's saved in S D K config, and your code reads it as a config name, after a build.", pause: 0.8 }),
  L('x2', 'payoff', "That's menuconfig.", { say: "That's menu config.", pause: 0.6 }),
  L('x3', 'payoff', 'Next up: FreeRTOS essentials.', { say: 'Next up: Free R-TOS essentials.', pause: 1.2 }),
];
